"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current)return;
  const {year}=index;
  const symbols=[];
  function define(id,body,w=320,h=100){
    symbols.push(`<symbol id="jp-${id}" viewBox="0 0 ${w} ${h}">${body}</symbol>`);
  }
  const art=(id,x,y,w,h=100)=>`<use href="#jp-${id}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const path=d=>`<path d="${d}"/>`;
  const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const silhouettes={
    "m81": "../cold-war/sil/81mm_Mortar.png",
    "starfighter": "sil/F-104.png",
    "phantom": "sil/F-4.png",
    "eagle": "sil/F15.png",
    "lightning": "sil/F-35.png",
    "hercules": "sil/C-130_Hercules.png",
    "m24": "sil/M24_Chaffee.png",
    "sherman": "../cold-war/sil/M4A3E8_Sherman.png",
    "m101": "../cold-war/sil/M101A1_Howitzer.png",
    "m114": "sil/M114A2_Howitzer.png",
    "mortar": "../cold-war/sil/M30_107mm_Mortar.png",
    "m120": "sil/120mm_Mortar.png",
    "rifle50": "sil/USMC_Rifleman_1950.png",
    "huey": "../cold-war/sil/UH-1H_Iroquois.png",
    "hawk": "../cold-war/sil/UH-60.png",
    "chinook": "sil/CH-47.png",
    "jeep": "../cold-war/sil/M151A2_Jeep.png",
    "cargo": "../cold-war/sil/M35A2_Cargo.png",
    "radio": "../cold-war/sil/M35A2_Radio_Shelter.png",
    "tow": "../cold-war/sil/M151A2_TOW.png",
    "m110": "sil/M110A2_Howitzer.png",
    "dozer": "../cold-war/sil/D7G_Dozer.png",
    "ambulance": "sil/Jeep_Ambulance.png",
    "soldier": "../cold-war/sil/Rifleman.png"
};
  for(const [key,file] of Object.entries(silhouettes)){
    const person=key==="rifle50"||key==="soldier",jet=["starfighter","phantom","eagle","lightning"].includes(key);
    const w=person?54:jet?148:key==="m81"||key==="mortar"||key==="m120"?100:265;
    const image=jet?`<image href="${file}" width="100" height="148" transform="translate(0 100) rotate(-90)"/>`:
      `<image href="${file}" width="${w}" height="100"/>`;
    define(key,image,w);
  }
  for(const n of [3,4,5,6,9,10]){
    define("team"+n,row(n,i=>art(year<1965?"rifle50":"soldier",i*56,0,54,100)),56*n);
  }
  // Side elevations. A common running gear drawing ties the tracked profiles together.
  const wheels=(count,x,y,step,r)=>row(count,i=>circle(x+i*step,y,r));
  const tracks=path("M12 60H230L211 94H34Z")+wheels(6,45,81,30,17);
  const hull=path("M6 44H177L233 56L216 72H14Z")+tracks;
  define("type61",hull+path("M45 46L53 26 93 17H126L150 29V45H45M83 21V10H109V21M115 24H289V31H115M281 21H304V34H281M86 13V4H131V8H97V13"));
  define("type74",hull+path("M45 47Q42 21 88 19H134L166 35 150 49H45M76 21V11H105V21M133 28H313V35H133M205 25H245V38H205M81 15V5H125V9H90V15"));
  define("type90",hull+path("M20 48V24H59V15H145L178 34 151 48M81 20V10H108V21M95 11V4H141V9H104M151 24H319V31H151M208 21H243V34H208"));
  define("type10",path("M12 49H196L231 61 215 73H21M18 46V22L65 19V10H135L180 31 157 51H20M138 27H317V34H138M203 24H236V37H203M75 14V3H97V17M119 15V5H157V9H131V16M11 62H231L201 92H38Z")+wheels(5,47,80,36,18));
  define("spgun",hull+path("M14 45V13H104L126 35 110 50H14M53 14V5H77V16M106 18L298 2 300 10 105 26M282 2L311 0 312 12 284 14"));
  const eight=wheels(4,37,77,53,21);
  define("mcv",eight+path("M3 38H169L232 55 220 72H20L5 61ZM39 40V14H125L159 30 130 40M114 22H317V29H114M207 19H239V32H207M78 18V4H91V17M78 5H119V9H78"));
  define("apc",tracks+path("M5 62V20H176L213 38 233 60 207 75H14M92 26V12H128V25M109 15V4H154V8H119V16"),240);
  define("aav",path("M4 64V21H163L216 36 249 28 226 79H31ZM40 26V10H81V26M130 24V8H164L183 23M153 10H207V14H153")+wheels(6,44,80,31,17),250);
  define("ifv",tracks+path("M7 63V30H163L231 57 212 73H14M47 32L66 10H142L169 32H47M139 16H264V22H139M72 13V2H93V13"),268);
  define("wheeled",eight+path("M3 66V24H155L184 50 232 54 215 75H18M57 24V14H91V24M70 19V5H117V9H78V19"),236);
  define("light",wheels(2,37,78,118,20)+path("M6 70V33L39 18H109L137 47 186 54V81H174L164 60H146L134 81H58L48 60H24L12 81H2ZM56 22V7H94V22M71 9V1H126V6H79"),190);
  define("ambulance2",wheels(2,40,78,127,20)+`<path fill-rule="evenodd" d="M4 72V4H118V22H162L181 51 201 55V79H187L177 60H155L146 79H62L51 60H30L19 79H3ZM52 13V27H37V41H52V55H67V41H82V27H67V13Z"/>`,208);
  const truck=wheels(3,40,81,69,17)+path("M8 65H143V35H189L209 64V81H7Z");
  define("launcher",truck+path("M21 66 3 23 120 1 135 48M50 67V47H112V67"),216);
  define("flak",wheels(2,52,82,45,16)+path("M11 78H143V85H11M38 71V44H94L114 71M88 46 150 0 156 7 93 53M65 49 130 3 134 9 78 50"),160);
  define("bell",path("M2 18H262V21H2M145 20V44H139V20M16 56H99V60H16M17 58 4 38H14L31 56M110 37H174L192 58 170 65H110ZM148 75V91H129V73H133V87H144V75M114 91H192V95H114")+circle(193,54,29),266);
  define("cobra",path("M12 15H301V18H12M153 18V48H146V18M10 44 2 24H12L28 44H95L109 34H153L178 44H201L228 59H257L290 76H181L119 62 13 53M159 70V89H165V70M211 74V89H216V74M124 88H253V93H124M241 80H295V84H241"));
  define("osprey",path("M36 36 14 7H27L60 35H95L121 45H213L234 54 246 69 228 79H110L71 58 22 52 5 40H39M128 53V18L135 10H151L158 19V53M141 16V4H146V16M48 3H238V6H48M113 74H195V86H113M130 78V93H135V78M208 76V93H213V76")+circle(133,92,6)+circle(211,92,6),252);
  define("drone",path("M4 58 54 43 47 7H57L92 42H214L276 55 215 65H99L60 87H47L55 63Z"),280);
  // Air cards pair aircraft family profiles with the model names in the roster.
  define("sabre",path("M3 65 25 49 18 5H35L58 36H124L196 43Q235 17 258 46L308 53V77L224 85H141L83 97H68L103 75Z"));
  define("f1",path("M4 60 34 47 31 8H47L99 44H168L230 38Q250 22 271 44L319 57 265 67 122 73 64 92H52L80 68Z"));
  define("f2",path("M4 58 41 43V5H61L105 42H187L221 36Q242 13 267 40L318 54 255 62 225 83H173L157 68 72 67 28 83H14L43 61Z"));
  define("trainer",path("M5 58H27L15 4H40L82 35H195Q220 12 260 48L307 63 299 74 145 79 81 95H64L89 73Z"));
  define("transport",path("M13 4H114V12H86L65 52H231Q265 53 262 75L254 84H113L34 62 29 14H13M134 51 105 12H125L166 50M135 43H177V64H135"),268);
  const plane=path("M3 54 14 41 7 4H26L64 36H254Q288 37 309 54L280 64H105L41 57M152 46 86 9H111L195 45M172 62 90 90H121L202 61M180 72H226V95H180");
  define("tanker",plane);
  define("texan",path("M4 49H18V17Q32 9 48 46L104 40Q136 11 167 41H216V78H129L47 65 22 59H4M227 5H231V95H227M213 57H237V64H213"),240);
  define("mu2",path("M3 46 21 41 6 5H24L59 34 160 34 191 44 203 57 186 66 106 70 25 56M157 46 80 20H63L108 46M91 41H159V54H91M162 8H166V94H162"),216);
  define("u125",path("M9 8H72V13H44L72 47H178Q210 48 217 63L257 74Q227 88 95 77L49 63H27V43H39ZM159 69 63 91H96L184 69"),265);
  define("h19",path("M3 8H274V11H3M148 11V37H144V11M10 41V14L24 34 142 41V29H181L199 52 219 63V83H135L118 57M143 82V96H147V82M196 82V96H200V82")+circle(146,94,6)+circle(198,94,6),280);
  define("sh60",art("hawk",0,0,300,95)+path("M251 64H269L266 74H255Z"),300);
  const radar='<ellipse cx="147" cy="15" rx="68" ry="10"/>';
  define("hawkeye",path("M8 19H27L44 47H188L228 66 213 79H94L29 60H11V25M120 48V17H127V48M173 48V17H179V48M61 40H183V59H61M189 26H193V94H189")+radar,235);
  const maritime=path("M0 55 48 49 33 5H51L92 41H257Q297 42 313 62L302 71H157L66 61 0 59M125 63 195 54 89 91H70ZM123 60H223V76H123");
  define("p3",maritime+path("M206 16H209V98H206M223 19H226V98H223"));
  define("p1",maritime+path("M152 64H188V86H152M209 64H245V86H209"));
  define("awacs",plane+path("M125 50V18H134V50M171 50V18H180V50")+radar);
  define("turboprop",plane+path("M206 26V100H209V26"));
  define("dakota",path("M4 55V6Q22 -3 37 45H184Q212 46 224 68Q202 85 105 78L27 60M112 66 40 94H67L146 70M141 68H180V88H141M180 37H183V97H180"),232);
  // Ship silhouettes indicate role and general proportions rather than individual hull fittings.
  const deck=path("M3 62H230L317 53 291 92H29Z");
  const mast=path("M126 57 136 7H140L143 57M119 23H157V26H119M129 15H148V18H129");
  const gun=path("M252 63V50H273L282 61M264 52L306 43V46L264 55");
  define("destroyer",deck+mast+gun+path("M42 64V44H82V26H102L109 44H149V34H184V22H207V54H241V65M178 24V12H181V24"));
  define("frigate",deck+mast+gun+path("M56 64V48H96V31H114L120 42H179V30H204V49H218L229 64"));
  define("patrol",path("M1 58H199L298 36 263 91H24M56 60V43H107V20H151L174 41H202V61M120 28V3H124V28M87 16H148V19H87"));
  define("minesweeper",path("M6 63 237 50 213 93H30M36 66 44 39H76V57H85V31H129V20H166V62M18 64V39L55 21 59 24 23 43V64M102 39V3H106V39M83 10H128V14H83"),240);
  define("sub",path("M8 59 25 52V31H29L44 52Q68 39 131 42V16H174L184 41Q301 38 313 64Q305 94 187 90L54 76 28 71V91H24V71L8 66Z M138 22V4H142V22M150 22V6H154V22"));
  define("carrier",path("M2 54H319L305 68 296 69 288 90H31L9 71M139 56V32H165V18H205V33H223V54M171 19V2H175V19M153 11H196V14H153M204 36V5H208V36"));
  define("auxiliary",deck+path("M31 65V42H46V22H104V48H115V65M45 25V9H52V25M123 61V17H128V30L188 52V56L128 35V62M205 64V15H210V29L262 46V50L210 34V64"));
  define("landing",deck+path("M7 64V47H71V28H110V39H124V18H150V49H270V65M93 34V4H97V34M77 18H116V21H77"));
  document.getElementById("profiles").innerHTML=symbols.join("");
  index.art=art;
})();
