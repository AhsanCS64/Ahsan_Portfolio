import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ShowcaseControls from "./ShowcaseControls.jsx";
import { ArrowUpRight, Check, Expand, TrendingUp } from "lucide-react";
import { credentials } from "../data/portfolio.js";

const stageLabels = [
  "Data Science",
  "Machine Learning",
  "Deep Learning",
  "PyTorch",
  "AI Engineering",
];

function Wire({ reverse = false }) {
  return (
    <svg
      className={`credentials-wire${reverse ? " credentials-wire--reverse" : ""}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className="credentials-wire__track" d="M0 90H38Q50 90 50 78V22Q50 10 62 10H100" />
      <path className="credentials-wire__pulse" d="M0 90H38Q50 90 50 78V22Q50 10 62 10H100" />
    </svg>
  );
}

export default function CertificateShowcase() {
  const [active, setActive] = useState(1);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  const current = credentials[active];
  const previous = (active - 1 + credentials.length) % credentials.length;
  const next = (active + 1) % credentials.length;
  const progressPercent = ((active + 1) / credentials.length) * 100;

  function selectIndex(index) {
    if (index === active) return;
    setDirection(index > active ? 1 : -1);
    setActive(index);
  }

  function neighbor(index, roleLabel) {
    const item = credentials[index];
    return (
      <button
        type="button"
        className="credentials-side"
        aria-label={`Show ${item.title}`}
        onClick={() => selectIndex(index)}
      >
        <img src={item.certificate} alt="" loading="lazy" />
        <span className="credentials-side__badge" aria-hidden="true">
          {roleLabel} · {String(index + 1).padStart(2, "0")}
        </span>
      </button>
    );
  }

  return (
    <div
      className="credentials-view"
      role="region"
      aria-roledescription="carousel"
      aria-label="Professional certificates"
    >
      <div className="credentials-progression" aria-label="Learning progression">
        <div className="credentials-progression__meta">
          <span className="credentials-progression__level">
            <TrendingUp size={14} aria-hidden="true" />
            Level {String(active + 1).padStart(2, "0")} of {String(credentials.length).padStart(2, "0")}
          </span>
          <span className="credentials-progression__pct">
            {Math.round(progressPercent)}% milestone track
          </span>
        </div>

        <div className="credentials-track" role="tablist" aria-label="Certificate milestones">
          <div className="credentials-track__rail" aria-hidden="true">
            <motion.div
              className="credentials-track__fill"
              initial={false}
              animate={{ width: `${(active / (credentials.length - 1)) * 100}%` }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {credentials.map((item, i) => {
            const isActive = i === active;
            const isReached = i <= active;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Level ${i + 1}: ${item.title}`}
                className={`credentials-step${isActive ? " is-active" : ""}${isReached ? " is-reached" : ""}`}
                onClick={() => selectIndex(i)}
              >
                <span className="credentials-step__node" aria-hidden="true">
                  {i < active ? <Check size={12} strokeWidth={2.6} /> : String(i + 1).padStart(2, "0")}
                </span>
                <span className="credentials-step__label">
                  {stageLabels[i] ?? `Stage ${i + 1}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="credentials-stage">
        {neighbor(previous, "Prev")}
        <Wire />
        <div className="credentials-center-wrap">
          <div className="credentials-center__halo" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.a
              key={current.title}
              className="credentials-center"
              href={current.pdf ?? current.certificate}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open full-size ${current.title}${current.pdf ? " (PDF)" : ""}`}
              initial={reduceMotion ? false : { opacity: 0, x: direction * 22, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: direction * -22, scale: 0.97 }}
              transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={current.certificate} alt={current.title} loading="lazy" />
              <span className="credentials-center__level" aria-hidden="true">
                LVL {String(active + 1).padStart(2, "0")}
              </span>
              <span className="credentials-center__expand" aria-hidden="true">
                <Expand size={17} />
              </span>
            </motion.a>
          </AnimatePresence>
        </div>
        <Wire reverse />
        {neighbor(next, "Next")}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.title}
          className="credentials-caption"
          aria-live="polite"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="folio-label">{current.provider}</span>
          <h3>{current.title}</h3>
          <p>{current.note}</p>
          <a className="text-action" href={current.verificationUrl} target="_blank" rel="noreferrer">
            Verify credential <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </motion.div>
      </AnimatePresence>

      <ShowcaseControls label="certificate" active={active} count={credentials.length} select={selectIndex}>
        <div className="credentials-dots">
          {credentials.map(({ title }, i) => (
            <button
              type="button"
              key={title}
              aria-label={title}
              aria-pressed={i === active}
              onClick={() => selectIndex(i)}
            />
          ))}
        </div>
      </ShowcaseControls>
    </div>
  );
}
