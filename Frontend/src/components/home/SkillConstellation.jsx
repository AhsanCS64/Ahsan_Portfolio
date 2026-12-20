import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight, BookOpen, BrainCircuit, ChartNoAxesCombined, ChevronDown,
  CodeXml, Cpu, Languages, Network, Workflow,
} from "lucide-react";
import { skillDomains } from "../../data/skillDomains.js";
import { projectSlug } from "../ProjectTile.jsx";

const domainIcons = {
  data: ChartNoAxesCombined,
  ml: Network,
  deep: BrainCircuit,
  nlp: Languages,
  agents: Workflow,
  software: CodeXml,
  research: BookOpen,
  foundations: Cpu,
};

export default function SkillConstellation() {
  const [domain, setDomain] = useState(skillDomains[0]);

  return (
    <section className="skill-tree" aria-label="Skill tree">
      <div className="skill-tree__domains" role="group" aria-label="Skill areas">
        {skillDomains.map(item => {
          const Icon = domainIcons[item.id];
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => setDomain(item)}
              aria-pressed={domain === item}
              aria-controls="skill-branches"
            >
              <Icon size={20} aria-hidden="true" />
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="skill-tree__branches" id="skill-branches" key={domain.id}>
        <h2 aria-live="polite">{domain.title}</h2>
        {domain.skills.map(({ name, level, detail, project }, index) => (
          <details key={name} open={index === 0}>
            <summary>
              {name}
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <div className="skill-tree__detail">
              <span>{level}</span>
              <p>{detail}</p>
              {project && (
                <Link className="text-action" to={`/work/${projectSlug(project)}`}>
                  {project.name} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
