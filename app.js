(function () {
  "use strict";

  const root = document.documentElement;
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  const inTelegram = Boolean(tg && tg.initData !== undefined && tg.platform && tg.platform !== "unknown");

  function syncTelegramChrome() {
    if (!tg) return;
    try {
      const surfaceColor = tg.themeParams.bg_color || (tg.colorScheme === "dark" ? "#212121" : "#ffffff");
      const bgColor = tg.themeParams.secondary_bg_color || (tg.colorScheme === "dark" ? "#181818" : "#f1f1f1");
      if (typeof tg.setHeaderColor === "function") tg.setHeaderColor(surfaceColor);
      if (typeof tg.setBackgroundColor === "function") tg.setBackgroundColor(bgColor);
    } catch (_) {
      // Ignore on older Telegram clients that don't support chrome tinting.
    }
  }

  if (inTelegram) {
    root.classList.add("is-in-telegram");
    tg.ready();
    tg.expand();
    syncTelegramChrome();
    tg.onEvent("themeChanged", syncTelegramChrome);
  }

  // Fallback theme toggle when previewing outside Telegram Mini App
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn && !inTelegram) {
    const saved = localStorage.getItem("rediss-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }

    themeBtn.addEventListener("click", function () {
      const current = root.getAttribute("data-theme");
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const isDark = current ? current === "dark" : prefersDark;
      const next = isDark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("rediss-theme", next);
    });
  }

  // Close button for Telegram Mini App
  const closeBtn = document.getElementById("closeAppBtn");
  if (closeBtn && inTelegram) {
    closeBtn.addEventListener("click", function () {
      tg.close();
    });
  }

  // Back-to-top button
  const topBtn = document.getElementById("scrollTopBtn");
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
