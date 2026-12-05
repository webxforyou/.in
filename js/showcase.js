/**
 * WebXForYou — Interactive Showcase, 3D Flip Cards, Category Filtering & Detail Modals
 * Powers index.html, work.html, and process.html interactive elements.
 */

(function () {
  "use strict";

  /* ========================================================================
     Structured Data: Hero Tabs, Capabilities, Sample Concepts, and Plans
     ======================================================================== */
  const HERO_PREVIEWS = {
    retail: {
      badge: "Sample Concept · Retail & Boutique",
      title: "Interactive Lookbooks & Storefronts",
      desc: "Tactile 3D product cards, quick-inspect modals, and responsive mobile drawers crafted to guide shoppers to direct inquiries.",
      chips: ["3D Product Cards", "Quick-View Modal", "Direct Email & Social Inquiry"],
      metric: "Handover Ready · Vanilla Speed"
    },
    services: {
      badge: "Sample Concept · Local Services",
      title: "High-Trust Service & Quote Pages",
      desc: "Clear service tiers, hours clarity, and frictionless inquiry flows built for real local businesses.",
      chips: ["Pre-Filled Quote Flow", "Clear Service Tiers", "Fast Local SEO Markup"],
      metric: "Zero Bloat · Instant Load"
    },
    interactive: {
      badge: "Motion System · 60fps UI",
      title: "Smooth Motion Without Screen Clutter",
      desc: "GPU-friendly transform and opacity animations with full reduced-motion accessibility built into every page.",
      chips: ["3D Flip Cards", "Scroll Reveal", "Accessible Pop-Up Modals"],
      metric: "Transform & Opacity Only"
    }
  };

  const CAPABILITIES = {
    "custom-websites": {
      eyebrow: "Capability 01 · Custom Builds",
      eyebrowTone: "lime",
      title: "Custom Business Websites",
      summary:
        "Tailored multi-page websites built cleanly from scratch around your brand voice, customers, and conversion goals—never bloated cookie-cutter templates.",
      deliverables: [
        "Custom visual architecture in charcoal, bold accents, or your brand palette",
        "Responsive desktop, tablet, and mobile layouts tested across screen sizes",
        "Semantic HTML5 structure with clean metadata and fast asset loading",
        "Contact & inquiry workflows wired directly to your inbox (webxforyou.in@gmail.com) and social channels"
      ],
      motionSpec: "Smooth scroll reveals, subtle card elevation, and accessible focus states.",
      timeline: "Typical launch: 7–14 days",
      ctaType: "Custom Business Website"
    },
    "interactive-storefronts": {
      eyebrow: "Capability 02 · Retail & Boutiques",
      eyebrowTone: "amber",
      title: "Interactive Storefronts",
      summary:
        "Showroom-grade product showcases with interactive category filters, 3D flip cards for specs/variants, and pop-up quick-view modals.",
      deliverables: [
        "Filterable catalog grids with smooth animated state transitions",
        "3D flip cards revealing sizing, care notes, or pricing tiers on tap",
        "Pop-up quick-view preview modals with direct inquiry and email/DM actions",
        "Clean source structure ready to link out to your preferred checkout or inquiry channels"
      ],
      motionSpec: "3D perspective flips + gentle vertical float accents on featured drops.",
      timeline: "Typical launch: 10–18 days",
      ctaType: "Retail / Boutique Storefront"
    },
    "smooth-motion": {
      eyebrow: "Capability 03 · High-Craft Motion",
      eyebrowTone: "lime",
      title: "Smooth Motion & UI",
      summary:
        "Energetic, purposeful micro-interactions using GPU-accelerated transform and opacity properties—smooth on phones and laptops alike.",
      deliverables: [
        "Interactive 3D flip cards accessible via click, tap, and keyboard",
        "Focus-managed pop-up modals that close with Escape, over a soft backdrop blur",
        "IntersectionObserver scroll reveals and gentle floating UI highlights",
        "Built-in @media (prefers-reduced-motion: reduce) fallback for accessibility"
      ],
      motionSpec: "No glitch effects or visual clutter, just crisp, consistent easing.",
      timeline: "Included in every WebXForYou build",
      ctaType: "Interactive UI / Portfolio"
    },
    "easy-handover": {
      eyebrow: "Capability 04 · Ownership & Care",
      eyebrowTone: "amber",
      title: "Easy Updates & Handover",
      summary:
        "Zero vendor lock-in. Choose hands-off managed hosting and monthly updates, or take 100% ownership of clean, documented source files.",
      deliverables: [
        "Clean, modular HTML/CSS/JS folders any developer can read in minutes",
        "Optional managed updates for new promos, prices, and seasonal drops",
        "Optional transfer of source files, domain, and hosting, with a walkthrough guide",
        "Clear documentation of all editable sections and contact links"
      ],
      motionSpec: "A lightweight vanilla stack means minimal maintenance and no plugins to break.",
      timeline: "Flexible post-launch support",
      ctaType: ""
    }
  };

  const SAMPLES = {
    "verve-loom-boutique": {
      eyebrow: "Retail & Boutique Concept",
      eyebrowTone: "amber",
      title: "Verve & Loom — Apparel Boutique Showcase",
      categoryLabel: "Retail / Boutique Storefront",
      statusNote: "Sample Concept / Placeholder — Ready to swap in live client domain and product photos.",
      overview:
        "Designed for an independent fashion & lifestyle boutique. Highlights seasonal drops using a floating hero lookbook card, filterable collections, and quick-inspect pop-up modals.",
      highlights: [
        "Category filter bar (All, Collections, Featured) with smooth grid transitions",
        "3D flip cards showing fabric composition, fit notes, and pricing on tap",
        "Pop-up Quick-Inspect modal with direct email & inquiry brief CTA",
        "Mobile thumb-friendly navigation drawer and instant social links"
      ],
      stackNote: "Vanilla HTML5 · CSS3 3D Transforms · Zero-dependency JS"
    },
    "pulsegrid-detailing": {
      eyebrow: "Local Services Concept",
      eyebrowTone: "lime",
      title: "PulseGrid Auto Spa & Detailing",
      categoryLabel: "Local Service Website",
      statusNote: "Sample Concept / Placeholder — Example layout for local automotive or home service studios.",
      overview:
        "Built to turn local search visitors into qualified quote requests. Uses bold charcoal-and-lime contrast to separate detailing packages, service notes, and direct inquiry routing.",
      highlights: [
        "Interactive package comparison cards with flip-for-checklist details",
        "Service selector pre-filled straight into the contact & quote form",
        "Clear turnaround time, warranty, and shop hours badges",
        "Fast single-tap email and social inquiry integration"
      ],
      stackNote: "Responsive Grid · Form Validation · Accessible Modal"
    },
    "kinetix-physio": {
      eyebrow: "Local Services Concept",
      eyebrowTone: "lime",
      title: "Kinetix Physio & Recovery Clinic",
      categoryLabel: "Local Service Website",
      statusNote: "Sample Concept / Placeholder — Ideal for clinics, wellness studios, and fitness coaches.",
      overview:
        "A calm yet energetic clinical layout pairing trust-building practitioner bios with interactive treatment cards and a clear first-visit walkthrough.",
      highlights: [
        "Treatment cards that flip to show session length, focus areas, and prep tips",
        "Step-by-step 'What to Expect' workflow for first-time visitors",
        "High-contrast typography for effortless readability on all devices",
        "Quick-inspect modal and formatted email inquiry brief generator"
      ],
      stackNote: "Accessible ARIA Controls · Reduced-Motion Compliant"
    },
    "roastcraft-configurator": {
      eyebrow: "Interactive UI Concept",
      eyebrowTone: "amber",
      title: "RoastCraft Specialty Roastery Hub",
      categoryLabel: "Interactive UI / Portfolio",
      statusNote: "Sample Concept / Placeholder — Demonstrates interactive flavor & roast showcase UI for artisan brands.",
      overview:
        "An interactive product discovery experience for a specialty coffee roaster, letting visitors inspect roast profiles, brew ratios, and wholesale inquiry options in pop-up modals.",
      highlights: [
        "Interactive roast & origin filter tags with animated card reveal",
        "Flip cards showing tasting notes on front and brew recipe ratios on back",
        "Wholesale vs. retail inquiry pathway pre-filled into the contact form",
        "Lightweight CSS animations running smoothly on mobile connections"
      ],
      stackNote: "Interactive Filtering · Custom Data-Driven Modals"
    },
    "novastay-venues": {
      eyebrow: "Retail & Boutique Concept",
      eyebrowTone: "amber",
      title: "NovaStay Curated Stays & Retreats",
      categoryLabel: "Retail / Boutique Storefront",
      statusNote: "Sample Concept / Placeholder — Built for boutique stays, studios, and venue showcases.",
      overview:
        "Showcases curated spaces with crisp architectural cards, interactive amenity breakdowns, and a pop-up space highlight modal leading straight to inquiry.",
      highlights: [
        "Property highlight cards with floating space-type badges",
        "Pop-up venue breakdown modal with capacity, amenities, and starting rates",
        "Direct pre-filled inquiry handoff to email (webxforyou.in@gmail.com) or social DM",
        "Clean multi-page flow separating showcase gallery from inquiry form"
      ],
      stackNote: "Multi-Page Architecture · GPU Transform Motion"
    },
    "lumen-studio-ui": {
      eyebrow: "Interactive UI Concept",
      eyebrowTone: "lime",
      title: "Lumen Architecture & Creative Studio",
      categoryLabel: "Interactive UI / Portfolio",
      statusNote: "Sample Concept / Placeholder — Showcase pattern for studios, architects, and creators.",
      overview:
        "A high-contrast editorial portfolio combining 3D capability cards, smooth scroll reveals, and detailed case-study preview modals without heavy JS libraries.",
      highlights: [
        "3D perspective capability cards with click, tap, and keyboard support",
        "Deep charcoal surfaces letting project visuals and accents pop",
        "Modal case-study reader that keeps users in context without extra page loads",
        "Full source handover structure ready for effortless future case studies"
      ],
      stackNote: "Semantic HTML5 · Custom Properties · Clean Modular JS"
    }
  };

  const TIERS = {
    "launchpad": {
      eyebrow: "Tier 01 · Starter Launch",
      eyebrowTone: "amber",
      title: "Launchpad Starter Site",
      summary:
        "Ideal for solo founders, local clinics, or new storefronts needing a sharp, trustworthy online presence quickly.",
      includes: [
        "Custom high-impact landing page or 2-page core site",
        "Mobile-first responsive layout + sticky navigation",
        "1 interactive motion showcase (3D flip cards or modal preview)",
        "Validated contact/inquiry form wired to email + social links",
        "Choice of Full Owner Handover or Managed Care"
      ],
      ctaPlan: "Launchpad Starter Site"
    },
    "growth": {
      eyebrow: "Tier 02 · Most Popular",
      eyebrowTone: "lime",
      title: "Growth Multi-Page Agency Build",
      summary:
        "A complete custom website of four or more pages with interactive work filtering, 3D flip cards, and pop-up detail modals.",
      includes: [
        "4 custom pages (Home, Work/Catalog, Process/About, Contact)",
        "Category filtering system + pop-up sample/product modals",
        "Custom 3D perspective flip cards + gentle floating hero accents",
        "Pre-filled inquiry routing from work cards straight to Contact",
        "Performance tuning, semantic SEO tags, and a handover walkthrough"
      ],
      ctaPlan: "Growth Multi-Page Build"
    },
    "interactive-storefront": {
      eyebrow: "Tier 03 · Custom Showcase",
      eyebrowTone: "amber",
      title: "Interactive Storefront & Custom UI",
      summary:
        "Built for boutiques, hospitality, and brands wanting rich interactive showcases, custom UI states, and flexible update workflows.",
      includes: [
        "Custom multi-page architecture + bespoke interactive UI modules",
        "Rich product/service quick-view modals and variant flip cards",
        "Tailored brand motion system with reduced-motion accessibility",
        "Clean structure ready to link out to external order or inquiry links",
        "Priority launch support + full documentation & source ownership"
      ],
      ctaPlan: "Interactive Storefront"
    }
  };

  /* ========================================================================
     1. Hero Interactive Tab Switcher (index.html)
     ======================================================================== */
  function initHeroShowcaseTabs() {
    const tabBtns = document.querySelectorAll("[data-hero-tab]");
    if (!tabBtns.length) return;

    const badgeEl = document.getElementById("hero-preview-badge");
    const titleEl = document.getElementById("hero-preview-title");
    const descEl = document.getElementById("hero-preview-desc");
    const chipsEl = document.getElementById("hero-preview-chips");
    const metricEl = document.getElementById("hero-preview-metric");

    const tabs = Array.from(tabBtns);
    tabs.forEach((tab, index) => {
      tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;
      tab.addEventListener("keydown", (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const next = tabs[(index + step + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
    });

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.heroTab;
        const data = HERO_PREVIEWS[key];
        if (!data) return;

        tabBtns.forEach((tab) => {
          const active = tab === btn;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-selected", String(active));
          tab.tabIndex = active ? 0 : -1;
        });

        if (badgeEl) badgeEl.textContent = data.badge;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.desc;
        if (metricEl) metricEl.textContent = data.metric;
        if (chipsEl) {
          chipsEl.innerHTML = data.chips
            .map((chip, idx) => `<span class="chip ${idx === 0 ? "chip--lime" : ""}">${chip}</span>`)
            .join("");
        }
      });
    });
  }

  /* ========================================================================
     2. Accessible 3D Flip Cards (Click / Tap / Keyboard)
     ======================================================================== */
  function initFlipCards() {
    const flipCards = document.querySelectorAll("[data-flip-card]");
    if (!flipCards.length) return;

    function syncCardFaces(card, isFlipped) {
      const frontFace = card.querySelector(".flip-face--front");
      const backFace = card.querySelector(".flip-face--back");
      // "inert" removes the hidden face from tab order and screen readers
      if (frontFace) frontFace.inert = isFlipped;
      if (backFace) backFace.inert = !isFlipped;
    }

    function toggleCard(card) {
      const hadFocus = card.contains(document.activeElement);
      const nextState = !card.classList.contains("is-flipped");
      card.classList.toggle("is-flipped", nextState);
      syncCardFaces(card, nextState);

      // Keep keyboard users on the visible face
      if (hadFocus) {
        const face = card.querySelector(nextState ? ".flip-face--back" : ".flip-face--front");
        const target = face && face.querySelector("[data-flip-btn]");
        if (target) target.focus({ preventScroll: true });
      }
    }

    flipCards.forEach((card) => {
      syncCardFaces(card, card.classList.contains("is-flipped"));

      card.addEventListener("click", (event) => {
        // Ignore clicks on inspect buttons or anchor links inside the card
        if (event.target.closest("a, [data-inspect-capability], [data-inspect-tier]")) {
          return;
        }
        toggleCard(card);
      });
    });
  }

  /* ========================================================================
     3. Capability Inspection Modals (index.html)
     ======================================================================== */
  function initCapabilityModals() {
    const inspectBtns = document.querySelectorAll("[data-inspect-capability]");
    if (!inspectBtns.length) return;

    inspectBtns.forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const key = btn.dataset.inspectCapability;
        const item = CAPABILITIES[key];
        if (!item || !window.WebXModal) return;

        const deliverablesHtml = item.deliverables
          .map(
            (line) =>
              `<li><span class="check-icon" aria-hidden="true">✓</span><span>${line}</span></li>`
          )
          .join("");

        const bodyHtml = `
          <p class="card-text">${item.summary}</p>
          <div>
            <h4 style="margin-bottom:10px; font-size:1rem;">What You Get</h4>
            <ul class="check-list">${deliverablesHtml}</ul>
          </div>
          <div class="sample-note">
            <strong>Motion &amp; Timing:</strong> ${item.motionSpec} · <strong>${item.timeline}</strong>
          </div>
        `;

        const targetUrl = item.ctaType
          ? `contact.html?type=${encodeURIComponent(item.ctaType)}`
          : "contact.html";
        const footerHtml = `
          <button type="button" class="btn btn--ghost btn--sm" data-modal-close>Close</button>
          <a href="${targetUrl}" class="btn btn--primary btn--sm">Request This Build →</a>
        `;

        window.WebXModal.open({
          eyebrow: item.eyebrow,
          eyebrowTone: item.eyebrowTone,
          title: item.title,
          bodyHtml,
          footerHtml
        });
      });
    });
  }

  /* ========================================================================
     4. Work Page Category Filtering & Sample Pop-Up Modal (work.html)
     ======================================================================== */
  function initWorkFiltering() {
    const filterBtns = document.querySelectorAll("[data-filter-btn]");
    const sampleCards = Array.from(document.querySelectorAll("[data-sample-card]"));
    const countEl = document.getElementById("work-count");
    if (!filterBtns.length || !sampleCards.length) return;

    function applyFilter(category, animate) {
      let visibleCount = 0;

      filterBtns.forEach((btn) => {
        const active = btn.dataset.filterBtn === category;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      sampleCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        if (matches) {
          visibleCount += 1;
          card.classList.remove("is-hidden", "is-filtering-out");
          card.classList.remove("is-filtering-in");
          if (animate) {
            void card.offsetWidth; // Reflow so re-entry animation plays cleanly
            card.classList.add("is-filtering-in");
          }
        } else {
          card.classList.add("is-hidden");
          card.classList.remove("is-filtering-in");
        }
      });

      if (countEl) {
        const label = visibleCount === 1 ? "concept" : "concepts";
        countEl.textContent = `Showing ${visibleCount} ${label}`;
      }
    }

    // Clear the animation class afterwards so the card hover lift keeps working
    sampleCards.forEach((card) => {
      card.addEventListener("animationend", () => card.classList.remove("is-filtering-in"));
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.dataset.filterBtn, true);
      });
    });

    // Support URL query ?category=retail|services|interactive
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    if (initialCategory && ["all", "retail", "services", "interactive"].includes(initialCategory)) {
      applyFilter(initialCategory, false);
    } else {
      applyFilter("all", false);
    }
  }

  function initSamplePreviewModals() {
    const previewBtns = document.querySelectorAll("[data-preview-sample]");
    if (!previewBtns.length) return;

    previewBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const sampleId = btn.dataset.previewSample;
        const sample = SAMPLES[sampleId];
        if (!sample || !window.WebXModal) return;

        const highlightsHtml = sample.highlights
          .map(
            (item) =>
              `<li><span class="check-icon" aria-hidden="true">✓</span><span>${item}</span></li>`
          )
          .join("");

        const bodyHtml = `
          <div class="sample-note" style="border-color: var(--accent-amber-border); color: var(--accent-amber-bright);">
            ${sample.statusNote}
          </div>
          <p class="card-text">${sample.overview}</p>
          <div>
            <h4 style="margin-bottom:10px; font-size:1rem;">Interactive &amp; Layout Highlights</h4>
            <ul class="check-list">${highlightsHtml}</ul>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <span class="chip chip--lime">${sample.categoryLabel}</span>
            <span class="chip">${sample.stackNote}</span>
          </div>
        `;

        const inquireUrl = `contact.html?sample=${encodeURIComponent(sample.title)}&type=${encodeURIComponent(sample.categoryLabel)}`;
        const footerHtml = `
          <button type="button" class="btn btn--ghost btn--sm" data-modal-close>Close Preview</button>
          <a href="${inquireUrl}" class="btn btn--primary btn--sm">Inquire About a Similar Site →</a>
        `;

        window.WebXModal.open({
          eyebrow: sample.eyebrow,
          eyebrowTone: sample.eyebrowTone,
          title: sample.title,
          bodyHtml,
          footerHtml
        });
      });
    });
  }

  /* ========================================================================
     5. Process Tier Inspection Modals (process.html)
     ======================================================================== */
  function initTierModals() {
    const tierBtns = document.querySelectorAll("[data-inspect-tier]");
    if (!tierBtns.length) return;

    tierBtns.forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const key = btn.dataset.inspectTier;
        const tier = TIERS[key];
        if (!tier || !window.WebXModal) return;

        const listHtml = tier.includes
          .map(
            (line) =>
              `<li><span class="check-icon" aria-hidden="true">✓</span><span>${line}</span></li>`
          )
          .join("");

        const bodyHtml = `
          <p class="card-text">${tier.summary}</p>
          <div>
            <h4 style="margin-bottom:10px; font-size:1rem;">Included in This Tier</h4>
            <ul class="check-list">${listHtml}</ul>
          </div>
        `;

        const targetUrl = `contact.html?plan=${encodeURIComponent(tier.ctaPlan)}`;
        const footerHtml = `
          <button type="button" class="btn btn--ghost btn--sm" data-modal-close>Close</button>
          <a href="${targetUrl}" class="btn btn--primary btn--sm">Start With This Plan →</a>
        `;

        window.WebXModal.open({
          eyebrow: tier.eyebrow,
          eyebrowTone: tier.eyebrowTone,
          title: tier.title,
          bodyHtml,
          footerHtml
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroShowcaseTabs();
    initFlipCards();
    initCapabilityModals();
    initWorkFiltering();
    initSamplePreviewModals();
    initTierModals();
  });
})();
