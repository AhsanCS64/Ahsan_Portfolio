import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import flagCoverUrl from "../../Photo/kushal2.jpg";
import { PageIntro, ArrowIcon } from "../components/shared.jsx";

const background = [
  ["/education", "Education", "Computer Science and Engineering at NITER"],
  ["/achievements", "Achievements", "Academic results, competitions and Beecrowd"],
  ["/eca", "Activities", "NITER Science Society and Computer Club"],
  ["/learning", "Certificates", "Data science, machine learning and AI engineering"],
];

export default function AboutPage() {
  return (
    <div className="inner-page">
      <div className="page-wrap">
        <section className="bio-intro">
          <div>
            <PageIntro title={<>About <em>me</em></>} />
            <p>I’m Ahsan, a Computer Science and Engineering undergraduate at NITER, a constituent college of the University of Dhaka.</p>
            <p>I’m interested in what a model picks up from language and images. In <Link to="/work/headlineguard-bd">HeadlineGuard BD</Link>, I compared a character-based model with BanglaBERT to see how each detects clickbait in Bangla headlines.</p>
            <p>My <Link to="/research">current research</Link> brings the two together. I’m studying how a model connects phrases in a radiology report to regions of a chest X-ray.</p>
            <div className="case-actions">
              <Link className="folio-button green" to="/cv">View CV <ArrowIcon /></Link>
              <Link className="text-action" to="/home">Skills and tools <ArrowIcon /></Link>
            </div>
          </div>
          <figure>
            <img src={flagCoverUrl} width="1156" height="867" alt="Ahsan draped in the Bangladesh flag, facing the National Martyrs’ Memorial." />
            <figcaption>National Martyrs’ Memorial, Savar</figcaption>
          </figure>
        </section>
        <nav className="bio-index" aria-label="My background">
          {background.map(([to, label, copy]) => (
            <Link key={to} to={to}>
              <strong>{label} <ArrowUpRight size={18} aria-hidden="true" /></strong>
              <span>{copy}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
