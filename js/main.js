/**
 * WebXForYou — Core UI Controller
 * Handles mobile navigation drawer, active navigation state,
 * scroll reveal animations, and the shared accessible pop-up modal.
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ========================================================================
     1. Active Navigation Link Highlighting
     ======================================================================== */
  function initActiveNav() {
    const currentPage = document.body.dataset.page || "home";
    const navLinks = document.querySelectorAll("[data-nav-page]");

    navLinks.forEach((link) => {
      const isMatch = link.dataset.navPage === currentPage;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /* ========================================================================
     2. Mobile Navigation Drawer
     ======================================================================== */
  function initMobileNav() {
    const toggleBtn = document.getElementById("nav-toggle");
    const drawer = document.getElementById("nav-drawer");
    if (!toggleBtn || !drawer) return;

    function setDrawerState(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      document.body.classList.toggle("nav-open", open);
      document.querySelectorAll("main, .site-footer").forEach((el) => {
        el.inert = open;
      });
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.contains("is-open");
      setDrawerState(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && drawer.classList.contains("is-open")) {
        setDrawerState(false);
      }
    });
  }

  /* ========================================================================
     3. Scroll Reveal Observer
     ======================================================================== */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (!revealEls.length) return;

    // Once revealed, drop the reveal attributes so each component's own
    // hover transforms and transitions work again.
    function finishReveal(el) {
      el.removeAttribute("data-reveal");
      el.removeAttribute("data-reveal-delay");
    }

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      revealEls.forEach(finishReveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
            window.setTimeout(() => finishReveal(entry.target), 1100);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     4. Accessible Pop-Up Modal Controller (window.WebXModal)
     ======================================================================== */
  function initModalSystem() {
    const modal = document.getElementById("site-modal");
    if (!modal) return;

    const dialog = modal.querySelector(".modal-dialog");
    const eyebrowEl = document.getElementById("modal-eyebrow");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const footerEl = document.getElementById("modal-footer");

    let lastFocusedElement = null;

    function getFocusableElements() {
      return Array.from(
        modal.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("hidden") && el.getClientRects().length > 0);
    }

    function openModal(options) {
      const {
        eyebrow = "Details",
        eyebrowTone = "lime",
        title = "",
        bodyHtml = "",
        footerHtml = ""
      } = options || {};

      lastFocusedElement = document.activeElement;

      if (eyebrowEl) {
        eyebrowEl.textContent = eyebrow;
        eyebrowEl.className = eyebrowTone === "amber" ? "eyebrow eyebrow--amber" : "eyebrow";
      }
      if (titleEl) titleEl.textContent = title;
      if (bodyEl) bodyEl.innerHTML = bodyHtml;
      if (footerEl) {
        footerEl.innerHTML = footerHtml;
        footerEl.hidden = !footerHtml;
      }

      modal.classList.add("is-open");
      if (dialog) dialog.scrollTop = 0;
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");

      // Focus close button or dialog smoothly after state update
      window.requestAnimationFrame(() => {
        const closeBtn = modal.querySelector(".modal-close");
        if (closeBtn) {
          closeBtn.focus();
        } else if (dialog) {
          dialog.focus();
        }
      });
    }

    function closeModal() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }

    // Event delegation handles both static and dynamically injected [data-modal-close] controls
    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-modal-close]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusables = getFocusableElements();
        if (!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.WebXModal = {
      open: openModal,
      close: closeModal
    };
  }

  /* ========================================================================
     5. Footer Year Helper
     ======================================================================== */
  function initFooterYear() {
    const yearEls = document.querySelectorAll("[data-year]");
    const currentYear = String(new Date().getFullYear());
    yearEls.forEach((el) => {
      el.textContent = currentYear;
    });
  }

  /* ========================================================================
     6. Scroll Progress, Header Shadow & Back-to-Top
     ======================================================================== */
  function initScrollEffects() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const progress = document.createElement("span");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    header.appendChild(progress);

    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.textContent = "↑";
    document.body.appendChild(topBtn);
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
      const brand = header.querySelector(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });

    let ticking = false;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      topBtn.classList.toggle("is-visible", window.scrollY > 600);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initScrollEffects();
    initActiveNav();
    initMobileNav();
    initScrollReveal();
    initModalSystem();
    initFooterYear();
  });
})();
