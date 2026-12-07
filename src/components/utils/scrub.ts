/**
 * How scroll-linked animations follow the page.
 *
 * With a mouse or trackpad the page is already eased by Lenis, so the animations lock straight
 * onto it (`true`): easing them a second time made them trail behind and feel laggy.
 * Touch scrolling is native and reported a little late, so a short catch-up hides the steps.
 */
export const SCRUB: boolean | number =
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches ? true : 0.5;
