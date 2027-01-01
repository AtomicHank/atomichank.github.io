"use strict";
// Dates describe snapshots. The 5th Light and 21st Panzer are successive
// organizations of one formation, never two divisions serving together.
// Nafziger 941GFAF pp. 3–4, 941GFAD p. 2, 941GXAH pp. 2–5, 941GFAK and
// 941GFRA supply the June crosswalk. The histories linked below distinguish
// units still forming in December from their better-known 1942 organizations.
(() => {
  const lex = "https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const niehorster = "http://niehorster.org/011_germany/";
  const army = niehorster+"41_organ_army/";
  const barbarossa = "https://panzerworld.com/barbarossa-1941";
  const june = "22 June 1941";
  const north = "Panzer Group 4 · Army Group North";
  const centre2 = "Panzer Group 2 · Army Group Centre";
  const centre3 = "Panzer Group 3 · Army Group Centre";
  const south = "Panzer Group 1 · Army Group South";
  const africa = "Afrika Korps";

  // svc is the division's supply series. A different battalion number is
  // common even for the first five Panzer divisions.
  // Field replacement units are shown where a formation date or roster
  // places them with the division by the date of its chart.
  const fieldUnits = new Set([1,3,4,5,6,7,8,9,10,11,12,15,16,17,18,24]);
  // Niehorster, vol. 3/I, p. 45. The keys are rifle regiments and the
  // values are company numbers within that regiment. The table leaves
  // three assignments open (5th, 8th and 20th), discussed in their notes.
  const armoredRifles = {
    1:{1:[1,2,3],113:[1,2,3]}, 2:{304:[2]}, 3:{3:[1]}, 4:{12:[1]},
    6:{114:[8]}, 7:{6:[1]}, 9:{10:[1]}, 10:{69:[6,7,8]}, 11:{110:[1]},
    12:{25:[1]}, 13:{66:[1]}, 15:{115:[2]}, 17:{40:[1]}, 18:{52:[1]}
  };
  // The 22 June division diagrams place these self-propelled heavy
  // infantry gun companies outside the regiments' own gun companies.
  const heavyIG = {1:702,2:703,5:704,7:705,9:701,10:706};
  function panzer(n,reg,tank,tankBn,art,svc,rifle,recon,at,pioneer,signal,commander,higher,detail={}) {
    return {
      id:n+"pz",n,type:"panzer",date:june,reg,battalions:2,tank,tankBn,
      art,batteries:2,heavy:"III/"+art,svc,rifle,recon,at,pioneer,signal,
      field:fieldUnits.has(n)?svc:false,commander,higher,
      armoredRifles:armoredRifles[n]||{},heavyIG:heavyIG[n],
      source:lex+"Panzerdivisionen/"+n+"PD-R.htm",
      source2:n<=20?army+"41_div_pz-"+String(n).padStart(2,"0")+".html":undefined,...detail
    };
  }
  function motor(n,reg,rifle,recon,commander,higher,detail={}) {
    const svc=n===60?160:n;
    return {
      id:n+"mot",n,type:"mot",date:june,reg,battalions:3,
      art:svc,batteries:2,heavy:"III/"+svc,svc,rifle,recon,at:svc,pioneer:svc,signal:svc,
      field:n===36?false:svc,commander,higher,
      source:lex+"Infanteriedivisionen/"+n+"ID-R.htm",source2:army+"41_div_mot-03.html",...detail
    };
  }
  // These formations had names in 1941. Their later SS division numbers
  // are deliberately absent from the regimental and battalion designations.
  function named(id,name,reg,commander,higher,detail={}) {
    const suffix="“"+name+"”";
    return {
      id:"ss"+id,n:0,type:"ss",date:june,title:"SS Division "+suffix,
      german:"SS-Division "+suffix,reg,battalions:3,commander,higher,
      art:"SS Artillery Regiment "+suffix,batteries:3,heavy:"IV/"+name,
      svc:"SS Divisional Supply Column "+suffix,rifle:false,
      recon:"SS Reconnaissance Battalion "+suffix,at:"SS Antitank Battalion "+suffix,
      pioneer:"SS Engineer Battalion "+suffix,signal:"SS Signal Battalion "+suffix,
      extra:["SS Antiaircraft Battalion "+suffix],
      source:lex+"SS-Divisionen/SSDiv"+name+"-R.htm",...detail
    };
  }
  window.DEMobile = [
    // Nafziger's separate 21 June tables 941GFAT, 941GFAU and 941GFAV
    // cover the 1st, 6th and 8th Panzer Divisions respectively.
    panzer(1,[1,113],1,2,73,81,1,4,37,37,37,"Friedrich Kirchner",north,{
      note:"The division retained Panzer Regiment 1 after transferring Regiment 2 to the 16th Panzer Division. Rifle Regiments 1 and 113 formed its rifle brigade."
    }),
    panzer(2,[2,304],3,2,74,82,2,5,38,38,38,"Rudolf Veiel","Refitting after the Balkan campaign",{
      note:"The division returned from Greece for refitting. Niehorster’s 22 June strength table lists no tanks on hand. The division joined the fighting on the Eastern Front in the autumn."
    }),
    panzer(3,[3,394],6,3,75,83,3,1,543,39,39,"Walter Model",centre2,{
      note:"The division sent Panzer Regiment 5, Reconnaissance Battalion 3 and Antitank Battalion 39 to North Africa. Panzer Regiment 6 retained three battalions. Panzer World counts 196 tanks on hand on 22 June and Niehorster counts 215.",
      source3:barbarossa,
      source:lex+"DivisionseinheitenPanzer/PDEinheiten3-R.htm"
    }),
    panzer(4,[12,33],35,2,103,84,34,7,49,79,79,"Willibald von Langermann und Erlencamp",centre2,{
      note:"Each battalion of Panzer Regiment 35 had three light companies and one medium company. Panzer World counts 183 tanks on hand on 22 June and Niehorster counts 176.",
      source3:barbarossa
    }),
    panzer(5,[13,14],31,2,116,85,55,8,53,89,77,"Gustav Fehn","12th Army · Greece",{
      provisionalRifle:{regiment:14,company:1},
      note:"Niehorster lists 23 tanks on hand during the refit after the Greek campaign. One company of Rifle Regiment 14 had halftracks. The division diagram suggests 1st Company, but the armored infantry table leaves its number open."
    }),
    // The 65th was attached to Regiment 11. Its formal incorporation as
    // a numbered regimental battalion came in 1942.
    panzer(6,[4,114],11,2,76,57,6,57,41,57,82,"Franz Landgraf",north,{
      extra:["65th Panzer Battalion"],source3:barbarossa,
      note:"Two battalions of Panzer Regiment 11 and the separate 65th Panzer Battalion used Czech-built Panzer 35(t) tanks. Panzer World counts 235 tanks of all types on 22 June and Niehorster counts 245."
    }),
    panzer(7,[6,7],25,3,78,58,7,37,42,58,83,"Hans von Funck",centre3,{
      note:"Panzer Regiment 25 had nine light companies equipped with Czech-built Panzer 38(t) tanks and three medium companies. Reconnaissance Battalion 37 had two companies of French Panhard 178 armored cars."
    }),
    panzer(8,[8,28],10,3,80,59,8,59,43,59,84,"Erich Brandenberger",north,{
      provisionalRifle:{regiment:8,company:1},
      note:"One company of Rifle Regiment 8 had halftracks. Niehorster’s division diagram suggests 1st Company, but his armored infantry table leaves its number open."
    }),
    panzer(9,[10,11],33,2,102,60,59,9,50,86,85,"Alfred Ritter von Hubicki",south),
    panzer(10,[69,86],7,2,90,90,10,90,90,49,90,"Ferdinand Schaal",centre2,{
      note:"The 10th Motorcycle Battalion formed in March from the two rifle regiments. Panzer World lists three medium tank companies. This chart follows Niehorster’s 22 June diagram, which shows one in each of the two battalions of Panzer Regiment 7.",
      source3:barbarossa
    }),
    panzer(11,[110,111],15,2,119,61,61,231,61,209,341,"Ludwig Crüwell",south,{
      note:"Panzer World lists three medium tank companies. This chart follows Niehorster’s 22 June diagram, which shows one in each of the two battalions of Panzer Regiment 15.",
      source3:barbarossa
    }),
    panzer(12,[5,25],29,3,2,2,22,2,2,32,2,"Josef Harpe",centre3,{
      note:"On 20 August the division combined Reconnaissance Battalion 2 and Motorcycle Battalion 22. The June chart shows them separately."
    }),
    panzer(13,[66,93],4,2,13,13,43,13,13,4,13,"Friedrich-Wilhelm von Rotkirch und Panthen",south,{
      note:"The two rifle regiments retained separate infantry gun and antitank companies. Their battalions used a different machine gun establishment from the usual Panzer division model."
    }),
    panzer(14,[103,108],36,2,4,4,64,40,4,13,4,"Friedrich Kühn",south),
    // 941GCMB, pp. 1–4. The 104th went to the 21st in the summer.
    panzer(15,[104,115],8,2,33,33,15,33,33,33,78,"Walter Neumann-Silkow",africa,{
      note:"The assigned 78th Signal Battalion was still en route on 22 June and reached North Africa on 19 July. It replaced the 33rd Signal Battalion, lost at sea in April. Rifle Regiment 104 transferred to the 21st Panzer Division later that summer.",
      source3:niehorster+"books_gwwii/vol_3-1__28-07-07.pdf#page=58"
    }),
    panzer(16,[64,79],2,2,16,16,16,16,16,16,16,"Hans-Valentin Hube",south),
    panzer(17,[40,63],39,3,27,27,17,27,27,27,27,"Hans-Jürgen von Arnim",centre2,{
      note:"Panzer Regiment 39 gained its third battalion in June, shortly before the invasion."
    }),
    panzer(18,[52,101],18,3,88,88,18,88,88,98,88,"Walther Nehring",centre2,{
      note:"Panzer Regiment 28 disbanded on 1 March. Its second battalion became the third battalion of Panzer Regiment 18."
    }),
    panzer(19,[73,74],27,3,19,19,19,19,19,19,19,"Otto von Knobelsdorff",centre3),
    panzer(20,[59,112],21,3,92,92,20,92,92,92,92,"Horst Stumpff",centre3,{
      provisionalRifle:{regiment:59,company:1},
      note:"One rifle company had halftracks. Niehorster’s diagram suggests 1st Company of Rifle Regiment 59, but his table leaves both numbers open. Reconnaissance Battalion 92 had two companies of French Panhard 178 armored cars."
    }),
    panzer(21,[104],5,2,155,200,false,3,39,200,200,"Johann von Ravenstein",africa,{
      date:"November 1941",mg:[8],
      note:"The 5th Light Division became the 21st Panzer Division on 1 August. This later organization includes Rifle Regiment 104 from the 15th Panzer Division. The 8th Machine Gun Battalion still carried its own designation."
    }),
    // Formations in France and East Prussia. The initial infantry, tank
    // and artillery returns differ from the completed organizations of 1942.
    panzer(22,[129,140],204,2,140,140,24,false,false,false,140,"Wilhelm von Apell","7th Army · France",{
      date:"31 December 1941",note:"Formation began near Niort on 25 September. The 140th Signal Battalion formed on 29 December. The division received its antitank and pioneer battalions in 1942."
    }),
    panzer(23,[126,128],201,2,128,128,23,false,false,false,false,"Hans von Boineburg-Lengsfeld","1st Army · France",{
      date:"31 December 1941",extra:["128th Signal Company"],
      note:"The December organization is provisional. This chart dates the third battalion of Panzer Regiment 201 and the divisional signal and antitank battalions to 1942. Feldgrau lists all three under 1941 without a specific date.",
      source2:"https://www.feldgrau.com/ww2-german-23rd-panzer-division/"
    }),
    // Schützen-Regiment 26 and Artillerie-Regiment 89 both date to 4 January 1942.
    panzer(24,[21],24,3,"1st Horse Artillery Regiment",40,4,false,40,40,86,"Kurt Feldt","Stablack · East Prussia",{
      date:"31 December 1941",heavy:false,batteries:3,
      note:"The 1st Cavalry Division began converting on 28 November. Rifle Regiment 21 came from Cavalry Regiment 1. Rifle Regiment 26 and the conversion of the horse artillery to Artillery Regiment 89 followed on 4 January 1942."
    }),

    motor(3,[8,29],53,53,"Curt Jahn",north),
    motor(10,[20,41],40,10,"Friedrich-Wilhelm von Loeper",centre2),
    motor(14,[11,53],54,14,"Friedrich Fürst",centre3),
    motor(16,[60,156],165,341,"Sigfrid Henrici",south,{
      art:146,heavy:"III/146",svc:66,field:66,at:228,pioneer:675,signal:228,
      note:"The former 16th Infantry Division supplied cadres to this division and the 16th Panzer Division. The motorized division had its own Motorcycle Battalion 165. Neither infantry regiment had a headquarters motorcycle platoon or a motorcycle scout platoon."
    }),
    motor(18,[30,51],38,18,"Friedrich Herrlein",centre3),
    motor(20,[76,90],30,20,"Hans Zorn",centre3),
    motor(25,[35,119],25,25,"Heinrich Clößner",south),
    motor(29,[15,71],29,29,"Walter von Boltenstern","Army Group Centre"),
    motor(36,[87,118],36,36,"Otto-Ernst Ottenbacher",north),
    motor(60,[92,120],160,160,"Friedrich-Georg Eberhardt","Refitting after the Balkan campaign",{
      note:"Infantry Regiment 120 had previously carried the number 244. The division retained Motorcycle Battalion 160. Neither infantry regiment had a headquarters motorcycle platoon or a motorcycle scout platoon."
    }),

    // 941GCMA is the 31 March return. The 90th's November list is the
    // Afrika special command's 10 November organization, before renaming.
    {
      id:"5lt",n:5,type:"africa",title:"5th Light Division",german:"5. leichte Division",
      date:"31 March 1941",commander:"Johannes Streich",higher:africa,
      reg:[],tank:5,tankBn:2,mg:[2,8],art:false,artBn:"I/75",heavy:false,
      svc:668,rifle:false,recon:3,at:39,pioneer:200,signal:false,
      extra:["200th Regimental Headquarters z.b.V.","605th Self-Propelled Antitank Battalion","606th Antiaircraft Battalion"],
      note:"Regimental Headquarters 200 controlled the two machine gun battalions. The 3rd Panzer Division supplied Panzer Regiment 5 and the first battalion of Artillery Regiment 75. The 5th Light became the 21st Panzer Division on 1 August.",
      source:lex+"leichte%20Panzerdivisionen/5leDiv-R.htm"
    },
    {
      id:"90lt",n:90,type:"africa",title:"Special Purpose Division Africa",german:"Division z.b.V. Afrika",
      short:"z.b.V.",alias:"90th Light Africa Division 90. leichte Afrika-Division 90th Light Infantry Division",
      date:"10 November 1941",commander:"Max Sümmermann",higher:"Panzer Group Africa",
      reg:["155th Rifle Regiment","361st Africa Regiment"],battalions:[3,2],
      art:false,artBn:"361",heavy:false,svc:false,rifle:false,recon:false,at:605,pioneer:900,signal:false,
      extra:["III/255 Infantry Battalion","III/347 Infantry Battalion","300th Special Purpose Battalion “Oases”","580th Mixed Reconnaissance Company","Africa Signal Company z.b.V."],
      note:"The headquarters formed on 26 June as Divisionskommando z.b.V. Afrika. On 10 November it still carried the special-purpose designation. Accounts differ on when it took the number 90. The formation later became the 90th Light Africa Division.",
      source2:"https://www.feldgrau.com/ww2-german-90th-light-africa-division/",
      source:lex+"leichte%20Panzerdivisionen/90leDivR.htm"
    },

    // June SS returns 941GXRB, 941GXRC and 941GXRD. 941GHPR covers the
    // Police Division on 1 August. The later mountain organization of Nord
    // and the 1942 SS armored establishments do not apply to these charts.
    named("reich","Reich",["SS Infantry Regiment “Deutschland”","SS Infantry Regiment “Der Führer”","11th SS Infantry Regiment"],"Paul Hausser",centre2,{
      field:"Field Replacement Battalion “Reich”",source2:army+"41_div-mot_ss-r.html",
      rifle:"SS Motorcycle Battalion “Reich”",extra:["SS Antiaircraft Battalion “Reich”","SS Assault Gun Battery “Reich”"],
      note:"The division used the name Reich in 1941 and adopted Das Reich in May 1942. The Deutschland and Der Führer regiments each formed a 15th Company from two motorcycle platoons and an armored car section."
    }),
    named("totenkopf","Totenkopf",["1st SS Totenkopf Infantry Regiment","2nd SS Totenkopf Infantry Regiment","3rd SS Totenkopf Infantry Regiment"],"Theodor Eicke",north,{
      german:"SS-Totenkopf-Division",source:lex+"SS-Divisionen/SSDivTK-R.htm",
      field:"Field Replacement Battalion “Totenkopf”",source2:army+"41_div-mot_ss-t.html",
      source3:niehorster+"books_gwwii/vol_3-3__20-06-08.pdf#page=29",
      extra:["SS Antiaircraft Battalion “Totenkopf”","SS Assault Gun Battery “Totenkopf” (forming)"],
      note:"The assault gun battery was still forming on 22 June. It joined the division on 23 August. The 2nd Infantry Regiment kept its headquarters pioneer platoon while the 1st and 3rd each had a separate 16th Pioneer Company."
    }),
    named("polizei","Polizei",["1st Police Rifle Regiment","2nd Police Rifle Regiment","3rd Police Rifle Regiment"],"Arthur Mülverstedt","Army Group North",{
      title:"Police Division",german:"Polizei-Division",date:"1 August 1941",type:"ssinf",
      art:"Police Artillery Regiment",heavy:"IV/Polizei",recon:"Police Bicycle Reconnaissance Battalion",
      at:"Police Antitank Battalion",pioneer:"Police Engineer Battalion",signal:"Police Signal Battalion",
      svc:"Police Divisional Supply Column",extra:["Police Antiaircraft Battalion"],
      note:"The division came from the Order Police. Its infantry still used police rifle regiment titles. Formal incorporation into the Waffen-SS followed in 1942."
    }),
    named("wiking","Wiking",["SS Infantry Regiment “Germania”","SS Infantry Regiment “Nordland”","SS Infantry Regiment “Westland”"],"Felix Steiner",south,{
      field:"Field Replacement Battalion “Wiking”",source2:army+"41_div-mot_ss-w.html",
      note:"The three named infantry regiments each had three motorized battalions. The separate Leibstandarte served at brigade strength in 1941."
    }),
    named("nord","Nord",["6th SS Infantry Regiment","7th SS Infantry Regiment","9th SS Infantry Regiment"],"Karl-Maria Demelhuber","Army of Norway · Finland",{
      date:"September 1941",type:"ssinf",at:false,batteries:2,heavy:false,
      source:lex+"GebirgsdivisionenSS/6GebDSS-R.htm",
      note:"Kampfgruppe Nord expanded into a division in 1941. The 9th SS Infantry Regiment left in December. The division received its mountain designation in 1942."
    })
  ];
})();
