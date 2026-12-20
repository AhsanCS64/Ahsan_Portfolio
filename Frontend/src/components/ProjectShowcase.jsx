import { useState } from "react";
import { Link } from "react-router-dom";
import ShowcaseControls from "./ShowcaseControls.jsx";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio.js";
import { projectSlug } from "./ProjectTile.jsx";

const featured = [
  "AgentAgro",
  "Crisis Room of Control",
  "HeadlineGuard BD",
  "Detective Rice!",
  "Scarlet Dish",
].map(name => {
  const project = projects.find(item => item.name === name);
  return { project, preview: project.gallery.find(frame => frame.preview) ?? project.gallery[0] };
});

export default function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const { project, preview } = featured[active];
  const href = `/work/${projectSlug(project)}`;

  return (
    <div className="spotlight" role="region" aria-label="Featured projects" aria-roledescription="carousel">
      <div className="spotlight__thumbs" style={{ "--project-count": featured.length }}>
        {featured.map(({ project, preview }, i) => (
          <button type="button" key={project.name} aria-label={`Show ${project.name}`} title={project.name}
            aria-pressed={active === i} aria-controls="project-preview"
            style={{ "--remaining": featured.length - 1 - i }}
            onPointerEnter={event => {
              if (event.pointerType !== "touch") setActive(i);
            }}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}>
            <img src={preview.image} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <div className="spotlight__copy" aria-live="polite">
        <span className="folio-label">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.teaser}</p>
        <div className="case-stack">{project.stack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div>
        <Link className="text-action" to={href}>Explore project <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <Link id="project-preview" to={href} className="spotlight__stage" aria-label={`Open ${project.name}`}>
        <img key={project.name} src={preview.image} alt={preview.alt} loading="lazy" />
      </Link>
      <ShowcaseControls label="project" active={active} count={featured.length} select={setActive} />
    </div>
  );
}
