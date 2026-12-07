import { MdArrowOutward, MdArrowUpward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { lenis } from "./Navbar";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

// The closing word bookends the hero's giant "CHARAN": same solid / outlined rolling letters.
const FINALE_WORDS = ["LET’S", "TALK"];
const EYEBROW = "Get in touch";
const MAIL_HREF = `mailto:${config.contact.email}?subject=Connecting%20Regarding%20Portfolio&body=I%20explored%20your%20portfolio%20and%20was%20impressed%20by%20your%20work.%0A%0AI%20would%20love%20to%20connect%20regarding%20a%20potential%20project%20or%20role.`;

const SOCIALS = [
  { label: "Github", href: config.contact.github, external: true },
  { label: "Linkedin", href: config.contact.linkedin, external: true },
  { label: "Instagram", href: config.contact.instagram, external: true },
  { label: "Email", href: MAIL_HREF, external: false },
];

const ROLL = 112;

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const backToTop = () => {
    if (lenis && window.innerWidth > 1024) {
      lenis.scrollTo(0, { duration: 1.8 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", fine: "(hover: hover) and (pointer: fine)" },
        (self) => {
          const { motion, fine } = self.conditions as { motion: boolean; fine: boolean };
          const root = sectionRef.current;
          if (!motion || !root) return;

          // --- Giant word -------------------------------------------------------------
          // Each letter owns two prepared rolls (to outline, back to solid). A slow wave flips
          // the whole word every few seconds, and a mouse can flip single letters on its own.
          const letters = gsap.utils.toArray<HTMLElement>(".contact-letter");
          const roll = { duration: 1.25, ease: "expo.inOut", immediateRender: false };
          const state = letters.map(() => ({ outlined: false, busy: true }));
          const rolls = letters.map((letter, i) => {
            const solid = letter.querySelector(".contact-face-solid");
            const line = letter.querySelector(".contact-face-line");
            const done = () => {
              state[i].busy = false;
            };
            return {
              toLine: gsap
                .timeline({ paused: true, onComplete: done })
                .fromTo(solid, { yPercent: 0 }, { yPercent: -ROLL, ...roll }, 0)
                .fromTo(line, { yPercent: ROLL }, { yPercent: 0, ...roll }, 0),
              toSolid: gsap
                .timeline({ paused: true, onComplete: done })
                .fromTo(line, { yPercent: 0 }, { yPercent: -ROLL, ...roll }, 0)
                .fromTo(solid, { yPercent: ROLL }, { yPercent: 0, ...roll }, 0),
            };
          });
          const flip = (i: number) => {
            const s = state[i];
            if (s.busy) return;
            s.busy = true;
            s.outlined = !s.outlined;
            (s.outlined ? rolls[i].toLine : rolls[i].toSolid).restart();
          };

          const wave = gsap.timeline({ paused: true, repeat: -1 });
          letters.forEach((_, i) => wave.call(flip, [i], 2.6 + i * 0.07));
          wave.to({}, { duration: 4.8 }, 0);

          let entered = false;
          let onScreen = false;
          gsap.set(".contact-face-line", { yPercent: ROLL, y: 0 });
          gsap.fromTo(
            ".contact-face-solid",
            { yPercent: ROLL },
            {
              yPercent: 0,
              duration: 1.5,
              stagger: 0.07,
              ease: "expo.out",
              scrollTrigger: { trigger: ".contact-word", start: "top 86%", once: true },
              onComplete: () => {
                state.forEach((s) => (s.busy = false));
                entered = true;
                if (onScreen) wave.play();
              },
            }
          );
          ScrollTrigger.create({
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            onToggle: (st) => {
              onScreen = st.isActive;
              if (onScreen && entered) wave.play();
              else wave.pause();
            },
          });

          // The word settles into place as the page reaches its end (the hero's exit, reversed).
          gsap.fromTo(
            ".contact-word",
            { yPercent: 12 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: SCRUB },
            }
          );

          // --- Entrances --------------------------------------------------------------
          gsap
            .timeline({ scrollTrigger: { trigger: ".contact-head", start: "top 90%", once: true } })
            .fromTo(
              ".contact-eyebrow-char",
              { yPercent: 115 },
              { yPercent: 0, duration: 1.4, stagger: 0.04, ease: "expo.out" },
              0
            )
            .fromTo(".contact-name", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out" }, 0.3);

          gsap.fromTo(
            ".contact-rule",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.7,
              ease: "expo.inOut",
              scrollTrigger: { trigger: ".contact-rule", start: "top 94%", once: true },
            }
          );

          gsap
            .timeline({ scrollTrigger: { trigger: ".contact-grid", start: "top 90%", once: true } })
            .fromTo(
              ".contact-direct .contact-rise",
              { yPercent: 115 },
              { yPercent: 0, duration: 1.4, stagger: 0.1, ease: "expo.out" },
              0
            )
            .fromTo(
              ".contact-socials .contact-rise",
              { yPercent: 115 },
              { yPercent: 0, duration: 1.4, stagger: 0.09, ease: "expo.out" },
              0.15
            )
            .fromTo(
              ".contact-line",
              { scaleX: 0 },
              { scaleX: 1, duration: 1.5, stagger: 0.09, ease: "expo.inOut" },
              0.15
            )
            .fromTo(
              ".contact-social-arrow",
              { opacity: 0 },
              { opacity: 1, duration: 1.2, stagger: 0.09, ease: "power2.out" },
              0.7
            );

          gsap.fromTo(
            ".contact-bar > *",
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 1.4,
              stagger: 0.1,
              ease: "expo.out",
              scrollTrigger: { trigger: ".contact-bar", start: "top 98%", once: true },
            }
          );

          if (!fine) return;
          const hoverFlips = letters.map((letter, i) => {
            const onEnter = () => flip(i);
            letter.addEventListener("pointerenter", onEnter);
            return () => letter.removeEventListener("pointerenter", onEnter);
          });
          return () => hoverFlips.forEach((off) => off());
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-inner">
        <div className="contact-head">
          <h3 className="contact-eyebrow" aria-label={EYEBROW}>
            {EYEBROW.split("").map((char, i) => (
              <span className="contact-eyebrow-mask" aria-hidden="true" key={i}>
                <span className="contact-eyebrow-char">{char === " " ? " " : char}</span>
              </span>
            ))}
          </h3>
          <span className="contact-name">
            {config.developer.fullName} · {config.developer.title}
          </span>
        </div>

        <h2 className="contact-word" aria-label="Let’s talk">
          {FINALE_WORDS.map((word) => (
            <span className="contact-word-group" aria-hidden="true" key={word}>
              {word.split("").map((letter, i) => (
                <span className="contact-letter" key={i}>
                  <span className="contact-face contact-face-solid">{letter}</span>
                  <span className="contact-face contact-face-line">{letter}</span>
                </span>
              ))}
            </span>
          ))}
        </h2>

        <span className="contact-rule" aria-hidden="true" />

        <div className="contact-grid">
          <div className="contact-box contact-direct">
            <h4>
              <span className="contact-mask">
                <span className="contact-rise">Email</span>
              </span>
            </h4>
            <p className="contact-email">
              <span className="contact-mask">
                <span className="contact-rise">
                  <a href={MAIL_HREF} className="contact-email-link">
                    {config.contact.email}
                  </a>
                </span>
              </span>
            </p>
            <h4>
              <span className="contact-mask">
                <span className="contact-rise">Location</span>
              </span>
            </h4>
            <p>
              <span className="contact-mask">
                <span className="contact-rise">{config.social.location}</span>
              </span>
            </p>
          </div>

          <div className="contact-box contact-socials">
            <h4>
              <span className="contact-mask">
                <span className="contact-rise">Social</span>
              </span>
            </h4>
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                {...(social.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="contact-social"
              >
                <span className="contact-mask contact-social-label">
                  <span className="contact-rise">{social.label}</span>
                </span>
                <span className="contact-social-arrow" aria-hidden="true">
                  <MdArrowOutward />
                  <MdArrowOutward />
                </span>
                <span className="contact-line" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="contact-bar">
          <p className="contact-credit">
            Designed and Developed by <span>{config.developer.fullName}</span>
          </p>
          <span className="contact-year">
            <MdCopyright /> {new Date().getFullYear()}
          </span>
          <button type="button" className="contact-top" onClick={backToTop}>
            Back to top <MdArrowUpward aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
