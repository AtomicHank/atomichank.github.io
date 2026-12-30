"use strict";
(function(cw) {
  cw.modernSources = [
    ["Army University Press · The Brigade, Force XXI and interim brigades", "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf#page=119"],
    ["Army University Press · Early heavy brigade combat teams", "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/AnArmyAtWar_ChangeInTheMidstOfConflict.pdf#page=47"],
    ["U.S. Army · Brigade reorganization and the third maneuver battalion", "https://www.army.mil/article/106373"],
    ["Battle Order · Armored and mechanized combined arms battalions, 2016", "https://www.battleorder.org/usa-cab-2016"],
    ["U.S. Army · Multinational Interoperability Reference Guide, brigade organizations", "https://api.army.mil/e2/c/downloads/2024/10/21/f6ec8d7b/16-18-multinational-interoperability-reference-guide-handbook-jul-16-public.pdf#page=105"]
  ];

  // Generic battalions beneath a dated brigade are examples. Conversions took
  // several years. Never infer a numbered battalion's assignment from a model.
  function brigadeTeam(name,r,y,model) {
    const stryker = /Stryker/.test(name);
    const armored = /Heavy|Armored/.test(name) || (!/Infantry|Airborne|Stryker/.test(name) &&
      ["mechanized","armor"].includes(cw.base(r)));
    const role = stryker ? "stryker" : armored ? "armor" : "infantry";
    const expanded = y >= 2015;
    const team = stryker ? "Stryker" : armored ? y<2012 ? "Heavy" : "Armored" : "Infantry";
    const children = [];
    const company = (name,role,tag,kind) => ({name,role,tag,kind});
    const hq = (noun="Company",kind) => company("Headquarters "+noun,"headquarters","HQ",kind);
    const line = (letters,role,noun="Company",kind) => [...letters].map(l=>company(noun+" "+l,role,l,kind));
    const add = (name,role,units,level="battalion") => children.push({name,role,level,children:units,model:true});
    add("Brigade headquarters","headquarters",[hq()],"company");
    for (let n=1; n<=(expanded || stryker ? 3 : 2); n++) {
      if (armored) {
        const focus = y<2016 ? "Balanced" : n===3 ? "Mechanized" : "Armor";
        const companies = focus==="Balanced" ? ["AB","CD"] : focus==="Armor" ? ["A","BC"] : ["AB","C"];
        add("Combined Arms Battalion "+n+" · "+focus,focus==="Mechanized" ? "mechanized" : "armor",
          [hq("Company","heavyHQ"),...line(companies[0],"mechanized","Rifle Company"),...line(companies[1],"armor","Tank Company")]);
      } else {
        const troops = [hq("Company",stryker ? "strykerHQ" : "lightHQ"),...line("ABC",role)];
        if (!stryker) troops.push(company("Company D · Weapons","weapons","D","assault"));
        add((stryker ? "Stryker " : "")+"Infantry Battalion "+n,role,troops);
      }
    }
    add("Cavalry Squadron","cavalry",[hq("Troop"),...line("ABC","cavalry","Troop",role)]);
    add("Field Artillery Battalion","artillery",[hq("Battery"),...line(expanded || stryker ? "ABC" : "AB","artillery","Battery",role)]);
    const engineers = [hq(),...line(expanded ? "AB" : "A","engineer","Engineer Company"),
      company("Signal Company","signal","S"),company("Military Intelligence Company","headquarters","MI")];
    if (stryker && !expanded) {
      add("Separate companies","engineer",engineers.slice(1),"company");
    } else add(expanded ? "Brigade Engineer Battalion" : "Special Troops Battalion","engineer",engineers);
    add("Brigade Support Battalion","support",[hq(),company("Distribution Company","support","A"),
      company("Maintenance Company","maintenance","B"),company("Medical Company","medical","C"),
      company("Forward Support Company · Example","support","FS")]);
    return {name,role,level:"brigade",children,model,team:team+" organization"};
  }
  cw.brigadeTeam = brigadeTeam;
})(window.coldWar);
