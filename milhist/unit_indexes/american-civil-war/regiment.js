// An annual entry is identified by its exact roster title, state and marker.
// A battle can list the same unit in several commands. Address the original row,
// even when the visitor opens it from a filtered list.
(() => {
  "use strict";
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function link(label, url) {
    const a = el("a", label);
    a.href = url;
    return a;
  }
  const arms = {inf:"Infantry", light:"Light infantry", eng:"Engineers", cav:"Cavalry", art:"Artillery", mixed:"Legion"};
  const letters = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
  const keyOf = (arm,number) => arm + "-reg" + (number ? "-" + number : "");
  const campaign = era => window.usOrders.periodFor(era);
  function annualQuery(code, arm, number, name, size="reg") {
    const q = new URLSearchParams({state:code, unit:name});
    if (arm !== "inf") q.set("arm",arm);
    if (["co","bn","corps","det","unit"].includes(size)) q.set("size",size);
    if (number) q.set("regiment",number);
    return q;
  }
  function destination(base, name, picture, entry, expandable=false) {
    if (entry) {
      const key = typeof picture === "string" ? picture : picture.key;
      if (key.includes("-reg-") || key.endsWith("-reg") || expandable) {
        return base + "&" + new URLSearchParams({entry,unit:name});
      }
    } else if (picture.code) {
      const [arm,size,...ids] = picture.key.split("-");
      if (size === "reg" || size === "corps" || expandable) return base + "&" + annualQuery(picture.code, arm, ids.join("-"), name, size);
    }
    return "";
  }

  function rosterRow(code, key, year, name) {
    const state = window.usOrders.stateRoster.states[code];
    const rows = state?.units?.filter(([from,to,title,,,id]) =>
      from <= year && year <= to && id === key && (!name || title === name)) || [];
    return rows.length === 1 ? rows[0] : null;
  }
  function fieldRow(table,csa,g,i) {
    const group = table.groups[g];
    const tree = Array.isArray(group);
    const row = tree ? group?.[1][i] : group?.units[i];
    if (!row) return null;
    const [name,detail,id,page,companies,reference] = row;
    const key = tree ? id.split(":").pop() : id.replace(/-[A-Z]{2}$/, "");
    const code = tree ? (id.includes(":") ? id.split(":")[0] : "") : id.split("-").pop();
    const [arm,size,number] = key.split("-");
    if (size !== "reg" && !campaign(table.era)?.canOpenUnit(name,{key,code},table.year,table)) return null;
    const context = tree ? group[0].join(" / ") : group.name;
    return {name,detail,code,arm,number,key,page,context,companies,reference};
  }
  function resolve({params,table,csa,y}) {
    const requested = params.get("unit");
    if (table.battle) {
      const entry = params.get("entry");
      if (!/^\d+\.\d+$/.test(entry)) return null;
      const row = fieldRow(table,csa,...entry.split(".").map(Number));
      return row && row.name === requested ? row : null;
    }
    const code = params.get("state"), arm = params.get("arm") || "inf", number = params.get("regiment");
    let key = keyOf(arm,number);
    if (campaign(table.era) && ["co","bn","corps","det","unit"].includes(params.get("size")))
      key = arm + "-" + params.get("size") + (number ? "-" + number : "");
    if (params.has("size") && table.era!=="war-of-1812" &&
        !campaign(table.era)?.canOpenUnit(requested,{key,code},y)) return null;
    const row = rosterRow(code, key, y, requested);
    return row && {name:row[2], detail:row[4], code, arm, number, key, context:""};
  }

  const volunteerTable = ["New York State Military Museum · Volunteer organization",
    "https://museum.dmna.ny.gov/unit-history/conflict/us-civil-war-1861-1865/civil-war-muster-rolls"];
  const companyClerk = ["August V. Kautz · The Company Clerk, §277",
    "https://1stncbattalion.org/images/pdf/The_Company_Clerk.pdf#page=149"];
  const csaAct = ["Confederate statute of March 6, 1861 · Cavalry and infantry",
    "https://dheller.org/Timeline-files/US-Statutes/CSA/cp/Public-Laws-cp-s1.pdf#page=22"];
  const engineerOrder = ["National Archives · General Orders No. 177, October 31, 1862",
    "https://civilwardigital.com/Compiled_Military_Service_Records_Of_Union_Soldiers_Who_Served_With_The_1st_New_York_Engineers-_TOC.pdf#page=5"];
  function establishment(unit, csa, year, field) {
    const {name,detail,context,arm} = unit;
    const single = (branch, count, note, sources = [], ids = letters.slice(0,count), label = arms[branch]) =>
      ({groups:[{arm:branch,count,letters:ids,label}],note,sources});
    if (csa && name === "1st Texas Infantry Regiment" && year >= 1862) {
      return single("inf",12,"The regiment had twelve companies by July 1862. The company letters follow the regimental roster. The Gettysburg return also lists twelve companies.",[
        ["First Bull Run · First Texas Infantry company roster","https://www.firstbullrun.co.uk/Potomac/Reorganised/1st-texas-infantry.html"],
        ["The Civil War in the East · 1st Texas Infantry","https://civilwarintheeast.com/confederate-regiments/texas/1st-texas-infantry/"]
      ]);
    }
    // A field return takes priority over the authorized establishment. When only
    // a count is known, use numbered places rather than assigning company letters.
    const count = field && /^(\d+) companies\b/i.exec(detail);
    if (count) {
      const branch = arm === "mixed" ? (/Cavalry/i.test(context) ? "cav" : "inf") : arm;
      return single(branch, Number(count[1]), "The return gives the company count but omits the letters. The numbers show each company’s place in the list.", [], "");
    }
    if (field && detail === "Companies A and F") {
      return single(arm, 2, "The order of battle identifies these two companies. The annual view covers the full regiment.", [], "AF");
    }
    if (arm === "mixed" || /Hampton.*Legion/i.test(name)) return window.civilWarLegion(name,year,context);
    if (arm === "art" && csa) return window.confederateArtillery(name,year,context);
    const model = field ? "The field record gives no company breakdown. " : "";
    const example = "The letters illustrate the standard organization for this year.";
    if (arm === "cav") {
      return single(arm, csa ? 10 : 12, model + example, csa ? [csaAct] : [volunteerTable,companyClerk]);
    }
    if (arm === "art") {
      return single(arm, 12, model + "The volunteer artillery model shows twelve positions. Batteries often served separately.",
        [volunteerTable,companyClerk], letters.slice(0,12), /heavy|siege/i.test(name) ? "Heavy artillery" : "Light artillery");
    }
    if (arm === "eng") {
      if (csa) return single(arm, 10, model + "The 1863 engineer establishment provided ten companies, including two pontonier companies.",
        [["Confederate engineer troops · March 20, 1863","https://dheller.org/Timeline-files/US-Statutes/CSA/c1/Public-Laws-c1-s3.pdf#page=6"]]);
      if (name === "1st New York Engineers") {
        const ids = year === 1861 ? "ABCDEGIK" : letters.slice(0,year >= 1864 ? 12 : 10);
        return single(arm,ids.length,"The regiment raised F and H in 1862 and added L and M in April 1864.",
          [["National Park Service · 1st New York Engineers","https://www.nps.gov/civilwar/search-battle-units-detail.htm?battleUnitCode=UNY0001RE"]],ids);
      }
      if (name === "50th New York Engineers") {
        return single(arm,year < 1863 ? 10 : year === 1863 ? 11 : 12,"The regiment added L in December 1863 and M in February 1864.",
          [["New York State Military Museum · 50th Engineers","https://museum.dmna.ny.gov/unit-history/other-units/50th-engineer-regiment"]]);
      }
      if (name === "1st Missouri Engineers") {
        return single(arm,5,"The October 1864 consolidation produced five companies. Numbers indicate places in this list.",
          [["Missouri State Archives · Engineer regiment","https://www.sos.mo.gov/CMSImages/Archives/resources/findingaids/rg133.20.pdf#page=5"]],"");
      }
      return single(arm,year >= 1862 ? 12 : 10,example + " The Army authorized twelve engineer companies in October 1862.",[engineerOrder]);
    }
    return single(arm,10,model + "This is the standard ten-company infantry model. The company letters are illustrative.");
  }

  function civilOrganization(unit,csa,y,field) {
    const {name,detail,context,key,arm} = unit;
    const [,size,id] = key.split("-");
    const artillery = arm==="art";
    const company = artillery && !/heavy|siege/i.test(name) ? "Battery" : "Company";
    const individual = size==="co";
    const detached = size==="unit" || size==="bn";
    let org;
    // Preserve named legion components, known company lists and infantry duty.
    if (artillery && /serving as (?:an )?infantry/i.test(detail)) {
      return {groups:[{arm:"inf",count:1,label:"Infantry"}],example:true,summary:"Illustrative company",
        note:"The artillery detachment served as infantry. One example company illustrates that duty. The return gives no company breakdown.",sources:[]};
    }
    // Some volunteer commands never filled twelve batteries. Keep their
    // recorded letters (including gaps) and the dates of each battery.
    const parent = artillery && !csa && !field && !individual && rosterRow(unit.code,key,y,name);
    const children = parent && window.usOrders.stateRoster.states[unit.code].units.filter(row=>
      row[0]<=y && y<=row[1] && window.unionArms.parent(row,y)===parent);
    if (children?.length) {
      const letters = children.map(row=>row[5].split("-")[2]).sort();
      const label = /heavy|siege/i.test(name) ? "Heavy artillery" : "Light artillery";
      org = {groups:[{arm,count:letters.length,letters,label}],
        note:"The letters identify batteries listed in Dyer’s unit histories for "+y+". They often served in separate commands.",
        sources:children.map(row=>window.usOrders.stateRoster.sources[row[6]])};
    } else if (size==="reg" || (detached && /^\d+ companies\b/i.test(detail))) {
      org = establishment(unit,csa,y,!!field);
    } else {
      const identified = artillery && /^Batteries A,C,D,E,G, & I$/.test(name);
      const letters = identified ? "ACDEGI" : individual ? [id || ""] : ["1"];
      const example = !individual && !identified;
      org = {groups:[{arm,count:letters.length,letters,label:arms[arm]}],single:individual,example,sources:[],
        note:identified ? "The return identifies these six batteries." :
          example ? "The sources do not specify a company breakdown. One illustrative "+company.toLowerCase()+" is shown." :
          ""};
      if (example) org.summary = "Illustrative "+company.toLowerCase();
    }
    if (!org) org = {groups:[{arm,count:1,label:arms[arm]}],example:true,summary:"Illustrative company",
      note:"One company illustrates the regiment. Its complete company list is unknown.",sources:[]};
    const notes = new Set([org.note]);
    const models = new Map();
    for (const g of org.groups) {
      if (g.arm!=="cav" && g.arm!=="art") continue;
      const model = window.civilWarArms.model(csa,y,g.arm,name,detail,context,g,field);
      const heavy = /heavy|siege/i.test(g.label+" "+model.title);
      g.battery = g.arm==="art" && !heavy;
      g.kind = g.battery ? "Battery" : g.arm==="cav" && /troop/i.test(model.title) ? "Troop" : "Company";
      const token = g.arm+"-"+model.title+"-"+model.total+"-"+model.guns;
      if (!models.has(token)) models.set(token,model);
      g.armModel = models.get(token);
      org.sources.push(...model.sources);
      if (model.returnOnly) notes.add(model.description);
      if (model.gunNote) notes.add(model.gunNote);
      if (model.dismounted) notes.add("The diagram shows the cavalry fighting on foot.");
      if (org.single) {
        org.armModel = model;
        if (model.returnOnly) {
          org.summary = [model.total && model.total+" personnel",
            model.guns && !model.gunExample && model.guns+(model.guns===1 ? " piece" : " pieces")].filter(Boolean).join(" · ") || "Illustrative section";
        } else org.summary = model.title;
        g.labels = [model.returnOnly ? model.gunExample ? "Illustrative diagram" : "Field return" : g.kind+" organization"];
        if (!model.returnOnly && !model.gunNote) notes.add("This company illustrates the authorized organization. Field strength varied.");
      }
    }
    org.troops = org.groups.length>0 && org.groups.every(g=>g.kind==="Troop");
    org.note = [...notes].filter(Boolean).join(" ");
    return org;
  }

  function civilPicture(model,unit,label,id,csa,single) {
    const [,,own,parent] = unit.key.split("-");
    const letter = single ? own || "" : id;
    const number = single ? parent || unit.code : own || unit.code;
    const spec = {...model,confederate:csa,arm:unit.arm,title:label};
    const caption = unit.arm==="cav" ? window.troop1775.description(spec) :
      [model.total && model.total+" figures.",model.guns && model.guns+(model.guns===1 ? " piece." : " pieces."),model.gunNote].filter(Boolean).join(" ");
    return window.civilWarCompanies.picture({...spec,description:caption},{...unit,number},letter);
  }

  function fieldLinks(tables, annual, unit, y, csa, recordURL) {
    const links = [];
    const returns = campaign(annual.era)?.returns;
    const owner = returns && rosterRow(unit.code,unit.key,y,unit.name);
    for (const t of tables) {
      if (!t.battle || t.era !== annual.era || !t.years.includes(y)) continue;
      for (const [g,group] of t.groups.entries()) {
        const war = !csa && Array.isArray(group);
        const rows = csa || war ? group[1] : group.units;
        for (const [i,row] of rows.entries()) {
          const field = fieldRow(t,csa,g,i);
          // A troop or battery can belong to a mixed or infantry formation.
          if (returns && (returns.allArms || /:(cav|art)-/.test(row[2]))) {
            const [code,key] = row[2].split(":");
            const match = returns.match(window.usOrders.stateRoster,y,code,key,row[0],t);
            if (!match || (match !== owner && returns.parent(match,y) !== owner)) continue;
            const params = new URLSearchParams({unit:row[0]});
            if (field) params.set("entry",g+"."+i);
            const label = [t.battle,t.date,row[0],row[1]].filter(Boolean).join(" · ");
            links.push(link(label,recordURL(t) + "&" + params));
            continue;
          }
          if (!field || field.code !== unit.code || field.key !== unit.key) continue;
          if (field.name !== unit.name && (war ? rosterRow(unit.code,unit.key,y)?.[2] !== unit.name :
            csa || !unit.name.startsWith(field.name + " ("))) continue;
          const url = recordURL(t) + "&" + new URLSearchParams({entry:g+"."+i,unit:row[0]});
          links.push(link([t.battle, t.date, row[1]].filter(Boolean).join(" · "),url));
        }
      }
    }
    return links;
  }

  function rosterList(title, rows) {
    const block = el("section");
    const list = el("dl");
    for (const [term,desc] of rows) {
      const row = el("div");
      row.append(el("dt",term),el("dd",desc));
      list.append(row);
    }
    block.append(el("h3",title),list);
    return block;
  }

  function board(args) {
    const {table,tables,y,side,csa,war,stateMarker,unitCard,related,title,caption,recordURL,yearURL} = args;
    const unit = resolve(args);
    if (!unit) return null;
    const {name,code,number,arm,key,detail,context} = unit;
    const annual = tables.find(t => t.era === table.era && t.years.includes(y) && !t.battle);
    const roster = window.usOrders.stateRoster;
    const period = campaign(table.era);
    const returns = (period?.returns?.allArms || arm === "cav" || arm === "art") && period?.returns;
    const origin = returns ? returns.origin(code,key,name) : code;
    const match = returns && table.battle ? returns.match(roster,y,code,key,name,table) :
      rosterRow(code,key,y,name) || (!csa && table.battle && rosterRow(code,key,y));
    const org = war ? war.establishment(unit,y,table.battle ? table : null,match) : civilOrganization(unit,csa,y,table.battle ? table : null);
    const count = org.groups.reduce((n,group) => n + group.count, 0);
    const infantry = org.groups.some(g => g.arm === "inf" || g.arm === "light");
    const formation = org.formation || (infantry && window.civilWarCompanies.model(csa,y));
    const place = roster.states[origin]?.name;
    const back = yearURL(y) + (period?.groups && place ? "#force-" + origin :
      (place ? "&state=" + code : "") + "#state-regiments");
    const linkAnnual = (row,label) => {
      const [branch,size,...ids] = row[5].split("-");
      related.append(link(label+" · "+y,yearURL(y)+"&"+annualQuery(origin,branch,ids.join("-"),row[2],size)));
    };
    const locationLabel = table.battle ? table.battle + " · " + table.date : y + " Home Station MTOE";
    title.textContent = name;
    caption.textContent = (war ? window.usOrders.eras[table.era].name : side) + " · " + locationLabel;
    document.title = name + " · " + side + " · " + locationLabel;
    related.replaceChildren(link("← " + (place || side) + " units",back));
    if (table.battle) {
      related.prepend(link("← " + table.battle,recordURL(table) + (period ? "&unit=" + encodeURIComponent(name) : "")));
      if (match) linkAnnual(match,({bn:"Full battalion",det:"Full detachment",co:"Annual MTOE",corps:"Full corps"})[match[5].split("-")[1]] || "Full regiment");
    } else {
      const select = el("select");
      select.setAttribute("aria-label", org.single ? "Unit organization by year" : "Regimental organization by year");
      const {start,end} = window.usOrders.eras[table.era];
      for (let year=start; year<=end; year++) {
        if (rosterRow(code,key,year,name)) select.add(new Option(year,year));
      }
      select.value = y;
      select.onchange = () => location.assign(yearURL(select.value) + "&" + annualQuery(code,arm,number,name,key.split("-")[1]));
      if (select.length > 1) related.append(select);
    }
    const parentRow = returns && match && returns.parent(match,y);
    if (parentRow) linkAnnual(parentRow,parentRow[2]);
    related.append(link("Annual index",yearURL(y)),link("Sources","#regiment-sources"));

    const board = el("article",null,"cw-board");
    if (context) board.append(el("p",context,"cw-command-path"));
    if (detail) board.append(el("p",detail,"cw-service"));
    const grid = el("div",null,"cw-tree");
    const tree = el("section");
    tree.id = "companies";
    const make = key => stateMarker(origin,key,name);
    const parent = make(key);
    const rowSource = unit.page ? window.usField.source(["Nafziger · PDF page " + unit.page,table.file + "#page=" + unit.page]) :
      table.battle ? (unit.reference || war?.fieldSource?.(table) || table.sources[csa ? 1 : 0]) : roster.sources[match[6]];
    const isBattery = g => g.battery || org.battery || (!war && g.arm === "art" && (/light|battery/i.test(g.label) || arm === "mixed"));
    const batteries = org.groups.filter(isBattery).reduce((n,g) => n + g.count,0);
    const total = org.summary || (org.single ? (org.armModel.returnOnly ? "Field return" : org.armModel.title) :
      org.example ? "Illustrative troop" : org.troops ? count + (count === 1 ? " troop" : " troops") : [
      count > batteries && (count-batteries) + (count-batteries === 1 ? " company" : " companies"),
      batteries > 0 && batteries + (batteries === 1 ? " battery" : " batteries")
    ].filter(Boolean).join(" · ") || "Organization");
    const heading = el("h2");
    const reg = unitCard(name,total,parent,context || side,detail,rowSource);
    reg.classList.add("cw-parent");
    reg.title = "Enlarge the unit marker";
    heading.append(reg);
    tree.append(heading);
    const list = el("ul", null, "cw-branches");
    list.setAttribute("aria-label",(org.troops ? "Troops of " : batteries===count ? "Batteries of " : "Companies of ") + name);
    for (const group of org.groups) {
      const kind = group.kind || (org.troops ? "Troop" : isBattery(group) ? "Battery" : "Company");
      for (let i=0; i<group.count; i++) {
        const id = group.letters?.[i] || String(i+1);
        const branch = group.label || arms[group.arm];
        const label = group.labels?.[i] || (org.single ? (org.armModel.returnOnly ? "Field return" : kind + " organization") :
          group.captains?.[i] ? "Capt. " + group.captains[i] : org.example ? "Example " + kind.toLowerCase() : kind + " " + id);
        const marker = org.single ? parent : make(group.arm + "-co-" + id + (number ? "-" + number : ""));
        let picture = marker;
        if (group.arm === "inf" || group.arm === "light") {
          const formationUnit = org.groups.length === 1 ? unit : {...unit, name:name + " · " + branch};
          picture = window.civilWarCompanies.picture(formation,formationUnit,id);
          picture.marker = marker.original;
        } else if (group.armModel || org.armModel) {
          const model = group.armModel || org.armModel;
          const itemUnit = {...unit,arm:group.arm,code:origin};
          picture = war ? war.armPicture(model,itemUnit,label,id) : civilPicture(model,itemUnit,label,id,csa,org.single);
          picture.marker = marker.original;
        }
        const item = el("li");
        const button = unitCard(label,org.groups.length > 1 ? branch : "",picture,name,branch,rowSource);
        button.title = (picture.formation ? "Enlarge diagram" : "Enlarge marker") + " · " + label;
        item.append(button);
        list.append(item);
      }
    }
    tree.append(list);
    const info = el("div", null, "cw-details");
    const explanation = el("section");
    explanation.append(el("h3",table.battle ? "Field organization" : org.single ? "Unit organization" : key.includes("-bn") ? "Battalion organization" : key.endsWith("-corps") ? "Corps organization" : "Regimental organization"), el("p",org.note));
    info.append(explanation);
    if (!table.battle) {
      const links = fieldLinks(tables,annual,unit,y,csa,recordURL);
      if (links.length) {
        const records = el("section",null,"cw-reports");
        records.append(el("h3","Field records · " + y), ...links);
        info.append(records);
      }
    }
    if (infantry) {
      const staff = org.staff || annual.groups[0].units.filter(([, , k]) => k !== "inf-co");
      const roles = formation.roles || annual.groups[csa ? 2 : 1].units;
      if ((arm === "inf" || arm === "light") && staff.length) info.append(rosterList(table.battle ? "Authorized headquarters and staff" : "Headquarters and staff",staff));
      const company = rosterList((formation.rifle ? "Rifle" : "Infantry") + " company model · " + formation.total,roles);
      company.append(el("p",formation.description + (war ? "" : " Section sizes illustrate full strength. Actual numbers varied in the field.")));
      info.append(company);
    }
    const models = new Set([org.armModel,...org.groups.map(g=>g.armModel)].filter(Boolean));
    for (const model of models) {
      const rows = Object.entries(model.roles);
      if (Number.isInteger(model.guns) && (model.guns>0 || !war)) rows.push([model.gunExample ? "Illustrative artillery pieces" : "Artillery pieces",model.guns]);
      const block = rosterList(model.title + (model.total ? " · " + model.total : ""),rows);
      if (!model.returnOnly) block.append(el("p",model.description));
      info.insertBefore(block,info.querySelector(".cw-reports"));
    }
    if (!infantry && !models.size && org.groups.length) {
      info.append(rosterList("Organization by branch",org.groups.map(g=>[g.label,g.count + (g.count === 1 ? " unit" : " units")])));
    }
    grid.append(tree,info);
    board.append(grid);

    const sources = el("section",null,"cw-sources");
    sources.id = "regiment-sources";
    sources.append(el("h2","Sources"));
    const refs = [rowSource,...org.sources];
    if (table.battle) refs.push(...table.sources);
    if (match) refs.push(roster.sources[match[6]]);
    if (infantry && !war) {
      refs.push(...(csa ? window.csaEstablishments[y].sources : annual.sources));
      refs.push(["William J. Hardee · Rifle and Light Infantry Tactics, 1861 · Platoons and sections",
        "https://www.carolana.com/NC/Civil_War/Hardees_Rifle_and_Light_Infantry_Tactics_1861.pdf#page=34"]);
    }
    const seen = new Set();
    for (const [label,url] of refs.filter(Boolean)) {
      if (seen.has(url || label)) continue;
      seen.add(url || label);
      sources.append(url ? link(label,url) : el("p",label));
    }
    if (csa) sources.append(window.confederate.flagNotes());
    board.append(sources);
    return board;
  }
  window.civilWarRegiments = {board,destination};
})();
