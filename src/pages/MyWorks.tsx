import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { config, ProjectItem } from "../config";
import "./MyWorks.css";
import { SCRUB } from "../components/utils/scrub";

gsap.registerPlugin(ScrollTrigger);

type FilterOption = "All" | ProjectItem["filterGroup"];

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "XR & Unity",
  "AI & Vision",
  "Full-Stack & Edge",
];

const TITLE_WORDS = [
  { text: "All", accent: false },
  { text: "Works", accent: true },
];
const SLATS = 5;
const GHOST_WORD = "WORKS";
const LEDE =
  "Unity XR simulators, Computer Vision pipelines, NLP systems, and Full-Stack AI applications";
// Seconds the page header needs before the first cards start to open.
const INTRO_LEAD = 0.9;

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

const projectsFor = (filter: FilterOption) =>
  filter === "All"
    ? config.projects
    : config.projects.filter((project) => project.filterGroup === filter);

const Words = ({ text }: { text: string }) => (
  <>
    {text
      .split(" ")
      .filter(Boolean)
      .map((word, i) => (
        <span key={i}>
          <span className="mw-word-mask">
            <span className="mw-word">{word}</span>
          </span>{" "}
        </span>
      ))}
  </>
);

const MyWorks = () => {
  // `activeFilter` drives the buttons at once; `shown` is what the grid renders, and only
  // changes after the old cards have eased out.
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [shown, setShown] = useState<{ filter: FilterOption; run: number }>({ filter: "All", run: 0 });
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const swapRef = useRef<gsap.core.Tween | null>(null);
  const mountedAt = useRef(0);

  const projects = projectsFor(shown.filter);
  const activeCount = projectsFor(activeFilter).length;

  // The purple pill behind the active filter is one layer, clipped to that button's box.
  const placeFill = useCallback(() => {
    const wrap = filtersRef.current;
    const fill = fillRef.current;
    const button = wrap?.querySelector<HTMLElement>(".mw-filter.active");
    if (!wrap || !fill || !button) return;
    const right = wrap.offsetWidth - button.offsetLeft - button.offsetWidth;
    const bottom = wrap.offsetHeight - button.offsetTop - button.offsetHeight;
    fill.style.clipPath = `inset(${button.offsetTop}px ${right}px ${bottom}px ${button.offsetLeft}px round 999px)`;
  }, []);

  const chooseFilter = (filter: FilterOption) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    swapRef.current?.kill();
    const grid = gridRef.current;
    const swap = () => setShown((prev) => ({ filter, run: prev.run + 1 }));
    if (!grid || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      swap();
      return;
    }
    swapRef.current = gsap.to(grid, {
      opacity: 0,
      y: 26,
      duration: 0.5,
      ease: "power3.in",
      onComplete: swap,
    });
  };

  // Page set-up: start at the top, make sure the document can scroll (the home page loader
  // normally unlocks it), and run the header intro plus everything tied to the scrollbar.
  useLayoutEffect(() => {
    mountedAt.current = performance.now();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const previousOverflow = document.body.style.overflowY;
    document.body.style.overflowY = "auto";

    let alive = true;
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Header: the title rolls in letter by letter, then the line draws and the rest follows.
        // (Each start state lives in its own fromTo so a revert leaves nothing behind.)
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(".mw-bar", { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0)
          .fromTo(".mw-char", { yPercent: 112 }, { yPercent: 0, duration: 1.5, stagger: 0.07 }, 0.05)
          .fromTo(".mw-rule", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0.35)
          .fromTo(".mw-count", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.3 }, 0.75)
          .fromTo(
            ".mw-lede .mw-word",
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 1.3, stagger: 0.025 },
            0.75
          )
          .fromTo(".mw-filters", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.4 }, 0.95);

        // As the header scrolls away its two words part sideways.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: pageRef.current,
              start: "top top",
              end: () => `+=${window.innerHeight * 0.9}`,
              scrub: SCRUB,
              invalidateOnRefresh: true,
            },
          })
          .to(".mw-title-part:first-child", { x: () => -window.innerWidth * 0.04 }, 0)
          .to(".mw-title-part:last-child", { x: () => window.innerWidth * 0.07 }, 0);

        gsap.to(".mw-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: pageRef.current, start: "top top", end: "bottom bottom", scrub: SCRUB },
        });

        // Footer: ghost word travels sideways with the scroll, the way home rises into place.
        gsap.fromTo(
          ".mw-ghost",
          { xPercent: 8 },
          {
            xPercent: -22,
            ease: "none",
            scrollTrigger: { trigger: ".mw-foot", start: "top bottom", end: "bottom bottom", scrub: SCRUB },
          }
        );
        gsap
          .timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: { trigger: ".mw-foot", start: "top 85%", once: true },
          })
          .fromTo(".mw-foot-home-inner", { yPercent: 112 }, { yPercent: 0, duration: 1.5 }, 0.1)
          .fromTo(
            ".mw-foot-fade",
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: 1.4, stagger: 0.1 },
            0.2
          );
      });

      // Smooth wheel scrolling for mouse users, matching the home page.
      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        const lenis = new Lenis({
          lerp: 0.09,
          smoothWheel: true,
          wheelMultiplier: 1.4,
        });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
    }, pageRef);

    return () => {
      alive = false;
      ctx.revert();
      document.body.style.overflowY = previousOverflow;
    };
  }, []);

  // Cards: each one opens when it scrolls into view. Re-run for every filter change.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    // Undo the ease-out that preceded a filter swap; the new cards arrive on their own.
    gsap.set(grid, { clearProps: "opacity,transform" });

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const twoColumns = window.matchMedia("(min-width: 900px)").matches;

        gsap.utils.toArray<HTMLElement>(".mw-card").forEach((card) => {
          const q = gsap.utils.selector(card);
          const order = Number(card.dataset.order);

          // Slats slide off the image on alternating sides while it settles out of a zoom;
          // the numeral and title rise out of their masks and the details follow.
          // The fromTo start states render at once, so the card waits closed until it is entered.
          const reveal = gsap
            .timeline({ paused: true, defaults: { ease: "expo.out" } })
            .fromTo(
              q(".mw-slat"),
              { scaleY: 1 },
              { scaleY: 0, duration: 1.4, stagger: 0.08, ease: "expo.inOut" },
              0
            )
            .fromTo(q(".mw-img"), { scale: 1.4 }, { scale: 1.12, duration: 2.4 }, 0.1)
            .fromTo(q(".mw-num-inner"), { yPercent: 112 }, { yPercent: 0, duration: 1.3 }, 0.45)
            .fromTo(q(".mw-word"), { yPercent: 112 }, { yPercent: 0, duration: 1.2, stagger: 0.035 }, 0.5)
            .fromTo(
              q(".mw-fade"),
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 1.3, stagger: 0.07 },
              0.65
            )
            .fromTo(q(".mw-chip"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.3 }, 1);

          ScrollTrigger.create({
            trigger: card,
            start: "top 88%",
            once: true,
            onEnter: () => {
              const sinceMount = (performance.now() - mountedAt.current) / 1000;
              const lead = Math.max(0, INTRO_LEAD - sinceMount);
              reveal.delay(lead + (twoColumns && order % 2 ? 0.16 : 0)).restart(true);
            },
          });

          // The image glides inside its frame with the scroll.
          gsap.fromTo(
            q(".mw-pan"),
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: q(".mw-frame")[0], start: "top bottom", end: "bottom top", scrub: SCRUB },
            }
          );
        });
      });
    }, pageRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [shown]);

  // The title's counter rolls to the new number when a filter is picked.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".mw-count-num", { yPercent: 112 }, { yPercent: 0, duration: 1, ease: "expo.out" });
      });
    }, pageRef);
    return () => ctx.revert();
  }, [activeFilter]);

  useLayoutEffect(() => {
    placeFill();
  }, [activeFilter, placeFill]);

  useEffect(() => {
    const wrap = filtersRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(placeFill);
    observer.observe(wrap);
    wrap.querySelectorAll(".mw-filter").forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [placeFill]);

  useEffect(() => () => void swapRef.current?.kill(), []);

  const renderCard = (project: ProjectItem, index: number) => (
    <article
      className="mw-card"
      key={project.id}
      data-order={index}
      data-cursor="disable"
      style={{ order: index }}
    >
      <div className="mw-frame">
        <span className="mw-frame-line" aria-hidden="true" />
        <div className="mw-media">
          <div className="mw-zoom">
            <div className="mw-pan">
              <img className="mw-img" src={project.image} alt={project.title} loading="lazy" draggable={false} />
            </div>
          </div>
          {Array.from({ length: SLATS }, (_, i) => (
            <span
              className="mw-slat"
              aria-hidden="true"
              key={i}
              style={{ left: `${(i * 100) / SLATS}%`, transformOrigin: i % 2 ? "50% 100%" : "50% 0%" }}
            />
          ))}
        </div>
        <span className="mw-chip">
          <span className="mw-chip-dot" aria-hidden="true" />
          {project.category}
        </span>
      </div>

      <div className="mw-body">
        <div className="mw-num" aria-hidden="true">
          <span className="mw-num-inner">{pad(index + 1)}</span>
        </div>
        <div className="mw-text">
          {(project.period || project.association) && (
            <div className="mw-meta mw-fade">
              {project.period && <span className="mw-period">{project.period}</span>}
              {project.association && <span className="mw-association">{project.association}</span>}
            </div>
          )}
          <h3 className="mw-card-title">
            <span className="mw-title-tick" aria-hidden="true" />
            <span className="mw-title-shift">
              <Words text={project.title} />
            </span>
          </h3>
          <p className="mw-description mw-fade">{project.description}</p>
          <div className="mw-tags mw-fade">
            {project.technologies.split(",").map((tech) => (
              <span key={tech.trim()} className="mw-tag">
                {tech.trim()}
              </span>
            ))}
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mw-link mw-fade"
            >
              <span className="mw-link-text">View Repository</span> <MdArrowOutward />
            </a>
          )}
        </div>
      </div>
    </article>
  );

  // Two independent columns on wide screens, so cards of different heights still stack tightly.
  const indexed = projects.map((project, index) => ({ project, index }));
  const columns = [indexed.filter((_, i) => i % 2 === 0), indexed.filter((_, i) => i % 2 === 1)];

  return (
    <div className="mw-page" ref={pageRef}>
      <div className="mw-progress" aria-hidden="true" />

      <div className="mw-inner">
        <header className="mw-head">
          <div className="mw-bar">
            <Link to="/" className="mw-back" data-cursor="disable">
              <span className="mw-back-arrow" aria-hidden="true">
                ←
              </span>
              Back to Home
            </Link>
            <span className="mw-bar-label">{config.developer.name} · Project Index</span>
          </div>

          <h1 className="mw-title" aria-label="All Works">
            {TITLE_WORDS.map(({ text, accent }, wordIndex) => (
              <span className="mw-title-part" aria-hidden="true" key={text}>
                <span className="mw-title-word">
                  {text.split("").map((char, i) => (
                    <span
                      className={accent ? "mw-char mw-char-accent" : "mw-char"}
                      key={i}
                      style={
                        accent
                          ? {
                              backgroundSize: `${text.length * 100}% 100%`,
                              backgroundPosition: `${(i * 100) / (text.length - 1)}% 0`,
                            }
                          : undefined
                      }
                    >
                      {char}
                    </span>
                  ))}
                </span>
                {wordIndex === TITLE_WORDS.length - 1 && (
                  <span className="mw-count">
                    <span className="mw-count-num" key={activeCount}>
                      ({pad(activeCount)})
                    </span>
                  </span>
                )}
              </span>
            ))}
          </h1>

          <div className="mw-rule" aria-hidden="true" />

          <div className="mw-sub">
            <p className="mw-lede">
              <Words text={LEDE} />
            </p>

            <div className="mw-filters" ref={filtersRef}>
              <span className="mw-filter-fill" ref={fillRef} aria-hidden="true" />
              {FILTER_OPTIONS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => chooseFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  className={`mw-filter ${activeFilter === filter ? "active" : ""}`}
                >
                  {filter} <span className="mw-filter-count">{projectsFor(filter).length}</span>
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="mw-grid" ref={gridRef}>
          {columns.map((column, i) => (
            <div className="mw-col" key={i}>
              {column.map(({ project, index }) => renderCard(project, index))}
            </div>
          ))}
        </div>

        <footer className="mw-foot">
          <div className="mw-ghost" aria-hidden="true">
            {GHOST_WORD}
          </div>
          <span className="mw-foot-label mw-foot-fade">
            End of the index · {pad(config.projects.length)} projects
          </span>
          <Link to="/" className="mw-foot-home" data-cursor="disable">
            <span className="mw-foot-home-inner">
              <span className="mw-foot-arrow" aria-hidden="true">
                ←
              </span>
              Back to Home
            </span>
          </Link>
          <a
            href={config.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mw-link mw-foot-fade"
          >
            <span className="mw-link-text">More on GitHub</span> <MdArrowOutward />
          </a>
        </footer>
      </div>
    </div>
  );
};

export default MyWorks;
