"use strict";
(()=>{
  // Date these orders separately from the annual division establishments.
  // A link identifies the home formation. It does not add the entire division
  // to an action in which only a detachment served.
  const ordinal=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const elm=(title,short,kind="inf",level="list",extra={})=>({title,short:String(short),kind,level,...extra});
  const regiment=(number,kind="inf",station="",note="")=>elm(
    ordinal(number)+" "+({inf:"Infantry",cav:"Cavalry",art:"Field Artillery",pioneer:"Engineer",
      mountain:"Mountain Artillery",armor:"Tank",train:"Transport",heavy:"Heavy Field Artillery",signal:"Signal"})[kind]+" Regiment",
    number,kind,"reg",{station,note});
  const det=(n,r,station="",note="")=>elm(ordinal(n)+" Battalion, "+ordinal(r)+" Infantry Regiment",n,
    "inf","bn",{parent:String(r),part:n,station,note});
  const independent=n=>elm(ordinal(n)+" Independent Infantry Battalion",n,"inf","bn");
  const brigade=(n,type="Independent Mixed",kind="inf")=>elm(ordinal(n)+" "+type+" Brigade",n,kind);
  const div=(n,note="",station="")=>elm(ordinal(n)+" Division",n,"inf","list",{link:"div"+n,note,station});
  const guards=()=>elm("Imperial Guards Division","G","guards","list",{link:"guards"});
  const group=(title,...units)=>({title,units:units.flat()});
  const divisions=(title,...nums)=>group(title,...nums.map(n=>div(n)));
  const army=(n,...units)=>({...group(ordinal(n)+" Army",...units),level:"army",short:String(n),kind:"hq"});
  function naf(code,label){
    // The Army library indexes each file by its alternative title.
    const useCatalog=["939JEAA","937JFAB","937JHAB","937JKAA","937JIAD","938JGAA","939JBAA","939JFAA","942PEAH","942PKAJ"].includes(code);
    const dir=code<"939JI"?"1901-08-1939":code<"941"?"1939-1940":code<"943"?"1941-1942":"1943-1945";
    const url=useCatalog?"https://cgsc.contentdm.oclc.org/digital/search/collection/p15040coll6/searchterm/"+code+"/field/all":
      "https://www.generalstaff.org/NAF/Pt_I_"+dir+"/"+code.toLowerCase()+".pdf";
    return ["George Nafziger · "+label+" ("+code+")",url];
  }
  const jacar=(code,label)=>["Japan Center for Asian Historical Records · "+label,"https://www.jacar.archives.go.jp/das/meta-en/"+code];
  const hist=(n)=>["JACAR · "+ordinal(n)+" Division","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-"+String((n+1)*10).padStart(4,"0")+".html"];
  const jm77=["Japanese Monograph 77 · Preparations for operations in Manchuria, charts 1–3",
    "https://www.ibiblio.org/hyperwar/Japan/Monos/pdfs/JM-77_Preparations4Manchuria%3C1943/JM-77.htm"];
  function operation(id,number,title,japanese,station,date,notes,sources,groups,kind="campaign"){
    return {id:"op-"+id,number:String(number),title,japanese,station,date,
      notes:Array.isArray(notes)?notes:[notes],sources,groups,kind,level:"army"};
  }

  function siberia(year){
    const units={
      1919:[div(5,"Relieved the 3rd Division."),div(16,"Relieved the 7th Division."),div(14,"Relieved the 12th Division.")],
      1920:[div(11,"The main body arrived at Vladivostok in September.")],
      1921:[div(11,"Outgoing formation."),div(9,"Received its deployment orders on 31 March.")],
      1922:[div(9,"Completed its withdrawal on 18 September."),div(8,"Served in Siberia from April to October.")]
    };
    const mail=["Military Postal History Society · Siberian troop rotations and field post offices",
      "https://www.militaryphs.org/KUGEL/exhibits/RisingSun/web/text.html"];
    const album=["National Institute for Defense Studies · Siberian service of the 9th Division",
      "https://dl.ndl.go.jp/view/prepareDownload?contentNo=1&itemId=info%3Andljp%2Fpid%2F10366959#page=1"];
    const notes={
      1919:"Japanese divisions rotated into Siberia during 1919. The incoming divisions below replaced the formations that had led the intervention in 1918.",
      1920:"The Japanese Army began pulling back in 1920. The chart follows the 11th Division into the coastal sector at Vladivostok.",
      1921:"The 9th Division took over from the 11th. Its troops guarded roads and railway communications in the Maritime Province.",
      1922:"The Japanese government announced the withdrawal in June. The 9th Division left in September and the remaining troops evacuated Vladivostok in October."
    };
    const posts=year===1919?[["1","Vladivostok"],["2","Nikolsk"],["3","Alekseyevsk"]]:
      [["1","Vladivostok"],["2","Nikolsk"]];
    return operation("siberia","V","Siberian Intervention","浦塩派遣軍","Russian Far East",String(year),notes[year],
      [mail,year===1919?hist(14):hist(11),...(year>=1921?[album]:[]),...(year===1922?[hist(8)]:[])],[
        group("Vladivostok Expeditionary Army · selected rotations",units[year]),
        group("Field post offices",posts.map(([id,station])=>elm("Field Post Office No. "+id,id,"signal","list",{station})))
      ]);
  }

  function sakhalin(year){
    const sources=[
      ["Sakhalin Province Expeditionary Army · command appointments and units","https://en.wikipedia.org/wiki/Sakhalin_Province_Expeditionary_Army"],
      ["Foreign Ministry · northern Sakhalin withdrawal and demobilization order 14",
        "https://www.mofa.go.jp/mofaj/annai/honsho/shiryo/archives/pdfs/taisho14_1_15.pdf#page=8"]
    ];
    const units=year===1925?[
      group("Demobilization order · infantry",numbered("Sakhalin Infantry Battalion","inf","bn",1,2,3)),
      group("Demobilization order · support",elm("Sakhalin Engineer Company","E","pioneer","co"),elm("Sakhalin Railway Unit","R","pioneer"))
    ]:[
      group("Army services",elm("Military Police","MP","hq"),elm("Field Hospital","H","medical"),
        ...(year>=1922?[elm("Aviation Unit","A","air","list",{station:"Ruikovskoye",note:"Formed in October 1922 with three Salmson aircraft."})]:[])),
      group("13th Infantry Brigade · source regiments",div(7,"Parent formation in Hokkaido."),
        elm("25th Infantry Regiment",25,"inf","list",{station:"Sapporo"}),
        elm("26th Infantry Regiment",26,"inf","list",{station:"Asahikawa"}))
    ];
    const note=year===1925?"Japan returned northern Sakhalin to Soviet administration in stages. The withdrawal order names three Sakhalin infantry battalions, a railway unit and an engineer company.":
      "Japan occupied northern Sakhalin after the Nikolayevsk incident. The Army formed a separate command in July 1920. The brigade entries identify the parent regiments in Japan. The records do not establish how many of their companies served on the island in this year.";
    return operation("sakhalin","SK","Northern Sakhalin","薩哈嗹州派遣軍","Alexandrovsk",year===1925?"May 1925":String(year),note,sources,units);
  }

  function shandong(year){
    const first=year===1927;
    return operation("shandong","SD",first?"First Shandong Expedition":"Jinan Incident","山東出兵","Qingdao and Jinan",
      first?"May–September 1927":"April–May 1928",first?
      "Japan diverted troops from the Manchurian rotation to Shandong as the National Revolutionary Army advanced north.":
      "Japan sent three infantry companies from Tianjin ahead of the 6th Division. The advance guard entered Jinan before the fighting there on 3 May.",
      [first?jacar("C01003773900","Army correspondence on the first Shandong expedition"):
        jacar("B02030099800","Army report on Shandong operations, 13 May 1928"),
        ["Japanese Foreign Ministry · Shandong expeditions and the Jinan Incident","https://www.mofa.go.jp/mofaj/annai/honsho/shiryo/qa/senzen_02.html"]],
      first?[group("Qingdao force",div(10,"Dispatched from Manchuria."),brigade(33,"Infantry"))]:
        [group("Initial deployment",div(6,"Via Qingdao and the Jinan railway."),elm("Three companies from Tianjin","TJ")),
          group("11th Infantry Brigade · advance guard",elm("Three infantry battalions","III"),elm("Supporting arms","HQ","hq"))]);
  }

  function mukden(){
    return operation("mukden","KA","Mukden Incident","満洲事変","Southern Manchuria","18 September 1931",[
      "The Kwantung Army moved its headquarters from Port Arthur to Mukden. The first three groups show the troops in place when Japanese officers staged the railway explosion.",
      "The 2nd Division served on rotation. Its field brigades in Manchuria differed from the organization at its home stations. The reinforcement group records later arrivals."
    ],[naf("931JIAA","Japanese garrison in Manchuria"),jm77,jacar("C13010001800","Stations of the Kwantung Army")],[
      group("2nd Division · 3rd Infantry Brigade",regiment(4,"inf","Changchun"),regiment(29,"inf","Mukden")),
      group("2nd Division · 15th Infantry Brigade",regiment(16,"inf","Liaoyang"),regiment(30,"inf","Port Arthur")),
      group("Division and railway troops",div(2,"Home organization"),regiment(2,"cav","Gongzhuling"),regiment(2,"art","Haicheng"),
        elm("2nd Engineer Battalion",2,"pioneer","bn",{station:"Mukden"}),
        ...["Gongzhuling","Mukden","Dashiqiao","Lianshanguan","Tieling","Anshan"].map((station,i)=>
          elm(ordinal(i+1)+" Independent Garrison Battalion",i+1,"inf","bn",{station})),
        elm("Port Arthur Heavy Artillery Battalion","PA","heavy")),
      group("September–December reinforcements",div(20,"The 39th Mixed Brigade arrived on 21 September. The remainder followed in December."),
        elm("8th Mixed Brigade",8,"inf","list",{note:"11 November"}),elm("4th Mixed Brigade",4,"inf","list",{note:"7 December"}))
    ]);
  }

  function shanghai32(){
    return operation("shanghai","SH","First Battle of Shanghai","第一次上海事変","Shanghai","February–March 1932",
      "General Shirakawa Yoshinori led the Shanghai Expeditionary Army. The 24th Mixed Brigade drew battalions from four infantry regiments.",
      [["Shanghai Expeditionary Army · January 28 incident order of battle","https://en.wikipedia.org/wiki/January_28_incident_order_of_battle"],
        ["University of Amsterdam · Japanese reinforcements at Shanghai","https://pure.uva.nl/ws/files/3097494/11107_UBA002000496_16.pdf#page=56"]],[
        divisions("Expeditionary divisions",9,11,14),
        group("24th Mixed Brigade",det(2,14),det(1,24),det(1,46),det(1,48),
          elm("2nd Battalion, 3rd Independent Mountain Artillery Regiment",2,"mountain","bn",{parent:"3",part:2}),
          elm("2nd Company, 18th Engineer Battalion",2,"pioneer","co",{parent:"18"})),
        group("Artillery and armor",elm("Mixed Medium Artillery Regiment","M","heavy","list",{note:"Twelve 150 mm howitzers and eight 100 mm guns."}),
          elm("2nd Independent Tank Company",2,"armor","list",{note:"Five Type 89 and ten Renault NC tanks."}))
      ]);
  }

  function rehe(){
    return operation("rehe","RH","Battle of Rehe","熱河作戦","Rehe (Jehol)","February–March 1933",
      "The Kwantung Army advanced into Rehe to extend Japanese control west of Manchuria. The 4th Cavalry Brigade operated with the 6th Division.",
      [["Battle of Rehe · Japanese forces","https://en.wikipedia.org/wiki/Battle_of_Rehe"],jm77],[
        divisions("Divisions",6,8),group("Brigades and armor",brigade(14,"Mixed"),brigade(33,"Mixed"),
          brigade(4,"Cavalry","cav"),elm("1st Special Tank Company",1,"armor","co"))
      ]);
  }

  function kwantung(year){
    // Japanese Monograph 77, chart 2. The chart reports formations by
    // category. Use unit numbers only when a dated roster identifies them.
    const counts={
      // Infantry, air regiments, independent garrison units, border garrison units
      1932:[4,3,1,0],1933:[3,3,3,0],1934:[3,3,3,0],1935:[3,3,3,0],1936:[3,5,3,0],
      1937:[6,5,3,0],1938:[8,12,3,8],1939:[9,18,9,8],1940:[12,27,9,13],
      1941:[13,19,9,13],1942:[14,16,9,13],1943:[15,16,6,13],1944:[10,1,4,14],1945:[24,1,0,1]
    };
    const [inf,air,posts,border]=counts[year];
    const sources=[jm77];
    const briefing={
      1932:"The 6th Division relieved the 2nd in September. The Kwantung Army ended the year with four divisions, a mixed brigade and two cavalry brigades.",
      1933:"The General Staff withdrew the 6th Division after the campaign in Rehe. Three divisions remained in Manchuria.",
      1934:"Three divisions remained in Manchuria. The 13th Mixed Brigade drew troops from the 7th Division for the autumn operations in the north.",
      1935:"The three-division force maintained a line of garrisons while the staff developed plans for war with the Soviet Union.",
      1936:"General Ueda Kenkichi assumed command in March. The Army expanded the air arm from three regiments to five.",
      1937:"The Army doubled the number of divisions in Manchuria after war expanded in China.",
      1938:"The Army formed new field headquarters and established border garrisons along the Soviet frontier.",
      1939:"The May roster shows eight divisions. The arrival of the 24th Division after Nomonhan brought the total to nine.",
      1940:"The Kwantung Army reached twelve infantry divisions. Its border defenses now included thirteen garrison units.",
      1941:"Army headquarters directed the buildup through the 3rd, 4th, 5th and 6th Armies. The named divisions below reflect the opening of the year.",
      1942:"Two area armies now supervised most of the field armies. The year-end return counts two tank divisions.",
      1943:"The command retained fifteen infantry divisions and two tank divisions at the end of the year.",
      1944:"Transfers to other fronts reduced the infantry strength to ten divisions. One tank division remained.",
      1945:"The Soviet invasion began on 9 August. The field commands below show selected deployments on that date, including formations raised in 1945."
    };
    const total=(n,type,key,kind)=>elm(n+" "+type+(n===1?"":"s"),key,kind);
    const groups=[group(year===1945?"August strength":"Year-end strength",
      total(inf,"infantry division","D","inf"),
      ...([1942,1943,1944].includes(year)?[total(year===1944?1:2,"tank division","T","armor")]:[]),
      ...(posts?[total(posts,"independent garrison unit","G","hq")]:[]),
      ...(border?[total(border,"border garrison unit","B","hq")]:[]),
      total(air,"air regiment","A","air"))];
    if(year===1932)groups.push(divisions("Infantry divisions",6,8,10,14),
      group("Brigades",brigade(14,"Mixed"),brigade(1,"Cavalry","cav"),brigade(4,"Cavalry","cav")));
    if(year===1933)groups.push(divisions("After the 6th Division left",8,10,14));
    if(year===1934){
      sources.push(["Hokusei Gakuen University · Kwantung Army deployments and expenditure",
        "https://hokusei.repo.nii.ac.jp/record/2293/files/03-%E5%B9%B3%E4%BA%95.pdf#page=6"]);
      groups.push(group("Northern Manchuria · autumn detachment",brigade(13,"Mixed"),div(7,"Parent formation in Japan.")));
    }
    if(year>=1934&&year<=1936)groups.push(group("Mobile formations",elm("Cavalry Group","C","cav"),
      total(2,"mixed brigade","M","inf"),total(1,"cavalry brigade","B","cav")));
    if(year===1939){
      sources.push(naf("939JEAA","Kwantung Army in May"));
      groups.push(army(3,div(2),div(8),div(12)),army(4,div(1)),army(5,div(11)),divisions("Army reserve and direct command",4,7,23));
    }
    if(year===1941)groups.push(divisions("Early 1941 · infantry divisions",1,8,9,10,11,12,14,23,24,25,28,29,57));
    if(year===1945){
      sources.push(naf("945JHAA","Kwantung Army on 9 August"));
      groups.push(army(3,div(79),div(112),div(128),div(127),brigade(132)),
        army(5,div(124),div(126),div(135),regiment(20,"heavy")),
        divisions("1st Area Army · direct command",122,134,139),
        group("3rd Area Army · direct command",div(108),div(136),brigade(79),brigade(130),brigade(134)),
        army(4,div(119),div(123),div(149),brigade(80),brigade(131),brigade(135),brigade(136)),
        army(34,div(59),div(137),brigade(133)));
    }
    return operation("kwantung","KA","Kwantung Army · field strength","関東軍","Changchun, Manchuria",
      (year===1945?"August ":"December ")+year,[briefing[year],
        "The strength figures count formations. Where a dated roster gives unit numbers, the groups below identify parts of that same force."],sources,groups,"army");
  }

  const infantry=(...nums)=>nums.map(n=>regiment(n));
  const mixed=(...nums)=>nums.map(n=>brigade(n));
  const linked=(...nums)=>nums.map(n=>div(n));
  const numbered=(type,kind,level,...nums)=>nums.map(n=>elm(ordinal(n)+" "+type,n,kind,level));
  const byYear={
    1937:()=>[
      operation("marco-polo","CG","Marco Polo Bridge Incident","盧溝橋事件","Beijing and Tianjin","7 July 1937",
        "The China Garrison Army had its headquarters in Tianjin and a brigade headquarters in Beijing when fighting broke out near the bridge.",
        [naf("937JFAB","China Garrison Army on 7 July")],[
          group("China Garrison Infantry Brigade",elm("1st China Garrison Infantry Regiment",1,"inf","reg",
            {station:"Beijing",note:"One battalion at Fengtai and another at Tianjin."}),
            elm("2nd China Garrison Infantry Regiment",2,"inf","reg",{station:"Tianjin",note:"Detachments along the line to Shanhaiguan."})),
          group("Tianjin · army troops",elm("Garrison Artillery Regiment","A","art","reg"),elm("Tank Unit","T","armor"),
            elm("Cavalry Unit","C","cav"),elm("Engineer Unit","E","pioneer"),elm("Signal Unit","S","signal"))
        ]),
      operation("shanghai","SH","Battle of Shanghai","上海派遣軍","Shanghai and Hangzhou Bay","August–November 1937",[
        "General Matsui Iwane commanded the Shanghai Expeditionary Army. The initial order of 15 August assigned two divisions. The 10th Army landed south of Shanghai on 5 November.",
        "The two orders show successive commitments. The 11th Division lacked the Amaya Detachment. Only selected support units appear."
      ],[naf("937JHAB","Shanghai Expeditionary Army, 15 August"),naf("937JKAA","10th Army, 20 October"),
        ["Fujiwara Akira · The advance from Shanghai to Nanjing","https://apjjf.org/Fujiwara-Akira/2553/article"]],[
        group("Shanghai Expeditionary Army · 15 August",div(3),div(11,"Less the Amaya Detachment."),
          elm("7th Independent Machine Gun Battalion",7,"mg"),elm("5th Tank Battalion",5,"armor","bn"),
          elm("8th Independent Engineer Regiment",8,"pioneer","reg")),
        group("10th Army · 20 October order",linked(6,18,114),elm("Kunisaki Detachment","K"),
          brigade(3,"Independent Artillery","art"))
      ]),
      operation("north-china","NC","North China Area Army","北支那方面軍","Tianjin","31 August 1937",
        "The new area headquarters controlled two field armies. The 5th and 109th Divisions remained under its direct command.",
        [naf("937JIAD","North China Area Army")],[
          group("Area troops",linked(5,109),brigade(1,"Mixed"),brigade(2,"Mixed"),elm("China Garrison Mixed Brigade","CG"),brigade(1,"Air","air")),
          army(1,linked(6,14,20)),army(2,linked(10,16,108))
        ],"area"),
      operation("nanjing","NJ","Battle of Nanjing","南京攻略戦","Nanjing","11–13 December 1937",
        "Matsui Iwane identified four divisions as the main assault force in his field diary. After taking Nanjing, Japanese troops massacred prisoners and civilians and committed widespread sexual violence.",
        [["David Askew · Matsui’s field diary, note 43","https://chinajapan.org/articles/15/askew15.148-173.pdf#page=11"],
          ["Fujiwara Akira · The Nanking Atrocity","https://apjjf.org/Fujiwara-Akira/2553/article"],
          naf("937JKAA","10th Army before the advance")],
        [divisions("Shanghai Expeditionary Army",9,16),army(10,linked(6,114))])
    ],
    1938:()=>[
      operation("wuhan","WH","Battle of Wuhan","武漢作戦","Yangtze and Dabie Mountains","July 1938",
        "General Hata Shunroku directed the Central China Expeditionary Army. The 2nd and 11th Armies approached Wuhan along separate axes.",
        [naf("938JGAA","Battle of Wuhan"),naf("938JGAE","2nd and 11th Armies, 4 July")],[
          army(2,linked(3,10,13,16)),
          army(11,linked(6,9,27,101,106),elm("Taiwan Infantry Brigade","TW")),
          group("27th Division · garrison regiments",numbered("China Garrison Infantry Regiment","inf","reg",1,2,3),regiment(27,"mountain"))
        ]),
      operation("khasan","37","Lake Khasan","張鼓峰事件","Changkufeng","1 August 1938",
        "The 37th Infantry Brigade divided the border positions into two sectors. Two half-batteries and small engineer parties supported the infantry.",
        [naf("938JHAB","37th Infantry Brigade at Changkufeng")],[
          group("Left sector",det(2,73),elm("2nd Company, Brigade Garrison",2,"inf","co"),
            elm("Half of 7th Battery, 25th Mountain Artillery",7,"mountain")),
          group("Right sector",det(1,75),det(3,75),elm("6th Company, 75th Infantry Regiment",6,"inf","co",{parent:"75"}),
            elm("Half of 1st Battery, 25th Mountain Artillery",1,"mountain")),
          group("Reserve and parent division",det(1,73),div(19))
        ])
    ],
    1939:()=>[
      operation("nanchang","NC","Battle of Nanchang","南昌作戦","Jiangxi","February–May 1939",
        "The 6th, 101st and 106th Divisions took part in the operation. The return also records a detachment of the 116th Division.",
        [naf("939JBAA","Nanchang operations")],[group("Main formations",linked(6,101,106),div(116,"Elements only."))]),
      operation("nomonhan","NH","Nomonhan · Khalkhin Gol","ノモンハン事件","Mongolian border","June–September 1939",
        "The June commitment order lists elements of two divisions, two tank regiments and independent artillery. Further artillery arrived between July and September.",
        [naf("939JFAA","Japanese forces at Nomonhan"),jm77],[
          group("19 June · commitments",div(7,"Brigades and supporting arms."),div(23,"Infantry group headquarters, an infantry regiment and supporting detachments.")),
          group("Armor and artillery",regiment(3,"armor"),regiment(4,"armor"),
            elm("1st Independent Field Artillery Regiment",1,"art","reg",{note:"Type 90 field guns."}),
            elm("10th Antiaircraft Regiment",10,"art"),brigade(3,"Heavy Field Artillery","heavy")),
          group("Support",elm("1st Motor Transport Regiment",1,"train","reg",{companies:4}),
            elm("Radio Company, 3rd Signal Regiment","R","signal","co",{parent:"3"}),
            elm("Wire Company, 3rd Signal Regiment","W","signal","co",{parent:"3"}),elm("2nd Air Group",2,"air"))
        ]),
      operation("changsha","CS","First Battle of Changsha","第一次長沙作戦","Hunan","September 1939",
        "Elements of the 3rd and 13th Divisions joined four other divisions in the first Japanese offensive against Changsha.",
        [naf("939JIAA","First Battle of Changsha")],[group("Combat formations",linked(6,33,101,106),
          div(3,"Detachment."),div(13,"Detachment."))]),
      operation("china","CE","China Expeditionary Army","支那派遣軍","Nanjing","1 October 1939",
        "The new headquarters coordinated operations across China. These groups show selected field armies and the area troops in northern China.",
        [naf("939JIAC","China Expeditionary Army at Nanjing")],[
          army(21,linked(18,38,104),elm("Taiwan Mixed Brigade","TW")),
          army(13,linked(15,17,116),mixed(11,12,13)),army(11,linked(3,6,13,33,34,39,40,101,106),brigade(14)),
          group("North China Area Army · direct command",linked(27,35,108,110),mixed(1,7,8,15)),
          army(12,linked(21,22,32)),group("Mongolia Garrison Army",div(26),brigade(2))
        ],"area")
    ],
    1940:()=>[
      operation("canton","SC","South China Area Army","南支那方面軍","Guangzhou","9 February 1940",
        "The new command covered southern China. The order includes two army groupings, a separate infantry force and specialized artillery units.",
        [naf("940JBAA","South China Area Army")],[
          group("Guangdong sector",linked(18,38,104,106)),
          group("Guangxi sector",div(5),elm("Guards Mixed Brigade","G","guards")),
          group("1st Independent Infantry Unit",...[66,67,68,69,70,71].map(independent)),
          group("Supporting arms",regiment(14,"armor"),numbered("Independent Mountain Artillery Battalion","mountain","bn",20,21),
            numbered("Mortar Battalion","art","list",20,21),elm("23rd Antiaircraft Regiment",23,"art"))
        ],"area"),
      operation("zaoyang","ZY","Zaoyang–Yichang","宜昌作戦","Hubei","April–June 1940",
        "The 3rd and 13th Divisions operated alongside detachments from the 6th and 40th. The 4th Division transferred from Manchuria during May and June.",
        [naf("940JDAA","Tsaoyang–Ichang operations")],[
          group("Selected divisions",linked(3,13),div(6,"Detachment."),div(40,"Detachment."),div(4,"Reinforcement from Manchuria.")),
          group("3rd Division · southern front",infantry(6,68,18,34))
        ])
    ],

    1941:()=>[
      operation("malaya","25","Invasion of Malaya","第25軍","Malaya and southern Thailand","8 December 1941",
        "Lieutenant General Yamashita Tomoyuki commanded the 25th Army. The 23rd Infantry Brigade supplied the landing force at Kota Bharu. Other elements of the 18th Division had separate missions.",
        [naf("941PLAE","25th Army on 8 December"),naf("941PLAQ","23rd Infantry Brigade in Malaya")],[
          group("25th Army",guards(),div(5),div(18,"Elements committed in stages.")),
          group("23rd Infantry Brigade · Kota Bharu",regiment(56),
            elm("Battery, 18th Mountain Artillery Regiment","B","mountain","co",{parent:"18"}),
            elm("Company, 12th Engineer Regiment","E","pioneer","co",{parent:"12"}),
            elm("18th Division signal detachment","S","signal"),elm("2nd Field Hospital",2,"medical")),
          group("Army support",regiment(3,"heavy"),regiment(18,"heavy"),elm("25th Army Signal Unit",25,"signal")),
          group("Air support",brigade(3,"Air","air"),brigade(7,"Air","air"),brigade(12,"Air","air"))
        ]),
      operation("philippines","14","Invasion of the Philippines","第14軍","Luzon and Mindanao","8–24 December 1941",
        "The 14th Army divided its landing forces among several beaches. The battalions below also appear in their home regiments.",
        [naf("941PLAL","14th Army in the Philippines"),naf("941PLAM","Landing forces, 8–24 December")],[
          group("14th Army",div(16),div(48),brigade(65,"Infantry"),regiment(4,"armor"),regiment(7,"armor")),
          group("Kimura Detachment · Legazpi",det(2,33),det(3,33)),
          group("Miura Detachment · Davao",det(1,33)),
          group("Lingayen Gulf · 47th Infantry Regiment",det(1,47),det(2,47),det(3,47))
        ]),
      operation("kuching","35","Landings in British Borneo","川口支隊","Sarawak","December 1941",
        "The Kawaguchi Detachment drew its headquarters from the 35th Infantry Brigade. It took only part of the 124th Infantry Regiment to Borneo.",
        [naf("941PLAT","Forces assigned to Kuching")],[
          group("35th Infantry Brigade detachment",div(18,"Parent formation."),elm("124th Infantry Regiment",124,"inf","list",
            {note:"Less the 1st Battalion and one company."}),elm("2nd Independent Engineer Company",2,"pioneer","co"),
            elm("26th Independent Engineer Regiment","26","pioneer","list",{note:"One company."}))
        ])
    ],
    1942:()=>[
      operation("java","16","Invasion of Java","第16軍","Western Java","1 March 1942",
        "The 2nd Division landed in western Java. The 48th Division approached from the east. The detailed groups show selected troops in the western landing force.",
        [naf("942PCAK","2nd Division in the invasion of Java")],[
          divisions("16th Army · landing divisions",2,48),
          group("2nd Division · selected landing troops",regiment(29),
            elm("4th Infantry Regiment",4,"inf","list",{note:"Less one battalion."}),
            elm("16th Infantry Regiment",16,"inf","list",{note:"Less one battalion."}),
            elm("2nd Reconnaissance Regiment",2,"cav"),elm("4th Independent Engineer Company",4,"pioneer","co"))
        ]),
      operation("burma","15","Burma Campaign","第15軍","Burma","Summer 1942",
        "The 15th Army reorganized after its advance across Burma. The summer order shows four divisions. The tank and heavy artillery units below appear on the April return.",
        [["Japanese Monograph 134 · Burma Operations Record, chapter 1","https://www.ibiblio.org/hyperwar/NHC/NewPDFs/JAPAN/IJA%20Mono%20134%20Burma%20Ops%20Record.PDF#page=15"],
          naf("942PDAD","15th Army, 20 April")],[
          army(15,linked(18,33,55,56)),
          group("20 April · selected supporting regiments",regiment(1,"armor"),regiment(14,"armor"),regiment(3,"heavy"),regiment(18,"heavy"))
        ]),
      operation("philippines","14","Assault on Corregidor","第14軍","Manila Bay","4–6 May 1942",
        "The 4th Division organized two assault forces. Each received tanks from the 7th Tank Regiment. The chart shows their infantry and selected supporting units.",
        [naf("942PEAH","Attack on Corregidor, 4 May")],[
          group("4th Division · direct support",div(4),regiment(4,"art"),elm("7th Tank Regiment",7,"armor","list",{note:"Detachments divided between the two flanks."})),
          group("Right flank",regiment(37),elm("8th Infantry Regiment",8,"inf","list",{note:"Two battalions."}),
            elm("16th Engineer Regiment",16,"pioneer","list",{note:"Less one company."})),
          group("Left flank",regiment(61),elm("3rd Battalion, 51st Mountain Artillery Regiment",3,"mountain","list",{note:"Less one battery."}),
            elm("4th Engineer Regiment",4,"pioneer","list",{note:"Less two companies."}))
        ]),
      operation("guadalcanal","17","Guadalcanal Campaign","第17軍","Solomon Islands","15 October 1942",
        "The 17th Army organized attack groups around the infantry of the 2nd Division. Elements of the 124th and 230th Regiments fought under Kawaguchi.",
        [naf("942PKAJ","Guadalcanal, 15 October"),guadalcanal],[
          group("Divisional control",div(2),elm("Signal Unit",2,"signal"),elm("Field Hospital",2,"medical")),
          group("Sumiyoshi force",regiment(4),regiment(5,"mountain"),elm("1st Independent Trench Mortar Battalion",1,"art")),
          group("Kawaguchi force",det(3,124),elm("230th Infantry Regiment",230,"inf","list",{note:"Less one company."}),
            elm("20th Independent Mountain Artillery Battalion",20,"mountain","bn")),
          group("Nasu force",regiment(29),elm("10th Independent Mountain Artillery Regiment",10,"mountain","reg"),
            elm("1st Company, 2nd Engineer Regiment",1,"pioneer","co",{parent:"2"}))
        ])
    ],
    1943:()=>[
      operation("guadalcanal","KE","Evacuation of Guadalcanal","ケ号作戦","Cape Esperance","January–February 1943",
        "The 38th Division withdrew first. The remnants of the 2nd Division and the Yano Battalion covered the retreat to the evacuation beaches.",
        [guadalcanal],[
          group("17th Army · evacuation column",div(38,"First to withdraw."),div(2,"Covered the withdrawal.")),
          group("Rear guard",elm("Yano Battalion","Y","inf","bn"),div(6,"Provided the battalion."))
        ]),
      operation("burma","15","15th Army in Burma","第15軍","Burma","March–October 1943",
        "The 15th Army return records assignments over several months. The 15th Division joined in October. The 18th and 56th later transferred to the 33rd Army.",
        [naf("943PCAC","15th Army, 27 March")],[
          divisions("Divisional assignments",18,31,33,56,15),group("Support",regiment(14,"armor"),elm("3rd Heavy Field Artillery Regiment",3,"heavy"))
        ]),
      operation("bougainville","17","Bougainville","第17軍","Solomon Islands","1 November 1943",
        "The 6th Division defended Bougainville under Lieutenant General Hyakutake Harukichi. The return also names elements of the 17th Division without identifying their exact strength.",
        [naf("943PKAD","Bougainville, 1 November")],[
          army(17,div(6),div(17,"Elements only.")),group("6th Division · infantry",infantry(13,25,45)),
          group("6th Division · support",regiment(6,"art"),regiment(6,"pioneer"),regiment(6,"train"))
        ])
    ],

    1944:()=>[
      operation("imphal","15","Imphal and Kohima","ウ号作戦","Northeast India","March–July 1944",
        "The 15th Army divided its three divisions into columns. The 31st Division advanced toward Kohima while the 15th and 33rd approached Imphal. The regimental charts illustrate parent organizations before detachments.",
        [naf("944PDAA","Imphal attack columns")],[
          army(15,linked(31,15,33)),
          group("31st Division · Kohima",regiment(124),regiment(58),det(3,138,"Right column"),
            elm("138th Infantry Regiment",138,"inf","list",{note:"The remaining battalions served in the center column."})),
          group("15th Division · selected infantry",regiment(51,"inf","","One battalion detached."),
            regiment(60,"inf","","One battalion detached."),det(3,67,"","Less two companies.")),
          group("33rd Division · selected infantry and armor",regiment(213,"inf","","Less its 1st Battalion."),
            regiment(214,"inf","","Elements in reserve."),regiment(215,"inf","","Companies distributed between columns."),
            regiment(14,"armor","","One company in reserve."))
        ]),
      operation("ichigo","IC","Operation Ichi-Go","一号作戦","Henan and Hunan","April–May 1944",
        "Japan committed the 12th Army to the first phase in Henan. The 11th Army then advanced toward Changsha and Hengyang. The two groups show selected formations at each stage.",
        [naf("944JDAB","Central Henan, April"),naf("944JEAA","Changsha and Hengyang, May")],[
          group("12th Army · Henan",linked(27,37,62,110),elm("3rd Tank Division",3,"armor","list",{link:"tank3"})),
          group("11th Army · Hunan",linked(3,13,27,34,40,58,68,116)),
          group("37th Division · infantry",infantry(225,226,227))
        ]),
      operation("saipan","43","Defense of Saipan","第43師団","Mariana Islands","15 June 1944",
        "The 43rd Division shared its headquarters with the Northern Marianas Army Group. The 135th Infantry Regiment left its 1st Battalion on Tinian.",
        [naf("944PFAC","Saipan garrison")],[
          group("43rd Division",div(43),regiment(118),det(2,135),det(3,135),regiment(136)),
          group("Supporting units",regiment(9,"armor"),brigade(47),
            elm("43rd Division Communications Company",43,"signal","co"),
            elm("43rd Division Transport Company",43,"train","co"),elm("43rd Division Field Hospital",43,"medical"))
        ]),
      operation("leyte","16","Battle of Leyte","第16師団","Eastern Visayas","October 1944",
        "The 16th Division formed the core of the Japanese defense when U.S. forces landed. Four infantry companies were on Samar and one artillery battalion remained on Luzon.",
        [naf("944PJAD","Forces opposing the Leyte invasion")],[
          group("16th Division · main force",div(16),regiment(9,"inf","","Three companies on Samar."),regiment(20),
            regiment(33,"inf","","One company on Samar.")),
          group("Divisional support",elm("22nd Artillery Regiment",22,"art","reg",{bns:2,note:"1st and 2nd Battalions."}),
            elm("16th Engineer Regiment",16,"pioneer","list",{note:"2nd Company detached."}),
            elm("2nd Company, 16th Transport Regiment",2,"train","co",{parent:"16"}),elm("7th Independent Tank Company",7,"armor","co"))
        ])
    ],
    1945:()=>[
      operation("iwo-jima","109","Battle of Iwo Jima","硫黄島の戦い","Volcano Islands","19 February 1945",
        "Lieutenant General Kuribayashi Tadamichi commanded the 109th Division. The force on Iwo Jima included independent battalions of the 2nd Mixed Brigade and the 145th Infantry Regiment.",
        [naf("945PBAC","Iwo Jima garrison")],[
          group("109th Division · island force",div(109),regiment(145),regiment(26,"armor"),
            elm("20th Independent Mortar Battalion",20,"art","list",{note:"Reinforced."})),
          group("2nd Mixed Brigade",...[309,310,311,312,314].map(independent),
            elm("Brigade Artillery Battalion","A","art","bn"),elm("Brigade Engineer Battalion","E","pioneer","bn"),
            elm("Field Hospital","H","medical"))
        ]),
      operation("okinawa","32","Battle of Okinawa","第32軍","Ryukyu Islands","March 1945",
        "The 32nd Army prepared the island defenses around two divisions and the 44th Independent Mixed Brigade. The 62nd Division used independent infantry battalions in two brigades.",
        [naf("945PCAA","Okinawa garrison, mid-March")],[
          army(32,linked(24,62),brigade(44),regiment(27,"armor"),regiment(36,"signal"),elm("Okinawa Army Hospital","H","medical")),
          group("24th Division",infantry(22,32,89),regiment(42,"art"),regiment(24,"pioneer"),regiment(24,"train")),
          group("62nd Division · 63rd Brigade",...[11,12,13,14,273].map(independent)),
          group("62nd Division · 64th Brigade",...[15,21,22,23,272].map(independent)),
          group("44th Independent Mixed Brigade",elm("2nd Infantry Unit",2),elm("15th Independent Mixed Regiment",15)),
          group("Army artillery",numbered("Medium Artillery Regiment","heavy","reg",1,23),
            elm("7th Heavy Artillery Regiment",7,"heavy","reg"))
        ]),
      operation("homeland","HJ","Home Islands Defense","本土決戦","Honshu, Shikoku and Kyushu","8 April 1945",
        "Japan divided the main islands between the First General Army in the east and the Second General Army in the west. This April return identifies selected divisions and brigades before the final mobilizations.",
        [naf("945PDEJ","Homeland land armies")],[
          group("First General Army · 11th Area Army",linked(72,142,157),brigade(95)),
          group("First General Army · 12th Area Army",linked(57,81,93,44,151,152,84,140),mixed(65,96,66,67)),
          group("First General Army · 13th Area Army",linked(73,143,153),brigade(97)),
          group("Second General Army · 15th Area Army",linked(144,11,155),regiment(45,"armor")),
          group("Second General Army · 16th Area Army",linked(25,145,86,146,154,156),mixed(107,98),regiment(46,"armor"))
        ],"area")
    ]
  };
  const guadalcanal=["John Miller Jr. · Guadalcanal, The First Offensive, U.S. Army Center of Military History",
    "https://history.army.mil/portals/143/Images/Publications/catalog/5-3.pdf#page=359"];

  window.JPOperations=year=>{
    if(year>=1919&&year<=1925)return [...(year<=1922?[siberia(year)]:[]),...(year>=1920?[sakhalin(year)]:[])];
    if(year===1927||year===1928)return [shandong(year)];
    if(year===1931)return [mukden()];
    if(year<1932||year>1945)return [];
    const actions=year===1932?[shanghai32()]:year===1933?[rehe()]:byYear[year]?.()||[];
    return [...actions,kwantung(year)];
  };
})();
