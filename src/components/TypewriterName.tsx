import { useState, useEffect, useRef } from "react";

const NAMES = [
  "சரண் பா",       // Tamil
  "चरण बी",       // Hindi
  "ചരണ് ബി",      // Malayalam
  "చరణ్ బి",      // Telugu
  "ಚರಣ್ ಬಿ",      // Kannada
  "CHARAN B"      // English
];

const TypewriterName = () => {
  const [currentNameIndex, setCurrentNameIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [onScreen, setOnScreen] = useState(true);
  const rootRef = useRef<HTMLHeadingElement>(null);

  // Typing re-renders ten times a second, so it only runs while the hero is in view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!onScreen) return;
    let timer: number;

    const handleType = () => {
      const fullText = NAMES[currentNameIndex];

      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && currentText === fullText) {
        timer = window.setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentNameIndex((prev) => (prev + 1) % NAMES.length);
        timer = window.setTimeout(() => {}, 500);
      } else {
        timer = window.setTimeout(handleType, typingSpeed);
      }
    };

    timer = window.setTimeout(handleType, currentText === "" && !isDeleting ? 500 : typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentNameIndex, typingSpeed, onScreen]);

  return (
    <h1 aria-label="Charan B" className="typewriter-name" style={{ margin: 0 }} ref={rootRef}>
      <span>{currentText || "\u00A0"}</span>
      <span className="blinking-cursor" aria-hidden="true">|</span>
    </h1>
  );
};

export default TypewriterName;
