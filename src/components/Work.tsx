import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { MdArrowOutward } from "react-icons/md";
import { config } from "../config";
import { Link } from "react-router-dom";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

const GHOST_WORD = "SELECTED WORK";
const EYEBROW = "Selected Projects";
const HEADING = ["Featured", "Work"];
const FEATURED = config.projects.slice(0, 5);
const pad = (n: number) => String(n).padStart(2, "0");

// Letters that rise out of their own masks (the hero / About title language).
const Chars = ({ text, accent = false }: { text: string; accent?: boolean }) => (
  <>
    {text.split("").map((char, i, all) => (
      <span className="work-char-mask" aria-hidden="true" key={i}>
        <span
          className={accent ? "work-char work-char-accent" : "work-char"}
          // Each letter shows its own slice of one gradient, so the gradient spans the whole word.
          style={
            accent
              ? {
                  backgroundSize: `${all.length * 100}% 100%`,
                  backgroundPosition: `${all.length > 1 ? (i / (all.length - 1)) * 100 : 0}% 0`,
                }
              : undefined
          }
        >
          {char === " " ? " " : char}
        </span>
      </span>
    ))}
  </>
);

const Words = ({ text }: { text: string }) => (
  <>
    {text
      .split(" ")
      .filter(Boolean)
      .map((word, i) => (
        <span key={i}>
          <span className="work-word-mask">
            <span className="work-word">{word}</span>
          </span>{" "}
        </span>
      ))}
  </>
);

const Work = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        // Ghost word travels sideways behind the heading with the scroll.
        gsap.fromTo(
          ".work-ghost",
          { xPercent: 4 },
          {
            xPercent: -42,
            ease: "none",
            scrollTrigger: { trigger: ".work-head", start: "top bottom", end: "bottom top", scrub: SCRUB },
          }
        );

        // Heading: letters rise from their masks, then the rule draws across.
        gsap.set(".work-head .work-char", { yPercent: 115 });
        gsap.set(".work-head-rule", { scaleX: 0 });
        gsap.set(".work-head-count", { opacity: 0, y: 18 });
        gsap
          .timeline({ scrollTrigger: { trigger: ".work-head", start: "top 82%", once: true } })
          .to(".work-eyebrow .work-char", { yPercent: 0, duration: 1.3, stagger: 0.03, ease: "expo.out" }, 0)
          .to(".work-heading .work-char", { yPercent: 0, duration: 1.5, stagger: 0.05, ease: "expo.out" }, 0.1)
          .to(".work-head-rule", { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0.2)
          .to(".work-head-count", { opacity: 1, y: 0, duration: 1.4, ease: "expo.out" }, 0.7);

        section.querySelectorAll<HTMLElement>(".work-panel").forEach((panel) => {
          const q = gsap.utils.selector(panel);
          const media = q(".work-media")[0];
          const info = q(".work-info")[0];

          // Image: slats slide away on alternating sides while the photo settles out of a zoom,
          // then the outline frame eases out from behind it.
          gsap.set(q(".work-cover"), { scaleY: 1 });
          gsap.set(q(".work-media-line"), { x: 0, y: 0, opacity: 0 });
          gsap.set(q(".work-media-shadow, .work-link"), { opacity: 0 });
          gsap
            .timeline({ scrollTrigger: { trigger: media, start: "top 84%", once: true } })
            .to(q(".work-cover"), { scaleY: 0, duration: 1.5, stagger: 0.09, ease: "expo.inOut" }, 0)
            .fromTo(q(".work-media-img"), { scale: 1.34 }, { scale: 1.12, duration: 2.6, ease: "expo.out" }, 0.1)
            .to(q(".work-media-shadow"), { opacity: 1, duration: 1.6, ease: "power2.out" }, 0.8)
            .to(q(".work-media-line"), { x: 14, y: 14, opacity: 1, duration: 1.8, ease: "expo.out" }, 1)
            .to(q(".work-link"), { opacity: 1, duration: 1.2, ease: "power2.out" }, 1.2)
            // Once open, the slats are taken out of rendering so they stop costing a layer each.
            .set(q(".work-cover"), { display: "none" }, 1.7);

          // The photo glides inside its frame with the scroll.
          gsap.fromTo(
            q(".work-media-img"),
            { yPercent: -4.5 },
            {
              yPercent: 4.5,
              ease: "none",
              scrollTrigger: { trigger: media, start: "top bottom", end: "bottom top", scrub: SCRUB },
            }
          );

          // Text: numeral, then title words, then the details, one continuous wave.
          gsap.set(q(".work-num .work-char"), { yPercent: 112 });
          gsap.set(q(".work-word"), { yPercent: 110, opacity: 0 });
          gsap.set(q(".work-rise"), { opacity: 0, y: 24 });
          gsap.set(q(".work-panel-rule"), { scaleX: 0 });
          gsap
            .timeline({ scrollTrigger: { trigger: info, start: "top 86%", once: true } })
            .to(q(".work-panel-rule"), { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0)
            .to(q(".work-num .work-char"), { yPercent: 0, duration: 1.5, stagger: 0.08, ease: "expo.out" }, 0.15)
            .to(q(".work-word"), { yPercent: 0, opacity: 1, duration: 1.3, stagger: 0.04, ease: "expo.out" }, 0.3)
            .to(q(".work-rise"), { opacity: 1, y: 0, duration: 1.3, stagger: 0.07, ease: "expo.out" }, 0.45);

          // The big numeral drifts against the scroll for a little depth.
          gsap.fromTo(
            q(".work-num"),
            { y: 34 },
            {
              y: -34,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: SCRUB },
            }
          );
        });

        // Closing call to action.
        gsap.set(".work-cta .work-char", { yPercent: 112 });
        gsap.set(".work-cta-rise", { opacity: 0, y: 24 });
        gsap
          .timeline({ scrollTrigger: { trigger: ".work-cta", start: "top 86%", once: true } })
          .to(".work-cta-rise", { opacity: 1, y: 0, duration: 1.3, stagger: 0.1, ease: "expo.out" }, 0)
          .to(".work-cta .work-char", { yPercent: 0, duration: 1.4, stagger: 0.035, ease: "expo.out" }, 0.1);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-ghost" aria-hidden="true">
        {GHOST_WORD}
      </div>

      <div className="work-container">
        <header className="work-head">
          <p className="work-eyebrow" aria-label={EYEBROW}>
            <Chars text={EYEBROW} />
          </p>
          <div className="work-head-row">
            <h2 className="work-heading" aria-label={HEADING.join(" ")}>
              <span className="work-heading-word">
                <Chars text={HEADING[0]} />
              </span>{" "}
              <span className="work-heading-word">
                <Chars text={HEADING[1]} accent />
              </span>
            </h2>
            <span className="work-head-count" aria-hidden="true">
              {pad(FEATURED.length)} <i>/</i> {pad(config.projects.length)}
            </span>
          </div>
          <span className="work-head-rule" aria-hidden="true" />
        </header>

        <div className="work-list">
          {FEATURED.map((project, index) => (
            <article className="work-panel" key={project.id}>
              <WorkImage image={project.image} alt={project.title} link={project.link} />

              <div className="work-info">
                <div className="work-num" aria-hidden="true">
                  <Chars text={pad(index + 1)} />
                </div>
                <span className="work-panel-rule" aria-hidden="true" />
                <p className="work-meta work-rise">
                  {project.category}
                  {project.period ? ` · ${project.period}` : ""}
                </p>
                <h3 className="work-name">
                  <Words text={project.title} />
                </h3>
                {project.association && (
                  <span className="work-association work-rise">{project.association}</span>
                )}
                <p className="work-summary work-rise">{project.description}</p>
                <div className="work-tools work-rise">
                  <h4>Tools and features</h4>
                  <ul>
                    {project.technologies.split(",").map((tool) => (
                      <li key={tool}>{tool.trim()}</li>
                    ))}
                  </ul>
                </div>
                {project.link && (
                  <a
                    className="work-repo work-rise"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="disable"
                  >
                    <span>View on GitHub</span>
                    <MdArrowOutward aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="work-cta">
          <p className="work-cta-kicker work-cta-rise">Want to see more?</p>
          <Link to="/myworks" className="work-cta-link" data-cursor="disable" aria-label="See All Works">
            <span className="work-cta-text" aria-hidden="true">
              <span className="work-cta-outline">
                <Chars text="See All Works" />
              </span>
              <span className="work-cta-fill">
                <Chars text="See All Works" accent />
              </span>
            </span>
            <span className="work-cta-arrow work-cta-rise" aria-hidden="true">
              <MdArrowOutward />
            </span>
          </Link>
          <p className="work-cta-note work-cta-rise">Explore all of my projects and creations</p>
        </div>
      </div>
    </div>
  );
};

export default Work;
