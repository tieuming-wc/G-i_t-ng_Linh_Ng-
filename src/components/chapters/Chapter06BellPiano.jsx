import { motion } from 'framer-motion';
import { Heart, Music, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

const KEYS = [
  { id: 0, label: 'A', note: 'Mi', freq: 659.25, color: 'from-rose-500/80 to-rose-700/80' },
  { id: 1, label: 'S', note: 'Fa', freq: 698.46, color: 'from-amber-400/80 to-amber-600/80' },
  { id: 2, label: 'D', note: 'Sol', freq: 783.99, color: 'from-emerald-500/80 to-emerald-700/80' },
  { id: 3, label: 'F', note: 'Đô', freq: 523.25, color: 'from-sky-400/80 to-indigo-600/80' },
];

// Giai điệu Jingle Bells nhẹ nhàng (16 nốt dễ bấm)
const SONG_LANE_SEQUENCE = [0, 0, 0, 0, 0, 0, 0, 2, 3, 1, 0, 1, 1, 1, 0, 2];

/**
 * CHƯƠNG 06 – GIAI ĐIỆU CỦA HAI ĐỨA (Mini-game Đàn Chuông Noel)
 * - 4 phím chuông gỗ ấm áp (chạm tay hoặc phím A-S-D-F).
 * - Chơi xong đoạn nhạc ngắn -> tuyết ngừng rơi và hóa thành đom đóm vàng, nhận Mảnh Tim #4.
 */
export default function Chapter06BellPiano({ onFireflies, onComplete }) {
  const [step, setStep] = useState(0);
  const [activeKey, setActiveKey] = useState(null);
  const [cleared, setCleared] = useState(false);
  const stepRef = useRef(0);

  const totalNotes = SONG_LANE_SEQUENCE.length;
  const expectedLane = SONG_LANE_SEQUENCE[step] ?? 0;

  const triggerKey = (laneId) => {
    if (cleared) return;
    const keyInfo = KEYS[laneId];
    if (!keyInfo) return;

    audioEngine.ensureContext();
    audioEngine.playTone(keyInfo.freq, 0.42, 'triangle', 0.14);
    setActiveKey(laneId);
    setTimeout(() => setActiveKey(null), 160);

    // Cho phép bấm đúng nốt sáng (hoặc bấm bất kỳ để không gây tụt mood, nhưng nốt sáng tăng tiến độ nhanh)
    if (laneId === SONG_LANE_SEQUENCE[stepRef.current]) {
      const next = stepRef.current + 1;
      stepRef.current = next;
      setStep(next);
      if (next >= totalNotes) {
        setCleared(true);
        onFireflies?.(true);
        audioEngine.playSfx('heart');
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toUpperCase();
      const found = KEYS.find((item) => item.label === k);
      if (found) triggerKey(found.id);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cleared]);

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100">
          Ch.06 • Đàn Chuông Giáng Sinh
        </span>
        <span className="inline-flex items-center gap-1 rounded-xl border border-amber-300/30 bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-200">
          <Music className="h-3.5 w-3.5" />
          {Math.min(step, totalNotes)}/{totalNotes}
        </span>
      </div>

      {/* Khu vực nốt sáng rơi xuống */}
      <div className="relative my-2 flex flex-1 flex-col justify-end overflow-hidden rounded-3xl border border-amber-200/20 bg-gradient-to-b from-slate-950/75 via-indigo-950/50 to-amber-950/40 p-3">
        {/* Cửa sổ đom đóm */}
        <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-amber-100/80 backdrop-blur">
            {cleared
              ? '✨ Tuyết đã hóa thành đom đóm vàng rồi!'
              : 'Chạm vào phím chuông đang phát sáng (hoặc A - S - D - F)'}
          </span>
        </div>

        {/* 4 làn nốt */}
        <div className="relative grid flex-1 grid-cols-4 gap-2 pt-10">
          {KEYS.map((k) => {
            const isTarget = !cleared && expectedLane === k.id;
            const nextIsTarget = !cleared && SONG_LANE_SEQUENCE[step + 1] === k.id;
            return (
              <div
                key={k.id}
                className="relative flex flex-col items-center justify-end rounded-2xl border border-white/10 bg-white/[0.03] pb-2"
              >
                {nextIsTarget && (
                  <motion.div
                    initial={{ y: -20, opacity: 0.4 }}
                    animate={{ y: 20, opacity: 0.7 }}
                    className="mb-auto mt-6 h-5 w-5 rounded-full bg-amber-200/40 blur-[1px]"
                  />
                )}
                {isTarget && (
                  <motion.div
                    key={`note-${step}`}
                    initial={{ y: -110, scale: 0.85 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 160, damping: 16 }}
                    className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-400 text-base shadow-[0_0_22px_rgba(251,191,36,0.9)]"
                  >
                    🔔
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* 4 phím chuông gỗ ấm áp */}
        <div className="mt-2 grid grid-cols-4 gap-2">
          {KEYS.map((k) => {
            const isTarget = !cleared && expectedLane === k.id;
            const isPressed = activeKey === k.id;
            return (
              <button
                key={k.id}
                type="button"
                onPointerDown={() => triggerKey(k.id)}
                className={`flex h-20 flex-col items-center justify-center rounded-2xl border-2 transition active:scale-95 ${
                  isTarget
                    ? `bg-gradient-to-b ${k.color} border-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.65)]`
                    : 'border-amber-200/20 bg-amber-950/60 hover:bg-amber-900/60'
                } ${isPressed ? 'scale-95 brightness-125' : ''}`}
              >
                <span className="text-sm font-bold text-amber-50">{k.note}</span>
                <span className="mt-1 rounded bg-black/30 px-1.5 py-0.5 text-[10px] font-bold text-amber-200/80">
                  {k.label}
                </span>
              </button>
            );
          })}
        </div>

        {cleared && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/85 p-5 text-center backdrop-blur-md"
          >
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/25 border border-rose-300/40">
              <Heart className="h-7 w-7 fill-rose-400 text-rose-400" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Nhận được Mảnh Tim #4 ✨
            </p>
            <p className="mt-3 font-display text-base italic leading-relaxed text-amber-50">
              “{LOVE_CONFIG.loveQuotes.chapter06Clear}”
            </p>
            <button
              type="button"
              onClick={onComplete}
              className="mt-5 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3 text-sm font-bold text-slate-950 shadow-lg active:scale-95"
            >
              Sang Trắc Nghiệm Hiểu Nhau →
            </button>
          </motion.div>
        )}
      </div>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-amber-100/75">
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        Mỗi nốt chuông vang lên là một nhịp tim dành cho em
      </p>
    </div>
  );
}
