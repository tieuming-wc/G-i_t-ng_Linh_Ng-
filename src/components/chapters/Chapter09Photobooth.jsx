import { motion } from 'framer-motion';
import {
  BookmarkCheck,
  Camera,
  Download,
  Hand,
  Heart,
  ImagePlus,
  RefreshCw,
  Sparkles,
  SwitchCamera,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LOVE_CONFIG } from '../../config/loveConfig';
import { audioEngine } from '../../utils/audioEngine';
import { SAMPLE_COUPLE_PHOTOS } from '../../utils/samplePhotos';

const FILTERS = [
  { id: 'warm', name: 'Ấm áp Noel', css: 'sepia(0.18) saturate(1.25) brightness(1.06)' },
  { id: 'vintage', name: 'Phim Vintage', css: 'sepia(0.45) contrast(1.08) brightness(0.96)' },
  { id: 'frost', name: 'Tuyết xanh', css: 'hue-rotate(190deg) saturate(0.95) brightness(1.05)' },
  { id: 'bw', name: 'B&W cổ điển', css: 'grayscale(1) contrast(1.15)' },
];

const FRAMES = [
  {
    id: 'workshop',
    name: "Santa's Workshop",
    border: 'border-rose-600 bg-gradient-to-b from-rose-700 via-red-800 to-rose-950 text-amber-100',
    topBadge: "🎅 Santa's Workshop 🎄",
    bottomBadge: '🎁 MERRY CHRISTMAS 🎁',
  },
  {
    id: 'arch',
    name: 'Cổng Thông Noel',
    border: 'border-emerald-500 bg-gradient-to-b from-emerald-900 via-emerald-950 to-amber-950 text-amber-100',
    topBadge: '🎀 Merry Christmas 🔔',
    bottomBadge: '⛄ Giáng Sinh An Lành ❄️',
  },
  {
    id: 'bluenight',
    name: 'Đêm Tuyết Xanh',
    border: 'border-sky-400 bg-gradient-to-b from-blue-900 via-indigo-950 to-slate-950 text-sky-100',
    topBadge: '❄️ Merry Christmas 🎄',
    bottomBadge: '🦌 Đêm Đông Ngọt Ngào 🎁',
  },
  {
    id: 'mintbells',
    name: 'Chuông Vàng & Mũ Noel',
    border: 'border-teal-300 bg-gradient-to-b from-teal-700 via-teal-900 to-slate-900 text-amber-100',
    topBadge: '🎅 Chuông Vàng Noel 🔔',
    bottomBadge: '🛷 Tuần Lộc & Nhà Ấm 🏠',
  },
];

// Phân loại cử chỉ tay từ 21 điểm MediaPipe Hands
function classifyGesture(lm) {
  if (!lm || lm.length < 21) return 'none';
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const indexUp = lm[8].y < lm[6].y;
  const middleUp = lm[12].y < lm[10].y;
  const ringUp = lm[16].y < lm[14].y;
  const pinkyUp = lm[20].y < lm[18].y;

  // Chụm ngón cái & trỏ (Bắn tim / Pinch)
  if (dist(lm[4], lm[8]) < 0.065 && !ringUp) {
    return 'heart';
  }
  // Xòe 5 ngón (Open Palm)
  if (indexUp && middleUp && ringUp && pinkyUp) {
    return 'palm';
  }
  // Giơ 2 ngón (V-Sign / Peace)
  if (indexUp && middleUp && !ringUp && !pinkyUp) {
    return 'peace';
  }
  // Nắm tay (Fist)
  if (!indexUp && !middleUp && !ringUp && !pinkyUp) {
    return 'fist';
  }
  return 'none';
}

/**
 * CHƯƠNG 09 – PHOTOBOOTH PHÉP THUẬT & CỬ CHỈ TAY (MediaPipe Hands + Fallback)
 */
export default function Chapter09Photobooth({ onSaveStrip, onComplete }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const lastGestureAtRef = useRef(0);
  const countdownActiveRef = useRef(false);

  const [facingMode, setFacingMode] = useState('user');
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [fallbackImage, setFallbackImage] = useState(SAMPLE_COUPLE_PHOTOS.photoboothFallback);

  const [filterIdx, setFilterIdx] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);
  const [stickerOn, setStickerOn] = useState(true);
  const [gestureStatus, setGestureStatus] = useState('Đang quét cử chỉ tay...');
  const [countdown, setCountdown] = useState(null);

  const [shots, setShots] = useState([]); // tối đa 3 tấm
  const [stripUrl, setStripUrl] = useState('');
  const [savedToAlbum, setSavedToAlbum] = useState(false);

  const currentFilter = FILTERS[filterIdx];
  const currentFrame = FRAMES[frameIdx];

  // Khởi động camera
  const startCamera = useCallback(async (mode) => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Trình duyệt không hỗ trợ Camera — đang dùng chế độ Ảnh mẫu / Tải ảnh lên.');
      setCameraReady(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode, width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraError('');
      setCameraReady(true);
    } catch {
      setCameraError('Không mở được Camera (chưa cấp quyền hoặc thiếu HTTPS). Dùng ảnh mẫu / tải ảnh lên nhé!');
      setCameraReady(false);
    }
  }, []);

  useEffect(() => {
    startCamera(facingMode);
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, [facingMode, startCamera]);

  // Chụp 1 tấm (từ video hoặc từ fallbackImage)
  const captureOneShot = useCallback(() => {
    if (shots.length >= 3) return;
    audioEngine.playSfx('shutter');

    const c = document.createElement('canvas');
    c.width = 480;
    c.height = 360;
    const ctx = c.getContext('2d');
    ctx.filter = currentFilter.css;

    if (cameraReady && videoRef.current && videoRef.current.readyState >= 2) {
      if (facingMode === 'user') {
        ctx.translate(c.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(videoRef.current, 0, 0, c.width, c.height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    } else {
      const img = new Image();
      img.src = fallbackImage;
      ctx.drawImage(img, 0, 0, c.width, c.height);
    }

    ctx.filter = 'none';
    if (stickerOn) {
      ctx.font = '38px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🦌', 120, 62);
      ctx.fillText('🎅', 360, 62);
      ctx.fillText('💖', 240, 325);
    }

    const dataUrl = c.toDataURL('image/png');
    setShots((prev) => [...prev, dataUrl].slice(0, 3));
  }, [cameraReady, currentFilter.css, facingMode, fallbackImage, shots.length, stickerOn]);

  const startCountdownCapture = useCallback(() => {
    if (countdownActiveRef.current || shots.length >= 3) return;
    countdownActiveRef.current = true;
    setCountdown(3);
    audioEngine.playSfx('star');

    let val = 3;
    const timer = setInterval(() => {
      val -= 1;
      if (val > 0) {
        setCountdown(val);
        audioEngine.playSfx('star');
      } else {
        clearInterval(timer);
        setCountdown(null);
        countdownActiveRef.current = false;
        captureOneShot();
      }
    }, 850);
  }, [captureOneShot, shots.length]);

  // Tích hợp MediaPipe Hands nhận diện cử chỉ thời gian thực
  useEffect(() => {
    if (!cameraReady || !window.Hands || !videoRef.current || shots.length >= 3) return;
    let cancelled = false;
    let rafId;

    const hands = new window.Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`,
    });
    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 0, // Tối ưu 60fps trên mobile
      minDetectionConfidence: 0.65,
      minTrackingConfidence: 0.6,
    });

    hands.onResults((results) => {
      if (cancelled) return;
      const lm = results.multiHandLandmarks?.[0];
      const gesture = classifyGesture(lm);
      const now = Date.now();

      if (gesture === 'heart') {
        setGestureStatus('💖 Phát hiện Bắn Tim: Bật mưa tim & sticker!');
        setStickerOn(true);
      } else if (gesture === 'palm') {
        setGestureStatus('✋ Xòe 5 ngón: Đếm ngược chụp ảnh!');
        if (now - lastGestureAtRef.current > 2800) {
          lastGestureAtRef.current = now;
          startCountdownCapture();
        }
      } else if (gesture === 'peace') {
        setGestureStatus('✌️ Giơ 2 ngón: Đổi bộ lọc màu!');
        if (now - lastGestureAtRef.current > 1500) {
          lastGestureAtRef.current = now;
          setFilterIdx((i) => (i + 1) % FILTERS.length);
        }
      } else if (gesture === 'fist') {
        setGestureStatus('✊ Nắm tay: Đổi khung viền ảnh!');
        if (now - lastGestureAtRef.current > 1500) {
          lastGestureAtRef.current = now;
          setFrameIdx((i) => (i + 1) % FRAMES.length);
        }
      } else {
        setGestureStatus('Đang quét cử chỉ tay...');
      }
    });

    let frameSkip = 0;
    const processFrame = async () => {
      if (cancelled) return;
      frameSkip += 1;
      if (frameSkip % 3 === 0 && videoRef.current && videoRef.current.readyState >= 2) {
        try {
          await hands.send({ image: videoRef.current });
        } catch {
          // Bỏ qua lỗi khung hình tạm thời
        }
      }
      rafId = requestAnimationFrame(processFrame);
    };
    rafId = requestAnimationFrame(processFrame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      hands.close?.();
    };
  }, [cameraReady, shots.length, startCountdownCapture]);

  // Tự động ghép 3 tấm thành Photo Strip sắc nét (High-DPI)
  useEffect(() => {
    if (shots.length < 3) {
      setStripUrl('');
      return;
    }

    const dpr = Math.max(2, window.devicePixelRatio || 2);
    const W = 320;
    const H = 820;
    const canvas = document.createElement('canvas');
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    // Nền khung Noel theo mẫu được chọn
    if (currentFrame.id === 'workshop') {
      ctx.fillStyle = '#881337';
    } else if (currentFrame.id === 'arch') {
      ctx.fillStyle = '#064e3b';
    } else if (currentFrame.id === 'bluenight') {
      ctx.fillStyle = '#1e3a8a';
    } else {
      ctx.fillStyle = '#115e59';
    }
    ctx.fillRect(0, 0, W, H);

    // Hoa văn kẹo gậy / viền tuyết & vàng lễ hội
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, W - 20, H - 20);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 8]);
    ctx.strokeRect(18, 18, W - 36, H - 36);
    ctx.setLineDash([]);

    Promise.all(
      shots.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.src = src;
          })
      )
    ).then((imgs) => {
      // Header khung Noel
      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center';
      ctx.font = 'bold 17px Georgia, serif';
      ctx.fillText(currentFrame.topBadge, W / 2, 40);

      imgs.forEach((img, idx) => {
        const y = 52 + idx * 214;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(20, y - 4, 280, 206);
        ctx.drawImage(img, 24, y, 272, 198);
      });

      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center';
      ctx.font = 'bold 20px Georgia, serif';
      ctx.fillText(`${LOVE_CONFIG.senderName} & ${LOVE_CONFIG.receiverName}`, W / 2, 732);
      ctx.font = '13px sans-serif';
      ctx.fillStyle = '#fecdd3';
      ctx.fillText(`${LOVE_CONFIG.christmasDateLabel} • ${currentFrame.bottomBadge}`, W / 2, 762);
      ctx.fillStyle = '#fef3c7';
      ctx.fillText('Merry Christmas, My Love ✨', W / 2, 786);

      const finalStrip = canvas.toDataURL('image/png');
      setStripUrl(finalStrip);
    });
  }, [shots, currentFrame.id]);

  const handleUploadFallback = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFallbackImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadStrip = () => {
    if (!stripUrl) return;
    const a = document.createElement('a');
    a.href = stripUrl;
    a.download = `Photobooth-${LOVE_CONFIG.coupleTag}.png`;
    a.click();
  };

  const handleSaveAlbum = () => {
    if (!stripUrl || savedToAlbum) return;
    onSaveStrip?.(stripUrl);
    setSavedToAlbum(true);
    audioEngine.playSfx('heart');
  };

  return (
    <div className="relative flex h-full flex-col justify-between p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-xl border border-amber-300/25 bg-slate-900/75 px-3 py-1 text-xs font-semibold text-amber-100">
          Ch.09 • Photobooth Phép Thuật
        </span>
        <span className="rounded-xl bg-rose-500/25 px-2.5 py-1 text-xs font-bold text-rose-200 border border-rose-300/30">
          Ảnh: {shots.length}/3
        </span>
      </div>

      {!stripUrl ? (
        <>
          {/* Bảng hướng dẫn cử chỉ trực quan */}
          <div className="my-1.5 rounded-2xl border border-amber-200/20 bg-slate-900/70 px-2.5 py-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-amber-200">
              <span className="flex items-center gap-1">
                <Hand className="h-3 w-3 text-amber-300" />
                {gestureStatus}
              </span>
              <span className="text-slate-300">{currentFilter.name}</span>
            </div>
            <div className="mt-1 grid grid-cols-4 gap-1 text-center text-[9px] text-amber-100/80">
              <span className="rounded bg-white/5 py-0.5">🫶 Tim: Sticker</span>
              <span className="rounded bg-white/5 py-0.5">✋ 5 ngón: Chụp</span>
              <span className="rounded bg-white/5 py-0.5">✌️ 2 ngón: Màu</span>
              <span className="rounded bg-white/5 py-0.5">✊ Nắm: Khung</span>
            </div>
          </div>

          {/* Khung Camera / Ảnh mẫu với viền Noel lễ hội */}
          <div
            className={`relative flex-1 overflow-hidden rounded-3xl border-[6px] p-2.5 transition shadow-2xl ${currentFrame.border}`}
          >
            {/* Dải trang trí trên & dưới của khung chụp ảnh Noel */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-center bg-gradient-to-b from-black/55 to-transparent py-1 text-xs font-bold tracking-wide text-amber-200">
              {currentFrame.topBadge}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-center bg-gradient-to-t from-black/65 to-transparent py-1 text-[11px] font-bold tracking-wide text-amber-100">
              {currentFrame.bottomBadge}
            </div>

            <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-amber-300/60 bg-slate-950">
              {cameraReady ? (
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  style={{ filter: currentFilter.css }}
                  className={`h-full w-full object-cover ${facingMode === 'user' ? '-scale-x-100' : ''}`}
                />
              ) : (
                <img
                  src={fallbackImage}
                  alt="Chế độ ảnh mẫu"
                  style={{ filter: currentFilter.css }}
                  className="h-full w-full object-cover"
                />
              )}

              {/* Sticker Noel & mưa tim */}
              {stickerOn && (
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4">
                  <div className="flex justify-between text-3xl drop-shadow-lg">
                    <span>🦌</span>
                    <span>🎅</span>
                  </div>
                  <div className="flex justify-center gap-4 text-2xl opacity-90">
                    <motion.span animate={{ y: [-4, -14, -4] }} transition={{ repeat: Infinity, duration: 2 }}>
                      💖
                    </motion.span>
                    <motion.span animate={{ y: [-10, -2, -10] }} transition={{ repeat: Infinity, duration: 2.3 }}>
                      ✨
                    </motion.span>
                  </div>
                </div>
              )}

              {/* Đếm ngược 3 - 2 - 1 */}
              {countdown !== null && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/45 backdrop-blur-[2px]">
                  <span className="font-display text-7xl font-bold text-amber-300 drop-shadow-[0_0_25px_rgba(251,191,36,0.9)]">
                    {countdown}
                  </span>
                </div>
              )}

              {/* Nút lật cam & tải ảnh */}
              <div className="absolute right-2 top-2 flex gap-1.5">
                {cameraReady && (
                  <button
                    type="button"
                    onClick={() => setFacingMode((m) => (m === 'user' ? 'environment' : 'user'))}
                    className="rounded-full bg-slate-950/70 p-2 text-amber-100 backdrop-blur"
                    title="Lật camera"
                  >
                    <SwitchCamera className="h-4 w-4" />
                  </button>
                )}
                <label
                  title="Tải ảnh lên từ máy"
                  className="cursor-pointer rounded-full bg-slate-950/70 p-2 text-amber-100 backdrop-blur"
                >
                  <ImagePlus className="h-4 w-4" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleUploadFallback} />
                </label>
              </div>
            </div>
          </div>

          {cameraError && (
            <p className="mt-1 text-center text-[10px] text-amber-200/80">{cameraError}</p>
          )}

          {/* Thanh điều khiển thủ công */}
          <div className="mt-2 flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setFilterIdx((i) => (i + 1) % FILTERS.length)}
              className="rounded-xl bg-white/10 px-2.5 py-2 text-[11px] font-semibold text-amber-100 active:scale-95"
            >
              Màu: {currentFilter.name}
            </button>
            <button
              type="button"
              onClick={startCountdownCapture}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-amber-400 text-slate-950 shadow-lg active:scale-90"
              title="Chụp ảnh"
            >
              <Camera className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setFrameIdx((i) => (i + 1) % FRAMES.length)}
              className="rounded-xl bg-white/10 px-2.5 py-2 text-[11px] font-semibold text-amber-100 active:scale-95"
            >
              Khung: {currentFrame.name}
            </button>
          </div>
        </>
      ) : (
        /* Hiển thị dải ảnh Photobooth sau khi chụp đủ 3 tấm */
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="my-2 flex flex-1 flex-col items-center justify-between overflow-hidden rounded-3xl border border-amber-200/30 bg-slate-900/85 p-3"
        >
          <img
            src={stripUrl}
            alt="Dải ảnh Photobooth"
            className="max-h-[340px] rounded-xl object-contain shadow-2xl"
          />

          <div className="mt-2 grid w-full grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={handleDownloadStrip}
              className="flex items-center justify-center gap-1 rounded-xl bg-white/10 py-2 text-[11px] font-bold text-amber-100 active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              Tải PNG
            </button>
            <button
              type="button"
              onClick={handleSaveAlbum}
              className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold active:scale-95 ${
                savedToAlbum ? 'bg-emerald-500/30 text-emerald-200' : 'bg-rose-500/30 text-rose-100'
              }`}
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              {savedToAlbum ? 'Đã lưu' : 'Lưu Album'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShots([]);
                setStripUrl('');
                setSavedToAlbum(false);
              }}
              className="flex items-center justify-center gap-1 rounded-xl bg-white/10 py-2 text-[11px] font-bold text-amber-100 active:scale-95"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Chụp lại
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!savedToAlbum) onSaveStrip?.(stripUrl);
              onComplete();
            }}
            className="animate-pulse-glow mt-2 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 py-3 text-sm font-bold text-slate-950 active:scale-95"
          >
            <Heart className="h-4 w-4 fill-rose-700 text-rose-700" />
            Đến Chương Cuối: Lời Tỏ Tình →
          </button>
        </motion.div>
      )}
    </div>
  );
}
