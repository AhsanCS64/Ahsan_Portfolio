import { useLocation } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contactMethods } from "../data/contact.js";
import "../styles/footer.css";

const email = contactMethods.find(method => method.icon === "email");
const profiles = contactMethods.filter(method => ["github", "linkedin", "huggingface"].includes(method.icon));

export default function SiteFooter({ fullName }) {
  const { pathname } = useLocation();
  return (
    <footer className="folio-footer" id="portfolio-footer">
      <div className="folio-wrap">
        {pathname !== "/contact" && (
          <div className="footer-links">
            <a className="footer-email" href={email.href}>{email.value} <ArrowUpRight aria-hidden="true" /></a>
            <nav aria-label="Professional profiles">
              {profiles.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
              ))}
            </nav>
          </div>
        )}
        <div className="footer-credit">
          <small>© {new Date().getFullYear()} {fullName}</small>
          <a href="#portfolio-top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
