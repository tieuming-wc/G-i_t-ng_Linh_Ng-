import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import { useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

/**
 * CHƯƠNG 05 – THẮP SÁNG CÂY THÔNG 5 ĐIỀU ƯỚC (Wish Tree)
 * - 5 ngôi sao tắt đèn trên cây thông Noel.
 * - Chạm vào từng ngôi sao để thắp sáng & phóng ra lời chúc/tỏ tình.
 * - Đủ 5/5 sao -> Ngôi Sao Lớn trên đỉnh sáng rực, nhận Mảnh Tim #3.
 */
export default function Chapter05WishTree({ onComplete }) {
  const [litStars, setLitStars] = useState([false, false, false, false, false]);
  const [activeWish, setActiveWish] = useState('');

  const starPositions = [
    { top: '26%', left: '50%' },
    { top: '41%', left: '37%' },
    { top: '45%', left: '63%' },
    { top: '61%', left: '32%' },
    { top: '64%', left: '66%' },
  ];

  const litCount = litStars.filter(Boolean).length;
  const allLit = litCount === 5;

  const handleLightStar = (idx) => {
    const next = [...litStars];
    next[idx] = true;
    setLitStars(next);
    setActiveWish(LOVE_CONFIG.loveQuotes.wishTreeStars[idx]);
    audioEngine.playSfx(next.every(Boolean) ? 'heart' : 'star');
  };

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100">
          Ch.05 • Cây Thông 5 Điều Ước
        </span>
        <span className="rounded-xl border border-amber-300/30 bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-200">
          Đã thắp: {litCount}/5 ⭐
        </span>
      </div>

      {/* Cây thông Noel to đẹp lung linh */}
      <div className="relative my-2 flex flex-1 flex-col items-center justify-end overflow-hidden rounded-3xl border border-amber-200/25 bg-[#0b1026]">
        {/* Ảnh cây thông Noel độ nét cao, sáng dần theo số sao được thắp */}
        <img
          src="/assets/art/christmas-tree.jpg"
          alt="Cây thông Noel điều ước"
          style={{
            filter: `brightness(${0.52 + litCount * 0.12}) saturate(${0.85 + litCount * 0.08})`,
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-700"
        />

        {/* Hào quang tăng dần theo số sao sáng */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: 0.12 + litCount * 0.16,
            background:
              'radial-gradient(circle at 50% 42%, rgba(251,191,36,0.45), rgba(244,63,94,0.12) 48%, transparent 74%)',
          }}
        />

        {/* Ngôi sao lớn trên đỉnh */}
        <motion.div
          animate={allLit ? { scale: [1, 1.25, 1.1], rotate: [0, 8, -8, 0] } : {}}
          transition={{ repeat: allLit ? Infinity : 0, duration: 2.5 }}
          style={{ top: '8%', left: '50%' }}
          className={`absolute -translate-x-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-500 ${
            allLit
              ? 'bg-amber-300/35 text-amber-300 shadow-[0_0_38px_rgba(253,224,71,1)]'
              : 'text-slate-500/70'
          }`}
        >
          <Star className={`h-9 w-9 ${allLit ? 'fill-amber-300' : 'fill-slate-800/70'}`} />
        </motion.div>

        {/* 5 Ngôi sao điều ước */}
        {starPositions.map((pos, idx) => {
          const isLit = litStars[idx];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleLightStar(idx)}
              style={{ top: pos.top, left: pos.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full transition-all active:scale-90 ${
                isLit
                  ? 'bg-amber-300/25 text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.95)] scale-110'
                  : 'animate-pulse bg-white/10 text-slate-400 hover:bg-white/20'
              }`}
            >
              <Star className={`h-6 w-6 ${isLit ? 'fill-amber-300' : ''}`} />
            </button>
          );
        })}

        {/* Lời chúc hiện ra */}
        {activeWish && (
          <motion.div
            key={activeWish}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-20 mx-4 mt-3 rounded-2xl border border-amber-200/30 bg-slate-900/85 px-3.5 py-2.5 text-center backdrop-blur"
          >
            <p className="text-xs italic leading-relaxed text-amber-100">“{activeWish}”</p>
          </motion.div>
        )}
      </div>

      {allLit ? (
        <button
          type="button"
          onClick={onComplete}
          className="animate-pulse-glow flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3 text-sm font-bold text-slate-950 shadow-lg active:scale-95"
        >
          <Heart className="h-4 w-4 fill-rose-700 text-rose-700" />
          Nhận Mảnh Tim #3 & Sang Giai Điệu →
        </button>
      ) : (
        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-amber-100/75">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Chạm vào từng ngôi sao trên cây để thắp sáng điều ước
        </p>
      )}
    </div>
  );
}
