import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { config } from "../config";
import "./styles/Certificates.css";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

const COVERS = 4;
const GHOST_WORD = "CREDENTIALS";
const SHOWN_CERTS = 3;

const pad = (n: number) => String(n).padStart(2, "0");

/** Heading whose letters each sit in their own mask; words stay unbroken so lines wrap cleanly. */
const SplitHeading = ({ text }: { text: string }) => (
  <h2 className="cert-heading" aria-label={text}>
    {text.split(" ").map((word, w) => (
      <span key={w} aria-hidden="true">
        <span className="cert-heading-word">
          {word.split("").map((char, c) => (
            <span className="cert-heading-mask" key={c}>
              <span className={char === "." || char === "&" ? "cert-heading-char cert-heading-dot" : "cert-heading-char"}>
                {char}
              </span>
            </span>
          ))}
        </span>{" "}
      </span>
    ))}
  </h2>
);

const Certificates = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Headings: letters rise out of their masks, the counter beside them follows.
        gsap.utils.toArray<HTMLElement>(".cert-head").forEach((head) => {
          gsap
            .timeline({ scrollTrigger: { trigger: head, start: "top 86%", once: true } })
            .fromTo(
              head.querySelectorAll(".cert-heading-char"),
              { yPercent: 115 },
              { yPercent: 0, duration: 1.4, stagger: 0.035, ease: "expo.out" },
              0
            )
            .fromTo(head.querySelector(".cert-head-meta"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.3, ease: "expo.out" }, 0.5)
            .fromTo(head.querySelector(".cert-head-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0.1);
        });

        // Ghost word travels sideways behind the certificates block.
        gsap.fromTo(
          ".cert-ghost",
          { xPercent: 4 },
          {
            xPercent: -32,
            ease: "none",
            scrollTrigger: { trigger: ".credentials-wrapper", start: "top bottom", end: "bottom top", scrub: SCRUB },
          }
        );

        // Recognition cards: page-coloured slats slide away on alternating sides, then the copy settles in.
        gsap.set(".highlight-cover", { scaleY: 1 });
        gsap.set(".highlight-card > :not(.cert-glow)", { opacity: 0, y: 24 });
        ScrollTrigger.batch(".highlight-slot", {
          start: "top 86%",
          once: true,
          onEnter: (slots) =>
            slots.forEach((slot, i) => {
              const el = slot as HTMLElement;
              gsap
                .timeline({ delay: i * 0.16 })
                .to(el.querySelectorAll(".highlight-cover"), { scaleY: 0, duration: 1.4, stagger: 0.08, ease: "expo.inOut" }, 0)
                .to(
                  el.querySelectorAll(".highlight-card > :not(.cert-glow)"),
                  { opacity: 1, y: 0, duration: 1.3, stagger: 0.07, ease: "expo.out", clearProps: "transform" },
                  0.55
                );
            }),
        });

        // "See more" band: rule draws across, copy rises.
        gsap
          .timeline({ scrollTrigger: { trigger: ".certificates-cta", start: "top 90%", once: true } })
          .fromTo(".cert-cta-rule", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0)
          .fromTo(".cert-cta-rise", { yPercent: 112 }, { yPercent: 0, duration: 1.4, ease: "expo.out" }, 0.25)
          .fromTo(
            [".see-all-certs p", ".cert-see-all-btn"],
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1.3, stagger: 0.1, ease: "expo.out", clearProps: "transform" },
            0.5
          );
      });

      // Certificates, side by side: the three cards arrive as one stacked deck and are dealt out to their places.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        const grid = sectionRef.current?.querySelector<HTMLElement>(".certificates-grid");
        const cards = gsap.utils.toArray<HTMLElement>(".certificate-card");
        if (!grid || !cards.length) return;
        const mid = (cards.length - 1) / 2;

        gsap.set(cards, { opacity: 0 });
        ScrollTrigger.create({
          trigger: grid,
          start: "top 80%",
          once: true,
          onEnter: () => {
            const box = grid.getBoundingClientRect();
            const centre = box.left + box.width / 2;
            const offsets = cards.map((card) => {
              const r = card.getBoundingClientRect();
              return centre - (r.left + r.width / 2);
            });
            gsap
              .timeline()
              .fromTo(cards, { opacity: 0, y: 150 }, { opacity: 1, y: 0, duration: 1.3, stagger: 0.05, ease: "expo.out" }, 0)
              .fromTo(
                cards,
                { x: (i) => offsets[i] * 0.9, rotation: (i) => (i - mid) * 5, scale: 0.9 },
                { x: 0, rotation: 0, scale: 1, duration: 1.7, stagger: 0.06, ease: "expo.inOut" },
                0.1
              )
              .set(cards, { clearProps: "transform,opacity" });
          },
        });
      });

      // Stacked on phones: each card simply rises in.
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => {
        gsap.set(".certificate-card", { opacity: 0, y: 50 });
        ScrollTrigger.batch(".certificate-card", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 1.3, stagger: 0.1, ease: "expo.out", clearProps: "transform" }),
        });
      });

      // Mouse users: a soft light follows the cursor inside each card.
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const cleanups = gsap.utils.toArray<HTMLElement>(".cert-hover").map((card) => {
          const glow = card.querySelector<HTMLElement>(".cert-glow");
          if (!glow) return () => {};
          const xTo = gsap.quickTo(glow, "x", { duration: 0.7, ease: "power3.out" });
          const yTo = gsap.quickTo(glow, "y", { duration: 0.7, ease: "power3.out" });
          const point = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            return [e.clientX - r.left, e.clientY - r.top];
          };
          const enter = (e: PointerEvent) => {
            const [x, y] = point(e);
            gsap.set(glow, { x, y });
            gsap.to(glow, { opacity: 1, duration: 0.8, ease: "power2.out", overwrite: "auto" });
          };
          const move = (e: PointerEvent) => {
            const [x, y] = point(e);
            xTo(x);
            yTo(y);
          };
          const leave = () => gsap.to(glow, { opacity: 0, duration: 0.9, ease: "power2.out", overwrite: "auto" });
          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerleave", leave);
          return () => {
            card.removeEventListener("pointerenter", enter);
            card.removeEventListener("pointermove", move);
            card.removeEventListener("pointerleave", leave);
          };
        });
        return () => cleanups.forEach((fn) => fn());
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const shown = config.certificates.slice(0, SHOWN_CERTS);

  return (
    <section id="certificates" className="certificates-section" ref={sectionRef}>
      <div className="cert-inner">
        {config.highlights?.length > 0 && (
          <div className="highlights-wrapper">
            <div className="cert-head">
              <SplitHeading text="LEADERSHIP & RECOGNITION." />
              <span className="cert-head-meta">{pad(config.highlights.length)} highlights</span>
              <span className="cert-head-rule" aria-hidden="true" />
            </div>
            <div className="highlights-grid">
              {config.highlights.map((item, index) => (
                <div key={item.id} className="highlight-slot">
                  <div className="highlight-card cert-hover">
                    <span className="cert-glow" aria-hidden="true" />
                    <span className="highlight-index" aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    <div className="highlight-top">
                      <span className="highlight-badge">{item.badge}</span>
                      <span className="cert-date">{item.period}</span>
                    </div>
                    <h3 className="cert-title">{item.title}</h3>
                    <p className="highlight-org">{item.organization}</p>
                    <p className="cert-description">{item.description}</p>
                  </div>
                  {Array.from({ length: COVERS }, (_, i) => (
                    <span
                      className="highlight-cover"
                      aria-hidden="true"
                      key={i}
                      style={{ left: `${(i * 100) / COVERS}%`, transformOrigin: (i + index) % 2 ? "50% 100%" : "50% 0%" }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="credentials-wrapper">
          <div className="cert-ghost" aria-hidden="true">
            {GHOST_WORD}
          </div>
          <div className="cert-head">
            <SplitHeading text="CERTIFICATES." />
            <span className="cert-head-meta">
              {pad(shown.length)} of {pad(config.certificates.length)} credentials
            </span>
            <span className="cert-head-rule" aria-hidden="true" />
          </div>
          <div className="certificates-grid">
            {shown.map((cert, index) => (
              <a
                key={cert.id}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-card cert-hover"
                data-cursor="pointer"
                style={{ zIndex: shown.length - index }}
              >
                <span className="cert-glow" aria-hidden="true" />
                <div className="cert-content">
                  <div className="cert-header">
                    <span className="cert-number" aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    <span className="cert-date">{cert.date}</span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>

                  <div className="cert-issuer">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {cert.issuer}
                  </div>

                  <p className="cert-description">{cert.description}</p>

                  <div className="cert-footer">
                    <span className="cert-footer-label">View Credential</span>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="certificates-cta">
            <span className="cert-cta-rule" aria-hidden="true" />
            <div className="see-all-certs">
              <div className="see-all-copy">
                <h3>
                  <span className="cert-cta-mask">
                    <span className="cert-cta-rise">Want to see more credentials?</span>
                  </span>
                </h3>
                <p>Explore all of my certifications and workshop achievements directly in my Google Drive.</p>
              </div>
              <a
                href="https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="see-all-btn cert-see-all-btn"
                data-cursor="pointer"
              >
                See All Certificates →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
