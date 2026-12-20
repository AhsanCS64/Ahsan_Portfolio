import { useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown } from "lucide-react";
import { experiments, foundations, lovt, transferResults } from "../data/research.js";
import "../styles/research.css";

function Reference({ href, children, label }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

function Sources({ study }) {
  return (
    <div className="research-sources">
      <Reference href={study.paper} label={`${study.name} paper`}>Paper</Reference>
      <Reference href={study.code} label={`${study.name} authors’ code`}>Authors’ code</Reference>
    </div>
  );
}

const metrics = {
  auroc: { label: "AUROC", min: 0.55, max: 0.75 },
  ap: { label: "Average precision", min: 0, max: 0.3 },
};

function TransferChart() {
  const [metric, setMetric] = useState("auroc");
  const { label, min, max } = metrics[metric];
  const position = value => `${100 * (value - min) / (max - min)}%`;
  const averages = [0, 1].map(index =>
    transferResults.reduce((sum, row) => sum + row[metric][index], 0) / transferResults.length
  );

  return (
    <figure className="transfer-chart">
      <figcaption>
        <strong>ChestMNIST-64</strong>
        <div role="group" aria-label="Comparison metric">
          {Object.entries(metrics).map(([key, option]) => (
            <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key)}>
              {option.label}
            </button>
          ))}
        </div>
      </figcaption>
      <table aria-label={`${label} by finding on the ChestMNIST-64 test subset`}>
        <thead>
          <tr>
            <th scope="col">Finding</th>
            <td className="transfer-scale" aria-hidden="true">
              <div><span>{min.toFixed(2)}</span><span>{max.toFixed(2)}</span></div>
            </td>
            <th scope="col">ImageNet</th>
            <th scope="col">LoVT</th>
          </tr>
        </thead>
        <tbody>
          {transferResults.map(row => {
            const [baseline, adapted] = row[metric];
            return (
              <tr key={row.finding}>
                <th scope="row">{row.finding}</th>
                <td className="transfer-scale" aria-hidden="true">
                  <div className="transfer-track" style={{ "--base": position(baseline), "--adapted": position(adapted) }}>
                    <span />
                  </div>
                </td>
                <td>{baseline.toFixed(3)}</td>
                <td>{adapted.toFixed(3)}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={2}>Macro average</th>
            {averages.map((value, i) => <td key={i}>{value.toFixed(3)}</td>)}
          </tr>
        </tfoot>
      </table>
    </figure>
  );
}

function ExperimentNotes() {
  return (
    <section className="research-log" id="research-reading" aria-labelledby="medical">
      <h2 id="medical">Earlier experiments</h2>
      {experiments.map(study => (
        <details key={study.name}>
          <summary>
            <strong>{study.name}</strong>
            <span>{study.topic}</span>
            {study.preliminary && <small>Preliminary</small>}
            <ChevronDown size={19} aria-hidden="true" />
          </summary>
          <div className="research-note">
            <p>{study.note}</p>
            <Sources study={study} />
          </div>
        </details>
      ))}
      <details id="foundations">
        <summary>
          <strong><BookOpen size={19} aria-hidden="true" /> Foundational reading</strong>
          <ChevronDown size={19} aria-hidden="true" />
        </summary>
        <ul>
          {foundations.map(paper => (
            <li key={paper.name}>
              <Reference href={paper.url}>{paper.name}</Reference>
              <span>{paper.focus}</span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

export default function ResearchPage() {
  return (
    <div className="inner-page research-page">
      <div className="page-wrap">
        <header className="research-intro">
          <div>
            <p className="folio-label">Medical vision–language research</p>
            <h1>Chest X-rays &amp; <span>radiology reports</span></h1>
            <p className="research-lead">
              Can a model point to the part of an X‑ray described in a report?
              I’ve tested seven methods for learning from medical images and text.
            </p>
            <p className="research-credit">
              Supervised by{" "}
              <Reference href="https://niter.edu.bd/department/faculty/shakila-shafiq/">Shakila Shafiq</Reference>
              {" "}at NITER
            </p>
          </div>
          <img src="/lungs.webp" alt="" width="1120" height="730" />
        </header>

        <section className="research-pilot" aria-labelledby="lovt">
          <div>
            <p className="folio-label">Latest experiment <time dateTime="2026-12-20">20 Dec 2026</time></p>
            <h2 id="lovt">LoVT transfer pilot</h2>
            <p>
              I adapted a ResNet-50 with LoVT for one epoch on 2,637 chest X‑rays and their reports from Indiana University.
              I trained classifiers on frozen features from each encoder and compared them on 2,500 ChestMNIST test images.
            </p>
            <p>
              Across five findings, macro AUROC rose from <strong>0.643 with ImageNet to 0.689 with LoVT</strong>.
              To find out how much sentence-to-region matching helped, I’d repeat the run using only whole images and reports.
            </p>
            <Sources study={lovt} />
          </div>
          <TransferChart />
        </section>
        <ExperimentNotes />
      </div>
    </div>
  );
}
