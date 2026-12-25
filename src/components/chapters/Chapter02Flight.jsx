import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Heart, Sparkles, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

/**
 * CHƯƠNG 02 – CHUYẾN BAY XUYÊN CỰC QUANG (Hứng sao & tránh mây)
 * - Điều khiển ông già Noel cưỡi tuần lộc bằng vuốt lên/xuống hoặc phím mũi tên.
 * - Mục tiêu: Thu thập 10 ngôi sao vàng + 1 Mảnh Tim #1.
 * - Chạm mây chỉ bị chậm 1 giây, không có Game Over để giữ mood vui vẻ.
 */
export default function Chapter02Flight({ onComplete }) {
  const canvasRef = useRef(null);
  const targetYRef = useRef(0.5);
  const [stars, setStars] = useState(0);
  const [gotShard, setGotShard] = useState(false);
  const [slowed, setSlowed] = useState(false);
  const [cleared, setCleared] = useState(false);

  const starsRef = useRef(0);
  const gotShardRef = useRef(false);
  const clearedRef = useRef(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        targetYRef.current = Math.max(0.12, targetYRef.current - 0.1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        targetYRef.current = Math.min(0.88, targetYRef.current + 0.1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = (canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1));
    const h = (canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1));
    const scale = window.devicePixelRatio || 1;

    let santaY = h * 0.5;
    let slowUntil = 0;
    let animId;
    let spawnTick = 0;
    const items = [];

    const spawnItem = () => {
      const needShard = starsRef.current >= 6 && !gotShardRef.current && Math.random() < 0.35;
      const isCloud = !needShard && Math.random() < 0.34;
      items.push({
        x: w + 30 * scale,
        y: (0.14 + Math.random() * 0.72) * h,
        type: needShard ? 'shard' : isCloud ? 'cloud' : 'star',
        r: (needShard ? 17 : isCloud ? 22 : 13) * scale,
        speed: (isCloud ? 3.2 : 3.6) * scale,
      });
    };

    const drawSanta = (x, y, isSlow) => {
      ctx.save();
      ctx.translate(x, y);
      if (isSlow) ctx.globalAlpha = 0.65;

      // Vệt bụi sao vàng lấp lánh phía sau xe
      const trailGrad = ctx.createLinearGradient(-72 * scale, 0, -10 * scale, 0);
      trailGrad.addColorStop(0, 'rgba(251, 191, 36, 0)');
      trailGrad.addColorStop(1, 'rgba(253, 224, 71, 0.55)');
      ctx.fillStyle = trailGrad;
      ctx.beginPath();
      ctx.moveTo(-70 * scale, -4 * scale);
      ctx.lineTo(-15 * scale, -10 * scale);
      ctx.lineTo(-15 * scale, 14 * scale);
      ctx.lineTo(-70 * scale, 8 * scale);
      ctx.closePath();
      ctx.fill();

      // Thanh trượt tuyết vàng
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-30 * scale, 15 * scale);
      ctx.quadraticCurveTo(-5 * scale, 19 * scale, 12 * scale, 12 * scale);
      ctx.stroke();

      // Thân xe trượt tuyết đỏ viền vàng
      ctx.fillStyle = '#be123c';
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(-28 * scale, -2 * scale);
      ctx.quadraticCurveTo(-26 * scale, 14 * scale, -10 * scale, 14 * scale);
      ctx.lineTo(8 * scale, 14 * scale);
      ctx.quadraticCurveTo(14 * scale, 2 * scale, 4 * scale, 0);
      ctx.lineTo(-14 * scale, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ông già Noel ngồi trên xe (áo đỏ, mũ đỏ, râu trắng)
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.arc(-10 * scale, -5 * scale, 8 * scale, 0, Math.PI * 2);
      ctx.fill();
      // Mặt & râu trắng
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(-9 * scale, -14 * scale, 6 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-8 * scale, -10 * scale, 5.5 * scale, 0, Math.PI);
      ctx.fill();
      // Mũ Noel đỏ + chóp trắng
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-16 * scale, -16 * scale);
      ctx.lineTo(-9 * scale, -26 * scale);
      ctx.lineTo(-2 * scale, -16 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-9 * scale, -26 * scale, 2.5 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Dây cương vàng nối tới tuần lộc
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.8)';
      ctx.lineWidth = 1.5 * scale;
      ctx.beginPath();
      ctx.moveTo(4 * scale, 2 * scale);
      ctx.lineTo(24 * scale, -2 * scale);
      ctx.stroke();

      // Chú tuần lộc Rudolph to, rõ nét
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.ellipse(30 * scale, 4 * scale, 13 * scale, 8 * scale, -0.1, 0, Math.PI * 2);
      ctx.fill();
      // Chân tuần lộc đang phi
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.5 * scale;
      ctx.beginPath();
      ctx.moveTo(22 * scale, 9 * scale);
      ctx.lineTo(17 * scale, 18 * scale);
      ctx.moveTo(37 * scale, 8 * scale);
      ctx.lineTo(44 * scale, 16 * scale);
      ctx.stroke();
      // Đầu & sừng tuần lộc
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(41 * scale, -4 * scale, 6.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(40 * scale, -9 * scale);
      ctx.lineTo(37 * scale, -18 * scale);
      ctx.moveTo(38 * scale, -14 * scale);
      ctx.lineTo(43 * scale, -17 * scale);
      ctx.stroke();
      // Mũi đỏ phát sáng của Rudolph
      ctx.fillStyle = '#f43f5e';
      ctx.shadowColor = '#fb7185';
      ctx.shadowBlur = 10 * scale;
      ctx.beginPath();
      ctx.arc(47 * scale, -4 * scale, 3 * scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      const now = performance.now();
      const isSlow = now < slowUntil;

      // Di chuyển mượt theo targetYRef
      const destY = targetYRef.current * h;
      santaY += (destY - santaY) * (isSlow ? 0.06 : 0.16);
      const santaX = w * 0.24;

      spawnTick += 1;
      if (spawnTick % (isSlow ? 42 : 28) === 0 && !clearedRef.current) {
        spawnItem();
      }

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.x -= it.speed * (isSlow ? 0.65 : 1);

        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (it.type === 'star') {
          ctx.shadowColor = '#fbbf24';
          ctx.shadowBlur = 12 * scale;
          ctx.font = `${22 * scale}px sans-serif`;
          ctx.fillText('⭐', 0, 0);
        } else if (it.type === 'shard') {
          ctx.shadowColor = '#fb7185';
          ctx.shadowBlur = 18 * scale;
          ctx.font = `${26 * scale}px sans-serif`;
          ctx.fillText('💖', 0, 0);
        } else {
          ctx.font = `${28 * scale}px sans-serif`;
          ctx.fillText('🌩️', 0, 0);
        }
        ctx.restore();

        // Kiểm tra va chạm
        const dist = Math.hypot(it.x - santaX, it.y - santaY);
        if (dist < it.r + 22 * scale) {
          items.splice(i, 1);
          if (it.type === 'star') {
            audioEngine.playSfx('star');
            starsRef.current = Math.min(10, starsRef.current + 1);
            setStars(starsRef.current);
          } else if (it.type === 'shard') {
            audioEngine.playSfx('heart');
            gotShardRef.current = true;
            setGotShard(true);
          } else if (it.type === 'cloud') {
            audioEngine.playSfx('bump');
            slowUntil = now + 1000;
            setSlowed(true);
            setTimeout(() => setSlowed(false), 1000);
          }

          if (starsRef.current >= 10 && gotShardRef.current && !clearedRef.current) {
            clearedRef.current = true;
            setCleared(true);
          }
          continue;
        }

        if (it.x < -40 * scale) items.splice(i, 1);
      }

      drawSanta(santaX, santaY, isSlow);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / rect.height;
    targetYRef.current = Math.min(0.88, Math.max(0.12, relY));
  };

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="z-20 flex items-center justify-between gap-2">
        <div className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100 backdrop-blur">
          Ch.02 • Chuyến Bay Cực Quang
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-xl bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-200 border border-amber-300/30">
            <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
            {stars}/10
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold border ${
              gotShard
                ? 'bg-rose-500/30 text-rose-200 border-rose-300/50'
                : 'bg-white/10 text-slate-300 border-white/15'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${gotShard ? 'fill-rose-400 text-rose-400' : ''}`} />
            {gotShard ? '1/1' : '0/1'}
          </span>
        </div>
      </div>

      {/* Vùng chơi Canvas */}
      <div
        onPointerDown={handlePointerMove}
        onPointerMove={(e) => e.buttons > 0 && handlePointerMove(e)}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (!touch) return;
          const rect = e.currentTarget.getBoundingClientRect();
          targetYRef.current = Math.min(0.88, Math.max(0.12, (touch.clientY - rect.top) / rect.height));
        }}
        className="relative my-2 flex-1 touch-none overflow-hidden rounded-3xl border border-amber-200/20 bg-gradient-to-b from-indigo-950/60 via-purple-950/40 to-slate-900/70"
      >
        <canvas ref={canvasRef} className="h-full w-full" />

        {slowed && (
          <div className="pointer-events-none absolute inset-x-0 top-3 text-center">
            <span className="rounded-full bg-sky-500/30 px-3 py-1 text-xs font-semibold text-sky-100 backdrop-blur">
              Úi, trúng mây tuyết! Chậm nhẹ 1 giây thôi nhé ❄️
            </span>
          </div>
        )}

        {cleared && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/80 p-5 text-center backdrop-blur-md"
          >
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/25 border border-rose-300/40">
              <Heart className="h-7 w-7 fill-rose-400 text-rose-400" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Nhận được Mảnh Tim #1 ✨
            </p>
            <p className="mt-3 font-display text-base italic leading-relaxed text-amber-50">
              “{LOVE_CONFIG.loveQuotes.chapter02Clear}”
            </p>
            <button
              type="button"
              onClick={onComplete}
              className="mt-5 w-full rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3 text-sm font-bold text-slate-950 shadow-lg active:scale-95"
            >
              Chuẩn bị nhảy dù xuống mái nhà →
            </button>
          </motion.div>
        )}
      </div>

      {/* Điều khiển hỗ trợ */}
      <div className="flex items-center justify-between gap-2 text-[11px] text-amber-100/75">
        <span className="flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Chạm/vuốt hoặc nhấn ↑ ↓ để lái tuần lộc
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => (targetYRef.current = Math.max(0.12, targetYRef.current - 0.14))}
            className="rounded-lg bg-white/10 p-1.5 text-amber-100 active:scale-90"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => (targetYRef.current = Math.min(0.88, targetYRef.current + 0.14))}
            className="rounded-lg bg-white/10 p-1.5 text-amber-100 active:scale-90"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
