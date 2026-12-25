import { useEffect, useRef } from 'react';

/**
 * Nền tuyết rơi đa tầng (parallax) + sao lấp lánh chạy 60fps bằng Canvas.
 * Hỗ trợ chế độ `fireflies` (đom đóm vàng ấm ở cuối Chương 06).
 */
export default function AuroraSnowCanvas({ fireflies = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Tạo 3 tầng tuyết với kích thước & tốc độ khác nhau
    const flakes = Array.from({ length: 68 }, (_, i) => {
      const layer = i % 3;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 0 ? 1.2 + Math.random() * 1.1 : layer === 1 ? 2 + Math.random() * 1.5 : 3 + Math.random() * 1.8,
        vy: layer === 0 ? 0.35 + Math.random() * 0.35 : layer === 1 ? 0.7 + Math.random() * 0.5 : 1.15 + Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.45,
        alpha: layer === 0 ? 0.35 : layer === 1 ? 0.6 : 0.85,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.phase += 0.02;
        if (fireflies) {
          f.y -= f.vy * 0.45;
          f.x += Math.sin(f.phase) * 0.65;
          if (f.y < -10) f.y = height + 10;
        } else {
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.25;
          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (fireflies) {
          const glow = 0.45 + 0.55 * Math.abs(Math.sin(f.phase * 1.5));
          ctx.fillStyle = `rgba(253, 224, 71, ${glow})`;
          ctx.shadowColor = 'rgba(251, 191, 36, 0.8)';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [fireflies]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full z-10"
      aria-hidden="true"
    />
  );
}
