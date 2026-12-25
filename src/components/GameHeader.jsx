import { BookHeart, Heart, Mail, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { LOVE_CONFIG } from '../config/loveConfig';

export default function GameHeader({
  chapter,
  heartShards,
  isMuted,
  onToggleMute,
  onOpenAlbum,
  onResetGame,
  onJumpChapter,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-30 flex items-center justify-between gap-2 border-b border-amber-200/15 bg-slate-950/65 px-3 py-2.5 backdrop-blur-md">
      {/* Góc trái: Phong bì + Tên người yêu + Tiến độ + Mảnh tim */}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500/30 to-amber-500/25 border border-rose-300/30 text-rose-200 shadow-inner">
          <Mail className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-xs font-bold text-amber-100">
              Gửi {LOVE_CONFIG.receiverName}
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-500/25 px-1.5 py-0.5 text-[10px] font-bold text-rose-200 border border-rose-400/30">
              <Heart className="h-2.5 w-2.5 fill-rose-400 text-rose-400" />
              {heartShards}/5
            </span>
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 via-rose-400 to-pink-400 transition-all duration-500"
                style={{ width: `${(chapter / 10) * 100}%` }}
              />
            </div>
            <span className="shrink-0 text-[10px] font-semibold text-amber-200/80">
              Ch.{chapter}/10
            </span>
          </div>
        </div>
      </div>

      {/* Góc phải: Album, Nhạc nền, Tạm dừng/Chơi lại */}
      <div className="relative flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onOpenAlbum}
          title="Album Kỷ Niệm"
          className="flex h-8 items-center gap-1 rounded-lg border border-amber-200/20 bg-white/10 px-2 text-[11px] font-semibold text-amber-100 transition hover:bg-white/20 active:scale-95"
        >
          <BookHeart className="h-3.5 w-3.5 text-rose-300" />
          <span className="hidden xs:inline">Album</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Bật nhạc nền' : 'Tắt nhạc nền'}
          className={`flex h-8 w-8 items-center justify-center rounded-lg border transition active:scale-95 ${
            isMuted
              ? 'border-white/15 bg-white/5 text-slate-300'
              : 'border-amber-300/40 bg-amber-400/20 text-amber-200'
          }`}
        >
          {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          title="Tạm dừng / Chơi lại"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-amber-100 transition hover:bg-white/20 active:scale-95"
        >
          <Pause className="h-3.5 w-3.5" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-10 z-50 w-52 rounded-2xl border border-amber-200/25 bg-slate-900/95 p-2.5 shadow-2xl backdrop-blur-xl">
            <p className="px-2 pb-1.5 text-[11px] font-semibold text-amber-200/80">
              Menu hành trình
            </p>
            <div className="mb-2 grid grid-cols-5 gap-1 px-1">
              {Array.from({ length: 10 }, (_, idx) => {
                const num = idx + 1;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      onJumpChapter(num);
                      setMenuOpen(false);
                    }}
                    className={`rounded-md py-1 text-[10px] font-bold transition ${
                      num === chapter
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white/10 text-amber-100 hover:bg-white/20'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onResetGame();
              }}
              className="flex w-full items-center gap-2 rounded-xl bg-rose-500/20 px-2.5 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/30"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Chơi lại từ Chương 1
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
