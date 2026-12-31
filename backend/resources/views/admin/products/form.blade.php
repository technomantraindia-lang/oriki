@extends('admin.layout')

@section('title', $isEdit ? 'Edit Product' : 'Add Product')
@section('heading', $isEdit ? 'Edit Product' : 'Add New Product')

@section('topbar-actions')
  <a href="{{ route('admin.products.index') }}" class="px-4 py-2 rounded-full border border-sand text-[12px] font-semibold text-maroon hover:bg-[#FAF6F0]">← Back to Products</a>
@endsection

@section('content')
  <form action="{{ $isEdit ? route('admin.products.update', $product) : route('admin.products.store') }}"
        method="POST"
        enctype="multipart/form-data"
        class="bg-white rounded-2xl border border-sand p-6 sm:p-8 shadow-[0_6px_20px_rgba(45,20,12,0.04)] max-w-[920px] space-y-6">
    @csrf
    @if($isEdit) @method('PUT') @endif

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Product Code *</label>
        <input type="text" name="code" value="{{ old('code', $product->code) }}" required placeholder="e.g. p13" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Badge</label>
        <input type="text" name="badge" value="{{ old('badge', $product->badge) }}" placeholder="Bestseller / New / Limited" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div class="sm:col-span-2">
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Product Name *</label>
        <input type="text" name="name" value="{{ old('name', $product->name) }}" required placeholder="Mehraab Maroon Velvet Bridal Lehenga" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Category *</label>
        <select name="category_id" required class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] bg-white focus:outline-none focus:border-maroon">
          <option value="">Select Category</option>
          @foreach($categories as $cat)
            <option value="{{ $cat->id }}" {{ old('category_id', $product->category_id) == $cat->id ? 'selected' : '' }}>{{ $cat->name }}</option>
          @endforeach
        </select>
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Occasion</label>
        <select name="occasion_id" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] bg-white focus:outline-none focus:border-maroon">
          <option value="">None</option>
          @foreach($occasions as $occ)
            <option value="{{ $occ->id }}" {{ old('occasion_id', $product->occasion_id) == $occ->id ? 'selected' : '' }}>{{ $occ->name }}</option>
          @endforeach
        </select>
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Selling Price (₹) *</label>
        <input type="number" name="price" value="{{ old('price', $product->price) }}" required min="1" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Original MRP (₹)</label>
        <input type="number" name="original_price" value="{{ old('original_price', $product->original_price) }}" min="1" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Stock Quantity *</label>
        <input type="number" name="stock" value="{{ old('stock', $product->stock ?? 20) }}" required min="0" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Fabric</label>
        <input type="text" name="fabric" value="{{ old('fabric', $product->fabric) }}" placeholder="Pure Micro Velvet · Zardozi" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div class="sm:col-span-2">
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Color Hex Codes (comma separated)</label>
        <input type="text" name="colors_csv" value="{{ old('colors_csv', implode(', ', $product->colors ?? ['#58131A', '#C89B54'])) }}" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Upload Product Image</label>
        <input type="file" name="image_file" accept="image/*" class="w-full px-3 py-2 rounded-xl border border-[#DFCEB5] text-[13px] bg-[#FAF6F0]">
      </div>

      <div>
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Or Image Path / URL</label>
        <input type="text" name="image_url" value="{{ old('image_url', $product->image) }}" placeholder="/images/cat-sarees.jpg" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
      </div>

      <div class="sm:col-span-2">
        <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Description</label>
        <textarea name="description" rows="3" class="w-full p-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">{{ old('description', $product->description) }}</textarea>
      </div>

      <div class="sm:col-span-2 flex flex-wrap gap-6 pt-2">
        <label class="inline-flex items-center gap-2 text-[13.5px] font-medium cursor-pointer">
          <input type="checkbox" name="is_active" value="1" {{ old('is_active', $isEdit ? $product->is_active : true) ? 'checked' : '' }} class="rounded text-maroon">
          <span>Active (Visible on store)</span>
        </label>
        <label class="inline-flex items-center gap-2 text-[13.5px] font-medium cursor-pointer">
          <input type="checkbox" name="is_new_arrival" value="1" {{ old('is_new_arrival', $product->is_new_arrival) ? 'checked' : '' }} class="rounded text-maroon">
          <span>New Arrival</span>
        </label>
        <label class="inline-flex items-center gap-2 text-[13.5px] font-medium cursor-pointer">
          <input type="checkbox" name="is_bestseller" value="1" {{ old('is_bestseller', $product->is_bestseller) ? 'checked' : '' }} class="rounded text-maroon">
          <span>Bestseller</span>
        </label>
      </div>
    </div>

    <div class="pt-4 border-t border-sand flex gap-3">
      <button type="submit" class="px-8 py-3 rounded-full bg-maroon text-[#FAF1E4] text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-[#661626] transition-colors">
        {{ $isEdit ? 'Save Changes' : 'Create Product' }}
      </button>
      <a href="{{ route('admin.products.index') }}" class="px-6 py-3 rounded-full border border-sand text-[12px] font-semibold text-[#5C4942] hover:bg-[#FAF6F0]">Cancel</a>
    </div>
  </form>
@endsection
