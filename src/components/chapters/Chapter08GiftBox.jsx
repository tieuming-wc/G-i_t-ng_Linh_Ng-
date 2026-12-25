import { motion } from 'framer-motion';
import { Delete, Gift, Heart, HelpCircle, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

/**
 * CHƯƠNG 08 – MỞ HỘP QUÀ KỶ NIỆM (Passcode Love Lock)
 * - Ghép 5 Mảnh Tim vào nắp hộp quà đỏ nơ vàng.
 * - Nhập mật mã ngày kỷ niệm DD/MM (LOVE_CONFIG.anniversaryCode).
 * - Đúng mã -> nắp hộp mở, hiện Bức Thư Tình Dài có chữ ký.
 */
export default function Chapter08GiftBox({ onUnlockLetter, onComplete }) {
  const [code, setCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [opened, setOpened] = useState(false);

  const handleDigit = (digit) => {
    if (opened || code.length >= 4) return;
    audioEngine.playSfx('star');
    const next = code + digit;
    setCode(next);
    setErrorMsg('');

    if (next.length === 4) {
      if (next === LOVE_CONFIG.anniversaryCode) {
        audioEngine.playSfx('firework');
        setOpened(true);
        onUnlockLetter?.();
      } else {
        audioEngine.playSfx('bump');
        setErrorMsg('Chưa đúng rồi nè, bấm "Gợi ý" bên dưới xem thử nha!');
        setTimeout(() => setCode(''), 550);
      }
    }
  };

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100">
          Ch.08 • Hộp Quà Kỷ Niệm
        </span>
        <span className="rounded-xl border border-rose-300/30 bg-rose-500/20 px-2.5 py-1 text-xs font-bold text-rose-200">
          {LOVE_CONFIG.senderName} & {LOVE_CONFIG.receiverName}
        </span>
      </div>

      {!opened ? (
        <div className="my-auto flex flex-col items-center">
          {/* Hộp quà đỏ thắt nơ vàng + 5 mảnh tim */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2.8 }}
            className="relative mb-3 flex h-24 w-28 flex-col items-center justify-center rounded-2xl border-2 border-amber-300/70 bg-gradient-to-br from-rose-600 to-red-900 shadow-[0_12px_35px_rgba(225,29,72,0.45)]"
          >
            <div className="absolute inset-y-0 w-4 bg-amber-300/80" />
            <div className="absolute inset-x-0 h-3.5 bg-amber-300/80" />
            <Gift className="relative z-10 h-9 w-9 text-amber-100" />
            <div className="relative z-10 mt-1 flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Heart key={i} className="h-3 w-3 fill-amber-200 text-amber-200" />
              ))}
            </div>
          </motion.div>

          <p className="text-center text-xs font-semibold text-amber-100">
            Nhập mật mã ngày kỷ niệm (DDMM) để mở hộp quà
          </p>

          {/* 4 ô hiển thị mã */}
          <div className="my-3 flex gap-2.5">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-300/40 bg-slate-900/80 text-lg font-bold text-amber-200 shadow-inner"
              >
                {code[idx] ? code[idx] : '•'}
              </div>
            ))}
          </div>

          {errorMsg && <p className="mb-2 text-center text-xs text-rose-300">{errorMsg}</p>}

          {/* Bàn phím số */}
          <div className="grid w-full max-w-[240px] grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => handleDigit(d)}
                className="rounded-xl border border-white/15 bg-white/10 py-2.5 text-sm font-bold text-amber-50 transition hover:bg-white/20 active:scale-95"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="flex items-center justify-center rounded-xl border border-amber-300/30 bg-amber-400/15 py-2.5 text-xs font-bold text-amber-200 active:scale-95"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="rounded-xl border border-white/15 bg-white/10 py-2.5 text-sm font-bold text-amber-50 transition hover:bg-white/20 active:scale-95"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => setCode((c) => c.slice(0, -1))}
              className="flex items-center justify-center rounded-xl border border-white/15 bg-white/10 py-2.5 text-amber-200 active:scale-95"
            >
              <Delete className="h-4 w-4" />
            </button>
          </div>

          {showHint && (
            <p className="mt-2.5 rounded-xl bg-amber-400/15 px-3 py-1.5 text-center text-[11px] text-amber-200">
              {LOVE_CONFIG.anniversaryHint}
            </p>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="my-2 flex flex-1 flex-col overflow-hidden rounded-3xl border border-amber-200/45 bg-gradient-to-b from-amber-50 to-rose-50 p-5 text-slate-800 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between border-b border-rose-200 pb-2">
            <span className="font-script text-2xl text-rose-700">Thư Tình Đêm Noel 💌</span>
            <span className="text-[11px] font-semibold text-rose-500">
              {LOVE_CONFIG.christmasDateLabel}
            </span>
          </div>

          <div className="custom-scroll flex-1 overflow-y-auto whitespace-pre-line pr-1 text-xs font-medium leading-relaxed text-slate-700">
            {LOVE_CONFIG.mainLoveLetter}
          </div>

          <div className="mt-3 border-t border-rose-200 pt-2 text-right">
            <p className="font-script text-xl text-rose-700">
              Thương em thật nhiều, {LOVE_CONFIG.senderName} ❤️
            </p>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 py-3 text-sm font-bold text-white shadow-lg active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            Đi chụp Photobooth Phép Thuật →
          </button>
        </motion.div>
      )}

      {!opened && (
        <p className="text-center text-[11px] text-amber-100/70">
          5 mảnh trái tim đã ghép vào nắp hộp quà rồi đó ✨
        </p>
      )}
    </div>
  );
}
