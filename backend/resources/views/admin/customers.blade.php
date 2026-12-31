@extends('admin.layout')

@section('title', 'Customers')
@section('heading', 'Registered Customers')

@section('content')
  <div class="bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-[13.5px]">
        <thead class="bg-[#FAF6F0] text-[10.5px] uppercase tracking-[0.14em] text-[#7A665E]">
          <tr>
            <th class="px-5 py-3.5">Name</th>
            <th class="px-4 py-3.5">Email &amp; Phone</th>
            <th class="px-4 py-3.5">Role</th>
            <th class="px-4 py-3.5">Orders</th>
            <th class="px-4 py-3.5">Total Spent</th>
            <th class="px-5 py-3.5">Joined</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F1E8DA]">
          @foreach($customers as $u)
            <tr>
              <td class="px-5 py-3.5 font-semibold text-[#1C0E0B]">{{ $u->name }}</td>
              <td class="px-4 py-3.5">
                <div>{{ $u->email }}</div>
                <div class="text-[11.5px] text-[#8E7A71]">{{ $u->phone ?? '—' }}</div>
              </td>
              <td class="px-4 py-3.5">
                <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold uppercase {{ $u->role === 'admin' ? 'bg-maroon text-[#FAF1E4]' : 'bg-[#F5ECDE] text-maroon' }}">
                  {{ $u->role }}
                </span>
              </td>
              <td class="px-4 py-3.5 font-semibold">{{ $u->orders_count }}</td>
              <td class="px-4 py-3.5 font-semibold tabular-nums">₹{{ number_format((int) $u->orders_sum_total) }}</td>
              <td class="px-5 py-3.5 text-[#7A665E]">{{ $u->created_at->format('d M Y') }}</td>
            </tr>
          @endforeach
        </tbody>
      </table>
    </div>
    @if($customers->hasPages())
      <div class="px-6 py-4 border-t border-sand">{{ $customers->links() }}</div>
    @endif
  </div>
@endsection
