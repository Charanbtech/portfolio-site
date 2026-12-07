import { PropsWithChildren, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Landing.css";
import TypewriterName from "./TypewriterName";
import { config } from "../config";
import { lenis } from "./Navbar";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

const HERO_WORD = "CHARAN";
const SLATS = 7;

const Landing = ({ children }: PropsWithChildren) => {
  const section = useRef<HTMLDivElement>(null);

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#work") as HTMLElement | null;
    if (target) {
      if (lenis && window.innerWidth > 1024) {
        lenis.scrollTo(target, { offset: 0, duration: 1.3 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);

    // Layers separate at different speeds as the hero scrolls away.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: SCRUB },
        })
        .to(".hero-word-wrap", { yPercent: 42 }, 0)
        .to(".hero-person", { yPercent: 6 }, 0)
        .to(".landing-content-left", { y: -60, opacity: 0, duration: 0.6 }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="landing-section" id="landingDiv" ref={section}>
      <div className="hero-stage">
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-word-wrap" aria-hidden="true">
          <div className="hero-word">
            {HERO_WORD.split("").map((letter, i) => (
              <span className="hero-letter" key={i}>
                <span className="hero-face hero-face-solid">{letter}</span>
                <span className="hero-face hero-face-line">{letter}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="hero-person">
          <div className="hero-person-inner">
            <img
              src="/images/charan_cutout.webp"
              alt="Charan standing, holding a pair of sunglasses"
              width={450}
              height={1288}
              draggable={false}
            />
            <div className="hero-slats" aria-hidden="true">
              {Array.from({ length: SLATS }, (_, i) => (
                <span
                  className="hero-slat"
                  key={i}
                  style={{
                    left: `${(i * 100) / SLATS}%`,
                    backgroundPosition: `${(i * 100) / (SLATS - 1)}% 0`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="landing-container">
        <div className="landing-content-left">
          <div className="landing-eyebrow">
            <span className="landing-eyebrow-dot"></span>
            XR Developer
          </div>
          <div className="landing-intro">
            <TypewriterName />
          </div>
          <div className="landing-info">
            <h2 className="landing-info-h2">I build spaces you can interact with.</h2>
            <p className="landing-tagline">I build hands-on VR training experiences and turn real-world gestures into digital interactions.</p>
            <div className="landing-cta-row">
              <a
                href="#work"
                onClick={scrollToWork}
                className="landing-btn landing-btn-primary"
              >
                Explore Featured Work ↓
              </a>
              <Link to="/myworks" className="landing-btn landing-btn-secondary">
                All Projects ({config.projects.length}) →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
};

export default Landing;
