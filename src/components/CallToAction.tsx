import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { config } from "../config";
import "./styles/CallToAction.css";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

const GHOST_WORD = "OPEN TO WORK";
const STATEMENT = "Let’s build worlds people can";
// The closing words arrive as an outline and then roll over to the solid gradient face.
const STATEMENT_ACCENT = "step into.";

const CallToAction = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 72%", once: true } })
          .fromTo(".cta-rule", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0)
          .fromTo(".cta-pill", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.3, ease: "expo.out" }, 0.25)
          .fromTo(
            ".cta-word",
            { yPercent: 125 },
            { yPercent: 0, duration: 1.4, stagger: 0.06, ease: "expo.out" },
            0.35
          )
          .fromTo(
            ".cta-face-line",
            { yPercent: 0, y: 0 },
            { yPercent: -125, y: 0, duration: 1.3, stagger: 0.09, ease: "expo.inOut" },
            1.3
          )
          .fromTo(
            ".cta-face-solid",
            { yPercent: 125 },
            { yPercent: 0, duration: 1.3, stagger: 0.09, ease: "expo.inOut" },
            1.3
          )
          .fromTo(
            [".cta-copy", ".cta-btn"],
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 1.4, stagger: 0.1, ease: "expo.out" },
            0.95
          );

        gsap.fromTo(
          ".cta-ghost",
          { xPercent: -32 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: SCRUB },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cta-section" aria-label="Availability call to action" ref={sectionRef}>
      <div className="cta-ghost" aria-hidden="true">
        {GHOST_WORD}
      </div>

      <div className="cta-inner">
        <span className="cta-rule" aria-hidden="true" />
        <span className="cta-pill">
          <span className="cta-pill-dot" aria-hidden="true" />
          Open to Unity XR &amp; AI Engineering Roles
        </span>

        <h2 className="cta-statement">
          {STATEMENT.split(" ").map((word, i) => (
            <span key={i}>
              <span className="cta-word-mask">
                <span className="cta-word">{word}</span>
              </span>{" "}
            </span>
          ))}
          {STATEMENT_ACCENT.split(" ").map((word, i) => (
            <span key={i}>
              <span className="cta-word-mask">
                <span className="cta-word">
                  <span className="cta-face cta-face-solid">{word}</span>
                  <span className="cta-face cta-face-line" aria-hidden="true">
                    {word}
                  </span>
                </span>
              </span>{" "}
            </span>
          ))}
        </h2>

        <div className="cta-foot">
          <p className="cta-copy">
            Available for full-time roles, internships, and collaborative R&amp;D in Unity VR/MR,
            3D spatial interaction, and computer vision.
          </p>
          <div className="cta-buttons">
            <a
              href={config.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn cta-btn-hire"
            >
              <span className="cta-btn-label">Connect on LinkedIn</span>
              <span className="cta-btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a
              href={`mailto:${config.contact.email}?subject=Connecting%20Regarding%20XR%20%2F%20Engineering%20Opportunity`}
              className="cta-btn cta-btn-play"
            >
              <span className="cta-btn-label">Send an Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
