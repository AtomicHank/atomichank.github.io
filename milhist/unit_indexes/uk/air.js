"use strict";
(()=>{
  // A register entry records a station and aircraft type. A command entry records
  // subordination. Combine them only when the same squadron is present in both.
  const raf="https://www.raf.mod.uk/our-organisation/";
  const museum="https://www.rafmuseum.org.uk/";
  const ahb="https://www.raf.mod.uk/what-we-do/our-history/air-historical-branch/";
  const web="https://www.rafweb.org/Squadrons/";
  const histories=["Air of Authority · Nos. 1–5 Squadrons",web+"Sqn001-5.htm"];
  const bombers=["Air of Authority · Nos. 611–620 Squadrons",web+"Sqn611-620.htm"];
  const germany=["RAF Germany · organisation and stations","https://en.wikipedia.org/wiki/Royal_Air_Force_Germany"];
  const service=(id,number,title,station,date,notes,sources,groups)=>({
    id,number:String(number),title,station,date,notes,sources:sources.map(s=>s.slice()),groups:groups.filter(g=>g.units.length),
    kind:id==="raf"?"airforce":"squadrons",level:"command",...(id==="raf"?{}:{parent:"raf"})
  });
  const group=(title,units)=>({title,units:units.filter(Boolean)});
  const listed=(title,short,extras={})=>({title,short:String(short),level:"list",kind:"squadrons",...extras});
  function profile(type){
    if(/Various aircraft|Wellesley/.test(type))return "";
    if(/Typhoon F|Eurofighter/.test(type))return "typhoon";
    if(/F-35/.test(type))return "lightning";
    if(/Vulcan/.test(type))return "vulcan";
    if(/Tornado/.test(type))return "tornado";
    if(/Spitfire/.test(type))return "spitfire";
    if(/Hurricane/.test(type))return "hurricane";
    if(/Lancaster|Lincoln|Blenheim|Wellington|Hampden|Whitley|Battle |Anson|Sunderland|Hudson|Halifax|Mosquito|Botha/.test(type))return "bomber";
    if(/Chinook|Puma|[Hh]elicopter/.test(type))return "helicopter";
    if(/Andover|Voyager|Globemaster|Atlas C|[Tt]ransport/.test(type))return "transport";
    if(/Meteor|Hunter|Harrier|Swift|Canberra|Phantom|Vampire|Venom|Sabre|Javelin|Jaguar|Lightning F/.test(type))return "jet";
    if(/Defiant|Beaufighter|Lysander|Tomahawk|Thunderbolt|Mustang|Hawker Typhoon|Tempest|Mohawk/.test(type))return "";
    return /[A-Z]/.test(type)?"biplane":"";
  }
  function squad(n,station,equip="",role="",name="",shape){
    const note=[equip,role].filter(Boolean).join(" · ");
    const p=shape===undefined?profile(equip):shape;
    return listed(name||"No. "+n+" Squadron",n,{station,note,equip,...(p?{profile:p}:{})});
  }
  const indexGroup=items=>group("Squadron rolls",items.map(d=>listed(d.title,d.number,{link:d.id})));
  const command=(name,rows)=>group(name,rows.map(([n,t,note])=>listed(t,n,{note:note||""})));

  function firstYears(y){
    const rfc=y<1918,groups=[],notes=[],sources=[histories];
    if(y<=1918){
      sources.push(["RAF Museum · Royal Flying Corps",museum+"our-collection/supporting-research/online-exhibitions/the-rfc/"],
        ["RAF Museum · the RFC in August 1914",museum+"blog/a-few-of-the-first-the-rfc-august-1914/"]);
      if(y<=1913){
        notes.push("The Military Wing grew from the Air Battalion, Royal Engineers. The Naval Wing developed separately.");
        groups.push(group("Military Wing",[
          squad(1,"Farnborough","","Airships"),squad(2,y===1912?"Farnborough":"Montrose","","Aeroplanes"),
          squad(3,"Larkhill","","Aeroplanes"),squad(4,"Farnborough","","Formed from a flight of No. 2 Squadron"),
          y===1913&&squad(5,"Farnborough","","Formed in July 1913")
        ]));
      }else if(y===1914){
        notes.push("Four flying squadrons crossed the Channel in August to support the British Expeditionary Force. The Aircraft Park supplied replacements and repairs.");
        groups.push(group("Expeditionary force",[
          squad(2,"France","B.E.2","Reconnaissance"),squad(3,"France","","Mixed aircraft"),
          squad(4,"France","B.E.2","Reconnaissance"),squad(5,"France","","Reconnaissance"),listed("Aircraft Park","AP")]),
          group("Home establishment",[squad(1,"United Kingdom","","Re-forming after aircraft transfers")]));
      }else{
        notes.push("These squadrons illustrate the separation of corps reconnaissance from fighter work on the Western Front.");
        if(!rfc)notes.push("The Royal Flying Corps and the Royal Naval Air Service combined to form the Royal Air Force on 1 April 1918.");
        groups.push(group("Corps reconnaissance",[
          y<1917&&squad(1,"France","","Reconnaissance"),
          squad(2,"France",y<1917?"B.E.2":"F.K.8","Reconnaissance"),
          y<1917&&squad(3,"France",y===1916?"Morane Parasol":"","Reconnaissance","",""),
          squad(4,"France",y<1917?"B.E.2":"R.E.8","Artillery observation and reconnaissance"),
          squad(5,"France","","Corps reconnaissance")
        ]));
        if(y>=1917){
          sources.push(["RAF Museum · S.E.5a",museum+"research/collections/royal-aircraft-factory-se5a/"]);
          groups.push(group("Fighter squadrons",[squad(1,"France","","Fighter duties"),squad(3,"France","Sopwith Camel"),squad(56,"France","S.E.5a")]));
        }
      }
    }else{
      notes.push("Selected squadron histories show how the peacetime force divided its work between home defence, Army co-operation and overseas stations.");
      if(y>=1925){
        sources.push(["Air Historical Branch · growth of Fighter Command",ahb+"second-world-war-campaign-narratives/air-defence-of-great-britain-vol-i-growth-of-fighter-command/#page=4"]);
        groups.push(command("Home organisation",y<1936?[["AD","Air Defence of Great Britain"]]:
          [["F","Fighter Command"],["B","Bomber Command"],["C","Coastal Command"],["T","Training Command"]]));
      }
      groups.push(group("Home squadrons and detachments",[
        y===1919&&squad(1,"United Kingdom","","Returned from France"),
        y>=1927&&squad(1,"Tangmere","","Fighter squadron"),
        squad(2,y===1919?"United Kingdom":y<1923?"Ireland":y===1923?"Farnborough":y<1938?"Manston":"United Kingdom",y>=1920&&y<1928?"Bristol F.2B":"","Army co-operation"),
        y===1919&&squad(3,"United Kingdom","","Disbanded in October"),
        y>=1922&&y<1924&&squad(3,"Leuchars","","Fleet co-operation"),
        y>=1924&&y!==1935&&squad(3,y<1936?"Upavon":"Kenley",y===1938?"Gloster Gladiator":"","Fighter squadron"),
        squad(4,y===1922?"Turkey":"United Kingdom",y<1929?"Bristol F.2B":y<1931?"Armstrong Whitworth Atlas":y<1937?"Hawker Audax":"Hawker Hector","Army co-operation")
      ]));
      groups.push(group("Overseas squadrons",[
        y>=1921&&y<=1926&&squad(1,"Iraq","","Overseas service"),
        (y===1920||y===1921)&&squad(3,"India","Sopwith Snipe"),
        y===1935&&squad(3,"Sudan","","Abyssinian crisis"),
        y===1919?squad(5,"Germany","","Occupation force"):squad(5,"India",y>=1931?"Westland Wapiti":"Bristol F.2B","North-West Frontier")
      ]));
    }
    return service("raf",rfc?"RFC":"RAF",rfc?"Royal Flying Corps":"Royal Air Force",y<1914?"Great Britain":y<=1918?"Western Front":"Home and overseas",
      y===1914?"August 1914":y===1917?"Autumn 1917":y===1918?"After April 1918":String(y),notes,sources,groups);
  }

  function mobilisation(data){
    const roll=new Map(data.mobilisation.map(([n,b,t])=>[n,squad(n,b.replace(/Ismalia/g,"Ismailia").replace("Enroute ","En route "),t.replaceAll("; ",", "))]));
    const groups=Object.entries(data.squadrons).map(([title,ns])=>group(title,ns.map(n=>{
      const u=roll.get(n);roll.delete(n);return u;
    })));
    const regions=new Map();
    for(const u of roll.values()){
      const region=/India|Ceylon/.test(u.station)?"India and Ceylon":/Singapore/.test(u.station)?"Singapore and reinforcement flights":
        /Iraq|Egypt|Aden|Palestine|Kenya|Sudan|Malta/.test(u.station)?"Mediterranean, Middle East and Africa":"United Kingdom";
      if(!regions.has(region))regions.set(region,[]);
      regions.get(region).push(u);
    }
    for(const [name,us] of regions)groups.push(group("Other squadrons · "+name,us));
    return service("raf-mob","RAF","Combat squadrons at mobilisation","Home and overseas","1 September 1939",
      ["The mobilisation list records aircraft types and stations. Where the command return gives no matching group, the remaining squadrons appear by location."],
      [["Nafziger · combat squadrons, 1 September 1939","https://www.generalstaff.org/NAF/Pt_I_1939-1940/939biaa.pdf"],
       ["George Nafziger · British Royal Air Force Command Organization, September 1939 · local collection",""]],groups);
  }

  function battle(data){
    return service("britain","FC","Fighter Command · Battle of Britain","United Kingdom","15 September 1940",
      ["Groups 10–13 controlled squadrons through sector stations. A squadron split across aerodromes appears under each location where a detachment served."],
      [["RAF Fighter Command · order of battle, 1940","https://en.wikipedia.org/wiki/RAF_Fighter_Command_order_of_battle_1940"]],
      Object.entries(data.britain).map(([name,rows])=>group("No. "+name,rows.map(([n,b,t])=>{
        const tag=n===1&&b.includes("Northolt")?" RCAF":[302,303,306].includes(n)?" (Polish)":n===310?" (Czechoslovak)":"";
        return squad(n,b.replace(" ,",","),t,[23,141,219,264,306].includes(n)?"Detachment":"","No. "+n+" Squadron"+tag);
      }))));
  }

  function wartime(y,data){
    const dates={1939:"September 1939",1941:"January 1941",1943:"March 1943",1944:"June 1944",1945:"January 1945"};
    const date=dates[y]||(y===1940?"September 1940":"1942");
    const refs=[],groups=[],children=[];
    if(y===1939)children.push(mobilisation(data));
    if(y===1940)children.push(battle(data));
    if(children.length)groups.push(indexGroup(children));
    if(data.commands[y]){
      refs.push(["George Nafziger · British Royal Air Force Command Organization, "+date+" · local collection",""]);
      for(const [title,rows] of Object.entries(data.commands[y])){
        groups.push(group(title,rows.map(t=>listed("No. "+t.replace("Tranpsort","Transport").replace("Traning","Training").replace("Pathfinder Finder","Pathfinder"),t.split(" ")[0]))));
      }
    }
    if(y>=1940){
      refs.push(histories);
      if(y===1940)refs.push(...children[0].sources);
      if(y>=1943)refs.push(bombers);
      groups.push(group("Selected operational squadrons",[
        squad(1,"United Kingdom",y<1942?"Hurricane":y<1944?"Hawker Typhoon":"Spitfire","Fighter operations"),
        squad(2,y===1945?"North-west Europe":"United Kingdom",y<=1941?"Lysander":y===1945?"Spitfire":"Mustang","Tactical reconnaissance"),
        squad(3,y===1945?"North-west Europe":"United Kingdom",y<1943?"Hurricane":y===1943?"Hawker Typhoon":"Tempest","Fighter operations"),
        squad(4,y===1945?"North-west Europe":"United Kingdom",y<=1941?"Lysander":y<1944?"Mustang":"Spitfire and Mosquito","Army co-operation and reconnaissance"),
        squad(5,"India",y===1940?"Hawker Hart":y===1941?"Hawker Audax":y<1944?"Mohawk":y===1944?"Hurricane":"Thunderbolt"),
        y>=1943&&squad(617,y===1943?"Scampton":"Woodhall Spa","Lancaster")
      ]));
    }
    const note=data.commands[y]?"The group roster follows the dated command return. Squadron examples show the aircraft used during that year.":"Selected squadron histories illustrate operational roles during the year.";
    return [service("raf","RAF","Royal Air Force","Home and overseas",date,[note],refs,groups),...children];
  }

  function germanyRoll(){
    const groups=[
      group("RAF Rheindahlen",[
        listed("No. 4 Wing, RAF Regiment",4,{note:"Rapier squadrons"}),
        listed("No. 33 Wing, RAF Regiment",33,{note:"Light armour squadrons"})])
    ];
    for(const [base,aircraft,regiment] of [
      ["Brüggen",[[9,"Tornado GR1"],[14,"Tornado GR1"],[17,"Tornado GR1"],[31,"Tornado GR1"]],[[37,"Rapier"],[51,"Light armour"]]],
      ["Gütersloh",[[3,"Harrier"],[4,"Harrier"],[18,"Chinook"],[230,"Puma HC1"]],[[63,"Rapier"]]],
      ["Laarbruch",[[2,"Tornado GR1A"],[15,"Tornado GR1"],[16,"Tornado GR1"],[20,"Tornado GR1"]],[[1,"Light armour"],[26,"Rapier"]]],
      ["Wildenrath",[[19,"Phantom FGR2"],[92,"Phantom FGR2"],[60,"Andover CC2"]],[[16,"Rapier"]]]
    ]){
      groups.push(group("RAF "+base,[...aircraft.map(([n,type])=>squad(n,base,type)),...regiment.map(([n,role])=>squad(n,base,"",role,"No. "+n+" Squadron RAF Regiment"))]));
    }
    return service("rafg","RAFG","Royal Air Force Germany","Rheindahlen · West Germany","1989",
      ["Four flying stations supported the command. The RAF Regiment provided local air defence and armoured protection. The wing entries show administrative control."],
      [germany,["Air Historical Branch · defence policy, 1988–92",ahb+"regional-studies-post-coldwar-narratives/defence-policy-and-the-raf-may1988-apr1992/#page=39"]],groups);
  }

  function directory(data){
    const roles={"n/a":"Other listed squadrons and support units","Air Refuelling,Air Transport":"Air refuelling and transport","Air Defence and Airborne Early warning":"Air defence and airborne early warning"};
    const groups=Object.entries(data.directory).map(([role,rows])=>group(roles[role]||role,rows.map(([n,title,base])=>{
      const id=n===10000?title.split(" ").slice(0,3).map(w=>w[0]).join(""):n;
      let shape="",type="";
      if(role.startsWith("Air Defence")&&[1,2,3,6,9,11,12].includes(n)){shape="typhoon";type="Typhoon"}
      if((role==="Offensive Support"&&n===617)||(role==="Operational Conversion Unit"&&n===207)){shape="lightning";type="F-35B Lightning"}
      if(role==="Support Helicopter"||role==="Operational Conversion Unit"&&n===28)shape="helicopter";
      if(["Air Transport","Air Refuelling,Air Transport"].includes(role))shape="transport";
      return squad(id,base,type,"",title,shape);
    })));
    return service("raf-directory","RAF","Squadron directory","United Kingdom and overseas","2026",
      ["The RAF lists units by role and station. Squadron numbers may repeat across flying, Regiment, police and support branches. Entries without a published role appear together."],
      [["Royal Air Force · squadron directory",raf+"squadrons/"],["Royal Air Force · No. 1 Group",raf+"groups/no-1-group/"]],groups);
  }

  function examples(y){
    const rows=[];
    const put=(n,base,type,note="")=>rows.push(squad(n,base,type,note));
    if(y<1955)put(1,"United Kingdom","Gloster Meteor",y===1947?"Instrument training":"Fighter");
    else if(y<1969)put(1,"United Kingdom","Hawker Hunter");
    else if(y<=2010)put(1,y<2001?"Wittering":"Cottesmore","Harrier",y>=2000?"Joint Force Harrier":"Ground attack");
    else if(y>=2012)put(1,y<2014?"Leuchars":"Lossiemouth","Typhoon FGR4");
    if(y<2015)put(2,y<1971?"Germany":y<1991?"Laarbruch":"Marham",
      y<1950?"Spitfire":y<1956?"Gloster Meteor":y<1961?"Supermarine Swift":y<1971?"Hawker Hunter":y<1976?"Phantom":y<1988?"Jaguar":y<1991?"Tornado GR1A":"Tornado","Reconnaissance");
    else put(2,"Lossiemouth","Typhoon FGR4");
    if(y<1957)put(3,"Germany",y<1948?"Tempest":y<1953?"Vampire":y<1956?"Sabre":"Hawker Hunter");
    else if(y>=1959&&y<1972)put(3,"Germany",y<1961?"Javelin":"Canberra");
    else if(y>=1972&&y<2006)put(3,y<1999?"Germany":"Cottesmore","Harrier");
    else if(y>=2006)put(3,"Coningsby",y<=2008?"Typhoon F2":"Typhoon FGR4");
    if(y>=1954&&y<1970)put(4,"Germany",y===1954?"Sabre":"Hawker Hunter");
    else if(y>=1970&&y<=2010)put(4,y<1977?"Wildenrath":y<1992?"Gütersloh":y<1999?"Laarbruch":"Cottesmore","Harrier");
    if(y===1946)put(5,"India","Tempest");
    else if(y>=1949&&y<=1951)put(5,"Pembrey","","Anti-aircraft co-operation");
    else if(y>=1952&&y<=1957)put(5,"Germany",y===1952?"Vampire":"Venom");
    else if(y>=1959&&y<1965)put(5,"Germany",y===1959?"Gloster Meteor":"Javelin");
    else if(y>=1965&&y<1987)put(5,"Binbrook","Lightning F6");
    else if(y>=1987&&y<2003)put(5,"Coningsby","Tornado F3");
    if(y<1952)put(617,"United Kingdom","Avro Lincoln");
    else if(y<=1955)put(617,"Binbrook","Canberra");
    else if(y>=1958&&y<=1981)put(617,"Scampton",y<1961?"Vulcan B1":"Vulcan B2");
    else if(y>=1983&&y<2014)put(617,y<1994?"Marham":"Lossiemouth",y<1994?"Tornado GR1":"Tornado");
    else if(y>=2018)put(617,"Marham","F-35B Lightning");
    return group("Selected flying squadrons",rows);
  }

  function afterWar(y,data){
    const children=[],groups=[],refs=[histories,bombers,["Royal Air Force · No. 617 Squadron",raf+"squadrons/617-squadron/"]];
    if(y===1989)children.push(germanyRoll());
    if(y===2026)children.push(directory(data));
    if(children.length)groups.push(indexGroup(children));
    if(y<2007){
      const commands=y<1968?[["F","Fighter Command"],["B","Bomber Command"]]:[["S","Strike Command"]];
      if(y<1969)commands.push(["C","Coastal Command"]);
      if(y<1972)commands.push(["T",y<1967?"Transport Command":"Air Support Command"]);
      if(y>=1977&&y<1994)commands.push(["SUP","Support Command"]);
      if(y>=1994){
        commands.push(["PT","Personnel and Training Command"]);
        if(y<2000)commands.push(["L","Logistics Command"]);
      }
      groups.push(command("Principal home commands",commands));
      refs.push(["Historic England · RAF command organisation","https://historicengland.org.uk/research/results/reports/8750/MilitaryCommandandControlOrganisationVol3RAF#page=66"],
        ["Air Historical Branch · RAF policy and organisation",ahb+"regional-studies-post-coldwar-narratives/raf-and-defence-policy-1970-1979/#page=32"]);
      if(y<1993){
        groups.push(command("British air forces in Germany",[[y<1951?"BAFO":y<1959?"2TAF":"RAFG",
          y<1951?"British Air Forces of Occupation":y<1959?"Second Tactical Air Force":"Royal Air Force Germany"]]));
        refs.push(germany);
      }
      if(y>=1993)refs.push(["House of Commons · RAF commands, 1995","https://hansard.parliament.uk/Commons/1995-05-10/debates/bcfc92d9-7218-489b-a5ae-2629770940d4/RafCommands"]);
    }else{
      const groupsOfRAF=[[1,"No. 1 Group","Combat air"],[2,"No. 2 Group","Air mobility and support"],[22,"No. 22 Group","Training"]];
      if(y>=2018)groupsOfRAF.splice(2,0,[11,"No. 11 Group","Operations"]);
      groups.push(command(y===2026?"Air and Space Command · High Wycombe":"Air Command · High Wycombe",groupsOfRAF));
      if(y===2026)refs.push(["Royal Air Force · redesignation of Air Command, 1 September 2026","https://www.raf.mod.uk/news/articles/per-ardua-ad-astra-air-command-redesignated-to-air-space-command/"]);
      refs.push(["Ministry of Defence · formation of Air Command in 2007","https://assets.publishing.service.gov.uk/media/5a8180aee5274a2e87dbdf9f/Formations__Vessels___Aircraft_2013_Edition_Revised.pdf#page=18"]);
      for(const [n,name] of groupsOfRAF)refs.push(["Royal Air Force · "+name,raf+"groups/no-"+n+"-group/"]);
    }
    if(y>=2006)refs.push(["Royal Air Force · No. 3 Squadron",raf+"squadrons/3-f-squadron/"]);
    if(y>=2012)refs.push(["Royal Air Force · No. 1 Squadron",raf+"squadrons/1-f-squadron/"]);
    groups.push(examples(y));
    const note=y<1968?"Specialist commands directed air defence, bombing, maritime operations and transport.":y<1972?"Fighter and Bomber Commands combined in 1968. Strike Command took on maritime operations in 1969 and air support in 1972.":
      y<1993?"Strike Command controlled UK front-line operations. RAF Germany maintained a separate command on the Continent.":
      y<2007?"RAF Germany ceased to be a separate command in 1993. Personnel and training functions received a separate headquarters in 1994.":
      y===2026?"In September 2026 the Royal Air Force renamed Air Command to reflect its responsibility for both air and space operations.":
      "Air Command combined Strike Command with Personnel and Training Command in 2007.";
    return [service("raf","RAF","Royal Air Force","Home and overseas",String(y),
      [note,"Squadron histories illustrate changes of station, aircraft and role during the year. The examples may span a conversion or redeployment."],refs,groups),...children];
  }

  window.UKAir=year=>{
    const y=Number(year);
    if(!Number.isInteger(y)||y<1912||y>2026)return [];
    if(y<1939)return [firstYears(y)];
    return y<=1945?wartime(y,window.UKAirData):afterWar(y,window.UKAirData);
  };
})();
