import type { ScrollSmoother } from 'gsap/ScrollSmoother';

let instance: ScrollSmoother | null = null;

export const setSmoother = (smoother: ScrollSmoother | null): void => {
  instance = smoother;
};

/** Scrolls to a selector through ScrollSmoother when active, else natively. */
export const scrollToSection = (selector: string): void => {
  if (instance) {
    instance.scrollTo(selector, true, 'top top');
    return;
  }
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
};
