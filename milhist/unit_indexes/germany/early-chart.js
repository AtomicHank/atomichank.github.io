"use strict";
// Shared directory navigation, chart components and source list for the German annual rosters.
window.DEEarlyChart = function(render){
  const {current:d,year,groups,divisions,ordinal:ord,prewar}=DEIndex;
  const intro=document.getElementById("intro");
  const directory="third-reich.html?year="+year;
  if(!d){
    intro.innerHTML=`<h1>German divisions · ${year}</h1><p><a href="${directory}">Select a formation from the ${year} directory</a></p>`;
    return;
  }
  const {section,row,column,diagramFor}=DEUnits;
  const {icon,definitions}=DE41Art;
  const {type,id,n,number,wave,svc}=d;
  const pz=type==="panzer", mot=type==="mot", ss=type==="ss", mobile=pz||mot||ss||type==="mobileLight";
  const horse=type==="cavalry", mountain=type==="mountain", light=type==="light", air=type==="airborne";
  const home=type==="home", training=type==="training", admin=!prewar&&(home||training||type==="reserve"||type==="fieldTraining"||type==="lwfield"||d.flak&&!d.mobile43||type==="special"&&!d.fieldFormation);
  const many=(count,cb)=>Array.from({length:count},(_,i)=>cb(i+1,["I","II","III","IV","V","VI"][i])).join("");
  const num=v=>String(v??"").match(/\d+/)?.[0]||"";
  const named=(v,label)=>typeof v==="number"?ord(v)+" "+label:String(v);
  const cols=html=>html?`<div class="columns">${html}</div>`:"";
  const blocks=[],jump=[];
  function add(anchor,short,title,subtitle,body,mark=""){
    if(!body) return;
    blocks.push(section(anchor,title,subtitle,body,mark));
    jump.push(`<a href="#${anchor}">${short}</a>`);
  }
  const numbered=(co,key,i,title,kind)=>co(key,ord(i)+" "+title,i,kind);
  const headquarters=(co,key=mobile?"motorHQ":"battalionHQ")=>co(key,"Battalion HQ","HQ","hq","");
  const main=diagramFor(d.title,number);
  function branch(name){
    if(/Antitank/.test(name)) return "at";
    if(/Artillery|Battery|Observation/.test(name)) return "arty";
    if(/Signal/.test(name)) return "signals";
    if(/Engineer|Construction/.test(name)) return "engineer";
    if(/Transport|Supply/.test(name)) return "transport";
    if(/Motorized|Motorcycle/.test(name)) return "motor";
    if(/Cavalry/.test(name)) return "recon";
    if(/Mountain/.test(name)) return "mountain";
    if(/Panzer|Tank/.test(name)) return "tank";
    if(/Guard|Landesschützen/.test(name)) return "guard";
    if(/Convalescent/.test(name)) return "medical";
    if(/Flak/.test(name)) return "flak";
    return "infantry";
  }
  function administrative(){
    if(training){
      (d.reg||[]).forEach((reg,i)=>{
        const kind=branch(reg);
        const title=typeof reg==="number"?"Replacement Regiment "+reg:reg;
        const children=d.children?.[i]||[];
        const bns=children.map(b=>{
          const name=title.replace(/Regiment.*/,"Battalion ")+b;
          const co=diagramFor(name,num(b));
          return column(name,title,kind,num(b),num(reg),headquarters(co,"staffGroup")+
            co(kind==="arty"?"fieldGuns":kind==="recon"?"rider40":"training",kind==="arty"?"Training Battery · Example":
              kind==="recon"?"Training Squadron · Example":"Training Company · Example","",kind));
        }).join("");
        add("reg-"+i,"Regt "+(num(reg)||i+1),title,d.german,cols(bns)+
          row("Regimental staff",diagramFor(title,num(reg))("staffGroup","Regimental HQ","HQ","hq","")),icon(title,kind,num(reg),number,3));
      });
    }
    if(home){
      const staffs=(d.guardRegiments||[]).map(reg=>main("guardHQ","Landesschützen Regiment "+reg,reg,"guard","")).join("");
      if(staffs) add("regiments","Regiments","Guard regimental headquarters",d.german,row("Landesschützen",staffs));
      const bns=(d.guard||[]).map(([b,count])=>{
        const reg=d.guardParents?.[b],title="Landesschützen Battalion "+b;
        const co=diagramFor(title,b);
        return column(title,reg?"Landesschützen Regiment "+reg:d.german,"guard",b,reg||number,
          headquarters(co,"guardHQ")+many(count,i=>numbered(co,"guardCo",i,"Guard Company","guard")));
      }).join("");
      add("guard","Battalions","Guard battalions",d.german,cols(bns));
    }
    const other=[...(d.flak?d.reg:[]),...(d.extra||[])];
    const body=other.map(v=>{
      const kind=branch(v);
      if(v.includes("Battery")) return main("fieldGuns",v,num(v),"arty");
      if(v.startsWith("Signal Company")) return main("liaison",v,num(v),kind);
      if(v.includes("Supply Column")) return main("transport",v,"",kind,"");
      if(v.includes("Guard Companies")) return many(2,(i,r)=>main("guardCo","Vienna Bridge Guard Company "+r,r,kind));
      if(v.startsWith("Two companies")) return many(2,i=>main("guardCo","Guard Battalion 522 · Company "+i,i,kind));
      if(v.startsWith("Three companies")) return many(3,i=>main("training","211th Division School · Company "+i,i,kind));
      if(v.includes("Company")) return main(v.includes("Border Guard")?"border39":"guardCo",v,"",kind);
      return main("staffGroup",v,num(v),kind,"");
    }).join("");
    if(body) add("other",d.flak?"Regiments":"Other units",d.flak?"Air defense regiments":"Other assigned units",d.german,
      row(d.flak?"Regimental headquarters":"Assigned units",body));
  }

  const references=new Map();
  const base="http://niehorster.org/011_germany/";
  function organization39(file){
    const match=file.match(/^39_(id|pz|dm|mtn|lt|kav)[_-](\d+)/);
    const types={id:"infantry wave",pz:"Panzer Division",dm:"Motorized Infantry Division",mtn:"Mountain Division",lt:"Light Division",kav:"Cavalry Brigade"};
    const subject=match?ord(Number(match[2]))+" "+types[match[1]]:d.title;
    return subject+" · Organization on 1 September";
  }
  // The online PDF mirror restricts access. Cite the local collection by
  // catalogue number, preserving any specific page given in a unit record.
  function addRef(url,title){
    if(!url) return;
    const pdf=url.match(/generalstaff\.org\/NAF\/[^/]+\/(\w+)\.pdf(?:#page=(\d+))?/i);
    if(!pdf) return references.set(url,title);
    const code=pdf[1].toUpperCase();
    const name=({
      "939GXLA":"Luftwaffe and parachute organization, 1939–1945",
      "939GXWA":"SS formations, 1939–1945",
      "939GHPZ":"Panzer Division Kempf, August 1939",
      "939GXAG":"Border and security troops, autumn 1939",
      "939GXAH":"Infantry division organization, 1939",
      "939GXAI":"Mountain division organization, 1939",
      "939GXAJ":"Motorized division organization, 1939",
      "939GXAK":"Panzer division organization, 1939",
      "939GXAL":"Light division organization, 1939",
      "939GXAM":"Cavalry brigade organization, 1939",
      "940GEAJ":"German Army during the invasion of France, 10 May 1940",
      "940GXMA":"German motorized infantry divisions, 10 May 1940"
    })[code]||(/^940GXP/.test(code)?d.title+", 10 May 1940":"");
    const citation=year>="1942"?"George Nafziger · "+code:name?"George Nafziger · "+name+" ("+code+")":title;
    if(pdf[2]||!references.has(code)) references.set(code,citation+(pdf[2]?", p. "+pdf[2]:""));
  }
  for(const [key,url] of Object.entries(d)){
    if(!/^source\d*$/.test(key)||!url) continue;
    if(url.startsWith("local:")){
      const label={
        "local:africa":"German Forces in North Africa, 9 April 1943 (943GDMA)",
        "local:kos":"Cossack cavalry, heavy squadron and horse artillery tables, July 1943"
      }[url];
      addRef(url,label?"George Nafziger · "+label:url.slice(6));
      continue;
    }
    const file=decodeURIComponent(url.split("/").pop().split("#")[0]);
    if(prewar&&url.includes("Formationsgeschichte_Wehrmacht.pdf")){
      addRef(url,"Georg Tessin · Formationsgeschichte der Wehrmacht · PDF page "+url.split("#page=")[1]);
      continue;
    }
    if(prewar&&url.includes("Reichwehr1932")){
      addRef(url,"Lexikon der Wehrmacht · Reichswehr units and stations at the end of 1932");
      continue;
    }
    if(prewar&&url.includes("wikipedia.org")){
      addRef(url,"Command history · "+file.replaceAll("_"," "));
      continue;
    }
    if(year>="1944"&&url.includes("Petsamo-Kirkenes-Operation.pdf")){
      addRef(url,"James F. Gebhardt · The Petsamo-Kirkenes Operation · PDF page "+url.split("#page=")[1]);
      continue;
    }
    if(year>="1944"&&url.includes("wwiidaybyday")){
      addRef(url,"KStN · "+file.replace(".html","").toUpperCase());
      continue;
    }
    const site=url.includes("lexikon")?"Lexikon der Wehrmacht":url.includes("niehorster")?"Leo Niehorster":
      url.includes("ww2.dk")?"Michael Holm":url.includes("generalstaff")?"George Nafziger":
      url.includes("bundesarchiv")?"Georg Tessin · Bundesarchiv":url.includes("feldgrau")?"Feldgrau":new URL(url).hostname;
    const label=year>="1942"?
      (url.includes("books_gwwii")?"German organization, "+(url.includes("vol_3-")?"June 1941":url.includes("vol_5-")?"July 1943":year==="1944"?"1944":"June 1942")+(url.includes("#page=")?" · PDF page "+url.split("#page=")[1]:""):
       url.includes(year.slice(2)+"-oob")?"Order of battle · "+file.replace(/\.html?$/,"").replaceAll("_"," "):
       url.includes("Tessin_39-45")?"Field training divisions · Vol. 1, p. 124":
       url.includes("bundesarchiv")?file.replace("_ocr.pdf","").replace("_"," "):
       key==="source"?"Formation history and organization":file.replace(/-R\.html?$|\.html?$/,"").replaceAll("_"," ")) :
      year==="1939"&&url.includes("generalstaff")?file.split(".")[0].toUpperCase():
      url.includes("39_organ")?organization39(file):url.includes("39-oob")?"Command assignments on 1 September":
      year==="1939"&&url.includes("books_gwwii")?"German organization, September 1939 · PDF page "+url.split("#page=")[1]:
      url.includes("generalstaff")?"German "+(horse?"cavalry":"mountain")+" organization, May 1940 ("+file.split(".")[0].toUpperCase()+")":
      url.includes("books_gwwii")?"Mechanized Army Divisions and Waffen-SS Units":url.includes("bundesarchiv")?file.replace("_ocr.pdf","").replace("_"," "):
      url.includes("40_organ")?"Organization on 10 May":url.includes("40-05-10")?"Command assignments on 10 May":
      key==="source"?"Formation history":file.replace(/-R\.html?$|\.html?$/,"");
    const page=url.match(/#page=(\d+)/);
    addRef(url,site+" · "+label+(page&&url.includes("bundesarchiv")?" · PDF page "+page[1]:""));
  }
  d.regSources?.forEach((url,i)=>addRef(url,"Lexikon der Wehrmacht · "+d.reg[i]));
  const notes=[d.note],relatedYears=[];
  if(admin&&year<"1942") administrative();
  render({d,divisions,ord,type,id,n,number,wave,svc,pz,mot,ss,mobile,horse,mountain,light,air,admin,home,training,section,row,column,diagramFor,icon,many,num,named,cols,add,numbered,headquarters,main,branch,notes,relatedYears,addRef,base});
  const back=directory+"#"+id;
  document.title=d.title+" · Germany · "+d.date;
  document.querySelector(".trail a:last-child").href=back;
  const mark=icon(d.title,d.mark,"",number,"division",d).replace('class="unit-mark"','class="unit-mark division-mark"');
  const line=[d.commander,d.higher].filter(Boolean).join(" · ");
  const status=d.coverOnly?"These designations concealed the identities of existing units. The chart shows only the names assigned for that purpose.":
    d.planned&&d.mobile43&&year<"1944"?"This chart shows the projected division. Select a diagram to enlarge it in place.":
    d.planned?"This formation was canceled. The markers show the units named in the plan.":
    admin&&year>="1942"?"Select a diagram to enlarge it in place. Example companies and batteries illustrate the unit’s role.":
    admin?"Select a diagram to enlarge it. The chart stops at the last documented assignment. Training companies are examples.":
    "Select a diagram to enlarge it in place. Company diagrams show typical or authorized organization. Actual strength varied.";
  intro.innerHTML=`<header>${mark}<div><span class="kicker">${groups[d.group][0]} · ${d.date}</span>
    <h1>${d.title}</h1><p lang="de">${d.german}${wave?" · "+ord(wave)+" wave":""}</p>${line?`<p>${line}</p>`:""}</div></header>
    ${notes.filter(Boolean).map(note=>`<p class="division-note">${note}</p>`).join("")}
    ${relatedYears.length?`<nav class="links" aria-label="Related formations by year">${relatedYears.join("")}</nav>`:""}
    <nav class="links" aria-label="Division sections">${jump.join("")}<a href="#notes">Sources</a></nav><p class="hint">${status}</p>`;
  document.getElementById("roster").innerHTML=definitions+blocks.join("");

  if(d.patch) addRef((prewar?"insignia-prewar.html?year="+year:"insignia-"+year+".html")+"#"+id,"Division insignia and attribution");
  const reading=prewar?"The dated roster identifies the units. Company diagrams use period establishments or examples where returns are incomplete. They illustrate weapons and roles. Actual personnel and equipment on hand varied. "+(d.patch?"The emblem identifies the formation and may date from a later campaign.":""):
    d.coverOnly?"These cover names do not represent additional troops.":
    d.planned?"The plan records the intended designations. No operational company strength is implied.":
    admin&&year>="1944"?"The roster distinguishes documented assignments from representative companies, batteries and support units. Dates identify earlier lists where the dated return omits battalion numbers.":
    admin&&year>="1942"?"The roster distinguishes documented assignments from representative training companies, batteries and support elements. The chart omits unconfirmed battalion numbers.":
    admin?"The chart lists the headquarters and subordinate units identified for the period. Where the records give no company roster, the chart shows the battalion staff or a labeled training example.":
    "The dated roster identifies the formation. Where unit returns are incomplete, the diagrams use the organization of the corresponding wave or branch. Company numbers follow the usual sequence where assignments are unknown. Crews, transport and weapons illustrate roles and cannot be added to obtain actual division strength.";
  const siblings=divisions.filter(u=>u.group===d.group);
  const index=siblings.indexOf(d);
  const prev=siblings[index-1], next=siblings[index+1];
  document.getElementById("notes").innerHTML=`<h2>Organization and sources</h2><p>${reading}</p>
    ${year==="1945"&&d.type45&&type==="inf"&&!d.staffOnly&&!d.coverOnly&&!d.planned?"<p>The Type 45 illustrations follow Nafziger’s equipment table where the sources differ. It gives four howitzers in each heavy battery and five replacement companies. Tessin lists six howitzers and four replacement companies. A divisional return takes precedence when available.</p>":""}
    ${d.patch?"":prewar?"<p>The abbreviation at upper left identifies the service or formation.</p>":"<p>The upper-left abbreviation identifies the branch where a divisional emblem could not be verified.</p>"}
    <ul>${[...references].map(([url,label])=>(/^[0-9]{3}[A-Z]{4}$/.test(url)||url.startsWith("local:"))?
      `<li>${label}</li>`:`<li><a href="${url}">${label}</a></li>`).join("")}</ul>
    <nav class="links" aria-label="Nearby formations">
      ${prev?`<a href="${prev.link}">‹ ${prev.title}</a>`:""}
      <a href="${back}">${year} directory</a><a href="#division">Back to top</a>
      ${next?`<a href="${next.link}">${next.title} ›</a>`:""}
    </nav>`;
};
