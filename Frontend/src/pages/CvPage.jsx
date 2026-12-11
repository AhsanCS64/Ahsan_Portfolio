import { useState } from "react";
import { mlCvUrl, academicCvUrl, onePageCvUrl } from "../data/portfolio.js";
import { ArrowIcon, DocumentIcon } from "../components/shared.jsx";

const cvOptions = [
  { id: "one-page", label: "One-page CV", description: "A two-column overview of my education, projects, and skills.", url: onePageCvUrl },
  { id: "ml", label: "Machine Learning CV", description: "For machine learning roles.", url: mlCvUrl },
  { id: "academic", label: "Academic CV", description: "For international academic applications.", url: academicCvUrl },
];

export default function CvPage() {
  const [previewId, setPreviewId] = useState(null);

  return (
    <div className="inner-page cv-page">
      <div className="page-wrap">
        <header className="section-intro">
          <h1>Curriculum vitae</h1>
          <p className="section-intro-copy">A quick overview, plus versions for machine learning roles and academic applications.</p>
        </header>
        <div className="cv-versions">
          {cvOptions.map(({ id, label, description, url }) => {
            const previewOpen = previewId === id;
            const panelId = "preview-" + id;

            return (
              <section className="cv-version" key={id} aria-labelledby={"title-" + id}>
                <div className="cv-version__row">
                  <div className="cv-version__identity">
                    <span className="cv-version__icon"><DocumentIcon /></span>
                    <div>
                      <h2 id={"title-" + id}>{label}</h2>
                      <p>{description}</p>
                    </div>
                  </div>
                  <div className="cv-version__actions">
                    <a className={`folio-button cv-version__download ${id === "one-page" ? "green" : "outline"}`}
                      href={url} download={"Ahsan-Habib-Kushal-" + id + "-CV.pdf"} aria-label={"Download " + label}>
                      {id === "one-page" ? "Download one-page CV" : "Download"}
                    </a>
                    <a className="text-action" href={url} target="_blank" rel="noreferrer" aria-label={"Open " + label + " PDF"}>
                      Open PDF <ArrowIcon diagonal />
                    </a>
                    <button className="folio-button outline" type="button" aria-expanded={previewOpen}
                      aria-label={previewOpen ? "Close " + label + " preview" : "Preview " + label}
                      aria-controls={panelId} onClick={() => setPreviewId(previewOpen ? null : id)}>
                      {previewOpen ? "Close preview" : "Preview"}
                    </button>
                  </div>
                </div>
                <div id={panelId} hidden={!previewOpen}>
                  {previewOpen && (
                    <iframe className="cv-preview__frame" src={url + "#view=FitH"} title={label + " preview"} />
                  )}
                </div>
              </section>
            );
          })}
        </div>
        <p className="cv-document-note">
          For the latest academic status, contact details, and verified achievements, please use the information in the documents themselves.
        </p>
      </div>
    </div>
  );
}
