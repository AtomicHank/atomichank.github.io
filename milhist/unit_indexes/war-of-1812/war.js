// U.S. forces, 1812–15. Keep the dated returns separate from paper strengths.
(() => {
  "use strict";
  const era = "war-of-1812";
  const militia = ["Militia Act of May 8, 1792 · §§3–4",
    "https://www.govinfo.gov/content/pkg/STATUTE-1/pdf/STATUTE-1-Pg271.pdf#page=2"];
  const drill = ["U.S. Army · Staff Ride Handbook for the Niagara Campaign, pp. 8–10",
    "https://www.armyupress.army.mil/Portals/7/educational-services/staff-rides/StaffRideHB_NiagaraCampaign1812-1814.pdf#page=20"];
  const changes = ["Additional company officers and sergeants · January 20, 1813",
    "https://www.govinfo.gov/content/pkg/STATUTE-2/pdf/STATUTE-2-Pg791-2.pdf"];
  const infantry = ["U.S. infantry and light dragoons · June 26, 1812",
    "https://www.govinfo.gov/content/pkg/STATUTE-2/pdf/STATUTE-2-Pg764-2.pdf"];
  const ny = ["New York adjutant general · Organization under the act of March 29, 1809",
    "https://museum.dmna.ny.gov/application/files/7415/8014/9743/AG_Report_1883.pdf#page=124"];
  const {sources:armySources} = window.regulars1812;
  const months = "January February March April May June July August September October November December".split(" ");
  function dateOrder(record) {
    const m = months.findIndex(month=>record.date.includes(month));
    return m*32 + (m < 0 ? 0 : parseInt(record.date,10) || 0);
  }
  function registerReturns(roster, records) {
    for (const record of records) {
      const y = record.year;
      const ref = roster.sources.push(record.sources[0])-1;
      for (const [path,units] of record.groups) {
        for (const [name,detail,id] of units) {
          const [code,key] = id.split(":");
          if (code === "US") continue;
          const state = roster.states[code];
          const [arm,size] = key.split("-");
          if (size !== "reg" && !(size === "co" && record.battle === "Pennsylvania Volunteer Corps")) continue;
          const same = state.units.find(([a,b,title,,,marker]) =>
            a <= y && y <= b && marker === key && (title === name || (code === "NY" && y===1812 && key==="inf-reg-19")));
          if (same) continue;
          const service = size === "co" ? "Volunteers" :
            ({art:"Artillery",cav:"Cavalry",light:"Riflemen"})[arm] || (/Volunteer/.test(name) ? "Volunteers" : "Militia");
          state.units.push([y,y,name,service,[record.date,path.join(" / "),detail].filter(Boolean).join(" · "),key,ref]);
        }
      }
    }
  }

  let stateMarker;
  const marker = id => {
    const [code,key] = id.includes(":") ? id.split(":") : ["US",id];
    return stateMarker(code,key);
  };
  async function init() {
    const {eras,tables,stateRoster:roster} = window.usOrders;
    const army = window.regulars1812;
    const offset = roster.sources.length;
    roster.sources.push(...army.sources);
    roster.states = {US:{name:army.name,units:army.units.map(row=>[...row.slice(0,6),row[6]+offset])},...roster.states};
    const additions = window.stateArms1812;
    const start = roster.sources.length;
    roster.sources.push(...additions.sources);
    for (const [code,rows] of Object.entries(additions.states)) {
      for (const row of rows) roster.states[code].units.push([...row.slice(0,6),start+row[6]]);
    }
    roster.note = "Present-day state and district flags identify each unit’s geographic origin. " + army.note + " " + roster.note;
    stateMarker = await window.stateMarkers(15,window.usOriginFlags);
    if (window.troop1775) await window.troop1775.ready;

    // Keep the original Army histories for the two expanded battle pages
    // and their bookmarks. Each Nafziger page links to the local archive.
    const history = new Map();
    for (let i=tables.length-1; i>=0; i--) {
      const t = tables[i];
      if (t.era !== era) continue;
      if (t.battle) {
        history.set(t.battle,t.sources);
        tables.splice(i,1);
      } else {
        t.sources.push(infantry,drill,militia);
        if (!t.years.includes(1812)) t.sources.push(changes);
      }
    }
    const records = [...window.early1812,...window.niagara1812,...window.districts1812]
      .sort((a,b)=>a.year-b.year || dateOrder(a)-dateOrder(b));
    for (const r of records) {
      const pdf = window.usField.source(["George F. Nafziger · " + r.file.slice(0,-4),r.file]);
      r.sources = [pdf,...(r.sources || []),...(history.get(r.battle) || [])];
      const icon = r.groups.flatMap(([,rows])=>rows).find(row=>row[2].includes("-reg")) || r.groups[0][1][0];
      tables.push({...r,era,years:[r.year],icon:icon[2]});
    }
    registerReturns(roster,records);
    window.armReturns1812.register(roster,records);
    roster.note += " Named troops and batteries can also appear within their parent formations. Count them only once.";
    const group = eras[era];
    group.guide = "Choose a year to see infantry, cavalry and artillery together under the U.S. Regular Army, states and territories. Battle orders and field returns show U.S. forces under their commanders on the dates listed.";
    for (let y=1812; y<=1815; y++) {
      group.stateUnits[y] = Object.values(roster.states).reduce((n,s)=>n+s.units.filter(([a,b])=>a<=y && b>=y).length,0);
    }
    for (const s of Object.values(roster.states)) {
      if (s !== roster.states.US) s.units.sort((a,b)=>a[2].localeCompare(b[2],"en",{numeric:true}));
    }
    return true;
  }

  function subtitle([,,name,service,,key],kind) {
    if (!/militia|volunteer/i.test(service)) return service;
    if (key.startsWith("cav-") && /mounted/i.test(name)) kind = "Mounted troops";
    if (key.startsWith("light-")) kind = "Riflemen";
    return [kind,service].filter(Boolean).join(" · ");
  }

  // Period infantry dress in the shared black, transparent figure style.
  const shako = new Path2D("M26 32 L22 8 L55 7 L55 26 L67 31 L65 33 L52 32 L39 33 L34 36Z M20 7 L57 5 L58 9 L21 11Z M50 9 Q45 2 52 0 Q59 1 54 9Z");
  const roundHat = new Path2D("M12 30 L27 27 L29 11 L51 10 L55 27 L70 28 L69 32 L50 33 L27 35 L12 33Z");
  const coattails = new Path2D("M19 97 L39 117 L28 145 L8 153 L15 135Z");
  const warModel = {
    regular:[106,4,6,90], later:[108,5,6,90],
    rifle:[82,4,4,68], rifle1813:[84,5,4,68], rifle1814:[106,5,4,90],
    militia:[77,4,4,64], peace:[81,4,4,68]
  };
  function model(year, code="US", arm="inf", peace=false) {
    const rifle = arm === "light";
    const key = peace ? "peace" : code !== "US" ? "militia" :
      rifle ? (year===1812 ? "rifle" : year===1813 ? "rifle1813" : "rifle1814") :
        year===1812 ? "regular" : "later";
    const [total,sgts,cpls,privates] = warModel[key];
    const officers = total - sgts - cpls - privates - 2;
    const hq = [...Array(officers-2).fill("officer"),...Array(sgts-4).fill("rifle"),"drummer","fifer"];
    const perSection = (total-hq.length-2)/4;
    const sections = [Math.ceil(perSection),Math.floor(perSection)];
    const description = "The diagram shows " + total + " people. The upper row shows " + hq.length +
      " at headquarters. Each platoon has a leader and two sections of " + (Number.isInteger(perSection) ? perSection : sections.join(" and ")) +
      ". The sections illustrate the headcount. Field strengths varied.";
    const roles = [
      ["Commissioned officers",officers === 3 ? (peace ? "Captain and two lieutenants" : "Captain, lieutenant and ensign") :
        "Captain, " + (officers===4 ? "two" : "three") + " lieutenants and ensign"],
      ["Noncommissioned officers",sgts + " sergeants and " + cpls + " corporals"],
      ["Musicians","2"],["Privates",String(privates)]
    ];
    return {year,total,hq,sections,description,roles,rifle,army:"U.S. Army",
      headgear:code === "US" && !rifle ? shako : roundHat,coattails};
  }
  function annual(table,y) {
    const companies = peace => ({
      name:peace ? "10 infantry companies · March peace establishment" : "10 infantry companies",
      diagram:model(y,"US","inf",peace), units:Array.from({length:10},(_,i)=>["Company "+(i+1),"","inf-co-"+(i+1)])
    });
    const staff = group => ({...group,units:group.units.filter(row=>row[2]!=="inf-co")});
    const wartime = y===1815 ? window.usOrders.tables.find(t=>t.era===era && !t.battle && t.years.includes(1814)) : table;
    const groups = [staff(wartime.groups[0]),companies(false),wartime.groups[1]];
    if (y===1815) {
      groups[0].name = "Wartime regiment · January";
      const peace = companies(true);
      groups[2] = {...groups[2],name:"Each wartime infantry company"};
      groups.push(staff(table.groups[1]),peace,{
        name:"Each peacetime infantry company",
        units:peace.diagram.roles.map(([role,detail],i)=>[role,detail,i ? "inf-unit" : "hq"])
      });
    }
    return groups;
  }
  function companyModel(year,code,arm,detail) {
    const spec = model(year,code,arm);
    const strength = /\b(\d+) men$/.exec(detail);
    if (!strength) return spec;
    const total = Number(strength[1]);
    // The returns give a company total. Keep the two leaders and distribute
    // the remaining rank and file as evenly as possible across four sections.
    const available = total - spec.hq.length - 2;
    const sizes = Array.from({length:4},(_,i)=>Math.floor(available/4)+(i<available%4 ? 1 : 0));
    return {...spec,total,sectionsByPlatoon:[sizes.slice(0,2),sizes.slice(2)],
      description:"The return lists " + total + " men. Headquarters, platoon and section assignments are illustrative."};
  }
  function companyKind(name,key) {
    if (key?.startsWith("art-")) return "Battery";
    if (key?.startsWith("cav-") && !/mounted (?:volunteer )?(?:infantry|riflemen|gunmen)/i.test(name)) return "Troop";
    return "Company";
  }

  function canOpenUnit(name,{key}) {
    return /^(cav|art)-(co|bn)\b/.test(key);
  }

  // Read only explicit gun counts. Calibers and the unit's own number are
  // never equipment quantities. The New Orleans positions also list howitzers.
  function gunCount(detail) {
    const words = {a:1,one:1,two:2,three:3,four:4,five:5,six:6};
    const pieces = /\b(a|one|two|three|four|five|six|\d+) (?:guns?\b|\d+-pounders?\b|[\d.]+-inch howitzer)/gi;
    const total = [...detail.matchAll(pieces)].reduce((n,[,count])=>n+(words[count.toLowerCase()] || Number(count)),0);
    return total || (/brass carronade/i.test(detail) ? 1 : 0);
  }

  function armCompany(unit,year,field,match) {
    const {name,code,arm,key,detail} = unit;
    const parent = window.armReturns1812.parent(match);
    const origin = window.armReturns1812.origin(code,key,name);
    const single = key.split("-")[1] === "co";
    const guns = arm === "art" && single ? gunCount(detail) : 0;
    const combined = field?.battle === "Battle of New Orleans" &&
      /with the Attakapas|included with Ogden/.test(detail);
    const strength = field && single ? Number(/\b(\d+) men\b/i.exec(detail)?.[1] || 0) : 0;
    const dismounted = field && /dismounted/i.test(name + " " + detail);
    const uniform = {headgear:origin === "US" ? shako : roundHat,coattails};
    const person = (c,role,...pos) => window.civilWarCompanies.drawPerson(c,uniform,
      role ? ["","officer","drummer","fifer"][role] : arm==="art" ? "wagoner" : "rifle", ...pos);
    if (combined) {
      const report = field.groups.flatMap(([,rows])=>rows).find(([,text])=>/men with the Attakapas/.test(text));
      const total = parseInt(report[1],10);
      return {title:"Combined strength",roles:{"Ogden and Attakapas":total},total,strength:total,
        description:"The return lists " + total + " men for both units together. It gives no separate figures. Count this group once.",
        combined:"Ogden and the Attakapas Dragoons",contingent:true,person,returnOnly:true,sources:[]};
    }
    let model;
    if (strength || (field && guns)) {
      const description = [strength ? strength + " personnel" : "Crew strength unrecorded",guns && guns+(guns===1 ? " field piece" : " field pieces")]
        .filter(Boolean).join(" · ") + ". The diagram follows this return.";
      model = {title:"Recorded strength",description,total:strength || 0,roles:strength ? {Personnel:strength} : {},
        strength,guns,dismounted,person,contingent:true,returnOnly:true,sources:[]};
    } else {
      model = window.armModels1812.model(year,origin,arm,parent?.[5] || key,name);
    }
    if (arm === "art") model = window.batteries1812.equip(model,origin,detail,guns);
    return {...model,dismounted,person};
  }

  function armPicture(model,unit,label,id) {
    const single = unit.key.split("-")[1] === "co";
    const spec = {...model,arm:unit.arm,name:model.combined || unit.name,title:model.combined ? "Combined return" : label,lines:[],
      number:single ? unit.number || "" : id,parent:single ? unit.code : unit.number || unit.code};
    const draw = pixels=>window.company1775.draw(spec,pixels);
    const description = unit.arm==="cav" ? window.troop1775.description(spec) :
      [model.total && model.total+" figures.",model.guns === 1 ? "One field piece." :
        "Two platoons with " + model.platoons.join(" and ") + " artillery pieces respectively.",model.gunNote].filter(Boolean).join(" ");
    return {formation:true,title:unit.name+" · "+label,description,
      preview:draw(360),original:()=>draw(1500)};
  }

  function establishment(unit,y,field,match) {
    const {code,key,name,detail,arm,number} = unit;
    const local = code !== "US";
    const kind = companyKind(name,key);
    const single = key.split("-")[1] === "co";
    const troops = kind === "Troop";
    const armModel = arm === "cav" || arm === "art" ? armCompany(unit,y,field,match) : null;
    const groups = [];
    const sources = armModel ? [...armModel.sources] : local ? [] : [drill,infantry,...(y>1812?[changes]:[])];
    let note = "";
    const branch = {inf:"Infantry",light:"Riflemen",cav:"Light dragoons",art:"Artillery"}[arm];
    function add(count,label=branch,start=1) {
      groups.push({arm,count,label,letters:Array.from({length:count},(_,i)=>String(i+start))});
    }
    function split(n,size,term="Battalion") {
      for (let i=0;i<n;i++) add(size,term+" "+(i+1),1+i*size);
    }
    const count = field && /\b(\d+) (?:compan(?:y|ies)|troops?)\b/i.exec(detail);
    const mounted = arm==="cav" && !single && window.mounted1812.organization(code,key,match?.[2] || name,y);
    if (single) {
      add(1);
      note = armModel.returnOnly ? armModel.description :
        "The diagram shows a " + (arm==="cav" ? "mounted company" : "company of artillery") +
        " at its illustrative strength of " + armModel.total + ". Field strengths varied.";
    } else if (count) {
      add(Number(count[1]));
      note="The field record gives the number of companies present. The numbers identify their places in this list.";
    } else if (mounted) {
      groups.push(...mounted.groups.map(g=>({...g,arm})));
      note = mounted.note;
      sources.push(...mounted.sources);
    } else if (local) {
      if (!sources.includes(militia)) sources.push(militia);
      if (arm==="cav" && code==="NY") {
        split(2,4,"Squadron");
        note="The New York cavalry model follows the state’s 1809 organization of two squadrons of four troops.";
        sources.push(ny);
      } else if (arm==="art" && code==="NY") {
        split(2,5);
        note="New York organized its artillery regiments in two battalions. Five companies per battalion illustrate the federal militia model. The return omits the company count.";
        sources.push(ny);
      } else {
        split(2,5);
        note="The federal militia plan suggested two battalions of five companies where practical. The positions illustrate that plan. States and volunteer units varied.";
      }
    } else if (arm==="cav") {
      if (number==="2") split(2,6);
      else add(8);
      note=number ? "The two regiments of light dragoons retained separate organizations until the 1814 consolidation." :
        "The March 1814 consolidation brought the light dragoons into one eight-troop regiment.";
      sources.push(armySources[1],armySources[2],armySources[4]);
    } else if (arm==="art") {
      if (key==="art-corps") split(12,4);
      else if (number==="1") split(5,4);
      else if (number) split(2,10);
      else add(10);
      note="The Corps of Artillery replaced the three numbered artillery regiments in 1814. The light artillery regiment remained separate.";
      sources.push(armySources[2],armySources[4],armySources[5]);
    } else {
      add(10);
      note=(field ? "The field record gives no exact company count. " : "") +
        "The ten numbered positions illustrate the authorized regiment. They do not establish which companies mustered together.";
      if (arm==="light") {
        sources.push(armySources[1],armySources[3]);
        if (y<1814) note+=" The rifle company illustration excludes the two cadet positions in the 1808 act.";
      }
    }
    const formation = ["inf","light"].includes(arm) ? model(y,code,arm) : null;
    const staffTable = window.usOrders.tables.find(t=>t.era===era && !t.battle && t.years.includes(Math.min(y,1814)));
    const staff = local ? [["Regimental command","Lieutenant colonel commandant"],["Battalions","One major per battalion"]] :
      staffTable.groups[0].units.filter(row=>row[2]!=="inf-co");
    if (!local && arm==="light") staff[1]=["Staff","Adjutant, paymaster, quartermaster, surgeon and one surgeon’s mate"];
    if (armModel?.gunNote) note += " " + armModel.gunNote;
    if (armModel && !armModel.returnOnly && arm==="cav") note += " The platoons and squads illustrate the distribution of riders.";
    return {groups,sources,note,formation,staff,troops,single,armModel,
      battery:arm==="art" && (single || key==="art-reg"),example:mounted?.example};
  }
  window.war1812 = {init,groups:window.campaignGroups,subtitle,marker,canOpenUnit,companyKind,armPicture,returns:window.armReturns1812,
    originFlags:window.usOriginFlags,model,companyModel,annual,establishment,stateMarker:(code,key)=>stateMarker(code,key)};
})();
