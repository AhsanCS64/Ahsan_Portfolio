import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { navItems } from "../data/portfolio.js";
import SiteNavigation from "./SiteNavigation.jsx";
import SiteFooter from "./SiteFooter.jsx";

const fullName = "H. M. Ahsan Habib Kushal";

export default function SiteLayout({ children }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const section = navItems.find((item) => item.to === pathname) ||
      (pathname.startsWith("/work/") && navItems.find((item) => item.to === "/work"));
    document.title = pathname === "/"
      ? fullName + " · AI & Machine Learning Engineer"
      : (section?.label || "Page not found") + " · " + fullName;
  }, [pathname]);

  return <div className="folio-shell" id="portfolio-top">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteNavigation fullName={fullName} />
    <main id="main-content" tabIndex="-1">{children}</main>
    <SiteFooter fullName={fullName} />
  </div>;
}
