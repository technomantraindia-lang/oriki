@extends('admin.layout')

@section('title', 'Appointments')
@section('heading', 'Bridal Styling Appointments')

@section('content')
  <div class="bg-white rounded-2xl border border-sand overflow-hidden shadow-[0_6px_20px_rgba(45,20,12,0.04)]">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-[13.5px]">
        <thead class="bg-[#FAF6F0] text-[10.5px] uppercase tracking-[0.14em] text-[#7A665E]">
          <tr>
            <th class="px-5 py-3.5">Client</th>
            <th class="px-4 py-3.5">Type &amp; Boutique</th>
            <th class="px-4 py-3.5">Preferred Date</th>
            <th class="px-4 py-3.5">Status</th>
            <th class="px-5 py-3.5 text-right">Update</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F1E8DA]">
          @forelse($appointments as $a)
            <tr>
              <td class="px-5 py-3.5">
                <p class="font-semibold text-[#1C0E0B]">{{ $a->name }}</p>
                <p class="text-[11.5px] text-[#8E7A71]">{{ $a->phone }} {{ $a->email ? '· '.$a->email : '' }}</p>
              </td>
              <td class="px-4 py-3.5">
                <span class="uppercase text-[10.5px] font-bold text-maroon">{{ str_replace('_', ' ', $a->consultation_type) }}</span>
                <p class="text-[12px] text-[#7A665E]">{{ $a->store?->city ?? 'Online Video Call' }}</p>
              </td>
              <td class="px-4 py-3.5">{{ $a->preferred_date?->format('d M Y') ?? 'Flexible' }}</td>
              <td class="px-4 py-3.5">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase bg-[#F5ECDE] text-maroon">{{ $a->status }}</span>
              </td>
              <td class="px-5 py-3.5 text-right">
                <form action="{{ route('admin.appointments.update', $a) }}" method="POST" class="inline-flex gap-2">
                  @csrf @method('PATCH')
                  <select name="status" class="h-8 px-2.5 rounded-lg border border-[#DFCEB5] text-[12px] bg-white">
                    @foreach(['pending', 'confirmed', 'completed', 'cancelled'] as $st)
                      <option value="{{ $st }}" {{ $a->status === $st ? 'selected' : '' }}>{{ ucfirst($st) }}</option>
                    @endforeach
                  </select>
                  <button type="submit" class="h-8 px-3 rounded-lg bg-maroon text-white text-[12px] font-semibold">Save</button>
                </form>
              </td>
            </tr>
          @empty
            <tr>
              <td colspan="5" class="px-6 py-10 text-center text-[#8E7A71]">No styling appointment requests yet.</td>
            </tr>
          @endforelse
        </tbody>
      </table>
    </div>
    @if($appointments->hasPages())
      <div class="px-6 py-4 border-t border-sand">{{ $appointments->links() }}</div>
    @endif
  </div>
@endsection
