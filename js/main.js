/**
 * ============================================================================
 * MAIN PAGE HYDRATION & INITIALIZATION (index.html)
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function populateMetaAndChrome() {
    document.title = data.identity.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", data.identity.metaDescription);

    const headerAvatar = document.getElementById("header-avatar");
    if (headerAvatar) {
      headerAvatar.src = data.header.photo;
      headerAvatar.alt = data.header.alt;
    }

    const headerName = document.getElementById("header-name");
    if (headerName) headerName.textContent = "HOME";

    const bgImg = document.getElementById("fixed-bg-img");
    if (bgImg) bgImg.src = data.background.photo;

    const footerText = document.getElementById("footer-text");
    if (footerText) footerText.textContent = data.identity.footerText;
  }

  function populateHero() {
    const taglineEl = document.getElementById("hero-tagline");
    if (taglineEl) taglineEl.textContent = data.identity.tagline;

    const portraitEl = document.getElementById("hero-portrait");
    if (portraitEl) {
      portraitEl.src = data.hero.photo;
      portraitEl.alt = data.hero.alt;
      portraitEl.width = data.hero.width;
      portraitEl.height = data.hero.height;
    }

    const nameContainer = document.getElementById("hero-name");
    if (nameContainer) nameContainer.setAttribute("aria-label", data.identity.name);
  }

  function getRandomGalleryFour() {
    const manifestPool = (window.GALLERY_MANIFEST && window.GALLERY_MANIFEST.length >= 4)
      ? window.GALLERY_MANIFEST
      : null;
    const pool = manifestPool
      ? manifestPool.slice()
      : (data.gallery && data.gallery.items && data.gallery.items.length >= 4)
        ? data.gallery.items.slice()
        : data.fourImages.slice();

    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return pool.slice(0, 4);
  }

  function populateFourImages() {
    const stage = document.getElementById("four-stage");
    if (!stage) return;

    const pool = (window.GALLERY_MANIFEST && window.GALLERY_MANIFEST.length)
      ? window.GALLERY_MANIFEST.slice()
      : (data.gallery && data.gallery.items ? data.gallery.items.slice() : data.fourImages.slice());

    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }

    const slots = 8;
    const cardsHtml = [];
    for (let i = 0; i < slots; i++) {
      const item = pool[i % pool.length];
      cardsHtml.push(`
        <figure class="four-card">
          <img src="${item.src}" alt="${item.alt}" width="${item.width}" height="${item.height}">
        </figure>
      `);
    }

    stage.innerHTML = `<div id="four-ring-track" class="four-ring-track">${cardsHtml.join("")}</div>`;
  }

  function populateSplit() {
    const s = data.split;
    const bookImg = document.getElementById("split-book-img");
    if (bookImg) {
      bookImg.src = s.bookPhoto;
      bookImg.alt = s.bookAlt;
      bookImg.width = s.bookWidth;
      bookImg.height = s.bookHeight;
    }

    const mapText = {
      "split-book-eyebrow": s.bookEyebrow,
      "split-book-title": s.bookTitle,
      "split-book-copy": s.bookCopy,
      "split-book-btn": s.bookButton,
      "split-gallery-eyebrow": s.galleryEyebrow,
      "split-gallery-title": s.galleryTitle,
      "split-gallery-copy": s.galleryCopy,
      "split-gallery-btn": s.galleryButton,
      "split-photographer-eyebrow": s.photographerEyebrow,
      "split-photographer-title": s.photographerTitle,
      "split-photographer-email": s.photographerEmail
    };

    const photoImg = document.getElementById("split-photographer-img");
    if (photoImg && s.photographerPhoto) {
      photoImg.src = s.photographerPhoto;
      photoImg.alt = s.photographerAlt || "Photographer portrait";
    }
    const photoLink = document.getElementById("split-photographer-email");
    if (photoLink && s.photographerEmail) {
      photoLink.href = `mailto:${s.photographerEmail}`;
    }
    const photoBtn = document.getElementById("split-photographer-btn");
    if (photoBtn && s.photographerEmail) {
      photoBtn.href = `mailto:${s.photographerEmail}`;
    }

    Object.entries(mapText).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });

    document.querySelectorAll(".booking-form-link, #split-book-btn").forEach((link) => {
      link.href = data.booking.formUrl;
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
      requestAnimationFrame(() => {
        drawer.classList.toggle("is-open", open);
      });
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("[data-overlay], a").forEach((item) => {
      item.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initGalleryArrow() {
    const svg = document.querySelector(".four-gallery-route");
    const guide = svg && svg.querySelector(".four-gallery-route-guide");
    const thread = svg && svg.querySelector(".four-gallery-route-thread");
    if (!svg || !guide || !thread || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const duration = 3000;
    let cycleStart = performance.now();
    let pathLength = 0;

    function chooseRoute() {
      const firstControlX = 30 + Math.random() * 120;
      const secondControlX = 850 + Math.random() * 120;
      const firstControlY = 450 + Math.random() * 50;
      const secondControlY = 450 + Math.random() * 50;
      const route = `M 24 18 C ${firstControlX} ${firstControlY} ${secondControlX} ${secondControlY} 976 18`;

      guide.setAttribute("d", route);
      thread.setAttribute("d", "M 24 18");
      pathLength = guide.getTotalLength();
    }

    function animate(now) {
      if (document.hidden) {
        cycleStart = now;
        requestAnimationFrame(animate);
        return;
      }

      if (now - cycleStart >= duration) {
        cycleStart = now;
        chooseRoute();
      }

      const progress = Math.min((now - cycleStart) / duration, 1);
      const distance = pathLength * progress;

      let trail = "M 24 18";
      const segments = Math.max(1, Math.ceil(progress * 48));
      for (let i = 1; i <= segments; i++) {
        const trailPoint = guide.getPointAtLength(distance * (i / segments));
        trail += ` L ${trailPoint.x} ${trailPoint.y}`;
      }
      thread.setAttribute("d", trail);
      requestAnimationFrame(animate);
    }

    chooseRoute();
    requestAnimationFrame(animate);
  }

  document.addEventListener("DOMContentLoaded", () => {
    populateMetaAndChrome();
    populateHero();
    populateFourImages();
    populateSplit();
    initMobileMenu();
    initGalleryArrow();

    if (window.PORTFOLIO_OVERLAYS) {
      window.PORTFOLIO_OVERLAYS.init();
    }
    if (window.PORTFOLIO_ANIMATIONS) {
      window.PORTFOLIO_ANIMATIONS.initHero(document.getElementById("hero-section"));
      window.PORTFOLIO_ANIMATIONS.initFourImageScroll(
        document.getElementById("four-section"),
        data.activePreset
      );
    }
  });
})();
