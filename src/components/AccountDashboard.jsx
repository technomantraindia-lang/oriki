import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Package,
  ShieldCheck,
  MapPin,
  Sparkles,
  CreditCard,
  Heart,
  Search,
  LogOut,
  ShoppingBag,
  Check,
  Eye,
  Trash2,
  Plus,
  Phone,
  Mail,
  Truck,
  Clock,
  XCircle,
  User,
  Pencil,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { orikiApi, getAuthToken } from '../lib/api';

const STATUS_STYLES = {
  confirmed: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  packed: 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]',
  shipped: 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE]',
  delivered: 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]',
  cancelled: 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]',
};

const CANCEL_WINDOW_MS = 24 * 60 * 60 * 1000;
const TRACK_STEPS = [
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'packed', label: 'Packed' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'delivered', label: 'Delivered' },
];

function OrderTrackBar({ status }) {
  if (status === 'cancelled') {
    return (
      <div className="pt-4 border-t border-[#EFE6DA]">
        <div className="relative flex items-center justify-between px-1">
          <div className="absolute left-5 right-5 top-3 h-[3px] rounded-full bg-[#FCA5A5]" />
          <div className="relative z-10 flex flex-col items-start gap-1.5">
            <span className="w-6 h-6 rounded-full bg-[#0F7A4D] text-white flex items-center justify-center shadow-xs">
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
            <span className="text-[11px] font-semibold text-[#0F7A4D]">Order Placed</span>
          </div>
          <div className="relative z-10 flex flex-col items-end gap-1.5">
            <span className="w-6 h-6 rounded-full bg-[#DC2626] text-white flex items-center justify-center ring-4 ring-[#FEE2E2]">
              <XCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
            </span>
            <span className="text-[11px] font-semibold text-[#991B1B]">Cancelled</span>
          </div>
        </div>
      </div>
    );
  }

  const rawIdx = TRACK_STEPS.findIndex((s) => s.key === status);
  const activeIdx = rawIdx >= 0 ? rawIdx : 0;
  const fillPct = (activeIdx / (TRACK_STEPS.length - 1)) * 100;

  return (
    <div className="pt-4 border-t border-[#EFE6DA]">
      <div className="relative flex items-start justify-between">
        {/* Background track */}
        <div className="absolute left-[12%] right-[12%] top-[11px] h-[3px] rounded-full bg-[#E8DDD0]" />
        {/* Active green progress fill */}
        <div
          className="absolute left-[12%] top-[11px] h-[3px] rounded-full bg-[#0F7A4D] transition-all duration-500"
          style={{ width: `${fillPct * 0.76}%` }}
        />

        {TRACK_STEPS.map((step, idx) => {
          const done = idx <= activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <div key={step.key} className="relative z-10 w-1/4 flex flex-col items-center text-center gap-1.5">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                  done
                    ? `bg-[#0F7A4D] text-white ${isCurrent ? 'ring-4 ring-[#D1FAE5]' : ''}`
                    : 'bg-white border-2 border-[#D8CBB8] text-transparent'
                }`}
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
              </span>
              <span
                className={`text-[10.5px] sm:text-[11.5px] leading-tight ${
                  done ? 'font-semibold text-[#0F7A4D]' : 'font-medium text-[#9A877E]'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getCancelWindow(order) {
  const status = order?.order_status;
  if (!['confirmed', 'packed'].includes(status)) {
    return { canCancel: false, hoursLeft: 0, expired: false };
  }
  const createdMs = new Date(order?.created_at).getTime();
  if (!Number.isFinite(createdMs)) {
    return { canCancel: false, hoursLeft: 0, expired: false };
  }
  const remainingMs = CANCEL_WINDOW_MS - (Date.now() - createdMs);
  if (remainingMs <= 0) {
    return { canCancel: false, hoursLeft: 0, expired: true };
  }
  const hoursLeft = Math.max(1, Math.ceil(remainingMs / (60 * 60 * 1000)));
  return { canCancel: true, hoursLeft, expired: false };
}

const ADDRESS_STORAGE_PREFIX = 'oriki-addresses-';

function loadAddresses(email) {
  try {
    const raw = localStorage.getItem(`${ADDRESS_STORAGE_PREFIX}${email || 'guest'}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function AccountDashboard({
  user,
  cartCount = 0,
  wishlistIds = [],
  onUpdateUser,
  onToggleWishlist,
  onAddToCart,
  onViewProduct,
  onOpenCart,
  onBack,
  onLogout,
}) {
  // Default directly to 'orders' so left sidebar + right open panel show immediately
  const [section, setSection] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [cancellingOrder, setCancellingOrder] = useState(null);
  const [cancelMsg, setCancelMsg] = useState(null);
  const [expandedOrders, setExpandedOrders] = useState({});

  // Order tracker
  const [trackInput, setTrackInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackError, setTrackError] = useState('');

  // Login & security (profile)
  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);

  // Saved addresses (persisted per customer email)
  const [addresses, setAddresses] = useState(() => loadAddresses(user?.email));
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [addrForm, setAddrForm] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    label: 'Home',
  });

  // Payment preference
  const [defaultPay, setDefaultPay] = useState('upi');

  useEffect(() => {
    setProfile({ name: user?.name || '', phone: user?.phone || '' });
    setAddresses(loadAddresses(user?.email));
  }, [user]);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) return;
    setLoadingOrders(true);
    orikiApi
      .getMyOrders()
      .then((res) => setOrders(Array.isArray(res?.data) ? res.data : []))
      .catch(() => setOrders([]))
      .finally(() => setLoadingOrders(false));
  }, [user?.email]);

  const wishlistProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const firstNameRaw = (user?.name || 'Guest').split(' ')[0];
  const firstName = firstNameRaw.charAt(0).toUpperCase() + firstNameRaw.slice(1);
  const displayName = user?.name
    ? user.name.charAt(0).toUpperCase() + user.name.slice(1)
    : firstName;

  const handleCancelOrder = async (orderNumber) => {
    const confirmed = window.confirm(
      `Cancel order ${orderNumber}? Cancelled orders cannot be restored.`
    );
    if (!confirmed) return;

    setCancellingOrder(orderNumber);
    setCancelMsg(null);
    try {
      const res = await orikiApi.cancelOrder(orderNumber);
      const updatedOrder = res?.data;
      setOrders((prev) =>
        prev.map((o) =>
          o.order_number === orderNumber
            ? updatedOrder || { ...o, order_status: 'cancelled' }
            : o
        )
      );
      setTrackedOrder((prev) =>
        prev && prev.order_number === orderNumber
          ? updatedOrder || { ...prev, order_status: 'cancelled' }
          : prev
      );
      setCancelMsg({
        ok: true,
        text: res?.message || `Order ${orderNumber} has been cancelled.`,
      });
    } catch (err) {
      setCancelMsg({
        ok: false,
        text: err.message || 'Could not cancel this order.',
      });
    } finally {
      setCancellingOrder(null);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      if (getAuthToken()) {
        const res = await orikiApi.updateProfile({
          name: profile.name.trim(),
          phone: profile.phone.trim() || null,
        });
        onUpdateUser?.(res.user);
      } else {
        onUpdateUser?.({ ...user, name: profile.name.trim(), phone: profile.phone.trim() });
      }
      setProfileMsg({ ok: true, text: 'Your profile changes have been saved.' });
      setEditingProfile(false);
    } catch (err) {
      setProfileMsg({ ok: false, text: err.message || 'Could not update profile.' });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    const next = [
      { ...addrForm, id: `addr-${Date.now()}`, isDefault: addresses.length === 0 },
      ...addresses,
    ];
    setAddresses(next);
    try {
      localStorage.setItem(`${ADDRESS_STORAGE_PREFIX}${user?.email || 'guest'}`, JSON.stringify(next));
    } catch {}
    setAddrForm({
      fullName: user?.name || '',
      phone: user?.phone || '',
      street: '',
      city: '',
      state: '',
      pincode: '',
      label: 'Home',
    });
    setShowAddAddr(false);
  };

  const handleRemoveAddress = (id) => {
    const next = addresses.filter((a) => a.id !== id);
    setAddresses(next);
    try {
      localStorage.setItem(`${ADDRESS_STORAGE_PREFIX}${user?.email || 'guest'}`, JSON.stringify(next));
    } catch {}
  };

  const handleSetDefaultAddress = (id) => {
    const next = addresses.map((a) => ({ ...a, isDefault: a.id === id }));
    setAddresses(next);
    try {
      localStorage.setItem(`${ADDRESS_STORAGE_PREFIX}${user?.email || 'guest'}`, JSON.stringify(next));
    } catch {}
  };

  const handleTrackOrder = async (e) => {
    e.preventDefault();
    const code = trackInput.trim().toUpperCase();
    if (!code) return;
    setTrackError('');
    setTrackedOrder(null);
    try {
      const res = await orikiApi.trackOrder(code);
      setTrackedOrder(res.data);
    } catch {
      setTrackError(`No order found for "${code}". Please check your order number.`);
    }
  };

  // Amazon-style 3x3 Hub Tiles — unified in Oriki Royal Maroon & Antique Gold palette
  const accountTiles = [
    {
      id: 'orders',
      title: 'Your Orders',
      desc: 'Track, return, cancel an order, download invoice or buy again',
      Icon: Package,
      meta: orders.length ? `${orders.length} order${orders.length > 1 ? 's' : ''}` : null,
    },
    {
      id: 'security',
      title: 'Login & Security',
      desc: 'Edit login details, full name, and mobile number',
      Icon: ShieldCheck,
    },
    {
      id: 'addresses',
      title: 'Your Addresses',
      desc: 'Manage delivery addresses for orders and bridal gifts',
      Icon: MapPin,
      meta: addresses.length ? `${addresses.length} saved` : null,
    },
    {
      id: 'payments',
      title: 'Payment Options',
      desc: 'Manage UPI, Visa, Mastercard, RuPay & COD preferences',
      Icon: CreditCard,
    },
    {
      id: 'wishlist',
      title: 'Your Wishlist',
      desc: 'View, move to bag, and manage your saved couture pieces',
      Icon: Heart,
      meta: wishlistProducts.length ? `${wishlistProducts.length} saved` : null,
    },
    {
      id: 'track',
      title: 'Track a Package',
      desc: 'Check live delivery status with your order number',
      Icon: Truck,
    },
  ];

  const sectionLabels = {
    orders: 'Your Orders',
    security: 'Login & security',
    addresses: 'Your Addresses',
    payments: 'Payment options',
    wishlist: 'Your Wishlist',
    track: 'Track a Package',
  };

  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#1C0E0B]">
      {/* Solid Luxury Top Header */}
      <header className="sticky top-0 z-30 bg-[#1B070A] text-[#FAF1E4] border-b border-[#C89B54]/25">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#F5E7CE] hover:text-[#E5C175] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Store</span>
            <span className="sm:hidden">Store</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="font-serif text-[26px] sm:text-[30px] font-semibold tracking-[0.2em] text-[#FCF4E8] cursor-pointer"
          >
            ORIKI
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-[#E5C175]/35 text-[11.5px] font-semibold text-[#F5E7CE] hover:bg-[#E5C175] hover:text-[#1B070A] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Bag ({cartCount})</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="hidden sm:inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.08em] uppercase text-[#E6D4BE]/85 hover:text-[#F5E1A8] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Luxury Left-Sidebar + Right-Content Layout */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
        {/* Mobile Horizontal Tabs */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-5 border-b border-[#E5D7C3]">
          {accountTiles.map(({ id, title, Icon, meta }) => {
            const active = section === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSection(id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#4E0F1B] text-[#FAF1E4] shadow-sm'
                    : 'bg-white border border-[#E4D3BA] text-[#4E3B34]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{title}</span>
                {meta ? <span className="opacity-80">({meta.split(' ')[0]})</span> : null}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT SIDEBAR: Profile Card + All 9 Royal Gold/Maroon Menu Items */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-[88px] space-y-4">
            {/* Compact Royal Profile Card */}
            <div className="relative overflow-hidden rounded-[18px] bg-gradient-to-br from-[#23070B] via-[#4A0E19] to-[#21060A] border border-[#C89B54]/35 p-5 shadow-[0_14px_34px_rgba(38,10,14,0.16)]">
              <div className="pointer-events-none absolute -top-[1px] left-[20%] w-[60%] h-[2px] bg-gradient-to-r from-transparent via-[#F5E1A8] to-transparent shadow-[0_0_12px_2px_rgba(230,188,99,0.55)]" />
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F3DC9E] via-[#D7A957] to-[#A67830] text-[#22070B] font-serif text-[23px] font-bold flex items-center justify-center shrink-0 ring-2 ring-[#F5E1A8]/35">
                  {firstName.charAt(0)}
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#F4DDA6]">
                    <Sparkles className="w-2.5 h-2.5" />
                    {user?.role === 'admin' ? 'Admin' : 'Member'}
                  </span>
                  <h2 className="font-serif text-[23px] font-semibold text-[#FCF4E8] leading-tight truncate">
                    {displayName}
                  </h2>
                  <p className="text-[11px] text-[#E6D4BE]/70 truncate">{user?.email}</p>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#C89B54]/20 grid grid-cols-3 gap-2 text-center">
                {[
                  { label: 'Orders', value: orders.length, fn: () => setSection('orders') },
                  { label: 'Saved', value: wishlistProducts.length, fn: () => setSection('wishlist') },
                  { label: 'Bag', value: cartCount, fn: onOpenCart },
                ].map((s) => (
                  <button key={s.label} type="button" onClick={s.fn} className="rounded-lg py-1.5 bg-white/[0.06] hover:bg-white/[0.12] transition-colors cursor-pointer">
                    <p className="font-serif text-[18px] font-semibold text-[#F5E1A8] leading-none tabular-nums">{s.value}</p>
                    <p className="text-[8.5px] font-semibold tracking-[0.16em] uppercase text-[#EAD8C3]/75 mt-1">{s.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Sidebar Menu Card */}
            <div className="rounded-[18px] bg-gradient-to-b from-white to-[#FDF9F2] border border-[#E4D3BA] p-2.5 shadow-[0_8px_24px_rgba(62,32,16,0.05)] space-y-1">
              {accountTiles.map(({ id, title, Icon, meta }) => {
                const active = section === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSection(id)}
                    className={`group w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#4E0F1B] text-[#FAF1E4] shadow-[0_8px_20px_rgba(78,15,27,0.2)]'
                        : 'text-[#2B1A16] hover:bg-[#FAF2E6]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? 'bg-[#C89B54]/25 text-[#F4DDA6] border border-[#E5C175]/40'
                            : 'bg-gradient-to-br from-[#FAF1DF] to-[#EFE0C3] border border-[#D8B880]/60 text-[#4E0F1B] group-hover:border-[#C2934B]'
                        }`}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.7} />
                      </span>
                      <span className={`text-[13px] font-semibold truncate ${active ? 'text-[#FCF4E8]' : 'text-[#2B1A16]'}`}>
                        {title}
                      </span>
                    </span>

                    {meta ? (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9.5px] font-semibold shrink-0 ${
                          active
                            ? 'bg-[#E5C175]/25 text-[#F5E1A8]'
                            : 'bg-[#4E0F1B]/8 text-[#4E0F1B]'
                        }`}
                      >
                        {meta.split(' ')[0]}
                      </span>
                    ) : (
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                          active ? 'text-[#E5C175]' : 'text-[#C89B54]/70'
                        }`}
                      />
                    )}
                  </button>
                );
              })}

              <div className="pt-2 mt-2 border-t border-[#EDE0CC] space-y-1">
                {user?.role === 'admin' && (
                  <a
                    href="http://127.0.0.1:8000/admin/login"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FAF1DF] border border-[#D8B880] text-[11px] font-bold tracking-[0.12em] uppercase text-[#4E0F1B] hover:bg-[#EFE0C3]"
                  >
                    Open Admin Panel ↗
                  </a>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center shrink-0">
                    <LogOut className="w-4 h-4 text-[#991B1B]" />
                  </span>
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </aside>

          {/* RIGHT PANEL: Active Section Opens Cleanly Here */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0">
            <div className="rounded-[20px] bg-white border border-[#E4D3BA] shadow-[0_10px_30px_rgba(62,32,16,0.05)] overflow-hidden">
              {/* Right Panel Header */}
              <div className="px-6 sm:px-8 py-5 bg-gradient-to-r from-[#FDFBF7] to-[#F7EFE2] border-b border-[#E8D8C2] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A7440] mb-0.5">
                    <span>Your Account</span>
                    <ChevronRight className="w-3 h-3 text-[#C89B54]" />
                    <span className="text-[#4E0F1B]">{sectionLabels[section]}</span>
                  </div>
                  <h1 className="font-serif text-[30px] sm:text-[36px] font-semibold text-[#4E0F1B] leading-none">
                    {sectionLabels[section]}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#FECACA] text-[11px] font-semibold text-[#991B1B] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              {/* Right Panel Body */}
              <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait">

          {/* ============ YOUR ORDERS ============ */}
          {section === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              {cancelMsg && (
                <div
                  className={`rounded-[10px] border px-4 py-3 text-[13px] font-medium flex items-center justify-between gap-3 ${
                    cancelMsg.ok
                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {cancelMsg.ok ? <Check className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                    <span>{cancelMsg.text}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setCancelMsg(null)}
                    className="text-[11px] font-semibold uppercase opacity-75 hover:opacity-100 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {orders.length > 0 && (
                <div className="rounded-[10px] border border-[#E6D6BC] bg-[#FDF8F0] px-4 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#5C4942]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#4E0F1B]">
                    <Clock className="w-3.5 h-3.5 text-[#C89B54]" />
                    24-Hour Cancellation Policy
                  </span>
                  <span>
                    You can cancel eligible orders within 24 hours of placing them. Cancelled orders cannot be restored.
                  </span>
                </div>
              )}

              {loadingOrders ? (
                <p className="text-[14px] text-[#6B5852]">Loading your orders...</p>
              ) : orders.length === 0 ? (
                <div className="rounded-[10px] border border-[#D5D9D9] bg-[#FCF9F4] p-10 text-center">
                  <Package className="w-10 h-10 text-[#C89B54] mx-auto mb-3" strokeWidth={1.4} />
                  <h2 className="text-[18px] font-semibold text-[#1C0E0B]">No orders yet</h2>
                  <p className="text-[13.5px] text-[#6B5852] mt-1">
                    Looks like you haven’t placed an order yet.
                  </p>
                  <button
                    type="button"
                    onClick={onBack}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.12em] uppercase cursor-pointer"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                orders.map((order) => {
                  const win = getCancelWindow(order);
                  const isCancelling = cancellingOrder === order.order_number;
                  const isClosed = order.order_status === 'delivered' || order.order_status === 'cancelled';
                  const isOpen = isClosed ? Boolean(expandedOrders[order.id]) : true;
                  const firstItem = (order.items || [])[0];
                  const extraCount = Math.max(0, (order.items || []).length - 1);
                  const orderDate = new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

                  if (isClosed) {
                    return (
                      <div key={order.id} className="rounded-xl border border-[#E4D8C7] bg-white overflow-hidden transition-shadow hover:shadow-[0_6px_18px_rgba(62,32,16,0.05)]">
                        {/* Compact Collapsible Dropdown Header */}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedOrders((prev) => ({
                              ...prev,
                              [order.id]: !prev[order.id],
                            }))
                          }
                          className="w-full px-4 sm:px-5 py-3.5 bg-[#FAF6F0] hover:bg-[#F5EFE6] transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            {firstItem?.product_image && (
                              <img
                                src={firstItem.product_image}
                                alt={firstItem.product_name}
                                className="w-11 h-12 rounded-lg object-cover border border-[#E4D8C7] shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="text-[13.5px] font-semibold text-[#1C0E0B] truncate">
                                {firstItem?.product_name || order.order_number}
                                {extraCount > 0 ? ` +${extraCount} more` : ''}
                              </p>
                              <p className="text-[11.5px] text-[#7A665E] mt-0.5 truncate">
                                {order.order_number} · {orderDate}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
                            <span className="hidden sm:inline text-[13.5px] font-bold text-[#4E0F1B] tabular-nums">
                              ₹{Number(order.total).toLocaleString('en-IN')}
                            </span>
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold uppercase border ${STATUS_STYLES[order.order_status] || STATUS_STYLES.confirmed}`}>
                              {order.order_status}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#7A665E] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                            />
                          </div>
                        </button>

                        {/* Expanded Dropdown Body */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden border-t border-[#EAE0D2]"
                            >
                              <div className="p-5 space-y-4">
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px] pb-3 border-b border-[#F1E8DA]">
                                  <div>
                                    <p className="uppercase text-[#8E7A71] text-[10px] font-semibold">Order Placed</p>
                                    <p className="font-medium text-[#1C0E0B]">{orderDate}</p>
                                  </div>
                                  <div>
                                    <p className="uppercase text-[#8E7A71] text-[10px] font-semibold">Total</p>
                                    <p className="font-semibold text-[#1C0E0B] tabular-nums">₹{Number(order.total).toLocaleString('en-IN')}</p>
                                  </div>
                                  <div>
                                    <p className="uppercase text-[#8E7A71] text-[10px] font-semibold">Ship To</p>
                                    <p className="font-medium text-[#4E0F1B] truncate">{order.customer_name}</p>
                                  </div>
                                  <div className="sm:text-right">
                                    <p className="uppercase text-[#8E7A71] text-[10px] font-semibold">Order #</p>
                                    <p className="font-semibold text-[#4E0F1B]">{order.order_number}</p>
                                  </div>
                                </div>

                                {(order.items || []).map((item) => (
                                  <div key={item.id} className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4 min-w-0">
                                      {item.product_image && (
                                        <img src={item.product_image} alt={item.product_name} className="w-16 h-20 rounded-lg object-cover border border-[#E6DACB]" />
                                      )}
                                      <div className="min-w-0">
                                        <p className="font-semibold text-[14.5px] text-[#4E0F1B] truncate">{item.product_name}</p>
                                        <p className="text-[12.5px] text-[#6B5852] mt-0.5">Size: {item.size} · Qty: {item.quantity}</p>
                                      </div>
                                    </div>
                                    <span className="font-semibold text-[14.5px] tabular-nums shrink-0">
                                      ₹{Number(item.line_total).toLocaleString('en-IN')}
                                    </span>
                                  </div>
                                ))}

                                <OrderTrackBar status={order.order_status} />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <div key={order.id} className="rounded-[10px] border border-[#D5D9D9] overflow-hidden">
                      <div className="bg-[#F5EFE6] border-b border-[#E4D8C7] px-5 py-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px]">
                        <div>
                          <p className="uppercase text-[#6B5852] text-[10px] font-semibold">Order Placed</p>
                          <p className="font-medium text-[#1C0E0B]">{orderDate}</p>
                        </div>
                        <div>
                          <p className="uppercase text-[#6B5852] text-[10px] font-semibold">Total</p>
                          <p className="font-semibold text-[#1C0E0B] tabular-nums">₹{Number(order.total).toLocaleString('en-IN')}</p>
                        </div>
                        <div>
                          <p className="uppercase text-[#6B5852] text-[10px] font-semibold">Ship To</p>
                          <p className="font-medium text-[#4E0F1B] truncate">{order.customer_name}</p>
                        </div>
                        <div className="sm:text-right">
                          <p className="uppercase text-[#6B5852] text-[10px] font-semibold">Order #</p>
                          <p className="font-semibold text-[#4E0F1B]">{order.order_number}</p>
                        </div>
                      </div>
                      <div className="p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase border ${STATUS_STYLES[order.order_status] || STATUS_STYLES.confirmed}`}>
                              {order.order_status}
                            </span>
                            {win.canCancel && (
                              <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#92400E]">
                                <Clock className="w-3.5 h-3.5" />
                                Cancel within {win.hoursLeft}h
                              </span>
                            )}
                            {win.expired && (
                              <span className="text-[11.5px] text-[#8B7A72]">
                                Cancellation window closed (24h)
                              </span>
                            )}
                          </div>

                          {win.canCancel && (
                            <button
                              type="button"
                              disabled={isCancelling}
                              onClick={() => handleCancelOrder(order.order_number)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#FCA5A5] bg-white text-[11.5px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2] hover:border-[#DC2626] disabled:opacity-60 transition-colors cursor-pointer"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>{isCancelling ? 'Cancelling...' : 'Cancel Order'}</span>
                            </button>
                          )}
                        </div>

                        {(order.items || []).map((item) => (
                          <div key={item.id} className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 min-w-0">
                              {item.product_image && (
                                <img src={item.product_image} alt={item.product_name} className="w-16 h-20 rounded-lg object-cover border border-[#E6DACB]" />
                              )}
                              <div className="min-w-0">
                                <p className="font-semibold text-[14.5px] text-[#4E0F1B] truncate">{item.product_name}</p>
                                <p className="text-[12.5px] text-[#6B5852] mt-0.5">Size: {item.size} · Qty: {item.quantity}</p>
                              </div>
                            </div>
                            <span className="font-semibold text-[14.5px] tabular-nums shrink-0">
                              ₹{Number(item.line_total).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}

                        {/* Flipkart-style single-line horizontal tracking stepper */}
                        <OrderTrackBar status={order.order_status} />
                      </div>
                    </div>
                  );
                })
              )}
            </motion.div>
          )}

          {/* ============ LOGIN & SECURITY ============ */}
          {section === 'security' && (
            <motion.div key="security" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {profileMsg && (
                <div
                  className={`mb-5 rounded-xl border px-4 py-3 text-[13px] font-medium flex items-center justify-between gap-3 ${
                    profileMsg.ok
                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {profileMsg.ok ? <Check className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                    <span>{profileMsg.text}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setProfileMsg(null)}
                    className="text-[11px] font-semibold uppercase opacity-75 hover:opacity-100 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {/* Clean Editorial Hairline Rows (Zero Nested Boxes) */}
              <div className="divide-y divide-[#EFE6DA] border-t border-b border-[#EFE6DA]">
                {/* Row 1: Full Name */}
                <div className="py-5">
                  {editingProfile === 'name' ? (
                    <form onSubmit={handleSaveProfile} className="space-y-3">
                      <label className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">
                        Full Name
                      </label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          required
                          autoFocus
                          value={profile.name}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                          placeholder="Enter your full name"
                          className="flex-1 h-11 px-4 rounded-full border border-[#D8C5A8] bg-[#FDFBF7] text-[14px] text-[#1C0E0B] focus:outline-none focus:border-[#4E0F1B] focus:bg-white transition-colors"
                        />
                        <div className="flex gap-2 shrink-0">
                          <button
                            type="submit"
                            disabled={savingProfile}
                            className="px-6 h-11 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#661626] disabled:opacity-60 cursor-pointer"
                          >
                            {savingProfile ? 'Saving...' : 'Save'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProfile({ name: user?.name || '', phone: user?.phone || '' });
                              setEditingProfile(false);
                            }}
                            className="px-5 h-11 rounded-full border border-[#DFD2C0] text-[12px] font-semibold text-[#6B5852] hover:bg-[#FAF6F0] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">Full Name</p>
                        <p className="text-[16px] font-medium text-[#1C0E0B] mt-1 truncate">{displayName}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMsg(null);
                          setProfile({ name: user?.name || '', phone: user?.phone || '' });
                          setEditingProfile('name');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DFD2C0] text-[12px] font-semibold text-[#4E0F1B] hover:border-[#4E0F1B] hover:bg-[#FAF6F0] transition-colors shrink-0 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Row 2: Mobile Number */}
                <div className="py-5">
                  {editingProfile === 'phone' ? (
                    <form onSubmit={handleSaveProfile} className="space-y-3">
                      <label className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">
                        Mobile Phone Number
                      </label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="tel"
                          autoFocus
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="flex-1 h-11 px-4 rounded-full border border-[#D8C5A8] bg-[#FDFBF7] text-[14px] text-[#1C0E0B] focus:outline-none focus:border-[#4E0F1B] focus:bg-white transition-colors"
                        />
                        <div className="flex gap-2 shrink-0">
                          <button
                            type="submit"
                            disabled={savingProfile}
                            className="px-6 h-11 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#661626] disabled:opacity-60 cursor-pointer"
                          >
                            {savingProfile ? 'Saving...' : 'Save'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProfile({ name: user?.name || '', phone: user?.phone || '' });
                              setEditingProfile(false);
                            }}
                            className="px-5 h-11 rounded-full border border-[#DFD2C0] text-[12px] font-semibold text-[#6B5852] hover:bg-[#FAF6F0] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">Mobile Number</p>
                        <p className="text-[16px] font-medium text-[#1C0E0B] mt-1 tabular-nums">
                          {user?.phone || <span className="text-[#9A877E] font-normal">Not added yet</span>}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMsg(null);
                          setProfile({ name: user?.name || '', phone: user?.phone || '' });
                          setEditingProfile('phone');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DFD2C0] text-[12px] font-semibold text-[#4E0F1B] hover:border-[#4E0F1B] hover:bg-[#FAF6F0] transition-colors shrink-0 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>{user?.phone ? 'Edit' : 'Add'}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Row 3: Email Address (Locked) */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#9A7440]">Email Address</p>
                    <p className="text-[16px] font-medium text-[#5C4942] mt-1 truncate">{user?.email || ''}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#065F46] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>

              <p className="mt-5 flex items-center gap-2 text-[12px] text-[#8E7A71]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C89B54] shrink-0" />
                <span>Your primary email is locked for security. Name &amp; phone updates apply to all future orders.</span>
              </p>
            </motion.div>
          )}

          {/* ============ YOUR ADDRESSES ============ */}
          {section === 'addresses' && (
            <motion.div key="addresses" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* Amazon-style dashed "+ Add Address" card */}
                <button
                  type="button"
                  onClick={() => setShowAddAddr((v) => !v)}
                  className="min-h-[210px] rounded-[10px] border-2 border-dashed border-[#C7C7C7] hover:border-[#4E0F1B] hover:bg-[#FCF9F4] flex flex-col items-center justify-center gap-2 text-[#5C4942] hover:text-[#4E0F1B] transition-colors cursor-pointer"
                >
                  <Plus className="w-9 h-9 text-[#B0B0B0]" strokeWidth={1.6} />
                  <span className="text-[18px] font-semibold">Add address</span>
                </button>

                {addresses.map((a) => (
                  <div key={a.id} className="min-h-[210px] rounded-[10px] border border-[#D5D9D9] bg-white flex flex-col justify-between overflow-hidden">
                    <div>
                      {a.isDefault && (
                        <div className="px-4 py-2 border-b border-[#E7E7E7] text-[11px] font-semibold text-[#5C4942] bg-[#FAF7F2]">
                          Default address · {a.label}
                        </div>
                      )}
                      <div className="p-4 text-[13.5px] leading-relaxed text-[#2C1D19]">
                        <p className="font-bold">{a.fullName}</p>
                        <p>{a.street}</p>
                        <p>{a.city}, {a.state} {a.pincode}</p>
                        <p className="mt-1 text-[#6B5852]">Phone: {a.phone}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-3.5 flex items-center gap-3 text-[12px] text-[#4E0F1B] font-medium">
                      {!a.isDefault && (
                        <>
                          <button type="button" onClick={() => handleSetDefaultAddress(a.id)} className="hover:underline cursor-pointer">
                            Set as default
                          </button>
                          <span className="text-[#D0D0D0]">|</span>
                        </>
                      )}
                      <button type="button" onClick={() => handleRemoveAddress(a.id)} className="hover:underline text-[#991B1B] cursor-pointer">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {showAddAddr && (
                <form onSubmit={handleSaveAddress} className="max-w-[680px] rounded-[10px] border border-[#D5D9D9] bg-[#FCF9F4] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <h3 className="sm:col-span-2 text-[17px] font-semibold text-[#1C0E0B]">Add a new address</h3>
                  <input required value={addrForm.fullName} onChange={(e) => setAddrForm({ ...addrForm, fullName: e.target.value })} placeholder="Full name" className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] bg-white text-[13.5px]" />
                  <input required value={addrForm.phone} onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })} placeholder="Mobile number" className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] bg-white text-[13.5px]" />
                  <input required value={addrForm.street} onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })} placeholder="Flat, house no., street, landmark" className="sm:col-span-2 h-10 px-3.5 rounded-lg border border-[#C9C9C9] bg-white text-[13.5px]" />
                  <input required value={addrForm.city} onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })} placeholder="City" className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] bg-white text-[13.5px]" />
                  <input required value={addrForm.state} onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })} placeholder="State" className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] bg-white text-[13.5px]" />
                  <input required maxLength={6} value={addrForm.pincode} onChange={(e) => setAddrForm({ ...addrForm, pincode: e.target.value.replace(/\D/g, '') })} placeholder="6-digit pincode" className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] bg-white text-[13.5px]" />
                  <select value={addrForm.label} onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })} className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] bg-white text-[13.5px]">
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Wedding Venue">Wedding Venue</option>
                  </select>
                  <div className="sm:col-span-2 flex gap-3 pt-1">
                    <button type="submit" className="px-6 py-2.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold cursor-pointer">Save address</button>
                    <button type="button" onClick={() => setShowAddAddr(false)} className="px-5 py-2.5 rounded-full border border-[#C9C9C9] text-[12px] font-medium cursor-pointer">Cancel</button>
                  </div>
                </form>
              )}
            </motion.div>
          )}

          {/* ============ PAYMENT OPTIONS ============ */}
          {section === 'payments' && (
            <motion.div key="payments" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[660px] space-y-3">
              {[
                { id: 'upi', title: 'UPI (GPay, PhonePe, Paytm)', desc: 'Fastest instant payment with zero fees' },
                { id: 'card', title: 'Credit / Debit Card (Visa, Mastercard, RuPay)', desc: '100% encrypted checkout' },
                { id: 'netbanking', title: 'Net Banking', desc: 'All major Indian banks supported' },
                { id: 'cod', title: 'Cash on Delivery (COD)', desc: 'Pay comfortably when your outfit arrives' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDefaultPay(m.id)}
                  className={`w-full text-left rounded-[10px] border p-4 flex items-center justify-between gap-4 cursor-pointer ${
                    defaultPay === m.id ? 'border-[#4E0F1B] bg-[#FCF7F0]' : 'border-[#D5D9D9] bg-white hover:bg-[#FAF7F2]'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-[14.5px] text-[#1C0E0B]">{m.title}</p>
                    <p className="text-[12.5px] text-[#6B5852]">{m.desc}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-semibold ${defaultPay === m.id ? 'bg-[#4E0F1B] text-[#FAF1E4]' : 'bg-[#F1ECE6] text-[#6B5852]'}`}>
                    {defaultPay === m.id ? 'Default' : 'Select'}
                  </span>
                </button>
              ))}
            </motion.div>
          )}

          {/* ============ WISHLIST ============ */}
          {section === 'wishlist' && (
            <motion.div key="wishlist" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {wishlistProducts.length === 0 ? (
                <div className="rounded-[10px] border border-[#D5D9D9] bg-[#FCF9F4] p-10 text-center">
                  <Heart className="w-9 h-9 text-[#C89B54] mx-auto mb-2" strokeWidth={1.4} />
                  <p className="text-[17px] font-semibold text-[#1C0E0B]">Your wishlist is empty</p>
                  <button type="button" onClick={onBack} className="mt-4 px-6 py-2.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold uppercase tracking-[0.12em] cursor-pointer">
                    Explore Outfits
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {wishlistProducts.map((p) => (
                    <div key={p.id} className="rounded-[10px] border border-[#D5D9D9] overflow-hidden flex flex-col bg-white">
                      <div className="relative aspect-[4/5] bg-[#F3ECE2]">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover object-top" />
                        <button
                          type="button"
                          onClick={() => onToggleWishlist?.(p.id)}
                          aria-label="Remove from wishlist"
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white text-[#991B1B] flex items-center justify-center shadow cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="font-semibold text-[13.5px] text-[#1C0E0B] line-clamp-1">{p.name}</p>
                          <p className="font-bold text-[#4E0F1B] mt-1 tabular-nums">₹{p.price.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <button type="button" onClick={() => onAddToCart?.(p)} className="py-2 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[10.5px] font-semibold uppercase cursor-pointer">
                            Add
                          </button>
                          <button type="button" onClick={() => onViewProduct?.(p)} className="py-2 rounded-full bg-gradient-to-r from-[#E4B85B] to-[#F2D58E] text-[#1D090B] text-[10.5px] font-bold uppercase flex items-center justify-center gap-1 cursor-pointer">
                            <Eye className="w-3 h-3" /> View
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ============ TRACK A PACKAGE ============ */}
          {section === 'track' && (
            <motion.div key="track" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[660px] rounded-[10px] border border-[#D5D9D9] p-6">
              <form onSubmit={handleTrackOrder} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#9A7440] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input value={trackInput} onChange={(e) => setTrackInput(e.target.value)} placeholder="Order ID (e.g. ORK-2026-12345)" className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#C9C9C9] text-[14px]" />
                </div>
                <button type="submit" className="h-11 px-6 rounded-lg bg-[#4E0F1B] text-[#FAF1E4] text-[12.5px] font-semibold cursor-pointer">Track</button>
              </form>
              {trackError && <p className="text-[13px] text-[#991B1B] mt-3">{trackError}</p>}
              {trackedOrder && (
                <div className="mt-5 p-4 rounded-lg bg-[#FAF6F0] border border-[#E0D1BC] flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-[#4E0F1B]">{trackedOrder.order_number}</p>
                    <p className="text-[12.5px] text-[#6B5852]">{trackedOrder.customer_name} · {trackedOrder.shipping_city} · ₹{Number(trackedOrder.total).toLocaleString('en-IN')}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase border ${STATUS_STYLES[trackedOrder.order_status] || STATUS_STYLES.confirmed}`}>{trackedOrder.order_status}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
