@extends('admin.layout')

@section('title', 'Categories')
@section('heading', 'Categories')

@section('topbar-actions')
  <button
    type="button"
    onclick="openCategoryModal()"
    class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-maroon text-[#FAF1E4] text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#661626] transition-all shadow-[0_6px_18px_rgba(78,15,27,0.22)] cursor-pointer"
  >
    <span>+ Add Category</span>
  </button>
@endsection

@section('content')
  <!-- Clean Full-Width Table View (Matches Reference Structure) -->
  <div class="bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-[13.5px]">
        <thead class="bg-[#F8F5F0] border-b border-sand text-[12px] font-semibold text-[#5C4942]">
          <tr>
            <th class="px-6 py-4 w-[96px]">Image</th>
            <th class="px-4 py-4">Name</th>
            <th class="px-4 py-4">Slug</th>
            <th class="px-4 py-4">Products</th>
            <th class="px-4 py-4">Order</th>
            <th class="px-4 py-4">Status</th>
            <th class="px-6 py-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F0E8DC]">
          @forelse($categories as $cat)
            @php
              $imgSrc = str_starts_with($cat->image ?? '', 'http')
                ? $cat->image
                : url($cat->image ?: '/images/cat-sarees.jpg');
              $catPayload = [
                'id' => $cat->id,
                'name' => $cat->name,
                'subtitle' => $cat->subtitle,
                'count_label' => $cat->count_label,
                'image' => $cat->image,
                'image_preview' => $imgSrc,
                'sort_order' => $cat->sort_order,
                'is_active' => $cat->is_active,
                'update_url' => route('admin.categories.update', $cat),
              ];
            @endphp
            <tr class="hover:bg-[#FCF9F4] transition-colors">
              <!-- Image Thumbnail -->
              <td class="px-6 py-3">
                <div class="w-12 h-12 rounded-lg overflow-hidden bg-[#F3ECE2] border border-sand shrink-0">
                  <img
                    src="{{ $imgSrc }}"
                    alt="{{ $cat->name }}"
                    class="w-full h-full object-cover object-[50%_15%]"
                  />
                </div>
              </td>

              <!-- Name & Subtitle -->
              <td class="px-4 py-3">
                <p class="font-semibold text-[#1C0E0B] text-[14px]">{{ $cat->name }}</p>
                @if($cat->subtitle)
                  <p class="text-[11.5px] text-[#8E7A71] mt-0.5">{{ $cat->subtitle }}</p>
                @endif
              </td>

              <!-- Slug -->
              <td class="px-4 py-3 text-[#6B5852]">{{ $cat->slug }}</td>

              <!-- Products Count -->
              <td class="px-4 py-3 font-semibold text-[#1C0E0B] tabular-nums">
                {{ $cat->products_count }}
              </td>

              <!-- Display Order -->
              <td class="px-4 py-3 text-[#6B5852] tabular-nums">#{{ $cat->sort_order }}</td>

              <!-- Status Pill -->
              <td class="px-4 py-3">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold {{ $cat->is_active ? 'bg-[#E6F7EE] text-[#0E7A46]' : 'bg-[#F3F4F6] text-[#4B5563]' }}">
                  {{ $cat->is_active ? 'Active' : 'Hidden' }}
                </span>
              </td>

              <!-- Actions: Edit & Delete -->
              <td class="px-6 py-3 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-2">
                  <button
                    type="button"
                    data-category="{{ json_encode($catPayload) }}"
                    onclick="openCategoryModal(JSON.parse(this.dataset.category))"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#4E0F1B] hover:bg-[#661626] text-[#FAF1E4] text-[12px] font-semibold transition-colors cursor-pointer"
                  >
                    <svg class="w-3.5 h-3.5 text-[#E5C175]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                    <span>Edit</span>
                  </button>

                  <form action="{{ route('admin.categories.destroy', $cat) }}" method="POST" class="inline" onsubmit="return confirm('Delete {{ addslashes($cat->name) }} and its products?')">
                    @csrf @method('DELETE')
                    <button
                      type="submit"
                      class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12px] font-semibold transition-colors cursor-pointer"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      <span>Delete</span>
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          @empty
            <tr>
              <td colspan="7" class="px-6 py-12 text-center text-[#8E7A71]">
                No categories yet. Click <strong>+ Add Category</strong> above to create your first category.
              </td>
            </tr>
          @endforelse
        </tbody>
      </table>
    </div>

    @if($categories->hasPages())
      <div class="px-6 py-4 bg-[#FCF9F4] border-t border-sand">
        {{ $categories->links('admin.pagination') }}
      </div>
    @endif
  </div>

  <!-- ADD / EDIT CATEGORY MODAL POPUP -->
  <div
    id="category-modal"
    class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-[#140508]/65 backdrop-blur-xs"
    onclick="if (event.target === this) closeCategoryModal()"
  >
    <div class="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto rounded-[22px] bg-gradient-to-b from-white to-[#FAF3E8] border border-[#E5C175]/60 shadow-[0_30px_80px_rgba(0,0,0,0.45)] p-6 sm:p-7">
      <!-- Top Gold Glow Line -->
      <div class="pointer-events-none absolute -top-[1px] left-[25%] w-[50%] h-[2px] bg-gradient-to-r from-transparent via-[#F5E1A8] to-transparent"></div>

      <div class="flex items-center justify-between pb-4 border-b border-sand">
        <div>
          <p class="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9A7440]">Catalog Manager</p>
          <h2 id="cat-modal-title" class="font-serif text-[30px] font-semibold text-maroon leading-none mt-1">
            Add New Category
          </h2>
        </div>
        <button
          type="button"
          onclick="closeCategoryModal()"
          aria-label="Close modal"
          class="w-9 h-9 rounded-full border border-sand bg-white text-[#5C4942] hover:text-maroon hover:border-maroon flex items-center justify-center text-xl leading-none cursor-pointer"
        >&times;</button>
      </div>

      <form
        id="cat-form"
        action="{{ route('admin.categories.store') }}"
        method="POST"
        enctype="multipart/form-data"
        class="mt-5 space-y-4"
      >
        @csrf
        <input type="hidden" id="cat-method" name="_method" value="POST" disabled>

        <!-- Image Upload + Live Preview -->
        <div class="flex items-center gap-4 p-3.5 rounded-2xl bg-[#FAF6F0] border border-dashed border-[#D6B882]">
          <div class="w-20 h-24 rounded-xl overflow-hidden bg-[#EFE6D8] border border-sand shrink-0 flex items-center justify-center relative">
            <img id="cat-preview-img" src="" alt="Category Preview" class="w-full h-full object-cover object-top hidden">
            <div id="cat-preview-empty" class="flex flex-col items-center justify-center text-[#9A7440] text-center px-1">
              <svg class="w-6 h-6 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <span class="text-[9px] font-medium mt-1 opacity-80">No Image</span>
            </div>
          </div>
          <div class="flex-1 min-w-0 space-y-2">
            <label class="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">
              Category Image (Upload)
            </label>
            <input
              type="file"
              id="cat-image-file"
              name="image_file"
              accept="image/*"
              onchange="previewCategoryFile(this)"
              class="block w-full text-[12px] text-[#5C4942] file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-maroon file:text-[#FAF1E4] hover:file:bg-[#661626] file:cursor-pointer cursor-pointer"
            >
            <p class="text-[11px] text-[#8E7A71]">JPG, PNG or WEBP · Max 4 MB</p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">
              Category Name *
            </label>
            <input
              type="text"
              id="cat-name"
              name="name"
              required
              placeholder="e.g. Dupattas"
              class="w-full h-11 px-4 rounded-xl bg-white border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon"
            >
          </div>

          <div class="sm:col-span-2">
            <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">
              Subtitle
            </label>
            <input
              type="text"
              id="cat-subtitle"
              name="subtitle"
              placeholder="Handwoven Organza & Silk"
              class="w-full h-11 px-4 rounded-xl bg-white border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon"
            >
          </div>

          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">
              Count Label
            </label>
            <input
              type="text"
              id="cat-count-label"
              name="count_label"
              placeholder="120+ Styles"
              class="w-full h-11 px-4 rounded-xl bg-white border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon"
            >
          </div>

          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">
              Display Order
            </label>
            <input
              type="number"
              id="cat-sort-order"
              name="sort_order"
              min="0"
              placeholder="1"
              class="w-full h-11 px-4 rounded-xl bg-white border border-[#DFCEB5] text-[14px] focus:outline-none focus:border-maroon"
            >
          </div>
        </div>

        <label class="inline-flex items-center gap-2 text-[13px] font-medium text-[#3C2B25] cursor-pointer pt-1">
          <input type="checkbox" id="cat-is-active" name="is_active" value="1" checked class="rounded text-maroon">
          <span>Active (Visible on storefront)</span>
        </label>

        <div class="pt-4 border-t border-sand flex items-center justify-end gap-3">
          <button
            type="button"
            onclick="closeCategoryModal()"
            class="px-5 py-2.5 rounded-full border border-sand bg-white text-[12px] font-semibold text-[#5C4942] hover:bg-[#FAF6F0] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            id="cat-submit-btn"
            class="px-7 py-2.5 rounded-full bg-maroon text-[#FAF1E4] text-[12px] font-semibold tracking-[0.12em] uppercase hover:bg-[#661626] transition-colors shadow-[0_6px_16px_rgba(78,15,27,0.22)] cursor-pointer"
          >
            Create Category
          </button>
        </div>
      </form>
    </div>
  </div>

  <script>
    const modal = document.getElementById('category-modal');
    const form = document.getElementById('cat-form');
    const methodInput = document.getElementById('cat-method');
    const titleEl = document.getElementById('cat-modal-title');
    const submitBtn = document.getElementById('cat-submit-btn');
    const previewImg = document.getElementById('cat-preview-img');
    const previewEmpty = document.getElementById('cat-preview-empty');
    const storeUrl = @json(route('admin.categories.store'));

    function setPreview(src) {
      if (src) {
        previewImg.src = src;
        previewImg.classList.remove('hidden');
        previewEmpty.classList.add('hidden');
      } else {
        previewImg.src = '';
        previewImg.classList.add('hidden');
        previewEmpty.classList.remove('hidden');
      }
    }

    function openCategoryModal(cat = null) {
      document.getElementById('cat-image-file').value = '';
      if (cat) {
        titleEl.textContent = 'Edit Category';
        submitBtn.textContent = 'Save Changes';
        form.action = cat.update_url;
        methodInput.disabled = false;
        methodInput.value = 'PUT';
        document.getElementById('cat-name').value = cat.name || '';
        document.getElementById('cat-subtitle').value = cat.subtitle || '';
        document.getElementById('cat-count-label').value = cat.count_label || '';
        document.getElementById('cat-sort-order').value = cat.sort_order ?? '';
        document.getElementById('cat-is-active').checked = Boolean(cat.is_active);
        setPreview(cat.image_preview || '');
      } else {
        titleEl.textContent = 'Add New Category';
        submitBtn.textContent = 'Create Category';
        form.action = storeUrl;
        methodInput.disabled = true;
        document.getElementById('cat-name').value = '';
        document.getElementById('cat-subtitle').value = '';
        document.getElementById('cat-count-label').value = '';
        document.getElementById('cat-sort-order').value = '';
        document.getElementById('cat-is-active').checked = true;
        setPreview('');
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeCategoryModal() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function previewCategoryFile(input) {
      if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(input.files[0]);
      } else {
        setPreview('');
      }
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeCategoryModal();
    });
  </script>
@endsection
