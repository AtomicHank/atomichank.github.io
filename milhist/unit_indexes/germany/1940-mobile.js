"use strict";
// The western campaign uses the opening order of battle. The year-end
// records describe new formations and conversions, often still in training.
(() => {
  const may = "10 May 1940", december = "31 December 1940";
  const army = "http://niehorster.org/011_germany/40_organ_army/";
  const book = page => "http://niehorster.org/011_germany/books_gwwii/vol_2-1__28-07-07.pdf#page="+(page+4);
  const naf = file => "https://www.generalstaff.org/NAF/Pt_I_1939-1940/"+file+".pdf";
  const lex = "https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const xix = "XIX Motorized Corps · Panzer Group Kleist";
  const xli = "XLI Motorized Corps · Panzer Group Kleist";
  const xiv = "XIV Motorized Corps · Panzer Group Kleist";
  const xvi = "XVI Motorized Corps · 6th Army";
  const xv = "XV Motorized Corps · 4th Army";

  // Niehorster, vol. 2/I, pp. 21–30. Each May battalion had two light
  // companies and one medium. The variants distinguish the original
  // special, modified special, older standard, and Czech establishments.
  // Regiment 33 was mixed: I used special, II used standard.
  // The separate battalions 65, 66 and 67 keep their own numbers.
  function tank(reg,variant,kit="pzIII",independent=false,bns=independent?1:2) {
    return {reg,bns,variant,kit,independent};
  }
  // Rifle layout by regiment, one string per battalion (p. 31).
  // M motorized rifle, A armored rifle, C motorcycle, G machine gun,
  // H heavy company. The letters describe types and the company counts.
  // cycleLayout uses the same notation for a separate motorcycle battalion.
  const placement = " The halftrack company’s placement is illustrative. Niehorster confirms one in the division but could not identify its number.";
  function panzer(n,commander,higher,tanks,rifleLayout,art,svc,recon,at,pioneer,signal,detail) {
    const reg=Object.keys(rifleLayout).map(Number);
    return {
      id:n+"pz",n,type:"panzer",date:may,commander,higher,tanks,rifleLayout,reg,
      battalions:rifleLayout[reg[0]].length,art,svc,recon,at,pioneer,signal,
      batteries:2,heavy:false,rifle:false,field:false,atCompanies:[6,7,8].includes(n)?2:3,
      source:army+"div-pz_"+String(n).padStart(2,"0")+".html",
      source2:naf("940gxp"+"abcdefghij"[n-1]),source3:book(31),...detail,
      note:detail.note+(n===1?"":placement)
    };
  }
  // A late division's establishment describes the conversion in progress.
  // The kit is a representative profile, not an inventory at the depot.
  function forming(n,commander,higher,reg,tanks,art,svc,rifle,recon,at,pioneer,signal,note,detail={}) {
    return {
      id:n+"pz",n,type:"panzer",date:december,commander,higher,reg,tanks,
      battalions:2,art,batteries:2,heavy:"III/"+art,svc,rifle,recon,at,pioneer,signal,
      field:false,source:lex+"Panzerdivisionen/"+n+"PD-R.htm",
      source2:lex+"DivisionseinheitenPanzer/PDEinheiten"+n+"-R.htm",
      note,...detail
    };
  }
  // Motorized infantry retained two three-battalion infantry regiments.
  // Vol. 2/I, pp. 48–51, shows the May battalion numbers individually.
  function motor(n,commander,higher,reg,date,detail) {
    const svc=n===60?160:n;
    return {
      id:n+"mot",n,type:"mot",date,commander,higher,reg,battalions:3,
      svc,art:svc,batteries:2,heavy:"III/"+svc,rifle:false,recon:svc,at:svc,
      pioneer:svc,signal:svc,field:false,atCompanies:date===may&&n!==20?2:3,bridges:["B"],
      source:lex+"Infanteriedivisionen/"+n+"ID-R.htm",
      ...(date===may?{source2:army+"div-mot.html",source3:naf("940gxma")}:{}),...detail
    };
  }
  const pr = number => lex+"Panzerregimenter/PR"+number+"-R.htm";
  const ar = number => lex+"ArtReg/AR"+number+"-R.htm";
  const units = number => lex+"Divisionseinheiten/IDEinheiten"+number+"-R.htm";
  const xxiv = "XXIV Corps · 2nd Army";
  const xlvi = "XLVI Motorized Corps · 11th Army";
  const xlvii = "XLVII Motorized Corps · 11th Army";
  window.DEMobile40=[
    panzer(1,"Friedrich Kirchner",xix,[tank(1,"special"),tank(2,"modified")],
      {1:["CAAGH","CAAGH","AAAGH"]},73,81,4,37,37,37,{
        tankBrigade:1,rifle:1,cycleLayout:"CCGH",heavyIG:702,heavy:"II/56",
        bridges:["B"],bridgeEquipment:2,
        note:"Rifle Regiment 1 had seven armored rifle companies across three battalions. Panzer Regiment 1 followed the original special establishment. Regiment 2 followed the February revision."
      }),
    panzer(2,"Rudolf Veiel",xix,[tank(3,"modified"),tank(4,"modified")],
      {2:["CMMGH","CMMGH","AMMGH"]},74,82,5,38,38,38,{
        tankBrigade:2,rifle:2,cycleLayout:"CCCGH",heavyIG:703,heavy:"I/110",bridges:["K"],
        note:"Motorcycle Battalion 2 had three motorcycle companies. The first battalion of Artillery Regiment 110 supplied the heavy guns and howitzers."
      }),
    panzer(3,"Horst Stumpff",xvi,[tank(5,"standard"),tank(6,"standard")],
      {3:["CMMGH","CMMGH","AMMGH"]},75,83,3,39,39,39,{
        tankBrigade:3,rifle:3,cycleLayout:"CCGH",atReduced:true,artNumbers:["II","III"],
        bridges:["B"],bridgeEquipment:2,
        note:"Panzer Regiments 5 and 6 still relied heavily on Panzer I and II tanks. The artillery regiment fielded its second and third battalions. The division later transferred Panzer Regiment 5 to North Africa."
      }),
    panzer(4,"Johann Joachim Stever",xvi,[tank(35,"standard"),tank(36,"standard")],
      {12:["AMMH","CMMH"],33:["MMMG","CMMG"]},103,84,7,49,79,79,{
        tankBrigade:5,atReduced:true,bridges:["B"],
        note:"Regiment 12 put heavy weapons in its battalions. Regiment 33 kept separate regimental gun and antitank companies. Panzer Regiment 36 transferred to the new 14th Panzer Division in the autumn."
      }),
    panzer(5,"Max von Hartlieb-Walsporn",xv,[tank(15,"standard"),tank(31,"standard")],
      {13:["CAMH","CMMH"],14:["CMMH","CMMH"]},116,85,8,53,89,77,{
        tankBrigade:8,heavyIG:704,bridges:["B","K"],
        note:"Each of the four rifle battalions contained a motorcycle company. Panzer Regiment 15 later provided the armored nucleus of the 11th Panzer Division."
      }),
    panzer(6,"Werner Kempf",xli,[tank(11,"czech","pz35"),tank(65,"czech","pz35",true)],
      {4:["AMMG","MMMG","MMMG"]},76,57,57,41,57,82,{
        rifle:6,cycleLayout:"CCCG",bridges:["B"],bridgeEquipment:2,
        note:"Panzer Regiment 11 and the separate 65th Panzer Battalion used Czech-built Panzer 35(t) tanks. The machine gun companies also controlled antitank platoons."
      }),
    panzer(7,"Erwin Rommel",xv,[tank(25,"czechMixed","pz38"),tank(66,"czechMixed","pz38",true)],
      {6:["AMMH","MMMH"],7:["MMMH","MMMH"]},78,58,37,42,58,83,{
        rifle:7,cycleLayout:"CCH",heavyIG:705,bridges:["B"],bridgeEquipment:2,
        note:"The division was still converting to the Panzer 38(t). Panzer I tanks filled gaps in the light companies. Reconnaissance Battalion 37 substituted a second infantry gun platoon for its antitank platoon."
      }),
    panzer(8,"Erich Brandenberger",xli,[tank(10,"czech","pz38"),tank(67,"czech","pz38",true)],
      {8:["AMMG","MMMG","MMMG"]},80,59,59,43,59,84,{
        rifle:8,cycleLayout:"CCCG",bridges:["B"],
        note:"Two battalions of Panzer Regiment 10 and the separate 67th Panzer Battalion used the Panzer 38(t). Rifle Regiment 8 had three battalions in May."
      }),
    panzer(9,"Alfred Ritter von Hubicki","XXVI Corps · 18th Army",[tank(33,"mixed")],
      {10:["AMMH","MMMH"],11:["MMMH","MMMH"]},102,60,9,50,86,85,{
        heavyIG:701,reconRegiment:true,bridges:["B"],
        note:"Panzer Regiment 33 had two different battalions. The first came from the demonstration battalion and used the special establishment. The second retained the older organization. Reconnaissance Regiment 9 grouped motorcycle and armored car companies in separate battalions."
      }),
    panzer(10,"Ferdinand Schaal",xix,[tank(7,"modified"),tank(8,"modified")],
      {69:["CMMG","CMMG"],86:["AMMG","MMMG"]},90,90,90,"Lehr Antitank Battalion",49,90,{
        tankBrigade:4,heavyIG:706,heavy:"I/105",bridges:["B","K"],
        note:"The rifle regiments retained their own infantry gun and antitank companies. Nafziger and Niehorster’s division diagram identify the attached heavy artillery battalion as I/105. Niehorster’s artillery table lists I/100."
      }),

    // The late divisions are dated separately from the donors in May.
    forming(11,"Ludwig Crüwell","XIV Motorized Corps · 12th Army · Poland",
      [110,111],[tank(15,"forming")],119,61,61,231,61,209,341,
      "The division grew from the 11th Rifle Brigade in August. Panzer Regiment 15 came from the 5th Panzer Division. The 341st Signal Battalion kept its number until 1943."),
    forming(12,"Josef Harpe",xlvi+" · Stettin",
      [5,25],[tank(29,"forming","pz38",false,3)],2,2,22,2,2,32,2,
      "The 2nd Motorized Infantry Division began converting on 5 October. It formally became the 12th Panzer Division on 10 January 1941. Panzer Regiment 29 was still organizing at Sagan and completed its conversion on 1 April 1941.",
      {title:"12th Panzer Division (forming)",german:"12. Panzer-Division in Aufstellung",source3:pr(29)}),
    forming(13,"Friedrich-Wilhelm von Rotkirch und Panthen","Training Staff I · Romania",
      [66,93],[tank(4,"forming")],13,13,43,"Training Reconnaissance Battalion R","Training Antitank Battalion R",4,13,
      "The 13th Motorized Infantry Division began converting in October. Panzer Regiment 4 came from the 2nd Panzer Division and served as Lehr-Panzer-Regiment 4. The headquarters used the cover name Lehrstab R I in Romania.",{source3:pr(4)}),
    forming(14,"Heinrich von Prittwitz und Gaffron",xlvi,
      [103,108],[{...tank(36,"forming"),light:3}],4,4,64,40,4,13,4,
      "Conversion of the 4th Infantry Division began on 15 August and ran through 12 December. Panzer Regiment 36 joined on 11 October with three light companies and one medium company in each battalion.",{source3:pr(36)}),
    forming(15,"Friedrich Kühn",xxiv,
      [104,115],[tank(8,"forming")],33,33,15,33,33,33,33,
      "The 33rd Infantry Division began converting in November. Panzer Regiment 8, earmarked for the division, spent the end of December in Dijon and moved to Germany in early 1941. Signal Battalion 33 served until the 78th replaced it in 1941.",{source3:pr(8)}),
    forming(16,"Hans-Valentin Hube","Training Staff II · Romania",
      [64,79],[tank(2,"forming")],16,16,16,16,16,16,16,
      "The conversion began on 1 November with elements of the 16th Infantry Division and Panzer Regiment 2 from the 1st Panzer Division. A separate motorized division also carried the number 16."),
    forming(17,"Hans-Jürgen von Arnim",xxiv,
      [40,63],[tank(39,"forming")],27,27,17,27,27,27,27,
      "The 27th Infantry Division began converting in November. Panzer Regiment 39 formed with two battalions. Its third battalion joined in June 1941.",{source3:pr(39)}),
    forming(18,"Walther Nehring",xlvi,
      [52,101],[tank(18,"forming"),tank(28,"forming")],88,88,18,88,88,98,88,
      "The division began forming in October. Panzer Regiment 28 formed on 6 December. Its two battalions went to Panzer Regiments 6 and 18 when it disbanded in March 1941.",{source3:pr(28)}),
    forming(19,"Otto von Knobelsdorff",xlvii,
      [73,74],[tank(27,"forming","pz38",false,3)],19,19,19,19,19,19,19,
      "The 19th Infantry Division began converting in November. Panzer Regiment 27 formed at Paderborn from the 11th and 25th tank replacement battalions. The tank profiles illustrate the regiment’s subsequent equipment.",{source3:pr(27)}),
    forming(20,"Horst Stumpff",xlvii,
      [59,112],[tank(21,"forming","pz38",false,3)],92,92,20,92,92,92,92,
      "Formation began on 15 October. Panzer Regiment 21 trained at Stuttgart-Vaihingen and Böblingen with a mixed fleet of captured French wheeled vehicles. The tank profiles illustrate its subsequent equipment.",{source3:pr(21)}),

    // The 940GXMA summary lists only I and II under each regiment,
    // but its detailed organization and all four individual diagrams
    // in Niehorster show three infantry battalions per regiment.
    motor(2,"Paul Bader",xli,[5,25],may,{
      artNumbers:["I","III"],heavy:"I/38",pioneer:32,
      note:"Artillery Regiment 2 fielded its first and third battalions alongside the first battalion of Artillery Regiment 38. On 5 October the division began its conversion into the 12th Panzer Division."
    }),
    motor(13,"Friedrich-Wilhelm von Rotkirch und Panthen",xiv,[66,93],may,{
      heavy:"I/49",pioneer:4,
      note:"Infantry Regiment 33 had gone to the 4th Panzer Division. Regiments 66 and 93 each had three battalions in May. Both gave up their third battalions during the October conversion to the 13th Panzer Division."
    }),
    motor(20,"Mauritz von Wiktorin","Army Group B",[76,90],may,{
      artNumbers:["II","III"],heavy:"I/56",
      note:"The second and third battalions of Artillery Regiment 20 served with the first battalion of Artillery Regiment 56. The divisional antitank battalion had three companies. The other three Army motorized divisions in May each had two."
    }),
    motor(29,"Willibald von Langermann und Erlencamp",xiv,[15,71],may,{
      heavy:"I/65",source:book(51),
      note:"Niehorster’s summary table lists Infantry Regiment 77. His individual diagram on page 51 and Nafziger’s 10 May roster identify Regiment 71. The chart follows those two records."
    }),
    motor(3,"Paul Bader",xlvi,[8,29],december,{
      rifle:53,recon:53,
      note:"The 3rd Infantry Division began motorizing on 27 October. It transferred most of Infantry Regiment 50 to the 111th Infantry Division. Its reconnaissance and motorcycle battalions both carried the number 53."
    }),
    motor(10,"Friedrich-Wilhelm von Loeper",xxiv,[20,41],december,{
      rifle:40,source2:units(10),
      note:"Infantry Regiment 85 and the third battalion of Artillery Regiment 10 went to the 5th Mountain Division. Machine Gun Battalion 6 became Motorcycle Battalion 40 on 15 November. The division completed its conversion in May 1941."
    }),
    motor(14,"Friedrich Fürst",xlvii,[11,53],december,{
      rifle:54,source2:lex+"DivisionseinheitenPanzer/PDEinheiten18-R.htm",source3:units(14),
      note:"Motorization began on 15 October. Infantry Regiment 101 went to the 18th Panzer Division, which transferred an armored car company to Reconnaissance Battalion 14 in November."
    }),
    motor(16,"Friedrich-Wilhelm von Chappuis","XXXIX Motorized Corps · 1st Army · France",[60,156],december,{
      rifle:165,recon:341,art:146,heavy:"III/146",svc:66,at:228,pioneer:675,signal:228,source2:ar(146),
      note:"The new motorized division formed at Sennelager on 6 August using the headquarters of the former 228th Infantry Division and elements of the 16th Infantry Division. Artillery Regiment 146 formed in October. The division moved to the Paris area in December."
    }),
    motor(18,"Friedrich-Carl Cranz",xlvi,[30,51],december,{
      rifle:38,source2:units(18),
      note:"The division returned from France in September and adopted its motorized designation on 1 November. On 18 November the third battalion of Infantry Regiment 51 and elements of the reconnaissance battalion formed Motorcycle Battalion 38."
    }),
    motor(25,"Heinrich Clößner",xxiv,[35,119],december,{
      rifle:25,source2:ar(25),source3:units(25),
      note:"The conversion began on 15 November and continued until March 1941. Infantry Regiment 13 went to the 4th Mountain Division. Heavy Artillery Battalion 626 became the third battalion of Artillery Regiment 25."
    }),
    motor(36,"Otto-Ernst Ottenbacher",xxiv,[87,118],december,{
      rifle:36,source2:ar(36),source3:units(36),
      note:"Motorization began on 1 November. Infantry Regiment 70 transferred to the 111th Infantry Division. Machine Gun Battalion 11 became Motorcycle Battalion 36 on 9 November. The first battalion of Artillery Regiment 72 became the new heavy battalion of Artillery Regiment 36."
    }),
    motor(60,"Friedrich-Georg Eberhardt","XL Motorized Corps · 12th Army · Poland",[92,120],december,{
      rifle:160,source2:lex+"Infanterieregimenter/IR120-R.htm",source3:units(60),
      note:"The division received its motorized designation on 15 August. Infantry Regiment 244 became Regiment 120 on 15 September. The individual unit histories date the formation of Reconnaissance Battalion 160 to 1 August and Motorcycle Battalion 160 to 7 August. They merged in April 1942."
    }),

    // The division diagrams take precedence over 940GEAH's generic
    // SS establishment. The Police Division was a second-wave formation.
    {
      id:"ssvt",n:0,type:"ss",title:"SS Special Purpose Division",german:"SS-Verfügungs-Division",
      alias:"SS-VT SS Verfügungstruppe SS Division Reich",date:may,commander:"Paul Hausser",higher:"Army High Command reserve · Münster",
      reg:["SS Regiment “Deutschland”","SS Regiment “Germania”","SS Regiment “Der Führer”"],battalions:3,
      art:"SS-V Artillery Regiment",batteries:3,heavy:false,svc:"SS-V Supply Troops",
      rifle:false,recon:"SS-V Reconnaissance Battalion",at:"SS-V Antitank Battalion",atCompanies:3,
      pioneer:"SS-V Pioneer Battalion",signal:"SS-V Signal Battalion",bridges:["B"],field:false,
      extra:["SS Antiaircraft Battalion"],
      note:"The headquarters remained in reserve at Münster until 12 May. Regiment Der Führer operated with X Corps in the Netherlands. In December Germania transferred to the new SS Division Wiking and the 11th SS Infantry Regiment took its place. The division received the name Reich on 21 December.",
      source:army+"div-mot_ss-v.html",source2:book(62),source3:lex+"SS-Divisionen/SSDivVT-R.htm"
    },
    {
      id:"sstotenkopf",n:0,type:"ss",title:"SS Division “Totenkopf”",german:"SS-Totenkopf-Division",
      date:may,commander:"Theodor Eicke",higher:"Army High Command reserve · Kassel",
      reg:["1st SS Totenkopf Infantry Regiment","2nd SS Totenkopf Infantry Regiment","3rd SS Totenkopf Infantry Regiment"],battalions:3,
      art:"SS Artillery Regiment “Totenkopf”",batteries:3,heavy:false,svc:"SS Totenkopf Supply Troops",
      rifle:false,recon:"SS Totenkopf Reconnaissance Battalion",at:"SS Totenkopf Antitank Battalion",atCompanies:3,
      pioneer:"SS Totenkopf Pioneer Battalion",signal:"SS Totenkopf Signal Battalion",bridges:["B"],field:false,
      note:"The division left reserve on 17 May. The reconnaissance battalion included a platoon of six Panzer 35(t) tanks. The first artillery battalion used Czech 80 mm field guns. The fourth, heavy battalion was still training and joined in July.",
      source:army+"div-mot_ss-t.html",source2:book(71),source3:naf("940geaj")
    },
    {
      id:"sspolizei",n:0,type:"ssinf",title:"Police Division",german:"Polizei-Division",
      date:may,commander:"Karl Pfeffer-Wildenbruch",higher:"Army High Command reserve · Tübingen",
      wave:2,reg:["1st Police Rifle Regiment","2nd Police Rifle Regiment","3rd Police Rifle Regiment"],battalions:3,
      regRecon:"bicycle",regBand:false,bridge:false,
      art:300,batteries:3,heavy:"IV/300",svc:300,rifle:false,recon:false,at:"Police Antitank Battalion",
      pioneer:"Police Pioneer Battalion",signal:300,bridges:[],field:false,extra:["Police Bicycle Company"],
      note:"The Order Police supplied the infantry, antitank and pioneer units. The Army provided the 300-series artillery, signals and supply units. Each rifle regiment had eight Czech 81 mm mortars in place of an infantry gun company. A single bicycle company handled reconnaissance. The division joined the Waffen-SS in 1942.",
      source:army+"div-inf_2-welle.html",source2:naf("940geaj")
    },
    {
      id:"sswiking",n:0,type:"ss",title:"SS Division “Wiking” (forming)",german:"SS-Division “Wiking”",
      alias:"SS Division Germania",date:december,commander:"Felix Steiner",higher:"Formation and training · Germany",
      reg:["SS Infantry Regiment “Germania”","SS Infantry Regiment “Nordland”","SS Infantry Regiment “Westland”"],battalions:3,
      art:"SS Artillery Regiment “Wiking”",batteries:3,heavy:false,svc:"SS Wiking Supply Troops",
      rifle:false,recon:"SS Wiking Reconnaissance Battalion",at:"SS Wiking Antitank Battalion",atCompanies:3,
      pioneer:"SS Wiking Pioneer Battalion",signal:"SS Wiking Signal Battalion",field:false,
      note:"Formation began on 9 November under the name Germania. The existing Germania regiment joined the new Nordland and Westland regiments. The division took the name Wiking on 21 December. The battalion and company layouts illustrate the intended organization while the units were still forming.",
      source:lex+"SS-Divisionen/SSDivWiking-R.htm",source2:lex+"SS-Divisionen/SSDivVT-R.htm"
    }
  ];
})();
