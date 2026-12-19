"use client";

import { SceneName } from "@/lib/gameData";

interface SceneryBackdropProps {
  activeScene: SceneName;
}

/**
 * Six layered parallax inline SVG postcards:
 * home, temple, geography, food, coast, and results.
 * Key focal subjects sit near x=720 so both 360px phones and desktop frame them.
 */
export function SceneryBackdrop({ activeScene }: SceneryBackdropProps) {
  return (
    <div className="scenery-viewport" aria-hidden="true">


    {/* 1. HOME: Sunrise over Dravidian Gopuram, palm trees & paddy fields */}
    <div className={`scene${activeScene === "home" ? " is-active" : ""}`} data-scene="home">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="homeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--home-sky-1)" }} />
            <stop offset="38%" style={{ stopColor: "var(--home-sky-2)" }} />
            <stop offset="70%" style={{ stopColor: "var(--home-sky-3)" }} />
            <stop offset="100%" style={{ stopColor: "var(--home-sky-4)" }} />
          </linearGradient>
          <radialGradient id="homeSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: "var(--home-sun)", stopOpacity: "0.95" }} />
            <stop offset="45%" style={{ stopColor: "var(--home-sun-glow)", stopOpacity: "0.48" }} />
            <stop offset="100%" style={{ stopColor: "var(--home-sun-glow)", stopOpacity: "0" }} />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#homeSky)" />

        {/* Night Stars & Crescent Moon (visible in Dark Mode) */}
        <g className="scene-stars" fill="#fff7dc">
          <circle className="twinkle-a" cx="560" cy="110" r="2.1" />
          <circle className="twinkle-b" cx="628" cy="175" r="1.5" />
          <circle className="twinkle-a" cx="710" cy="82" r="1.9" />
          <circle className="twinkle-b" cx="855" cy="138" r="2.3" />
          <circle className="twinkle-a" cx="905" cy="210" r="1.6" />
          <circle className="twinkle-b" cx="310" cy="150" r="2" />
          <circle className="twinkle-a" cx="430" cy="235" r="1.7" />
          <circle className="twinkle-b" cx="1090" cy="165" r="2" />
          <circle className="twinkle-a" cx="1220" cy="105" r="1.8" />
          <circle className="twinkle-b" cx="180" cy="220" r="1.6" />
          <circle className="twinkle-a" cx="1310" cy="260" r="2.1" />
        </g>

        <g className="scene-moon float-slow" transform="translate(835, 165)">
          <circle r="34" fill="#fff4d1" opacity="0.22" />
          <path d="M 10 -24 A 24 24 0 1 0 10 24 A 19 19 0 1 1 10 -24 Z" fill="#fff4d1" />
        </g>

        {/* Sunrise Orb */}
        <g className="scene-sun float-slow">
          <circle cx="770" cy="495" r="210" fill="url(#homeSunGlow)" />
          <circle cx="770" cy="495" r="78" fill="var(--home-sun)" opacity="0.92" />
        </g>

        {/* Far Cloud Mist & Distant Ridge */}
        <g className="layer-far">
          <path className="float-mist" d="M 380 410 Q 450 385 520 406 Q 575 390 630 412 L 380 418 Z" fill="rgba(255,248,225,0.28)" />
          <path className="float-mist-rev" d="M 800 370 Q 860 350 930 368 Q 995 352 1060 374 L 800 380 Z" fill="rgba(255,248,225,0.22)" />
          <path d="M 0 650 Q 220 555 460 610 T 920 580 T 1440 620 L 1440 900 L 0 900 Z" fill="var(--home-hill-far)" opacity="0.6" />
        </g>

        {/* Mid Layer: Dravidian Gopuram & Flanking Palm Trees */}
        <g className="layer-mid">
          {/* Temple Compound Wall */}
          <rect x="465" y="645" width="510" height="80" fill="var(--home-gopuram)" />
          <rect x="465" y="641" width="510" height="6" fill="var(--home-gopuram-accent)" opacity="0.55" />

          {/* Iconic 7-Tier Dravidian Gopuram centered at x=720 */}
          <g transform="translate(720, 688)">
            {/* Base Mandapa */}
            <rect x="-86" y="-44" width="172" height="44" fill="var(--home-gopuram)" />
            <rect x="-92" y="-50" width="184" height="8" rx="2" fill="var(--home-gopuram)" />
            {/* Glowing gateway arch */}
            <path d="M -20 0 L -20 -26 Q 0 -38 20 -26 L 20 0 Z" fill="var(--home-door)" opacity="0.88" />
            {/* Tiered Vimana/Gopuram pyramid */}
            <rect x="-78" y="-76" width="156" height="26" fill="var(--home-gopuram)" />
            <rect x="-82" y="-81" width="164" height="6" fill="var(--home-gopuram-accent)" opacity="0.65" />

            <rect x="-68" y="-105" width="136" height="24" fill="var(--home-gopuram)" />
            <rect x="-72" y="-110" width="144" height="6" fill="var(--home-gopuram-accent)" opacity="0.65" />

            <rect x="-58" y="-133" width="116" height="23" fill="var(--home-gopuram)" />
            <rect x="-62" y="-138" width="124" height="5" fill="var(--home-gopuram-accent)" opacity="0.68" />

            <rect x="-48" y="-159" width="96" height="21" fill="var(--home-gopuram)" />
            <rect x="-52" y="-164" width="104" height="5" fill="var(--home-gopuram-accent)" opacity="0.7" />

            <rect x="-39" y="-183" width="78" height="19" fill="var(--home-gopuram)" />
            <rect x="-43" y="-188" width="86" height="5" fill="var(--home-gopuram-accent)" opacity="0.72" />

            <rect x="-31" y="-205" width="62" height="17" fill="var(--home-gopuram)" />
            {/* Sala barrel roof */}
            <path d="M -35 -205 Q -35 -228 0 -230 Q 35 -228 35 -205 Z" fill="var(--home-gopuram)" />
            {/* 5 Golden Kalasam finials */}
            <g fill="var(--home-gopuram-accent)">
              <circle cx="-22" cy="-232" r="2.8" /><path d="M -24 -232 L -22 -242 L -20 -232 Z" />
              <circle cx="-11" cy="-235" r="3" /><path d="M -13 -235 L -11 -246 L -9 -235 Z" />
              <circle cx="0" cy="-237" r="3.4" /><path d="M -2.2 -237 L 0 -250 L 2.2 -237 Z" />
              <circle cx="11" cy="-235" r="3" /><path d="M 9 -235 L 11 -246 L 13 -235 Z" />
              <circle cx="22" cy="-232" r="2.8" /><path d="M 20 -232 L 22 -242 L 24 -232 Z" />
            </g>
            {/* Miniature shrine notches for silhouette texture */}
            <g fill="var(--home-door)" opacity="0.55">
              <rect x="-52" y="-66" width="6" height="9" rx="2" />
              <rect x="-28" y="-66" width="6" height="9" rx="2" />
              <rect x="22" y="-66" width="6" height="9" rx="2" />
              <rect x="46" y="-66" width="6" height="9" rx="2" />
              <rect x="-36" y="-96" width="5" height="8" rx="1.5" />
              <rect x="31" y="-96" width="5" height="8" rx="1.5" />
              <rect x="-3" y="-96" width="6" height="8" rx="1.5" />
              <rect x="-2" y="-125" width="5" height="7" rx="1.5" />
              <rect x="-2" y="-151" width="5" height="6" rx="1.5" />
            </g>
          </g>

          {/* Palm Tree Left Inner (visible on 360px phone) */}
          <g className="palm-sway" transform="translate(558, 700)" fill="var(--home-palm)">
            <path d="M -5 0 Q -20 -80 -8 -155 L 0 -155 Q -8 -80 5 0 Z" />
            <g transform="translate(-4, -155)">
              <path d="M 0 0 Q -36 -18 -58 8 Q -28 -2 0 4 Z" />
              <path d="M 0 0 Q -40 -4 -52 34 Q -24 10 0 6 Z" />
              <path d="M 0 0 Q -18 -36 -44 -28 Q -18 -14 0 2 Z" />
              <path d="M 0 0 Q 24 -34 52 -18 Q 22 -8 0 2 Z" />
              <path d="M 0 0 Q 38 -8 56 26 Q 26 8 0 6 Z" />
              <path d="M 0 0 Q 14 -38 2 -46 Q 4 -20 0 0 Z" />
            </g>
          </g>

          {/* Palm Tree Right Inner (visible on 360px phone) */}
          <g className="palm-sway-alt" transform="translate(888, 702)" fill="var(--home-palm)">
            <path d="M -4 0 Q 16 -72 6 -138 L 0 -138 Q 6 -72 5 0 Z" />
            <g transform="translate(3, -138) scale(-1, 1)">
              <path d="M 0 0 Q -34 -16 -54 10 Q -26 -2 0 4 Z" />
              <path d="M 0 0 Q -36 -2 -46 32 Q -22 10 0 6 Z" />
              <path d="M 0 0 Q -14 -32 -40 -26 Q -14 -12 0 2 Z" />
              <path d="M 0 0 Q 22 -30 48 -14 Q 20 -6 0 2 Z" />
              <path d="M 0 0 Q 34 -4 50 28 Q 24 8 0 6 Z" />
            </g>
          </g>

          {/* Desktop outer palms */}
          <g className="palm-sway-alt" transform="translate(260, 725)" fill="var(--home-palm)" opacity="0.88">
            <path d="M -6 0 Q 22 -96 10 -185 L 2 -185 Q 10 -96 6 0 Z" />
            <g transform="translate(6, -185)">
              <path d="M 0 0 Q -42 -20 -68 10 Q -32 -4 0 5 Z" />
              <path d="M 0 0 Q -44 -2 -58 38 Q -28 12 0 6 Z" />
              <path d="M 0 0 Q -22 -42 -50 -32 Q -20 -16 0 2 Z" />
              <path d="M 0 0 Q 28 -38 62 -20 Q 26 -8 0 2 Z" />
              <path d="M 0 0 Q 44 -8 64 30 Q 30 10 0 6 Z" />
            </g>
          </g>
          <g className="palm-sway" transform="translate(1175, 720)" fill="var(--home-palm)" opacity="0.88">
            <path d="M -5 0 Q -22 -88 -10 -172 L -2 -172 Q -10 -88 5 0 Z" />
            <g transform="translate(-6, -172)">
              <path d="M 0 0 Q -38 -18 -64 8 Q -30 -4 0 4 Z" />
              <path d="M 0 0 Q -40 -2 -52 36 Q -26 12 0 6 Z" />
              <path d="M 0 0 Q 26 -36 58 -18 Q 24 -8 0 2 Z" />
              <path d="M 0 0 Q 40 -6 58 28 Q 28 8 0 6 Z" />
            </g>
          </g>
        </g>

        {/* Near Layer: Rolling Paddy Fields with golden sunrise water glints */}
        <g className="layer-near">
          <path d="M 0 700 Q 340 662 720 698 T 1440 684 L 1440 900 L 0 900 Z" fill="var(--home-field-1)" />
          <path d="M 0 742 Q 380 715 740 748 T 1440 732 L 1440 900 L 0 900 Z" fill="var(--home-field-2)" />
          <path d="M 0 792 Q 320 770 720 806 T 1440 788 L 1440 900 L 0 900 Z" fill="var(--home-field-3)" />
          {/* Paddy contour bunds */}
          <path d="M 480 755 Q 690 736 960 760" stroke="var(--home-field-glint)" strokeWidth="2" fill="none" opacity="0.35" />
          <path d="M 520 818 Q 720 800 910 822" stroke="var(--home-field-glint)" strokeWidth="2.2" fill="none" opacity="0.28" />
          <path d="M 140 770 Q 310 755 440 774" stroke="var(--home-field-glint)" strokeWidth="1.8" fill="none" opacity="0.25" />
          <path d="M 1010 765 Q 1180 748 1340 770" stroke="var(--home-field-glint)" strokeWidth="1.8" fill="none" opacity="0.25" />
        </g>
      </svg>
    </div>

    {/* 2. TEMPLE: Golden-hour Brihadeeswarar-style Vimana silhouette */}
    <div className={`scene${activeScene === "temple" ? " is-active" : ""}`} data-scene="temple">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="templeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--temple-sky-1)" }} />
            <stop offset="40%" style={{ stopColor: "var(--temple-sky-2)" }} />
            <stop offset="76%" style={{ stopColor: "var(--temple-sky-3)" }} />
            <stop offset="100%" style={{ stopColor: "var(--temple-sky-4)" }} />
          </linearGradient>
          <radialGradient id="templeSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: "var(--temple-sun)", stopOpacity: "0.9" }} />
            <stop offset="50%" style={{ stopColor: "var(--temple-sky-3)", stopOpacity: "0.42" }} />
            <stop offset="100%" style={{ stopColor: "var(--temple-sky-3)", stopOpacity: "0" }} />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#templeSky)" />

        <g className="scene-stars" fill="#ffeec2">
          <circle className="twinkle-a" cx="585" cy="118" r="2" />
          <circle className="twinkle-b" cx="690" cy="76" r="1.7" />
          <circle className="twinkle-a" cx="845" cy="132" r="2.2" />
          <circle className="twinkle-b" cx="930" cy="195" r="1.5" />
          <circle className="twinkle-a" cx="350" cy="160" r="1.9" />
          <circle className="twinkle-b" cx="1140" cy="148" r="1.8" />
        </g>

        <g className="scene-sun float-slow">
          <circle cx="650" cy="510" r="230" fill="url(#templeSunGlow)" />
          <circle cx="650" cy="510" r="88" fill="var(--temple-sun)" opacity="0.88" />
        </g>

        <g className="scene-moon float-slow" transform="translate(615, 165)">
          <circle r="30" fill="#ffe9b8" opacity="0.2" />
          <path d="M 9 -22 A 22 22 0 1 0 9 22 A 17 17 0 1 1 9 -22 Z" fill="#ffe9b8" />
        </g>

        {/* Distant low enclosure & haze */}
        <g className="layer-far">
          <path d="M 0 670 L 240 650 L 520 662 L 960 652 L 1220 664 L 1440 650 L 1440 900 L 0 900 Z" fill="var(--temple-far)" opacity="0.58" />
        </g>

        {/* Brihadeeswarar-style Tall Pyramidal Vimana centered at x=720 */}
        <g className="layer-mid" transform="translate(720, 742)">
          {/* Grand sanctum plinth & mandapa extensions */}
          <rect x="-260" y="-36" width="520" height="36" fill="var(--temple-silhouette)" />
          <rect x="-195" y="-92" width="390" height="56" fill="var(--temple-silhouette)" />
          <rect x="-126" y="-128" width="252" height="36" fill="var(--temple-silhouette)" />
          <rect x="-132" y="-134" width="264" height="7" fill="var(--temple-trim)" opacity="0.6" />

          {/* 11 soaring stepped Sri Vimana tiers */}
          <rect x="-112" y="-158" width="224" height="24" fill="var(--temple-silhouette)" />
          <rect x="-102" y="-182" width="204" height="22" fill="var(--temple-silhouette)" />
          <rect x="-92" y="-204" width="184" height="21" fill="var(--temple-silhouette)" />
          <rect x="-82" y="-225" width="164" height="20" fill="var(--temple-silhouette)" />
          <rect x="-72" y="-245" width="144" height="19" fill="var(--temple-silhouette)" />
          <rect x="-62" y="-264" width="124" height="18" fill="var(--temple-silhouette)" />
          <rect x="-53" y="-282" width="106" height="17" fill="var(--temple-silhouette)" />
          <rect x="-44" y="-299" width="88" height="16" fill="var(--temple-silhouette)" />
          <rect x="-36" y="-315" width="72" height="15" fill="var(--temple-silhouette)" />
          <rect x="-28" y="-330" width="56" height="14" fill="var(--temple-silhouette)" />

          {/* Golden edge highlights along tiers */}
          <g fill="var(--temple-trim)" opacity="0.58">
            <rect x="-116" y="-161" width="232" height="3.5" />
            <rect x="-106" y="-185" width="212" height="3.2" />
            <rect x="-96" y="-207" width="192" height="3" />
            <rect x="-86" y="-228" width="172" height="3" />
            <rect x="-76" y="-248" width="152" height="2.8" />
            <rect x="-66" y="-267" width="132" height="2.6" />
            <rect x="-57" y="-285" width="114" height="2.4" />
            <rect x="-48" y="-302" width="96" height="2.2" />
            <rect x="-40" y="-318" width="80" height="2.2" />
            <rect x="-32" y="-333" width="64" height="2" />
          </g>

          {/* Iconic octagonal shikhara capstone dome & tall golden kalasam */}
          <path d="M -30 -333 Q -34 -366 0 -374 Q 34 -366 30 -333 Z" fill="var(--temple-silhouette)" />
          <path d="M -6 -373 L 0 -412 L 6 -373 Z" fill="var(--temple-trim)" />
          <circle cx="0" cy="-382" r="5" fill="var(--temple-trim)" />

          {/* Small pillared Nandi mandapa silhouette on right foreground */}
          <g transform="translate(152, -36)">
            <rect x="-28" y="-44" width="56" height="44" fill="var(--temple-silhouette)" />
            <path d="M -34 -44 Q 0 -72 34 -44 Z" fill="var(--temple-silhouette)" />
            <rect x="-18" y="-30" width="36" height="22" fill="var(--temple-lamp)" opacity="0.22" />
          </g>

          {/* Flickering sanctum entrance & wall oil-lamps */}
          <g fill="var(--temple-lamp)">
            <path d="M -18 -36 L -18 -68 Q 0 -80 18 -68 L 18 -36 Z" opacity="0.72" />
            <circle className="twinkle-a" cx="-165" cy="-96" r="3" />
            <circle className="twinkle-b" cx="-120" cy="-96" r="2.8" />
            <circle className="twinkle-a" cx="120" cy="-96" r="2.8" />
            <circle className="twinkle-b" cx="165" cy="-96" r="3" />
            <circle className="twinkle-a" cx="-225" cy="-40" r="2.6" />
            <circle className="twinkle-b" cx="225" cy="-40" r="2.6" />
          </g>
        </g>

        {/* Foreground courtyard flagstones */}
        <g className="layer-near">
          <rect x="0" y="740" width="1440" height="160" fill="var(--temple-ground)" />
          <path d="M 0 742 L 1440 742" stroke="var(--temple-trim)" strokeWidth="2" opacity="0.3" />
        </g>
      </svg>
    </div>

    {/* 3. GEOGRAPHY: Nilgiri hills in morning mist with tea terraces */}
    <div className={`scene${activeScene === "geography" ? " is-active" : ""}`} data-scene="geography">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="geoSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--geo-sky-1)" }} />
            <stop offset="45%" style={{ stopColor: "var(--geo-sky-2)" }} />
            <stop offset="78%" style={{ stopColor: "var(--geo-sky-3)" }} />
            <stop offset="100%" style={{ stopColor: "var(--geo-sky-4)" }} />
          </linearGradient>
          <linearGradient id="mistBand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "#fffcf5", stopOpacity: "0" }} />
            <stop offset="50%" style={{ stopColor: "#fffcf5", stopOpacity: "0.55" }} />
            <stop offset="100%" style={{ stopColor: "#fffcf5", stopOpacity: "0" }} />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#geoSky)" />

        <g className="scene-stars" fill="#e8fbff">
          <circle className="twinkle-a" cx="560" cy="120" r="1.9" />
          <circle className="twinkle-b" cx="695" cy="95" r="2.1" />
          <circle className="twinkle-a" cx="820" cy="155" r="1.7" />
          <circle className="twinkle-b" cx="905" cy="108" r="2.2" />
          <circle className="twinkle-a" cx="320" cy="180" r="1.8" />
          <circle className="twinkle-b" cx="1160" cy="150" r="1.9" />
        </g>

        <g className="scene-sun float-slow">
          <circle cx="725" cy="365" r="120" fill="var(--geo-sun)" opacity="0.28" />
          <circle cx="725" cy="365" r="56" fill="var(--geo-sun)" opacity="0.68" />
        </g>

        <g className="scene-moon float-slow" transform="translate(805, 160)">
          <circle r="28" fill="#fff7dc" opacity="0.2" />
          <path d="M 8 -20 A 20 20 0 1 0 8 20 A 15 15 0 1 1 8 -20 Z" fill="#fff7dc" />
        </g>

        {/* Distant blue-green Nilgiri peak */}
        <g className="layer-far">
          <path d="M 0 560 Q 260 415 510 470 Q 720 355 940 465 Q 1190 400 1440 530 L 1440 900 L 0 900 Z" fill="var(--geo-hill-1)" opacity="0.72" />
        </g>

        {/* Drifting morning mist ribbon */}
        <rect className="float-mist" x="-60" y="470" width="1560" height="120" fill="url(#mistBand)" opacity="0.65" />

        {/* Mid Layer: Tea terrace hills */}
        <g className="layer-mid">
          <path d="M 0 600 Q 320 475 680 570 Q 1040 445 1440 580 L 1440 900 L 0 900 Z" fill="var(--geo-hill-2)" />
          {/* Second sweeping mist valley */}
          <ellipse className="float-mist-rev" cx="720" cy="600" rx="560" ry="42" fill="var(--geo-mist)" />
          <path d="M 0 665 Q 290 560 660 628 Q 980 545 1440 650 L 1440 900 L 0 900 Z" fill="var(--geo-hill-3)" />
          {/* Sculpted Tea Terrace Contours */}
          <g fill="none" stroke="var(--geo-terrace)" strokeWidth="4" strokeLinecap="round">
            <path d="M 460 645 Q 640 612 840 642" />
            <path d="M 430 668 Q 655 632 885 664" />
            <path d="M 495 690 Q 670 658 920 688" />
            <path d="M 150 675 Q 310 640 460 672" />
            <path d="M 960 652 Q 1140 618 1310 656" />
          </g>
        </g>

        {/* Near Layer: Foreground lush tea garden slope & shola pines */}
        <g className="layer-near">
          <path d="M 0 740 Q 420 668 800 732 Q 1130 688 1440 736 L 1440 900 L 0 900 Z" fill="var(--geo-hill-4)" />
          <g fill="none" stroke="var(--geo-terrace)" strokeWidth="5" strokeLinecap="round" opacity="0.8">
            <path d="M 0 778 Q 360 722 720 765 Q 1080 718 1440 772" />
            <path d="M 0 812 Q 380 758 760 802 Q 1110 756 1440 808" />
            <path d="M 0 848 Q 400 796 780 838 Q 1120 794 1440 846" />
          </g>
          {/* Stylized Nilgiri pine silhouettes near mobile framing edges */}
          <g fill="var(--geo-hill-4)">
            <path d="M 548 706 L 560 646 L 572 706 Z" />
            <path d="M 570 708 L 579 662 L 588 708 Z" />
            <path d="M 865 724 L 876 668 L 887 724 Z" />
            <path d="M 885 726 L 896 680 L 907 726 Z" />
          </g>
        </g>
      </svg>
    </div>

    {/* 4. FOOD: Banana leaf meal on warm kolam-patterned background */}
    <div className={`scene${activeScene === "food" ? " is-active" : ""}`} data-scene="food">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="foodCanvas" cx="50%" cy="46%" r="72%">
            <stop offset="0%" style={{ stopColor: "var(--food-bg-3)" }} />
            <stop offset="52%" style={{ stopColor: "var(--food-bg-2)" }} />
            <stop offset="100%" style={{ stopColor: "var(--food-bg-1)" }} />
          </radialGradient>
          <linearGradient id="bananaLeafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--food-leaf-1)" }} />
            <stop offset="100%" style={{ stopColor: "var(--food-leaf-2)" }} />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#foodCanvas)" />

        {/* Subtle Traditional Kolam Mandala & Pulli Grid */}
        <g className="layer-far" fill="none" stroke="var(--food-kolam)" strokeWidth="2">
          {/* Outer soft lotus mandala */}
          <circle cx="720" cy="440" r="370" strokeDasharray="6 10" />
          <circle cx="720" cy="440" r="315" />
          <g transform="translate(720, 440)">
            <ellipse rx="320" ry="95" transform="rotate(0)" opacity="0.45" />
            <ellipse rx="320" ry="95" transform="rotate(45)" opacity="0.45" />
            <ellipse rx="320" ry="95" transform="rotate(90)" opacity="0.45" />
            <ellipse rx="320" ry="95" transform="rotate(135)" opacity="0.45" />
          </g>
          {/* Corner Kolam motifs */}
          <g transform="translate(220, 190)" opacity="0.6">
            <path d="M 0 -55 Q 35 -35 55 0 Q 35 35 0 55 Q -35 35 -55 0 Q -35 -35 0 -55 Z" />
            <circle r="18" />
          </g>
          <g transform="translate(1220, 190)" opacity="0.6">
            <path d="M 0 -55 Q 35 -35 55 0 Q 35 35 0 55 Q -35 35 -55 0 Q -35 -35 0 -55 Z" />
            <circle r="18" />
          </g>
          {/* Pulli dots */}
          <g fill="var(--food-kolam)" stroke="none">
            <circle cx="560" cy="120" r="4" /><circle cx="640" cy="120" r="4" /><circle cx="720" cy="120" r="4" /><circle cx="800" cy="120" r="4" /><circle cx="880" cy="120" r="4" />
            <circle cx="560" cy="838" r="4" /><circle cx="640" cy="838" r="4" /><circle cx="720" cy="838" r="4" /><circle cx="800" cy="838" r="4" /><circle cx="880" cy="838" r="4" />
          </g>
        </g>

        {/* Illustrated Banana Leaf Feast resting gracefully near bottom */}
        <g className="layer-near float-slow" transform="translate(720, 742)">
          {/* Soft shadow under leaf */}
          <ellipse cx="0" cy="12" rx="228" ry="86" fill="rgba(25, 10, 4, 0.28)" />
          {/* Curved green banana leaf */}
          <path d="M -230 8 C -195 -72, 165 -92, 225 -12 C 205 68, -145 96, -230 8 Z" fill="url(#bananaLeafGrad)" stroke="rgba(255,250,232,0.22)" strokeWidth="2" />
          {/* Central midrib & delicate veins */}
          <path d="M -218 6 Q -10 -12 212 -10" stroke="var(--food-leaf-vein)" strokeWidth="4" fill="none" />
          <g stroke="var(--food-leaf-vein)" strokeWidth="1.6" fill="none">
            <path d="M -135 -4 L -120 -46" /><path d="M -70 -6 L -55 -56" /><path d="M 0 -8 L 12 -60" /><path d="M 75 -8 L 86 -54" /><path d="M 140 -8 L 148 -42" />
            <path d="M -125 4 L -112 46" /><path d="M -50 2 L -38 56" /><path d="M 25 0 L 34 58" /><path d="M 100 -2 L 106 46" />
          </g>

          {/* Stylized meal portions on the banana leaf */}
          {/* Rice mound with golden ghee drizzle */}
          <ellipse cx="20" cy="14" rx="52" ry="30" fill="#fffdf6" />
          <path d="M 4 6 Q 20 -2 38 12 Q 20 24 10 16" fill="#f3be3b" opacity="0.7" />
          {/* Sambar katori */}
          <circle cx="-62" cy="-24" r="20" fill="#d97023" stroke="#fff2cf" strokeWidth="2.5" />
          <circle cx="-62" cy="-24" r="12" fill="#e88f31" opacity="0.7" />
          {/* Avial / Kootu */}
          <circle cx="-12" cy="-34" r="16" fill="#ecc457" />
          {/* Poriyal */}
          <circle cx="38" cy="-36" r="15" fill="#469648" />
          {/* Payasam cup */}
          <circle cx="90" cy="-28" r="16" fill="#f4e0b8" stroke="var(--food-brass)" strokeWidth="2.5" />
          {/* Crispy Appalam/Papad */}
          <ellipse cx="118" cy="18" rx="34" ry="20" fill="#f2d68d" stroke="#cf9e41" strokeWidth="1.5" />
          {/* Pickle dab & salt */}
          <circle cx="-120" cy="-12" r="9" fill="#b82c24" />
          <circle cx="-146" cy="-6" r="6" fill="#fffcf5" />

          {/* Subtle brass filter-coffee tumbler accent */}
          <g transform="translate(214, -74)">
            <rect x="-14" y="0" width="28" height="32" rx="4" fill="var(--food-brass)" />
            <ellipse cx="0" cy="30" rx="22" ry="8" fill="#b87e14" />
            <ellipse cx="0" cy="2" rx="13" ry="4" fill="#fff0c0" opacity="0.75" />
          </g>
        </g>
      </svg>
    </div>

    {/* 5. COAST: Marina / Kanyakumari beach at dusk with lighthouse */}
    <div className={`scene${activeScene === "coast" ? " is-active" : ""}`} data-scene="coast">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="coastSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--coast-sky-1)" }} />
            <stop offset="44%" style={{ stopColor: "var(--coast-sky-2)" }} />
            <stop offset="76%" style={{ stopColor: "var(--coast-sky-3)" }} />
            <stop offset="100%" style={{ stopColor: "var(--coast-sky-4)" }} />
          </linearGradient>
          <linearGradient id="coastSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--coast-water-1)" }} />
            <stop offset="50%" style={{ stopColor: "var(--coast-water-2)" }} />
            <stop offset="100%" style={{ stopColor: "var(--coast-water-3)" }} />
          </linearGradient>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: "#fff2b0", stopOpacity: "0.7" }} />
            <stop offset="100%" style={{ stopColor: "#fff2b0", stopOpacity: "0" }} />
          </linearGradient>
        </defs>

        <rect width="1440" height="585" fill="url(#coastSky)" />

        <g className="scene-stars" fill="#fff7dd">
          <circle className="twinkle-a" cx="560" cy="108" r="2.1" />
          <circle className="twinkle-b" cx="670" cy="155" r="1.6" />
          <circle className="twinkle-a" cx="765" cy="92" r="2" />
          <circle className="twinkle-b" cx="890" cy="148" r="1.9" />
          <circle className="twinkle-a" cx="340" cy="130" r="1.9" />
          <circle className="twinkle-b" cx="1160" cy="175" r="2.1" />
        </g>

        {/* Dusk sun hovering above Bay of Bengal horizon */}
        <g className="scene-sun float-slow">
          <circle cx="628" cy="542" r="126" fill="var(--coast-sun)" opacity="0.26" />
          <circle cx="628" cy="542" r="64" fill="var(--coast-sun)" opacity="0.88" />
        </g>

        <g className="scene-moon float-slow" transform="translate(610, 170)">
          <circle r="30" fill="#fff2cc" opacity="0.22" />
          <path d="M 8 -22 A 22 22 0 1 0 8 22 A 16 16 0 1 1 8 -22 Z" fill="#fff2cc" />
        </g>

        {/* Ocean Plane */}
        <rect x="0" y="575" width="1440" height="325" fill="url(#coastSea)" />

        {/* Sun/Moon Shimmer Path on Sea */}
        <g className="wave-drift" fill="var(--coast-sun)" opacity="0.34">
          <rect x="572" y="592" width="112" height="5" rx="3" />
          <rect x="588" y="612" width="84" height="4.5" rx="3" />
          <rect x="562" y="636" width="136" height="5.5" rx="3" />
          <rect x="598" y="666" width="68" height="4.5" rx="3" />
          <rect x="550" y="698" width="154" height="6" rx="3" />
        </g>

        {/* Gentle Rolling Waves */}
        <g className="layer-far wave-drift" fill="none" stroke="var(--coast-wave)" strokeWidth="2.5" strokeLinecap="round">
          <path d="M 100 625 Q 240 615 380 625 T 660 625 T 940 625 T 1220 625" />
          <path d="M 40 705 Q 200 692 360 705 T 680 705 T 1000 705 T 1340 705" />
          <path d="M 0 790 Q 220 772 440 790 T 880 790 T 1320 790" />
        </g>

        {/* Distant Catamaran (Kattumaram) fishing boat */}
        <g className="boat-bob" transform="translate(572, 608)" fill="var(--coast-rock)" opacity="0.72">
          <path d="M -26 0 L 28 0 L 18 9 L -18 9 Z" />
          <path d="M -4 0 L -4 -30 L 16 -6 Z" />
        </g>

        {/* Iconic Red-and-White Lighthouse on Rocky Headland (x=820) */}
        <g className="layer-mid">
          {/* Lighthouse rotating dusk beam */}
          <g className="beam-sweep">
            <polygon points="820,412 430,340 430,490" fill="url(#beamGrad)" transform="rotate(-12 820 412)" />
            <polygon points="820,412 1210,350 1210,480" fill="url(#beamGrad)" opacity="0.5" transform="rotate(8 820 412)" />
          </g>

          {/* Tower stripes */}
          <g transform="translate(820, 622)">
            <polygon points="-28,0 -22,-42 22,-42 28,0" fill="var(--coast-lh-white)" />
            <polygon points="-22,-42 -18,-86 18,-86 22,-42" fill="var(--coast-lh-red)" />
            <polygon points="-18,-86 -15,-130 15,-130 18,-86" fill="var(--coast-lh-white)" />
            <polygon points="-15,-130 -12,-172 12,-172 15,-130" fill="var(--coast-lh-red)" />
            <polygon points="-12,-172 -10,-196 10,-196 12,-172" fill="var(--coast-lh-white)" />
            {/* Gallery balcony */}
            <rect x="-18" y="-202" width="36" height="7" rx="2" fill="var(--coast-rock)" />
            {/* Lantern room */}
            <rect x="-11" y="-220" width="22" height="18" fill="#fff3b5" />
            <circle cx="0" cy="-211" r="14" fill="#fff2ad" opacity="0.55" />
            {/* Dome cap */}
            <path d="M -14 -220 Q 0 -238 14 -220 Z" fill="var(--coast-lh-red)" />
            <line x1="0" y1="-238" x2="0" y2="-248" stroke="var(--coast-rock)" strokeWidth="2.5" />
          </g>

          {/* Rocky Kanyakumari/Marina headland */}
          <path d="M 675 900 Q 705 705 760 660 Q 800 618 855 628 Q 920 618 985 675 Q 1120 715 1440 760 L 1440 900 Z" fill="var(--coast-rock)" />
        </g>

        {/* Foreground shoreline silhouette */}
        <g className="layer-near">
          <path d="M 0 835 Q 240 792 500 842 T 960 830 T 1440 852 L 1440 900 L 0 900 Z" fill="#070e16" opacity="0.88" />
        </g>
      </svg>
    </div>

    {/* 6. RESULTS: Starry night sky above illuminated Dravidian gopuram */}
    <div className={`scene${activeScene === "results" ? " is-active" : ""}`} data-scene="results">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="resSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--results-sky-1)" }} />
            <stop offset="45%" style={{ stopColor: "var(--results-sky-2)" }} />
            <stop offset="80%" style={{ stopColor: "var(--results-sky-3)" }} />
            <stop offset="100%" style={{ stopColor: "var(--results-sky-4)" }} />
          </linearGradient>
          <radialGradient id="resGlow" cx="50%" cy="68%" r="48%">
            <stop offset="0%" style={{ stopColor: "#f6c445", stopOpacity: "0.24" }} />
            <stop offset="100%" style={{ stopColor: "#f6c445", stopOpacity: "0" }} />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#resSky)" />
        <rect width="1440" height="900" fill="url(#resGlow)" />

        {/* Starfield */}
        <g fill="#fff8de">
          <circle className="twinkle-a" cx="540" cy="96" r="2.2" />
          <circle className="twinkle-b" cx="602" cy="180" r="1.5" />
          <circle className="twinkle-a" cx="660" cy="70" r="2.4" />
          <circle className="twinkle-b" cx="725" cy="145" r="1.8" />
          <circle className="twinkle-a" cx="792" cy="84" r="1.6" />
          <circle className="twinkle-b" cx="878" cy="128" r="2.3" />
          <circle className="twinkle-a" cx="920" cy="225" r="1.7" />
          <circle className="twinkle-b" cx="568" cy="272" r="1.4" />
          <circle className="twinkle-a" cx="310" cy="140" r="2.1" />
          <circle className="twinkle-b" cx="420" cy="225" r="1.7" />
          <circle className="twinkle-a" cx="210" cy="285" r="1.8" />
          <circle className="twinkle-b" cx="1090" cy="160" r="2.1" />
          <circle className="twinkle-a" cx="1220" cy="110" r="2" />
          <circle className="twinkle-b" cx="1320" cy="240" r="1.9" />
          <circle className="twinkle-a" cx="1140" cy="310" r="1.5" />
        </g>

        {/* Serene Crescent Moon */}
        <g className="float-slow" transform="translate(836, 178)">
          <circle r="44" fill="var(--results-moon)" opacity="0.16" />
          <path d="M 11 -26 A 26 26 0 1 0 11 26 A 20 20 0 1 1 11 -26 Z" fill="var(--results-moon)" />
        </g>

        {/* Illuminated Gopuram Silhouette centered at x=720 */}
        <g className="layer-mid" transform="translate(720, 770)">
          <rect x="-460" y="-42" width="920" height="172" fill="var(--results-gopuram)" />
          <rect x="-86" y="-88" width="172" height="50" fill="var(--results-gopuram)" />
          <path d="M -22 -42 L -22 -72 Q 0 -86 22 -72 L 22 -42 Z" fill="var(--results-light)" opacity="0.88" />
          <rect x="-78" y="-118" width="156" height="28" fill="var(--results-gopuram)" />
          <rect x="-68" y="-146" width="136" height="26" fill="var(--results-gopuram)" />
          <rect x="-58" y="-173" width="116" height="25" fill="var(--results-gopuram)" />
          <rect x="-48" y="-198" width="96" height="23" fill="var(--results-gopuram)" />
          <rect x="-38" y="-221" width="76" height="21" fill="var(--results-gopuram)" />
          <rect x="-30" y="-242" width="60" height="19" fill="var(--results-gopuram)" />
          <path d="M -34 -242 Q -34 -266 0 -268 Q 34 -266 34 -242 Z" fill="var(--results-gopuram)" />

          {/* Subtle golden festival lights tracing each tier */}
          <g fill="var(--results-light)">
            <rect x="-82" y="-120" width="164" height="3" opacity="0.72" />
            <rect x="-72" y="-148" width="144" height="3" opacity="0.72" />
            <rect x="-62" y="-175" width="124" height="2.8" opacity="0.72" />
            <rect x="-52" y="-200" width="104" height="2.6" opacity="0.72" />
            <rect x="-42" y="-223" width="84" height="2.4" opacity="0.72" />
            <rect x="-34" y="-244" width="68" height="2.2" opacity="0.72" />
            {/* Kalasam spires */}
            <path d="M -18 -268 L -16 -282 L -14 -268 Z" />
            <path d="M -2 -270 L 0 -288 L 2 -270 Z" />
            <path d="M 14 -268 L 16 -282 L 18 -268 Z" />
          </g>
        </g>

        {/* Ground plane */}
        <rect x="0" y="766" width="1440" height="134" fill="#040d14" />
      </svg>
    </div>
  
    </div>
  );
}
