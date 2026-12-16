import { Link } from "react-router-dom";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import flagCoverUrl from "../../Photo/kushal2.jpg";
import { projects } from "../data/portfolio.js";
import { contactMethods } from "../data/contact.js";
import { ArrowIcon } from "../components/shared.jsx";
import ContactIcon from "../components/ContactIcon.jsx";
import HeroPortrait from "../components/HeroPortrait.jsx";
import ProjectTile from "../components/ProjectTile.jsx";
import "../styles/landing.css";

const selectedProjects = ["HeadlineGuard BD", "Detective Rice!", "MindScope"]
  .map((name) => projects.find((project) => project.name === name));
const profiles = ["github", "linkedin", "email"]
  .map((name) => contactMethods.find(({ icon }) => icon === name));

export default function OverviewPage() {
  return (
    <>
      <section className="landing-hero" aria-labelledby="folio-name">
        <div className="folio-wrap landing-hero__layout">
          <div className="landing-hero__intro">
            <p className="landing-hero__hello">Hi, I’m</p>
            <h1 id="folio-name">H. M. Ahsan <span>Habib Kushal</span></h1>
            <p className="landing-hero__role">AI &amp; Machine Learning Engineer</p>
            <p className="landing-hero__lead">
              I build and evaluate models for Bangla text and computer vision, and study how they make decisions.
            </p>
            <div className="landing-hero__actions">
              <Link className="folio-button green" to="/#selected-work">View projects <ArrowIcon /></Link>
              <Link className="folio-button outline" to="/cv"><FileText size={17} aria-hidden="true" /> View CV</Link>
            </div>
            <div className="landing-hero__links">
              {profiles.map(({ href, label, icon }) =>
                <a href={href} aria-label={label} title={label} key={icon}
                  target={icon === "email" ? undefined : "_blank"} rel="noreferrer">
                  <ContactIcon type={icon} />
                </a>
              )}
              <span><MapPin size={15} aria-hidden="true" /> Dhaka, Bangladesh</span>
            </div>
          </div>
          <HeroPortrait />
        </div>
      </section>

      <section className="folio-wrap landing-work" id="selected-work" aria-labelledby="selected-heading">
        <div className="landing-work__heading">
          <h2 id="selected-heading">Selected <span>projects</span></h2>
          <Link className="text-action" to="/work">All projects <ArrowIcon /></Link>
        </div>
        <div className="landing-work__grid">
          {selectedProjects.map((project) => <ProjectTile key={project.number} project={project} />)}
        </div>
      </section>

      <section className="folio-wrap landing-about" aria-labelledby="about-heading">
        <img src={flagCoverUrl} width="1156" height="867" loading="lazy"
          alt="Ahsan draped in the Bangladesh flag, facing the National Martyrs’ Memorial." />
        <div>
          <h2 id="about-heading">About <span>me</span></h2>
          <p>I study Computer Science and Engineering at NITER in Bangladesh. My projects often start with a question about how people read an image or a sentence.</p>
          <p>In my current research, I’m exploring how a model connects a phrase in a radiology report to the region it describes in a chest X-ray.</p>
          <div className="landing-about__links">
            <Link className="text-action" to="/about">More about me <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="text-action" to="/research">Research notes <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
