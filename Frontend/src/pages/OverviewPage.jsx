import { Link } from "react-router-dom";
import { FileText, MapPin } from "lucide-react";
import ProjectShowcase from "../components/ProjectShowcase.jsx";
import CertificateShowcase from "../components/CertificateShowcase.jsx";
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
              I build models that read Bangla text and interpret images, and study what drives their predictions.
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

      <section className="folio-wrap landing-section" id="selected-work" aria-labelledby="selected-heading">
        <div className="landing-heading">
          <h2 id="selected-heading">Selected <span>projects</span></h2>
          <Link className="text-action" to="/work">All projects <ArrowIcon /></Link>
        </div>
        <ProjectShowcase />
      </section>

      <section className="folio-wrap landing-section landing-study" aria-labelledby="study-heading">
        <div>
          <p className="folio-label">Current research</p>
          <h2 id="study-heading">Learning from <span>chest X-rays</span></h2>
          <p className="landing-hero__lead">I’ve tested seven vision–language methods. My latest experiment asks whether learning from radiology reports helps a model recognize findings in a different dataset.</p>
          <Link className="text-action" to="/research">Explore my research <ArrowIcon /></Link>
        </div>
        <img src="/lungs.webp" alt="" width="1120" height="730" loading="lazy" />
      </section>

      <section className="folio-wrap landing-section" id="certificates" aria-labelledby="certificates-heading">
        <div className="landing-heading">
          <h2 id="certificates-heading">Certificates</h2>
          <Link className="text-action" to="/learning">All training <ArrowIcon /></Link>
        </div>
        <CertificateShowcase />
      </section>
    </>
  );
}
