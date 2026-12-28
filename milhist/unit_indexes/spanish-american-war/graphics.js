// Transparent silhouettes for the 1898 company cards, drawn directly on the
// shared canvas so both the card and the full PNG can be opened from disk.
window.graphics1898 = (() => {
  "use strict";
  const path = d=>new Path2D(d);
  const headgear = path("M7 29 Q13 32 25 26 L29 17 Q31 7 39 9 L44 11 Q54 7 56 18 L59 26 L76 29 Q75 35 59 34 L38 33 L21 36 Q10 36 7 29Z");
  const kit = path("M22 56 Q7 53 6 65 L6 90 L13 95 L22 92 Z M14 100 L70 99 L70 108 L14 110 Z M14 111 Q5 117 10 126 Q17 132 25 123 L25 110Z M56 106 H71 V121 H56Z");
  const sleeves = path("M22 60 Q13 68 15 86 L27 104 L38 103 L77 89 L79 81 L69 81 L35 90 L32 66Z M55 63 L64 75 L68 92 L79 102 L74 109 L55 96Z");
  const rifle = path("M72 220 L75 163 L73 154 L75 143 L73 113 L67 109 L69 102 L74 101 L74 68 L77 66 L77 48 L80 47 L80 36 L83 36 L83 102 L88 102 L88 106 L83 107 L83 142 L81 162 L86 218Z");
  const shovel = path("M74 66 H80 V182 H94 V207 L78 222 L60 207 V182 H74Z M66 52 H88 V61 L80 71 H74 L66 61Z M70 56 V59 L75 65 H79 L84 59 V56Z");
  const uniform = arm=>({headgear,riderHat:"campaign",equipment:{rifle:[kit,sleeves,arm==="eng" ? shovel : rifle]}});

  const trail = path("M-154 69 L-132 66 L-54 8 L-48 -14 L4 -32 L39 -29 L32 -7 L-119 77 L-154 80Z M-150 64 H-129 V84 H-150Z");
  const tubes = {
    field:path("M-72 -55 H-33 L-31 -59 H-11 V-55 L30 -52 L36 -48 L146 -43 L147 -27 L37 -29 L33 -25 H-72Z M-80 -49 H-65 V-30 H-80Z M-7 -26 H16 V5 H-7Z M-52 -59 H-46 V-20 H-52Z"),
    siege:path("M-91 -61 H-65 L-64 -67 H-21 V-62 H28 L38 -57 H89 L94 -52 H153 V-28 H94 L90 -24 H36 L30 -19 H-92Z M-102 -55 H-83 V-23 H-102Z M-25 -22 H31 V-6 H-25Z"),
    hotchkiss:path("M-53 -48 H-3 L3 -44 H31 L34 -40 H98 V-24 H30 L26 -20 H-51Z M-63 -43 H-44 V-22 H-63Z M-20 -21 H8 L13 5 H-27Z M-59 -51 H-54 V-14 H-59Z"),
    gatling:path("M-70 -50 H6 V-17 H-60 L-70 -23Z M-33 -49 V-97 H-5 V-49Z M-40 -100 H3 V-93 H-40Z M-13 -21 H11 V8 H-13Z M-81 -33 H-65 V-27 H-81Z M-83 -36 H-77 V-8 H-83Z M-95 -13 H-78 V-6 H-95Z M5 -49 H13 V-17 H5Z M46 -48 H53 V-17 H46Z M101 -48 H109 V-17 H101Z M7 -46 H115 V-41 H7Z M7 -38 H115 V-33 H7Z M7 -30 H115 V-25 H7Z M7 -22 H115 V-18 H7Z")
  };
  const pedestal = path("M-136 74 V64 H-125 L-115 53 H-90 L-78 3 L-42 -38 H-18 L20 30 H61 L78 57 L100 60 V75Z M-89 16 L-48 -13 L-29 9 L-65 46Z M-107 43 H-81 V53 H-107Z");
  const coastTube = path("M-135 -57 H-126 V-71 H-41 L-38 -66 H-8 L-1 -61 H47 L53 -56 L155 -53 V-30 L54 -32 L49 -27 H-2 L-9 -21 H-126 V-34 H-135Z");
  function wheel(c) {
    c.save();
    c.translate(0,12);
    c.lineWidth=9;
    c.beginPath();
    c.arc(0,0,66,0,2*Math.PI);
    c.stroke();
    for (let i=0;i<7;i++) {
      c.rotate(Math.PI/7);
      c.fillRect(-2,-66,4,132);
    }
    c.beginPath();
    c.arc(0,0,13,0,2*Math.PI);
    c.fill();
    c.restore();
  }
  const silhouette = type=>(c,x,y,scale)=>{
    c.save();
    c.translate(x,y);
    c.scale(scale,scale);
    c.fillStyle=c.strokeStyle="black";
    if (type==="coast") {
      c.fill(pedestal,"evenodd");
      c.rotate(-.08);
      c.fill(coastTube);
    } else {
      if (type==="hotchkiss" || type==="gatling") c.scale(.9,.9);
      c.fill(trail);
      c.save();
      c.rotate(-.08);
      c.fill(tubes[type] || tubes.field);
      c.restore();
      wheel(c);
    }
    c.restore();
  };
  return {uniform,silhouette};
})();
