import { AnimatePresence, motion } from 'framer-motion';
import { Heart, KeyRound, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';

/**
 * CHƯƠNG 07 – TRẮC NGHIỆM "HIỂU NHAU TỚI ĐÂU?" (Love Quiz hài hước)
 * - 5 câu hỏi từ LOVE_CONFIG.quizQuestions.
 * - Không có đáp án sai: chọn đáp án nào cũng có phản hồi dịu dàng + tim bay.
 * - Hoàn thành -> nhận Chìa Khóa Hộp Quà & Mảnh Tim #5.
 */
export default function Chapter07Quiz({ onComplete }) {
  const [qIndex, setQIndex] = useState(0);
  const [selectedReply, setSelectedReply] = useState(null);
  const [finished, setFinished] = useState(false);

  const questions = LOVE_CONFIG.quizQuestions;
  const currentQ = questions[qIndex];

  const handleChoose = (opt) => {
    if (selectedReply) return;
    audioEngine.playSfx('star');
    setSelectedReply(opt.reply);
  };

  const handleNextQuestion = () => {
    setSelectedReply(null);
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
    } else {
      audioEngine.playSfx('heart');
      setFinished(true);
    }
  };

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-amber-100">
          Ch.07 • Hiểu Nhau Tới Đâu?
        </span>
        <span className="rounded-xl border border-rose-300/30 bg-rose-500/20 px-2.5 py-1 text-xs font-bold text-rose-200">
          Câu {Math.min(qIndex + 1, questions.length)}/{questions.length}
        </span>
      </div>

      <div className="my-2 flex flex-1 flex-col justify-center">
        {!finished ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={qIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="rounded-3xl border border-amber-200/25 bg-slate-900/75 p-5 shadow-xl backdrop-blur-md"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Câu hỏi #{qIndex + 1} 💌
              </p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-amber-50">
                {currentQ.question}
              </h3>

              <div className="mt-4 space-y-2.5">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(selectedReply)}
                    onClick={() => handleChoose(opt)}
                    className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-left text-xs font-semibold text-amber-50 transition hover:border-amber-300/50 hover:bg-amber-400/15 active:scale-[0.98] disabled:opacity-70"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {selectedReply && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-2xl border border-rose-300/35 bg-rose-500/20 p-3.5 text-center"
                >
                  <p className="text-xs font-medium leading-relaxed text-rose-100">
                    💖 {selectedReply}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="mt-3 w-full rounded-xl bg-gradient-to-r from-amber-400 to-rose-400 py-2.5 text-xs font-bold text-slate-950 active:scale-95"
                  >
                    {qIndex + 1 < questions.length ? 'Câu tiếp theo →' : 'Nhận Mảnh Tim cuối cùng ✨'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-amber-300/40 bg-slate-900/85 p-6 text-center shadow-2xl backdrop-blur-md"
          >
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-500/30 to-amber-400/30 border border-amber-300/50">
              <KeyRound className="h-8 w-8 text-amber-300" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Đủ 5/5 Mảnh Tim & Chìa Khóa Hộp Quà!
            </p>
            <p className="mt-2 font-display text-lg font-bold text-amber-50">
              Em hiểu anh nhất trên đời ❤️
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Tất cả 5 mảnh trái tim đã sẵn sàng để mở hộp quà bí mật đêm Giáng sinh rồi!
            </p>
            <button
              type="button"
              onClick={onComplete}
              className="animate-pulse-glow mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3.5 text-sm font-bold text-slate-950 active:scale-95"
            >
              <Heart className="h-4 w-4 fill-rose-700 text-rose-700" />
              Mở Hộp Quà Kỷ Niệm →
            </button>
          </motion.div>
        )}
      </div>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-amber-100/70">
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        Chọn theo trái tim em, câu nào cũng đáng yêu hết!
      </p>
    </div>
  );
}
