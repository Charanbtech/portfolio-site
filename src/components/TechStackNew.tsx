import { useEffect, useRef, useState } from "react";
import "./styles/TechStackNew.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCRUB } from "./utils/scrub";

gsap.registerPlugin(ScrollTrigger);

type Category = "All" | "XR & 3D" | "AI / ML" | "Full-Stack" | "Embedded & Tools";

interface TechItem {
  id: string;
  name: string;
  icon: string;
  url: string;
  category: Category[];
}

const techItems: TechItem[] = [
  // XR & 3D
  { id: "un", name: "Unity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg", url: "https://unity.com", category: ["All", "XR & 3D"] },
  { id: "cs", name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", url: "https://learn.microsoft.com/en-us/dotnet/csharp/", category: ["All", "XR & 3D"] },
  { id: "xr", name: "XR Toolkit", icon: "https://api.iconify.design/mdi/virtual-reality.svg?color=%237f40ff", url: "https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@latest", category: ["All", "XR & 3D"] },
  { id: "bl", name: "Blender", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg", url: "https://blender.org", category: ["All", "XR & 3D", "Embedded & Tools"] },
  { id: "vr", name: "VR / MR", icon: "https://api.iconify.design/carbon/3d-mpr-toggle.svg?color=%2300bfff", url: "#", category: ["All", "XR & 3D"] },

  // AI / ML & Vision
  { id: "cv", name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg", url: "https://opencv.org", category: ["All", "AI / ML"] },
  { id: "pt", name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg", url: "https://pytorch.org", category: ["All", "AI / ML"] },
  { id: "tf", name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg", url: "https://tensorflow.org", category: ["All", "AI / ML"] },
  { id: "ml", name: "Machine Learning", icon: "https://api.iconify.design/carbon/machine-learning-model.svg?color=%238a2be2", url: "#", category: ["All", "AI / ML"] },
  { id: "dl", name: "Deep Learning", icon: "https://api.iconify.design/carbon/network-4.svg?color=%2300bfff", url: "#", category: ["All", "AI / ML"] },
  { id: "yolo", name: "YOLO / CNN", icon: "https://api.iconify.design/mdi/eye-outline.svg?color=%236830ff", url: "#", category: ["All", "AI / ML"] },
  { id: "mp", name: "MediaPipe", icon: "https://api.iconify.design/mdi/hand-wave-outline.svg?color=%230ea5e9", url: "https://developers.google.com/mediapipe", category: ["All", "AI / ML", "XR & 3D"] },
  { id: "nlp", name: "NLP", icon: "https://api.iconify.design/carbon/string-text.svg?color=%23ff1493", url: "#", category: ["All", "AI / ML"] },
  { id: "sr", name: "Speech / Whisper", icon: "https://api.iconify.design/mdi/microphone-outline.svg?color=%237f40ff", url: "#", category: ["All", "AI / ML"] },
  { id: "hf", name: "Hugging Face", icon: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg", url: "https://huggingface.co", category: ["All", "AI / ML"] },
  { id: "dp", name: "Data Pipelines", icon: "https://api.iconify.design/carbon/data-1.svg?color=%2332cd32", url: "#", category: ["All", "AI / ML", "Full-Stack"] },

  // Full-Stack & Cloud
  { id: "rc", name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev", category: ["All", "Full-Stack"] },
  { id: "flk", name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg", url: "https://flask.palletsprojects.com/", category: ["All", "Full-Stack"] },
  { id: "nd", name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", url: "https://nodejs.org", category: ["All", "Full-Stack"] },
  { id: "dk", name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", url: "https://docker.com", category: ["All", "Full-Stack", "Embedded & Tools"] },
  { id: "mg", name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://mongodb.com", category: ["All", "Full-Stack"] },
  { id: "mq", name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://mysql.com", category: ["All", "Full-Stack"] },
  { id: "fb", name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", url: "https://firebase.google.com", category: ["All", "Full-Stack"] },
  { id: "fl", name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg", url: "https://flutter.dev", category: ["All", "Full-Stack"] },

  // Embedded & Tools
  { id: "py", name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org", category: ["All", "AI / ML", "Embedded & Tools"] },
  { id: "jv", name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", url: "https://java.com", category: ["All", "Embedded & Tools"] },
  { id: "ard", name: "Arduino IDE", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg", url: "https://arduino.cc", category: ["All", "Embedded & Tools"] },
  { id: "bt", name: "Bluetooth", icon: "https://api.iconify.design/mdi/bluetooth.svg?color=%232563eb", url: "#", category: ["All", "Embedded & Tools"] },
  { id: "as", name: "Android Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg", url: "https://developer.android.com/studio", category: ["All", "Full-Stack", "Embedded & Tools"] },
  { id: "gt", name: "Git/GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", url: "https://github.com", category: ["All", "Embedded & Tools"] },
  { id: "fg", name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", url: "https://figma.com", category: ["All", "Embedded & Tools"] },
  { id: "au", name: "Automation", icon: "https://api.iconify.design/mdi/cogs.svg?color=%23ff8c00", url: "#", category: ["All", "Embedded & Tools"] },
];

const categories: Category[] = ["All", "XR & 3D", "AI / ML", "Full-Stack", "Embedded & Tools"];

const GHOST_WORD = "TOOLKIT";
const pad = (n: number) => String(n).padStart(2, "0");

const TechStackNew = () => {
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [failedIcons, setFailedIcons] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const shownCount = techItems.filter((item) => item.category.includes(activeFilter)).length;

  // Give every tile its diagonal position (row + column) so the shutters open and close
  // as a wave travelling across the wall, whatever the column count is.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const measure = () => {
      // Tiles filtered out on phones are not rendered at all, so they have no position.
      const tiles = (Array.from(grid.children) as HTMLElement[]).filter((t) => t.offsetParent);
      const lefts = [...new Set(tiles.map((t) => t.offsetLeft))].sort((a, b) => a - b);
      const tops = [...new Set(tiles.map((t) => t.offsetTop))].sort((a, b) => a - b);
      tiles.forEach((tile) => {
        const wave = lefts.indexOf(tile.offsetLeft) + tops.indexOf(tile.offsetTop);
        tile.style.setProperty("--wave", String(wave));
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [activeFilter]);

  // On phones the filtered wall gets shorter, so everything below needs re-measuring.
  const lastFilter = useRef(activeFilter);
  useEffect(() => {
    if (lastFilter.current === activeFilter) return;
    lastFilter.current = activeFilter;
    if (window.matchMedia("(max-width: 768px)").matches) ScrollTrigger.refresh();
  }, [activeFilter]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The ghost word travels sideways behind the heading with the scroll.
        gsap.fromTo(
          ".ts-ghost",
          { xPercent: -30 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: SCRUB },
          }
        );

        gsap
          .timeline({ scrollTrigger: { trigger: ".ts-head", start: "top 84%", once: true } })
          .fromTo(".ts-title-word", { yPercent: 115 }, { yPercent: 0, duration: 1.5, stagger: 0.1, ease: "expo.out" }, 0)
          .fromTo(".ts-subtitle", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out" }, 0.35)
          .fromTo(
            ".ts-filter",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1.3, stagger: 0.07, ease: "expo.out" },
            0.5
          )
          .fromTo(".ts-status", { opacity: 0 }, { opacity: 1, duration: 1.4, ease: "power2.out" }, 0.9);

        // The wall starts shuttered; the shutters themselves are CSS-driven (see .ts-cover)
        // so the same motion serves both the entrance and the category filter.
        section.classList.add("ts-armed");
        const opener = ScrollTrigger.create({
          trigger: ".ts-grid",
          start: "top 86%",
          once: true,
          onEnter: () => section.classList.add("ts-in"),
        });

        return () => {
          opener.kill();
          section.classList.remove("ts-armed", "ts-in");
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="techstack-new" ref={sectionRef}>
      <div className="ts-ghost" aria-hidden="true">
        {GHOST_WORD}
      </div>

      <div className="ts-content">
        <div className="ts-head">
          <h2 className="ts-title" aria-label="Tech Stack">
            <span className="ts-title-mask" aria-hidden="true">
              <span className="ts-title-word">Tech</span>
            </span>{" "}
            <span className="ts-title-mask" aria-hidden="true">
              <span className="ts-title-word ts-title-accent">Stack</span>
            </span>
          </h2>
          <p className="ts-subtitle">
            An interactive overview of the XR, Computer Vision, AI, and Full-Stack tools I build with.
          </p>
        </div>

        <div className="ts-bar">
          <div className="ts-filters" role="group" aria-label="Filter tools by discipline">
            {categories.map((cat) => {
              const count = techItems.filter((item) => item.category.includes(cat)).length;
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  aria-pressed={isActive}
                  className={isActive ? "ts-filter active" : "ts-filter"}
                >
                  <span className="ts-filter-label">
                    {cat} <span className="ts-filter-count">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="ts-status" aria-live="polite">
            <span className="ts-status-now">{pad(shownCount)}</span> / {pad(techItems.length)} tools
          </p>
        </div>

        <div className="ts-grid" ref={gridRef}>
          {techItems.map((tech, idx) => {
            const isExternal = tech.url.startsWith("http");
            const isFailed = Boolean(failedIcons[tech.id]);
            const isOff = !tech.category.includes(activeFilter);
            return (
              <a
                key={tech.id}
                href={isExternal ? tech.url : undefined}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                onClick={(e) => {
                  if (!isExternal) e.preventDefault();
                }}
                className={isOff ? "ts-tile is-off" : "ts-tile"}
                title={tech.name}
                aria-hidden={isOff || undefined}
                tabIndex={isOff ? -1 : undefined}
              >
                <span className="ts-tile-line" aria-hidden="true" />
                <span className="ts-tile-face">
                  <span className="ts-tile-inner">
                    <span className="ts-logo">
                      {isFailed ? (
                        <span className="ts-logo-fallback">{tech.name.slice(0, 2).toUpperCase()}</span>
                      ) : (
                        <img
                          src={tech.icon}
                          alt=""
                          loading="lazy"
                          draggable={false}
                          onError={() => setFailedIcons((prev) => ({ ...prev, [tech.id]: true }))}
                        />
                      )}
                    </span>
                    <span className="ts-name">{tech.name}</span>
                  </span>
                  <span
                    className="ts-cover"
                    aria-hidden="true"
                    style={{ transformOrigin: idx % 2 ? "50% 100%" : "50% 0%" }}
                  />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
