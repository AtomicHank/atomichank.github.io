"use strict";
// Higher echelons and designated mobilization formations. A district's field army
// was a contingency organization. Its units appear once, under peacetime control.
(()=>{
  const wiki=(label,path)=>[label,"https://de.wikipedia.org/wiki/"+path];
  const districts={
    3:wiki("Military District III · organization, stations and training units","Milit%C3%A4rbezirk_III"),
    5:wiki("Military District V · organization, stations and training units","Milit%C3%A4rbezirk_V")
  };
  const command=wiki("Land Forces Command · posts and direct subordinates","Kommando_Landstreitkr%C3%A4fte");
  const army=wiki("NVA Land Forces · chain of command","Landstreitkr%C3%A4fte_der_NVA");
  const locations=["NVA Forum · unit and garrison register","https://www.wikimfs.de/projekte/struktur_nva_soll1/struktur_nva_soll1_d2.htm"];
  const designations=["NVA formations · designations and transfers","https://www.nva-futt.de/besonderheiten/info/tarnnamen1.html"];
  const equipment=["P. Müller · artillery holdings, before 1 December 1988","https://rwd-mb3.de/bestand/best_stan.htm"];
  const establishment=["NVA 1.0 · regiments, battalions and company establishments, 1988","https://de.scribd.com/document/977030551/nva-10"];
  const rockets=["NVA missile troops · formation and equipment chronology","https://www.raketentruppen.de/rt/html/zeittafel.html"];
  const mobilization=["Rüdiger Wenzke · Zur militärischen Mobilmachung in der DDR (2020)","https://www.degruyterbrill.com/document/doi/10.1515/mgzs-2020-0069/html"];
  const centers=wiki("Mobilization divisions · depots, 1987 equipment and wartime structure","Mobilmachungsdivisionen_(NVA)");
  const group=(title,...units)=>({title,units:units.filter(Boolean)});
  const unit=(level,kind,code,title,station="",options={})=>({level,kind,code,title,station,...options});
  const hq=(code,title,station,note="")=>unit("hq","hq",code,title,station,{note});
  const co=(kind,code,title,station,options)=>unit("co",kind,code,title,station,options);
  const bn=(kind,code,title,station,options)=>unit("bn",kind,code,title,station,options);
  const reg=(kind,code,title,station,options)=>unit("reg",kind,code,title,station,options);
  const ord=n=>n+({1:"st",2:"nd",3:"rd"}[n%100>10&&n%100<14?0:n%10]||"th");
  function add(year,record){
    const date=year===1990?"August 1990":"December "+year;
    window.DDR.push({year,date,...record,groups:record.groups.filter(g=>g.units.length)});
  }

  function national(year){
    if(year<1972){
      add(year,{
        kind:"command",id:"land",number:"MfNV",title:"Ministry of National Defense",
        german:"Ministerium für Nationale Verteidigung",station:"Strausberg",
        notes:[
          "The ministry directed the land forces through two military districts. A separate Land Forces Command followed in December 1972.",
          year===1956?"The ministry opened on 1 March. The guard regiment inherited its duties from the Barracked People’s Police.":
            "The ministry retained the new missile brigade at Stallberg until its transfer to Military District V in 1965."
        ],
        sources:[army,["Strausberg · ministry headquarters","https://www.stadtwiki-strausberg.de/index.php?title=MfNV"],
          wiki("Guard Regiment 2 · lineage and duties","Wachregiment_%E2%80%9EHugo_Eberlein%E2%80%9C"),
          ["Ministry transport unit · regimental history","https://www.kfz-regiment2.de/geschichte/"]],
        groups:[group("Ministry troops",
          reg("security","WR-2","2nd Guard Regiment","Strausberg-Nord",{bn:2,note:year===1956?"Three additional honor companies handled ceremonial duties.":"The three honor companies transferred to the Friedrich Engels Guard Regiment in 1962."}),
          bn("transport","Kfz","Ministry Motor Transport Battalion","Strausberg",{note:"The unit became Motor Transport Regiment 2 in 1963."}))]
      });
      return;
    }
    const late=year>=1988;
    add(year,{
      kind:"command",id:"land",number:"LaSK",title:"Land Forces Command",
      german:"Kommando Landstreitkräfte",station:"Potsdam-Geltow",
      notes:[
        "On 1 December 1972 Land Forces Command took over both military districts. Its staff worked at Wildpark near Potsdam.",
        year===1990?"The command and both districts ceased to exist on 2 October 1990. The Bundeswehr took over the remaining installations the following day.":
          "The two military districts combined territorial administration with command of field formations. The links above follow peacetime control."
      ],
      sources:[command,army,...(late?[locations]:[]),...(year>=1980?[designations]:[]),
        ["Land Forces Command · founding order and directly assigned schools","https://www.vtnvagt.de/index.php/arbeit-der-regionalgruppen/18-arbeit-der-regionalgruppe-portsdam/1791-50-jahrestag-der-bildung-des-kommandos-der-landstreitkraefte-der-nationalen-volksarmee-der-ddr"],
        ["Kurt Schmidt · NVA missile training units, 1963–1990","https://www.raketentruppen.de/raz/html/geschichte.html"]],
      groups:[
        group("Command support",
          hq("Kdo LaSK","Land Forces headquarters","Potsdam-Geltow"),
          year>=1980&&bn("signal","NB-40","40th Signal Battalion",late?"Blankenfelde":""),
          late&&bn("security","WSB-40","40th Guard and Support Battalion","Potsdam-Geltow",{companies:2,note:"Two guard companies, a motor transport company and a repair and supply company supported the command."}),
          late&&co("security","MStAK-40","40th Patrol Training Company","Potsdam"),
          late&&bn("engineer","IBB-40","40th Construction Battalion","Brandenburg an der Havel"),
          year>=1980&&year<=1988&&bn("engineer","PiBB-44","44th Engineer Construction Battalion","Bitterfeld",{note:"The battalion moved to Bitterfeld in 1979 and transferred to the ministry as PiBB-52 in 1989."})),
        group("Schools and training establishments",
          hq("OHS LaSK","Land Forces Officer School","Löbau and Zittau"),
          year===1972?hq("TUS","Technical NCO School","Prora"):hq("MTS","Military Technical School","Prora"),
          year===1972&&bn("missile","RAA-15","15th Missile Training Battalion","Stallberg",{equip:"scud",companies:2,count:1,note:"Redesignated from RAA-2 on 1 December. This unit trained the brigade missile crews."}),
          year===1972&&bn("missile","RAA-25","25th Missile Training Battalion","Prora",{equip:"luna",companies:2,note:"Redesignated from RAA-12 on 1 December. The Prora school supported the battalion."}),
          year===1980&&bn("missile","RAZ-40","40th Missile Training Center","Prora",{equip:"lunam",companies:2,note:"The 15th and 25th missile training battalions merged in 1977."}),
          late&&hq("OHS AMK","Officer School for Foreign Personnel","Prora"),
          late&&hq("FJABas-40","40th Parachute Training Base","Burg"),
          late&&hq("FRAZ-40","40th Air Defense Missile Training Center","Zingst"),
          late&&hq("ATZ-40","40th Technical Training Center","Lehnin"))
      ]
    });
  }

  function district(year,n){
    const north=n===5, num=north?"V":"III", station=north?"Neubrandenburg":"Leipzig";
    const late=year>=1988, modern=year>=1980, name=year===1956?"Verwaltung":"Kommando";
    const nTitle=ord(n)+" ", artStation=north?(year===1956?"Stallberg":year<=1972?"Drögeheide":"Dabel"):"Leipzig";
    const airStation=modern?(north?"Basepohl":"Hohenmölsen"):(north?(year===1956?"Ueckermünde":"Prenzlau"):"Leipzig");
    const intro=year===1956?
      (north?"The northern district grew out of KVP Territorial Administration 12 at Pasewalk. Its staff moved to Neubrandenburg in October 1956.":
        "The southern district grew out of KVP Territorial Administration 24 in Leipzig.")+
        " The administration became a district command on 15 May 1957.":
      year<1980?"The "+(north?"northern":"southern")+" district directed its divisions and maintained the territorial recruiting system.":
        "On mobilization, the district staff would divide into the field headquarters of the "+nTitle+"Army and a territorial command. The district troops below show the peacetime organization.";
    const notes=[intro];
    if(!late)notes.push("This selection covers formations documented for the period. Later district returns list additional support units.");
    if(year===1972&&!north)notes.push("The 6th, 10th and 17th mobilization division staffs took part in the Sommer 72 command exercise.");
    if(year===1990)notes.push("The missile brigade stood down on 1 April. The August plan reassigned the divisions’ tactical missile battalions to its staff.");
    const sources=[districts[n],["Weapons Service · "+nTitle+"Air Defense Regiment","https://www.rwd-mb3.de/tla-zeittafel/hist/fr-"+n+".html"]];
    if(late)sources.push(locations,equipment,establishment);
    if(modern)sources.push(["Kanonier 54 · 2K11 batteries of FRR-5 and FRR-3","https://home.snafu.de/veith/Texte/Kanonier54.pdf#page=3"]);
    if(year===1962||year===1972)sources.push(["Air defense service · district gun regiment establishment","https://www.rwd-mb3.de/tla-zeittafel/nva/1957.html"]);
    if(year===1956&&!north)sources.push(["Leipziger Zeitung · the Möckern garrison","https://www.l-iz.de/bildung/zeitreise/2023/01/leipzigs-lange-lulatsche-2-kaserne-mockern-509282"]);
    if(north&&year>=1972)sources.push(["Weapons Service · Engineer Regiment 5","https://www.rwd-mb3.de/bestand/name.php?var=V"]);
    if(!north&&year>=1962)sources.push(["Bundeswehr · history of Gera’s engineer garrison, p. 141","https://zms.bundeswehr.de/resource/blob/5979062/9729d9194b91049d381ac9dfbec9de06/chronik-pzgrenbrig-37-1991-2021-data.pdf#page=141"]);
    if(year===1962)sources.push(districts[3]);
    if(year===1990)sources.push(rockets);
    add(year,{
      kind:"district",id:"mb"+n,number:num,parent:"land",title:"Military District "+num,
      german:name+" Militärbezirk "+num,station,sources:[...new Set(sources)],notes,
      groups:[
        group("Headquarters and communications",
          hq((year===1956?"Vw":"Kdo")+" MB "+num,"District headquarters",station),
          late&&bn("security","WSB-"+n,nTitle+"Guard and Support Battalion",station),
          year===1956&&!north&&bn("signal","NB-3","3rd Signal Battalion","Leipzig-Möckern"),
          year>=1972&&reg("signal","NR-"+n,nTitle+"Signal Regiment",north?"Neubrandenburg-Fünfeichen":"Leipzig"),
          late&&reg("signal","LBR-"+n,nTitle+"Line Construction Regiment",north?"Neubrandenburg-Fünfeichen":"Döbeln")),
        group("Artillery and antitank troops",
          (north||year>=1972)&&reg("arty","AR-"+n,nTitle+"Artillery Regiment",artStation,late?{equip:"m46",bn:3,note:"The district would expand this regiment into an artillery brigade on mobilization."}:{}),
          late&&bn("recon","IV./AR-"+n,"IV Battalion · Artillery Survey and Target Acquisition",artStation),
          late&&bn("rocket","GeWA-"+n,nTitle+"Multiple Rocket Launcher Battalion",north?"Dabel":"Eilenburg",{equip:"rm70"}),
          (late||(north&&modern))&&bn("at","PJA-"+n,nTitle+"Antitank Battalion",north?"Dabel":"Zwickau"),
          late&&bn("supply","BRTB-"+n,nTitle+"Mobile Missile Technical Base",north?"Demen":"Jena")),
        group("Air defense",
          modern?reg("sam","FRR-"+n,nTitle+"Air Defense Missile Regiment",airStation,{equip:"sa4",bn:2,companies:3,note:!north&&!late?"The regiment began converting to the 2K11 Krug in November 1979. Both battalions reached readiness in 1982.":"Each of the two battalions had three batteries with three 2K11 Krug launchers apiece."}):
            reg("aa","FR-"+n,nTitle+"Antiaircraft Artillery Regiment",airStation,{equip:"aa",companies:year===1956?2:6,bnEquip:year===1956?["37mm","85mm"]:undefined,note:year===1956?"The regiment formed from a KVP S-5 command. One sample battery represents each caliber in service.":"The district establishment called for six batteries of six 100 mm antiaircraft guns."}),
          late&&bn("supply","BFRTB-"+n,nTitle+"Mobile Air Defense Missile Technical Base",airStation),
          late&&bn("signal","FuTB-"+n,nTitle+"Radar Battalion",north?"Basepohl":"Leipzig")),
        group("Intelligence and electronic warfare",
          late&&bn("signal",year===1988?"AB-"+n:"FuFuTAB-"+n,nTitle+(year===1988?" Reconnaissance Battalion":" Signals Intelligence Battalion"),north?"Glöwen":"Rudolstadt",{note:"This unit specialized in radio interception and electronic intelligence."}),
          late&&bn("signal","BFEK-"+n,nTitle+"Electronic Warfare Battalion",north?"Goldberg":"Eilenburg")),
        group("Engineers and chemical defense",
          (year>=(north?1972:1962))&&reg("engineer","PiR-"+n,nTitle+"Engineer Regiment",north?"Pasewalk":"Gera"),
          (late||(north&&modern))&&reg("engineer","PoR-"+n,nTitle+"Pontoon Bridge Regiment",north?"Havelberg":"Dessau"),
          north&&year===1980&&bn("engineer","LÜB-5","5th Landing and Ferry Battalion","Havelberg",{note:"The battalion joined the 5th Pontoon Bridge Regiment in 1981."}),
          late&&bn("chemical","BChA-"+n,nTitle+"Chemical Defense Battalion",north?"Prenzlau":"Bad Düben"),
          late&&bn("chemical","DetAB-"+n,nTitle+"Nuclear Detection and Reconnaissance Battalion",north?"Prenzlau":"Bad Düben")),
        group("Logistics and maintenance",
          late&&bn("supply","BMS-"+n,nTitle+"Supply Battalion",north?"Pasewalk":"Leipzig"),
          late&&bn("repair","IB-"+n,nTitle+"Maintenance Battalion",north?"Relzow":"Lindhardt")),
        group("Training regiments",
          year===1962&&north&&reg("training","UABR-3","3rd NCO Training Regiment","Drögeheide"),
          year===1962&&north&&reg("training","RABR-5","5th Reserve Training Regiment","Prenzlau and Pinnow"),
          year===1962&&!north&&reg("training","UABR-7","7th NCO Training Regiment","Eilenburg and Züllsdorf")),
        group("Territorial recruiting commands",
          ...(north?[...(late?["Berlin"]:[]),"Frankfurt (Oder)","Magdeburg","Neubrandenburg","Potsdam","Rostock","Schwerin"]:
            ["Cottbus","Dresden","Erfurt","Gera","Halle (Saale)",year===1990?"Chemnitz":"Karl-Marx-Stadt","Leipzig","Suhl"])
            .map(place=>hq("WBK "+place.slice(0,3),place+" Recruiting Command",place)))
      ]
    });
  }

  function airborne(year){
    const expanded=year>=1988, first=year===1962, number=first?5:40;
    const station=expanded?"Lehnin":"Prora, Rügen";
    const line=Array.from({length:expanded?4:3},(_,i)=>co("airborne",(i+1)+". FJK",ord(i+1)+" Parachute Company",station));
    const notes=expanded?[
      "The 40th Parachute Battalion became a regiment on 1 December 1986. In peacetime its four parachute companies reported directly to the regiment.",
      "The mobilization plan called for two air assault battalions. The reserve and NCO training platoons would form the two air assault companies. A separate reconnaissance platoon reported to headquarters."
    ]:[
      first?"The 5th Motor Rifle Battalion began parachute training at Prora in 1960. It took its parachute designation in February 1962.":
        "The 5th Parachute Battalion briefly carried the number 2 before it transferred to the new Land Forces Command as Battalion 40 in 1972.",
      year===1980?"The battalion added a fourth company at the turn of 1980–81. The unit moved from Prora to Lehnin in 1981–82.":
        "Each parachute company had three platoons with two squads apiece."
    ];
    add(year,{
      id:"airborne",kind:"independent",level:expanded?"reg":"bn",branch:"airborne",number:String(number),
      title:expanded?"40th Air Assault Regiment":ord(number)+" Parachute Battalion",
      german:expanded?"Luftsturmregiment 40":"Fallschirmjägerbataillon "+number,
      station,parent:first?"mb5":"land",notes,
      sources:[["NVA parachute veterans · organization charts and unit history, pp. 5–6 and 12","https://www.nva-fallschirmjaeger.de/Broschuere.pdf#page="+(expanded?14:7)],
        wiki("Parachute battalion and air assault regiment · chronology","Luftsturmregiment_40")],
      groups:[
        group("Headquarters and parachute companies",
          co("hq","StK","Headquarters Company",station),...line),
        group("Support",
          first&&co("arty","BB","Accompanying Battery",station,{note:"The battalion disbanded this battery in the mid-1960s."}),
          expanded&&co("mortar","sK","Heavy Weapons Company",station,{note:"Two mortar platoons and one antitank platoon."}),
          expanded&&co("supply","KMS","Supply Company",station))]
    });
  }

  function missiles(year,n){
    const first=year===1962, north=n===5, last=year===1990;
    const station=north?(year>=1980?"Demen":"Stallberg"):"Tautenhain";
    const number=first?2:n;
    const sources=[rockets,wiki(ord(n)+" Missile Brigade · organization and equipment",n+"._Raketenbrigade")];
    if(north)sources.push(["5th Brigade · chronology from 1962","https://raketentruppen.de/5rbr/html/geschichte.html"]);
    if(year===1972||!north)sources.push(["III Battalion and the formation of 3rd Brigade","https://www.raketentruppen.de/3rbr/Geschichte/1968-1975/1968-1975.html"]);
    const notes=last?[
      "The brigade left operational readiness on 1 April. The NVA returned its Scud systems to the Soviet forces.",
      "On 1 August the brigade began reorganizing around the three divisional missile battalions shown here. Reunification interrupted the conversion."
    ]:[first?"The artillery title covered the NVA’s first missile brigade. The defense ministry controlled it directly until May 1965. It took the name 5th Missile Brigade in 1967.":
      year===1972?"The third battalion formed at Stallberg in 1968. It moved to Tautenhain in April 1975 to form the nucleus of the 3rd Missile Brigade.":
      north?"The brigade moved from Stallberg to Demen in 1977. Its original third battalion had left for Tautenhain in 1975.":
        "A battalion from Stallberg provided the nucleus of the brigade at Tautenhain in May 1975."];
    if(first)notes.push("At the end of 1962 each battalion had three launch batteries with one R-11M launcher each. The silhouette represents the Scud family.");
    if(north&&year===1989)notes.push("On 14 December the government decided to withdraw the 9K714 Oka from service.");
    const line=[];
    if(last){
      for(const d of north?[1,8,9]:[4,7,11]){
        const tank=d===7||d===9;
        line.push(bn("missile","RA-"+d,ord(d)+" Tactical Missile Battalion","",
          {equip:tank?"tochka":"lunam",companies:2,count:2,note:"From the "+ord(d)+(tank?" Tank":" Motor Rifle")+" Division."}));
      }
    }else{
      const late=year>=1988;
      const total=north&&(year===1972||late)?3:2;
      for(let i=0;i<total;i++){
        const roman=["I","II","III"][i];
        const equip=north&&late&&i===2?"oka":"scud";
        const note=first?"R-11M":equip==="oka"?"9K714 Oka":"9K72 Scud";
        line.push(bn("missile",roman+"/RA",roman+" Missile Battalion",station,{
          equip,note,companies:year<=1972||(!north&&late)?3:2,count:year<=1972?1:2
        }));
      }
    }
    const support=year>=1988&&!last;
    add(year,{
      id:"rbr"+n,kind:"independent",branch:"missile",level:"bde",number:String(number),
      title:first?"2nd Independent Artillery Brigade":ord(n)+" Missile Brigade",
      german:first?"Selbständige Artilleriebrigade 2":n+". Raketenbrigade",
      station,parent:first?"land":"mb"+n,notes,sources,
      groups:[
        group(last?"Divisional battalions under reassignment":"Missile battalions",...line),
        group("Brigade support",
          support&&co("hq","FüBttr","Command Battery",station),
          support&&!north&&co("signal","MBttr","Meteorological Battery",station),
          support&&co("engineer","PiK","Engineer Company",station),
          support&&co("repair","IK","Maintenance Company",station),
          support&&co("supply","KMS","Supply Company",station))
      ]
    });
  }

  function artillery(year){
    const cut=year>=1989, station=cut?"Blankenfelde":"Berlin-Johannisthal";
    add(year,{
      id:"abr40",kind:"independent",branch:"arty",level:"bde",number:"40",title:"40th Artillery Brigade",
      german:"40. Artilleriebrigade",station,parent:"land",
      notes:["The brigade formed on 1 December 1986 from Artillery Regiment 40, Rocket Launcher Battalion 40 and Command Battery 40.",
        cut?"The Berlin units joined IV Battalion in Blankenfelde at the end of 1989. Reductions placed III Battalion in reserve in stages and cut IV Battalion to two batteries.":
          "The first three battalions served in Berlin. The fourth, at Blankenfelde, operated the RM-70."],
      sources:[equipment,wiki("40th Artillery Brigade · organization and 1989 reductions","40._Artilleriebrigade")],
      groups:[
        group("Gun and rocket battalions",
          bn("arty","I/40","I Howitzer Battalion",station,{equip:"d30",companies:3}),
          bn("arty","II/40","II Howitzer Battalion",station,{equip:"d30",companies:3}),
          bn("arty","III/40","III Gun Battalion",station,{equip:"m46",companies:3,note:cut?"Transferring to reserve. The batteries illustrate its earlier establishment.":""}),
          bn("rocket","IV/40","IV Multiple Rocket Launcher Battalion","Blankenfelde",{equip:"rm70",companies:cut?2:3})),
        group("Brigade support",
          co("hq","FüBttr","Command Battery",station),
          co("recon","ABttr","Artillery Reconnaissance Battery",station),
          co("repair","IK","Maintenance Company",station),
          co("supply","KMS","Supply Company",station))
      ]
    });
  }

  function aviation(year,n){
    const station=n===5?"Basepohl":"Cottbus", prefix=ord(n)+" ";
    const notes=["The air forces handed both combat helicopter wings to the military districts in November 1984. The wings took their district numbers in December 1986.",
      "The command and reconnaissance squadron supported the district directly. It appears alongside the wing here. The flying units show a representative four-aircraft flight each."];
    if(n===5&&year>=1989)notes.push("Basepohl received the NVA’s first Mi-24P helicopters in December 1989.");
    if(year===1990)notes.push("From April the wing assigned four demilitarized Mi-8s to rescue duties.");
    add(year,{
      id:"khg"+n,kind:"independent",branch:"helicopter",level:"reg",number:String(n),title:prefix+"Combat Helicopter Wing",
      german:"Kampfhubschraubergeschwader "+n,station,parent:"mb"+n,notes,
      sources:[wiki(prefix+"Combat Helicopter Wing · transfers and aircraft","Kampfhubschraubergeschwader_"+n),
        ["Army aviation · squadrons and aircraft","https://home.snafu.de/veith/khg-"+n+".htm"],locations],
      groups:[
        group("Combat squadrons",
          co("helicopter","Mi-8","Armed Transport Helicopter Squadron",station,{equip:"mi8",note:"Mi-8TB"}),
          co("helicopter","Mi-24","Attack Helicopter Squadron",station,{equip:"mi24",note:n===5&&year>=1989?"Mi-24D and Mi-24P":"Mi-24D"})),
        group("District aviation support",
          co("helicopter","HSFA-"+n,prefix+"Command and Reconnaissance Squadron",station,{equip:"mi2",note:"Four Mi-2 light helicopters and four Mi-9 command helicopters. The diagram shows the light flight.",count:4}),
          bn("supply","FTB-"+(100+n),ord(100+n)+" Airfield Support Battalion",station),
          co("signal","NFK-"+(100+n),ord(100+n)+" Signals and Flight Control Company",station))]
    });
  }

  // Keep the active 6th of 1956 and the mobilization plan based at Haide
  // distinct. The field regiments below are contingent on mobilization.
  const plans=[
    {n:6,from:1972,school:"I",station:"Haide, Weißkeißel",depot:"KL-43 at Droben",rifles:[10,11,12],
      personnel:"1,380",reinforcements:"13,228",equipment:"The 1987 return lists 214 T-55s and 31 BMPs. Its carrier holdings fell well below establishment."},
    {n:10,from:1972,school:"IV",station:"Schneeberg",depot:"KL-23 at Hirschfeld",rifles:[13,14,15],
      personnel:"1,706",reinforcements:"12,958",equipment:"The 1987 return lists 214 T-55s. The 1988 artillery table includes both M-30 and D-30 howitzers."},
    {n:17,from:1972,school:"II",station:"Delitzsch",depot:"KL-13 at Torgau",rifles:[41,42,43],
      personnel:"1,410",reinforcements:"13,118",equipment:"The 1987 return lists 111 T-54s and 103 T-55s. The charts illustrate this mix."},
    {n:19,from:1988,station:"Burg",depot:"KL-25 at Grimme",rifles:[30,31,32],
      personnel:"2,276",reinforcements:"12,312",equipment:"The 1987 return lists 113 T-54s, 101 T-55s and 31 BMPs. The charts illustrate this mix."},
    {n:20,from:1980,school:"III",station:"Eggesin-Karpin",depot:"KL-15 at Bredenfelde",rifles:[33,34,35],
      personnel:"1,892",reinforcements:"12,645",equipment:"The 1987 return lists 181 T-55s, 33 T-72s and 31 BMPs. The charts illustrate this mix."}
  ];
  function reserve(year,plan){
    const {n,school,rifles}=plan, late=year>=1988, district=n<19?3:5;
    const station=n===17&&year===1972?"Eilenburg and Frankenberg":n===10&&!late?"Zwickau and Schneeberg":plan.station;
    const base=late?"Training Center "+n:"NCO School "+school;
    const notes=[late?
      base+" and equipment depot "+plan.depot+" provided the core of the planned division. Its 1987 staffing return listed "+plan.personnel+" personnel on hand and "+plan.reinforcements+" to join on mobilization.":
      base+" provided the cadre. The district would call up reservists to form the division. The surviving records identify the school and missile battalion. The field regiments illustrate the planned pattern."];
    if(late)notes.push(plan.equipment+" Vehicle types by battalion are examples drawn from the divisional inventory.");
    if(n===6)notes.push("This plan used the number of the former active division at Prenzlau. The active division disbanded in 1958. The rifle regiment numbers follow District III’s table.");
    if(n===19)notes.push("Center 19 already had training regiments in peacetime. The 1988 establishment identifies the three field regiments as MSR-30, MSR-31 and MSR-32.");
    if(year===1990)notes.push("The NVA canceled the 1990 reserve call-ups. These units illustrate its mobilization plan, distinct from the remaining training staff.");
    const schoolUnits=[hq(late?"AZ-"+n:"US "+school,base,station)];
    if(n===19)schoolUnits.push(
      hq("MSAR-30","30th Motor Rifle Training Regiment","Burg"),
      hq("MSAR-31","31st Motor Rifle Training Regiment","Glöwen"),
      hq("MSAR-32","32nd Motor Rifle Training Regiment","Burg"),
      hq("PAR-19","19th Tank Training Regiment","Burg"),
      hq("AAR-19","19th Artillery Training Regiment","Klietz"),
      hq("FlaAR-19","19th Antiaircraft Training Regiment","Burg"));
    else if(late)schoolUnits.push(
      co("hq","StK","Headquarters Company",station),
      co("at","PALRBttr","Antitank Guided Missile Battery",station,{equip:"atgm"}),
      co("repair","IK","Maintenance Company",station));
    const tank=year===1972?"t34":"t55";
    const gun=late&&(n===10||n===19)?"d30":"m30", mixed=late&&(n===19||n===20);
    const fieldGun=late&&(n===19||n===20)?"d30":"m30";
    const line=rifles.map((num,i)=>{
      const carrier=late?"btr60":year===1972?"btr":"btr60";
      const options={equip:carrier,tank:late&&(n===17||n===19)?"t54":tank,arty:gun,bn:3};
      if(mixed&&!i)options.bnEquip=["bmp1",carrier,carrier];
      return reg("motor",late?"MSR-"+num:"MSR "+(i+1),(late?ord(num)+" Motor Rifle Regiment":"Motor Rifle Regiment "+(i+1)),"",options);
    });
    const sources=[districts[district],centers,rockets,mobilization];
    if(late)sources.push(establishment,equipment,locations);
    add(year,{
      id:n+"reserve",kind:"reserve",number:String(n),title:ord(n)+" Motor Rifle Division · Mobilization",
      german:n+". Mot.-Schützendivision · "+(late?"Ausbildungszentrum "+n:"Unteroffiziersschule "+school),
      station,parent:"mb"+district,notes,sources,
      groups:[
        group("Peacetime cadre",...schoolUnits),
        group("Planned maneuver regiments",...line,
          reg("tank",late?"PR-"+n:"PR",late?ord(n)+" Tank Regiment":"Tank Regiment","",
            {equip:tank,bn:3,bnEquip:n===20&&late?["t72","t55","t55"]:undefined})),
        group("Planned artillery and air defense",
          reg("arty",late?"AR-"+n:"AR",late?ord(n)+" Artillery Regiment":"Artillery Regiment","",
            {equip:fieldGun,bn:3,bnEquip:late?[fieldGun,fieldGun,"d20"]:[fieldGun,fieldGun,fieldGun]}),
          bn("missile","RA-"+n,ord(n)+" Tactical Missile Battalion",n===19?"Klietz":"",{equip:late||n===20?"lunam":"luna",companies:2,count:2}),
          late&&bn("rocket","GeWA-"+n,ord(n)+" Multiple Rocket Launcher Battalion","",{equip:n===19||n===10?"rm70":"bm21"}),
          late&&bn("at","PJA-"+n,ord(n)+" Antitank Battalion"),
          late&&reg("aa","FR-"+n,ord(n)+" Antiaircraft Artillery Regiment","",{equip:"aa",companies:6,note:"Six batteries of six 57 mm S-60 guns each."})),
        group("Planned divisional support",
          late&&bn("recon","AB-"+n,ord(n)+" Reconnaissance Battalion"),
          late&&bn("engineer","PiB-"+n,ord(n)+" Engineer Battalion"),
          late&&bn("signal","NB-"+n,ord(n)+" Signal Battalion"),
          late&&bn("chemical","BChA-"+n,ord(n)+" Chemical Defense Battalion"),
          late&&bn("supply","BMS-"+n,ord(n)+" Supply Battalion"),
          late&&bn("repair","IB-"+n,ord(n)+" Maintenance Battalion"),
          late&&bn("med","SanB-"+n,ord(n)+" Medical Battalion"),
          late&&reg("training","ER-"+n,ord(n)+" Replacement Regiment","",{bn:3,note:"Each battalion had three replacement companies."}),
          late&&co("training","EK Offz","Officer Replacement Company"))
      ]
    });
  }

  for(const year of [1956,1962,1972,1980,1988,1989,1990]){
    national(year);
    district(year,3);
    district(year,5);
    if(year>=1962){
      airborne(year);
      missiles(year,5);
    }
    if(year>=1980)missiles(year,3);
    if(year>=1988){
      artillery(year);
      aviation(year,3);
      aviation(year,5);
    }
    for(const plan of plans)if(year>=plan.from)reserve(year,plan);
  }
})();
