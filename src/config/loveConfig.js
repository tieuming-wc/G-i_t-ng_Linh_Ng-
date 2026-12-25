/**
 * ============================================================================
 * FILE CẤU HÌNH TRUNG TÂM: LOVE_CONFIG
 * ============================================================================
 * Hướng dẫn chỉnh sửa nhanh:
 * 1. Thay tên người gửi (senderName), người nhận (receiverName) và coupleTag.
 * 2. Thay anniversaryCode theo định dạng DDMM (ví dụ ngày 28/01 -> "2801").
 * 3. Thay ảnh trong couplePhotos bằng đường dẫn ảnh thật đặt trong thư mục
 *    public/assets/photos/ (ví dụ: "/assets/photos/anh1.jpg") hoặc link ảnh online.
 * 4. Tùy chỉnh câu hỏi Quiz, lời chúc cây thông và bức thư tình theo câu chuyện riêng.
 * ============================================================================
 */
export const LOVE_CONFIG = {
  // --- 1. Thông tin cặp đôi ---
  senderName: 'Anh',
  receiverName: 'Hoàng Diệu Linh (Linh Ngố)',
  coupleTag: 'Anh & Linh Ngố',
  christmasDateLabel: '25 / 12',

  // --- 2. Mật mã mở hộp quà (Chương 08) - Định dạng DDMM ---
  anniversaryCode: '2705',
  anniversaryDisplay: '27/05',
  anniversaryHint: 'Gợi ý: Ngày kỷ niệm của hai đứa mình (DD/MM — 2705) 💌',

  // --- 3. Ảnh kỷ niệm cặp đôi (Dùng cho Chương 04, Album Kỷ Niệm & Slide Chương 10) ---
  // Ảnh thật đã được đặt trong public/assets/photos/photo-01.jpg .. photo-12.jpg
  couplePhotos: [
    {
      id: 'photo-1',
      itemName: 'Cốc Cacao Nóng & Khăn Len',
      url: '/assets/photos/photo-01.jpg',
      caption: 'Hôm ấy trời lạnh lắm, nhưng đi cạnh Linh Ngố thì chẳng thấy rét chút nào.',
      date: '27/05',
    },
    {
      id: 'photo-2',
      itemName: 'Tấm Vé Xem Phim Đầu Tiên',
      url: '/assets/photos/photo-02.jpg',
      caption: 'Buổi hẹn đầu tiên anh hồi hộp đến mức chẳng nhớ phim chiếu gì, chỉ nhớ em cười rất xinh.',
      date: '27/05',
    },
    {
      id: 'photo-3',
      itemName: 'Chú Gấu Bông Nhỏ',
      url: '/assets/photos/photo-03.jpg',
      caption: 'Mỗi lúc không có anh bên cạnh, nhớ ôm bạn gấu này thay cho cái ôm của anh nhé Linh Ngố.',
      date: '25/12',
    },
    {
      id: 'photo-4',
      itemName: 'Chìa Khóa Vàng Rương Nhạc',
      url: '/assets/photos/photo-04.jpg',
      caption: 'Chiếc chìa khóa mở ra mọi giai điệu dịu dàng nhất anh dành riêng cho Hoàng Diệu Linh.',
      date: '25/12',
    },
  ],

  // Toàn bộ 12 ảnh kỷ niệm dùng cho Album & Slide Chương 10
  galleryPhotos: [
    '/assets/photos/photo-01.jpg',
    '/assets/photos/photo-02.jpg',
    '/assets/photos/photo-03.jpg',
    '/assets/photos/photo-04.jpg',
    '/assets/photos/photo-05.jpg',
    '/assets/photos/photo-06.jpg',
    '/assets/photos/photo-07.jpg',
    '/assets/photos/photo-08.jpg',
    '/assets/photos/photo-09.jpg',
    '/assets/photos/photo-10.jpg',
    '/assets/photos/photo-11.jpg',
    '/assets/photos/photo-12.jpg',
  ],

  // --- 4. Ngân hàng lời yêu thương theo từng chương ---
  loveQuotes: {
    introSeal:
      'Đêm Noel này, ông già Noel bị lạc mất 5 mảnh trái tim chứa lời anh muốn nói. Em giúp anh tìm lại chúng nhé?',
    chapter02Clear:
      'Bầu trời đêm nay đẹp thật, nhưng vẫn thua ánh mắt em khi nhìn anh cười.',
    chapter03Clear:
      'Ông Noel đáp trúng ống khói rồi, còn anh thì đáp trúng trái tim em từ lâu.',
    wishTreeStars: [
      'Cảm ơn em vì đã xuất hiện và biến mùa đông của anh thành mùa ấm nhất trong năm.',
      'Anh ước con đường đưa em về dài thêm một chút, để được nghe em kể chuyện nhiều hơn.',
      'Giữa hàng triệu ánh đèn Giáng sinh, nụ cười của em vẫn là thứ làm anh say nhất.',
      'Không cần quà cáp xa xỉ, chỉ cần Noel nào cũng có em ở cạnh là anh thấy mình giàu nhất thế gian.',
      'Mọi mật mã đẹp nhất đều bắt đầu từ ngày chúng mình tìm thấy nhau.',
    ],
    chapter06Clear:
      'Tuyết ngoài kia có thể ngừng rơi, nhưng giai điệu của hai đứa mình sẽ còn vang mãi.',
  },

  // --- 5. Bộ 5 câu hỏi trắc nghiệm vui (Chương 07 - Không có đáp án sai!) ---
  quizQuestions: [
    {
      question: 'Ai là người hay dỗi hơn nhưng lại cực kỳ dễ dỗ bằng đồ ăn ngon?',
      options: [
        { label: 'Chắc chắn là em rồi 🥺', reply: 'Dễ thương thế nên anh mới tình nguyện dỗ cả đời nè!' },
        { label: 'Là anh chứ ai 😝', reply: 'Ừ thì anh cũng hay dỗi... nhưng chỉ cần em nắm tay là hết liền.' },
        { label: 'Cả hai đứa mình luôn 🫶', reply: 'Đúng chuẩn cặp bài trùng, dỗi nhau 5 phút rồi lại đi ăn!' },
      ],
    },
    {
      question: 'Lần đầu hai đứa đi chơi cùng nhau, điều gì làm anh nhớ mãi không quên?',
      options: [
        { label: 'Nụ cười tỏa nắng của em ✨', reply: 'Chuẩn không cần chỉnh! Tim anh lỡ mất một nhịp luôn đó.' },
        { label: 'Cái nắm tay ngại ngùng 🤝', reply: 'Tay em nhỏ xíu mà ấm áp đến tận bây giờ.' },
        { label: 'Không khí dễ chịu khi ở cạnh em 🌙', reply: 'Ở bên em, chẳng cần nói gì nhiều cũng thấy bình yên.' },
      ],
    },
    {
      question: 'Nếu được dịch chuyển ngay trong đêm Giáng sinh này, anh muốn cùng em đi đâu?',
      options: [
        { label: 'Đà Lạt sương mù uống sữa đậu nành 🌲', reply: 'Anh sẽ quàng khăn len thật ấm cho em rồi đi dạo quanh hồ!' },
        { label: 'Một góc quán quen nghe nhạc Acoustic ☕', reply: 'Chỉ cần có em ngồi đối diện, ở đâu cũng thành thiên đường.' },
        { label: 'Về nhà cuộn chăn xem phim Noel 🎬', reply: 'Combo hoàn hảo: chăn ấm, cacao nóng và em trong vòng tay.' },
      ],
    },
    {
      question: 'Món quà Giáng sinh nào khiến anh hạnh phúc nhất năm nay?',
      options: [
        { label: 'Một cái ôm thật chặt từ em 🫂', reply: 'Ôm 10 giây chưa đủ đâu, anh xin đặt lịch ôm cả mùa đông nhé!' },
        { label: 'Em đọc hết bức thư anh viết 💌', reply: 'Từng chữ trong đó đều là điều anh cất giữ dành riêng cho em.' },
        { label: 'Sự hiện diện của em ngay lúc này ❤️', reply: 'Em chính là món quà lớn nhất mà ông già Noel gửi cho anh.' },
      ],
    },
    {
      question: 'Mùa đông năm sau và nhiều năm sau nữa, hai đứa mình sẽ thế nào?',
      options: [
        { label: 'Vẫn nắm tay đi qua mọi mùa Noel ❄️', reply: 'Chốt đơn! Không được buông tay giữa chừng đâu nhé.' },
        { label: 'Yêu nhau nhiều hơn năm nay nữa 💕', reply: 'Mỗi ngày thêm một chút thương, mỗi năm thêm thật nhiều kỷ niệm.' },
        { label: 'Chụp thêm hàng trăm tấm ảnh chung 📸', reply: 'Album Kỷ Niệm của tụi mình sẽ còn dày lên mãi!' },
      ],
    },
  ],

  // --- 6. Bức thư tình dài (Chương 08) ---
  mainLoveLetter: `Gửi em,

Giáng sinh này, anh không xin ông Noel thêm điều gì lớn lao cho riêng mình nữa — vì điều tuyệt vời nhất đã ở ngay trước mặt anh rồi. Anh chỉ mong em luôn khỏe mạnh, bình yên, bớt muộn phiền và có thật nhiều lý do để mỉm cười mỗi ngày.

Cảm ơn em đã kiên nhẫn, dịu dàng và cùng anh đi qua từng khoảnh khắc bình thường nhất. Dù ngoài kia có lạnh đến đâu, anh vẫn luôn muốn là chiếc áo khoác ấm áp nhất để em dựa vào. Merry Christmas, em yêu — đi cùng anh thêm thật nhiều mùa đông nữa nhé!`,

  // --- 7. Lời chúc & Cam kết kết màn (Chương 10) ---
  endingWish:
    'Chúc em một mùa Giáng sinh rực rỡ như ánh sao, ngọt ngào như cacao nóng và hạnh phúc trọn vẹn trong vòng tay anh. Yêu em nhiều hơn hôm qua, ít hơn ngày mai.',
  certificatePledge:
    'Luôn sẵn sàng ôm em khi trời lạnh, nhường miếng ngon nhất và lắng nghe mọi câu chuyện nhỏ của em.',
};
