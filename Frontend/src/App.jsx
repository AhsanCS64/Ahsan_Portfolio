import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import OverviewPage from "./pages/OverviewPage.jsx";
import WorkPage, { ProjectPage } from "./pages/WorkPage.jsx";
import ResearchPage from "./pages/ResearchPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const LearningPage = lazy(() => import("./pages/LearningPage.jsx"));
const AchievementsPage = lazy(() => import("./pages/AchievementsPage.jsx"));
const EcaPage = lazy(() => import("./pages/EcaPage.jsx"));
const EducationPage = lazy(() => import("./pages/EducationPage.jsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.jsx"));
const CvPage = lazy(() => import("./pages/CvPage.jsx"));

// Run inside Suspense so the destination section exists on a fresh page load.
function RouteScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <SiteLayout>
      <Suspense fallback={<p className="folio-wrap route-loading" role="status">Loading page…</p>}>
        <RouteScroll />
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/overview" element={<Navigate to="/" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/eca" element={<EcaPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </SiteLayout>
  );
}
