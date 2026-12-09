const weddingDate = new Date("2026-12-19T13:00:00+09:00");

function updateCountdown() {
  const diff = weddingDate.getTime() - Date.now();
  const values = diff <= 0
    ? [0, 0, 0, 0]
    : [
        Math.floor(diff / 86400000),
        Math.floor((diff % 86400000) / 3600000),
        Math.floor((diff % 3600000) / 60000),
        Math.floor((diff % 60000) / 1000)
      ];
  ["days", "hours", "minutes", "seconds"].forEach((id, i) => {
    document.getElementById(id).textContent = String(values[i]).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

const audio = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Выключить музыку";
    } catch (error) {
      musicLabel.textContent = "Добавьте assets/music.mp3";
    }
  } else {
    audio.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Включить музыку";
  }
});

document.getElementById("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const attendance = document.getElementById("attendance").value;
  const subject = encodeURIComponent("Ответ на приглашение — Сайаана и Прокопий");
  const body = encodeURIComponent(`Здравствуйте!\n\n${name}\n${attendance}\n\n19 декабря 2026, 13:00`);
  // Замените адрес ниже на почту, куда должны приходить ответы гостей.
  window.location.href = `mailto:pav.prokopii@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById("formStatus").textContent =
    "Если почтовое приложение не открылось, напишите молодожёнам напрямую.";
});
