<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Login — ORIKI Couture</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: "Plus Jakarta Sans", system-ui, sans-serif; }
    .font-serif { font-family: "Cormorant Garamond", Georgia, serif; }
  </style>
</head>
<body class="min-h-screen bg-gradient-to-br from-[#190609] via-[#3A0D14] to-[#140406] flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">

  <!-- Ambient gold glow -->
  <div class="pointer-events-none fixed -left-24 -top-24 w-96 h-96 rounded-full bg-[#7A1D2B]/35 blur-3xl"></div>
  <div class="pointer-events-none fixed -right-24 -bottom-24 w-96 h-96 rounded-full bg-[#C89B54]/18 blur-3xl"></div>
  <div class="pointer-events-none hidden lg:block fixed inset-5 rounded-3xl border border-[#DFBD80]/15"></div>

  <!-- Login Card -->
  <div class="relative z-10 w-full max-w-[440px] rounded-[24px] bg-gradient-to-b from-white to-[#FAF3E8] border border-[#E5C175]/55 shadow-[0_32px_80px_rgba(0,0,0,0.55)] p-8 sm:p-10">
    <!-- Glowing top gold streak -->
    <div class="pointer-events-none absolute -top-[1px] left-[25%] w-[50%] h-[2px] bg-gradient-to-r from-transparent via-[#F6E4B0] to-transparent shadow-[0_0_16px_2px_rgba(230,188,99,0.75)]"></div>

    <!-- Brand -->
    <div class="text-center mb-7">
      <div class="inline-flex items-center justify-center gap-2.5 text-[#4E0F1B]">
        <svg viewBox="0 0 36 36" fill="none" class="w-8 h-8 text-[#C89B54]">
          <path d="M18 3 C20.5 11, 25 15.5, 33 18 C25 20.5, 20.5 25, 18 33 C15.5 25, 11 20.5, 3 18 C11 15.5, 15.5 11, 18 3 Z" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="18" cy="18" r="2.2" fill="currentColor"/>
        </svg>
        <span class="font-serif text-[30px] font-semibold tracking-[0.2em] leading-none">ORIKI</span>
      </div>
      <h1 class="font-serif text-[34px] font-bold text-[#4E0F1B] leading-tight mt-3">Admin Sign In</h1>
      <p class="text-[13px] text-[#7A665E] mt-1">Manage products, orders, bridal bookings &amp; store settings.</p>
    </div>

    @if(session('error'))
      <div class="mb-5 px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[13px] font-medium">
        {{ session('error') }}
      </div>
    @endif

    @if(session('success'))
      <div class="mb-5 px-4 py-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[13px] font-medium">
        {{ session('success') }}
      </div>
    @endif

    <form action="{{ route('admin.login.submit') }}" method="POST" class="space-y-4">
      @csrf
      <div>
        <label class="block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#4E3B34] mb-1.5">Email Address</label>
        <input
          type="email"
          name="email"
          value="{{ old('email', 'admin@oriki.in') }}"
          required
          autofocus
          placeholder="admin@oriki.in"
          class="w-full h-[46px] px-4 rounded-xl bg-white border border-[#DEC9AA] text-[14px] text-[#1E1311] focus:outline-none focus:border-[#4E0F1B] transition-colors"
        >
      </div>

      <div>
        <label class="block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#4E3B34] mb-1.5">Password</label>
        <input
          type="password"
          name="password"
          required
          placeholder="Enter admin password"
          class="w-full h-[46px] px-4 rounded-xl bg-white border border-[#DEC9AA] text-[14px] text-[#1E1311] focus:outline-none focus:border-[#4E0F1B] transition-colors"
        >
      </div>

      <label class="flex items-center gap-2 text-[12.5px] text-[#5E4A42] cursor-pointer select-none">
        <input type="checkbox" name="remember" class="rounded border-[#C8B296] text-[#4E0F1B] focus:ring-[#C89B54]">
        <span>Keep me signed in</span>
      </label>

      <button
        type="submit"
        class="w-full h-[48px] rounded-full bg-gradient-to-r from-[#4E0F1B] via-[#661626] to-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.16em] uppercase hover:brightness-110 transition-all shadow-[0_10px_24px_rgba(78,15,27,0.28)] cursor-pointer"
      >
        Sign In to Admin Panel
      </button>
    </form>

    <!-- Subtle demo hint -->
    <div class="mt-6 pt-5 border-t border-[#E6DAC8] text-center">
      <p class="text-[11px] uppercase tracking-[0.14em] text-[#9A7440] font-semibold mb-1">Default Admin Credentials</p>
      <p class="text-[12.5px] text-[#5C4942]">
        <code class="px-1.5 py-0.5 rounded bg-[#F1E6D6] text-[#4E0F1B]">admin@oriki.in</code>
        <span class="mx-1">/</span>
        <code class="px-1.5 py-0.5 rounded bg-[#F1E6D6] text-[#4E0F1B]">Admin@12345</code>
      </p>
    </div>
  </div>

  <p class="relative z-10 mt-6 text-[11px] tracking-[0.12em] text-[#E6D4BE]/70">
    © 2026 ORIKI · Secure Laravel Admin Portal
  </p>
</body>
</html>
