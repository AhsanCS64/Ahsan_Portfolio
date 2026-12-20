import { useState } from "react";
import ShowcaseControls from "./ShowcaseControls.jsx";
import { ArrowUpRight, Expand } from "lucide-react";
import { credentials } from "../data/portfolio.js";

function Wire() {
  return <svg className="credentials-wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 90H38Q50 90 50 78V22Q50 10 62 10H100" />
  </svg>;
}

export default function CertificateShowcase() {
  const [active, setActive] = useState(1);
  const current = credentials[active];
  const previous = (active - 1 + credentials.length) % credentials.length;
  const next = (active + 1) % credentials.length;

  function neighbor(index) {
    const item = credentials[index];
    return (
      <button type="button" className="credentials-side" aria-label={`Show ${item.title}`} onClick={() => setActive(index)}>
        <img src={item.certificate} alt="" loading="lazy" />
      </button>
    );
  }

  return (
    <div className="credentials-view" role="region" aria-roledescription="carousel" aria-label="Professional certificates">
      <div className="credentials-stage">
        {neighbor(previous)}
        <Wire />
        <a className="credentials-center" href={current.pdf ?? current.certificate} target="_blank" rel="noreferrer"
          aria-label={`Open full-size ${current.title}${current.pdf ? " (PDF)" : ""}`}>
          <img key={current.title} src={current.certificate} alt={current.title} loading="lazy" />
          <span><Expand size={17} aria-hidden="true" /></span>
        </a>
        <Wire />
        {neighbor(next)}
      </div>
      <div className="credentials-caption" aria-live="polite">
        <span className="folio-label">{current.provider}</span>
        <h3>{current.title}</h3>
        <p>{current.note}</p>
        <a className="text-action" href={current.verificationUrl} target="_blank" rel="noreferrer">
          Verify credential <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <ShowcaseControls label="certificate" active={active} count={credentials.length} select={setActive}>
        <div className="credentials-dots">
          {credentials.map(({ title }, i) => (
            <button type="button" key={title} aria-label={title} aria-pressed={i === active} onClick={() => setActive(i)} />
          ))}
        </div>
      </ShowcaseControls>
    </div>
  );
}
