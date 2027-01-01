"use strict";
// Black side profiles for the 1941 German division. Each entry supplies
// a viewBox width, height and inline artwork for the chart's own symbol.
// Weapon references: TM-E 30-451, ch. VII, parts I and II.
// https://www.ibiblio.org/hyperwar/Germany/HB/HB-7.html
(() => {
  const path = d => `<path d="${d}"/>`;
  const cutout = d => `<path fill-rule="evenodd" d="${d}"/>`;
  const line = (d,w) => `<path d="${d}" fill="none" stroke="#000" stroke-width="${w}"/>`;
  const disc = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const ring = (x,y,r,w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#000" stroke-width="${w}"/>`;
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join("");
  const wheel = (x,y,r,spokes=8,rim=5) =>
    `<g transform="translate(${x} ${y})">` + ring(0,0,r-rim/2,rim) + disc(0,0,r*.23) +
    repeat(spokes/2,i=>`<g transform="rotate(${i*360/spokes})">` +
      line(`M0 ${rim/2-r}V${r-rim/2}`,spokes>10?2.3:3.5) + "</g>") + "</g>";
  const shape = (width,height,...parts) =>
    [width,height,`<g fill="#000">${parts.join("")}</g>`];

  // MG 34 on a Lafette tripod. The cradle, sight and low splayed legs
  // distinguish it from the squad's bipod-mounted weapon.
  const hmg = shape(174,89,
    path("M2 26 29 19 34 13H44V9H56V13H71V16H131V14H136V17H147V12H150V17H159L166 14H172V23H166L159 21H135V24H130V21H71V26H61V32H55L51 26H45L42 36H35L36 26H27L10 33H2Z"),
    path("M25 6H37V10H33V19H28V10H25ZM42 31H92L103 21H108L99 37H84V45H66V39H47Z"),
    line("M47 36 74 48 103 33M72 45 27 83H17M78 44 57 83H48M86 41 139 83H150",5),
    line("M46 67 71 58 117 66M69 48H90",3));
  // The 8 cm mortar has a separate baseplate and forward bipod.
  const heavyMortar = shape(113,122,
    path("M8 110H19L70 7 69 5 72 1 88 9 86 14 83 14 36 110H49L53 116V120H3V114ZM40 43H48V47H40Z"),
    line("M54 53 90 62M63 48 77 55M81 59 67 117H59M82 59 105 117H112",5),
    line("M72 96H97M78 72H93M88 68V50H99M42 45V34H53M47 45H58",3),
    disc(81,58,6));

  // 3.7 cm PaK 36. Thin tube, low sloping shield and tubular split trails.
  const at = shape(253,86,
    path("M94 28H107V23H122V26H162V28L251 26V31L162 33V36H134V41H111V37H94ZM118 3H123L142 43V68H135L131 45Z"),
    path("M94 40H126V55H96L73 64 71 58ZM3 74H11L17 70H27V80H15L13 84H4ZM38 77H54V84H38Z"),
    line("M18 75 111 50M45 80 117 51",6),
    ring(117,60,19,10),disc(117,60,12));
  // 10.5 cm leFH 18. Shielded carriage and the early plain muzzle.
  const gun = shape(273,110,
    path("M85 55 105 40 140 40 154 57 144 75H119L92 70 37 96H20L52 77ZM2 92H28V104H17L15 108H8Z"),
    path("M83 45 80 30 94 27 96 23 119 21 126 26 177 17 179 26 131 37 127 48H110L105 42ZM129 7H136L151 47V79H143L138 50Z"),
    path("M114 29 178 15 270 2 272 12 182 26 151 37 113 41Z"),
    line("M54 82 91 75 119 62M159 33 192 27M71 54H103",4),
    wheel(124,79,29,6,6));
  // 15 cm sFH 18. Longer, unshielded carriage with a large breech.
  const heavyGun = shape(324,124,
    path("M2 109H18L46 96 81 81 114 61 153 53 166 83H126L44 108 27 116 23 122H8Z"),
    path("M81 55 78 40 93 36 100 32 131 28 142 31 213 17 217 33 154 47 141 58 103 64 95 57Z"),
    path("M160 32 249 13 319 1 322 14 246 28 201 40 158 45Z"),
    path("M111 46 114 32 137 28 141 37 167 36 178 51 167 75 138 80 124 63Z"),
    line("M112 56 201 38M85 90 145 74M71 49H83M148 34V26L193 17V24",4),
    wheel(153,89,33,8,6));
  // Infantry guns use compact box trails and short, distinctly wider tubes.
  const infGun = shape(156,91,
    path("M3 75H14L48 58 68 43 101 37 116 58 98 67 70 66 23 82 17 89H6Z"),
    path("M68 30 78 25 88 26 89 22 121 19 124 33 90 39 86 46 73 45ZM97 4H105L118 36V69H112L108 39Z"),
    path("M103 24 152 19 154 31 107 37Z"),
    line("M81 28V13H72M65 44 87 40",4),
    wheel(102,63,26,12,4));
  const heavyInfGun = shape(202,111,
    path("M2 93H12L57 68 76 47 104 44 132 54 126 78 87 80 20 101 16 109H5Z"),
    path("M64 39 70 32 89 26 111 21 118 37 97 52 77 55 71 48ZM114 6 123 4 136 47V87H129L123 50Z"),
    path("M88 29 192 1 200 23 118 49 109 55H92ZM136 42 159 36 162 48 139 54Z"),
    line("M96 55 157 38M91 34 85 19H72M42 89 97 77",5),
    wheel(112,77,32,12,6));
  // A single light antiaircraft gun on its ground mount.
  const aa = shape(172,106,
    path("M5 90H27L49 78H93L129 91H148V97H133V103H122V97H52V104H41V97H20V103H9V97H5Z"),
    path("M38 78V68H52L59 47 77 38 94 61 88 74H104V83H48ZM19 54H24L28 64H43V70H22Z"),
    path("M35 54 70 30 80 31 98 24 102 31 77 47 74 56 53 64 47 59 39 61Z"),
    path("M86 34 151 7 153 4 165 1 169 8 157 14 153 12 92 40Z"),
    line("M31 68 41 83M63 45 48 22H36M86 13 103 64",4),ring(40,21,7,3));

  // Representative soft-skin vehicles, with space around the tires.
  const car = shape(182,80,
    path("M5 32 15 27H35L43 31H103L107 26H133L144 30 170 36 173 50H180V58H164Q160 34 140 36 123 37 119 60H61Q57 35 37 36 17 36 14 57H2V48H8Z"),
    path("M28 28 25 14H34L41 29ZM70 34 66 16H74L81 34ZM105 30 100 2H105L111 29ZM121 25 125 20H145L155 27 148 30Z"),
    line("M56 59H120M90 32 96 20M90 16 102 23",4),
    disc(37,59,19),disc(141,59,19),disc(166,34,5));
  const cab = cutout("M146 71V23Q147 16 154 16H188L196 42 227 45 235 50 237 73H244V81H229Q225 57 204 57 181 57 178 82H152V77H134V72ZM155 24V43H174V24ZM179 24V43H190L184 24Z");
  const chassis = path("M5 67H164V78H142V87H91V80H81Q76 57 54 57 31 57 26 80H8V75H2V71H5ZM151 82H178V87H151Z") +
    disc(54,82,23) + disc(204,82,23) + disc(232,51,6);
  const truck = shape(246,107,cab,chassis,
    path("M7 64V13L14 4 28 2H125L139 6 142 12V65H99V69H84V65H20V69H7Z"));
  const ambulance = shape(246,107,cab,chassis,
    cutout("M6 65V9Q6 2 14 2H134Q142 2 142 9V65ZM67 13V26H54V40H67V53H81V40H94V26H81V13ZM117 13V30H133V13ZM14 13V30H30V13Z"),
    line("M6 63H140",4));
  const motorcycle = shape(149,86,
    ring(27,61,19,8),ring(123,61,19,8),disc(27,61,5),disc(123,61,5),
    line("M27 61 51 33 67 63H27M61 63 96 34M123 61 98 12 87 6H81M118 60 99 25M18 70H80",5),
    path("M4 37H32V58H4ZM33 21H54L58 27 51 32H35ZM58 26 72 19H92L99 30 91 37H62ZM48 48H64L68 38H80L86 50 79 68H64L54 60H48ZM108 14H120V27H108Z"),
    line("M5 32H48M97 51Q112 23 142 40",4),disc(66,54,11),disc(106,22,8));
  // Light four-wheel armored reconnaissance car, with a faceted turret.
  const armoredCar = shape(215,107,
    path("M3 54 16 35 60 33 69 24H139L152 40 191 50 211 60 197 80H187Q182 52 159 52 134 52 129 80H80Q75 52 50 52 26 52 21 79H12Z"),
    path("M77 27 72 13 80 3H121L136 16 134 30ZM130 12H147V15H190V20H145V23H130Z"),
    line("M22 53H71L80 66H128L138 53H179L191 66",5),
    disc(50,80,25),disc(159,80,25));
  const radio = shape(95,118,
    cutout("M6 50H89V113H82V116H68V113H26V116H12V113H6ZM16 60V80H53V60ZM18 93V100H37V93ZM36 44V34H58V44H63V50H31V44ZM41 39V45H53V39ZM59 70a10 10 0 1 1 20 0a10 10 0 1 1 -20 0ZM45 96a7 7 0 1 1 14 0a7 7 0 1 1 -14 0ZM65 96a7 7 0 1 1 14 0a7 7 0 1 1 -14 0Z"),
    line("M77 51V37L86 2M12 51Q1 46 5 71L10 91",4),
    disc(69,70,5),disc(52,96,3),disc(72,96,3),
    line("M21 65H48M21 70H48M21 75H48",2));
  // Pontoon bridge, half-track artillery tractor and a single-axle trailer.
  const bridge = shape(246,70,
    path("M2 34H244V42H2ZM12 44H104L89 62H29ZM142 44H234L219 62H159Z"),
    line("M6 36V6H240V36M7 6 31 35 54 6 77 35 100 6 123 35 146 6 169 35 192 6 215 35 239 6",4),
    line("M3 66H113M133 66H243",3));
  const tractor = shape(240,106,
    path("M4 63V20H43V36H135L145 29H158L164 36 216 41 221 58 230 65H238V73H222Q216 54 198 54 180 54 173 72H156L145 63Z"),
    path("M52 37 47 17H56L63 37ZM92 37 87 17H96L103 37ZM145 36 135 3H141L152 36Z"),
    line("M9 75 23 64H149L163 76 148 100H29L9 75Z",6),
    repeat(6,i=>disc(33+21*i,84,16)),disc(21,76,10),disc(150,76,10),
    disc(198,81,22),disc(222,49,5));
  const trailer = shape(180,77,
    path("M5 6H125V45H96Q90 25 68 25 44 25 39 45H5ZM2 2H129V10H2ZM2 45H38V52H2ZM97 45H127L165 51V57L97 52Z"),
    line("M119 37 158 53H172",4),ring(173,54,5,3),disc(68,51,24));

  window.DE41Kit = {
    hmg,heavyMortar,at,gun,heavyGun,infGun,heavyInfGun,aa,car,truck,
    ambulance,motorcycle,armoredCar,radio,bridge,tractor,trailer
  };
})();
