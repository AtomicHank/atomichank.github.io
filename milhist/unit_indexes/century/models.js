"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current)return;
  const {slug,phase,year:y,mini,art,red,row}=index;
  const force=index.current.affiliation;
  const colonialItaly=force==="it"&&["eritrea","somalia","ethiopia"].includes(slug);
  const kar=["kenya","uganda","malawi","tanzania"].includes(slug)&&force!=="de";
  const frontier=["ghana","gambia","sierra-leone","nigeria"].includes(slug);
  const southern=["botswana","zambia","zimbabwe","namibia"].includes(slug)&&force!=="de"&&phase!=="german"&&!["swapo","zipra","zanla"].includes(force);
  const colonialBritish=slug==="mauritius"&&y<1968||slug==="seychelles"&&y<1976||
    slug==="lesotho"&&y<1966||slug==="eswatini"&&y<1968||slug==="madagascar"&&force==="british";
  const westIndies=["antigua-and-barbuda","bahamas","barbados","dominica","grenada","jamaica","saint-kitts-and-nevis","saint-lucia","saint-vincent-and-the-grenadines","trinidad-and-tobago","belize"].includes(slug)&&force!=="us";
  const alliedService=["nz","usaustralia","australia","india","federation"].includes(force)||
    force==="british"&&["brunei","maldives","palestine","yemen","timor-leste",...["fiji","kiribati","marshall-islands","micronesia","nauru","palau","papua-new-guinea","samoa","solomon-islands","tonga","tuvalu","vanuatu","cook-islands","niue"]].includes(slug)||
    ["tonga","fiji","papua-new-guinea","cook-islands","niue"].includes(slug)&&!["jp","japan","usww2","de"].includes(force);
  const commonwealth=slug==="yemen"&&force==="british"||westIndies||alliedService||colonialBritish||kar||frontier||southern||force==="british"&&["somalia","sudan","eritrea"].includes(slug)||["canada","australia","india","new-zealand","sri-lanka","pakistan","bangladesh","malaysia","guyana","nepal","oman"].includes(slug)||slug==="united-arab-emirates"&&phase==="trucial"||slug==="myanmar"&&y<1946&&!["bda","bna"].includes(index.current.affiliation)||slug==="singapore"&&y<1965||slug==="south-africa"&&y>=1910&&y<=1945||y<1946&&["malta","cyprus"].includes(slug);
  const finn=slug==="finland"&&y>=1939&&y<=1940;
  const redArmy=slug==="soviet-union"||red&&["kazakhstan","kyrgyzstan","tajikistan","turkmenistan","uzbekistan"].includes(slug);
  const sovietEquipment=red||y>=1992&&["kazakhstan","kyrgyzstan","tajikistan","turkmenistan","uzbekistan"].includes(slug)||["angola","mozambique"].includes(slug)&&y>=1975&&!["pt","fnla","unita","renamo"].includes(force)||slug==="tanzania"&&y>=1978||slug==="somalia"&&phase==="republic"||slug==="ethiopia"&&phase==="derg"||slug==="iraq"&&y>=1963||slug==="algeria"&&y>=1963||slug==="libya"&&y>=1970||["belarus","ukraine","moldova","georgia","armenia","azerbaijan"].includes(slug);
  const swiss=slug==="switzerland";
  const bulgarian=slug==="bulgaria";
  const japan=slug==="japan"||["jp","japan"].includes(force)||slug==="taiwan"&&y<=1945&&force!=="roc";
  const mashhad=slug==="iran"&&y===1930;
  const jna=slug==="yugoslavia"&&y===1990;
  const wheels=(xs,y,r)=>xs.map(x=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  const camelCorps=["mauritania","western-sahara","somalia","sudan","kenya","chad","cameroon","mali","niger"].includes(slug);
  if(camelCorps){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-camel" viewBox="0 0 200 168">
        <path d="M5 43Q1 39 8 35L18 31 23 26 29 29 35 23 34 33C43 34 42 63 53 69Q63 76 76 57Q86 40 101 43Q120 48 133 60Q145 63 153 70C174 80 159 100 181 107L184 115Q172 116 165 102L155 83Q147 97 157 110L157 123 150 153 155 161 138 161 143 154 149 117 128 92Q129 105 118 119L125 150Q133 157 130 161H111L117 154 108 119 116 98Q95 103 77 98L69 126 79 153 86 160H66L69 153 61 126 63 97 53 122 43 154 46 161H27L35 153 45 122 49 95Q31 89 30 64L25 46 16 43Z"/>
        <path d="M69 65V41H120L127 70Z M83 12Q82 0 93 1Q103 2 101 14L96 20 102 26 94 45 75 56 71 78 59 79 64 72 67 50 80 42 79 32 65 40 53 35 54 31 65 33 80 22 88 19Z M50 36L115 17 114 21 51 40Z"/>
        <path d="M15 39Q30 59 62 34" fill="none" stroke="black" stroke-width="2"/>
      </symbol>`;
  }
  if(slug==="namibia"&&y===1982){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-casspir" viewBox="0 0 300 135">
        <path fill-rule="evenodd" d="M9 75L19 50 65 43 85 12H255L269 35V78L241 96H70L42 82H8ZM81 43L92 20H114V43ZM129 22H148V40H129ZM161 22H180V40H161ZM193 22H212V40H193ZM225 22H244V40H225Z"/>
        <path d="M26 58H81V98H26ZM216 69H276V100H216ZM110 13V4H140V13ZM210 16V9H242V16Z"/>
        ${wheels([56,243],103,30)}
      </symbol>`;
  }
  const libyanInfantry=slug==="libya"&&y===1940&&index.current.affiliation==="it"&&index.current.number==="LY";
  const kuwaitBrigade=slug==="kuwait"&&y===1990&&["35","57"].includes(index.current.number);
  const saudiBrigade=slug==="saudi-arabia"&&y===1992&&index.current.number==="8";
  function tankProfile(){
    if(kuwaitBrigade)return "chieftain";
    if(slug==="kuwait"&&y===2000&&index.current.number==="LF")return "m1a2";
    if(y<1990)return "";
    if(slug==="qatar"||slug==="united-arab-emirates"&&y===1993)return "amx30";
    if(slug==="saudi-arabia"&&y===1992&&index.current.number==="4")return "amx30";
    if(["oman","bahrain","saudi-arabia"].includes(slug))return "m60";
    return "";
  }
  const gulfTank=tankProfile();
  const m113=kuwaitBrigade||saudiBrigade||slug==="bahrain"&&y===2000;
  function vehicleProfile(id,file){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-${id}" viewBox="0 0 300 128">
        <image href="../cold-war/sil/${file}.png" width="300" height="128"/>
      </symbol>`;
  }
  if(gulfTank==="m1a2")vehicleProfile("m1a2","M1A2_Abrams_MBT");
  if(m113)vehicleProfile("m113","M113");
  if(kuwaitBrigade)vehicleProfile("m109","M109");
  if(gulfTank==="amx30"){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-amx30" viewBox="0 0 300 128">
        <path d="M5 49H144V55H5ZM9 47H20V57H9ZM96 47H124V56H96ZM121 42L143 39Q157 26 180 29L209 35 230 39V53L209 62H149L121 57ZM162 32V21H170V15H188V19H194V31ZM135 21H179V24H135ZM214 39V6H216V39ZM213 46H242V58H211Z"/>
        <path d="M78 80L92 71 140 60H218L234 63H272L288 72V83H270L254 101H109ZM88 75H280V84H76ZM237 60H268V65H237Z"/>
        ${wheels([116,151,186,221,256],106,17)}${wheels([90,281],92,11)}
        <path d="M76 87L76 98 109 126H264L295 98V84H290V96L262 121H111L81 96V87ZM87 80H290V90H87Z"/>
      </symbol>`;
  }else if(gulfTank==="m60"){
    vehicleProfile("m60","M60A3_Patton");
  }else if(gulfTank==="chieftain"){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-chieftain" viewBox="0 0 300 128">
        <path d="M3 47H135V53H3ZM6 45H17V55H6ZM40 45H91V55H40ZM104 43H136V56H104ZM112 44Q156 17 195 27L235 41 226 61H147L114 53ZM159 34V19H172V12H197V20H208V34ZM179 15H137V12H179ZM224 39V3H226V39ZM206 36H245V56H203Z"/>
        <path d="M77 80L116 65 135 60H233L245 66H280L297 78V91L276 101H110ZM89 77H287V100H89Z"/>
        ${wheels([119,148,177,206,235,264],110,14)}${wheels([95,284],97,11)}
        <path d="M80 86H292V103L264 126H117L80 103ZM89 94V100L119 121H263L286 101V94Z" fill-rule="evenodd"/>
      </symbol>`;
  }
  if(slug==="taiwan"&&y===1958){
    const tandem='<path d="M88 68H192L277 97H299V104H266L182 85H89Z"/>'+wheels([105,146],86,19);
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-longtom" viewBox="0 0 302 110">
        <path d="M3 19L95 35L95 33L151 42L153 37L178 41L175 62L149 58L146 64L83 52L84 47L95 47L95 44L2 25Z
          M112 48L140 52L154 68L174 72L160 79H96L102 57Z"/>${tandem}
      </symbol>
      <symbol id="uk-how203" viewBox="0 0 302 110">
        <path d="M43 1L110 28L114 24L144 36L149 31L175 42L165 63L135 50L130 56L93 39L94 35L39 12Z
          M94 36L134 49L161 73L93 77L105 51Z"/>${tandem}
      </symbol>
      <symbol id="uk-how240" viewBox="0 0 306 160">
        <path d="M18 1L115 48L119 42L177 69L181 63L219 81L204 114L164 95L149 108L62 65L68 54L115 72L116 66L11 14Z
          M135 75L178 95L189 132H86L93 107L110 98Z
          M45 126H215L278 144H304V155H265L160 148H23V140H46Z"/>
        <path d="M76 62L129 117M92 57L149 112" stroke="#000" stroke-width="8"/>
      </symbol>
      <symbol id="uk-m41" viewBox="0 0 350 140">
        <path d="M2 32H24L25 36H104L124 28H141L158 18H201L211 24H240L227 51H191V59H292L333 75V88H69V80L133 58H151V53L129 50L114 43H24L22 47H2Z
          M168 23V13H182V9H195V18L216 28H185ZM205 23V2H208V24ZM306 66V52H320V72Z"/>
        <path d="M77 87H332L306 121Q299 134 281 134H141Q122 134 112 121Z" fill="none" stroke="#000" stroke-width="7" stroke-linejoin="round"/>
        <path d="M95 87L130 113H297L322 82Z"/>${wheels([131,170,208,246,284],112,18)}
        ${wheels([96,317],93,13)}
      </symbol>`;
  }
  if(slug==="taiwan"&&y===1949){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-stuart" viewBox="0 0 300 152">
        <path d="M37 78L79 48H162L176 54H226V45H274L282 58V79H294V88H25V78Z
          M84 51V24L101 12H154L180 26H198V47H181L166 53ZM101 14V8H135V14Z
          M81 25H90V39H75V35H9V30H75V24ZM157 17V4H162V22ZM139 6H185V9H139Z"/>
        <path d="M49 85H268Q298 88 284 112L268 134Q264 143 247 143H92Q78 143 62 130L30 110Q17 87 49 85Z" fill="none" stroke="#000" stroke-width="7"/>
        <path d="M51 83H265L254 108H86ZM79 102H137V117H79ZM173 102H231V117H173Z"/>
        <circle cx="45" cy="99" r="15"/><circle cx="262" cy="116" r="21"/>
        ${wheels([89,126,185,222],124,16)}
      </symbol>`;
  }
  if(slug==="djibouti"&&y===1939){
    // Renault FT, high forward idler, narrow turret and rear trench tail.
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-ft" viewBox="0 0 300 144">
        <path d="M56 77L78 62H90L102 48H162L176 61L221 77L222 108H44Z
          M96 53V32L107 18H142L156 30V53ZM110 20V12L117 6H134L140 12V20Z
          M101 30H83V47H101ZM83 34H60V41H83Z
          M208 99L254 118L273 107L296 99L298 106L255 130L207 115Z"/>
        <path fill-rule="evenodd" d="M37 68L195 79Q221 80 239 107Q249 130 224 139H57L18 120Q-1 104 13 83Q19 70 37 68Z
          M38 77L193 88Q213 89 230 111Q238 125 221 130H59L24 113Q11 100 21 87Q26 78 38 77Z"/>
        <path d="M32 93L197 90L229 118H46ZM60 113H195V122H60Z"/>
        <circle cx="36" cy="96" r="18"/><circle cx="220" cy="115" r="14"/>
        ${wheels([63,80,97,114,131,148,165,182,199],124,7)}
      </symbol>`;
  }
  if(slug==="madagascar"&&y===1942&&force==="british"){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-valentine" viewBox="0 0 300 126">
        <path d="M55 76L74 60H101L110 52H216L246 58H274L294 77V86H54Z
          M108 55V31L120 22H127V16H166V20H185L195 30V56ZM104 30H115V48H98V45H88V31Z
          M12 35H90V40H12ZM174 21V4H176V21Z"/>
        <path d="M59 82H292L268 106Q261 118 250 118H104Q90 118 82 109L59 88Z" fill="none" stroke="#000" stroke-width="7" stroke-linejoin="round"/>
        <path d="M83 85H268L252 103H100Z"/>${wheels([102,248],100,17)}${wheels([137,165,190,215],104,12)}
      </symbol>
      <symbol id="uk-tetrarch" viewBox="0 0 300 126">
        <path d="M49 73L77 54H113V48H216L240 60H278L296 81H44Z
          M104 54V28L124 18H170L191 31V56ZM133 19V12H161V19ZM178 26V5H180V27Z
          M93 31H109V44H93ZM8 35H95V40H8Z"/>
        <path d="M56 78H289L264 108Q256 119 241 119H101Q89 119 80 108L56 80Z" fill="none" stroke="#000" stroke-width="7" stroke-linejoin="round"/>
        ${wheels([98,147,196,245],96,21)}
      </symbol>`;
  }
  if(slug==="sri-lanka"&&y===1995||slug==="angola"&&y>=1975||slug==="kazakhstan"&&y>=1957||
     slug==="guinea"&&y===1984||slug==="western-sahara"&&force==="polisario"){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-t55" viewBox="0 0 300 128">
        <path d="M85 78L112 62 247 61 282 68 295 77V83H82ZM116 65V58H267L285 73H119ZM127 60Q124 44 152 33L160 30V23H176V30H193V25H209V32Q228 38 229 54L218 65ZM8 45H142V51H8ZM19 43H36V53H19ZM119 42H144V55H119ZM210 36V4H212V36Z"/>
        <path d="M90 80H286L280 102H101Z"/>
        ${wheels([119,161,195,229,263],107,16)}${wheels([95,280],91,11)}
        <path d="M83 90V98L114 125H267L293 95V87L264 120H115Z"/>
      </symbol>`;
  }
  if(slug==="uruguay"&&index.current.groups.some(g=>g.units.some(u=>u.fleet))){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-m3a1" viewBox="0 0 300 128">
        <path d="M28 74L40 62H59L68 42H173L186 51H229L251 67V77H28ZM74 42V22L88 13H149L162 22V44ZM64 36V23H85V36ZM9 26H68V31H9ZM145 17V1H147V18Z"/>
        <path d="M43 74H239L253 98 233 121H91L37 94ZM77 77H131L121 103H91ZM144 77H199L188 103H158Z" fill-rule="evenodd"/>
        ${wheels([48],85,18)}${wheels([84,121,153,190],109,15)}${wheels([233],102,22)}
        <path d="M35 95L83 121H236L251 113 258 98V83H263L262 105 244 125H80L32 98Z"/>
      </symbol>
      <symbol id="uk-m24" viewBox="0 0 300 128">
        <image href="../japan/sil/M24_Chaffee.png" width="300" height="128"/>
      </symbol>
      <symbol id="uk-m41a1" viewBox="0 0 300 128">
        <path d="M76 81L131 55H243L284 64 293 77 283 98H94ZM130 57L121 43 142 25H171V17H194V25H230L242 31 232 51 217 58ZM104 39L120 34 137 36V48H118L104 46ZM9 37H112V42H9ZM5 34H23V45H5ZM205 30V2H207V30ZM177 21V12H146V8H190V13H185V21Z"/>
        ${wheels([117,152,187,222,257],106,16)}${wheels([90,280],89,11)}
        <path d="M78 89V97L112 125H262L293 96V86L259 120H113Z"/>
      </symbol>`;
  }
  if(slug==="cyprus"||slug==="north-korea"){
    document.getElementById("profiles").innerHTML+=`
      <symbol id="uk-t34" viewBox="0 0 300 128">
        <path d="M67 84l20-16 28-6V57h133v6h30l13 9v13h-8l2 10-16 17H101L71 97Zm2 1h216v7H69Z"/>
        <path d="M141 63l-3-22 7-9h15v-6h18v6h30l12 9-8 19ZM126 57l-10-2-8-4v-8l14-2 22 4Zm-15-8H35v-5h111ZM188 37V6h2v37Z"/>
        ${wheels([105,144,183,222,261],105,19)}
        <path d="M73 93v7l29 24h161l22-22v-6l-24 24H103Z"/>
      </symbol>
      <symbol id="uk-btr152" viewBox="0 0 300 128">
        <path fill-rule="evenodd" d="M6 96V63L59 52 88 17H130L154 29 278 33 292 97ZM67 53 92 25H111L112 53ZM125 23 144 33V53H124Z"/>
        <path d="M1 90H286V101H1ZM79 24 63 4H66L85 24Z"/>${wheels([45,193,251],101,25)}
      </symbol>
      <symbol id="uk-pack-animal" viewBox="0 0 158 122">
        ${art("horse",0,4,155,118)}
        <path d="M18 17L11 1 16 2 24 14 21 0 26 3 29 19ZM54 37V24H68V17H95V23H111V37ZM55 37H110V67H55Z"/>
      </symbol>`;
  }
  const reduced=redArmy&&y===1944&&index.current.title==="3rd Battalion, 417th Rifle Regiment";
  const continental=force==="de"||y<1960&&["cameroon","chad","central-african-republic","gabon","republic-of-the-congo","dr-congo","rwanda","burundi","angola","mozambique","guinea-bissau","cape-verde","benin","togo","mali","niger","burkina-faso","cote-divoire",
    "madagascar","djibouti","guinea","mauritania","comoros","equatorial-guinea","sao-tome-and-principe","western-sahara"].includes(slug)||slug==="senegal"||["germany","france","italy","poland","austria-hungary","russia","austria","bulgaria","switzerland","ireland","belgium","netherlands","portugal","serbia","montenegro","croatia","latvia","romania","greece","turkey","denmark"].includes(slug);
  const sources=[];
  if(slug==="monaco")sources.push(["Palace guard detail · Société nationale de l’histoire et du patrimoine de la gendarmerie","https://www.forcepublique.org/sources/Annuaire/Monaco-fr.html"]);
  if(finn)sources.push(["Nafziger collection · Finnish Infantry Battalion, 1939–40 · local return 939QXAA",""]);
  if(redArmy&&y===1941)sources.push(["Nafziger collection · Organisation of a Russian Rifle Division, 5 April 1941 · local copy",""]);
  if(commonwealth&&y>=1943&&y<1946)sources.push(["Battle Order · Commonwealth rifle company reference, 1943–45","https://www.battleorder.org/uk-rifle-co-1944"]);
  window.Century.establishmentSources=sources;
  const infantry=k=>["inf","airborne","marine","guards","motor","mech"].includes(k);
  const gun=k=>["art","heavy","horseArt","aa","at","mortar"].includes(k);
  const mounted=k=>k==="cav"&&(y<1939||y<1946&&!commonwealth||slug==="kazakhstan"&&y===1947||slug==="australia"&&phase==="interwar");
  const squadron=k=>["cav","air","recon"].includes(k)||k==="armor"&&(commonwealth||slug==="france");
  const count=k=>infantry(k)?commonwealth&&y<1915&&slug!=="canada"?8:
    (commonwealth&&y<1946||japan||y<1917&&continental||y<1914)?4:3:mounted(k)?4:3;
  function card(kind,left,name,i=0){
    const c={kind,left,name,i};
    const half=commonwealth&&y<1915&&slug!=="canada";
    c.platoons=infantry(kind)?half?2:finn||japan||y<1915||commonwealth&&y<1938?4:3:3;
    c.groups=half?2:finn||mashhad||commonwealth&&y<1938||redArmy&&y===1941?4:3;
    const size=y<1915?12:y<1946?10:commonwealth&&y>1960?8:9;
    c.sizes=finn?[10,10,7,7]:Array(c.groups).fill(size);
    if(infantry(kind)){
      c.carrier=kind==="motor"&&y>=1920?"truck":kind==="mech"?(y<1950?"bren":y<1970?"apc":"ifv"):"";
      c.note=finn?"Four platoons, each with two ten-man rifle groups and two seven-man automatic rifle groups. The four-man command party appears above them.":
        `Illustrative company with ${c.platoons} ${half?"half-companies":"platoons"}. Each has ${c.groups} ${commonwealth?"sections":"squads"}. The figures represent personnel and equipment by role.`;
      if(libyanInfantry&&kind==="inf"){
        c.gunPlatoon=true;
        c.groups=4;
        c.sizes=[7,7,7,7];
        c.note="Three rifle platoons share twelve light machine guns. A fourth platoon serves three medium machine guns. The allocation of four light guns per platoon, squad sizes and crews are illustrative.";
      }
      if(slug==="philippines"&&y===1898){
        Object.assign(c,{platoons:4,groups:2,command:2,hq:6,sizes:[12,12]});
        c.note="The July decree gives 110 men. The diagram illustrates one possible arrangement of six headquarters personnel and four platoons of 26.";
      }
    }else if(kind==="armor"||kind==="recon"||kind==="cav"){
      c.vehicle=kind==="armor"?y<1925?"markV":y<1943?"cruiserTank":y<1950?"sherman":y<1980?"centurion":"challenger":
        y<1950?"scout":"wheeled";
      c.note=mounted(kind)?"The mounted figures illustrate the squadron’s troops and headquarters.":"Profiles represent vehicle classes. Crews and troop sizes illustrate a typical grouping.";
    }else if(gun(kind)||kind==="mg"){
      c.weapon=kind==="mg"?"mg":kind==="mortar"?y<1950?"tube":"m81":kind==="aa"?y<1965?"flak":"launcher":
        kind==="at"?"at":kind==="heavy"?"howitzer":y<1935?"gun":y<1960?"pounder":"lightgun";
      c.platoons=kind==="mg"||kind==="mortar"||y<1918?3:2;
      c.strength=kind==="mg"||y>=1939&&kind!=="mortar"?4:2;
      c.note="The diagram groups representative weapon crews by platoon or section. Equipment and staffing varied between formations.";
    }else c.note="Personnel and transport illustrate the main functions of this element.";
    if(slug==="taiwan"&&y===1945&&kind==="art"){
      Object.assign(c,{weapon:"howitzer",strength:2,platoons:2,note:"Four mountain guns per battery illustrate a regimental total of 36. Crew sizes are illustrative."});
    }
    if(colonialItaly&&y===1940&&kind==="inf"){
      Object.assign(c,{lightGuns:true,hq:5,platoons:2,command:7,groups:3,sizes:[17,17,17]});
      c.note="The 121-man rifle company had two platoons of three squads. Each squad had one light machine gun. The division of personnel between headquarters and squads is illustrative.";
    }
    if(colonialItaly&&y===1940&&kind==="mg"){
      Object.assign(c,{hq:10,platoons:3,strength:2,crew:14});
      c.note="The company had 94 men and six medium machine guns. The three pairs of guns and allocation of personnel illustrate that total.";
    }
    if(kind==="inf"&&(slug==="uganda"&&[1921,1937].includes(y)||frontier&&y===1923)){
      c.platoons=3;
      c.note="Three platoons. The grouping into sections and the number of figures in each illustrate the organisation.";
    }
    if(kind==="mech"&&m113){
      c.carrier="m113";
      c.note="An M113 represents a carrier in this unit. Carrier assignments, crew and squad sizes are illustrative.";
    }
    if(kind==="art"&&kuwaitBrigade){
      c.weapon="m109";
      c.note="The M109 silhouette represents a 155 mm self-propelled howitzer. Battery size and crews are illustrative.";
    }
    if(kind==="armor"&&gulfTank){
      c.vehicle=gulfTank;
      c.crew=4;
      c.note=({amx30:"AMX-30",m60:"M60 Patton",chieftain:"Chieftain",m1a2:"One example from Kuwait’s mixed fleet shows M1A2 Abrams"})[gulfTank]+" tanks with four crew per vehicle. The number of tanks and their allocation to platoons are illustrative.";
    }
    if(kind==="hq"&&libyanInfantry){
      c.antiTankHQ=true;
      c.note="The anti-tank platoon served two 47 mm guns. The gun profiles, crew sizes and headquarters personnel are illustrative.";
    }
    return c;
  }
  // Reserve one tank for company headquarters and distribute the remainder by platoon.
  function assignTanks(c,total){
    c.platoons=total<=9?2:3;
    const size=Math.floor((total-1)/c.platoons);
    c.tanks=Array.from({length:c.platoons},(_,i)=>size+Number(i<(total-1)%c.platoons));
  }
  function company(u){
    const c=card(u.kind,u.short,u.title);
    if(u.layout)return {...c,...u.layout,note:u.note};
    if(slug==="suriname"&&u.kind==="inf"&&phase==="tris"){
      c.weapons=true;
      c.note="The TRIS rifle company had three rifle platoons and a support platoon. Personnel and weapons illustrate their roles.";
    }
    if(slug==="suriname"&&phase==="independence"&&y===1975&&u.kind==="inf"&&u.short!=="T"){
      c.note="The new SKM rifle company had three platoons. The illustrated squad sizes are estimates.";
    }
    if(slug==="malaysia"&&y===1933&&u.kind==="inf"){
      return {...c,roll:[["First intake",25,"rifle"]],companyRoll:true,note:"The 25 figures represent the recruits who reported on 1 March 1933. The commander and training staff are outside that count."};
    }
    if(slug==="thailand"&&y===1967&&u.kind==="art"){
      Object.assign(c,{platoons:2,strength:3,note:"The battery had six 105 mm howitzers. The two sections and their crews are illustrative."});
    }
    if(slug==="sri-lanka"&&y===1995&&u.kind==="armor"){
      c.vehicle="t55";c.crew=4;
      if(u.note.startsWith("10 ")){
        assignTanks(c,10);
        c.note="The squadron contributed ten T-55s. One command tank and three troops of three illustrate their distribution.";
      }else c.note="The T-55s illustrate the supporting squadron. The squadron strength and crews are estimates.";
    }
    if(slug==="sri-lanka"&&y===1995&&u.note==="10 BMPs"){
      c.kind="recon";c.vehicle="bmp";c.crew=3;
      assignTanks(c,10);
      c.note="B Squadron provided ten BMPs. Crew size and troop assignments are illustrative. Dismounted infantry are outside the vehicle count.";
    }
    if(slug==="thailand"&&y===1967&&u.kind==="recon"){
      c.carrierPlatoon=true;
      c.note="Two reconnaissance platoons and one M113 platoon. Vehicle and crew counts are illustrative.";
    }
    if(slug==="sri-lanka"&&y===1941&&u.kind==="heavy"){
      Object.assign(c,{platoons:2,strength:1,note:"Each gun position represents one of the two six-inch coastal guns. The gun profiles and crews are illustrative."});
    }
    if(slug==="algeria"&&phase==="liberation"&&y===1956&&u.kind==="inf"&&!index.current.affiliation){
      Object.assign(c,{hq:5,platoons:3,command:2,groups:3,sizes:[11,11,11]});
      c.note="The katiba had 110 personnel. Five served at company headquarters. Each platoon had two leaders and three squads of eleven.";
    }
    if(slug==="kuwait"&&y===2000&&u.kind==="aa"){
      if(u.title.startsWith("Amoun")){
        c.amoun=true;
        c.note="One Skyguard radar, two Aspide launchers and two twin 35 mm guns. The profiles and crews illustrate their roles.";
      }else if(u.title.startsWith("I-HAWK")){
        c.strength=3;
        c.note="The four batteries shared 24 launchers. The chart illustrates an even allocation of six per battery.";
      }
    }
    if(u.roll)return {...c,roll:u.roll,companyRoll:u.companyRoll,note:u.note||u.title};
    if(u.tanks){
      c.vehicle=u.vehicle||"t55";
      c.crew=({ft:2,valentine:3,tetrarch:3})[c.vehicle]||4;
      assignTanks(c,u.tanks);
      c.note=u.note||"The first tank represents company headquarters. Platoon allocations and crews are illustrative.";
    }
    if(u.carriers){
      Object.assign(c,{vehicle:"bmp",carrierGroup:true,noVehicleHQ:true,platoons:4,strength:u.carriers/4,crew:3,note:u.note});
    }
    if(u.casspir)return {...c,kind:"mech",vehicle:"casspir",strength:4,crew:2,platoons:3,noVehicleHQ:true,note:u.note};
    if(u.platoons&&u.kind==="inf"){
      c.platoons=u.platoons;
      c.note=y===1923?"The diagram illustrates a three-platoon company. The yearbook identifies stations and detachments.":
        `The diagram uses ${u.platoons} platoons. Personnel and section sizes are illustrative.`;
    }
    if(slug==="ghana"&&y===1914&&["inf","pioneer"].includes(u.kind)){
      c.attachedGun=true;
      c.note="The company had one machine gun. The organisation of crews and other personnel is illustrative.";
    }
    if(u.pieces){
      c.platoons=u.sections?.length||u.platoons||(u.pieces>6?3:u.pieces>1?2:1);
      c.sections=u.sections;
      c.pieces=u.sections?.map(s=>s.count)||Array.from({length:c.platoons},(_,i)=>Math.floor(u.pieces/c.platoons)+Number(i<u.pieces%c.platoons));
      if(u.kind==="recon"){
        Object.assign(c,{vehicle:"wheeled",noVehicleHQ:true,note:u.note||"The platoons show the listed armoured cars. Crews are illustrative."});
      }else c.note=u.sections?u.note:`The return lists ${u.pieces} weapons. The section sizes, crews and weapon profiles are illustrative.`;
    }
    if(slug==="tanzania"&&force==="de"&&u.kind==="inf"){
      Object.assign(c,{platoons:3,groups:5,sizes:[11,11,11,11,11],command:4});
      c.note="Each platoon had about 50–60 askari under an officer and NCOs. The five groups of eleven illustrate that range.";
    }
    if(camelCorps&&u.kind==="cav"&&/camel/i.test(u.title)){
      Object.assign(c,{camel:true,noVehicleHQ:true,note:"The mounted figures represent camel riders. Patrol sizes and groupings are illustrative."});
    }
    if(slug==="somalia"&&y===1935&&u.kind==="art"&&/camel/i.test(u.title)){
      Object.assign(c,{strength:2,platoons:2,note:"Four guns with representative crews. Camels carried the equipment on the march."});
    }
    if(slug==="sudan"&&y===1940&&u.kind==="mg"){
      Object.assign(c,{truckGuns:true,note:"Vans and trucks carried the machine gunners. Three mobile sections illustrate one possible grouping."});
    }
    if(["sudan","south-sudan"].includes(slug)&&y===1942&&u.kind==="inf"){
      Object.assign(c,{platoons:3,hq:12,groups:3,command:5,sizes:[11,11,11]});
      c.note="Each platoon had a five-man headquarters and three sections of eleven. The company headquarters figures are illustrative.";
    }
    if(slug==="gambia"&&y===1923&&u.kind==="inf"){
      Object.assign(c,{platoons:3,hq:14,groups:4,command:4,sizes:[11,11,11,11]});
      c.note="The establishment gives three platoons and 158 personnel. The allocation of 14 at headquarters and 48 per platoon is illustrative.";
    }
    if(slug==="monaco"&&u.kind==="guards")return {...c,note:"The illustration shows a single palace guard detail based on later documented practice. It does not give the strength of the whole company."};
    if(slug==="vatican-city"&&u.short==="SG")return {...c,note:y===1943?"The Guard had 62 men. The split illustrates the maximum of 37 posted at once.":"The figures show the authorised Swiss Guard establishment under the regulations then in force."};
    if(slug==="iceland"&&y===1941&&u.kind==="armor"){
      c.platoons=2;
      c.note="The third platoon remained behind. Tank and crew numbers for the two deployed platoons are illustrative.";
    }
    if(slug==="brazil"&&u.kind==="mg"&&u.note==="Nine guns")Object.assign(c,{platoons:3,strength:3});
    if(slug==="brazil"&&u.kind==="heavy"&&u.note==="Four pieces")Object.assign(c,{platoons:2,strength:2});
    if(slug==="bolivia"&&y===1932&&u.kind==="inf"){
      Object.assign(c,{platoons:3,groups:3,command:2,hq:4,sizes:[10,10,10]});
      c.note="The account gives 100 men per company. This diagram illustrates one possible division into headquarters and three platoons.";
    }
    if(slug==="bolivia"&&y===1967&&u.kind==="inf"){
      Object.assign(c,{platoons:3,groups:4,sizes:[9,9,9,9],rangers:true});
      c.note="Three rifle platoons each have three rifle squads and a weapons squad, all nine strong. The fourth platoon serves 82 mm mortars. Headquarters and mortar crews are illustrative.";
    }
    const description=[u.title,u.note].join(" ");
    if(slug==="san-marino"&&u.short==="AR"&&u.kind==="art"){
      Object.assign(c,{platoons:2,weapon:"gun",strength:1});
      c.note="Two 75 mm Krupp field guns for saluting duties. The crew groups are illustrative.";
    }
    if(slug==="latvia"&&y===1915&&u.kind==="inf"){
      Object.assign(c,{platoons:4,groups:4,hq:11,command:8,sizes:[14,14,14,14]});
      c.note="The battalion establishment gives 267 personnel per company. This illustration divides them between a headquarters of 11 and four platoons of 64.";
    }
    if(["estonia","latvia"].includes(slug)&&u.kind==="inf"&&/^\d+ bayonets$/.test(u.note)){
      const strength=parseInt(u.note);
      c.platoons=strength>126?4:3;
      c.groups=c.platoons;
      const groups=c.platoons*c.groups;
      c.rifles=Array.from({length:groups},(_,i)=>Math.floor(strength/groups)+Number(i<strength%groups));
      c.note=`The squad rows show the ${strength} bayonets in the field return. Their distribution and the separate headquarters figures are illustrative.`;
    }
    if(slug==="estonia"&&u.kind==="mg"&&u.note==="Four platoons"){
      c.platoons=4;
      c.note="The return lists four machine gun platoons. The crews and guns illustrate the role of each platoon.";
    }
    if(gun(u.kind)&&["albania","estonia","serbia","georgia"].includes(slug)){
      const total=/^Two (65|75|six-inch)/.test(u.note)?2:
        /^(Four (light )?guns|Two 57 mm and two 88 mm)/.test(u.note)?4:u.note==="Eight guns"?8:0;
      if(total){
        c.platoons=total===8?4:2;
        c.strength=total/c.platoons;
        c.note=`The battery has ${total} guns. The section grouping and crew sizes are illustrative.`;
      }
    }
    if(slug==="cyprus"&&u.kind==="train"&&/pack transport/i.test(description)){
      c.pack=true;
      c.note="Mule teams carried supplies over mountain tracks. The figures illustrate the work of the company.";
    }
    if(slug==="greece"&&u.note==="Three rifle platoons and one weapons platoon"){
      c.weapons=true;
      c.note="Three rifle platoons and one weapons platoon. The weapons and crews illustrate their roles.";
    }
    if(slug==="hungary"){
      if(u.kind==="mg"&&/^Nine /.test(u.note))Object.assign(c,{platoons:3,strength:3});
      if(u.kind==="mg"&&/^Eight /.test(u.note))Object.assign(c,{platoons:2,strength:4});
      if(gun(u.kind)&&/^Four /.test(u.note))Object.assign(c,{platoons:2,strength:2});
    }
    if(slug==="romania"&&y===1941&&u.kind==="mg"&&/Eight machine guns/.test(u.note))c.mixedWeapons=true;
    if((bulgarian||slug==="hungary")&&u.kind==="armor"){
      const total=({"Fourteen tanks":14,"Ten tanks":10})[u.note]||parseInt(u.note);
      if([7,8,9,10,13,14,15,16].includes(total)){
        assignTanks(c,total);
        c.note="The return lists "+total+" vehicles. The diagram illustrates how they could be divided between headquarters and "+c.platoons+" platoons.";
      }
    }
    if(reduced){
      const strength=parseInt(u.note);
      if(u.kind==="inf"){
        c.sizes=[4,4,4];
        c.hq=strength-45;
        c.command=3;
      }else{
        c.platoons=2;
        c.strength=u.kind==="at"?1:2;
        c.crew=u.kind==="mg"?3:u.kind==="mortar"?6:4;
        c.hq=strength-c.platoons*c.strength*c.crew;
      }
      c.note="The figures total "+strength+" personnel from the battalion return. Their allocation to headquarters, squads and crews is illustrative.";
    }
    if(!u.pieces&&gun(u.kind)&&(/^(Six |6x )/i.test(u.note||"")||description.includes("6x M109"))){
      c.platoons=3;c.strength=2;
    }
    if(u.kind==="art"&&/howitzer/i.test(description))c.weapon="howitzer";
    if(u.kind==="armor"&&description.includes("16x"))c.strength=5;
    if(u.kind==="mech"&&description.includes("13x")){
      c.carrier="apc";c.groups=4;c.sizes=[9,9,9,9];
      c.note="One carrier at headquarters and four in each of the three platoons. Crew and dismount figures are illustrative.";
    }
    if(u.kind==="recon"&&/helicopter/i.test(description)){
      c.kind="air";c.vehicle="helicopter";c.strength=2;c.noVehicleHQ=true;
    }
    return c;
  }
  function model(u,unused,ordinal){
    // A dated table can supply its own companies and mixed battalions.
    if(u.establishment)return u.establishment;
    const k=u.kind,attached=[],battalions=[];
    const kpaTanks=slug==="north-korea"&&y===1950&&k==="armor"&&u.level==="reg";
    function tankHQ(title){
      return {...card("hq","HQ",title),vehicle:"t34",crew:5,commandTank:true,note:"One T-34 command tank. The crew figures illustrate a T-34/85 crew."};
    }
    function battalion(seq,reg){
      const n=u.companyStations?.length??u.companies??count(k);
      if(u.deployableOnly){
        return Array.from({length:n},(_,i)=>({
          ...card(k,i+1,"Deployable company "+(i+1),i),
          note:"The plan gives a battalion total of "+u.personnel+" personnel. Company numbers and platoon strengths are illustrative."
        }));
      }
      const children=[kpaTanks?tankHQ("Battalion command tank"):card("hq","HQ",infantry(k)?"Battalion headquarters":"Headquarters")];
      if(u.hqPersonnel){
        children[0].roll=[["Battalion headquarters",u.hqPersonnel,y<1965?"rifle":"soldier"]];
        children[0].note=u.hqPersonnel+" personnel at battalion headquarters.";
      }
      if(u.subunits){
        // A published battalion table supersedes the period's default support companies.
        return children.concat(u.subunits.map((unit,i)=>({...company(unit),i})));
      }
      if(k==="armor"&&slug==="sweden"&&y===1989&&index.current.station.startsWith("Type 63")){
        children.push(card("armor",1,"Tank Company 1"),card("armor",2,"Tank Company 2"),
          card("mech",3,"Armoured Infantry Company 1"),card("mech",4,"Armoured Infantry Company 2"));
        return children;
      }
      if(k==="armor"&&slug==="italy"&&/two Leopard .*one .*mech infantry company/.test(u.note)){
        children.push(card("armor",1,"Tank Company 1"),card("armor",2,"Tank Company 2"),card("mech",3,"Mechanised Infantry Company"));
        return children;
      }
      const type=gun(k)?"Battery":slug==="oman"&&k==="pioneer"?"Squadron":squadron(k)?"Squadron":"Company";
      for(let i=0;i<n;i++){
        const label=commonwealth||slug==="israel"?String.fromCharCode(65+i):String(i+1+(reg?(seq-1)*n:0));
        const child=card(k,label,`${type} ${label}`,i);
        if(u.companyStations){
          const [code,place]=u.companyStations[i];
          child.left=code;
          child.name=place+" "+type;
        }
        if(slug==="australia"&&phase==="interwar"&&y===1927&&k==="cav"){
          child.platoons=2;
          child.note="Two mounted troops per squadron. The numbers of riders and headquarters staff are illustrative.";
        }
        if(u.companyMG===2){
          Object.assign(child,{hq:24,platoons:3,groups:3,command:6,sizes:[11,11,11],attachedGun:2,
            note:"151 personnel including two medium machine gun teams. Each of the three platoons has a six-man headquarters and three sections of eleven."});
        }
        if(kpaTanks){
          Object.assign(child,{vehicle:"t34",crew:5,platoons:1,tanks:[3],note:"Four T-34s per company. The command vehicle and three accompanying tanks illustrate the reported total."});
        }
        if(u.fleet){
          const {model,quantity}=u.fleet;
          child.vehicle=model.toLowerCase();
          child.crew=model==="M24"?5:4;
          assignTanks(child,Math.floor(quantity/n)+Number(i<quantity%n));
          child.note=`The unit received ${quantity} ${model} tanks. Their distribution among companies and platoons is illustrative.`;
        }
        if(slug==="guinea"&&y===1984&&k==="armor"){
          child.vehicle="t55";child.crew=4;
          child.note="A T-55 profile represents the T-54s in Guinea’s mixed inventory. The company allocation is illustrative.";
        }
        if(slug==="cyprus"&&k==="armor"&&u.short==="23"){
          child.vehicle="t34";child.crew=5;
          child.note="T-34/85 medium tanks. The platoon organisation illustrates the parent battalion’s tank companies.";
        }
        if(slug==="cyprus"&&k==="mech"&&u.short==="286"){
          child.carrier="btr152";
          child.note="The carriers represent BTR-152s. Squad strengths and platoon groupings are illustrative.";
        }
        if(slug==="cyprus"&&k==="armor"&&u.short==="26"){
          child.vehicle="t80";child.crew=3;
          child.note="The tank profile represents the T-80U and T-80UK. The number of tanks per platoon is illustrative.";
        }
        children.push(child);
      }
      if(slug==="afghanistan"&&y===1937&&k==="inf")children.push(card("mg","MG","Machine gun company"));
      else if(infantry(k)&&(y>=1939&&y<=1945&&!commonwealth&&!japan&&!swiss||slug==="el-salvador"&&y===1933)){
        children.push(card("mg","MG","Machine gun company"));
        if(redArmy&&y===1941||bulgarian&&y===1944)children.push(card("mortar","M","Mortar company"));
      }else if(infantry(k)&&y>=1943&&!u.companyMG&&!swiss&&!(slug==="oman"&&u.short==="IR")&&!(slug==="malawi"&&y===1984)&&force!=="eplf"&&!(slug==="namibia"&&y===1988&&u.short==="911"))children.push(card("support","S","Support company"));
      return children;
    }
    if(u.level==="reg"&&u.bns!==0){
      attached.push(kpaTanks?tankHQ("Regimental command tank"):card("hq","HQ","Regimental headquarters"));
      const total=u.bns??(mounted(k)?1:3);
      for(let i=1;i<=total;i++){
        battalions.push({left:i,name:ordinal(i)+" Battalion",children:battalion(i,true)});
      }
      if(bulgarian&&infantry(k)&&y===1944)attached.push(card("signal","S","Signals company"));
      if(redArmy&&infantry(k)&&y===1941)attached.push(card("signal","S","Signals company"),card("pioneer","E","Engineer company"));
    }else if(["reg","bn"].includes(u.level))attached.push(...battalion(1,false));
    else if(u.level==="co")attached.push(company(u));
    if(u.origin){
      const badges=index.unitBadges(u.origin);
      for(const card of attached)card.badges=badges;
      for(const bn of battalions)for(const card of bn.children)card.badges=badges;
    }
    return {attached,battalions};
  }
  function panels(c,{team:line,equipment}){
    const team=(n,x,y,w,h)=>n<=14?line(n,x,y,w,h):
      team(Math.ceil(n/2),x,y,w,h/2)+team(Math.floor(n/2),x,y+h/2,w,h/2);
    const k=c.kind;
    const supply=y<1916?"wagon":y<1954?"truck":"cargo";
    const cells=[];
    function add(kind,body,number="",level=number&&number!=="HQ"?"platoon":"section"){cells.push({kind,body,number,level});}
    const make=(role,n,crew=4)=>{
      const alt={bmp:"bmp1",t80:"t80",ifv:"bmp1",apc:"btr",challenger:"t72",centurion:"t72",wheeled:"brdm",helicopter:"mi8",launcher:"sa8",lightgun:"d30",sp122:"2s1",sovietMortar:"2s12"}[role];
      if(!alt||y<1973||!(role==="bmp"||role==="t80"||sovietEquipment||["egypt","syria","iraq"].includes(slug)))return equipment(role,n,crew);
      const h=419/n;
      return row(n,i=>`<image href="../soviet/art/${alt}.png" x="18" y="${10+h*i}" width="300" height="${h-14}"/>`+
        team(crew,340,10+h*i,314,h-16));
    };
    const headquarters=c.hqVehicle||(c.vehicle&&!mounted(k)&&!c.noVehicleHQ?c.vehicle:
      c.kind==="mech"&&(jna||c.carrier==="apc"&&slug==="italy")?c.carrier:"");
    add(k,headquarters?make(headquarters,1,c.crew):c.hq?team(c.hq,60,68,580,278):row(2,i=>team(6,70,15+i*197,558,171)),"HQ");
    if(c.attachedGun)add("mg",make("mg",Number(c.attachedGun),c.attachedGun===2?5:4),"","section");
    if(c.vehicle==="casspir"||c.carrierGroup){
      for(let i=1;i<=c.platoons;i++)add(k,make(c.vehicle,c.strength,c.crew),i);
    }else if(c.camel){
      for(let i=1;i<=3;i++)add("cav",row(3,r=>row(4,j=>art("camel",15+j*158,8+138*r,152,135))),i);
    }else if(c.truckGuns){
      for(let i=1;i<=3;i++)add("mg",art("truck",20,10,305,185)+team(4,330,10,333,185)+art("lmg",20,220,305,160)+team(3,330,220,333,160),i,"section");
    }else if(c.antiTankHQ){
      add("at",make("at",2,4),"AT","platoon");
    }else if(c.servicePersonnel){
      const n=c.servicePersonnel,rows=Math.ceil(n/13),h=420/rows;
      add("hq",row(rows,i=>team(Math.floor(n/rows)+Number(i<n%rows),35,10+i*h,630,h-6)));
    }else if(c.commandTank){
      add("signal",make("radio",1,2),"","section");
    }else if(infantry(k)){
      for(let i=1;i<=c.platoons;i++){
        const p=commonwealth?c.platoons*c.i+i:i;
        const h=339/c.groups;
        add(k,team(c.platoonHQ?.[i-1]??c.command??4,180,6,339,76)+row(c.groups,j=>{
          const top=89+h*j,x=c.carrier||c.gunPlatoon||c.lightGuns?338:173;
          const width=Math.min(80,h);
          const icon=mini(c.branches?.[j]||(c.rangers&&j===3?"mg":k),commonwealth?"section":"squad",j+1,p,87-width/2,top+h*.25,width);
          const vehicle=c.gunPlatoon||c.lightGuns?art("lmg",162,top,162,h-8):!c.carrier?"":sovietEquipment&&y>=1973&&c.carrier==="ifv"?
            `<image href="../soviet/art/bmp1.png" x="162" y="${top}" width="162" height="${h-8}"/>`:art(c.carrier,165,top,162,h-8);
          return icon+vehicle+team(c.rifles?.[(i-1)*c.groups+j]??c.sizes[j],x,top,685-x,h-8);
        }),p);
      }
      if(c.machineGunPlatoon){
        add("mg",team(1,326,0,50,62)+row(2,j=>{
          const top=70+j*182;
          return `<image href="../soviet/art/bmp1.png" x="14" y="${top}" width="246" height="160"/>`+
            team(8,270,top,410,97)+row(3,x=>art("mg",270+132*x,top+102,130,62));
        }),4);
      }
      if(c.gunPlatoon)add("mg",make("mg",3,4),"4");
      if(c.rangers)add("mortar",make("m81",2,5),"4");
      if(c.weapons)add("mg",art("mg",22,16,284,180)+team(4,340,16,330,180)+art("m81",22,218,284,180)+team(4,340,218,330,180),"4");
    }else if(c.amoun){
      add("signal",make("radar",1),"","section");
      add("aa",make("launcher",2),1,"section");
      add("aa",make("flak",2),2,"section");
    }else if(c.mixedWeapons){
      add("mg",make("mg",4),1);
      add("mg",make("mg",4),2);
      add("mortar",make("tube",3),3);
      add("mortar",make("tube",3),4);
    }else if(c.platoonLeader){
      for(let i=1;i<=c.platoons;i++)add(k,team(1,5,170,45,95)+
        '<g transform="translate(52 0) scale(.92 1)">'+make(c.weapon,c.strength,c.crew)+'</g>',i);
    }else if(c.vehicle||c.weapon){
      for(let i=1;i<=c.platoons;i++)add(k,mounted(k)?row(4,j=>art("mounted",18,8+106*j,650)):
        make(c.carrierPlatoon&&i===3?"apc":c.sections?.[i-1].profile||c.weapon||c.vehicle,c.pieces?.[i-1]||c.tanks?.[i-1]||c.strength||3,c.crew||(k==="armor"?4:5)),i,c.echelon||(c.weapon&&gun(k)&&k!=="mortar"?"section":"platoon"));
    }else if(c.pack){
      for(let i=1;i<=3;i++)add(k,make("pack-animal",3,2),i);
    }else if(k==="hq"){
      add("signal",make(y<1945?"wire":"radio",2));
      add("medical",make("stretcher",2));
      add("train",make(supply,2));
    }else if(k==="support"){
      add("mg",make("mg",3));
      add("mortar",make(y<1950?"tube":"m81",3));
      add("at",make(y<1960?"at":"light",3));
    }else{
      const asset={signal:y<1945?"wire":"radio",pioneer:y<1942?"cart":"dozer",air:y<1946?"biplane":"helicopter",medical:y<1950?"stretcher":"ambulance2"}[k]||supply;
      for(let i=1;i<=3;i++)add(k,make(asset,3),i);
    }
    return cells;
  }
  index.establishment={model,panels};
})();
