import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ResearchVisualization } from "../components/shared.jsx";
import AtmosphericBackdrop from "../components/home/AtmosphericBackdrop.jsx";
import CursorNeuralTrail from "../components/home/CursorNeuralTrail.jsx";
import MoodSelector from "../components/home/MoodSelector.jsx";
import SkillCircuit from "../components/SkillCircuit.jsx";
import SkillConstellation from "../components/home/SkillConstellation.jsx";
import "../styles/lab.css";

function getBangladeshAtmosphere() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  const minute = parts.find((part) => part.type === "minute")?.value;
  let mood = "dusk";

  if (hour >= 10 && hour < 15) mood = "canopy";
  else if (hour >= 15 && hour < 18) mood = "harvest";
  else if (hour >= 5 && hour < 10) mood = "morning";

  return { mood, time: `${parts.find((part) => part.type === "hour")?.value}:${minute}` };
}

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const [autoAtmosphere, setAutoAtmosphere] = useState(getBangladeshAtmosphere);
  const [manualMood, setManualMood] = useState(null);
  const isAutoMood = manualMood === null;
  const mood = manualMood ?? autoAtmosphere.mood;
  useEffect(() => {
    if (!isAutoMood) return undefined;
    const updateAtmosphere = () => setAutoAtmosphere(getBangladeshAtmosphere());
    const intervalId = window.setInterval(updateAtmosphere, 30_000);
    window.addEventListener("focus", updateAtmosphere);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("focus", updateAtmosphere);
    };
  }, [isAutoMood]);

  const selectMood = (nextMood) => setManualMood(nextMood);
  const enableAutoMood = () => {
    setAutoAtmosphere(getBangladeshAtmosphere());
    setManualMood(null);
  };

  return (
    <div className="home-page lab-page">
      <CursorNeuralTrail mood={mood} />
      <section className="folio-wrap lab-skills">
        <header className="section-intro">
          <h1>Skills &amp; <em>tools</em></h1>
          <p className="section-intro-copy">Select a technology to see how I used it in a project.</p>
        </header>
        <SkillCircuit />
      </section>
      <section className="home-hero" data-mood={mood}>
        <AtmosphericBackdrop mood={mood} />
        <div className="home-hero__grain" aria-hidden="true" />
        <div className="home-hero__frame">
          <div className="lab-intro">
            <p className="folio-label">Interactive field lab</p>
            <h2>How machines<br /> learn</h2>
            <p>Choose a topic to explore its visual model, then browse the skills behind my projects.</p>
          </div>
          <ResearchVisualization reduceMotion={reduceMotion} />
          <MoodSelector
            mood={mood}
            onSelectMood={selectMood}
            isAuto={isAutoMood}
            onEnableAuto={enableAutoMood}
            bangladeshTime={autoAtmosphere.time}
          />
        </div>
      </section>
      <SkillConstellation />
    </div>
  );
}
