/**
 * ============================================================================
 * GALLERY PAGE CONTROLLER (gallery.html)
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  let activeCategory = "All";

  /* Extract serial number from filenames like g1.jpg, g2.png, gallery-03.jpg */
  function extractSerial(src) {
    const filename = (src || "").split("/").pop() || "";
    const match = filename.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
  }

  /* Snap or describe image ratio (1:1, 4:5, 9:16, or natural ratio) */
  function detectAspectRatio(w, h) {
    if (!w || !h) return "4 / 5";
    const ratio = w / h;
    const presets = [
      { label: "1:1", value: 1 / 1, css: "1 / 1" },
      { label: "4:5", value: 4 / 5, css: "4 / 5" },
      { label: "9:16", value: 9 / 16, css: "9 / 16" }
    ];
    for (const p of presets) {
      if (Math.abs(ratio - p.value) <= 0.06) {
        return p.css;
      }
    }
    return `${w} / ${h}`;
  }

  function getSortedItems() {
    const source = (window.GALLERY_MANIFEST && window.GALLERY_MANIFEST.length)
      ? window.GALLERY_MANIFEST
      : data.gallery.items;

    return source
      .slice()
      .sort((a, b) => {
        const diff = extractSerial(a.src) - extractSerial(b.src);
        return diff !== 0 ? diff : a.src.localeCompare(b.src);
      });
  }

  function initChrome() {
    document.title = `Gallery — ${data.identity.pageTitle}`;
    const headerAvatar = document.getElementById("header-avatar");
    if (headerAvatar) {
      headerAvatar.src = data.header.photo;
      headerAvatar.alt = data.header.alt;
    }
    const headerName = document.getElementById("header-name");
    if (headerName) headerName.textContent = "HOME";

    const footerText = document.getElementById("footer-text");
    if (footerText) footerText.textContent = data.identity.footerText;

    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      function setOpen(open) {
        toggle.setAttribute("aria-expanded", String(open));
        drawer.hidden = !open;
        requestAnimationFrame(() => drawer.classList.toggle("is-open", open));
      }

      toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") !== "true";
        setOpen(open);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          toggle.focus();
        }
      });
    }
  }

  function renderFilters() {
    const container = document.getElementById("gallery-filters");
    if (!container) return;

    container.innerHTML = data.gallery.categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill${cat === activeCategory ? " is-active" : ""}"
          data-category="${cat}"
          aria-pressed="${cat === activeCategory}"
        >${cat}</button>
      `
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderFilters();
        renderMasonry();
      });
    });
  }

  function getColumnCount() {
    if (window.innerWidth <= 760) return 2;
    if (window.innerWidth <= 1100) return 3;
    return 4;
  }

  function renderMasonry() {
    const grid = document.getElementById("masonry-grid");
    if (!grid) return;

    const allItems = getSortedItems();
    const filtered = allItems
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => activeCategory === "All" || !item.category || item.category === activeCategory);

    const colCount = getColumnCount();
    const columns = Array.from({ length: colCount }, () => []);
    filtered.forEach((entry, i) => {
      columns[i % colCount].push(entry);
    });

    grid.innerHTML = columns
      .map(
        (colEntries) => `
        <div class="masonry-col">
          ${colEntries
            .map(
              ({ item, index }) => `
              <button
                type="button"
                class="masonry-tile"
                data-index="${index}"
                aria-label="View ${item.alt}"
              >
                <img
                  src="${item.src}"
                  alt="${item.alt}"
                  width="${item.width || 800}"
                  height="${item.height || 1000}"
                  loading="lazy"
                >
              </button>
            `
            )
            .join("")}
        </div>
      `
      )
      .join("");

    grid.querySelectorAll(".masonry-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const index = Number(tile.getAttribute("data-index"));
        onTileClick(index, allItems);
      });
    });
  }

  /**
   * ==========================================================================
   * FUTURE LIGHTBOX / POPUP HOOK
   * ==========================================================================
   * Each tile button passes its 0-based `index` into the sorted gallery list.
   * Replace or extend this function later to open an enlarged photo popup.
   */
  function onTileClick(index, items) {
    const selectedItem = items[index];
    if (!selectedItem) return;
    // Hook ready for future lightbox modal: selectedItem.src, selectedItem.alt
  }

  let lastColCount = getColumnCount();
  document.addEventListener("DOMContentLoaded", () => {
    initChrome();
    renderFilters();
    renderMasonry();
    window.addEventListener("resize", () => {
      const nextCols = getColumnCount();
      if (nextCols !== lastColCount) {
        lastColCount = nextCols;
        renderMasonry();
      }
    });
  });
})();
