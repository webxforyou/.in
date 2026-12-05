/**
 * WebXForYou — Project Inquiry Form Validation, Summary & Modal Confirmation
 * Powers contact.html.
 */

(function () {
  "use strict";

  const AGENCY_EMAIL = "webxforyou.in@gmail.com";

  const BRIEF_STARTERS = {
    "local-business": {
      websiteType: "Local Service Website",
      text: "We need a clean website for our local business showing our core services, hours/location clarity, and a fast quote inquiry flow."
    },
    "boutique-catalog": {
      websiteType: "Retail / Boutique Storefront",
      text: "We want an interactive catalog / boutique storefront with category filters, 3D product flip cards, and quick-inspect pop-up modals."
    },
    "redesign-updates": {
      websiteType: "Full Site Redesign",
      text: "We are refreshing an existing site with modern charcoal/bold styling, smoother mobile motion, and clear handover or managed update options."
    }
  };

  function initContactForm() {
    const form = document.getElementById("project-form");
    if (!form) return;

    const nameInput = document.getElementById("field-name");
    const businessInput = document.getElementById("field-business");
    const emailInput = document.getElementById("field-email");
    const typeSelect = document.getElementById("field-type");
    const messageInput = document.getElementById("field-message");
    const featureCheckboxes = form.querySelectorAll('input[name="features"]');
    const starterBtns = form.querySelectorAll("[data-brief-starter]");
    const starterStatusEl = document.getElementById("starter-status");

    const errorEls = {
      name: document.getElementById("error-name"),
      business: document.getElementById("error-business"),
      email: document.getElementById("error-email"),
      type: document.getElementById("error-type"),
      message: document.getElementById("error-message")
    };

    /* --------------------------------------------------------------------
       Feature Checkbox Visual State Sync (Fallback for browsers without :has)
       -------------------------------------------------------------------- */
    featureCheckboxes.forEach((cb) => {
      const label = cb.closest(".feature-check");
      if (!label) return;
      const syncChecked = () => label.classList.toggle("is-checked", cb.checked);
      syncChecked();
      cb.addEventListener("change", syncChecked);
    });

    /* --------------------------------------------------------------------
       Quick Brief Starter Buttons (Never overwrite existing custom text)
       -------------------------------------------------------------------- */
    const starterTexts = Object.values(BRIEF_STARTERS).map((item) => item.text);

    let autoSelectedType = "";

    starterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.briefStarter;
        const starter = BRIEF_STARTERS[key];
        if (!starter || !messageInput) return;

        starterBtns.forEach((other) => other.classList.toggle("is-active", other === btn));

        const currentText = messageInput.value.trim();
        const isOnlyPreviousStarter = starterTexts.includes(currentText);

        if (!currentText || isOnlyPreviousStarter) {
          messageInput.value = starter.text;
          if (starterStatusEl) {
            starterStatusEl.textContent = "Starter brief added below—feel free to customize any details.";
          }
        } else if (!currentText.includes(starter.text)) {
          messageInput.value = `${currentText}\n\n${starter.text}`;
          if (starterStatusEl) {
            starterStatusEl.textContent = "Starter brief appended to your existing notes without overwriting.";
          }
        } else if (starterStatusEl) {
          starterStatusEl.textContent = "This starter brief is already included in your notes.";
        }

        if (typeSelect && (!typeSelect.value || typeSelect.value === autoSelectedType)) {
          typeSelect.value = starter.websiteType;
          autoSelectedType = starter.websiteType;
          setFieldError(typeSelect, errorEls.type, "");
        }

        setFieldError(messageInput, errorEls.message, "");
        messageInput.focus();
      });
    });

    /* --------------------------------------------------------------------
       Pre-fill context from URL query params (?type=..., ?plan=..., ?sample=...)
       -------------------------------------------------------------------- */
    const params = new URLSearchParams(window.location.search);
    const paramType = params.get("type");
    const paramPlan = params.get("plan");
    const paramSample = params.get("sample");

    if (paramType && typeSelect) {
      const matchOption = Array.from(typeSelect.options).find(
        (opt) => opt.value.toLowerCase() === paramType.toLowerCase()
      );
      if (matchOption) {
        typeSelect.value = matchOption.value;
      }
    }

    if ((paramPlan || paramSample) && messageInput && !messageInput.value.trim()) {
      const parts = [];
      if (paramSample) parts.push(`Interested in a build similar to: ${paramSample}.`);
      if (paramPlan) parts.push(`Preferred plan: ${paramPlan}.`);
      messageInput.value = parts.join("\n") + "\n\nGoals & timeline: ";
    }

    /* --------------------------------------------------------------------
       Validation Helpers
       -------------------------------------------------------------------- */
    function setFieldError(fieldEl, errorEl, message) {
      if (fieldEl) {
        fieldEl.setAttribute("aria-invalid", message ? "true" : "false");
      }
      if (errorEl) {
        errorEl.textContent = message || "";
      }
    }

    function validateEmailOptional(value) {
      if (!value) return true;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validateForm() {
      let isValid = true;
      let firstInvalid = null;

      const nameVal = nameInput.value.trim();
      const businessVal = businessInput.value.trim();
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const typeVal = typeSelect.value.trim();
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorEls.name, "Please enter your name (at least 2 characters).");
        isValid = false;
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, errorEls.name, "");
      }

      if (businessVal.length < 2) {
        setFieldError(businessInput, errorEls.business, "Please enter your business or brand name.");
        isValid = false;
        firstInvalid = firstInvalid || businessInput;
      } else {
        setFieldError(businessInput, errorEls.business, "");
      }

      if (emailInput && !validateEmailOptional(emailVal)) {
        setFieldError(emailInput, errorEls.email, "Please enter a valid email address or leave blank.");
        isValid = false;
        firstInvalid = firstInvalid || emailInput;
      } else if (emailInput) {
        setFieldError(emailInput, errorEls.email, "");
      }

      if (!typeVal) {
        setFieldError(typeSelect, errorEls.type, "Please select the type of website you need.");
        isValid = false;
        firstInvalid = firstInvalid || typeSelect;
      } else {
        setFieldError(typeSelect, errorEls.type, "");
      }

      if (messageVal.length < 10) {
        setFieldError(
          messageInput,
          errorEls.message,
          "Tell us a little about your goals or pages needed (at least 10 characters)."
        );
        isValid = false;
        firstInvalid = firstInvalid || messageInput;
      } else {
        setFieldError(messageInput, errorEls.message, "");
      }

      if (!isValid && firstInvalid) {
        firstInvalid.focus();
      }

      return isValid;
    }

    // Clear field errors on user input
    [
      [nameInput, errorEls.name],
      [businessInput, errorEls.business],
      [emailInput, errorEls.email],
      [typeSelect, errorEls.type],
      [messageInput, errorEls.message]
    ].forEach(([el, errEl]) => {
      if (!el) return;
      el.addEventListener("input", () => setFieldError(el, errEl, ""));
      el.addEventListener("change", () => setFieldError(el, errEl, ""));
    });

    /* --------------------------------------------------------------------
       Copy to Clipboard Helper (with fallback)
       -------------------------------------------------------------------- */
    async function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.left = "-9999px";
      const previousFocus = document.activeElement;
      // Keep the helper inside the open dialog so focus stays within it
      const host = document.querySelector(".modal.is-open .modal-dialog") || document.body;
      host.appendChild(temp);
      temp.select();
      const copied = document.execCommand("copy");
      temp.remove();
      if (previousFocus) previousFocus.focus();
      return copied;
    }

    /* --------------------------------------------------------------------
       Form Submission -> Formatted Summary Pop-Up Modal
       -------------------------------------------------------------------- */
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm()) return;

      const selectedFeatures = Array.from(featureCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.value);

      const featuresText = selectedFeatures.length ? selectedFeatures.join(", ") : "Standard responsive package";
      const replyLine = emailInput && emailInput.value.trim() ? emailInput.value.trim() : "Not provided (reply via social or follow-up)";

      const summaryLines = [
        "=== WebXForYou Project Inquiry ===",
        `Name: ${nameInput.value.trim()}`,
        `Business / Brand: ${businessInput.value.trim()}`,
        `Reply Email: ${replyLine}`,
        `Website Type: ${typeSelect.value}`,
        `Key Features: ${featuresText}`,
        "",
        "Project Notes:",
        messageInput.value.trim(),
        "=================================="
      ];

      const formattedSummary = summaryLines.join("\n");
      const mailSubject = `New Project Inquiry — ${businessInput.value.trim()} (${typeSelect.value})`;
      const mailtoHref = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(formattedSummary)}`;

      if (!window.WebXModal) return;

      const bodyHtml = `
        <p class="card-text">
          Your project brief is formatted and ready. Email it straight to
          <a class="text-lime" href="${mailtoHref}"><strong>${AGENCY_EMAIL}</strong></a>
          or copy the summary below and paste it into Gmail, WhatsApp, or a social DM. Nothing has been sent yet.
        </p>
        <pre class="modal-summary-box" id="inquiry-summary-preview"></pre>
        <p id="copy-status-msg" class="sample-note" style="margin:0;">
          Use "Copy Summary" for Gmail, WhatsApp, or an Instagram DM, or choose "Open in Email App" to start a pre-filled draft to ${AGENCY_EMAIL}.
        </p>
      `;

      const footerHtml = `
        <button type="button" class="btn btn--ghost btn--sm" data-modal-close>Close</button>
        <button type="button" class="btn btn--secondary btn--sm" id="copy-brief-btn">Copy Summary</button>
        <a href="${mailtoHref}" class="btn btn--primary btn--sm" id="mailto-brief-link">Open in Email App →</a>
      `;

      window.WebXModal.open({
        eyebrow: "Inquiry Ready",
        eyebrowTone: "lime",
        title: "Your Project Brief Summary",
        bodyHtml,
        footerHtml
      });

      const previewBox = document.getElementById("inquiry-summary-preview");
      if (previewBox) {
        previewBox.textContent = formattedSummary;
      }

      const copyBtn = document.getElementById("copy-brief-btn");
      const statusMsg = document.getElementById("copy-status-msg");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          try {
            const didCopy = await copyText(formattedSummary);
            if (!didCopy) throw new Error("Copy failed");
            copyBtn.textContent = "Copied! ✓";
            if (statusMsg) {
              statusMsg.textContent = `Brief copied! Paste it into Gmail (${AGENCY_EMAIL}), WhatsApp, or an Instagram, Threads, or X DM.`;
              statusMsg.style.borderColor = "var(--accent-lime-border)";
              statusMsg.style.color = "var(--accent-lime)";
            }
            window.setTimeout(() => {
              copyBtn.textContent = "Copy Summary";
            }, 2600);
          } catch (_err) {
            if (statusMsg) {
              statusMsg.textContent = `Could not copy automatically—select the text in the summary box above, copy it, and send it to ${AGENCY_EMAIL}.`;
            }
          }
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initContactForm);
})();
