// March movements and border stations are field records. Unless a specific
// exception is documented, the tree shows the administrative establishment.
"use strict";
window.expedition1916 = ({id,el,icon,caption,marker})=>{
  const board = id("formation-view");
  const viewer = id("unit-view");
  const entries = new Map();
  const standard = ["ABCD","EFGH","IKLM"];
  const ordinals = ["1st","2nd","3rd"];
  const field = {
    "US/cav-reg-7": {
      note:"Col. James B. Erwin brought the regiment into Mexico. Troops A and B led the advance.",
      posts:{A:"Advance guard",B:"Advance guard"}
    },
    "US/cav-reg-10": {
      letters:["ABCD","EFGH","IK"],
      commanders:["Maj. E. W. Evans","Maj. Charles Young"],
      note:"Ten line troops and the machine gun troop crossed with the Western Column. Troop M entered separately from Columbus on 16 March. Troop L entered on 28 April, after this opening movement.",
      separate:"M"
    },
    "US/cav-reg-11": {
      note:"The regiment drew men from its troops for two provisional squadrons under Maj. Robert L. Howze and Lt. Col. Henry T. Allen. The three squadrons below show the parent organization."
    },
    "US/cav-reg-13": {
      letters:["ABCD","EFGH","KLM"],
      note:"Troop I remained at Fort Riley, Kansas. In Mexico, Troops K and M joined Troops I and K of the 10th Cavalry in Maj. Frank Tompkins’s detachment."
    },
    "US/inf-reg-16": {note:"The 16th advanced in stages from Columbus through Palomas. Its regimental photographs show Company A, the 3rd Battalion and the machine gun unit in Mexico."},
    "AZ/inf-reg-1": {
      note:"The inspection at Naco covered headquarters and one battalion. Local records place Companies I, K and M there during 1916. Other elements served across Arizona.",
      posts:{I:"Naco",K:"Naco",M:"Naco"}
    },
    "NM/inf-reg-1": {
      note:"The regiment mustered at Columbus with three officers and 65 enlisted men per company. Companies A and B later served with cavalry at Hachita.",
      posts:{A:"Hachita",B:"Hachita"}
    },
    "TX/inf-reg-2": {note:"The summer inspection recorded four companies at Donna and five at Harlingen. The return gives counts at each post without identifying every company."},
    "TX/inf-reg-3": {note:"Inspectors counted six companies at Mercedes. Other elements served elsewhere along the lower Rio Grande."},
    "TX/inf-reg-4": {note:"Company L from Plainview served at Sanderson and Marathon before moving to Harlingen.",posts:{L:"Sanderson · Marathon"}},
    "TX/cav-bn-1": {
      note:"The Texas cavalry served as one squadron. Its March 1917 roster identifies these four troops and their home stations. The regiment formed later.",
      posts:{A:"Houston",B:"Amarillo",C:"San Antonio",D:"Corsicana"}
    },
    "MA/inf-reg-2": {note:"The 2nd Massachusetts helped guard the expedition base at Columbus. The inspection recorded machine guns and 20 motorcycles with sidecars."},
    "NY/inf-reg-69": {note:"The New York Division reported 53 officers and 1,011 enlisted men in the 69th Infantry on the border. Those are regimental totals."},
    "OH/inf-reg-4": {note:"The 4th served in the 2nd Ohio Brigade outside Fort Bliss. Companies B and I came from Columbus, Ohio.",posts:{B:"Columbus, Ohio",I:"Columbus, Ohio"}},
    "PA/inf-reg-10": {note:"The 10th served with the 16th and 18th Pennsylvania in the 2nd Brigade. The summer inspection found that the division still lacked machine guns."}
  };

  // Attached units retain their own cards and their places in separate columns.
  const attachments = [
    ["US","art-bn-1-6","1st Battalion, 6th Field Artillery","BC","Horse artillery · Parent organization",
      "Battery B joined the Western Column and Battery C joined the Eastern Column. Only these two batteries are shown."],
    ["US","art-bn-1-4","1st Battalion, 4th Field Artillery","ABC","Pack artillery · Eastern Column",
      "The battalion supported Beacom’s infantry. Mules carried the mountain guns in sections."],
    ["US","eng-bn-2","2nd Battalion of Engineers","EH","Engineer companies · Eastern Column",
      "Companies E and H worked on the line of communication from Columbus. The view covers the opening movement through 24 March."],
    ["TX","eng-bn-1","1st Texas Engineer Battalion","AB","6th Separate Brigade · Texas National Guard",
      "Companies A and B served on the border with the Texas brigade."]
  ];
  const info = {
    inf:"The peacetime example shows three officers and 65 enlisted men.",
    cav:"The prewar example shows three officers and 71 enlisted men mounted.",
    art:"The example shows the four authorized guns, five officers and 133 enlisted men. The figures include battery support personnel.",
    eng:"The engineer example uses the 1914 pioneer company allowance of four officers and 164 enlisted men."
  };
  function picture(unit) {
    const {arm,letter,number,formation,title} = unit;
    const spec = {arm,title:unit.shortTitle || title,...window.graphics1898.uniform(arm),description:info[arm]};
    if (arm==="cav") {
      spec.roles = {Officers:3,Trumpeters:2,Troopers:69};
      spec.total = 74;
    } else if (arm==="art") {
      spec.roles = {Officers:5,Musicians:2,Other:131};
      spec.total = 138;
      spec.guns = 4;
      spec.gunSilhouette = window.graphics1898.silhouette(number==="4" ? "hotchkiss" : "field");
    } else {
      const engineer = arm==="eng";
      spec.hq = ["officer",engineer ? "officer" : "rifle","rifle","rifle","rifle","rifle"];
      spec.sections = engineer ? [40,40] : [15,15];
      spec.total = engineer ? 168 : 68;
    }
    return window.civilWarCompanies.picture(spec,{name:formation,number},letter);
  }
  function button(label,dialog,action) {
    const b = el("button");
    b.type = "button";
    b.setAttribute("aria-label",label);
    b.setAttribute("aria-haspopup","dialog");
    b.setAttribute("aria-controls",dialog.id);
    b.onclick = action;
    return b;
  }
  function link(label,url) {
    const a = el("a",label);
    a.href = url;
    return a;
  }
  for (const modal of [board,viewer]) {
    modal.addEventListener("click",event=>{
      if (event.target!==modal) return;
      const r = modal.getBoundingClientRect();
      if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)
        modal.close();
    });
  }
  function showCard(unit,diagram) {
    const {title,code,detail,extra,related,key} = unit;
    const symbol = marker(code,key);
    const heading = unit.context ? unit.context+" · "+title : title;
    const filename = "1916-"+code+"-"+heading.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
    const [download,original] = viewer.querySelectorAll("a[download]");
    const connection = viewer.querySelector(".connection");
    const img = viewer.querySelector("img");
    const notes = [detail && (extra || diagram) ? detail+"." : detail,extra];
    if (diagram) notes.push(diagram.description,"The platoon layout is illustrative. Actual field strength varied.");
    id("marker-title").textContent = heading;
    viewer.querySelector("p").textContent = notes.filter(Boolean).join(" ");
    img.src = download.href = (diagram || symbol).original();
    img.alt = heading+(diagram ? " organization" : " unit marker");
    download.download = filename+".png";
    original.hidden = !diagram;
    if (diagram) {
      original.href = symbol.original();
      original.download = filename+"-marker.png";
    }
    connection.hidden = !related;
    if (related) [connection.textContent,connection.href] = related;
    viewer.classList.toggle("diagram",!!diagram);
    viewer.showModal();
    viewer.scrollTop = 0;
  }
  function markerButton(unit) {
    const b = button("Enlarge "+unit.title+" marker",viewer,()=>showCard(unit));
    b.className = "symbol";
    b.append(icon(marker(unit.code,unit.key).preview));
    return b;
  }
  function companyButton(unit) {
    const illustration = unit.arm && picture(unit);
    const b = button("Open "+[unit.context,unit.title].filter(Boolean).join(", "),viewer,()=>showCard(unit,illustration));
    b.className = "company";
    b.append(icon(illustration ? illustration.preview : marker(unit.code,unit.key).preview),
      caption(unit.shortTitle || unit.title,unit.station || ""));
    return b;
  }
  function children(parent,letters,index,record) {
    const {arm,code,number,title} = parent;
    const kind = arm==="cav" ? "Troop" : "Company";
    const context = index===null ? title : title+" · "+ordinals[index]+(arm==="cav" ? " Squadron" : " Battalion");
    return Array.from(letters,letter=>({
      code,arm,letter,number,formation:title,context,title:kind+" "+letter,
      key:arm+"-co-"+letter+"-"+number,station:record.posts?.[letter],detail:record.posts?.[letter]
    }));
  }
  function group(parent,record,index,letters) {
    const {arm,number,code,title} = parent;
    const branch = ordinals[index]+(arm==="cav" ? " Squadron" : " Battalion");
    const block = el("section");
    const header = el("header");
    const rows = children(parent,letters,index,record);
    const label = (arm==="cav" ? "Troops " : "Companies ")+[...letters].join(", ");
    const bn = {code,title:branch+", "+title,key:arm+"-bn-"+(index+1)+"-"+number,detail:label};
    header.append(markerButton(bn),caption(branch,record.commanders?.[index] || label));
    block.append(header,...rows.map(companyButton));
    return block;
  }
  function support(parent) {
    const {arm,code,title,number} = parent;
    const kind = arm==="cav" ? "Troop" : "Company";
    const block = el("section");
    block.className = "regimental";
    const heading = el("h4","Regimental units · "+(code==="US" ? "Provisional organization" : "Authorized organization"));
    block.append(heading);
    const units = [["HQ","Headquarters"],["MG","Machine Gun"]];
    if (arm!=="cav") units.push(["S","Supply"]);
    for (const [label,name] of units) {
      block.append(companyButton({code,context:title,title:name+" "+kind,key:arm+"-co-"+label+"-"+number,
        detail:"This marker shows a regimental position. Staffing and equipment varied during mobilization."}));
    }
    return block;
  }
  function showBoard(parent) {
    const {code,key,title,detail,extra,related,arm} = parent;
    const record = field[code+"/"+key] || {};
    const regiment = key.includes("-reg-");
    const cavalry = arm==="cav";
    const header = board.querySelector(".formation-head");
    const groups = board.querySelector(".formation-groups");
    const notes = board.querySelector(".formation-notes");
    const h = el("h2",title);
    h.id = "formation-title";
    const copy = el("div");
    copy.append(h,el("p",[detail,extra].filter(Boolean).join(" · ")));
    const nav = el("nav");
    const save = link("Download marker",marker(code,key).original());
    save.download = "1916-"+code+"-"+key+".png";
    nav.append(save);
    if (related) {
      const connection = link(...related);
      connection.className = "connection";
      nav.append(connection);
    }
    copy.append(nav);
    header.replaceChildren(markerButton(parent),copy);
    groups.replaceChildren();
    groups.classList.toggle("single-group",!regiment);
    if (regiment) {
      (record.letters || standard).forEach((letters,i)=>groups.append(group(parent,record,i,letters)));
      if (record.separate) {
        const detached = el("section");
        detached.className = "detached";
        detached.append(el("h4","Separate crossing · Columbus, 16 March"),
          ...children(parent,record.separate,null,record).map(companyButton));
        groups.append(detached);
      }
      groups.append(support(parent));
    } else {
      const units = parent.attached || children(parent,"ABCD",null,record);
      groups.append(...units.map(companyButton));
    }
    notes.replaceChildren();
    if (record.note) notes.append(el("p",record.note));
    if (regiment) notes.append(el("p","The "+(cavalry ? "squadrons" : "battalions")+
      " use the standard letter sequence, skipping J. The arrangement illustrates the parent regiment. Field detachments varied, and some support units were still forming."));
    notes.append(el("p",info[arm]+" The diagrams illustrate organization. Actual field strengths varied."));
    const sources = link("Sources and organization notes","#sources");
    sources.onclick = ()=>{
      board.close();
      id("sources").open=true;
      id("sources").scrollIntoView();
    };
    notes.append(sources);
    board.showModal();
    board.scrollTop = 0;
  }

  function rosterButton(unit) {
    const {title,code,key,detail,arm} = unit;
    const regiment = key.includes("-reg-");
    const tree = regiment || key.includes("-bn-");
    const action = tree ? arm==="cav" ? regiment ? "View squadrons" : "View troops" :
      arm==="art" ? "View batteries" : regiment ? "View battalions" : "View companies" : "";
    const b = button([title,action].filter(Boolean).join(" · "),tree ? board : viewer,()=>{
      if (tree) showBoard(unit);
      else showCard(unit,unit.formation && picture(unit));
    });
    const text = caption(title,detail);
    if (tree) text.append(el("strong",action+" →"));
    b.append(icon(marker(code,key).preview),text);
    return b;
  }
  function units(target,code,records) {
    for (const [key,title,detail,extra,related,anchor] of records) {
      const [arm,size,own,number] = key.split("-");
      const unit = {code,key,title,detail,extra,related,arm,number:own};
      if (size==="co" && (arm==="eng" || arm==="art")) {
        const [shortTitle,formation] = title.split(", ");
        Object.assign(unit,{shortTitle,formation,number,letter:own});
      }
      const b = rosterButton(unit);
      if (anchor) b.id = anchor;
      id(target).append(b);
      entries.set(code+"/"+key,{unit,b});
    }
  }
  function finish() {
    for (const [code,key,title,letters,detail,extra] of attachments) {
      const [arm,,number,parent] = key.split("-");
      const members = Array.from(letters,l=>entries.get(code+"/"+arm+"-co-"+l+"-"+(parent || number)));
      const unit = {title,key,code,arm,detail,extra,attached:members.map(m=>m.unit)};
      // Regiment 6's batteries served in two different columns. Keep one
      // organizational link in each column, without moving either battery.
      const grids = new Set(members.map(m=>m.b.parentElement));
      for (const grid of grids) {
        const first = members.find(m=>m.b.parentElement===grid);
        const head = rosterButton(unit);
        head.className = "attached";
        first.b.before(head);
      }
    }
  }
  return {units,finish};
};
