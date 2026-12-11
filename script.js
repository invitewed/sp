// Свадьба: 19 декабря 2026 года, часовой пояс +09:00.
const weddingDate = new Date("2026-12-19T13:30:00+09:00");
const pad = n => String(n).padStart(2, "0");

function updateCountdown() {
  const diff = Math.max(0, weddingDate.getTime() - Date.now());
  document.getElementById("days").textContent = pad(Math.floor(diff / 86400000));
  document.getElementById("hours").textContent = pad(Math.floor(diff / 3600000) % 24);
  document.getElementById("minutes").textContent = pad(Math.floor(diff / 60000) % 60);
  document.getElementById("seconds").textContent = pad(Math.floor(diff / 1000) % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Календарь на декабрь 2026 года (неделя начинается с понедельника).
const grid = document.getElementById("days-grid");
grid.appendChild(document.createElement("span"));
for (let day = 1; day <= 31; day++) {
  const cell = document.createElement("button");
  cell.type = "button";
  cell.textContent = day;
  if (day === 19) {
    cell.className = "wedding-day";
    cell.setAttribute("aria-label", "День свадьбы, 19 декабря");
  }
  grid.appendChild(cell);
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// После публикации Google Apps Script вставьте сюда URL веб-приложения (/exec).
// Пример: https://script.google.com/macros/s/ВАШ_ID/exec
const RSVP_ENDPOINT = "PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";

const form = document.getElementById("rsvp-form");
const formMessage = document.getElementById("form-message");
const submitButton = form.querySelector("button[type='submit']");

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  // Honeypot: тихо отбрасываем автоматические спам-отправки.
  if (formData.get("website")) return;

  if (!RSVP_ENDPOINT.startsWith("https://script.google.com/macros/s/") || !RSVP_ENDPOINT.endsWith("/exec")) {
    formMessage.textContent = "Форма ещё не подключена. Организаторам нужно завершить настройку приёма ответов.";
    formMessage.classList.add("is-error");
    return;
  }

  const payload = {
    name: String(formData.get("name") || "").trim(),
    attendance: String(formData.get("attendance") || ""),
    guests: Number(formData.get("guests") || 1),
    comment: String(formData.get("comment") || "").trim(),
    submittedAt: new Date().toISOString()
  };

  submitButton.disabled = true;
  submitButton.textContent = "Отправляем…";
  formMessage.textContent = "";
  formMessage.classList.remove("is-error", "is-success");

  try {
    // Google Apps Script принимает текстовый POST; no-cors не требует входа гостя.
    await fetch(RSVP_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    form.reset();
    formMessage.textContent = "Спасибо! Ваш ответ отправлен.";
    formMessage.classList.add("is-success");
  } catch (error) {
    formMessage.textContent = "Не удалось отправить ответ. Проверьте подключение к интернету и попробуйте ещё раз.";
    formMessage.classList.add("is-error");
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Отправить ответ <span>♡</span>';
  }
});

// Плавное появление блоков при прокрутке (с уважением к настройке reduced motion).
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-motion');
  const revealTargets = document.querySelectorAll('main > .section:not(.hero), .polaroid, .venue-card, .paper-card, .calendar, #rsvp-form');
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.matches('.polaroid, .venue-card, .calendar')) element.classList.add('reveal-zoom');
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
}
