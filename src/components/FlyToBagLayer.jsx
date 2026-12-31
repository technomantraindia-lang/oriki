import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, X } from 'lucide-react';

// Crisp, vector-sharp luxury Oriki velvet & antique gold foil gift box SVG
function CoutureGiftBox({ lidClosed }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-[84px] h-[84px] overflow-visible drop-shadow-[0_18px_32px_rgba(28,8,12,0.42)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="box-maroon-front" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#691829" />
          <stop offset="55%" stopColor="#4A0E19" />
          <stop offset="100%" stopColor="#2C070E" />
        </linearGradient>
        <linearGradient id="box-maroon-lid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A1D30" />
          <stop offset="100%" stopColor="#4A0E19" />
        </linearGradient>
        <linearGradient id="box-gold-foil" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B6873C" />
          <stop offset="30%" stopColor="#F5E1A8" />
          <stop offset="55%" stopColor="#C99949" />
          <stop offset="80%" stopColor="#FAF0CB" />
          <stop offset="100%" stopColor="#9A6D29" />
        </linearGradient>
      </defs>

      {/* Interior dark velvet opening */}
      <rect x="24" y="48" width="72" height="12" rx="2" fill="#1C0509" />

      {/* Main Box Base */}
      <rect
        x="22"
        y="52"
        width="76"
        height="52"
        rx="6"
        fill="url(#box-maroon-front)"
        stroke="url(#box-gold-foil)"
        strokeWidth="2"
      />

      {/* Vertical Gold Silk Ribbon */}
      <rect x="54" y="52" width="12" height="52" fill="url(#box-gold-foil)" />

      {/* Horizontal Gold Waist Trim */}
      <rect x="22" y="75" width="76" height="6" fill="url(#box-gold-foil)" opacity="0.92" />

      {/* Subtle Gold Oriki Seal Diamond */}
      <g transform="translate(60 78)">
        <rect
          x="-9"
          y="-9"
          width="18"
          height="18"
          rx="2"
          transform="rotate(45)"
          fill="#22070C"
          stroke="url(#box-gold-foil)"
          strokeWidth="1.6"
        />
        <text
          x="0"
          y="3.5"
          textAnchor="middle"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="11"
          fontWeight="700"
          fill="#F6E4B0"
        >
          O
        </text>
      </g>

      {/* Smoothly Lowering Luxury Lid + Silk Bow */}
      <motion.g
        initial={false}
        animate={{
          y: lidClosed ? 0 : -34,
          opacity: lidClosed ? 1 : 0,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Lid Body */}
        <rect
          x="18"
          y="40"
          width="84"
          height="17"
          rx="4"
          fill="url(#box-maroon-lid)"
          stroke="url(#box-gold-foil)"
          strokeWidth="2"
        />
        {/* Lid Center Ribbon */}
        <rect x="54" y="40" width="12" height="17" fill="url(#box-gold-foil)" />

        {/* Sculpted Gold Ribbon Bow */}
        <motion.g
          initial={false}
          animate={{ scale: lidClosed ? 1 : 0.4, opacity: lidClosed ? 1 : 0 }}
          transition={{ duration: 0.26, delay: lidClosed ? 0.08 : 0, ease: [0.34, 1.56, 0.64, 1] }}
          style={{ transformOrigin: '60px 38px' }}
        >
          <path
            d="M 60 39 C 46 24, 30 28, 38 38 C 43 43, 54 41, 60 39 Z"
            fill="url(#box-gold-foil)"
            stroke="#9B6E2A"
            strokeWidth="0.8"
          />
          <path
            d="M 60 39 C 74 24, 90 28, 82 38 C 77 43, 66 41, 60 39 Z"
            fill="url(#box-gold-foil)"
            stroke="#9B6E2A"
            strokeWidth="0.8"
          />
          <circle cx="60" cy="39" r="5" fill="#F8E8B8" stroke="#9B6E2A" strokeWidth="1" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

// Compute smooth quadratic Bezier curve points from box center to header Bag
function sampleArc(x0, y0, x1, y1, steps = 10) {
  const cx = (x0 + x1) / 2 + (x1 > x0 ? -50 : 50);
  const cy = Math.min(y0, y1) - 110;
  const xs = [];
  const ys = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    xs.push(inv * inv * x0 + 2 * inv * t * cx + t * t * x1);
    ys.push(inv * inv * y0 + 2 * inv * t * cy + t * t * y1);
  }
  return { xs, ys };
}

function SinglePackAndFly({ item, onDone }) {
  const { startRect, targetRect, image, imagePosition } = item;
  const [phase, setPhase] = useState('pack'); // 'pack' -> 'seal' -> 'fly'

  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height * 0.45;
  const boxX = startX;
  const boxY = startRect.top + startRect.height * 0.56;
  const targetX = targetRect.left + targetRect.width / 2;
  const targetY = targetRect.top + targetRect.height / 2;

  const arc = sampleArc(boxX, boxY, targetX, targetY, 8);

  useEffect(() => {
    const tSeal = setTimeout(() => setPhase('seal'), 440);
    const tFly = setTimeout(() => setPhase('fly'), 740);
    const tDone = setTimeout(() => onDone(item.id, item.product), 1380);
    return () => {
      clearTimeout(tSeal);
      clearTimeout(tFly);
      clearTimeout(tDone);
    };
  }, [item.id, item.product, onDone]);

  return (
    <>
      {/* Gold Celebratory Pulse Ring when the lid seals shut */}
      {phase === 'seal' && (
        <motion.div
          initial={{ opacity: 0.9, scale: 0.5 }}
          animate={{ opacity: 0, scale: 1.9 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          style={{
            left: boxX,
            top: boxY,
            x: '-50%',
            y: '-50%',
          }}
          className="fixed z-[101] w-24 h-24 rounded-full border-2 border-[#EED69C] pointer-events-none"
        />
      )}

      {/* STAGE 1: Lifted Product Photo cleanly drops inside the opening velvet box */}
      {phase === 'pack' && (
        <motion.div
          initial={{
            left: startX,
            top: startY - 36,
            x: '-50%',
            y: '-50%',
            scale: 1,
            opacity: 0.98,
            rotate: 0,
          }}
          animate={{
            top: [startY - 36, startY - 70, boxY - 4],
            scale: [1, 0.72, 0.3],
            rotate: [0, -5, 2],
            opacity: [0.98, 1, 0],
          }}
          transition={{ duration: 0.46, times: [0, 0.38, 1], ease: [0.32, 0, 0.58, 1] }}
          className="fixed z-[103] w-24 h-28 rounded-lg overflow-hidden border-2 border-[#F5E1A8] shadow-[0_14px_30px_rgba(24,8,10,0.34)] pointer-events-none bg-[#FAF3EB]"
        >
          <img
            src={image}
            alt=""
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
            className="w-full h-full object-cover object-top"
          />
        </motion.div>
      )}

      {/* Subtle Golden Stardust Trail during flight */}
      {phase === 'fly' &&
        [0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            initial={{ left: boxX, top: boxY, x: '-50%', y: '-50%', opacity: 0.85, scale: 1 }}
            animate={{
              left: arc.xs,
              top: arc.ys,
              opacity: [0.85, 0.65, 0],
              scale: [1 - dot * 0.2, 0.6, 0.1],
            }}
            transition={{
              duration: 0.62,
              delay: (dot + 1) * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed z-[101] w-2.5 h-2.5 rounded-full bg-[#F5E1A8] shadow-[0_0_12px_rgba(238,214,156,0.95)] pointer-events-none"
          />
        ))}

      {/* STAGE 1 → 3: Couture Gift Box Appears -> Seals Shut -> Arcs Smoothly into Header Bag */}
      <motion.div
        initial={{
          left: boxX,
          top: boxY,
          x: '-50%',
          y: '-50%',
          scale: 0.35,
          opacity: 0,
          rotate: 0,
        }}
        animate={
          phase === 'fly'
            ? {
                left: arc.xs,
                top: arc.ys,
                scale: [1.04, 0.85, 0.26],
                rotate: [0, 8, -4],
                opacity: [1, 1, 0.2],
              }
            : {
                left: boxX,
                top: boxY,
                scale: phase === 'seal' ? [1, 1.12, 1.04] : 1,
                opacity: 1,
                rotate: 0,
              }
        }
        transition={
          phase === 'fly'
            ? { duration: 0.62, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.28, ease: [0.34, 1.4, 0.64, 1] }
        }
        className="fixed z-[102] pointer-events-none"
      >
        <CoutureGiftBox lidClosed={phase !== 'pack'} />
      </motion.div>
    </>
  );
}

export function AddedToBagToast({ item, onClose, onViewBag }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.toastId}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] w-[92%] max-w-[420px] rounded-2xl bg-[#1C0D0F]/96 backdrop-blur-md border border-[#DFBD80]/45 shadow-[0_20px_50px_rgba(20,6,9,0.4)] p-3 flex items-center gap-3.5 text-[#F7ECE0]"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-12 h-14 rounded-lg object-cover object-top border border-[#DFBD80]/40 shrink-0"
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#E5C175]">
              <Check className="w-3.5 h-3.5" />
              <span>Packed in Your Bag</span>
            </div>
            <p className="font-serif text-[17px] leading-tight truncate mt-0.5 text-[#FCF4E8]">
              {item.name}
            </p>
          </div>

          <button
            type="button"
            onClick={onViewBag}
            className="px-3.5 py-2 rounded-full bg-[#F5E7CE] text-[#1C0D0F] text-[10.5px] font-semibold tracking-[0.1em] uppercase hover:bg-white transition-colors inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span>View</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="p-1 text-[#CBBBA8] hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function FlyToBagLayer({ animations, onComplete }) {
  if (!animations.length) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden" aria-hidden="true">
      {animations.map((item) => (
        <SinglePackAndFly key={item.id} item={item} onDone={onComplete} />
      ))}
    </div>
  );
}
