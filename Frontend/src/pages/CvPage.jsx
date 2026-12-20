import { Download, FileText } from "lucide-react";
import { mlCvUrl, academicCvUrl, onePageCvUrl } from "../data/portfolio.js";
import { ArrowIcon, PageIntro } from "../components/shared.jsx";

const cvOptions = [
  { id: "one-page", label: "One-page CV", description: "Education, projects and skills at a glance", url: onePageCvUrl },
  { id: "ml", label: "Machine learning CV", description: "Technical projects and engineering experience", url: mlCvUrl },
  { id: "academic", label: "Academic CV", description: "Research and academic background", url: academicCvUrl },
];

export default function CvPage() {
  return (
    <div className="inner-page">
      <div className="page-wrap">
        <PageIntro title={<>Curriculum <em>vitae</em></>} />
        <ul className="resume-list">
          {cvOptions.map(({ id, label, description, url }) => (
            <li key={id}>
              <FileText size={28} aria-hidden="true" />
              <div>
                <h2>{label}</h2>
                <p>{description}</p>
              </div>
              <div className="resume-actions">
                <a className="text-action" href={url} target="_blank" rel="noreferrer" aria-label={`Open ${label} PDF`}>
                  Open PDF <ArrowIcon diagonal />
                </a>
                <a className={`folio-button ${id === "one-page" ? "green" : "outline"}`}
                  href={url} download={`Ahsan-Habib-Kushal-${id}-CV.pdf`} aria-label={`Download ${label}`}>
                  <Download size={17} aria-hidden="true" /> Download
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
