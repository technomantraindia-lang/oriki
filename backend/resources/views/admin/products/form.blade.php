@extends('admin.layout')

@section('title', $isEdit ? 'Edit Product' : 'Add Product')
@section('heading', $isEdit ? 'Edit Product' : 'Add New Product')

@section('topbar-actions')
  <a href="{{ route('admin.products.index') }}" class="px-4 py-2 rounded-full border border-sand bg-white text-[12px] font-semibold text-maroon hover:bg-[#FAF6F0]">
    ← Back to Products
  </a>
@endsection

@section('content')
  @php
    $allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
    $selectedSizes = old('sizes', $isEdit && !empty($product->sizes) ? $product->sizes : ['XS', 'S', 'M', 'L', 'XL', 'XXL']);
    $initialColors = old('colors', $isEdit && !empty($product->colors) ? $product->colors : ['#58131A', '#243B2E', '#C89B54']);
    $presetColors = [
      ['hex' => '#58131A', 'name' => 'Royal Maroon'],
      ['hex' => '#184031', 'name' => 'Emerald'],
      ['hex' => '#C89B54', 'name' => 'Antique Gold'],
      ['hex' => '#8A241E', 'name' => 'Rust Crimson'],
      ['hex' => '#471626', 'name' => 'Wine Plum'],
      ['hex' => '#EFE3CD', 'name' => 'Ivory'],
      ['hex' => '#D69A2B', 'name' => 'Marigold'],
      ['hex' => '#747B63', 'name' => 'Sage Olive'],
      ['hex' => '#140B09', 'name' => 'Espresso'],
    ];
    $existingGallery = $isEdit ? ($product->gallery ?? ($product->image ? [$product->image] : [])) : [];
    $mainImgUrl = $isEdit && $product->image
      ? (str_starts_with($product->image, 'http') ? $product->image : url($product->image))
      : '';
  @endphp

  <form
    action="{{ $isEdit ? route('admin.products.update', $product) : route('admin.products.store') }}"
    method="POST"
    enctype="multipart/form-data"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
  >
    @csrf
    @if($isEdit) @method('PUT') @endif

    <!-- LEFT MAIN COLUMN (8 cols): Basic Info + Images Gallery + Details Tabs -->
    <div class="lg:col-span-8 space-y-6">
      <!-- 1. Basic Details -->
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)] space-y-5">
        <div class="pb-3 border-b border-[#F1E8DA]">
          <p class="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9A7440]">Step 01</p>
          <h2 class="font-serif text-[25px] font-semibold text-maroon leading-none mt-1">Product Information</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <input type="text" name="name" value="{{ old('name', $product->name) }}" required placeholder="Vana Emerald Heritage Mehendi Lehenga" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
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

          <div class="sm:col-span-2">
            <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Fabric &amp; Craft</label>
            <input type="text" name="fabric" value="{{ old('fabric', $product->fabric) }}" placeholder="Raw Silk · Resham Embroidery" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
          </div>
        </div>
      </div>

      <!-- 2. Main Cover Image + Multiple Gallery Images Upload -->
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)] space-y-5">
        <div class="pb-3 border-b border-[#F1E8DA]">
          <p class="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9A7440]">Step 02</p>
          <h2 class="font-serif text-[25px] font-semibold text-maroon leading-none mt-1">Product Images &amp; Gallery</h2>
          <p class="text-[12px] text-[#7A665E] mt-1">Upload 1 main cover photo + multiple gallery photos for the product detail page thumbnails.</p>
        </div>

        <!-- Main Cover Upload -->
        <div class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl bg-[#FAF6F0] border border-dashed border-[#D6B882]">
          <div class="w-24 h-28 rounded-xl overflow-hidden bg-[#EFE6D8] border border-sand shrink-0 flex items-center justify-center">
            <img id="main-preview-img" src="{{ $mainImgUrl }}" alt="Main Preview" class="w-full h-full object-cover object-top {{ $mainImgUrl ? '' : 'hidden' }}">
            <div id="main-preview-empty" class="flex flex-col items-center justify-center text-[#9A7440] text-center px-1 {{ $mainImgUrl ? 'hidden' : '' }}">
              <svg class="w-6 h-6 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <span class="text-[9.5px] font-semibold mt-1 opacity-80">Cover Photo</span>
            </div>
          </div>

          <div class="flex-1 space-y-2">
            <label class="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">Main Cover Image</label>
            <input
              type="file"
              name="image_file"
              accept="image/*"
              onchange="previewMainImage(this)"
              class="block w-full text-[12.5px] text-[#5C4942] file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-maroon file:text-[#FAF1E4] hover:file:bg-[#661626] file:cursor-pointer cursor-pointer"
            >
            <p class="text-[11px] text-[#8E7A71]">JPG, PNG or WEBP · Recommended portrait ratio (4:5)</p>
          </div>
        </div>

        <!-- Multiple Gallery Images Upload -->
        <div class="p-4 rounded-2xl bg-[#FCF9F4] border border-dashed border-[#DFCEB5] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">
                Multiple Gallery Images (Thumbnails)
              </label>
              <p class="text-[11.5px] text-[#8E7A71]">Select multiple images together (Close-up, Zari Work, Back View, Styling Look)</p>
            </div>
            <label class="px-4 py-2 rounded-full bg-gradient-to-r from-[#E4B85B] to-[#F2D58E] text-[#1D090B] text-[11px] font-bold tracking-[0.08em] uppercase cursor-pointer hover:brightness-105">
              + Upload Gallery Images
              <input type="file" name="gallery_files[]" accept="image/*" multiple onchange="previewGalleryFiles(this)" class="hidden">
            </label>
          </div>

          <!-- Existing Gallery Images (on Edit) -->
          @if(count($existingGallery) > 0)
            <div class="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-2">
              @foreach($existingGallery as $gImg)
                @php $gSrc = str_starts_with($gImg, 'http') ? $gImg : url($gImg); @endphp
                <div class="relative group rounded-xl overflow-hidden border border-sand aspect-[4/5] bg-[#EFE6D8]" data-gallery-item>
                  <img src="{{ $gSrc }}" alt="Gallery" class="w-full h-full object-cover object-top">
                  <input type="hidden" name="existing_gallery[]" value="{{ $gImg }}">
                  <button
                    type="button"
                    onclick="this.closest('[data-gallery-item]').remove()"
                    title="Remove image"
                    class="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shadow cursor-pointer"
                  >&times;</button>
                </div>
              @endforeach
            </div>
          @endif

          <!-- Live Preview Strip for Newly Selected Multiple Files -->
          <div id="gallery-new-preview" class="hidden grid grid-cols-3 sm:grid-cols-5 gap-3 pt-2"></div>
        </div>
      </div>

      <!-- 3. Description & Material/Care (Powers Product Detail Page Tabs) -->
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)] space-y-5">
        <div class="pb-3 border-b border-[#F1E8DA]">
          <p class="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9A7440]">Step 03</p>
          <h2 class="font-serif text-[25px] font-semibold text-maroon leading-none mt-1">Details Tabs Content</h2>
        </div>

        <div>
          <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Description Tab</label>
          <textarea name="description" rows="4" placeholder="Write the craftsmanship story, silhouette details, lining comfort..." class="w-full p-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">{{ old('description', $product->description) }}</textarea>
        </div>

        <div>
          <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Material &amp; Care Tab</label>
          <textarea name="care_instructions" rows="3" placeholder="Dry clean only. Store folded inside the complimentary breathable muslin bag..." class="w-full p-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">{{ old('care_instructions', $product->care_instructions ?? 'Dry clean only. Store folded inside the complimentary breathable muslin bag away from direct sunlight.') }}</textarea>
        </div>
      </div>
    </div>

    <!-- RIGHT SIDEBAR COLUMN (4 cols): Pricing, Color Picker, Sizes & Visibility -->
    <div class="lg:col-span-4 space-y-6">
      <!-- Pricing & Stock -->
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)] space-y-4">
        <h3 class="font-serif text-[23px] font-semibold text-maroon pb-2.5 border-b border-[#F1E8DA]">Pricing &amp; Inventory</h3>

        <div>
          <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Selling Price (₹) *</label>
          <input type="number" name="price" value="{{ old('price', $product->price) }}" required min="1" placeholder="19990" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] font-semibold text-maroon focus:outline-none focus:border-maroon">
        </div>

        <div>
          <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Original MRP (₹)</label>
          <input type="number" name="original_price" value="{{ old('original_price', $product->original_price) }}" min="1" placeholder="24990" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
        </div>

        <div>
          <label class="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C4942] mb-1.5">Stock Quantity *</label>
          <input type="number" name="stock" value="{{ old('stock', $product->stock ?? 20) }}" required min="0" class="w-full h-11 px-4 rounded-xl border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon">
        </div>
      </div>

      <!-- INTERACTIVE COLOR PICKER -->
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)] space-y-4">
        <div class="pb-2.5 border-b border-[#F1E8DA]">
          <h3 class="font-serif text-[23px] font-semibold text-maroon leading-none">Color Swatches</h3>
          <p class="text-[11.5px] text-[#7A665E] mt-1">Pick custom colors or click Oriki presets below.</p>
        </div>

        <!-- Selected Swatches List (submits as colors[]) -->
        <div id="selected-colors-list" class="flex flex-wrap gap-2.5 min-h-[34px]"></div>

        <!-- Native Visual Color Picker + Add Button -->
        <div class="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFCEB5]">
          <input
            type="color"
            id="color-picker-input"
            value="#4E0F1B"
            class="w-10 h-10 rounded-lg border-0 bg-transparent cursor-pointer shrink-0"
            title="Pick a color"
          >
          <span id="color-picker-hex" class="flex-1 text-[12.5px] font-mono font-semibold text-[#4E3B34] uppercase">#4E0F1B</span>
          <button
            type="button"
            onclick="addColorFromPicker()"
            class="px-3.5 py-2 rounded-lg bg-maroon text-[#FAF1E4] text-[11px] font-semibold uppercase tracking-[0.08em] hover:bg-[#661626] cursor-pointer"
          >
            + Add
          </button>
        </div>

        <!-- One-Click Oriki Presets -->
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A7440] mb-2">Quick Presets</p>
          <div class="flex flex-wrap gap-2">
            @foreach($presetColors as $pc)
              <button
                type="button"
                onclick="addColorSwatch('{{ $pc['hex'] }}')"
                title="{{ $pc['name'] }} ({{ $pc['hex'] }})"
                class="w-7 h-7 rounded-full border border-[#D4C0A5] shadow-xs hover:scale-110 transition-transform cursor-pointer"
                style="background-color: {{ $pc['hex'] }}"
              ></button>
            @endforeach
          </div>
        </div>
      </div>

      <!-- INTERACTIVE SIZE SELECTOR -->
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)] space-y-4">
        <div class="flex items-center justify-between pb-2.5 border-b border-[#F1E8DA]">
          <h3 class="font-serif text-[23px] font-semibold text-maroon leading-none">Available Sizes</h3>
          <button type="button" onclick="toggleAllSizes()" class="text-[11px] font-semibold text-[#9A7440] hover:text-maroon cursor-pointer">
            Select All
          </button>
        </div>

        <div class="grid grid-cols-3 gap-2">
          @foreach($allSizes as $sz)
            @php $checked = in_array($sz, $selectedSizes, true); @endphp
            <label class="cursor-pointer select-none">
              <input type="checkbox" name="sizes[]" value="{{ $sz }}" {{ $checked ? 'checked' : '' }} class="peer sr-only size-checkbox">
              <span class="block text-center py-2.5 px-2 rounded-full border border-[#DFCEB5] bg-white text-[12px] font-semibold text-[#3C2B25] transition-all peer-checked:bg-maroon peer-checked:border-maroon peer-checked:text-[#FAF1E4] peer-checked:shadow-sm hover:border-gold">
                {{ $sz }}
              </span>
            </label>
          @endforeach
        </div>
      </div>

      <!-- Visibility & Flags + Submit -->
      <div class="bg-white rounded-2xl border border-sand p-6 shadow-[0_6px_20px_rgba(45,20,12,0.04)] space-y-4">
        <h3 class="font-serif text-[23px] font-semibold text-maroon pb-2.5 border-b border-[#F1E8DA]">Visibility &amp; Tags</h3>

        <div class="space-y-2.5 text-[13.5px]">
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" name="is_active" value="1" {{ old('is_active', $isEdit ? $product->is_active : true) ? 'checked' : '' }} class="rounded text-maroon">
            <span>Active (Visible on store)</span>
          </label>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" name="is_new_arrival" value="1" {{ old('is_new_arrival', $product->is_new_arrival) ? 'checked' : '' }} class="rounded text-maroon">
            <span>Show in New Arrivals</span>
          </label>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" name="is_bestseller" value="1" {{ old('is_bestseller', $product->is_bestseller) ? 'checked' : '' }} class="rounded text-maroon">
            <span>Show in Bestsellers</span>
          </label>
        </div>

        <div class="pt-3 border-t border-[#F1E8DA] space-y-2.5">
          <button type="submit" class="w-full py-3 rounded-full bg-maroon text-[#FAF1E4] text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-[#661626] transition-colors shadow-[0_8px_20px_rgba(78,15,27,0.22)] cursor-pointer">
            {{ $isEdit ? 'Save Product Changes' : 'Create Product' }}
          </button>
          <a href="{{ route('admin.products.index') }}" class="block w-full text-center py-2.5 rounded-full border border-sand text-[12px] font-semibold text-[#5C4942] hover:bg-[#FAF6F0]">
            Cancel
          </a>
        </div>
      </div>
    </div>
  </form>

  <script>
    // ---- Main Image Preview ----
    function previewMainImage(input) {
      const img = document.getElementById('main-preview-img');
      const empty = document.getElementById('main-preview-empty');
      if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
          img.classList.remove('hidden');
          empty.classList.add('hidden');
        };
        reader.readAsDataURL(input.files[0]);
      }
    }

    // ---- Multiple Gallery Images Live Preview ----
    function previewGalleryFiles(input) {
      const container = document.getElementById('gallery-new-preview');
      container.innerHTML = '';
      if (!input.files || input.files.length === 0) {
        container.classList.add('hidden');
        return;
      }
      container.classList.remove('hidden');
      Array.from(input.files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const card = document.createElement('div');
          card.className = 'relative rounded-xl overflow-hidden border border-[#C89B54] aspect-[4/5] bg-[#EFE6D8]';
          card.innerHTML = `<img src="${e.target.result}" class="w-full h-full object-cover object-top"><span class="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-maroon/90 text-[#F5E1A8] text-[9px] font-bold">NEW</span>`;
          container.appendChild(card);
        };
        reader.readAsDataURL(file);
      });
    }

    // ---- Interactive Color Picker ----
    const pickerInput = document.getElementById('color-picker-input');
    const pickerHexLabel = document.getElementById('color-picker-hex');
    const colorListEl = document.getElementById('selected-colors-list');
    let selectedColors = @json(array_values($initialColors));

    pickerInput.addEventListener('input', () => {
      pickerHexLabel.textContent = pickerInput.value.toUpperCase();
    });

    function renderColors() {
      colorListEl.innerHTML = '';
      if (selectedColors.length === 0) {
        colorListEl.innerHTML = '<span class="text-[12px] text-[#8E7A71]">No colors added yet. Pick one below.</span>';
        return;
      }
      selectedColors.forEach((hex, idx) => {
        const chip = document.createElement('div');
        chip.className = 'inline-flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full bg-[#FAF6F0] border border-[#DFCEB5] text-[11px] font-mono font-semibold text-[#3C2B25]';
        chip.innerHTML = `
          <input type="hidden" name="colors[]" value="${hex}">
          <span class="w-5 h-5 rounded-full border border-black/15 shrink-0" style="background-color:${hex}"></span>
          <span>${hex.toUpperCase()}</span>
          <button type="button" onclick="removeColorSwatch(${idx})" class="ml-0.5 text-[#991B1B] font-bold leading-none cursor-pointer">&times;</button>
        `;
        colorListEl.appendChild(chip);
      });
    }

    function addColorSwatch(hex) {
      const normalized = hex.toUpperCase();
      if (!selectedColors.map((c) => c.toUpperCase()).includes(normalized)) {
        selectedColors.push(normalized);
        renderColors();
      }
    }

    function addColorFromPicker() {
      addColorSwatch(pickerInput.value);
    }

    function removeColorSwatch(idx) {
      selectedColors.splice(idx, 1);
      renderColors();
    }

    renderColors();

    // ---- Size Selector Helper ----
    function toggleAllSizes() {
      const boxes = document.querySelectorAll('.size-checkbox');
      const allChecked = Array.from(boxes).every((b) => b.checked);
      boxes.forEach((b) => { b.checked = !allChecked; });
    }
  </script>
@endsection
