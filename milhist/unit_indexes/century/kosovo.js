"use strict";
(()=>{
  const {R,G}=window.Century;
  const zone=["ICTY · Milutinović and others, trial judgment, volume I, chapter on the KLA","https://www.icty.org/x/cases/milutinovic/tjug/en/jud090226-e1of4.pdf#page=318"];
  const brigade=["Kosovo Specialist Chambers · Prosecution filing F01415, annex 1, paragraphs 385–386","https://repository.scp-ks.org/LW/Published/Filing/0b1ec6e9810c9ed4/ANNEX%201%20to%20Prosecution%20submissions%20pursuant%20to%20Order%20F01283.pdf#page=139"];
  R("conflict",1998,"2","2nd Battalion · 123rd Brigade","inf","bn","Budakovë / Budakovo · Pashtrik zone",
    "A prosecution filing dates the formation of this battalion to about 26 June and identifies its first company by village. These entries follow that account. Company strengths remain uncertain.",[brigade,zone],[
      G("Initial company",["inf|co|1|1st Company · Budakovë|Isa Morina"])
    ],"June 1998");
  R("conflict",1998,"123","123rd Brigade · 2nd Battalion expansion","inf","brigade","Pashtrik / Paštrik operational zone",
    "The filing describes three additional companies forming in July and August, alongside the original company at Budakovë. The diagram covers this battalion only.",[brigade,zone],[
      G("2nd Battalion · Sadik Halitjaha",["inf|co|1|1st Company · Budakovë|Isa Morina","inf|co|2|2nd Company · Bukosh|Shaban Gashi","inf|co|3|3rd Company · Papaz","inf|co|4|4th Company · Maqitevë|Selim Haziraj"],"inf","bn","2")
    ],"July–August 1998");
  R("conflict",1999,"KLA","Kosovo Liberation Army · operational zones","command","list","Kosovo",
    "The ICTY judgment describes seven operational zones and a hierarchy of brigades, battalions, companies, platoons and squads. Field organisation varied across the zones.",[zone,brigade],[
      G("General Staff and zones",["hq|list|GS|General Staff",...["Drenica","Pashtrik / Paštrik","Dukagjin","Shala / Šalja","Llap / Lab","Nerodime / Nerodimlje","Karadak"].map(n=>"command|list|"+n.slice(0,2)+"|"+n+" operational zone")]),
      G("Pashtrik zone",["inf|list|123|123rd Brigade"])
    ]);
  const un=["UNMIK · Regulation 1999/8 establishing the Kosovo Protection Corps","https://unmik.unmissions.org/sites/default/files/regulations/02english/E1999regs/RE1999_08.htm"];
  R("protection",1999,"KPC","Kosovo Protection Corps · authorised strength","rescue","list","United Nations Interim Administration Mission in Kosovo",
    "UNMIK created a civilian emergency service under the authority of the UN Special Representative, with daily direction from KFOR. Its mandate excluded policing.",[un],[
      G("Personnel ceilings",[{kind:"rescue",level:"co",short:"KPC",title:"Active and reserve members",note:"Each figure represents 100 authorised posts. The two ceilings do not measure actual recruitment.",roll:[["Active members",3000,"officer",100],["Reserves",2000,"officer",100]]}]),
      G("Mandated tasks",["rescue|list|D|Disaster response","rescue|list|SR|Search and rescue","train|list|H|Humanitarian assistance","pioneer|list|E|Support for mine clearance","pioneer|list|R|Infrastructure and community reconstruction"])
    ],"20 September 1999");
  R("protection",2000,"KPC","Kosovo Protection Corps · regional groups","rescue","list","Kosovo",
    "Six regional groups organised civil protection work. The corps had a separate chain of command from the former wartime army.",[un,["Bonn International Center for Conversion · Regional task groups","https://bicc.de/Publikationen/brief20.pdf#page=22"],["Danish Immigration Service · Regional groups in Kosovo","https://www.nyidanmark.dk/-/media/Files/US/Landerapporter/RapportKosovodk2001.pdf?hash=CC940A50BDDDDDE2DDD0E3495D3A019DB6653965&la=da#page=5"]],[
      G("Regional task groups",["Drenica","Prizren","Pejë / Peć","Mitrovica","Prishtina / Priština","Gjilan / Gnjilane"].map(n=>"rescue|list|"+n.slice(0,2)+"|"+n))
    ]);
})();
