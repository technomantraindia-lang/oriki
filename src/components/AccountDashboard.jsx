import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  Package,
  ShieldCheck,
  MapPin,
  Sparkles,
  CreditCard,
  Heart,
  CalendarHeart,
  Headphones,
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
} from 'lucide-react';
import { PRODUCTS, STORES } from '../data/catalog';
import { orikiApi, getAuthToken } from '../lib/api';

const STATUS_STYLES = {
  confirmed: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  packed: 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]',
  shipped: 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE]',
  delivered: 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]',
  cancelled: 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]',
};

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

  // Order tracker
  const [trackInput, setTrackInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackError, setTrackError] = useState('');

  // Login & security (profile)
  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '' });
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

  // Appointments
  const [appt, setAppt] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    consultation_type: 'video',
    preferred_date: '',
    notes: '',
  });
  const [apptMsg, setApptMsg] = useState(null);
  const [savingAppt, setSavingAppt] = useState(false);

  // Payment preference
  const [defaultPay, setDefaultPay] = useState('upi');

  useEffect(() => {
    setProfile({ name: user?.name || '', phone: user?.phone || '' });
    setAddresses(loadAddresses(user?.email));
    setAppt((prev) => ({
      ...prev,
      name: user?.name || prev.name,
      email: user?.email || prev.email,
      phone: user?.phone || prev.phone,
    }));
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
      setProfileMsg({ ok: true, text: 'Your changes have been saved.' });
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

  const handleBookAppt = async (e) => {
    e.preventDefault();
    setSavingAppt(true);
    setApptMsg(null);
    try {
      const res = await orikiApi.bookAppointment(appt);
      setApptMsg({ ok: true, text: res.message || 'Appointment booked! Our bridal desk will call you shortly.' });
      setAppt((prev) => ({ ...prev, preferred_date: '', notes: '' }));
    } catch (err) {
      setApptMsg({ ok: false, text: err.message || 'Could not submit booking.' });
    } finally {
      setSavingAppt(false);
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
      id: 'membership',
      title: 'Oriki Inner Circle',
      desc: 'Unlock member perks, ₹1,500 off coupon & early access',
      Icon: Sparkles,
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
      id: 'styling',
      title: 'Bridal Styling',
      desc: 'Book a free private video or flagship boutique appointment',
      Icon: CalendarHeart,
    },
    {
      id: 'track',
      title: 'Track a Package',
      desc: 'Check live delivery status with your order number',
      Icon: Truck,
    },
    {
      id: 'contact',
      title: 'Contact Us',
      desc: 'Call, email, or visit our flagship boutiques',
      Icon: Headphones,
    },
  ];

  const sectionLabels = {
    orders: 'Your Orders',
    security: 'Login & security',
    addresses: 'Your Addresses',
    membership: 'Oriki Inner Circle',
    payments: 'Payment options',
    wishlist: 'Your Wishlist',
    styling: 'Bridal Styling',
    track: 'Track a Package',
    contact: 'Contact Us',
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
                    {user?.role === 'admin' ? 'Admin' : 'Inner Circle'}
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
                orders.map((order) => (
                  <div key={order.id} className="rounded-[10px] border border-[#D5D9D9] overflow-hidden">
                    <div className="bg-[#F5EFE6] border-b border-[#E4D8C7] px-5 py-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px]">
                      <div>
                        <p className="uppercase text-[#6B5852] text-[10px] font-semibold">Order Placed</p>
                        <p className="font-medium text-[#1C0E0B]">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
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
                      <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase border ${STATUS_STYLES[order.order_status] || STATUS_STYLES.confirmed}`}>
                        {order.order_status}
                      </span>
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
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {/* ============ LOGIN & SECURITY ============ */}
          {section === 'security' && (
            <motion.div key="security" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[660px] rounded-[10px] border border-[#D5D9D9] divide-y divide-[#E7E7E7]">
              {profileMsg && (
                <div className={`px-5 py-3 text-[13px] font-medium flex items-center gap-2 ${profileMsg.ok ? 'bg-[#ECFDF5] text-[#065F46]' : 'bg-[#FEF2F2] text-[#991B1B]'}`}>
                  {profileMsg.ok && <Check className="w-4 h-4" />}
                  <span>{profileMsg.text}</span>
                </div>
              )}
              <form onSubmit={handleSaveProfile} className="p-6 space-y-5">
                <div>
                  <label className="block text-[12px] font-semibold text-[#1C0E0B] mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#C9C9C9] text-[14px] focus:outline-none focus:border-[#4E0F1B]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#1C0E0B] mb-1.5">Email</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full h-11 px-3.5 rounded-lg border border-[#E0E0E0] bg-[#F7F5F2] text-[14px] text-[#6B5852]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#1C0E0B] mb-1.5">Mobile Phone Number</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#C9C9C9] text-[14px] focus:outline-none focus:border-[#4E0F1B]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-7 py-2.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.1em] uppercase hover:bg-[#661626] disabled:opacity-60 cursor-pointer"
                >
                  {savingProfile ? 'Saving...' : 'Save changes'}
                </button>
              </form>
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

          {/* ============ ORIKI INNER CIRCLE ============ */}
          {section === 'membership' && (
            <motion.div key="membership" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5 max-w-[820px]">
              <div className="rounded-2xl bg-gradient-to-r from-[#26070B] via-[#4E0F1B] to-[#26070B] text-[#FAF1E4] p-7 border border-[#C89B54]/40">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#E5C175]">
                  <Sparkles className="w-3.5 h-3.5" /> Active Membership
                </span>
                <h2 className="font-serif text-[34px] font-semibold mt-1">Oriki Inner Circle</h2>
                <p className="text-[13.5px] text-[#EAD8C3] mt-1">
                  Exclusive benefits unlocked for <strong>{user?.name}</strong> — priority dispatch, early festive drops &amp; complimentary bridal styling.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { code: 'ORIKI15', title: '15% Off Festive Edit', desc: 'Extra 15% savings on your entire order at checkout.' },
                  { code: 'ORIKI1500', title: '₹1,500 Instant Off', desc: 'Flat ₹1,500 off on orders above ₹5,000.' },
                ].map((c) => (
                  <div key={c.code} className="rounded-[10px] border border-[#D8BE94] bg-[#FCF8F1] p-5">
                    <span className="inline-block px-3 py-1 rounded bg-[#4E0F1B] text-[#F5E4BE] text-[12px] font-bold tracking-[0.14em]">{c.code}</span>
                    <h3 className="text-[16px] font-semibold text-[#1C0E0B] mt-3">{c.title}</h3>
                    <p className="text-[13px] text-[#6B5852] mt-1">{c.desc}</p>
                  </div>
                ))}
              </div>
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

          {/* ============ BRIDAL STYLING ============ */}
          {section === 'styling' && (
            <motion.div key="styling" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[740px] rounded-[10px] border border-[#D5D9D9] p-6 sm:p-7">
              <p className="text-[13.5px] text-[#6B5852] mb-5">
                Book a complimentary 1-on-1 video call or private flagship boutique styling appointment.
              </p>
              {apptMsg && (
                <div className={`mb-4 px-4 py-3 rounded-lg text-[13px] font-medium ${apptMsg.ok ? 'bg-[#ECFDF5] text-[#065F46]' : 'bg-[#FEF2F2] text-[#991B1B]'}`}>
                  {apptMsg.text}
                </div>
              )}
              <form onSubmit={handleBookAppt} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required value={appt.name} onChange={(e) => setAppt({ ...appt, name: e.target.value })} placeholder="Full Name" className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] text-[13.5px]" />
                <input required value={appt.phone} onChange={(e) => setAppt({ ...appt, phone: e.target.value })} placeholder="Phone Number" className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] text-[13.5px]" />
                <select value={appt.consultation_type} onChange={(e) => setAppt({ ...appt, consultation_type: e.target.value })} className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] text-[13.5px] bg-white">
                  <option value="video">Video Consultation</option>
                  <option value="in_store">In-Store Boutique Visit</option>
                </select>
                <input type="date" value={appt.preferred_date} onChange={(e) => setAppt({ ...appt, preferred_date: e.target.value })} className="h-10 px-3.5 rounded-lg border border-[#C9C9C9] text-[13.5px]" />
                <textarea rows={3} value={appt.notes} onChange={(e) => setAppt({ ...appt, notes: e.target.value })} placeholder="Preferred colours, occasion, wedding date..." className="sm:col-span-2 p-3.5 rounded-lg border border-[#C9C9C9] text-[13.5px]" />
                <div className="sm:col-span-2">
                  <button type="submit" disabled={savingAppt} className="px-7 py-2.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.12em] uppercase cursor-pointer">
                    {savingAppt ? 'Booking...' : 'Book Styling Call'}
                  </button>
                </div>
              </form>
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

          {/* ============ CONTACT US ============ */}
          {section === 'contact' && (
            <motion.div key="contact" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[740px]">
                <a href="tel:+919876543210" className="rounded-[10px] border border-[#D5D9D9] p-5 flex items-center gap-4 hover:border-[#4E0F1B]">
                  <Phone className="w-6 h-6 text-[#4E0F1B]" />
                  <div>
                    <p className="font-semibold text-[15px]">Call Bridal Helpdesk</p>
                    <p className="text-[13px] text-[#6B5852]">+91 98765 43210 · Daily 10:30 AM – 7:30 PM</p>
                  </div>
                </a>
                <a href="mailto:care@oriki.in" className="rounded-[10px] border border-[#D5D9D9] p-5 flex items-center gap-4 hover:border-[#4E0F1B]">
                  <Mail className="w-6 h-6 text-[#4E0F1B]" />
                  <div>
                    <p className="font-semibold text-[15px]">Email Support</p>
                    <p className="text-[13px] text-[#6B5852]">care@oriki.in</p>
                  </div>
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {STORES.map((s) => (
                  <div key={s.city} className="rounded-[10px] border border-[#E5DDD2] bg-[#FCF9F4] p-4">
                    <p className="font-serif text-[21px] font-semibold text-[#4E0F1B]">{s.city}</p>
                    <p className="text-[13px] text-[#5C4942]">{s.area}</p>
                    <p className="text-[11.5px] text-[#8A6118] mt-1">{s.hours}</p>
                  </div>
                ))}
              </div>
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
