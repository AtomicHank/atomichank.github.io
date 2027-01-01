"use strict";
// Read the campaign order of battle alongside the formation charts. A unit
// detached on 1 September can appear in both its parent and its field command.
(() => {
  const sep="1 September 1939";
  const nie="http://niehorster.org/011_germany/";
  const org=name=>nie+"39_organ_army/39_"+name+".html";
  const oob=name=>nie+"39-oob/"+name+".html";
  const border=page=>nie+"books_gwwii/vol_1-3__30-07-07.pdf#page="+page;
  const lex=name=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+name+"-R.htm";
  const holm=name=>"https://www.ww2.dk/ground/"+name+".html";
  const tessin=page=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_14_ocr.pdf#page="+page;

  // Niehorster's 1939/40 mobilization charts include separate regimental
  // and battery numbers, mixed battalion assignments and five-company battalions.
  const mountain=(n,reg,art,svc,commander,details)=>({
    id:n+"geb",n,type:"mountain",date:sep,german:n+". Gebirgs-Division",reg,art,svc,commander,
    battalions:3,mountainBns:2,batteries:2,gunBatteries:[2,2,2],field:true,fieldCompanies:4,
    atCompanies:2,reconMounted:true,reconCompanies:2,pioneerCompanies:3,bridge:"B",
    source:org("mtn-0"+n),source2:oob(n===3?"sud/corps_18":"okh_reserves"),
    higher:n===3?"XVIII Corps · 14th Army":"Army High Command reserve · Army Group South",
    ...details
  });
  const mountains=[
    mountain(1,[98,99,100],79,54,"Ludwig Kübler",{
      signal:54,pioneer:54,at:44,recon:false,atCompanies:3,fieldCompanies:5,
      aaCompany:"6/44",extra:["Motorcycle Company 54"],
      batteries:3,mountainBns:3,heavy:"IV/79",gunBatteries:[3,3,3,3],
      artBattalionNames:["I/79","II/79","III/79","IV/79"],source3:oob("sud/corps_bg_30"),
      note:"The division was moving to Army Group South on 1 September. The chart retains III Battalion of Regiment 100 under its parent regiment. It served with Border Guard Command 30 in Moravia. Antitank Battalion 44 included a light antiaircraft company."
    }),
    mountain(2,[136,137],111,67,"Valentin Feurstein",{
      battalionNames:[["I/136","III/136","I/140"],["I/137","II/137","III/137"]],
      signal:67,pioneer:82,at:55,recon:11,heavy:"I/113",
      artBattalionNames:["I/111","III/111","I/113"],batteryNumbers:[[1,2],[7,8],[1,2]],
      source3:oob("sud/corps_bg_30"),
      note:"Regiment 136 had I and III Battalions and I Battalion of Regiment 140. I Battalion of Regiment 137 served with Border Guard Command 30. The division was still moving south at the start of the campaign."
    }),
    mountain(3,[138,139],112,68,"Eduard Dietl",{
      signal:68,pioneer:83,at:48,recon:12,heavy:"III/112",
      artBattalionNames:["I/112","II/112","III/112"],batteryNumbers:[[1,2],[4,5],[7,8]],
      note:"The division operated with XVIII Corps alongside the 4th Light and 2nd Panzer Divisions. Its artillery had four mountain gun batteries and two heavy howitzer batteries."
    })
  ];

  const cavalrySupport=lex("DivisionseinheitenPanzer/PDEinheiten24");
  const riders=[
    {
      id:"1kavbrig",n:1,type:"cavalry",title:"1st Cavalry Brigade",german:"1. Kavallerie-Brigade",
      brigade:true,date:sep,commander:"Kurt Feldt",higher:"3rd Army · Army Group North",
      reg:[1,2],battalions:1,art:1,artKind:"battalion",batteries:1,gunBatteries:[3],heavy:false,
      svc:40,at:40,atCompany:true,signal:"Signal Company 3/1",signalCompany:true,pioneer:40,pioneerCompany:true,
      recon:false,aaCompany:"5/31",extra:["Bicycle Battalion 1"],
      source:org("kav_01"),source2:oob("nord/03_army"),source3:lex("KavallerieBrig/KavBrig1"),source4:cavalrySupport,
      note:"Each mounted regiment fielded four riding squadrons and two heavy squadrons. The 4th Cavalry Regiment and 1st Armored Reconnaissance Battalion on the mobilization plan did not join. The brigade expanded into the 1st Cavalry Division on 25 October."
    },
    {
      id:"1kav",n:1,type:"cavalry",german:"1. Kavallerie-Division",date:"November 1939",
      commander:"Kurt Feldt",higher:"3rd Army reserve · East Prussia and occupied Poland",
      reg:[1,2],battalions:2,art:1,artKind:"battalion",batteries:1,gunBatteries:[3],heavy:false,
      svc:40,recon:false,at:40,atCompany:true,signal:"Signal Company 3/1",signalCompany:true,
      pioneer:40,pioneerCompany:true,extra:["Bicycle Battalion 1"],
      source:lex("Kavalleriedivisionen/1KavDiv"),source2:lex("ReiterBrigaden/RB2"),source3:cavalrySupport,
      note:"The 1st Cavalry Brigade provided the divisional headquarters and its first two regiments. The squadron arrangement illustrates the expansion in progress. The 2nd Mounted Brigade began organizing in December and completed its move to the division in January."
    },
    {
      id:"2reiter",n:2,type:"cavalry",title:"2nd Mounted Brigade",german:"Reiter-Brigade 2",
      brigade:true,mountedBattalions:true,date:"15 December 1939",commander:"Wolfgang von Waldenfels",
      higher:"Königsbrück · Forming for the 1st Cavalry Division",reg:[21,22],battalions:2,
      art:2,artKind:"battalion",batteries:1,gunBatteries:[2],heavy:false,at:false,pioneer:false,
      signal:false,recon:false,extra:["Signal Squadron"],
      source:lex("ReiterBrigaden/RB2"),source2:lex("Reiterregiment/RR21"),
      source3:lex("ArtAbtReiter/ReiterArtAbt2"),source4:cavalrySupport,
      note:"The brigade formed on 7 December from mounted and heavy elements of divisional reconnaissance battalions. Horse Artillery Battalion 2 joined on 15 December and passed to the division on 22 December. The brigade completed its move to the division by 13 January 1940."
    }
  ];
  const airborne={
    id:"7flieger",type:"airborne",n:7,title:"7th Airborne Division",german:"7. Flieger-Division",
    date:sep,commander:"Kurt Student",higher:"Luftwaffe · Parachute forces",
    reg:[1,2],battalions:[3,2],art:false,recon:false,at:false,pioneer:false,signal:false,
    source:holm("fallschirm/7fldiv"),source2:holm("fallschirm/fjr1"),source3:holm("fallschirm/fjr2"),
    note:"The first regiment received its staff on 1 June. On 26 August it supplied cadres for two battalions of Regiment 2 at Gardelegen and Tangermünde. The second regiment received its own staff and III Battalion in May 1940. This chart covers the parachute battalions."
  };


  const staff={date:sep,reg:[],battalions:0,art:false,at:false,recon:false,pioneer:false,signal:false};
  const sector=(number,...companies)=>({name:"Border Guard Sector "+number,companies,kind:"border"});
  const guards=(name,...companies)=>({name,companies,kind:"guard"});
  const provisional=[
    {
      ...staff,id:"eberhardt",n:0,short:"D",code:"Gr.",type:"inf",provisional:true,
      title:"Group Eberhardt",german:"Gruppe Eberhardt",alias:"Danzig Brigade Eberhard",
      commander:"Friedrich-Georg Eberhardt",higher:"3rd Army · Danzig",
      reg:[1,2],battalions:3,art:"Danzig",artKind:"battalion",batteries:1,gunBatteries:[3],heavy:false,
      extra:["Bicycle Company"],sectors:[{name:"Hacker Border Guard Battalion",companies:[3],kind:"border"}],
      source:border(91),source2:tessin(76),source3:lex("Infanteriedivisionen/60ID"),
      note:"Two Danzig police regiments, each with three battalions, formed the core of this group. Tessin also records six labor service construction companies. On 15 October the two regiments became Infantry Regiments 243 and 244 of the 60th Infantry Division."
    },
    {
      ...staff,id:"loetzen",n:0,short:"L",code:"Fest.",type:"inf",provisional:true,landwehr:true,brigade:true,
      title:"Lötzen Fortress Brigade",german:"Brigade Lötzen",commander:"Otto Ottenbacher",
      higher:"Group Brand · 3rd Army",reg:[161,162],battalions:4,
      art:161,batteries:2,heavy:false,gunBatteries:[3,3],recon:161,reconCompany:true,
      pioneer:161,pioneerCompanies:1,bridge:false,signal:161,signalCompany:true,
      sectors:[sector(41,3,2,2)],source:border(87),source2:tessin(158),source3:oob("nord/corps_brand"),
      note:"The brigade mobilized on 16 August. Its two Landwehr regiments each fielded four battalions. The artillery follows the two battalions in Tessin. Niehorster also shows a third battalion with three batteries. On 1 November the brigade supplied the nucleus of the 311th Infantry Division."
    }
  ];
  // Each array follows the numbered subsectors on the original chart, starting at I.
  const command=(id,n,title,german,commander,higher,page,sectors,details)=>({
    ...staff,id,n,type:"special",title,german,commander,higher,sectors,
    code:n?"Grz.":details.brigade?"Brig.":"Fest.",
    source:border(page),source2:border(93),source3:border(94),source4:border(15),...details
  });
  const borderCommand=(n,...args)=>command("bg"+n,n,"Border Guard Command "+n,"Grenzschutz-Abschnitts-Kommando "+n,...args);
  const commands=[
    borderCommand(9,"Hans von Sommerfeld","VI Corps · 5th Army · Lower Rhine",77,[
      sector(6,3,3),sector(16,2,3,2)
    ],{note:"The Lingen and Coesfeld sectors covered the Dutch frontier. On 15 October the headquarters provided the staff for Division 526."}),
    borderCommand(15,"Wolf Schede","3rd Army · Allenstein",83,[
      sector(1,2,2,4),sector(11,4,4,4),sector(21,4,4,4),sector(31,2,2,3)
    ],{extra:["Independent Border Guard Company"],source5:oob("nord/corps_bg_15"),
      note:"Four sectors covered the southern frontier of East Prussia. On 1 November the command became the 521st Infantry Division."}),
    borderCommand(30,"Erwin Engelbrecht","14th Army · Moravia",85,[
      guards("Landesschützen Regiment 4",4,4,4,4,4),guards("Landesschützen Regiment 5",4,4,4,4)
    ],{source5:oob("sud/corps_bg_30"),fieldFormation:true,attachments:[["III/135","45id"],["I/137","2geb"],["III/100","1geb"]],
      note:"The planned Border Guard Regiments 300 to 303 did not mobilize. The command drew on two guard regiments and battalions detached from the 45th Infantry and the 1st and 2nd Mountain Divisions."}),
    command("aachen",0,"Aachen Fortress Command","Kommandantur der Befestigungen bei Aachen","Karl Spang","5th Army · Eifel",76,[
      sector(26,3,3,3),sector(36,3,3),sector(46,3,3),sector(56,2,3),sector(66,3,3),sector(76,2,2)
    ],{short:"A",note:"The chart covers the six local border sectors. The separate headquarters of Border Guard Command 9 directed the Lingen and Coesfeld sectors."}),
    command("trier",0,"Trier Fortress Command","Kommandantur der Befestigungen bei Trier","Franz Mattenklott","5th Army · Eifel",75,[
      sector(112,2,3,3),sector(122,3,2,2)
    ],{short:"T",fieldFormation:true,reg:["Border Infantry Regiment 124"],battalions:3,mixedRifles:true,igLight:8,
      source5:lex("Infanteriedivisionen/72ID"),
      note:"Border Infantry Regiment 124 had three battalions in addition to the two local sectors. The Trier command raised the 72nd Infantry Division in September."}),
    command("netze",0,"Netze Brigade","Brigade Netze","","III Corps · 4th Army",70,[
      sector(12,2,3),sector(22,3,3)
    ],{short:"N",brigade:true,note:"Border Guard Command 2 provided Sectors 12 and 22 for the Netze Brigade."}),
    command("koenigsberg",0,"Königsberg Fortress Command","Festung Königsberg","Albrecht Brand","Group Brand · 3rd Army",88,[
      sector(51,2,4,3),sector(61,6,2,4)
    ],{short:"K",source5:oob("nord/corps_brand"),extra:["Fortress Pioneer Battalion 1","Staff 131","Staff 132","Staff 133","Staff 151","Staff 153"],
      note:"Brand also commanded the group that included the Lötzen and Goldap brigades. These sectors belonged to the fortress command."}),
    command("goldap",0,"Goldap Brigade","Brigade Goldap","Hans-Erich Nolte","Group Brand · 3rd Army",89,[
      sector("Gumbinnen",2,3,3,2),guards("Insterburg Guard Group",4,4,4)
    ],{short:"G",fieldFormation:true,brigade:true,source5:oob("nord/corps_brand"),reg:["Landwehr Regiment 152"],battalions:3,
      landwehr:true,regAT:true,pioneer:131,pioneerCompanies:3,signal:131,at:521,art:161,artKind:"battalion",
      note:"The brigade chart places border guards from Gumbinnen and guards from Insterburg alongside the three battalions of Landwehr Regiment 152."})
  ];
  // The August renumbering preceded mobilization. Regiment station histories
  // identify individual local flak groups, with no assumption of a fixed count.
  const defense=(n,commander,location,nums,note)=>({
    ...staff,id:n+"lvk",n,type:"special",flak:true,title:"Air Defense Command "+n,
    german:"Luftverteidigungskommando "+n,commander,higher:"Luftwaffe · "+location,
    reg:nums.map(i=>"Flak Regiment "+i),source:holm("flak/"+n+"lvkdo"),
    ...Object.fromEntries(nums.map((i,j)=>["source"+(j+2),holm("flak/flargt"+i)])),note
  });
  const airDefense=[
    defense(1,"Gerhard Hoffmann","Berlin",[12],"Regiment 12 directed the southeastern Berlin flak group. This entry identifies a local headquarters within the capital’s wider defenses."),
    defense(2,"Walter Feyerabend","Leipzig",[13,33,43],"The former Command 3 became Command 2 on 1 August. The local groups covered Leipzig, Halle and Leuna, and Dessau."),
    defense(3,"Ottfried Sattler","Hamburg",[6],"The former Command 6 became Command 3 on 1 August. Regiment 6 directed the northern Hamburg group."),
    defense(4,"Kurt Steudemann","Rhine and Ruhr",[4,14,24,44],"The local headquarters covered Dortmund, Cologne, Düsseldorf and Essen."),
    defense(5,"Job Odebrecht","Frankfurt am Main",[29,49],"The two identified local groups covered Frankfurt and Mannheim."),
    defense(6,"Alexander Kolb","Hannover",[],"The former Stettin Command 2 became Command 6 on 1 August. The headquarters history gives no September regimental list."),
    defense(8,"Hans Jürgen Witzendorff","Hannover",[],"The Luftwaffe formed this staff on 1 September. Its later assignment in Schleswig-Holstein falls outside this snapshot.")
  ];
  window.DESpecial39=[...mountains,...riders,airborne,...provisional,...commands,...airDefense];
})();
