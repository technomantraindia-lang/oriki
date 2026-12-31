@extends('admin.layout')

@section('title', 'Dashboard')
@section('heading', 'Dashboard Overview')

@section('topbar-actions')
  <a href="{{ route('admin.products.create') }}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-maroon text-[#FAF1E4] text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#661626] transition-colors">
    <span>+ Add Product</span>
  </a>
@endsection

@section('content')
  <!-- KPI Cards -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
    @php
      $kpis = [
        ['label' => 'Total Revenue', 'value' => '₹'.number_format($stats['revenue']), 'sub' => $stats['orders'].' total orders'],
        ['label' => 'Products', 'value' => $stats['products'], 'sub' => 'Active catalog items'],
        ['label' => 'Customers', 'value' => $stats['customers'], 'sub' => 'Registered accounts'],
        ['label' => 'Pending Bookings', 'value' => $stats['pending_appointments'], 'sub' => $stats['active_coupons'].' active coupons'],
      ];
    @endphp

    @foreach($kpis as $kpi)
      <div class="rounded-2xl bg-white border border-sand p-5 sm:p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
        <p class="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#9A7440]">{{ $kpi['label'] }}</p>
        <p class="font-serif text-[34px] sm:text-[38px] font-bold text-maroon leading-tight mt-2 tabular-nums">{{ $kpi['value'] }}</p>
        <p class="text-[12px] text-[#7A665E] mt-1">{{ $kpi['sub'] }}</p>
      </div>
    @endforeach
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Recent Orders -->
    <div class="lg:col-span-8 bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
      <div class="px-6 py-4 border-b border-sand flex items-center justify-between">
        <h2 class="font-serif text-[24px] font-semibold text-maroon">Recent Orders</h2>
        <a href="{{ route('admin.orders.index') }}" class="text-[12px] font-semibold text-[#9A7440] hover:text-maroon">View All →</a>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-[13px]">
          <thead class="bg-[#FAF6F0] text-[10.5px] uppercase tracking-[0.14em] text-[#7A665E]">
            <tr>
              <th class="px-6 py-3">Order</th>
              <th class="px-4 py-3">Customer</th>
              <th class="px-4 py-3">Total</th>
              <th class="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#F1E8DA]">
            @forelse($recentOrders as $order)
              <tr class="hover:bg-[#FCF9F4]">
                <td class="px-6 py-3.5 font-semibold text-maroon">{{ $order->order_number }}</td>
                <td class="px-4 py-3.5">{{ $order->customer_name }}<div class="text-[11px] text-[#8E7A71]">{{ $order->shipping_city }}</div></td>
                <td class="px-4 py-3.5 font-semibold tabular-nums">₹{{ number_format($order->total) }}</td>
                <td class="px-4 py-3.5">
                  <span class="px-2.5 py-1 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.06em] bg-[#F5ECDE] text-maroon">
                    {{ $order->order_status }}
                  </span>
                </td>
              </tr>
            @empty
              <tr>
                <td colspan="4" class="px-6 py-10 text-center text-[#8E7A71]">No orders yet. Orders placed from checkout will appear here automatically.</td>
              </tr>
            @endforelse
          </tbody>
        </table>
      </div>
    </div>

    <!-- Right Column: Low Stock + Quick Actions -->
    <div class="lg:col-span-4 space-y-6">
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
        <h2 class="font-serif text-[23px] font-semibold text-maroon mb-4">Quick Actions</h2>
        <div class="space-y-2.5 text-[13px]">
          <a href="{{ route('admin.products.create') }}" class="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-sand hover:border-gold font-medium text-maroon transition-colors">
            <span>Add New Product</span><span>→</span>
          </a>
          <a href="{{ route('admin.coupons.index') }}" class="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-sand hover:border-gold font-medium text-maroon transition-colors">
            <span>Create Discount Coupon</span><span>→</span>
          </a>
          <a href="{{ route('admin.appointments.index') }}" class="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-sand hover:border-gold font-medium text-maroon transition-colors">
            <span>Manage Bridal Appointments</span><span>→</span>
          </a>
          <a href="{{ route('admin.reviews.index') }}" class="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-sand hover:border-gold font-medium text-maroon transition-colors">
            <span>Moderate Bride Reviews</span><span>→</span>
          </a>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
        <h2 class="font-serif text-[23px] font-semibold text-maroon mb-3">Low Stock Watch</h2>
        @forelse($lowStock as $item)
          <div class="flex items-center justify-between py-2 border-b border-[#F1E8DA] last:border-0 text-[13px]">
            <span class="truncate pr-3">{{ $item->name }}</span>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FEF2F2] text-[#991B1B] shrink-0">{{ $item->stock }} left</span>
          </div>
        @empty
          <p class="text-[13px] text-[#7A665E]">All products are well stocked (10+ units).</p>
        @endforelse
      </div>
    </div>
  </div>
@endsection
