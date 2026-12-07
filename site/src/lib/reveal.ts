/** Adds `is-visible` to `[data-reveal]` elements as they scroll into view.
 *  With reduced motion or no IntersectionObserver, everything is shown at once. */
export function initReveal(root: ParentNode = document): void {
  const els = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
  const reduced =
    typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof IntersectionObserver === "undefined") {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
}
