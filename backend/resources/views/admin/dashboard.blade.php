@extends('admin.layout')

@section('title', 'Dashboard')
@section('heading', 'Dashboard')

@section('topbar-actions')
  <span class="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FAF6F0] border border-sand text-[12px] font-medium text-[#6B5852]">
    {{ now()->format('d M Y') }}
  </span>
@endsection

@section('content')
  <!-- 1. Crisp 4-Card Executive KPI Row -->
  <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6">
    <!-- Total Revenue (Featured Deep Maroon Card with Guaranteed High-Contrast Text) -->
    <a href="{{ route('admin.revenue.index') }}" class="group relative overflow-hidden rounded-2xl p-5 sm:p-6 shadow-[0_12px_28px_rgba(52,9,17,0.2)] hover:-translate-y-0.5 transition-all block" style="background: linear-gradient(135deg, #2C070E 0%, #52121F 100%); border: 1px solid rgba(200,155,84,0.45);">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-[10.5px] font-semibold tracking-[0.2em] uppercase" style="color: #E8C985;">Total Revenue</p>
          <p class="font-sans text-[32px] font-bold tracking-[-0.02em] leading-tight mt-2 tabular-nums" style="color: #FFFFFF;">
            ₹{{ number_format($stats['revenue']) }}
          </p>
        </div>
        <span class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="background: rgba(200,155,84,0.2); border: 1px solid rgba(229,193,117,0.4); color: #F5E1A8;">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </span>
      </div>
      <div class="mt-3 pt-3 flex items-center justify-between text-[12px]" style="border-top: 1px solid rgba(255,255,255,0.12); color: #EFE0CB;">
        <span>{{ $stats['orders'] }} total order{{ $stats['orders'] === 1 ? '' : 's' }}</span>
        <span class="font-semibold" style="color: #E8C985;">Report →</span>
      </div>
    </a>

    <!-- Active Products -->
    <a href="{{ route('admin.products.index') }}" class="group rounded-2xl bg-white border border-sand hover:border-gold p-5 sm:p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)] hover:-translate-y-0.5 transition-all">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9A7440]">Products</p>
          <p class="font-sans text-[32px] font-bold tracking-[-0.02em] text-[#1C0E0B] leading-tight mt-2 tabular-nums">
            {{ $stats['products'] }}
          </p>
        </div>
        <span class="w-11 h-11 rounded-xl bg-[#FAF1DF] border border-[#DFC493] text-maroon group-hover:bg-maroon group-hover:text-[#F5E1A8] flex items-center justify-center shrink-0 transition-colors">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
        </span>
      </div>
      <div class="mt-3 pt-3 border-t border-[#F1E8DA] flex items-center justify-between text-[12px] text-[#7A665E]">
        <span>Across <strong class="text-maroon">{{ $stats['categories'] }}</strong> categories</span>
        <span class="text-maroon font-semibold">View →</span>
      </div>
    </a>

    <!-- Customers -->
    <a href="{{ route('admin.customers.index') }}" class="group rounded-2xl bg-white border border-sand hover:border-gold p-5 sm:p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)] hover:-translate-y-0.5 transition-all">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9A7440]">Customers</p>
          <p class="font-sans text-[32px] font-bold tracking-[-0.02em] text-[#1C0E0B] leading-tight mt-2 tabular-nums">
            {{ $stats['customers'] }}
          </p>
        </div>
        <span class="w-11 h-11 rounded-xl bg-[#FAF1DF] border border-[#DFC493] text-maroon group-hover:bg-maroon group-hover:text-[#F5E1A8] flex items-center justify-center shrink-0 transition-colors">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
        </span>
      </div>
      <div class="mt-3 pt-3 border-t border-[#F1E8DA] flex items-center justify-between text-[12px] text-[#7A665E]">
        <span>Registered buyers</span>
        <span class="text-maroon font-semibold">View →</span>
      </div>
    </a>

    <!-- Reviews -->
    <a href="{{ route('admin.reviews.index') }}" class="group rounded-2xl bg-white border border-sand hover:border-gold p-5 sm:p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)] hover:-translate-y-0.5 transition-all">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9A7440]">Bride Reviews</p>
          <p class="font-sans text-[32px] font-bold tracking-[-0.02em] text-[#1C0E0B] leading-tight mt-2 tabular-nums">
            {{ $stats['reviews'] }}
          </p>
        </div>
        <span class="w-11 h-11 rounded-xl bg-[#FAF1DF] border border-[#DFC493] text-maroon group-hover:bg-maroon group-hover:text-[#F5E1A8] flex items-center justify-center shrink-0 transition-colors">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
        </span>
      </div>
      <div class="mt-3 pt-3 border-t border-[#F1E8DA] flex items-center justify-between text-[12px] text-[#7A665E]">
        <span>Avg <strong class="text-[#9A7440]">{{ $stats['avg_rating'] }} ★</strong> rating</span>
        <span class="text-maroon font-semibold">View →</span>
      </div>
    </a>
  </div>

  <!-- 2. Interactive Analytics Chart (7 cols) + Top Bestsellers (5 cols) -->
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
    <!-- Real Chart.js Category Distribution Chart -->
    <div class="lg:col-span-7 bg-white rounded-2xl border border-sand p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)] flex flex-col">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="font-serif text-[25px] font-semibold text-maroon leading-none">Inventory Overview</h3>
          <p class="text-[12px] text-[#7A665E] mt-1">Active products distributed across categories</p>
        </div>
        <a href="{{ route('admin.categories.index') }}" class="px-3.5 py-1.5 rounded-full border border-sand text-[11.5px] font-semibold text-maroon hover:bg-[#FAF6F0]">
          Categories →
        </a>
      </div>

      <div class="relative flex-1 min-h-[260px]">
        <canvas id="categoryBarChart"></canvas>
      </div>
    </div>

    <!-- Top Bestsellers Preview -->
    <div class="lg:col-span-5 bg-white rounded-2xl border border-sand p-6 shadow-[0_4px_16px_rgba(45,20,12,0.04)] flex flex-col">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="font-serif text-[25px] font-semibold text-maroon leading-none">Top Bestsellers</h3>
          <p class="text-[12px] text-[#7A665E] mt-1">Highest-rated featured couture items</p>
        </div>
        <a href="{{ route('admin.products.index') }}" class="text-[12px] font-semibold text-[#9A7440] hover:text-maroon">View All →</a>
      </div>

      <div class="divide-y divide-[#F1E8DA] flex-1">
        @foreach($topProducts as $tp)
          <a href="{{ route('admin.products.edit', $tp) }}" class="group py-3 first:pt-1 last:pb-1 flex items-center gap-3.5 hover:bg-[#FCF9F4] rounded-xl px-2 -mx-2 transition-colors">
            <img src="{{ str_starts_with($tp->image ?? '', 'http') ? $tp->image : url($tp->image) }}"
                 alt="{{ $tp->name }}"
                 class="w-12 h-14 rounded-lg object-cover object-top border border-sand shrink-0">
            <div class="min-w-0 flex-1">
              <p class="text-[13.5px] font-semibold text-[#1C0E0B] group-hover:text-maroon truncate transition-colors">{{ $tp->name }}</p>
              <div class="flex items-center gap-2 mt-0.5 text-[11.5px] text-[#8E7A71]">
                <span>{{ $tp->category?->name }}</span>
                <span>·</span>
                <span class="text-[#0E7A46] font-medium">{{ $tp->stock }} in stock</span>
              </div>
            </div>
            <div class="text-right shrink-0">
              <p class="text-[13.5px] font-bold text-maroon tabular-nums">₹{{ number_format($tp->price) }}</p>
              <p class="text-[10.5px] text-[#9A7440]">{{ $tp->rating }} ★</p>
            </div>
          </a>
        @endforeach
      </div>
    </div>
  </div>

  <!-- Chart.js for crisp real interactive Category Distribution chart -->
  @php
    $chartLabels = $categoryChart->pluck('name')->values();
    $chartValues = $categoryChart->pluck('products_count')->values();
  @endphp
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
  <script>
    const ctx = document.getElementById('categoryBarChart').getContext('2d');
    const barGrad = ctx.createLinearGradient(0, 0, 0, 260);
    barGrad.addColorStop(0, '#4E0F1B');
    barGrad.addColorStop(1, '#C89B54');

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: @json($chartLabels),
        datasets: [{
          label: 'Products',
          data: @json($chartValues),
          backgroundColor: barGrad,
          borderRadius: 10,
          borderSkipped: false,
          maxBarThickness: 42,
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
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#6B5852', font: { size: 11.5, family: 'Plus Jakarta Sans' } }
          },
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1, precision: 0, color: '#8E7A71', font: { size: 11 } },
            grid: { color: '#F1E8DA' }
          }
        }
      }
    });
  </script>
@endsection
