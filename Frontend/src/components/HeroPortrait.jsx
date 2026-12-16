import { portraitUrl } from "../data/portfolio.js";

// The outline is in the original photo's 1254 × 1254 coordinate space.
function Portrait() {
  return (
    <svg className="hero-art__photo" viewBox="0 0 620 520" role="img" aria-label="H. M. Ahsan Habib Kushal in a green suit">
      <defs>
        <clipPath id="suit-outline">
          <path d="
            M22 1254 Q28 1198 52 1158 Q73 1075 105 1006
            Q136 917 187 917 Q312 867 443 814 L475 749 L480 740
            Q470 722 454 711 Q403 661 405 581 L414 507
            Q407 486 406 470 Q396 452 405 445 L397 432 L397 415 L411 412
            Q401 368 405 331 Q405 302 398 286 L395 298
            Q386 276 393 247 L390 251 Q394 235 398 225
            Q392 217 400 212 Q397 200 406 192
            Q397 177 418 169 Q417 159 434 157
            Q441 151 436 141 Q437 137 449 136
            Q444 121 469 118 Q468 104 482 108 L505 115
            Q507 100 520 99 L530 100 Q530 87 544 91
            Q549 79 560 82 Q578 82 591 73 Q608 65 627 74
            Q640 60 667 56 Q694 49 720 57 Q738 61 751 69
            Q764 78 782 76 Q810 73 832 98 Q844 112 851 137
            Q861 152 859 170 Q865 168 869 165 Q869 175 857 189
            Q901 179 912 214 Q921 239 918 261
            Q927 281 924 305 L921 299 Q923 340 913 363
            Q903 428 884 464 Q908 458 903 485
            Q896 529 882 563 L866 589 Q872 623 839 621
            Q830 653 815 680 L813 702 Q820 705 836 738
            Q851 761 898 818 Q994 865 1084 919
            Q1119 938 1168 956 L1191 969 Q1220 980 1226 1030
            Q1244 1091 1245 1153 L1254 1180 V1254 Z
          " />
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
