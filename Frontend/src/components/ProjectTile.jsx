import { Link } from "react-router-dom";
import { ArrowIcon } from "./shared.jsx";

export function projectSlug(project) {
  return project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export default function ProjectTile({ project }) {
  const preview = project.gallery[0];
  return <Link className={"folio-project tile-" + projectSlug(project)} to={"/work/" + projectSlug(project)}>
    <div className="tile-art">
      <div className="tile-screen"><img src={preview.image} alt={preview.alt} loading="lazy" /></div>
    </div>
    <div className="tile-info"><span className="tile-category">{project.category}</span>
      <h3>{project.name}<ArrowIcon diagonal /></h3><p>{project.teaser}</p>
    </div>
  </Link>;
}
