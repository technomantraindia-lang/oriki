import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Search,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Heart,
  MapPin,
  Check,
  Eye,
  EyeOff,
  User,
  LogOut,
  Package,
  ArrowRight,
} from 'lucide-react';
import { PRODUCTS, STORES } from '../data/catalog';

const FREE_SHIPPING_THRESHOLD = 4999;

export function SearchModal({ open, onClose, onAddToCart }) {
  const [query, setQuery] = useState('');

  const results = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.fabric.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS.slice(0, 4);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#140B09]/65 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.28 }}
            className="fixed top-0 inset-x-0 z-50 bg-[#FAF6F0] border-b border-[#E6DACB] shadow-2xl"
          >
            <div className="max-w-[920px] mx-auto px-5 py-7">
              <div className="flex items-center gap-3 pb-4 border-b border-[#C89B54]/60">
                <Search className="w-5 h-5 text-[#8F6C3A]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Banarasi sarees, bridal lehengas, Anarkali suits..."
                  className="flex-1 bg-transparent text-base sm:text-lg text-[#1C0E0B] placeholder:text-[#8C7A72] focus:outline-none font-serif"
                />
                <button
                  onClick={onClose}
                  aria-label="Close search"
                  className="p-2 text-[#4B3934] hover:text-[#1C0E0B] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6">
                <p className="text-[10.5px] tracking-[0.22em] uppercase text-[#8F6C3A] mb-4">
                  {query.trim() ? `Results (${results.length})` : 'Popular Right Now'}
                </p>

                {results.length === 0 ? (
                  <p className="text-sm text-[#6B5852] py-8 text-center">
                    No pieces found for “{query}”. Try searching “saree”, “lehenga”, or “emerald”.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-[55vh] overflow-y-auto">
                    {results.map((product) => (
                      <div key={product.id} className="group">
                        <div className="aspect-[3/4] rounded-lg overflow-hidden bg-[#EDE4D6]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <p className="font-serif text-[16px] text-[#1C0E0B] mt-2 line-clamp-1">
                          {product.name}
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs font-semibold">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          <button
                            onClick={() => {
                              onAddToCart(product);
                              onClose();
                            }}
                            className="text-[10px] tracking-[0.12em] uppercase text-[#4A1219] underline cursor-pointer"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function CartDrawer({ open, onClose, cart, maintenance, onUpdateQty, onRemove, onCheckout }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#140B09]/60 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[420px] bg-[#FAF6F0] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E6DACB]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4.5 h-4.5 text-[#8F6C3A]" />
                <h3 className="font-serif text-2xl text-[#1C0E0B]">
                  Your Bag ({cart.reduce((s, i) => s + i.qty, 0)})
                </h3>
              </div>
              <button onClick={onClose} className="p-2 cursor-pointer" aria-label="Close bag">
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length > 0 && (
              <div className="px-6 py-3 bg-[#F2EAE0] border-b border-[#E6DACB]">
                <p className="text-[11.5px] text-[#4B3934]">
                  {remaining === 0
                    ? 'You unlocked complimentary insured shipping!'
                    : `Add ₹${remaining.toLocaleString('en-IN')} more for complimentary shipping`}
                </p>
                <div className="h-1.5 rounded-full bg-[#DFD2C0] mt-2 overflow-hidden">
                  <div
                    className="h-full bg-[#4A1219] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#C89B54]/60 mb-4" strokeWidth={1.3} />
                  <p className="font-serif text-2xl text-[#1C0E0B]">Your bag is empty</p>
                  <p className="text-xs text-[#6B5852] mt-1.5 max-w-[240px]">
                    Explore our bridal lehengas, Banarasi sarees, and festive edits.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-7 py-2.5 rounded-full bg-[#140B09] text-[#F3E4C9] text-xs tracking-[0.14em] uppercase cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-5 border-b border-[#E6DACB]/80 last:border-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-26 object-cover object-top rounded-lg bg-[#EDE4D6] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-[18px] leading-snug text-[#1C0E0B]">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#8C7A72] hover:text-[#7A1B24] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#8F6C3A] mt-0.5">{item.fabric}</p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D8CBB8] rounded-full">
                          <button
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="p-1.5 hover:text-[#4A1219] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">{item.qty}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="p-1.5 hover:text-[#4A1219] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#1C0E0B]">
                          ₹{(item.price * item.qty).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="px-6 py-5 bg-[#F2EAE0] border-t border-[#E6DACB]">
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-[#6B5852]">Subtotal (incl. taxes)</span>
                  <span className="font-serif text-2xl font-semibold text-[#1C0E0B]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                {maintenance?.enabled && (
                  <div className="mb-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-[11.5px] font-medium text-[#991B1B] leading-snug">
                    {maintenance.message || 'Website is under maintenance. Ordering is temporarily paused.'}
                  </div>
                )}
                <button
                  disabled={Boolean(maintenance?.enabled)}
                  onClick={() => {
                    onClose();
                    onCheckout?.();
                  }}
                  className="w-full py-3.5 rounded-full bg-[#140B09] text-[#F3E4C9] font-serif text-[19px] hover:bg-[#4A1219] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {maintenance?.enabled ? 'Ordering Paused' : 'View Full Bag & Checkout'}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function WishlistDrawer({ open, onClose, wishlistIds, onToggleWishlist, onAddToCart }) {
  const items = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#140B09]/60 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[400px] bg-[#FAF6F0] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E6DACB]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-4.5 h-4.5 text-[#4A1219] fill-[#4A1219]" />
                <h3 className="font-serif text-2xl text-[#1C0E0B]">Wishlist ({items.length})</h3>
              </div>
              <button onClick={onClose} className="p-2 cursor-pointer" aria-label="Close wishlist">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart className="w-10 h-10 text-[#C89B54]/60 mb-4" strokeWidth={1.3} />
                  <p className="font-serif text-2xl text-[#1C0E0B]">No saved pieces yet</p>
                  <p className="text-xs text-[#6B5852] mt-1.5 max-w-[230px]">
                    Tap the heart on any ensemble to curate your personal trousseau list.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-5 border-b border-[#E6DACB]/80">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-26 object-cover object-top rounded-lg bg-[#EDE4D6]"
                    />
                    <div className="flex-1">
                      <h4 className="font-serif text-[18px] text-[#1C0E0B] leading-snug">
                        {item.name}
                      </h4>
                      <p className="text-sm font-semibold mt-1">
                        ₹{item.price.toLocaleString('en-IN')}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => onAddToCart(item)}
                          className="px-4 py-1.5 rounded-full bg-[#140B09] text-[#F3E4C9] text-[10.5px] tracking-[0.12em] uppercase cursor-pointer"
                        >
                          Move to Bag
                        </button>
                        <button
                          onClick={() => onToggleWishlist(item.id)}
                          className="text-[11px] text-[#8C7A72] underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function AccountModal({
  open,
  onClose,
  user,
  onAuthSuccess,
  onLogout,
  onOpenWishlist,
  onOpenCart,
}) {
  const [mode, setMode] = useState('signup'); // 'signin' | 'signup'
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [doneMsg, setDoneMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const displayName =
      mode === 'signup'
        ? form.name.trim() || 'Oriki Guest'
        : form.email.split('@')[0] || 'Oriki Member';
    const nextUser = {
      name: displayName,
      email: form.email.trim(),
      phone: form.phone.trim(),
    };
    onAuthSuccess(nextUser);
    setDoneMsg(
      mode === 'signup'
        ? `Welcome to Oriki, ${displayName}!`
        : `Welcome back, ${displayName}!`
    );
    setTimeout(() => {
      setDoneMsg('');
      setForm({ name: '', email: '', phone: '', password: '' });
    }, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#140907]/65 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-[440px] rounded-2xl overflow-hidden bg-[#FCF9F4] border border-[#DFBD80]/55 shadow-2xl"
          >
            {/* Rich Velvet Maroon Header */}
            <div className="relative bg-gradient-to-br from-[#2B090E] via-[#4E0F1B] to-[#21070A] px-6 py-5 text-[#F5E7CE]">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close account modal"
                className="absolute top-4 right-4 p-1.5 text-[#F5E7CE]/75 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#E5C175]">
                Oriki Member
              </p>
              <h3 className="font-serif text-[30px] leading-tight mt-0.5">
                {user
                  ? `Namaste, ${user.name}`
                  : mode === 'signup'
                    ? 'Create Account'
                    : 'Sign In'}
              </h3>
              <p className="text-[12px] text-[#E6D5BE]/80 mt-1">
                {user
                  ? 'Manage your orders, wishlist & saved details.'
                  : mode === 'signup'
                    ? 'Join Oriki for early sale access & ₹1,500 off first order.'
                    : 'Welcome back to your personal couture wardrobe.'}
              </p>
            </div>

            <div className="p-6">
              {user ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white border border-[#E6DACB] flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#4E0F1B] text-[#F5E7CE] flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-[#E5C175]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#1C0E0B] truncate">{user.name}</p>
                      <p className="text-[12px] text-[#7A665E] truncate">{user.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenWishlist?.();
                      }}
                      className="p-3 rounded-xl bg-white border border-[#E6DACB] hover:border-[#C89B54] flex items-center gap-2 text-[12.5px] font-medium text-[#2C1D19] cursor-pointer"
                    >
                      <Heart className="w-4 h-4 text-[#4E0F1B]" />
                      <span>My Wishlist</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCart?.();
                      }}
                      className="p-3 rounded-xl bg-white border border-[#E6DACB] hover:border-[#C89B54] flex items-center gap-2 text-[12.5px] font-medium text-[#2C1D19] cursor-pointer"
                    >
                      <Package className="w-4 h-4 text-[#4E0F1B]" />
                      <span>My Orders</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onLogout}
                    className="w-full py-2.5 rounded-full border border-[#D8CBB8] text-[#4E0F1B] text-[11.5px] font-semibold tracking-[0.14em] uppercase hover:bg-[#4E0F1B] hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : doneMsg ? (
                <div className="py-10 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#1D4A34]/12 flex items-center justify-center mx-auto mb-3">
                    <Check className="w-6 h-6 text-[#1D4A34]" />
                  </div>
                  <p className="font-serif text-2xl text-[#1C0E0B]">{doneMsg}</p>
                </div>
              ) : (
                <>
                  {/* Mode Switcher Tabs */}
                  <div className="grid grid-cols-2 p-1 rounded-full bg-[#EFE6DA] mb-5">
                    <button
                      type="button"
                      onClick={() => setMode('signin')}
                      className={`py-2 rounded-full text-[11.5px] font-semibold tracking-[0.12em] uppercase transition-all cursor-pointer ${
                        mode === 'signin'
                          ? 'bg-white text-[#4E0F1B] shadow-xs'
                          : 'text-[#7A665E] hover:text-[#1C0E0B]'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('signup')}
                      className={`py-2 rounded-full text-[11.5px] font-semibold tracking-[0.12em] uppercase transition-all cursor-pointer ${
                        mode === 'signup'
                          ? 'bg-[#4E0F1B] text-[#FAF1E4] shadow-xs'
                          : 'text-[#7A665E] hover:text-[#1C0E0B]'
                      }`}
                    >
                      Create Account
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {mode === 'signup' && (
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full Name"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E0D2C0] text-[13.5px] focus:outline-none focus:border-[#C89B54]"
                      />
                    )}

                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email Address"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E0D2C0] text-[13.5px] focus:outline-none focus:border-[#C89B54]"
                    />

                    {mode === 'signup' && (
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Mobile Number (+91)"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E0D2C0] text-[13.5px] focus:outline-none focus:border-[#C89B54]"
                      />
                    )}

                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        placeholder="Password (min. 6 characters)"
                        className="w-full px-4 pr-10 py-2.5 rounded-xl bg-white border border-[#E0D2C0] text-[13.5px] focus:outline-none focus:border-[#C89B54]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        aria-label="Toggle password visibility"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E7A71] hover:text-[#4E0F1B] cursor-pointer"
                      >
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full py-3 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-[#661626] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_20px_rgba(78,15,27,0.2)]"
                    >
                      <span>{mode === 'signup' ? 'Create Account' : 'Sign In'}</span>
                      <ArrowRight className="w-4 h-4 text-[#E8C98F]" />
                    </button>
                  </form>

                  <p className="mt-4 text-center text-[12px] text-[#7A665E]">
                    {mode === 'signin' ? (
                      <>
                        New to Oriki?{' '}
                        <button
                          type="button"
                          onClick={() => setMode('signup')}
                          className="font-semibold text-[#4E0F1B] underline cursor-pointer"
                        >
                          Create Account
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => setMode('signin')}
                          className="font-semibold text-[#4E0F1B] underline cursor-pointer"
                        >
                          Sign In
                        </button>
                      </>
                    )}
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function StoreModal({ open, onClose, pincode, onSavePincode }) {
  const [input, setInput] = useState(pincode || '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (input.trim().length < 5) return;
    onSavePincode(input.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#140B09]/65 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-[480px] rounded-2xl bg-[#FAF6F0] border border-[#E6DACB] p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-[10.5px] tracking-[0.24em] uppercase text-[#8F6C3A]">
                  Delivery & Boutiques
                </p>
                <h3 className="font-serif text-3xl text-[#1C0E0B] mt-1">
                  Check Delivery & Salons
                </h3>
              </div>
              <button onClick={onClose} className="p-1.5 cursor-pointer" aria-label="Close modal">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex gap-2.5">
              <input
                type="text"
                maxLength={6}
                value={input}
                onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit Pincode"
                className="flex-1 px-4 py-2.5 rounded-full bg-[#F2EAE0] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#C89B54]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#140B09] text-[#F3E4C9] text-xs tracking-[0.14em] uppercase cursor-pointer inline-flex items-center gap-1.5"
              >
                {saved ? <Check className="w-3.5 h-3.5" /> : null}
                {saved ? 'Saved' : 'Apply'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#E6DACB] space-y-2.5 max-h-[240px] overflow-y-auto">
              <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#8F6C3A] mb-2">
                Flagship Salons
              </p>
              {STORES.map((store) => (
                <div
                  key={store.city}
                  className="flex items-center justify-between py-2 border-b border-[#E6DACB]/60 last:border-0 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#1C0E0B] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C89B54]" />
                      {store.city}
                    </p>
                    <p className="text-xs text-[#6B5852] pl-5">{store.area}</p>
                  </div>
                  <span className="text-[11px] text-[#9A7744]">{store.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
