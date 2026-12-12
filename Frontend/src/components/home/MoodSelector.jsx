const moods = [
  { id: "morning", label: "Dawn" },
  { id: "canopy", label: "Canopy" },
  { id: "harvest", label: "Golden hour" },
  { id: "dusk", label: "Dusk" },
];

export default function MoodSelector({ mood, onSelectMood, isAuto, onEnableAuto, bangladeshTime }) {
  return (
    <div className="mood-selector" role="group" aria-label="Choose the home page atmosphere">
      <div className="mood-selector__context">
        <strong>Atmosphere</strong>
        <span>Dhaka <time>{bangladeshTime}</time></span>
      </div>
      <div className="mood-selector__options">
        <button
          className="mood-selector__button"
          type="button"
          onClick={onEnableAuto}
          aria-pressed={isAuto}
          aria-label={`Use automatic atmosphere based on Bangladesh time, currently ${moods.find((option) => option.id === mood)?.label}`}
        >
          Auto
        </button>
        {moods.map((option) => {
          const currentByTime = isAuto && mood === option.id;
          return (
            <button
              className="mood-selector__button"
              key={option.id}
              type="button"
              onClick={() => onSelectMood(option.id)}
              aria-pressed={mood === option.id && !isAuto}
              aria-label={currentByTime ? `${option.label}, selected for current Bangladesh time` : `${option.label} atmosphere`}
              title={currentByTime ? `${option.label} (current Bangladesh time)` : `${option.label} atmosphere`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
