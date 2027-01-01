@extends('admin.layout')

@section('title', 'Products')
@section('heading', 'Products Catalog')

@section('topbar-actions')
  <a href="{{ route('admin.products.create') }}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-maroon text-[#FAF1E4] text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#661626] transition-colors">
    <span>+ Add Product</span>
  </a>
@endsection

@section('content')
  <!-- Search & Category Filter -->
  <form method="GET" action="{{ route('admin.products.index') }}" class="mb-6 bg-white rounded-2xl border border-sand p-4 flex flex-col sm:flex-row gap-3">
    <input type="text" name="q" value="{{ request('q') }}" placeholder="Search by name, code (p1), or fabric..." class="flex-1 h-10 px-4 rounded-xl border border-[#DFCEB5] text-[13.5px] focus:outline-none focus:border-maroon">
    <select name="category_id" class="h-10 px-3 rounded-xl border border-[#DFCEB5] text-[13.5px] bg-white focus:outline-none focus:border-maroon">
      <option value="">All Categories</option>
      @foreach($categories as $cat)
        <option value="{{ $cat->id }}" {{ request('category_id') == $cat->id ? 'selected' : '' }}>{{ $cat->name }}</option>
      @endforeach
    </select>
    <button type="submit" class="h-10 px-6 rounded-xl bg-maroon text-white text-[12.5px] font-semibold hover:bg-[#661626]">Filter</button>
    @if(request('q') || request('category_id'))
      <a href="{{ route('admin.products.index') }}" class="h-10 px-4 rounded-xl border border-sand text-[12.5px] font-medium flex items-center justify-center hover:bg-[#FAF6F0]">Reset</a>
    @endif
  </form>

  <!-- Products Table -->
  <div class="bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-[13.5px]">
        <thead class="bg-[#FAF6F0] text-[10.5px] uppercase tracking-[0.14em] text-[#7A665E]">
          <tr>
            <th class="px-5 py-3.5">Product</th>
            <th class="px-4 py-3.5">Category</th>
            <th class="px-4 py-3.5">Price</th>
            <th class="px-4 py-3.5">Stock</th>
            <th class="px-4 py-3.5">Flags</th>
            <th class="px-5 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F1E8DA]">
          @forelse($products as $product)
            <tr class="hover:bg-[#FCF9F4]">
              <td class="px-5 py-3.5">
                <div class="flex items-center gap-3.5">
                  <img src="{{ str_starts_with($product->image, 'http') ? $product->image : url($product->image) }}"
                       alt="{{ $product->name }}"
                       onerror="this.style.visibility='hidden'"
                       class="w-11 h-14 rounded-lg object-cover border border-sand bg-[#F3ECE2] shrink-0">
                  <div class="min-w-0">
                    <p class="font-semibold text-[#1C0E0B] truncate max-w-[260px]">{{ $product->name }}</p>
                    <p class="text-[11.5px] text-[#8E7A71]">Code: {{ $product->code }} · {{ $product->fabric }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3.5">{{ $product->category?->name ?? '—' }}</td>
              <td class="px-4 py-3.5 tabular-nums">
                <span class="font-bold text-maroon">₹{{ number_format($product->price) }}</span>
                @if($product->original_price > $product->price)
                  <span class="block text-[11px] text-[#9A877E] line-through">₹{{ number_format($product->original_price) }}</span>
                @endif
              </td>
              <td class="px-4 py-3.5 tabular-nums">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold {{ $product->stock <= 5 ? 'bg-[#FEF2F2] text-[#991B1B]' : 'bg-[#ECFDF5] text-[#065F46]' }}">
                  {{ $product->stock }}
                </span>
              </td>
              <td class="px-4 py-3.5 space-x-1 whitespace-nowrap">
                @if($product->is_active)
                  <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#ECFDF5] text-[#065F46]">Active</span>
                @else
                  <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-600">Hidden</span>
                @endif
                @if($product->is_new_arrival)
                  <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#FEF3C7] text-[#92400E]">New</span>
                @endif
                @if($product->is_bestseller)
                  <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F5E6EA] text-maroon">Best</span>
                @endif
              </td>
              <td class="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                <a href="{{ route('admin.products.edit', $product) }}" class="inline-flex px-3 py-1.5 rounded-lg border border-[#D9C096] text-[12px] font-semibold text-maroon hover:bg-[#FAF3E8]">Edit</a>
                <form action="{{ route('admin.products.destroy', $product) }}" method="POST" class="inline" onsubmit="return confirm('Delete this product?')">
                  @csrf @method('DELETE')
                  <button type="submit" class="px-3 py-1.5 rounded-lg border border-[#FECACA] text-[12px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2]">Delete</button>
                </form>
              </td>
            </tr>
          @empty
            <tr>
              <td colspan="6" class="px-6 py-10 text-center text-[#8E7A71]">No products found.</td>
            </tr>
          @endforelse
        </tbody>
      </table>
    </div>
    @if($products->hasPages())
      <div class="px-6 py-4 bg-[#FCF9F4] border-t border-sand">
        {{ $products->links('admin.pagination') }}
      </div>
    @endif
  </div>
@endsection
