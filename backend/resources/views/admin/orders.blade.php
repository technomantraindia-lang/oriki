@extends('admin.layout')

@section('title', 'Orders')
@section('heading', 'Orders Management')

@section('content')
  <form method="GET" action="{{ route('admin.orders.index') }}" class="mb-6 bg-white rounded-2xl border border-sand p-4 flex flex-col sm:flex-row gap-3">
    <input type="text" name="q" value="{{ request('q') }}" placeholder="Search order #, customer name, or phone..." class="flex-1 h-10 px-4 rounded-xl border border-[#DFCEB5] text-[13.5px] focus:outline-none focus:border-maroon">
    <select name="status" class="h-10 px-3 rounded-xl border border-[#DFCEB5] text-[13.5px] bg-white focus:outline-none focus:border-maroon">
      <option value="">All Statuses</option>
      @foreach(['confirmed', 'packed', 'shipped', 'delivered', 'cancelled'] as $st)
        <option value="{{ $st }}" {{ request('status') === $st ? 'selected' : '' }}>{{ ucfirst($st) }}</option>
      @endforeach
    </select>
    <button type="submit" class="h-10 px-6 rounded-xl bg-maroon text-white text-[12.5px] font-semibold">Filter</button>
  </form>

  <div class="space-y-4">
    @forelse($orders as $order)
      <div class="bg-white rounded-2xl border border-sand p-5 sm:p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#F1E8DA]">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-serif text-[22px] font-bold text-maroon">{{ $order->order_number }}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold uppercase bg-[#F5ECDE] text-maroon">{{ $order->payment_method }}</span>
              <span class="text-[12px] text-[#8E7A71]">{{ $order->created_at->format('d M Y, h:i A') }}</span>
            </div>
            <p class="text-[13px] text-[#4C3A34] mt-1">
              <strong>{{ $order->customer_name }}</strong> · {{ $order->customer_phone }} · {{ $order->shipping_street }}, {{ $order->shipping_city }}, {{ $order->shipping_state }} - {{ $order->shipping_pincode }}
            </p>
          </div>

          <form action="{{ route('admin.orders.update', $order) }}" method="POST" class="flex flex-wrap items-center gap-2 shrink-0">
            @csrf @method('PATCH')
            <select name="order_status" class="h-9 px-3 rounded-lg border border-[#DFCEB5] text-[12.5px] bg-white">
              @foreach(['confirmed', 'packed', 'shipped', 'delivered', 'cancelled'] as $st)
                <option value="{{ $st }}" {{ $order->order_status === $st ? 'selected' : '' }}>{{ ucfirst($st) }}</option>
              @endforeach
            </select>
            <select name="payment_status" class="h-9 px-3 rounded-lg border border-[#DFCEB5] text-[12.5px] bg-white">
              @foreach(['pending', 'paid', 'failed'] as $pst)
                <option value="{{ $pst }}" {{ $order->payment_status === $pst ? 'selected' : '' }}>Pay: {{ ucfirst($pst) }}</option>
              @endforeach
            </select>
            <button type="submit" class="h-9 px-4 rounded-lg bg-maroon text-white text-[12px] font-semibold hover:bg-[#661626]">Update</button>
          </form>
        </div>

        <div class="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px]">
          <div class="space-y-1">
            @foreach($order->items as $item)
              <p class="text-[#3C2B25]">{{ $item->quantity }}× <strong>{{ $item->product_name }}</strong> (Size {{ $item->size }}) — ₹{{ number_format($item->line_total) }}</p>
            @endforeach
          </div>
          <div class="text-left sm:text-right shrink-0 tabular-nums">
            @if($order->discount > 0)
              <p class="text-[12px] text-[#065F46]">Coupon ({{ $order->coupon_code }}): −₹{{ number_format($order->discount) }}</p>
            @endif
            <p class="font-serif text-[24px] font-bold text-maroon leading-none">₹{{ number_format($order->total) }}</p>
          </div>
        </div>
      </div>
    @empty
      <div class="bg-white rounded-2xl border border-sand p-10 text-center text-[#8E7A71]">
        No orders found. Place a test order from checkout to manage it here.
      </div>
    @endforelse
  </div>

  @if($orders->hasPages())
    <div class="mt-6">{{ $orders->links() }}</div>
  @endif
@endsection
