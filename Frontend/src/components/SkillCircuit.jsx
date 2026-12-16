import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projectSkills } from "../data/skillDomains.js";
import { projectSlug } from "./ProjectTile.jsx";
import ProjectTechIcon from "./ProjectTechIcon.jsx";

const rows = [
  ["Python", "NumPy", "scikit-learn", "PyTorch"],
  ["BanglaBERT", "SHAP", "LangChain", "LangGraph"],
  ["React", "TypeScript", "JavaScript", "Streamlit"],
  ["FastAPI", "PHP", "PostgreSQL", "MongoDB"],
];

// The trunk occupies 6% of the board. The four columns share the rest.
const nodes = rows.flatMap((row, rowIndex) =>
  row.map((name, column) => {
    const x = 48 + (column + 0.5) * 188;
    const y = rowIndex * 120 + 6;
    return { ...projectSkills[name], trace: `V${y}H${x - 12}l12 12v32` };
  })
);

export default function SkillCircuit() {
  const [active, setActive] = useState(() => nodes.find(node => node.name === "PyTorch"));
  const { name, detail, project } = active;

  return (
    <div className="circuit">
      <div className="circuit__board" role="group" aria-label="Select a technology">
        <svg className="circuit__wires" viewBox="0 0 800 480" preserveAspectRatio="none" aria-hidden="true">
          <path d={nodes.map(node => `M48 240${node.trace}`).join(" ")} />
          <path className="circuit__desktop-path" d={`M0 240H48${active.trace}`} />
          <path className="circuit__mobile-path" d={`M48 480${active.trace}`} />
        </svg>
        {nodes.map(node => (
          <button type="button" key={node.name} aria-pressed={active === node}
            onClick={() => setActive(node)}>
            <span className="circuit__icon"><ProjectTechIcon name={node.name} /></span>
            {node.name}
          </button>
        ))}
      </div>
      <div className="circuit__detail" aria-live="polite" aria-atomic="true">
        <div className="circuit__title">
          <ProjectTechIcon name={name} />
          <h3>{name}</h3>
        </div>
        <p>{detail}</p>
        <Link className="text-action" to={`/work/${projectSlug(project)}`}>
          {project.name} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
