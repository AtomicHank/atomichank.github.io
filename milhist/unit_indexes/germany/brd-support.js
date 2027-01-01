"use strict";
// Die Bundeswehr 1989, field and territorial volumes. Each row begins at
// company 2. The common renderer supplies headquarters. Structure IV uses
// this baseline for the adjacent snapshots when the same unit is present.
// https://www.panzerbataillone-augustdorf.de/app/download/5784505335/Die%2BBundeswehr%2B1989.pdf
// https://www.microarmormayhem.com/BW_territorials.pdf
(()=>{
  const index=window.BRDIndex;
  if(!index)return;
  const roles={
    Ma:["repair","Maintenance Company"],
    Su:["supply","Supply Company"],
    StSu:["supply","Staff Support Company"],
    MiNBDe:["chemical","Ministry NBC Defense Company"],
    InNBDe:["chemical","Installation NBC Defense Company"],
    HeNBDe:["chemical","Headquarters NBC Defense Company"],
    FiRe:["training","Field Replacement Company"],
    SiOp:["signal","Signal Operations Company"],
    Ra:["signal","Radio Company"],
    SiLi:["signal","Signal Links Company"],
    HeSiLi:["signal","Heavy Signal Links Company"],
    SiIn:["signal","Signals Intelligence Company"],
    Te:["signal","Telephone Company"],
    Te13:["signal","Teletype Company"],
    InAn:["signal","Intelligence Analysis Company"],
    AiReSq:["repair","Aircraft Repair Squadron"],
    SpWeSu:["supply","Special Weapons Supply Company"],
    En:["engineer","Engineer Company"],
    EnTr:["engineer","Engineer Training Company"],
    BrEq:["engineer","Bridge and Equipment Company"],
    AmEn:["engineer","Amphibious Engineer Company"],
    EnEq:["engineer","Engineer Equipment Company"],
    FlBr:["engineer","Floating Bridge Company"],
    FlBr23:["engineer","Floating Bridge Company"],
    NBRe:["chemical","NBC Reconnaissance Company"],
    NBDe:["chemical","NBC Defense Company"],
    Me:["med","Medical Company"],
    MeFiRe:["training","Medical Field Replacement Company"],
    BaTr:["training","Basic Training Company"],
    Am:["med","Ambulance Company"],
    MeSu:["med","Medical Supply Company"],
    BuSu:["supply","Bulk Supply Company"],
    BuSuTr:["supply","Bulk Supply and Training Company"],
    MaSu:["supply","Materiel Supply Company"],
    TrTr:["transport","Transport Training Company"],
    Tr:["transport","Transport Company"],
    AvFuTr:["transport","Aviation Fuel Transport Company"],
    WaTr:["transport","Water Transport Company"],
    EqHa:["supply","Equipment Handling Company"],
    PAMa:["repair","PARS/REMUS Maintenance Company"],
    ElEqRe:["repair","Electronic Equipment Repair Company"],
    SiDrRe:["repair","Signal and Drone Repair Company"],
    SiEqRe:["repair","Signal Equipment Repair Company"],
    VeEqRe:["repair","Vehicle and Equipment Repair Company"],
    HeEqEv:["transport","Heavy Equipment Evacuation Company"],
    WiRaRe:["signal","Wire and Radio Relay Company"],
    SuU:["supply","Supply (UE) Company"],
    ElRe:["repair","Electronics Repair Company"],
    MeDe:["med","Medical Demonstration Company"],
    BuSuDe:["supply","Bulk Supply Demonstration Company"],
    BrFiRe:["training","Brigade Field Replacement Company"],
    JFiRe:["training","Jäger Field Replacement Company"],
    JArRe:["training","Jäger and Artillery Replacement Company"],
    ArArRe:["training","Armor and Artillery Replacement Company"],
    AiWiRaRe:["signal","Airborne Wire and Radio Relay Company"],
    AiRa:["signal","Airborne Radio Company"],
    EnFiRe:["training","Engineer Field Replacement Company"],
    EnBrRe:["training","Engineer and Bridge Replacement Company"],
    BrAmRe:["training","Bridge and Amphibious Replacement Company"],
    BrEq59:["engineer","Bridge Equipment Company"],
    PiOp:["engineer","Pipeline Operations Company"],
    PiDaCo:["engineer","Pipeline Damage Control Company"],
    TeTe:["signal","Telephone and Teletype Company"],
    TeRaTe:["signal","Teletype and Radio Teletype Company"],
    TeRaRe:["signal","Telephone and Radio Relay Company"],
    CaCo:["med","Casualty Collection Company"],
    FuTr:["transport","Fuel Transport Company"],
    CaHa:["supply","Cargo Handling Company"],
    FuTr68:["supply","Fuel Transfer Company"],
    Re:["training","Replacement Company"],
    ReBrigEinh:["training","Replacement Company","Replacements for brigade troops."],
    RePzArt:["training","Replacement Company","Replacements for armored artillery."],
    RePzGren:["training","Replacement Company","Replacements for mechanized infantry."],
    TeOp:["signal","Telephone Operations Company"],
    RaReTr:["signal","Radio Relay and Transmission Company"],
    PiEn:["engineer","Pipeline Engineer Company"],
    CaHaTr:["supply","Cargo Handling and Training Company"],
    AmSu:["supply","Ammunition Supply Company"],
    FuSu:["supply","Fuel Supply Company"],
    HoNaNBDe:["chemical","Host Nation NBC Defense Company"],
    ReArt:["training","Replacement Company","Replacements for artillery."],
    ReFmPi:["training","Replacement Company","Replacements for signals and engineers."],
    ReFlaSichDst:["training","Replacement Company","Replacements for air defense and security."],
    ReInstNsch:["training","Replacement Company","Replacements for maintenance and supply."],
    ReSanSpezPers:["training","Replacement Company","Replacements for medical services and specialist personnel."],
    ReWBKTrspABCAbw:["training","Replacement Company","Replacements for military area troops, transport, and NBC defense."],
    ReHSchKpVfgTrKdo:["training","Replacement Company","Replacements for home defense companies and task force headquarters."],
    ReSan:["training","Replacement Company","Replacements for medical services."],
    ReHflgPiSpezNschSw:["training","Replacement Company","Replacements for army aviation, specialist engineers, and special weapons supply."],
    ReSichDstSwPi:["training","Replacement Company","Replacements for special weapons security and engineers."],
    ReFla:["training","Replacement Company","Replacements for air defense."],
    RePiFm:["training","Replacement Company","Replacements for engineers and signals."],
    ReArtFla:["training","Replacement Company","Replacements for artillery and air defense."],
    ReHSchBrig:["training","Replacement Company","Replacements for home defense brigades."],
    ReJg:["training","Replacement Company","Replacements for Jäger."],
    ReJgPzArt:["training","Replacement Company","Replacements for Jäger, armor, and artillery."],
    ReHSchBrigHSchRgtSichZg:["training","Replacement Company","Replacements for home defense brigades, home defense regiments, and security platoons."],
    ReHSchRgt:["training","Replacement Company","Replacements for home defense regiments."],
    ReWBKHSchBrig:["training","Replacement Company","Replacements for military area troops and home defense brigades."],
    ReDivEinhPzAufkl:["training","Replacement Company","Replacements for division troops and armored reconnaissance."],
    RePzPzGren:["training","Replacement Company","Replacements for armor and mechanized infantry."],
    ReLeop2:["training","Replacement Company","Replacements for Leopard 2 crews."],
    ReJgArt:["training","Replacement Company","Replacements for Jäger and artillery."],
    ReDivEinh:["training","Replacement Company","Replacements for division troops."],
    ReBrigEinhPzArt:["training","Replacement Company","Replacements for brigade troops and armored artillery."],
    ReJgPzArt105:["training","Replacement Company","Replacements for Jäger and armored artillery."],
    ReHSchBrigPSV:["training","Replacement Company","Replacements for home defense brigades and psychological defense."],
    ReWBKHschBrig:["training","Replacement Company","Replacements for military area troops and home defense brigades."],
    ReHSchBrigHSchKp:["training","Replacement Company","Replacements for home defense brigades and home defense companies."],
    ReHSchKpHSchRgt:["training","Replacement Company","Replacements for home defense companies and home defense regiments."],
    ReFmTrspABCAbw:["training","Replacement Company","Replacements for signals, transport, and NBC defense."],
    ReFjg:["training","Replacement Company","Replacements for military police."],
    ReTerrKdoEinhFjgSichDst:["training","Replacement Company","Replacements for territorial command troops, military police, and security."],
    RePi:["training","Replacement Company","Replacements for engineers."],
    ReFm:["training","Replacement Company","Replacements for signals."],
    ReWBKHSchRgtSichZg:["training","Replacement Company","Replacements for military area troops, home defense regiments, and security platoons."],
    RePiSchwBrPi:["training","Replacement Company","Replacements for engineers and floating bridge engineers."],
    RePplPi:["training","Replacement Company","Replacements for pipeline engineers."],
    ReHSchRgtHSchKp:["training","Replacement Company","Replacements for home defense regiments and home defense companies."],
    ReAmphPiSchwBrPi:["training","Replacement Company","Replacements for amphibious engineers and floating bridge engineers."],
    ReSchwBrPiSpezPers:["training","Replacement Company","Replacements for floating bridge engineers and specialist personnel."],
    ReVersKdo:["training","Replacement Company","Replacements for service support commands."],
    ReVersKdoHSchKp:["training","Replacement Company","Replacements for service support commands and home defense companies."],
    ReStabFeSpFjgInst:["training","Replacement Company","Replacements for headquarters, long-range reconnaissance, military police, and maintenance."],
    ReInst:["training","Replacement Company","Replacements for maintenance."],
    ReNschTrsp:["training","Replacement Company","Replacements for supply and transport."],
    ReNschFlaFschjg:["training","Replacement Company","Replacements for supply, air defense, and paratroops."],
    RePzGrenPz:["training","Replacement Company","Replacements for mechanized infantry and armor."],
    ReLeop12:["training","Replacement Company","Replacements for Leopard 1 crews and Leopard 2 crews."],
    ReArtHFlgABCAbw:["training","Replacement Company","Replacements for artillery, army aviation, and NBC defense."],
    ReHFlg:["training","Replacement Company","Replacements for army aviation."],
    ReFschjg:["training","Replacement Company","Replacements for paratroops."],
    ReFmFN:["training","Replacement Company","Replacements for signals and field intelligence."],
    ReArtSichDstSw:["training","Replacement Company","Replacements for artillery and special weapons security."],
    HeHa:["transport","Heavy Haul Company"],
    HeSuRe:["training","Headquarters Support Replacement Company"],
    SeSuRe:["training","Service Support Replacement Company"],
    CaTrRe:["training","Cargo and Transport Replacement Company"],
    Br:["signal","Broadcasting Company"],
    Si:["signal","Signal Company"],
    PrLe:["signal","Printing and Leaflet Company"],
    Lo:["signal","Loudspeaker Company"],
    FuTrTr:["transport","Fuel Transport Training Company"],
    Sm:["chemical","Smoke Company"]
  };

  // Unit numbers with the same sequence share one line. Asterisk denotes
  // stored equipment for mobilization, tilde a partially active company.
  const patterns=new Map();
  function set(units,sequence){
    const entries=sequence.split(" ").map(token=>{
      const [kind,title,note]=roles[token.replace(/[*~]$/,"")];
      const status=token.endsWith("*")?"Mobilization company.":token.endsWith("~")?"Partly active.":"";
      const detail=[note,status].filter(Boolean).join(" ");
      return detail?[kind,title,detail]:[kind,title];
    });
    for(const id of units.split(" "))patterns.set(id,entries);
  }
  set("ABCAbwBtl110 ABCAbwLehrBtl210 ABCAbwBtl310","NBRe NBDe* NBDe* NBDe*");
  set("ABCAbwBtl4201 ABCAbwBtl4301 ABCAbwBtl4401 ABCAbwBtl4402 ABCAbwBtl4501","HoNaNBDe* HoNaNBDe* HoNaNBDe*");
  set("ABCAbwBtl441 ABCAbwBtl451","Sm* Sm*");
  set("ABCAbwBtl610","NBDe NBDe* NBDe*");
  set("ABCAbwBtl720 ABCAbwBtl730 ABCAbwBtl740 ABCAbwBtl750 ABCAbwBtl760","NBDe* NBDe* NBDe*");
  set("ABCAbwBtl900","MiNBDe InNBDe HeNBDe*");
  set("AmphPiBtl130 AmphPiBtl330","AmEn AmEn AmEn AmEn*");
  set("AmphPiBtl230","AmEn AmEn AmEn AmEn");
  set("FErsBtl12 FErsBtl32 FErsBtl61 FErsBtl62 FErsBtl72 FErsBtl112 FErsBtl230 FErsBtl42 GebFErsBtl82 FErsBtl102 FErsBtl22 FErsBtl52 FErsBtl122 FErsBtl620 FErsBtl481 FErsBtl491","FiRe* FiRe* FiRe* FiRe* FiRe*");
  set("FErsBtl320","EnFiRe* EnBrRe* BrAmRe*");
  set("FErsBtl431","HeSuRe* SeSuRe* CaTrRe* CaTrRe*");
  set("FErsBtl451","FiRe* FiRe* FiRe* FiRe* FiRe* FiRe*");
  set("FErsBtl557 FErsBtl527 FErsBtl537 FErsBtl547","BrFiRe* JFiRe* JArRe* ArArRe*");
  set("FErsBtl900 FErsBtl901 FErsBtl110 FErsBtl120 FErsBtl130 FErsBtl140 FErsBtl11 FErsBtl13 FErsBtl14 FErsBtl15 FErsBtl31 FErsBtl33 FErsBtl34 FErsBtl35 FErsBtl63 FErsBtl64 FErsBtl65 FErsBtl71 FErsBtl73 FErsBtl74 FErsBtl75 FErsBtl111 FErsBtl113 FErsBtl114 FErsBtl115 FErsBtl210 FErsBtl220 FErsBtl240 FErsBtl41 FErsBtl43 FErsBtl44 FErsBtl45 GebFErsBtl81 GebFErsBtl83 GebFErsBtl84 GebFErsBtl85 FErsBtl567 FErsBtl101 FErsBtl103 FErsBtl104 FErsBtl105 FErsBtl310 FErsBtl330 FErsBtl340 FErsBtl21 FErsBtl23 FErsBtl24 FErsBtl25 FErsBtl51 FErsBtl53 FErsBtl54 FErsBtl55 FErsBtl121 FErsBtl123 FErsBtl124 FErsBtl125 FErsBtl610 FErsBtl801 FErsBtl802 FErsBtl471 FErsBtl851 FErsBtl852 FErsBtl441 FErsBtl442","FiRe* FiRe* FiRe* FiRe*");
  set("FmBtl1 FmBtl3 FmBtl6 FmBtl7 FmBtl11 FmBtl4 GebFmBtl8 FmBtl10 FmBtl2 FmBtl5 FmBtl12","WiRaRe Ra");
  set("FmBtl110 FmBtl210 FmBtl310","Te Te13 Ra");
  set("FmBtl120 FmBtl320","SiIn InAn");
  set("FmBtl130 FmBtl230 FmBtl330","SiLi SiLi SiLi");
  set("FmBtl220","SiIn InAn SiIn");
  set("FmBtl481","Si* Si* Si* Si*");
  set("FmBtl610","TeTe SiLi Ra");
  set("FmBtl620","TeRaTe TeRaRe WiRaRe");
  set("FmBtl810","TeOp TeOp Ra");
  set("FmBtl820 FmBtl870","WiRaRe WiRaRe WiRaRe*");
  set("FmBtl830 FmBtl880","WiRaRe* WiRaRe* WiRaRe*");
  set("FmBtl840","RaReTr RaReTr RaReTr RaReTr");
  set("FmBtl860","SiOp SiOp Ra");
  set("FmBtl890","SiOp RaReTr RaReTr RaReTr");
  set("FmBtl910","SiOp Ra");
  set("FmBtl920","SiOp SiOp");
  set("FmBtl930","SiOp SiLi");
  set("FmBtl940","SiIn SiIn SiIn");
  set("FmBtl950","Br Si PrLe Lo Lo*");
  set("FmBtl960 FmBtl970","HeSiLi HeSiLi HeSiLi*");
  set("InstBtl1 InstBtl3 InstBtl6 InstBtl7 InstBtl11 InstBtl4 GebInstBtl8 InstBtl10 InstBtl2 InstBtl5 InstBtl12","VeEqRe VeEqRe ElRe HeEqEv*");
  set("InstBtl110 InstBtl210 InstBtl310","PAMa ElEqRe SiDrRe SiEqRe*");
  set("InstBtl120 InstBtl220 InstBtl320","VeEqRe VeEqRe VeEqRe HeEqEv*");
  set("InstBtl130 InstBtl230 InstBtl330","VeEqRe* VeEqRe* VeEqRe* VeEqRe*");
  set("InstBtl471 InstBtl451","Ma* Ma* Ma* MaSu*");
  set("InstBtl610","PAMa ElRe~ VeEqRe~ VeEqRe~");
  set("KrTrspBtl130 KrTrspBtl230 KrTrspBtl330","Am~ Am* Am* Am* Am* MeSu");
  set("KrTrspBtl431 KrTrspBtl441 KrTrspBtl451","Am* Am* Am* Am* Am*");
  set("KrTrspBtl491","Am* Am* Am* Am*");
  set("KrTrspBtl492","Am* Am* Am*");
  set("LfzTAbt102 LfzTAbt152 LfzTAbt162 LfzTAbt62 LfzTAbt202 LfzTAbt252 LfzTAbt262 LfzTAbt302 LfzTAbt352 LfzTAbt362","AiReSq");
  set("LLFmLehrBtl9","AiWiRaRe AiRa");
  set("NschBtl1 NschBtl6 NschBtl7 NschBtl11 NschBtl4 GebNschBtl8 NschBtl10 NschBtl2 NschBtl5 NschBtl12","SuU MaSu BuSu* BuSuTr Tr* Tr*");
  set("NschBtl110 NschBtl210","BuSu BuSuTr MaSu MaSu");
  set("NschBtl3","SuU MaSu BuSuDe BuSuTr Tr* Tr*");
  set("NschBtl310","BuSuTr BuSu MaSu MaSu");
  set("NschBtl433 NschBtl485 NschBtl454","FuSu* FuSu* FuSu* FuTr* FuTr* FuTr*");
  set("NschBtl471 NschBtl431 NschBtl432 NschBtl481 NschBtl482 NschBtl483 NschBtl484 NschBtl441 NschBtl442 NschBtl443 NschBtl451 NschBtl452 NschBtl453","AmSu* AmSu* AmSu*");
  set("NschBtl472","AmSu* AmSu*");
  set("NschBtl473 NschBtl444","FuSu* FuSu* FuTr* FuTr*");
  set("NschBtl610","BuSuTr~ MaSu TrTr~ Tr*");
  set("NschBtl620","CaHa* CaHa* CaHa* CaHa* FuTr68*");
  set("NschBtl804 NschBtl864","CaHaTr");
  set("NschBtl805 NschBtl854","CaHa");
  set("NschBtl865","CaHa*");
  set("NschBtlSW120 NschBtlSW220 NschBtlSW320","SpWeSu SpWeSu");
  set("PiBtl110 PiBtl310","En En EnTr En*");
  set("PiBtl120","En En EnTr BrEq");
  set("PiBtl140 PiBtl1 PiBtl3 PiBtl6 PiBtl61 PiBtl7 PiBtl11 PiLehrBtl220 PiBtl4 GebPiBtl8 PiBtl10 PiBtl320 PiBtl2 PiBtl5 PiBtl12 PiBtl620","En En En BrEq");
  set("PiBtl150 PiBtl250 PiBtl340 PiBtl350 PiBtl630 PiBtl640 PiBtl650 PiBtl720 PiBtl721 PiBtl722 PiBtl730 PiBtl731 PiBtl732 PiBtl733 PiBtl740 PiBtl741 PiBtl742 PiBtl750 PiBtl751 PiBtl760 PiBtl761","En* En* En* EnEq*");
  set("PiBtl210","En En En EnTr");
  set("PiBtl240","En En En* BrEq");
  set("PiBtl491","En* En* En* En* En* En*");
  set("PplPiBtl600","PiOp* PiOp* PiOp* PiDaCo* PiDaCo*");
  set("PplPiBtl800 PplPiBtl850","PiEn PiEn PiEn");
  set("PplPiBtl801 PplPiBtl802 PplPiBtl851","PiOp* PiOp* PiOp* PiOp* PiDaCo* PiDaCo*");
  set("PplPiBtl803","PiOp* PiOp* PiOp* PiOp* PiOp* PiOp* PiDaCo* PiDaCo*");
  set("PplPiBtl852","PiOp* PiOp* PiOp* PiOp* PiOp* PiDaCo* PiDaCo*");
  set("PplPiBtl853","PiOp* PiOp* PiOp* PiOp* PiOp* PiOp* PiOp* PiOp* PiOp* PiDaCo* PiDaCo*");
  set("SanBtl1 SanBtl6 SanBtl7 SanBtl11 SanBtl4 GebSanBtl8 SanBtl10 SanBtl2 SanBtl5 SanBtl12","Me Me Me Me* Me* MeFiRe* BaTr");
  set("SanBtl110","Me* Me* Me* Me* MeFiRe* BaTr");
  set("SanBtl120","Me* Me* Me* Me*");
  set("SanBtl210 SanBtl310","Me* Me* Me* MeFiRe* BaTr");
  set("SanBtl220 SanBtl320","Me* Me* Me*");
  set("SanBtl3","Me Me MeDe Me* Me* MeFiRe* BaTr");
  set("SanBtl610","Me* Me* Me* Me* Me* CaCo* CaCo* MeFiRe*");
  set("SanBtl801 SanBtl802 SanBtl803 SanBtl804 SanBtl805 SanBtl852 SanBtl853 SanBtl854 SanBtl855 SanBtl856 SanBtl857 SanBtl858","Me* Me* Me* CaCo* CaCo* MeFiRe*");
  set("SanLehrBtl851","Me Me Me* CaCo* CaCo* FiRe* BaTr");
  set("SchwBrBtl160 SchwBrBtl260 SchwBrBtl360","FlBr~ En* En* En*");
  set("SchwBrBtl170","FlBr23* En* En* En*");
  set("SchwBrBtl270 SchwBrBtl670 SchwBrBtl810 SchwBrBtl860 SchwBrBtl861 SchwBrBtl862 SchwBrBtl863","FlBr* En* En* En*");
  set("SchwBrBtl660","FlBr En* En* En* BrEq59");
  set("SchwBrBtl850","FlBr23 FlBr23 FlBr23");
  set("StVersBtlBMVg","Ma~ Su~ StSu");
  set("TrspBtl170 TrspBtl370","TrTr TrTr Tr Tr Tr*");
  set("TrspBtl180 TrspBtl280 TrspBtl380","AvFuTr* WaTr* Tr* Tr* EqHa*");
  set("TrspBtl270","TrTr Tr Tr Tr Tr*");
  set("TrspBtl431 TrspBtl432 TrspBtl433 TrspBtl434 TrspBtl491 TrspBtl492 TrspBtl493 TrspBtl494 TrspBtl495 TrspBtl441 TrspBtl442 TrspBtl451 TrspBtl452 TrspBtl453 TrspBtl454","CaHa* CaHa* HeHa* Tr* Tr*");
  set("TrspBtl443 TrspBtl444","CaHa* CaHa* Tr* Tr*");
  set("TrspBtl496","Tr* Tr* Tr* Tr* HeHa*");
  set("TrspBtl610","Tr Tr* Tr* Tr* FuTr");
  set("TrspBtl720 TrspBtl730 TrspBtl740 TrspBtl750","Tr* Tr* Tr* Tr*");
  set("TrspBtl801","Tr~ TrTr~ Tr* FuTr~ FuTr*");
  set("TrspBtl802 TrspBtl851 TrspBtl862 TrspBtl863","Tr* Tr* Tr* FuTr* FuTr*");
  set("TrspBtl861","Tr~ TrTr~ Tr* FuTr~ FuTrTr");
  set("WltErsBtl603 WltErsBtl804 WltErsBtl807 WltErsBtl856 WltErsBtl851 WltErsBtl876 WltErsBtl879","ReBrigEinh* ReBrigEinh* ReBrigEinh* RePzArt* RePzGren* RePzGren*");
  set("WltErsBtl605 WltErsBtl606 WltErsBtl601 WltErsBtl602 WltErsBtl604 WltErsBtl801 WltErsBtl865 WltErsBtl855 WltErsBtl853 WltErsBtl860 WltErsBtl863 WltErsBtl862 WltErsBtl861 WltErsBtl864 WltErsBtl874 WltErsBtl875 WltErsBtl885 WltErsBtl877 WltErsBtl886 WltErsBtl878 WltErsBtl883 WltErsBtl884 WltErsBtl882","Re* Re* Re* Re* Re*");
  set("WltErsBtl802","ReHSchBrig* ReJg* ReJgPzArt* ReHSchBrigHSchRgtSichZg* ReHSchRgt*");
  set("WltErsBtl803 WltErsBtl811 WltErsBtl828 WltErsBtl822 WltErsBtl813 WltErsBtl857 WltErsBtl858 WltErsBtl871 WltErsBtl887","ReArt* ReFmPi* ReFlaSichDst* ReInstNsch* ReSanSpezPers*");
  set("WltErsBtl805 WltErsBtl816 WltErsBtl831 WltErsBtl869 WltErsBtl880","ReDivEinhPzAufkl* RePzPzGren* ReLeop2* ReJg* ReJgArt*");
  set("WltErsBtl806 WltErsBtl866","ReWBKHSchBrig* ReJg* ReJgPzArt* ReHSchBrigHSchRgtSichZg* ReHSchRgt*");
  set("WltErsBtl808","ReWBKTrspABCAbw* ReHSchKpVfgTrKdo* ReSan* ReSan*");
  set("WltErsBtl809","ReHflgPiSpezNschSw* ReSichDstSwPi* ReFla* RePiFm* ReArtFla*");
  set("WltErsBtl810","ReDivEinh* RePzPzGren* ReLeop2* ReJg* ReJgArt*");
  set("WltErsBtl812 WltErsBtl818 WltErsBtl821","ReBrigEinh* ReBrigEinh* ReBrigEinhPzArt* RePzArt* RePzGren* RePzGren*");
  set("WltErsBtl814 WltErsBtl852 WltErsBtl873","ReFschjg* ReFschjg* ReFmFN* ReArtSichDstSw* ReArt*");
  set("WltErsBtl815 WltErsBtl868","ReArtHFlgABCAbw* ReHFlg* ReHFlg* ReSan* ReSan*");
  set("WltErsBtl817 WltErsBtl854","ReWBKHschBrig* ReJg* ReJgPzArt105* ReHSchBrigHSchKp*");
  set("WltErsBtl820","ReHSchKpHSchRgt* ReHSchRgt* ReSan* ReSan*");
  set("WltErsBtl823","ReHSchBrig* ReJg* ReJgPzArt105* ReHSchBrigPSV*");
  set("WltErsBtl824","ReFmTrspABCAbw* ReFjg* ReTerrKdoEinhFjgSichDst* RePi*");
  set("WltErsBtl825","ReFm* ReWBKHSchRgtSichZg* ReHSchRgt* ReSan*");
  set("WltErsBtl826","RePiSchwBrPi* RePplPi* ReHSchRgtHSchKp* ReHSchRgt*");
  set("WltErsBtl827 WltErsBtl859 WltErsBtl881","ReDivEinhPzAufkl* RePzGren* RePzGrenPz* ReLeop12* ReJg* ReJgArt*");
  set("WltErsBtl829 WltErsBtl872","RePi* RePi* ReAmphPiSchwBrPi* ReSchwBrPiSpezPers*");
  set("WltErsBtl830","ReVersKdo* ReVersKdo* ReVersKdoHSchKp* ReSan*");
  set("WltErsBtl832 WltErsBtl819 WltErsBtl870","ReStabFeSpFjgInst* ReInst* ReNschTrsp* ReNschFlaFschjg* ReFla*");
  set("WltErsBtl867","Re* Re* Re* Re*");
  index.supportPattern=u=>{
    if(index.year<1985||u.level!=="bn")return;
    const entries=patterns.get(u.code.replace(/\s+/g,""));
    return entries?.map(row=>row.slice());
  };
})();
