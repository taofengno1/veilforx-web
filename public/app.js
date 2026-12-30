(() => {
  "use strict";

  // ===========================================================================
  // Site Configuration
  // Paste your Chrome Web Store listing URL here once live:
  // Example: "https://chromewebstore.google.com/detail/veil-for-x/<YOUR_ID>"
  // ===========================================================================
  const CONFIG = {
    CHROME_WEB_STORE_URL:
      "https://chromewebstore.google.com/detail/veil-for-x-%E2%80%94-media-hider/fnmocnhjeehnmclcpffombnbceieolbl",
    GITHUB_REPO_URL: "https://github.com/taofengno1/x-media-hider",
  };

  function wireInstallLinks() {
    const targetUrl = CONFIG.CHROME_WEB_STORE_URL || CONFIG.GITHUB_REPO_URL;
    const isStoreLive = Boolean(CONFIG.CHROME_WEB_STORE_URL);

    document.querySelectorAll("[data-install-cta]").forEach((el) => {
      if (isStoreLive) {
        el.setAttribute("href", targetUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });

    const primaryBtn = document.getElementById("cws-primary-btn");
    if (primaryBtn) {
      primaryBtn.setAttribute("href", targetUrl);
      if (isStoreLive) {
        const span = primaryBtn.querySelector("span");
        if (span) span.textContent = "Add to Chrome — Chrome Web Store";
      }
    }
  }

  // ===========================================================================
  // Interactive X Timeline Simulator
  // ===========================================================================
  const sim = document.getElementById("x-simulator");
  const statusPill = document.getElementById("sim-status-pill");
  const statusLabel = document.getElementById("sim-status-label");
  const dockToggle = document.getElementById("sim-dock-toggle");
  const toastEl = document.getElementById("shortcut-toast");

  const state = {
    mode: "blur", // "blur" | "solid" | "off"
    lastActiveMode: "blur",
    theme: "dark", // "dark" | "dim" | "light"
  };

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1800);
  }

  function renderSimulator() {
    if (!sim) return;
    sim.dataset.veilMode = state.mode;
    sim.dataset.xTheme = state.theme;

    document.querySelectorAll("[data-sim-mode]").forEach((btn) => {
      const active = btn.dataset.simMode === state.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.querySelectorAll("[data-sim-theme]").forEach((btn) => {
      const active = btn.dataset.simTheme === state.theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (statusPill && statusLabel) {
      statusPill.classList.toggle("is-off", state.mode === "off");
      statusLabel.textContent =
        state.mode === "blur"
          ? "Blur Active"
          : state.mode === "solid"
            ? "Solid Active"
            : "Paused";
    }
  }

  function setMode(nextMode, resetRevealed = false) {
    state.mode = nextMode;
    if (nextMode !== "off") {
      state.lastActiveMode = nextMode;
    }
    if (resetRevealed && sim) {
      sim.querySelectorAll(".x-media-box").forEach((box) => {
        box.dataset.revealed = "false";
      });
    }
    renderSimulator();
  }

  function toggleVeil(sourceLabel) {
    if (state.mode === "off") {
      setMode(state.lastActiveMode, true);
      showToast(
        `${sourceLabel}: Veil enabled (${state.lastActiveMode === "solid" ? "Solid" : "Blur"})`
      );
    } else {
      setMode("off");
      showToast(`${sourceLabel}: Veil paused`);
    }
  }

  function wireSimulator() {
    if (!sim) return;

    document.querySelectorAll("[data-sim-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.simMode;
        if (next) setMode(next, next !== "off");
      });
    });

    document.querySelectorAll("[data-sim-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.simTheme;
        if (next) {
          state.theme = next;
          renderSimulator();
        }
      });
    });

    sim.querySelectorAll(".x-media-box").forEach((box) => {
      const overlay = box.querySelector(".veil-overlay");
      const rehide = box.querySelector(".rehide-pill");

      const reveal = () => {
        if (state.mode === "off") return;
        box.dataset.revealed = "true";
      };

      if (overlay) {
        overlay.addEventListener("click", reveal);
        overlay.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            reveal();
          }
        });
      }

      if (rehide) {
        rehide.addEventListener("click", (e) => {
          e.stopPropagation();
          box.dataset.revealed = "false";
        });
      }
    });

    if (dockToggle) {
      dockToggle.addEventListener("click", () => toggleVeil("Quick toggle"));
    }

    // Real Alt+Shift+H shortcut support on the landing page
    window.addEventListener("keydown", (e) => {
      if (e.altKey && e.shiftKey && (e.code === "KeyH" || e.key.toLowerCase() === "h")) {
        e.preventDefault();
        toggleVeil("Alt+Shift+H");
      }
    });

    renderSimulator();
  }

  // ===========================================================================
  // Screenshot Gallery Switcher
  // ===========================================================================
  const SHOTS = {
    blur: {
      src: "/assets/screenshot-blur.png",
      alt: "Veil for X Blur Mode on X Lights Out theme",
      caption:
        "Frosted Blur Mode blending cleanly into X’s Lights Out theme with unified multi-photo covers.",
    },
    solid: {
      src: "/assets/screenshot-solid.png",
      alt: "Veil for X Solid Privacy Mode on X Light theme",
      caption:
        "Solid Privacy Mode with zero pixel bleed — matched natively to X’s Light theme.",
    },
    reveal: {
      src: "/assets/screenshot-reveal.png",
      alt: "Reveal individual posts in place and re-hide with one click",
      caption:
        "Click any covered post to reveal in place without distortion, and re-hide anytime via the top-right Hide pill.",
    },
    popup: {
      src: "/assets/screenshot-popup.png",
      alt: "Veil for X popup controls in Dark and Light mode",
      caption:
        "Clean Dark & Light extension popup for cover mode, quoted posts, link previews, and dock button.",
    },
  };

  function wireGallery() {
    const img = document.getElementById("gallery-img");
    const caption = document.getElementById("gallery-caption");
    const tabs = document.querySelectorAll(".gtab");
    if (!img || !tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.shot;
        const shot = SHOTS[key];
        if (!shot) return;

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });

        img.style.opacity = "0.35";
        img.src = shot.src;
        img.alt = shot.alt;
        if (caption) caption.textContent = shot.caption;
        img.onload = () => {
          img.style.opacity = "1";
        };
      });
    });
  }

  // ===========================================================================
  // Staggered Scroll Reveals
  // ===========================================================================
  function wireReveals() {
    const items = document.querySelectorAll(".reveal-up");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  wireInstallLinks();
  wireSimulator();
  wireGallery();
  wireReveals();
})();
