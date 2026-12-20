import { projects } from "../data/portfolio.js";
import ProjectTile from "./ProjectTile.jsx";

const featured = ["AgentAgro", "HeadlineGuard BD", "Detective Rice!", "Scarlet Dish"]
  .map(name => projects.find(project => project.name === name));

export default function ProjectShowcase() {
  return (
    <div className="selected-grid">
      {featured.map(project => <ProjectTile key={project.name} project={project} variant="compact" />)}
    </div>
  );
}
