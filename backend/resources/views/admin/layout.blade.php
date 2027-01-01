<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>@yield('title', 'Admin Panel') — ORIKI Couture</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
          },
          colors: {
            maroon: '#4E0F1B',
            'maroon-deep': '#24070C',
            gold: '#C89B54',
            'gold-soft': '#E5C175',
            ivory: '#FAF6F0',
            sand: '#E8DAC6',
          }
        }
      }
    }
  </script>
  <style>
    body { font-family: "Plus Jakarta Sans", system-ui, sans-serif; background: #FAF6F0; color: #231714; }
    .font-serif { font-family: "Cormorant Garamond", Georgia, serif; }
  </style>
</head>
<body class="min-h-screen flex bg-ivory">

  <!-- Mobile Overlay -->
  <div id="sidebar-overlay" onclick="toggleSidebar()" class="fixed inset-0 z-30 bg-black/50 hidden lg:hidden"></div>

  <!-- Sidebar -->
  <aside id="sidebar" class="fixed lg:sticky top-0 left-0 z-40 h-screen w-[258px] shrink-0 bg-gradient-to-b from-[#1E0609] via-[#310A11] to-[#1A0508] text-[#F5E7CE] border-r border-[#C89B54]/25 flex flex-col -translate-x-full lg:translate-x-0 transition-transform duration-300">
    <!-- Brand -->
    <div class="px-6 py-6 border-b border-[#C89B54]/20 flex items-center justify-between">
      <a href="{{ route('admin.dashboard') }}" class="flex items-center gap-3">
        <svg viewBox="0 0 36 36" fill="none" class="w-8 h-8 text-[#E5C175] shrink-0">
          <path d="M18 3 C20.5 11, 25 15.5, 33 18 C25 20.5, 20.5 25, 18 33 C15.5 25, 11 20.5, 3 18 C11 15.5, 15.5 11, 18 3 Z" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="18" cy="18" r="2.2" fill="currentColor"/>
        </svg>
        <div>
          <span class="font-serif text-[26px] font-semibold tracking-[0.18em] leading-none block text-[#FCF4E8]">ORIKI</span>
          <span class="text-[9px] tracking-[0.28em] uppercase text-[#E5C175] block mt-1">Admin Atelier</span>
        </div>
      </a>
      <button onclick="toggleSidebar()" class="lg:hidden text-[#E5C175] text-xl leading-none">&times;</button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto px-3.5 py-5 space-y-1 text-[13.5px]">
      @php
        $nav = [
          ['route' => 'admin.dashboard', 'match' => 'admin.dashboard', 'label' => 'Dashboard', 'icon' => 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0h6'],
          ['route' => 'admin.products.index', 'match' => 'admin.products.*', 'label' => 'Products', 'icon' => 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'],
          ['route' => 'admin.categories.index', 'match' => 'admin.categories.*', 'label' => 'Categories', 'icon' => 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z'],
          ['route' => 'admin.orders.index', 'match' => 'admin.orders.*', 'label' => 'Orders', 'icon' => 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z'],
          ['route' => 'admin.revenue.index', 'match' => 'admin.revenue.*', 'label' => 'Revenue', 'icon' => 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'],
          ['route' => 'admin.reviews.index', 'match' => 'admin.reviews.*', 'label' => 'Reviews', 'icon' => 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z'],
          ['route' => 'admin.customers.index', 'match' => 'admin.customers.*', 'label' => 'Customers', 'icon' => 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'],
          ['route' => 'admin.settings.index', 'match' => 'admin.settings.*', 'label' => 'Settings', 'icon' => 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z'],
        ];
      @endphp

      @foreach($nav as $item)
        @php $active = request()->routeIs($item['match']); @endphp
        <a href="{{ route($item['route']) }}"
           class="flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium transition-all {{ $active ? 'bg-gradient-to-r from-[#C89B54]/25 to-[#C89B54]/10 text-[#F7E5B8] border border-[#E5C175]/35 shadow-sm' : 'text-[#E7D6C3]/80 hover:bg-white/5 hover:text-white border border-transparent' }}">
          <svg class="w-[18px] h-[18px] shrink-0 {{ $active ? 'text-[#E5C175]' : 'text-[#C89B54]/75' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="{{ $item['icon'] }}"/>
          </svg>
          <span>{{ $item['label'] }}</span>
        </a>
      @endforeach
    </nav>

    <!-- Footer User & Logout -->
    <div class="p-4 border-t border-[#C89B54]/20 space-y-3">
      <div class="flex items-center gap-3 px-2">
        <div class="w-9 h-9 rounded-full bg-[#C89B54] text-[#1E0609] font-bold text-sm flex items-center justify-center shrink-0">
          {{ strtoupper(substr(auth()->user()->name ?? 'A', 0, 1)) }}
        </div>
        <div class="min-w-0">
          <p class="text-[13px] font-semibold text-white truncate">{{ auth()->user()->name }}</p>
          <p class="text-[11px] text-[#DFC8A6]/75 truncate">{{ auth()->user()->email }}</p>
        </div>
      </div>

      <div class="flex gap-2">
        <a href="http://localhost:5174/" target="_blank" class="flex-1 text-center py-2 px-3 rounded-lg border border-[#C89B54]/35 text-[11.5px] font-semibold text-[#F0D9A3] hover:bg-[#C89B54]/15 transition-colors">
          Storefront ↗
        </a>
        <form action="{{ route('admin.logout') }}" method="POST" class="flex-1">
          @csrf
          <button type="submit" class="w-full py-2 px-3 rounded-lg bg-[#4E0F1B] hover:bg-[#6A1626] border border-[#E5C175]/25 text-[11.5px] font-semibold text-[#FCF4E8] transition-colors">
            Logout
          </button>
        </form>
      </div>
    </div>
  </aside>

  <!-- Main Area -->
  <div class="flex-1 min-w-0 flex flex-col">
    <!-- Topbar -->
    <header class="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-sand px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3 min-w-0">
        <button onclick="toggleSidebar()" class="lg:hidden p-2 -ml-2 rounded-lg border border-sand text-maroon" aria-label="Toggle Menu">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <h1 class="font-serif text-[26px] sm:text-[30px] font-semibold text-maroon leading-none truncate">
          @yield('heading', 'Dashboard')
        </h1>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        @yield('topbar-actions')
      </div>
    </header>

    <!-- Content -->
    <main class="flex-1 p-5 sm:p-8 max-w-[1440px] w-full mx-auto">
      @if(session('success'))
        <div class="mb-6 px-4 py-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[13.5px] font-medium flex items-center justify-between">
          <span>{{ session('success') }}</span>
          <button onclick="this.parentElement.remove()" class="text-[#065F46]/70 hover:text-[#065F46] text-lg leading-none">&times;</button>
        </div>
      @endif

      @if(session('error'))
        <div class="mb-6 px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[13.5px] font-medium">
          {{ session('error') }}
        </div>
      @endif

      @if($errors->any())
        <div class="mb-6 px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[13px]">
          <ul class="list-disc pl-5 space-y-0.5">
            @foreach($errors->all() as $err)
              <li>{{ $err }}</li>
            @endforeach
          </ul>
        </div>
      @endif

      @yield('content')
    </main>
  </div>

  <script>
    function toggleSidebar() {
      document.getElementById('sidebar').classList.toggle('-translate-x-full');
      document.getElementById('sidebar-overlay').classList.toggle('hidden');
    }
  </script>
</body>
</html>
