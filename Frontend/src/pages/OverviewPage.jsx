import { Link } from "react-router-dom";
import flagCoverUrl from "../../Photo/kushal2.jpg";
import { projects } from "../data/portfolio.js";
import { ArrowIcon } from "../components/shared.jsx";
import ContactIcon from "../components/ContactIcon.jsx";
import ProjectTile from "../components/ProjectTile.jsx";
import "../styles/landing.css";

const selectedProjects = ["HeadlineGuard BD", "Detective Rice!", "MindScope"]
  .map((name) => projects.find((project) => project.name === name));
const profiles = [
  ["GitHub", "github", "https://github.com/AhsanCS64"],
  ["LinkedIn", "linkedin", "https://www.linkedin.com/in/ahsanhabibkushal/"],
  ["Hugging Face", "huggingface", "https://huggingface.co/Archmage64"],
];

export default function OverviewPage() {
  return (
    <>
      <section className="landing-hero" aria-labelledby="folio-name">
        <div className="folio-wrap landing-hero__layout">
          <div className="landing-hero__intro">
            <p className="landing-hero__role">Artificial Intelligence and Machine Learning Engineer</p>
            <h1 id="folio-name">H. M. Ahsan <em>Habib Kushal</em></h1>
            <p className="landing-hero__lead">
              I build and evaluate models for Bangla text, computer vision, and explainable AI.
            </p>
            <div className="landing-hero__actions">
              <Link className="folio-button light" to="/#selected-work">Explore ML projects <ArrowIcon /></Link>
              <Link className="folio-button outline" to="/cv">View CV</Link>
            </div>
          </div>
          <figure className="landing-hero__photo">
            <img src={flagCoverUrl} width="1156" height="867"
              alt="Ahsan draped in the Bangladesh flag, facing the National Martyrs’ Memorial."
              fetchPriority="high" />
            <figcaption>Dhaka, Bangladesh</figcaption>
          </figure>
        </div>
      </section>

      <section className="folio-wrap landing-work" id="selected-work" aria-labelledby="selected-heading">
        <div className="landing-work__heading">
          <h2 id="selected-heading">Selected ML projects</h2>
          <Link className="text-action" to="/work?category=ml">More ML projects <ArrowIcon /></Link>
        </div>
        <div className="landing-work__grid">
          {selectedProjects.map((project) => <ProjectTile key={project.number} project={project} />)}
        </div>
      </section>

      <nav className="folio-wrap overview-profiles" aria-label="Professional profiles">
        {profiles.map(([label, icon, href]) => (
          <a href={href} key={icon} target="_blank" rel="noreferrer">
            <ContactIcon type={icon} /> {label} <ArrowIcon diagonal />
          </a>
        ))}
      </nav>
    </>
  );
}
