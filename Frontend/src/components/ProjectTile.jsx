import { Link } from "react-router-dom";
import { ArrowIcon } from "./shared.jsx";

export function projectSlug(project) {
  return project.slug ?? project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export default function ProjectTile({ project, category, variant = "standard" }) {
  const slug = projectSlug(project);
  const preview = project.gallery.find((frame) => frame.preview) ?? project.gallery[0];
  return <Link className={`folio-project folio-project--${variant} tile-${slug}`} to={`/work/${slug}`} state={{ category }}>
    <div className="tile-art">
      <div className="tile-screen"><img src={preview.image} alt={preview.alt}
        loading={variant === "featured" ? "eager" : "lazy"} /></div>
    </div>
    <div className="tile-info"><span className="tile-category">{project.category}</span>
      <h3>{project.name}</h3><p>{project.teaser}</p>
      <span className="tile-arrow"><ArrowIcon /></span>
    </div>
  </Link>;
}
