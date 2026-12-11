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

// Плавное появление блоков при прокрутке (с уважением к настройке reduced motion).
if (
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  window.matchMedia('(min-width: 761px)').matches
) {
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
