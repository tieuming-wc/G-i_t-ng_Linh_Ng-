import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

/**
 * CHƯƠNG 03 – CÚ NHẢY DÙ VỀ MÁI NHÀ ẤM (Landing Mini-game)
 * - Vuốt trái/phải (hoặc phím mũi tên) điều khiển dù lọt qua 3 vòng hào quang.
 * - Thanh chỉ báo "Đúng hướng rồi, thả tay nhé!" khi căn chuẩn tâm ống khói.
 * - Đáp trúng -> pháo hoa vàng, nhận Mảnh Tim #2.
 */
export default function Chapter03Parachute({ onComplete }) {
  const [santaX, setSantaX] = useState(50); // % 12..88
  const [progressY, setProgressY] = useState(8); // % 8..84
  const [ringsHit, setRingsHit] = useState([false, false, false]);
  const [aligned, setAligned] = useState(false);
  const [landed, setLanded] = useState(false);
  const [retryMsg, setRetryMsg] = useState('');

  const xRef = useRef(50);
  const yRef = useRef(8);
  const ringsRef = useRef([false, false, false]);
  const landedRef = useRef(false);

  // 3 vòng hào quang trên không
  const rings = [
    { y: 26, x: 32 },
    { y: 46, x: 68 },
    { y: 65, x: 46 },
  ];
  const chimneyX = 50;

  useEffect(() => {
    const onKey = (e) => {
      if (landedRef.current) return;
      if (e.key === 'ArrowLeft' || e.key === 'a') {
        xRef.current = Math.max(12, xRef.current - 5);
        setSantaX(xRef.current);
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        xRef.current = Math.min(88, xRef.current + 5);
        setSantaX(xRef.current);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (landedRef.current) return;
      // Gió nhẹ đẩy ngang
      const wind = Math.sin(Date.now() / 700) * 0.45;
      xRef.current = Math.min(88, Math.max(12, xRef.current + wind));
      yRef.current += 0.55;

      // Kiểm tra đi qua 3 vòng hào quang
      rings.forEach((ring, idx) => {
        if (!ringsRef.current[idx] && Math.abs(yRef.current - ring.y) < 5 && Math.abs(xRef.current - ring.x) < 13) {
          ringsRef.current[idx] = true;
          setRingsHit([...ringsRef.current]);
          audioEngine.playSfx('star');
        }
      });

      const isAligned = Math.abs(xRef.current - chimneyX) < 12;
      setAligned(isAligned);

      if (yRef.current >= 82) {
        if (isAligned) {
          landedRef.current = true;
          setLanded(true);
          audioEngine.playSfx('firework');
        } else {
          // Bay lên nhẹ lại để người chơi đáp lại vui vẻ
          yRef.current = 12;
          ringsRef.current = [false, false, false];
          setRingsHit([false, false, false]);
          setRetryMsg('Gió thổi lệch xíu rồi, thử đáp lại vào tâm ống khói nhé!');
          setTimeout(() => setRetryMsg(''), 2200);
        }
      }

      setSantaX(xRef.current);
      setProgressY(yRef.current);
    }, 45);

    return () => clearInterval(timer);
  }, []);

  const handleTouchOrDrag = (clientX, rect) => {
    if (landedRef.current) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    xRef.current = Math.min(88, Math.max(12, pct));
    setSantaX(xRef.current);
  };

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100">
          Ch.03 • Nhảy Dù Về Mái Nhà
        </span>
        <span className="rounded-xl border border-amber-300/30 bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-200">
          Vòng sáng: {ringsHit.filter(Boolean).length}/3
        </span>
      </div>

      {/* Thanh chỉ báo căn hướng */}
      <div className="my-1.5 text-center">
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-bold transition ${
            aligned
              ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-300/50'
              : 'bg-white/10 text-amber-100/80'
          }`}
        >
          {aligned
            ? '✨ Đúng hướng rồi, thả tay nhé!'
            : retryMsg || 'Vuốt trái/phải qua 3 vòng sáng & đáp vào ống khói'}
        </span>
      </div>

      {/* Không gian nhảy dù */}
      <div
        onPointerDown={(e) => handleTouchOrDrag(e.clientX, e.currentTarget.getBoundingClientRect())}
        onPointerMove={(e) => e.buttons > 0 && handleTouchOrDrag(e.clientX, e.currentTarget.getBoundingClientRect())}
        onTouchMove={(e) => {
          const t = e.touches[0];
          if (t) handleTouchOrDrag(t.clientX, e.currentTarget.getBoundingClientRect());
        }}
        className="relative flex-1 touch-none overflow-hidden rounded-3xl border border-amber-200/20 bg-gradient-to-b from-indigo-950/75 via-purple-950/50 to-slate-900"
      >
        {/* 3 vòng hào quang */}
        {rings.map((r, idx) => (
          <div
            key={idx}
            style={{ left: `${r.x}%`, top: `${r.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 h-10 w-16 rounded-full border-2 transition ${
              ringsHit[idx]
                ? 'border-emerald-300 bg-emerald-400/20 scale-110'
                : 'border-amber-300/80 bg-amber-300/10 shadow-[0_0_16px_rgba(251,191,36,0.45)]'
            }`}
          />
        ))}

        {/* Ông Noel bung dù SVG sắc nét, to đẹp */}
        <div
          style={{ left: `${santaX}%`, top: `${progressY}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        >
          <svg viewBox="0 0 90 105" className="h-24 w-20 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]">
            {/* Vòm dù đỏ viền vàng */}
            <path d="M10 38 Q45 -4 80 38 Z" fill="#e11d48" stroke="#fde68a" strokeWidth="2.5" />
            <path d="M28 38 Q45 4 62 38 Z" fill="#fbbf24" opacity="0.9" />
            {/* Dây dù */}
            <line x1="14" y1="38" x2="40" y2="66" stroke="#fef3c7" strokeWidth="1.5" />
            <line x1="45" y1="38" x2="45" y2="66" stroke="#fef3c7" strokeWidth="1.5" />
            <line x1="76" y1="38" x2="50" y2="66" stroke="#fef3c7" strokeWidth="1.5" />
            {/* Ông già Noel */}
            <circle cx="45" cy="78" r="11" fill="#be123c" stroke="#fde68a" strokeWidth="1.5" />
            <circle cx="45" cy="64" r="8" fill="#fed7aa" />
            <path d="M37 66 Q45 77 53 66 Z" fill="#ffffff" />
            <path d="M36 60 L45 48 L54 60 Z" fill="#dc2626" />
            <circle cx="45" cy="48" r="3" fill="#ffffff" />
          </svg>
        </div>

        {/* Mái nhà tuyết & ống khói gạch phát sáng */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-amber-950 via-stone-800 to-slate-700 border-t-[6px] border-white shadow-[0_-4px_20px_rgba(255,255,255,0.3)]">
          <div
            style={{ left: `${chimneyX}%` }}
            className="absolute -top-11 -translate-x-1/2 flex flex-col items-center"
          >
            <div className="h-3.5 w-20 rounded-t-lg bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.95)]" />
            <div className="h-10 w-14 border-x-2 border-amber-300/60 bg-gradient-to-b from-rose-700 to-rose-950" />
          </div>
        </div>

        {landed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/85 p-5 text-center backdrop-blur-md"
          >
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/25 border border-amber-300/50">
              <Heart className="h-7 w-7 fill-rose-400 text-rose-400" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Đáp trúng ống khói! Nhận Mảnh Tim #2 🎆
            </p>
            <p className="mt-3 font-display text-base italic leading-relaxed text-amber-50">
              “{LOVE_CONFIG.loveQuotes.chapter03Clear}”
            </p>
            <button
              type="button"
              onClick={onComplete}
              className="mt-5 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3 text-sm font-bold text-slate-950 shadow-lg active:scale-95"
            >
              Bước vào Căn Phòng Ký Ức →
            </button>
          </motion.div>
        )}
      </div>

      {/* Nút điều hướng phụ */}
      <div className="mt-2 flex items-center justify-between text-[11px] text-amber-100/70">
        <span className="flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Chỉnh hướng dù thật khéo nhé
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              xRef.current = Math.max(12, xRef.current - 8);
              setSantaX(xRef.current);
            }}
            className="rounded-lg bg-white/10 px-2.5 py-1 text-amber-100 active:scale-90"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              xRef.current = Math.min(88, xRef.current + 8);
              setSantaX(xRef.current);
            }}
            className="rounded-lg bg-white/10 px-2.5 py-1 text-amber-100 active:scale-90"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
