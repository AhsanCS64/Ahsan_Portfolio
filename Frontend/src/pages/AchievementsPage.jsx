import { achievements } from "../data/portfolio.js";
import { PageIntro } from "../components/shared.jsx";
import BeecrowdShowcase from "../components/BeecrowdShowcase.jsx";

export default function AchievementsPage() {
  return (
    <div className="inner-page">
      <div className="page-wrap">
        <PageIntro title="Achievements" />
        <ul className="record-list">
          {achievements.map(item => (
            <li key={item.number} className="record">
              <img src={item.logo} alt="" />
              <div>
                <h2>{item.title}</h2>
                <p>{item.context}</p>
              </div>
              <strong>{item.recognition}</strong>
            </li>
          ))}
        </ul>
        <BeecrowdShowcase />
      </div>
    </div>
  );
}
