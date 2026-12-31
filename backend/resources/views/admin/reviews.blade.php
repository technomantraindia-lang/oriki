@extends('admin.layout')

@section('title', 'Reviews')
@section('heading', 'Bride Reviews')

@section('content')
  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    @forelse($reviews as $rev)
      <div class="bg-white rounded-2xl border border-sand p-5 flex flex-col justify-between shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-[#C89B54] text-sm tracking-wider">{{ str_repeat('★', $rev->rating) }}</span>
            <span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold {{ $rev->is_featured ? 'bg-[#ECFDF5] text-[#065F46]' : 'bg-gray-100 text-gray-600' }}">
              {{ $rev->is_featured ? 'Featured' : 'Hidden' }}
            </span>
          </div>
          <p class="text-[13.5px] text-[#2B1A16] leading-relaxed">“{{ $rev->quote }}”</p>
        </div>

        <div class="mt-4 pt-3 border-t border-[#F1E8DA] flex items-center justify-between gap-3">
          <div>
            <p class="font-serif text-[19px] font-semibold text-maroon leading-none">{{ $rev->author_name }}</p>
            <p class="text-[11.5px] text-[#8E7A71] mt-1">{{ $rev->location ?? 'India' }} {{ $rev->event ? '· '.$rev->event : '' }}</p>
          </div>
          <div class="flex gap-2">
            <form action="{{ route('admin.reviews.toggle', $rev) }}" method="POST">
              @csrf @method('PATCH')
              <button type="submit" class="px-3 py-1.5 rounded-lg border border-sand text-[12px] font-semibold text-maroon hover:bg-[#FAF6F0]">
                {{ $rev->is_featured ? 'Unfeature' : 'Feature' }}
              </button>
            </form>
            <form action="{{ route('admin.reviews.destroy', $rev) }}" method="POST" onsubmit="return confirm('Delete review?')">
              @csrf @method('DELETE')
              <button type="submit" class="px-3 py-1.5 rounded-lg border border-[#FECACA] text-[12px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2]">Delete</button>
            </form>
          </div>
        </div>
      </div>
    @empty
      <div class="md:col-span-2 bg-white rounded-2xl border border-sand p-10 text-center text-[#8E7A71]">No reviews found.</div>
    @endforelse
  </div>
  @if($reviews->hasPages())
    <div class="mt-6">{{ $reviews->links() }}</div>
  @endif
@endsection
