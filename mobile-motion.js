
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

@media (max-width: 760px) {
  #schedule .timeline {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 35px;
    padding: 10px 0;
  }

  /* Зигзагообразная линия */
  #schedule .timeline::before {
    content: "";
    position: absolute;
    top: 20px;
    bottom: 20px;
    left: 50%;
    width: 3px;
    background: linear-gradient(
      to bottom,
      transparent,
      #d5b78e 8%,
      #d5b78e 92%,
      transparent
    );
    transform: translateX(-50%);
  }

  #schedule .event {
    position: relative;
    width: 46%;
    margin: 0;
    padding: 18px 12px;
    box-sizing: border-box;
    background: rgba(255,255,255,0.75);
    border: 1px solid rgba(213,183,142,0.5);
    border-radius: 14px;
  }

  #schedule .event-left {
    align-self: flex-start;
    text-align: right;
  }

  #schedule .event-right {
    align-self: flex-end;
    text-align: left;
  }

  /* Золотистые точки на центральной линии */
  #schedule .event::after {
    content: "";
    position: absolute;
    top: 25px;
    width: 13px;
    height: 13px;
    background: #d5b78e;
    border: 3px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 12px rgba(213,183,142,0.8);
  }

  #schedule .event-left::after {
    right: -16%;
    transform: translateX(50%);
  }

  #schedule .event-right::after {
    left: -16%;
    transform: translateX(-50%);
  }

  #schedule .event-time {
    color: #b18b58;
    font-size: 24px;
    font-weight: 600;
  }
}
