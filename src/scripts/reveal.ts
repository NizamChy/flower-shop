/**
 * Reveals `[data-reveal]` elements as they scroll into view.
 * The hidden start state only applies under `.js` + no reduced-motion (see global.css),
 * so content stays visible if this script never runs.
 */
const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");

if (!("IntersectionObserver" in window)) {
  targets.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );

  targets.forEach((el) => observer.observe(el));
}
