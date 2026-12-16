import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ShowcaseControls({ label, active, count, select, children }) {
  return (
    <div className="showcase-controls">
      <button type="button" aria-label={`Previous ${label}`} onClick={() => select((active + count - 1) % count)}>
        <ArrowLeft size={19} aria-hidden="true" />
      </button>
      {children ?? <span>{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>}
      <button type="button" aria-label={`Next ${label}`} onClick={() => select((active + 1) % count)}>
        <ArrowRight size={19} aria-hidden="true" />
      </button>
    </div>
  );
}
