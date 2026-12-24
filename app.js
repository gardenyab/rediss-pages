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

  // Animated collapsible Table of Contents
  const toc = document.getElementById("toc");
  const tocToggle = document.getElementById("tocToggle");
  const tocPanel = document.getElementById("tocPanel");

  if (toc && tocToggle && tocPanel) {
    tocToggle.addEventListener("click", function () {
      const isOpen = toc.classList.toggle("is-open");
      tocToggle.setAttribute("aria-expanded", String(isOpen));
      tocPanel.setAttribute("aria-hidden", String(!isOpen));
    });
  }

  // Mobile navigation drawer
  const sidebar = document.getElementById("sidebar");
  const scrim = document.getElementById("scrim");
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const desktopMQ = window.matchMedia("(min-width: 960px)");

  function setDrawerOpen(open) {
    if (!sidebar || !scrim || !menuToggle) return;
    if (desktopMQ.matches && open) return;
    sidebar.classList.toggle("is-open", open);
    scrim.classList.toggle("is-visible", open);
    document.body.classList.toggle("drawer-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setDrawerOpen(!sidebar.classList.contains("is-open"));
    });
  }

  if (menuClose) {
    menuClose.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  }

  if (scrim) {
    scrim.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sidebar && sidebar.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  if (desktopMQ.addEventListener) {
    desktopMQ.addEventListener("change", function (e) {
      if (e.matches) setDrawerOpen(false);
    });
  }
})();
