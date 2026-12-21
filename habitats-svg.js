// =========================================================================
// StoryPaws v7 — Original Storybook Zoo Panoramas & Vertical Loading Bars
// Unique StoryPaws Palette: Warm Cream #FFF9F0, Apricot #FFF3E2,
// Coral #FF6B4A, Gold #F5B700, Emerald #10B981, Sky #2596BE, Navy #13294B.
// Zero circular wheels, zero globe — 100% original Zoo Habitat Explorer.
// Instant-loading pure vector SVGs (0 KB external image lag!).
// =========================================================================
(function () {
  var meta = {
    1: { key: "tiger", habitat: "Bengal Jungle", zone: "Jungle Trail", subtitle: "Sunlit bamboo & golden grass", accent: "#FF6B4A" },
    2: { key: "elephant", habitat: "Savannah Waterhole", zone: "Savannah Plains", subtitle: "Acacia plains & shimmering pool", accent: "#2596BE" },
    3: { key: "monkey", habitat: "Rainforest Canopy", zone: "Canopy Walk", subtitle: "Emerald vines & misty treetops", accent: "#10B981" },
    4: { key: "peacock", habitat: "Monsoon Courtyard", zone: "Courtyard Gardens", subtitle: "Lotus pond & golden arches", accent: "#F5B700" },
    5: { key: "panda", habitat: "Misty Bamboo Valley", zone: "Bamboo Valley", subtitle: "Jade hills & stone lanterns", accent: "#059669" },
    6: { key: "dragon", habitat: "Starry Cloud Peaks", zone: "Cloud Sanctuary", subtitle: "Lantern glow above the clouds", accent: "#E85535" }
  };

  function sparkles(points) {
    return points.map(function (pt, i) {
      var d = (i * 0.45).toFixed(2);
      return '<g class="sp-sparkle" style="animation-delay:' + d + 's;" transform="translate(' + pt[0] + ' ' + pt[1] + ') scale(' + pt[2] + ')">' +
        '<path d="M0-10 L2.6-2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6-2.6 Z" fill="#FFF7DB" opacity="0.88"/>' +
      '</g>';
    }).join("");
  }

  var scenes = {
    // Habitat 1: Bengal Jungle (Sunlit emerald foliage, golden sunbeams, stream & stepping stones)
    tiger: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="tgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87D9F7"/><stop offset="55%" stop-color="#DCF5E8"/><stop offset="100%" stop-color="#FFF2CC"/></linearGradient>' +
        '<radialGradient id="tgSun" cx="76%" cy="24%" r="28%"><stop offset="0%" stop-color="#FFF7D6" stop-opacity="0.95"/><stop offset="55%" stop-color="#FFD166" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD166" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="tgWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6DD5FA"/><stop offset="100%" stop-color="#1E88B5"/></linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#tgSky)"/>' +
      '<rect width="1200" height="750" fill="url(#tgSun)"/>' +
      '<path d="M0 440 Q280 350 560 430 T1200 390 V750 H0 Z" fill="#A5D8B3"/>' +
      '<path d="M0 490 Q320 420 680 485 T1200 450 V750 H0 Z" fill="#5CB878"/>' +
      '<g opacity="0.22" fill="#FFF7DB"><polygon points="860,0 1010,0 640,750 470,750"/><polygon points="690,0 770,0 320,750 220,750"/></g>' +
      '<path d="M-20 610 Q280 545 580 595 T1220 555 V750 H-20 Z" fill="#F6C86E"/>' +
      '<path d="M220 605 Q580 565 920 620 L1080 750 H100 Z" fill="url(#tgWater)"/>' +
      '<ellipse cx="520" cy="655" rx="44" ry="12" fill="#FFF9F0" opacity="0.5"/>' +
      '<ellipse cx="660" cy="680" rx="58" ry="13" fill="#FFF9F0" opacity="0.45"/>' +
      '<g fill="#1D7A4D"><rect x="65" y="130" width="22" height="540" rx="10"/><rect x="112" y="175" width="18" height="495" rx="9"/><rect x="1080" y="120" width="24" height="550" rx="12"/><rect x="1128" y="190" width="16" height="480" rx="8"/></g>' +
      '<g fill="#2F9E66"><ellipse cx="95" cy="145" rx="115" ry="52" transform="rotate(-14 95 145)"/><ellipse cx="145" cy="240" rx="95" ry="38" transform="rotate(10 145 240)"/><ellipse cx="1095" cy="140" rx="125" ry="55" transform="rotate(15 1095 140)"/><ellipse cx="1050" cy="260" rx="98" ry="36" transform="rotate(-12 1050 260)"/></g>' +
      '<g fill="#0F5A38"><path d="M0 750 L0 560 Q50 515 95 570 Q135 510 190 590 Q245 550 275 750 Z"/><path d="M920 750 Q960 555 1020 585 Q1075 505 1135 570 Q1175 530 1200 570 V750 Z"/></g>' +
      '<g stroke="#E07A2E" stroke-width="5" stroke-linecap="round" fill="none"><path d="M260 660 Q250 615 275 575"/><path d="M280 665 Q295 620 315 588"/><path d="M910 660 Q925 608 905 568"/><path d="M935 668 Q955 618 972 582"/></g>' +
      '<circle cx="155" cy="610" r="10" fill="#FF6B4A"/><circle cx="195" cy="635" r="8" fill="#F5B700"/><circle cx="1030" cy="625" r="10" fill="#FF6B4A"/>' +
      sparkles([[260, 210, 0.9], [935, 195, 1.05], [440, 490, 0.75], [810, 520, 0.85]]) +
    '</svg>',

    // Habitat 2: Savannah Waterhole (Warm golden dusk, acacia silhouettes, cliffs & reflective pool)
    elephant: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="elSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4AAEE0"/><stop offset="52%" stop-color="#B8E7FA"/><stop offset="100%" stop-color="#FFF0C2"/></linearGradient>' +
        '<linearGradient id="elPool" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6AC9F2"/><stop offset="100%" stop-color="#1E6DA8"/></linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#elSky)"/>' +
      '<circle cx="885" cy="240" r="68" fill="#FFF3B0" opacity="0.92"/>' +
      '<path d="M-20 430 L130 275 L255 310 L355 435 Z" fill="#C2A388"/>' +
      '<path d="M55 430 L165 295 L235 320 L315 430 Z" fill="#9E7E63"/>' +
      '<path d="M0 440 Q320 400 660 445 T1200 405 V750 H0 Z" fill="#EBD08A"/>' +
      '<path d="M0 505 Q410 465 810 515 T1200 485 V750 H0 Z" fill="#D9B25F"/>' +
      '<g transform="translate(860 325)"><rect x="44" y="50" width="14" height="105" rx="6" fill="#6F4E37"/><path d="M51 80 Q28 58 10 52 M51 74 Q78 52 104 48" stroke="#6F4E37" stroke-width="6" fill="none"/><ellipse cx="51" cy="40" rx="108" ry="20" fill="#4E8A4E"/><ellipse cx="22" cy="48" rx="54" ry="14" fill="#3B733E"/><ellipse cx="86" cy="46" rx="56" ry="13" fill="#3B733E"/></g>' +
      '<g transform="translate(150 385)"><rect x="26" y="34" width="10" height="68" rx="4" fill="#6F4E37"/><ellipse cx="31" cy="26" rx="68" ry="14" fill="#5D9E52"/></g>' +
      '<ellipse cx="590" cy="635" rx="460" ry="96" fill="#F2D99B"/>' +
      '<ellipse cx="595" cy="645" rx="395" ry="74" fill="url(#elPool)"/>' +
      '<path d="M360 632 H540 M630 658 H820 M480 682 H690" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.45"/>' +
      '<g stroke="#2F7A41" stroke-width="6" stroke-linecap="round" fill="none"><path d="M120 675 Q110 610 132 560"/><path d="M142 678 Q155 618 175 580"/><path d="M1045 675 Q1028 605 1048 545"/><path d="M1070 678 Q1090 615 1110 572"/><path d="M1092 678 Q1115 628 1138 595"/></g>' +
      sparkles([[310, 200, 0.8], [975, 215, 0.9], [610, 595, 0.9], [770, 625, 0.75]]) +
    '</svg>',

    // Habitat 3: Rainforest Canopy (Deep teal & emerald layers, waterfalls, glowing vines)
    monkey: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="mkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3FB89F"/><stop offset="55%" stop-color="#AEE8CA"/><stop offset="100%" stop-color="#E6FAEE"/></linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#mkSky)"/>' +
      '<path d="M0 430 Q300 320 600 410 T1200 360 V750 H0 Z" fill="#56BA8B"/>' +
      '<path d="M540 370 Q575 490 560 660 H655 Q640 490 610 370 Z" fill="#7FE0F7" opacity="0.72"/>' +
      '<path d="M555 370 Q585 490 575 660 H600 Q600 490 582 370 Z" fill="#FFFFFF" opacity="0.45"/>' +
      '<path d="M0 510 Q280 450 610 520 T1200 480 V750 H0 Z" fill="#1F8A61"/>' +
      '<rect x="70" y="0" width="66" height="750" fill="#5B3A29"/>' +
      '<rect x="1065" y="0" width="72" height="750" fill="#4E3122"/>' +
      '<path d="M-10 155 Q310 215 620 130 T1220 175 V0 H-10 Z" fill="#146C4B"/>' +
      '<path d="M120 175 Q210 390 280 285 Q380 180 450 315" fill="none" stroke="#1E7B4F" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M1080 190 Q980 415 880 295 Q810 215 735 320" fill="none" stroke="#1E7B4F" stroke-width="9" stroke-linecap="round"/>' +
      '<ellipse cx="600" cy="685" rx="460" ry="85" fill="#136F4F"/>' +
      '<g fill="#FF6B4A"><circle cx="235" cy="545" r="14"/><circle cx="960" cy="560" r="12"/></g>' +
      '<g fill="#F5B700"><circle cx="255" cy="570" r="9"/><circle cx="935" cy="585" r="10"/></g>' +
      sparkles([[350, 230, 0.85], [840, 240, 0.9], [600, 495, 1.05], [470, 560, 0.7]]) +
    '</svg>',

    // Habitat 4: Monsoon Courtyard (Warm apricot sky, sandstone arches, emerald garden & lotus pond)
    peacock: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3E8EC4"/><stop offset="52%" stop-color="#B9E1F5"/><stop offset="100%" stop-color="#FFE3B3"/></linearGradient>' +
        '<linearGradient id="pkPond" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#48BFE3"/><stop offset="100%" stop-color="#1E6091"/></linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#pkSky)"/>' +
      '<circle cx="600" cy="285" r="88" fill="#FFF3C4" opacity="0.88"/>' +
      '<path d="M180 510 V270 Q600 100 1020 270 V510 Z" fill="#F2D19C" opacity="0.8"/>' +
      '<path d="M350 510 V310 Q600 175 850 310 V510 Z" fill="#8CD4EC" opacity="0.65"/>' +
      '<g fill="#0D9488"><ellipse cx="145" cy="480" rx="145" ry="95"/><ellipse cx="1065" cy="480" rx="150" ry="100"/></g>' +
      '<rect x="0" y="510" width="1200" height="240" fill="#E9C48A"/>' +
      '<ellipse cx="600" cy="640" rx="455" ry="86" fill="#FAF0DA"/>' +
      '<ellipse cx="600" cy="645" rx="415" ry="68" fill="url(#pkPond)"/>' +
      '<g><ellipse cx="385" cy="648" rx="42" ry="14" fill="#10B981"/><circle cx="385" cy="638" r="10" fill="#FF8FA3"/><ellipse cx="810" cy="642" rx="46" ry="15" fill="#10B981"/><circle cx="810" cy="632" r="11" fill="#FFD166"/><ellipse cx="610" cy="672" rx="34" ry="11" fill="#10B981"/><circle cx="610" cy="664" r="9" fill="#FF8FA3"/></g>' +
      '<g fill="#D97706"><circle cx="235" cy="360" r="14"/><circle cx="965" cy="360" r="14"/></g>' +
      '<g fill="#FFD166"><circle cx="235" cy="360" r="7"/><circle cx="965" cy="360" r="7"/></g>' +
      sparkles([[235, 330, 0.9], [965, 330, 0.9], [460, 620, 0.85], [720, 615, 0.8]]) +
    '</svg>',

    // Habitat 5: Misty Bamboo Valley (Jade mountains, drifting cream clouds, tall bamboo groves & bridge)
    panda: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="pdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#89D4CE"/><stop offset="58%" stop-color="#E2F7F0"/><stop offset="100%" stop-color="#FFF9EB"/></linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#pdSky)"/>' +
      '<path d="M-20 450 Q180 220 390 390 Q580 180 810 380 Q1010 210 1220 420 V750 H-20 Z" fill="#89C9B8"/>' +
      '<path d="M-20 510 Q290 370 600 470 T1220 430 V750 H-20 Z" fill="#52AD8B"/>' +
      '<ellipse cx="420" cy="405" rx="180" ry="26" fill="#FFFFFF" opacity="0.62"/>' +
      '<ellipse cx="835" cy="365" rx="205" ry="28" fill="#FFFFFF" opacity="0.58"/>' +
      '<path d="M0 595 Q600 520 1200 605 V750 H0 Z" fill="#2F855A"/>' +
      '<path d="M400 635 Q600 565 800 635 L825 660 Q600 595 375 660 Z" fill="#C28D5E" stroke="#13294B" stroke-width="3"/>' +
      '<g fill="#38A169" stroke="#1D5E3A" stroke-width="2">' +
        '<rect x="70" y="0" width="22" height="750"/><rect x="118" y="0" width="18" height="750"/><rect x="165" y="0" width="24" height="750"/>' +
        '<rect x="1015" y="0" width="24" height="750"/><rect x="1068" y="0" width="18" height="750"/><rect x="1115" y="0" width="22" height="750"/>' +
      '</g>' +
      '<g fill="#2F855A"><ellipse cx="210" cy="195" rx="58" ry="16" transform="rotate(-18 210 195)"/><ellipse cx="990" cy="215" rx="62" ry="16" transform="rotate(16 990 215)"/><ellipse cx="145" cy="310" rx="52" ry="14" transform="rotate(14 145 310)"/><ellipse cx="1055" cy="320" rx="55" ry="14" transform="rotate(-14 1055 320)"/></g>' +
      sparkles([[310, 260, 0.85], [880, 240, 0.9], [600, 520, 0.95]]) +
    '</svg>',

    // Habitat 6: Starry Cloud Peaks (Deep twilight indigo sky, floating clouds, glowing coral-gold lanterns)
    dragon: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="drSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#13294B"/><stop offset="56%" stop-color="#1F4D7A"/><stop offset="100%" stop-color="#FF9B6A"/></linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#drSky)"/>' +
      '<circle cx="910" cy="180" r="62" fill="#FFF7DB" opacity="0.94"/>' +
      '<circle cx="932" cy="166" r="52" fill="#18385E"/>' +
      '<path d="M-20 555 L195 340 L370 505 L590 295 L815 495 L1015 330 L1220 540 V750 H-20 Z" fill="#1B3C61"/>' +
      '<path d="M-20 595 L235 415 L440 550 L685 370 L930 545 L1220 430 V750 H-20 Z" fill="#2A5480"/>' +
      '<g fill="#FFF9F0" opacity="0.9"><ellipse cx="215" cy="645" rx="220" ry="68"/><ellipse cx="520" cy="680" rx="260" ry="74"/><ellipse cx="890" cy="655" rx="250" ry="70"/><ellipse cx="1115" cy="610" rx="170" ry="58"/></g>' +
      '<g><ellipse cx="255" cy="270" rx="14" ry="18" fill="#FF6B4A"/><ellipse cx="255" cy="270" rx="7" ry="10" fill="#FFD166"/><ellipse cx="425" cy="215" rx="11" ry="14" fill="#FF8C5A"/><ellipse cx="425" cy="215" rx="5" ry="7" fill="#FFF3B0"/><ellipse cx="775" cy="235" rx="12" ry="15" fill="#FF6B4A"/><ellipse cx="775" cy="235" rx="6" ry="8" fill="#FFD166"/></g>' +
      sparkles([[140, 120, 1.0], [320, 95, 0.7], [510, 140, 1.1], [670, 90, 0.75], [820, 145, 0.65], [1055, 115, 0.95], [160, 390, 0.7], [1040, 410, 0.85]]) +
    '</svg>',

    // StoryPaws Zoo Park Panorama (dashboard.html View 1 — sunlit botanical lawns, wooden pavilions & winding footpath)
    zooPark: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="zpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#CBEFFF"/><stop offset="48%" stop-color="#EEFBF6"/><stop offset="100%" stop-color="#FFF9F0"/></linearGradient>' +
        '<linearGradient id="zpPath" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F7DFB2"/><stop offset="100%" stop-color="#E7C284"/></linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#zpSky)"/>' +
      '<g fill="#FFFFFF" opacity="0.82">' +
        '<ellipse cx="185" cy="110" rx="88" ry="26"/><ellipse cx="225" cy="94" rx="52" ry="24"/>' +
        '<ellipse cx="965" cy="95" rx="100" ry="28"/><ellipse cx="920" cy="78" rx="56" ry="24"/>' +
        '<ellipse cx="590" cy="76" rx="76" ry="20"/>' +
      '</g>' +
      '<circle cx="1075" cy="118" r="46" fill="#FFE694" opacity="0.85"/>' +
      // Rolling sunlit park hills
      '<path d="M-20 350 Q260 250 560 325 T1220 275 V750 H-20 Z" fill="#C9EBD3"/>' +
      '<path d="M-20 435 Q360 355 720 430 T1220 385 V750 H-20 Z" fill="#9EDBB4"/>' +
      // Distant wooden storybook zoo pavilions
      '<g fill="#C98A54" opacity="0.72">' +
        '<rect x="148" y="292" width="66" height="36" rx="4"/><polygon points="136,294 181,264 226,294" fill="#E87A5D"/>' +
        '<rect x="975" y="274" width="76" height="40" rx="4"/><polygon points="962,276 1013,242 1064,276" fill="#2596BE"/>' +
      '</g>' +
      // Sunlit sandy footpath winding through the zoo
      '<path d="M-30 580 Q240 500 500 570 T1060 510 Q1140 495 1230 520 V615 Q1110 585 980 615 T440 660 Q210 605 -30 670 Z" fill="url(#zpPath)" opacity="0.9"/>' +
      '<g fill="#FFFFFF" opacity="0.45"><ellipse cx="260" cy="595" rx="18" ry="6"/><ellipse cx="470" cy="610" rx="22" ry="7"/><ellipse cx="760" cy="592" rx="20" ry="6"/><ellipse cx="995" cy="555" rx="18" ry="6"/></g>' +
      // Park meadow foreground & rounded botanical trees
      '<path d="M-20 675 Q300 620 640 675 T1220 650 V760 H-20 Z" fill="#77C995"/>' +
      '<g><rect x="52" y="555" width="14" height="58" rx="6" fill="#7C5333"/><circle cx="59" cy="534" r="36" fill="#2E9D67"/><circle cx="80" cy="548" r="22" fill="#46B87E"/></g>' +
      '<g><rect x="1126" y="520" width="16" height="66" rx="6" fill="#7C5333"/><circle cx="1134" cy="496" r="40" fill="#288E5E"/><circle cx="1108" cy="512" r="24" fill="#41B47A"/></g>' +
      '<circle cx="165" cy="692" r="7" fill="#FF6B4A"/><circle cx="192" cy="704" r="5" fill="#F5B700"/><circle cx="1025" cy="686" r="7" fill="#FF6B4A"/><circle cx="1055" cy="700" r="6" fill="#F5B700"/>' +
      sparkles([[285, 165, 0.75], [855, 175, 0.8], [600, 145, 0.65]]) +
    '</svg>',

    // Sunlit Storybook Zoo Gate (login.html — warm morning archway, bunting flags & welcoming gardens)
    zooGate: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="zgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87D9F7"/><stop offset="52%" stop-color="#E3F7FD"/><stop offset="100%" stop-color="#FFF3D6"/></linearGradient>' +
        '<radialGradient id="zgGlow" cx="26%" cy="32%" r="45%"><stop offset="0%" stop-color="#FFF8DC" stop-opacity="0.9"/><stop offset="100%" stop-color="#FFD166" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#zgSky)"/>' +
      '<rect width="1200" height="750" fill="url(#zgGlow)"/>' +
      '<g fill="#FFFFFF" opacity="0.86"><ellipse cx="220" cy="118" rx="95" ry="28"/><ellipse cx="940" cy="135" rx="110" ry="30"/><ellipse cx="640" cy="90" rx="75" ry="22"/></g>' +
      // Rolling zoo gardens
      '<path d="M-20 430 Q260 330 580 415 T1220 365 V750 H-20 Z" fill="#A9E0BE"/>' +
      '<path d="M-20 515 Q330 435 680 510 T1220 465 V750 H-20 Z" fill="#6EC68E"/>' +
      // Storybook wooden Zoo Entrance Archway on left-center
      '<g opacity="0.88">' +
        '<rect x="112" y="290" width="34" height="310" rx="10" fill="#A3663A"/>' +
        '<rect x="448" y="290" width="34" height="310" rx="10" fill="#A3663A"/>' +
        '<path d="M90 315 Q297 165 504 315" fill="none" stroke="#8C522B" stroke-width="32" stroke-linecap="round"/>' +
        '<path d="M104 310 Q297 180 490 310" fill="none" stroke="#FFF9F0" stroke-width="6" stroke-dasharray="14 14" stroke-linecap="round"/>' +
        // Colorful StoryPaws pennant bunting
        '<path d="M144 312 Q297 368 450 312" fill="none" stroke="#13294B" stroke-width="3"/>' +
        '<polygon points="175,322 203,328 186,356" fill="#FF6B4A"/>' +
        '<polygon points="222,334 250,338 235,368" fill="#F5B700"/>' +
        '<polygon points="274,340 302,340 288,370" fill="#10B981"/>' +
        '<polygon points="328,337 356,333 344,365" fill="#2596BE"/>' +
        '<polygon points="382,328 410,321 399,353" fill="#FF6B4A"/>' +
        // Top sign plaque
        '<rect x="214" y="218" width="166" height="44" rx="22" fill="#FFF9F0" stroke="#8C522B" stroke-width="5"/>' +
        '<text x="297" y="246" text-anchor="middle" font-family="Trebuchet MS,sans-serif" font-size="18" font-weight="800" fill="#13294B">STORYPAWS ZOO</text>' +
      '</g>' +
      // Entry cobblestone path
      '<path d="M180 750 Q255 620 285 520 L330 520 Q360 620 435 750 Z" fill="#F5DCAB"/>' +
      '<g fill="#2E9D67"><ellipse cx="72" cy="595" rx="95" ry="62"/><ellipse cx="520" cy="615" rx="90" ry="52"/><ellipse cx="1110" cy="605" rx="145" ry="75"/></g>' +
      '<g fill="#1D7A4D"><ellipse cx="115" cy="655" rx="85" ry="52"/><ellipse cx="1055" cy="675" rx="125" ry="62"/></g>' +
      '<circle cx="156" cy="585" r="8" fill="#FF6B4A"/><circle cx="188" cy="612" r="7" fill="#F5B700"/><circle cx="485" cy="590" r="8" fill="#FF6B4A"/><circle cx="540" cy="610" r="6" fill="#FFD166"/>' +
      sparkles([[175, 195, 0.85], [440, 175, 0.9], [810, 210, 0.75], [1045, 250, 0.8]]) +
    '</svg>'
  };

  // Pure StoryPaws Vertical Loading Bar (fills bottom-to-top with horizontal segment ticks)
  function renderVerticalBar(pct, segments, color, height, ariaLabel) {
    var clamped = Math.max(0, Math.min(100, Math.round(pct || 0)));
    var segs = Math.max(1, segments || 5);
    var h = height || 68;
    var fillColor = color || "#10B981";
    var ticks = "";
    for (var i = 1; i < segs; i++) {
      ticks += "<span></span>";
    }
    var safeLabel = String(ariaLabel || "Progress").replace(/"/g, "&quot;");

    return '<div class="vbar" role="progressbar" aria-valuenow="' + clamped + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + safeLabel + '">' +
      '<div class="vbar-track" style="height:' + h + 'px;">' +
        '<div class="vbar-fill" style="height:' + clamped + '%;background:' + fillColor + ';"></div>' +
        '<div class="vbar-ticks" aria-hidden="true">' + ticks + '</div>' +
      '</div>' +
    '</div>';
  }

  window.STORYPAWS_HABITATS = {
    meta: meta,
    scenes: scenes,
    renderVerticalBar: renderVerticalBar
  };
})();