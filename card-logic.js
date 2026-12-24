(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CardLogic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const DEFAULT_SESSION = {
    id: "session-1",
    badge: "VÉ MỜI ĐI DATE • VIP",
    title: "Chuyến Đi Hẹn Hò Bù Đắp",
    time: "Cuối tuần này • 18:30",
    location: "Quán xinh em thích + dạo phố hóng gió",
    locationButtonLabel: "",
    places: [],
    plan: "Ăn tối ngon → Trà sữa / Tráng miệng → Chụp ảnh xinh",
    dressCode: "Cứ mặc gì em thấy xinh nhất nha",
    note: "",
  };

  const DEFAULT_CONFIG = {
    pageTitle: "Thiệp hồng xin lỗi gửi em yêu 💌",
    envelopeBadge: "Gửi em iuuuu của anhh",
    envelopeHeading: 'Em coá một chiếc "thiệp hồng" nho nhỏ nì',
    envelopeHint: "Chạm để mở thiệp hồng nha ✨",
    recipientName: "Em yêu",
    senderName: "Anh",
    cardTag: "LỜI XIN LỖI NHỎ • TỪ TRÁI TIM",
    apologyTitle: "Xin Lũi em iuuuu của anh nhìu lémm 🥺",
    apologyParagraphs: [
      "Hôm qua anh hơi nhìuuu việc nên có quên chọn icon cho cây YSL của emmm để đêm qua em giận dỗi đúm anh trong đêmm, anh cin lũi em nhóooo.",
      "Thui thì em đã chọn icon gòi, giờ cho anh xin một cơ hội chuộc lỗi bằng 1 hộp phấn phủ YSL nhó + với 2 buổi đi dateeee hehe 💖",
    ],
    giftHighlight: "Quà chuộc lỗi: 1 hộp phấn phủ YSL xinh xỉu ✨",
    photoUrl: "",
    photoCaption: "Kỷ niệm xinh của tụi mình 💕",
    musicUrl: "",
    dateTicket: { ...DEFAULT_SESSION },
    dateSessions: [{ ...DEFAULT_SESSION }],
    acceptButtonText: "Tha thứ & Đi luôn 💖",
    declineButtonText: "Vẫn còn dỗi 😤",
    pleadingMessages: [
      "Thôi mà đừng dỗi nữa 🥺",
      "Anh xin lỗi thật lòng đóoo 💗",
      "Đi chơi Noel + ăn nướng nha 🎄",
      "Còn 1 hộp phấn phủ YSL nữa đó ✨",
      "Bấm đồng ý đi mà công chúa 👑",
    ],
    acceptedTitle: "Yayyy! Hết dỗi rồi nha 💖",
    acceptedSubtitle:
      "Cảm ơn em yêu đã tha thứ cho anh. Chụp màn hình tấm vé này gửi lại cho anh để chốt cả 2 kèo date ngay nhé!",
    acceptedFooter: "Hẹn gặp em yêu với nụ cười xinh nhất ✨",
    replayButtonText: "Đọc lại thiệp 💌",
  };

  function trimString(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function normalizePlace(rawPlace) {
    const p = rawPlace && typeof rawPlace === "object" ? rawPlace : {};
    return {
      name: trimString(p.name),
      distance: trimString(p.distance),
      address: trimString(p.address),
      note: trimString(p.note),
      image: trimString(p.image),
      mapUrl: trimString(p.mapUrl),
      mapLabel: trimString(p.mapLabel),
    };
  }

  function normalizeVibeLink(rawLink, index) {
    if (typeof rawLink === "string") {
      const url = trimString(rawLink);
      return url ? { label: `Vibe ${index + 1}`, url } : null;
    }
    const l = rawLink && typeof rawLink === "object" ? rawLink : {};
    const url = trimString(l.url);
    if (!url) return null;
    return {
      label: trimString(l.label) || `Vibe ${index + 1}`,
      url,
    };
  }

  function normalizeSession(rawSession, index) {
    const s = rawSession && typeof rawSession === "object" ? rawSession : {};
    const places = Array.isArray(s.places)
      ? s.places.map(normalizePlace).filter((p) => p.name.length > 0)
      : [];
    const vibeLinks = Array.isArray(s.vibeLinks)
      ? s.vibeLinks.map(normalizeVibeLink).filter(Boolean)
      : [];
    return {
      ...DEFAULT_SESSION,
      ...s,
      id: trimString(s.id) || `session-${index + 1}`,
      places,
      hasPlaces: places.length > 0,
      vibeLinks,
      hasVibeLinks: vibeLinks.length > 0,
      vibeTitle: trimString(s.vibeTitle) || "Demo vibe chụp sinh nhật",
      locationButtonLabel:
        trimString(s.locationButtonLabel) ||
        (places.length > 0 ? "Xem ảnh địa điểm gần đây 📸" : ""),
    };
  }

  function normalizeConfig(rawConfig) {
    const raw = rawConfig && typeof rawConfig === "object" ? rawConfig : {};
    const rawTicket =
      raw.dateTicket && typeof raw.dateTicket === "object" ? raw.dateTicket : {};

    const photoUrl = trimString(raw.photoUrl);
    const musicUrl = trimString(raw.musicUrl);

    const paragraphs =
      Array.isArray(raw.apologyParagraphs) && raw.apologyParagraphs.length > 0
        ? raw.apologyParagraphs.map(trimString).filter(Boolean)
        : DEFAULT_CONFIG.apologyParagraphs;

    const pleadingMessages =
      Array.isArray(raw.pleadingMessages) && raw.pleadingMessages.length > 0
        ? raw.pleadingMessages.map(trimString).filter(Boolean)
        : DEFAULT_CONFIG.pleadingMessages;

    const rawSessions =
      Array.isArray(raw.dateSessions) && raw.dateSessions.length > 0
        ? raw.dateSessions
        : [{ ...DEFAULT_SESSION, ...rawTicket }];

    const dateSessions = rawSessions.map((s, i) => normalizeSession(s, i));

    return {
      ...DEFAULT_CONFIG,
      ...raw,
      apologyParagraphs:
        paragraphs.length > 0 ? paragraphs : DEFAULT_CONFIG.apologyParagraphs,
      pleadingMessages:
        pleadingMessages.length > 0
          ? pleadingMessages
          : DEFAULT_CONFIG.pleadingMessages,
      photoUrl,
      musicUrl,
      hasPhoto: photoUrl.length > 0,
      hasMusic: musicUrl.length > 0,
      giftHighlight: trimString(
        raw.giftHighlight !== undefined ? raw.giftHighlight : DEFAULT_CONFIG.giftHighlight
      ),
      dateTicket: dateSessions[0],
      dateSessions,
    };
  }

  function nextDodgeState(currentIndex, messages) {
    const list =
      Array.isArray(messages) && messages.length > 0
        ? messages
        : DEFAULT_CONFIG.pleadingMessages;

    const index = Math.max(0, Number(currentIndex) || 0);
    const maxScale = 1.24;

    if (index >= list.length) {
      return {
        label: "",
        nextIndex: list.length,
        acceptScale: maxScale,
        exhausted: true,
      };
    }

    const nextIndex = index + 1;
    const progress = nextIndex / list.length;
    const acceptScale = Number((1 + progress * (maxScale - 1)).toFixed(3));

    return {
      label: list[index],
      nextIndex,
      acceptScale,
      exhausted: false,
    };
  }

  function rectsOverlap(a, b) {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  function computeSafeDodgePosition(bounds, btnSize, avoidRect, rng) {
    const random = typeof rng === "function" ? rng : Math.random;
    const pad = Math.max(0, Number(bounds.padding) || 0);
    const minX = pad;
    const minY = pad;
    const maxX = Math.max(minX, bounds.width - btnSize.width - pad);
    const maxY = Math.max(minY, bounds.height - btnSize.height - pad);

    const safeAvoid = avoidRect
      ? {
          x: avoidRect.x - 6,
          y: avoidRect.y - 6,
          width: avoidRect.width + 12,
          height: avoidRect.height + 12,
        }
      : null;

    for (let attempt = 0; attempt < 40; attempt++) {
      const x = Math.round(minX + random() * (maxX - minX));
      const y = Math.round(minY + random() * (maxY - minY));
      const candidate = { x, y, width: btnSize.width, height: btnSize.height };
      if (!safeAvoid || !rectsOverlap(candidate, safeAvoid)) {
        return { x, y };
      }
    }

    const corners = [
      { x: Math.round(maxX), y: Math.round(maxY) },
      { x: Math.round(minX), y: Math.round(maxY) },
      { x: Math.round(maxX), y: Math.round(minY) },
      { x: Math.round(minX), y: Math.round(minY) },
    ];

    if (!safeAvoid) return corners[0];

    const avoidCx = safeAvoid.x + safeAvoid.width / 2;
    const avoidCy = safeAvoid.y + safeAvoid.height / 2;

    let best = corners[0];
    let bestDist = -1;
    for (const c of corners) {
      const cx = c.x + btnSize.width / 2;
      const cy = c.y + btnSize.height / 2;
      const dist = Math.hypot(cx - avoidCx, cy - avoidCy);
      if (dist > bestDist) {
        bestDist = dist;
        best = c;
      }
    }
    return best;
  }

  return {
    DEFAULT_CONFIG,
    normalizeConfig,
    nextDodgeState,
    computeSafeDodgePosition,
  };
});
