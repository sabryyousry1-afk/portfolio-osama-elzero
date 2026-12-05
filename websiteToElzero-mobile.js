(() => {
  // ===== إعدادات =====
  const breakpoint = 768;
  const wrapperId = "mobileSite";
  const styleId = "mobileSiteStyle";
  const imageSrc = "osama-elzero-portfolio-bg (1).webp";

  // ===== CSS الموبايل (مكتوب بـ CSS Nesting: كله جوه #mobileSite) =====
  const mobileStyle = `
    :root {
      --mb-bg: #0b0d0f;
      --mb-panel: #12171c;
      --mb-text: #ffffff;
      --mb-muted: #bebcbc;
      --mb-accent: #38bdf8;
      --mb-line: rgba(255, 255, 255, 0.08);
      --mb-vh: 100vh;
      --mb-head: 58px;
      --mb-pad: 20px;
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
        background: rgba(11, 13, 15, 0.35);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom: 1px solid transparent;
        transition: background-color .25s, border-color .25s;
      }

      .mb-header.is-scrolled,
      .mb-header.is-open {
        background: rgba(11, 13, 15, 0.94);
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

      .mb-burger {
        width: 44px;
        height: 44px;
        margin: 0 -10px 0 0;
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
        background: rgba(11, 13, 15, 0.97);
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
        color: var(--mb-bg);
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
        background: linear-gradient(to bottom, rgba(11,13,15,.45) 0%, rgba(11,13,15,0) 32%, rgba(11,13,15,.82) 72%, #0b0d0f 98%);
      }

      .mb-intro__body {
        position: relative;
        z-index: 2;
        width: 100%;
        padding: 0 var(--mb-pad) 36px;
      }

      .mb-intro h1 {
        font-size: clamp(2.5rem, 13vw, 3.6rem);
        line-height: 1;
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
        color: var(--mb-bg);
        background: var(--mb-accent);
        transition: opacity 0.25s ease, transform 0.25s ease;
      }

      .mb-btn:hover {
        opacity: 0.92;
        transform: translateY(-1px);
      }

      .mb-btn--ghost {
        color: var(--mb-text);
        background: rgba(11,13,15,.6);
        border: 1px solid rgba(255,255,255,.22);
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

      /* الكلام: مخفي أول ما تدخل القسم، والجافا سكريبت هي اللي بتتحكم في الظهور وفي pointer-events */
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
        line-height: 1.05;
        letter-spacing: 0.02em;
        text-align: center;
        text-transform: uppercase;
        overflow-wrap: break-word;
        color: var(--mb-accent);
        will-change: transform, opacity;
      }

      .mb-title {
        font-size: 2.2rem;
        line-height: 1.05;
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

      .mb-timeline {
        margin-top: 30px;
        padding-left: 24px;
        border-left: 2px solid rgba(56,189,248,.35);
        display: grid;
        gap: 38px;
      }

      .mb-step {
        position: relative;
      }

      .mb-step::before {
        content: "";
        position: absolute;
        left: -31px;
        top: 6px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: var(--mb-accent);
        box-shadow: 0 0 0 5px var(--mb-bg);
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
        background: #12171c50;
        border: 1px solid var(--mb-line);
        border-radius: 20px;
      }

      .mb-skill i {
        display: block;
        margin-bottom: 14px;
        font-size: 1.7rem;
        color: var(--mb-accent);
      }

      .mb-skill .mb-lead {
        margin: 0 0 10px;
      }

      .mb-skill h3 {
        color: var(--mb-text);
      }

      .mb-soft {
        margin-top: 46px;
      }

      .mb-soft h3 {
        margin-bottom: 8px;
      }

      .mb-soft dl {
        margin: 0;
      }

      .mb-soft dt {
        margin-top: 20px;
        padding-top: 20px;
        border-top: 1px solid var(--mb-line);
        font-weight: 700;
        color: var(--mb-text);
      }

      .mb-soft dd {
        margin: 4px 0 0;
        color: var(--mb-muted);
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
        scroll-padding-left: 50px;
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
        margin-left: 12px;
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
        color: #d2d6d6;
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
        color: var(--mb-bg);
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
        background: rgba(11, 13, 15, 0.97);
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
        background: rgba(11, 13, 15, 0.94);
        border: 0;
        border-radius: 0;
        cursor: pointer;
      }

      .mb-popup__close:active {
        color: var(--mb-accent);
      }

      .mb-popup__title {
        font-size: clamp(3rem, 16vw, 5.5rem);
        font-weight: 800;
        line-height: 0.95;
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
  `;

  // ===== الـ markup بتاع الموبايل =====
  const mobileMarkup = `
    <header class="mb-header" id="mbHeader">
      <a href="#mbTop" class="mb-logo"><i></i>Elzero</a>
      <button class="mb-burger" id="mbBurger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
      <nav class="mb-menu" aria-label="Mobile navigation">
        <a href="#mbAbout">About Me</a>
        <a href="#mbDo">What I Do</a>
        <a href="#mbSkills">My Skills</a>
        <a href="#mbTeaching">Teaching</a>
        <a href="#mbContact">Work With Me</a>
        <a href="#" class="mb-menu__cta" id="mbContactBtn">Contact Me</a>
      </nav>
    </header>

    <section class="mb-intro" id="mbTop">
      <img src="${imageSrc}" alt="Osama Mohamed Portfolio" />
      <div class="mb-intro__body">
        <h1><span class="outline">OSAMA MOHAMED</span></h1>
        <h2>Web Developer &amp; Educational Content Creator</h2>
        <p>Teaching programming in Arabic since 2014.</p>
        <div class="mb-actions">
          <a href="#mbDo" class="mb-btn">View My Work</a>
          <a href="#" class="mb-btn mb-btn--ghost" id="mbCv">Download CV</a>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbAbout">
      <div class="mb-word"><span aria-hidden="true">ABOUT ME</span></div>
      <div class="mb-body">
        <h2 class="mb-title">About Me</h2>
        <div class="mb-rows">
          <div class="mb-row">
            <h3>My Story</h3>
            <p>Osama Elzero is an Egyptian web developer and tech trainer, and one of the most prominent creators of programming educational content in the Arab world.</p>
            <p>He started from zero and became a leading learning source for Arabic speakers without relying on an academic degree in programming.</p>
          </div>
          <div class="mb-row">
            <h3>My Journey</h3>
            <p>His early career was full of lessons, funny moments and difficult situations while moving between jobs, and each one taught him something real.</p>
            <p>Along the way he discovered security gaps in systems and rediscovered his passion for programming and servers, relying on research and continuous self-learning.</p>
            <p>In 2014 he started the Elzero Web School channel, which grew into a large library of free Arabic courses.</p>
          </div>
          <div class="mb-row">
            <h3>My Skills On Graphic Design</h3>
            <p>My experience in graphic design: I started at a company, and I was afraid to say that I was a developer, because I saw the field as far too big for me. But that's a flaw in everyone: being afraid to say what they truly are.</p>
            <p>There were two girls in the design department, the graphic design team. I was nervous because women tend to have the better taste for design, while men are the ones who go into development and programming. But once I got in, I realised they were actually doing very simple things, basics that any graphic designer, in fact anyone, would know.</p>
            <p>Then I joined a company where, for a period, I worked as a graphic designer, until the two girls took their positions and I left. And ever since, I've been a developer.</p>
          </div>
          <div class="mb-row">
            <h3>My Goals</h3>
            <p>He believes programmers should keep learning deeply, so they never become a shallow middleman that AI can easily replace. Also, one of my goals is for all my courses to reach the largest possible number of people, because I'm doing this purely for the sake of God. Wishing everyone success in their field.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbDo">
      <div class="mb-word"><span aria-hidden="true">WHAT I DO</span></div>
      <div class="mb-body">
        <h2 class="mb-title">What I Do</h2>
        <div class="mb-rows">
          <div class="mb-row">
            <h3>The Role</h3>
            <p>A web developer turns ideas and designs into real websites and web apps that work in any browser, from the first line of code to the final page.</p>
            <p>It is a craft of building, testing and improving until everything feels fast and simple for the visitor.</p>
          </div>
          <div class="mb-row">
            <h3>Front End</h3>
            <p>The front-end is everything a visitor sees and touches: layout, colors, buttons, menus and motion.</p>
            <p>It is built with HTML for structure, CSS for design and JavaScript for interaction, and it has to feel right on every screen size.</p>
          </div>
          <div class="mb-row">
            <h3>Back End</h3>
            <p>The back-end is the part behind the curtain. It runs on a server and handles data, logins, payments and messages.</p>
            <p>Languages such as PHP, Python or Node.js work together with a database to keep everything running.</p>
          </div>
          <div class="mb-row">
            <h3>How They Connect</h3>
            <p>The front-end asks and the back-end answers. When a visitor sends a form, the page sends a request, the server processes it, and the result comes back as the page you see.</p>
            <p>A developer who understands both builds sites that are fast, secure and easy to grow.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbSkills">
      <div class="mb-word"><span aria-hidden="true">MY SKILLS</span></div>
      <div class="mb-body">
        <h2 class="mb-title">My Skills</h2>

        <div class="mb-skill">
          <i class="bi bi-code-slash"></i>
          <h3>Front End</h3>
          <p>Front-end development is the part of a website that users see and interact with directly: the layout, buttons, colors, and animations. I turn designs into fast, clean interfaces that work smoothly on every screen, with a focus on user experience and usability, using HTML, CSS, and JavaScript.</p>
          <p>My front-end work is built on attention to detail. I write clean, maintainable code and test every site across mobile, tablet, and desktop so the experience stays consistent. My goal is for every visitor to feel that the site is fast, clear, and comfortable from the very first second.</p>
        </div>

        <div class="mb-skill">
          <i class="bi bi-hdd-stack"></i>
          <h3>Back End</h3>
          <p>Back-end development is the hidden engine behind every website. It handles data processing and storage, and manages servers and databases. It connects the interface users see with real information, making sure every request is answered quickly and correctly.</p>
          <p>In back-end work, I focus on writing clean, secure code, building clear and easy-to-use APIs, and protecting user data. My goal is for the system to be fast, stable, and easy to scale as the project grows.</p>
        </div>

        <div class="mb-skill">
          <i class="bi bi-lightbulb"></i>
          <h3>Out Side The Fields</h3>
          <div class="skill-out-the-fields">
            <h4>Simplifying the Complex:</h4>
            <p>I explain even the hardest concepts in a way anyone can follow.</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>Self-learning:</h4>
            <p>I started from zero and built my skills on my own, without a university degree.</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>Communication:</h4>
            <p>Years of teaching and content creation taught me to speak clearly and patiently.</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>Problem-solving:</h4>
            <p>I enjoy challenges, logic, and brain games.</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>Adaptability:</h4>
            <p>I worked in graphic design before development, and I adjust easily to any field.</p>
          </div>
          <div class="skill-out-the-fields">
            <h4>Self-confidence:</h4>
            <p>I learned that fear of owning who you are is the biggest obstacle.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbTeaching">
      <div class="mb-word"><span aria-hidden="true">TEACHING</span></div>
      <div class="mb-body">
        <h2 class="mb-title">Teaching</h2>
        <p class="mb-lead">The Elzero Web School channel has been teaching programming in Arabic since 2014.</p>
        <div class="mb-stats">
          <div><strong>1.9M+</strong><span>Subscribers</span></div>
          <div><strong>200M+</strong><span>Views</span></div>
          <div><strong>2,800+</strong><span>Videos</span></div>
        </div>

        <h3 class="mb-sub">What Students Say</h3>
        <div class="mb-quotes">
          <blockquote class="mb-quote"><p>“Thanks to God, and then to you, i found a good job and applied for residency in Australia.”</p><cite>Ahmad, From the JavaScript course</cite></blockquote>
          <blockquote class="mb-quote"><p>“I already have experience in python, yet i still followed the course because it's very useful.”</p><cite>Abdallah, From the Python course</cite></blockquote>
          <blockquote class="mb-quote"><p>“Thank you so much, May God bless your parents and reward you for this Knowledge.”</p><cite>Mia, From the React.js course</cite></blockquote>
          <blockquote class="mb-quote"><p>“This is the first course in my life that i truly enjoyed and benefited from. i'm very happy and satisfied with my experience, thanks osama.”</p><cite>Shahd, From the C++ course</cite></blockquote>
          <blockquote class="mb-quote"><p>“Besides your detailed explanations, the best thing about you is that you have your followers send blessings upon the prophet at the start of the video.”</p><cite>Lithy, From the HTML course</cite></blockquote>
          <blockquote class="mb-quote"><p>“May God give you strength and reward you with all good. Honestly, you're a legend”</p><cite>Aser, From the CSS course</cite></blockquote>
        </div>

        <h3 class="mb-sub">The Community</h3>
        <p>Learning is better together. Students share projects, ask questions and help each other along the way.</p>
        <p>Add the real links here: Telegram, Facebook group, or wherever the community lives.</p>

        <h3 class="mb-sub">Knowledge Should Be Free</h3>
        <p>Life is short, start learning. That is the idea behind the channel.</p>
        <p>Full video courses in Arabic, from HTML and CSS to JavaScript, available for anyone to watch for free.</p>
        <div class="mb-links">
          <a href="https://elzero.org" target="_blank" rel="noopener">Elzero.org</a>
          <a href="https://www.youtube.com/@ElzeroWebSchool" target="_blank" rel="noopener">Elzero Web School</a>
        </div>
      </div>
    </section>

    <section class="mb-section" id="mbContact">
      <div class="mb-word"><span aria-hidden="true">WORK WITH ME</span></div>
      <div class="mb-body">
        <h2 class="mb-title">Work With Me</h2>
        <p class="mb-lead">Let's Go</p>
        <form class="mb-form" id="mbForm">
          <div>
            <label for="mbName">Your Name:</label>
            <input type="text" id="mbName" name="name" required placeholder="Enter your name" spellcheck="false" autocomplete="name">
          </div>
          <div>
            <label for="mbEmail">Your Email:</label>
            <input type="email" id="mbEmail" name="email" required placeholder="Enter your email" spellcheck="false" autocomplete="email">
          </div>
          <div>
            <label for="mbMessage">Your Message:</label>
            <textarea id="mbMessage" name="message" required placeholder="Enter your message" spellcheck="false"></textarea>
          </div>
          <button type="submit">Send Message</button>
          <p class="mb-note" id="mbNote" role="status"></p>
        </form>
      </div>
    </section>

    <footer class="mb-footer">
      <p>Designed &amp; built by <strong>Osama Elzero &amp; Sabry Yousry</strong></p>
      <div class="mb-social">
        <a href="https://www.youtube.com/@ElzeroWebSchool" target="_blank" rel="noopener" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
        <a href="https://elzero.org" target="_blank" rel="noopener" aria-label="Website"><i class="bi bi-globe"></i></a>
      </div>
    </footer>

    <div class="mb-popup" id="mbPopup" role="dialog" aria-modal="true" aria-labelledby="mbPopupTitle" aria-hidden="true">
      <button class="mb-popup__close" type="button" id="mbPopupClose" aria-label="Close"><span>Close</span><i class="bi bi-x-lg"></i></button>
      <div>
        <h2 class="mb-popup__title" id="mbPopupTitle">Contact</h2>
        <p class="mb-popup__sub">Pick the platform you like and send me a message.</p>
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

  // الكلمة الكبيرة بتتلاشى، وبعدها الكلام يظهر بخفة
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
      // الإصلاح: "auto" بدل "" عشان الفورم والزراير يشتغلوا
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

  // ===== نافذة التواصل: فتح / قفل =====
  function togglePopup(force) {
    const popup = document.getElementById("mbPopup");
    if (!popup) return;
    const open = typeof force === "boolean" ? force : !popup.classList.contains("is-open");
    popup.classList.toggle("is-open", open);
    popup.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function onKey(e) {
    if (e.key === "Escape") togglePopup(false);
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
    wrapper.innerHTML = mobileMarkup;
    document.body.prepend(wrapper);

    document.documentElement.dataset.mobile = "on";
    setScreenSize();
    onScroll();
    updateWords();
    window.addEventListener("scroll", onScroll, { passive: true });

    // القايمة
    const header = document.getElementById("mbHeader");
    const burger = document.getElementById("mbBurger");
    burger.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open);
    });
    header.querySelectorAll(".mb-menu a").forEach((link) =>
      link.addEventListener("click", () => {
        header.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      })
    );

    // نافذة التواصل (رجّعتها، كانت اتمسحت)
    document.getElementById("mbContactBtn").addEventListener("click", (e) => {
      e.preventDefault();
      togglePopup(true);
    });
    document.getElementById("mbPopupClose").addEventListener("click", () => togglePopup(false));
    document.addEventListener("keydown", onKey);

    // الفورم (mailto)
    document.getElementById("mbForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("mbName").value;
      const email = document.getElementById("mbEmail").value;
      const message = document.getElementById("mbMessage").value;

      const subject = encodeURIComponent("رسالة من " + name);
      const body = encodeURIComponent(message + "\n\nالإيميل: " + email);

      window.location.href = "mailto:osama.elzero@gmail.com?subject=" + subject + "&body=" + body;

      document.getElementById("mbNote").textContent = "Opening your email app...";
      e.target.reset();
    });

    // زرار الـ CV (حط الرابط الحقيقي بدل #)
    document.getElementById("mbCv").addEventListener("click", (e) => e.preventDefault());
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

  // ===== التشغيل =====
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", check);
  } else {
    check();
  }
  window.addEventListener("resize", check);
  window.addEventListener("orientationchange", check);
})();