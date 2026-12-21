// =========================================================================
// StoryPaws v6 — Natural Animal Habitat Panoramas & Segmented Progress Rings
// Unique StoryPaws Palette: Deep Navy #13294B, Coral #FF6B4A, Gold #F5B700,
// Emerald #10B981, Sky #2596BE, Warm Cream #FFF9F0.
// Instant-loading pure vector SVGs (0 KB external image lag!).
// =========================================================================
(function () {
  var meta = {
    1: { key: "tiger", habitat: "Bengal Jungle", subtitle: "Sunlit bamboo & golden grass", accent: "#FF6B4A", globeX: 70, globeY: 56 },
    2: { key: "elephant", habitat: "Savannah Waterhole", subtitle: "Acacia plains & shimmering pool", accent: "#2596BE", globeX: 54, globeY: 60 },
    3: { key: "monkey", habitat: "Rainforest Canopy", subtitle: "Emerald vines & misty treetops", accent: "#10B981", globeX: 30, globeY: 64 },
    4: { key: "peacock", habitat: "Monsoon Courtyard", subtitle: "Lotus pond & golden arches", accent: "#F5B700", globeX: 66, globeY: 45 },
    5: { key: "panda", habitat: "Misty Bamboo Valley", subtitle: "Jade hills & stone lanterns", accent: "#059669", globeX: 77, globeY: 41 },
    6: { key: "dragon", habitat: "Starry Cloud Peaks", subtitle: "Lantern glow above the clouds", accent: "#E85535", globeX: 46, globeY: 36 }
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

    welcome: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="wlSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#13294B"/><stop offset="48%" stop-color="#1E527F"/><stop offset="100%" stop-color="#2596BE"/></linearGradient>' +
        '<radialGradient id="wlGlow" cx="26%" cy="72%" r="48%"><stop offset="0%" stop-color="#FFD166" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD166" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#wlSky)"/>' +
      '<rect width="1200" height="750" fill="url(#wlGlow)"/>' +
      '<path d="M-20 560 Q280 420 590 520 T1220 470 V750 H-20 Z" fill="#0F4C5C" opacity="0.72"/>' +
      '<path d="M-20 620 Q320 520 640 605 T1220 560 V750 H-20 Z" fill="#136F5A"/>' +
      '<g fill="#10B981" opacity="0.88"><ellipse cx="85" cy="700" rx="140" ry="95"/><ellipse cx="290" cy="735" rx="160" ry="85"/><ellipse cx="520" cy="740" rx="120" ry="70"/></g>' +
      '<g fill="#0A5C46"><ellipse cx="145" cy="730" rx="95" ry="60"/><ellipse cx="1115" cy="715" rx="145" ry="95"/></g>' +
      '<g fill="#FF6B4A"><circle cx="118" cy="605" r="10"/><circle cx="385" cy="645" r="8"/></g>' +
      '<g fill="#FFD166"><circle cx="178" cy="575" r="8"/><circle cx="445" cy="618" r="9"/></g>' +
      sparkles([[115, 110, 0.9], [280, 175, 0.65], [470, 95, 1.05], [640, 155, 0.7], [845, 105, 0.85], [1075, 185, 0.95], [195, 435, 1.1], [380, 490, 0.8]]) +
    '</svg>',

    globe: '<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="glSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#13294B"/><stop offset="58%" stop-color="#1D6291"/><stop offset="100%" stop-color="#38BDF8"/></linearGradient>' +
        '<linearGradient id="glOcean" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#48CAE4"/><stop offset="100%" stop-color="#0D7DA8"/></linearGradient>' +
        '<radialGradient id="glAtmo" cx="50%" cy="42%" r="60%"><stop offset="68%" stop-color="#90E0EF" stop-opacity="0"/><stop offset="86%" stop-color="#90E0EF" stop-opacity="0.38"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>' +
        '<clipPath id="earthClip"><ellipse cx="600" cy="1095" rx="940" ry="775"/></clipPath>' +
      '</defs>' +
      '<rect width="1200" height="750" fill="url(#glSky)"/>' +
      '<g fill="#FFFFFF" opacity="0.16"><ellipse cx="180" cy="215" rx="135" ry="38"/><ellipse cx="1015" cy="195" rx="150" ry="42"/><ellipse cx="445" cy="135" rx="115" ry="30"/><ellipse cx="785" cy="160" rx="125" ry="34"/></g>' +
      sparkles([[95, 95, 0.9], [235, 130, 0.65], [375, 70, 0.8], [520, 110, 0.55], [705, 80, 0.9], [895, 125, 0.7], [1075, 85, 0.95], [1140, 215, 0.6], [70, 250, 0.75]]) +
      '<ellipse cx="600" cy="1095" rx="962" ry="796" fill="url(#glAtmo)"/>' +
      '<ellipse cx="600" cy="1095" rx="940" ry="775" fill="url(#glOcean)"/>' +
      '<g clip-path="url(#earthClip)">' +
        '<path d="M120 390 Q240 340 370 395 Q420 445 360 495 Q290 520 260 565 Q230 610 290 660 Q320 715 245 735 Q165 715 155 620 Q110 560 80 485 Z" fill="#2CB67D"/>' +
        '<path d="M470 380 Q590 335 725 365 Q850 340 985 385 Q1070 435 1030 505 Q940 535 885 505 Q830 540 770 515 Q720 560 660 535 Q615 570 580 655 Q525 690 485 620 Q455 545 480 485 Q425 445 470 380 Z" fill="#2CB67D"/>' +
        '<path d="M880 570 Q960 555 1015 595 Q1030 655 960 675 Q895 660 875 615 Z" fill="#34D399"/>' +
        '<path d="M290 440 Q325 430 345 455 Q315 475 290 460 Z" fill="#52D1A0"/>' +
        '<path d="M0 710 Q600 665 1200 710 V760 H0 Z" fill="#E0F7FF" opacity="0.55"/>' +
      '</g>' +
      '<ellipse cx="600" cy="1095" rx="940" ry="775" fill="none" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="5"/>' +
    '</svg>'
  };

  function renderRing(pct, segments, color, size, centerHtml, trackColor) {
    var s = size || 84;
    var r = 41;
    var cx = 50;
    var cy = 50;
    var circ = 2 * Math.PI * r;
    var segs = Math.max(1, segments || 5);
    var gap = segs > 1 ? 6 : 0;
    var segLen = (circ - gap * segs) / segs;
    var filledCount = Math.round((Math.max(0, Math.min(100, pct)) / 100) * segs);
    var tCol = trackColor || "rgba(19,41,75,0.16)";
    var arcs = "";

    for (var i = 0; i < segs; i++) {
      var dashOffset = -i * (segLen + gap);
      var stroke = i < filledCount ? color : tCol;
      arcs += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + stroke + '" ' +
        'stroke-width="8.5" stroke-linecap="butt" stroke-dasharray="' + segLen.toFixed(2) + ' ' + circ.toFixed(2) + '" ' +
        'stroke-dashoffset="' + dashOffset.toFixed(2) + '" transform="rotate(-90 50 50)"/>';
    }

    return '<div class="sp-ring" style="width:' + s + 'px;height:' + s + 'px;">' +
      '<svg viewBox="0 0 100 100" aria-hidden="true">' + arcs + '</svg>' +
      '<div class="sp-ring-center">' + (centerHtml || "") + '</div>' +
    '</div>';
  }

  window.STORYPAWS_HABITATS = {
    meta: meta,
    scenes: scenes,
    renderRing: renderRing
  };
})();
