@if ($paginator->hasPages())
  <div class="flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
    <p class="text-[12.5px] text-[#7A665E]">
      Showing <strong class="text-maroon">{{ $paginator->firstItem() }}</strong>
      to <strong class="text-maroon">{{ $paginator->lastItem() }}</strong>
      of <strong class="text-maroon">{{ $paginator->total() }}</strong> items
    </p>

    <nav class="inline-flex items-center gap-1.5" aria-label="Pagination">
      {{-- Previous Page Link --}}
      @if ($paginator->onFirstPage())
        <span class="px-3.5 py-2 rounded-full border border-[#EAE0D2] bg-[#FAF6F0] text-[#B5A59B] text-[12px] font-semibold cursor-not-allowed">
          ← Prev
        </span>
      @else
        <a href="{{ $paginator->previousPageUrl() }}" rel="prev"
           class="px-3.5 py-2 rounded-full border border-[#D9C096] bg-white text-maroon text-[12px] font-semibold hover:bg-maroon hover:text-[#FAF1E4] hover:border-maroon transition-colors">
          ← Prev
        </a>
      @endif

      {{-- Page Numbers --}}
      @foreach ($elements as $element)
        @if (is_string($element))
          <span class="px-2 text-[#9A877E] text-[12px]">{{ $element }}</span>
        @endif

        @if (is_array($element))
          @foreach ($element as $page => $url)
            @if ($page == $paginator->currentPage())
              <span aria-current="page"
                    class="min-w-[36px] h-9 px-2.5 rounded-full bg-maroon text-[#FAF1E4] text-[12.5px] font-bold inline-flex items-center justify-center shadow-[0_4px_12px_rgba(78,15,27,0.2)]">
                {{ $page }}
              </span>
            @else
              <a href="{{ $url }}"
                 class="min-w-[36px] h-9 px-2.5 rounded-full border border-[#DFCEB5] bg-white text-[#3C2B25] text-[12.5px] font-semibold inline-flex items-center justify-center hover:border-maroon hover:text-maroon transition-colors">
                {{ $page }}
              </a>
            @endif
          @endforeach
        @endif
      @endforeach

      {{-- Next Page Link --}}
      @if ($paginator->hasMorePages())
        <a href="{{ $paginator->nextPageUrl() }}" rel="next"
           class="px-3.5 py-2 rounded-full border border-[#D9C096] bg-white text-maroon text-[12px] font-semibold hover:bg-maroon hover:text-[#FAF1E4] hover:border-maroon transition-colors">
          Next →
        </a>
      @else
        <span class="px-3.5 py-2 rounded-full border border-[#EAE0D2] bg-[#FAF6F0] text-[#B5A59B] text-[12px] font-semibold cursor-not-allowed">
          Next →
        </span>
      @endif
    </nav>
  </div>
@endif
