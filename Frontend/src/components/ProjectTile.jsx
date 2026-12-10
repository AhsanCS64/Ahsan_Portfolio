import { Link } from "react-router-dom";
import { ArrowIcon } from "./shared.jsx";

const previews = {
  "CTRx": ["Software engineering", "Verified tenant records and rental management for Bangladesh."],
  "Khamar Bari": ["Full-stack development", "A farm management workspace for livestock, production, and daily operations."],
  "CMR .x": ["Database systems", "Centralized medical records, prescriptions, and disease tracking."],
  "HeadlineGuard BD": ["Bangla NLP", "Comparing language models for clickbait detection in Bangla news."],
  "Detective Rice!": ["Computer vision", "Identifying rice varieties from photographs with deep learning."],
  "MindScope": ["Explainable AI", "Exploring student survey data and the features behind a model’s predictions."],
  "GameSense": ["Recommender systems", "Discovering games through the ones a player already enjoys."],
  "Scarlet Dish": ["Recommender systems", "Finding South Asian recipes that fit the season and the ingredients at hand."],
  "Math Mage": ["AI applications", "A conversational math assistant with a visible record of its calculations."],
  "DocChat": ["Document AI", "Asking questions about documents and tracing answers back to their sources."],
};

export function projectSlug(project) {
  return project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export default function ProjectTile({ project }) {
  const preview = project.gallery[0];
  const [category, description] = previews[project.name] || [project.type, project.summary];
  return <Link className={"folio-project tile-" + projectSlug(project)} to={"/work/" + projectSlug(project)}>
    <div className="tile-art">
      <div className="tile-screen"><img src={preview.image} alt={preview.alt} loading="lazy" /></div>
    </div>
    <div className="tile-info"><span className="tile-category">{category}</span>
      <h3>{project.name}<ArrowIcon diagonal /></h3><p>{description}</p>
    </div>
  </Link>;
}
