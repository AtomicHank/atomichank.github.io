"use strict";
(() => {
  const {models}=DE41Models;
  const kit=DE41Kit;
  // The October 1937 tables remained in use at mobilization. The panels
  // follow the graphical returns in Niehorster 1/II-1 pp. 20, 24, 62, 66
  // and 1/II-2 p. 20. Figures outside the platoons include the trains.
  function rifle(key,type,east=false){
    const mixed=type==="Lw", heavy=type==="b";
    const men=mixed?217:(heavy?190:165)+Number(east);
    const transport=east?"The East Prussian version uses a horse-drawn baggage train.":"A truck carries the baggage.";
    const note=mixed?
      "KStN 131 (Landwehr) · 217 men. Four rifle platoons each have three ten-man squads. A fifth platoon has four heavy machine guns. The battalion distributes its heavy weapons among four mixed companies.":
      `KStN 131${type} (${east?"O":"R"}) · ${men} men. Three rifle platoons each have three squads. The figures follow the graphic table and company total. `+
      (heavy?"Each platoon has a light mortar. Two heavy machine guns serve the company. ":"The battalion’s machine gun company provides heavy weapons. ")+transport;
    models[key]={note,draw(company,{marker,men:figures,art,g,rule,line,team,seq,uniform}){
      const h=mixed?408:612;
      const cuts=line("M750 265V1480",2.5,"#b9bdc1")+seq(mixed?2:1,i=>rule(24,258+(i+1)*h,1452));
      const cell=(i,content)=>g(i%2?770:20,258+Math.floor(i/2)*h,content);
      const label=(name,content)=>`<g data-unit="${name}">${content}</g>`;
      const riders=(count,x,y,w)=>seq(count,i=>art("cycle",x+i*(w+4),y,w));
      const staff=marker("hq",76,55,35,"HQ",company,"section")+
        figures(["officer",...uniform(mixed?12:11)],154,91,72,41)+rule(16,108,680);
      let hq;
      if(mixed){
        hq=staff+figures(uniform(21,"crew"),52,181,58,30)+
          seq(5,i=>team(16+i*138,198,123,i===4?"kitchen":"wagon",2))+rule(16,256,680)+
          figures(uniform(7,"crew"),36,344,68,31)+art("horse",253,278,85)+
          seq(3,i=>team(342+i*119,273,110,"wagon",2))+riders(7,346,338,44);
      }else{
        hq=staff+art("horse",24,120,76)+riders(4,118,132,46)+
          figures(uniform(2,"crew"),350,183,60,33)+team(422,128,151,"wagon",2)+rule(16,197,680)+
          marker("transport",69,248,32,"",company,"")+
          figures(uniform(18,"crew"),135,279,65,31)+
          seq(4,i=>team(16+i*145,298,134,i===3?"kitchen":"wagon",2))+
          riders(east?4:3,585,310,east?24:33)+rule(16,363,680)+
          marker("supply",69,416,31,"",company,"")+
          figures(uniform(east?5:4,"crew"),136,446,65,35)+
          (east?team(335,388,156,"wagon",2)+team(511,388,156,"wagon",2):art("truck",338,375,140));
        if(heavy) hq+=rule(16,463,680)+marker("mg",66,509,32,"",company,"section")+
          figures(uniform(16,"crew"),135,543,65,35)+
          art("hmg",142,548,98,54)+art("hmg",266,548,98,54)+team(409,548,149,"cart",2);
        else hq=g(0,53,hq);
      }
      const riflePlatoons=seq(mixed?4:3,i=>{
        const p=i+1;
        const height=mixed?98:heavy?125:158;
        const top=mixed?79:111;
        let content=marker("infantry",222,mixed?42:57,mixed?30:39,p,company,"platoon")+
          figures(["officer",...uniform(3)],346,mixed?69:91,mixed?59:77,56)+rule(16,top-4,680);
        content+=seq(3,j=>g(0,top+height*j,
          marker("infantry",62,height*.51,30,j+1,p,"squad")+
          figures([...uniform(mixed?7:10),...uniform(3,"crew")],138,height*.84,mixed?73:88,mixed?43:33)+
          art("mg",562,height*.33,126)));
        if(heavy)content+=rule(16,490,680)+marker("mortar",216,552,32,"",p,"section")+
          figures(["rifle","crew","crew"],307,588,74,42)+art("mortar",438,516,80);
        return cell(p,label("platoon-"+p,content));
      });
      const machineGuns=mixed?cell(5,label("platoon-5",
        marker("mg",74,43,31,5,company,"platoon")+figures(["officer",...uniform(11,"crew")],149,69,60,43)+
        rule(16,76,680)+seq(4,j=>g(0,85+j*64,marker("mg",68,30,24,j+1,5,"section")+
        figures(uniform(7,"crew"),153,58,56,41)+art("hmg",446,0,124,57)))+
        seq(4,j=>team(23+j*170,346,136,j<2?"cart":"wagon",2)))):"";
      return cuts+cell(0,label("command",hq))+riflePlatoons+machineGuns;
    }};
  }
  rifle("rifleA39","a");
  rifle("rifleB39","b");
  rifle("rifleAO39","a",true);
  rifle("rifleBO39","b",true);
  rifle("landwehr39","Lw");

  const group=(name,kit,men=0,examples=false)=>({name,kit,men,examples});
  const model=(key,note,...groups)=>{models[key]={note,groups}};
  model("labor39","Labor service personnel and a transport section illustrate construction work. The roster gives no company strength.",
    group("Construction detail",{},16),group("Transport",{truck:1,wagon:2},4));
  const platoons=(count,kit,men=0)=>Array.from({length:count},(_,i)=>group(`Platoon ${i+1}`,kit,men));
  model("frontier39","The field companies raised by the Küstrin command retained two heavy machine guns apiece. The rifle platoons and crews illustrate a possible distribution.",
    ...platoons(3,{mg:4},36),group("Heavy machine guns",{hmg:2},12));
  model("mgA39","KStN 151a · 147 men. Three platoons each have four heavy machine guns. The third platoon uses a different wagon arrangement.",
    group("Headquarters and trains",{horse:2,kitchen:1,wagon:2},36),...platoons(3,{hmg:4,wagon:4},37));
  model("mgB39","KStN 151b · 177 men. Two machine gun platoons have four heavy machine guns each. Three sections of the mortar platoon have two 81 mm mortars each.",
    group("Headquarters and trains",{horse:2,wagon:2,kitchen:1},36),...platoons(2,{hmg:4,wagon:4},37),
    group("Mortar platoon",{heavyMortar:6,cart:6,wagon:3},67));
  model("special39","KStN 1171 (special). Company headquarters has three Panzer IIIs. Three more platoons of Panzer IIIs accompany a light platoon of Panzer IIs. Figures represent tank crews.",
    group("Headquarters",{pzIII:3},15),group("Light platoon",{pzII:5},15),...platoons(3,{pzIII:5},25));
  model("truck39","A truck-borne light company with Panzer I and II tanks. The command vehicle has a fixed superstructure. The soldiers represent tank crews.",
    group("Headquarters",{cmdI:1,pzII:3},12),...platoons(3,{pzII:1,pzI:4},11),group("Light platoon",{pzII:5},15));
  model("motorIG39","The motorized regiment had eight light infantry guns on the 1939 establishment. Trucks illustrate towing vehicles.",
    ...platoons(4,{infGun:2,truck:2},8));
  model("reserve39","A company training replacements for the rifle battalions. The riflemen illustrate the platoon organization.",
    ...Array.from({length:3},(_,i)=>group("Platoon "+(i+1),{mg:3,mortar:1},30,true)),group("Machine guns",{hmg:2},12));
  model("halftrack39","The company used early Sd.Kfz. 251 carriers. This example illustrates how a truck-borne rifle company could travel in halftracks. Its exact company number and vehicle allocation are uncertain.",
    group("Headquarters",{radio:1,carrier:1},5),...Array.from({length:3},(_,i)=>group("Platoon "+(i+1),{mg:3,mortar:1,carrier:4},30,true)),group("Machine guns",{hmg:2,carrier:2},6));
  model("horseHeavy39","The heavy squadron combines four infantry guns and six medium mortars.",group("Infantry guns",{infGun:4,horse:4},12),group("Mortar platoon",{heavyMortar:6,wagon:3},18));
  model("riderSupport39","A motorized squadron with armored cars, antitank guns and pioneers.",group("Armored cars",{armoredCar:2}),group("Antitank platoon",{at:3}),group("Pioneers",{truck:2},12));
  model("lightAA39","Sixteen light antiaircraft guns shown in four platoons. Vehicles illustrate their transport.",...platoons(4,{aa:4,truck:4},12));
  model("motorRadio39","Motorized radio teams with radio vans and liaison vehicles.",group("Headquarters",{car:1,radio:1}),group("Radio platoon",{truck:3,radio:6},12));
  model("motorWire39","A telephone company with vehicle-borne cable teams.",group("Headquarters",{car:1,radio:1}),...platoons(2,{truck:4},10));
  model("bridgeSupply39","Selected equipment and stores of the engineer column.",group("Stores",{wagon:3,horse:6}),group("Equipment",{truck:2,trailer:1}));
  kit.balloon=[204,117,`<path d="M4 48Q1 21 38 12Q82 2 156 24L187 0 182 30 203 32 181 44 190 72 155 57Q76 85 30 72Q7 66 4 48M75 100H98V114H75Z"/><path d="M35 62L79 103 61 62M94 62L85 103M132 62L94 103" stroke="black" stroke-width="2.8" fill="none"/>`];
  kit.survey=[88,100,`<path d="M6 13H32V6H57V12H83V25H56V32H49V40H61V45H27V40H39V32H32V24H6ZM38 42L15 98H9L32 42ZM49 42L82 98H76L44 42ZM45 42V98H40V42Z"/>`];
  model("survey39","Survey teams established reference points for the artillery. Instruments and vehicles illustrate their role.",
    group("Survey teams",{survey:3,truck:2},9),group("Communications",{radio:2},4));
  model("flash39","Observation posts located gun flashes. Teams reported bearings to a central plotting section.",
    group("Observation posts",{survey:3},9),group("Plotting section",{truck:1,radio:2},5));
  model("sound39","Sound-ranging parties and their recording station. The vehicles illustrate the battery’s communications and equipment.",
    group("Listening posts",{radio:4},8),group("Recording section",{truck:2},6));
  model("balloon39","A tethered observation balloon with its ground party and transport.",group("Balloon section",{balloon:1},4),group("Ground party",{truck:2,trailer:1},8));
  models.border39={
    note:"KStN 53(G) · 176 men. Four platoons each have six men at headquarters and four eight-man squads. Company headquarters and the trains account for another 24 men.",
    draw(company,{marker,men:figures,art,g,rule,line,team,seq,uniform}){
      const cell=(i,html)=>g(i%2?770:20,258+Math.floor(i/2)*408,html);
      const bikes=(n,x,y,width)=>seq(n,i=>art("cycle",x+i*(width+7),y,width));
      const hq=cell(0,marker("hq",75,60,36,"HQ",company,"section")+
        figures(["officer",...uniform(8)],173,115,99,57)+rule(16,146,680)+
        bikes(7,51,193,79)+art("motorcycle",262,273,171));
      const trains=cell(1,marker("transport",80,66,36,"",company,"")+
        figures(uniform(15,"crew"),165,107,76,36)+rule(16,146,680)+
        seq(4,i=>team(18+i*170,180,148,"wagon",2))+bikes(3,214,299,85));
      const platoons=seq(4,i=>cell(i+2,
        marker("guard",66,44,28,i+1,company,"platoon")+
        figures(["officer",...uniform(5)],147,71,62,42)+bikes(5,413,31,47)+rule(16,82,680)+
        seq(4,j=>g(0,88+78*j,marker("guard",76,38,26,j+1,i+1,"squad")+
          figures([...uniform(5),...uniform(3,"crew")],153,71,68,46)+art("mg",548,19,122)))));
      return line("M750 265V1480",2.5,"#b9bdc1")+rule(24,666,1452)+rule(24,1074,1452)+hq+trains+platoons;
    }
  };
  model("regAT39","KStN 184 · Four platoons, each with three 37 mm antitank guns and one light machine gun. Transport and crews are illustrative.",
    ...platoons(4,{at:3,mg:1,truck:3},12));
  model("reconBike39","Bicycle squadron with nine light and two heavy machine guns. The figures show a representative group of riders.",
    ...platoons(3,{bike:3,mg:3},12),group("Machine guns",{hmg:2},8));
  model("recon39","The heavy squadron has three antitank guns and two light infantry guns.",
    group("Infantry guns",{infGun:2},10),group("Antitank platoon",{at:3,truck:3},12));
  model("lightHQ39","A small command group with radio vehicles for liaison between headquarters and subordinate units.",group("Command group",{car:2,motorcycle:2},7),group("Signals",{radio:2},4));
  model("rail39","Representative transport for the truck-borne tank battalion. Trucks illustrate the movement of the tanks.",group("Transport section",{truck:4,trailer:4},8));
  model("regMount39","A mounted squadron with three rifle troops. The riders illustrate cavalry organization.",...platoons(3,{horse:6,mg:3},6));
})();
