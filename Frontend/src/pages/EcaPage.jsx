import { Link } from "react-router-dom";
import { extracurricularRoles } from "../data/portfolio.js";
import { ArrowIcon, PageIntro } from "../components/shared.jsx";

export default function EcaPage() {
  return (
    <div className="inner-page">
      <div className="page-wrap">
        <PageIntro title={<>Student <em>activities</em></>} />
        <ol className="record-list">
          {extracurricularRoles.map(item => (
            <li className="record role-record" key={item.number}>
              <img src={item.logo} alt="" />
              <div>
                <p className="record-meta">{item.period}</p>
                <h2>{item.role}</h2>
                <a className="text-action" href={item.organizationUrl} target="_blank" rel="noreferrer">
                  {item.organization} <ArrowIcon diagonal />
                </a>
              </div>
              <p>{item.responsibilities.join(" ")}</p>
            </li>
          ))}
        </ol>
        <Link className="text-action record-link" to="/achievements">Achievements <ArrowIcon /></Link>
      </div>
    </div>
  );
}
