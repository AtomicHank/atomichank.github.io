"use strict";
(() => {
  // Show operational attachments with the receiving unit on 1 September.
  const sep="1 September 1939", dec="31 December 1939";
  const archive="http://niehorster.org/011_germany/";
  const org=key=>archive+"39_organ_army/39_"+key+".html";
  const book=page=>archive+"books_gwwii/vol_1-1__28-07-07.pdf#page="+(page+4);
  const order=key=>archive+"39-oob/"+key+".html";
  const lex=key=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+key+"-R.htm";
  const naf=code=>"https://www.generalstaff.org/NAF/Pt_I_1939-1940/"+code+".pdf";
  const xix="XIX Motorized Corps · 4th Army · Army Group North";
  const xviii="XVIII Corps · 14th Army · Army Group South";
  const xi="XI Corps · 10th Army · Army Group South";
  const reserve="10th Army reserve · Army Group South";
  const rhine="Army Group B reserve · Lower Rhine";

  // Niehorster, volume 1/I, pp. 30–34. Battalions 33, 66 and 67 had three
  // light companies and no medium company. Actual issues of tanks varied.
  function tank(reg,variant="standard",kit="pzIII",independent=false){
    const truck=variant==="truck"||variant==="truck38";
    return {reg,variant,kit,independent,bns:independent?1:2,light:truck?3:2,medium:!truck};
  }
  const independent=(reg,variant,kit)=>tank(reg,variant,kit,true);

  // M motorized infantry, A halftracks, C motorcycles, G machine guns, H heavy
  // weapons, B armored cars, S standard support, D two gun platoons without AT.
  const regimentKeys=layout=>Object.keys(layout).map(key=>Number(key)||key);
  function panzer(n,commander,higher,tanks,rifleLayout,art,svc,recon,at,pioneer,signal,details){
    const reg=regimentKeys(rifleLayout);
    return {
      id:n+"pz",n,type:"panzer",date:sep,commander,higher,tanks,rifleLayout,reg,
      battalions:rifleLayout[reg[0]].length,art,svc,recon,at,pioneer,signal,
      batteries:2,heavy:false,rifle:false,field:false,atCompanies:3,pioneerCompanies:3,
      bridges:["K"],reconLayout:["BBCS"],transportColumns:n===1?7:6,fuelColumns:3,workshops:1,
      source:org("pz-"+String(n).padStart(2,"0")),source2:book(35),...details
    };
  }
  function light(n,commander,higher,tanks,rifleLayout,art,svc,recon,at,pioneer,signal,details){
    const reg=regimentKeys(rifleLayout);
    return {
      id:n+"lt",n,type:"mobileLight",date:sep,commander,higher,tanks,rifleLayout,reg,
      german:n+". leichte Division (mot.)",battalions:rifleLayout[reg[0]].length,
      art,svc,recon,at,pioneer,signal,signalCompany:n!==1,
      batteries:2,heavy:false,rifle:false,field:false,atCompanies:3,pioneerCompanies:2,
      bridges:["B"],reconRegiment:n!==1,transportColumns:5,fuelColumns:3,workshops:n===1?2:3,
      source:org("lt-0"+n),source2:book(35),source3:book(42),...details
    };
  }
  function motor(n,commander,higher,reg,heavy,pioneer,flakCompany,details){
    return {
      id:n+"mot",n,type:"mot",date:sep,commander,higher,reg,battalions:3,
      rifleModel:"rifle9",mgModel:"truckMG",regIG:"eightGuns",
      art:n,batteries:3,heavy,observation:n,svc:n,recon:n,reconLayout:["BC"],
      at:n,atCompanies:3,pioneer,signal:n,flakCompany,bridges:["B"],field:false,
      transportColumns:7,fuelColumns:3,workshops:3,
      source:org("dm-"+String(n).padStart(2,"0")),source2:book(59),source3:book(61),
      source4:order(n===2||n===20?"nord/corps_19":"sud/corps_11"),...details
    };
  }
  const opening=[
    panzer(1,"Rudolf Schmidt","XVI Motorized Corps · 10th Army · Army Group South",
      [tank(1,"special"),tank(2,"special")],{1:["CAMGH","CMMGH"]},73,81,4,37,37,37,{
        tankBrigade:1,rifleBrigade:1,rifle:1,cycleLayout:"CCCGH",flakCompany:"2/59",
        source3:book(31),source4:order("sud/corps_16"),
        note:"Only Rifle Regiment 1 received halftracks for the opening campaign. The available records identify neither the companies nor the precise distribution. The single halftrack company illustrates how carriers replaced trucks."
      }),
    panzer(2,"Rudolf Veiel",xviii,[tank(3),tank(4)],{2:["CMMGH","CMMGH"]},74,82,5,38,38,38,{
      tankBrigade:2,rifleBrigade:2,rifle:2,cycleLayout:"CCCGH",batteries:1,heavy:"I/110",
      batteryNumbers:[[1,2,3],[1,2,4]],source3:book(40),source4:order("sud/corps_18"),
      note:"Artillery Regiment 74 combined its first light battalion with Heavy Artillery Battalion I/110. The latter had two howitzer batteries and a long gun battery."
    }),
    panzer(3,"Leo Geyr von Schweppenburg",xix,[tank(5),tank(6)],{3:["CMMGH","CMMGH"]},75,83,3,39,39,39,{
      tankBrigade:3,rifleBrigade:3,rifle:3,cycleLayout:"CCCGH",flakCompany:"6/59",
      source3:order("nord/corps_19"),source4:lex("ArtReg/AR75"),
      note:"The division operated from Pomerania with the 2nd and 20th Motorized Infantry Divisions. Its own chart identifies Artillery Regiment 75. Regiment 76 belonged to the 1st Light Division."
    }),
    panzer(4,"Georg-Hans Reinhardt","XIV Motorized Corps · 10th Army · Army Group South",
      [tank(35),tank(36)],{12:["MMMH","MMMH"]},103,84,7,79,"Pioneer Company 3/79",79,{
        tankBrigade:5,atCompanies:2,flakCompany:"5/66",pioneerCompany:true,pioneerCompanies:1,bridges:["B"],
        source3:order("sud/corps_14"),source4:book(44),
        note:"Rifle Regiment 12 had two battalions. Pioneer Company 3/79 served without a battalion headquarters. The chart follows the opening assignment to XIV Corps."
      }),
    panzer(5,"Heinrich von Vietinghoff","VIII Corps · 14th Army · Army Group South",
      [tank(15),tank(31)],{13:["CMMH","CMMH"],14:["CMMH","CMMH"]},116,85,8,53,89,77,{
        tankBrigade:8,reconLayout:["BBCD"],atNoHQ:true,pioneerCompanies:2,bridges:["B","K"],
        source3:book(39),source4:order("sud/corps_08"),
        note:"The two rifle regiments each had two battalions. The three antitank companies of Battalion 53 operated without its headquarters. Reconnaissance Battalion 8 had two infantry gun platoons in its heavy squadron."
      }),
    panzer(10,"Ferdinand Schaal","Army High Command reserve · Army Group North",
      [tank(8)],{86:["MMMG","MMMG","MMMG"]},"II/29",90,"Reconnaissance Battalion I/8","Antitank Company 2/29",49,90,{
        motorRegiments:true,rifleModel:"rifle9",mgModel:"truckMG",regIG:"eightGuns",
        artKind:"battalion",batteries:1,batteryNumbers:[[4,5,6]],atCompany:true,atCompanies:1,workshopNumber:"3/29",
        signalCompany:true,bridges:["B"],flakCompany:"3/55",source2:book(28),source3:org("dm-29"),source4:org("lt-03"),
        note:"The permanent division initially comprised a staff and Signal Company 90. Panzer Regiment 8 and Pioneer Battalion 49 came from Army reserves. The 29th Motorized Infantry Division supplied Infantry Regiment 86, Artillery Battalion II/29, Antitank Company 2/29 and Workshop Company 3/29. Reconnaissance Battalion I/8 came from the 3rd Light Division."
      }),
    {
      id:"kempf",n:0,type:"panzer",title:"Panzer Division Kempf",german:"Panzerverband Kempf",
      alias:"Panzer Division East Prussia Ostpreußen",short:"K",badge:"",date:sep,commander:"Werner Kempf",
      higher:"I Corps · 3rd Army · Army Group North",tanks:[tank(7)],reg:["SS Regiment “Deutschland”"],
      motorRegiments:true,battalions:3,rifleModel:"rifle9",mgModel:"truckMG",regIG:"eightGuns",
      regMotorcycle:true,regArmoredCar:true,art:"SS Artillery Regiment",batteries:4,heavy:false,
      artBattalionNames:["I/SS","II/SS","III/SS","II/47"],batteryNumbers:[[1,2,3],[4,5,6],[7,8,9],[4,5,6]],
      at:511,atCompanies:3,pioneer:505,pioneerCompanies:3,bridges:["B"],recon:"SS Reconnaissance Battalion",
      reconLayout:["CCS"],signal:"SS Signal Battalion",svc:502,field:false,rifle:false,
      transportColumns:6,fuelColumns:1,workshops:1,aaCompany:"2/SS",
      source:org("kempf"),source2:naf("939ghpz"),source3:book(67),source4:order("nord/corps_01"),source5:book(69),
      note:"The staff of Panzer Brigade 4 assembled Army and SS units in East Prussia on 25 August. The September diagram adds Artillery Battalion II/47 to the three SS battalions listed in August. Only the second SS antiaircraft company accompanied Regiment Deutschland. The division disbanded after the Polish campaign."
    },
    light(1,"Friedrich Wilhelm von Loeper",reserve,
      [tank(11,"czech","pz35"),independent(65,"czech","pz35")],{"4th Rifle Regiment":["MMMG","MMMG","MMMG"]},
      76,57,6,41,57,82,{
        tankBrigade:6,rifleBrigade:6,rifle:6,cycleLayout:"CCCG",reconLayout:["BBCS"],flakCompany:"3/46",
        regIG:"eightGuns",source3:order("sud/10_army"),source4:lex("Panzerregimenter/PR11"),
        source5:lex("KavSchutzenregimenter/KavSR4"),source6:lex("DivisionseinheitenPanzer/PDEinheiten6"),
        source7:"https://www.ordersofbattle.com/Units/GetBranchs?UniX=535",
        note:"The 10th Army attached Panzer Brigade 6 and Panzer Regiment 11 to the division. Both the attached regiment and the separate 65th Battalion used Czech light tanks. Signal Battalion 82 had replaced the planned signal company by June."
      }),
    light(2,"Georg Stumme","XV Motorized Corps · 10th Army · Army Group South",
      [independent(66,"truck")],{6:["MMMH","MMMH"],7:["MMMH","MMMH"]},78,58,7,42,58,"Signal Company 3/29",{
        reconLayout:["CCCH","BBBB"],flakCompany:"3/59",source4:order("sud/corps_15"),
        note:"Battalion 66 had three truck-borne light tank companies. Reconnaissance Regiment 7 combined a motorcycle battalion with four armored car squadrons in its second battalion. The division became the 7th Panzer Division in October."
      }),
    light(3,"Adolf Kuntzen",reserve,[independent(67,"truck38","pz38")],
      {8:["MMMG","MMMG"],9:["MMMG","CCCG"]},80,59,8,43,59,"Signal Company 4/3",{
        noRegHQ:[8],regIG:"eightGuns",reconLayout:["BBCS"],reconNumbers:["II"],flakCompany:"4/48",
        source4:order("sud/10_army"),
        note:"Regiment 9 commanded the battalions of Cavalry Rifle Regiments 8 and 9. Regiment 8 had no staff. Reconnaissance Regiment 8 sent its first battalion to the 10th Panzer Division. Tank Battalion 67 used Czech LTM 38 tanks."
      }),
    light(4,"Alfred Ritter von Hubicki",xviii,[independent(33,"truck")],
      {10:["MMMH","MMMH"],11:["MMMH","MMMH"]},102,60,9,50,86,"Signal Company 3/38",{
        reconLayout:["CCCH","BBB"],flakCompany:"3/47",source4:lex("Panzerdivisionen/9PD"),
        source5:lex("DivisionseinheitenPanzer/PDEinheiten9"),source6:book(39),
        note:"The 33rd Tank Battalion had three truck-borne light companies. The division kept its light designation through December and became the 9th Panzer Division on 3 January 1940."
      }),

    // The division diagrams give the September assignments. The artillery
    // table numbers the three light battalions of Regiment 56 under Regiment 20.
    motor(2,"Paul Bader",xix,[5,25,92],"I/38",32,"4/52",{
      source5:lex("Infanterieregimenter/IR92"),
      note:"Three infantry regiments mobilized with the division. Infantry Regiment 92 passed to the new 60th Infantry Division after the Polish campaign."
    }),
    motor(13,"Moritz von Faber du Faur (acting)",xi,[33,66,93],"I/49",4,"4/66",{
      source5:lex("Infanterieregimenter/IR33"),source6:lex("Infanteriedivisionen/13ID"),
      note:"Paul Otto resumed command on 6 September. Infantry Regiment 33 fought with Regiments 66 and 93 in Poland. On 18 October the regiment transferred to the 4th Panzer Division without its first battalion."
    }),
    motor(20,"Mauritz von Wiktorin",xix,[69,76,90],"I/56",20,"1/52",{
      art:56,lightArt:20,observation:56,source5:book(9),
      note:"Artillery Regiment 56 commanded three light battalions of Regiment 20 and Heavy Battalion I/56. Two infantry battalions and an artillery battalion from the 12th Infantry Division reinforced the division. The chart shows the organic units."
    }),
    motor(29,"Joachim Lemelsen",xi,[15,71],"I/65",29,"1/59",{
      batteries:2,artNumbers:["I","III"],atCompanies:2,atNumbers:[1,3],workshops:2,
      note:"Infantry Regiment 86, Artillery Battalion II/29, Antitank Company 2/29 and Workshop Company 3/29 served under the 10th Panzer Division. These units appear on that chart."
    })
  ];
  // Autumn conversions. The staff, subordinate units and equipment changed
  // at different dates. Keep both the original and the December designations.
  function converted(n,predecessor,...args){
    return {
      ...panzer(n,...args),id:n===10?"10pz-dec":n+"pz",date:dec,predecessor,rifleBrigade:n,
      source:lex("Panzerdivisionen/"+n+"PD"),source2:lex("DivisionseinheitenPanzer/PDEinheiten"+n)
    };
  }
  const yearEnd=[
    converted(6,"1lt","Werner Kempf",rhine,
      [tank(11,"czech","pz35"),independent(65,"czech","pz35")],{4:["MMMG","MMMG","MMMG"]},
      76,57,6,41,57,82,{
        rifle:6,cycleLayout:"CCCG",bridges:["B"],regIG:"eightGuns",source3:lex("Panzerregimenter/PR11"),
        note:"The 1st Light Division became the 6th Panzer Division on 18 October. Panzer Regiment 11, attached in Poland, became a permanent part of the division alongside Battalion 65. Reconnaissance Battalion 6 kept that number until April 1940."
      }),
    converted(7,"2lt","Georg Stumme","XV Motorized Corps · 16th Army · Army Group A",
      [{...tank(25),bnNames:["I/25","I/23"]},independent(66,"truck")],
      {"6th Motorized Cavalry Regiment":["MMMH","MMMH"],"7th Motorized Cavalry Regiment":["MMMH","MMMH"]},78,58,37,42,58,83,{
        rifle:7,cycleLayout:"CCCH",bridges:["B"],source3:lex("Panzerregimenter/PR25"),
        source4:lex("KavSchutzenregimenter/KavSR6"),source5:lex("KavSchutzenregimenter/KavSR7"),
        source6:lex("Aufklarungs-Regimenter/AufReg7"),
        note:"The 2nd Light Division became the 7th Panzer Division on 18 October. Panzer Regiment 25 took Battalion I/23 under command on 1 November. Its crews began converting to Czech tanks in spring 1940. Reconnaissance Regiment 7 supplied Motorcycle Battalion 7 and Reconnaissance Battalion 37. The two cavalry regiments kept their titles into 1940."
      }),
    converted(8,"3lt","Adolf Kuntzen","Army Group B reserve · Westphalia",[independent(67,"truck38","pz38")],
      {"8th Motorized Cavalry Regiment":["MMMG","MMMG"],"9th Motorized Cavalry Regiment":["MMMG","CCCG"]},
      80,59,"Reconnaissance Battalion II/8",43,59,84,{
        noRegHQ:["8th Motorized Cavalry Regiment"],bridges:["B"],regIG:"eightGuns",
        source3:lex("Panzerregimenter/PR10"),source4:lex("ArtReg/AR80"),
        source5:lex("KavSchutzenregimenter/KavSR8"),source6:lex("KavSchutzenregimenter/KavSR9"),
        note:"The 3rd Light Division became the 8th Panzer Division on 16 October. Heavy Artillery Battalion 645 arrived on 5 January 1940 and Panzer Regiment 10 joined on 8 January. Regiment 9 still commanded both cavalry regiments in December. They formed Rifle Regiment 8 and Motorcycle Battalion 8 in April."
      }),
    converted(10,"10pz","Ferdinand Schaal","16th Army reserve · Army Group A · Eifel",
      [tank(7),tank(8)],{69:["MMMG","MMMG"],86:["MMMG","MMMG"]},
      90,90,"Reconnaissance Battalion I/8",90,49,90,{
        tankBrigade:4,motorRegiments:true,rifleModel:"rifle9",mgModel:"truckMG",regIG:"eightGuns",bridges:["B"],
        battalionNames:[["III/86","II/69"],["I/86","II/86"]],
        artBattalionNames:["I/20","II/29"],batteryNumbers:[[1,2,3],[4,5,6]],atCompanies:2,
        source3:lex("ArtReg/AR90"),source4:lex("Infanterieregimenter/IR69"),source5:lex("Infanterieregimenter/IR86"),
        note:"After the Polish campaign, the division took over Panzer Brigade 4 with Regiments 7 and 8. Regiment 69 received Battalion III/86 on 1 November. It became Battalion I/69 when the regiments took rifle designations in April 1940. The staff of Artillery Regiment 90 commanded Battalions I/20 and II/29. A heavy battalion joined in January."
      }),
    {
      id:"ssvt",n:0,type:"ss",title:"SS Special Purpose Division (forming)",german:"SS-Verfügungs-Division in Aufstellung",
      alias:"SS-VT SS Verfügungstruppe SS Division Reich",date:dec,commander:"Paul Hausser",higher:"Formation and training · Würzburg",
      reg:["SS Regiment “Deutschland”","SS Regiment “Germania”","SS Regiment “Der Führer”"],battalions:3,
      rifleModel:"rifle9",mgModel:"truckMG",regIG:"eightGuns",regMotorcycle:true,regArmoredCar:true,
      art:"SS-V Artillery Regiment",batteries:3,heavy:false,svc:"SS-V Supply Troops",
      rifle:false,recon:"SS-V Reconnaissance Battalion",reconLayout:["CCS"],at:"SS-V Antitank Battalion",atCompanies:3,
      pioneer:"SS-V Pioneer Battalion",pioneerCompanies:3,signal:"SS-V Signal Battalion",bridges:["B"],field:false,
      extra:["SS Antiaircraft Battalion"],
      note:"The SS troop contingents served under separate commands in Poland. The three regiments began assembling as a division in the autumn and moved to the Würzburg area from late November. The chart illustrates the planned structure. Nafziger dates formal activation to 1 April 1940.",
      source:lex("SS-Divisionen/SSDivVT"),source2:naf("939gxwa")+"#page=4",source3:book(67),source4:book(70)
    },
    {
      id:"sstotenkopf",n:0,type:"ss",title:"SS Division “Totenkopf”",german:"SS-Totenkopf-Division",
      date:dec,commander:"Theodor Eicke",higher:"Formation and training · Ludwigsburg and Heilbronn",
      reg:["1st SS Totenkopf Infantry Regiment","2nd SS Totenkopf Infantry Regiment","3rd SS Totenkopf Infantry Regiment"],battalions:3,
      rifleModel:"rifle9",mgModel:"truckMG",regIG:"eightGuns",
      art:"SS Artillery Regiment “Totenkopf”",batteries:3,heavy:false,svc:"SS Totenkopf Supply Troops",
      rifle:false,recon:"SS Totenkopf Reconnaissance Battalion",reconLayout:["BCC"],at:"SS Totenkopf Antitank Battalion",atCompanies:3,
      pioneer:"SS Totenkopf Pioneer Battalion",pioneerCompanies:3,signal:"SS Totenkopf Signal Battalion",bridges:["B"],field:false,
      note:"The division formed at Dachau on 16 October from SS troops including concentration camp guards. It moved to the Ludwigsburg and Heilbronn area in December. The chart shows the initial three artillery battalions. The additional heavy battalion trained separately.",
      source:lex("SS-Divisionen/SSDivTK"),source2:naf("939gxwa")+"#page=6",source3:lex("SSTotenkopf/SSTotenkopfStandarten")
    },
    {
      id:"sspolizei",n:0,type:"ssinf",title:"Police Division",german:"Polizei-Division",
      date:dec,commander:"Karl Pfeffer-Wildenbruch",higher:"Formation and training · Wandern",
      wave:2,reg:["1st Police Rifle Regiment","2nd Police Rifle Regiment","3rd Police Rifle Regiment"],battalions:3,
      regRecon:"bicycle",regBand:false,bridge:false,art:228,batteries:3,heavy:"IV/228",svc:300,rifle:false,recon:false,
      at:"Police Antitank Battalion",atCompanies:3,pioneer:"Police Pioneer Battalion",pioneerCompanies:3,
      signal:300,bridges:[],field:false,extra:["Police Bicycle Company"],
      note:"The Order Police raised this division at Wandern on 1 October. The Army supplied signals, services and Artillery Regiment 228, which joined on 1 December and took the number 300 on 1 April 1940. The Police Division joined the Waffen-SS in 1942.",
      source:lex("SS-Divisionen/SSDivPolizei"),source2:naf("939gxwa")+"#page=7",source3:lex("ArtReg/AR228"),source4:lex("ArtReg/AR300")
    }
  ];
  window.DEMobile39=[...opening,...yearEnd];
})();
