"use strict";
(()=>{
  const era=document.querySelector("main").dataset.era;
  const names={interwar:"Interwar Army",manchuria:"Manchuria","china-war":"War in China","pacific-war":"Pacific War"};
  const early=era==="interwar"||era==="manchuria";
  const context={
    1918:"Use this final wartime roster as a starting point for the interwar reductions. Select a formation to follow it into the next year.",
    1919:"Follow the new divisional arrangement in Korea and the Japanese expedition in Siberia.",
    1922:"Compare infantry battalions before and after the peacetime reductions. The surviving companies kept their old numbers.",
    1925:"The Army disbanded the 13th, 15th, 17th and 18th Divisions. Search by regiment to trace the remaining units.",
    1931:early&&era==="interwar"?"The final interwar roster shows the home formations. Continue to Manchuria for the field operation at Mukden.":
      "Compare the home roster with the Japanese forces in Manchuria in September.",
    1937:early?"The roster covers the peacetime organization before July. War in China follows the subsequent mobilization.":
      "These records cover the expansion that followed the fighting in July. The Manchuria period shows the earlier peacetime organization.",
    1939:"Compare the forces on the Mongolian frontier with formations serving in China.",
    1941:"The opening Pacific offensives drew troops from across the empire. Search for a regiment or select a campaign to trace its assignment.",
    1945:"The annual directory includes formations active earlier in the year. The regional records show commands listed in Japan’s end-of-war repatriation register."
  };
  const kinds={
    campaign:["Campaigns"],area:["Area armies"],army:["Field armies"],guards:["Imperial Guard"],
    inf:["Infantry divisions and brigades"],armor:["Tank formations"],airborne:["Airborne troops"],
    mixed:["Independent mixed brigades"],cav:["Cavalry"],art:["Field artillery"],heavy:["Heavy artillery"],
    support:["Specialist troops"],air:["Army aviation"],command:["Garrisons and commands"],navy:["Naval forces"],
    station:["Army by region"],navalStation:["Navy by region"]
  };
  function records(y){
    if(y===1918)return [...JPDivisions(y),...JPIndependent(y),...JPCampaigns(y),...JPNavy(y)];
    const home=early?JPInterwar(y):[...JPWartime(y),...JPBrigades(y)];
    const shared=(y===1931&&era==="interwar")||(y===1937&&early);
    const all=[...home,...(shared?[]:JPOperations(y)),...(shared?[]:JPFleets(y))];
    if(y===1945){
      const ids=new Set(all.map(d=>d.id));
      for(const d of JPStations()){
        for(const g of d.groups)for(const u of g.units)if(!ids.has(u.link))delete u.link;
        all.push(d);
      }
    }
    // Link a deployed mixed brigade to its own annual roster if one survives.
    for(const d of all)if(d.id.startsWith("op-")){
      for(const g of d.groups)for(const u of g.units){
        if(u.level==="list"&&/Independent Mixed Brigade$/.test(u.title)&&home.some(v=>v.id==="imb"+u.short))u.link="imb"+u.short;
      }
    }
    return all;
  }
  function references(d,cite){
    const units=d.groups.flatMap(g=>g.units).filter(u=>["reg","bn","co"].includes(u.level));
    if(!units.length)return;
    if(early){
      cite("Hubert Foster · Organization, How Armies Are Formed for War, Japanese formations","https://www.gutenberg.org/files/54859/54859-h/54859-h.htm");
      cite("Japanese artillery and machine gun establishments","https://mltr.ganriki.net/unc0091k.html");
      cite("U.S. military observers in Manchuria · earlier wartime infantry establishment, p. 58","https://upload.wikimedia.org/wikipedia/commons/0/09/Reports_of_military_observers_attached_to_the_armies_in_Manchuria_during_the_Russo-Japanese_War_.._%28IA_reportsmilitary00stafgoog%29.pdf#page=71");
    }
    if(!early||units.some(u=>u.kind==="armor"||u.kind==="recon")){
      cite("U.S. War Department · Handbook on Japanese Military Forces, chapter III, field organization and equipment","https://www.ibiblio.org/hyperwar/Japan/IJA/HB/HB-3.html");
      cite("George Nafziger · Japanese triangular division, subordinate arms and company tables","https://www.generalstaff.org/NAF/Pt_I_1939-1940/939jxaf.pdf");
    }
    if(!early&&d.year<=1939)cite("Edward Drea · Nomonhan, Japanese infantry establishments, pp. 16–17","https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Drea-Nomonhan.pdf#page=29");
  }
  const boundaries={
    interwar:{1918:["wwi",1918,"World War I"],1931:["manchuria",1931,"Manchuria"]},
    manchuria:{1931:["interwar",1931,"Interwar Army"],1937:["china-war",1937,"After July 1937"]},
    "china-war":{1937:["manchuria",1937,"Before July 1937"],1940:["pacific-war",1941,"Pacific War"]},
    "pacific-war":{1941:["china-war",1940,"War in China"]}
  };
  window.JapanPeriod={era,early,ex:names[era],kinds,context,records,references,boundary:boundaries[era]};
})();
