import { Link } from "react-router-dom";
import { contactMethods } from "../data/contact.js";
import { ArrowIcon } from "./shared.jsx";
import "../styles/footer.css";

const email = contactMethods.find(({ icon }) => icon === "email");
const profiles = ["github", "huggingface", "linkedin"]
  .map((name) => contactMethods.find(({ icon }) => icon === name));
const footerNavigation = [
  {
    title: "Explore",
    links: [
      ["/work?category=ml", "ML projects"],
      ["/research", "Research"],
      ["/home", "Field Lab"],
    ],
  },
  {
    title: "Background",
    links: [
      ["/about", "About me"],
      ["/education", "Education"],
      ["/cv", "View CV"],
    ],
  },
];

export default function SiteFooter({ fullName }) {
  return (
    <footer className="folio-footer" id="portfolio-footer">
      <div className="folio-wrap">
        <div className="folio-footer__contact">
          <div>
            <h2>Let’s talk <em>AI.</em></h2>
            <p>For AI and machine learning roles, projects, and collaborations.</p>
          </div>
          <div className="folio-footer__actions">
            <a className="folio-footer__email" href={email.href}>
              {email.value} <ArrowIcon diagonal />
            </a>
            <Link className="folio-footer__contact-page" to="/contact">Contact page</Link>
          </div>
        </div>

        <div className="folio-footer__directory">
          <div className="folio-footer__identity">
            <Link to="/" className="folio-footer__name">{fullName}</Link>
            <p>Artificial Intelligence and Machine Learning Engineer</p>
            <p className="folio-footer__location">Dhaka, Bangladesh</p>
          </div>

          <nav className="folio-footer__nav" aria-label="Footer navigation">
            {footerNavigation.map(({ title, links }) => (
              <div className="folio-footer__group" key={title}>
                <h3>{title}</h3>
                <ul>
                  {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
                </ul>
              </div>
            ))}
            <div className="folio-footer__group folio-footer__profiles">
              <h3>Profiles</h3>
              <ul>
                {profiles.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">{label} <ArrowIcon diagonal /></a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="folio-footer__bottom">
          <small>© {new Date().getFullYear()} {fullName}</small>
          <a href="#portfolio-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
