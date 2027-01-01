"use strict";
(()=>{
  // The directory distinguishes field appointments, regimental establishments
  // and explicitly dated or planned orders of battle. Dates refer to the
  // source's organisation, rather than to every move made within a year.
  const wiki=(name,label)=>[label||name.replaceAll("_"," "),"https://en.wikipedia.org/wiki/"+name];
  const baor=["BAOR Locations · command history","https://baor-locations.org/home-3/history-of-baor/"];
  const rhine=["BAOR Locations · brigade transfers and headquarters since 1949","https://baor-locations.org/history-of-baor-from-1949/"];
  const armyURL="https://www.army.mod.uk/learn-and-explore/about-the-army/formations-divisions-and-brigades/";
  const structure=["British Army · formations, divisions and brigades",armyURL];
  const arrc=armyURL+"headquarters-allied-rapid-reaction-corps/";
  const army2020=wiki("Army_2020","Army 2020 · original reaction, adaptable and support structures");
  const options=wiki("Options_for_Change","Options for Change · reductions and regimental mergers");
  const modern=wiki("Structure_of_the_British_Army","British Army · detailed unit and station lists");
  const reserve=wiki("Army_Reserve_(United_Kingdom)","Army Reserve · the postwar Territorial Army");
  const museum=["National Army Museum · histories of regiments and corps","https://www.nam.ac.uk/series/regiments-corps"];
  const future=["British Army · Future Soldier Guide, November 2021, pp. 38–81","https://assets.publishing.service.gov.uk/media/61a782a68fa8f50379269dfc/ADR010310-FutureSoldierGuide_30Nov.pdf#page=20"];
  const field19=["British Army · Commander Field Army, Annex C, organisation chart as at 1 August 2019, local collection (British Field Army Structure.pdf)",""];
  const refs89=[wiki("Outline_of_the_British_Army_at_the_end_of_the_Cold_War","British Army · districts, brigades and unit locations, 1989"),
    ["British Army of the Rhine · July 1989 order of battle","https://bristolgunners.org/images/BAOR-ORBAT-July-1989.pdf"],
    ["Andy Johnson and Pat Callahan · NATO Order of Battle 1989, Mod 8, United Kingdom section (local collection)",""]];
  const para=["Airborne Assault Museum · formation of 16 Air Assault Brigade","https://paradata.org.uk/content/4663976-formation-of-16-air-assault-brigade"];
  const para5=["Airborne Assault Museum · 5 Airborne Brigade","https://paradata.org.uk/content/4634781"];
  const refs44=["Airborne Assault Museum · 44th Independent Parachute Brigade Group","https://paradata.org.uk/content/4634479"];
  const divref=n=>wiki(divisionPages[n],"Organisation and chronology · "+divisionPages[n].replaceAll("_"," "));
  const ordinal=n=>n+(n%100>=11&&n%100<=13?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const u=(title,short,kind="command",level="list",station="",extra={})=>({title,short:String(short),kind,level,station,...extra});
  const group=(title,units)=>({title,units:units.filter(Boolean)});
  const ref=r=>u(r.title,r.number,r.kind,"list",r.station,{link:r.id});
  const head=(station,role="Headquarters")=>u(role,"HQ","hq","list",station);
  function role(t,g){
    if(/^HQ |^Headquarters |^Commander |School |^District|^Military Works|^Control |^Command |^Provost Marshal|^Central Volunteer|^Area |Headquarters$/.test(t))return "hq";
    if(/Medical|Hospital|Ambulance|Surgical|Dental/.test(t))return "medical";
    if(/Army Air Corps|Aviation Regiment|Flight AAC|Squadron AAC|Regiment AAC/.test(t))return "air";
    if(/Electrical|Mechanical|REME|Workshop|Ordnance|Transport|Logistic|Supply|Stores|Pioneer Corps|Movement|Postal|Service Corps|Maintenance|Recovery|Port |Petroleum|Depot|Catering|Repair/.test(t))return "train";
    if(/Engineer|Squadron RE|EOD|Bomb Disposal|Works Group|Infrastructure/.test(t))return "pioneer";
    if(/Signal|Communication|Electronic Warfare|Telecommunications|Intelligence|Intercept/.test(t))return "signal";
    if(/Air Defence|Anti-Aircraft|Air Defense/.test(t+" "+g)&&/Artillery|Battery|Air Defence/.test(t))return "aa";
    if(/Artillery|Battery|Honourable Artillery|RHA|Gun Troop|Field Regiment|Locating Regiment/.test(t))return "art";
    if(/Armoured Brigade/.test(g)&&/Blues and Royals|17th\/21st Lancers/.test(t))return "armor";
    if(/Tank Regiment|Wessex Yeomanry|King['’]s Royal Hussars|Queen['’]s Royal Hussars|Royal Scots Dragoon Guards|Queen's Own Hussars|Royal Hussars|Royal Irish Hussars|Royal Dragoon Guards|Royal Hussars|Lancers|Hussars|Dragoon Guards|Hussar/.test(t)){
      if(/Light|Recce|Reconnaissance|Strike/.test(g)||/Lancers|Queen's Dragoon Guards/.test(t))return "recon";
      return "armor";
    }
    if(/Life Guards|Blues and Royals|Horse Guards|Dragoons|Yeomanry|Cavalry|Reconnaissance/.test(t))return "recon";
    if(/Parachute Regiment|Parachute Battalion|Pathfinder|PARA\b/.test(t))return "airborne";
    if(/Infantry|Battalion|Rifles|Guards|Gurkha|Rangers|Fusiliers|Regiment of Scotland|Royal Hampshire Regiment|Black Watch|London Regiment|Gloucestershire Regiment|Gibraltar Regiment|Highlanders|Foresters|Royal Welsh|Light Infantry|Ulster Defence/.test(t)){
      if(/(Armoured|Mechanised)/.test(g)&&!/\(V\)|Volunteers/.test(t))return "mech";
      return "inf";
    }
    return "command";
  }
  function unit(str,g,i){
    const [title,station="",manual="",short=""]=str.split("|");
    const kind=manual||role(title,g);
    const number=short||title.match(/^\d+(?:\/\d+)?/)?.[0]||
      title.replace(/^(The |1st )/,"").split(/[\s-]+/).filter(x=>/[A-Z]/.test(x[0])).map(x=>x[0]).join("").slice(0,4)||i+1;
    const list=["command","hq"].includes(kind)||/Depot|School|Centre|Cadre|Platoon|Headquarters|HQ |Hospital|Detachment|Troop\b|Training Unit|Flight\b|Police|Group\b|Establishment|Force\b|District\b|Ambulance|Workshop/.test(title);
    const level=list?"list":/Company|Squadron|Battery/.test(title)?"co":"bn";
    return u(title,number,kind,level,station);
  }
  const rows=groups=>groups.map(([title,entries])=>group(title,entries.map((str,i)=>unit(str,title,i))));
  const brigades=(...names)=>group("Brigades and task forces",names.filter(Boolean).map(s=>{
    const [number,title,station]=s.split("|");
    return u(title,number,/Armoured/.test(title)?"armor":/Engineer/.test(title)?"pioneer":/Airborne|Parachute/.test(title)?"airborne":/Artillery/.test(title)?"art":/Logistic|Sustainment/.test(title)?"train":"inf","list",station);
  }));
  const b=(n,type="Infantry",station="")=>n+"|"+ordinal(n)+" "+type+" Brigade|"+station;
  const task=(name,station)=>name[0]+"|Task Force "+name+"|"+station;
  const reg=(n,title,kind="inf",station="")=>u(ordinal(n)+" Battalion, "+title,n,kind,"bn",station);
  const paras=(...ns)=>ns.map(n=>reg(n,"The Parachute Regiment","airborne"));
  const arm=(n,title,station)=>u(title,n,"armor","bn",station);
  const ra=(n,desc="",kind="art")=>u(n+" "+(desc?desc+" ":"")+"Regiment Royal Artillery",n,kind,"bn");
  function roster(y){
    if(!Number.isInteger(y)||y<1946||y>2026)return [];
    const all=[];
    function add(id,number,kind,level,title,station,notes,sources,groups,parent,date=String(y)){
      const item={id,number:String(number),kind,level,title,station,notes:typeof notes==="string"?[notes]:[...notes],
        sources:sources.map(a=>a.slice()),groups:groups.filter(g=>g?.units?.length),parent,date};
      if(!item.groups.length)item.groups=[group("Headquarters",[head(station,title+" Headquarters")])];
      all.push(item);
      return item;
    }
    const find=id=>all.find(d=>d.id===id);
    const links=(title,ids)=>group(title,ids.map(find).filter(Boolean).map(ref));
    const api={y,add,find,links};
    if(y<1993)cold(api);
    else recent(api);
    if(y<1995)territorial(api);
    else if(y<2015)reserveDirectory(api);
    if(y<2015)establishments(api);
    for(const r of all)if(r.parent&&!find(r.parent))throw Error("Missing parent of "+r.id+" in "+y);
    return all;
  }


  function cold({y,add,links}){
    const snapshot=y===1989;
    // Posting dates from the barracks histories in the July 1989 BAOR list.
    // A posting that spans the selected year need not span January–December.
    const locations={
      7:[[1988,1992],[1985,1990],[1986,1991]],
      12:[[1984,1993],[1985,1990],[1987,1991]],
      22:[[1985,1993],[1984,1993],[1988,1993],[1987,1996]],
      4:[[1988,1992],[1987,1990],[1986,1991]],
      6:[[1988,1992],[1988,1991],[1988,1993]],
      33:[[1984,1990],[1988,1993],[1984,1990]],
      11:[[1986,1992],[1989,1993],[1986,1991]],
      20:[[1983,1992],[1986,1991],[1988,1993]]
    };
    function historical(d){
      return rows(order89[d]).filter(g=>g.title.includes("Armoured Brigade")).map(g=>{
        const dates=locations[parseInt(g.title,10)];
        const units=g.units.filter(r=>r.level==="bn").filter((r,i)=>{
          const [start,end]=dates[i];
          if(y<start||y>end)return false;
          r.note="Home posting, "+start+"–"+end;
          return true;
        });
        return group(g.title+" area · recorded postings",units);
      }).filter(g=>g.units.length);
    }
    function details(groups){
      const field={1:"A B E",4:"29 88 97",40:"38 137 129",2:"L N O",3:"C D J",49:"127 55 143",19:"28 25 13",26:"17 16 159",45:"52 94 170",27:"6 23 49"};
      const engineers={21:"1 4 7 45",26:"5 25 30 2",35:"29 37 42 44"};
      for(const g of groups)for(const r of g.units){
        if(r.level!=="bn")continue;
        const t=r.title;
        const label=(names,type)=>names.split(" ").map(v=>v+" "+type);
        if(/Armoured Brigade/.test(g.title)&&r.kind==="armor"){
          r.names=label(/Blues and Royals/.test(t)?"A B C":/2nd Royal Tank Regiment/.test(t)?"Ajax Badger Cyclops Huntsman":"A B C D","Squadron");
          r.note=(r.names.length===4?"Type 57":"Type 43")+" · "+(/Royal Scots Dragoon Guards|2nd Royal Tank|14th|17th|3rd Royal Tank|Blues/.test(t)?"Challenger 1":"Chieftain");
        }else if(r.kind==="mech"&&/Armoured Brigade/.test(g.title)){
          r.names=label(/Argyll|Queen's Own Highlanders/.test(t)?"A B D":/2nd Battalion, Queen's Regiment/.test(t)?"A C":"A B C","Company");
          if(/Scots Guards/.test(t))r.names=["Right Flank (A) Company","C Company","Left Flank (D) Company"];
          if(/Grenadier Guards/.test(t))r.names=["Queen’s Company","No. 2 Company","No. 3 Company"];
          if(/Staffordshire Regiment/.test(t))r.names[2]="C (Prince of Wales’s) Company";
          r.note=/Grenadier Guards|Staffordshire|Royal Scots \(/.test(t)?"Warrior armoured infantry":"FV432 mechanised infantry";
        }else if(/Field Regiment/.test(t)&&field[r.short])r.names=label(field[r.short],"Battery");
        else if(/Engineer Regiment/.test(t)&&engineers[r.short])r.names=label(engineers[r.short],"Squadron");
        else if(/Royal Lancers|Queen's Dragoon Guards/.test(t))r.names=label("A B C D","Squadron");
        if(r.names)r.companies=r.names.length;
      }
      return groups;
    }
    const origin=y<1954?"Bad Oeynhausen":"Rheindahlen";
    const corps=y>=1951?"corps1":"baor";
    const abroad=[];
    function formation(id,n,title,place,units,notes,kind="inf",parent=corps,extra=[],level="division"){
      const doc=snapshot&&order89[id];
      const refs=[baor,rhine,...extra,...(doc?refs89:[])];
      const groups=doc?details(rows(doc)):units;
      if(y>=1956&&y<1978&&((y<1958&&id==="div4")||(y>=1958&&y<1964&&id==="div2")||(y>=1964&&id==="div1"))){
        refs.push(wiki("11_Brigade_(United_Kingdom)"));
        const mid=y>=1961&&y<1966;
        const m=mid?"11th Infantry Brigade Group · February 1961 establishment":y<1958?"11th Infantry Brigade · 1956":y<1961?"11th Infantry Brigade Group · 1958–59":y<1970?"11th Infantry Brigade · conversion period":"7th and 11th Brigades · mechanised trial establishment";
        const sq=u("211 Signal Squadron, Royal Signals",211,"signal","co","Minden");
        groups.push(group(m,y<1958?[arm(9,"9th Queen’s Royal Lancers","Detmold"),reg(1,"Sherwood Foresters","inf","Sennelager"),reg(1,"Manchester Regiment","inf","Minden"),reg(1,"Dorset Regiment","inf","Minden")]:
          y<1961?[arm(y<1959?7:4,y<1959?"7th Royal Tank Regiment":"4th Royal Tank Regiment"),reg(1,y<1959?"North Staffordshire Regiment":"South Wales Borderers"),reg(1,"Middlesex Regiment"),reg(1,"Royal Lincolnshire Regiment"),ra(19,"Field"),u("25 Field Squadron, Royal Engineers",25,"pioneer","co")]:
          mid?[sq,arm("A","Armoured regiment"),...[1,2,3].map(n=>u("Infantry battalion "+n,n,"inf","bn")),u("Field regiment, Royal Artillery","RA","art","bn"),u("Field squadron, Royal Engineers","RE","pioneer","co"),u("Reconnaissance flight, Army Air Corps","AAC","air")]:
          y<1970?[sq,arm("SG","Royal Scots Greys"),reg(1,"Duke of Edinburgh’s Royal Regiment"),reg(1,y<1967?"Royal Welch Fusiliers":"Gordon Highlanders"),reg(1,y<1968?"Black Watch":"Sherwood Foresters")]:
          [arm("A","First armoured regiment"),arm("B","Second armoured regiment"),u("First mechanised infantry battalion",1,"mech","bn"),u("Second mechanised infantry battalion",2,"mech","bn")]));
        if(y>=1970)notes=[notes,"The 1966 trial used two armoured regiments and two mechanised battalions in each brigade. This example illustrates one brigade."];
      }
      if(y>=1984&&y<=1991&&!snapshot&&["div1","div3","div4"].includes(id)){
        const posts=historical(id);
        if(posts.length){
          groups.push(...posts);
          refs.push(refs89[1]);
          notes=[notes,"The posting groups identify units stationed here during part or all of "+y+". They follow the 1989 brigade areas. A garrison does not establish wartime command."];
        }
      }
      if(snapshot&&["div1","div3","div4"].includes(id))notes=[notes,"Company and squadron names follow the July 1989 BAOR return. Where brigade assignments or equipment differ from Mod 8, the dated return takes precedence."];
      const item=add(id,n,kind,level,title,place,notes,refs,groups,parent,doc?"1989 · field roster":String(y));
      if(parent===corps)abroad.push(id);
      return item;
    }
    const inf=n=>ordinal(n)+" Infantry Division";
    const ar=n=>ordinal(n)+" Armoured Division";
    const brig=(n,station)=>b(n,"Armoured",station);
    const mech=(n,station)=>b(n,"Mechanised",station);
    const regular="The divisional record traces higher command and brigade assignments. The separate regimental lists show the battalions of each regiment.";
    const transition="The new division exercised control through task force headquarters. The organisation below illustrates the divisional establishment. Battalions could move between task forces.";
    const tools=()=>group("Divisional establishment",[
      ...[1,2].map(n=>u("Armoured regiment "+n,"A"+n,"armor","bn")),
      ...[1,2,3].map(n=>u("Mechanised infantry battalion "+n,"I"+n,"mech","bn")),
      ...[1,2].map(n=>u("Artillery regiment "+n,"G"+n,"art","bn"))]);
    if(y===1946){
      formation("div53",53,"53rd (Welsh) Infantry Division","Germany",[brigades(b(71),b(158),b(160))],
        "The occupation command became the new 2nd Infantry Division in 1947.","inf","baor",[divref(53)]);
      formation("arm7",7,ar(7),"Germany",[brigades(brig(22),b(131,"Lorried Infantry"))],
        "Occupation duties followed the advance to Hamburg.","armor","baor",[divref("7arm")]);
      formation("div5",5,inf(5),"Germany",[brigades(b(13),b(15),b(17))],
        "The division served with the occupation army until 1947.","inf","baor",[divref(5)]);
    }
    if(y>=1949&&y<1960)formation(y<1958?"arm7":"div5",y<1958?7:5,y<1958?ar(7):"5th Division","Verden",
      [brigades(brig(7,"Soltau"),y<1956&&b(31,"Lorried Infantry","Lüneburg"),y===1957&&b(10,"Infantry","Hildesheim"),y>=1958&&b(12,"Infantry","Osnabrück"))],
      "The headquarters at Verden passed from the 7th Armoured Division to the 5th Division and then to the 1st Division. Accounts differ on the date of the first change. This index follows the 5th Division’s history.",
      y<1958?"armor":"inf",corps,[divref(5),divref("7arm")]);
    if(y>=1950&&y<1956)formation("arm11",11,ar(11),"Herford",
      [brigades(brig(33,"Paderborn"),y>=1951&&b(91,"Lorried Infantry","Hildesheim")),y===1951&&group("Engineers",[u("11th Engineer Group",11,"pioneer")])],
      "The headquarters formed in September 1950. Its conversion to the 4th Infantry Division followed in April 1956.","armor");
    if(y>=1951&&y<1958)formation("arm6",6,ar(6),y===1951?"United Kingdom":y<1957?"Bünde":"Lübbecke",
      [brigades(y<1957&&brig(20,"Detmold"),y<1956&&b(61,"Lorried Infantry","Bad Lippspringe"))],
      "The division formed in Britain in 1951 and moved to Germany in May 1952. Its brigades transferred to other commands before the headquarters closed in 1958.","armor",y===1951?"land":corps);
    if(y>=1947&&y<1992){
      const home=y>=1983,tf=y>=1977&&y<1982;
      const brig=y<1958?[b(4,y<1950?"Infantry":"Guards", "Hübelrath"),b(5,"Infantry","Iserlohn"),b(6)]:
        y<1964?[b(6),b(11,"Infantry","Minden")]:
        y<1977?[y<1970?b(6):b(4,"Guards","Münster"),b(12,y<1969?"Infantry":"Mechanised","Osnabrück")]:
        tf?[task("Charlie","Münster"),task("Delta","Osnabrück")]:
        y===1982?[b(4,"Armoured","Münster"),b(12,"Armoured","Osnabrück")]:
        [b(15,"Infantry","Topcliffe"),b(24,y<1988?"Infantry":"Airmobile","Catterick"),b(49,"Infantry","Chilwell"),b(29,"Engineer")];
      formation("div2",2,home||y<1958?inf(2):y>=1977?ar(2):"2nd Division",
        home?"York":y<1959?"Hilden":"Lübbecke",[brigades(...brig),tf&&tools()],
        home?"Britain raised this reinforcement division at York after closing its armoured headquarters in Germany. Territorial infantry brigades served alongside a regular brigade.":
        tf?transition:regular,y>=1977&&!home?"armor":"inf",home?"uklf":corps,[divref(2),divref("bde24")]);
    }
    if(y<1960)formation("div1",1,inf(1),y<1948?"Palestine":y<1951?"Tripoli":y<1955?"Suez Canal Zone":"United Kingdom",
      [brigades(b(1),b(2),b(3))],"The division moved from Palestine to Libya and Egypt before returning to Britain. The three brigades illustrate its traditional structure. Detached units varied.","inf","land",[divref(1)]);
    else{
      const tf=y>=1978&&y<1981;
      const list=tf?[task("Alpha","Soltau"),task("Bravo","Hohne")]:[brig(7,"Soltau"),
        y<1964?brig(20,"Detmold"):y<1978?b(11,y<1970?"Infantry":"Armoured","Minden"):brig(22,"Hohne"),
        y>=1983&&brig(12,"Osnabrück"),y===1992&&brig(4,"Münster")];
      formation("div1",1,y<1978?"1st Division":ar(1),"Verden",[brigades(...list),tf&&tools()],
        snapshot?"The 7th, 12th and 22nd Armoured Brigades formed the division’s manoeuvre force. The sources identify Warrior and FV432 battalions alongside Challenger and Chieftain tank regiments.":tf?transition:regular,
        y<1978?"inf":"armor",corps,[divref(1)]);
    }
    if(y===1946||y>=1950&&y<1977)formation("div3",3,inf(3),y===1946?"Middle East":y>=1951&&y<1954?"Suez Canal Zone":y<1959?"Colchester":"Bulford",
      [y<1961?brigades(b(7),b(8),b(9)):brigades(b(1),y>=1964&&b(5),b(19))],
      "The division disbanded in 1947 and re-formed in December 1950. These brigade groupings illustrate its organisation before and after the move to an air-portable reserve. Operational detachments varied.",
      "inf","land",[divref(3),divref("bde5"),divref("bde19")]);
    if(y>=1977){
      const tf=y<=1981;
      formation("div3",3,y===1992?"3rd (UK) Mechanised Division":ar(3),y===1992?"Bulford":"Soest",
        [y===1992?brigades(mech(1,"Tidworth"),mech(19,"Catterick"),b(5,"Airborne","Aldershot")):tf?
          brigades(task("Echo","Paderborn"),task("Foxtrot","Soest")):
          brigades(y>=1983&&brig(4,"Münster"),b(6,y>=1984&&y<1988?"Airmobile":"Armoured","Soest"),
            y<1986?b(19,"Infantry","Colchester"):brig(33,"Paderborn")),tf&&tools()],
        y===1992?"The armoured division moved from Soest to Bulford in the autumn. The brigade list follows its new UK role.":tf?transition:regular,
        y===1992?"inf":"armor",y===1992?"land":corps,[divref(3)]);
    }
    if(y>=1956){
      const tf=y>=1978&&y<=1981;
      const list=y<1958?[y===1956&&b(10),b(11),b(12),y===1957&&brig(20,"Detmold")]:
        y<1964?[b(4,"Guards"),b(5),y<1961&&brig(20,"Detmold")]:y<1978?[y<1970?b(4,"Guards"):brig(6,"Soest"),brig(20,"Detmold")]:
        tf?[task("Golf","Minden"),task("Hotel","Detmold")]:[brig(11,"Minden"),brig(20,"Detmold"),
          y<1986?brig(33,"Paderborn"):b(19,"Infantry","Colchester")];
      formation("div4",4,y===1956||y===1957?inf(4):y<1978?"4th Division":ar(4),"Herford",
        [brigades(...list),tf&&tools()],tf?transition:y>=1986?"The UK-based 19th Infantry Brigade reinforced this formation in wartime. Its peacetime command appears in the home district records.":regular,
        y<1978?"inf":"armor",corps,[divref(4)]);
    }
    if(y>=1968&&y<=1970)formation("div5",5,"5th Division","Wrexham",[brigades(b(2),b(8),b(39))],
      "Army Strategic Command controlled this short-lived formation. Its headquarters closed in February 1971.","inf","land",[divref(5)]);
    if(y>=1976&&y<=1985)formation("art1",1,"1st Artillery Division","Germany",
      [group("Royal Artillery",[ra(5,"Heavy"),ra(50,"Missile"),ra(12,"Air Defence","aa"),ra(22,"Air Defence","aa"),ra(94,"Locating")]),
        group("Attached troops",[reg(1,"The Royal Scots"),u("8 Transport Regiment, Royal Corps of Transport",8,"train","bn")])],
      "This roster follows the initial artillery division establishment. The headquarters later reverted to brigade status.","art");
    if(y<=1948)occupation(y,formation);
    if(y>=1951){
      add("corps1",1,"command","corps","1st British Corps","Bielefeld",
        "The corps brought together the British field formations in northern Germany. UK-based troops could join the corps on mobilisation.",
        [rhine,baor,...(snapshot?refs89:[])],[links("Field formations",abroad),
        ...snapshot?details(rows(order89.corps1)):[brigades(y>=1960&&(y<1976||y>1985)&&b(1,"Artillery"),
          y>=1961&&y<1976&&b(7,"Air Defence Artillery"),y>=1964&&y<=1968&&b(11,"Engineer"),
          y>=1977&&y<=1981&&"5|5th Field Force|Osnabrück")]],"baor");
    }
    add("berlin","B","command","brigade","British Troops Berlin","Berlin",
      "The British garrison reported to the occupation command. Its wartime arrangements differed from the formations assigned to 1st British Corps.",
      [baor,wiki("Berlin_Infantry_Brigade"),...(snapshot?refs89:[])],
      snapshot?rows(order89.berlin):[group("Garrison",[head("Berlin"),u("British infantry garrison","B","inf","list","British sector")])],"baor");
    add("baor","BAOR","army","army","British Army of the Rhine",origin,
      y<1951?"The occupation army reduced its strength before the new NATO commitment. This directory identifies selected formations during the transition.":
      "The army headquarters coordinated 1st British Corps and its supporting troops. Berlin retained a separate command.",
      [baor,rhine,...(snapshot?refs89:[])],[links("Commands and field formations",y>=1951?["corps1","berlin"]:[...abroad,"berlin"]),
        ...snapshot?rows(order89.baor):[group("Army headquarters",[head(origin)])]]);
    if(snapshot){
      for(const [code,num,name,loc] of [
        ["scot","SC","Army Headquarters Scotland","Edinburgh"],["ne","NE","North-East District","York"],
        ["east","E","Eastern District","Colchester"],["london","L","London District","London"],
        ["se","SE","South-East District","Aldershot"],["sw","SW","South-West District","Bulford"],
        ["wales","W","Headquarters Wales","Brecon"],["west","WM","Western District","Shrewsbury"],
        ["nw","NW","North-West District","Preston"],["ni","NI","Headquarters Northern Ireland","Lisburn"],
        ["overseas","OS","Overseas garrisons","Belize, Brunei, Cyprus, Falklands, Gibraltar and Hong Kong"]
      ])add("district-"+code,num,"command","list",name,loc,"The roster combines regular and volunteer units. The suffix (V) identifies volunteer formations. Some had a reinforcement role outside their home district.",
        refs89,details(rows(order89[code])),code==="ni"||code==="overseas"?undefined:"uklf");
    }
    if(y>=1972)add("uklf","UKLF","army","army","United Kingdom Land Forces","Wilton",
      "Districts administered the home army. Designated UK-based formations reinforced British forces in Germany.",[rhine,wiki("United_Kingdom_Land_Forces"),...(snapshot?refs89:[])],
      [links("Districts and formations",["div2",...["scot","ne","east","london","se","sw","wales","west","nw"].map(k=>"district-"+k)].filter(k=>y>=1983||k!=="div2")),
        !snapshot&&group("Home formations",[y>=1977&&y<1983&&u("24th Airportable Brigade",24,"inf"),y>=1977&&y<1983&&u("5th Field Force",5,"inf"),y>=1983&&u("5th Airborne Brigade",5,"airborne"),u("19th Infantry Brigade",19,"inf","list","Colchester")])]);
    add("land","UK","command","list","Regular Army outside the Rhine command","United Kingdom and overseas",
      "The national list groups formations outside the Rhine command. See the regimental records for the infantry and cavalry establishments.",
      [divref(1),divref(3),divref(5),baor],[links("Divisions and headquarters",["div1","div3","div5","uklf","district-ni","district-overseas"].filter(id=>id==="div1"?y<1960:id==="div3"?y<1977||y===1992:id==="div5"?y>=1968:true)),
        group("Home and overseas duties",[head("London","London District"),y<1955&&u("British Troops Egypt","EG"),u("British Forces Hong Kong","HK"),u("British Forces Cyprus","CY")])]);
  }

  function territorial({y,add,links}){
    if(y<1947)return;
    const parent="ta",ids=[];
    const mixed="The named units show the reconstituted Territorial Army. Later reorganisations and mergers altered local battalions. The district dates refer to headquarters.";
    const at=(n,title,station)=>reg(n,title,"inf",station);
    const bn=(n,title,place)=>u(n+" Battalion, "+title,n,"inf","bn",place);
    const provost=wiki("List_of_Territorial_Army_units_in_the_Corps_of_Military_Police");
    const police={42:"Manchester",43:"Burnham-on-Sea",44:"Kent",49:"Leeds",50:"Hull",51:y<1950?"Dundee":"Perth",52:"Glasgow",53:"Cardiff",56:"Stoke Newington"};
    const history={44:[131,133],51:[153,154],53:["160th_(Welsh)_Brigade"],54:[161,"162nd_(East_Midland)_Brigade"],56:[168,169,"22nd_Armoured_Brigade_(United_Kingdom)"]};
    const sources=n=>[reserve,divref(n),provost,...(history[n]||[]).map(k=>wiki(Number.isInteger(k)?ordinal(k)+"_Infantry_Brigade_(United_Kingdom)":k))];
    const ta=(n,name,place,groups=[],kind="inf",from=1947)=>{
      if(y<from||y>1966)return;
      const title=(n===51&&y<1950?"51st/52nd":ordinal(n))+" ("+name+") "+(y>=1961?"Division/District":kind==="armor"?"Armoured Division":"Infantry Division");
      const notes=y>=1961?"The Territorial division and Regular Army district shared a headquarters. The earlier territorial lineage is shown here for reference.":mixed;
      ids.push("div"+n);
      add("div"+n,n,kind,"division",title,place,notes,sources(n),[group("Territorial Army",[head(place,title+" HQ"),police[n]&&(n!==56||y<1961)&&u("Divisional Provost Company, Royal Military Police",n,"command","co",police[n])]),...groups],parent);
    };
    if(y<1956){
      ids.push("airborne16");
      add("airborne16",16,"airborne","division","16th Airborne Division (TA)","United Kingdom",
        "The original 4th, 5th and 6th Parachute Brigades took new numbers in 1950. The division contracted to one brigade in 1956.",
        [divref(16),refs44],[
          ...[[10,11,14],[12,17,18],[13,15,16]].map((ns,i)=>group(ordinal((y<1950?4:44)+i)+" Parachute Brigade",paras(...ns))),
          group("Divisional artillery",[ra(285,"Airborne"),ra(291,"Airborne"),ra(292,"Airborne"),ra(629,"Airborne"),ra(446,"Airborne Light Anti-Aircraft","aa")]),
          group("Divisional troops",[u("131st Airborne Engineer Regiment",131,"pioneer","bn"),...Array.from({length:3},(_,i)=>u(ordinal((y<1950?4:44)+i)+" Parachute Field Ambulance",(y<1950?4:44)+i,"medical")),u("16th Airborne Divisional Signal Regiment (Middlesex Yeomanry)",16,"signal","bn"),u("North Somerset Yeomanry","NSY","recon","bn"),u("21st Special Air Service Regiment",21,"inf","bn")])],parent);
    }else if(y<1978){
      ids.push("para44");
      add("para44",44,"airborne","brigade",y<1967?"44th Independent Parachute Brigade Group (TA)":"44th Parachute Brigade (V)","London",
        "The former 12th/13th and 17th Battalions formed the 4th Battalion in 1967. The volunteer brigade disbanded in March 1978.",[divref("44para"),refs44],
        [group("Volunteer parachute battalions",y>=1967?paras(4,10,15):[...paras(10,15,17),u("12th/13th Battalion, The Parachute Regiment","12/13","airborne","bn")]),
          y>=1967&&group("Brigade troops",[y<1977&&u("289 Parachute Battery, Royal Horse Artillery",289,"art","co"),u("131 Independent Parachute Squadron, Royal Engineers",131,"pioneer","co"),u("144 Parachute Field Ambulance",144,"medical")])],parent);
    }
    if(y<1967){
      ta(42,"Lancashire","Manchester",[group("Divisional signals",[u("42nd (Lancashire) Divisional Signal Regiment",42,"signal","bn")])]);
      ta(43,"Wessex","Exeter",[
        group("128th Infantry Brigade · 1947",[at(4,"Royal Hampshire Regiment","Winchester"),at(4,"Oxfordshire and Buckinghamshire Light Infantry","Oxford"),u("4th/6th Battalion, Royal Berkshire Regiment","4/6","inf","bn","Reading")]),
        group("129th Infantry Brigade · 1947",[at(4,"Somerset Light Infantry","Bath"),at(5,"Gloucestershire Regiment","Gloucester"),at(4,"Wiltshire Regiment","Trowbridge")]),
        group("130th (West Country) Infantry Brigade · 1947",[at(4,"Devonshire Regiment","Exeter"),at(5,"Devonshire Regiment","Plymouth"),u("4th/5th Battalion, Duke of Cornwall’s Light Infantry","4/5","inf","bn","Truro"),at(4,"Dorsetshire Regiment","Dorchester")])]);
      ta(44,"Home Counties","South East England",[
        group("131st (Surrey) Infantry Brigade · 1947",[reg(5,"Queen’s Royal Regiment"),reg(6,"Queen’s Royal Regiment"),reg(6,"East Surrey Regiment")]),
        group("133rd Infantry Brigade · 1947",["The Buffs","Royal Sussex Regiment","Queen’s Own Royal West Kent Regiment"].map(r=>bn("4/5",r))),
        group("Divisional signals · 1947",[u("44th (Home Counties) Divisional Signal Regiment",44,"signal","bn","Stamford Brook",{names:["1 Squadron","2 Squadron","3 Squadron"]})])]);
      ta(48,"South Midland","West Midlands",[],"command",1961);
      ta(49,y<1956?"West Riding":y<1961?"West Riding and Midland":"West Riding and North Midland",y<1956?"Nottingham":"Leeds",
        [brigades(y<1956&&b(8,"Armoured"),b(146),y<1961&&b(147,y<1956?"Lorried Infantry":"Infantry")),group("Divisional artillery · 1947",[ra(269,"Field"),ra(270,"Field")])],y<1956?"armor":"inf");
      ta(50,"Northumbrian","North East England",[
        group("149th (Northumberland) Infantry Brigade · 1947",[at(4,"Royal Northumberland Fusiliers","Hexham"),at(7,"Royal Northumberland Fusiliers","Alnwick"),at(8,"Durham Light Infantry","Durham")]),
        group("151st Infantry Brigade · 1947",[at(4,"East Yorkshire Regiment","Kingston upon Hull"),at(4,"Green Howards","Northallerton"),at(6,"Durham Light Infantry","Bishop Auckland")]),
        group("Divisional troops · 1947",[u("Northumberland Hussars","NH","recon","bn","Newcastle upon Tyne"),arm(43,"43rd Royal Tank Regiment","Newcastle upon Tyne")])]);
      ta(51,y<1950?"Scottish":"Highland","Scotland",[
        group("153rd (Highland) Brigade · 1947",[at(11,"Seaforth Highlanders","Golspie"),bn("4/5","Queen’s Own Cameron Highlanders","Inverness"),bn("4/7","Gordon Highlanders","Aberdeen"),bn("5/6","Gordon Highlanders","Bucksburn")]),
        group("154th (Highland) Brigade · 1947",[at(7,"Argyll and Sutherland Highlanders","Stirling"),at(8,"Argyll and Sutherland Highlanders","Dunoon")])]);
      ta(52,"Lowland","Scotland",[group("Lowland division",[u("52nd (Lowland) Divisional Signal Regiment",52,"signal","bn"),u("Headquarters Royal Artillery, 52nd Division",52,"art")])],"inf",1950);
      ta(53,"Welsh","Wales",[group("160th (South Wales) Infantry Brigade · 1947",[at(2,"Monmouthshire Regiment","Pontypool"),at(4,"Welch Regiment","Llanelli"),at(5,"Welch Regiment","Pontypridd")])]);
      if(y<1961){
        ids.push("east-anglia");
        add("east-anglia","EA","command","list","East Anglian District","East Anglia",
          "The 54th did not return as a field division in 1947. Two independent brigades served in Eastern Command.",sources(54),[
          group("161st Independent Infantry Brigade · 1947",[reg(4,"Royal Norfolk Regiment"),reg(4,"Suffolk Regiment"),reg(4,"Essex Regiment")]),
          group("162nd Independent Infantry Brigade · 1947",[reg(5,"Bedfordshire and Hertfordshire Regiment"),reg(1,"Hertfordshire Regiment"),reg(5,"Northamptonshire Regiment")])],parent);
      }else ta(54,"East Anglian","East Anglia",[group("District troops",[u("54 Division/District Provost Company, RMP",54,"command","co")])],"command",1961);
      const london=(name,n,loc)=>u(name,n,"inf","bn",loc);
      ta(56,"London","London",y>=1961?[group("47th (London) Brigade",[at(4,"Queen’s Royal Surrey Regiment","Kingston upon Thames")])]:[
        y<1956&&group("22nd Armoured Brigade · 1947",[arm("CLY","City of London Yeomanry"),arm("WD","Westminster Dragoons"),arm("3/4","3rd/4th County of London Yeomanry"),arm(42,"42nd Royal Tank Regiment"),london("Queen Victoria’s Rifles","QVR"),u("Inns of Court Regiment","IC","recon","bn"),u("303 Signal Squadron",303,"signal","co")]),
        group(y<1956?"168th Lorried Infantry Brigade":"168th (County of London) Infantry Brigade",[
          y<1956?at(8,"Royal Fusiliers","Bloomsbury"):london("23rd London Regiment",23),y<1956&&london("London Rifle Brigade / Rangers","LRB","Finsbury"),
          london("London Scottish","LS","Westminster"),london("London Irish Rifles","LIR","Chelsea")]),
        y>=1956&&group("169th (Greenjacket) Brigade",[london("Queen Victoria’s Rifles","QVR"),london("Queen’s Westminsters","QW"),london("London Rifle Brigade / Rangers","LRB")])],y<1956?"armor":"inf");
    }
    if(y<1967||y>=1988){
      ids.push("bde107");
      add("bde107",107,"inf","brigade",y<1967?"107th (Ulster) Independent Infantry Brigade (TA)":"107th (Ulster) Brigade","Northern Ireland",
        y<1967?mixed:"The Army restored the brigade headquarters in November 1988 to administer the Territorial Army in Northern Ireland.",[divref(107),reserve],
        y<1967?[group("Infantry · 1947",[at(5,"Royal Inniskilling Fusiliers","Derry"),at(6,"Royal Ulster Rifles","Belfast"),at(5,"Royal Irish Fusiliers","Armagh")]),
          group("Brigade troops · 1947",[ra(661,"(Ulster) Field"),u("591 (Antrim) Independent Field Squadron",591,"pioneer","co"),u("107 Brigade Signal Squadron",107,"signal","co"),u("601 Company, Royal Army Service Corps",601,"train","co"),u("107 Field Ambulance",107,"medical")])]:
          [group("Territorial headquarters",[head("Northern Ireland")])],parent);
    }
    if(y>=1967){
      ids.push("volunteers");
      const v=y<1978?"Territorial and Army Volunteer Reserve":"Territorial Army";
      const rifles="Wessex Regiment";
      add("volunteers","VOL","inf","list","Volunteer regiments",v,
        "Examples of volunteer battalions and yeomanry regiments after the 1967 reorganisation. The 1989 district rosters give the wider mobilisation order.",
        [reserve,...refs89,wiki("Royal_Yeomanry"),wiki("Wessex_Regiment"),wiki("51st_Highland_Volunteers")],
        [group("Infantry",[...(y>=1978?paras(4,10,15):[]),reg(1,rifles),y>=1971&&reg(2,rifles),reg(1,"51st Highland Volunteers"),y>=1971&&reg(2,"51st Highland Volunteers")]),
        group("Yeomanry",[u("Royal Yeomanry","RY","recon","bn"),y>=1971&&u("Queen’s Own Yeomanry","QOY","recon","bn"),y>=1971&&u((y>=1979?"Royal ":"")+"Wessex Yeomanry","WY","armor","bn")])],parent);
    }
    add(parent,"TA","command","list",y>=1967&&y<1978?"Territorial and Army Volunteer Reserve":"Territorial Army","United Kingdom",
      y<1967?"The Army rebuilt the Territorial divisions in 1947. Most merged with their districts in 1961. Unit lists marked 1947 record the starting establishment.":
      "Volunteer formations supplemented the regular field army and home defence organisation. This selection traces the reserve through successive changes of organisation.",
      [reserve],[links("Territorial formations and units",ids)]);
  }
  function establishments({y,add}){
    const regular="Regimental directory of regular battalions. The groups trace related regiments through mergers. Units could serve in different brigades or overseas.";
    const refs=[museum,wiki("Infantry_of_the_British_Army"),wiki("1957_Defence_White_Paper"),wiki("List_of_British_Regular_Army_regiments_(1962)"),wiki("List_of_British_Army_Regiments_(2008)"),options,wiki("Delivering_Security_in_a_Changing_World")];
    const line=(name,count=1)=>Array.from({length:count},(_,i)=>reg(i+1,name));
    const firsts=(...names)=>names.filter(Boolean).map(n=>reg(1,n));
    const merge=(date,name,...names)=>y<date?firsts(...names):line(name);
    const gr=(name,...arrays)=>group(name,arrays.flat());
    add("guards","GDS","inf","list","Foot Guards",y<1968?"Brigade of Guards":"Household Division",
      "The list follows the enduring battalions after demobilisation. Independent companies preserved the colours and traditions of three suspended second battalions.",
      [...refs,wiki("Guards_Division")],[
        ...["Grenadier Guards","Coldstream Guards","Scots Guards","Irish Guards","Welsh Guards"].map((r,i)=>{
          const units=line(r,y<1993&&i<3?2:1);
          if(y>=1993&&i<3)units.push(u(["Nijmegen Company","No. 7 Company","F Company"][i]+", "+r,["N","7","F"][i],"inf","co"));
          return group(r,units);
        })]);
    add("line","INF","inf","list","Regular infantry regiments","British Army",
      [regular,y<1949?"The Army was demobilising. The directory shows the first battalion of each line regiment during the reduction to a single battalion.":"The listings follow full regular battalions. Temporary cadres, short-lived battalions, depots and independent companies are generally omitted."],
      [...refs,wiki("Brigade_of_Gurkhas")],[
        y<2006?gr("Scotland",firsts("Royal Scots",y<1968&&"Cameronians (Scottish Rifles)","King’s Own Scottish Borderers","Black Watch","Argyll and Sutherland Highlanders"),
          merge(1959,"Royal Highland Fusiliers","Royal Scots Fusiliers","Highland Light Infantry"),
          y>=1994?line("Highlanders"):firsts("Gordon Highlanders"),y<1994&&merge(1961,"Queen’s Own Highlanders","Seaforth Highlanders","Queen’s Own Cameron Highlanders")):
          gr("Scotland",line("Royal Regiment of Scotland",y<2013?5:4),y>=2013&&u("Balaklava Company, 5 SCOTS","5","inf","co")),
        y<1992?gr("Queen’s and Hampshire regiments",line("Royal Hampshire Regiment"),
          y>=1966?line("Queen’s Regiment",y<1970?4:3):firsts("Royal Sussex Regiment","Middlesex Regiment"),
          y<1966&&merge(1959,"Queen’s Royal Surrey Regiment","Queen’s Royal Regiment (West Surrey)","East Surrey Regiment"),
          y<1966&&merge(1961,"Queen’s Own Buffs","The Buffs (Royal East Kent Regiment)","Queen’s Own Royal West Kent Regiment")):
          gr("Princess of Wales’s Royal Regiment",line("Princess of Wales’s Royal Regiment",2)),
        gr("Fusiliers",y>=1968?line("Royal Regiment of Fusiliers",y<1969?4:y<1992?3:2):
          firsts("Royal Northumberland Fusiliers",y<1963?"Royal Warwickshire Regiment":"Royal Warwickshire Fusiliers","Royal Fusiliers","Lancashire Fusiliers")),
        y<1964?gr("East Anglia and Leicestershire",merge(1959,"1st East Anglian Regiment","Royal Norfolk Regiment","Suffolk Regiment"),
          merge(1960,"2nd East Anglian Regiment","Royal Lincolnshire Regiment","Northamptonshire Regiment"),
          merge(1958,"3rd East Anglian Regiment","Bedfordshire and Hertfordshire Regiment","Essex Regiment"),line("Royal Leicestershire Regiment")):
          gr("East Anglia",line("Royal Anglian Regiment",y<1970?4:y<1992?3:2)),
        y<2006?gr("Lancashire and the Border",merge(1959,"King’s Own Royal Border Regiment","King’s Own Royal Regiment (Lancaster)","Border Regiment"),
          merge(1958,"King’s Regiment","King’s Regiment (Liverpool)","Manchester Regiment"),
          y>=1970?line("Queen’s Lancashire Regiment"):line("Loyal Regiment (North Lancashire)"),
          y<1970&&merge(1958,"Lancashire Regiment","East Lancashire Regiment","South Lancashire Regiment")):
          gr("Lancashire and the Border",line("Duke of Lancaster’s Regiment",2)),
        y<2007?gr("Midlands",line("Cheshire Regiment"),merge(1959,"Staffordshire Regiment","South Staffordshire Regiment","North Staffordshire Regiment"),
          merge(1970,"Worcestershire and Sherwood Foresters Regiment","Worcestershire Regiment","Sherwood Foresters")):
          gr("Midlands",line("Mercian Regiment",y<2014?3:2)),
        y<2006?gr("Yorkshire",merge(1958,"Prince of Wales’s Own Regiment of Yorkshire","West Yorkshire Regiment","East Yorkshire Regiment"),
          firsts("Green Howards","Duke of Wellington’s Regiment",y<1968&&"York and Lancaster Regiment")):
          gr("Yorkshire",line("Yorkshire Regiment",y<2012?3:2)),
        y<2006?gr("Wales",line("Royal Welch Fusiliers"),merge(1969,"Royal Regiment of Wales","South Wales Borderers","Welch Regiment")):
          gr("Wales",line("Royal Welsh",y<2014?2:1)),
        y<1992?gr("Irish regiments",merge(1968,"Royal Irish Rangers","Royal Inniskilling Fusiliers","Royal Ulster Rifles","Royal Irish Fusiliers"),
          y>=1968&&line("Royal Irish Rangers",2).slice(1)):
          gr("Irish regiments",line("Royal Irish Regiment",y<1993?2:1)),
        y<2007?gr("Light infantry",y>=1968?line("Light Infantry",y<1969?4:y<1993?3:2):firsts("King’s Own Yorkshire Light Infantry","King’s Shropshire Light Infantry","Durham Light Infantry"),
          y<1968&&merge(1959,"Somerset and Cornwall Light Infantry","Somerset Light Infantry","Duke of Cornwall’s Light Infantry"),
          merge(1958,"Devonshire and Dorset Regiment","Devonshire Regiment","Dorsetshire Regiment"),
          merge(1994,"Royal Gloucestershire, Berkshire and Wiltshire Regiment","Gloucestershire Regiment",y>=1959?"Duke of Edinburgh’s Royal Regiment":"Royal Berkshire Regiment",y<1959&&"Wiltshire Regiment")):
          gr("The Rifles",line("The Rifles",5)),
        y<2007&&gr("Green Jackets",y>=1966?line("Royal Green Jackets",y<1992?3:2):y>=1958?
          firsts("1st Green Jackets (43rd and 52nd)","2nd Green Jackets (King’s Royal Rifle Corps)","3rd Green Jackets (The Rifle Brigade)"):
          firsts("Oxfordshire and Buckinghamshire Light Infantry","King’s Royal Rifle Corps","Rifle Brigade")),
        y>=1948&&gr("Brigade of Gurkhas",y>=1994?line("Royal Gurkha Rifles",y<1996?3:2):
          ["2nd King Edward VII’s Own Gurkha Rifles","6th Queen Elizabeth’s Own Gurkha Rifles","7th Duke of Edinburgh’s Own Gurkha Rifles","10th Princess Mary’s Own Gurkha Rifles"].flatMap(r=>line(r,y<1968?2:1)))
      ]);
    const pair=(yr,name,a,b)=>y<yr?[a,b]:[name];
    const t=(title,idx)=>arm(title.match(/^\d+/)?.[0]||title.split(" ").filter(s=>/^[A-Z]/.test(s)).map(s=>s[0]).join("").slice(0,4)||idx+1,title);
    const a=(title,...parts)=>group(title,parts.flat().filter(Boolean).map(t));
    add("rac","RAC","armor","list","Household Cavalry and Royal Armoured Corps","British Army",
      ["The regiments appear by family. Cavalry titles cover tanks, armoured cars and reconnaissance. The lists trace the continuing regular regiments through reductions.",
        "The tank regiment list follows the eight postwar regiments and subsequent amalgamations. Wartime battalions winding down after 1945 are omitted."],
      [museum,wiki("Royal_Armoured_Corps"),wiki("Royal_Tank_Regiment"),options,wiki("Household_Cavalry"),["Graham E. Watson · Deployment of British Armoured Regiments since 1948","https://forum.juhlin.com/filedata/fetch?d=1313947399&id=141046#page=3"]],[
        group("Household Cavalry",(y<1992?["Life Guards",...pair(1969,"Blues and Royals","Royal Horse Guards","1st The Royal Dragoons")]:["Household Cavalry Regiment","Household Cavalry Mounted Regiment"]).map((s,i)=>u(s,(y>=1992?["HCR","HCMR"]:["LG","RHG","RD"])[i],"recon","bn"))),
        a("Dragoon Guards",pair(1959,"1st The Queen’s Dragoon Guards","1st King’s Dragoon Guards","Queen’s Bays"),
          pair(1992,"Royal Dragoon Guards","4th/7th Royal Dragoon Guards","5th Royal Inniskilling Dragoon Guards"),
          pair(1971,"Royal Scots Dragoon Guards","3rd Carabiniers","Royal Scots Greys")),
        a("Hussars and Light Dragoons",y>=1993?["Queen’s Royal Hussars"]:pair(1958,"Queen’s Own Hussars","3rd The King’s Own Hussars","7th Queen’s Own Hussars"),
          y<1993&&pair(1958,"Queen’s Royal Irish Hussars","4th Queen’s Own Hussars","8th King’s Royal Irish Hussars"),
          y>=1992?["King’s Royal Hussars","Light Dragoons"]:pair(1969,"Royal Hussars","10th Royal Hussars","11th Hussars"),
          y<1992&&["14th/20th King’s Hussars","13th/18th Royal Hussars","15th/19th The King’s Royal Hussars"]),
        a("Lancers",pair(1960,"9th/12th Royal Lancers","9th Queen’s Royal Lancers","12th Royal Lancers"),
          pair(1993,"Queen’s Royal Lancers","16th/5th The Queen’s Royal Lancers","17th/21st Lancers")),
        group("Royal Tank Regiment",y===2014?[arm("RTR","Royal Tank Regiment")]:
          [1,2,3,4,5,6,7,8].filter(n=>y<1959||y===1959&&n===8||n<=5&&y<1969||n<=4&&y<1992||n===4&&y===1992||n<=2).map(n=>arm(n,ordinal(n)+" Royal Tank Regiment")))]
    );
    if(y<1948)add("airborne6",6,"airborne","division","6th Airborne Division","Palestine",
      "The occupation force retained wartime parachute and airlanding brigades. The Army disbanded the division in 1948.",[divref("airborne6"),divref("air16")],
      [brigades(b(2,"Parachute"),b(3,"Parachute"),b(6,"Airlanding"))],"land");
    else if(y<1977||y>=1983){
      const title=y<1960?"16th Independent Parachute Brigade Group":y<1965?"16th Parachute Brigade Group":y<1977?"16th Parachute Brigade":y<1999?"5th Airborne Brigade":"16 Air Assault Brigade";
      add(y<1977||y>=1999?"bde16":"bde5",y<1977||y>=1999?16:5,"airborne","brigade",title,y<1949?"Germany":y<1999?"Aldershot":"Colchester",
        "The battalions show the regular parachute pool available to the formation. Overseas tours, independent postings and specialist assignments changed the brigade’s strength.",
        [para,para5,divref("air16"),wiki("Parachute_Regiment_(United_Kingdom)")],[
          group("Regular parachute battalions",y<2006?paras(1,2,3):paras(2,3)),
          y>=1961&&group("Support",[u("7 Parachute Regiment, Royal Horse Artillery",7,"art","bn"),y>=2003&&u("23 Parachute Engineer Regiment",23,"pioneer","bn"),
            y>=1999&&u("13 Air Assault Support Regiment, Royal Logistic Corps",13,"train","bn")])],y<1972?"land":y<=1992?"uklf":undefined);
    }else add("parareg","PARA","airborne","list","Parachute Regiment","United Kingdom",
      "The former 16th Parachute Brigade became 6th Field Force in 1977. The regular battalions below belonged to the regiment during the transition.",[divref("air16"),para5],[group("Regular battalions",paras(1,2,3))]);
  }
  function recent({y,add,links}){
    const label=n=>ordinal(n)+" (United Kingdom) Division";
    const arrcref=["British Army · Headquarters Allied Rapid Reaction Corps",arrc];
    const iref=["British Army · 1st Division",arrc+"1st-united-kingdom-division/"];
    const iiiref=["British Army · 3rd Division",arrc+"3rd-united-kingdom-division/"];
    const boss=y<2015?"land":y<2026?"field":"arrc";
    const phase=y<2015?0:y<2019?1:y<2022?2:y<2026?3:4;
    const refs=[[options,divref(1),divref(3),wiki("7th_Armoured_Brigade_(United_Kingdom)"),["House of Commons Library · Strategic Defence Review, 1997, p. 42","https://researchbriefings.files.parliament.uk/documents/RP97-106/RP97-106.pdf#page=42"],wiki("Strategic_Defence_Review"),wiki("Delivering_Security_in_a_Changing_World")],
      [army2020,divref(1),divref(3)],[field19,wiki("Army_2020_Refine"),divref(6)],[future,divref(2021),divref(6)],
      [structure,arrcref,iref,iiiref,["British Army · 12th Armoured Brigade",iiiref[1]+"12th-armoured-brigade/"],
        ["Chief of the General Staff · Land Warfare Conference 2026","https://www.army.mod.uk/news/rusi-lwc-2026-chief-of-the-general-staff-speech/"],modern]][phase];
    const note=["The brigade list follows the main changes after Options for Change. The separate regimental directories trace regular battalions. Operational groupings changed between deployments.",
      "The Army 2020 plan groups regular and reserve units by projected brigade. Moves and transfers occurred in stages. This is the original model before Army 2020 Refine.",
      "The August 2019 command chart supplies the reference organisation for this period. Volunteer battalions appear alongside their regular partners.",
      "The November 2021 Future Soldier guide shows the intended organisation. Dates of implementation varied. Some units moved again before the Army completed the plan.",
      "This roster follows the British Army’s published command pages, supplemented by unit lists. Supporting regiments can work with several brigades. Garrisons indicate home stations."][phase];
    const date=[String(y),"Army 2020 · original plan","1 August 2019 · reference organisation","Future Soldier · November 2021 plan","2026 · published organisation"][phase];
    function post(id,n,kind,level,name,place,groups,parent=boss,desc=note){
      return add(id,n,kind,level,name,place,desc,refs,groups,parent,date);
    }
    const first=(units)=>post("div1",1,y<2014?"armor":"inf","division",y<2014?"1st (UK) Armoured Division":label(1),y<2015?"Herford":"York",units);
    const third=units=>post("div3",3,y<2015?"mech":"armor","division",y<2015?"3rd (UK) Mechanised Division":label(3),"Bulford",units);
    const airassault=(units,parent)=>post("bde16",16,"airborne","brigade","16 Air Assault Brigade"+(phase===3?" Combat Team":""),"Colchester",units,parent);
    const corps=(groups,parent)=>add("arrc","ARRC","command","corps","Allied Rapid Reaction Corps",y<2010?"Rheindahlen":"Innsworth",
      y<2026?"The United Kingdom provided the framework headquarters of this multinational NATO corps. The directory identifies the British headquarters contribution.":
        "The two British divisions came under the Allied Rapid Reaction Corps in 2026. The list covers the British contribution.",
      [arrcref,wiki("Allied_Rapid_Reaction_Corps"),...refs],groups,parent);
    if(y<2026)corps([group("Multinational headquarters",[head(y<2010?"Rheindahlen":"Innsworth","Headquarters ARRC"),u("ARRC Support Battalion","HQ","train","bn")])]);
    if(!phase){
      const mech=(n,place)=>b(n,"Mechanised",place);
      const generic=(n,armoured)=>group(ordinal(n)+" "+(armoured?"Armoured":"Mechanised")+" Brigade · early establishment",[
        arm("A","Armoured regiment"),armoured&&arm("B","Second armoured regiment"),u("Armoured infantry battalion",1,"mech","bn"),u(armoured?"Second armoured infantry battalion":"Mechanised infantry battalion",2,"mech","bn"),!armoured&&u("Second mechanised infantry battalion",3,"mech","bn")]);
      first([brigades(y<2008&&b(4,"Armoured","Osnabrück"),b(7,"Armoured","Hohne"),b(20,"Armoured","Paderborn"),y>=1999&&b(102,"Logistic")),
        ...y<2006?[4,7,20].map(n=>generic(n,true)):[group("7th Armoured Brigade · 2007 reference",[u("207 Signal Squadron",207,"signal","co"),arm(2,"2nd Royal Tank Regiment"),arm("SC","Royal Scots Dragoon Guards"),reg(1,"Royal Regiment of Fusiliers","mech"),reg(4,"Royal Regiment of Scotland","mech"),u("3rd Regiment, Royal Horse Artillery",3,"art","bn"),u("32 Engineer Regiment",32,"pioneer","bn"),u("2 Logistic Support Regiment",2,"train","bn"),u("29 Armoured Combat Support Medical Squadron",29,"medical","co"),u("2 Battalion REME",2,"train","bn"),u("111 Provost Company",111,"command","co")])]]);
      third([brigades(mech(1,"Tidworth"),y>=2008&&mech(4,"Catterick"),y<1999?b(5,"Airborne","Aldershot"):mech(12),
        y<2012&&b(19,y<2005?"Mechanised":"Light"),y<1999&&b(2,"National Communications","Corsham"),y<1999&&b(43,"(Wessex)","Exeter"),y>=1999&&b(101,"Logistic")),
        ...y<1999?[1,19].map(n=>generic(n,false)):[]]);
      if(y>=2008&&y<2011)add("div6",6,"command","division","6th Division","York",
        "This deployable headquarters prepared for command in Afghanistan. It had no permanent set of manoeuvre brigades.",[divref(6)],
        [group("Divisional command",[head("York","Headquarters 6th Division")])],boss);
      const region=(n,loc,gb)=>add("div"+n,n,"command","division",ordinal(n)+" Division",loc,
        "This regional headquarters managed administration and training. The Army closed the regional divisions in 2012.",[divref(n),options],[gb],boss);
      if(y>=1994&&y<2012)region(2,y<2000?"York":"Craigiehall",brigades(b(15,"(North East)","York"),
        y>=2000&&b(42,"(North West)","Preston"),y>=2000&&b(51,"(Scottish)","Stirling"),y>=2000&&b(52,"Infantry","Edinburgh")));
      if(y>=1995&&y<2012){
        region(4,"Aldershot",brigades(b(2,"Infantry","Shorncliffe"),y<1999&&b(24,"Airmobile","Colchester"),b(145,"Infantry","Aldershot")));
        region(5,"Shrewsbury",brigades(y<2000&&b(42,"(North West)","Preston"),b(143,"(West Midlands)","Shrewsbury"),b(160,"Infantry","Brecon")));
      }
      add("land","UK","army","army",y<1995?"United Kingdom Land Forces":y<2008?"Land Command":y<2012?"Land Forces":"Army Headquarters",y<2010?"Wilton":"Andover",
        "The directory brings together UK and Germany-based formations for comparison. Regional divisions and the deployable field divisions held different responsibilities.",
        [...refs,wiki("Land_Command"),wiki("British_Forces_Germany")],[links("Divisions",["div1","div2","div3","div4","div5","div6"]),
          group("Regional and overseas commands",[u(y===1993?"British Army of the Rhine":"British Forces Germany","BFG","command","list","Rheindahlen"),
            y<1994&&u("Berlin Infantry Brigade","B","inf"),u("London District","LD"),y<2008?u("Headquarters Northern Ireland","NI"):u("38th (Irish) Brigade",38,"inf"),
            y<1997&&u("British Forces Hong Kong","HK"),u("British Forces Cyprus","CY"),u("British Forces Brunei","BN")])]);
      return;
    }
    if(phase===1){
      first(rows(order15.div1));
      third(rows(order15.div3.slice(0,-1)));
      airassault(rows(order15.div3.slice(-1)),boss);
      post("ft","FTC","command","corps","Force Troops Command","Upavon",rows(order15.ft));
    }
    if(phase===2||phase===3){
      const plan=phase===3;
      const names={SCOTS:"Royal Regiment of Scotland",LANCS:"Duke of Lancaster’s Regiment",YORKS:"Yorkshire Regiment",ANGLIAN:"Royal Anglian Regiment",
        PWRR:"Princess of Wales’s Royal Regiment",RIFLES:"The Rifles",RGR:"Royal Gurkha Rifles",IRISH:"Royal Irish Regiment",CG:"Coldstream Guards",IG:"Irish Guards",
        SG:"Scots Guards",GG:"Grenadier Guards",WG:"Welsh Guards",MERCIAN:"Mercian Regiment",WELSH:"Royal Welsh",RRF:"Royal Regiment of Fusiliers",RANGER:"Ranger Regiment",PARA:"Parachute Regiment"};
      const horse={LD:"Light Dragoons",QOY:"Queen’s Own Yeomanry",QDG:"1st The Queen’s Dragoon Guards",RY:"Royal Yeomanry",SCOTS:"Royal Scots Dragoon Guards",
        SNIY:"Scottish and North Irish Yeomanry",HCR:"Household Cavalry Regiment",RTR:"Royal Tank Regiment",RL:"Royal Lancers",KRH:"King’s Royal Hussars",
        RWY:"Royal Wessex Yeomanry",RDG:"Royal Dragoon Guards",QRH:"Queen’s Royal Hussars",RMRE:"Royal Monmouthshire Royal Engineers",HAC:"Honourable Artillery Company"};
      const support={RA:["Regiment Royal Artillery","art"],RHA:["Regiment Royal Horse Artillery","art"],AD:["Air Defence Regiment Royal Artillery","aa"],RE:["Engineer Regiment, Royal Engineers","pioneer"],
        RLC:["Regiment Royal Logistic Corps","train"],REME:["Battalion Royal Electrical and Mechanical Engineers","train"],MED:["Medical Regiment, Royal Army Medical Corps","medical"],
        MI:["Military Intelligence Battalion","signal"],SIG:["Signal Regiment","signal"],AAC:["Regiment Army Air Corps","air"]};
      function g(title,codes,...extra){
        return group(title,[...codes.split(" ").map(code=>{
          const m=code.match(/^(\d+)([A-Z]+)$/);
          if(!m)return u(horse[code],code,code==="HAC"?"art":code==="RMRE"?"pioneer":/^(RTR|KRH|RWY|QRH)$/.test(code)?"armor":"recon","bn");
          const n=+m[1],k=m[2];
          if(support[k])return u(n+" "+support[k][0],n,support[k][1],"bn");
          return reg(n,names[k],k==="PARA"?"airborne":/Armoured|Mechanised/.test(title)?"mech":"inf");
        }),...extra]);
      }
      first(plan?[
        g("4th Light Brigade Combat Team","LD 1CG 1GG 2SCOTS 1LANCS 2RIFLES 1RGR 103RA 75RE 154RLC 102REME"),
        g("7th Light Mechanised Brigade Combat Team","SCOTS 1SG 4SCOTS 1YORKS 2ANGLIAN 1RIFLES 4RA 105RA 32RE 6RLC 1REME 3MED"),
        g("11th Security Force Assistance Brigade","1IG 3SCOTS 1ANGLIAN 3RIFLES 4PWRR",u("Outreach Group","OG")),
        g("19th Brigade · Army Reserve","SNIY QOY 3ANGLIAN 6SCOTS 7SCOTS 4LANCS 4YORKS 6RIFLES 8RIFLES 2IRISH"),
        g("8 Engineer Brigade","36RE 39RE 33RE 35RE 11RLC 28RE 101RE 71RE"),
        g("102 Operational Sustainment Brigade","7RLC 2REME 158RLC 159RLC 150RLC 101REME"),g("Information manoeuvre","1MI 5MI 2SIG 37SIG")
      ]:[
        g("4th Infantry Brigade","LD QOY 2SCOTS 6SCOTS 1LANCS 4LANCS 2YORKS 4YORKS"),
        g("7th Infantry Brigade","QDG RY 2ANGLIAN 3ANGLIAN 1ANGLIAN 4PWRR 1RIFLES 6RIFLES"),
        g("11th Infantry Brigade","2RGR 1IRISH 2IRISH 1CG 1IG 3PWRR"),
        g("51st Infantry Brigade","SCOTS SNIY 3SCOTS 7SCOTS 2RIFLES 8RIFLES"),
        brigades(b(8,"Engineer"),b(2,"Medical"),b(102,"Logistic"),b(104,"Logistic Support"))
      ]);
      third(plan?[
        g("1st Deep Recce Strike Brigade Combat Team","HCR QDG RL RY 1RHA 3RHA 5RA 19RA 104RA 26RA 101RA 6REME"),
        g("12th Armoured Brigade Combat Team","KRH RTR RWY 1MERCIAN 4MERCIAN 1WELSH 3WELSH 4RLC 4REME 2MED"),
        g("20th Armoured Brigade Combat Team","RDG QRH 1RRF 5RRF 5RIFLES 7RIFLES 1PWRR 3PWRR 1RLC 3REME 1MED"),
        g("7 Air Defence Group","12AD 16AD 106AD"),g("25 (Close Support) Engineer Group","21RE 22RE 26RE RMRE"),
        g("101 Operational Sustainment Brigade","10RLC 27RLC 151RLC 156RLC 157RLC 103REME 5REME"),g("Divisional intelligence and signals","4MI 7MI 1SIG 3SIG 15SIG 71SIG")
      ]:[
        g("1st Armoured Infantry Brigade","HCR RTR 1MERCIAN 4MERCIAN 3RIFLES"),
        g("12th Armoured Infantry Brigade","RL KRH RWY 1WELSH 3WELSH 1YORKS 1SG"),
        g("20th Armoured Infantry Brigade","RDG QRH 5RIFLES 7RIFLES 1RRF 5RRF 4SCOTS"),
        group("Divisional support",[u("25 Engineer Group",25,"pioneer"),u("1st Artillery Brigade",1,"art"),u("7 Air Defence Group",7,"aa"),u("101 Logistic Brigade",101,"train")])
      ]);
      const sixth=plan?[
        g("Army Special Operations Brigade","1RANGER 2RANGER 3RANGER 4RANGER",u("255 Signal Squadron",255,"signal","co")),
        g("77th Brigade","HAC 6MI",u("Staff Corps","SC"))
      ]:[g("Specialised Infantry Group","1SCOTS 4RIFLES 2LANCS 2PWRR"),
        group("Brigades",[u("77th Brigade",77),u("1st Intelligence, Surveillance and Reconnaissance Brigade",1,"signal"),u("1st Signal Brigade",1,"signal"),u("11th Signal Brigade",11,"signal")])];
      if(y<2024)post("div6",6,"command","division",label(6),"Upavon",sixth);
      airassault([g("Battalions and supporting regiments",plan?"2PARA 3PARA 4PARA 2RGR 1IRISH 7RHA 23RE 13RLC 16MED":"2PARA 3PARA 4PARA 1RGR 7RHA 23RE 13RLC 16MED",
        u("216 Parachute Signal Squadron",216,"signal","co"),u("Pathfinder Platoon","PF","airborne"))],boss);
      if(plan)post("ft","FAT","command","list","Field Army Troops","United Kingdom",[
        ...y>=2024?sixth:[],g("Intelligence, Surveillance and Reconnaissance Group","32RA 47RA 2MI 3MI"),
        g("Cyber and Electromagnetic Activities Effects Group","13SIG 14SIG 21SIG"),g("2nd Medical Group","21MED 22MED 214MED 206MED 215MED 203MED 210MED 202MED 256MED 254MED 243MED")]);
    }
    if(phase===4){
      // Prefer each division's own description for the parent formation.
      const sub=rows(order26.arrc);
      const div1=rows(order26.div1);
      const ix=div1.findIndex(g=>g.title.startsWith("16 Air"));
      airassault(div1.splice(ix,1),"div1");
      const light=div1.find(g=>g.title.startsWith("7th Light"));
      light.units=light.units.filter(r=>!r.title.includes("The Rifles"));
      light.units.push(reg(4,"Royal Regiment of Scotland","mech"),u("1 Close Support Battalion REME",1,"train","bn"),u("3 Medical Regiment",3,"medical","bn"),u("6 Regiment Royal Logistic Corps",6,"train","bn"));
      const sustain=div1.find(g=>g.title.startsWith("102 "));
      sustain.units=sustain.units.filter(r=>!/^(3 Medical Regiment|6 Regiment,|1 Close Support)/.test(r.title));
      first([links("Air assault",["bde16"]),...div1,...sub.filter(g=>/Military Police|Engineer/.test(g.title))]);
      const div3=rows(order26.div3);
      div3.find(g=>g.title.startsWith("12th ")).units.push(reg(3,"The Rifles","mech"));
      const iron=third([...div3,...sub.filter(g=>/Air Defence/.test(g.title))]);
      // The regimental pages identify equipment and, for three units, the batteries.
      const artillery={
        1:["Archer self-propelled guns."],
        3:["Multiple Launch Rocket System (MLRS)."],
        5:["Surveillance and target acquisition, including weapon locating and counter-fire support.",[
          "Q/HQ (Sanna’s Post) Battery","53 (Louisburg) Air Assault Battery","4/73 (Sphinx) Special OP Battery",
          "93 (Le Cateau) Battery","K (Hondeghem) Battery","P Battery (The Dragon Troop)"],"Marne Barracks, Catterick"],
        12:["Stormer self-propelled high-velocity missile systems for close air defence.",null,"Thorney Island, Emsworth"],
        16:["Sky Sabre air defence system with radar, launchers and command vehicles.",null,"Baker Barracks, Thorney Island"],
        19:["Archer self-propelled guns."],
        26:["M270A2 Multiple Launch Rocket System (MLRS) and Nyan One Way Effector (OWE).",[
          "55 (The Residency) HQ Battery","132 Battery (The Bengal Rocket Troop) · MLRS",
          "159 (Colenso) Battery · OWE","176 (Abu Klea) Battery · MLRS"]],
        101:["Army Reserve regiment operating the M270 Multiple Launch Rocket System (MLRS), paired with 26 Regiment.",[
          "203 (Elswick) Battery","204 (Tyneside Scottish) Battery","205 (3rd Durham Volunteer Artillery) Battery","269 (West Riding) Battery"]]
      };
      for(const unit of iron.groups.flatMap(g=>g.units)){
        const n=Number(unit.short);
        if(!artillery[n]||!/Regiment Royal (Horse )?Artillery/.test(unit.title))continue;
        const [note,names,station]=artillery[n];
        unit.note=note;
        if(names)unit.names=names;
        if(station)unit.station=station;
        const page=ordinal(n)+" Regiment Royal "+(n===1||n===3?"Horse ":"")+"Artillery";
        iron.sources.push(["British Army · "+page,"https://www.army.mod.uk/learn-and-explore/about-the-army/corps-regiments-and-units/royal-artillery/"+page.toLowerCase().replaceAll(" ","-")+"/"]);
      }
      corps([links("Divisions",["div1","div3"]),...sub.filter(g=>!/Air Defence|Military Police|Engineer/.test(g.title))],"land");
      const ft=rows(order26.ft);
      ft[0].units=ft[0].units.filter(u=>!u.title.includes("3rd Battalion, The Rifles"));
      post("ft","LFT","command","list","Land Forces Troops","United Kingdom",ft,"land");
      post("london","LD","command","list","London District","London",rows(order26.london),"land");
      add("land","UK","army","army","Land Forces","United Kingdom",
        "In 2026 the Army retired the Field Army headquarters. Commander Land Forces assumed responsibility for the new command.",
        refs,[links("British formations and headquarters",["arrc","ft","london"])]);
    }else add("field","FA","army","army","Field Army","Andover",note,refs,[links("Divisions and independent formations",["div1","div3","div6","bde16","ft"])],undefined,date);
  }
  function reserveDirectory({y,add}){
    if(y<2008){
      add("ta","TA","command","list","Territorial Army","United Kingdom",
        "Selected volunteer regiments during the reductions of the 1990s. The 2012 reference order gives a later roster of the Territorial Army.",
        [reserve,options,wiki("Royal_Yeomanry"),wiki("Royal_Mercian_and_Lancastrian_Yeomanry"),wiki("Parachute_Regiment_(United_Kingdom)")],[
          group("Yeomanry",[u("Royal Yeomanry","RY","recon","bn"),u("Queen’s Own Yeomanry","QOY","recon","bn"),
            u("Royal Mercian and Lancastrian Yeomanry","RMLY","armor","bn"),u("Royal Wessex Yeomanry","RWY","armor","bn")]),
          group("Parachute Regiment",y<1999?paras(4,10,15):paras(4))]);
      return;
    }
    add("ta","TA","command","list",y<2014?"Territorial Army":"Army Reserve","United Kingdom",
      "The 2012 return provides a reference roster for the transition to Army 2020. Named squadrons, batteries and companies follow the 2012 list. Some units subsequently transferred or disbanded.",
      [wiki("List_of_Territorial_Army_units_(2012)"),reserve,army2020],
      order12.map(([title,units])=>group(title,units.map(([name,n,k,loc,names])=>u(name,n,k,"bn",loc,{names:names.slice(),companies:names.length})))),
      undefined,"2012 · Territorial Army reference");
  }
  // Occupation records are a turnover list. In 1946 a brigade could lose
  // several battalions to demobilisation within the space of a few weeks.
  function occupation(y,form){
    const bg=(n,...names)=>group(ordinal(n)+" Infantry Brigade",names.map(name=>{
      const [num,...rest]=name.split(" ");
      return reg(+num,rest.join(" "));
    }));
    const title="Selected battalions that served during the occupation. Transfers and demobilisation mean the units did not all serve at the same time.";
    const f=(n,name,groups,doc,kind="inf",id="div"+n)=>form(id,n,ordinal(n)+" "+name+" Division","Germany",groups,title,kind,"baor",doc.map(i=>occupationPages[i]));
    if(y===1946){
      f(43,"(Wessex) Infantry",[bg(129,"4 Wiltshire Regiment","2 Wiltshire Regiment"),bg(130,"1 Dorsetshire Regiment","7 Hampshire Regiment"),bg(214,"7 Somerset Light Infantry","5 Duke of Cornwall’s Light Infantry")],[47,48,49,50]);
      f(49,"(West Riding) Infantry",[bg(146,"4 Lincolnshire Regiment","4 York and Lancaster Regiment"),bg(147,"1 Leicestershire Regiment","11 Royal Scots Fusiliers","7 Duke of Wellington’s Regiment"),bg(56,"2 Gloucestershire Regiment","2 Essex Regiment")],[34,35,36,37]);
      f(51,"(Highland) Infantry",[bg(152,"5 Seaforth Highlanders","5 Queen’s Own Cameron Highlanders"),bg(153,"5 Black Watch","1 Gordon Highlanders"),bg(154,"1 Black Watch","7 Black Watch","7 Argyll and Sutherland Highlanders")],[53,54,55,56]);
      f(52,"(Lowland) Infantry",[bg(155,"4 King’s Own Scottish Borderers","6 Highland Light Infantry"),bg(156,"1 Glasgow Highlanders"),bg(157,"5 King’s Own Scottish Borderers","7 Cameronians","5 Highland Light Infantry")],[58,59,60,61]);
      f(15,"(Scottish) Infantry",[bg(44,"8 Royal Scots","6 Royal Scots Fusiliers","6 King’s Own Scottish Borderers"),bg(46,"9 Cameronians","2 Glasgow Highlanders"),bg(227,"2 Glasgow Highlanders","6 Seaforth Highlanders")],[75,76,77,78]);
      f(11,"Armoured",[bg(159,"1 Cheshire Regiment","4 King’s Shropshire Light Infantry","1 Herefordshire Regiment"),group("29th Armoured Brigade",[arm(23,"23rd Hussars"),reg(8,"Rifle Brigade")])],[71,72,73],"armor","arm11");
      form("guardsdiv","GDS","Guards Division","Germany",[bg(32,"2 Scots Guards","3 Irish Guards"),bg(5,"2 Grenadier Guards","1 Coldstream Guards","2 Irish Guards"),bg(6,"2 Scots Guards","2 Irish Guards")],title,"inf","baor",[41,42,43,44].map(i=>occupationPages[i]));
    }
    if(y===1947){
      f(7,"Armoured",[group("7th Armoured Brigade",[arm(8,"8th King’s Royal Irish Hussars"),arm(1,"1st Royal Tank Regiment"),arm(5,"5th Royal Tank Regiment"),reg(1,"Rifle Brigade")]),
        bg(31,"1 Royal Norfolk Regiment","1 Royal Leicestershire Regiment","1 King’s Own Yorkshire Light Infantry","1 Sherwood Foresters")],[11,14,15],"armor","arm7");
      f(5,"Infantry",[bg(13,"2 Northamptonshire Regiment"),bg(15,"1 Worcestershire Regiment","1 Dorsetshire Regiment"),bg(17,"1 Green Howards"),bg(30,"1 Dorsetshire Regiment","1 Royal Berkshire Regiment","2 Wiltshire Regiment")],[81,82,83,84,85]);
    }
  }
  const occupationPages={
  "11": [
    "British Army in Germany · 7th Armoured Division",
    "https://britisharmyingermany.com/12th-corps/7th-armoured-division-part-ii/"
  ],
  "14": [
    "British Army in Germany · 31st Infantry Brigade",
    "https://britisharmyingermany.com/12th-corps/7th-armoured-division-part-ii/31st-infantry-brigade/"
  ],
  "15": [
    "British Army in Germany · 7th Armoured Brigade",
    "https://britisharmyingermany.com/12th-corps/7th-armoured-division-part-ii/7th-armoured-brigade/"
  ],
  "34": [
    "British Army in Germany · 49th (West Riding) Infantry Division",
    "https://britisharmyingermany.com/1st-corps-district/49th-west-riding-infantry-division/"
  ],
  "35": [
    "British Army in Germany · 146th Infantry Brigade",
    "https://britisharmyingermany.com/1st-corps-district/49th-west-riding-infantry-division/887-2/"
  ],
  "36": [
    "British Army in Germany · 147th Infantry Brigade",
    "https://britisharmyingermany.com/1st-corps-district/49th-west-riding-infantry-division/147th-infantry-brigade/"
  ],
  "37": [
    "British Army in Germany · 56th Infantry Brigade",
    "https://britisharmyingermany.com/1st-corps-district/49th-west-riding-infantry-division/884-2/"
  ],
  "41": [
    "British Army in Germany · Guards Division",
    "https://britisharmyingermany.com/1st-corps-district/guards-division/"
  ],
  "42": [
    "British Army in Germany · 32nd Guards Brigade",
    "https://britisharmyingermany.com/1st-corps-district/guards-division/32nd-guards-brigade/"
  ],
  "43": [
    "British Army in Germany · 5th Guards Brigade",
    "https://britisharmyingermany.com/1st-corps-district/guards-division/1152-2/"
  ],
  "44": [
    "British Army in Germany · 6th Guards Brigade",
    "https://britisharmyingermany.com/1st-corps-district/guards-division/6th-guards-brigade/"
  ],
  "47": [
    "British Army in Germany · 43rd (Wessex) Infantry Division",
    "https://britisharmyingermany.com/30th-corps-district/1841-2/"
  ],
  "48": [
    "British Army in Germany · 129th Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/1841-2/129th-infantry-brigade/"
  ],
  "49": [
    "British Army in Germany · 130th Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/1841-2/130th-infantry-brigade/"
  ],
  "50": [
    "British Army in Germany · 214th Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/1841-2/214th-infantry-brigade/"
  ],
  "53": [
    "British Army in Germany · 51st (Highland) Infantry Division",
    "https://britisharmyingermany.com/30th-corps-district/51st-highland-infantry-division/"
  ],
  "54": [
    "British Army in Germany · 152nd Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/51st-highland-infantry-division/152th-infantry-brigade/"
  ],
  "55": [
    "British Army in Germany · 153rd Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/51st-highland-infantry-division/153rd-infantry-division/"
  ],
  "56": [
    "British Army in Germany · 154th Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/51st-highland-infantry-division/154th-infantry-brigade/"
  ],
  "58": [
    "British Army in Germany · 52nd (Lowland) Infantry Division",
    "https://britisharmyingermany.com/30th-corps-district/368-2/"
  ],
  "59": [
    "British Army in Germany · 155th Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/368-2/155th-infantry-brigade/"
  ],
  "60": [
    "British Army in Germany · 156th Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/368-2/156th-infantry-brigade/"
  ],
  "61": [
    "British Army in Germany · 157th Infantry Brigade",
    "https://britisharmyingermany.com/30th-corps-district/368-2/157th-infantry-brigade/"
  ],
  "71": [
    "British Army in Germany · 11th Armoured Division",
    "https://britisharmyingermany.com/8th-corps-district/11th-armoured-division/"
  ],
  "72": [
    "British Army in Germany · 159th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/11th-armoured-division/159th-infantry-brigade/"
  ],
  "73": [
    "British Army in Germany · 29th Armoured Brigade",
    "https://britisharmyingermany.com/8th-corps-district/11th-armoured-division/29th-armoured-brigade/"
  ],
  "75": [
    "British Army in Germany · 15th (Scottish) Infantry Division",
    "https://britisharmyingermany.com/8th-corps-district/3290-2/"
  ],
  "76": [
    "British Army in Germany · 227th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/3290-2/227th-infantry-brigade/"
  ],
  "77": [
    "British Army in Germany · 44th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/3290-2/3320-2/"
  ],
  "78": [
    "British Army in Germany · 46th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/3290-2/46th-infantry-brigade/"
  ],
  "81": [
    "British Army in Germany · 5th Infantry Division",
    "https://britisharmyingermany.com/8th-corps-district/447-2/"
  ],
  "82": [
    "British Army in Germany · 13th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/447-2/13th-infantry-brigade/"
  ],
  "83": [
    "British Army in Germany · 15th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/447-2/15th-infantry-brigade/"
  ],
  "84": [
    "British Army in Germany · 17th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/447-2/17th-infantry-brigade/"
  ],
  "85": [
    "British Army in Germany · 30th Infantry Brigade",
    "https://britisharmyingermany.com/8th-corps-district/447-2/30th-infantry-brigade/"
  ]
};

  const divisionPages={
    "1": "1st_(United_Kingdom)_Division",
    "2": "2nd_Infantry_Division_(United_Kingdom)",
    "3": "3rd_(United_Kingdom)_Division",
    "4": "4th_Infantry_Division_(United_Kingdom)",
    "5": "5th_Infantry_Division_(United_Kingdom)",
    "6": "6th_(United_Kingdom)_Division",
    "16": "16th_Airborne_Division",
    "42": "42nd_(East_Lancashire)_Infantry_Division",
    "43": "43rd_(Wessex)_Infantry_Division",
    "44": "44th_(Home_Counties)_Division",
    "48": "48th_(South_Midland)_Division",
    "49": "49th_(West_Riding)_Infantry_Division",
    "50": "50th_(Northumbrian)_Infantry_Division",
    "51": "51st_(Highland)_Division",
    "52": "52nd_(Lowland)_Infantry_Division",
    "53": "53rd_(Welsh)_Infantry_Division",
    "54": "54th_(East_Anglian)_Infantry_Division",
    "56": "56th_(London)_Infantry_Division",
    "107": "107th_(Ulster)_Brigade",
    "44para": "44th_Parachute_Brigade",
    "air16": "16th_Parachute_Brigade_(United_Kingdom)",
    "7arm": "7th_Armoured_Division_(United_Kingdom)",
    "77": "77th_Brigade_(United_Kingdom)",
    "33": "33rd_Armoured_Brigade_(United_Kingdom)",
    "bde5": "5th_Infantry_Brigade_(United_Kingdom)",
    "bde19": "19th_Light_Brigade_(United_Kingdom)",
    "bde24": "24th_Infantry_Brigade_(United_Kingdom)",
    "airborne6": "6th_Airborne_Division_(United_Kingdom)",
    "cav": "List_of_British_cavalry_regiments",
    "armReg": "List_of_regiments_of_the_Royal_Armoured_Corps",
    "line": "List_of_regiments_of_foot",
    "2021": "Future_Soldier_(British_Army)",
    "ta47": "47th_(London)_Infantry_Division"
  };

  const order89={
    "scot": [
      [
        "51st (Highland) Infantry Brigade",
        [
          "1st Battalion, Gordon Highlanders|Fort George, Inverness, (Light Role)",
          "1st Battalion, 51st Highland Volunteers (V)|Perth",
          "2nd Battalion, 51st Highland Volunteers (V)|Elgin",
          "3rd Battalion, 51st Highland Volunteers (V)|Peterhead",
          "117th (Highland) Field Support Squadron, Royal Engineers (V)|Dundee",
          "205 (Scottish) General Hospital, Royal Army Medical Corps (V)|Inverness",
          "225th (Highland) Field Ambulance, Royal Army Medical Corps (V)|Forfar",
          "252nd (Highland) Field Ambulance, Royal Army Medical Corps (V)|Aberdeen"
        ]
      ],
      [
        "52nd (Lowland) Infantry Brigade",
        [
          "1st Battalion, King's Own Scottish Borderers|Redford Barracks (Light Role)",
          "1st Battalion, 52nd Lowland Volunteers (V)",
          "2nd Battalion, 52nd Lowland Volunteers (V)|Edinburgh",
          "15th Battalion, Parachute Regiment (V)|Glasgow",
          "105th (Scottish) Air Defence Regiment, Royal Artillery (V)|Edinburgh",
          "71st (Scottish) Engineer Regiment, Royal Engineers (V)|Glasgow",
          "153rd (Highland) Transport Regiment, Royal Corps of Transport (V)|Edinburgh",
          "154th (Lowland) Transport Regiment, Royal Corps of Transport (V)|Glasgow",
          "23rd Security Company, Intelligence Corps (V)|Edinburgh",
          "221st Transport Squadron, Royal Corps of Transport (V)|Glasgow",
          "243rd Provost Company, Royal Military Police (V)|Edinburgh"
        ]
      ],
      [
        "Other units",
        [
          "HQ Scotland District & 242 (Scottish) Signal Squadron, Royal Signals|Edinburgh",
          "26th District Workshop, Royal Electrical and Mechanical Engineers|Stirling"
        ]
      ]
    ],
    "ne": [
      [
        "Other units",
        [
          "HQ North-East District & 240 (North) Signal Squadron, Royal Signals|York",
          "Royal School of Signals|Catterick",
          "3rd Battalion, Worcestershire and Sherwood Foresters (V)|Newark-on-Trent",
          "3rd Battalion, Yorkshire Volunteers (V)|Huddersfield",
          "4th Battalion, Yorkshire Volunteers (V)|Sheffield",
          "4th Battalion, Parachute Regiment (V)|Leeds",
          "38th Engineer Regiment, Royal Engineers",
          "150 (Northumbrian) Transport Regiment, Royal Corps of Transport (V)|Hull",
          "252nd Provost Company, Royal Military Police (V)|Stockton-on-Tees",
          "124th (Tyne Electrical Engineers) Recovery Company, Royal Electrical and Mechanical Engineers (V)|Newton Aycliffe",
          "34 Evacuation Hospital, Royal Army Medical Corps|Catterick",
          "201 (Northern) General Hospital, Royal Army Medical Corps (V)|Newton Aycliffe",
          "212 (Yorkshire) Field Hospital, Royal Army Medical Corps (V)|Sheffield",
          "223rd (Durham) Field Ambulance, Royal Army Medical Corps (V)|Newton Aycliffe",
          "31st District Workshop, Royal Electrical and Mechanical Engineers|Catterick",
          "41st District Workshop, Royal Electrical and Mechanical Engineers|Strensall"
        ]
      ]
    ],
    "div2": [
      [
        "15th Infantry Brigade",
        [
          "HQ 15th Infantry Brigade & Signal Troop (V), Royal Signals|Topcliffe",
          "Queen's Own Yeomanry (V)|Newcastle upon Tyne",
          "1st (Cleveland) Battalion, Yorkshire Volunteers (V)|York",
          "2nd (Yorkshire & Humberside) Battalion, Yorkshire Volunteers (V)|York",
          "6th Battalion, Royal Regiment of Fusiliers (V)|Newcastle upon Tyne",
          "7th (Durham) Battalion, The Light Infantry (V)|Durham",
          "8th (Yorkshire) Battalion, The Light Infantry (V)|Wakefield",
          "101st (Northumbrian) Field Regiment, Royal Artillery (V)|Newcastle upon Tyne"
        ]
      ],
      [
        "24th Airmobile Brigade",
        [
          "210 Signal Squadron, Royal Corps of Signals|Catterick Garrison",
          "1st Battalion, The Green Howards (Alexandra, Princess of Wales's Own Yorkshire Regiment)",
          "1st Battalion, Prince of Wales's Own Regiment of Yorkshire",
          "3rd Battalion, The Light Infantry|Weeton Barracks, Blackpool",
          "27th Field Regiment, Royal Artillery",
          "51 Field Squadron (Airmobile), Royal Engineers|Claro Barracks, Ripon",
          "24 Ordnance Company, Royal Army Ordnance Corps|Gaza Barracks, Catterick Garrison",
          "24th (Airmobile) Field Ambulance, Royal Army Medical Corps|Catterick Garrison",
          "9th Regiment Army Air Corps|Alanbrooke Barracks, Topcliffe"
        ]
      ],
      [
        "29th (Volunteer) Engineer Brigade",
        [
          "HQ 29th Engineer Brigade & Signal Troop, Royal Signals|Newcastle upon Tyne",
          "71st (Scottish) Engineer Regiment Corps of Royal Engineers (V)|RAF Leuchars",
          "72nd (Tyne Electrical Engineers) Engineer Regiment, Corps of Royal Engineers (V)|Gateshead",
          "73rd Volunteer Engineer Regiment Corps of Royal Engineers (V)|Bilborough",
          "15 Field Support Squadron RE",
          "105 (Tyne Electrical Engineers) Plant Squadron Corps of Royal Engineers (V)|Gateshead",
          "29th Engineer Brigade Workshop, Royal Electrical and Mechanical Engineers (V)|Newcastle upon Tyne"
        ]
      ],
      [
        "49th Infantry Brigade",
        [
          "HQ 49th Infantry Brigade & Signal Troop (V), Royal Signals|Chilwell",
          "5th Battalion, Royal Anglian Regiment (V)|Peterborough",
          "7th Battalion, Royal Anglian Regiment (V)|Leicester",
          "5th Battalion, Royal Regiment of Fusiliers (V)|Coventry",
          "5th (Shropshire and Herefordshire) Battalion, The Light Infantry (V)|Shrewsbury",
          "3rd Battalion, Staffordshire Regiment (Prince of Wales’s) (V)|Wolverhampton",
          "Royal Yeomanry (V)",
          "100th (Yeomanry) Field Regiment, Royal Artillery (V)|London, 24x L118 light guns)"
        ]
      ],
      [
        "Divisional troops",
        [
          "2nd Infantry Divisional Signal Regiment, Royal Corps of Signals|Imphal Barracks, York",
          "2nd Divisional Cash Office, Royal Army Pay Corps",
          "2nd Infantry Divisional Transport Regiment, Royal Corps of Transport|Gaza Barracks, Catterick Garrison",
          "2nd Ordnance Battalion, Royal Army Ordnance Corps|Gaza Barracks, Catterick Garrison",
          "15th Field Workshop, Royal Electrical and Mechanical Engineers|Beach Head Lines, Catterick Garrison",
          "150 Provost Company, Royal Military Police|Beach Head Lines, Catterick Garrison",
          "620 Tactical Air Control Party",
          "622 Tactical Air Control Party",
          "623 Tactical Air Control Party",
          "625 Tactical Air Control Party"
        ]
      ]
    ],
    "east": [
      [
        "19th Infantry Brigade",
        [
          "209 Signal Squadron, Royal Corps of Signals|Goojerat Barracks, Colchester Garrison",
          "19th Cash Office",
          "Royal Hussars (Prince of Wales' Own)",
          "1st Battalion, King's Own Royal Border Regiment|Meeanee Barracks, Colchester Garrison",
          "1st Battalion, Royal Anglian Regiment|Hyderabad Barracks, Colchester Garrison",
          "3rd Battalion, Royal Anglian Regiment|Roman Barracks, Colchester Garrison",
          "45th Field Regiment, Royal Artillery",
          "34 Field Squadron, Royal Engineers|RAF Waterbeach",
          "1 x Postal and Courier Detachment|RE",
          "1 Transport Squadron, Royal Corps of Transport|Goojerat Barracks, Colchester Garrison",
          "42 Ordnance Company, Royal Army Ordnance Corps|Colchester Garrison",
          "8th Field Workshop, Royal Electrical and Mechanical Engineers|McMunn Barracks, Colchester Garrison",
          "19th Field Ambulance, Royal Army Medical Corps",
          "156 Provost Company, Royal Military Police|Goojerat Barracks, Colchester Garrison"
        ]
      ],
      [
        "54th (East Anglian) Infantry Brigade",
        [
          "1st Battalion, Royal Highland Fusiliers|Oakington Barracks",
          "6th Battalion, Royal Anglian Regiment (V)|Bury St Edmunds"
        ]
      ],
      [
        "12th Engineer Brigade",
        [
          "39th Airfield Damages Repair Engineer Regiment Corps of Royal Engineers|RAF Waterbeach",
          "Airfield Works Group",
          "50 Construction Field Squadron Corps of Royal Engineers|Invicta Park Barracks",
          "212 Airfield Damage Repair Squadron Corps of Royal Engineers (V)|RAF Wattisham",
          "216 Airfield Damage Repair Squadron Corps of Royal Engineers (V)|RAF Marham",
          "218 Airfield Damage Repair Squadron Corps of Royal Engineers (V)|RAF Brize Norton",
          "219 Airfield Damage Repair Squadron Corps of Royal Engineers (V)|RAF Coningsby",
          "234 Air Damage Repair Squadron Corps of Royal Engineers (V)|RAF Leeming",
          "236 Air Damage Repair Squadron Corps of Royal Engineers (V)|RAF Kinloss",
          "267 Air Damage Repair Squadron Corps of Royal Engineers (V)|RAF Waddington"
        ]
      ],
      [
        "District troops",
        [
          "Military Works Force Chetwynd Barracks",
          "16th Air Defence Regiment, Royal Artillery|Rapier Barracks, Kirton in Lindsey",
          "162nd Movement Control Regiment, Royal Corps of Transport (V)|Grantham",
          "160th Transport Regiment, Royal Corps of Transport (V)|Grantham",
          "156th Provost Company, Royal Military Police|Colchester",
          "161st Ambulance Regiment, Royal Corps of Transport (V)|Grantham",
          "163rd Transport and Movement Regiment, Royal Corps of Transport (V)|Grantham",
          "7th Ordnance Battalion, Royal Army Ordnance Corps|Colchester",
          "8th Field Workshop, Royal Electrical and Mechanical Engineers|Colchester",
          "118th Recovery Company, Royal Electrical and Mechanical Engineers (V)|Northampton",
          "19th Field Ambulance, Royal Army Medical Corps|Colchester",
          "222nd (East Midlands) Field Ambulance, Royal Army Medical Corps (V)|Leicester",
          "250th Field Ambulance, Royal Army Medical Corps (V)|Grimsby",
          "254th Field Ambulance, Royal Army Medical Corps (V)|Cambridge",
          "275th Railway Squadron, Royal Corps of Transport (V)|Grantham",
          "35th Base Workshop, Royal Electrical and Mechanical Engineers|Old Dalby",
          "36th District Workshop, Royal Electrical and Mechanical Engineers|Colchester"
        ]
      ]
    ],
    "london": [
      [
        "12th (Volunteer) Signal Brigade (V)",
        [
          "34 (Northern) Signal Regiment, Royal Corps of Signals (V)",
          "55 Signal Squadron Royal Corps of Signals (V)|Liverpool",
          "56 Signal Squadron (V) Royal Corps of Signals|Bethnal Green",
          "81 (Northern Ireland) Signal Squadron Royal Corps of Signals (V)|Wolverhampton (Supporting rear RAF air bases)"
        ]
      ],
      [
        "56th (London) Infantry Brigade",
        [
          "Household Cavalry Mounted Regiment|Hyde Park Barracks",
          "1st Battalion, Coldstream Guards|Wellington Barracks",
          "1st Battalion, Irish Guards|Chelsea Barracks",
          "1st Battalion, Welsh Guards|Victoria Barracks",
          "2nd Battalion, Grenadier Guards|Caterham Barracks",
          "2nd Battalion, Scots Guards|Cavalry Barracks"
        ]
      ],
      [
        "District troops",
        [
          "HQ London District & 238 Signal Squadron, Royal Signals|Chelsea",
          "Postal and Courier Depot, Royal Engineers|Mill Hill",
          "(17th) Depot Regiment Royal Artillery, Royal Artillery Barracks",
          "King's Troop, Royal Horse Artillery, Royal Artillery Barracks",
          "4th Battalion, Royal Green Jackets (V)|Mayfair, London",
          "8th Battalion, Queen's Fusiliers (V)|Clapham",
          "10th Battalion, Parachute Regiment (V)|Chelsea",
          "101 (City of London) Engineer Regiment (Explosive Ordnance Disposal), Royal Engineers (V)|London",
          "31 (City of London) Signal Regiment, Royal Signals (V)|London",
          "151 (Greater London) Transport Regiment, Royal Corps of Transport (V)|Croydon",
          "20th Security Company, Intelligence Corps (V)|London",
          "21st Intelligence Company (Imagery Analysis), Intelligence Corps (V)|London",
          "22nd Intelligence Company, Intelligence Corps (V)|London",
          "24th Intelligence Company, Intelligence Corps (V)|London",
          "73rd Ordnance Company (Petrol), Royal Army Ordnance Corps (V)|Romford",
          "135th Independent Topographic Squadron, Royal Engineers (V)|London",
          "253rd Provost Company, Royal Military Police (V)|London",
          "30 General Hospital, Royal Army Medical Corps|Woolwich",
          "217 General Hospital, Royal Army Medical Corps (V)|Walworth",
          "221st Field Ambulance, Royal Army Medical Corps (V)|Kingston-upon-Thames",
          "873rd Movement Light Squadron, Royal Engineers (V)|Acton",
          "30th District Workshop, Royal Electrical and Mechanical Engineers|Mill Hill"
        ]
      ]
    ],
    "se": [
      [
        "2nd (Southeast) Infantry Brigade",
        [
          "2nd Battalion, Wessex Regiment (V)|Reading",
          "2nd Battalion, Royal Green Jackets|Connaught Barracks",
          "5th Battalion, Royal Green Jackets (V)|Oxford",
          "5th Battalion, Queen's Regiment (V)|Canterbury",
          "6th/7th Battalion, Queen's Regiment (V)|Horsham",
          "69th Gurkha Independent Field Squadron|Chatham|pioneer"
        ]
      ],
      [
        "5th Airborne Brigade",
        [
          "205 Signal Squadron, Royal Corps of Signals|Arnhem Barracks, Aldershot Garrison",
          "640 Signal Troop (Electronic Warfare), Royal Corps of Signals|Blandford Camp",
          "The Life Guards|Combermere Barracks, Windsor",
          "1st Battalion, The Parachute Regiment",
          "2nd Battalion, The Parachute Regiment",
          "1st Battalion, Royal Regiment of Fusiliers|Dover",
          "1st Battalion, 2nd King Edward VII's Own Gurkha Rifles|Church Crookham",
          "7th Parachute Regiment, Royal Horse Artillery",
          "36th Engineer Regiment, Royal Engineers|Invicta Park Barracks, Maidstone",
          "5th Airborne Brigade Logistic Battalion",
          "10th Airborne Workshop, Royal Electrical and Mechanical Engineers|Louisbourg Barracks, Bordon Camp"
        ]
      ],
      [
        "47th Field Regiment",
        [
          "21 Air Defence Battery (36x Javelin)"
        ]
      ],
      [
        "District troops",
        [
          "South Eastern District",
          "Parachute Regiment Group (V)|Aldershot",
          "Royal School of Military Engineering|Chatham, Kent",
          "17th Port & Maritime Regiment, Royal Corps of Transport|Marchwood",
          "20th Maritime Regiment, Royal Corps of Transport|Gosport",
          "27th Regiment, Royal Corps of Transport|Aldershot",
          "11th Ordnance (EOD) Battalion, Royal Army Ordnance Corps|Didcot",
          "Logistic Support Battalion|AMF (L), Aldershot",
          "56th Signal Squadron, Royal Signals (V)|Sandgate",
          "244 Signal Squadron (Air Support)|RAF Brize Norton",
          "160th Provost Company, Royal Military Police|Aldershot",
          "240th Provost (Training) Company, Royal Military Police|Aldershot",
          "3rd Field Workshop, Royal Electrical and Mechanical Engineers|Bordon",
          "10th Airborne Workshop, Royal Electrical and Mechanical Engineers|Borden",
          "16th Armoured Field Ambulance|Aldershot",
          "33 Field Hospital, Royal Army Medical Corps|Aldershot",
          "74th Ordnance Company (Petrol), Royal Army Ordnance Corps (V)|Camberley",
          "9th Field Workshop, Royal Electrical and Mechanical Engineers (V)|Hilsea",
          "32nd Base Workshop, Royal Electrical and Mechanical Engineers|Bicester",
          "43rd District Workshop, Royal Electrical and Mechanical Engineers|Aldershot",
          "44th District Workshop, Royal Electrical and Mechanical Engineers|Ashford",
          "133rd (Kent) Corps Troops Workshop, Royal Electrical and Mechanical Engineers (V)|Maidstone",
          "126th Reclamation Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "201st Support Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "207th Support Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "209th Support Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "211th Rear Combat Zone Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "215th Recovery Company, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "218th Port Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "219th Port Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "220th (1st Home Counties) Field Ambulance, Royal Army Medical Corps (V)|Maidstone",
          "280th NATO HQ Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "281st NATO HQ Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "282nd NATO HQ Workshop, Royal Electrical and Mechanical Engineers (V)|Bordon",
          "304 General Hospital, Royal Army Medical Corps (V)|Aldershot",
          "308 Evacuation Hospital, Royal Army Medical Corps (V)|Aldershot",
          "307th Field Ambulance, Royal Army Medical Corps (V)|Aldershot",
          "381st Field Medical Equipment Depot, Royal Army Medical Corps (V)|Aldershot",
          "501st Specialist Team (Bulk Petrol), Royal Engineers (V)|Camberley",
          "503rd Specialist Team (Bulk Petrol), Royal Engineers (V)|Camberley",
          "520th Specialist Team (Well Drilling), Royal Engineers (V)|Camberley",
          "521st Specialist Team (Well Drilling), Royal Engineers|Camberley"
        ]
      ]
    ],
    "sw": [
      [
        "1st Infantry Brigade",
        [
          "HQ 1st Infantry Brigade & 215 Signal Squadron Royal Corps of Signals|Jellalabad Barracks",
          "13th/18th (Queen Mary's Own) Royal Hussars|Assaye Barracks",
          "Royal Hussars (Prince of Wales Own)|Bhurtpore Barracks (Armoured)",
          "2nd Battalion, The Light Infantry|Tidworth",
          "1st Battalion, The Queen's Regiment|Mooltan Barracks",
          "1st Battalion, The Devonshire and Dorset Regiment|Kiwi Barracks",
          "1st Battalion, The Wessex Regiment (V)|Devizes",
          "22nd Engineer Regiment Corps of Royal Engineers|Swinton Barracks",
          "158 Provost Company Corps of Royal Military Police|Gordon Barracks"
        ]
      ],
      [
        "43rd (Wessex) Brigade",
        [
          "30 Signal Regiment, Royal Signals|Blandford Camp",
          "Royal Wessex Yeomanry (V)|Highfield House, Cirencester (Light Reconnaissance)",
          "4th Battalion, Devonshire and Dorset Regiment (V)|Exeter",
          "6th Battalion, The Light Infantry (V)|Bath",
          "29th Transport & Movement Control Regiment Royal Transport Corps|Duke of Gloucester Barracks",
          "9th Ordnance Battalion Royal Army Ordnance Corps|Basil Hill Barracks",
          "174 Provost Company, Royal Military Police|Tidworth",
          "211th (Wessex) Field Hospital, Royal Army Medical Corps (V)|Barnstaple",
          "219th (Wessex) Field Hospital, Royal Army Medical Corps (V)|Keynsham",
          "266 (Gloucestershire Volunteer Artillery) Battery, Royal Artillery (V)|Clifton",
          "414th Tank Transporter Unit Royal Corps of Transport|Bulford"
        ]
      ],
      [
        "Other units",
        [
          "HQ South-West District & 243 (Southern) Signal Squadron, Royal Signals|Bulford",
          "Permanent Planning Group",
          "2 Postal and Courier Regiment, Royal Engineers|Duke of Gloucester Barracks South Cerney",
          "Communications and Security Group (UK) (224 Sig Sqn)|Cheltenham",
          "18th Base Workshop, Royal Electrical and Mechanical Engineers|Bovington",
          "27th District Workshop, Royal Electrical and Mechanical Engineers|Warminster",
          "Allied Mobile Force (L)|Bulford",
          "School of Infantry|Waterloo Lines"
        ]
      ]
    ],
    "wales": [
      [
        "160th (Welsh) Infantry Brigade",
        [
          "3rd Battalion Royal Welch Fusiliers (V)|Wrexham",
          "3rd Battalion Royal Regiment of Wales (V)|Maindy Barracks Cardiff",
          "4th Battalion Royal Regiment of Wales (V)|Swansea",
          "104th Air Defence Regiment Royal Artillery (V)|Newport",
          "157th (Wales & Midlands) Transport Regiment Royal Corps of Transport (V)|Cardiff",
          "203 (Welsh) General Hospital Royal Army Medical Corps (V)|Cardiff"
        ]
      ],
      [
        "Other units",
        [
          "HQ Wales District & Signal Troop, Royal Signals, The Barracks|Brecon",
          "39th District Workshop Royal Electrical and Mechanical Engineers|Bridgend"
        ]
      ]
    ],
    "west": [
      [
        "143rd (West Midlands) Infantry Brigade",
        [
          "Queen's Own Mercian Yeomanry (V)|Coventry (Light Reconnaissance)",
          "1st Battalion Duke of Wellington's Regiment|Clive Barracks",
          "2nd Battalion The Parachute Regiment|Clive Barracks",
          "4th Battalion Worcestershire and Sherwood Foresters (V)|Redditch",
          "202 (Midlands) General Hospital Royal Army Medical Corps (V)|Birmingham",
          "224th Field Ambulance Royal Army Medical Corps (V)|Stoke-on-Trent",
          "116th Provost Company, Royal Military Police (V)|Cannock"
        ]
      ],
      [
        "30th (Volunteer) Engineer Brigade",
        [
          "Royal Monmouthshire Royal Engineers (Militia)|Monmouth Castle",
          "74th (Antrim Artillery) Engineer Regiment Corps of Royal Engineers (V)|Belfast",
          "75th Volunteer Engineer Regiment Royal Corps of Engineers (V)|Failsworth",
          "111th Engineer Regiment, Royal Engineers (V)|Camberley",
          "125 (Staffordshire) Field Support Squadron Royal Corps of Engineers (V)|Stoke-on-Trent",
          "143 Plant Squadron Corps of Royal Engineers (V)|Walsall",
          "30th Engineer Brigade Workshop, Royal Electrical and Mechanical Engineers (V)|Stafford"
        ]
      ],
      [
        "11th Signal Brigade (V)",
        [
          "31 (City of London) Signal Regiment, Royal Corps of Signals (V)",
          "33 (Lancashire and Cheshire) Signal Regiment, Royal Corps of Signals (V)|Huyton",
          "35 (South Midlands) Signal Regiment, Royal Corps of Signals (V)|Sparkbrook"
        ]
      ],
      [
        "Other units",
        [
          "HQ Western District & 241 (West) Signal Squadron, Royal Signals|Donnington",
          "Royal Signals and Radar Establishment|Malvern",
          "34th Base Workshop, Royal Electrical and Mechanical Engineers|Donnington",
          "Central Ammunition Depot Kineton, Royal Army Ordnance Corps",
          "72nd Ordnance Company (Ammo), Royal Army Ordnance Corps (V)|Telford"
        ]
      ]
    ],
    "nw": [
      [
        "42nd (Northwest) Infantry Brigade",
        [
          "1st Battalion, Cheshire Regiment|Chester, (Light Role)",
          "3rd Battalion, The Light Infantry|Blackpool",
          "Duke of Lancaster's Own Yeomanry (V)|Chorley, (Reconnaissance, 80x Fox, 20x Spartan)",
          "3rd (Volunteer) Battalion, Cheshire Regiment (V)|Runcorn",
          "4th Battalion, Queen's Lancashire Regiment (V)|Preston",
          "4th Battalion, King's Own Royal Border Regiment (V)|Lancaster",
          "5th/8th Battalion, King's Regiment (V)|Warrington",
          "103rd (Lancashire Artillery Volunteers) Air Defence Regiment, Royal Artillery (V)",
          "156th (Merseyside and Greater Manchester) Transport Regiment, Royal Corps of Transport (V)|Liverpool",
          "207th (Manchester) General Hospital, Royal Army Medical Corps (V)|Manchester (800 x beds)",
          "208th (Merseyside) General Hospital, Royal Army Medical Corps (V)|Liverpool (800 x beds)"
        ]
      ],
      [
        "Other units",
        [
          "HQ North-West District & Signal Squadron, Royal Signals|Fulwood Barracks, Preston",
          "55 (Merseyside) Signal Squadron, Royal Corps of Signals (V)|Liverpool",
          "411 Independent Combat Plant Troop, Royal Engineers (V)|Gordon House, Walsall",
          "415 Combat Artisan Troop, Royal Engineers (V)|Failsworth, Oldham",
          "42nd District Workshop, Royal Electrical and Mechanical Engineers|Liverpool",
          "Central Ammunition Depot Longtown, Royal Army Ordnance Corps"
        ]
      ]
    ],
    "ni": [
      [
        "3rd Infantry Brigade",
        [
          "203 Signal Squadron, Royal Corps of Signals|Drummad Barracks, Armagh",
          "1st Battalion, Worcestershire and Sherwood Foresters|Lisanelly Barracks, Omagh",
          "2nd (County Armagh) Battalion, Ulster Defence Regiment|Drumadd Barracks, Armagh",
          "3rd (County Down) Battalion, Ulster Defence Regiment|Ballykinler",
          "4th (County Fermanagh) Battalion, Ulster Defence Regiment|Grosvenor Barracks, Enniskillen"
        ]
      ],
      [
        "8th Infantry Brigade",
        [
          "208 Signal Squadron, Royal Corps of Signals|Ebrington Barracks, Derry",
          "Royal Hampshire Regiment|Ebrington Barracks, Derry",
          "Gloucestershire Regiment|Shackleton Barracks, Ballykelly",
          "1st/9th (County Antrim) Battalion, Ulster Defence Regiment|Steeple Barracks, Antrim",
          "5th (County Londonderry) Battalion, Ulster Defence Regiment|Shackleton Barracks, Ballykelly",
          "6th (County Tyrone) Battalion, Ulster Defence Regiment|Saint Lucia Barracks, Omagh",
          "8th (County Tyrone) Battalion, Ulster Defence Regiment|Dungannon",
          "176 Provost Company, Royal Military Police|Ebrington Barracks, Derry"
        ]
      ],
      [
        "39th Infantry Brigade",
        [
          "213 Signal Squadron, Royal Corps of Signals|Thiepval Barracks, Lisburn",
          "3rd Battalion, The Queen's Regiment|Alexander Barracks, Aldergrove",
          "The Black Watch (Royal Highland Regiment)|Abercorn Barracks, Ballykinler (Resident Battalion)",
          "3rd Battalion, The Parachute Regiment|Palace Barracks, Belfast (Parachute Infantry)",
          "4th (Volunteer) Battalion (North Irish Militia), Royal Irish Rangers (V)|Portadown",
          "5th (Volunteer) Battalion, Royal Irish Rangers (V)|Armagh",
          "7th/10th (City of Belfast) Battalion, Ulster Defence Regiment|Malone Barracks, Belfast",
          "11th (Craigavon) Battalion, Ulster Defence Regiment|Mahon Barracks, Portadown",
          "33 Independent Field Squadron, Royal Engineers|Massereene Barracks, Antrim",
          "175 Provost Company, Royal Military Police|Thiepval Barracks, Lisburn"
        ]
      ],
      [
        "Other units",
        [
          "HQ Northern Ireland District & 233 (Northern Ireland) Signal Squadron, Royal Signals|Lisburn",
          "102nd (Ulster) Air Defence Regiment, Royal Artillery (V)",
          "22 Postal and Courier Squadron, Royal Engineers",
          "21st Transport and Movements Regiment, Royal Corps of Transport|Moscow Camp, Belfast",
          "152nd (Ulster) Ambulance Regiment, Royal Corps of Transport (V)|Belfast",
          "204th (North Irish) General Hospital, Royal Army Medical Corps (V)|Belfast",
          "253rd (Northern Ireland) Field Ambulance, Royal Army Medical Corps (V)|Belfast",
          "254 Provost Company, Royal Military Police (V)|Belfast",
          "107th (Ulster) Brigade (V)|Thiepval Barracks, Lisburn",
          "Northern Ireland Regiment AAC|AAC Aldergrove"
        ]
      ]
    ],
    "baor": [
      [
        "Commander Engineers BAOR",
        [
          "40th Army Engineer Support Group, Royal Engineers|Willich",
          "10th Field Squadron (Airfields), 38th Engineer Regiment, Royal Engineers",
          "14th Independent Topographic Squadron, Royal Engineers|Ratingen",
          "52nd Field Squadron (Construction), 22nd Engineer Regiment, Royal Engineers|RAF Bruggen, (Forward deployed)",
          "516th Specialist Team (Bulk Petrol), Royal Engineers|RAF Gütersloh"
        ]
      ],
      [
        "Commander Postal & Courier Service BAOR",
        [
          "1st Postal & Courier Regiment, Royal Engineers|Hannover",
          "3rd Postal & Courier Depot, Royal Engineers|Düsseldorf",
          "4th (NATO) Postal & Courier Regiment, Royal Engineers|Brunssum, Belgium",
          "Berlin Postal and Courier Troop, Royal Engineers Berlin"
        ]
      ],
      [
        "4th Signal Group",
        [
          "13th Radio Signal Regiment, Royal Signals|Mercury Barracks",
          "16th (British Army of the Rhine) Signal Regiment, Royal Signals|Bradbury Barracks",
          "21st Air Support Signal Regiment Royal Corps of Signals",
          "608th Signal Troop (Cipher Equipment), Royal Signals|Viersen",
          "Signal Works Service Troops"
        ]
      ],
      [
        "Commander Communications BAOR",
        [
          "NORTHAG Signal Support Group|JHQ Rheindahlen"
        ]
      ],
      [
        "Commander Transport & Movements BAOR",
        [
          "68th Transport Squadron, Royal Corps of Transport|JHQ Rheindahlen",
          "HQ 2nd Transport Group, Royal Corps of Transport|Düsseldorf",
          "HQ Communications Zone, Royal Corps of Transport|Antwerp, Belgium"
        ]
      ],
      [
        "Commander Medical Rear Communication Zone",
        [
          "31 General Hospital, Royal Army Medical Corps|Iserlohn",
          "82nd Field Medical Equipment Depot, Royal Army Medical Corps|Düsseldorf",
          "382nd Field Medical Company, Royal Army Medical Corps"
        ]
      ],
      [
        "Commander Medical BAOR",
        [
          "Commander Medical Communication Zone|Antwerp, Belgium"
        ]
      ],
      [
        "Commander Supply BAOR",
        [
          "3rd Base Ammo Depot, Royal Army Ordnance Corps|Bracht",
          "221 (BAOR) EOD Company, Royal Army Ordnance Corps|Herford|pioneer",
          "Communications Zone Ordnance Depot|Antwerp, Belgium",
          "15th Ordnance Group, Royal Army Ordnance Corps|Dulmen"
        ]
      ],
      [
        "Other units",
        [
          "No. 12 Flight AAC|RAF Wildenrath, (Gazelle AH.1)",
          "Provost Marshal BAOR|JHQ Rheindahlen",
          "HQ Intelligence & Security Group (Germany)|JHQ Rheindahlen"
        ]
      ]
    ],
    "corps1": [
      [
        "1st Artillery Brigade",
        [
          "5th Heavy Regiment, Royal Artillery|Dortmund (4th Armoured Division)",
          "32 Heavy Regiment, Royal Artillery|Dortmund",
          "39 Heavy Regiment, Royal Artillery|Sennelager",
          "50 Missile Regiment, Royal Artillery|Menden (Tactical Missiles)",
          "6th Air Defence Regiment, Royal Horse Artillery",
          "12 Air Defence Regiment, Royal Artillery|Dortmund",
          "22 Air Defence Regiment, Royal Artillery|Dortmund",
          "8 Artillery Support Regiment RLC, Royal Corps of Transport"
        ]
      ],
      [
        "Commander Royal Engineers 1 (BR) Corps",
        [
          "23 Engineer Regiment, Royal Engineers|Roberts Barracks, Osnabrück",
          "25 Engineer Regiment, Royal Engineers|Roberts Barracks, Osnabrück",
          "28 Amphibious Engineer Regiment, Royal Engineers|Bindon Barracks (Amphibious Crossings)",
          "32 Armoured Engineer Regiment, Royal Engineers|Munsterlager",
          "43 Plant Squadron, Royal Engineers|Osnabrück",
          "65 Corps Support Squadron, Royal Engineers|Hameln, (20x M2 Amphibious Rigs)",
          "Corps Lighting Troop, Royal Engineers|Herford",
          "211 Mobile Civilian Artisan Group, Royal Engineers|Horrocks Barracks, Schloss Neuhaus",
          "256 Mobile Civilian Plant Group, Royal Engineers|Hannover",
          "1st Postal & Courier Regiment, Royal Engineers|Hannover"
        ]
      ],
      [
        "Commander Aviation BAOR and 1 (BR) Corps",
        [
          "No.1 Wing, Army Air Corps"
        ]
      ],
      [
        "Commander Communications 1 (BR) Corps",
        [
          "7th Signal Regiment, Royal Signals|Herford",
          "14 Signal Regiment (Electronic Warfare), Royal Signals|Celle",
          "22 Signal Regiment, Royal Signals|Churchill Barracks"
        ]
      ],
      [
        "Commander Transport 1 (BR) Corps",
        [
          "7th Tank Transporter Regiment, Royal Corps of Transport|Sennelager",
          "10 Corps Transport Regiment, Royal Corps of Transport|Bielefeld",
          "24 Transport & Movement Regiment, Royal Corps of Transport|Hanover",
          "25 Transport & Movement Regiment, Royal Corps of Transport|Bielefeld",
          "14 Corps Support Squadron, Royal Corps of Transport|Bielefeld"
        ]
      ],
      [
        "Commander Medical 1 (BR) Corps",
        [
          "21 Field Hospital, Royal Army Medical Corps|Rinteln",
          "32 Field Hospital, Royal Army Medical Corps|Hannover",
          "83 Field Medical Equipment Depot, Royal Army Medical Corps|Hannover"
        ]
      ],
      [
        "Commander Supply 1 (BR) Corps",
        [
          "5 Ordnance Battalion, Royal Army Ordnance Corps|Paderborn",
          "6 Ordnance Battalion, Royal Army Ordnance Corps|Bielefeld",
          "2 Aircraft Support Unit, Royal Army Ordnance Corps|Detmold"
        ]
      ],
      [
        "Commander Maintenance 1 (BR) Corps",
        [
          "1st (BR) Corps Troops Workshop, Royal Electrical and Mechanical Engineers|Bielefeld",
          "20 Electronics Workshop, Royal Electrical and Mechanical Engineers|Minden",
          "71 Aircraft Workshop, Royal Electrical and Mechanical Engineers|Detmold"
        ]
      ],
      [
        "Other units",
        [
          "I (BR) Corps HQ Defence Company, Royal Pioneer Corps|Bielefeld",
          "Brigadier Royal Armoured Corps",
          "Provost Marshal 1 (BR) Corps|Bielefeld"
        ]
      ]
    ],
    "div1": [
      [
        "7th Armoured Brigade",
        [
          "HQ 7th Armoured Brigade & 207th Signal Squadron, Royal Signals|Soltau",
          "Royal Scots Dragoon Guards|Fallingbostel",
          "2nd Royal Tank Regiment|Fallingbostel",
          "1st Battalion, Staffordshire Regiment (Prince of Wales's)|Fallingbostel"
        ]
      ],
      [
        "12th Armoured Brigade",
        [
          "HQ 12th Armoured Brigade & 212th Signal Squadron, Royal Signals|Osnabrück",
          "4th Royal Tank Regiment|Osnabrück",
          "1st Battalion, Royal Irish Rangers|Osnabrück",
          "1st Battalion, Royal Green Jackets|Osnabrück"
        ]
      ],
      [
        "22nd Armoured Brigade",
        [
          "HQ 22nd Armoured Brigade & 201st Signal Squadron, Royal Signals|Bergen-Hohne",
          "Queen's Own Hussars|Bergen-Hohne",
          "1st Royal Tank Regiment|Hildesheim",
          "1st Battalion, Scots Guards|Bergen-Hohne",
          "2nd Battalion, Royal Anglian Regiment|Celle"
        ]
      ],
      [
        "Commander Royal Artillery 1st Armoured Division",
        [
          "1st Field Regiment, Royal Horse Artillery|Bergen-Hohne",
          "4th Field Regiment, Royal Artillery|Osnabrück",
          "40th Field Regiment, Royal Artillery|Bergen-Hohne"
        ]
      ],
      [
        "Divisional troops",
        [
          "HQ 1st Armoured Division & Signal Regiment, Royal Signals|Verden",
          "1st The Queen's Dragoon Guards|Wolfenbüttel",
          "21st Engineer Regiment, Royal Engineers|Nienburg",
          "11th Postal & Courier Squadron, Royal Engineers|Verden",
          "1st Armoured Division Transport Regiment, Royal Corps of Transport|Bunde",
          "1st Ordnance Battalion, Royal Army Ordnance Corps|Verden",
          "7th Armoured Workshop, Royal Electrical and Mechanical Engineers|Fallingbostel",
          "12th Armoured Workshop, Royal Electrical and Mechanical Engineers|Osnabrück",
          "1st Armoured Field Ambulance, Royal Army Medical Corps|Bergen-Hohne",
          "2nd Armoured Field Ambulance, Royal Army Medical Corps|Osnabrück",
          "111th Provost Company, Royal Military Police|Bergen-Hohne"
        ]
      ]
    ],
    "div3": [
      [
        "4th Armoured Brigade",
        [
          "HQ 4th Armoured Brigade & 204 Signal Squadron, Royal Signals|Münster",
          "14th/20th King's Hussars|Münster",
          "17th/21st Lancers|Münster",
          "1st Battalion, Grenadier Guards|Oxford Barracks, Münster"
        ]
      ],
      [
        "6th Armoured Brigade",
        [
          "HQ 6th Armoured Brigade & 206th Signal Squadron, Royal Signals|Soest",
          "3rd Royal Tank Regiment|Hemer",
          "1st Battalion, Royal Scots (The Royal Regiment)|Werl",
          "3rd Battalion, Royal Regiment of Fusiliers|Hemer"
        ]
      ],
      [
        "33rd Armoured Brigade",
        [
          "HQ 33rd Armoured Brigade & 202nd Signal Squadron, Royal Signals|Paderborn",
          "Blues and Royals|Sennelager",
          "1st Battalion, Queen's Own Highlanders|Münster",
          "1st Battalion, Queen's Lancashire Regiment|Paderborn"
        ]
      ],
      [
        "Commander Royal Artillery 3rd Armoured Division",
        [
          "2nd Field Regiment, Royal Artillery|Münster, (Self-Propelled Field Artillery)",
          "3rd Field Regiment, Royal Horse Artillery|Paderborn, (Self-Propelled Field Artillery)",
          "49th Field Regiment, Royal Artillery|Lippstadt, (Self-Propelled Field Artillery)"
        ]
      ],
      [
        "Divisional troops",
        [
          "HQ 3rd Armoured Division & Signal Regiment, Royal Signals|Soest",
          "9th/12th Royal Lancers (Prince of Wales's)|Carver Barracks (Colchester UK)",
          "26th Engineer Regiment, Royal Engineers|Corunna Barracks",
          "13th Postal & Courier Squadron, Royal Engineers|Soest",
          "3rd Armoured Division Transport Regiment, Royal Corps of Transport|Duisburg",
          "3rd Ordnance Battalion, Royal Army Ordnance Corps|Soest",
          "5th Armoured Workshop, Royal Electrical and Mechanical Engineers|Soest",
          "6th Armoured Workshop, Royal Electrical and Mechanical Engineers|Münster",
          "11th Armoured Workshop, Royal Electrical and Mechanical Engineers|Soest",
          "3rd Armoured Field Ambulance, Royal Army Medical Corps|Sennelager",
          "5th Armoured Field Ambulance, Royal Army Medical Corps|Münster",
          "113th Provost Company, Royal Military Police|Werl"
        ]
      ]
    ],
    "div4": [
      [
        "11th Armoured Brigade",
        [
          "HQ 11th Armoured Brigade & 211th Signal Squadron, Royal Signals|Minden",
          "5th Royal Inniskilling Dragoon Guards|Paderborn",
          "1st Battalion, Argyll and Sutherland Highlanders|Minden",
          "2nd Battalion, Queen's Regiment|Minden"
        ]
      ],
      [
        "20th Armoured Brigade",
        [
          "HQ 20th Armoured Brigade & 200th Signal Squadron, Royal Signals|Detmold",
          "4th/7th Royal Dragoon Guards|Detmold",
          "15th/19th King's Royal Hussars|Detmold",
          "2nd Battalion, Royal Irish Rangers|Lemgo"
        ]
      ],
      [
        "Commander Royal Artillery 4th Armoured Division",
        [
          "19th Field Regiment, Royal Artillery|Dortmund, (Self-Propelled Field Artillery)",
          "26th Field Regiment, Royal Artillery|Gütersloh, (Self-Propelled Field Artillery)"
        ]
      ],
      [
        "Divisional troops",
        [
          "HQ 4th Armoured Division & Signal Regiment, Royal Signals|Herford",
          "16th/5th Queen's Royal Lancers|Herford",
          "35th Engineer Regiment, Royal Engineers|Gordon Barracks",
          "14th Postal & Courier Squadron, Royal Engineers|Herford",
          "4th Armoured Division Transport Regiment, Royal Corps of Transport|Minden",
          "4th Ordnance Battalion, Royal Army Ordnance Corps|Herford",
          "4th Armoured Workshop, Royal Electrical and Mechanical Engineers|Detmold",
          "4th Armoured Field Ambulance, Royal Army Medical Corps|Minden",
          "114th Provost Company, Royal Military Police|Detmold"
        ]
      ]
    ],
    "berlin": [
      [
        "Berlin Infantry Brigade",
        [
          "Berlin Infantry Brigade HQ & (29th) Signal Regiment, Royal Signals",
          "C Squadron, 14th/20th King’s Hussars|Smuts Barracks|armor|C",
          "1st Battalion, King's Regiment|Wavell Barracks",
          "1st Battalion, The Light Infantry|Brooks Barracks",
          "1st Battalion, Royal Welch Fusiliers|Montgomery Barracks",
          "38th (Berlin) Field Squadron, Royal Engineers",
          "6 Troop, 46 (Talavera) Air Defence Battery, 2nd Field Regiment, Royal Artillery|(12x Javelin)"
        ]
      ],
      [
        "Other units",
        [
          "Berlin Postal and Courier Troop, Royal Engineers",
          "3rd Squadron, 13th Signal Regiment (Radio), Royal Signals|Signals Intelligence at RAF Gatow",
          "3rd Intelligence and Security Company, Intelligence Corps",
          "7 Flight AAC|RAF Gatow, (4x Gazelle AH.1)",
          "Royal Air Force Gatow Station Flight|(2x Chipmunk T10)",
          "No. 26 Signals Unit, Royal Air Force|(Signals intelligence at RAF Gatow and Teufelsberg)",
          "British Military Hospital Berlin",
          "62nd Transport & Movements Squadron, Royal Corps of Transport",
          "14th (Berlin) Field Workshop, Royal Electrical and Mechanical Engineers",
          "Berlin Ordnance Company, Royal Army Ordnance Corps",
          "504th Commander Royal Army Service Corps (CRASC) (Overseas Deployment Training)",
          "Detachment, 2nd Independent Petrol Platoon, Royal Army Service Corps",
          "Detachment, 164 Railway Operations Company, Royal Engineers",
          "2nd Regiment, Royal Military Police"
        ]
      ]
    ],
    "overseas": [
      [
        "British Forces Belize",
        [
          "1x Armoured Reconnaissance Troop",
          "1st Battalion, Welsh Guards",
          "1x Field Battery, Royal Artillery",
          "1x Field Squadron, Royal Engineers",
          "Detachment 2 Postal and Courier Regiment, Royal Engineers",
          "24 Squadron, Royal Corps of Transport",
          "78 Ordnance Company, Royal Army Ordnance Corps",
          "25 Flight AAC|Belize Airport, Ladyville, (Gazelle AH.1)"
        ]
      ],
      [
        "British Forces Brunei",
        [
          "HQ British Forces Brunei & Brunei Signal Troop, Queen's Gurkha Signals",
          "1st Battalion, 10th Princess Mary's Own Gurkha Rifles",
          "Brunei Troop, Gurkha Transport Regiment",
          "C Flight, 660 Squadron Army Air Corps|Anduki Airfield|air|C",
          "Detachment 24 Postal and Courier Squadron, Royal Engineers"
        ]
      ],
      [
        "British Forces Cyprus",
        [
          "9th Signal Regiment (Radio), Royal Signals|Ayios Nikolaos Signals Intelligence station",
          "259 (West) Signal Squadron",
          "262 Signal Squadron Royal Corps of Signals|Dhekalia",
          "B Squadron, 17th/21st Lancers|Episkopi|armor|B",
          "2nd Battalion, Coldstream Guards",
          "62 Cyprus Support Squadron, Royal Engineers|Dhekelia",
          "23 Postal and Courier Squadron, Royal Engineers|Dhekelia",
          "30th Transport Regiment, Royal Corps of Transport|Episkopi",
          "16 Flight AAC|Kingsfield Airfield in Dhekelia, (Gazelle AH.1)",
          "UNFICYP Flight AAC|Nicosia Airport"
        ]
      ],
      [
        "British Forces Falklands",
        [
          "Infantry company from 1st Battalion, Cheshire Regiment",
          "1x Artillery Battery, Royal Artillery",
          "1x Air Defence Troop, Royal Artillery",
          "1x Field Squadron, Royal Engineers",
          "Falkland Islands Postal and Courier Troop, Royal Engineers",
          "67th Port Squadron, Royal Corps of Transport",
          "73rd Squadron, Royal Corps of Transport",
          "77th Ordnance Company, Royal Army Ordnance Corps"
        ]
      ],
      [
        "Gibraltar Garrison",
        [
          "Fortress Postal and Courier Troop, Royal Engineers",
          "3rd Battalion, Royal Green Jackets",
          "Gibraltar Regiment (V)"
        ]
      ],
      [
        "British Forces Hong Kong",
        [
          "247 Gurkha Signal Squadron Royal Corps of Signals",
          "The Queen's Gukha Engineer Regiment Corps of Royal Engineers",
          "24 Postal and Courier Squadron, Royal Engineers",
          "The Gurkha Transport Regiment Royal Corps of Transport",
          "415 Maritime Troop, Royal Corps of Transport",
          "50 Command Workshop, Royal Electrical and Mechanical Engineers",
          "Hong Kong Provost Company & Hong Kong Dog Company, Royal Military Police",
          "660 Squadron AAC",
          "British Military Hospital|Hong Kong",
          "Hong Kong Military Service Corps",
          "48th Gurkha Infantry Brigade"
        ]
      ]
    ]
  };

  const order15={
    "div1": [
      [
        "4th Infantry Brigade and Headquarters North East",
        [
          "Light Dragoons|Catterick Garrison",
          "Queen's Own Yeomanry|Fenham Barracks, York",
          "2nd Battalion, Yorkshire Regiment|Catterick Garrison",
          "4th Battalion, Yorkshire Regiment|Worsley Barracks, York"
        ]
      ],
      [
        "7th Infantry Brigade and Headquarters East",
        [
          "1st The Queen's Dragoon Guards|Robertson Barracks, Swanton Morley",
          "Royal Yeomanry|Fulham House, Fulham",
          "1st Battalion, Royal Anglian Regiment|Royal Artillery Barracks, Woolwich",
          "2nd Battalion, Royal Anglian Regiment|Kendrew Barracks, Cottesmore",
          "3rd Battalion, Royal Anglian Regiment|Bury St Edmunds",
          "1st Battalion, Royal Irish Regiment|Clive Barracks, Ternhill",
          "2nd Battalion, Royal Irish Regiment|Thiepval Barracks, Lisburn",
          "3rd Battalion, Princess of Wales's Royal Regiment|Canterbury"
        ]
      ],
      [
        "11th Infantry Brigade and Headquarters South East",
        [
          "1st Battalion, Welsh Guards|Elizabeth Barracks, Pirbright",
          "1st Battalion, Grenadier Guards|Aldershot Garrison",
          "1st Battalion, Royal Gurkha Rifles|Shorncliffe Army Camp, Kent",
          "3rd Battalion, Royal Welsh|Maindy Barracks, Cardiff",
          "The London Regiment|St John's Hill Drill Hall, Battersea"
        ]
      ],
      [
        "38th (Irish) Brigade",
        [
          "Royal Scots Borderers, 1st Battalion, Royal Regiment of Scotland|Palace Barracks, Holywood",
          "2nd Battalion, The Rifles|Abercorn Barracks, Ballykinler",
          "7th Battalion, The Rifles|Reading"
        ]
      ],
      [
        "42nd Infantry Brigade and Headquarters North West",
        [
          "2nd Battalion, Mercian Regiment|Dale Barracks, Upton-by-Chester",
          "4th Battalion, Mercian Regiment|Wolverhampton",
          "2nd Battalion, Duke of Lancaster's Regiment|Weeton Barracks, Weeton-with-Preese",
          "4th Battalion, Duke of Lancaster's Regiment|Kimberley Barracks, Preston"
        ]
      ],
      [
        "51st Infantry Brigade and Headquarters Scotland",
        [
          "Royal Scots Dragoon Guards|Leuchars Station, Leuchars",
          "Royal Mercian and Lancastrian Yeomanry",
          "3rd Battalion, The Rifles|Dreghorn Barracks, Edinburgh",
          "Royal Highland Fusiliers, 2nd Battalion, Royal Regiment of Scotland|Edinburgh",
          "Black Watch, 3rd Battalion, Royal Regiment of Scotland|Fort George, Ardersier",
          "52nd Lowland, 6th Battalion, Royal Regiment of Scotland|Walcheren Barracks, Glasgow",
          "51st Highland, 7th Battalion, Royal Regiment of Scotland|Queen's Barracks, Perth",
          "5th Battalion, Royal Regiment of Fusiliers|Newcastle"
        ]
      ],
      [
        "160th Infantry Brigade and Headquarters Wales",
        [
          "1st Battalion, The Rifles|Beachley Barracks, Chepstow",
          "6th Battalion, The Rifles|Wyvern Barracks, Exeter"
        ]
      ],
      [
        "102 Logistic Brigade",
        [
          "6 Regiment, Royal Logistic Corps|Dishforth Airfield, North Yorkshire",
          "7 Regiment, Royal Logistic Corps|Kendrew Barracks, Cottesmore",
          "150 Transport Regiment, Royal Logistic Corps|Kingston upon Hull",
          "158 Transport Regiment, Royal Logistic Corps|Peterborough",
          "159 Supply Regiment, Royal Logistic Corps|Coventry",
          "2 Medical Regiment, Royal Army Medical Corps|St George's Barracks, North Luffenham",
          "3 Medical Regiment|Fulwood Barracks, Preston",
          "225 (Scottish) Medical Regiment, Royal Army Medical Corps|Dundee",
          "253 (North Irish) Medical Regiment, Royal Army Medical Corps|Belfast",
          "254 (East of England) Medical Regiment, Royal Army Medical Corps|Cambridge",
          "1 Close Support Battalion, Royal Electrical and Mechanical Engineers|Catterick Garrison",
          "2 Close Support Battalion, Royal Electrical and Mechanical Engineers|Leuchars Station, Leuchars",
          "101 Battalion, Royal Electrical and Mechanical Engineers|Wrexham",
          "102 Battalion, Royal Electrical and Mechanical Engineers|Newton Aycliffe",
          "104 Battalion, Royal Electrical and Mechanical Engineers|Northampton",
          "106 Battalion, Royal Electrical and Mechanical Engineers|Glasgow"
        ]
      ],
      [
        "British Forces Cyprus",
        [
          "1st Battalion, Duke of Lancaster's Regiment",
          "2nd Battalion, Princess of Wales's Royal Regiment"
        ]
      ],
      [
        "British Forces Brunei",
        [
          "2nd Battalion, Royal Gurkha Rifles"
        ]
      ],
      [
        "State Ceremonial and Public duties",
        [
          "Balaklava Company, Argyll and Sutherland Highlanders, 5th Battalion, Royal Regiment of Scotland|Redford Barracks, Edinburgh",
          "Household Cavalry Mounted Regiment|Hyde Park Barracks, Knightsbridge",
          "King's Troop, Royal Horse Artillery|Royal Artillery Barracks, Woolwich",
          "1st Battalion, Coldstream Guards|Victoria Barracks, Windsor",
          "1st Battalion, Irish Guards|Cavalry Barracks, Hounslow",
          "Nijmegen Company, Grenadier Guards|Wellington Barracks, Westminster",
          "No. 7 Company, Coldstream Guards|Wellington Barracks, Westminster",
          "F Company, Scots Guards|Wellington Barracks, Westminster"
        ]
      ]
    ],
    "div3": [
      [
        "1st Armoured Infantry Brigade",
        [
          "Household Cavalry Regiment|Victoria Barracks, Windsor",
          "Royal Tank Regiment|Tidworth Camp",
          "1st Battalion, Royal Regiment of Fusiliers|Tidworth Camp",
          "1st Battalion, Mercian Regiment|Bulford Camp",
          "4th Battalion, The Rifles|Aldershot Garrison"
        ]
      ],
      [
        "12th Armoured Infantry Brigade",
        [
          "Royal Lancers|Catterick Garrison",
          "King's Royal Hussars|Tidworth Camp",
          "1st Battalion, Yorkshire Regiment|Battlesbury Barracks, Warminster",
          "1st Battalion, Royal Welsh|Tidworth Camp",
          "1st Battalion, Scots Guards|Aldershot Garrison"
        ]
      ],
      [
        "20th Armoured Infantry Brigade",
        [
          "Royal Dragoon Guards|Catterick Garrison",
          "Queen's Royal Hussars|Tidworth Camp",
          "5th Battalion, The Rifles|Bulford Camp",
          "1st Battalion, Princess of Wales's Royal Regiment|Bulford Camp",
          "The Highlanders, 4th Battalion, Royal Regiment of Scotland|Catterick Garrison"
        ]
      ],
      [
        "101 Logistic Brigade",
        [
          "1 Regiment, Royal Logistic Corps|St David's Barracks, Bicester",
          "3 Regiment, Royal Logistic Corps|Aldershot Garrison",
          "4 Regiment, Royal Logistic Corps|Dalton Barracks, Abingdon-on-Thames",
          "9 Regiment, Royal Logistic Corps|Buckley Barracks, Hullavington",
          "10 Queen's Own Gurkha Logistic Regiment, Royal Logistic Corps|Aldershot Garrison",
          "27 Regiment, Royal Logistic Corps|Dalton Barracks, Abingdon-on-Thames",
          "151 Transport Regiment, Royal Logistic Corps|Croydon",
          "154 (Scottish) Transport Regiment, Royal Logistic Corps|Dunfermline",
          "156 Supply Regiment, Royal Logistic Corps|Liverpool",
          "157 (Welsh) Transport Regiment, Royal Logistic Corps|Cardiff",
          "1 Armoured Medical Regiment, Royal Army Medical Corps|Tidworth Camp",
          "4 Armoured Medical Regiment, Royal Army Medical Corps|Aldershot Garrison",
          "5 Armoured Medical Regiment, Royal Army Medical Corps|Tidworth Camp",
          "3 Armoured Close Support Battalion, Royal Electrical and Mechanical Engineers|Tidworth Camp",
          "4 Armoured Close Support Battalion, Royal Electrical and Mechanical Engineers|Tidworth Camp",
          "5 Force Support Battalion, Royal Electrical and Mechanical Engineers|Kendrew Barracks, Cottesmore",
          "6 Armoured Close Support Battalion, Royal Electrical and Mechanical Engineers|Tidworth Camp"
        ]
      ],
      [
        "Divisional troops",
        [
          "Royal Wessex Yeomanry|Bovington Camp"
        ]
      ],
      [
        "16 Air Assault Brigade",
        [
          "2nd Battalion, Parachute Regiment|Colchester Garrison",
          "3rd Battalion, Parachute Regiment|Colchester Garrison",
          "4th Battalion, Parachute Regiment|Pudsey",
          "3 Regiment, Army Air Corps|Wattisham Airfield",
          "4 Regiment, Army Air Corps|Wattisham Airfield",
          "6 Regiment, Army Air Corps|Bury St Edmunds",
          "7th Parachute Regiment, Royal Horse Artillery|Colchester Garrison",
          "23 Engineer Regiment (Air Assault), Royal Engineers|Rock Barracks, Suffolk",
          "13 (Air Assault) Support Regiment, Royal Logistic Corps|Colchester Garrison",
          "16 Medical Regiment, Royal Army Medical Corps|Colchester Garrison",
          "7 (Air Assault) Battalion, Royal Electrical and Mechanical Engineers|Wattisham Airfield",
          "216 (Parachute) Signal Squadron, Royal Signals|Colchester Garrison"
        ]
      ]
    ],
    "ft": [
      [
        "1st Artillery Brigade and Headquarters South West",
        [
          "1st Regiment, Royal Horse Artillery|Larkhill Garrison",
          "3rd Regiment, Royal Horse Artillery|Albemarle Barracks, Northumberland",
          "4th Regiment, Royal Artillery|Alanbrooke Barracks, Topcliffe",
          "19th Regiment, Royal Artillery|Larkhill Garrison",
          "26th Regiment, Royal Artillery|Larkhill Garrison",
          "101st (Northumbrian) Regiment, Royal Artillery|Gateshead",
          "103rd (Lancashire Artillery Volunteers) Regiment, Royal Artillery|St Helens",
          "105th Regiment, Royal Artillery|Redford Barracks, Edinburgh"
        ]
      ],
      [
        "12 (Force Support) Engineer Group",
        [
          "20 Works Group Royal Engineers (Air Support)|RAF Wittering, Peterborough",
          "36 Engineer Regiment, Royal Engineers|Invicta Park Barracks, Maidstone",
          "39 Engineer Regiment, Royal Engineers|Kinloss Barracks, Kinloss",
          "71 Engineer Regiment, Royal Engineers|Leuchars Station, Leuchars",
          "75 Engineer Regiment, Royal Engineers|Peninsula Barracks, Warrington"
        ]
      ],
      [
        "25 (Close Support) Engineer Group",
        [
          "21 Engineer Regiment, Royal Engineers|Catterick Garrison",
          "22 Engineer Regiment, Royal Engineers|Swinton Barracks, Perham Down",
          "26 Engineer Regiment, Royal Engineers|Swinton Barracks, Perham Down",
          "32 Engineer Regiment, Royal Engineers|Catterick Garrison",
          "35 Engineer Regiment, Royal Engineers|Swinton Barracks, Perham Down"
        ]
      ],
      [
        "170 (Infrastructure Support) Engineer Group",
        [
          "62 Works Group Royal Engineers|Chetwynd Barracks, Chilwell",
          "63 Works Group Royal Engineers|Chetwynd Barracks, Chilwell",
          "64 Works Group Royal Engineers|Chetwynd Barracks, Chilwell",
          "65 Works Group Royal Engineers|Chetwynd Barracks, Chilwell",
          "66 Works Group Royal Engineers|Chetwynd Barracks, Chilwell",
          "Royal Monmouthshire Royal Engineers (Militia)|Monmouth Castle, Monmouth"
        ]
      ],
      [
        "8th Engineer Brigade",
        [
          "29 (Explosive Ordnance Disposal and Search) Group|Aldershot Garrison"
        ]
      ],
      [
        "1st Signal Brigade",
        [
          "299 Signal Squadron (Special Communications), Royal Signals|Bletchley",
          "22nd Signal Regiment, Royal Signals|Beacon Barracks, Stafford",
          "30th Signal Regiment, Royal Signals|Gamecock Barracks, Bramcote",
          "ARRC Support Battalion|Imjin Barracks, Innsworth"
        ]
      ],
      [
        "2nd Signal Group",
        [
          "10th Signal Regiment, Royal Signals|MoD Corsham, Corsham",
          "15th Signal Regiment (Information Support), Royal Signals|Blandford Camp",
          "32nd (Scottish) Signal Regiment, Royal Signals|Glasgow",
          "37th Signal Regiment, Royal Signals|Redditch",
          "39th (Skinners) Signal Regiment, Royal Signals|Bristol",
          "71st (City of London) Yeomanry Signal Regiment, Royal Signals|Bexleyheath"
        ]
      ],
      [
        "7th Signal Group",
        [
          "1st Signal Regiment, Royal Signals|Beacon Barracks, Stafford",
          "2nd Signal Regiment, Royal Signals|Imphal Barracks, York",
          "3rd Signal Regiment, Royal Signals|Bulford Camp",
          "16th Signal Regiment, Royal Signals|Beacon Barracks, Stafford",
          "21st Signal Regiment, Royal Signals|Azimghur Barracks, Colerne"
        ]
      ],
      [
        "104th Logistic Support Brigade",
        [
          "2 Operational Support Group, Royal Logistic Corps|Prince William of Gloucester Barracks, Grantham",
          "17 Port and Maritime Regiment, Royal Logistic Corps|McMullen Barracks, Marchwood Military Port",
          "29 Regiment, Royal Logistic Corps|Duke of Gloucester Barracks, South Cerney",
          "152 Fuel Support Regiment, Royal Logistic Corps|Belfast",
          "162 Postal Courier and Movement Control Regiment, Royal Logistic Corps|Nottingham",
          "165 (Wessex) Port and Enabling Regiment, Royal Logistic Corps|Plymouth",
          "167 Catering Support Regiment, Royal Logistic Corps|Prince William of Gloucester Barracks, Grantham"
        ]
      ],
      [
        "2nd Medical Brigade",
        [
          "22 Field Hospital|Aldershot Garrison",
          "33 Field Hospital|Fort Blockhouse, Gosport",
          "34 Field Hospital|Queen Elizabeth Barracks, Strensall",
          "201 (Northern) Field Hospital|Fenham Barracks, Newcastle upon Tyne",
          "202 (Midlands) Field Hospital|Birmingham",
          "203 (Welsh) Field Hospital|Cardiff",
          "204 (North Irish) Field Hospital|Belfast",
          "205 (Scottish) Field Hospital|Gordon Barracks, Aberdeen",
          "207 (Manchester) Field Hospital|Manchester",
          "208 (Liverpool) Field Hospital|Liverpool",
          "212 (Yorkshire) Field Hospital|Endcliffe Hall, Sheffield",
          "243 (The Wessex) Field Hospital|Bristol",
          "256 (City of London) Field Hospital|Braganza Street drill hall, Walworth",
          "306 Hospital Support Regiment|Queen Elizabeth Barracks, Strensall",
          "335 Medical Evacuation Regiment|Queen Elizabeth Barracks, Strensall",
          "Operational HQ Support Group|Queen Elizabeth Barracks, Strensall"
        ]
      ],
      [
        "1st Intelligence and Surveillance Brigade",
        [
          "5th Regiment, Royal Artillery|Catterick Garrison",
          "32nd Regiment, Royal Artillery|Larkhill Garrison",
          "47th Regiment, Royal Artillery|Larkhill Garrison",
          "104th Regiment, Royal Artillery|Raglan Barracks, Newport",
          "Honourable Artillery Company|Finsbury Barracks, London",
          "14th Signal Regiment (Electronic Warafre), Royal Signals|MOD St Athan, St Athan",
          "1 Military Intelligence Battalion|Catterick Garrison",
          "2 Military Intelligence Battalion|Trenchard Lines, Upavon",
          "3 Military Intelligence Battalion|Hackney",
          "4 Military Intelligence Battalion|Bulford Camp",
          "5 Military Intelligence Battalion|Edinburgh",
          "6 Military Intelligence Battalion|Manchester",
          "7 Military Intelligence Battalion|Bristol",
          "Land Intelligence Fusion Centre|Denison Barracks, Hermitage",
          "Defence Cultural Specialist Unit|Denison Barracks, Hermitage",
          "Specialist Group Military Intelligence|Denison Barracks, Hermitage"
        ]
      ],
      [
        "1st Military Police Brigade",
        [
          "1 Regiment, Royal Military Police|Catterick Garrison",
          "3 Regiment, Royal Military Police|Bulford Camp",
          "4 Regiment, Royal Military Police|Aldershot Garrison",
          "Special Investigation Branch Regiment, Royal Military Police|Bulford Camp",
          "Special Operations Unit, Royal Military Police|Longmoor Military Camp",
          "Military Corrective Training Centre|Colchester Garrison"
        ]
      ],
      [
        "Other units",
        [
          "Security Assistance Group|Denison Barracks, Hermitage"
        ]
      ]
    ]
  };

  const order26={
    "arrc": [
      [
        "1st Aviation Brigade",
        [
          "1 Regiment Army Air Corps|RNAS Yeovilton, (AH1 Wildcat)",
          "3 Regiment Army Air Corps|Wattisham Flying Station, (AH64E Apache)",
          "4 Regiment Army Air Corps|Wattisham Flying Station, (AH64E Apache)",
          "5 Regiment Army Air Corps|Middle Wallop Flying Station",
          "6 Regiment Army Air Corps|Middle Wallop Flying Station",
          "7 Aviation Support Battalion REME|Wattisham Flying Station"
        ]
      ],
      [
        "1st Military Police Brigade",
        [
          "1st Regiment, Royal Military Police|Gaza Barracks, Catterick Garrison",
          "3rd Regiment, Royal Military Police|Wing Barracks, Bulford Camp",
          "Military Provost Staff Regiment",
          "Specialist Operations Regiment, Royal Military Police|Southwick Park"
        ]
      ],
      [
        "1st Signal Brigade",
        [
          "299 Signal Squadron (Special Communications), supports Other Government Departments|the UK and overseas, Bletchley",
          "10 Signal Regiment, Royal Corps of Signals|MOD Corsham, Corsham",
          "16 Signal Regiment, Royal Corps of Signals|Beacon Barracks, Stafford",
          "22 Signal Regiment, Royal Corps of Signals|Beacon Barracks, Stafford",
          "30 Signal Regiment, Royal Corps of Signals|Gamecock Barracks, Bramcote",
          "32 (Scottish) Signal Regiment, Royal Corps of Signals|Glasgow",
          "39 (Skinners) Signal Regiment, Royal Corps of Signals|Bristol",
          "Gurkha ARRC Support Battalion|Imjin Barracks, Innsworth"
        ]
      ],
      [
        "2nd Medical Group",
        [
          "Medical Operations Support Unit, Royal Army Medical Service|Queen Elizabeth Barracks, Strensall",
          "Central Reserve Headquarters, Army Medical Services|Queen Elizabeth Barracks, Strensall",
          "21 Multi-Role Medical Regiment, Royal Army Medical Service|Queen Elizabeth Barracks, Strensall",
          "22 Multi-Role Medical Regiment, Royal Army Medical Service|Keogh Barracks, Mytchett",
          "202 (Midlands) Multi-Role Medical Regiment, Royal Army Medical Service|Birmingham",
          "203 (Welsh) Multi-Role Medical Regiment, Royal Army Medical Service|Cardiff",
          "206 (North West) Multi-Role Medical Regiment, Royal Army Medical Service|Manchester/Liverpool",
          "210 (North Irish) Multi-Role Medical Regiment, Royal Army Medical Service|Belfast",
          "214 (North East) Multi-Role Medical Regiment, Royal Army Medical Service|Newcastle/Sheffield",
          "215 (Scottish) Multi-Role Medical Regiment, Royal Army Medical Service|Glasgow",
          "243 (Wessex) Multi-Role Medical Regiment, Royal Army Medical Service|Keynsham",
          "254 (East of England) Multi-Role Medical Regiment, Royal Army Medical Service|Cambridge",
          "256 (London and South East) Multi-Role Medical Regiment, Royal Army Medical Service|Walworth",
          "306 Hospital Support Regiment, Royal Army Medical Service|York",
          "335 Medical Evacuation Regiment, Royal Army Medical Service|Queen Elizabeth Barracks, Strensall"
        ]
      ],
      [
        "7 Air Defence Group",
        [
          "12th Regiment Royal Artillery",
          "16th Regiment Royal Artillery",
          "106th (Yeomanry) Regiment Royal Artillery|London"
        ]
      ],
      [
        "12 (Force Support) Engineer Group",
        [
          "28 Engineer Regiment, Royal Engineers|Rock Barracks, Woodbridge and RAF Honington",
          "36 Engineer Regiment, Royal Engineers|Invicta Park Barracks, Maidstone",
          "39 Engineer Regiment, Royal Engineers|Kinloss Barracks, Kinloss",
          "71 Engineer Regiment, Royal Engineers|Leuchars Station, Fife",
          "75 Engineer Regiment, Royal Engineers|Peninsula Barracks, Warrington",
          "43 Headquarters and Support Squadron"
        ]
      ],
      [
        "8 Engineer Brigade",
        [
          "Central Volunteer Headquarters, Royal Engineers|Gibraltar Barracks, Minley",
          "29 (Explosive Ordnance Disposal and Search) Group|Montgomery House, Aldershot Garrison"
        ]
      ],
      [
        "104 Theatre Sustainment Brigade",
        [
          "2 Operational Support Group, Royal Logistic Corps",
          "9 Regiment, Royal Logistic Corps",
          "17 Port and Maritime Regiment, Royal Logistic Corps",
          "29 Postal Courier and Movement Regiment, Royal Logistic Corps",
          "152 (North Irish) Regiment, Royal Logistic Corps",
          "162 Postal Courier and Movement Regiment, Royal Logistic Corps|Nottingham (Movement Control Regiment)",
          "165 (Wessex) Port and Enabling Regiment, Royal Logistic Corps|Plymouth (Port and Maritime Support Regiment)",
          "167 Catering Support Regiment, Royal Logistic Corps",
          "5 Force Support Battalion, Royal Electrical and Mechanical Engineers"
        ]
      ]
    ],
    "div1": [
      [
        "1st (UK) Division Information Manoeuvre Units",
        [
          "1 Military Intelligence Battalion, Intelligence Corps|Bourlon Barracks, Catterick Garrison",
          "5 Military Intelligence Battalion, Intelligence Corps|Edinburgh",
          "2 Signal Regiment, Royal Corps of Signals|Imphal Barracks, York",
          "37 Signal Regiment, Royal Corps of Signals|Redditch"
        ]
      ],
      [
        "4th Light Brigade",
        [
          "Light Dragoons|Gaza Barracks, Catterick Garrison",
          "1st Battalion, Grenadier Guards|Lille Barracks, Aldershot Garrison",
          "1st Battalion, Coldstream Guards|Victoria Barracks, Windsor",
          "1st Battalion, Duke of Lancaster's Regiment (King's, Lancashire and Border)|Weeton Barracks",
          "Royal Highland Fusiliers, 2nd Battalion, Royal Regiment of Scotland|Glencorse Barracks, Penicuik",
          "2nd Battalion, The Rifles|Thiepval Barracks, Lisburn",
          "103rd (Lancashire Artillery Volunteers) Regiment Royal Artillery|St Helens (Light Fires)"
        ]
      ],
      [
        "7th Light Mechanised Brigade",
        [
          "Royal Scots Dragoon Guards (Carabiniers and Greys)|Waterloo Lines, Leuchars Station",
          "1st Battalion, Scots Guards",
          "1st Battalion, Royal Yorkshire Regiment (14th/15th, 19th and 33rd/76th Foot)",
          "1st Battalion, The Rifles",
          "1st Battalion Princess of Wales's Royal Regiment (Queen's and Royal Hampshires)|Royal Artillery Barracks, Woolwich",
          "2nd Battalion, Royal Anglian Regiment",
          "4th Regiment Royal Artillery|Alanbrooke Barracks, Topcliffe (Light Fires)",
          "105th Regiment Royal Artillery|Edinburgh",
          "32 Engineer Regiment, Royal Engineers|Catterick Garrison (Close Support Engineers)"
        ]
      ],
      [
        "16 Air Assault Brigade",
        [
          "216 Parachute Signal Squadron|Merville Barracks, Colchester Garrison",
          "226 Signal Squadron|Cawdor Barracks, Pembrokeshire",
          "Pathfinder Platoon",
          "1st Battalion, Royal Irish Regiment (27th (Inniskilling), 83rd, 87th and Ulster Defence Regiment)|Clive Barracks, Ternhill",
          "1st Battalion, Royal Gurkha Rifles|Sir John Moore Barracks, Shorncliffe",
          "2nd Battalion, Parachute Regiment|Merville Barracks, Colchester Garrison",
          "3rd Battalion, Parachute Regiment|Merville Barracks, Colchester Garrison",
          "4th Battalion, Parachute Regiment|Leeds",
          "7th Parachute Regiment Royal Horse Artillery, (Light Artillery)|Merville Barracks, Colchester Garrison",
          "23 Parachute Engineer Regiment, Royal Engineers|Rock Barracks, Woodbridge",
          "13 Air Assault Support Regiment, Royal Logistic Corps|Merville Barracks, Colchester Garrison",
          "16 Medical Regiment, Royal Army Medical Service|Merville Barracks, Colchester Garrison",
          "156 Provost Company, Royal Military Police|Reed Hall Lines, Colchester Garrison"
        ]
      ],
      [
        "19th Light Brigade",
        [
          "Queen's Own Yeomanry|Fenham Barracks, Newcastle upon Tyne",
          "Scottish and North Irish Yeomanry|Redford Barracks, Edinburgh",
          "2nd Battalion, Royal Irish Regiment (27th (Inniskilling), 83rd, 87th and Ulster Defence Regiment)|Thiepval Barracks, Lisburn",
          "3rd Battalion, Royal Anglian Regiment|Bury St Edmunds",
          "4th Battalion, Royal Yorkshire Regiment|Worsley Barracks, York",
          "52nd Lowland Volunteers, 6th Battalion, Royal Regiment of Scotland|Walcheren Barracks, Glasgow",
          "4th Battalion, Duke of Lancaster's Regiment (King's, Lancashire and Border)|Kimberley Barracks, Preston",
          "51st Highland Volunteers, 7th Battalion, Royal Regiment of Scotland|Queen's Barracks, Perth",
          "6th Battalion, The Rifles|Wyvern Barracks, Exeter",
          "8th Battalion, The Rifles|Bishop Auckland"
        ]
      ],
      [
        "102 Operational Sustainment Brigade",
        [
          "3 Medical Regiment, Royal Army Medical Service|Catterick Garrison",
          "6 Regiment, Royal Logistic Corps|Dishforth Airfield, North Yorkshire",
          "7 Regiment, Royal Logistic Corps|Kendrew Barracks, Cottesmore",
          "150 Regiment, Royal Logistic Corps|Londesborough Barracks, Kingston upon Hull",
          "158 Regiment, Royal Logistic Corps|Peterborough",
          "159 Regiment, Royal Logistic Corps|Coventry",
          "1 Close Support Battalion, Royal Electrical and Mechanical Engineers|Munster Barracks, Catterick Garrison",
          "2 Close Support Battalion, Royal Electrical and Mechanical Engineers|Leuchars Station, Fife",
          "101 Force Support Battalion, Royal Electrical and Mechanical Engineers|Keynsham",
          "102 Force Support Battalion, Royal Electrical and Mechanical Engineers|Newton Aycliffe"
        ]
      ]
    ],
    "div3": [
      [
        "3rd (UK) Division Information Manoeuvre Units",
        [
          "4 Military Intelligence Battalion, Intelligence Corps|Kiwi Barracks, Bulford Camp",
          "7 Military Intelligence Battalion, Intelligence Corps|Bristol"
        ]
      ],
      [
        "3rd Deep Recce Strike Brigade",
        [
          "Household Cavalry Regiment|Bulford Camp",
          "Royal Lancers (Queen Elizabeth's Own)|Catterick Garrison",
          "1st The Queen's Dragoon Guards|Robertson Barracks, Swanton Morley",
          "Royal Yeomanry|Fulham House, London",
          "1st Regiment Royal Horse Artillery|Assaye Barracks, Larkhill Garrison",
          "3rd Regiment Royal Horse Artillery|Albemarle Barracks, Stamfordham (Deep Fires)",
          "5th Regiment Royal Artillery",
          "19 Regiment Royal Artillery|Bhurtpore Barracks, Tidworth Garrison",
          "26 Regiment Royal Artillery|Purvis Lines, Larkhill Garrison (Deep Fires)",
          "100 (Yeomanry) Regiment Royal Artillery|Royal Artillery Barracks, Woolwich",
          "101 (Northumbrian) Regiment Royal Artillery|Gateshead",
          "104 Regiment Royal Artillery|Raglan Barracks, Newport"
        ]
      ],
      [
        "12th Armoured Brigade",
        [
          "King's Royal Hussars|Tidworth Garrison",
          "Royal Tank Regiment|Tidworth Garrison",
          "Royal Wessex Yeomanry|Bovington",
          "1st Battalion, Mercian Regiment (Cheshires, Worcesters & Foresters, and Staffords)|Bulford Camp",
          "1st Battalion, Royal Welsh|Tidworth Garrison",
          "4th Battalion, Mercian Regiment (Cheshires, Worcesters & Foresters, and Staffords)|Wolverhampton",
          "3rd Battalion, Royal Welsh|Cardiff",
          "4 Regiment, Royal Logistic Corps|Dalton Barracks, Abingdon-on-Thames",
          "2 Medical Regiment, Royal Army Medical Service|Normandy Barracks, Aldershot Garrison",
          "4 Armoured Close Support Battalion, Royal Electrical and Mechanical Engineers|Jellalabad Barracks, Tidworth Garrison"
        ]
      ],
      [
        "20th Armoured Brigade",
        [
          "Royal Dragoon Guards|Battlesbury Barracks, Warminster",
          "Queen's Royal Hussars (Queen's Own and Royal Irish)|Tidworth Garrison",
          "1st Battalion, Royal Regiment of Fusiliers|Tidworth Garrison",
          "5th Battalion, The Rifles|Bulford Camp",
          "5th Battalion, Royal Regiment of Fusiliers|Newcastle upon Tyne",
          "7th Battalion, The Rifles|Reading",
          "3rd Battalion, Princess of Wales's Royal Regiment|Canterbury",
          "1 Regiment, Royal Logistic Corps|St David's Barracks, Bicester",
          "1 Medical Regiment, Royal Army Medical Service|Bhurtpore Barracks, Tidworth",
          "3 Armoured Close Support Battalion, Royal Electrical and Mechanical Engineers|Prince Philip Lines, Tidworth Garrison"
        ]
      ],
      [
        "25 (Close Support) Engineer Group",
        [
          "22 Engineer Regiment, Royal Engineers|Swinton Barracks, Perham Down",
          "26 Engineer Regiment, Royal Engineers|Swinton Barracks, Perham Down",
          "21 Engineer Regiment, Royal Engineers",
          "Royal Monmouthshire Royal Engineers (Militia)|Monmouth"
        ]
      ],
      [
        "7 Signal Group",
        [
          "1 Signal Regiment, Royal Corps of Signals|Swinton Barracks, Perham Down",
          "3rd (UK) Division Signal Regiment, Royal Corps of Signals|Kiwi Barracks, Bulford Garrison",
          "15 Signal Regiment, Royal Corps of Signals|Swinton Barracks, Perham Down",
          "71 (City of London) Yeomanry Signal Regiment, Royal Corps of Signals|Bexleyheath"
        ]
      ],
      [
        "101 Operational Sustainment Brigade",
        [
          "3 Regiment, Royal Logistic Corps|Dalton Barracks, Abingdon-on-Thames",
          "6 Armoured Close Support Battalion, Royal Electrical and Mechanical Engineers|Delhi Barracks, Tidworth Garrison",
          "10 Queen's Own Gurkha Logistic Regiment, Royal Logistic Corps|Gale Barracks, Aldershot Garrison",
          "27 Regiment, Royal Logistic Corps|Travers Barracks, Aldershot Garrison",
          "151 (Greater London) Regiment, Royal Logistic Corps|Croydon",
          "154 (Scottish) Regiment, Royal Logistic Corps|Dunfermline",
          "156 (North West) Regiment, Royal Logistic Corps|Liverpool",
          "157 (Welsh) Regiment, Royal Logistic Corps|Lancaster",
          "103 Force Support Battalion, Royal Electrical and Mechanical Engineers|Northampton"
        ]
      ]
    ],
    "ft": [
      [
        "11th Brigade",
        [
          "1st Battalion, Irish Guards|Mons Barracks, Aldershot Garrison",
          "1st Battalion, Royal Anglian Regiment",
          "2nd Battalion, Royal Yorkshire Regiment",
          "3rd Battalion, Royal Regiment of Scotland",
          "3rd Battalion, The Rifles",
          "4th Battalion, Princess of Wales's Royal Regiment",
          "Joint CIMIC Group|Mellor Building, Aldershot Garrison"
        ]
      ],
      [
        "Land Special Operations Force",
        [
          "255 Signal Squadron, Royal Corps of Signals|Swinton Barracks, Perham Down",
          "1st Battalion, Ranger Regiment|Palace Barracks, Holywood",
          "2nd Battalion, Ranger Regiment|Keogh Barracks, Mytchett",
          "3rd Battalion, Ranger Regiment|Elizabeth Barracks, Pirbright Camp",
          "4th Battalion, Ranger Regiment|New Normandy Barracks, Aldershot Garrison",
          "5 Information Operations Task Force|Hermitage",
          "101 Information Operations Task Force|Hermitage",
          "6 Military Intelligence Battalion|Manchester",
          "Honourable Artillery Company|Armoury House, Finsbury",
          "The Staff Corps",
          "Joint Counter-Terrorism Training and Advisory Team|Risborough Barracks, Folkestone"
        ]
      ],
      [
        "Understand Group",
        [
          "Land Intelligence Fusion Centre|Denison Barracks Hermitage",
          "Specialist Group Military Intelligence|Denison Barracks, Hermitage",
          "2 Military Intelligence Battalion, Intelligence Corps|Trenchard Lines, Upavon",
          "3 Military Intelligence Battalion, Intelligence Corps|London"
        ]
      ],
      [
        "Cyber and Electro Magnetic Activities Effects Group",
        [
          "13 Signal Regiment, Royal Corps of Signals",
          "14 Signal Regiment, Royal Corps of Signals",
          "21 Signal Regiment, Royal Corps of Signals"
        ]
      ]
    ],
    "london": [
      [
        "Headquarters",
        [
          "238 Signal Squadron, Royal Corps of Signals",
          "Household Cavalry Mounted Regiment|Hyde Park Barracks, Knightsbridge",
          "1st Battalion, London Guards|St John's Hill Drill Hall, Battersea",
          "Public Duties Incremental Companies|Wellington Barracks",
          "King's Troop Royal Horse Artillery",
          "20 Transport Squadron, Royal Logistic Corps|Regent's Park Barracks, Regent's Park",
          "Royal Military School of Music|HMS Nelson, Portsmouth",
          "Mounted Band of the Household Cavalry|Combermere Barracks, Windsor",
          "Band of the Grenadier Guards|Wellington Barracks",
          "Band of the Coldstream Guards|Wellington Barracks",
          "Band of the Scots Guards|Wellington Barracks",
          "Band of the Irish Guards|Wellington Barracks",
          "Band of the Welsh Guards|Wellington Barracks",
          "Countess of Wessex's String Orchestra|Royal Artillery Barracks, Woolwich"
        ]
      ]
    ]
  };

  const order12=[
    [
      "Royal Armoured Corps",
      [
        [
          "The Royal Yeomanry",
          "RY",
          "recon",
          "London",
          [
            "A Squadron",
            "B Squadron",
            "C Squadron",
            "S Squadron",
            "W Squadron"
          ]
        ],
        [
          "The Queen's Own Yeomanry",
          "QOY",
          "recon",
          "Newcastle upon Tyne",
          [
            "A Squadron",
            "B Squadron",
            "C Squadron",
            "D Squadron",
            "Y Squadron"
          ]
        ],
        [
          "The Royal Mercian and Lancastrian Yeomanry",
          "RMLY",
          "armor",
          "Dudley",
          [
            "A Squadron",
            "B Squadron",
            "C Squadron",
            "D Squadron",
            "Manoeuvre and Support Squadron"
          ]
        ],
        [
          "The Royal Wessex Yeomanry",
          "RWY",
          "armor",
          "Bovington",
          [
            "A Squadron",
            "C Squadron",
            "D Squadron"
          ]
        ]
      ]
    ],
    [
      "Royal Artillery",
      [
        [
          "100 (Yeomanry) Regiment, Royal Artillery",
          "100",
          "art",
          "",
          [
            "201 Battery",
            "266 Battery",
            "307 Battery"
          ]
        ],
        [
          "101 (Northumbrian) Regiment Royal Artillery",
          "101",
          "art",
          "",
          [
            "203 Battery",
            "204 Battery",
            "205 Battery",
            "269 Battery"
          ]
        ],
        [
          "103 (Lancastrian Artillery Volunteers) Regiment, Royal Artillery",
          "103",
          "aa",
          "",
          [
            "208 Battery",
            "209 Battery",
            "216 Battery"
          ]
        ],
        [
          "104 Regiment, Royal Artillery",
          "104",
          "art",
          "Newport",
          [
            "211 Battery",
            "214 Battery",
            "217 Battery"
          ]
        ],
        [
          "105 Regiment, Royal Artillery",
          "105",
          "art",
          "",
          [
            "206 Battery",
            "207 Battery",
            "212 Battery"
          ]
        ],
        [
          "106 (Yeomanry) Regiment, Royal Artillery",
          "106",
          "aa",
          "",
          [
            "210 Battery",
            "265 Battery",
            "457 Battery"
          ]
        ]
      ]
    ],
    [
      "Royal Engineers",
      [
        [
          "Royal Monmouthshire Royal Engineers (Militia)",
          "RMRE",
          "pioneer",
          "Monmouth Castle",
          [
            "100 Squadron",
            "108 Squadron",
            "225 Squadron",
            "Jersey Field Squadron"
          ]
        ],
        [
          "71 Engineer Regiment",
          "71",
          "pioneer",
          "RAF Leuchars",
          [
            "102 Squadron",
            "124 Squadron",
            "236 Squadron"
          ]
        ],
        [
          "72 (Tyne Electrical Engineers) Engineer Regiment",
          "72",
          "pioneer",
          "Gateshead",
          [
            "103 Squadron",
            "106 Squadron"
          ]
        ],
        [
          "73 Engineer Regiment",
          "73",
          "pioneer",
          "Nottingham",
          [
            "350 Squadron",
            "575 Squadron"
          ]
        ],
        [
          "75 Engineer Regiment",
          "75",
          "pioneer",
          "Warrington",
          [
            "107 Squadron",
            "125 Squadron",
            "202 Squadron"
          ]
        ],
        [
          "101 (City of London) Engineer Regiment",
          "101",
          "pioneer",
          "Ilford",
          [
            "221 Squadron",
            "579 Squadron"
          ]
        ]
      ]
    ],
    [
      "Royal Corps of Signals",
      [
        [
          "32nd (Scottish) Signal Regiment",
          "32",
          "signal",
          "Glasgow",
          [
            "33 Squadron",
            "40 Squadron",
            "50 Squadron",
            "51 Squadron",
            "52 Squadron"
          ]
        ],
        [
          "37th Signal Regiment",
          "37",
          "signal",
          "Redditch",
          [
            "36 Squadron",
            "48 Squadron",
            "53 Squadron",
            "54 Squadron"
          ]
        ],
        [
          "38th (City of Sheffield) Signal Regiment",
          "38",
          "signal",
          "Sheffield",
          [
            "1 Squadron",
            "2 Squadron",
            "41 Squadron",
            "46 Squadron",
            "64 Squadron"
          ]
        ],
        [
          "39th (The Skinners) Signal Regiment",
          "39",
          "signal",
          "Horfield",
          [
            "56 Squadron",
            "57 Squadron",
            "94 Squadron"
          ]
        ],
        [
          "71st (City of London) Yeomanry Signal Regiment",
          "71",
          "signal",
          "Bexleyheath",
          [
            "47 Squadron",
            "68 Squadron",
            "265 Squadron"
          ]
        ]
      ]
    ],
    [
      "Infantry",
      [
        [
          "52nd Lowland Volunteers, 6th Battalion, The Royal Regiment of Scotland",
          "6",
          "inf",
          "Glasgow",
          [
            "A Company",
            "B Company",
            "C Company"
          ]
        ],
        [
          "51st Highland Volunteers, 7th Battalion, The Royal Regiment of Scotland",
          "7",
          "inf",
          "Perth",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company"
          ]
        ],
        [
          "3rd Battalion, The Princess of Wales's Royal Regiment",
          "3",
          "inf",
          "Canterbury / Dover",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company"
          ]
        ],
        [
          "The London Regiment",
          "LR",
          "inf",
          "Battersea",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company"
          ]
        ],
        [
          "4th Battalion, The Duke of Lancaster's Regiment",
          "4",
          "inf",
          "Preston",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company"
          ]
        ],
        [
          "5th Battalion, The Royal Regiment of Fusiliers",
          "5",
          "inf",
          "Durham",
          [
            "C Company",
            "X Company",
            "Z Company"
          ]
        ],
        [
          "3rd Battalion, The Royal Anglian Regiment",
          "3",
          "inf",
          "Bury St Edmunds",
          [
            "A Company",
            "B Company",
            "C Company",
            "E Company"
          ]
        ],
        [
          "4th Battalion, The Yorkshire Regiment",
          "4",
          "inf",
          "York / Scarborough",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company"
          ]
        ],
        [
          "4th Battalion, The Mercian Regiment",
          "4",
          "inf",
          "Wolverhampton",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company",
            "F Company",
            "L Company"
          ]
        ],
        [
          "3rd Battalion, The Royal Welsh",
          "3",
          "inf",
          "Cardiff",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company"
          ]
        ],
        [
          "The Rangers, Royal Irish Regiment",
          "2",
          "inf",
          "Portadown / Enniskillen",
          [
            "A Company",
            "B Company",
            "C Company"
          ]
        ],
        [
          "6th Battalion, The Rifles",
          "6",
          "inf",
          "Exeter",
          [
            "A Company",
            "B Company",
            "C Company",
            "D Company"
          ]
        ],
        [
          "7th Battalion, The Rifles",
          "7",
          "inf",
          "Reading",
          [
            "A Company",
            "E Company",
            "F Company",
            "G Company"
          ]
        ],
        [
          "4th Battalion, The Parachute Regiment",
          "4",
          "airborne",
          "Pudsey",
          [
            "10 Company",
            "12 Company",
            "13 Company",
            "15 Company"
          ]
        ]
      ]
    ],
    [
      "Special Air Service",
      [
        [
          "21 (Artists) Special Air Service (Reserve)",
          "21",
          "inf",
          "London",
          [
            "A Squadron",
            "B Squadron",
            "C Squadron"
          ]
        ],
        [
          "23 Special Air Service Regiment (Reserve)",
          "23",
          "inf",
          "Birmingham",
          [
            "A Squadron",
            "B Company",
            "C Squadron"
          ]
        ]
      ]
    ],
    [
      "Army Air Corps",
      [
        [
          "6th Regiment, Army Air Corps",
          "6",
          "air",
          "Bury St Edmunds",
          [
            "677 Squadron",
            "655 Squadron"
          ]
        ]
      ]
    ],
    [
      "Royal Logistic Corps",
      [
        [
          "150th (Yorkshire) Transport Regiment",
          "150",
          "train",
          "Kingston upon Hull",
          [
            "217 Squadron",
            "218 Squadron",
            "219 Squadron"
          ]
        ],
        [
          "151st (London) Logistic Support Regiment",
          "151",
          "train",
          "Croydon",
          [
            "124 Squadron",
            "210 Squadron",
            "240 Squadron",
            "562 Squadron"
          ]
        ],
        [
          "152nd (Ulster) Transport Regiment",
          "152",
          "train",
          "Belfast",
          [
            "211 Squadron",
            "220 Squadron",
            "400 Squadron"
          ]
        ],
        [
          "155th (Wessex) Transport Regiment",
          "155",
          "train",
          "Plymouth",
          [
            "232 Squadron",
            "233 Squadron",
            "245 Squadron"
          ]
        ],
        [
          "156th (North West) Transport Regiment",
          "156",
          "train",
          "Liverpool",
          [
            "234 Squadron",
            "236 Squadron",
            "238 Squadron"
          ]
        ],
        [
          "The Welsh Transport Regiment",
          "WTR",
          "train",
          "Cardiff",
          [
            "223 Squadron",
            "224 Squadron",
            "580 Squadron"
          ]
        ],
        [
          "The Scottish Transport Regiment",
          "STR",
          "train",
          "Dunfermline",
          [
            "221 Squadron",
            "230 Squadron",
            "231 Squadron",
            "251 Squadron"
          ]
        ],
        [
          "158th (Royal Anglian) Transport Regiment",
          "158",
          "train",
          "Peterborough",
          [
            "201 Squadron",
            "202 Squadron",
            "203 Squadron"
          ]
        ],
        [
          "159th Support Regiment",
          "159",
          "train",
          "Stoke-on-Trent",
          [
            "123 Squadron",
            "126 Squadron",
            "216 Squadron",
            "237 Squadron"
          ]
        ],
        [
          "160th Transport Regiment",
          "160",
          "train",
          "Grantham",
          [
            "124 Squadron",
            "261 Squadron",
            "263 Squadron",
            "270 Squadron"
          ]
        ],
        [
          "162nd Movement Control Regiment",
          "162",
          "train",
          "Grantham",
          [
            "280 Squadron",
            "281 Squadron",
            "282 Squadron",
            "283 Squadron",
            "284 Squadron"
          ]
        ],
        [
          "165th Port and Maritime Regiment",
          "165",
          "train",
          "Grantham",
          [
            "102 Squadron",
            "265 Squadron",
            "266 Squadron"
          ]
        ],
        [
          "166th Supply Regiment",
          "166",
          "train",
          "Grantham",
          [
            "142 Squadron",
            "294 Squadron",
            "531 Squadron",
            "710 Squadron"
          ]
        ],
        [
          "168th Pioneer Regiment",
          "168",
          "train",
          "Middlesbrough",
          [
            "100 Squadron",
            "101 Squadron",
            "104 Squadron"
          ]
        ],
        [
          "Catering Support Regiment",
          "CSR",
          "train",
          "Grantham",
          [
            "111 Squadron",
            "112 Squadron",
            "113 Squadron"
          ]
        ]
      ]
    ],
    [
      "Corps of Royal Electrical and Mechanical Engineers",
      [
        [
          "101 Force Support Battalion, REME",
          "101",
          "train",
          "Wrexham",
          [
            "119 Company",
            "126 Company",
            "127 Company"
          ]
        ],
        [
          "102 Battalion, REME",
          "102",
          "train",
          "Newton Aycliffe",
          [
            "124 Company",
            "153 Company",
            "186 Company"
          ]
        ],
        [
          "103 Battalion, REME",
          "103",
          "train",
          "Crawley",
          [
            "128 Company",
            "133 Company",
            "150 Company"
          ]
        ],
        [
          "104 Force Support Battalion, REME",
          "104",
          "train",
          "Bordon",
          [
            "118 Company",
            "146 Company",
            "147 Company"
          ]
        ]
      ]
    ],
    [
      "Intelligence Corps",
      [
        [
          "3rd Military Intelligence Battalion",
          "3",
          "signal",
          "Ashford",
          [
            "31 Company",
            "32 Company",
            "33 Company",
            "34 Company"
          ]
        ],
        [
          "5th Military Intelligence Battalion",
          "5",
          "signal",
          "Coulby Newham",
          [
            "52 Company",
            "53 Company",
            "54 Company",
            "55 Company"
          ]
        ]
      ]
    ]
  ];
  window.UKArmyLate=roster;
})();
