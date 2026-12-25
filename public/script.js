const projects = {
  campus: {
    title: "Smart Campus Management System",
    overview: "An academic full-stack project built around campus information and workflow management.",
    github: "https://github.com/pankajkumarsah6000/Smart-Campus-Management-System",
    process: [
      "Organized role-based access for students, faculty, administrators and parents.",
      "Connected key campus workflows such as attendance, exams, fees and timetables.",
      "Built an interface for clear navigation across campus information."
    ]
  },
  zomato: {
    title: "Zomato AI Data Engineering",
    overview: "A data engineering project that moves Zomato-style data through a medallion warehouse architecture and exposes AI-powered analytics.",
    github: "https://github.com/pankajkumarsah6000/zomato-ai-data-engineering-end-to-end-project-main",
    process: [
      "Loaded source CSV data into Amazon S3 and used Snowflake storage integration to load RAW tables.",
      "Built dbt staging views and business-ready marts across the Silver and Gold layers.",
      "Orchestrated loading and transformation with Apache Airflow and added AI review, RAG and text-to-SQL workflows."
    ]
  },
  exam: {
    title: "Online Exam System",
    overview: "A web application for setting up online quizzes and managing student, admin and result workflows.",
    github: "https://github.com/pankajkumarsah6000/Online-Exam-System",
    process: [
      "Built student and admin login workflows with PHP and MySQL.",
      "Connected quiz setup and student examination flows.",
      "Included result and feedback management screens."
    ]
  }
};

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const projectFilters = document.querySelector(".project-filters");
const projectCards = [...document.querySelectorAll(".project-card")];
const emptyProjects = document.querySelector("#empty-projects");
const modalBackdrop = document.querySelector("#modal-backdrop");
const caseModal = document.querySelector("#case-modal");
const modalClose = document.querySelector("#modal-close");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
let previousFocus = null;

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "☼" : "☾";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
}

let savedTheme = null;
try {
  savedTheme = window.localStorage.getItem("portfolio-theme");
} catch (error) {
  console.warn("Could not read the saved theme preference:", error);
}
setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));

themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    window.localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    console.warn("Could not save the theme preference:", error);
  }
});

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  primaryNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeNavigation();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 720) closeNavigation();
});

projectFilters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  const filter = button.dataset.filter;
  projectFilters.querySelectorAll("button[data-filter]").forEach((filterButton) => {
    const isActive = filterButton === button;
    filterButton.classList.toggle("active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });

  let visibleCount = 0;
  projectCards.forEach((card) => {
    const categories = card.dataset.categories.split(",").map((category) => category.trim());
    card.hidden = filter !== "All" && !categories.includes(filter);
    if (!card.hidden) visibleCount += 1;
  });

  document.querySelector("#empty-filter").textContent = filter;
  emptyProjects.hidden = visibleCount !== 0;
});

function closeCaseStudy() {
  modalBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
  if (previousFocus) previousFocus.focus();
}

document.querySelector("#project-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-case]");
  if (!button) return;

  const project = projects[button.dataset.case];
  if (!project) return;

  previousFocus = button;
  document.querySelector("#case-title").textContent = project.title;
  document.querySelector("#case-overview").textContent = project.overview;
  document.querySelector("#case-repository").href = project.github;

  const processList = document.querySelector("#case-process");
  processList.replaceChildren();
  project.process.forEach((step) => {
    const item = document.createElement("li");
    const check = document.createElement("span");
    check.className = "case-check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";
    item.append(check, document.createTextNode(` ${step}`));
    processList.append(item);
  });

  modalBackdrop.hidden = false;
  document.body.classList.add("modal-open");
  modalClose.focus();
});

modalClose.addEventListener("click", closeCaseStudy);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeCaseStudy();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
    if (!modalBackdrop.hidden) closeCaseStudy();
  }

  if (event.key === "Tab" && !modalBackdrop.hidden) {
    const focusable = [...caseModal.querySelectorAll("button, a[href]")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  document.documentElement.classList.add("js-motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const button = contactForm.querySelector('button[type="submit"]');
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  formStatus.textContent = "Sending your message…";
  delete formStatus.dataset.state;

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm)
    });
    if (!response.ok) throw new Error(`Contact form request failed with status ${response.status}`);
    formStatus.textContent = "Thanks — your message has been sent.";
    contactForm.reset();
  } catch (error) {
    console.error("Unable to send contact form:", error);
    formStatus.dataset.state = "error";
    formStatus.textContent = "Could not send right now. Please email me directly instead.";
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
});
