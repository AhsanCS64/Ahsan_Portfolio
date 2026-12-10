import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navItems } from "../data/portfolio.js";
import { ArrowIcon } from "./shared.jsx";

const primaryPaths = ["/", "/work", "/research", "/about"];
const primary = primaryPaths.map((path) => navItems.find((item) => item.to === path));
const secondary = navItems.filter((item) => !primaryPaths.includes(item.to) && item.to !== "/contact");
const fullName = "H. M. AHSAN HABIB KUSHAL";

function Brand() {
  return <Link className="folio-brand" to="/" aria-label={fullName + ", portfolio overview"}>
    <span className="folio-monogram" aria-hidden="true">ah<span>.</span></span>
    <span className="folio-brand-name">{fullName}</span>
  </Link>;
}

function MenuLinks({ items, close }) {
  return items.map(({ to, label }) =>
    <NavLink key={to} to={to} end={to === "/"} onClick={close}>{label}</NavLink>
  );
}

export default function SiteLayout({ children }) {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    setOpen(false);
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    const section = navItems.find((item) => item.to === pathname) ||
      (pathname.startsWith("/work/") && navItems.find((item) => item.to === "/work"));
    document.title = (section?.label || "Page not found") + " · " + fullName;
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    function keydown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("keydown", keydown);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const close = () => setOpen(false);
  return <div className="folio-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="folio-header" ref={header}>
      <div className="folio-wrap header-row">
        <Brand />
        <nav className="folio-nav" aria-label="Main navigation">
          <div className="wide-links"><MenuLinks items={primary} close={close} /></div>
          <button className="index-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="folio-index" onClick={() => setOpen(!open)}>
            <span className="desktop-menu-label">More</span><span className="mobile-menu-label">Menu</span><i aria-hidden="true" />
          </button>
          {open && <div className="folio-index" id="folio-index">
            <div className="mobile-menu-links"><MenuLinks items={primary} close={close} /></div>
            <MenuLinks items={secondary} close={close} />
          </div>}
        </nav>
        <NavLink className="folio-contact" to="/contact" onClick={close}><span className="desktop-contact">Get in touch</span><span className="mobile-contact-label">Contact</span> <ArrowIcon diagonal /></NavLink>
      </div>
    </header>
    <main id="main-content" tabIndex="-1">{children}</main>
    <footer className="folio-footer">
      <div className="folio-wrap">
        <div className="footer-invite"><div><span className="folio-label">Contact</span><h2>Let’s work together.</h2></div>
          <Link className="folio-button light" to="/contact">Get in touch <ArrowIcon diagonal /></Link>
        </div>
        <div className="footer-links"><Brand /><nav aria-label="Portfolio directory">
          {navItems.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
        </nav></div>
        <div className="folio-colophon"><span>© {new Date().getFullYear()} {fullName}</span><a href="#main-content">Back to top ↑</a></div>
      </div>
    </footer>
  </div>;
}
