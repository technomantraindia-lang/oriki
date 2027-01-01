@extends('admin.layout')

@section('title', 'Orders')
@section('heading', 'Orders')

@section('content')
  <!-- Refined Order Policy Notice Bar + Search & Filter -->
  <div class="mb-5 bg-white rounded-2xl border border-sand p-4 sm:p-5 shadow-[0_4px_16px_rgba(45,20,12,0.03)] space-y-4">
    <!-- Top Row: Compact Policy Strip -->
    <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-4 border-b border-[#F1E8DA]">
      <div class="flex items-center gap-3">
        <span class="w-8 h-8 rounded-full bg-[#FAF1DF] border border-[#DFC493] text-maroon flex items-center justify-center shrink-0">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </span>
        <span class="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9A7440]">Order Rules</span>
      </div>

      <div class="flex flex-wrap items-center gap-2 text-[12px]">
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCF9F4] border border-[#E6D6C0] text-[#3C2B25]">
          <span class="w-1.5 h-1.5 rounded-full bg-[#C89B54]"></span>
          <strong>24h Cancel Window:</strong> Customers only
        </span>
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCF9F4] border border-[#E6D6C0] text-[#3C2B25]">
          <span class="w-1.5 h-1.5 rounded-full bg-[#0E7A46]"></span>
          <strong>Live Dropdown:</strong> Auto-saves status
        </span>
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B]">
          <span class="w-1.5 h-1.5 rounded-full bg-[#DC2626]"></span>
          <strong>Delivered &amp; Cancelled:</strong> Status locked
        </span>
      </div>
    </div>

    <!-- Bottom Row: Search & Status Filter -->
    <form method="GET" action="{{ route('admin.orders.index') }}" class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
      <input
        type="text"
        name="q"
        value="{{ request('q') }}"
        placeholder="Search by order number, customer name, or phone..."
        class="flex-1 h-10 px-4 rounded-xl bg-[#FCF9F4] border border-[#DFCEB5] text-[13px] focus:outline-none focus:bg-white focus:border-maroon"
      >
      <select name="status" onchange="this.form.submit()" class="h-10 px-3.5 rounded-xl bg-[#FCF9F4] border border-[#DFCEB5] text-[13px] focus:outline-none focus:bg-white focus:border-maroon">
        <option value="">All Statuses</option>
        @foreach(['confirmed', 'packed', 'shipped', 'delivered', 'cancelled'] as $st)
          <option value="{{ $st }}" {{ request('status') === $st ? 'selected' : '' }}>{{ ucfirst($st) }}</option>
        @endforeach
      </select>
      <button type="submit" class="h-10 px-6 rounded-xl bg-maroon text-[#FAF1E4] text-[12px] font-semibold uppercase tracking-[0.08em] hover:bg-[#661626] cursor-pointer">
        Filter
      </button>
      @if(request('q') || request('status'))
        <a href="{{ route('admin.orders.index') }}" class="h-10 px-4 rounded-xl border border-sand text-[12.5px] font-medium flex items-center justify-center hover:bg-[#FAF6F0]">Reset</a>
      @endif
    </form>
  </div>

  <!-- Orders Card List (Exact Reference Structure in Oriki Theme) -->
  <div class="space-y-4">
    @forelse($orders as $order)
      @php
        $payLabel = match ($order->payment_method) {
          'cod' => 'Cash On Delivery',
          'upi' => 'UPI',
          'card' => 'Card',
          'netbanking' => 'Net Banking',
          default => strtoupper($order->payment_method),
        };
        $isCancelled = $order->order_status === 'cancelled';
        $isDelivered = $order->order_status === 'delivered';
        $isLocked = $isCancelled || $isDelivered;
      @endphp

      <article class="bg-white rounded-xl border border-sand shadow-[0_3px_14px_rgba(45,20,12,0.03)] overflow-hidden">
        @if($isLocked)
          <!-- Compact Collapsible Header for Delivered / Cancelled Orders -->
          <button type="button"
                  onclick="toggleAdminOrder({{ $order->id }})"
                  class="w-full px-5 sm:px-6 py-4 hover:bg-[#FCF9F4] transition-colors flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 text-left cursor-pointer">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <p class="font-mono text-[12px] font-semibold text-maroon">{{ $order->order_number }}</p>
                <span class="text-[#C8B8A6]">·</span>
                <p class="text-[13.5px] font-semibold text-[#1C0E0B] truncate">{{ $order->customer_name }}</p>
              </div>
              <p class="text-[11.5px] text-[#8E7A71] mt-0.5">
                {{ $order->created_at->format('d M Y, g:i A') }} · {{ $order->items->count() }} item{{ $order->items->count() === 1 ? '' : 's' }} · {{ $payLabel }} ({{ ucfirst($order->payment_status) }})
              </p>
            </div>

            <div class="flex items-center gap-3 shrink-0">
              <span class="font-sans text-[17px] font-bold text-[#1C0E0B] tabular-nums">
                ₹{{ number_format($order->total) }}
              </span>
              <span class="h-8 px-3 rounded-lg border inline-flex items-center gap-1.5 text-[11.5px] font-semibold select-none {{ $isDelivered ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]' : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]' }}">
                <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                <span>{{ ucfirst($order->order_status) }}</span>
              </span>
              <svg id="order-chevron-{{ $order->id }}" class="w-4 h-4 text-[#7A665E] transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </div>
          </button>
        @else
          <!-- Top Row for Active Orders: Order ID & Date | Total & Status Dropdown -->
          <div class="px-5 sm:px-6 py-4 border-b border-[#EFE6DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p class="font-mono text-[11.5px] text-[#8E7A71]">Order {{ $order->order_number }}</p>
              <p class="text-[13px] font-medium text-[#2B1A16] mt-0.5">
                {{ $order->created_at->format('n/j/Y, g:i:s A') }}
              </p>
            </div>

            <div class="flex items-center gap-4">
              <div class="text-right">
                <p class="text-[11px] text-[#8E7A71] leading-none">Total</p>
                <p class="font-sans text-[19px] font-bold text-[#1C0E0B] tabular-nums mt-0.5">
                  ₹{{ number_format($order->total) }}
                </p>
              </div>

              <form action="{{ route('admin.orders.update', $order) }}" method="POST" class="inline-flex items-center gap-2">
                @csrf @method('PATCH')
                <input type="hidden" name="payment_status" value="{{ $order->payment_status }}">
                <select
                  name="order_status"
                  onchange="this.form.submit()"
                  class="h-9 pl-3 pr-7 rounded-lg border text-[12.5px] font-semibold focus:outline-none bg-white border-[#D6C5AF] text-[#1C0E0B] hover:border-maroon cursor-pointer"
                >
                  @foreach(['confirmed', 'packed', 'shipped', 'delivered', 'cancelled'] as $st)
                    <option value="{{ $st }}" {{ $order->order_status === $st ? 'selected' : '' }}>
                      {{ ucfirst($st) }}
                    </option>
                  @endforeach
                </select>
              </form>
            </div>
          </div>
        @endif

        <!-- 3-Column Body: CUSTOMER | DELIVER TO | ITEMS (N) (Collapsed by default when Locked) -->
        <div id="order-body-{{ $order->id }}" class="{{ $isLocked ? 'hidden border-t border-[#EFE6DA]' : '' }} px-5 sm:px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-6 text-[13px]">
          <!-- Column 1: CUSTOMER -->
          <div class="md:col-span-4 space-y-1">
            <p class="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#7A665E] mb-2">Customer</p>
            <p class="font-bold text-[#1C0E0B]">{{ $order->customer_name }}</p>
            @if($order->customer_email)
              <p class="text-[#5C4942]">{{ $order->customer_email }}</p>
            @endif
            @if($order->user_id)
              <p class="font-mono text-[11px] text-[#8E7A71] pt-1">User ID: ORK-USR-{{ str_pad((string) $order->user_id, 5, '0', STR_PAD_LEFT) }}</p>
            @endif
            <p class="text-[12px] text-[#6B5852] pt-1">
              Payment: {{ $payLabel }} ·
              <span class="font-semibold {{ $order->payment_status === 'paid' ? 'text-[#0E7A46]' : ($order->payment_status === 'failed' ? 'text-[#991B1B]' : 'text-[#9A7440]') }}">
                {{ ucfirst($order->payment_status) }}
              </span>
            </p>
            @if($order->coupon_code && $order->discount > 0)
              <p class="text-[11.5px] text-[#0E7A46] font-medium">
                Coupon {{ $order->coupon_code }}: −₹{{ number_format($order->discount) }}
              </p>
            @endif
          </div>

          <!-- Column 2: DELIVER TO -->
          <div class="md:col-span-4 space-y-0.5 leading-relaxed">
            <p class="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#7A665E] mb-2">Deliver To</p>
            <p class="font-semibold text-[#1C0E0B]">{{ $order->customer_name }} · {{ $order->customer_phone }}</p>
            <p class="text-[#4C3A34]">{{ $order->shipping_street }}</p>
            <p class="text-[#4C3A34]">{{ $order->shipping_city }}, {{ $order->shipping_state }}, {{ $order->shipping_pincode }}</p>
            <p class="text-[#6B5852]">India</p>
          </div>

          <!-- Column 3: ITEMS (N) -->
          <div class="md:col-span-4">
            <p class="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#7A665E] mb-2">
              Items ({{ $order->items->count() }})
            </p>
            <div class="space-y-2">
              @foreach($order->items as $item)
                <div class="rounded-lg border border-[#EAE0D2] bg-[#FCF9F4] px-3.5 py-2.5">
                  <p class="font-semibold text-[#1C0E0B] leading-snug">
                    {{ $item->product_name }} <span class="text-[#7A665E] font-medium">× {{ $item->quantity }}</span>
                  </p>
                  <p class="text-[11.5px] text-[#8E7A71] mt-0.5">
                    Size {{ $item->size }}@if($item->color) · {{ $item->color }}@endif
                  </p>
                  <p class="text-[12px] font-medium text-[#4C3A34] mt-0.5 tabular-nums">
                    ₹{{ number_format($item->unit_price) }} each
                  </p>
                </div>
              @endforeach
            </div>
          </div>
        </div>
      </article>
    @empty
      <div class="bg-white rounded-xl border border-sand px-6 py-12 text-center">
        <div class="w-12 h-12 mx-auto rounded-2xl bg-[#FAF1DF] border border-[#DFC493] text-maroon flex items-center justify-center mb-3">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
        </div>
        <p class="font-semibold text-[15px] text-[#1C0E0B]">No orders found</p>
        <p class="text-[12.5px] text-[#7A665E] mt-1">Place an order from checkout to see it formatted right here.</p>
      </div>
    @endforelse
  </div>

  @if($orders->hasPages())
    <div class="mt-6 px-5 py-3.5 rounded-xl bg-white border border-sand">
      {{ $orders->links('admin.pagination') }}
    </div>
  @endif

  <script>
    function toggleAdminOrder(id) {
      const body = document.getElementById('order-body-' + id);
      const chevron = document.getElementById('order-chevron-' + id);
      if (!body) return;
      body.classList.toggle('hidden');
      if (chevron) chevron.classList.toggle('rotate-180');
    }
  </script>
@endsection
