import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Heart, ImagePlus, Mail, X } from 'lucide-react';
import { LOVE_CONFIG } from '../config/loveConfig';

export default function MemoryAlbumModal({
  open,
  onClose,
  unlockedPhotoIds,
  photoboothStrips,
  letterUnlocked,
  customPhotos,
  onUploadCustomPhoto,
}) {
  const photos = LOVE_CONFIG.couplePhotos.map((p, idx) => ({
    ...p,
    url: customPhotos[p.id] || p.url,
    unlocked: unlockedPhotoIds.includes(p.id) || unlockedPhotoIds.length >= idx + 1,
  }));

  const handleFileChange = (photoId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadCustomPhoto(photoId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.92, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 16 }}
            className="flex max-h-[88%] w-full flex-col overflow-hidden rounded-3xl border border-amber-200/30 bg-gradient-to-b from-slate-900 to-[#140e28] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
                <h2 className="font-display text-base font-bold text-amber-100">
                  Album Kỷ Niệm ({LOVE_CONFIG.coupleTag})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-white/10 p-1.5 text-amber-100 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="custom-scroll flex-1 space-y-4 overflow-y-auto p-4">
              {/* Ảnh kỷ niệm Chương 04 */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-300/80">
                  Khoảnh khắc đã mở ({unlockedPhotoIds.length}/4)
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="overflow-hidden rounded-2xl border border-amber-200/20 bg-white/5"
                    >
                      <div className="relative aspect-[4/3] bg-slate-800">
                        <img
                          src={photo.url}
                          alt={photo.itemName}
                          className={`h-full w-full object-cover transition ${
                            photo.unlocked ? 'opacity-100' : 'blur-sm opacity-35'
                          }`}
                        />
                        {!photo.unlocked && (
                          <div className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold text-amber-100">
                            Mở ở Chương 04
                          </div>
                        )}
                        <label className="absolute bottom-1.5 right-1.5 cursor-pointer rounded-full bg-slate-950/75 p-1.5 text-amber-200 hover:bg-slate-900">
                          <ImagePlus className="h-3.5 w-3.5" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileChange(photo.id, e)}
                          />
                        </label>
                      </div>
                      <div className="p-2">
                        <p className="text-[11px] font-bold text-amber-100 line-clamp-1">
                          {photo.itemName}
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-300 line-clamp-2">
                          {photo.unlocked ? photo.caption : 'Chạm món đồ ẩn để mở khóa...'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bộ sưu tập toàn bộ ảnh kỷ niệm */}
              {LOVE_CONFIG.galleryPhotos?.length > 4 && (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-300/80">
                    Thư viện ảnh kỷ niệm ({LOVE_CONFIG.galleryPhotos.length} ảnh)
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {LOVE_CONFIG.galleryPhotos.map((url, idx) => (
                      <div
                        key={idx}
                        className="aspect-square overflow-hidden rounded-xl border border-amber-200/20 bg-slate-800"
                      >
                        <img
                          src={url}
                          alt={`Kỷ niệm ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dải ảnh Photobooth */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300/80">
                  <Camera className="h-3.5 w-3.5" />
                  Dải ảnh Photobooth ({photoboothStrips.length})
                </p>
                {photoboothStrips.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-3 text-center text-xs text-slate-300">
                    Chưa có ảnh Photobooth. Tới Chương 09 để chụp cùng nhau nhé!
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    {photoboothStrips.map((strip, i) => (
                      <div
                        key={i}
                        className="overflow-hidden rounded-2xl border border-amber-300/30 bg-white/5 p-1.5"
                      >
                        <img
                          src={strip}
                          alt={`Photobooth ${i + 1}`}
                          className="w-full rounded-xl object-contain"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Thư tình Chương 08 */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300/80">
                  <Mail className="h-3.5 w-3.5" />
                  Bức thư tình đêm Noel
                </p>
                {letterUnlocked ? (
                  <div className="whitespace-pre-line rounded-2xl border border-rose-300/25 bg-rose-950/30 p-3 text-xs leading-relaxed text-amber-50">
                    {LOVE_CONFIG.mainLoveLetter}
                  </div>
                ) : (
                  <p className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-3 text-center text-xs text-slate-300">
                    Mở khóa Hộp Quà ở Chương 08 để lưu bức thư tại đây.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
