"use strict";
(()=>{
  const {R,G}=window.Century;
  const zap=["Internet Encyclopedia of Ukraine · Zaporozhian Corps","https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CZ%5CA%5CZaporozhianCorps.htm"];
  R("independence",1918,"Z","Separate Zaporozhian Detachment","inf","brigade","Ukrainian National Republic",
    "Brigadier General Kostiantyn Prisovsky brought several small formations together in February. Within weeks the detachment grew to brigade and then division strength.",[zap],[
      G("Original units",["inf|bn|1|First infantry battalion","inf|bn|2|Second infantry battalion","cav|bn|C|Cavalry battalion","art|co|A|Artillery battery","train|list|S|Support units"])
    ],"9 February 1918");
  R("independence",1918,"Z","Separate Zaporozhian Division","inf","division","Left-Bank Ukraine",
    "Oleksander Natiiv led the expanded formation. The infantry headings identify the regiments by commander.",[zap],[
      G("Infantry",["Oleksander Zahrodsky","Petro Bolbochan","Oleksander Shapoval","Volodymyr Sikevych"].map((name,i)=>`inf|reg|${i+1}|${name}’s infantry regiment`)),
      G("Mounted and technical units",["cav|reg|C|Cavalry regiment|Vsevolod Petriv","pioneer|reg|E|Engineer regiment|O. Kozma","art|reg|A|Artillery regiment|O. Parfeniv","art|reg|M|Mobile artillery regiment|Oleksa Almazov","recon|list|AC|Armoured car regiment|O. Boldyriv","air|list|Av|Aviation regiment|M. Baraniv"])
    ],"March–April 1918");
  R("independence",1919,"3","3rd Iron Rifle Division","inf","division","Army of the Ukrainian National Republic",
    "The division formed in June and earned the name Iron in August. At its peak it fielded about 2,200 infantry and 150 cavalry.",
    [["Internet Encyclopedia of Ukraine · Third Iron Rifle Division","https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CT%5CH%5CThirdIronRifleDivisionoftheArmyoftheUkrainianNationalRepublic.htm"]],[
      G("Rifle regiments",["inf|reg|7|7th Rifle Regiment","inf|reg|8|8th Rifle Regiment","inf|reg|9|9th Rifle Regiment"]),
      G("Divisional units",["cav|reg|C|Cavalry regiment","art|reg|A|Sich Riflemen light artillery regiment","pioneer|list|T|Technical unit","inf|list|R|Reserves"])
    ],"August 1919");

  const army=["Internet Encyclopedia of Ukraine · Ukrainian Galician Army","https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CU%5CK%5CUkrainianGalicianArmy.htm"];
  const sector="galicia",date="1919";
  const corps=[
    ["I","Kaminka-Strumylova",[[5,"Sokal"],[6,"Rava"],[9,"Uhniv"],[10,"Yaniv"]]],
    ["II","Bibrka",[[1,"Ukrainian Sich Riflemen"],[2,"Kolomyia"],[3,"Berezhany"],[4,"Zolochiv"]]],
    ["III","Stryi",[[7,"Lviv"],[8,"Sambir"],["M","Mountain"],[11,"Stryi"]]]
  ];
  const brigade=name=>name+" Brigade";
  R(sector,1919,"UHA","Ukrainian Galician Army","army","army","Eastern Galicia",
    "The three corps changed composition during the campaign. The Mountain Brigade withdrew in May and the Stryi Brigade formed in June. Follow the brigade links for recorded battalion and company structures.",
    [army],corps.map(([num,hq,units])=>G(`${num} Corps · ${hq}`,units.map(([id,name])=>`inf|list|${id}|${brigade(name)}`),"command","corps",num)),date);
  const field="art|reg|A|Field artillery regiment|Representative battery grouping|0|4";
  const horse="cav|co|C|Cavalry troop";
  function formation(num,name,station,note,ref,n,extras,regiments=false,commanders=[]){
    const units=Array.from({length:n},(_,i)=>regiments?`inf|reg|${i+1}|Infantry regiment ${i+1}|||4`:
      `inf|bn|${i+1}|Infantry battalion ${i+1}|${commanders[i]||"Four companies"}||4`);
    const title=brigade(name);
    R(sector,1919,num,title,"inf","brigade",station,[note,"Each kurin had four companies, called sotni. Numbers on unnamed subunits indicate position in the diagram."],
      [army,["Internet Encyclopedia of Ukraine · "+title,`https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5C${ref[0].toUpperCase()}%5C${ref[1].toUpperCase()}%5C${ref}BrigadeoftheUkrainianGalicianArmy.htm`]],
      [G("Infantry",units),G("Other brigade units",extras)],date);
  }
  formation(5,"Sokal","I Corps · Sokal","The Northern Group provided the nucleus of this brigade of roughly 6,000 men.","Sokal",3,[horse,"pioneer|co|E|Engineer company",field]);
  formation(6,"Rava","I Corps · Rava-Ruska","The brigade formed in January from the Rava-Ruska Group and mustered about 2,800 men.","Rava",3,[horse,field]);
  formation(10,"Yaniv","I Corps · Yaniv","Also known as the Yavoriv Brigade, this formation came from Andrii Dolud’s Northern Group.","Yaniv",4,["mg|co|MG|Machine gun company","pioneer|co|T|Technical company"]);
  formation(2,"Kolomyia","II Corps · Stare Selo Group","The Stare Selo Group became a brigade in January. Its infantry fought in three regiments.","Kolomyia",3,[field],true);
  formation(4,"Zolochiv","II Corps · Eastern Group","Two artillery regiments supported the four infantry battalions.","Zolochiv",4,["mg|co|MG|Cavalry machine gun company",field.replace("|A|","|1|"),field.replace("|A|","|2|")]);
  formation(7,"Lviv","III Corps · Southern Group","The brigade formed in January from the Southern Group and fought at Chortkiv in June.","Lviv",2,[field],true);
  formation(8,"Sambir","III Corps · Rudky Group","After the separation of two combat groups in May, the brigade had about 2,000 men in June.","Sambir",4,[field.replace("Representative battery grouping","Captain O. Bradner")],false,["Lieutenant A. Tarnavsky","Captain Osyp Stanimir","Captain D. Bizanz","Lieutenant M. Pidhirny"]);
  formation(11,"Stryi","III Corps · Stryi","Elements of two combat groups formed this brigade in June. It reached about 2,400 men in August.","Stryi",4,[field,"inf|list|R|Reserve units"]);
  R("republic",1992,"UN","Ukrainian contingent · UNPROFOR","command","command","Sarajevo, Bosnia and Herzegovina",
    "The 93rd Guards Motor Rifle Division provided the base for Ukraine’s first United Nations peacekeeping battalion. It deployed to Sarajevo in July.",
    [["Suspilne Mediatek · Sarajevo, 1992","https://mediateka.suspilne.media/en/media/15086"],["Defence Intelligence of Ukraine · 240th Battalion","https://gur.gov.ua/en/content/u-dnipri-vidbulysia-urochystosti-z-nahody-25-i-richnytsi-formuvannia-pershoho-ukrainskoho-myrotvorchoho-batalionu"]],[
      G("Ukrainian peacekeepers",["inf|bn|240|240th Separate Special Battalion"])
    ],"July 1992");
  R("republic",2000,24,"24th Mechanised Division","mech","division","Yavoriv",
    "Ukraine took over the former Soviet motor rifle division in 1992. This roster shows its regiments and support battalions before conversion to a brigade in 2003.",
    [["24th Mechanized Brigade · Order of battle in 2000","https://en.wikipedia.org/wiki/24th_Mechanized_Brigade_%28Ukraine%29"]],[
      G("Manoeuvre regiments",["mech|reg|7|7th Mechanised Regiment","mech|reg|274|274th Mechanised Regiment","mech|reg|310|310th Mechanised Regiment","armor|reg|181|181st Separate Tank Regiment"]),
      G("Divisional troops",["art|reg|849|849th Artillery Regiment","signal|bn|56|56th Signals Battalion","recon|bn|29|29th Separate Reconnaissance Battalion","pioneer|bn|306|306th Engineer Battalion","support|list|30|30th Chemical Battalion","train|bn|396|396th Combat Service Support Battalion"])
    ]);

  R("galicia",1918,"Z","Separate Zaporozhian Division","inf","division","Ukrainian People’s Republic · Oleksander Natiiv",
    "The formation grew from a brigade into a division in March and April. The regiments are identified by their commanders before the later corps reorganisation. Lower formations illustrate the roles.",
    [["Internet Encyclopedia of Ukraine · Zaporozhian Corps","https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CZ%5CA%5CZaporozhianCorps.htm"]],[
      G("Infantry regiments",[
        "inf|reg|1|Infantry regiment · Oleksander Zahrodsky",
        "inf|reg|2|Infantry regiment · Petro Bolbochan",
        "inf|reg|3|Infantry regiment · Oleksander Shapoval",
        "inf|reg|4|Infantry regiment · Volodymyr Sikevych"
      ],"inf"),
      G("Mounted and technical troops",[
        "cav|reg|C|Cavalry regiment · Vsevolod Petriv",
        "pioneer|reg|E|Engineer regiment · O. Kozma",
        "art|reg|A|Artillery regiment · O. Parfeniv",
        "art|reg|M|Mobile artillery regiment · Oleksa Almazov",
        "recon|list|AC|Armoured car regiment · O. Boldyriv",
        "air|list|AV|Aviation regiment · M. Baraniv"
      ],"pioneer")
    ],"March–April 1918");
})();
