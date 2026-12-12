import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { navItems } from "../data/portfolio.js";
import SiteNavigation from "./SiteNavigation.jsx";
import SiteFooter from "./SiteFooter.jsx";

const fullName = "H. M. Ahsan Habib Kushal";

export default function SiteLayout({ children }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    const section = navItems.find((item) => item.to === pathname) ||
      (pathname.startsWith("/work/") && navItems.find((item) => item.to === "/work"));
    document.title = pathname === "/"
      ? fullName + " · AI & Machine Learning Engineer"
      : (section?.label || "Page not found") + " · " + fullName;
  }, [pathname, hash]);

  return <div className="folio-shell" id="portfolio-top">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteNavigation fullName={fullName} />
    <main id="main-content" tabIndex="-1">{children}</main>
    <SiteFooter fullName={fullName} />
  </div>;
}
