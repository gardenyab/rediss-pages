(function () {
  "use strict";

  const root = document.documentElement;
  const page = document.body.getAttribute("data-page") || "home";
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

  // Internationalization (RU / EN)
  const TRANSLATIONS = {
    ru: {
      homeTitle: "Rediss — Telegram-бот",
      homeMetaDesc: "Rediss — многофункциональный Telegram-бот для модерации чатов.",
      eulaTitle: "EULA — Rediss",
      eulaMetaDesc: "Пользовательское соглашение (EULA) для Telegram-бота Rediss.",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
      themeToggle: "Переключить тему",
      navLabel: "Навигация",
      navSectionsAria: "Разделы сайта",
      navSections: "Разделы",
      navAbout: "О боте",
      // Home / About
      heroLead: "Многофункциональный Telegram-бот для модерации и удобного управления чатами.",
      addToChat: "Добавить в чат",
      openEula: "Открыть EULA",
      featuresAria: "Возможности",
      f1Title: "Модерация чатов",
      f1Desc: "Инструменты для поддержания порядка и удобного управления групповыми чатами.",
      f3Title: "Минимум данных",
      f3Desc: "Обрабатываются только необходимые данные Telegram. Без рекламы и передачи третьим лицам.",
      quickInfoTitle: "Основная информация",
      infoBot: "Бот",
      infoDev: "Разработчик",
      infoAgreement: "Соглашение",
      // EULA
      docTitle: "Пользовательское соглашение (EULA)",
      docLead: 'Настоящее соглашение регулирует использование Telegram-бота <strong>Rediss</strong> и его команд для работы с чатами.',
      updated: "Обновлено: 25 декабря 2026",
      tocLabel: "Содержание",
      tocAria: "Содержание документа",
      toc1: "1. Общие положения",
      toc2: "2. Назначение и функциональность",
      toc3: "3. Обрабатываемые данные и конфиденциальность",
      toc4: "4. Правила использования",
      toc5: "5. Ограничение ответственности",
      toc6: "6. Изменение условий",
      toc7: "7. Контакты",
      s1Title: "Общие положения",
      s1p1: 'Настоящее Пользовательское соглашение (далее — «Соглашение») определяет условия использования Telegram-бота <strong>Rediss</strong> (далее — «Бот»), разрабатываемого <a href="https://t.me/GardenYabDev" target="_blank" rel="noopener noreferrer"><strong>GardenYabDev</strong></a>.',
      s1p2: "Начиная использование Бота (отправляя команду <code>/start</code>, любые другие команды, нажимая встроенные кнопки или добавляя Бота в чат), вы подтверждаете согласие с условиями настоящего Соглашения. Если вы не согласны с условиями, прекратите использование Бота.",
      s2Title: "Назначение и функциональность",
      s2p1: "Rediss — многофункциональный Telegram-бот, предназначенный для модерации чатов и предоставления дополнительных возможностей. В состав Бота входят:",
      s2l1: "базовые команды навигации и управления (например, <code>/start</code> и добавление в групповые чаты);",
      s2l2: "встроенные команды управления своими данными (например, сброс через <code>/resetall</code> по персональному ключу).",
      s2p2: "Функциональность Бота активно развивается и может изменяться, дополняться или временно отключаться без предварительного уведомления пользователей.",
      s3Title: "Обрабатываемые данные и конфиденциальность",
      s3p1: "Бот обрабатывает только минимальный объём данных, передаваемых платформой Telegram и необходимых для выполнения запрошенных вами команд:",
      s3l1: "идентификатор пользователя Telegram (<code>user_id</code>), отображаемое имя (<code>full_name</code>) и пользовательские параметры (например, выбранный язык) — в локальной базе данных (<code>users</code>);",
      s3l2: "идентификаторы чатов и участников (<code>chats</code>, <code>participants</code>) и связанные с ними настройки и параметры.",
      s3p2: "Данные хранятся в локальной базе данных Бота, не передаются третьим лицам и не используются для рекламы, профилирования или рассылок.",
      s3p3: 'Вы вправе в любой момент сбросить свои данные в Боте самостоятельно с помощью команды <code>/resetall</code> и персонального ключа (получить ключ можно через <code>/start=getkey</code>). По дополнительным вопросам можно обратиться к разработчику через <a href="https://t.me/GardenYabDev" target="_blank" rel="noopener noreferrer">@GardenYabDev</a>.',
      s3note: "Персональный ключ для сброса данных предназначен только для вас — не передавайте его другим пользователям.",
      s4Title: "Правила использования",
      s4p1: "Используя Бота, вы обязуетесь:",
      s4l1: "соблюдать Условия использования Telegram и применимое законодательство;",
      s4l2: "не использовать Бота для спама, флуда, автоматизированной нагрузки или попыток нарушить его стабильную работу;",
      s4l3: "не пытаться эксплуатировать ошибки или обходить ограничения команд и интерфейсов Бота.",
      s4p2: "В случае нарушения правил пользователь может быть автоматически или вручную внесён в антиспам-базу с ограничением доступа (игнорирование команд или блокировка в чатах с Ботом).",
      s5Title: "Ограничение ответственности",
      s5p1: "Бот предоставляется по принципу «как есть» (as is), без каких-либо явных или подразумеваемых гарантий. Разработчик не несёт ответственности за:",
      s5l1: "временную недоступность Бота, сбои в работе Telegram API, перезапуски сервера или потерю данных при форс-мажорных обстоятельствах;",
      s5l2: "решения и действия администраторов отдельных чатов: Бот лишь предоставляет инструменты модерации (бан, мут, кик), а все споры по наказаниям решаются напрямую с владельцами этих чатов;",
      s5l3: "любой прямой или косвенный ущерб, возникший в результате использования или невозможности использования Бота.",
      s6Title: "Изменение условий",
      s6p1: "Разработчик вправе в одностороннем порядке обновлять настоящее Соглашение без предварительного личного уведомления пользователей. Новая редакция вступает в силу с момента публикации на этой странице. Продолжение использования Бота после внесения изменений означает ваше согласие с обновлённой версией Соглашения.",
      s7Title: "Контакты",
      s7p1: 'По вопросам работы Бота, предложениям и обратной связи обращайтесь через официальный канал: <a href="https://t.me/GardenYabDev" target="_blank" rel="noopener noreferrer">https://t.me/GardenYabDev</a>.',
      langBtnLabel: "EN",
      langBtnAria: "Switch language to English"
    },
    en: {
      homeTitle: "Rediss — Telegram Bot",
      homeMetaDesc: "Rediss is a multifunctional Telegram bot for chat moderation.",
      eulaTitle: "EULA — Rediss",
      eulaMetaDesc: "End User License Agreement (EULA) for the Rediss Telegram bot.",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      themeToggle: "Toggle theme",
      navLabel: "Navigation",
      navSectionsAria: "Site sections",
      navSections: "Sections",
      navAbout: "About",
      // Home / About
      heroLead: "A multifunctional Telegram bot for chat moderation and convenient group management.",
      addToChat: "Add to Chat",
      openEula: "Read EULA",
      featuresAria: "Features",
      f1Title: "Chat moderation",
      f1Desc: "Tools designed to keep group chats organized and easy to manage.",
      f3Title: "Minimal data",
      f3Desc: "Processes only the Telegram data needed to run commands. No ads or third-party sharing.",
      quickInfoTitle: "Quick info",
      infoBot: "Bot",
      infoDev: "Developer",
      infoAgreement: "Agreement",
      // EULA
      docTitle: "End User License Agreement (EULA)",
      docLead: 'This agreement governs your use of the <strong>Rediss</strong> Telegram bot and its chat management commands.',
      updated: "Updated: December 25, 2026",
      tocLabel: "Contents",
      tocAria: "Document contents",
      toc1: "1. General Provisions",
      toc2: "2. Purpose and Features",
      toc3: "3. Data Handling and Privacy",
      toc4: "4. Acceptable Use",
      toc5: "5. Limitation of Liability",
      toc6: "6. Changes to Terms",
      toc7: "7. Contacts",
      s1Title: "General Provisions",
      s1p1: 'This End User License Agreement (the “Agreement”) governs the use of the <strong>Rediss</strong> Telegram bot (the “Bot”), developed by <a href="https://t.me/GardenYabDev" target="_blank" rel="noopener noreferrer"><strong>GardenYabDev</strong></a>.',
      s1p2: "By using the Bot (sending <code>/start</code> or any other command, pressing inline buttons, or adding the Bot to a chat), you agree to be bound by this Agreement. If you do not agree, please stop using the Bot.",
      s2Title: "Purpose and Features",
      s2p1: "Rediss is a multifunctional Telegram bot designed for chat moderation and additional utilities. Its features include:",
      s2l1: "basic navigation and setup commands (such as <code>/start</code> and adding the Bot to group chats);",
      s2l2: "built-in data management commands (such as resetting your data with <code>/resetall</code> using a personal key).",
      s2p2: "The Bot is actively evolving; features may be modified, added, or temporarily disabled without prior notice.",
      s3Title: "Data Handling and Privacy",
      s3p1: "The Bot processes only the minimal amount of data provided by Telegram that is necessary to execute your commands:",
      s3l1: "Telegram user ID (<code>user_id</code>), display name (<code>full_name</code>), and user preferences (such as language) stored in the local database (<code>users</code>);",
      s3l2: "chat and participant identifiers (<code>chats</code>, <code>participants</code>) along with their associated settings and parameters.",
      s3p2: "Data is stored in the Bot’s local database, is never sold or shared with third parties, and is not used for advertising, profiling, or spam.",
      s3p3: 'You can reset your stored data at any time using <code>/resetall</code> with your personal key (available via <code>/start=getkey</code>). For additional requests, contact the developer via <a href="https://t.me/GardenYabDev" target="_blank" rel="noopener noreferrer">@GardenYabDev</a>.',
      s3note: "Your personal data reset key is for you alone — do not share it with anyone.",
      s4Title: "Acceptable Use",
      s4p1: "By using the Bot, you agree to:",
      s4l1: "comply with the Telegram Terms of Service and applicable laws;",
      s4l2: "not use the Bot for spam, flooding, automated abuse, or attempts to disrupt its stability;",
      s4l3: "not exploit bugs or bypass restrictions in the Bot’s commands or interfaces.",
      s4p2: "If these rules are violated, a user may be automatically or manually added to the anti-spam list with restricted access (command ignoring or bans in chats using the Bot).",
      s5Title: "Limitation of Liability",
      s5p1: "The Bot is provided on an “as is” basis, without warranties of any kind, express or implied. The developer is not responsible for:",
      s5l1: "temporary unavailability of the Bot, Telegram API outages, server restarts, or data loss due to force majeure;",
      s5l2: "decisions and actions of individual chat administrators: the Bot only provides moderation tools (ban, mute, kick), and all disputes regarding penalties must be resolved directly with chat owners;",
      s5l3: "any direct or indirect damages arising from the use of or inability to use the Bot.",
      s6Title: "Changes to Terms",
      s6p1: "The developer may unilaterally update this Agreement without prior personal notice. The updated version takes effect immediately upon publication on this page. Continued use of the Bot after changes take effect constitutes your acceptance of the updated Agreement.",
      s7Title: "Contacts",
      s7p1: 'For questions, feedback, or suggestions regarding the Bot, please reach out via the official channel: <a href="https://t.me/GardenYabDev" target="_blank" rel="noopener noreferrer">https://t.me/GardenYabDev</a>.',
      langBtnLabel: "RU",
      langBtnAria: "Переключить язык на русский"
    }
  };

  function detectLang() {
    try {
      const saved = localStorage.getItem("rediss-lang");
      if (saved === "ru" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors
    }

    const tgLang = tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code;
    if (typeof tgLang === "string" && tgLang.length > 0) {
      return tgLang.toLowerCase().startsWith("ru") ? "ru" : "en";
    }

    const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];
    const first = String(browserLangs[0] || "").toLowerCase();
    return first.startsWith("ru") ? "ru" : "en";
  }

  let currentLang = detectLang();
  const langBtn = document.getElementById("langToggle");
  const metaDesc = document.querySelector('meta[name="description"]');

  function applyLang(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.ru;
    currentLang = lang;
    root.setAttribute("lang", lang);
    document.title = page === "eula" ? dict.eulaTitle : dict.homeTitle;
    if (metaDesc) {
      metaDesc.setAttribute("content", page === "eula" ? dict.eulaMetaDesc : dict.homeMetaDesc);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    if (langBtn) {
      langBtn.textContent = dict.langBtnLabel;
      langBtn.setAttribute("aria-label", dict.langBtnAria);
    }
  }

  applyLang(currentLang);

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      const next = currentLang === "ru" ? "en" : "ru";
      try {
        localStorage.setItem("rediss-lang", next);
      } catch (_) {
        // Ignore storage errors
      }
      applyLang(next);
    });
  }

  // Animated collapsible Table of Contents (EULA page)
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

  // Scroll-reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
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
