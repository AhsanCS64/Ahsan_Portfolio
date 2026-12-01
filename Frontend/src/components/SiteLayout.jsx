import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navItems, pageVariants } from "../data/portfolio.js";
import { ArrowIcon } from "./shared.jsx";

export default function SiteLayout({ children }) {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    setMenuOpen(false);
  }, [location.pathname, reduceMotion]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <motion.div className="reading-progress" style={{ scaleX: progressScale }} aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <motion.header
        ref={headerRef}
        className="site-header"
        initial={reduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Link className="wordmark" to="/" aria-label="Ahsan Habib, overview">
          <span className="wordmark__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M16 3 27 9v14l-11 6L5 23V9l11-6Z"/>
<path d="m11 13 5-3 5 3v6l-5 3-5-3v-6Z"/>
<path d="M16 3v7m11-1-6 4M27 23l-6-4M5 23l6-4M5 9l6 4"/>
<circle cx="16" cy="16" r="2"/>
              <circle cx="16" cy="25" r="2" />
            </svg>
          </span>
          <span className="wordmark__copy">
            <span className="wordmark__name">Ahsan.</span>
            <span className="wordmark__descriptor">SOFTWARE · AI · RESEARCH</span>
          </span>
        </Link>
        <NavLink
          className={({ isActive }) => isActive ? "mobile-contact is-active" : "mobile-contact"}
          to="/contact"
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close site navigation" : "Open site navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className={menuOpen ? "menu-toggle__icon is-open" : "menu-toggle__icon"} aria-hidden="true">
            <i /><i />
          </span>
        </button>
        <nav
          className={menuOpen ? "primary-navigation is-open" : "primary-navigation"}
          id="primary-navigation"
          aria-label="Main navigation"
          onMouseMove={(event) => {
            if (reduceMotion) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
            event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
            event.currentTarget.style.setProperty("--spot-opacity", "1");
          }}
          onMouseLeave={(event) => event.currentTarget.style.setProperty("--spot-opacity", "0")}
        >
          <span className="primary-navigation__spotlight" aria-hidden="true" />
          {navItems.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => [
                item.to === "/contact" ? "nav-contact" : "nav-link",
                isActive ? "is-active" : "",
              ].filter(Boolean).join(" ")}
            >
              {({ isActive }) => (
                <>
                  {isActive && item.to !== "/contact" && (
                    <motion.span
                      className="nav-link__active-surface"
                      layoutId="site-navigation-active"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    >
                      <span className="nav-link__active-edge" />
                    </motion.span>
                  )}
                  {item.to === "/contact" ? (
                    <>
                      <span>{item.label}</span>
                      <ArrowIcon diagonal />
                    </>
                  ) : (
                    <>
                      <span className="nav-link__index" aria-hidden="true">{String(index).padStart(2, "0")}</span>
                      <span className="nav-link__label">{item.label}</span>
                    </>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </motion.header>

      <main id="main-content" className="route-stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="route-page"
            variants={pageVariants}
            initial={reduceMotion ? false : "initial"}
            animate="animate"
            exit={reduceMotion ? undefined : "exit"}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <div className="site-footer__backdrop" aria-hidden="true" />
        <motion.div
          className="site-footer__inner"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="site-footer__cta">
            <div className="site-footer__cta-copy">
              <p className="site-footer__eyebrow">
                <span className="site-footer__status" aria-hidden="true" />
                OPEN TO RESEARCH, ENGINEERING &amp; COLLABORATION
              </p>
              <h2 className="site-footer__headline">
                Have a question, idea, or <em>something to build?</em>
              </h2>
            </div>
            <div className="site-footer__cta-actions">
              <Link className="site-footer__btn site-footer__btn--primary" to="/contact">
                <span>Start a conversation</span>
                <ArrowIcon diagonal />
              </Link>
              <Link className="site-footer__btn site-footer__btn--ghost" to="/cv">
                <span>Curriculum Vitae</span>
                <ArrowIcon diagonal />
              </Link>
            </div>
          </div>

          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link className="wordmark" to="/" aria-label="Ahsan, overview">
                <span className="wordmark__mark" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none">
                    <path d="M16 3 27 9v14l-11 6L5 23V9l11-6Z" />
                    <path d="m11 13 5-3 5 3v6l-5 3-5-3v-6Z" />
                    <path d="M16 3v7m11-1-6 4M27 23l-6-4M5 23l6-4M5 9l6 4" />
                    <circle cx="16" cy="16" r="2" />
                    <circle cx="16" cy="25" r="2" />
                  </svg>
                </span>
                <span className="wordmark__copy">
                  <span className="wordmark__name">Ahsan.</span>
                  <span className="wordmark__descriptor">SOFTWARE · AI · RESEARCH</span>
                </span>
              </Link>
              <p className="site-footer__brand-statement">
                Building thoughtful software, intelligent systems, and applied AI
                research from Dhaka — bridging full-stack engineering with machine
                learning and Bangla NLP.
              </p>
              <div className="site-footer__telemetry">
                <span>23.8103° N · 90.4125° E</span>
                <i aria-hidden="true" />
                <span>DHAKA, BD · UTC+6</span>
              </div>
            </div>

            <div className="site-footer__column">
              <p className="site-footer__column-heading">Navigation</p>
              <nav className="site-footer__links" aria-label="Footer navigation">
                {navItems.map((item, index) => (
                  <Link key={item.to} to={item.to}>
                    <span className="site-footer__link-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="site-footer__link-label">{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="site-footer__column">
              <p className="site-footer__column-heading">Profiles &amp; Connect</p>
              <div className="site-footer__connect">
                <a href="mailto:kushalahsan@gmail.com">
                  <span className="site-footer__connect-label">Email</span>
                  <span className="site-footer__connect-meta">kushalahsan@gmail.com</span>
                  <ArrowIcon diagonal />
                </a>
                <a href="https://github.com/AhsanCS64" target="_blank" rel="noreferrer">
                  <span className="site-footer__connect-label">GitHub</span>
                  <span className="site-footer__connect-meta">@AhsanCS64</span>
                  <ArrowIcon diagonal />
                </a>
                <a href="https://huggingface.co/Archmage64" target="_blank" rel="noreferrer">
                  <span className="site-footer__connect-label">Hugging Face</span>
                  <span className="site-footer__connect-meta">@Archmage64</span>
                  <ArrowIcon diagonal />
                </a>
                <a
                  href="https://www.linkedin.com/in/h-m-ahsan-habib-kushal-0263731a1/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="site-footer__connect-label">LinkedIn</span>
                  <span className="site-footer__connect-meta">Profile</span>
                  <ArrowIcon diagonal />
                </a>
                <a
                  href="https://www.researchgate.net/profile/H-M-Kushal?ev=hdr_xprf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="site-footer__connect-label">ResearchGate</span>
                  <span className="site-footer__connect-meta">Publications</span>
                  <ArrowIcon diagonal />
                </a>
                <a
                  href="https://judge.beecrowd.com/en/profile/790377"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="site-footer__connect-label">Beecrowd</span>
                  <span className="site-footer__connect-meta">Problem Solving</span>
                  <ArrowIcon diagonal />
                </a>
              </div>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p className="site-footer__fine">
              © {new Date().getFullYear()} H M AHSAN HABIB KUSHAL · CRAFTED WITH CARE IN DHAKA
            </p>
            <button
              type="button"
              className="site-footer__top-btn"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
              }
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <span className="site-footer__top-arrow" aria-hidden="true">↑</span>
            </button>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
