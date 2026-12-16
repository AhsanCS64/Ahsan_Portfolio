import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio.js";
import { projectSlug } from "./ProjectTile.jsx";
import ProjectTechIcon from "./ProjectTechIcon.jsx";

// Each trace starts at the detail panel and ends at its technology.
const skills = [
  ["PyTorch", 144, 54, "H50L90 150V108L144 54", "AgentAgro", "I classify satellite images tile by tile and use Grad-CAM to inspect which areas influenced the prediction."],
  ["Python", 286, 54, "H72L135 127H213L286 54", "Detective Rice!", "I prepare a photo of a rice grain for the classifier and rank the three most likely varieties."],
  ["scikit-learn", 426, 54, "H100L149 141H267L354 54H426", "HeadlineGuard BD", "I turn Bangla headlines into TF-IDF features and use a linear SVM to identify clickbait."],
  ["NumPy", 576, 54, "H125L159 156H280L340 96H534L576 54", "GameSense", "I work with numerical representations of games to recommend titles based on a player’s library."],
  ["React", 220, 190, "H220", "MindScope", "I built interactive views for exploring survey data, running predictions and inspecting feature contributions."],
  ["TypeScript", 374, 157, "H120L148 218H313L374 157", "CTRx", "I use typed components to build dashboards for tenants, landlords and administrators."],
  ["FastAPI", 506, 157, "H97L143 236H365L444 157H506", "CTRx", "I connect the rental management interface to the Python backend through API endpoints."],
  ["PostgreSQL", 594, 246, "H80L150 260H430L491 199H547L594 246", "CTRx", "I store rental listings and tenant records in a relational database."],
  ["JavaScript", 107, 332, "H33L61 218V286L107 332", "CMR .x", "I build browser interactions for viewing prescriptions and managing medical records."],
  ["PHP", 253, 332, "H49L102 243V260L174 332H253", "CMR .x", "I use PHP to connect the medical records interface to patient and prescription data in MySQL."],
  ["MongoDB", 398, 332, "H66L154 278H344L398 332", "Khamar Bari", "I use MongoDB Atlas to organize livestock and production records for the farm dashboard."],
  ["Streamlit", 541, 332, "H56L166 300H315L340 275H484L541 332", "DocChat", "I build workflows for uploading documents, asking questions and inspecting the passages behind each answer."],
];

export default function SkillCircuit() {
  const [active, setActive] = useState(0);
  const [name, , , , projectName, detail] = skills[active];
  const project = projects.find(item => item.name === projectName);

  return (
    <div className="circuit">
      <div className="circuit__detail" aria-live="polite">
        <div className="circuit__title">
          <ProjectTechIcon name={name} />
          <h3>{name}</h3>
        </div>
        <p>{detail}</p>
        <Link className="text-action" to={`/work/${projectSlug(project)}`}>
          {projectName} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="circuit__board" role="group" aria-label="Select a technology">
        <svg viewBox="0 0 640 388" aria-hidden="true" fill="none">
          {skills.map(([skill, , , trace], i) =>
            <path key={skill} d={`M0 190${trace}`} className={active === i ? "lit" : ""} />
          )}
          <path d="M144 54H66L33 87M576 54L628 106V164M374 157H322L305 174M253 332H317L346 361M541 332H585L618 299" />
          {[[33,87], [628,164], [305,174], [346,361], [618,299]].map(([x,y]) =>
            <circle key={x} cx={x} cy={y} r="6" />
          )}
        </svg>
        {skills.map(([skill, x, y], i) => (
          <button type="button" key={skill} aria-label={skill} title={skill} aria-pressed={active === i}
            style={{ left: `${x / 640 * 100}%`, top: `${y / 388 * 100}%` }}
            onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <ProjectTechIcon name={skill} />
          </button>
        ))}
      </div>
    </div>
  );
}
