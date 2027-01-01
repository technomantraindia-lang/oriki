@extends('admin.layout')

@section('title', 'Settings')
@section('heading', 'Settings')

@section('topbar-actions')
  @if($maintenanceMode)
    <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[12px] font-semibold text-[#991B1B] shadow-xs">
      <span class="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse"></span>
      Maintenance ON
    </span>
  @else
    <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[12px] font-semibold text-[#065F46] shadow-xs">
      <span class="w-2 h-2 rounded-full bg-[#10B981]"></span>
      Store Live
    </span>
  @endif
@endsection

@section('content')
  <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

    <!-- LEFT (7 cols): Maintenance Mode Control Center -->
    <div class="xl:col-span-7 bg-white rounded-2xl border {{ $maintenanceMode ? 'border-[#FCA5A5]' : 'border-sand' }} shadow-[0_10px_30px_rgba(45,20,12,0.06)] overflow-hidden">
      <!-- Featured Header Banner (explicit inline contrast for dark bg) -->
      <div class="px-6 py-5 flex flex-wrap items-center justify-between gap-4"
           style="background: {{ $maintenanceMode ? 'linear-gradient(135deg, #5C1111 0%, #8B1E1E 100%)' : 'linear-gradient(135deg, #2C070E 0%, #52121F 100%)' }}; border-bottom: 1px solid rgba(200,155,84,0.35);">
        <div class="flex items-center gap-3.5">
          <span class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style="background: rgba(200,155,84,0.2); border: 1px solid rgba(229,193,117,0.45); color: #F5E1A8;">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          </span>
          <div>
            <h2 class="font-serif text-[26px] font-semibold leading-none" style="color: #FCF4E8;">Maintenance Mode</h2>
            <p class="text-[12px] mt-1" style="color: #EBD8BE;">Pause checkout &amp; Add to Bag while keeping browsing live</p>
          </div>
        </div>

        <span class="px-3 py-1 rounded-full text-[10.5px] font-bold tracking-[0.14em] uppercase"
              style="background: {{ $maintenanceMode ? 'rgba(255,255,255,0.18)' : 'rgba(200,155,84,0.22)' }}; color: {{ $maintenanceMode ? '#FFFFFF' : '#F5E1A8' }}; border: 1px solid rgba(255,255,255,0.25);">
          {{ $maintenanceMode ? 'ACTIVE' : 'OFF' }}
        </span>
      </div>

      <form action="{{ route('admin.settings.maintenance') }}" method="POST" class="p-6 space-y-5">
        @csrf
        @method('PUT')

        <!-- Toggle Card -->
        <div class="flex items-center justify-between gap-4 rounded-2xl bg-[#FAF6F0] border border-sand px-5 py-4">
          <div class="min-w-0">
            <p class="text-[14.5px] font-semibold text-[#1C0E0B]">Pause Customer Ordering</p>
            <p class="text-[12px] text-[#7A665E] mt-0.5">
              Turn ON to disable ordering until you switch it OFF manually.
            </p>
          </div>

          <label class="relative inline-flex items-center cursor-pointer shrink-0">
            <input type="checkbox"
                   name="maintenance_mode"
                   value="1"
                   id="maintenanceToggle"
                   {{ $maintenanceMode ? 'checked' : '' }}
                   class="sr-only peer">
            <div class="w-14 h-8 bg-[#D8CBB8] rounded-full peer peer-checked:bg-[#4E0F1B] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-6 after:w-6 after:shadow-sm after:transition-all peer-checked:after:translate-x-6"></div>
          </label>
        </div>

        <!-- Behavior Summary Chips -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11.5px] font-semibold">
          <div class="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] px-3 py-2 flex items-center gap-1.5">
            <span>✓</span><span>Browse Site</span>
          </div>
          <div class="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] px-3 py-2 flex items-center gap-1.5">
            <span>✓</span><span>Login / Wishlist</span>
          </div>
          <div class="rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] px-3 py-2 flex items-center gap-1.5">
            <span>✕</span><span>Add to Bag</span>
          </div>
          <div class="rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] px-3 py-2 flex items-center gap-1.5">
            <span>✕</span><span>Place Order</span>
          </div>
        </div>

        <!-- Editable Message -->
        <div>
          <label for="maintenance_message" class="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A665E] mb-2">
            Customer Notice Message
          </label>
          <textarea id="maintenance_message"
                    name="maintenance_message"
                    rows="3"
                    required
                    maxlength="500"
                    class="w-full rounded-xl border border-sand bg-[#FDFBF7] px-4 py-3 text-[13.5px] text-[#1C0E0B] leading-relaxed focus:outline-none focus:border-maroon focus:bg-white transition-colors"
                    placeholder="Website is under maintenance. Ordering is temporarily paused.">{{ old('maintenance_message', $maintenanceMessage) }}</textarea>
        </div>

        <!-- Live Storefront Preview -->
        <div class="rounded-xl border border-dashed border-[#D6C1A3] bg-[#FDFBF7] p-3.5">
          <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7440] mb-2">Live Banner Preview</p>
          <div class="rounded-lg px-3.5 py-2.5 text-[12px] flex flex-wrap items-center gap-2"
               style="background: #4E0F1B; color: #FAF1E4;">
            <span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-[0.12em]"
                  style="background: #E5C175; color: #24070C;">Maintenance Mode</span>
            <span id="previewMsg" class="leading-snug">{{ old('maintenance_message', $maintenanceMessage) }}</span>
          </div>
        </div>

        <!-- Footer Action Row -->
        <div class="pt-2 border-t border-[#F1E8DA] flex flex-wrap items-center justify-between gap-3">
          <p id="toggleHint" class="text-[12px] font-medium {{ $maintenanceMode ? 'text-[#991B1B]' : 'text-[#065F46]' }}">
            {{ $maintenanceMode ? 'ON — Ordering is paused right now.' : 'OFF — Customers can order normally.' }}
          </p>
          <button type="submit"
                  class="px-6 py-2.5 rounded-full bg-maroon hover:bg-[#661626] text-[#FCF4E8] text-[12.5px] font-semibold tracking-[0.06em] shadow-sm transition-colors">
            Save Settings
          </button>
        </div>
      </form>
    </div>

    <!-- RIGHT (5 cols): Admin Security / Password Card -->
    <div class="xl:col-span-5 bg-white rounded-2xl border border-sand shadow-[0_10px_30px_rgba(45,20,12,0.06)] overflow-hidden">
      <div class="px-6 py-5 bg-gradient-to-r from-[#FDFBF7] to-[#F8F0E4] border-b border-sand flex items-center gap-3.5">
        <span class="w-11 h-11 rounded-xl bg-[#FAF1DF] border border-[#DFC493] text-maroon flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
        </span>
        <div>
          <h2 class="font-serif text-[25px] font-semibold text-maroon leading-none">Admin Security</h2>
          <p class="text-[12px] text-[#7A665E] mt-1">Update your atelier login password</p>
        </div>
      </div>

      <div class="p-6 space-y-5">
        <!-- Signed-in Admin Identity Chip -->
        <div class="rounded-xl bg-[#FAF6F0] border border-sand px-4 py-3 flex items-center gap-3">
          <span class="w-10 h-10 rounded-full bg-gradient-to-br from-[#F3DC9E] via-[#D7A957] to-[#A67830] text-[#22070B] font-serif text-[19px] font-bold flex items-center justify-center shrink-0">
            {{ strtoupper(substr(auth()->user()->name ?? 'A', 0, 1)) }}
          </span>
          <div class="min-w-0">
            <p class="text-[13.5px] font-semibold text-[#1C0E0B] truncate">{{ auth()->user()->name }}</p>
            <p class="text-[11.5px] text-[#7A665E] truncate">{{ auth()->user()->email }}</p>
          </div>
        </div>

        <form action="{{ route('admin.settings.password') }}" method="POST" class="space-y-4">
          @csrf
          @method('PUT')

          @foreach([
            ['id' => 'current_password', 'label' => 'Current Password', 'min' => null, 'hint' => null],
            ['id' => 'password', 'label' => 'New Password', 'min' => 8, 'hint' => 'Minimum 8 characters.'],
            ['id' => 'password_confirmation', 'label' => 'Confirm New Password', 'min' => 8, 'hint' => null],
          ] as $field)
            <div>
              <label for="{{ $field['id'] }}" class="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A665E] mb-1.5">
                {{ $field['label'] }}
              </label>
              <div class="relative">
                <input type="password"
                       id="{{ $field['id'] }}"
                       name="{{ $field['id'] }}"
                       required
                       @if($field['min']) minlength="{{ $field['min'] }}" @endif
                       class="w-full h-11 rounded-xl border border-sand bg-[#FDFBF7] pl-4 pr-11 text-[13.5px] focus:outline-none focus:border-maroon focus:bg-white transition-colors">
                <button type="button"
                        onclick="togglePwd('{{ $field['id'] }}', this)"
                        aria-label="Show password"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A877E] hover:text-maroon transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
              </div>
              @if($field['hint'])
                <p class="text-[11px] text-[#8E7A71] mt-1">{{ $field['hint'] }}</p>
              @endif
            </div>
          @endforeach

          <div class="pt-2">
            <button type="submit"
                    class="w-full py-3 rounded-full bg-maroon hover:bg-[#661626] text-[#FCF4E8] text-[12.5px] font-semibold tracking-[0.08em] uppercase shadow-sm transition-colors">
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <script>
    const toggle = document.getElementById('maintenanceToggle');
    const hint = document.getElementById('toggleHint');
    const msgInput = document.getElementById('maintenance_message');
    const previewMsg = document.getElementById('previewMsg');

    if (toggle && hint) {
      toggle.addEventListener('change', () => {
        if (toggle.checked) {
          hint.className = 'text-[12px] font-medium text-[#991B1B]';
          hint.textContent = 'Ready to turn ON — click "Save Settings" to apply.';
        } else {
          hint.className = 'text-[12px] font-medium text-[#065F46]';
          hint.textContent = 'Ready to turn OFF — click "Save Settings" to resume.';
        }
      });
    }

    if (msgInput && previewMsg) {
      msgInput.addEventListener('input', () => {
        previewMsg.textContent = msgInput.value.trim() || 'Website is under maintenance. Ordering is temporarily paused.';
      });
    }

    function togglePwd(id, btn) {
      const input = document.getElementById(id);
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.classList.toggle('text-maroon', show);
    }
  </script>
@endsection
