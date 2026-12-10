import { Link } from "react-router-dom";
import flagCoverUrl from "../../Photo/kushal2.jpg";
import { portraitUrl, projects } from "../data/portfolio.js";
import { ArrowIcon } from "../components/shared.jsx";
import ContactIcon from "../components/ContactIcon.jsx";
import ProjectTile from "../components/ProjectTile.jsx";

const featuredNames = ["Khamar Bari", "MindScope", "Scarlet Dish"];
const featured = featuredNames.map((name) => projects.find((project) => project.name === name));
const profiles = [
  ["GitHub", "github", "https://github.com/AhsanCS64"],
  ["LinkedIn", "linkedin", "https://www.linkedin.com/in/ahsanhabibkushal/"],
  ["Hugging Face", "huggingface", "https://huggingface.co/Archmage64"],
];

export default function OverviewPage() {
  return <>
    <section className="folio-hero" aria-labelledby="folio-name">
      <div className="hero-media">
        <img className="hero-cover" src={flagCoverUrl} width="1156" height="867"
          alt="Ahsan draped in the Bangladesh flag, facing the National Martyrs’ Memorial."
          fetchPriority="high" />
        <div className="hero-portrait">
          <img src={portraitUrl} width="1224" height="1228" alt="Portrait of H. M. Ahsan Habib Kushal" />
        </div>
      </div>
      <div className="folio-wrap hero-layout">
        <div className="hero-type">
          <p className="folio-label hero-label">Developer &amp; machine learning researcher</p>
          <h1 id="folio-name">
            <span className="hero-initials">H. M.</span>{" "}
            AHSAN HABIB<br /><em>KUSHAL</em>
          </h1>
          <p className="hero-lead">I’m a computer science student at NITER. I build full-stack applications and study how machines learn from images and language.</p>
          <div className="hero-actions">
            <Link className="folio-button light" to="/work">Explore projects <ArrowIcon /></Link>
            <Link className="folio-button glass" to="/cv"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 2.5h7l3.5 3.8v11.2H5zM12 3v4h3M8 10h5m-5 3h5" stroke="currentColor" strokeWidth="1.3"/></svg>View CV</Link>
          </div>
        </div>
      </div>
      <div className="folio-wrap hero-base">
        <span className="hero-location"><i aria-hidden="true"/>Dhaka, Bangladesh</span>
        <nav aria-label="Professional profiles">{profiles.map(([label, icon, href]) =>
          <a href={href} key={icon} target="_blank" rel="noreferrer"><ContactIcon type={icon}/>{label}<ArrowIcon diagonal /></a>
        )}</nav>
      </div>
    </section>

    <section className="folio-wrap selected-section">
      <div className="section-mast"><div><p className="folio-label">Project portfolio</p><h2>Selected <em>work.</em></h2></div>
        <Link className="text-action" to="/work">All projects <span>({projects.length})</span><ArrowIcon /></Link>
      </div>
      <div className="folio-grid">{featured.map((project) => <ProjectTile key={project.number} project={project} />)}</div>
    </section>

    <section className="folio-notebook"><div className="folio-wrap notebook-grid">
      <div><p className="folio-label">Research notebook</p><h2>Vision meets<br /><em>language.</em></h2>
        <p>How does a model connect a phrase in a radiology report to a region in a chest X-ray? My reading and experiments at NITER follow that question.</p>
        <Link to="/research" className="text-action">Explore my research <ArrowIcon /></Link>
      </div>
      <div className="notebook-entries">
        <Link to="/research#gloria-milestone"><span>Implementation</span><strong>GLoRIA</strong><ArrowIcon diagonal /></Link>
        <Link to="/research#foundations"><span>Reading notes</span><strong>Contrastive learning</strong><ArrowIcon diagonal /></Link>
        <Link to="/education"><span>Education</span><strong>Computer science at NITER</strong><ArrowIcon diagonal /></Link>
      </div>
    </div></section>
  </>;
}
