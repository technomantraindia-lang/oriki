@extends('admin.layout')

@section('title', 'Reviews')
@section('heading', 'Bride Reviews')

@section('content')
  <div class="bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-[13.5px]">
        <thead class="bg-[#F8F5F0] border-b border-sand text-[12px] font-semibold text-[#5C4942]">
          <tr>
            <th class="px-6 py-4">Customer</th>
            <th class="px-4 py-4">Rating</th>
            <th class="px-4 py-4 min-w-[280px]">Review</th>
            <th class="px-4 py-4">Event / Product</th>
            <th class="px-4 py-4">Status</th>
            <th class="px-6 py-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F0E8DC]">
          @forelse($reviews as $rev)
            <tr class="hover:bg-[#FCF9F4] transition-colors align-top">
              <td class="px-6 py-4 whitespace-nowrap">
                <p class="font-semibold text-[#1C0E0B]">{{ $rev->author_name }}</p>
                <p class="text-[11.5px] text-[#8E7A71] mt-0.5">{{ $rev->location ?? 'India' }}</p>
              </td>

              <td class="px-4 py-4 whitespace-nowrap">
                <span class="text-[#C89B54] text-[14px] tracking-wider" title="{{ $rev->rating }}/5">
                  {{ str_repeat('★', $rev->rating) }}
                </span>
                <span class="block text-[11px] text-[#8E7A71] mt-0.5">{{ $rev->rating }}.0 / 5</span>
              </td>

              <td class="px-4 py-4 text-[#3C2B25] leading-relaxed max-w-[420px]">
                “{{ $rev->quote }}”
              </td>

              <td class="px-4 py-4 whitespace-nowrap text-[12.5px] text-[#6B5852]">
                {{ $rev->product?->name ?? ($rev->event ?: 'General') }}
              </td>

              <td class="px-4 py-4 whitespace-nowrap">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold {{ $rev->is_featured ? 'bg-[#E6F7EE] text-[#0E7A46]' : 'bg-[#F3F4F6] text-[#4B5563]' }}">
                  {{ $rev->is_featured ? 'Featured' : 'Hidden' }}
                </span>
              </td>

              <td class="px-6 py-4 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-2">
                  <form action="{{ route('admin.reviews.toggle', $rev) }}" method="POST" class="inline">
                    @csrf @method('PATCH')
                    <button
                      type="submit"
                      class="px-3.5 py-1.5 rounded-lg bg-[#4E0F1B] hover:bg-[#661626] text-[#FAF1E4] text-[12px] font-semibold transition-colors cursor-pointer"
                    >
                      {{ $rev->is_featured ? 'Unfeature' : 'Feature' }}
                    </button>
                  </form>
                  <form action="{{ route('admin.reviews.destroy', $rev) }}" method="POST" class="inline" onsubmit="return confirm('Delete this review?')">
                    @csrf @method('DELETE')
                    <button
                      type="submit"
                      class="px-3.5 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12px] font-semibold transition-colors cursor-pointer"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          @empty
            <tr>
              <td colspan="6" class="px-6 py-12 text-center text-[#8E7A71]">
                No reviews found yet.
              </td>
            </tr>
          @endforelse
        </tbody>
      </table>
    </div>

    @if($reviews->hasPages())
      <div class="px-6 py-4 bg-[#FCF9F4] border-t border-sand">
        {{ $reviews->links('admin.pagination') }}
      </div>
    @endif
  </div>
@endsection
