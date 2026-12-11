import { Link } from "react-router-dom";
import flagCoverUrl from "../../Photo/kushal2.jpg";
import { portraitUrl, projects } from "../data/portfolio.js";
import { ArrowIcon } from "../components/shared.jsx";
import ContactIcon from "../components/ContactIcon.jsx";
import ProjectTile from "../components/ProjectTile.jsx";

const [featured, ...supporting] = ["Khamar Bari", "MindScope", "Scarlet Dish"]
  .map((name) => projects.find((project) => project.name === name));
const profiles = [
  ["GitHub", "github", "https://github.com/AhsanCS64"],
  ["LinkedIn", "linkedin", "https://www.linkedin.com/in/ahsanhabibkushal/"],
  ["Hugging Face", "huggingface", "https://huggingface.co/Archmage64"],
];

export default function OverviewPage() {
  return <>
    <section className="folio-wrap folio-hero" aria-labelledby="folio-name">
        <div className="hero-type">
          <p className="folio-label">Software engineering &amp; machine learning</p>
          <h1 id="folio-name">
            H. M. Ahsan<br /> <em>Habib Kushal</em>
          </h1>
          <p className="hero-lead">I’m a computer science student at NITER. I build full-stack applications and study how machines learn from images and language.</p>
          <div className="hero-actions">
            <Link className="folio-button green" to="/work">Explore projects <ArrowIcon /></Link>
            <Link className="folio-button outline" to="/cv">View CV</Link>
          </div>
        </div>
        <figure className="hero-media">
          <div className="hero-photo">
            <img className="hero-cover" src={flagCoverUrl} width="1156" height="867"
              alt="Ahsan draped in the Bangladesh flag, facing the National Martyrs’ Memorial."
              fetchPriority="high" />
            <img className="hero-portrait" src={portraitUrl} width="1224" height="1228"
              alt="Portrait of H. M. Ahsan Habib Kushal" />
          </div>
          <figcaption><span aria-hidden="true" /> Dhaka, Bangladesh</figcaption>
        </figure>
    </section>

    <section className="folio-wrap selected-section" aria-labelledby="selected-work">
      <div className="section-mast"><h2 id="selected-work">Selected work</h2>
        <Link className="text-action" to="/work">All projects <span>({projects.length})</span><ArrowIcon /></Link>
      </div>
      <div className="selected-grid">
        <ProjectTile project={featured} variant="featured" />
        <div className="selected-grid__secondary">
          {supporting.map((project) => <ProjectTile key={project.number} project={project} variant="compact" />)}
        </div>
      </div>
    </section>

    <section className="folio-notebook"><div className="folio-wrap notebook-grid">
      <div><p className="folio-label">Research notebook</p><h2>Vision meets<br /><em>language</em></h2>
        <p>How does a model connect a phrase in a radiology report to a region in a chest X-ray? My reading and experiments at NITER follow that question.</p>
        <Link to="/research" className="text-action">Explore my research <ArrowIcon /></Link>
      </div>
      <div className="notebook-entries">
        <Link to="/research#gloria-milestone"><span>Implementation</span><strong>GLoRIA</strong><ArrowIcon /></Link>
        <Link to="/research#foundations"><span>Reading notes</span><strong>Contrastive learning</strong><ArrowIcon /></Link>
        <Link to="/education"><span>Education</span><strong>Computer science at NITER</strong><ArrowIcon /></Link>
      </div>
    </div></section>

    <nav className="folio-wrap overview-profiles" aria-label="Professional profiles">
      {profiles.map(([label, icon, href]) => (
        <a href={href} key={icon} target="_blank" rel="noreferrer">
          <ContactIcon type={icon} /> {label} <ArrowIcon diagonal />
        </a>
      ))}
    </nav>
  </>;
}
