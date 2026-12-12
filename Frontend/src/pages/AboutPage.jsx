import { Link } from "react-router-dom";
import { portraitUrl, skillGroups } from "../data/portfolio.js";
import { ArrowIcon, PageIntro, Reveal } from "../components/shared.jsx";
import ProjectTechIcon from "../components/ProjectTechIcon.jsx";
import SkillIcon from "../components/SkillIcon.jsx";
import "../styles/about-collections.css";

const researchAreas = [
  { kind: "network", title: "Intelligent systems", detail: "Machine learning · deep learning · AI engineering" },
  { kind: "language", title: "Language & meaning", detail: "Natural language processing · Bangla NLP · transformers" },
  { kind: "vision", title: "Seeing & sensing", detail: "Image processing · computer vision · signal processing · multimodal learning" },
  { kind: "layers", title: "Learning to learn", detail: "Representation learning · contrastive learning · robust evaluation" },
];

function ResearchAreaIcon({ kind }) {
  const iconPaths = {
    network: <><path d="m5 7 7 5 7-5M5 17l7-5 7 5" /><circle cx="5" cy="7" r="2" /><circle cx="19" cy="7" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="19" cy="17" r="2" /></>,
    language: <><path d="M4 5.5h16v11H11l-5 3v-3H4z" /><path d="M8 9h8M8 13h5" /></>,
    vision: <><path d="M3 12s3.2-6 9-6 9 6 9 6-3.2 6-9 6-9-6-9-6Z" /><circle cx="12" cy="12" r="2.5" /><circle cx="12" cy="12" r=".6" /></>,
    layers: <><path d="m12 4 8 4-8 4-8-4 8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {iconPaths[kind]}
    </svg>
  );
}

export default function AboutPage() {
  return (
    <div className="inner-page about-page">
      <div className="page-wrap">
        <PageIntro
          title="About me"
          copy="I’m an artificial intelligence and machine learning engineer studying computer science at NITER in Bangladesh."
        />
        <section className="about-feature">
          <Reveal className="about-feature__portrait">
            <figure className="portrait-frame">
              <div className="portrait-frame__image-wrap">
                <img src={portraitUrl} alt="Portrait of H. M. Ahsan Habib Kushal" width="1224" height="1228" />
              </div>
              <figcaption><span>H. M. Ahsan Habib Kushal</span><span>CSE · Bangladesh</span></figcaption>
            </figure>
          </Reveal>
          <Reveal className="about-feature__story" delay={0.1}>
            <span className="eyebrow">Learning by building</span>
            <h2>From the foundations up.</h2>
            <p className="about-lead">
              I’m an undergraduate Computer Science and Engineering student at
              the National Institute of Textile Engineering and Research
              (NITER), affiliated with the University of Dhaka.
            </p>
            <p>
              I build full-stack applications and explore deep learning, image
              processing, and natural language processing (NLP). In HeadlineGuard
              BD, I compared how a character-based model and BanglaBERT detect
              clickbait in Bangla headlines.
            </p>
            <p>
              Meaningful growth, to me, comes from building, experimenting,
              questioning assumptions, and putting what I learn into practice.
            </p>
          </Reveal>
        </section>
        <section className="about-collection" aria-labelledby="about-interests-title">
          <div className="about-collection__head">
            <h2 id="about-interests-title">Research interests</h2>
            <a className="text-action" href="https://arxiv.org/abs/2312.07353" target="_blank" rel="noreferrer">
              A paper I’m exploring <ArrowIcon diagonal />
            </a>
          </div>
          <div className="about-card-grid about-card-grid--interests">
            {researchAreas.map((area) => (
              <article className="about-card" key={area.kind}>
                <span className="about-card__icon"><ResearchAreaIcon kind={area.kind} /></span>
                <h3>{area.title}</h3>
                <p>{area.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="about-collection" aria-labelledby="about-toolkit-title">
          <div className="about-collection__head">
            <h2 id="about-toolkit-title">Technical toolkit</h2>
            <Link className="text-action" to="/learning">Learning &amp; credentials <ArrowIcon /></Link>
          </div>
          <div className="about-card-grid about-card-grid--skills">
            {skillGroups.map((group) => (
              <article className="about-card" key={group.title}>
                <h3 className="about-card__skill-title">
                  <span className="about-card__icon"><SkillIcon group={group.icon} /></span>
                  <span>{group.title}</span>
                </h3>
                <ul className="about-skills">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <ProjectTechIcon name={skill} fallback={<SkillIcon skill={skill} />} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
