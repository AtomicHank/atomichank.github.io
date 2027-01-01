"use strict";
(()=>{
  const era=document.querySelector("main").dataset.era;
  const periods={
    postwar:["Postwar Reorganization",{1945:["pacific-war",1945,"Wartime Japan"],1954:["cold-war",1954,"Cold War"]}],
    "cold-war":["Cold War",{1954:["postwar",1954,"Postwar Reorganization"],1991:["post-cold-war",1991,"Post-Cold War"]}],
    "post-cold-war":["Post-Cold War",{1991:["cold-war",1991,"Cold War"],2018:["modern",2018,"Modern Self-Defense Forces"]}],
    modern:["Modern Self-Defense Forces",{2018:["post-cold-war",2018,"Post-Cold War"]}]
  };
  const [ex,boundary]=periods[era];
  const kinds={
    civil:["Demobilization and repatriation"],joint:["Joint operations"],command:["Ground force commands"],
    army:["Regional armies"],inf:["Infantry divisions, brigades and districts"],mixed:["Combined brigades"],
    mech:["Mechanized formations"],armor:["Armored formations"],airborne:["Airborne troops"],
    amphibious:["Amphibious forces"],art:["Field artillery"],aa:["Air defense artillery"],pioneer:["Engineers"],
    air:["Ground aviation"],navy:["Maritime forces"],airforce:["Air commands, wings and squadrons"],
    space:["Space operations"],mission:["Overseas missions"]
  };
  const context={
    1945:"These records begin after Japan’s surrender. Use the link below the directory to return to the wartime formations.",
    1950:"The new National Police Reserve organized four district headquarters in December. The regimental rosters begin in 1951.",
    1952:"The National Safety Force succeeded the police reserve. The maritime records trace the transition from minesweeping to a new guard force.",
    1954:"Japan established the three Self-Defense Forces on 1 July. Compare the ground districts, the Self Defense Fleet and the first flying schools.",
    1962:"Thirteen divisions replaced the district and combined brigade system. Follow an infantry regiment to see its companies.",
    1981:"The 7th Division became an armored division. Open its roster to compare tank regiments and mechanized infantry.",
    1991:"Follow the minesweeping force to the Persian Gulf or compare the home formations of the three services.",
    2011:"Open Joint Task Force Tohoku to follow the three services’ earthquake relief work. The overseas roster also covers the first dispatch to South Sudan.",
    2018:"Ground Component Command and the Amphibious Rapid Deployment Brigade joined the new organization of the ground force.",
    2024:"Follow the response to the Noto Peninsula earthquake or open a parent formation for its home organization.",
    2025:"Open Joint Operations Command to follow the three services’ operational commands.",
    2026:"Compare the new Fleet Surface Force and Space Operations Wing with earlier commands, or find a ground formation by regiment or station."
  };
  for(let y=1946;y<1950;y++)context[y]="Follow the civilian authorities handling demobilization and repatriation, and the seagoing forces clearing mines.";
  function records(year){
    const ground=year<1950?[]:year<1991?window.JPGroundEarly(year):window.JPGroundLate(year);
    return [...ground,...window.JPMaritime(year),...window.JPAir(year),...window.JPMissions(year)];
  }
  function note(d,charts){
    if(d?.id==="sea-air")return "The roster covers selected naval air units and bases. Profiles represent aircraft families and changes of equipment could take several years.";
    if(d?.kind==="navy")return "Profiles indicate vessel types. The ship lists cover the formations and dates identified in each group. Ships can appear in both fleet and subordinate records.";
    if(d?.kind==="airforce")return "Aircraft profiles represent aircraft families. The roster follows the principal flying units and omits many support sections. Conversion years can include more than one aircraft type.";
    if(charts.length)return "The named units form the roster. The diagrams reconstruct typical company layouts where records omit internal details. Company numbers indicate sequence. The soldiers, vehicles, gun crews and aircraft illustrate roles and relative grouping. Their counts do not establish actual strength or equipment holdings.";
    return "The roster stops at the level identified in the sources. Follow a linked unit to see its own organization.";
  }
  function references(d,cite){
    if(d.groups.some(g=>g.units.some(u=>["inf","mech","motor","mortar","amphibious","airborne"].includes(u.kind)))){
      cite("Ground Self-Defense Force · infantry weapons and mortars","https://www.mod.go.jp/gsdf/equipment/fire/index.html");
    }
    if(d.year<1962)cite("National Institute for Defense Studies · early regiments and the transition to divisions","https://www.nids.mod.go.jp/publication/kiyo/pdf/bulletin_j22_1_7.pdf#page=7");
    else if(d.groups.some(g=>g.units.some(u=>["inf","mech","motor","airborne","amphibious"].includes(u.kind)))){
      cite("MAMOR · infantry regiments and companies","https://mamor-web.jp/_ct/17510014");
      cite("Harukaze · squads, platoons and company organization","https://harukaze.tokyo/2019/08/25/buntaisyotai/");
    }
  }
  window.JapanPeriod={era,ex,postwar:true,boundary,kinds,context,records,note,references};
})();
