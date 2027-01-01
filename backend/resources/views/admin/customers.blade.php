@extends('admin.layout')

@section('title', 'Customers')
@section('heading', 'Registered Customers')

@section('content')
  <!-- 1. Clean 3-Stat Overview Row -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
    <!-- Total Customers -->
    <div class="rounded-2xl bg-white border border-sand px-5 py-4 shadow-[0_4px_16px_rgba(45,20,12,0.04)] flex items-center justify-between gap-4">
      <div>
        <p class="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">Total Customers</p>
        <p class="font-sans text-[28px] font-bold text-maroon leading-tight mt-1 tabular-nums">{{ $customerStats['total'] }}</p>
      </div>
      <span class="w-11 h-11 rounded-xl bg-[#FAF1DF] border border-[#DFC493] text-maroon flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
      </span>
    </div>

    <!-- Active -->
    <div class="rounded-2xl bg-white border border-sand px-5 py-4 shadow-[0_4px_16px_rgba(45,20,12,0.04)] flex items-center justify-between gap-4">
      <div>
        <p class="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">Active Accounts</p>
        <p class="font-sans text-[28px] font-bold text-[#065F46] leading-tight mt-1 tabular-nums">{{ $customerStats['active'] }}</p>
      </div>
      <span class="w-11 h-11 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      </span>
    </div>

    <!-- Suspended -->
    <div class="rounded-2xl bg-white border border-sand px-5 py-4 shadow-[0_4px_16px_rgba(45,20,12,0.04)] flex items-center justify-between gap-4">
      <div>
        <p class="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">Suspended</p>
        <p class="font-sans text-[28px] font-bold text-[#991B1B] leading-tight mt-1 tabular-nums">{{ $customerStats['suspended'] }}</p>
      </div>
      <span class="w-11 h-11 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>
      </span>
    </div>
  </div>

  <!-- 2. Luxury Customers Table -->
  <div class="bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_8px_28px_rgba(45,20,12,0.05)]">
    <div class="px-6 py-4 bg-gradient-to-r from-[#FDFBF7] to-[#F8F0E4] border-b border-sand flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-[23px] font-semibold text-maroon leading-none">Customer Directory</h2>
        <p class="text-[12px] text-[#7A665E] mt-1">Suspended accounts are signed out instantly and cannot log back in.</p>
      </div>
      <span class="px-3 py-1 rounded-full bg-white border border-sand text-[11.5px] font-semibold text-maroon tabular-nums">
        {{ $customers->total() }} total
      </span>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-[13.5px]">
        <thead>
          <tr class="bg-[#FAF5EE] border-b border-sand text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7A665E]">
            <th class="px-6 py-3.5">Customer</th>
            <th class="px-4 py-3.5">Contact</th>
            <th class="px-4 py-3.5">Status</th>
            <th class="px-4 py-3.5 text-center">Orders</th>
            <th class="px-4 py-3.5 text-right">Total Spent</th>
            <th class="px-4 py-3.5">Joined</th>
            <th class="px-6 py-3.5 text-right">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F1E8DA]">
          @forelse($customers as $u)
            @php
              $initial = strtoupper(substr($u->name ?? 'C', 0, 1));
              $toggleUrl = route('admin.customers.toggle-suspend', $u);
            @endphp
            <tr class="transition-colors {{ $u->is_suspended ? 'bg-[#FEF2F2]/35 hover:bg-[#FEF2F2]/60' : 'hover:bg-[#FCF9F4]' }}">
              <!-- Avatar + Name -->
              <td class="px-6 py-4">
                <div class="flex items-center gap-3.5">
                  <span class="w-10 h-10 rounded-full flex items-center justify-center font-serif text-[19px] font-bold shrink-0 shadow-sm {{ $u->is_suspended ? 'bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]' : 'bg-gradient-to-br from-[#F3DC9E] via-[#D7A957] to-[#A67830] text-[#22070B]' }}">
                    {{ $initial }}
                  </span>
                  <div class="min-w-0">
                    <p class="font-semibold text-[14px] text-[#1C0E0B] truncate">{{ $u->name }}</p>
                    <p class="text-[11px] uppercase tracking-[0.1em] text-[#9A7440] font-semibold mt-0.5">Customer</p>
                  </div>
                </div>
              </td>

              <!-- Contact -->
              <td class="px-4 py-4">
                <div class="flex items-center gap-1.5 text-[13px] text-[#2E201C]">
                  <svg class="w-3.5 h-3.5 text-[#C89B54] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  <span>{{ $u->email }}</span>
                </div>
                <div class="flex items-center gap-1.5 text-[11.5px] text-[#8E7A71] mt-1">
                  <svg class="w-3.5 h-3.5 text-[#C89B54]/80 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  <span>{{ $u->phone ?? '—' }}</span>
                </div>
              </td>

              <!-- Status Dot Pill -->
              <td class="px-4 py-4 whitespace-nowrap">
                @if($u->is_suspended)
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#DC2626]"></span>
                    Suspended
                  </span>
                @else
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                    Active
                  </span>
                @endif
              </td>

              <!-- Orders -->
              <td class="px-4 py-4 text-center">
                <span class="inline-flex items-center justify-center min-w-[30px] h-7 px-2 rounded-lg bg-[#FAF5EE] border border-[#EADCCB] font-semibold text-[#3A2823] tabular-nums">
                  {{ $u->orders_count }}
                </span>
              </td>

              <!-- Total Spent -->
              <td class="px-4 py-4 text-right font-bold text-[14px] text-maroon tabular-nums whitespace-nowrap">
                ₹{{ number_format((int) $u->orders_sum_total) }}
              </td>

              <!-- Joined -->
              <td class="px-4 py-4 text-[#6B5852] whitespace-nowrap">
                {{ $u->created_at->format('d M Y') }}
              </td>

              <!-- Action Button -->
              <td class="px-6 py-4 text-right whitespace-nowrap">
                <button type="button"
                        data-url="{{ $toggleUrl }}"
                        data-name="{{ $u->name }}"
                        data-suspended="{{ $u->is_suspended ? '1' : '0' }}"
                        onclick="openSuspendModal(this)"
                        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold border transition-all shadow-sm cursor-pointer {{ $u->is_suspended ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] hover:bg-[#065F46] hover:text-white hover:border-[#065F46]' : 'bg-white border-[#FCA5A5] text-[#991B1B] hover:bg-[#991B1B] hover:text-white hover:border-[#991B1B]' }}">
                  @if($u->is_suspended)
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                    <span>Activate</span>
                  @else
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>
                    <span>Suspend</span>
                  @endif
                </button>
              </td>
            </tr>
          @empty
            <tr>
              <td colspan="7" class="px-6 py-14 text-center">
                <p class="font-serif text-[23px] font-semibold text-maroon">No customers yet</p>
                <p class="text-[12.5px] text-[#7A665E] mt-1">New storefront sign-ups will appear here automatically.</p>
              </td>
            </tr>
          @endforelse
        </tbody>
      </table>
    </div>

    @if($customers->hasPages())
      <div class="px-6 py-4 bg-[#FCF9F4] border-t border-sand">
        {{ $customers->links('admin.pagination') }}
      </div>
    @endif
  </div>

  <!-- Custom Luxury Confirm Modal -->
  <div id="suspendModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
    <div class="w-full max-w-[420px] rounded-2xl bg-white border border-sand shadow-[0_24px_60px_rgba(30,6,9,0.28)] overflow-hidden">
      <div class="px-6 pt-6 pb-4 flex items-start gap-4">
        <span id="modalIconWrap" class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"></span>
        <div>
          <h3 id="modalTitle" class="font-serif text-[25px] font-semibold text-maroon leading-tight"></h3>
          <p id="modalDesc" class="text-[13px] text-[#6B5852] mt-1 leading-relaxed"></p>
        </div>
      </div>

      <div class="px-6 py-4 bg-[#FAF6F0] border-t border-sand flex items-center justify-end gap-2.5">
        <button type="button" onclick="closeSuspendModal()"
                class="px-4 py-2 rounded-full border border-sand bg-white text-[12.5px] font-semibold text-[#5C4942] hover:bg-[#F5ECDE] transition-colors">
          Cancel
        </button>
        <form id="suspendForm" method="POST">
          @csrf
          @method('PATCH')
          <button id="modalConfirmBtn" type="submit"
                  class="px-5 py-2 rounded-full text-[12.5px] font-semibold text-white shadow-sm transition-colors">
          </button>
        </form>
      </div>
    </div>
  </div>

  <script>
    function openSuspendModal(btn) {
      const url = btn.dataset.url;
      const name = btn.dataset.name;
      const isSuspended = btn.dataset.suspended === '1';

      document.getElementById('suspendForm').action = url;

      const iconWrap = document.getElementById('modalIconWrap');
      const title = document.getElementById('modalTitle');
      const desc = document.getElementById('modalDesc');
      const confirmBtn = document.getElementById('modalConfirmBtn');

      if (isSuspended) {
        iconWrap.className = 'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46]';
        iconWrap.innerHTML = '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
        title.textContent = 'Activate Account?';
        desc.textContent = name + ' will be able to sign in and place orders again.';
        confirmBtn.className = 'px-5 py-2 rounded-full text-[12.5px] font-semibold text-white bg-[#065F46] hover:bg-[#047857] shadow-sm transition-colors';
        confirmBtn.textContent = 'Yes, Activate';
      } else {
        iconWrap.className = 'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B]';
        iconWrap.innerHTML = '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>';
        title.textContent = 'Suspend Account?';
        desc.textContent = name + ' will be logged out immediately and blocked from signing in until reactivated.';
        confirmBtn.className = 'px-5 py-2 rounded-full text-[12.5px] font-semibold text-white bg-[#991B1B] hover:bg-[#7F1D1D] shadow-sm transition-colors';
        confirmBtn.textContent = 'Yes, Suspend';
      }

      const modal = document.getElementById('suspendModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeSuspendModal() {
      const modal = document.getElementById('suspendModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.getElementById('suspendModal').addEventListener('click', (e) => {
      if (e.target.id === 'suspendModal') closeSuspendModal();
    });
  </script>
@endsection
