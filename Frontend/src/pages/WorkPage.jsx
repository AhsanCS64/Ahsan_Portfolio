import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { projects } from "../data/portfolio.js";
import ProjectTile, { projectSlug } from "../components/ProjectTile.jsx";
import ProjectGallery from "../components/ProjectGallery.jsx";
import { ArrowIcon } from "../components/shared.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

const filters = [
  { id: "all", label: "All projects", includes: () => true },
  { id: "software", label: "Software engineering", includes: (p) => ["ctrx", "farm", "medical"].includes(p.kind) },
  { id: "ml", label: "Machine learning", includes: (p) => /^(Machine|Deep) learning/.test(p.type) },
  { id: "ai", label: "AI applications", includes: (p) => p.type.startsWith("AI application") },
];

export function ProjectPage() {
  const { state } = useLocation();
  const category = filters.find(filter => filter.id === state?.category);
  const { slug } = useParams();
  const project = projects.find((p) => projectSlug(p) === slug);
  if (!project) return <NotFoundPage />;
  return <article className="folio-wrap case-page">
    <Link className="case-back" to={category ? `/work?category=${category.id}` : "/work"}>
      ← {category?.label || "All projects"}
    </Link>
    <header className="case-head"><p className="folio-label">{project.type}</p><h1>{project.name}</h1><p>{project.summary}</p>
      <div className="case-actions">
        {project.href && <a className="folio-button green" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || "Live project"} <ArrowIcon diagonal /></a>}
        {project.repo && <a className="text-action" href={project.repo} target="_blank" rel="noreferrer">Source code <ArrowIcon diagonal /></a>}
      </div>
    </header>
    <ProjectGallery key={slug} project={project} />
    <div className="case-notes"><section><h2>Inside the project</h2><ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></section>
      <section><h2>Built with</h2><div className="case-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></section>
    </div>
  </article>;
}

export default function WorkPage() {
  const [params, setParams] = useSearchParams();
  const active = filters.find((filter) => filter.id === params.get("category")) || filters[0];
  return <div className="folio-wrap archive-page">
    <header className="case-head"><h1>Projects</h1></header>
    <div className="view-switch project-filters" role="group" aria-label="Filter projects">
      {filters.map(filter => (
        <button key={filter.id} type="button" aria-pressed={filter === active}
          onClick={() => setParams(filter.id === "all" ? {} : { category: filter.id })}>
          {filter.label}
        </button>
      ))}
    </div>
    <div className="folio-grid">{projects.filter(active.includes).map((project) => <ProjectTile project={project} category={active.id === "all" ? undefined : active.id} key={project.number} />)}</div>
  </div>;
}
