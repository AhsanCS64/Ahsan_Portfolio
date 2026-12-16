import { useRef, useState } from "react";
import { Expand } from "lucide-react";
import ShowcaseControls from "./ShowcaseControls.jsx";

export default function ProjectGallery({ project }) {
  const [active, setActive] = useState(0);
  const strip = useRef(null);
  const { gallery } = project;
  const frame = gallery[active];

  function select(index) {
    setActive(index);
    const rail = strip.current;
    const thumb = rail.children[index];
    rail.scrollLeft = thumb.offsetLeft - (rail.clientWidth - thumb.offsetWidth) / 2;
  }

  if (!frame) return <p>{project.galleryNote}</p>;

  return (
    <section className="case-gallery" aria-label={`${project.name} screenshots`} aria-roledescription="carousel">
      <a href={frame.image} className="case-gallery__stage" target="_blank" rel="noreferrer"
        aria-label={`Open full-size image of ${frame.title}`}>
        <img key={frame.image} src={frame.image} alt={frame.alt} />
        <span><Expand size={18} aria-hidden="true" /></span>
      </a>
      {gallery.length > 1 && (
        <div className="case-gallery__bar">
          <div className="case-gallery__strip" ref={strip} role="group" aria-label="Select project image">
            {gallery.map((image, index) => (
              <button type="button" key={image.image} aria-pressed={active === index}
                aria-label={`Show image ${index + 1}: ${image.title}`} onClick={() => select(index)}>
                <img src={image.image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <ShowcaseControls label="image" active={active} count={gallery.length} select={select} />
        </div>
      )}
      <div className="case-gallery__caption" aria-live="polite">
        <h2>{frame.title}</h2>
        <p>{frame.explanation}</p>
      </div>
    </section>
  );
}
