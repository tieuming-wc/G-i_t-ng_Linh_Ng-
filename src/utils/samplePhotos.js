// Ảnh minh họa vector mặc định (dạng Data URI) để game chạy mượt ngay cả khi chưa thêm ảnh thật.
// Bạn có thể thay bằng đường dẫn ảnh thật trong LOVE_CONFIG (ví dụ: './assets/photos/anh1.jpg').

const encodeSvg = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const SAMPLE_COUPLE_PHOTOS = {
  cocoaDate: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2b193d"/>
          <stop offset="100%" stop-color="#7c2d3e"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg1)"/>
      <circle cx="70" cy="60" r="3" fill="#fde68a" opacity="0.8"/>
      <circle cx="330" cy="50" r="4" fill="#fde68a" opacity="0.7"/>
      <circle cx="290" cy="95" r="2.5" fill="#fff" opacity="0.7"/>
      <rect x="0" y="215" width="400" height="85" fill="#3b1d2a"/>
      <path d="M145 140 h110 v55 a35 35 0 0 1 -110 0 z" fill="#fef3c7"/>
      <path d="M255 152 h16 a14 14 0 0 1 0 28 h-16" fill="none" stroke="#fef3c7" stroke-width="8"/>
      <ellipse cx="200" cy="140" rx="55" ry="12" fill="#78350f"/>
      <path d="M175 115 q-8 -15 4 -28 M200 110 q-8 -15 4 -28 M225 115 q-8 -15 4 -28" fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
      <path d="M190 165 c0 -8 10 -12 10 -4 c0 -8 10 -4 10 4 c0 10 -10 16 -10 16 s-10 -6 -10 -16z" fill="#e11d48"/>
      <text x="200" y="265" text-anchor="middle" fill="#fde68a" font-family="Georgia, serif" font-size="18">Cacao Nóng Đêm Đông</text>
    </svg>
  `),
  movieTicket: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#312e81"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg2)"/>
      <g transform="translate(75,75) rotate(-6)">
        <rect width="250" height="130" rx="14" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/>
        <line x1="175" y1="10" x2="175" y2="120" stroke="#d97706" stroke-width="2" stroke-dasharray="6 6"/>
        <text x="22" y="45" fill="#991b1b" font-family="Georgia, serif" font-size="22" font-weight="bold">FIRST DATE</text>
        <text x="22" y="75" fill="#78350f" font-family="sans-serif" font-size="14">Ghế đôi: E07 - E08</text>
        <text x="22" y="102" fill="#b45309" font-family="sans-serif" font-size="13">Suất chiếu: 20:00</text>
        <path d="M210 55 c0 -6 8 -9 8 -3 c0 -6 8 -3 8 3 c0 8 -8 13 -8 13 s-8 -5 -8 -13z" fill="#e11d48"/>
      </g>
      <text x="200" y="265" text-anchor="middle" fill="#fde68a" font-family="Georgia, serif" font-size="18">Buổi Xem Phim Đầu Tiên</text>
    </svg>
  `),
  teddyBear: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#831843"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg3)"/>
      <circle cx="155" cy="95" r="22" fill="#b45309"/>
      <circle cx="245" cy="95" r="22" fill="#b45309"/>
      <circle cx="200" cy="135" r="52" fill="#d97706"/>
      <ellipse cx="200" cy="150" rx="22" ry="17" fill="#fde68a"/>
      <circle cx="182" cy="126" r="5" fill="#1f2937"/>
      <circle cx="218" cy="126" r="5" fill="#1f2937"/>
      <ellipse cx="200" cy="144" rx="7" ry="5" fill="#451a03"/>
      <ellipse cx="200" cy="212" rx="46" ry="40" fill="#b45309"/>
      <path d="M188 205 c0 -6 12 -10 12 -2 c0 -8 12 -4 12 2 c0 10 -12 16 -12 16 s-12 -6 -12 -16z" fill="#fb7185"/>
      <text x="200" y="275" text-anchor="middle" fill="#fde68a" font-family="Georgia, serif" font-size="18">Gấu Bông Ôm Khi Nhớ</text>
    </svg>
  `),
  goldenKey: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064e3b"/>
          <stop offset="100%" stop-color="#1e1b4b"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg4)"/>
      <circle cx="200" cy="140" r="82" fill="#fbbf24" opacity="0.14"/>
      <g transform="translate(115, 115)">
        <circle cx="40" cy="30" r="24" fill="none" stroke="#fbbf24" stroke-width="10"/>
        <rect x="62" y="25" width="95" height="10" rx="5" fill="#fbbf24"/>
        <rect x="125" y="35" width="10" height="18" rx="3" fill="#fbbf24"/>
        <rect x="143" y="35" width="10" height="24" rx="3" fill="#fbbf24"/>
      </g>
      <text x="200" y="260" text-anchor="middle" fill="#fde68a" font-family="Georgia, serif" font-size="18">Chìa Khóa Hộp Nhạc</text>
    </svg>
  `),
  photoboothFallback: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 640">
      <defs>
        <linearGradient id="pbBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="55%" stop-color="#581c87"/>
          <stop offset="100%" stop-color="#881337"/>
        </linearGradient>
      </defs>
      <rect width="480" height="640" fill="url(#pbBg)"/>
      <circle cx="100" cy="120" r="3" fill="#fde68a"/>
      <circle cx="380" cy="95" r="4" fill="#fde68a"/>
      <circle cx="260" cy="70" r="2.5" fill="#fff"/>
      <circle cx="185" cy="310" r="56" fill="#fed7aa"/>
      <path d="M128 300 q55 -60 112 0 v-20 q-56 -55 -112 0 z" fill="#292524"/>
      <circle cx="295" cy="325" r="52" fill="#fed7aa"/>
      <path d="M242 325 q52 -65 106 0 v45 q-18 -20 -35 -35 q-35 -10 -71 35 z" fill="#451a03"/>
      <path d="M115 470 q70 -65 140 0 v170 h-140 z" fill="#be123c"/>
      <path d="M225 480 q70 -65 140 0 v160 h-140 z" fill="#047857"/>
      <path d="M228 220 c0 -12 18 -18 18 -5 c0 -13 18 -7 18 5 c0 16 -18 26 -18 26 s-18 -10 -18 -26z" fill="#fb7185"/>
      <text x="240" y="595" text-anchor="middle" fill="#fde68a" font-family="Georgia, serif" font-size="24">Ảnh Mẫu Giáng Sinh ✨</text>
    </svg>
  `),
};
