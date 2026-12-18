/**
 * ============================================================================
 * ANIMATION SETTINGS & SCROLL PRESETS
 * ============================================================================
 * All hero and 4-image scroll-driven animation parameters live here.
 * To switch the 4-image scroll style, change `activePreset` in js/data.js.
 */

window.PORTFOLIO_ANIMATIONS = (function () {
  "use strict";

  function scaleFactor() {
    if (window.innerWidth < 900) {
      return Math.max(0.75, Math.min(1, window.innerWidth / 390));
    }
    return window.innerWidth / 1440;
  }

  function scalePx(value) {
    return value * scaleFactor();
  }

  /* ---- HERO TIMING & IDLE MOTION ---- */
  const HERO_CONFIG = {
    entranceDurationMs: 900,
    letterStaggerMs: 38,
    idleAmplitudePx: 4,
    idleCycleMs: 4200
  };

  /* ---- SCROLL PRESET DEFINITIONS ---- */
  const PRESETS = {
    /**
     * Preset 1: Scroll-pinned overlapping card stack (default)
     */
    "card-stack": {
      sectionHeightVh: 260,
      apply(cards, progress, isMobile) {
        if (isMobile) {
          applyMobileReveal(cards, progress);
          return;
        }
        const total = cards.length;
        const step = 1 / total;

        cards.forEach((card, i) => {
          const localStart = Math.max(0, i * step - 0.12);
          const localEnd = Math.min(1, (i + 1) * step + 0.08);
          const t = clamp01((progress - localStart) / (localEnd - localStart));

          // Card rises from below, settles into stacked position with slight scale
          const enterY = scalePx((1 - easeOutCubic(t)) * 110);
          const stackOffset = scalePx(i * 10);
          const scale = 0.92 + 0.08 * easeOutCubic(t);
          const opacity = i === 0 ? 1 : clamp01(t * 1.45);
          const rotate = (i % 2 === 0 ? -1 : 1) * (1 - easeOutCubic(t)) * 2.5;

          card.style.opacity = opacity.toFixed(3);
          card.style.zIndex = String(i + 1);
          card.style.transform =
            `translate3d(${scalePx((i - 1.5) * 18)}px, ${enterY + stackOffset}px, 0) scale(${scale.toFixed(4)}) rotate(${rotate.toFixed(2)}deg)`;
        });
      }
    },

    /**
     * Preset 2: 3D circular ring driven by scroll
     */
    "3d-ring": {
      sectionHeightVh: 280,
      apply(cards, progress, isMobile) {
        if (isMobile) {
          applyMobileReveal(cards, progress);
          return;
        }
        const total = cards.length;
        const radius = scalePx(320);
        const baseAngle = progress * 360;

        cards.forEach((card, i) => {
          const angleDeg = baseAngle + (i * 360) / total;
          const rad = (angleDeg * Math.PI) / 180;
          const depth = Math.cos(rad); // -1 (back) to +1 (front)
          const opacity = 0.32 + 0.68 * ((depth + 1) / 2);
          const scale = 0.78 + 0.22 * ((depth + 1) / 2);

          card.style.opacity = opacity.toFixed(3);
          card.style.zIndex = String(Math.round((depth + 1) * 50));
          card.style.transform =
            `rotateY(${angleDeg.toFixed(2)}deg) translateZ(${radius}px) scale(${scale.toFixed(4)})`;
        });
      }
    },

    /**
     * Preset 3: Horizontal parallax track
     */
    "horizontal-parallax": {
      sectionHeightVh: 240,
      apply(cards, progress, isMobile) {
        if (isMobile) {
          applyMobileReveal(cards, progress);
          return;
        }
        const shiftX = scalePx((0.5 - progress) * 520);
        cards.forEach((card, i) => {
          const parallaxY = scalePx(Math.sin(progress * Math.PI + i * 0.9) * 24);
          const baseOffsetX = scalePx((i - 1.5) * 290);
          const scale = 0.94 + 0.06 * Math.cos((progress - i / 3) * Math.PI);

          card.style.opacity = "1";
          card.style.zIndex = String(i + 1);
          card.style.transform =
            `translate3d(${(shiftX + baseOffsetX).toFixed(1)}px, ${parallaxY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        });
      }
    }
  };

  function applyMobileReveal(cards, progress) {
    cards.forEach((card, i) => {
      const threshold = i * 0.18;
      const t = clamp01((progress - threshold) / 0.35);
      const y = (1 - easeOutCubic(t)) * 28;
      card.style.opacity = (0.25 + 0.75 * t).toFixed(3);
      card.style.zIndex = String(i + 1);
      card.style.transform =
        `translate3d(0, ${scalePx(y).toFixed(1)}px, 0) scale(${(0.96 + 0.04 * t).toFixed(4)})`;
    });
  }

  function clamp01(val) {
    return Math.max(0, Math.min(1, val));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /* ---- HERO ENTRANCE & IDLE INITIALIZER ---- */
  function initHero(heroSection) {
    if (!heroSection) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nameParts = heroSection.querySelectorAll(".hero-name-part");
    const portrait = heroSection.querySelector(".hero-portrait");

    if (reducedMotion) {
      nameParts.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      if (portrait) {
        portrait.style.opacity = "1";
        portrait.style.scale = "1";
      }
      return;
    }

    nameParts.forEach((el, idx) => {
      el.style.transitionDelay = `${idx * HERO_CONFIG.letterStaggerMs}ms`;
    });

    requestAnimationFrame(() => {
      heroSection.classList.add("is-revealed");
    });

    // Subtle idle micro-float after entrance finishes
    if (portrait) {
      const updateIdleAmplitude = () => {
        portrait.style.setProperty("--idle-amp", `${scalePx(HERO_CONFIG.idleAmplitudePx)}px`);
      };
      updateIdleAmplitude();
      window.addEventListener("resize", updateIdleAmplitude);
      portrait.style.setProperty("--idle-cycle", `${HERO_CONFIG.idleCycleMs}ms`);
      setTimeout(() => {
        portrait.classList.add("is-idle");
      }, HERO_CONFIG.entranceDurationMs + 150);
    }
  }

  /* ---- FOUR-IMAGE 3D CIRCULAR RING CONTROLLER (auto-cycles ALL gallery photos fast) ---- */
  const RING_CONFIG = {
    MIN_SLOTS: 8,   // 8 slots in the 3D cylinder
    GAP: 1.18,      // 1 = cards touch, >1 = wider ring
    AUTOPLAY: true,
    SPEED: 38,      // fast automatic rotation (degrees per second)
    DRAG: 0.32      // degrees per pixel dragged
  };

  function initFourImageScroll(sectionEl) {
    if (!sectionEl) return;
    const stage = sectionEl.querySelector("#four-stage");
    const track = sectionEl.querySelector("#four-ring-track");
    if (!stage || !track) return;

    const cards = Array.from(track.querySelectorAll(".four-card"));
    const cardImgs = cards.map((c) => c.querySelector("img"));
    const total = cards.length;
    if (!total) return;

    const data = window.PORTFOLIO_DATA || {};
    const fullPool = (window.GALLERY_MANIFEST && window.GALLERY_MANIFEST.length)
      ? window.GALLERY_MANIFEST.slice()
      : (data.gallery && data.gallery.items ? data.gallery.items.slice() : []);

    const slotLocked = new Array(total).fill(false);

    function nextRandomPhoto(cardIndex) {
      if (!fullPool.length) return null;
      const previousIndex = (cardIndex - 1 + total) % total;
      const nextIndex = (cardIndex + 1) % total;
      const blocked = new Set([
        cardImgs[cardIndex].getAttribute("src"),
        cardImgs[previousIndex].getAttribute("src"),
        cardImgs[nextIndex].getAttribute("src")
      ]);
      const available = fullPool.filter((item) => !blocked.has(item.src));
      const candidates = available.length
        ? available
        : fullPool.filter((item) => item.src !== cardImgs[cardIndex].getAttribute("src"));
      const pool = candidates.length ? candidates : fullPool;
      return pool[Math.floor(Math.random() * pool.length)] || null;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = 360 / total;
    let radius = scalePx(300);

    function layout() {
      const w = cards[0].offsetWidth || scalePx(220);
      radius = (w / 2) / Math.tan(Math.PI / total) * RING_CONFIG.GAP;
      cards.forEach((el, i) => {
        el.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
      });
    }
    layout();
    window.addEventListener("resize", layout);

    let rot = 0;
    let target = 0;
    let dragging = false;
    let didDrag = false;
    let hovering = false;
    let visible = true;
    let startX = 0;
    let startTarget = 0;
    let last = performance.now();

    function paint() {
      track.style.transform = `translateZ(${-radius}px) rotateY(${rot}deg)`;
      for (let i = 0; i < total; i++) {
        const a = ((i * step + rot) * Math.PI) / 180;
        const cosA = Math.cos(a);
        const depth = (cosA + 1) / 2;
        cards[i].style.opacity = (0.28 + 0.72 * depth).toFixed(3);

        // When a card passes behind the back of the ring, swap in the next random gallery photo
        if (cosA < -0.78 && !slotLocked[i]) {
          slotLocked[i] = true;
          const next = nextRandomPhoto(i);
          if (next && cardImgs[i]) {
            cardImgs[i].src = next.src;
            cardImgs[i].alt = next.alt;
          }
        } else if (cosA > -0.35 && slotLocked[i]) {
          slotLocked[i] = false;
        }
      }
    }

    function frame(now) {
      const dt = Math.max(0, now - last);
      last = now;
      if (RING_CONFIG.AUTOPLAY && !reduceMotion && !document.hidden) {
        target -= (RING_CONFIG.SPEED * dt) / 1000;
        rot = target;
      } else {
        const k = reduceMotion ? 1 : 1 - Math.exp(-dt / 120);
        rot += (target - rot) * k;
      }
      paint();
      requestAnimationFrame(frame);
    }

    document.addEventListener("visibilitychange", () => {
      last = performance.now();
    });

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      didDrag = false;
      startX = e.clientX;
      startTarget = target;
      stage.classList.add("is-dragging");
    });

    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      if (Math.abs(e.clientX - startX) > 6) {
        didDrag = true;
      }
      target = startTarget + (e.clientX - startX) * RING_CONFIG.DRAG;
    });

    function endDrag(e) {
      const wasClick = dragging && !didDrag;
      dragging = false;
      stage.classList.remove("is-dragging");
      if (wasClick && e && e.type === "pointerup") {
        window.location.href = stage.getAttribute("href") || "gallery.html";
      }
    }

    stage.addEventListener("click", (e) => {
      if (didDrag && e.detail > 0) {
        e.preventDefault();
      }
      didDrag = false;
    });

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    paint();
    requestAnimationFrame(frame);
  }

  return {
    HERO_CONFIG,
    PRESETS,
    initHero,
    initFourImageScroll
  };
})();
