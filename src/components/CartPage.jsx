import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Trash2,
  Plus,
  Minus,
  Heart,
  ShieldCheck,
  Truck,
  RefreshCw,
  Check,
  ShoppingBag,
  Landmark,
  Banknote,
  CreditCard,
  Smartphone,
  MapPin,
} from 'lucide-react';
import { orikiApi } from '../lib/api';

const FREE_SHIPPING_THRESHOLD = 4999;
const ADDRESS_STORAGE_PREFIX = 'oriki-addresses-';

function loadSavedAddresses(email) {
  try {
    const raw = localStorage.getItem(`${ADDRESS_STORAGE_PREFIX}${email || 'guest'}`);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export default function CartPage({
  cart,
  user,
  wishlistIds,
  maintenance,
  onUpdateQty,
  onRemove,
  onToggleWishlist,
  onClearCart,
  onBack,
  onContinueShopping,
}) {
  const [step, setStep] = useState('bag'); // 'bag' | 'address' | 'payment' | 'done'
  const [orderError, setOrderError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [orderId, setOrderId] = useState('');
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddrId, setSelectedAddrId] = useState(null);
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });

  // Auto-fill customer's default saved address (or name/phone if no address saved yet)
  useEffect(() => {
    const list = loadSavedAddresses(user?.email);
    setSavedAddresses(list);
    const preferred = list.find((a) => a.isDefault) || list[0];
    if (preferred) {
      setSelectedAddrId(preferred.id);
      setAddress({
        name: preferred.fullName || user?.name || '',
        phone: preferred.phone || user?.phone || '',
        street: preferred.street || '',
        city: preferred.city || '',
        state: preferred.state || '',
        pincode: preferred.pincode || '',
      });
    } else if (user) {
      setSelectedAddrId(null);
      setAddress((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  const applySavedAddress = (a) => {
    setSelectedAddrId(a.id);
    setAddress({
      name: a.fullName || user?.name || '',
      phone: a.phone || user?.phone || '',
      street: a.street || '',
      city: a.city || '',
      state: a.state || '',
      pincode: a.pincode || '',
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const originalSubtotal = cart.reduce(
    (sum, item) => sum + (item.originalPrice || item.price) * item.qty,
    0
  );
  const productSavings = Math.max(0, originalSubtotal - subtotal);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 199;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const total = Math.max(0, subtotal + shipping);

  const handlePlaceOrder = async () => {
    if (maintenance?.enabled) {
      setOrderError(maintenance.message || 'Website is under maintenance. Ordering is temporarily paused.');
      return;
    }
    setOrderError('');
    try {
      const res = await orikiApi.placeOrder({
        customer_name: address.name.trim() || user?.name || 'Oriki Customer',
        customer_email: user?.email || null,
        customer_phone: address.phone.trim() || '+91 98765 43210',
        shipping_street: address.street.trim() || 'Flagship Delivery Address',
        shipping_city: address.city.trim() || 'New Delhi',
        shipping_state: address.state.trim() || 'Delhi',
        shipping_pincode: address.pincode.trim() || '110030',
        payment_method: paymentMethod === 'net' ? 'netbanking' : paymentMethod,
        items: cart.map((item) => ({
          product_id: item.id,
          qty: item.qty || 1,
          size: item.size || 'M',
        })),
      });
      setOrderId(res?.order?.order_number || `ORK-2026-${Math.floor(10000 + Math.random() * 89999)}`);
      setStep('done');
      onClearCart?.();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setOrderError(err.message || 'Could not place order right now. Please try again.');
    }
  };

  const steps = [
    { id: 'bag', label: 'Shopping Bag' },
    { id: 'address', label: 'Shipping' },
    { id: 'payment', label: 'Payment' },
  ];

  const activeStepIdx = steps.findIndex((s) => s.id === step);

  return (
    <div className="bg-[#FAF7F2] min-h-screen pt-[78px] sm:pt-[90px]">
      {/* Solid dark backdrop behind fixed transparent header */}
      <div className="fixed top-0 inset-x-0 h-[78px] sm:h-[88px] bg-[#190A08] border-b border-[#C89B54]/25 z-30 pointer-events-none" />

      {/* Top Breadcrumb + Step Progress */}
      <div className="bg-white border-b border-[#ECE4DA]">
        <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#4E0F1B] hover:text-[#7A1D2E] cursor-pointer w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </button>

          {step !== 'done' && (
            <div className="flex items-center gap-3 sm:gap-5 text-[11px] font-semibold tracking-[0.14em] uppercase">
              {steps.map((s, idx) => {
                const isActive = step === s.id;
                const isDone = activeStepIdx > idx;
                return (
                  <div key={s.id} className="flex items-center gap-2 sm:gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        isActive
                          ? 'text-[#4E0F1B]'
                          : isDone
                            ? 'text-[#1D5A3B]'
                            : 'text-[#9E8C83]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center ${
                          isActive
                            ? 'bg-[#4E0F1B] text-[#FAF1E4]'
                            : isDone
                              ? 'bg-[#1D5A3B] text-white'
                              : 'border border-[#D8CBB8] text-[#9E8C83]'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                      </span>
                      <span className="hidden sm:inline">{s.label}</span>
                    </span>
                    {idx < steps.length - 1 && (
                      <span className="w-6 sm:w-10 h-[1px] bg-[#DFD2C0]" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-12">
        {step === 'done' ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-[620px] mx-auto bg-white rounded-2xl border border-[#E5D5BF] p-8 sm:p-12 text-center shadow-[0_14px_38px_rgba(32,16,12,0.06)]"
          >
            <div className="w-16 h-16 rounded-full bg-[#1D4A34]/12 border border-[#1D4A34]/30 flex items-center justify-center mx-auto mb-5">
              <Check className="w-8 h-8 text-[#1D4A34]" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#9A7440]">
              Order Confirmed
            </p>
            <h1 className="font-serif text-[38px] sm:text-[46px] text-[#1C0E0B] mt-2 leading-tight">
              Thank You for Your Order
            </h1>
            <p className="text-[14.5px] text-[#6B5852] mt-3 leading-relaxed">
              Your heirloom piece is being prepared at our atelier. Your order ID is{' '}
              <strong className="text-[#4E0F1B]">{orderId}</strong>.
            </p>
            <button
              type="button"
              onClick={onContinueShopping}
              className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.16em] uppercase hover:bg-[#661626] transition-colors cursor-pointer"
            >
              <span>Back to Oriki Home</span>
              <ArrowRight className="w-4 h-4 text-[#E8C98F]" />
            </button>
          </motion.div>
        ) : cart.length === 0 ? (
          <div className="max-w-[540px] mx-auto bg-white rounded-2xl border border-[#ECE4DA] p-12 text-center shadow-xs">
            <ShoppingBag className="w-12 h-12 text-[#C89B54]/65 mx-auto mb-4" strokeWidth={1.3} />
            <h1 className="font-serif text-[36px] text-[#1C0E0B]">Your Bag is Empty</h1>
            <p className="text-[14px] text-[#6B5852] mt-2">
              Discover our curated Banarasi sarees, velvet bridal lehengas, and festive edits.
            </p>
            <button
              type="button"
              onClick={onContinueShopping}
              className="mt-7 inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-[#661626] transition-colors cursor-pointer"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
            {/* LEFT COLUMN: Items / Shipping Form / Payment Picker */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h1 className="font-serif text-[36px] sm:text-[44px] text-[#1C0E0B] leading-none">
                  {step === 'bag'
                    ? 'Shopping Bag'
                    : step === 'address'
                      ? 'Delivery Details'
                      : 'Choose Payment'}
                </h1>
                {step === 'bag' && (
                  <span className="text-[13px] text-[#7A665E]">
                    {cart.reduce((s, i) => s + i.qty, 0)} item(s)
                  </span>
                )}
              </div>

              {/* Free Shipping Progress */}
              {step === 'bag' && (
                <div className="rounded-xl bg-[#F4EFE7] border border-[#E5D7C4] px-5 py-3.5">
                  <div className="flex items-center gap-2 text-[13px] text-[#3B2620]">
                    <Truck className="w-4 h-4 text-[#4E0F1B] shrink-0" />
                    <span>
                      {remaining === 0 ? (
                        <strong>Complimentary insured shipping unlocked!</strong>
                      ) : (
                        <>
                          Add <strong>₹{remaining.toLocaleString('en-IN')}</strong> more for free
                          insured shipping
                        </>
                      )}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E1D4C2] mt-2.5 overflow-hidden">
                    <div
                      className="h-full bg-[#4E0F1B] transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 'bag' && (
                  <motion.div
                    key="step-bag"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-4"
                  >
                    {cart.map((item) => {
                      const disc =
                        item.originalPrice > item.price
                          ? Math.round(
                              ((item.originalPrice - item.price) / item.originalPrice) * 100
                            )
                          : 0;
                      const isSaved = wishlistIds.includes(item.id);
                      return (
                        <article
                          key={item.id}
                          className="bg-white rounded-2xl border border-[#ECE4DA] p-4 sm:p-5 flex gap-4 sm:gap-6 shadow-[0_6px_20px_rgba(32,16,12,0.03)]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={
                              item.imagePosition
                                ? { objectPosition: item.imagePosition }
                                : undefined
                            }
                            className="w-24 sm:w-28 h-32 sm:h-36 object-cover object-top rounded-xl bg-[#EFE6D8] shrink-0"
                          />

                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#9A7440]">
                                    {item.category}
                                  </p>
                                  <h2 className="font-serif text-[21px] sm:text-[23px] font-medium text-[#1C0E0B] leading-snug mt-0.5">
                                    {item.name}
                                  </h2>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onRemove(item.id)}
                                  aria-label={`Remove ${item.name}`}
                                  className="p-1.5 text-[#8E7A71] hover:text-[#7A1B24] transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              <p className="text-[12px] text-[#7A665E] mt-1">
                                Size: <strong className="text-[#1C0E0B]">{item.size || 'M'}</strong>{' '}
                                · {item.fabric}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-[#F0E8DD] flex flex-wrap items-center justify-between gap-3">
                              {/* Qty + Wishlist */}
                              <div className="flex items-center gap-3">
                                <div className="inline-flex items-center border border-[#DFD2C0] bg-[#FAF7F2] rounded-full px-1">
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQty(item.id, -1)}
                                    aria-label="Decrease quantity"
                                    className="p-1.5 hover:text-[#4E0F1B] cursor-pointer"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="px-3 text-xs font-semibold tabular-nums">
                                    {item.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQty(item.id, 1)}
                                    aria-label="Increase quantity"
                                    className="p-1.5 hover:text-[#4E0F1B] cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onToggleWishlist(item.id)}
                                  className="hidden sm:inline-flex items-center gap-1.5 text-[11.5px] text-[#6B5852] hover:text-[#4E0F1B] cursor-pointer"
                                >
                                  <Heart
                                    className={`w-3.5 h-3.5 ${
                                      isSaved ? 'fill-[#4E0F1B] text-[#4E0F1B]' : ''
                                    }`}
                                  />
                                  <span>{isSaved ? 'Saved' : 'Save for later'}</span>
                                </button>
                              </div>

                              {/* Price */}
                              <div className="flex items-baseline gap-2">
                                <span className="font-sans text-[17px] font-bold text-[#4E0F1B] tabular-nums">
                                  ₹{(item.price * item.qty).toLocaleString('en-IN')}
                                </span>
                                {disc > 0 && (
                                  <>
                                    <span className="text-[12.5px] text-[#9A877E] line-through tabular-nums">
                                      ₹{(item.originalPrice * item.qty).toLocaleString('en-IN')}
                                    </span>
                                    <span className="text-[10.5px] font-semibold text-[#1D5A3B]">
                                      {disc}% OFF
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </motion.div>
                )}

                {step === 'address' && (
                  <motion.form
                    key="step-address"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setStep('payment');
                    }}
                    className="bg-white rounded-2xl border border-[#ECE4DA] p-6 sm:p-8 space-y-4"
                  >
                    {savedAddresses.length > 0 && (
                      <div className="pb-4 border-b border-[#EFE6DA]">
                        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A7440] flex items-center gap-1.5 mb-2.5">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Saved Addresses</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {savedAddresses.map((a) => {
                            const active = selectedAddrId === a.id;
                            return (
                              <button
                                key={a.id}
                                type="button"
                                onClick={() => applySavedAddress(a)}
                                className={`px-3.5 py-2 rounded-xl border text-left text-[12px] transition-all cursor-pointer ${
                                  active
                                    ? 'bg-[#4E0F1B] border-[#4E0F1B] text-[#FAF1E4]'
                                    : 'bg-[#FAF7F2] border-[#E2D4C1] text-[#3B2620] hover:border-[#C89B54]'
                                }`}
                              >
                                <span className="font-semibold block leading-tight">
                                  {a.label || 'Saved'}{a.isDefault ? ' · Default' : ''}
                                </span>
                                <span className={`text-[11px] ${active ? 'text-[#EBD8BE]' : 'text-[#7A665E]'}`}>
                                  {a.city}, {a.pincode}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Full Name', placeholder: 'e.g. Ananya Deshmukh' },
                        { key: 'phone', label: 'Mobile Number', placeholder: '+91 98765 43210' },
                      ].map((f) => (
                        <label key={f.key} className="block">
                          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C4942]">
                            {f.label}
                          </span>
                          <input
                            required
                            value={address[f.key]}
                            onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
                            placeholder={f.placeholder}
                            className="mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#E0D2C0] text-[14px] focus:outline-none focus:border-[#C89B54]"
                          />
                        </label>
                      ))}
                    </div>

                    <label className="block">
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C4942]">
                        House / Flat / Street Address
                      </span>
                      <input
                        required
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                        placeholder="Apartment, Street, Landmark"
                        className="mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#E0D2C0] text-[14px] focus:outline-none focus:border-[#C89B54]"
                      />
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { key: 'city', label: 'City', placeholder: 'Mumbai' },
                        { key: 'state', label: 'State', placeholder: 'Maharashtra' },
                        { key: 'pincode', label: 'Pincode', placeholder: '400001' },
                      ].map((f) => (
                        <label key={f.key} className="block">
                          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C4942]">
                            {f.label}
                          </span>
                          <input
                            required
                            value={address[f.key]}
                            onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
                            placeholder={f.placeholder}
                            className="mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#E0D2C0] text-[14px] focus:outline-none focus:border-[#C89B54]"
                          />
                        </label>
                      ))}
                    </div>

                    <div className="pt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep('bag')}
                        className="px-6 py-3 rounded-full border border-[#D8CBB8] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4B3934] cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-3 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold uppercase tracking-[0.14em] hover:bg-[#661626] transition-colors cursor-pointer"
                      >
                        Continue to Payment
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 'payment' && (
                  <motion.div
                    key="step-payment"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="bg-white rounded-2xl border border-[#ECE4DA] p-6 sm:p-8 space-y-3.5"
                  >
                    {[
                      {
                        id: 'upi',
                        title: 'UPI (GPay, PhonePe, Paytm)',
                        desc: 'Instant verified payment with zero fees',
                        Icon: Smartphone,
                      },
                      {
                        id: 'card',
                        title: 'Credit / Debit Card',
                        desc: 'Visa, Mastercard, RuPay supported',
                        Icon: CreditCard,
                      },
                      {
                        id: 'netbanking',
                        title: 'Net Banking',
                        desc: 'All major Indian banks supported',
                        Icon: Landmark,
                      },
                      {
                        id: 'cod',
                        title: 'Cash on Delivery',
                        desc: 'Pay comfortably when your order arrives',
                        Icon: Banknote,
                      },
                    ].map(({ id, title, desc, Icon }) => {
                      const active = paymentMethod === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPaymentMethod(id)}
                          className={`w-full p-4 rounded-xl border text-left flex items-center gap-4 transition-all cursor-pointer ${
                            active
                              ? 'bg-[#FAF2E7] border-[#C89B54]'
                              : 'bg-white border-[#E6DACB] hover:border-[#C89B54]/60'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                              active ? 'bg-[#4E0F1B] text-[#F5E7CE]' : 'bg-[#F3ECE2] text-[#4E0F1B]'
                            }`}
                          >
                            <Icon className="w-4.5 h-4.5" />
                          </div>
                          <div className="flex-1">
                            <p className="text-[14px] font-semibold text-[#1C0E0B]">{title}</p>
                            <p className="text-[12px] text-[#7A665E]">{desc}</p>
                          </div>
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              active ? 'border-[#4E0F1B]' : 'border-[#D1C2B0]'
                            }`}
                          >
                            {active && <span className="w-2 h-2 rounded-full bg-[#4E0F1B]" />}
                          </span>
                        </button>
                      );
                    })}

                    <div className="pt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep('address')}
                        className="px-6 py-3 rounded-full border border-[#D8CBB8] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4B3934] cursor-pointer"
                      >
                        Back
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* RIGHT COLUMN: Sticky Order Summary Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[110px] space-y-4">
              <div className="bg-white rounded-2xl border border-[#ECE4DA] p-6 shadow-[0_10px_28px_rgba(32,16,12,0.04)]">
                <h2 className="font-serif text-[26px] text-[#1C0E0B] pb-4 border-b border-[#EFE6DA]">
                  Order Summary
                </h2>

                {/* Price Breakdown */}
                <div className="mt-5 space-y-3 text-[13.5px]">
                  <div className="flex justify-between text-[#5C4942]">
                    <span>Bag Subtotal</span>
                    <span className="tabular-nums font-medium">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {productSavings > 0 && (
                    <div className="flex justify-between text-[#1D5A3B]">
                      <span>Product Discount</span>
                      <span className="tabular-nums font-medium">
                        − ₹{productSavings.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C4942]">
                    <span>Insured Shipping</span>
                    <span className={shipping === 0 ? 'text-[#1D5A3B] font-semibold' : ''}>
                      {shipping === 0 ? 'FREE' : `₹${shipping}`}
                    </span>
                  </div>

                  <div className="pt-4 border-t border-[#E6DACB] flex justify-between items-baseline">
                    <span className="font-semibold text-[#1C0E0B]">Total Payable</span>
                    <span className="font-sans text-[24px] font-bold text-[#4E0F1B] tabular-nums">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8E7A71]">Inclusive of all taxes</p>
                </div>

                {/* Maintenance / Order Error Notice */}
                {(maintenance?.enabled || orderError) && (
                  <div className="mt-5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[12.5px] font-medium text-[#991B1B] leading-relaxed">
                    {maintenance?.enabled
                      ? maintenance.message || 'Website is under maintenance. Ordering is temporarily paused.'
                      : orderError}
                  </div>
                )}

                {/* Primary CTA */}
                {step === 'bag' && (
                  <button
                    type="button"
                    disabled={Boolean(maintenance?.enabled)}
                    onClick={() => setStep('address')}
                    className="mt-6 w-full py-3.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.16em] uppercase hover:bg-[#661626] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_20px_rgba(78,15,27,0.22)]"
                  >
                    <span>{maintenance?.enabled ? 'Under Maintenance' : 'Proceed to Checkout'}</span>
                    {!maintenance?.enabled && <ArrowRight className="w-4 h-4 text-[#E8C98F]" />}
                  </button>
                )}

                {step === 'payment' && (
                  <button
                    type="button"
                    disabled={Boolean(maintenance?.enabled)}
                    onClick={handlePlaceOrder}
                    className="mt-6 w-full py-3.5 rounded-full bg-gradient-to-r from-[#E4B85B] via-[#F3D792] to-[#E0B152] text-[#1D090B] text-[12px] font-bold tracking-[0.16em] uppercase hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_20px_rgba(200,155,84,0.3)]"
                  >
                    <span>
                      {maintenance?.enabled
                        ? 'Under Maintenance'
                        : `Place Order · ₹${total.toLocaleString('en-IN')}`}
                    </span>
                  </button>
                )}
              </div>

              {/* Subtle Trust Box */}
              <div className="rounded-xl bg-[#F4EFE7] border border-[#E7DCCB] p-4 grid grid-cols-3 gap-2 text-center text-[10.5px] text-[#4B3934]">
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#4E0F1B]" />
                  <span>100% Secure</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <RefreshCw className="w-4 h-4 text-[#4E0F1B]" />
                  <span>7-Day Exchange</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-[#4E0F1B]" />
                  <span>Insured Delivery</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
