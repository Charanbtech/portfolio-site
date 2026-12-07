import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/About.css";
import { config } from "../config";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

const GHOST_WORD = "WHO AM I";
// The part of the opening statement that gets the accent colour.
const STATEMENT_ACCENT = "worlds you can step into";

const Words = ({
  text,
  accent = false,
}: {
  text: string;
  accent?: boolean;
}) => (
  <>
    {text
      .split(" ")
      .filter(Boolean)
      .map((word, i) => (
        <span key={i}>
          <span className="about-word-mask">
            <span
              className={accent ? "about-word about-word-accent" : "about-word"}
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
  </>
);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const MOTION = "(prefers-reduced-motion: no-preference)";

      // Words rise out of their own masks, block after block.
      const riseWords = (blocks: Element[]) =>
        blocks.forEach((block, i) =>
          gsap.to(block.querySelectorAll(".about-word"), {
            yPercent: 0,
            opacity: 1,
            duration: 1.3,
            delay: 0.15 + i * 0.35,
            stagger: 0.02,
            ease: "expo.out",
          }),
        );
      const riseTitle = () =>
        gsap.to(".about-title-char", {
          yPercent: 0,
          duration: 1.4,
          stagger: 0.05,
          ease: "expo.out",
        });
      const risePills = () =>
        gsap.to(".about-skill-pill", {
          opacity: 1,
          y: 0,
          duration: 1.4,
          stagger: 0.08,
          ease: "expo.out",
        });
      const hideText = () => {
        gsap.set(".about-title-char", { yPercent: 115 });
        gsap.set(".about-word", { yPercent: 110, opacity: 0 });
        gsap.set(".about-skill-pill", { opacity: 0, y: 22 });
      };

      // The portrait arrives once: it rises and fades in while the picture settles out of a
      // zoom, then the crop marks tick on.
      const openPortrait = () =>
        gsap
          .timeline()
          .fromTo(
            ".about-block",
            { y: 70, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" },
            0,
          )
          .fromTo(
            ".about-shot",
            { scale: 1.42 },
            { scale: 1.12, duration: 2.2, ease: "power3.out" },
            0,
          )
          .fromTo(
            ".about-mark",
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.9,
              stagger: 0.07,
              ease: "power3.out",
            },
            0.8,
          );
      const hidePortrait = () => {
        gsap.set(".about-block", { opacity: 0 });
        gsap.set(".about-mark", { opacity: 0 });
      };

      // Desktop: the section is one cinematic shot driven by the scroll. It holds in place while
      // a "camera" (the whole layout, scaled and moved) starts on the full view, pushes in on the
      // opening statement, glides left to the portrait, glides right to the description, then
      // pulls back out. Between glides the camera keeps creeping in, so every bit of scroll
      // moves something and the shot never sits dead.
      mm.add(`${MOTION} and (min-width: 1025px)`, () => {
        const pick = (selector: string) =>
          section.querySelector<HTMLElement>(selector);
        const layout = pick(".about-container");
        const intro = pick(".about-intro");
        const frame = pick(".about-frame");
        const story = pick(".about-story");
        if (!layout || !intro || !frame || !story) return;

        type Shot = { x: number; y: number; scale: number };
        const wide = (): Shot => ({ x: 0, y: 0, scale: 1 });
        // Where the layout has to sit, and at what scale, for one element to fill the screen.
        // `push` zooms a little further about the same centre, for the slow creep.
        const focus = (
          el: HTMLElement,
          maxScale: number,
          heightFill: number,
          push = 1,
        ): Shot => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const scale =
            Math.min(
              maxScale,
              (vw * 0.84) / el.offsetWidth,
              (vh * heightFill) / el.offsetHeight,
            ) * push;
          return {
            scale,
            x:
              vw / 2 -
              section.getBoundingClientRect().left -
              layout.offsetLeft -
              scale * (el.offsetLeft + el.offsetWidth / 2),
            y:
              vh / 2 -
              layout.offsetTop -
              scale * (el.offsetTop + el.offsetHeight / 2),
          };
        };
        const onIntro = (push = 1) => focus(intro, 2.2, 0.7, push);
        const onPortrait = (push = 1) => focus(frame, 1.7, 0.78, push);
        const onStory = (push = 1) => focus(story, 1.9, 0.74, push);

        gsap.set(layout, { transformOrigin: "0 0" });
        hideText();
        hidePortrait();

        let introShown = false;
        const showIntro = () => {
          if (introShown) return;
          introShown = true;
          openPortrait();
          riseTitle();
          riseWords([intro]);
        };
        let storyShown = false;
        const showStory = () => {
          if (storyShown) return;
          storyShown = true;
          riseWords(gsap.utils.toArray<Element>(".about-para"));
          gsap.delayedCall(0.5, risePills);
        };

        ScrollTrigger.create({
          trigger: section,
          start: "top 62%",
          once: true,
          onEnter: showIntro,
        });

        // While the camera is moving, the layout is kept as one GPU layer that is simply scaled
        // (cheap, no re-drawing of text every frame). When it comes to rest the hint is dropped
        // so the browser redraws the text sharp at the new size.
        let settle: gsap.core.Tween | undefined;
        const keepOnGpu = () => {
          layout.style.willChange = "transform";
          settle?.kill();
          settle = gsap.delayedCall(0.35, () => {
            layout.style.willChange = "auto";
          });
        };

        // The camera path is a paused timeline. The scroll only says where the camera should be;
        // a follower then moves the playhead there at a capped cruising speed with a soft start
        // and stop. Scrolling slowly, it tracks the scroll; scrolling fast, the glides still take
        // their time instead of whipping round.
        const tl = gsap.timeline({ paused: true, onUpdate: keepOnGpu });
        const CRUISE = 1; // timeline seconds per real second: a glide takes at least ~1.2s
        let target = 0;
        let playhead = 0;
        let speed = 0;
        let limit = CRUISE;
        const follow = (_time: number, deltaMs: number) => {
          const dt = Math.min(deltaMs, 50) / 1000;
          const gap = target - playhead;
          if (Math.abs(gap) < 0.0004 && Math.abs(speed) < 0.002) {
            if (gap !== 0) tl.time((playhead = target));
            speed = 0;
            return;
          }
          const wanted = gsap.utils.clamp(-limit, limit, gap * 3);
          speed += (wanted - speed) * Math.min(1, dt * 12);
          playhead = gsap.utils.clamp(0, tl.duration(), playhead + speed * dt);
          tl.time(playhead);
        };
        gsap.ticker.add(follow);

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=450%",
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            target = self.progress * tl.duration();
            // Also covers jumping straight past the section (a menu link, a reload mid-page),
            // where the section never becomes active and onToggle never fires.
            limit = self.isActive ? CRUISE : CRUISE * 6;
          },
          // Inside the section the camera cruises; once the section is left it catches up fast
          // so it is never caught mid-move on the way out.
          onToggle: (self) => {
            limit = self.isActive ? CRUISE : CRUISE * 6;
          },
          onLeave: () => {
            showIntro();
            showStory();
          },
          // Stop positions depend on the window size, so re-measure them after a resize.
          onRefresh: () => {
            tl.invalidate();
            tl.time(0, true).time(playhead, true);
          },
        });
        const move = (
          from: () => Shot,
          to: () => Shot,
          at: number,
          duration: number,
          ease: string,
        ) =>
          tl.fromTo(
            layout,
            { x: () => from().x, y: () => from().y, scale: () => from().scale },
            {
              x: () => to().x,
              y: () => to().y,
              scale: () => to().scale,
              duration,
              ease,
              immediateRender: false,
            },
            at,
          );
        const GLIDE = "sine.inOut";
        const CREEP = "none";

        move(wide, onIntro, 0, 1, GLIDE);
        move(onIntro, () => onIntro(1.05), 1, 0.7, CREEP);
        move(() => onIntro(1.05), onPortrait, 1.7, 1.2, GLIDE);
        move(onPortrait, () => onPortrait(1.06), 2.9, 0.7, CREEP);
        move(() => onPortrait(1.06), onStory, 3.6, 1.2, GLIDE);
        move(onStory, () => onStory(1.05), 4.8, 0.7, CREEP);
        move(() => onStory(1.05), wide, 5.5, 1, GLIDE);
        tl.call(showStory, undefined, 4.1)
          .fromTo(
            ".about-zoom",
            { scale: 1 },
            { scale: 1.1, duration: 1.9, ease: "sine.inOut" },
            1.7,
          )
          .fromTo(
            ".about-ghost",
            { xPercent: 6 },
            { xPercent: -34, duration: 6.5, ease: "none" },
            0,
          );

        return () => {
          gsap.ticker.remove(follow);
          tl.kill();
          settle?.kill();
          layout.style.willChange = "";
        };
      });

      // Phones and tablets: no pinning. The portrait opens once when it scrolls into view and
      // the text rises block by block.
      mm.add(`${MOTION} and (max-width: 1024px)`, () => {
        hideText();
        hidePortrait();

        ScrollTrigger.create({
          trigger: ".about-frame",
          start: "top 78%",
          once: true,
          onEnter: openPortrait,
        });
        gsap.fromTo(
          ".about-pan",
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-frame",
              start: "top bottom",
              end: "bottom top",
              scrub: SCRUB,
            },
          },
        );
        gsap.fromTo(
          ".about-ghost",
          { xPercent: 6 },
          {
            xPercent: -34,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: SCRUB,
            },
          },
        );

        ScrollTrigger.create({
          trigger: ".about-title",
          start: "top 88%",
          once: true,
          onEnter: riseTitle,
        });
        ScrollTrigger.batch(".about-statement, .about-para", {
          start: "top 90%",
          once: true,
          onEnter: riseWords,
        });
        ScrollTrigger.create({
          trigger: ".about-top-skills",
          start: "top 92%",
          once: true,
          onEnter: risePills,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [statement, ...paragraphs] = Array.isArray(config.about.description)
    ? config.about.description
    : [config.about.description];
  const accentAt = statement.indexOf(STATEMENT_ACCENT);

  return (
    <div className="about-section" id="about" ref={sectionRef}>
      <div className="about-ghost" aria-hidden="true">
        {GHOST_WORD}
      </div>

      <div className="about-container">
        <div className="about-image-col">
          <div className="about-frame">
            <div className="about-block">
              <div className="about-pan">
                <div className="about-shot">
                  <div className="about-zoom">
                    <img
                      src="/images/charan_about_color.webp"
                      alt="Portrait of Charan B"
                      className="about-portrait"
                      width={1200}
                      height={1200}
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>

            {["tl", "tr", "bl", "br"].map((corner) => (
              <span
                className={`about-mark about-mark-${corner}`}
                aria-hidden="true"
                key={corner}
              />
            ))}
          </div>
        </div>

        <div className="about-text-col">
          <div className="about-intro">
            <h3 className="about-title" aria-label={config.about.title}>
              {config.about.title.split("").map((char, i) => (
                <span className="about-title-mask" aria-hidden="true" key={i}>
                  <span className="about-title-char">
                    {char === " " ? " " : char}
                  </span>
                </span>
              ))}
            </h3>

            <h2 className="about-statement">
              {accentAt < 0 ? (
                <Words text={statement} />
              ) : (
                <>
                  <Words text={statement.slice(0, accentAt)} />
                  <Words text={STATEMENT_ACCENT} accent />
                  <Words
                    text={statement.slice(accentAt + STATEMENT_ACCENT.length)}
                  />
                </>
              )}
            </h2>
          </div>

          <div className="about-story">
            <div className="para-container">
              {paragraphs.map((text, i) => (
                <p key={i} className="about-para">
                  <Words text={text} />
                </p>
              ))}
            </div>

            {config.about.topSkills?.length > 0 && (
              <div className="about-top-skills">
                <span className="about-top-skills-label">Core Focus</span>
                <div className="about-top-skills-list">
                  {config.about.topSkills.map((skill) => (
                    <span key={skill} className="about-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
