// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { initReveal } from "../src/lib/reveal";

function page(n = 3) {
  document.body.innerHTML = Array.from({ length: n }, () => `<div data-reveal></div>`).join("");
  return [...document.querySelectorAll("[data-reveal]")];
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("initReveal", () => {
  it("shows everything at once when reduced motion is requested", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
    const els = page();
    initReveal(document);
    expect(els.every((e) => e.classList.contains("is-visible"))).toBe(true);
  });

  it("shows everything at once when IntersectionObserver is missing", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    vi.stubGlobal("IntersectionObserver", undefined);
    const els = page();
    initReveal(document);
    expect(els.every((e) => e.classList.contains("is-visible"))).toBe(true);
  });

  it("reveals an element when it scrolls into view", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    let cb: (entries: { isIntersecting: boolean; target: Element }[]) => void = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(fn: typeof cb) { cb = fn; }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    const [a, b] = page(2);
    initReveal(document);
    expect(a.classList.contains("is-visible")).toBe(false);
    cb([{ isIntersecting: true, target: a }]);
    expect(a.classList.contains("is-visible")).toBe(true);
    expect(b.classList.contains("is-visible")).toBe(false);
  });
});
