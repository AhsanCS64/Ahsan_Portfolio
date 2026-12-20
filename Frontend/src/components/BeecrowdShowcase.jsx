import { ArrowIcon } from "./shared.jsx";
import { contactMethods } from "../data/contact.js";
import universityImage from "../../Photo/BeecrowdRanking.png";
import worldImage from "../../Photo/BeecrowdWorldRanking.png";

const profile = contactMethods.find(method => method.icon === "beecrowd");

export default function BeecrowdShowcase() {
  return (
    <section className="ranking" aria-labelledby="coding-heading">
      <div>
        <h2 id="coding-heading">Beecrowd</h2>
        <p>140 problems solved · 475.13 points</p>
        <a className="text-action" href={profile.href} target="_blank" rel="noreferrer">
          Live profile <ArrowIcon diagonal />
        </a>
      </div>
      <div>
        <p>Ranking screenshots</p>
        <a className="text-action" href={worldImage} target="_blank" rel="noreferrer">#12,097 worldwide (top 1%) <ArrowIcon diagonal /></a>
        <a className="text-action" href={universityImage} target="_blank" rel="noreferrer">#5 at NITER <ArrowIcon diagonal /></a>
      </div>
    </section>
  );
}
