import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCRUB } from "./scrub";

gsap.registerPlugin(ScrollTrigger);

const ACTIVE = "career-box-active";
// The viewport line the drawn timeline's tip rides on; nodes light up as they cross it.
const DRAW_LINE = "62%";

/**
 * Career timeline choreography. Call inside a gsap.context scoped to the career section
 * (the context reverts everything created here, including the matchMedia).
 */
export function setAllTimeline(scope?: Element | null) {
  const mm = gsap.matchMedia(scope ?? undefined);

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const info = document.querySelector<HTMLElement>(".career-info");
    const boxes = gsap.utils.toArray<HTMLElement>(".career-info-box");
    if (!info) return;

    // Ghost word drifts sideways behind the heading with the scroll.
    gsap.fromTo(
      ".career-ghost",
      { xPercent: -30 },
      {
        xPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: ".career-head", start: "top bottom", end: "bottom top", scrub: SCRUB },
      }
    );

    // Heading: every word rises out of its own mask.
    gsap.fromTo(
      ".career-heading-word",
      { yPercent: 112 },
      {
        yPercent: 0,
        duration: 1.5,
        stagger: 0.09,
        ease: "expo.out",
        scrollTrigger: { trigger: ".career-heading", start: "top 86%", once: true },
      }
    );

    // The timeline draws itself: the line grows and its tip travels down with the scroll.
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: info,
          start: `top ${DRAW_LINE}`,
          end: `bottom ${DRAW_LINE}`,
          scrub: SCRUB,
          invalidateOnRefresh: true,
        },
      })
      .fromTo(".career-timeline-progress", { scaleY: 0 }, { scaleY: 1 }, 0)
      .fromTo(".career-progress-dot", { y: 0 }, { y: () => info.offsetHeight }, 0)
      .fromTo(".career-progress-dot", { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0);

    boxes.forEach((box) => {
      const node = box.querySelector(".career-timeline-node");
      const card = box.querySelector(".career-details-card");

      // Node, year and connector light up when the drawn line reaches them (and dim if you scroll back).
      ScrollTrigger.create({
        trigger: node ?? box,
        start: `center ${DRAW_LINE}`,
        onEnter: () => box.classList.add(ACTIVE),
        onLeaveBack: () => box.classList.remove(ACTIVE),
      });

      // Entrance, once: year and role rise from masks, the card wipes open from the line outwards.
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: box, start: "top 82%", once: true },
      });
      tl.fromTo(box.querySelectorAll(".career-rise"), { yPercent: 112 }, { yPercent: 0, duration: 1.4, stagger: 0.09 }, 0)
        .fromTo(
          box.querySelector(".career-period-meta"),
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1.2 },
          0.35
        );
      if (card) {
        tl.fromTo(
          card,
          { clipPath: "inset(0% 100% 0% 0% round 18px)" },
          { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" },
          0.05
        )
          .fromTo(
            card.querySelectorAll(".career-card-desc, .career-bullets li"),
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: 1.3, stagger: 0.07 },
            0.6
          )
          .fromTo(
            card.querySelectorAll(".career-tech-tag"),
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 1.1, stagger: 0.05 },
            0.95
          );
      }
    });

    return () => boxes.forEach((box) => box.classList.remove(ACTIVE));
  });

  // Reduced motion: show the finished state — line fully drawn, every stop lit.
  mm.add("(prefers-reduced-motion: reduce)", () => {
    const boxes = gsap.utils.toArray<HTMLElement>(".career-info-box");
    boxes.forEach((box) => box.classList.add(ACTIVE));
    gsap.set(".career-timeline-progress", { scaleY: 1 });
    return () => boxes.forEach((box) => box.classList.remove(ACTIVE));
  });

  return mm;
}
