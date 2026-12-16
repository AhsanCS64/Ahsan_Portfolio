import { portraitUrl } from "../data/portfolio.js";

// The outline is in the original photo's 1254 × 1254 coordinate space.
function Portrait() {
  return (
    <svg className="hero-art__photo" viewBox="0 0 620 520" role="img" aria-label="H. M. Ahsan Habib Kushal in a green suit">
      <defs>
        <clipPath id="suit-outline">
          <path d="M17 1254 L44 1160 Q94 951 149 921 L432 816 L473 754 L479 721 Q389 650 404 538 L410 459 L397 415 L408 379 L398 319 Q366 237 426 135 Q454 101 502 98 Q551 66 615 65 Q700 17 784 71 Q860 105 883 186 Q957 240 897 446 Q929 468 870 596 L841 630 L815 706 L824 698 L904 816 L1130 928 Q1201 953 1216 1020 L1254 1180 V1254 Z" />
        </clipPath>
      </defs>
      <g transform="translate(39 0) scale(.415)" clipPath="url(#suit-outline)">
        <image href={portraitUrl} width="1254" height="1254" />
      </g>
    </svg>
  );
}

function Traces() {
  return (
    <svg className="hero-art__traces" viewBox="0 0 620 520" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.1">
        <path d="M218 173H142L93 124H41M217 188H132L101 157H69M186 203H98L72 229H15M129 300H87L52 335H22M197 362H114L85 391H54"/>
        <path d="M415 157L492 80H544M463 209H516L549 176H599M421 245H542L571 274H611M426 290H531L587 346H606M426 313H510L545 348V390M423 333L489 399H513M231 406L186 451H130L108 473"/>
        <g fill="var(--folio-paper)">
          {[[41,124],[69,157],[15,229],[22,335],[54,391],[544,80],[599,176],[611,274],[606,346],[545,390],[513,399],[108,473]].map(([x, y]) =>
            <circle key={x} cx={x} cy={y} r="4" />
          )}
        </g>
      </g>
      <g className="hero-art__lights" fill="currentColor">
        <circle cx="93" cy="124" r="3" /><circle cx="52" cy="335" r="3" />
        <circle cx="571" cy="274" r="3" /><circle cx="545" cy="390" r="3" />
        <circle cx="492" cy="80" r="3" /><circle cx="186" cy="451" r="3" />
        <path stroke="currentColor" d="M160 56h14m-7-7v14M555 116h12m-6-6v12M27 270h9m-4-5v10M458 454h14m-7-7v14" />
      </g>
    </svg>
  );
}

export default function HeroPortrait() {
  return (
    <div className="hero-art">
      <Traces />
      <div className="hero-art__paint" />
      <Portrait />
    </div>
  );
}
