(function () {
  const { normalizeConfig, nextDodgeState, computeSafeDodgePosition } =
    window.CardLogic;
  const config = normalizeConfig(window.CARD_CONFIG);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // DOM refs
  const stageEnvelope = document.getElementById("stage-envelope");
  const stageCard = document.getElementById("stage-card");
  const stageAccepted = document.getElementById("stage-accepted");

  const envelopeTrigger = document.getElementById("envelope-trigger");
  const envelopeBox = document.getElementById("envelope-box");

  const actionStage = document.getElementById("action-stage");
  const btnAccept = document.getElementById("btn-accept");
  const btnDecline = document.getElementById("btn-decline");
  const pleadingWhisper = document.getElementById("pleading-whisper");
  const btnReplay = document.getElementById("btn-replay");

  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const bgmAudio = document.getElementById("bgm-audio");

  const placesModal = document.getElementById("places-modal");
  const placesModalBackdrop = document.getElementById("places-modal-backdrop");
  const placesModalClose = document.getElementById("places-modal-close");
  const placesModalKicker = document.getElementById("places-modal-kicker");
  const placesModalTitle = document.getElementById("places-modal-title");
  const placesGrid = document.getElementById("places-grid");

  let dodgeIndex = 0;
  let isOpening = false;
  let musicPlaying = false;

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function createTicketRow(label, value, extraChild) {
    const row = document.createElement("div");
    row.className = "ticket-row";

    const dt = document.createElement("dt");
    dt.textContent = label;

    const dd = document.createElement("dd");
    const textSpan = document.createElement("div");
    textSpan.textContent = value;
    dd.appendChild(textSpan);

    if (extraChild) {
      dd.appendChild(extraChild);
    }

    row.appendChild(dt);
    row.appendChild(dd);
    return row;
  }

  function openPlacesModal(session) {
    placesModalKicker.textContent = session.badge || "GỢI Ý ĐỊA ĐIỂM";
    placesModalTitle.textContent = session.title;
    placesGrid.innerHTML = "";

    for (const place of session.places) {
      const card = document.createElement("article");
      card.className = "place-card";

      if (place.image) {
        const imgWrap = document.createElement("div");
        imgWrap.className = "place-card-img-wrap";
        const img = document.createElement("img");
        img.src = place.image;
        img.alt = place.name;
        img.loading = "lazy";
        imgWrap.appendChild(img);
        card.appendChild(imgWrap);
      }

      const body = document.createElement("div");
      body.className = "place-card-body";

      if (place.distance) {
        const dist = document.createElement("span");
        dist.className = "place-distance";
        dist.textContent = place.distance;
        body.appendChild(dist);
      }

      const name = document.createElement("h4");
      name.className = "place-name";
      name.textContent = place.name;
      body.appendChild(name);

      if (place.address) {
        const addr = document.createElement("p");
        addr.className = "place-address";
        addr.textContent = `📍 ${place.address}`;
        body.appendChild(addr);
      }

      if (place.note) {
        const note = document.createElement("p");
        note.className = "place-note";
        note.textContent = place.note;
        body.appendChild(note);
      }

      if (place.mapUrl) {
        const link = document.createElement("a");
        link.className = "place-map-link";
        link.href = place.mapUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = place.mapLabel || "Mở Google Maps ↗";
        body.appendChild(link);
      }

      card.appendChild(body);
      placesGrid.appendChild(card);
    }

    placesModal.hidden = false;
    document.body.style.overflow = "hidden";
    placesModalClose.focus();
  }

  function closePlacesModal() {
    placesModal.hidden = true;
    document.body.style.overflow = "";
  }

  placesModalClose.addEventListener("click", closePlacesModal);
  placesModalBackdrop.addEventListener("click", closePlacesModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !placesModal.hidden) {
      closePlacesModal();
    }
  });

  function renderDateTickets() {
    const container = document.getElementById("tickets-container");
    container.innerHTML = "";

    for (const session of config.dateSessions) {
      const section = document.createElement("section");
      section.className = "date-ticket";
      section.setAttribute("aria-label", session.title);

      const notchLeft = document.createElement("div");
      notchLeft.className = "ticket-notch ticket-notch-left";
      notchLeft.setAttribute("aria-hidden", "true");

      const notchRight = document.createElement("div");
      notchRight.className = "ticket-notch ticket-notch-right";
      notchRight.setAttribute("aria-hidden", "true");

      const top = document.createElement("div");
      top.className = "ticket-top";

      const badge = document.createElement("span");
      badge.className = "ticket-badge";
      badge.textContent = session.badge;

      const title = document.createElement("h3");
      title.className = "ticket-title";
      title.textContent = session.title;

      top.appendChild(badge);
      top.appendChild(title);

      const dashed = document.createElement("div");
      dashed.className = "ticket-dashed-line";
      dashed.setAttribute("aria-hidden", "true");

      const dl = document.createElement("dl");
      dl.className = "ticket-details";

      dl.appendChild(createTicketRow("⏰ Thời gian", session.time));

      let locBtn = null;
      if (session.hasPlaces) {
        locBtn = document.createElement("button");
        locBtn.type = "button";
        locBtn.className = "location-trigger";
        locBtn.dataset.sessionId = session.id;
        locBtn.textContent = session.locationButtonLabel;
        locBtn.addEventListener("click", () => openPlacesModal(session));
      }

      dl.appendChild(createTicketRow("📍 Địa điểm", session.location, locBtn));
      dl.appendChild(createTicketRow("✨ Lịch trình", session.plan));
      dl.appendChild(createTicketRow("👗 Dress code", session.dressCode));

      if (session.hasVibeLinks) {
        const vibeWrap = document.createElement("div");
        vibeWrap.className = "vibe-links-grid";
        for (const item of session.vibeLinks) {
          const a = document.createElement("a");
          a.className = "vibe-chip";
          a.href = item.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = `${item.label} ↗`;
          vibeWrap.appendChild(a);
        }
        dl.appendChild(createTicketRow("🎬 Demo vibe", session.vibeTitle, vibeWrap));
      }

      section.appendChild(notchLeft);
      section.appendChild(notchRight);
      section.appendChild(top);
      section.appendChild(dashed);
      section.appendChild(dl);

      if (session.note) {
        const note = document.createElement("p");
        note.className = "ticket-note";
        note.textContent = session.note;
        section.appendChild(note);
      }

      container.appendChild(section);
    }
  }

  function renderAcceptedPassSessions() {
    const container = document.getElementById("pass-sessions");
    container.innerHTML = "";

    const list = document.createElement("div");
    list.className = "pass-session-list";

    for (const session of config.dateSessions) {
      const item = document.createElement("div");
      item.className = "pass-session-item";

      const badge = document.createElement("span");
      badge.className = "pass-session-badge";
      badge.textContent = session.badge;

      const title = document.createElement("strong");
      title.textContent = session.title;

      const time = document.createElement("span");
      time.className = "pass-session-meta";
      time.textContent = `⏰ ${session.time}`;

      item.appendChild(badge);
      item.appendChild(document.createElement("br"));
      item.appendChild(title);
      item.appendChild(time);
      list.appendChild(item);
    }

    container.appendChild(list);
  }

  function hydrateContent() {
    document.title = config.pageTitle;
    setText("envelope-badge", config.envelopeBadge);
    setText("envelope-heading", config.envelopeHeading);
    setText("envelope-hint", config.envelopeHint);

    setText("card-tag", config.cardTag);
    setText("apology-title", config.apologyTitle);
    setText("card-sender", config.senderName);

    const bodyEl = document.getElementById("apology-body");
    bodyEl.innerHTML = "";
    for (const para of config.apologyParagraphs) {
      const p = document.createElement("p");
      p.textContent = para;
      bodyEl.appendChild(p);
    }

    // Optional gift highlight
    const giftEl = document.getElementById("gift-highlight");
    const passGiftRow = document.getElementById("pass-gift-row");
    if (config.giftHighlight) {
      giftEl.textContent = config.giftHighlight;
      giftEl.classList.remove("hidden");
      setText("pass-gift", config.giftHighlight);
      passGiftRow.classList.remove("hidden");
    } else {
      giftEl.classList.add("hidden");
      passGiftRow.classList.add("hidden");
    }

    // Optional Polaroid photo
    const polaroidFrame = document.getElementById("polaroid-frame");
    const polaroidImg = document.getElementById("polaroid-img");
    if (config.hasPhoto) {
      polaroidImg.src = config.photoUrl;
      setText("polaroid-caption", config.photoCaption);
      polaroidFrame.classList.remove("hidden");
    } else {
      polaroidFrame.classList.add("hidden");
    }

    renderDateTickets();

    // Buttons
    btnAccept.textContent = config.acceptButtonText;
    btnDecline.textContent = config.declineButtonText;

    // Accepted pass
    setText("accepted-title", config.acceptedTitle);
    setText("accepted-subtitle", config.acceptedSubtitle);
    setText("pass-recipient", config.recipientName);
    setText("pass-sender", config.senderName);
    renderAcceptedPassSessions();
    setText("accepted-footer", config.acceptedFooter);
    btnReplay.textContent = config.replayButtonText;

    // Optional music
    if (config.hasMusic) {
      bgmAudio.src = config.musicUrl;
      bgmAudio.volume = 0.42;
      bgmAudio.load();
      musicToggle.classList.remove("hidden");
    }
  }

  function spawnAmbientHearts() {
    if (reducedMotion) return;
    const layer = document.getElementById("petals-layer");
    const symbols = ["♥", "✦", "♡", "✿"];
    const count = 16;

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${(i * 6.5 + Math.random() * 5) % 98}%`;
      span.style.fontSize = `${12 + Math.random() * 12}px`;
      span.style.animationDuration = `${9 + Math.random() * 9}s`;
      span.style.animationDelay = `${-Math.random() * 14}s`;
      layer.appendChild(span);
    }
  }

  function updateMusicButton() {
    musicToggle.setAttribute("aria-pressed", musicPlaying ? "true" : "false");
    if (musicLabel) {
      musicLabel.textContent = musicPlaying ? "Đang phát" : "Bật nhạc";
    }
  }

  function tryStartMusic() {
    if (!config.hasMusic || musicPlaying) return;
    bgmAudio
      .play()
      .then(() => {
        musicPlaying = true;
        updateMusicButton();
      })
      .catch(() => {});
  }

  musicToggle.addEventListener("click", () => {
    if (!config.hasMusic) return;
    if (musicPlaying) {
      bgmAudio.pause();
      musicPlaying = false;
      updateMusicButton();
    } else {
      tryStartMusic();
    }
  });

  function openEnvelope() {
    if (isOpening) return;
    isOpening = true;
    tryStartMusic();

    envelopeBox.classList.add("is-opening");

    const revealDelay = reducedMotion ? 80 : 720;
    window.setTimeout(() => {
      stageEnvelope.classList.add("is-exiting");
      window.setTimeout(() => {
        stageEnvelope.hidden = true;
        stageCard.hidden = false;
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      }, reducedMotion ? 20 : 320);
    }, revealDelay);
  }

  envelopeTrigger.addEventListener("click", openEnvelope);

  function triggerDodge() {
    const state = nextDodgeState(dodgeIndex, config.pleadingMessages);
    dodgeIndex = state.nextIndex;
    btnAccept.style.transform = `scale(${state.acceptScale})`;

    if (state.exhausted) {
      pleadingWhisper.textContent = "Hết đường dỗi rồi, bấm đồng ý đi nha 💖";
      btnDecline.classList.add("is-retired");
      return;
    }

    pleadingWhisper.textContent = state.label;
    btnDecline.textContent = state.label;

    const stageRect = actionStage.getBoundingClientRect();
    const declineRect = btnDecline.getBoundingClientRect();

    const currentSpot = {
      x: declineRect.left - stageRect.left,
      y: declineRect.top - stageRect.top,
      width: declineRect.width,
      height: declineRect.height,
    };

    const pos = computeSafeDodgePosition(
      { width: stageRect.width, height: stageRect.height, padding: 8 },
      { width: declineRect.width, height: declineRect.height },
      currentSpot
    );

    btnDecline.classList.add("is-dodging");
    btnDecline.style.left = `${pos.x}px`;
    btnDecline.style.top = `${pos.y}px`;
  }

  btnDecline.addEventListener("click", (e) => {
    e.preventDefault();
    triggerDodge();
  });

  if (window.matchMedia("(pointer: fine)").matches) {
    btnDecline.addEventListener("mouseenter", () => {
      if (dodgeIndex < config.pleadingMessages.length) {
        triggerDodge();
      }
    });
  }

  function resetDeclineButton() {
    dodgeIndex = 0;
    pleadingWhisper.textContent = "";
    btnAccept.style.transform = "";
    btnDecline.textContent = config.declineButtonText;
    btnDecline.classList.remove("is-dodging", "is-retired");
    btnDecline.style.left = "";
    btnDecline.style.top = "";
  }

  function launchConfetti() {
    if (reducedMotion) return;
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#f48fb1", "#d95b86", "#cfa349", "#ffd1e3", "#fff0f5", "#f6c667"];
    const pieces = Array.from({ length: 85 }, () => ({
      x: window.innerWidth * (0.2 + Math.random() * 0.6),
      y: window.innerHeight * 0.35 + (Math.random() - 0.5) * 80,
      vx: (Math.random() - 0.5) * 9,
      vy: -4 - Math.random() * 8,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;

      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rot += p.vrot;
        if (frame > 75) p.alpha = Math.max(0, p.alpha - 0.025);
        if (p.alpha > 0 && p.y < window.innerHeight + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
          ctx.restore();
        }
      }

      if (alive && frame < 150) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    requestAnimationFrame(tick);
  }

  btnAccept.addEventListener("click", () => {
    closePlacesModal();
    stageCard.hidden = true;
    stageAccepted.hidden = false;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    launchConfetti();
  });

  btnReplay.addEventListener("click", () => {
    resetDeclineButton();
    stageAccepted.hidden = true;
    stageCard.hidden = false;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  hydrateContent();
  spawnAmbientHearts();
})();
