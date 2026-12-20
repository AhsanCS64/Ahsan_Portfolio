import { ChevronDown, Expand } from "lucide-react";
import { additionalLearning, credentials } from "../data/portfolio.js";
import { ArrowIcon, PageIntro } from "../components/shared.jsx";

export default function LearningPage() {
  return (
    <div className="inner-page">
      <div className="page-wrap">
        <PageIntro title="Certificates" />
        <ul className="diplomas">
          {credentials.map(item => (
            <li key={item.title}>
              <a className="diploma-image" href={item.pdf ?? item.certificate} target="_blank" rel="noreferrer"
                aria-label={`Open full-size ${item.title}`}>
                <img src={item.certificate} alt="" loading="lazy" />
                <Expand size={16} aria-hidden="true" />
              </a>
              <div>
                <h2>{item.title}</h2>
                <p>{item.provider}</p>
              </div>
              <a className="text-action" href={item.verificationUrl} target="_blank" rel="noreferrer"
                aria-label={`Verify ${item.title}`}>Verify <ArrowIcon diagonal /></a>
            </li>
          ))}
        </ul>
        <details className="course-list">
          <summary>Additional certificates ({additionalLearning.length}) <ChevronDown size={20} aria-hidden="true" /></summary>
          {additionalLearning.map(item => (
            <a key={item.title} href={item.verificationUrl} target="_blank" rel="noreferrer">
              <span>{item.title}<small>{item.provider}</small></span>
              <ArrowIcon diagonal />
            </a>
          ))}
        </details>
      </div>
    </div>
  );
}
