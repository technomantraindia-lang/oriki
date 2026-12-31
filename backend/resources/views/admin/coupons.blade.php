@extends('admin.layout')

@section('title', 'Coupons')
@section('heading', 'Discount Coupons')

@section('content')
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <form action="{{ route('admin.coupons.store') }}" method="POST" class="lg:col-span-4 bg-white rounded-2xl border border-sand p-6 space-y-4 h-fit shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
      @csrf
      <h2 class="font-serif text-[24px] font-semibold text-maroon">Create Coupon</h2>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Code *</label>
        <input type="text" name="code" required placeholder="BRIDAL20" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px] uppercase">
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Type</label>
          <select name="type" class="w-full h-10 px-3 rounded-xl border border-[#DFCEB5] text-[13.5px] bg-white">
            <option value="percent">Percent (%)</option>
            <option value="fixed">Fixed (₹)</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Value *</label>
          <input type="number" name="value" required min="1" placeholder="20" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px]">
        </div>
      </div>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Minimum Order (₹)</label>
        <input type="number" name="min_order" value="0" min="0" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px]">
      </div>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Description</label>
        <input type="text" name="description" placeholder="20% off bridal edit" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px]">
      </div>
      <button type="submit" class="w-full h-10 rounded-full bg-maroon text-white text-[12px] font-semibold tracking-[0.12em] uppercase hover:bg-[#661626]">Save Coupon</button>
    </form>

    <div class="lg:col-span-8 bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-[13.5px]">
          <thead class="bg-[#FAF6F0] text-[10.5px] uppercase tracking-[0.14em] text-[#7A665E]">
            <tr>
              <th class="px-5 py-3.5">Code</th>
              <th class="px-4 py-3.5">Discount</th>
              <th class="px-4 py-3.5">Min Order</th>
              <th class="px-4 py-3.5">Status</th>
              <th class="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#F1E8DA]">
            @foreach($coupons as $c)
              <tr>
                <td class="px-5 py-3.5">
                  <span class="font-bold text-maroon tracking-wide">{{ $c->code }}</span>
                  <p class="text-[11.5px] text-[#8E7A71]">{{ $c->description }}</p>
                </td>
                <td class="px-4 py-3.5 font-semibold">{{ $c->type === 'percent' ? $c->value.'%' : '₹'.number_format($c->value) }}</td>
                <td class="px-4 py-3.5">₹{{ number_format($c->min_order) }}</td>
                <td class="px-4 py-3.5">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold {{ $c->is_active ? 'bg-[#ECFDF5] text-[#065F46]' : 'bg-gray-100 text-gray-600' }}">
                    {{ $c->is_active ? 'Active' : 'Disabled' }}
                  </span>
                </td>
                <td class="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                  <form action="{{ route('admin.coupons.toggle', $c) }}" method="POST" class="inline">
                    @csrf @method('PATCH')
                    <button type="submit" class="px-3 py-1.5 rounded-lg border border-sand text-[12px] font-semibold text-maroon hover:bg-[#FAF6F0]">{{ $c->is_active ? 'Disable' : 'Enable' }}</button>
                  </form>
                  <form action="{{ route('admin.coupons.destroy', $c) }}" method="POST" class="inline" onsubmit="return confirm('Delete coupon?')">
                    @csrf @method('DELETE')
                    <button type="submit" class="px-3 py-1.5 rounded-lg border border-[#FECACA] text-[12px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2]">Delete</button>
                  </form>
                </td>
              </tr>
            @endforeach
          </tbody>
        </table>
      </div>
    </div>
  </div>
@endsection
