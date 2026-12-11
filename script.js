(() => {
  "use strict";

  const weddingDate = new Date("2026-12-19T13:30:00+09:00");
  const pad = value => String(value).padStart(2, "0");

  function updateCountdown() {
    const diff = Math.max(0, weddingDate.getTime() - Date.now());
    const values = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60
    };
    Object.entries(values).forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node) node.textContent = pad(value);
    });
  }

  function buildCalendar() {
    const grid = document.getElementById("days-grid");
    if (!grid || grid.dataset.ready === "true") return;
    // 1 декабря 2026 — вторник; календарь начинается с понедельника.
    const firstDayOffset = (new Date(2026, 11, 1).getDay() + 6) % 7;
    for (let i = 0; i < firstDayOffset; i++) {
      const blank = document.createElement("span");
      blank.setAttribute("aria-hidden", "true");
      grid.appendChild(blank);
    }
    for (let day = 1; day <= 31; day++) {
      const cell = document.createElement("span");
      cell.textContent = day;
      if (day === 19) {
        cell.className = "wedding-day";
        cell.setAttribute("aria-label", "День свадьбы, 19 декабря");
        cell.setAttribute("aria-current", "date");
      }
      grid.appendChild(cell);
    }
    grid.dataset.ready = "true";
  }

  function setupMenu() {
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    if (!menuButton || !nav) return;

    const closeMenu = () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Открыть меню");
    };

    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.setAttribute("aria-label", opened ? "Закрыть меню" : "Открыть меню");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    }, { passive: true });
  }

  function setupRevealAnimations() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(
      ".welcome, .countdown, .story, .schedule, .location, .gift, .note, .calendar-section, .rsvp, .polaroid, .venue-card, .paper-card, .calendar, .google-form-wrapper, footer"
    );
    targets.forEach((element, index) => {
      element.classList.add("reveal-on-scroll");
      element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });

    targets.forEach(element => observer.observe(element));
  }

  function init() {
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
    buildCalendar();
    setupMenu();
    setupRevealAnimations();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
