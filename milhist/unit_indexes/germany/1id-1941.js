"use strict";
(() => {
  const {icon, diagram, definitions} = window.DE41Art;
  const {models, sources} = window.DE41Models;
  const {ordinal,three,section,row,column,diagramFor}=window.DEUnits;
  const roster=document.getElementById("roster");
  function infantry(reg) {
    const title=ordinal(reg)+" Infantry Regiment";
    const own=diagramFor(title,reg);
    const battalions=three((bn,roman)=>{
      const parent=ordinal(bn)+" Bn · "+title;
      const co=diagramFor(parent,roman+"/"+reg);
      const base=(bn-1)*4;
      return column(ordinal(bn)+" Battalion",roman+"./Infanterie-Regiment "+reg,"infantry",roman,reg,
        co("battalionHQ","Battalion HQ","HQ","hq","")+
        three(i=>co("inf",ordinal(base+i)+" Rifle Company",base+i,"infantry"))+
        co("mg",ordinal(base+4)+" Machine Gun Company",base+4,"mg"));
    });
    return section("ir"+reg,title,"Infanterie-Regiment "+reg,
      `<div class="columns">${battalions}</div>`+
      row("Regimental headquarters and troops",
        own("staff","Regimental HQ","HQ","hq","")+
        own("infGun","13th Infantry Gun Company",13,"arty")+
        own("regAT","14th Antitank Company",14,"at")+
        own("cavalry","Mounted Platoon","","recon","platoon")+
        own("signals","Signal Platoon","","signals","platoon")+
        own("regEngineer","Pioneer Platoon","","engineer","platoon")+
        own("band","Regimental Band","","band","")),
      icon(title,"infantry",reg,1,3));
  }

  function artillery() {
    const staff=diagramFor("1st Artillery Regiment",1);
    function battalion(bn,roman,reg) {
      const heavy=reg===37;
      const co=diagramFor(ordinal(bn)+" Bn · "+ordinal(reg)+" Artillery Regiment",roman+"/"+reg);
      return column(ordinal(bn)+" Battalion"+(heavy?" · Attached":""),
        roman+"./Artillerie-Regiment "+reg,"arty",roman,reg,
        co("staffBattery","Battalion HQ","HQ","hq","")+
        three(i=>{
          const n=(bn-1)*3+i;
          return co(heavy?"heavyBattery":"lightBattery",ordinal(n)+" Battery · "+(heavy?"150":"105")+" mm",n,"arty");
        }));
    }
    return section("artillery","1st Artillery Regiment","Artillerie-Regiment 1 · 36 light and 9 heavy howitzers",
      `<div class="columns">${three((bn,r)=>battalion(bn,r,1))}</div>
      <div class="columns">${battalion(1,"I",37)}
        <section class="column"><h3>Regimental troops</h3>${staff("artyHQ","Regimental HQ","HQ","hq","")}</section>
        <p class="annotation">I Battalion of the 37th Artillery Regiment served as the heavy battalion. It retained its parent regiment’s battery numbers.</p>
      </div>`,icon("1st Artillery Regiment","arty",1,1,3));
  }

  function support() {
    const recon=diagramFor("Reconnaissance Battalion 1",1);
    const at=diagramFor("Antitank Battalion 1",1);
    const pion=diagramFor("Pioneer Battalion 1",1);
    const sig=diagramFor("Signal Battalion 1",1);
    const repl=diagramFor("Field Replacement Battalion 1",1);
    const hq=co=>co(co===recon||co===at?"signalHQ":"unitHQ","Battalion HQ","HQ","hq","");
    return section("support","Combat support and replacements","Divisional battalions",
      `<div class="columns">`+
      column("Reconnaissance Battalion 1","Aufklärungs-Abteilung 1","recon",1,1,
        hq(recon)+recon("reconHorse","1st Mounted Squadron",1,"recon")+
        recon("reconCycle","2nd Bicycle Squadron",2,"recon")+
        recon("reconHeavy","3rd Heavy Company",3,"recon"))+
      column("Antitank Battalion 1","Panzerjäger-Abteilung 1","at",1,1,
        hq(at)+three(i=>at("at",ordinal(i)+" Antitank Company",i,"at")))+
      column("Pioneer Battalion 1","Pionier-Bataillon 1","engineer",1,1,
        hq(pion)+three(i=>pion(i===3?"engineerMotor":"engineer",ordinal(i)+(i===3?" Motorized Pioneer Company":" Pioneer Company"),i,"engineer"))+
        pion("engineerTrain","Light Engineer Column","","transport","")+
        pion("engineerBand","Battalion Band","","band",""))+
      column("Signal Battalion 1","Nachrichten-Abteilung 1","signals",1,1,
        hq(sig)+sig("wire","1st Telephone Company",1,"signals")+
        sig("radio","2nd Radio Company",2,"signals")+sig("signalTrain","Light Signal Column","","transport",""))+
      column("Field Replacement Battalion 1","Feldersatz-Bataillon 1","infantry",1,1,
        hq(repl)+three(i=>repl("replacement",ordinal(i)+" Replacement Company",i,"infantry")))+
      `</div>`);
  }

  function command() {
    const co=diagramFor("1st Infantry Division",1);
    return section("command","Division headquarters","Divisionsstab · 1. Infanterie-Division",
      `<div class="tiles">`+
      co("hq","Division HQ","HQ","hq","")+co("mapping","Mapping Detachment 1",1,"support","")+
      co("police","Military Police Platoon 1",1,"police","platoon")+co("post","Field Post Office 1",1,"post","")+`</div>`);
  }
  function services() {
    const col=diagramFor("Division Supply Troops 1",1);
    const co=diagramFor("1st Infantry Division",1);
    return section("services","Supply and services","Divisional trains, workshops and medical units",
      row("Transport columns",
        col("unitHQ","Supply Headquarters","HQ","hq","")+
        three(i=>col("transport",ordinal(i)+" Motor Transport Column",i,"transport",""))+
        three(i=>col("horseTransport",ordinal(i+3)+" Horse Transport Column",i+3,"transport",""))+
        three(i=>col("lightColumn",ordinal(i+6)+" Light Horse Column",i+6,"transport",""))+
        col("fuel","10th Fuel Column",10,"transport",""))+
      row("Supply, administration and maintenance",
        col("supply","Supply Company 1",1,"supply")+
        col("maintenance","Maintenance Company 1",1,"maintenance")+
        co("admin","Commissary Office 1",1,"support","")+
        co("bakery","Bakery Company 1",1,"supply")+
        co("butcher","Butchery Company 1",1,"supply"))+
      row("Medical and veterinary units",
        co("medical","1st Medical Company",1,"medical")+
        co("medicalMotor","2nd Motorized Medical Company",2,"medical")+
        co("ambulance","Ambulance Platoon 1",1,"medical","platoon")+
        co("hospital","Field Hospital 1",1,"medical","")+
        co("vet","Veterinary Company 1",1,"vet")));
  }

  roster.innerHTML=definitions+[1,22,43].map(infantry).join("")+artillery()+support()+command()+services();
  document.getElementById("references").insertAdjacentHTML("beforeend",
    sources.map(([label,url])=>`<li><a href="${url}">${label}</a></li>`).join(""));
})();
