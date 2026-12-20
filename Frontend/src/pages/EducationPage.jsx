import { Link } from "react-router-dom";
import { educationHistory } from "../data/portfolio.js";
import { ArrowIcon, PageIntro } from "../components/shared.jsx";

export default function EducationPage() {
  return (
    <div className="inner-page">
      <div className="page-wrap">
        <PageIntro title="Education" />
        <ol className="record-list">
          {educationHistory.map(item => (
            <li className="record" key={item.institution}>
              <img src={item.logo} alt="" />
              <div>
                <p className="record-meta">{item.period}</p>
                <h2>{item.level}</h2>
                <p>{item.institution}</p>
                <p>{item.affiliation}</p>
              </div>
              <strong>{item.result}</strong>
            </li>
          ))}
        </ol>
        <Link className="text-action record-link" to="/learning">Professional certificates <ArrowIcon /></Link>
      </div>
    </div>
  );
}
