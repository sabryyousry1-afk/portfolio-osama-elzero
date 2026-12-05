// ================= أدوات مساعدة =================
const heroRotator = document.getElementById("heroRotator");

if (heroRotator) {
  const items = heroRotator.querySelectorAll(".rotator__item");
  const delay = 2500; // كل قد إيه تتبدل (بالملي ثانية)
  let current = 0;

  if (items.length > 1) {
    setInterval(() => {
      const old = items[current];
      current = (current + 1) % items.length;
      const next = items[current];

      old.classList.remove("is-active");
      old.classList.add("is-leaving"); // القديمة تطلع لفوق
      next.classList.add("is-active"); // الجديدة تيجي من تحت

      setTimeout(() => old.classList.remove("is-leaving"), 700);
    }, delay);
  }
}
// بتحط الـ <style> في الـ <head> مرة واحدة بس (مهما فتحت المودال كذا مرة)
function injectStyle(id, css) {
  if (document.getElementById(id)) return;
  const tag = document.createElement("style");
  tag.id = id;
  tag.textContent = css;
  document.head.appendChild(tag);
}

// ================= ستايل مشترك: Contact + CV =================
injectStyle("modalsStyle", `
/* مؤشر الضغط للأزرار */
.main-btn,
.main-btn1,
.main-btn2 {
  cursor: pointer;
}

/* الخلفية */
.contact-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  overflow-y: auto;
  background: rgba(11, 13, 15, 0.96);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.35s ease, visibility 0.35s ease;
}

.contact-modal.open {
  opacity: 1;
  visibility: visible;
}

/* الشاشات الكبيرة: العنوان شمال والقايمة يمين */
.contact-dialog {
  position: relative;
  min-height: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 110px 40px 60px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

/* زرار الإغلاق */
.contact-modal .contact-close {
  position: absolute;
  top: 28px;
  right: 40px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 8px 0;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  color: var(--muted, #bebcbc);
  background: none;
  border: 0;
  border-radius: 0;
  cursor: pointer;
  transition: color 0.25s ease;
}

.contact-modal .contact-close:hover {
  color: var(--color10, #38bdf8);
}

.contact-modal .contact-close i {
  color: inherit;
  font-size: 16px;
}

.contact-title {
  margin: 0;
  font-size: clamp(3.5rem, 9vw, 8rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--color10, #38bdf8);
}

.contact-sub {
  margin: 28px 0 0;
  max-width: 30ch;
  font-size: 18px;
  line-height: 1.7;
  color: var(--muted, #bebcbc);
}

.contact-list {
  border-top: 1px solid var(--line, rgba(255, 255, 255, 0.08));
}

.contact-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 22px 0;
  text-decoration: none;
  color: var(--color30, #ffffff);
  border-bottom: 1px solid var(--line, rgba(255, 255, 255, 0.08));
  transition: padding 0.3s ease, color 0.25s ease;
}

.contact-link span {
  font-size: clamp(1.5rem, 2.6vw, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.contact-link i {
  font-size: 22px;
  color: var(--muted, #bebcbc);
  transition: color 0.25s ease;
}

.contact-link:hover {
  padding-left: 14px;
  color: var(--color10, #38bdf8);
}

.contact-link:hover i {
  color: var(--color10, #38bdf8);
}

/* معاينة الـ CV */
.cv-preview {
  display: block;
  width: 100%;
  height: 320px;
  margin-top: 24px;
  border: 1px solid var(--line, rgba(255, 255, 255, 0.08));
  border-radius: 12px;
  background: #fff;
}

/* الموبايل: عمود واحد */
@media (max-width: 768px) {
  .contact-dialog {
    grid-template-columns: 1fr;
    gap: 40px;
    align-items: start;
    padding: 90px 20px 40px;
  }

  .contact-modal .contact-close {
    top: 16px;
    right: 20px;
  }

  .contact-title {
    font-size: clamp(3rem, 16vw, 5rem);
  }
    .contact-title2{
    font-size: 60px;
    color: #38bdf8;
    }

  .contact-sub {
    margin-top: 18px;
    font-size: 16px;
  }

  .contact-link {
    padding: 18px 0;
  }
}
`);

// ================= نافذة Contact =================
const PopupContactElzero = `
<div class="contact-modal" id="contactModal" aria-hidden="true">
  <div class="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contactTitle">

    <button class="contact-close" type="button" aria-label="Close" id="exitContact">
      <span>Close</span><i class="bi bi-x-lg"></i>
    </button>

    <div class="contact-intro">
      <h2 class="contact-title" id="contactTitle">Contact<br>Me</h2>
      <p class="contact-sub">Pick the platform you like and send me a message.</p>
    </div>

    <nav class="contact-list" aria-label="Contact platforms">
      <a href="https://www.linkedin.com/in/OsamaElzero" target="_blank" rel="noopener noreferrer" class="contact-link">
        <span>LinkedIn</span><i class="bi bi-linkedin"></i>
      </a>
      <a href="https://x.com/Osama_Elzero" target="_blank" rel="noopener noreferrer" class="contact-link">
        <span>X (twitter)</span><i class="bi bi-twitter"></i>
      </a>
      <a href="mailto:osama.elzero@gmail.com" class="contact-link">
        <span>Gmail</span><i class="bi bi-envelope"></i>
      </a>
      <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" class="contact-link">
        <span>Facebook</span><i class="bi bi-facebook"></i>
      </a>
      <a href="https://www.instagram.com/osama_elzero" target="_blank" rel="noopener noreferrer" class="contact-link">
        <span>Instagram</span><i class="bi bi-instagram"></i>
      </a>
    </nav>

  </div>
</div>
`;

function toggleContact() {
  const modal = document.getElementById("contactModal");

  if (modal) {
    modal.remove(); // موجود؟ اقفله
  } else {
    document.body.insertAdjacentHTML("beforeend", PopupContactElzero);
    document.getElementById("contactModal").classList.add("open"); // مش موجود؟ افتحه
    document.getElementById("exitContact").addEventListener("click", toggleContact);
  }
}

// ================= نافذة الـ CV =================
const PopupCVElzero = `
<div class="contact-modal" id="CVModal" aria-hidden="true">
  <div class="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="cvTitle">

    <button class="contact-close" type="button" aria-label="Close" id="exitCV">
      <span>Close</span><i class="bi bi-x-lg"></i>
    </button>

    <div class="contact-intro">
      <h2 class="contact-title" id="cvTitle">My CV</h2>
      <p class="contact-sub">Get to download my CV.</p>
    </div>

    <nav class="contact-list" aria-label="CV">
      <!-- غيّر cv.pdf لاسم ملف الـ CV الحقيقي (وحطه في نفس فولدر الموقع) -->
      <a href="cv.pdf" download class="contact-link">
        <span>Download PDF</span><i class="bi bi-download"></i>
      </a>
      <a href="cv.otd" download class="contact-link">
        <span>Download OTD</span><i class="bi bi-download"></i>
      </a>

      
<h4 class="contact-title2" id="cvTitle">Check My CV</h4>
      <!-- معاينة صغيرة للـ CV (غيّر cv.pdf لاسم الملف الحقيقي) -->
      <iframe class="cv-preview" src="cv.pdf#toolbar=0&navpanes=0&view=FitH" title="CV preview" loading="lazy"></iframe>
    </nav>

  </div>
</div>
`;

function toggleCV() {
  const modal = document.getElementById("CVModal");

  if (modal) {
    modal.remove();
  } else {
    document.body.insertAdjacentHTML("beforeend", PopupCVElzero);
    document.getElementById("CVModal").classList.add("open");
    document.getElementById("exitCV").addEventListener("click", toggleCV);
  }
}

// قفل أي مودال (Contact / CV) بزرار Escape
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const contact = document.getElementById("contactModal");
  const cv = document.getElementById("CVModal");
  if (contact) contact.remove();
  if (cv) cv.remove();
});

// ================= فورم Work With Me (بيفتح الإيميل) =================
const workForm = document.getElementById("work-with-me");

if (workForm) {
  workForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = `New message from ${name}`;
    const body = `${message}\n\nFrom: ${name} (${email})`;
    window.location.href =
      `mailto:osama.elzero@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// ================= صفحة My Work =================
const myWorkBtn = document.getElementById("myWork");

injectStyle("worksPageStyle", `
.works-page {
  margin-top: 30px;
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  padding: 28px 24px;
  overflow-y: auto;
  background-color: #090d16;
  color: #f8fafc;
  opacity: 0;
  visibility: hidden;
  transform: translateY(18px);
  transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
}

.works-page.open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.works-page__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.works-page__title {
  margin: 0;
  font-size: 28px;
  font-weight: 800;
}

.works-page__title span {
  color: #38bdf8;
}

.works-page__close {
  width: 50px !important;
  height: 50px !important;
  padding-right: 31px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.05);
  color: #f8fafc;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
}

.works-page__body {
  flex: 1;
}
`);

const worksPageTemplate = `
<section class="works-page" id="worksPage" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="worksPageTitle">
  <header class="works-page__header">
    <h2 class="works-page__title" id="worksPageTitle">My <span>Work</span></h2>
    <button type="button" class="works-page__close" id="closeWorksPage" aria-label="Close">
      &times;
    </button>
  </header>

  <main class="works-page__body" id="projectsContainer">
    <!-- ضع مشاريعك هنا لاحقاً -->
  </main>
</section>
`;

let closeWorksTimer = null;

function openWorksPage(event) {
  if (event) event.preventDefault();
  clearTimeout(closeWorksTimer);

  let page = document.getElementById("worksPage");
  if (!page) {
    document.body.insertAdjacentHTML("beforeend", worksPageTemplate);
    page = document.getElementById("worksPage");

    const closeBtn = page.querySelector("#closeWorksPage");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeWorksPage);
    }
  }

  document.body.style.overflow = "hidden";
  page.setAttribute("aria-hidden", "false");

  requestAnimationFrame(() => {
    page.classList.add("open");
  });

  document.addEventListener("keydown", handleWorksEscape);
}

function closeWorksPage() {
  const page = document.getElementById("worksPage");
  if (!page) return;

  page.classList.remove("open");
  page.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.removeEventListener("keydown", handleWorksEscape);

  closeWorksTimer = setTimeout(() => {
    const currentPage = document.getElementById("worksPage");
    if (currentPage && !currentPage.classList.contains("open")) {
      currentPage.remove();
    }
  }, 300);
}

function handleWorksEscape(event) {
  if (event.key === "Escape") {
    closeWorksPage();
  }
}

if (myWorkBtn) {
  myWorkBtn.addEventListener("click", openWorksPage);
}