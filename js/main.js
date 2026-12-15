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

  function populateGalleryPreview() {
    const grid = document.getElementById("four-gallery-grid");
    if (!grid) return;

    const items = (window.GALLERY_MANIFEST && window.GALLERY_MANIFEST.length)
      ? window.GALLERY_MANIFEST
      : (data.gallery && data.gallery.items ? data.gallery.items : []);

    items.slice(0, 4).forEach((item) => {
      const tile = document.createElement("span");
      tile.className = "four-gallery-tile";
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      img.width = item.width || 800;
      img.height = item.height || 1000;
      img.loading = "lazy";
      tile.appendChild(img);
      grid.appendChild(tile);
    });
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

  function initScrollReveals() {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const targets = document.querySelectorAll(".split-panel, .four-gallery-tile");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    targets.forEach((target, index) => {
      target.classList.add("scroll-reveal");
      target.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
      observer.observe(target);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    populateMetaAndChrome();
    populateHero();
    populateFourImages();
    populateGalleryPreview();
    populateSplit();
    initMobileMenu();
    initScrollReveals();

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
