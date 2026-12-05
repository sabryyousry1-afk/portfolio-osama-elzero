(() => {
  // ===== إعدادات =====
  const breakpoint = 768;
  const wrapperId = "mobileSite";
  const styleId = "mobileSiteStyle";
  const darkImageSrc = "osama-elzero-portfolio-bg (1).webp";
  const lightImageSrc = "watermarked_img_13748006725721839874.jpg";

  const tr = (key) => (window.t ? window.t(key) : key);
  const getLang = () => (window.getSiteLang ? window.getSiteLang() : "en");

  // ===== CSS الموبايل (متوافق مع الثيم + الوضع الفاتح/الداكن + RTL/LTR) =====
  const mobileStyle = `
    :root {
      --mb-bg: var(--color60, #0b0d0f);
      --mb-panel: #12171c;
      --mb-text: var(--color30, #ffffff);
      --mb-muted: var(--muted, #bebcbc);
      --mb-accent: var(--color10, #38bdf8);
      --mb-on-accent: var(--on-accent, #0b0d0f);
      --mb-line: var(--line, rgba(255, 255, 255, 0.08));
      --mb-vh: 100vh;
      --mb-head: 58px;
      --mb-pad: 20px;
    }

    html[data-mode="light"] {
      --mb-panel: #ffffff;
    }

    html[data-mobile="on"] body > *:not(#${wrapperId}):not(script) {
      display: none !important;
    }

    html[data-mobile="on"] body {
      background: var(--mb-bg);
      overflow-x: hidden;
    }

    #${wrapperId} {
      font-family: "Inter", system-ui, sans-serif;
      color: var(--mb-text);
      background: var(--mb-bg);
      line-height: 1.65;
      -webkit-text-size-adjust: 100%;

      & * {
        box-sizing: border-box;
      }

      & a {
        color: inherit;
        text-decoration: none;
      }

      & h1,
      & h2,
      & h3,
      & h4,
      & p {
        margin: 0;
      }

      /* ---- الهيدر ---- */

      .mb-header {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: var(--mb-head);
        z-index: 100;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 var(--mb-pad);
        background: color-mix(in srgb, var(--mb-bg) 45%, transparent);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom: 1px solid transparent;
        transition: background-color .25s, border-color .25s;
      }

      .mb-header.is-scrolled,
      .mb-header.is-open {
        background: color-mix(in srgb, var(--mb-bg) 94%, transparent);
        border-bottom-color: var(--mb-line);
      }

      .mb-logo {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 1.2rem;
        font-weight: 700;
      }

      .mb-logo i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--mb-accent);
      }

      .mb-head-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .mb-theme-btn {
        width: 38px;
        height: 38px;
        padding: 0;
        display: grid;
        place-items: center;
        font-size: 17px;
        color: var(--mb-accent);
        background: transparent;
        border: 1px solid var(--mb-line);
        border-radius: 50%;
        cursor: pointer;
      }

      .mb-theme-panel {
        position: absolute;
        top: var(--mb-head);
        right: var(--mb-pad);
        left: auto;
        width: calc(100% - (var(--mb-pad) * 2));
        max-width: 280px;
        padding: 16px;
        background: var(--mb-bg);
        border: 1px solid var(--mb-line);
        border-radius: 16px;
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.35);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-8px);
        transition: opacity .25s, transform .25s, visibility .25s;
        z-index: 110;
      }

      .mb-theme-panel.is-open {
        opacity: 1;
        visibility: visible;
        transform: none;
      }

      .mb-theme-sec + .mb-theme-sec {
        margin-top: 14px;
        padding-top: 12px;
        border-top: 1px solid var(--mb-line);
      }

      .mb-theme-title {
        margin: 0 0 10px;
        font-size: 12.5px;
        color: var(--mb-muted);
      }

      .mb-swatches {
        display: flex;
        gap: 10px;
      }

      .mb-swatch {
        width: 30px;
        height: 30px;
        padding: 0;
        background: var(--c);
        border: 2px solid transparent;
        border-radius: 50%;
        cursor: pointer;
      }

      .mb-swatch.is-active {
        border-color: var(--mb-text);
        box-shadow: inset 0 0 0 3px var(--mb-bg);
      }

      .mb-seg {
        display: flex;
        gap: 4px;
        padding: 4px;
        background: var(--field-bg, rgba(255, 255, 255, 0.04));
        border: 1px solid var(--mb-line);
        border-radius: 999px;
      }

      .mb-seg-btn {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 7px 10px;
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        color: var(--mb-muted);
        background: transparent;
        border: 0;
        border-radius: 999px;
        cursor: pointer;
      }

      .mb-seg-btn.is-active {
        color: var(--mb-on-accent);
        background: var(--mb-accent);
      }

      .mb-burger {
        width: 44px;
        height: 44px;
        margin-inline-end: -10px;
        padding: 0;
        border: 0;
        background: none;
        display: grid;
        place-content: center;
        gap: 6px;
        cursor: pointer;
      }

      .mb-burger span {
        display: block;
        width: 22px;
        height: 2px;
        background: var(--mb-text);
        border-radius: 2px;
        transition: transform .25s, opacity .25s;
      }

      .mb-header.is-open .mb-burger span:first-child {
        transform: translateY(4px) rotate(45deg);
      }

      .mb-header.is-open .mb-burger span:last-child {
        transform: translateY(-4px) rotate(-45deg);
      }

      .mb-menu {
        position: absolute;
        top: var(--mb-head);
        left: 0;
        width: 100%;
        padding: 8px var(--mb-pad) 24px;
        background: color-mix(in srgb, var(--mb-bg) 97%, transparent);
        border-bottom: 1px solid var(--mb-line);
        display: grid;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-8px);
        transition: opacity .25s, transform .25s, visibility .25s;
      }

      .mb-header.is-open .mb-menu {
        opacity: 1;
        visibility: visible;
        transform: none;
      }

      .mb-menu a {
        padding: 15px 0;
        font-size: 1.05rem;
        font-weight: 500;
        color: var(--mb-muted);
        border-bottom: 1px solid var(--mb-line);
        transition: color 0.25s ease;
      }

      .mb-menu a:hover {
        color: var(--mb-accent);
      }

      .mb-menu a.mb-menu__cta {
        margin-top: 18px;
        padding: 14px;
        text-align: center;
        font-weight: 700;
        color: var(--mb-on-accent);
        background: var(--mb-accent);
        border: 0;
        border-radius: 999px;
      }

      /* ---- أول الصفحة ---- */

      .mb-intro {
        position: relative;
        height: var(--mb-vh);
        min-height: 560px;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
      }

      .mb-intro img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 20%;
      }

      .mb-intro::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to bottom,
          color-mix(in srgb, var(--mb-bg) 45%, transparent) 0%,
          transparent 32%,
          color-mix(in srgb, var(--mb-bg) 82%, transparent) 72%,
          var(--mb-bg) 98%
        );
      }

      .mb-intro__body {
        position: relative;
        z-index: 2;
        width: 100%;
        padding: 0 var(--mb-pad) 36px;
      }

      .mb-intro h1 {
        font-size: clamp(2.4rem, 12vw, 3.6rem);
        line-height: 1.1;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: var(--mb-accent);
      }

      .mb-intro h2 {
        margin-top: 12px;
        font-size: 1.15rem;
        font-weight: 600;
        line-height: 1.35;
      }

      .mb-intro p {
        margin-top: 10px;
        color: var(--mb-muted);
        font-size: .98rem;
        max-width: 34ch;
      }

      .mb-actions {
        margin-top: 24px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .mb-btn {
        min-height: 48px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 999px;
        font-size: .95rem;
        font-weight: 600;
        color: var(--mb-on-accent);
        background: var(--mb-accent);
        transition: opacity 0.25s ease, transform 0.25s ease;
      }

      .mb-btn:hover {
        opacity: 0.92;
        transform: translateY(-1px);
      }

      .mb-btn--ghost {
        color: var(--mb-text);
        background: color-mix(in srgb, var(--mb-bg) 60%, transparent);
        border: 1px solid var(--mb-line);
        transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
      }

      .mb-btn--ghost:hover {
        border-color: var(--mb-accent);
        color: var(--mb-accent);
        transform: translateY(-1px);
      }

      /* ---- الأقسام ---- */

      .mb-section {
        padding: 0 var(--mb-pad) 36px;
        scroll-margin-top: 0;
      }

      .mb-word {
        position: sticky;
        top: 0;
        z-index: 2;
        height: var(--mb-vh);
        margin-bottom: calc(var(--mb-vh) * -1);
        display: grid;
        place-items: center;
        overflow: hidden;
        pointer-events: none;
      }

      .mb-body {
        padding-top: calc(var(--mb-vh) * 0.6);
        opacity: 0;
        will-change: opacity, transform;
      }

      .mb-word span {
        display: block;
        max-width: 100%;
        font-size: clamp(2.6rem, 14vw, 4.5rem);
        font-weight: 800;
        line-height: 1.1;
        letter-spacing: 0.02em;
        text-align: center;
        text-transform: uppercase;
        overflow-wrap: break-word;
        color: var(--mb-accent);
        will-change: transform, opacity;
      }

      .mb-title {
        font-size: 2.2rem;
        line-height: 1.15;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: var(--mb-accent);
      }

      .mb-lead {
        margin: 10px 0 32px;
        color: var(--mb-muted);
      }

      .mb-section h3 {
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.3;
      }

      .mb-section p {
        color: var(--mb-muted);
        font-size: 1rem;
      }

      .mb-section p + p {
        margin-top: 12px;
      }

      .mb-section h3 + p {
        margin-top: 10px;
      }

      .mb-rows {
        margin-top: 28px;
      }

      .mb-row {
        padding: 24px 0;
        border-top: 1px solid var(--mb-line);
      }

      .mb-row:last-child {
        border-bottom: 1px solid var(--mb-line);
      }

      /* المهارات */

      .mb-skill {
        margin-top: 28px;
        padding: 24px 22px;
        background: var(--mb-panel);
        border: 1px solid var(--mb-line);
        border-radius: 20px;
      }

      .mb-skill i {
        display: block;
        margin-bottom: 14px;
        font-size: 1.7rem;
        color: var(--mb-accent);
      }

      .mb-skill h3 {
        color: var(--mb-text);
      }

      .skill-out-the-fields {
        margin-top: 20px;
      }

      .skill-out-the-fields h4 {
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--mb-text);
      }

      /* التدريس */

      .mb-stats {
        margin: 30px 0 0;
        padding: 22px 0;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        border-top: 1px solid var(--mb-line);
        border-bottom: 1px solid var(--mb-line);
        text-align: center;
      }

      .mb-stats strong {
        display: block;
        font-size: clamp(1.45rem, 7.5vw, 2rem);
        line-height: 1.1;
        font-weight: 800;
        color: var(--mb-accent);
      }

      .mb-stats span {
        font-size: .8rem;
        color: var(--mb-muted);
      }

      .mb-sub {
        margin: 44px 0 16px;
      }

      .mb-quotes {
        margin: 0 calc(var(--mb-pad) * -1);
        padding: 0 var(--mb-pad) 6px;
        display: flex;
        gap: 14px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
      }

      .mb-quotes::-webkit-scrollbar {
        display: none;
      }

      .mb-quote {
        flex: 0 0 82%;
        margin: 0;
        padding: 20px;
        scroll-snap-align: start;
        background: var(--mb-panel);
        border: 2px solid var(--mb-accent);
        border-radius: 10px;
      }

      .mb-quote p {
        color: var(--mb-text);
        font-size: 1.02rem;
      }

      .mb-quote cite {
        display: block;
        margin-top: 12px;
        font-size: .82rem;
        font-style: normal;
        color: var(--mb-muted);
      }

      .mb-links {
        margin-top: 14px;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 18px;
      }

      .mb-links a {
        color: var(--mb-accent);
        font-weight: 600;
      }

      /* الفورم */

      .mb-form {
        margin-top: 28px;
        display: grid;
        gap: 18px;
      }

      .mb-form label {
        display: block;
        margin: 0 0 8px;
        font-size: .9rem;
        font-weight: 600;
        color: var(--mb-text);
      }

      .mb-form input,
      .mb-form textarea {
        width: 100%;
        min-width: 0;
        margin: 0;
        padding: 14px 16px;
        font: inherit;
        font-size: 16px;
        color: var(--textInput, #d2d6d6);
        background: var(--mb-panel);
        border: 1.5px solid var(--mb-line);
        border-radius: 14px;
        outline: none;
      }

      .mb-form textarea {
        min-height: 160px;
        resize: vertical;
      }

      .mb-form input:focus,
      .mb-form textarea:focus {
        border-color: var(--mb-accent);
        box-shadow: 0 0 0 1px var(--mb-accent);
      }

      .mb-form button {
        width: 100%;
        min-height: 50px;
        margin: 4px 0 0;
        padding: 0 20px;
        font: inherit;
        font-weight: 700;
        color: var(--mb-on-accent);
        background: var(--mb-accent);
        border: 0;
        border-radius: 999px;
        cursor: pointer;
      }

      .mb-note {
        min-height: 1.4em;
        font-size: .9rem;
        color: var(--mb-accent);
      }

      /* الفوتر */

      .mb-footer {
        padding: 30px var(--mb-pad) 40px;
        border-top: 1px solid var(--mb-line);
        text-align: center;
      }

      .mb-footer p {
        font-size: .9rem;
        color: var(--mb-muted);
      }

      .mb-footer strong {
        color: var(--mb-text);
      }

      .mb-social {
        margin-top: 14px;
        display: flex;
        justify-content: center;
        gap: 22px;
        font-size: 1.4rem;
        color: var(--mb-accent);
      }

      /* ---- نافذة التواصل ---- */

      .mb-popup {
        position: fixed;
        inset: 0;
        z-index: 200;
        overflow-y: auto;
        overscroll-behavior: contain;
        display: flex;
        flex-direction: column;
        gap: 32px;
        padding: 0 var(--mb-pad) 32px;
        background: color-mix(in srgb, var(--mb-bg) 97%, transparent);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        opacity: 0;
        visibility: hidden;
        transition: opacity .3s ease, visibility .3s ease;
      }

      .mb-popup.is-open {
        opacity: 1;
        visibility: visible;
      }

      .mb-popup__close {
        position: sticky;
        top: 0;
        z-index: 2;
        align-self: stretch;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
        min-height: 60px;
        margin: 0 calc(var(--mb-pad) * -1);
        padding: 0 var(--mb-pad);
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        color: var(--mb-muted);
        background: color-mix(in srgb, var(--mb-bg) 94%, transparent);
        border: 0;
        border-radius: 0;
        cursor: pointer;
      }

      .mb-popup__close:active {
        color: var(--mb-accent);
      }

      .mb-popup__title {
        font-size: clamp(2.6rem, 13vw, 4.5rem);
        font-weight: 800;
        line-height: 1.05;
        letter-spacing: 0.03em;
        color: var(--mb-accent);
      }

      .mb-popup__sub {
        max-width: 32ch;
        margin-top: 16px;
        font-size: 16px;
        color: var(--mb-muted);
      }

      .mb-popup__list {
        border-top: 1px solid var(--mb-line);
      }

      .mb-popup__link {
        min-height: 60px;
        padding: 16px 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        color: var(--mb-text);
        border-bottom: 1px solid var(--mb-line);
      }

      .mb-popup__link span {
        font-size: clamp(1.4rem, 7vw, 1.9rem);
        font-weight: 700;
        letter-spacing: -0.01em;
      }

      .mb-popup__link i {
        font-size: 22px;
        color: var(--mb-muted);
      }

      .mb-popup__link:active,
      .mb-popup__link:active i {
        color: var(--mb-accent);
      }
    }

    /* دعم RTL في الموبايل */
    html[dir="rtl"] #${wrapperId} {
      font-family: "Cairo", system-ui, sans-serif;

      .mb-theme-panel {
        right: auto;
        left: var(--mb-pad);
      }

      .mb-intro h1,
      .mb-word span,
      .mb-title,
      .mb-popup__title {
        letter-spacing: 0;
      }
    }
  `;

  // ===== الـ markup بتاع الموبايل (ديناميكي حسب اللغة والوضع) =====
  function getMobileMarkup() {
    const isLight = document.documentElement.dataset.mode === "light";
    const currentHeroImg = isLight ? lightImageSrc : darkImageSrc;
    const currentLang = getLang();
    const colors = window.SITE_COLORS || ["#38bdf8", "#a78bfa", "#34d399", "#fb923c", "#f472b6"];
    let savedColor = colors[0];
    try { savedColor = localStorage.getItem("site-theme-color") || savedColor; } catch (e) {}

    const swatchesHTML = colors
      .map(
        (c) =>
          `<button type="button" class="mb-swatch ${c === savedColor ? "is-active" : ""}" data-color="${c}" style="--c:${c}" aria-label="Color ${c}"></button>`
      )
      .join("");

    return `
    <header class="mb-header" id="mbHeader">
      <a href="#mbTop" class="mb-logo"><i></i>${tr("brand")}</a>
      <div class="mb-head-actions">
        <button class="mb-theme-btn" id="mbThemeBtn" type="button" aria-label="Theme settings" aria-expanded="false">
          <i class="bi bi-palette"></i>
        </button>
        <button class="mb-burger" id="mbBurger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
      </div>

      <div class="mb-theme-panel" id="mbThemePanel">
        <div class="mb-theme-sec">
          <p class="mb-theme-title">${tr("themeTitle")}</p>
          <div class="mb-swatches">${swatchesHTML}</div>
        </div>
        <div class="mb-theme-sec">
          <p class="mb-theme-title">${tr("modeTitle")}</p>
          <div class="mb-seg">
            <button type="button" class="mb-seg-btn ${!isLight ? "is-active" : ""}" data-mode="dark"><i class="bi bi-moon-stars"></i>${tr("dark")}</button>
            <button type="button" class="mb-seg-btn ${isLight ? "is-active" : ""}" data-mode="light"><i class="bi bi-sun"></i>${tr("light")}</button>
          </div>
        </div>
        <div class="mb-theme-sec">
          <p class="mb-theme-title">${tr("langTitle")}</p>
          <div class="mb-seg">
            <button type="button" class="mb-seg-btn ${currentLang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
            <button type="button" class="mb-seg-btn ${currentLang === "ar" ? "is-active" : ""}" data-lang="ar">عربي</button>
          </div>
        </div>
      </div>

      <nav class="mb-menu" aria-label="Mobile navigation">
        <a href="#mbAbout">${tr("navAbout")}</a>
        <a href="#mbDo">${tr("navDo")}</a>
        <a href="#mbSkills">${tr("navSkills")}</a>
        <a href="#mbTeaching">${tr("navTeaching")}</a>
        <a href="#mbContact">${tr("navWork")}</a>
        <a href="#" class="mb-menu__cta" id="mbContactBtn">${tr("contactMe")}</a>
      </nav>
    </header>

    <section class="mb-intro" id="mbTop">
      <img src="${currentHeroImg}" id="mbHeroImg" alt="Osama Mohamed Portfolio" />
      <div class="mb-intro__body">
        <h1><span class="outline">${tr("heroName")}</span></h1>
        <h2>${tr("rotator1")}</h2>
        <p>${tr("heroSubMobile")}</p>
        <div class="mb-actions">
          <a href="#mbDo" class="mb-btn" id="mbWorkBtn">${tr("viewWork")}</a>
          <a href="#" class="mb-btn mb-btn--ghost" id="mbCv">${tr("downloadCV")}</a>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbAbout">
      <div class="mb-word"><span aria-hidden="true">${tr("aboutGiant")}</span></div>
      <div class="mb-body">
        <h2 class="mb-title">${tr("aboutTitle")}</h2>
        <div class="mb-rows">
          <div class="mb-row">
            <h3>${tr("subStory")}</h3>
            <p>${tr("storyP1")}</p>
            <p>${tr("storyP2")}</p>
          </div>
          <div class="mb-row">
            <h3>${tr("subJourney")}</h3>
            <p>${tr("journeyP1")}</p>
            <p>${tr("journeyP2")}</p>
            <p>${tr("journeyP3")}</p>
          </div>
          <div class="mb-row">
            <h3>${tr("subDesign")}</h3>
            <p>${tr("designP1")}</p>
            <p>${tr("designP2")}</p>
            <p>${tr("designP3")}</p>
          </div>
          <div class="mb-row">
            <h3>${tr("subGoals")}</h3>
            <p>${tr("goalsP1")}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbDo">
      <div class="mb-word"><span aria-hidden="true">${tr("doGiant")}</span></div>
      <div class="mb-body">
        <h2 class="mb-title">${tr("doTitle")}</h2>
        <div class="mb-rows">
          <div class="mb-row">
            <h3>${tr("dsubRole")}</h3>
            <p>${tr("roleP1")}</p>
            <p>${tr("roleP2")}</p>
          </div>
          <div class="mb-row">
            <h3>${tr("dsubFront")}</h3>
            <p>${tr("frontP1")}</p>
            <p>${tr("frontP2")}</p>
          </div>
          <div class="mb-row">
            <h3>${tr("dsubBack")}</h3>
            <p>${tr("backP1")}</p>
            <p>${tr("backP2")}</p>
          </div>
          <div class="mb-row">
            <h3>${tr("dsubConnect")}</h3>
            <p>${tr("connectP1")}</p>
            <p>${tr("connectP2")}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbSkills">
      <div class="mb-word"><span aria-hidden="true">${tr("skillsGiant")}</span></div>
      <div class="mb-body">
        <h2 class="mb-title">${tr("skillsTitle")}</h2>

        <div class="mb-skill">
          <i class="bi bi-code-slash"></i>
          <h3>${tr("dsubFront")}</h3>
          <p>${tr("skFrontP1")}</p>
          <p>${tr("skFrontP2")}</p>
        </div>

        <div class="mb-skill">
          <i class="bi bi-hdd-stack"></i>
          <h3>${tr("dsubBack")}</h3>
          <p>${tr("skBackP1")}</p>
          <p>${tr("skBackP2")}</p>
        </div>

        <div class="mb-skill">
          <i class="bi bi-lightbulb"></i>
          <h3>${tr("skOutTitle")}</h3>
          <div class="skill-out-the-fields">
            <h4>${tr("sk1T")}</h4>
            <p>${tr("sk1D")}</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>${tr("sk2T")}</h4>
            <p>${tr("sk2D")}</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>${tr("sk3T")}</h4>
            <p>${tr("sk3D")}</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>${tr("sk4T")}</h4>
            <p>${tr("sk4D")}</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>${tr("sk5T")}</h4>
            <p>${tr("sk5D")}</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>${tr("sk6T")}</h4>
            <p>${tr("sk6D")}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbTeaching">
      <div class="mb-word"><span aria-hidden="true">${tr("teachGiant")}</span></div>
      <div class="mb-body">
        <h2 class="mb-title">${tr("teachTitle")}</h2>
        <p class="mb-lead">${tr("teachIntroP")}</p>
        <div class="mb-stats">
          <div><strong>1.9M+</strong><span>${tr("statSubs")}</span></div>
          <div><strong>200M+</strong><span>${tr("statViews")}</span></div>
          <div><strong>2,800+</strong><span>${tr("statVideos")}</span></div>
        </div>

        <h3 class="mb-sub">${tr("tsubSay")}</h3>
        <div class="mb-quotes">
          <blockquote class="mb-quote"><p>${tr("q1Text")}</p><cite>${tr("q1Author")}</cite></blockquote>
          <blockquote class="mb-quote"><p>${tr("q2Text")}</p><cite>${tr("q2Author")}</cite></blockquote>
          <blockquote class="mb-quote"><p>${tr("q3Text")}</p><cite>${tr("q3Author")}</cite></blockquote>
          <blockquote class="mb-quote"><p>${tr("q4Text")}</p><cite>${tr("q4Author")}</cite></blockquote>
          <blockquote class="mb-quote"><p>${tr("q5Text")}</p><cite>${tr("q5Author")}</cite></blockquote>
          <blockquote class="mb-quote"><p>${tr("q6Text")}</p><cite>${tr("q6Author")}</cite></blockquote>
        </div>

        <h3 class="mb-sub">${tr("tsubComm")}</h3>
        <p>${tr("commP1")}</p>
        <p>${tr("commP2")}</p>

        <h3 class="mb-sub">${tr("tsubFree")}</h3>
        <p>${tr("freeP1")}</p>
        <p>${tr("freeP2")}</p>
        <div class="mb-links">
          <a href="https://elzero.org" target="_blank" rel="noopener">Elzero.org</a>
          <a href="https://www.youtube.com/@ElzeroWebSchool" target="_blank" rel="noopener">Elzero Web School</a>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbContact">
      <div class="mb-word"><span aria-hidden="true">${tr("workGiant")}</span></div>
      <div class="mb-body">
        <h2 class="mb-title">${tr("workTitle")}</h2>
        <p class="mb-lead">${tr("letsGo")}</p>
        <form class="mb-form" id="mbForm">
          <div>
            <label for="mbName">${tr("lblName")}</label>
            <input type="text" id="mbName" name="name" required placeholder="${tr("phName")}" spellcheck="false" autocomplete="name">
          </div>
          <div>
            <label for="mbEmail">${tr("lblEmail")}</label>
            <input type="email" id="mbEmail" name="email" required placeholder="${tr("phEmail")}" spellcheck="false" autocomplete="email">
          </div>
          <div>
            <label for="mbMessage">${tr("lblMsg")}</label>
            <textarea id="mbMessage" name="message" required placeholder="${tr("phMsg")}" spellcheck="false"></textarea>
          </div>
          <button type="submit">${tr("sendBtn")}</button>
          <p class="mb-note" id="mbNote" role="status"></p>
        </form>
      </div>
    </section>

    <footer class="mb-footer">
      <p>${tr("footerCredit")} <strong>${tr("footerAuthors")}</strong></p>
      <div class="mb-social">
        <a href="https://www.youtube.com/@ElzeroWebSchool" target="_blank" rel="noopener" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
        <a href="https://elzero.org" target="_blank" rel="noopener" aria-label="Website"><i class="bi bi-globe"></i></a>
      </div>
    </footer>

    <div class="mb-popup" id="mbPopup" role="dialog" aria-modal="true" aria-labelledby="mbPopupTitle" aria-hidden="true">
      <button class="mb-popup__close" type="button" id="mbPopupClose" aria-label="${tr("close")}"><span>${tr("close")}</span><i class="bi bi-x-lg"></i></button>
      <div>
        <h2 class="mb-popup__title" id="mbPopupTitle">${tr("contactModalTitlePlain")}</h2>
        <p class="mb-popup__sub">${tr("contactModalSub")}</p>
      </div>
      <nav class="mb-popup__list" aria-label="Contact platforms">
        <a href="https://www.linkedin.com/in/OsamaElzero" target="_blank" rel="noopener noreferrer" class="mb-popup__link"><span>LinkedIn</span><i class="bi bi-linkedin"></i></a>
        <a href="https://x.com/Osama_Elzero" target="_blank" rel="noopener noreferrer" class="mb-popup__link"><span>X (twitter)</span><i class="bi bi-twitter"></i></a>
        <a href="mailto:osama.elzero@gmail.com" class="mb-popup__link"><span>Gmail</span><i class="bi bi-envelope"></i></a>
        <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" class="mb-popup__link"><span>Facebook</span><i class="bi bi-facebook"></i></a>
        <a href="https://www.instagram.com/osama_elzero" target="_blank" rel="noopener noreferrer" class="mb-popup__link"><span>Instagram</span><i class="bi bi-instagram"></i></a>
      </nav>
    </div>
    `;
  }

  // ===== الشيك على الطول والعرض =====
  let lastWidth = 0;

  function isMobile() {
    return window.innerWidth < breakpoint;
  }

  function setScreenSize() {
    document.documentElement.style.setProperty("--mb-vh", window.innerHeight + "px");
    lastWidth = window.innerWidth;
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function updateWords() {
    const vh = window.innerHeight;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("#" + wrapperId + " .mb-section").forEach((section) => {
      const word = section.querySelector(".mb-word span");
      const body = section.querySelector(".mb-body");
      if (!word || !body) return;

      const scrolled = Math.max(0, -section.getBoundingClientRect().top);
      const out = clamp(scrolled / (vh * 0.35), 0, 1);
      const inn = clamp((scrolled - vh * 0.15) / (vh * 0.3), 0, 1);

      word.style.opacity = calm ? (out < 0.5 ? 1 : 0) : 1 - out;
      word.style.transform = calm ? "none" : "scale(" + (1 + 0.3 * out) + ")";

      body.style.opacity = calm ? (inn < 0.5 ? 0 : 1) : inn;
      body.style.transform = calm || inn >= 1 ? "none" : "translateY(" + (1 - inn) * 24 + "px)";
      body.style.pointerEvents = inn < 0.2 ? "none" : "auto";
    });
  }

  let ticking = false;
  function onScroll() {
    const header = document.getElementById("mbHeader");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateWords();
      ticking = false;
    });
  }

  function togglePopup(force) {
    const popup = document.getElementById("mbPopup");
    if (!popup) return;
    const open = typeof force === "boolean" ? force : !popup.classList.contains("is-open");
    popup.classList.toggle("is-open", open);
    popup.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function onKey(e) {
    if (e.key === "Escape") {
      togglePopup(false);
      const panel = document.getElementById("mbThemePanel");
      if (panel) panel.classList.remove("is-open");
    }
  }

  function onDocClick(e) {
    const panel = document.getElementById("mbThemePanel");
    const themeBtn = document.getElementById("mbThemeBtn");
    if (panel && themeBtn && !panel.contains(e.target) && !themeBtn.contains(e.target)) {
      panel.classList.remove("is-open");
      themeBtn.setAttribute("aria-expanded", "false");
    }
  }

  // ===== تركيب التصميم =====
  function mount() {
    if (document.getElementById(wrapperId)) return;

    const styleTag = document.createElement("style");
    styleTag.id = styleId;
    styleTag.textContent = mobileStyle;
    document.head.appendChild(styleTag);

    const wrapper = document.createElement("div");
    wrapper.id = wrapperId;
    wrapper.innerHTML = getMobileMarkup();
    document.body.prepend(wrapper);

    document.documentElement.dataset.mobile = "on";
    setScreenSize();
    onScroll();
    updateWords();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onDocClick);

    const header = document.getElementById("mbHeader");
    const burger = document.getElementById("mbBurger");
    const themeBtn = document.getElementById("mbThemeBtn");
    const themePanel = document.getElementById("mbThemePanel");

    // قائمة الثيم والوضع واللغة في الموبايل
    themeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      header.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      const open = themePanel.classList.toggle("is-open");
      themeBtn.setAttribute("aria-expanded", open);
    });

    themePanel.querySelectorAll(".mb-swatch").forEach((s) => {
      s.addEventListener("click", () => {
        if (window.applySiteColor) window.applySiteColor(s.dataset.color);
      });
    });

    themePanel.querySelectorAll("[data-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        if (window.applySiteMode) window.applySiteMode(b.dataset.mode);
        const heroImg = document.getElementById("mbHeroImg");
        if (heroImg) {
          heroImg.src = b.dataset.mode === "light" ? lightImageSrc : darkImageSrc;
        }
      });
    });

    themePanel.querySelectorAll("[data-lang]").forEach((b) => {
      b.addEventListener("click", () => {
        if (window.applySiteLanguage) window.applySiteLanguage(b.dataset.lang);
      });
    });

    // قائمة التنقل
    burger.addEventListener("click", () => {
      themePanel.classList.remove("is-open");
      themeBtn.setAttribute("aria-expanded", "false");
      const open = header.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open);
    });

    header.querySelectorAll(".mb-menu a").forEach((link) =>
      link.addEventListener("click", () => {
        header.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      })
    );

    // نافذة التواصل
    document.getElementById("mbContactBtn").addEventListener("click", (e) => {
      e.preventDefault();
      togglePopup(true);
    });
    document.getElementById("mbPopupClose").addEventListener("click", () => togglePopup(false));
    document.addEventListener("keydown", onKey);

    // الفورم
    document.getElementById("mbForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("mbName").value;
      const email = document.getElementById("mbEmail").value;
      const message = document.getElementById("mbMessage").value;

      const subject = encodeURIComponent("رسالة من " + name);
      const body = encodeURIComponent(message + "\n\nالإيميل: " + email);

      window.location.href = "mailto:osama.elzero@gmail.com?subject=" + subject + "&body=" + body;

      document.getElementById("mbNote").textContent = tr("openingMail");
      e.target.reset();
    });

    // زرار الـ CV يفتح نافذة الـ CV المشتركة
    document.getElementById("mbCv").addEventListener("click", (e) => {
      e.preventDefault();
      if (typeof window.toggleCV === "function") window.toggleCV();
    });
  }

  function unmount() {
    const wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;
    wrapper.remove();
    const styleTag = document.getElementById(styleId);
    if (styleTag) styleTag.remove();
    delete document.documentElement.dataset.mobile;
    document.documentElement.style.removeProperty("--mb-vh");
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("click", onDocClick);
    document.body.style.overflow = "";
  }

  function check() {
    if (isMobile()) {
      mount();
      if (window.innerWidth !== lastWidth) setScreenSize();
      updateWords();
    } else {
      unmount();
    }
  }

  // إعادة بناء نسخة الموبايل فوراً عند تغيير اللغة
  window.addEventListener("site:langchange", () => {
    if (isMobile()) {
      unmount();
      mount();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", check);
  } else {
    check();
  }
  window.addEventListener("resize", check);
  window.addEventListener("orientationchange", check);
})();