import { useEffect, useRef, useState } from "react";
import { Link, matchPath, NavLink, useLocation } from "react-router-dom";
import {
  Activity, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, ChevronDown, FileText,
  FlaskConical, GraduationCap, House, Microscope, Send, UserRound,
} from "lucide-react";
import { navItems } from "../data/portfolio.js";
import "../styles/navigation.css";

const icons = {
  "/": House, "/work": BriefcaseBusiness, "/research": Microscope, "/home": FlaskConical,
  "/about": UserRound, "/cv": FileText, "/education": GraduationCap, "/learning": BookOpen,
  "/achievements": Award, "/eca": Activity, "/contact": Send,
};
const primaryPaths = ["/", "/work", "/research", "/home", "/about"];
const secondaryPaths = ["/cv", "/learning", "/education", "/achievements", "/eca"];
const destinations = Object.fromEntries(navItems.map(item => [item.to, item]));

function Destination({ to, onClick, className }) {
  const Icon = icons[to];
  const { label, end } = destinations[to];

  return (
    <NavLink to={to} end={end} onClick={onClick} className={className}>
      <span className="nav-symbol"><Icon size={17} aria-hidden="true" /></span>
      {label}
    </NavLink>
  );
}

export default function SiteNavigation({ fullName }) {
  const menuControl = useRef(null);
  const toggle = useRef(null);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const currentInMenu = secondaryPaths.some(path => matchPath(path, location.pathname));
  const close = () => setOpen(false);

  useEffect(() => { setOpen(false); }, [location]);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }

    function closeOutside(event) {
      if (!menuControl.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header className="portfolio-bar">
      <nav className="portfolio-bar__row folio-wrap" aria-label="Main navigation">
        <Link className="folio-brand" to="/" aria-label={`${fullName}, portfolio overview`} onClick={close}>
          <img src="/favicon.svg" alt="" width="55" height="36" />
        </Link>
        <div className="portfolio-bar__actions">
          <div className="portfolio-shortcuts">
            {primaryPaths.map(to => <Destination key={to} to={to} onClick={close} />)}
          </div>
          <div ref={menuControl} onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) close();
          }}>
            <button
              type="button"
              className={`portfolio-menu-button${currentInMenu ? " is-current" : ""}`}
              ref={toggle}
              onClick={() => setOpen(previous => !previous)}
              aria-expanded={open}
              aria-controls="portfolio-menu"
            >
              <span className="portfolio-menu-button__desktop">More</span>
              <span className="portfolio-menu-button__mobile">Menu</span>
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            <div className="portfolio-menu" id="portfolio-menu" hidden={!open}>
              <div className="portfolio-menu__links">
                <div className="portfolio-menu__primary">
                  {primaryPaths.map(to => <Destination key={to} to={to} onClick={close} />)}
                </div>
                {secondaryPaths.map(to => <Destination key={to} to={to} onClick={close} />)}
              </div>
            </div>
          </div>
        </div>
        <NavLink to="/contact" className="portfolio-contact" onClick={close}>
          Contact me <ArrowUpRight size={17} aria-hidden="true" />
        </NavLink>
      </nav>
    </header>
  );
}
