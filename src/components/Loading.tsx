import { useEffect, useState } from "react";
import { useLoading } from "../context/LoadingProvider";
import { initialFX } from "./utils/initialFX";
import "./styles/Loading.css";

export default function Loading() {
  const { isMainMounted, setIsLoading } = useLoading();
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!isMainMounted) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setOpening(true), reduced ? 0 : 1550);
    return () => window.clearTimeout(timer);
  }, [isMainMounted]);

  useEffect(() => {
    if (!opening) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      initialFX();
      setIsLoading(false);
    }, reduced ? 0 : 900);
    return () => window.clearTimeout(timer);
  }, [opening, setIsLoading]);

  return (
    <div className={`loading-screen${opening ? " is-opening" : ""}`} role="status" aria-label="Opening Charan B’s portfolio">
      <div className="welcome-type" aria-hidden="true">
        <span className="welcome-hello">Hello.</span>
        <span className="welcome-vanakkam" lang="ta">வணக்கம்.</span>
      </div>
      <div className="welcome-credit" aria-hidden="true">Charan B <i /> Portfolio</div>
      <div className="loading-wrap" aria-hidden="true" />
    </div>
  );
}
