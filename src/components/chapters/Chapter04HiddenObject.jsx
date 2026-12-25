import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Lightbulb, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

/**
 * CHƯƠNG 04 – CĂN PHÒNG KÝ ỨC (Tìm đồ vật ẩn - Hidden Object)
 * - Phòng Noel ấm cúng: lò sưởi, cây thông, bàn trà, giá sách, khung ảnh cặp đôi.
 * - Tìm 4 món đồ kỷ niệm (có nút Đèn Lồng gợi ý).
 * - Bấm trúng -> hiện ảnh kỷ niệm + chú thích ngọt ngào.
 */
export default function Chapter04HiddenObject({
  foundIds,
  customPhotos,
  onFoundItem,
  onComplete,
}) {
  const [activePhoto, setActivePhoto] = useState(null);
  const [hintId, setHintId] = useState(null);

  const items = [
    {
      id: LOVE_CONFIG.couplePhotos[0].id,
      emoji: '☕',
      label: 'Cốc cacao',
      posClass: 'left-[18%] bottom-[24%]',
      photo: {
        ...LOVE_CONFIG.couplePhotos[0],
        url: customPhotos[LOVE_CONFIG.couplePhotos[0].id] || LOVE_CONFIG.couplePhotos[0].url,
      },
    },
    {
      id: LOVE_CONFIG.couplePhotos[1].id,
      emoji: '🎟️',
      label: 'Vé xem phim',
      posClass: 'right-[16%] top-[34%]',
      photo: {
        ...LOVE_CONFIG.couplePhotos[1],
        url: customPhotos[LOVE_CONFIG.couplePhotos[1].id] || LOVE_CONFIG.couplePhotos[1].url,
      },
    },
    {
      id: LOVE_CONFIG.couplePhotos[2].id,
      emoji: '🧸',
      label: 'Gấu bông',
      posClass: 'left-[14%] top-[44%]',
      photo: {
        ...LOVE_CONFIG.couplePhotos[2],
        url: customPhotos[LOVE_CONFIG.couplePhotos[2].id] || LOVE_CONFIG.couplePhotos[2].url,
      },
    },
    {
      id: LOVE_CONFIG.couplePhotos[3].id,
      emoji: '🗝️',
      label: 'Chìa khóa vàng',
      posClass: 'right-[23%] bottom-[17%]',
      photo: {
        ...LOVE_CONFIG.couplePhotos[3],
        url: customPhotos[LOVE_CONFIG.couplePhotos[3].id] || LOVE_CONFIG.couplePhotos[3].url,
      },
    },
  ];

  const handleTapItem = (item) => {
    audioEngine.playSfx('star');
    setHintId(null);
    if (!foundIds.includes(item.id)) {
      onFoundItem(item.id);
    }
    setActivePhoto(item.photo);
  };

  const handleHint = () => {
    const remaining = items.find((it) => !foundIds.includes(it.id));
    if (remaining) {
      audioEngine.playSfx('seal');
      setHintId(remaining.id);
    }
  };

  const allFound = items.every((it) => foundIds.includes(it.id));

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100">
          Ch.04 • Căn Phòng Ký Ức ({foundIds.length}/4)
        </span>
        <button
          type="button"
          onClick={handleHint}
          className="inline-flex items-center gap-1 rounded-xl border border-amber-300/35 bg-amber-400/20 px-2.5 py-1.5 text-xs font-bold text-amber-200 active:scale-95"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          Đèn lồng gợi ý
        </button>
      </div>

      {/* Không gian phòng khách Noel ấm cúng (Ảnh minh họa cổ tích) */}
      <div className="relative my-2 flex-1 overflow-hidden rounded-3xl border border-amber-200/30 bg-[#1a0f18] shadow-inner">
        <img
          src="/assets/art/cozy-room.jpg"
          alt="Căn phòng Giáng sinh ấm áp"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/25" />

        {/* Khung ảnh cặp đôi treo trên lò sưởi */}
        <div className="absolute left-1/2 top-5 -translate-x-1/2 rounded-xl border-2 border-amber-300/80 bg-slate-950/60 p-1 shadow-xl backdrop-blur">
          <img
            src={customPhotos[LOVE_CONFIG.couplePhotos[0].id] || LOVE_CONFIG.couplePhotos[0].url}
            alt="Ảnh cặp đôi"
            className="h-14 w-20 rounded-lg object-cover"
          />
          <p className="mt-0.5 text-center text-[9px] font-bold text-amber-200">
            {LOVE_CONFIG.coupleTag}
          </p>
        </div>

        {/* 4 món đồ ẩn */}
        {items.map((item) => {
          const isFound = foundIds.includes(item.id);
          const isHinted = hintId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTapItem(item)}
              title={item.label}
              className={`absolute ${item.posClass} flex h-11 w-11 items-center justify-center rounded-full text-2xl transition active:scale-90 ${
                isFound
                  ? 'bg-emerald-500/25 ring-2 ring-emerald-300/70 opacity-75'
                  : isHinted
                  ? 'animate-bounce bg-amber-400/40 ring-4 ring-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.95)]'
                  : 'hover:scale-110 bg-white/5 hover:bg-white/15'
              }`}
            >
              <span>{item.emoji}</span>
              {isFound && (
                <CheckCircle2 className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-slate-900 text-emerald-400" />
              )}
            </button>
          );
        })}

        {/* Popup ảnh kỷ niệm khi bấm trúng */}
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            >
              <div className="w-full max-w-[290px] overflow-hidden rounded-3xl border border-amber-200/40 bg-slate-900 shadow-2xl">
                <div className="relative">
                  <img
                    src={activePhoto.url}
                    alt={activePhoto.itemName}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setActivePhoto(null)}
                    className="absolute right-2 top-2 rounded-full bg-slate-950/70 p-1.5 text-amber-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-4 text-center">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {activePhoto.itemName} • {activePhoto.date}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-amber-50">
                    “{activePhoto.caption}”
                  </p>
                  <button
                    type="button"
                    onClick={() => setActivePhoto(null)}
                    className="mt-4 w-full rounded-xl bg-amber-400 py-2 text-xs font-bold text-slate-950"
                  >
                    Cất vào Album Kỷ Niệm ✨
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Thanh trạng thái / Nút qua màn */}
      {allFound ? (
        <button
          type="button"
          onClick={() => {
            audioEngine.playSfx('heart');
            onComplete();
          }}
          className="animate-pulse-glow w-full rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3 text-sm font-bold text-slate-950 shadow-lg active:scale-95"
        >
          Đã tìm đủ 4 kỷ vật! Sang Cây Thông Điều Ước →
        </button>
      ) : (
        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-amber-100/75">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Chạm vào 4 món đồ ẩn trong phòng để mở lại ảnh kỷ niệm
        </p>
      )}
    </div>
  );
}
