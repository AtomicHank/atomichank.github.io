"use strict";
(()=>{
const index=window.FormationIndex;
if(!index?.current)return;
// Adapted from the site’s 1941 personnel and road train templates.
const seq=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('');
const defs=[];
const dims={};
function shape(id,w,h,content){
 dims[id]=[w,h];defs.push(`<symbol id="jp-${id}" viewBox="0 0 ${w} ${h}">${content}</symbol>`);
}
function art(id,x,y,w,h=w*dims[id][1]/dims[id][0],extra=''){
 return `<use href="#jp-${id}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
}
const g=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const blk=d=>`<path d="${d}"/>`;
const line=(d,width,color="black")=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const face=blk("M19 13H36L35 18 38 21 35 22 34 26 29 26 29 31 19 30 21 22Z");
const cap=blk("M18 16 17 12Q12 9 15 6L33 2Q39 1 37 8L34 11 42 14 41 16 31 15 22 17Z");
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
shape("air",230,104,blk("M24 35H48L59 44H98L131 52 187 51 195 27Q214 23 216 54H230V60L147 65H51L24 58ZM41 6H108L103 11H41ZM37 58H117V65H37Z")+
  line("M15 2 19 89M15 46H32M48 9 55 57 94 9 89 57 48 9M42 61 58 93 85 58M194 51 214 58",3,"currentColor")+circle(60,92,11));
shape("balloon",149,134,blk("M15 61C-12 23 25 4 71 4Q124 3 141 18L133 39 147 65Q131 81 109 70L92 62Q49 81 15 61ZM50 113H76V132H50Z")+
  line("M12 50 55 118 39 60M67 62V115L110 49",3,"currentColor"));
shape("airship",286,101,blk("M1 36C19 0 88 0 141 4L231 17 255 1 269 6 262 24 284 37 264 47 269 67 248 70 229 54Q155 76 56 61 14 54 1 36ZM53 80H101V92H55ZM167 80H200V92H169Z")+
  line("M47 53 61 83H190L221 54M91 62V80M175 60V81",3,"currentColor"));
shape("stretcher",174,61,line("M0 55H174",7)+blk("M23 52 40 31 83 30 111 34 143 45 154 52Z")+circle(31,28,14));
shape("wire",121,95,wheel(60,47,38)+blk("M23 34H96V61H23ZM5 78H112V88H5Z")+line("M60 47 91 79M59 45 33 80",6));
// Reuse the ranks across companies to keep large charts compact.
for(const [id,count] of [["rifle",12],["crew",8],["rider",6]]){
  const [w,h]=dims[id],step=w+(id==="rider"?6:19);
  shape(id+"-line",step*count,h,seq(count,i=>art(id,i*step,0,w)));
}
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
ship("destroyer",low,[[107,43,12],[136,43,12],[165,44,12]],
  "M38 59H50V66H64V50H90V72H193V63H211V72H238V66H264V72H286V80H38ZM18 61H40V65H18Z");
ship("gunboat",high,[[148,22,23]],"M23 53H65V58H81V39H122V48H218V55H243V51H268V69H23ZM4 56H42V61H4Z");
ship("auxiliary",high,[[141,21,23]],"M8 55H43V64H110V39H137V47H184V63H246V55H303V71H8Z");
// Motor equipment and platoon figures for the interwar and wartime directories.
if(window.JapanPeriod){
  const helmet=blk("M12 17 13 14 15 13Q16 1 27 1Q38 1 39 13L42 16 41 18H13Z");
  shape("field",60,132,legs+pack+torso+helmet+face+arms+rifle);
  const rail=blk("M8 76H208L191 100H34Q18 99 8 76Z");
  const track=rail+seq(6,i=>circle(46+i*26,90,12))+
    `<path d="M24 87L43 97H172L198 80" stroke="${index.blue}" stroke-width="2" fill="none"/>`+
    seq(6,i=>`<circle cx="${46+i*26}" cy="89" r="8" fill="none" stroke="${index.blue}" stroke-width="2"/>`);
  shape("tank",218,105,track+blk("M3 68 31 53H59L64 41 77 40V11L109 9 109 4H128V9L146 11 152 38H144V46L172 48 178 57 209 63 216 75 211 82H4ZM12 19H81V29H12ZM1 20H23V28H1ZM62 42L53 54H26V50H52Z")+
    line("M81 17 75 9V4H148L151 10V26",2));
  shape("light",218,105,track+blk("M2 71 23 56H46V42H73L76 20H89V10H118V18H135L142 42H164L168 55H187L213 69V81H12ZM14 27H79V35H14Z"));
  shape("tankette",218,105,track+blk("M5 76 50 56H82L91 33H126V14H164L179 46H191L210 77V83H6ZM85 21H140V27H85Z"));
  shape("truck",224,109,blk("M1 84V73H10V46H42L52 16H91V61H97V5H205L217 16V87H5ZM53 46H80V24H58Z")+
    circle(44,89,19)+circle(172,89,19)+circle(205,89,15));
  shape("lmg",146,68,blk("M2 25H66V19H111L119 25H145V38H95L89 45H82V36H64V31H2ZM75 23V3H105L102 22Z")+
    line("M42 30 16 65M42 30 65 65",4));
  shape("tube",51,70,blk("M5 3H18L37 42H23ZM32 39H39L46 61L50 63V69H16V64H34Z"));
  shape("at",200,92,blk("M4 29H149V41H124L158 62 198 84V89H181L99 56H56V38H4ZM84 9H93L88 73H81Z")+
    wheel(113,63,25));
  shape("fighter",234,96,blk("M20 34 34 20H75L97 4H128L153 24 201 38 219 12H230V61H193L65 71H34L20 54ZM20 44H9L2 39 20 32ZM85 54H138L166 72H104Z")+
    line("M14 2V92",3));
  shape("carrier",320,100,blk("M2 43H133V30H143V14H154V30H169V43H318V49H296L286 76H307L291 95H23L4 66H22L19 51H2ZM43 51V58H270V51ZM154 13V3H157V24H154Z"));
  shape("sub",320,100,blk("M4 68H81L91 60H121V37H156L171 60H243L319 76 294 84H31Q8 81 4 68Z")+line("M144 39V22H138M134 45V30H122",4,"currentColor"));
  shape("capital",320,100,blk("M1 63H312L294 94H24ZM42 63V53H79V44H103V36H113V19H122V7H135V25H147V38H142V56H155L150 27H169L185 55H210V38H221V56H258V61H287V66H42ZM8 55H62V59H8ZM40 44H94V48H40ZM244 56H305V60H244ZM183 42H199V58H183Z")+line("M201 63V16M190 25H213M194 36H209",3,"currentColor"));
  for(const n of [3,5,6,9,10,11,13,14]){
    shape("rank"+n,n*80,132,seq(n,i=>art("field",i*80,0,60)));
  }
}
index.art=art;
document.getElementById("profiles").innerHTML=defs.join("");
})();
