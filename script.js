// Update the date/time and couple details in index.html to personalize the invitation.
const weddingDate = new Date("2026-12-19T13:30:00+09:00");
const pad = n => String(n).padStart(2, "0");
function updateCountdown() {
  const diff = Math.max(0, weddingDate.getTime() - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  document.getElementById("days").textContent = pad(days);
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
}
updateCountdown(); setInterval(updateCountdown, 1000);

const grid = document.getElementById("days-grid");
// December 2026 begins on Tuesday; Monday-first calendar.
for (let blank = 0; blank < 1; blank++) {
  const spacer = document.createElement("span"); grid.appendChild(spacer);
}
for (let day = 1; day <= 31; day++) {
  const cell = document.createElement("button");
  cell.type = "button"; cell.textContent = day;
  if (day === 19) { cell.className = "wedding-day"; cell.setAttribute("aria-label", "День свадьбы, 19 декабря"); }
  grid.appendChild(cell);
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("rsvp-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  const subject = encodeURIComponent("Ответ на свадебное приглашение");
  const body = encodeURIComponent(
    `Имя: ${data.name}\nОтвет: ${data.attendance}\nКоличество гостей: ${data.guests}\nКомментарий: ${data.comment || "—"}`
  );
  // Replace this address with the couple's email to receive RSVP responses.
  const recipient = "pav.prokopii@gmail.com"; // Укажите здесь свою почту, куда должны приходить ответы.
  if (recipient === "pav.prokopii@gmail.com") {
    document.getElementById("form-message").textContent =
      "Спасибо! Для приёма ответов укажите ваш email в файле script.js (переменная recipient).";
    return;
  }
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
