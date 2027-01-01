"use strict";
// Infantry establishments in the Nafziger collection. The division tables
// give weapons per company. Except for KStN 131 V, crews illustrate roles.
(() => {
  const {models:m}=DE41Models;
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const repeat=(n,name,...args)=>Array.from({length:n},(_,i)=>group(name+" "+(i+1),...args));
  const model=(key,note,...groups)=>m[key]={note,groups};
  DE41Kit.panzerschreck44=[210,49,'<path d="M2 11H28V9H40V11H141V2H145V11H160V4L168 2V38H160V23H136L130 45H120L124 23H98V29H76V23H3ZM166 11H204V9H209V25H204V23H166Z"/>'];
  DE41Kit.pak40_44=[280,100,'<path d="M2 93L101 60 107 36 92 25V20H138L135 8H152L160 23H250V20H275V32H250V29H161L157 64H118L19 96H1ZM87 26H120V34H87Z"/><circle cx="131" cy="72" r="27"/><circle cx="104" cy="75" r="22"/>'];
  DE41Kit.stg44=[189,61,'<path d="M2 19L27 14 43 17 52 16 52 11H92V5H100V10H127V13H159V2H165V13H184V19H164V24H102Q103 38 114 52L100 60Q88 45 85 27H73L69 32H64L56 48H47L52 28H41L31 23 2 34Z"/>'];
  // Battery labels follow the equipment returns for the Normandy coast.
  // A common gun outline identifies the class of weapon and its crew.
  const batteries={
    mountain105:["105 mm GebH 40","gun"],pak88:["88 mm PaK","flak88"],lefh:["105 mm leFH 16","gun"],sfh:["150 mm sFH 18","heavyGun"],
    czech100:["100 mm leFH 14/19(t)","gun"],czech150:["150 mm sFH 14(t)","heavyGun"],french105:["105 mm K 331(f)","gun"],
    french155:["155 mm sFH 414(f)","heavyGun"],soviet76:["76.2 mm FK 288(r)","gun"],soviet122:["122 mm FH 396(r)","gun"],
    soviet152:["152 mm K 390(r)","heavyGun"],soviet76b:["76.2 mm FK 39(r)","gun"]
  };
  for(const [id,[name,gun]] of Object.entries(batteries)){
    const key="neptune_"+id;
    model(key,"Four "+name+" pieces. The silhouettes represent the gun class. Crews and transport illustrate the battery organization.",
      group("Battery headquarters",{radio:1},6),...repeat(2,"Gun platoon",{[gun]:2},14),
      group("Ammunition",id==="mountain105"?{pack:4}:{wagon:2},6));
    m[key].piece=name;
  }
  model("cotentinSP","Nine self-propelled antitank guns. The return leaves the chassis uncertain.",
    ...repeat(3,"Self-propelled platoon",{spPak42:3},12));
  model("caenAT","The second company had nine fixed 75 mm guns and two fixed 88 mm guns.",
    ...repeat(3,"75 mm positions",{pak40_44:3},18),group("88 mm positions",{flak88:2},14));
  model("caenAA","Twelve fixed 20 mm guns and six captured French 75 mm guns. The groups illustrate the allocation.",
    ...repeat(3,"20 mm group",{aa:4},16),group("75 mm group",{gun:6},36));
  model("cotentinAA","Twelve self-propelled 20 mm guns on half-tracks. The silhouette represents the vehicle class.",
    ...repeat(3,"Light flak platoon",{carrierAA44:4},20));
  model("grenadier44","The May establishment assigns thirteen light and two heavy machine guns and two 81 mm mortars. Platoon allocations and personnel illustrate one distribution.",
    group("HQ and supporting weapons",{mg:1,hmg:2,heavyMortar:2},21),...repeat(3,"Rifle platoon",{mg:4},33,true));
  model("heavy44","The 4th and 8th companies support the rifle platoons with six heavy machine guns, three light machine guns, six 81 mm mortars and four 120 mm mortars.",
    ...repeat(2,"Machine gun platoon",{hmg:3,mg:1},18),group("81 mm mortars",{heavyMortar:6,mg:1},30),group("120 mm mortars",{mortar120:4},24));
  model("fusilier44","This example shows thirteen light and two heavy machine guns in a foot company of the divisional Füsilier battalion.",
    group("Company headquarters",{mg:1,hmg:2},13),...repeat(3,"Füsilier platoon",{mg:4},33,true));
  model("cycle44","The bicycle company had sixteen light machine guns and two 81 mm mortars. Bicycles illustrate mobility.",
    group("Supporting weapons",{mg:4,heavyMortar:2},12),...repeat(3,"Bicycle platoon",{bike:4,mg:4},33,true));
  model("at44","The regimental 14th company combines three 75 mm guns and 36 Panzerschreck launchers. The chart groups the launchers in sections for readability.",
    group("Company headquarters",{mg:1},6),group("Antitank gun platoon",{pak40_44:3,mg:3},18),
    ...repeat(2,"Launcher section",{panzerschreck44:18,mg:1},18));
  model("wave24AT","The mixed regimental company illustrates the 24th wave allowance of four 75 mm guns and 36 launchers.",
    group("Antitank gun platoon",{pak40_44:4},24),...repeat(3,"Launcher section",{panzerschreck44:12,mg:2},16));
  model("wave24Heavy","The 24th wave heavy company has twelve heavy and three light machine guns and six 81 mm mortars.",
    ...repeat(3,"Machine gun platoon",{hmg:4,mg:1},24),group("81 mm mortars",{heavyMortar:6},30));
  model("barrier44","The August table shows nine light and four heavy machine guns and one submachine gun platoon.",
    group("Heavy machine guns",{hmg:4},20),group("Submachine gun platoon",{mg:3},30,true),...repeat(2,"Rifle platoon",{mg:3},30,true));
  model("barrierHeavy44","The August heavy company had four heavy mortars, six medium mortars, a light machine gun and eighteen launchers.",
    group("Company headquarters",{mg:1},5),group("81 mm mortars",{heavyMortar:6},30),group("120 mm mortars",{mortar120:4},24),group("Antitank teams",{panzerschreck44:18},24));
  model("barrierGuns44","The August regimental gun company had twelve light infantry guns and six light machine guns.",
    ...repeat(3,"Gun platoon",{infGun:4,mg:2},24));
  // Both versions of KStN 131 V total 119. The November return places
  // three rifle grenadiers in each platoon troop and eight men in a squad.
  function volks(nov){
    return {note:(nov?"KStN 131 V, 1 November. Each platoon has a nine-man headquarters and three eight-man squads. The first two platoons use assault rifles.":"KStN 131 V, 1 September. Each platoon has six men outside its three nine-man squads. The first two platoons use automatic weapons.")+
      " Company headquarters has 20 men. Each platoon has 33, for a total of 119. Weapon symbols include the reserve light machine guns.",
      draw(no,{marker,men,art,g,rule,line,seq,uniform,team}){
        const caption=(x,y,label)=>'<text x="'+x+'" y="'+y+'" fill="#fff" font-size="34" font-weight="700">'+label+'</text>';
        const staff=marker("hq",89,70,47,"HQ",no,"section")+caption(199,80,"Company headquarters")+rule(20,134,682)+
          men(["officer",...uniform(5,"leader"),...uniform(4)],68,266,102,64)+men(uniform(10),68,392,102,64)+
          seq(5,i=>art("cycle",41+i*79,461,73))+team(448,438,242,"cart",1);
        function platoon(n){
          const assault=n!==3;
          const mgCount=assault?(nov?2:1):1;
          const head=marker("infantry",88,64,47,n,no,"platoon")+caption(188,78,(assault?"Assault":"Rifle")+" platoon "+n)+
            men([n===1?"officer":"leader",...uniform(nov?8:5)],65,222,89,50)+
            (assault&&nov?art("stg44",516,150,166):"")+rule(20,244,682);
          const squads=seq(3,j=>g(0,251+112*j,marker("infantry",81,48,34,j+1,n,"squad")+
            men(["leader",...uniform(nov?7:8)],175,93,88,42)+
            (assault&&j<2?"":seq(mgCount,i=>art("mg",539,mgCount===1?27:3+i*47,140)))));
          const reserve=assault?(nov?1:2):0;
          return head+squads+seq(reserve,i=>art("mg",518,nov?12:111+i*54,142));
        }
        return line("M750 268V1477M26 870H1474",2.5,"#b9bdc1")+g(20,254,staff)+g(770,254,platoon(1))+
          g(20,876,platoon(2))+g(770,876,platoon(3));
      }};
  }
  m.volks44=volks(true);
  m.volksSept44=volks(false);
  model("volksHeavy44","The heavy company combines eight heavy machine guns, one light machine gun, four light infantry guns and six medium mortars.",
    ...repeat(2,"Machine gun platoon",{hmg:4},24),group("Infantry guns",{infGun:4,mg:1},24),group("81 mm mortars",{heavyMortar:6},30));
  model("volksGuns44","The 13th company had four 75 mm infantry guns and eight 120 mm mortars. These panels divide its two platoons into sections.",
    ...repeat(2,"Gun section",{infGun:2},14),...repeat(2,"Mortar section",{mortar120:4,mg:2},24),group("Company command",{mg:1},5));
  model("volksAT44","The tank destroyer company had 54 Panzerschreck launchers and four light machine guns. The three groups illustrate the distribution.",
    group("Company headquarters",{mg:1},6),...repeat(3,"Antitank platoon",{panzerschreck44:18,mg:1},30));
  model("volksFus44","The independent Füsilier company combines two assault platoons with rifle and support elements.",
    ...repeat(2,"Assault platoon",{stg44:2,mg:3},33,true),group("Rifle platoon",{mg:2},33,true),group("Support weapons",{hmg:2,heavyMortar:2,infGun:2},24));
  model("cyclePioneer44","A bicycle pioneer company with nine light and two heavy machine guns and two medium mortars. Bicycles show the mode of travel.",
    group("Company support",{heavyMortar:2,hmg:2},14),...repeat(3,"Pioneer platoon",{mg:3,bike:5},27,true));
  model("atGun44","A nine-gun towed antitank company. Tractors illustrate transport.",
    ...repeat(3,"Antitank platoon",{pak40_44:3,mg:3,tractor:3},18));
  model("atBattery44","Six antitank guns form the third battery of a light battalion in the August organization.",
    ...repeat(2,"Gun platoon",{pak40_44:3,mg:1},18));
  model("flak44","The motor-towed company has nine medium antiaircraft guns and four light machine guns.",
    group("Headquarters",{mg:1},6),...repeat(3,"37 mm platoon",{aa:3,mg:1},18));
  for(const [key,gun,size] of [["volks75","infGun",75],["volks105","gun",105],["volks150","heavyGun",150]]){
    model(key,"Six "+size+" mm pieces per battery. The teams and crews illustrate the firing sections.",
      group("Battery headquarters",{radio:1,mg:1},8),...repeat(3,"Gun platoon",{[gun]:2,mg:1,horse:4},16));
  }
})();
