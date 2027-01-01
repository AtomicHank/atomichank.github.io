"use strict";
(()=>{
const index=window.FormationIndex;
if(!index?.current)return;
// Adapted from the site’s 1941 personnel and road train templates.
const seq=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('');
const defs=[];
const dims={};
function shape(id,w,h,content){
 dims[id]=[w,h];defs.push(`<symbol id="uk-${id}" viewBox="0 0 ${w} ${h}">${content}</symbol>`);
}
function art(id,x,y,w,h=w*dims[id][1]/dims[id][0],extra=''){
 return `<use href="#uk-${id}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
}
const g=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const blk=d=>`<path d="${d}"/>`;
const line=(d,width,color="black")=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const face=blk("M19 13H36L35 18 38 21 35 22 34 26 29 26 29 31 19 30 21 22Z");
// Service dress, broad-brimmed steel helmet and modern infantry.
const cap=blk(index.year<1916?"M14 15 13 9 18 5 37 6 37 12 44 15 43 17 28 15Z":"M8 17 8 15 15 13Q16 3 26 3Q37 3 38 13L45 15V17Z");
const legs=blk("M12 68 39 68 40 82 39 90 41 94 39 97 41 101 40 105 42 121 49 126 49 130 32 130 31 121 28 107 27 99 25 96 25 85 21 101 22 104 18 122 20 127 19 130 2 130 2 126 9 121 10 103 9 100 12 94 10 91 12 86 10 81Z");
const torso=blk("M18 27 29 26 36 30 39 35 36 50 37 55 40 56 40 65 38 65 42 77 29 80 25 76 23 80 7 78 11 65 8 64 8 55 12 53 9 33Z");
const pack=blk("M11 32 6 32 4 40 1 41 3 56 8 57 5 63 6 73 13 75 14 66 18 64 12 52Z");
const arms=blk("M12 31Q7 33 8 45L11 53 12 57 23 56 34 46 30 39 19 44 18 36ZM34 32 41 41 39 45 42 47 39 57 35 59 32 54Z");
const rifle=blk("M7 69 11 59 19 55 20 52 29 39 33 39 38 31 38 27 41 25 43 26 51 10 53 10 55 3 57 3 56 10 58 11 56 13 54 13 46 28 46 31 43 35 40 35 32 48 28 53 23 59 25 61 22 64 19 62 16 66 13 73Z");
shape("rifle",60,132,legs+pack+torso+cap+face+arms+rifle);
shape("crew",60,132,legs+torso+cap+face+blk("M10 32Q4 35 6 50L5 60 6 70 11 70 13 55 15 46ZM35 30Q41 32 42 49L45 57 44 65 40 68 36 61 35 45Z"));
shape("officer",60,132,legs+torso+cap+face+blk("M10 31 4 38 0 51 1 55 10 62 14 57 8 51 14 43ZM34 30 42 33 52 47 52 51 41 61 37 57 44 49 36 42ZM7 67 40 66 43 84 31 82 27 79 22 82 5 82Z"));
shape("horse",155,118,blk("M5 12 22 7 35 10Q44 14 53 22L62 35Q75 42 102 35C122 29 132 34 139 43Q148 53 148 69L154 90 145 82 140 61 136 55 132 68 140 88 137 108 141 115H127L130 108 131 90 113 76 108 95 100 109 100 115H89L93 108 102 86 102 69Q82 77 57 70L56 88 64 107 63 114H51L55 107 48 92 45 77 38 104 40 114H27L30 108 34 88 32 68Q23 57 30 35L30 25 24 23 13 38 7 43 1 40 1 33 9 17 6 6 11 11 17 1 17 11Z"));
const wheel=(x,y,r)=>g(x,y,`<circle r="${r}" fill="none" stroke="black" stroke-width="4"/>`+circle(0,0,4)+seq(6,i=>`<path transform="rotate(${i*30})" d="M0 -${r}V${r}" fill="none" stroke="black" stroke-width="1.6"/>`));
shape("wagon",130,83,blk("M0 29H14L11 11H29V24H41V13H123L116 47 109 45 103 42H83L77 48H48L40 41H24L18 45H14V36H0Z")+line("M13 51H120M46 65 85 41",4)+wheel(32,63,17)+wheel(98,55,24));
shape("cart",108,68,blk("M0 19H28L27 4H101L93 35H37L30 24H0Z")+wheel(67,44,21));
// Mounted soldier, field and siege pieces, tripod machine gun and reconnaissance biplane.
shape("rider",155,167,art("horse",0,49,155)+
  `<g transform="translate(98,0) scale(-1.1,1.13)">${cap+face+torso+arms+rifle}</g>`+
  blk("M59 80H99V96L68 105 61 135 43 134 45 130 52 126 56 99Z")+line("M10 85 64 57",2));
shape("gun",200,96,blk("M8 17H123V23H161V36H123L89 53 58 48 61 31H8L3 29V15H8ZM125 49 192 87H199V93H184L107 60Z")+
  line("M70 5 76 55 70 85",6)+wheel(98,62,31));
shape("howitzer",198,126,blk("M24 10 34 1 99 44 106 40 131 65 119 79 95 66 90 67 34 27 29 28 18 18Z M66 60H132L143 83 196 112V122H164L108 94H50Z")+
  line("M63 42 49 78H146",6)+wheel(80,86,36));
shape("mg",162,84,blk("M3 20H67V12H111V6H118V13H136V28H128V36H90V42H73V33H61V27H3Z M6 14H10V22H6Z")+
  seq(7,i=>line(`M${31+i*4} 17v13`,2))+line("M81 36 21 80H11M81 36 127 79H139M81 36 66 81",6));
shape("biplane",230,104,blk("M24 35H48L59 44H98L131 52 187 51 195 27Q214 23 216 54H230V60L147 65H51L24 58ZM41 6H108L103 11H41ZM37 58H117V65H37Z")+
  line("M15 2 19 89M15 46H32M48 9 55 57 94 9 89 57 48 9M42 61 58 93 85 58M194 51 214 58",3,"currentColor")+circle(60,92,11));
shape("stretcher",174,61,line("M0 55H174",7)+blk("M23 52 40 31 83 30 111 34 143 45 154 52Z")+circle(31,28,14));
shape("wire",121,95,wheel(60,47,38)+blk("M23 34H96V61H23ZM5 78H112V88H5Z")+line("M60 47 91 79M59 45 33 80",6));
function ship(id,hull,stacks,works){
  const mast=(x,y)=>`<path stroke="currentColor" stroke-width="2.5" d="M${x} 76V${y}m-10 9h20m-16 9h12"/>`;
  shape(id,320,100,blk(hull+works)+stacks.map(([x,y,w])=>blk(`M${x} 76V${y}h${w}V76Z`)).join("")+
    mast(85,id==="battleship"?4:16)+mast(225,24));
}
const high="M2 66H311L294 96H22Z ",low="M2 68H104L119 78H312L291 95H18Z ";
ship("battleship",high,[[120,24,21],[158,24,21],[195,25,19]],
  "M23 53H69V44H78V34H100V47H110V56H220V52H231V40H241V56H280V70H22ZM6 57H36V61H6ZM274 58H315V62H274Z");
ship("cruiser",high,[[117,30,15],[148,30,15],[179,30,15],[210,30,15]],
  "M33 59H76V42H95V51H115V57H232V49H241V59H268V74H33ZM10 61H48V64H10ZM260 61H302V64H260Z");
if(index.year<1955)ship("destroyer",low,[[107,43,12],[136,43,12],[165,44,12]],
  "M38 59H50V66H64V50H90V72H193V63H211V72H238V66H264V72H286V80H38ZM18 61H40V65H18Z");
  shape("truck",224,109,blk("M1 84V73H10V46H42L52 16H91V61H97V5H205L217 16V87H5ZM53 46H80V24H58Z")+
    circle(44,89,19)+circle(172,89,19)+circle(205,89,15));
  shape("lmg",146,68,blk("M2 25H66V19H111L119 25H145V38H95L89 45H82V36H64V31H2ZM75 23V3H105L102 22Z")+
    line("M42 30 16 65M42 30 65 65",4));
  shape("tube",51,70,blk("M5 3H18L37 42H23ZM32 39H39L46 61L50 63V69H16V64H34Z"));
  shape("at",200,92,blk("M4 29H149V41H124L158 62 198 84V89H181L99 56H56V38H4ZM84 9H93L88 73H81Z")+
    wheel(113,63,25));
  const silhouettes={
    "m81": "../cold-war/sil/81mm_Mortar.png",
    "lightning": "../japan/sil/F-35.png",
    "hercules": "../japan/sil/C-130_Hercules.png",
    "sherman": "../cold-war/sil/M4A3E8_Sherman.png",
    "jeep": "../cold-war/sil/M151A2_Jeep.png",
    "cargo": "../cold-war/sil/M35A2_Cargo.png",
    "radio": "../cold-war/sil/M35A2_Radio_Shelter.png",
    "dozer": "../cold-war/sil/D7G_Dozer.png",
    "soldier": "../cold-war/sil/Rifleman.png"
};
  for(const [key,file] of Object.entries(silhouettes)){
    const person=key==="rifle50"||key==="soldier",jet=["starfighter","phantom","eagle","lightning"].includes(key);
    const w=person?54:jet?148:key==="m81"||key==="mortar"||key==="m120"?100:265;
    const image=jet?`<image href="${file}" width="100" height="148" transform="translate(0 100) rotate(-90)"/>`:
      `<image href="${file}" width="${w}" height="100"/>`;
    shape(key,w,100,image);
  }
const row=seq,path=blk;
const define=(id,body,w=320,h=100)=>shape(id,w,h,body);
  const wheels=(count,x,y,step,r)=>row(count,i=>circle(x+i*step,y,r));
  const tracks=path("M12 60H230L211 94H34Z")+wheels(6,45,81,30,17);
  const hull=path("M6 44H177L233 56L216 72H14Z")+tracks;
  define("spgun",hull+path("M14 45V13H104L126 35 110 50H14M53 14V5H77V16M106 18L298 2 300 10 105 26M282 2L311 0 312 12 284 14"));
  const eight=wheels(4,37,77,53,21);
  define("apc",tracks+path("M5 62V20H176L213 38 233 60 207 75H14M92 26V12H128V25M109 15V4H154V8H119V16"),240);
  define("ifv",tracks+path("M7 63V30H163L231 57 212 73H14M47 32L66 10H142L169 32H47M139 16H264V22H139M72 13V2H93V13"),268);
  define("wheeled",eight+path("M3 66V24H155L184 50 232 54 215 75H18M57 24V14H91V24M70 19V5H117V9H78V19"),236);
  define("light",wheels(2,37,78,118,20)+path("M6 70V33L39 18H109L137 47 186 54V81H174L164 60H146L134 81H58L48 60H24L12 81H2ZM56 22V7H94V22M71 9V1H126V6H79"),190);
  define("ambulance2",wheels(2,40,78,127,20)+`<path fill-rule="evenodd" d="M4 72V4H118V22H162L181 51 201 55V79H187L177 60H155L146 79H62L51 60H30L19 79H3ZM52 13V27H37V41H52V55H67V41H82V27H67V13Z"/>`,208);
  const truck=wheels(3,40,81,69,17)+path("M8 65H143V35H189L209 64V81H7Z");
  define("launcher",truck+path("M21 66 3 23 120 1 135 48M50 67V47H112V67"),216);
  define("flak",wheels(2,52,82,45,16)+path("M11 78H143V85H11M38 71V44H94L114 71M88 46 150 0 156 7 93 53M65 49 130 3 134 9 78 50"),160);
  define("helicopter",path("M2 18H262V21H2M145 20V44H139V20M16 56H99V60H16M17 58 4 38H14L31 56M110 37H174L192 58 170 65H110ZM148 75V91H129V73H133V87H144V75M114 91H192V95H114")+circle(193,54,29),266);
  define("transport",path("M13 4H114V12H86L65 52H231Q265 53 262 75L254 84H113L34 62 29 14H13M134 51 105 12H125L166 50M135 43H177V64H135"),268);
  const deck=path("M3 62H230L317 53 291 92H29Z");
  const mast=path("M126 57 136 7H140L143 57M119 23H157V26H119M129 15H148V18H129");
  const gun=path("M252 63V50H273L282 61M264 52L306 43V46L264 55");
  if(index.year>=1955)define("destroyer",deck+mast+gun+path("M42 64V44H82V26H102L109 44H149V34H184V22H207V54H241V65M178 24V12H181V24"));
  define("frigate",deck+mast+gun+path("M56 64V48H96V31H114L120 42H179V30H204V49H218L229 64"));
  define("patrol",path("M1 58H199L298 36 263 91H24M56 60V43H107V20H151L174 41H202V61M120 28V3H124V28M87 16H148V19H87"));
  define("minesweeper",path("M6 63 237 50 213 93H30M36 66 44 39H76V57H85V31H129V20H166V62M18 64V39L55 21 59 24 23 43V64M102 39V3H106V39M83 10H128V14H83"),240);
  define("sub",path("M8 59 25 52V31H29L44 52Q68 39 131 42V16H174L184 41Q301 38 313 64Q305 94 187 90L54 76 28 71V91H24V71L8 66Z M138 22V4H142V22M150 22V6H154V22"));
  define("carrier",path("M2 54H319L305 68 296 69 288 90H31L9 71M139 56V32H165V18H205V33H223V54M171 19V2H175V19M153 11H196V14H153M204 36V5H208V36"));
  define("auxiliary",deck+path("M31 65V42H46V22H104V48H115V65M45 25V9H52V25M123 61V17H128V30L188 52V56L128 35V62M205 64V15H210V29L262 46V50L210 34V64"));
  define("landing",deck+path("M7 64V47H71V28H110V39H124V18H150V49H270V65M93 34V4H97V34M77 18H116V21H77"));

// British armour and field pieces. Profiles show the equipment family.
define("markV",path("M2 42 56 7H218L284 22 281 59 240 94H48ZM80 30H183V73H80M44 49H140V56H44M133 10V0H169V10")+line("M24 46 64 17H205L271 30V52L230 84H58Z",3,index.blue),288);
define("cruiserTank",hull+path("M50 47V20H147L156 44M83 23V9H115V23M141 26H241V32H141"),243);
define("centurion",hull+path("M40 20 107 13 152 25V47H42ZM66 21V7H91V21M141 27H313V34H141M212 26H247V36H212"));
define("challenger",hull+path("M23 44V19H104L158 30 166 43H23M71 22V9H98V22M125 28H319V34H125M213 26H241V36H213M87 13V3H112V8H91V13M111 25V10H131V25"));
define("scout",wheels(2,41,75,122,24)+path("M4 61 23 38H73L83 22H131L143 31 199 43 208 68H4M95 28V7H127V26M118 12H202V18H118"),212);
define("bren",path("M7 70V32H58V43H139V21H175L193 54 183 73H15M168 28H232V33H168M14 65H185L162 94H44Z")+wheels(3,58,78,42,20),234);
define("pounder",path("M7 14H28V19H163V37H120L104 64H77L93 32H28V36H7M92 45V4H105V53M119 55L220 86V97H198L115 72Z")+circle(112,69,30),224);
define("lightgun",path("M3 22 11 8 18 12 17 16 149 47 136 62 104 46 14 25 12 27M97 36 119 58 218 91H236V97H185L98 70Z")+circle(107,71,27),240);
define("tender",wheels(2,38,80,125,19)+path("M10 76V37H113L135 48H188L201 67V75ZM41 41V12H106L121 41M9 43V6H54V43"),204);
define("archer",wheels(3,41,80,62,18)+path("M7 69V43H20V20H66L82 41H171L196 72H7M106 46L124 22H174V49H105M163 25L309 1 311 7 164 34M77 62L100 98H112L95 60M185 68L208 94H219L198 68"));
define("mlrs",tracks+path("M5 63V44H228V69H5M5 6L144 23 138 60 1 40ZM169 52V22H213L230 49V66H169"),240);
define("stormer",tracks+path("M6 68V27H177L215 52 211 69H6M73 40V14H100V38M44 6H138V21H44ZM135 35V8H156V35"),235);
define("uncrewed",path("M8 46H46L67 38H210L272 50 210 60H71L49 55H8ZM62 44 16 8H38L109 45M122 52 69 5H97L183 46M122 54 69 95H97L183 58M10 21H15V81H10"),280);
define("radar",truck+path("M71 69V23H81V69M24 24V2H124V24Z"),215);
// Aircraft silhouettes, from piston-engined fighters to swept wings.
define("spitfire",path("M1 59Q12 43 36 42L104 40Q123 17 152 41L233 51 247 16Q275 11 268 54L289 55 294 59 260 65 143 76 36 72 19 66ZM14 7H18V98H14M141 62 201 88H155L104 67"),296);
define("hurricane",path("M3 51 21 41 102 38 126 22H155L181 39 240 48 250 14H274L280 57H306V62L261 66 109 78 19 67ZM14 8H18V97H14M145 60 194 92H169L92 61M128 71V86H170V71"));
define("bomber",path("M5 55Q10 40 56 41L75 25H120L141 38 268 45 277 8H294V73H277V60L141 73H38Q8 72 5 55M67 54 84 48H170V63H86M61 20H64V97H61M118 40V19H127V44M270 43H317V51H270M127 65 201 90H214L153 61"));
define("jet",path("M3 65 25 49 18 5H35L58 36H124L196 43Q235 17 258 46L308 53 269 69 224 74H141L83 97H68L103 75Z"));
define("vulcan",path("M3 71 76 53 67 7H84L139 51H231Q251 32 267 53L314 64 269 75 120 82H42Z"));
define("typhoon",path("M1 64 49 45 54 4H72L116 47H160L198 39Q227 14 251 43L319 57 251 67H234L229 81H189L156 70H45L32 80H9L49 61ZM178 58 176 68 233 62 249 54"));
define("tornado",path("M3 65 50 44 45 1H80L128 48H184Q225 16 254 44L319 57 249 69H166L134 79H46V70ZM155 54 60 92H104L185 66"));
for(let n=1;n<=14;n++){
 const person=index.year<1965?"rifle":"soldier";
 shape("team"+n,65*n,132,seq(n,i=>art(person,65*i+2,0,60,132)));
}
shape("mounted",988,167,seq(6,i=>art("rider",165*i,0,155)));
index.art=art;
document.getElementById("profiles").innerHTML=defs.join("");
})();
