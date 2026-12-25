/**
 * =====================================================================
 *  CẤU HÌNH NỘI DUNG THIỆP MỜI (TEMPLATE MỞ)
 *  Bạn chỉ cần sửa chữ, ngày giờ, địa điểm hoặc thêm đường dẫn ảnh/nhạc
 *  ngay trong file này — không cần đụng vào code giao diện!
 * =====================================================================
 */
window.CARD_CONFIG = {
  // Tiêu đề hiển thị trên tab trình duyệt
  pageTitle: "Thiệp hồng xin lỗi gửi em yêu 💌",

  // Mặt ngoài phong bì hồng
  envelopeBadge: "Gửi em iuuuu của anhh",
  envelopeHeading: 'Em coá một chiếc "thiệp hồng" nho nhỏ nì',
  envelopeHint: "Chạm để mở thiệp hồng nha ✨",

  // Cách xưng hô
  recipientName: "Em iuuu",
  senderName: "Vũ Anh",

  // Nội dung lời xin lỗi bên trong thiệp
  cardTag: "LỜI XIN LỖI NHỎ • TỪ TRÁI TIM",
  apologyTitle: "Xin Lũi em iuuuu của anh nhìu lémm 🥺",
  apologyParagraphs: [
    "Hôm qua anh hơi nhìuuu việc nên có quên chọn icon cho cây YSL của emmm để đêm qua em giận dỗi đúm anh trong đêmm, anh cin lũi em nhóooo.",
    "Thui thì em đã chọn icon gòi, giờ cho anh xin một cơ hội chuộc lỗi bằng 1 hộp phấn phủ YSL nhó + với 2 buổi đi dateeee hehe 💖",
  ],

  // Quà chuộc lỗi nổi bật (để trống "" nếu muốn ẩn)
  giftHighlight: "🎁 Quà chuộc lỗi: 1 hộp phấn phủ YSL + 2 buổi đi date siêu vui ✨",

  // Ảnh kỷ niệm (TÙY CHỌN): bỏ ảnh vào thư mục và điền đường dẫn (vd: "./photo.jpg")
  photoUrl: "",
  photoCaption: "Kỷ niệm xinh của tụi mình 💕",

  // Nhạc nền nhẹ nhàng (TÙY CHỌN): bỏ file .mp3/.m4a vào thư mục và điền đường dẫn
  musicUrl: "./assets/bgm.m4a?v=20261224c",

  // Danh sách các buổi đi date (mỗi buổi hiển thị thành 1 tấm vé xinh)
  dateSessions: [
    {
      id: "date-1",
      badge: "BUỔI 1 • ĐÊM NOEL 🎄",
      title: "Lượn Nhà Thờ Chơi Noel & Ăn Nướng",
      time: "Hôm nay • Thứ 5, ngày 24/12/2026 • 18:00",
      location:
        "Lượn quanh các nhà thờ to chơi Noel (gần khu Học viện Tòa án Gia Lâm & trung tâm) → Sau đó đi ăn nướng quán quen hoặc xuống đoạn Học viện Nông nghiệp",
      locationButtonLabel: "Xem ảnh các nhà thờ gợi ý 📸",
      plan: "Đón em lúc 18h → Lượn nhà thờ chụp ảnh Noel lung linh → Đi ăn nướng ấm bụng cùng nhau 🥩🔥",
      dressCode: "Em mặc gì ấm là được hehe 🧣",
      note: "Bấm vào nút địa điểm ở trên để xem trước ảnh mấy nhà thờ đẹp gần khu mình nha!",
      places: [
        {
          name: "Nhà thờ Lớn Hà Nội",
          distance: "Nhà thờ to đẹp nhất • ~15 km từ HV Tòa án",
          address: "40 Nhà Chung, Hoàn Kiếm, Hà Nội",
          note: "Cây thông Noel khổng lồ và không khí Giáng sinh rực rỡ nhất Hà Nội luôn 🎄✨",
          image: "./assets/places/nha-tho-lon.jpg",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Nha+tho+Lon+Ha+Noi",
        },
        {
          name: "Nhà thờ Hàm Long",
          distance: "Nhà thờ lớn lãng mạn • ~14 km từ HV Tòa án",
          address: "21 Hàm Long, Hoàn Kiếm, Hà Nội",
          note: "Kiến trúc siêu đẹp, đèn Noel ấm áp, dễ chụp ảnh đôi cực tình cảm 💕",
          image: "./assets/places/nha-tho-ham-long.jpg",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Nha+tho+Ham+Long+Ha+Noi",
        },
        {
          name: "Nhà thờ Cửa Bắc",
          distance: "Góc chụp châu Âu • ~16 km từ HV Tòa án",
          address: "56 Phan Đình Phùng, Ba Đình, Hà Nội",
          note: "Vàng kem cổ điển kiểu Pháp, lượn phố Phan Đình Phùng buổi tối siêu chill 🌟",
          image: "./assets/places/nha-tho-cua-bac.jpg",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Nha+tho+Cua+Bac+Ha+Noi",
        },
        {
          name: "Các giáo xứ gần ngay HV Tòa án (Gia Lâm – Long Biên)",
          distance: "Đi gần siêu tiện • 7–11 km từ HV Tòa án",
          address: "Giáo xứ Dâu (Thuận Thành) • Giáo xứ Tư Đình (Long Biên) • Nhà thờ Ngọc Lâm",
          note: "Nếu em ngại đi xa vào phố đông thì tụi mình ghé mấy nhà thờ gần ngay Gia Lâm – Long Biên rồi vòng về Học viện Nông nghiệp ăn nướng luôn!",
          image: "",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Nha+tho+Giao+xu+Tu+Dinh+Long+Bien",
        },
      ],
    },
    {
      id: "date-2",
      badge: "BUỔI 2 • SÁNG THỨ 7 📸",
      title: "Makeup Xinh & Chụp Áo Dài / Sinh Nhật",
      time: "Thứ 7 tuần này • ngày 26/12/2026 • Sáng 09:00",
      location:
        "Book makeup cho em → Đi chùa cổ hoặc chỗ chụp áo dài gần Gia Lâm, hoặc chụp sinh nhật xinh xẻo ở Camy Homes / Emmei Studio",
      locationButtonLabel: "Xem ảnh chùa & chỗ chụp sinh nhật 📸",
      plan: "Đưa em đi makeup xinh lung linh → Qua chùa cổ chụp áo dài / chụp bộ ảnh sinh nhật thật xịn 🎀",
      dressCode: "Đồ xinh xẻo chụp concept nèo em oi 👗✨",
      vibeTitle: "Demo vibe chụp sinh nhật (bấm xem TikTok nha)",
      vibeLinks: [
        { label: "Vibe 1 ✨", url: "https://vt.tiktok.com/ZSGEvDfTM/" },
        { label: "Vibe 2 🎀", url: "https://vt.tiktok.com/ZSGEv95Xn/" },
        { label: "Vibe 3 🎂", url: "https://vt.tiktok.com/ZSGEvxM6g/" },
        { label: "Vibe 4 💖", url: "https://vt.tiktok.com/ZSGEvQymV/" },
        { label: "Vibe 5 🌸", url: "https://vt.tiktok.com/ZSGEv3XgT/" },
        { label: "Vibe 6 📸", url: "https://vt.tiktok.com/ZSGEvcADN/" },
      ],
      note: "Bấm vào nút địa điểm ở trên để chọn trước background chụp ảnh em ưng nhất nha!",
      places: [
        {
          name: "Camy Homes (Option chụp sinh nhật 🎂)",
          distance: "Chụp concept sinh nhật xinh xỉu ✨",
          address: "Instagram: @camy.homes",
          note: "Không gian homestay / concept xinh lung linh siêu hợp chụp bộ ảnh sinh nhật công chúa nè 🎀📸",
          image: "",
          mapUrl: "https://www.instagram.com/camy.homes/",
          mapLabel: "Xem Instagram @camy.homes ↗",
        },
        {
          name: "Emmei Studio (Option chụp sinh nhật 📸)",
          distance: "Studio chụp ảnh xinh xẻo ✨",
          address: "Facebook: Emmei Studio",
          note: "Studio concept siêu xinh, lên ảnh ngọt ngào chuẩn gu chụp sinh nhật / nàng thơ nè 💖🎂",
          image: "",
          mapUrl: "https://www.facebook.com/emmei.studio",
          mapLabel: "Xem Facebook Emmei Studio ↗",
        },
        {
          name: "Chùa Bút Tháp (Thuận Thành)",
          distance: "Siêu gần • ~7 km từ HV Tòa án (dọc QL17)",
          address: "Đình Tổ, Thuận Thành, Bắc Ninh",
          note: "Tường gạch cổ, tháp Bảo Nghiêm và khuôn viên xanh mướt — chụp áo dài lên màu đẹp xuất sắc 🏮",
          image: "./assets/places/chua-but-thap.jpg",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Chua+But+Thap+Bac+Ninh",
        },
        {
          name: "Chùa Dâu (Thuận Thành)",
          distance: "Gần lắm • ~6.5 km từ HV Tòa án (dọc QL17)",
          address: "Thanh Khương, Thuận Thành, Bắc Ninh",
          note: "Ngôi chùa cổ nhất Việt Nam, sân gạch đỏ rộng thoáng, nắng sáng 9h chụp áo dài siêu dịu 🌸",
          image: "./assets/places/chua-dau.jpg",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Chua+Dau+Thuan+Thanh+Bac+Ninh",
        },
        {
          name: "Làng cổ & Đình Bát Tràng",
          distance: "Gần Gia Lâm • ~9 km từ HV Tòa án",
          address: "Xã Bát Tràng, Gia Lâm, Hà Nội",
          note: "Vừa có ngõ gạch cổ chụp áo dài, vừa có nhiều quán cafe & tiệm gốm xinh để chụp sinh nhật ☕🎂",
          image: "./assets/places/bat-trang.jpg",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Lang+co+Bat+Trang+Gia+Lam",
        },
        {
          name: "Chùa Keo Gia Lâm (Ngay Kim Sơn!)",
          distance: "Sát vách • ~2 km từ HV Tòa án",
          address: "Xã Kim Sơn, Gia Lâm, Hà Nội",
          note: "Ngay gần Học viện Tòa án luôn, cổ kính yên bình với cổng tam quan và sân gạch đỏ cực hợp áo dài 🌿",
          image: "",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=Chua+Keo+Kim+Son+Gia+Lam+Ha+Noi",
        },
      ],
    },
  ],

  // Nút phản hồi ở cuối thiệp
  acceptButtonText: "Tha thứ & Chốt cả 2 kèo 💖",
  declineButtonText: "Vẫn còn dỗi 😤",

  // Các câu năn nỉ hiện lần lượt mỗi khi cô ấy bấm/chạm vào nút "Vẫn còn dỗi"
  pleadingMessages: [
    "Thôi mà đừng dỗi nữa 🥺",
    "Anh cin lũi thật lòng đóoo 💗",
    "Có hộp phấn phủ YSL chuộc lỗi nè ✨",
    "Đi chơi Noel + ăn nướng + chụp ảnh xinh 📸",
    "Bấm đồng ý đi mà em iuuuu 👑",
  ],

  // Màn hình chốt kèo sau khi cô ấy bấm đồng ý
  acceptedTitle: "Yayyy! Hết dỗi rồi nha 💖",
  acceptedSubtitle:
    "Cảm ơn em iuuu đã tha thứ cho anh. Chụp màn hình tấm vé này gửi lại cho anh để chốt cả 2 buổi date + hộp phấn phủ YSL ngay nhé!",
  acceptedFooter: "Hẹn gặp em iuuu tối nay 18h nha 🎄✨",
  replayButtonText: "Đọc lại thiệp 💌",
};
