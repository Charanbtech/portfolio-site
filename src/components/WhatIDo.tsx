import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { config } from "../config";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

// Heading letters, each rising out of its own mask. `tone` keeps the original styling
// (italic "HAT", accent "DO").
const TITLE_LINES: { char: string; tone?: "italic" | "accent" }[][] = [
  [{ char: "W" }, { char: "H", tone: "italic" }, { char: "A", tone: "italic" }, { char: "T", tone: "italic" }],
  [{ char: "I" }, { char: " " }, { char: "D", tone: "accent" }, { char: "O", tone: "accent" }],
];

const WhatIDo = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const cards = [config.skills.xrUnity, config.skills.aiVision, config.skills.fullStackEdge];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Heading: letters rise out of their masks, then the counter settles in.
        gsap
          .timeline({ scrollTrigger: { trigger: ".wid-head", start: "top 82%", once: true } })
          .fromTo(".wid-char", { yPercent: 115 }, { yPercent: 0, duration: 1.5, stagger: 0.06, ease: "expo.out" }, 0)
          .fromTo(
            ".wid-head-fade",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1.4, stagger: 0.1, ease: "expo.out" },
            0.5
          );

        gsap.utils.toArray<HTMLElement>(".wid-row").forEach((row) => {
          const q = gsap.utils.selector(row);

          // Each discipline writes itself in: the rule draws across, the numeral and the
          // title rise out of masks, then the copy and the tools follow.
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 84%", once: true } })
            .fromTo(q(".wid-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0)
            .fromTo(q(".wid-num-inner"), { yPercent: 110 }, { yPercent: 0, duration: 1.5, ease: "expo.out" }, 0.3)
            .fromTo(
              q(".wid-word"),
              { yPercent: 115 },
              { yPercent: 0, duration: 1.4, stagger: 0.08, ease: "expo.out" },
              0.4
            )
            .fromTo(
              q(".wid-fade"),
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 1.4, stagger: 0.1, ease: "expo.out" },
              0.6
            )
            .fromTo(
              q(".wid-tag"),
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 1.2, stagger: 0.04, ease: "expo.out" },
              0.85
            );

          // The outlined numeral fills with colour, bottom to top, as the row travels up the screen.
          gsap.fromTo(
            q(".wid-num-fill"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 78%", end: "top 26%", scrub: SCRUB },
            }
          );
        });
      });

      // Desktop: the heading holds its place while the three disciplines scroll past it,
      // and its counter rolls to the one currently in view.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 901px)", () => {
        const head = section.querySelector<HTMLElement>(".wid-head");
        const list = section.querySelector<HTMLElement>(".wid-list");
        const track = section.querySelector<HTMLElement>(".wid-counter-track");
        const rows = gsap.utils.toArray<HTMLElement>(".wid-row");
        if (!head || !list || !track) return;

        ScrollTrigger.create({
          trigger: head,
          start: "top 17%",
          end: () => `+=${Math.max(0, list.offsetHeight - head.offsetHeight)}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        rows.forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              if (!self.isActive) return;
              gsap.to(track, {
                yPercent: (-100 * i) / rows.length,
                duration: 1.1,
                ease: "power4.inOut",
                overwrite: true,
              });
            },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="whatIDO" id="whatido" ref={sectionRef}>
      <div className="wid-inner">
        <div className="wid-head-col">
          <div className="wid-head">
            <h2 className="wid-title" aria-label="What I do">
              {TITLE_LINES.map((line, l) => (
                <span className="wid-title-line" aria-hidden="true" key={l}>
                  {line.map(({ char, tone }, i) => (
                    <span className="wid-char-mask" key={i}>
                      <span className={tone ? `wid-char wid-char-${tone}` : "wid-char"}>{char}</span>
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            <div className="wid-counter wid-head-fade" aria-hidden="true">
              <span className="wid-counter-mask">
                <span className="wid-counter-track">
                  {cards.map((_, i) => (
                    <span key={i}>{pad(i + 1)}</span>
                  ))}
                </span>
              </span>
              <span className="wid-counter-rule" />
              <span className="wid-counter-total">{pad(cards.length)}</span>
            </div>
          </div>
        </div>

        <ol className="wid-list">
          {cards.map((skill, idx) => (
            <li className="wid-row" key={skill.title}>
              <span className="wid-rule" aria-hidden="true" />

              <div className="wid-num" aria-hidden="true">
                <span className="wid-num-inner">
                  <span className="wid-num-line">{pad(idx + 1)}</span>
                  <span className="wid-num-fill">{pad(idx + 1)}</span>
                </span>
              </div>

              <div className="wid-body">
                <h3 className="wid-row-title" aria-label={skill.title}>
                  {skill.title.split(" ").map((word, i) => (
                    <span aria-hidden="true" key={i}>
                      <span className="wid-word-mask">
                        <span className="wid-word">{word}</span>
                      </span>{" "}
                    </span>
                  ))}
                </h3>
                <h4 className="wid-desc wid-fade">{skill.description}</h4>
                <p className="wid-details wid-fade">{skill.details}</p>
                <h5 className="wid-tools-label wid-fade">Skillset &amp; tools</h5>
                <div className="wid-tags">
                  {skill.tools.map((tool) => (
                    <span key={tool} className="wid-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default WhatIDo;
