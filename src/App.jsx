import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import AuroraSnowCanvas from './components/AuroraSnowCanvas';
import GameHeader from './components/GameHeader';
import MemoryAlbumModal from './components/MemoryAlbumModal';
import Chapter01Intro from './components/chapters/Chapter01Intro';
import Chapter02Flight from './components/chapters/Chapter02Flight';
import Chapter03Parachute from './components/chapters/Chapter03Parachute';
import Chapter04HiddenObject from './components/chapters/Chapter04HiddenObject';
import Chapter05WishTree from './components/chapters/Chapter05WishTree';
import Chapter06BellPiano from './components/chapters/Chapter06BellPiano';
import Chapter07Quiz from './components/chapters/Chapter07Quiz';
import Chapter08GiftBox from './components/chapters/Chapter08GiftBox';
import Chapter09Photobooth from './components/chapters/Chapter09Photobooth';
import Chapter10Finale from './components/chapters/Chapter10Finale';
import { audioEngine } from './utils/audioEngine';

const STORAGE_KEY = 'christmas_love_game_v1';

const DEFAULT_STATE = {
  chapter: 1,
  heartShards: 0,
  foundItemIds: [],
  photoboothStrips: [],
  letterUnlocked: false,
  customPhotos: {},
};

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState(loadSavedState);
  const [albumOpen, setAlbumOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [firefliesMode, setFirefliesMode] = useState(false);

  // Tự động lưu tiến độ vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Bỏ qua nếu bộ nhớ trình duyệt đầy
    }
  }, [state]);

  // Tự chuyển giai điệu nhạc nền theo chương
  useEffect(() => {
    audioEngine.updateChapterMood(state.chapter);
    if (state.chapter !== 6) {
      setFirefliesMode(false);
    }
  }, [state.chapter]);

  const goToChapter = (nextChapter, addShard = 0) => {
    setState((prev) => ({
      ...prev,
      chapter: nextChapter,
      heartShards: Math.min(5, Math.max(prev.heartShards, addShard)),
    }));
  };

  const handleToggleMute = () => {
    const muted = audioEngine.toggleMute(state.chapter);
    setIsMuted(muted);
  };

  const handleResetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setFirefliesMode(false);
    setState(DEFAULT_STATE);
  };

  const handleFoundItem = (id) => {
    setState((prev) =>
      prev.foundItemIds.includes(id)
        ? prev
        : { ...prev, foundItemIds: [...prev.foundItemIds, id] }
    );
  };

  const handleSaveStrip = (stripUrl) => {
    setState((prev) => ({
      ...prev,
      photoboothStrips: [...prev.photoboothStrips, stripUrl].slice(-6),
    }));
  };

  const handleUploadCustomPhoto = (photoId, dataUrl) => {
    setState((prev) => ({
      ...prev,
      customPhotos: { ...prev.customPhotos, [photoId]: dataUrl },
    }));
  };

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#050816] sm:p-4">
      {/* Nền cực quang & tuyết rơi cho màn hình Desktop */}
      <div className="pointer-events-none fixed inset-0 hidden sm:block">
        <div
          className="animate-aurora absolute -left-1/4 -top-1/4 h-[140%] w-[140%]"
          style={{
            background:
              'radial-gradient(circle at 22% 28%, rgba(45,212,191,0.22), transparent 45%), radial-gradient(circle at 78% 24%, rgba(168,85,247,0.25), transparent 45%), radial-gradient(circle at 50% 80%, rgba(244,63,94,0.18), transparent 50%)',
          }}
        />
        <AuroraSnowCanvas />
      </div>

      {/* Khung điện thoại chuẩn dọc 9:16 */}
      <main className="relative z-10 flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-[#0b1026] via-[#171236] to-[#1e1024] sm:h-[min(92dvh,820px)] sm:max-w-[420px] sm:rounded-[38px] sm:border-[3px] sm:border-amber-200/30 sm:shadow-[0_25px_90px_rgba(0,0,0,0.75)]">
        {/* Cực quang & Trăng vàng bên trong khung game */}
        <div
          className="animate-aurora pointer-events-none absolute -top-24 left-1/2 h-72 w-[140%] -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background:
              'linear-gradient(120deg, rgba(45,212,191,0.22), rgba(168,85,247,0.26), rgba(251,191,36,0.14))',
          }}
        />
        <div className="pointer-events-none absolute right-6 top-16 h-12 w-12 rounded-full bg-amber-200/20 blur-md" />

        {/* Tuyết rơi đa tầng / Đom đóm */}
        <AuroraSnowCanvas fireflies={firefliesMode} />

        {/* Header cố định */}
        <GameHeader
          chapter={state.chapter}
          heartShards={state.heartShards}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onOpenAlbum={() => setAlbumOpen(true)}
          onResetGame={handleResetGame}
          onJumpChapter={(num) => goToChapter(num, state.heartShards)}
        />

        {/* Nội dung 10 chương */}
        <div className="relative z-20 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={state.chapter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="h-full w-full"
            >
              {state.chapter === 1 && <Chapter01Intro onNext={() => goToChapter(2)} />}
              {state.chapter === 2 && <Chapter02Flight onComplete={() => goToChapter(3, 1)} />}
              {state.chapter === 3 && <Chapter03Parachute onComplete={() => goToChapter(4, 2)} />}
              {state.chapter === 4 && (
                <Chapter04HiddenObject
                  foundIds={state.foundItemIds}
                  customPhotos={state.customPhotos}
                  onFoundItem={handleFoundItem}
                  onComplete={() => goToChapter(5, 2)}
                />
              )}
              {state.chapter === 5 && <Chapter05WishTree onComplete={() => goToChapter(6, 3)} />}
              {state.chapter === 6 && (
                <Chapter06BellPiano
                  onFireflies={setFirefliesMode}
                  onComplete={() => goToChapter(7, 4)}
                />
              )}
              {state.chapter === 7 && <Chapter07Quiz onComplete={() => goToChapter(8, 5)} />}
              {state.chapter === 8 && (
                <Chapter08GiftBox
                  onUnlockLetter={() =>
                    setState((prev) => ({ ...prev, letterUnlocked: true }))
                  }
                  onComplete={() => goToChapter(9, 5)}
                />
              )}
              {state.chapter === 9 && (
                <Chapter09Photobooth
                  onSaveStrip={handleSaveStrip}
                  onComplete={() => goToChapter(10, 5)}
                />
              )}
              {state.chapter === 10 && (
                <Chapter10Finale
                  photoboothStrips={state.photoboothStrips}
                  customPhotos={state.customPhotos}
                  onRestart={handleResetGame}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Modal Album Kỷ Niệm */}
        <MemoryAlbumModal
          open={albumOpen}
          onClose={() => setAlbumOpen(false)}
          unlockedPhotoIds={state.foundItemIds}
          photoboothStrips={state.photoboothStrips}
          letterUnlocked={state.letterUnlocked}
          customPhotos={state.customPhotos}
          onUploadCustomPhoto={handleUploadCustomPhoto}
        />
      </main>
    </div>
  );
}
