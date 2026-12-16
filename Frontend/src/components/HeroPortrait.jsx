import { portraitUrl } from "../data/portfolio.js";

// The outline is in the original photo's 1224 × 1228 coordinate space.
function Portrait() {
  return (
    <svg className="hero-art__photo" viewBox="0 0 620 520" role="img" aria-label="H. M. Ahsan Habib Kushal in a white shirt">
      <defs>
        <clipPath id="shirt-outline">
          <path d="M39 1228 93 1142 144 1142 231 1024 303 984 353 908 382 879 415 813 438 792 477 742 504 720 544 701 568 690Q534 646 565 532L576 486 566 435 565 392 558 372 564 340Q520 331 510 297L519 309 506 270 518 283Q527 242 544 225L540 248 569 218 592 206 610 191 606 202Q681 134 737 133L746 139 766 118 792 116 814 99 851 104 838 96 881 110Q934 64 967 119Q949 94 926 104Q977 100 976 156L966 135 969 176 989 189 984 177 1011 204 1010 195 1048 246 1045 225 1074 263 1092 311 1085 272 1104 331 1096 330 1110 358 1090 343 1119 393 1102 387 1110 399 1089 398 1103 406 1081 407Q1072 433 1083 450L1076 448 1081 489 1073 534 1052 562Q1034 656 994 672Q980 682 973 665L967 687 982 739 999 767Q1039 795 1028 844L1031 852 1082 891 1169 949 1224 1006V1228Z"/>
        </clipPath>
      </defs>
      <g transform="translate(2 -8) scale(.408)" clipPath="url(#shirt-outline)">
        <image href={portraitUrl} width="1224" height="1228" />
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
