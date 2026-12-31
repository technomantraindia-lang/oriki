@extends('admin.layout')

@section('title', 'Categories')
@section('heading', 'Categories')

@section('content')
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Add Category Form -->
    <form action="{{ route('admin.categories.store') }}" method="POST" class="lg:col-span-4 bg-white rounded-2xl border border-sand p-6 space-y-4 h-fit shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
      @csrf
      <h2 class="font-serif text-[24px] font-semibold text-maroon">Add Category</h2>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Name *</label>
        <input type="text" name="name" required placeholder="e.g. Dupattas" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px]">
      </div>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Subtitle</label>
        <input type="text" name="subtitle" placeholder="Handwoven Organza & Silk" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px]">
      </div>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Count Label</label>
        <input type="text" name="count_label" placeholder="85+ Styles" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px]">
      </div>
      <div>
        <label class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4942] mb-1">Image Path</label>
        <input type="text" name="image" placeholder="/images/cat-sarees.jpg" class="w-full h-10 px-3.5 rounded-xl border border-[#DFCEB5] text-[13.5px]">
      </div>
      <button type="submit" class="w-full h-10 rounded-full bg-maroon text-white text-[12px] font-semibold tracking-[0.12em] uppercase hover:bg-[#661626]">Create Category</button>
    </form>

    <!-- Category List -->
    <div class="lg:col-span-8 bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-[13.5px]">
          <thead class="bg-[#FAF6F0] text-[10.5px] uppercase tracking-[0.14em] text-[#7A665E]">
            <tr>
              <th class="px-5 py-3.5">Category</th>
              <th class="px-4 py-3.5">Slug</th>
              <th class="px-4 py-3.5">Products</th>
              <th class="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#F1E8DA]">
            @foreach($categories as $cat)
              <tr>
                <td class="px-5 py-3.5">
                  <p class="font-semibold text-[#1C0E0B]">{{ $cat->name }}</p>
                  <p class="text-[11.5px] text-[#8E7A71]">{{ $cat->subtitle }}</p>
                </td>
                <td class="px-4 py-3.5 text-[#7A665E]">{{ $cat->slug }}</td>
                <td class="px-4 py-3.5 font-semibold">{{ $cat->products_count }}</td>
                <td class="px-5 py-3.5 text-right">
                  <form action="{{ route('admin.categories.destroy', $cat) }}" method="POST" onsubmit="return confirm('Delete category and its products?')">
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
