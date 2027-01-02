"use strict";
(()=>{
  const {R,G}=window.Century;
  const ref={
    s40: ["Army of the Levant", "https://en.wikipedia.org/wiki/Army_of_the_Levant"],
    ar48: ["Steven Thomas · Arab forces in 1948", "https://balagan.info/arab-order-of-battle-in-the-1948-arab-israeli-war"],
    secession: ["Karol Sorby · Syrian secession", "https://www.sav.sk/journals/uploads/092611431_Sorby.pdf#page=4"],
    six: ["Six-Day War · Order of battle", "https://en.wikipedia.org/wiki/Six-Day_War_order_of_battle"],
    s67: ["Modern Spearhead · Syrian Army, 1967", "https://modernspearhead.wordpress.com/wp-content/uploads/2013/06/syria_1967.pdf#page=3"],
    war: ["1973 Arab–Israeli War · Orders of battle", "https://static1.1.sqspcdn.com/static/f/193949/12607833/1307560737270/Frank%27s%2BCombined%2B1973%2BHandout.pdf#page=11"],
    kuwait: ["CSIS · Lessons of the Gulf War", "https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/941015lessonsgulfiv-chap03.pdf#page=99"],
    gulf: ["Andrew Leyden · Gulf War Debriefing Book", "https://mcoecbamcoepwprd01.blob.core.usgovcloudapi.net/library/ebooks/Gulf_War_Debriefing_Book_Andrew_Leyden.pdf#page=56"],
    s00: ["CSIS · Israel and Syria, October 2000", "https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/peacewarisraelsyria.pdf#page=39"],
    s48: ["1948 Arab–Israeli War", "https://en.wikipedia.org/wiki/1948_Arab%E2%80%93Israeli_War"],
    lebanon: ["ecoi.net · Syrian forces in Lebanon", "https://www.ecoi.net/en/file/local/1397395/1226_1493118167_17011261.pdf#page=2"],
    csis: ["CSIS · Perilous Prospects, 1995", "https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/951219perilousprospects.pdf#page=52"]
  };

  function positions(count,kind,title){
    return Array.from({length:count},(_,i)=>`${kind}|bn|${i+1}|${title} · ${i+1}|Establishment position`);
  }
  R("mandate",1930,"TS","Special Troops of the Levant","command","list","French Mandate",
    "The French Army of the Levant recruited infantry, cavalry and camel troops locally. The chart follows the interwar structure. The numbers mark positions within each arm.",[ref.s40],[
      G("Locally raised infantry",positions(10,"inf","Infantry battalion")),
      G("Mounted arm",["cav|list|C|Four cavalry squadrons","cav|list|M|Three camel companies"]),
      G("Supporting troops",["pioneer|list|E|Engineers","recon|list|AC|Armoured car detachments"])
    ],"1926–1939 establishment");
  R("mandate",1941,"BL","Battalions of the Levant","inf","list","Syria and Lebanon",
    "The Special Troops included eight Syrian battalions alongside three Lebanese light infantry battalions. This view expands only the Syrian battalions. Their numbering indicates positions in the return.",[ref.s40],[
      G("Syrian infantry",positions(8,"inf","Levant battalion")),
      G("Other Special Troops",["inf|list|L|Three Lebanese light infantry battalions","art|list|A|Two artillery groups","cav|list|C|Circassian cavalry|Fifteen squadrons, including three motorised"])
    ],"June 1941");
  R("independence",1948,"1","1st Infantry Brigade · Opening force","inf","brigade","Southern Syria",
    "The 1st Brigade furnished the formation ready for operations at the outbreak of war. Letters indicate the position of each unnamed battalion or company.",[ref.s48],[
      G("Infantry and artillery",["inf|bn|A|Infantry battalion A","inf|bn|B|Infantry battalion B","art|list|FA|Supporting batteries"]),
      G("Armoured battalion",["armor|co|T|Light tank company|French Renault tanks","recon|co|A|Armoured car company A","recon|co|B|Armoured car company B"],"armor","bn","T")
    ],"May 1948");
  R("independence",1948,"SF","Syrian expeditionary force","inf","list","Palestine front",
    "The initial contingent comprised one infantry brigade. Reinforcements increased the commitment to two brigades with armoured and artillery support. The attached tank companies varied by operation.",[ref.ar48],[
      G("Infantry formations",["inf|list|I|First brigade contingent","inf|list|II|Reinforcing infantry brigade"]),
      G("Armour and guns",["armor|bn|T|Tank battalion|French-built tanks","recon|bn|AC|Armoured car battalion","art|reg|A|Artillery regiment"])
    ],"1948 campaign");
  R("united-arab-republic",1961,"1","First Army · Damascus crisis","command","army","Northern Region of the United Arab Republic",
    "The Syrian command crisis divided the First Army. Two columns entered Damascus. The artillery formation ordered toward the capital turned back. Abd al-Karim al-Nahlawi’s account identifies the units involved and the company guarding First Army headquarters.",[ref.secession,["Al-Nahlawi interview · September 1961, part 6 (Arabic)","https://jablah.net/%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85-%D8%A7%D9%84%D9%86%D8%AD%D9%84%D8%A7%D9%88%D9%8A-%D8%A7%D9%84%D8%A5%D9%86%D9%82%D9%84%D8%A7%D8%A8-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D9%88%D8%AD/"]],[
      G("Qatana camp",["armor|list|70|70th Armoured Brigade","mech|list|72|72nd Mechanised Infantry Brigade"]),
      G("Columns entering Damascus",["armor|bn|T|Tank battalion|Qatana column","recon|bn|DG|Desert Guard Battalion|Dumayr"]),
      G("Mezzeh airfield",["pioneer|bn|E|Engineer battalion"]),
      G("Headquarters Guard Battalion",["guards|co|HG|Ceremonial guard company|Ihsan Hammour"],"guards","bn","HG"),
      G("Damascus commands",["command|list|HQ|First Army headquarters","inf|list|G|Damascus garrison","airforce|list|AF|Air force command"]),
      G("Qutayfa",["art|list|FA|Artillery brigade"])
    ],"28 September 1961");
  const names={i:["inf","Infantry"],r:["inf","Reserve infantry"],a:["armor","Armoured"],m:["mech","Mechanised"],g:["art","Artillery"]};
  function group(n,s){
    return G(`Group Brigade ${n}`,s.split(" ").map(token=>{
      const [kind,label]=names[token[0]],id=token.slice(1);
      return `${kind}|list|${id}|${label} Brigade ${id}`;
    }),"command","brigade",n);
  }
  R("republic",1967,"G","Golan front · Brigade groups","command","army","Golan Heights and Quneitra",
    "Three group headquarters administered the brigades. Front-line infantry brigades received tank support. The groups identify administrative assignments, which could differ from battlefield attachments.",[ref.six,ref.s67],[
      group(12,"i11 r132 r80 a44"),group(35,"i8 i19 i32 m17"),group(42,"i25 r50 r60 a14"),
      G("Front-line infantry brigade · Typical support",["armor|bn|T|Attached tank battalion|T-34/85 and SU-100 vehicles","inf|list|NG|National Guard battalions|Seven across the front"])
    ],"June 1967");
  const era="assad";
  function brigade(token){
    const [kind,label]=names[token[0]],number=token.slice(1);
    const org={
      i:["inf","inf","mech","armor","art"],m:["mech","mech","armor","art"],a:["armor","armor","armor"],g:["art","heavy","art"]
    }[token[0]];
    const titles={inf:"Infantry",mech:"Mechanised infantry",armor:"Tank",art:"Artillery",heavy:"Heavy howitzer"};
    return G(`${label} Brigade ${number}`,org.map((k,i)=>`${k}|bn|${i+1}|${titles[k]} battalion · ${i+1}|Establishment position`),kind,"brigade",number);
  }
  for(const [n,units] of [[5,"i61 i112 m132 g50 a47"],[7,"i68 i85 m121 g70 a78"],[9,"i33 i52 g89 a43"],[1,"a4 a91 m2"],[3,"a20 a65 m15"]]){
    const type=n<5?"Armoured":"Infantry";
    R(era,1973,n,`${type} Division ${n} · Golan Heights`,n<5?"armor":"inf","division",n<5?"Operational reserve":"Forward echelon",
      (n<5?"The two tank brigades and mechanised brigade formed the manoeuvre force.":"An attached tank brigade reinforced the infantry division.")+
      (n===9?" The 90th Infantry Brigade went to general reserve.":"")+" Battalion numbers mark positions in the brigade models. Returns differ over tank and carrier types.",[ref.war],
      units.split(" ").map(brigade),"October 1973");
  }
  R(era,1973,"GHQ","General reserve","command","army","Syria",
    "The reserve included separate brigades, special troops and independent support battalions. The 90th Infantry Brigade came from the 9th Infantry Division.",[ref.war],[
      G("Separate brigades",["armor|list|70|70th Armoured Brigade","armor|list|141|141st Armoured Brigade","inf|list|30|30th Infantry Brigade","inf|list|90|90th Infantry Brigade","mech|list|62|62nd Mechanised Brigade"]),
      G("Special and heavy units",["airborne|bn|82|82nd Parachute Battalion","armor|bn|88|88th Heavy Tank Battalion|IS-3M","heavy|bn|SP|Heavy self-propelled artillery battalion|ISU-152","art|list|69|69th Rocket Brigade"])
    ],"October 1973");
  R("assad",1973,"SN","Syrian Navy · Battle of Latakia","navy","list","Off Latakia",
    "A torpedo boat and a minesweeper screened three missile boats off the Syrian coast. The account identifies the vessels by type.",
    [["US Army Command and General Staff College · Battle of Latakia","https://cgsc.contentdm.oclc.org/digital/api/collection/p4013coll3/id/4162/download#page=29"]],[
      G("Missile boats",["navy|list|K|Two Komar-class missile boats","navy|list|O|One Osa-class missile boat"],"navy"),
      G("Pickets",["navy|list|TB|Torpedo boat","navy|list|MS|Minesweeper"],"navy")
    ],"6–7 October 1973");
  R(era,1982,"1","1st Armoured Division · Lebanon","armor","division","Bekaa Valley",
    "This view follows the division’s three main manoeuvre brigades in the Lebanon campaign. The battalion groupings illustrate the reported Syrian brigade types. Battalion numbers indicate establishment positions.",[ref.lebanon,ref.war],[
      brigade("a91"),brigade("a76"),brigade("m58")
    ],"June 1982");
  R(era,1991,"9","9th Armoured Division · Gulf War","armor","division","Joint Forces Command North",
    "Syria sent three combat brigades of the 9th Division and a special forces regiment to the coalition. The brigade labels show positions within the contingent.",[ref.kuwait,ref.gulf],[
      G("Divisional contingent",["armor|list|A|Combat brigade A","armor|list|B|Combat brigade B","armor|list|C|Combat brigade C"]),
      G("Separate contingent",["inf|reg|SF|Special forces regiment"])
    ],"February 1991");
  R(era,1995,"SA","Syrian Army · Divisional establishments","command","army","Syria",
    "The December estimate counted six armoured divisions, three mechanised divisions, a Republican Guard division and a special forces division. Each group shows one formation type.",[ref.csis],[
      G("Armoured division",["armor|list|A|Three armoured brigades","mech|list|M|One mechanised brigade","art|reg|G|Divisional artillery regiment"],"armor","division","AD"),
      G("Mechanised division",["armor|list|A|Two armoured brigades","mech|list|M|Two mechanised brigades","art|reg|G|Divisional artillery regiment"],"mech","division","MD"),
      G("Republican Guard division",["armor|list|A|Three armoured brigades","mech|list|M|One mechanised brigade","art|reg|G|Divisional artillery regiment"],"guards","division","RG"),
      G("Special forces division",["A","B","C"].map(n=>"inf|reg|"+n+"|Special forces regiment "+n),"inf","division","SF")
    ]);
  R("bashar-al-assad",2000,"I","I Corps · Damascus and the Golan","command","corps","Damascus",
    "The October 2000 assessment places two mechanised divisions in the Golan sector. This selection follows the named divisions and separates the formations near the capital.",[ref.s00],[
      G("Golan sector",["mech|list|5|5th Mechanised Division","mech|list|7|7th Mechanised Division","armor|list|9|9th Armoured Division|Support"]),
      G("Damascus area",["armor|list|1|1st Armoured Division|Northeast of Qatana","guards|list|RG|Republican Guard Division"])
    ],"October 2000");
  R("bashar-al-assad",2000,"SF","Special forces · Lebanon sector","inf","list","Syrian forces available for the Lebanon front",
    "The CSIS assessment identifies three special forces regiments with combat experience in Lebanon. Letters distinguish the three positions because the assessment omits the regimental numbers.",[ref.s00],[
      G("Special forces",["A","B","C"].map(n=>"inf|reg|"+n+"|Special forces regiment "+n))
    ],"October 2000");

  const security55=["US Department of State · Syrian security forces, 7 July 1955, paras. 11–16","https://history.state.gov//historicaldocuments/frus1955-57v13/d299"];
  R("independence",1955,"A","Syrian Army · field establishment","command","army","Syria",
    "The US assessment put army strength at 35,200. Its equipment totals combined 87 tanks and self-propelled weapons, 382 artillery and heavy infantry weapons, and 150 transport vehicles. The battalion numbers distinguish slots in the return. Company layouts are illustrative.",[security55],[
      G("Brigade forces",["inf|list|6|Six infantry brigades","armor|list|1|One armoured brigade"]),
      G("Artillery",[1,2,3,4,5].map(n=>"art|bn|"+n+"|Artillery battalion · "+n+" of 5"),"art"),
      G("Commandos",["inf|bn|C|Commando battalion"])
    ],"7 July 1955");
  R("independence",1955,"DP","Desert Patrol and internal security","police","list","Central and eastern Syria",
    "The 400 members of the Desert Patrol served in two companies. The assessment gives no split between the companies. They formed part of a 5,000-person internal security establishment separate from the army.",[security55],[
      G("National return",[{kind:"police",level:"co",short:"IS",title:"Internal security establishment",roll:[
        ["National Gendarmerie",2800,"rifle",20],["Desert Patrol",400,"rifle",5],["Police",1800,"crew",15]
      ],note:"5,000 personnel."}],"police"),
      G("Desert Patrol",["police|co|C|Company in central Syria|Illustrative strength.","police|co|E|Company in eastern Syria|Illustrative strength."],"police")
    ],"7 July 1955");
  const airInventory=["Noam Hartoch · Syrian aircraft inventory, table 12, p. 178","https://kclpure.kcl.ac.uk/ws/portalfiles/portal/45249413/2015_Hartoch_Noam_1068300_ethesis.pdf#page=179"];
  for(const [year,c47,il14] of [[1959,3,5],[1960,2,7]]){
    R("united-arab-republic",year,"AF","Northern Region · air inventory","airforce","list","Syria",
      "The annual average was "+(157+c47+il14)+" aircraft across the Syrian inventory, including 111 combat aircraft, 36 trainers and ten helicopters. Thirty of the 73 MiG-17s were stored at Hamat and Egyptian crews operated fifteen with No. 30 Squadron at Dumeir. Airline crews operated the C-47s under air force control.",
      [airInventory],[
        G("Combat inventory",["airforce|list|17|73 MiG-17F/PF · including stored aircraft","airforce|list|15|20 MiG-15bis/UTI","airforce|list|M|15 Gloster Meteors","airforce|list|28|3 Il-28R"],"airforce"),
        G("Transport aircraft",["airforce|list|47|"+c47+" Douglas C-47","airforce|list|14|"+il14+" Ilyushin Il-14"],"airforce"),
        G("Rotary wing",[ {kind:"airforce",level:"co",short:"H",title:"Helicopter inventory",roll:[["Mil Mi-1",5,"helicopter"],["Mil Mi-4",5,"helicopter"]],note:"Ten helicopters. Silhouettes illustrate type."} ],"airforce"),
        G("Training fleet",["airforce|list|1|28 DHC-1 Chipmunks","airforce|list|18|8 Yak-18"],"airforce")
      ],year+" annual average");
  }
  R("republic",1970,"5","5th Division group · northern Jordan","armor","division","Ramtha and Irbid",
    "The September assessment placed nearly 300 Syrian tanks and 60 artillery pieces in northern Jordan. The recorded formation included two armoured brigades and a tank battalion. The second echelon included supply vehicles and bulldozers. The battalion diagram is illustrative.",
    [["Joint Force Quarterly · Countering Syria’s 1970 Invasion of Jordan","https://intelros.ru/pdf/jfq_55/25.pdf#page=5"]],[
      G("5th Division",["hq|list|HQ|Divisional headquarters","armor|list|2|Two armoured brigades","armor|bn|T|Tank battalion"],"armor"),
      G("Second echelon",["train|list|T|Supply vehicles","pioneer|list|E|Bulldozers"],"support")
    ],"21 September 1970");
})();
