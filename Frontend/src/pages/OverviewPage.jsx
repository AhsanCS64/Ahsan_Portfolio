import { Link } from "react-router-dom";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import flagCoverUrl from "../../Photo/kushal2.jpg";
import SkillCircuit from "../components/SkillCircuit.jsx";
import CertificateShowcase from "../components/CertificateShowcase.jsx";
import ProjectShowcase from "../components/ProjectShowcase.jsx";
import { contactMethods } from "../data/contact.js";
import { ArrowIcon } from "../components/shared.jsx";
import ContactIcon from "../components/ContactIcon.jsx";
import HeroPortrait from "../components/HeroPortrait.jsx";
import "../styles/landing.css";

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
              I build models that read Bangla text and interpret images. I study what drives their predictions.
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

      <section className="folio-wrap landing-section landing-about" aria-labelledby="about-heading">
        <div>
          <h2 id="about-heading">About <span>me</span></h2>
          <p>I study Computer Science and Engineering at NITER in Bangladesh. I’ve built tools to detect clickbait in Bangla news, identify rice varieties and map farmland from space.</p>
          <p>My current research explores how a model links a phrase in a radiology report to the part of a chest X-ray it describes.</p>
          <div className="landing-about__links">
            <Link className="text-action" to="/about">More about me <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="text-action" to="/research">Research notes <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className="memory-window">
          <figcaption><span aria-hidden="true" />Savar, Bangladesh</figcaption>
          <img src={flagCoverUrl} width="1156" height="867" loading="lazy"
            alt="Ahsan draped in the Bangladesh flag, facing the National Martyrs’ Memorial." />
        </figure>
      </section>

      <section className="folio-wrap landing-section" aria-labelledby="skills-heading">
        <div className="landing-heading">
          <h2 id="skills-heading">My <span>skills</span></h2>
          <Link className="text-action" to="/home#skill-tree">Explore skill tree <ArrowIcon /></Link>
        </div>
        <SkillCircuit />
      </section>

      <section className="folio-wrap landing-section" id="selected-work" aria-labelledby="selected-heading">
        <div className="landing-heading">
          <h2 id="selected-heading">Selected <span>projects</span></h2>
          <Link className="text-action" to="/work">All projects <ArrowIcon /></Link>
        </div>
        <ProjectShowcase />
      </section>

      <section className="folio-wrap landing-section" aria-labelledby="certificates-heading">
        <div className="landing-heading">
          <h2 id="certificates-heading">Certificates</h2>
          <Link className="text-action" to="/learning">All training <ArrowIcon /></Link>
        </div>
        <CertificateShowcase />
      </section>
    </>
  );
}
