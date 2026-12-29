// حل التاسك على قالب أحمد حسن (Vanilla JS)

// 1) ScrollSpy للـ Navbar
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#header .nav-links a[href^='#']");

function setActiveNav() {
  let activeId = "hero-section";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 160) {
      activeId = sec.id;
    }
  });
  navLinks.forEach((link) => {
    const match = link.getAttribute("href") === "#" + activeId;
    link.classList.toggle("text-primary", match);
    link.classList.toggle("font-bold", match);
  });
}
window.addEventListener("scroll", setActiveNav);
setActiveNav();

// 2) Dark / Light Mode (كلاس dark على html)
const htmlTag = document.documentElement;
const themeBtn = document.getElementById("theme-toggle-button");

function syncThemeBtn() {
  if (!themeBtn) return;
  themeBtn.setAttribute("aria-pressed", String(htmlTag.classList.contains("dark")));
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") htmlTag.classList.remove("dark");
if (savedTheme === "dark") htmlTag.classList.add("dark");
syncThemeBtn();

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    htmlTag.classList.toggle("dark");
    localStorage.setItem("theme", htmlTag.classList.contains("dark") ? "dark" : "light");
    syncThemeBtn();
  });
}

// 3) فلترة Portfolio Tabs
const filterBtns = document.querySelectorAll(".portfolio-filter");
const portfolioCards = document.querySelectorAll(".portfolio-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
      b.classList.toggle("bg-gradient-to-r", active);
      b.classList.toggle("from-primary", active);
      b.classList.toggle("to-secondary", active);
      b.classList.toggle("text-white", active);
    });
    portfolioCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// 4) Testimonials Carousel
const track = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const prevBtn = document.getElementById("prev-testimonial");
const nextBtn = document.getElementById("next-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");
let slideIdx = 0;

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function updateCarousel() {
  if (!track || !cards.length) return;
  const visible = getVisibleCount();
  const maxIdx = Math.max(0, cards.length - visible);
  if (slideIdx > maxIdx) slideIdx = 0;
  if (slideIdx < 0) slideIdx = maxIdx;
  track.style.transform = `translateX(${slideIdx * (100 / visible)}%)`;
  indicators.forEach((dot, i) => {
    const active = i === slideIdx;
    dot.setAttribute("aria-selected", String(active));
    dot.classList.toggle("bg-primary", active);
  });
}

if (nextBtn) nextBtn.addEventListener("click", () => { slideIdx += 1; updateCarousel(); });
if (prevBtn) prevBtn.addEventListener("click", () => { slideIdx -= 1; updateCarousel(); });
indicators.forEach((dot) => dot.addEventListener("click", () => { slideIdx = Number(dot.dataset.index) || 0; updateCarousel(); }));
window.addEventListener("resize", updateCarousel);
updateCarousel();

// 5) Settings Sidebar (الألوان والخطوط)
const settingsBtn = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettingsBtn = document.getElementById("close-settings");
const resetSettingsBtn = document.getElementById("reset-settings");
const colorsGrid = document.getElementById("theme-colors-grid");
const fontOptions = document.querySelectorAll(".font-option");

const palette = ["#6366f1", "#2563eb", "#10b981", "#e11d48", "#f59e0b", "#9333ea", "#06b6d4", "#ea580c"];

function applyColor(hex) {
  htmlTag.style.setProperty("--color-primary", hex);
  htmlTag.style.setProperty("--primary", hex);
  localStorage.setItem("themeColor", hex);
}

function applyFont(key) {
  const fonts = {
    alexandria: '"Alexandria", sans-serif',
    tajawal: '"Tajawal", sans-serif',
    cairo: '"Cairo", sans-serif'
  };
  document.body.style.fontFamily = fonts[key] || fonts.tajawal;
  localStorage.setItem("themeFont", key);
  fontOptions.forEach((btn) => btn.classList.toggle("border-primary", btn.dataset.font === key));
}

if (colorsGrid) {
  palette.forEach((hex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "w-full h-10 rounded-xl cursor-pointer";
    btn.style.backgroundColor = hex;
    btn.addEventListener("click", () => applyColor(hex));
    colorsGrid.appendChild(btn);
  });
}

fontOptions.forEach((btn) => btn.addEventListener("click", () => applyFont(btn.dataset.font)));

function toggleSidebar(open) {
  if (!settingsSidebar || !settingsBtn) return;
  settingsSidebar.classList.toggle("translate-x-full", !open);
  settingsSidebar.setAttribute("aria-hidden", String(!open));
  settingsBtn.setAttribute("aria-expanded", String(open));
}

if (settingsBtn) settingsBtn.addEventListener("click", () => toggleSidebar(settingsSidebar.classList.contains("translate-x-full")));
if (closeSettingsBtn) closeSettingsBtn.addEventListener("click", () => toggleSidebar(false));
if (resetSettingsBtn) {
  resetSettingsBtn.addEventListener("click", () => {
    localStorage.removeItem("themeColor");
    localStorage.removeItem("themeFont");
    applyColor("#6366f1");
    applyFont("tajawal");
  });
}

applyColor(localStorage.getItem("themeColor") || "#6366f1");
applyFont(localStorage.getItem("themeFont") || "tajawal");

// 6) Scroll to Top Button
const scrollTopBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", () => {
  if (!scrollTopBtn) return;
  const show = window.scrollY > 350;
  scrollTopBtn.classList.toggle("opacity-0", !show);
  scrollTopBtn.classList.toggle("invisible", !show);
});
if (scrollTopBtn) scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const contactForm = document.querySelector("#contact form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("تم إرسال رسالتك بنجاح!");
    contactForm.reset();
  });
}
