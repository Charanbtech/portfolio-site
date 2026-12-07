import { useEffect, useRef } from "react";
import "./styles/Career.css";
import { config } from "../config";
import { setAllTimeline } from "./utils/GsapScroll";
import gsap from "gsap";

const GHOST_WORD = "JOURNEY";
const HEADING = "My career & experience";

const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  const parts = period.split(/\s*[–-]\s*/);
  if (parts.length > 0 && parts[0]) {
    const yearMatch = parts[0].match(/\d{4}/);
    return yearMatch ? yearMatch[0] : parts[0];
  }
  return period;
};

const Word = ({ text, className = "" }: { text: string; className?: string }) => (
  <span className="career-heading-mask">
    <span className={`career-heading-word ${className}`}>{text}</span>
  </span>
);

const Career = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      setAllTimeline(containerRef.current);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="career-section" id="career" ref={containerRef}>
      <div className="career-container">
        <div className="career-head">
          <div className="career-ghost" aria-hidden="true">
            {GHOST_WORD}
          </div>
          <h2 className="career-heading" aria-label={HEADING}>
            <span className="career-heading-line" aria-hidden="true">
              <Word text="My" /> <Word text="career" /> <Word text="&" className="career-heading-amp" />
            </span>
            <span className="career-heading-line" aria-hidden="true">
              <Word text="experience" className="career-heading-accent" />
            </span>
          </h2>
        </div>

        <div className="career-info">
          <div className="career-timeline-track"></div>
          <div className="career-timeline-progress"></div>
          <div className="career-progress-dot"></div>

          {config.experiences.map((exp, index) => {
            const year = getDisplayYear(exp.period);
            return (
              <div key={index} className="career-info-box">
                <div className="career-timeline-node"></div>
                <span className="career-node-arm" aria-hidden="true"></span>

                <div className="career-info-in">
                  <h3 className="career-year" aria-label={year}>
                    <span className="career-mask" aria-hidden="true">
                      <span className="career-rise career-year-faces">
                        <span className="career-year-line">{year}</span>
                        <span className="career-year-solid">{year}</span>
                      </span>
                    </span>
                  </h3>
                  <div className="career-role">
                    <h4>
                      <span className="career-mask">
                        <span className="career-rise">{exp.position}</span>
                      </span>
                    </h4>
                    <h5>
                      <span className="career-mask">
                        <span className="career-rise">{exp.company}</span>
                      </span>
                    </h5>
                    <span className="career-period-meta">
                      {exp.period}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </span>
                  </div>
                </div>

                <div className="career-details">
                  <div className="career-card-wrap">
                    <span className="career-card-line" aria-hidden="true"></span>
                    <div className="career-details-card">
                      <p className="career-card-desc">{exp.description}</p>
                      {exp.responsibilities.length > 0 && (
                        <ul className="career-bullets">
                          {exp.responsibilities.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {exp.technologies.length > 0 && (
                        <div className="career-tech-tags">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="career-tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Career;
