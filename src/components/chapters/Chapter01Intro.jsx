import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

/**
 * CHƯƠNG 01 – LÁ THƯ LÚC NỬA ĐÊM (Mở đầu & Cốt truyện)
 * - Cảnh cửa sổ phòng ấm áp có tuyết rơi ngoài trời, phong bì đỏ viền vàng bay đến.
 * - Chạm tem sáp niêm phong -> hiệu ứng gõ chữ (typewriter) -> nút bắt đầu hành trình.
 */
export default function Chapter01Intro({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [typingDone, setTypingDone] = useState(false);

  const fullText = LOVE_CONFIG.loveQuotes.introSeal;

  useEffect(() => {
    if (!opened) return;
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        clearInterval(timer);
        setTypingDone(true);
      }
    }, 34);
    return () => clearInterval(timer);
  }, [opened, fullText]);

  const handleOpenSeal = () => {
    if (opened) return;
    audioEngine.playSfx('seal');
    if (audioEngine.isMuted) {
      audioEngine.startBgm(1);
    }
    setOpened(true);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-between px-5 py-6 text-center">
      {/* Ánh sáng cửa sổ ấm áp phía trên */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4 }}
        className="w-full"
      >
        <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Chương 01 • Lá Thư Lúc Nửa Đêm
        </div>

        {/* Khung cửa sổ đêm đông */}
        <div className="relative mx-auto h-36 w-56 overflow-hidden rounded-t-full border-4 border-amber-200/30 bg-gradient-to-b from-indigo-950/90 via-purple-950/70 to-slate-900/90 shadow-[0_0_40px_rgba(251,191,36,0.2)]">
          <div className="absolute right-6 top-5 h-8 w-8 rounded-full bg-amber-200 shadow-[0_0_24px_rgba(253,230,138,0.9)]" />
          <div className="absolute inset-x-0 top-1/2 h-1 bg-amber-200/25" />
          <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-amber-200/25" />
          <div className="absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-amber-500/30 to-transparent" />
        </div>
      </motion.div>

      {/* Phong bì đỏ viền vàng bay đến */}
      <motion.div
        initial={{ y: -90, opacity: 0, rotate: -8, scale: 0.85 }}
        animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.35 }}
        className="w-full max-w-[310px]"
      >
        {!opened ? (
          <button
            type="button"
            onClick={handleOpenSeal}
            className="group relative mx-auto flex w-full flex-col items-center rounded-3xl border-2 border-amber-300/60 bg-gradient-to-br from-rose-700 via-red-800 to-rose-950 p-6 shadow-[0_18px_50px_rgba(190,18,60,0.45)] transition hover:scale-[1.02] active:scale-95"
          >
            {/* Đường viền nắp phong bì */}
            <div className="pointer-events-none absolute inset-x-4 top-0 h-16 border-b-2 border-amber-300/40" />
            <p className="font-script text-2xl text-amber-200">
              Gửi {LOVE_CONFIG.receiverName}
            </p>
            <p className="mt-1 text-xs text-rose-100/80">
              Từ {LOVE_CONFIG.senderName} • Đêm Giáng Sinh {LOVE_CONFIG.christmasDateLabel}
            </p>

            {/* Tem sáp niêm phong */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mt-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-amber-200/80 bg-gradient-to-br from-amber-400 to-rose-500 shadow-[0_0_25px_rgba(251,191,36,0.6)]"
            >
              <Heart className="h-7 w-7 fill-rose-950 text-rose-950" />
            </motion.div>
            <span className="mt-3 text-xs font-bold tracking-wide text-amber-200">
              Chạm để bóc tem sáp niêm phong ✨
            </span>
          </button>
        ) : (
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-3xl border border-amber-200/40 bg-gradient-to-b from-amber-50/95 to-rose-50/95 p-5 text-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <p className="font-script text-xl text-rose-700">
              Thư từ Bắc Cực 💌
            </p>
            <p className="mt-3 min-h-[96px] text-sm font-medium leading-relaxed text-slate-700">
              {typedText}
              {!typingDone && (
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-rose-500 align-middle" />
              )}
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Nút CTA */}
      <div className="w-full pb-2">
        {opened && typingDone ? (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            type="button"
            onClick={() => {
              audioEngine.playSfx('star');
              onNext();
            }}
            className="animate-pulse-glow w-full rounded-2xl bg-gradient-to-r from-amber-400 via-rose-400 to-amber-300 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition active:scale-95"
          >
            Bắt đầu hành trình cùng anh →
          </motion.button>
        ) : (
          <p className="text-[11px] text-amber-100/60">
            Mẹo: Bật loa ở góc trên phải để nghe nhạc Giáng sinh theo từng chương nhé 🎵
          </p>
        )}
      </div>
    </div>
  );
}
