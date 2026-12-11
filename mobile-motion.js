(() => {
  const mobile = window.matchMedia("(max-width: 760px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!mobile.matches || reduced.matches) return;

  // Выбираем ТОЛЬКО безопасные элементы (карточки, фото, блоки с контентом)
  // Мы НЕ выбираем целые секции (main > .section), чтобы не сломать высоту страницы
  const elements = document.querySelectorAll(`
    .polaroid,
    .event,
    .venue-card,
    .paper-card,
    .calendar,
    .google-form-wrapper,
    footer
  `);

  elements.forEach((element, index) => {
    element.classList.add("mobile-reveal");
    // Небольшая задержка для эффекта "каскада"
    element.style.transitionDelay = `${(index % 3) * 100}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px" // Элемент появляется, когда чуть-чуть покажется снизу
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });

  // ФИКС ПАНЕЛИ БРАУЗЕРА: легкий скролл при загрузке
  window.addEventListener('load', () => {
    setTimeout(() => {
      window.scrollBy(0, 1);
    }, 150);
  });
})();
