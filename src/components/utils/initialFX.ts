import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenis } from "../Navbar";

gsap.registerPlugin(ScrollTrigger);

let heroLoop: gsap.core.Timeline | null = null;
let heroLoopTrigger: ScrollTrigger | null = null;

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (lenis) {
    lenis.start();
  }
  const mainEl = document.getElementsByTagName("main")[0];
  if (mainEl) {
    mainEl.classList.add("main-active");
  }

  gsap.to("body", {
    backgroundColor: "#f7f7f7",
    duration: 0.45,
  });

  heroLoop?.kill();
  heroLoopTrigger?.kill();

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const text = [".landing-eyebrow", ".landing-intro", ".landing-info-h2", ".landing-tagline", ".landing-cta-row"];

    gsap
      .timeline({ defaults: { ease: "expo.out" } })
      .fromTo([".header", ".icons-section"], { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0)
      .fromTo(".hero-face-solid", { yPercent: 112 }, { yPercent: 0, duration: 1.5, stagger: 0.08 }, 0)
      .fromTo(".hero-glow", { opacity: 0 }, { opacity: 1, duration: 2, ease: "power1.out" }, 0.3)
      .fromTo(
        ".hero-person-inner",
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "power4.inOut", clearProps: "clipPath" },
        0.25
      )
      .fromTo(
        ".hero-person img",
        { scale: 1.14, yPercent: 4 },
        { scale: 1, yPercent: 0, duration: 2.4, ease: "power3.out" },
        0.25
      )
      .fromTo(text, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.09 }, 0.8);

    // The hero keeps playing: solid letters roll out and outlined letters roll in while the
    // portrait turns monochrome slat by slat (alternating down / up), then it all rolls back.
    const roll = { duration: 1.25, ease: "expo.inOut", stagger: 0.07, immediateRender: false };
    const HIDDEN_ABOVE = "inset(0% 0% 100% 0%)";
    const HIDDEN_BELOW = "inset(100% 0% 0% 0%)";
    const SHOWN = "inset(0% 0% 0% 0%)";
    const back = 4.2;

    heroLoop = gsap.timeline({ repeat: -1, delay: 4, repeatDelay: 3.4 });
    heroLoop
      .fromTo(".hero-face-solid", { yPercent: 0 }, { yPercent: -112, ...roll }, 0)
      .fromTo(".hero-face-line", { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, ...roll }, 0)
      .fromTo(
        ".hero-slat",
        { clipPath: (i: number) => (i % 2 ? HIDDEN_BELOW : HIDDEN_ABOVE) },
        { clipPath: SHOWN, ...roll },
        0
      )
      .fromTo(".hero-face-line", { yPercent: 0 }, { yPercent: -112, ...roll }, back)
      .fromTo(".hero-face-solid", { yPercent: 112 }, { yPercent: 0, ...roll }, back)
      .fromTo(
        ".hero-slat",
        { clipPath: SHOWN },
        { clipPath: (i: number) => (i % 2 ? HIDDEN_ABOVE : HIDDEN_BELOW), ...roll },
        back
      );

    heroLoopTrigger = ScrollTrigger.create({
      trigger: "#landingDiv",
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (self.isActive ? heroLoop?.play() : heroLoop?.pause()),
    });
  });
}
