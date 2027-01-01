@extends('admin.layout')

@section('title', 'Revenue')
@section('heading', 'Revenue')

@section('topbar-actions')
  @php
    $ranges = [
      '7d' => '7 Days',
      '30d' => '30 Days',
      'all' => 'All Time',
    ];
  @endphp
  <div class="inline-flex items-center p-1 rounded-full bg-[#FAF6F0] border border-sand">
    @foreach($ranges as $key => $label)
      <a href="{{ route('admin.revenue.index', ['range' => $key]) }}"
         class="px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all {{ $range === $key ? 'bg-maroon text-[#FCF4E8] shadow-sm' : 'text-[#6B5852] hover:text-maroon' }}">
        {{ $label }}
      </a>
    @endforeach
  </div>
@endsection

@section('content')
  @php
    $payStyles = [
      'paid' => 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]',
      'pending' => 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
      'refunded' => 'bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]',
    ];
    $rangeLabel = match($range) {
      '7d' => 'Last 7 days',
      '30d' => 'Last 30 days',
      default => 'All time',
    };
  @endphp

  <!-- 1. Just 3 Crystal-Clear Money Cards -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-6">
    <!-- Total Revenue -->
    <div class="rounded-2xl p-6 shadow-[0_10px_24px_rgba(52,9,17,0.18)]" style="background: linear-gradient(135deg, #2C070E 0%, #52121F 100%); border: 1px solid rgba(200,155,84,0.45);">
      <p class="text-[11px] font-semibold tracking-[0.18em] uppercase" style="color: #E8C985;">Total Revenue</p>
      <p class="font-sans text-[34px] font-bold tracking-[-0.02em] leading-tight mt-2 tabular-nums" style="color: #FFFFFF;">
        ₹{{ number_format($summary['total_revenue']) }}
      </p>
      <p class="text-[12.5px] mt-2" style="color: #EFE0CB;">
        {{ $summary['total_orders'] }} order{{ $summary['total_orders'] === 1 ? '' : 's' }} · {{ $rangeLabel }}
      </p>
    </div>

    <!-- Paid -->
    <div class="rounded-2xl bg-white border border-sand p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)]">
      <p class="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A7440]">Paid Revenue</p>
      <p class="font-sans text-[34px] font-bold tracking-[-0.02em] text-[#065F46] leading-tight mt-2 tabular-nums">
        ₹{{ number_format($summary['paid_revenue']) }}
      </p>
      <p class="text-[12.5px] text-[#7A665E] mt-2">Online &amp; delivered COD collected</p>
    </div>

    <!-- Pending COD -->
    <div class="rounded-2xl bg-white border border-sand p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)]">
      <p class="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A7440]">Pending (COD)</p>
      <p class="font-sans text-[34px] font-bold tracking-[-0.02em] text-[#92400E] leading-tight mt-2 tabular-nums">
        ₹{{ number_format($summary['pending_cod']) }}
      </p>
      <p class="text-[12.5px] text-[#7A665E] mt-2">Cash on Delivery to collect</p>
    </div>
  </div>

  <!-- 2. Simple Full-Width Revenue Chart (Always Visible) -->
  <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)] mb-6">
    <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
      <div>
        <h3 class="font-serif text-[25px] font-semibold text-maroon leading-none">Sales Graph</h3>
        <p class="text-[12px] text-[#7A665E] mt-1">{{ $rangeLabel }} · Cancelled orders excluded</p>
      </div>
      @if($summary['total_revenue'] === 0)
        <span class="px-3 py-1 rounded-full bg-[#FAF6F0] border border-sand text-[11.5px] font-medium text-[#7A665E]">
          ₹0 sales so far
        </span>
      @else
        <span class="px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11.5px] font-semibold text-[#065F46]">
          ₹{{ number_format($summary['total_revenue']) }} total
        </span>
      @endif
    </div>

    <div class="relative h-[250px]">
      <canvas id="revenueBarChart"></canvas>
    </div>
  </div>

  <!-- 3. Clean 5-Column Payments Table (10 per page) -->
  <div class="bg-white rounded-2xl border border-sand shadow-[0_4px_16px_rgba(45,20,12,0.04)] overflow-hidden">
    <div class="px-6 py-4 border-b border-sand bg-[#FDFBF7] flex items-center justify-between gap-2">
      <h3 class="font-serif text-[23px] font-semibold text-maroon leading-none">Recent Payments</h3>
      <a href="{{ route('admin.orders.index') }}" class="text-[12px] font-semibold text-[#9A7440] hover:text-maroon">
        All Orders →
      </a>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-[13.5px]">
        <thead>
          <tr class="bg-[#FAF5EE] border-b border-sand text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#7A665E]">
            <th class="px-5 py-3.5">Order</th>
            <th class="px-5 py-3.5">Customer</th>
            <th class="px-5 py-3.5">Date</th>
            <th class="px-5 py-3.5">Payment</th>
            <th class="px-5 py-3.5 text-right">Amount</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F1E8DA]">
          @forelse($transactions as $tx)
            @php $isCancelled = $tx->order_status === 'cancelled'; @endphp
            <tr class="hover:bg-[#FCF9F4] transition-colors">
              <td class="px-5 py-3.5 font-semibold text-maroon whitespace-nowrap">
                {{ $tx->order_number }}
              </td>
              <td class="px-5 py-3.5 text-[#1C0E0B] font-medium">
                {{ $tx->customer_name }}
              </td>
              <td class="px-5 py-3.5 text-[#6B5852] whitespace-nowrap">
                {{ $tx->created_at->format('d M Y') }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase border {{ $isCancelled ? 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]' : ($payStyles[$tx->payment_status] ?? $payStyles['pending']) }}">
                  {{ $isCancelled ? 'Cancelled' : strtoupper($tx->payment_method).' · '.$tx->payment_status }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-right font-bold tabular-nums whitespace-nowrap {{ $isCancelled ? 'text-[#991B1B] line-through opacity-75' : 'text-maroon' }}">
                ₹{{ number_format($tx->total) }}
              </td>
            </tr>
          @empty
            <tr>
              <td colspan="5" class="px-6 py-10 text-center text-[13.5px] text-[#7A665E]">
                No payments yet.
              </td>
            </tr>
          @endforelse
        </tbody>
      </table>
    </div>

    @if($transactions->hasPages())
      <div class="px-5 py-4 border-t border-sand bg-[#FDFBF7]">
        {{ $transactions->links('admin.pagination') }}
      </div>
    @endif
  </div>

  @php
    $hasSales = $summary['total_revenue'] > 0;
  @endphp
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
  <script>
    const hasSales = @json($hasSales);
    const barCtx = document.getElementById('revenueBarChart').getContext('2d');
    const barGrad = barCtx.createLinearGradient(0, 0, 0, 250);
    barGrad.addColorStop(0, '#4E0F1B');
    barGrad.addColorStop(1, '#C89B54');

    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: @json($trendLabels),
        datasets: [{
          label: 'Revenue',
          data: @json($trendValues),
          backgroundColor: barGrad,
          borderRadius: 8,
          borderSkipped: false,
          maxBarThickness: 38,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#23070B',
            titleColor: '#F5E1A8',
            bodyColor: '#FFFFFF',
            padding: 10,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: (ctx) => '₹' + Number(ctx.parsed.y || 0).toLocaleString('en-IN')
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#6B5852', maxTicksLimit: 10, font: { size: 11 } }
          },
          y: {
            beginAtZero: true,
            suggestedMax: hasSales ? undefined : 20000,
            grid: { color: '#F1E8DA' },
            ticks: {
              color: '#8E7A71',
              precision: 0,
              stepSize: hasSales ? undefined : 5000,
              font: { size: 11 },
              callback: (v) => '₹' + Number(v).toLocaleString('en-IN')
            }
          }
        }
      }
    });
  </script>
@endsection
