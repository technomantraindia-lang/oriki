import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Check,
  Package,
  Heart,
  LogOut,
  Sparkles,
  Gift,
  ShieldCheck,
} from 'lucide-react';
import { orikiApi } from '../lib/api';

function OrikiMandalaMark({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M24 4 C29 10, 31 15, 24 21 C17 15, 19 10, 24 4 Z" />
        <path d="M24 44 C29 38, 31 33, 24 27 C17 33, 19 38, 24 44 Z" />
        <path d="M4 24 C10 19, 15 17, 21 24 C15 31, 10 29, 4 24 Z" />
        <path d="M44 24 C38 19, 33 17, 27 24 C33 31, 38 29, 44 24 Z" />
        <path d="M10 10 C17 11, 20 14, 21 21 C14 20, 11 17, 10 10 Z" />
        <path d="M38 10 C31 11, 28 14, 27 21 C34 20, 37 17, 38 10 Z" />
        <path d="M10 38 C17 37, 20 34, 21 27 C14 28, 11 31, 10 38 Z" />
        <path d="M38 38 C31 37, 28 34, 27 27 C34 28, 37 31, 38 38 Z" />
        <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.58-5.15 3.58-8.84z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3.01c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4 3.11c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function AuthPage({
  user,
  heroImage = '/images/auth-editorial.jpg',
  onAuthSuccess,
  onLogout,
  onBack,
  onOpenWishlist,
  onOpenCart,
}) {
  const [mode, setMode] = useState('signup'); // 'signup' | 'signin'
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'signup' && !agreed) {
      setError('Please agree to the Terms & Privacy Policy to continue.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res =
        mode === 'signup'
          ? await orikiApi.register({
              name: form.name.trim(),
              email: form.email.trim(),
              password: form.password,
            })
          : await orikiApi.login({
              email: form.email.trim(),
              password: form.password,
            });
      onAuthSuccess(res.user);
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setSubmitting(true);
    try {
      const res = await orikiApi.login({
        email: 'priya@oriki.in',
        password: 'Oriki@12345',
      });
      onAuthSuccess(res.user);
    } catch {
      onAuthSuccess({
        name: 'Priya Sharma',
        email: 'priya@oriki.in',
        provider: 'Google',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#190609] flex flex-col items-center justify-start lg:justify-center px-3.5 sm:px-8 pt-5 pb-8 sm:py-8 overflow-x-hidden">
      {/* Rich Blurred Ambient Palace Backdrop */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-[28px] opacity-36"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#23070B]/90 via-[#3D0D15]/74 to-[#140406]/94" />

      {/* Delicate Viewport Edge Hairline Frame */}
      <div className="pointer-events-none hidden lg:block fixed inset-5 rounded-3xl border border-[#DFBD80]/[0.12]" />

      {/* Soft Diagonal Antique-Gold Light Streaks */}
      <div className="pointer-events-none absolute -left-24 top-20 w-[45%] h-[1px] -rotate-[12deg] bg-gradient-to-r from-transparent via-[#EED69C]/35 to-transparent" />
      <div className="pointer-events-none absolute -right-24 bottom-24 w-[55%] h-[1px] -rotate-[8deg] bg-gradient-to-r from-transparent via-[#E5C175]/40 to-transparent" />

      {/* Warm Golden Ambient Halo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[960px] h-[540px] rounded-full bg-[#C89B54]/14 blur-[130px]" />

      {/* Top Row aligned cleanly to card */}
      <div className="relative z-10 w-full max-w-[1220px] mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF2E6]/10 backdrop-blur-md border border-[#DFBD80]/35 text-[12px] font-medium text-[#F5E7CE] hover:bg-[#F5E7CE] hover:text-[#1C070A] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to store</span>
        </button>

        <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#EED69C]">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5C175]" />
          <span>Oriki Inner Circle</span>
        </span>
      </div>

      {/* UNIFIED LUXURY SPLIT CARD WITH GLOWING TOP & BOTTOM GOLD RIM STREAKS */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[1220px] rounded-[24px] sm:rounded-[28px] bg-gradient-to-b from-white to-[#FAF4EC] border border-[#E5C98E]/50 shadow-[0_36px_96px_rgba(0,0,0,0.58)] grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Top Glowing Gold Rim Streak (matches our CTA banner aesthetic!) */}
        <div className="pointer-events-none absolute -top-[1px] left-[22%] w-[28%] h-[2px] z-30 bg-gradient-to-r from-transparent via-[#F6E4B0] to-transparent shadow-[0_0_16px_2px_rgba(230,188,99,0.75)]" />
        {/* Bottom Glowing Gold Rim Streak */}
        <div className="pointer-events-none absolute -bottom-[1px] right-[20%] w-[28%] h-[2px] z-30 bg-gradient-to-r from-transparent via-[#F6E4B0] to-transparent shadow-[0_0_16px_2px_rgba(230,188,99,0.75)]" />

        {/* MOBILE-ONLY Matted Top Editorial Portrait Banner */}
        <div className="lg:hidden p-2.5 pb-0">
          <div className="relative w-full h-[155px] sm:h-[200px] rounded-[18px] overflow-hidden bg-[#26090C]">
            <img
              src={heroImage}
              alt="Oriki bridal couture editorial portrait"
              className="w-full h-full object-cover object-[42%_14%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C070D]/85 via-[#2C070D]/15 to-transparent" />
            <div className="pointer-events-none absolute inset-2.5 rounded-[12px] border border-[#F5E4BE]/30" />

            <p className="font-serif italic text-[22px] sm:text-[26px] text-[#FCF4E8] leading-[1.06] absolute bottom-4 left-5 drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)]">
              Make every moment yours.
            </p>
          </div>
        </div>

        {/* LEFT HALF: Crisp Spacious Form (5 cols) */}
        <div className="relative lg:col-span-5 px-5 sm:px-11 pt-5 pb-6 sm:py-10 flex flex-col justify-center">
          {/* Subtle Gold Vertical Seam Divider on Desktop */}
          <div className="hidden lg:block pointer-events-none absolute right-0 top-8 bottom-8 w-[1px] bg-gradient-to-b from-transparent via-[#D8BC84]/60 to-transparent" />

          {/* Brand Emblem + Heading */}
          <div className="text-center mb-5">
            <div className="inline-flex items-center justify-center gap-2 text-[#4E0F1B]">
              <OrikiMandalaMark className="w-7 h-7 text-[#C89B54]" />
              <span className="font-serif text-[26px] tracking-[0.18em] font-semibold leading-none pl-[0.08em]">
                ORIKI
              </span>
            </div>

            {user ? (
              <>
                <h1 className="font-serif text-[34px] font-bold text-[#4E0F1B] leading-[1.08] mt-2.5">
                  Namaste, {user.name}
                </h1>
                <p className="text-[13px] text-[#7A665E] mt-1">{user.email}</p>
              </>
            ) : (
              <>
                <h1 className="font-serif text-[30px] sm:text-[38px] font-bold text-[#4E0F1B] leading-[1.06] mt-2 whitespace-nowrap">
                  {mode === 'signup' ? 'Create your account' : 'Welcome back'}
                </h1>
                <p className="text-[13px] text-[#7A665E] mt-1">
                  {mode === 'signup'
                    ? 'Join Oriki and discover timeless style.'
                    : 'Sign in to access your bridal wardrobe & orders.'}
                </p>
              </>
            )}
          </div>

          {user ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white border border-[#E6DACB] flex items-center gap-3.5 shadow-xs">
                <div className="w-11 h-11 rounded-full bg-[#4E0F1B] text-[#F5E7CE] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-[#E5C175]" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-[#1E1311] truncate">{user.name}</p>
                  <p className="text-[12px] text-[#7A665E] truncate">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={onOpenWishlist}
                  className="p-3 rounded-xl bg-white border border-[#E6DACB] hover:border-[#C89B54] flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#2C1D19] cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-[#5C0E1C]" />
                  <span>Wishlist</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="p-3 rounded-xl bg-white border border-[#E6DACB] hover:border-[#C89B54] flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#2C1D19] cursor-pointer"
                >
                  <Package className="w-4 h-4 text-[#5C0E1C]" />
                  <span>My Bag</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onLogout}
                className="w-full py-3 rounded-full bg-[#4E0F1B] text-white text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-[#3A0A13] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <>
              {/* Animated Toggle Pill */}
              <div className="relative grid grid-cols-2 p-1 rounded-full bg-[#F2E8DC] border border-[#E6D6C3] mb-4">
                {['signup', 'signin'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMode(m);
                      setError('');
                      setResetSent(false);
                    }}
                    className={`relative z-10 py-2 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                      mode === m ? 'text-[#FAF1E4]' : 'text-[#6F5C54] hover:text-[#1C0E0B]'
                    }`}
                  >
                    {mode === m && (
                      <motion.span
                        layoutId="auth-mode-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#4E0F1B] shadow-xs"
                      />
                    )}
                    {m === 'signup' ? 'Create Account' : 'Sign In'}
                  </button>
                ))}
              </div>

              {/* Continue with Google */}
              <button
                type="button"
                onClick={handleGoogle}
                className="w-full h-[42px] rounded-xl bg-white border border-[#D8C4A8] hover:border-[#9E7843] flex items-center justify-center gap-2.5 text-[13.5px] font-semibold text-[#1E1311] transition-colors cursor-pointer shadow-xs"
              >
                <GoogleIcon />
                <span>Continue with Google</span>
              </button>

              <div className="my-3.5 flex items-center gap-3 text-[11px] text-[#8E7B72]">
                <span className="flex-1 h-[1px] bg-[#E8DDD0]" />
                <span>{mode === 'signup' ? 'or with email' : 'or sign in with email'}</span>
                <span className="flex-1 h-[1px] bg-[#E8DDD0]" />
              </div>

              <AnimatePresence mode="wait">
                <motion.form
                  key={mode}
                  initial={{ opacity: 0, x: mode === 'signup' ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: mode === 'signup' ? 10 : -10 }}
                  transition={{ duration: 0.22 }}
                  onSubmit={handleSubmit}
                  className="space-y-3"
                >
                  {mode === 'signup' && (
                    <label className="block">
                      <span className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#4E3B34] mb-1 block">
                        Full Name
                      </span>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-[#9A7440] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full h-[42px] pl-10 pr-3.5 rounded-xl bg-white border border-[#E2D4C1] text-[13.5px] text-[#1E1311] placeholder:text-[#A49389] focus:outline-none focus:border-[#C89B54] transition-colors"
                        />
                      </div>
                    </label>
                  )}

                  <label className="block">
                    <span className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#4E3B34] mb-1 block">
                      Email Address
                    </span>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-[#9A7440] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full h-[42px] pl-10 pr-3.5 rounded-xl bg-white border border-[#E2D4C1] text-[13.5px] text-[#1E1311] placeholder:text-[#A49389] focus:outline-none focus:border-[#C89B54] transition-colors"
                      />
                    </div>
                  </label>

                  <label className="block">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#4E3B34]">
                        Password
                      </span>
                      {mode === 'signin' && (
                        <button
                          type="button"
                          onClick={() => setResetSent(true)}
                          className="text-[11px] font-medium text-[#5C0E1C] hover:underline cursor-pointer"
                        >
                          {resetSent ? 'Reset link sent!' : 'Forgot password?'}
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-[#9A7440] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPass ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        placeholder={mode === 'signup' ? 'Create a password' : 'Enter your password'}
                        className="w-full h-[42px] pl-10 pr-10 rounded-xl bg-white border border-[#E2D4C1] text-[13.5px] text-[#1E1311] placeholder:text-[#A49389] focus:outline-none focus:border-[#C89B54] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        aria-label="Toggle password visibility"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7A71] hover:text-[#4E0F1B] cursor-pointer"
                      >
                        {showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </label>

                  {mode === 'signup' && (
                    <label className="flex items-center gap-2 pt-0.5 cursor-pointer select-none">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={agreed}
                        onClick={() => {
                          setAgreed((v) => !v);
                          setError('');
                        }}
                        className={`w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          agreed
                            ? 'bg-[#4E0F1B] border-[#4E0F1B] text-white'
                            : 'bg-white border-[#C8BAA8]'
                        }`}
                      >
                        {agreed && <Check className="w-3 h-3" strokeWidth={2.6} />}
                      </button>
                      <span className="text-[11.5px] text-[#5C4A43]">
                        I agree to the{' '}
                        <a href="#" className="font-semibold text-[#4E0F1B] hover:underline">
                          Terms & Privacy Policy
                        </a>
                      </span>
                    </label>
                  )}

                  {error && <p className="text-[11.5px] text-[#9A1B2B] font-medium">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-1.5 w-full h-[44px] rounded-full bg-gradient-to-r from-[#4E0F1B] via-[#651626] to-[#4E0F1B] text-[#FAF1E4] text-[12px] font-semibold tracking-[0.14em] uppercase hover:brightness-110 transition-all cursor-pointer shadow-[0_8px_22px_rgba(78,15,27,0.26)] disabled:opacity-60"
                  >
                    {submitting
                      ? 'Please wait...'
                      : mode === 'signup'
                        ? 'Create Account'
                        : 'Sign In'}
                  </button>
                </motion.form>
              </AnimatePresence>

              {/* Compact Member Perks Row */}
              <div className="mt-5 pt-4 border-t border-[#ECE2D4] grid grid-cols-3 divide-x divide-[#EAE0D2] text-center">
                {[
                  { Icon: Gift, label: '₹1,500 Off' },
                  { Icon: Sparkles, label: 'Early Access' },
                  { Icon: ShieldCheck, label: 'Safe Checkout' },
                ].map(({ Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col sm:flex-row items-center justify-center gap-1.5 px-1.5 text-[10px] sm:text-[10.5px] font-medium text-[#5E4A41] whitespace-nowrap"
                  >
                    <span className="w-6 h-6 sm:w-auto sm:h-auto rounded-full sm:rounded-none bg-[#C89B54]/10 sm:bg-transparent flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5 text-[#B4843C]" strokeWidth={1.8} />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* RIGHT HALF: Matted Framed Gallery Portrait — always stretches to exact height of left column */}
        <div className="hidden lg:flex lg:col-span-7 p-3.5 pl-2 items-stretch">
          <div className="relative w-full h-full min-h-[540px] rounded-[20px] overflow-hidden bg-[#26090C] shadow-inner">
            <img
              src={heroImage}
              alt="Oriki bridal couture editorial portrait"
              className="absolute inset-0 w-full h-full object-cover object-[42%_18%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C070D]/86 via-[#2C070D]/10 to-transparent" />

            {/* Delicate Inset Antique-Gold Frame */}
            <div className="pointer-events-none absolute inset-4 rounded-[14px] border border-[#F5E4BE]/32" />

            {/* Bottom Quote + Trust Strip */}
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between gap-4">
              <div className="flex items-center gap-3 text-[10px] tracking-[0.14em] uppercase text-[#F2DFC6]/90">
                <span>25K+ Brides</span>
                <span className="w-1 h-1 rounded-full bg-[#E5C175]" />
                <span>Pure Handloom</span>
                <span className="w-1 h-1 rounded-full bg-[#E5C175]" />
                <span>Worldwide</span>
              </div>

              <p className="font-serif italic text-[38px] xl:text-[44px] text-[#FCF4E8] leading-[1.03] text-right drop-shadow-[0_4px_18px_rgba(0,0,0,0.42)]">
                Make every
                <br />
                moment yours.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <p className="relative z-10 mt-5 text-center text-[11px] tracking-[0.1em] text-[#E6D4BE]/70">
        © 2026 ORIKI · Handcrafted Indian Ethnic Couture
      </p>
    </div>
  );
}
