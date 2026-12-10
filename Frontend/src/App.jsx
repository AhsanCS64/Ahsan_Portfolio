import { Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import OverviewPage from "./pages/OverviewPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import WorkPage, { ProjectPage } from "./pages/WorkPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import LearningPage from "./pages/LearningPage.jsx";
import ResearchPage from "./pages/ResearchPage.jsx";
import CvPage from "./pages/CvPage.jsx";
import AchievementsPage from "./pages/AchievementsPage.jsx";
import EcaPage from "./pages/EcaPage.jsx";
import EducationPage from "./pages/EducationPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <SiteLayout>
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
    </SiteLayout>
  );
}
