import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { FiAward } from "react-icons/fi";
import Lenis from "lenis";
import type { CSSProperties, MouseEvent } from "react";
import "./styles/Navbar.css";
import { config } from "../config";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const NAV_ITEMS = [
  { id: "about", image: "charan_about_color.webp", caption: "Charan B", label: "About", href: "#about" },
  { id: "career", image: "covers/vmarch.svg", caption: "VMARCH casualty care trainer", label: "Experience", href: "#career" },
  { id: "work", image: "covers/knee-surgery.svg", caption: "VR knee surgery simulator", label: "Projects", href: "#work" },
  { id: "certificates", image: "covers/vmarch.svg", caption: "VMARCH training simulation", label: "Certificates", href: "#certificates" },
  { id: "contact", image: "new_hero.png", caption: "Charan B", label: "Contact", href: "#contact" },
];

const COLLECTIONS = [
  { label: "Explore work", sections: ["work", "career", "certificates"] },
  { label: "Meet Charan", sections: ["about", "contact"] },
];

const internships = config.experiences.filter(item => item.employmentType === "Internship").length;

// The small line shown beside each section name in the index
const SECTION_NOTES: Record<string, [string, string]> = {
  work: [`${config.projects.length} builds`, "XR, AI & full-stack"],
  career: [`${internships} internships`, "IITM Pravartak · iGradAI Labs"],
  certificates: [`${config.certificates.length} credentials`, "Google, EduSkills & more"],
  about: ["Who I am", "XR developer from Tamil Nadu"],
  contact: ["Say hello", config.contact.email],
};

const INDEX_LINKS = [
  { label: "Email", href: `mailto:${config.contact.email}` },
  { label: "GitHub", href: config.contact.github },
  { label: "LinkedIn", href: config.contact.linkedin },
  { label: "Instagram", href: config.contact.instagram },
];

const Navbar = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closingRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [collection, setCollection] = useState(COLLECTIONS[0]);
  const sections = collection.sections.map(id => NAV_ITEMS.find(item => item.id === id)!);
  const [preview, setPreview] = useState(NAV_ITEMS[0]);
  const tiltRef = useRef<HTMLDivElement>(null);

  // The preview print leans gently after the cursor while the index is open
  useEffect(() => {
    const dialog = dialogRef.current;
    const card = tiltRef.current;
    if (!isOpen || !dialog || !card) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const to = (prop: string) => gsap.quickTo(card, prop, { duration: 0.9, ease: "power3.out" });
    const x = to("x"), y = to("y"), rotateX = to("rotationX"), rotateY = to("rotationY");
    const onMove = (event: PointerEvent) => {
      const dx = event.clientX / window.innerWidth - 0.5;
      const dy = event.clientY / window.innerHeight - 0.5;
      x(dx * 26); y(dy * 18); rotateY(dx * 9); rotateX(dy * -7);
    };
    dialog.addEventListener("pointermove", onMove);
    return () => {
      dialog.removeEventListener("pointermove", onMove);
      gsap.killTweensOf(card);
    };
  }, [isOpen]);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    lenis = new Lenis({
      // Each frame closes a fixed share of the remaining distance. Unlike a timed ease, which
      // restarts on every wheel notch, the speed never jumps while the wheel keeps turning.
      lerp: 0.09,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.4,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.stop();

    // One clock for everything: the smooth scroll, ScrollTrigger and every tween advance in
    // the same frame callback, so scroll-linked motion never runs a frame behind the page.
    const instance = lenis;
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);

    const onScroll = ({ scroll }: Lenis) => {
      ScrollTrigger.update();
      if (scroll < 50) setActiveSection("");
    };
    instance.on("scroll", onScroll);

    const onResize = () => {
      lenis?.resize();
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      instance.destroy();
      lenis = null;
    };
  }, []);

  function openIndex(group: typeof COLLECTIONS[number], trigger: HTMLButtonElement) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setCollection(group);
    setPreview(NAV_ITEMS.find(item => item.id === group.sections[0])!);
    const rect = trigger.getBoundingClientRect();
    dialog.style.setProperty("--button-mask",
      `inset(${rect.top}px ${window.innerWidth - rect.right}px ${window.innerHeight - rect.bottom}px ${rect.left}px round 10px)`);
    dialog.showModal();
    lenis?.stop();
    setIsOpen(true);
  }

  async function closeIndex(destination?: string) {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;
    closingRef.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      await dialog.animate(
        [{ clipPath: getComputedStyle(dialog).clipPath },
         { clipPath: dialog.style.getPropertyValue("--button-mask") }],
        { duration: 310, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" }
      ).finished;
    }
    dialog.close();
    dialog.getAnimations().forEach(animation => animation.cancel());
    closingRef.current = false;
    setIsOpen(false);
    lenis?.start();
    if (destination) navigateToSection(destination);
  }

  function navigateToSection(destination: string) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = document.querySelector<HTMLElement>(destination);
    if (!target) return;
    if (window.innerWidth > 1024 && lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.1, immediate: reduced });
    } else {
      target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    }
    if (location.hash !== destination) history.pushState(null, "", destination);
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }

  function switchCollection(group: typeof COLLECTIONS[number]) {
    setCollection(group);
    setPreview(NAV_ITEMS.find(item => item.id === group.sections[0])!);
  }

  const otherCollection = COLLECTIONS.find(group => group !== collection)!;

  function follow(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dialogRef.current?.open) void closeIndex(href);
    else navigateToSection(href);
  }

  return (
    <>
      <nav className="header" aria-label="Primary navigation">
        <a className="index-signature" href="#landingDiv">Charan <em>B.</em></a>
        <div className="collection-links">
          {COLLECTIONS.map(group => <button key={group.label} className="collection-trigger"
            onClick={event => openIndex(group, event.currentTarget)} aria-haspopup="dialog" aria-controls="portfolio-index"
            aria-expanded={isOpen && collection === group}>
            {group.label}<i aria-hidden="true"/>
          </button>)}
        </div>
      </nav>
      <dialog ref={dialogRef} id="portfolio-index" className="index-sheet" data-personal={collection.sections.includes("about")} aria-labelledby="collection-title"
        onCancel={event => { event.preventDefault(); void closeIndex(); }} data-lenis-prevent>
        <div className="index-inner">
          <div className="index-heading"><span id="collection-title">{collection.label}</span>
            <button type="button" className="index-close" onClick={() => void closeIndex()}>Close <span aria-hidden="true">&times;</span></button>
          </div>
          <div className="index-layout">
            <nav aria-label="Portfolio sections">
              {sections.map((item, index) => <a key={item.id} href={item.href}
                style={{ "--delay": `${index * 45}ms` } as CSSProperties}
                aria-current={item.id === activeSection ? "location" : undefined}
                onMouseEnter={() => setPreview(item)} onFocus={() => setPreview(item)}
                onClick={event => follow(event, item.href)}><small className="index-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</small><span>{item.label}</span>
                <em className="index-meta"><b>{SECTION_NOTES[item.id][0]}</b>{SECTION_NOTES[item.id][1]}</em><i className="section-thumb" aria-hidden="true">
                  {item.id === "certificates" ? <FiAward/> : <img src={`/images/${item.image}`} alt="" loading="lazy" decoding="async"/>}
                </i></a>)}
            </nav>
            {isOpen && <div className="index-print-tilt" ref={tiltRef}><figure className="index-print">
              <div className="index-images">{preview.id === "certificates" && <div className="credential-preview"><FiAward/></div>}{sections.filter(item => item.id !== "certificates").map(item => <img key={item.id}
                src={`/images/${item.image}`} alt="" decoding="async" data-visible={item.id === preview.id}/>)}</div>
              <figcaption key={preview.id}>{preview.id === "certificates" ? "Technical credentials" : preview.caption}</figcaption>
            </figure></div>}
          </div>
          <div className="index-ghost" aria-hidden="true" key={`ghost-${collection.label}`}>
            <div>{[0, 1].map(copy => <span key={copy}>{sections.map(item => `${item.label} · `).join("")}</span>)}</div>
          </div>
          <footer className="index-foot" key={collection.label}>
            <p>{config.developer.tagline}</p>
            <ul>
              {INDEX_LINKS.map(link => <li key={link.label}><a href={link.href}
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label}</a></li>)}
            </ul>
            <button type="button" className="index-switch" onClick={() => switchCollection(otherCollection)}>
              {otherCollection.label} <span aria-hidden="true">&rarr;</span>
            </button>
          </footer>
        </div>
      </dialog>
      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
    </>
  );
};

export default Navbar;
