import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import flagCoverUrl from "../../Photo/kushal2.jpg";
import { portraitUrl, projects } from "../data/portfolio.js";
import { ArrowIcon } from "../components/shared.jsx";
import ProjectTile from "../components/ProjectTile.jsx";
import "../styles/landing.css";

const selectedProjects = ["HeadlineGuard BD", "Detective Rice!", "MindScope"]
  .map((name) => projects.find((project) => project.name === name));

export default function OverviewPage() {
  const hero = useRef(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let intersects = false;
    const updateVisibility = () => setVisible(intersects && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(hero.current);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <>
      <section className="landing-hero" ref={hero} data-animating={visible && !paused} aria-labelledby="folio-name">
        <span className="signal-field signal-field--near" aria-hidden="true" />
        <span className="signal-field signal-field--far" aria-hidden="true" />
        <div className="folio-wrap landing-hero__layout">
          <div className="landing-hero__intro">
            <p className="landing-hero__role">Artificial Intelligence and Machine Learning Engineer</p>
            <h1 id="folio-name"><span>H. M. Ahsan</span> <em>Habib Kushal</em></h1>
            <p className="landing-hero__lead">
              I build and evaluate models for Bangla text, computer vision, and explainable AI.
            </p>
            <div className="landing-hero__actions">
              <Link className="folio-button light" to="/#selected-work">Explore ML projects <ArrowIcon /></Link>
              <Link className="folio-button outline" to="/cv">View CV</Link>
              <button className="landing-hero__motion" type="button" onClick={() => setPaused(current => !current)}
                aria-label={paused ? "Resume background motion" : "Pause background motion"}
                title={paused ? "Resume background motion" : "Pause background motion"}>
                <span className={paused ? "motion-play" : "motion-pause"} aria-hidden="true" />
              </button>
            </div>
          </div>
          <figure className="landing-hero__photo">
            <img className="landing-hero__cover" src={flagCoverUrl} width="1156" height="867"
              alt="Ahsan draped in the Bangladesh flag, facing the National Martyrs’ Memorial."
              fetchPriority="high" />
            <img className="landing-hero__portrait" src={portraitUrl} width="1224" height="1228"
              alt="Portrait of H. M. Ahsan Habib Kushal" />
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
    </>
  );
}
