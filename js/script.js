// Tells the CSS that JavaScript is running (used by scroll reveal)
document.documentElement.classList.add("js");

// Shows a short message at the bottom of the screen
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ===== 1. Mobile hamburger menu ===== */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
// Close the menu after choosing a link (smooth scrolling is done in CSS)
navLinks.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ===== 2. Dark / light mode ===== */
const themeToggle = document.getElementById("themeToggle");

function setTheme(light) {
  document.documentElement.classList.toggle("light", light);
  themeToggle.textContent = light ? "Dark" : "Light";
  themeToggle.setAttribute("aria-label", "Switch to " + (light ? "dark" : "light") + " mode");
}
// try/catch: some browsers block storage for local files
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
setTheme(savedTheme === "light");

themeToggle.addEventListener("click", () => {
  const light = !document.documentElement.classList.contains("light");
  setTheme(light);
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
});

/* ===== 3. Typing animation (edit the phrases) ===== */
const phrases = ["learning to code", "building small projects", "practising problem-solving", "exploring web development"];
const typing = document.getElementById("typing");
let phraseIndex = 0;
let letterCount = 0;
let deleting = false;

function type() {
  const phrase = phrases[phraseIndex];
  letterCount += deleting ? -1 : 1;
  typing.textContent = phrase.slice(0, letterCount);

  let delay = deleting ? 40 : 80;
  if (!deleting && letterCount === phrase.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && letterCount === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }
  setTimeout(type, delay);
}
// Skip the animation if the visitor prefers less motion
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typing.textContent = "";
  type();
}

/* ===== 4. Scroll: active link and back-to-top button ===== */
const sections = document.querySelectorAll("main section");
const backTop = document.getElementById("backTop");

function onScroll() {
  let current = "home";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 120) current = section.id;
  });
  // At the very bottom, always highlight the last section
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact";
  // Education has no menu item, so it counts as Activities
  if (current === "education") current = "activities";

  navLinks.querySelectorAll("a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
  backTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
onScroll();
backTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

/* ===== 5. Scroll reveal ===== */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -60px 0px" }); // no threshold: tall sections still appear
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

/* ===== 6. Filter buttons (achievements and projects) ===== */
document.querySelectorAll(".filters").forEach((group) => {
  group.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    group.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === button));

    const filter = button.dataset.filter;
    document.querySelectorAll(group.dataset.target + " .item").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

/* ===== 7. Project and achievement links ===== */
document.querySelectorAll("[data-link]").forEach((button) => {
  button.addEventListener("click", () => {
    const url = button.dataset.link;
    if (!url) showToast("Link not added yet.");
    else if (url.startsWith("#")) window.location.hash = url;
    else window.open(url, "_blank", "noopener");
  });
});

/* ===== 8. Download resume ===== */
// Put your PDF at assets/resume.pdf, then change this to true
const hasResume = false;

document.getElementById("resumeBtn").addEventListener("click", () => {
  if (!hasResume) {
    showToast("Resume not added yet.");
    return;
  }
  const link = document.createElement("a");
  link.href = "assets/resume.pdf";
  link.download = "Alfred-Robin-Mathew-Resume.pdf";
  link.click();
});

/* ===== 9. Certificate preview popup ===== */
const modal = document.getElementById("certModal");
const modalImg = document.getElementById("modalImg");

document.querySelectorAll(".view-cert").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".cert");
    const image = card.querySelector("img");
    document.getElementById("modalTitle").textContent = card.querySelector("h3").textContent;
    modalImg.src = image.src;
    modalImg.alt = image.alt;
    modal.showModal();
  });
});
document.getElementById("modalClose").addEventListener("click", () => modal.close());
// Clicking the dark area outside the popup also closes it
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ===== 10. Contact form validation ===== */
const form = document.getElementById("contactForm");
const fields = ["name", "email", "subject", "message"];

// Returns an error message, or "" if the value is fine
function checkField(id) {
  const value = document.getElementById(id).value.trim();
  if (value === "") return "Please enter your " + id + ".";
  if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter an email like name@example.com.";
  if (id === "message" && value.length < 10) return "Write at least 10 characters.";
  return "";
}
function showError(id) {
  const message = checkField(id);
  const input = document.getElementById(id);
  document.getElementById(id + "Error").textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "");
  return message === "";
}
fields.forEach((id) => {
  document.getElementById(id).addEventListener("input", (e) => {
    if (e.target.classList.contains("invalid")) showError(id);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = fields.map(showError);
  if (results.includes(false)) {
    form.querySelector(".invalid").focus();
    return;
  }
  const value = (id) => encodeURIComponent(document.getElementById(id).value.trim());
  const to = document.getElementById("emailLink").getAttribute("href");
  const body = value("message") + "%0D%0A%0D%0AFrom: " + value("name") + " (" + value("email") + ")";
  window.location.href = to + "?subject=" + value("subject") + "&body=" + body;
  document.getElementById("formStatus").textContent =
    "Draft requested in your email app. Nothing is sent until you press Send there.";
});

document.getElementById("year").textContent = new Date().getFullYear();

/* ===== 11. Gentle parallax on the web graphic ===== */
const web = document.getElementById("web");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("scroll", () => {
    if (window.scrollY < 900) web.style.transform = "translateY(" + window.scrollY * 0.12 + "px)";
  });
}
