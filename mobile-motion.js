
(() => {
  const mobile = window.matchMedia("(max-width: 760px)");
  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // Работаем только на мобильных устройствах
  if (!mobile.matches || reduced.matches) return;

  document.documentElement.classList.add("mobile-motion");

  const elements = document.querySelectorAll(`
    .date-section .cover-frame,
    main > .section:not(.hero):not(.story):not(.schedule),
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

    element.style.transitionDelay =
      `${(index % 4) * 100}ms`;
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
      threshold: 0.08,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
})();
