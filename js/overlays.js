/**
 * ============================================================================
 * OVERLAY PANELS & BOOKING FORM CONTROLLER
 * ============================================================================
 */

window.PORTFOLIO_OVERLAYS = (function () {
  "use strict";

  /* Set to false to revert popups to flat instant transitions */
  const ENABLE_4D_OVERLAYS = true;

  let backdrop;
  let panel;
  let content;
  let closeBtn;
  let lastTrigger = null;
  let activeKey = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderSectionView(sectionData) {
    const bioHtml = sectionData.bio
      ? `<p class="section-view-bio">${escapeHtml(sectionData.bio)}</p>`
      : "";

    const rowsHtml = sectionData.rows
      .map((row) => {
        const valueHtml = row.href
          ? `<a href="${escapeHtml(row.href)}"${row.href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(row.value)}</a>`
          : escapeHtml(row.value);
        return `
          <div class="detail-row">
            <span class="detail-label">${escapeHtml(row.label)}</span>
            <span class="detail-value">${valueHtml}</span>
          </div>
        `;
      })
      .join("");

    return `
      <div class="section-view-grid">
        <div class="section-view-photo">
          <img src="${escapeHtml(sectionData.photo)}" alt="${escapeHtml(sectionData.alt)}" width="${sectionData.width}" height="${sectionData.height}">
        </div>
        <div>
          <h2 id="overlay-title" class="section-view-title">${escapeHtml(sectionData.title)}</h2>
          ${bioHtml}
          <div class="detail-rows">${rowsHtml}</div>
        </div>
      </div>
    `;
  }

  function renderBookingView(data) {
    const optionsHtml = data.booking.shootTypes
      .map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`)
      .join("");

    return `
      <div>
        <span class="section-kicker">BOOKING REQUEST</span>
        <h2 id="overlay-title" class="section-view-title">BOOK</h2>
        <p class="section-view-bio">Fill in your project details below. Submitting opens your email client with a pre-filled request.</p>

        <form id="booking-form" class="booking-form" novalidate>
          <div class="form-field">
            <label for="book-name">Your Name *</label>
            <input id="book-name" name="name" type="text" required autocomplete="name">
            <span class="form-error" id="err-name" aria-live="polite"></span>
          </div>

          <div class="form-field">
            <label for="book-email">Email Address *</label>
            <input id="book-email" name="email" type="email" required autocomplete="email">
            <span class="form-error" id="err-email" aria-live="polite"></span>
          </div>

          <div class="form-field">
            <label for="book-brand">Brand / Agency</label>
            <input id="book-brand" name="brand" type="text" autocomplete="organization">
          </div>

          <div class="form-field">
            <label for="book-type">Shoot Type *</label>
            <select id="book-type" name="shootType" required>${optionsHtml}</select>
          </div>

          <div class="form-field form-field--full">
            <label for="book-dates">Preferred Dates &amp; Location</label>
            <input id="book-dates" name="dates" type="text" placeholder="e.g., Mid-December · Mumbai">
          </div>

          <div class="form-field form-field--full">
            <label for="book-message">Project Brief *</label>
            <textarea id="book-message" name="message" required placeholder="Concept, deliverables, usage, and timeline..."></textarea>
            <span class="form-error" id="err-message" aria-live="polite"></span>
          </div>

          <div class="form-field form-field--full">
            <button type="submit" class="btn btn-primary">SEND BOOKING REQUEST</button>
          </div>

          <div id="booking-status" class="form-status" role="status" aria-live="polite" hidden></div>
        </form>
      </div>
    `;
  }

  function bindBookingForm(data) {
    const form = document.getElementById("booking-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("book-name");
      const emailInput = document.getElementById("book-email");
      const brandInput = document.getElementById("book-brand");
      const typeInput = document.getElementById("book-type");
      const datesInput = document.getElementById("book-dates");
      const msgInput = document.getElementById("book-message");

      const errName = document.getElementById("err-name");
      const errEmail = document.getElementById("err-email");
      const errMsg = document.getElementById("err-message");
      const statusEl = document.getElementById("booking-status");

      errName.textContent = "";
      errEmail.textContent = "";
      errMsg.textContent = "";
      statusEl.hidden = true;

      let valid = true;
      if (!nameInput.value.trim()) {
        errName.textContent = "Please enter your name.";
        valid = false;
      }
      const emailVal = emailInput.value.trim();
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        errEmail.textContent = "Please enter a valid email address.";
        valid = false;
      }
      if (!msgInput.value.trim()) {
        errMsg.textContent = "Please include a short project brief.";
        valid = false;
      }

      if (!valid) {
        const firstInvalid = form.querySelector(".form-error:not(:empty)");
        if (firstInvalid && firstInvalid.previousElementSibling) {
          firstInvalid.previousElementSibling.focus();
        }
        return;
      }

      const subject = encodeURIComponent(
        `Booking Inquiry: ${typeInput.value} — ${nameInput.value.trim()}`
      );
      const bodyLines = [
        `Name: ${nameInput.value.trim()}`,
        `Email: ${emailVal}`,
        `Brand / Agency: ${brandInput.value.trim() || "N/A"}`,
        `Shoot Type: ${typeInput.value}`,
        `Preferred Dates & Location: ${datesInput.value.trim() || "Flexible"}`,
        "",
        "Project Brief:",
        msgInput.value.trim()
      ];
      const mailtoUrl = `mailto:${data.booking.recipientEmail}?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      window.location.href = mailtoUrl;
      statusEl.textContent = data.booking.confirmationMessage;
      statusEl.hidden = false;
      form.reset();
    });
  }

  function updateTriggerExpanded(key, expanded) {
    document.querySelectorAll(`[data-overlay="${key}"]`).forEach((btn) => {
      btn.setAttribute("aria-expanded", String(expanded));
    });
  }

  function open(key, triggerEl) {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    if (key === "book") {
      if (data.booking && data.booking.formUrl) {
        window.location.href = data.booking.formUrl;
      }
      return;
    } else if (data.sections[key]) {
      content.innerHTML = renderSectionView(data.sections[key]);
    } else {
      return;
    }

    if (activeKey) updateTriggerExpanded(activeKey, false);
    activeKey = key;
    lastTrigger = triggerEl || document.activeElement;
    updateTriggerExpanded(key, true);

    backdrop.classList.toggle("is-4d", ENABLE_4D_OVERLAYS);
    backdrop.hidden = false;
    panel.scrollTop = 0;

    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      if (ENABLE_4D_OVERLAYS) {
        const items = content.querySelectorAll(".section-view-photo, .detail-row, .form-field");
        items.forEach((el, idx) => {
          el.style.transitionDelay = `${Math.min(idx * 55, 360)}ms`;
          requestAnimationFrame(() => el.classList.add("is-in"));
        });
      }
      closeBtn.focus();
    });
    document.body.style.overflow = "hidden";

    if (window.location.hash !== `#${key}`) {
      history.replaceState(null, "", `#${key}`);
    }
  }

  function close() {
    if (!activeKey) return;
    backdrop.classList.remove("is-open");
    updateTriggerExpanded(activeKey, false);
    activeKey = null;
    document.body.style.overflow = "";

    setTimeout(() => {
      if (!activeKey) backdrop.hidden = true;
    }, 220);

    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function trapFocus(e) {
    if (e.key !== "Tab" || !activeKey) return;
    const focusables = panel.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function init() {
    backdrop = document.getElementById("overlay-backdrop");
    panel = document.getElementById("overlay-panel");
    content = document.getElementById("overlay-content");
    closeBtn = document.getElementById("overlay-close");
    if (!backdrop || !panel || !content || !closeBtn) return;

    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    if (ENABLE_4D_OVERLAYS && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panel.addEventListener("mousemove", (e) => {
        if (!activeKey || window.innerWidth < 768) return;
        const rect = panel.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        panel.style.setProperty("--tilt-y", `${(nx * 3.5).toFixed(2)}deg`);
        panel.style.setProperty("--tilt-x", `${(-ny * 3.5).toFixed(2)}deg`);
      });
      panel.addEventListener("mouseleave", () => {
        panel.style.setProperty("--tilt-x", "0deg");
        panel.style.setProperty("--tilt-y", "0deg");
      });
      panel.addEventListener("scroll", () => {
        if (!activeKey) return;
        const maxScroll = Math.max(1, panel.scrollHeight - panel.clientHeight);
        const progress = panel.scrollTop / maxScroll;
        const rows = content.querySelectorAll(".detail-row, .form-field");
        rows.forEach((row, idx) => {
          const depth = Math.sin(progress * Math.PI + idx * 0.45) * 10;
          row.style.transform = `translate3d(0, 0, ${depth.toFixed(1)}px)`;
        });
      }, { passive: true });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeKey) close();
      trapFocus(e);
    });

    document.querySelectorAll("[data-overlay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        open(btn.getAttribute("data-overlay"), btn);
      });
    });

    const initialHash = window.location.hash.replace("#", "");
    if (["about", "measurements", "contact", "book"].includes(initialHash)) {
      open(initialHash, null);
    }
  }

  return { init, open, close };
})();
