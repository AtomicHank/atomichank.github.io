"use strict";
(()=>{
  const {R,G}=window.Century;
  const battle=["Beersheba · Ottoman garrison, 31 October 1917","https://en.wikipedia.org/wiki/Battle_of_Beersheba_%281917%29"];
  const line=["1914–1918 Online · Beersheba–Gaza line","https://encyclopedia.1914-1918-online.net/article/beersheba-gaza-line/?format=pdf#page=1"];
  const manual=["The Handbook of Palestine · gendarmerie establishment","https://fada.birzeit.edu/bitstream/20.500.11889/5574/3/handbookofpalest00lukeuoft.pdf#page=221"];
  const report=["British administration · annual report for 1930","https://www.un.org/unispal/en/document/auto-insert-193812"];
  const reg=["Samuele Rocca · formation orders and coastal defence","https://www.nam-sism.org/Articoli/Articoli%202025/Nam%2024%20articoli/NAM24_art13_Rocca_JewishBrigade_Experience_IDF_Creation.pdf#page=13"];
  const book=["Anglo-Palestine Year Book · Palestine Regiment","https://humanities-collections.exeter.ac.uk/dame/files/original/16cef29ed55429cd91a3631aa5f5e0a36ff8862f.pdf#page=33"];
  const jer=["Palestinians in Jerusalem and Jaffa · the police and relief force","https://www.rahs-open-lid.com/wp-content/uploads/2024/01/Radai-Itamar-Palestinians-in-Jerusalem-and-Jaffa-1948_-A-Tale-of-Two-Cities-Routledge-2015.pdf#page=57"];
  const pla=["The Palestinian Military · Palestine Liberation Army in 1967","https://pal.k0de.org/Frisch%2C%20Hillel%20-%20The%20Palestinian%20Military_%20Between%20Militias%20and%20Armies%20%28Middle%20Eastern%20Military%20Studies%29%20-%20Routledge%20%282008%29.pdf#page=66"];
  const brigades=["Sanctuary and Survival · brigade sponsorship","https://prrn.mcgill.ca/prrn/papers/sanctuary/ch2.html"];
  const first=["Gaza–Jericho Agreement · police, 1994","https://www.un.org/unispal/sites/default/files/archive/15AF20B2F7F41905852560A7004AB2D5.pdf#page=17"];
  const second=["Israeli–Palestinian Interim Agreement · Annex I, Article IV","https://www.un.org/unispal/wp-content/uploads/2004/01/db175e2917e9adfc85256eb600631edb_United%20States.pdf#page=76"];

  R("ottoman",1917,"27","Beersheba · Ottoman defenders","inf","list","Beersheba",
    "The defence combined infantry from several divisions and the lancers of the 3rd Cavalry Division. The designations show parent regiments. Detachments could be smaller than the full regimental charts.",[line,battle],[
      G("27th Division",["inf|reg|67|67th Infantry Regiment","inf|reg|81|81st Infantry Regiment"]),
      G("Other infantry",["inf|reg|48|48th Infantry Regiment · 16th Division","inf|reg|2|2nd Infantry Regiment · 24th Division"]),
      G("3rd Cavalry Division",["cav|reg|6|6th Lancers","cav|reg|8|8th Lancers"],"cav")
    ],"31 October 1917","tr");
  R("mandate",1922,"G","British Gendarmerie in Palestine","police","list","Palestine",
    "The British section recruited in March was a foot force. The establishment includes officers and other ranks of this section alone. Local police served separately.",[manual],[
      G("British Gendarmerie",[{kind:"police",level:"co",short:"O",title:"Officers",roll:[["Officers",49,"officer"]],note:"49 officers."},
        {kind:"police",level:"co",short:"R",title:"Other ranks",roll:[["Other ranks",701,"rifle"]],note:"701 other ranks."}],"police")
    ],"March 1922","british");
  R("mandate",1930,"P","Palestine Police · British section","police","list","Palestine",
    "The administration compared the establishment at the end of 1929 with the reported total after new recruits arrived. These two figures describe successive years.",[report],[
      G("British section",[{kind:"police",level:"co",short:"29",title:"1929 establishment",roll:[["Authorised",365,"rifle",5]],note:"365 authorised posts."},
        {kind:"police",level:"co",short:"30",title:"1930 strength",roll:[["Reported",631,"rifle"]],note:"631 personnel at year’s end."}],"police")
    ],"31 December 1930","british");
  R("world-war-ii",1942,"P","Palestine Regiment · formation order","inf","reg","British Army · Middle East",
    "The British Army brought infantry companies together in the Palestine Regiment. The September order provided for three Jewish battalions and one Arab battalion. The letters distinguish the battalions in the chart.",[reg,book],[
      G("Formation order",["inf|bn|A|Arab battalion","inf|bn|J1|Jewish battalion A","inf|bn|J2|Jewish battalion B","inf|bn|J3|Jewish battalion C"])
    ],"September 1942","british");
  R("jerusalem",1948,"J","Jerusalem · Arab police and reinforcements","command","list","Jerusalem, Hebron and Ramallah",
    "The proposed police detachments were separate from the Arab Liberation Army. The Military Committee in Damascus ordered a relief company to Jerusalem in February. Figures show the requested strengths.",[jer],[
      G("Police recruiting plan",[{kind:"police",level:"co",short:"P",title:"District police",roll:[["Jerusalem",300,"rifle",5],["Hebron",40,"rifle"],["Ramallah and al-Bira",50,"rifle"]],note:"390 police proposed across three districts."}],"police"),
      G("Al-Husayn Battalion",[{kind:"inf",level:"co",short:"H",title:"Relief company · Arab Liberation Army",companyRoll:true,roll:[["Assigned soldiers",120,"rifle"]],note:"120 soldiers assigned to Jerusalem."}])
    ],"February 1948");
  R("pla",1967,"PL","Palestine Liberation Army · June war","inf","list","Syrian and Egyptian fronts",
    "The brigades relied on different host armies. The Syrian command withdrew the three listed battalions before fighting began. The three brigade entries give the broader organisation.",[pla,brigades],[
      G("Syrian command",[411,412,413].map(n=>"inf|bn|"+n+"|Battalion "+n)),
      G("Brigade affiliations",["inf|list|H|Hittin · Syria","inf|list|A|Ayn Jalut · Egypt","inf|list|Q|Qadisiyya · Iraq"])
    ],"June 1967");
  R("authority",1994,"P","Palestinian Police · Gaza and Jericho","police","list","Gaza Strip and Jericho area",
    "The agreement authorised up to 9,000 police across four branches. It set a combined ceiling. The figure does not measure recruitment or deployment.",[first],[
      G("Authorised personnel",[{kind:"police",level:"co",short:"P",title:"All branches · maximum",roll:[["Authorised",9000,"soldier",100]],note:"Up to 9,000 police."}],"police"),
      G("Branches",["police|list|C|Civil police","police|list|P|Public security","command|list|I|Intelligence","rescue|list|R|Emergency services and rescue"],"police")
    ],"May 1994");
  R("authority",1995,"P","Palestinian Police · interim arrangements","police","list","West Bank and Gaza Strip",
    "The interim agreement raised the ceiling to 30,000 in six branches. The two regional limits below are parts of that total.",[second],[
      G("Regional ceilings",[{kind:"police",level:"co",short:"P",title:"Maximum deployment",roll:[["West Bank",12000,"soldier",100],["Gaza Strip",18000,"soldier",100]],note:"Up to 12,000 in the West Bank and 18,000 in Gaza."}],"police"),
      G("Branches",["police|list|C|Civil police","police|list|P|Public security","police|list|S|Preventive security","guards|list|G|Presidential security","command|list|I|Intelligence","rescue|list|R|Emergency services and rescue"],"police")
    ],"September 1995");

  R("ottoman",1916,"3","Ottoman 3rd Division · Palestine to Sinai","inf","division","Southern Palestine and Sinai",
    "The Ottoman command transferred the 3rd Division from Gallipoli to Palestine. Three Anatolian infantry regiments formed the core of the force that advanced towards Romani. The camel troops and artillery belong to the wider expedition.",
    [["Eugene Rogan · The Fall of the Ottomans, Sinai reinforcements","https://ndl.ethernet.edu.et/bitstream/123456789/53344/1/16.pdf.pdf#page=339"],["Battle of Romani · Ottoman order of battle","https://en.wikipedia.org/wiki/Battle_of_Romani"]],[
      G("3rd Infantry Division",["inf|reg|31|31st Infantry Regiment","inf|reg|32|32nd Infantry Regiment","inf|reg|39|39th Infantry Regiment"]),
      G("Expedition troops",["cav|list|C|One camel regiment","art|list|A|Heavy and mountain artillery batteries"])
    ],"Summer 1916","tr");
  const jewishGroup=["US Holocaust Memorial Museum · Jewish Brigade Group","https://encyclopedia.ushmm.org/content/en/article/jewish-brigade-group"];
  const rocca=["Samuele Rocca · The Fighting Experience of the Jewish Brigade Group, pp. 456–457","https://www.nam-sism.org/Articoli/Articoli%202025/Nam%2024%20articoli/NAM24_art13_Rocca_JewishBrigade_Experience_IDF_Creation.pdf#page=16"];
  R("world-war-ii",1944,"JB","Jewish Brigade Group · training concentration","inf","brigade","Alexandria and Burg el Arab, Egypt",
    "On 20 September the three Jewish battalions of the Palestine Regiment assembled in Egypt. Brigadier Ernest Benjamin began a five-week training programme. The 2,500 men in this account represent the infantry contingent before the full brigade group assembled.",
    [jewishGroup,rocca],[
      G("Palestine Regiment",[1,2,3].map(n=>"inf|bn|"+n+"|Jewish infantry battalion "+n)),
      G("Combined infantry strength",[{kind:"inf",level:"co",short:"I",title:"Three training battalions",roll:[["Trainees",2500,"rifle",20]],note:"2,500 infantrymen across the three battalions."}])
    ],"20 September 1944","british");
  R("world-war-ii",1945,"JB","Jewish Brigade Group · Italian campaign","inf","brigade","Italy",
    "The brigade group entered combat in March with more than 5,000 volunteers from Palestine. Its engineers numbered over 250 and the transport company about 500. The field batteries and supporting companies reinforced the three Palestine Regiment battalions. Other British personnel also served with the brigade.",
    [jewishGroup,rocca],[
      G("Palestine Regiment",[1,2,3].map(n=>"inf|bn|"+n+"|Jewish infantry battalion "+n)),
      G("200th Jewish Field Regiment, Royal Artillery",[604,605,606].map(n=>"art|co|"+n+"|Field Battery "+n),"art","reg","200"),
      G("Support",["pioneer|co|643|643rd Field Company, Royal Engineers|Over 250 men.",
        {kind:"train",level:"co",short:"178",title:"178th Company, Royal Army Service Corps",companyRoll:true,roll:[["Estimated personnel",500,"crew",5]],note:"Approximately 500."},
        "medical|list|140|140th Field Ambulance","support|list|O|Ordnance field park","signal|list|S|Signals","support|list|R|Electrical and mechanical engineers","police|list|P|Provost detachment"],"support")
    ],"March 1945","british");
  R("jerusalem",1947,"P","Palestine Police · mandate-wide return","police","list","Mandatory Palestine",
    "The UN commission’s June figures include 479 British and Palestinian officers. The other ranks below distinguish permanent district forces, temporary and settlement police, and special constables. These totals extend beyond the Jerusalem district.",
    [["UN Palestine Commission · A/AC.21/W.6, paragraph 24","https://unispal.un.org/pdfs/AAC21W6.pdf#page=6"]],[
      G("District and settlement police",["police|list|B|British district police · 5,271","police|list|P|Palestinian district police · 3,218","police|list|S|Jewish settlement police · 1,929"],"police"),
      G("Temporary additional police",[{kind:"police",level:"co",short:"T",title:"Temporary additional police",roll:[["General guard duty",5053,"crew",31],["Railways and ports",1240,"crew",10]],note:"6,293 personnel."}],"police"),
      G("Special constables",["police|list|S|Jewish settlements · 13,481","police|list|U|Urban areas · 1,516 Jewish or Arab constables"],"police")
    ],"June 1947","british");
  R("pla",1976,"PL","Palestinian reinforcements · Lebanon","inf","list","Syria to Lebanon",
    "Rex Brynen estimates that roughly 3,000 men entered Lebanon from Syria after the January camp sieges. The figure combines the elements sent by Fatah and the Palestine Liberation Army. The nominal strengths of the parent brigades were larger.",
    [["Rex Brynen · Sanctuary and Survival, chapter 4","https://prrn.mcgill.ca/research/papers/brynen2_04.htm"]],[
      G("Palestine Liberation Army",["inf|list|H|Hittin Brigade elements","inf|list|Q|Al-Qadisiyya Brigade elements"]),
      G("Fatah",["inf|list|Y|Yarmuk Brigade elements"]),
      G("Combined reinforcement",[{kind:"inf",level:"co",short:"R",title:"Contingents entering Lebanon",roll:[["Estimated personnel",3000,"rifle",25]],note:"About 3,000 combined."}])
    ],"January 1976");
})();
