import { motion } from 'framer-motion';
import { Award, Download, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

const DODGE_TEXTS = [
  'Để em suy nghĩ...',
  'Ơ kìa suy nghĩ gì nữa 🥺',
  'Anh mua sẵn cacao nóng rồi nè ☕',
  'Bấm nút bên cạnh đi mà ❤️',
];

/**
 * CHƯƠNG 10 – LỜI TỎ TÌNH & GIẤY CHỨNG NHẬN MÙA ĐÔNG (Grand Finale)
 * - Hiện dải ảnh Photobooth + slide ảnh kỷ niệm.
 * - Câu hỏi lớn + 2 nút ("Em đồng ý ❤️" và nút tinh nghịch "Để em suy nghĩ...").
 * - Đồng ý -> Pháo hoa tim + Giấy Chứng Nhận Giáng Sinh Chính Thức (tải PNG được).
 */
export default function Chapter10Finale({ photoboothStrips, customPhotos, onRestart }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);

  const slides =
    LOVE_CONFIG.galleryPhotos?.length > 0
      ? LOVE_CONFIG.galleryPhotos.map((url, i) => {
          const matched = LOVE_CONFIG.couplePhotos[i];
          return matched ? customPhotos[matched.id] || matched.url : url;
        })
      : LOVE_CONFIG.couplePhotos.map((p) => customPhotos[p.id] || p.url);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % slides.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleDodge = () => {
    audioEngine.playSfx('bump');
    setDodgeCount((c) => c + 1);
    setDodgeOffset({
      x: (Math.random() - 0.5) * 90,
      y: (Math.random() - 0.5) * 40,
    });
  };

  const handleAccept = () => {
    audioEngine.playSfx('firework');
    setAccepted(true);
  };

  const handleDownloadCertificate = () => {
    const dpr = 2;
    const W = 520;
    const H = 680;
    const canvas = document.createElement('canvas');
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#1e1b4b');
    grad.addColorStop(0.55, '#4c0519');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, W - 36, H - 36);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28, 28, W - 56, H - 56);

    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('GIẤY CHỨNG NHẬN GIÁNG SINH', W / 2, 95);

    ctx.fillStyle = '#fda4af';
    ctx.font = 'italic 16px Georgia, serif';
    ctx.fillText('Chứng nhận khoảnh khắc ngọt ngào mùa đông', W / 2, 130);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(`${LOVE_CONFIG.senderName}  ❤️  ${LOVE_CONFIG.receiverName}`, W / 2, 215);

    ctx.fillStyle = '#fef3c7';
    ctx.font = '16px sans-serif';
    ctx.fillText(`Ngày cấp: ${LOVE_CONFIG.christmasDateLabel} • Kỷ niệm ${LOVE_CONFIG.anniversaryDisplay}`, W / 2, 265);

    // Cam kết dễ thương (xuống dòng gọn)
    ctx.fillStyle = '#fde68a';
    ctx.font = 'italic 17px Georgia, serif';
    const words = LOVE_CONFIG.certificatePledge.split(' ');
    let line = '';
    let y = 340;
    for (const w of words) {
      const test = line + w + ' ';
      if (ctx.measureText(test).width > 400) {
        ctx.fillText(line.trim(), W / 2, y);
        line = w + ' ';
        y += 28;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line.trim(), W / 2, y);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText('Merry Christmas & Happy Together Forever ✨', W / 2, 560);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `ChungNhanGiangSinh-${LOVE_CONFIG.coupleTag}.png`;
    a.click();
  };

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100">
          Ch.10 • Lời Tỏ Tình Mùa Đông
        </span>
        <span className="inline-flex items-center gap-1 rounded-xl bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-200 border border-amber-300/30">
          <Sparkles className="h-3.5 w-3.5" />
          Grand Finale
        </span>
      </div>

      {!accepted ? (
        <div className="my-2 flex flex-1 flex-col justify-between overflow-hidden">
          {/* Slide ảnh kỷ niệm + dải ảnh Photobooth */}
          <div className="grid grid-cols-5 gap-2">
            <div className="col-span-3 overflow-hidden rounded-2xl border border-amber-200/30 bg-slate-900/70">
              <img
                src={slides[slideIdx]}
                alt="Kỷ niệm cặp đôi"
                className="aspect-[4/3] h-full w-full object-cover transition-all duration-500"
              />
            </div>
            <div className="col-span-2 flex items-center justify-center overflow-hidden rounded-2xl border border-rose-300/30 bg-slate-900/70 p-1">
              {photoboothStrips.length > 0 ? (
                <img
                  src={photoboothStrips[photoboothStrips.length - 1]}
                  alt="Photobooth"
                  className="max-h-36 rounded-lg object-contain"
                />
              ) : (
                <div className="text-center text-[11px] text-amber-200/75 p-2">
                  ✨ {LOVE_CONFIG.coupleTag} ✨
                </div>
              )}
            </div>
          </div>

          {/* Câu hỏi lớn */}
          <div className="my-2 rounded-3xl border border-amber-200/30 bg-slate-900/80 p-4 text-center shadow-2xl backdrop-blur-md">
            <p className="font-script text-2xl text-amber-300">
              Gửi {LOVE_CONFIG.receiverName} thương mến,
            </p>
            <h2 className="mt-2 font-display text-base font-bold leading-relaxed text-amber-50">
              “Giáng sinh năm nay và thật nhiều mùa đông sau nữa, em đồng ý tiếp tục đi cùng anh nhé?”
            </h2>
            <p className="mt-2 text-[11px] italic text-rose-200/90">
              {LOVE_CONFIG.endingWish}
            </p>
          </div>

          {/* 2 nút tương tác */}
          <div className="space-y-2 pb-1">
            <button
              type="button"
              onClick={handleAccept}
              className="animate-pulse-glow flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 py-3.5 text-sm font-bold text-white shadow-xl active:scale-95"
            >
              <Heart className="h-4 w-4 fill-white" />
              Em đồng ý ❤️
            </button>

            <motion.button
              type="button"
              onClick={handleDodge}
              animate={{
                x: dodgeOffset.x,
                y: dodgeOffset.y,
                scale: Math.max(0.75, 1 - dodgeCount * 0.06),
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
              className="mx-auto block rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-amber-100/80"
            >
              {DODGE_TEXTS[Math.min(dodgeCount, DODGE_TEXTS.length - 1)]}
            </motion.button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="my-2 flex flex-1 flex-col items-center justify-between rounded-3xl border-2 border-amber-300/60 bg-gradient-to-b from-rose-950/90 via-indigo-950/90 to-slate-950/95 p-5 text-center shadow-[0_0_45px_rgba(251,191,36,0.35)]"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/25 border border-amber-300/60">
            <Award className="h-8 w-8 text-amber-300" />
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
              Giấy Chứng Nhận Giáng Sinh Chính Thức
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {LOVE_CONFIG.senderName} ❤️ {LOVE_CONFIG.receiverName}
            </h3>
            <p className="mt-1 text-xs text-rose-200">
              Ngày cấp: {LOVE_CONFIG.christmasDateLabel} • Kỷ niệm {LOVE_CONFIG.anniversaryDisplay}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200/25 bg-white/5 p-3.5 text-xs italic leading-relaxed text-amber-100">
            “Cam kết: {LOVE_CONFIG.certificatePledge}”
          </div>

          <div className="w-full space-y-2">
            <button
              type="button"
              onClick={handleDownloadCertificate}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3 text-sm font-bold text-slate-950 shadow-lg active:scale-95"
            >
              <Download className="h-4 w-4" />
              Tải Giấy Chứng Nhận (PNG)
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/10 py-2 text-xs font-semibold text-amber-100 hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Chơi lại từ đầu
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
