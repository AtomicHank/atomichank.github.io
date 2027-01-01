"use strict";
(()=>{
  if(!window.DDRIndex)return;
  // Draw historical types missing from the shared Unit Markers collection.
  const wheels=(xs,y,r)=>xs.map(x=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  const track=`<path d="M12 84H284L279 103 254 124H48L17 101Z"/>${wheels([49,89,129,169,209,249],106,20)}`;
  const gunCarriage=`<path d="M29 72H266V92H29ZM108 38H130V73H108ZM137 54H185V74H137Z"/>${wheels([67,218],102,24)}`;
  const rail=`<path d="M1 21 56 11H242L277 2H288L284 11H297V30H285L288 39H277L242 30H56Z"/>`;
  const apc=`<path d="M3 74 78 39H249L294 58V82L265 104H31ZM69 44V35H92V45ZM99 44 115 26H152L166 44ZM59 24H131V29H59ZM154 26V4H157V27Z"/>${wheels([47,108,190,246],105,21)}`;
  SU.theme.names={
    earlyAPC:"SPW-152",spw50:"SPW-50PK",spw60:"SPW-60PB",spw70:"SPW-70",su76:"SU-76",
    "37mm":"37 mm AA gun","85mm":"85 mm AA gun",dshk:"12.7 mm DShK",rm70:"RM-70",
    luna:"2K6 Luna",oka:"9K714 Oka",bicycle:"Bicycle",atgm:"Missile carrier",mg:"Machine gun"
  };
  SU.theme.profiles={
    earlyAPC:`<path fill-rule="evenodd" d="M6 96V63L59 52 88 17H130L154 29 278 33 292 97ZM67 53 92 25H111L112 53ZM125 23 144 33V53H124Z"/><path d="M1 90H286V101H1ZM79 24 63 4H66L85 24Z"/>${wheels([45,193,251],101,25)}`,
    spw50:`${track}<path d="M5 68 54 58 78 22H204L221 60H287V92H16ZM76 14H110V25H76ZM200 34 197 2H200L204 35Z"/>`,
    spw60:apc,spw70:apc,
    su76:`${track}<path d="M5 78 70 53H124L151 16H272L282 89H16ZM3 22 168 33V47L3 30ZM1 17 24 20V35L1 33ZM123 29 149 12 153 22 139 58 128 53Z"/>`,
    "37mm":`${gunCarriage}<path d="M56 6 148 48 136 63 49 12ZM101 24 132 42 121 69 105 68Z"/>`,
    "85mm":`${gunCarriage}<path d="M1 12 190 45 180 56 0 21ZM91 23 116 26 108 72 88 63ZM0 8H28V27H0Z"/>`,
    dshk:`<path d="M11 10 16 2 126 39 132 31 187 50 183 59 204 65 200 78 167 64 157 77 219 124H202L143 83 96 124 80 123 133 73 129 56ZM114 35 152 48 142 74 105 62Z"/>`,
    mg:`<path d="M2 38H85V28H193L201 41 225 49 247 42V70L207 59H165L193 124H184L152 65 107 124H97L145 58H85V46H2ZM80 48 49 124H41L75 41Z"/>`,
    rm70:`<path fill-rule="evenodd" d="M4 97V51L27 26H82L89 74H103V45H180V72H286V102H6ZM16 54 33 33H47V54ZM54 33H71V54H54ZM157 19 285 4 289 46 164 58ZM179 53H241V77H179Z"/>${wheels([36,88,199,252],104,22)}`,
    luna:`${track}${rail}<path d="M8 72 49 60H134L198 22H214L163 61H272L287 86H15ZM49 52H101V70H49Z"/>`,
    oka:`<path fill-rule="evenodd" d="M1 94V56L25 25H75L83 35H281L297 95V103H0ZM11 56 31 31H46V56ZM54 31H70V56H54Z"/>${wheels([40,97,208,262],106,20)}`,
    atgm:`<path d="M6 75 79 53 96 37H229L291 68V103H23ZM105 0H126V30H105ZM131 0H152V30H131ZM157 0H178V30H157ZM183 0H204V30H183ZM128 26H176V44H128Z"/>${wheels([66,236],101,25)}`,
    bicycle:`<g stroke="black" fill="none" stroke-width="7" stroke-linejoin="round"><circle cx="70" cy="83" r="40"/><circle cx="224" cy="83" r="40"/><path d="M70 83 98 34H198L140 90H70L112 20H85M135 18H95M113 19 140 90M224 83 190 10H220M137 90 152 107H171"/></g>`
  };
})();
