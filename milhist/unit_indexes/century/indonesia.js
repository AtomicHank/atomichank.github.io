"use strict";
(()=>{
  const {R,G}=window.Century;
  const rev="revolution", early="early-republic", order="new-order", reform="reform";
  const march=["Ministry of Culture · Ensiklopedia Sejarah Indonesia, Hijrah","https://esi.kemenbud.go.id/wiki/Hijrah_%28Long_March_Siliwangi%29"];
  const districts=["Indonesian Army · history of Korem 161/Wira Sakti","https://korem161-tniad.mil.id/sejarah"];
  const commandos=["Kopassus · origins and wartime service","https://en.wikipedia.org/wiki/Kopassus"];
  const siliwangi=n=>["Siliwangi dari masa ke masa · scan "+n,"https://id.wikisource.org/wiki/Halaman%3ASiliwangi_dari_masa_ke_masa.djvu/"+n];
  const garuda=n=>["Ministry of Defence · Garuda contingent register, PDF p. "+n,"https://www.kemhan.go.id/strahan/wp-content/uploads/migrasi/Produk/Pengerahan_Pasukan.pdf#page="+n];
  const kostrad=n=>["Indonesian Army · history of Kostrad units, PDF p. "+n,"https://tniad.mil.id/konten/unggahan/2022/02/R-Buku-Publikasi-Divif-3_Kostrad.pdf#page="+n];
  const timor=["Commission of Truth and Friendship · Indonesian military structure in East Timor","https://etan.org/etanpdf/2008/final%20ctf%20eng210508.pdf#page=66"];

  R(rev,1945,"TKR","People’s Security Army · Ambarawa","inf","list","Central Java",
    "Colonel Soedirman led Division V and coordinated the offensive at Ambarawa on 12 December. Other divisions sent battalions to the campaign. The fighting ended on 15 December.",
    [["TNI History Center · Soedirman","https://sejarah-tni.mil.id/2017/03/18/jenderal-besar-soedirman/"],["Ambarawa · participating commands and battalions","https://en.wikipedia.org/wiki/Battle_of_Ambarawa"]],[
      G("Regional commands",["inf|list|V|Division V · Banyumas|Colonel Soedirman","inf|list|K|Central Kedu Regiment|Lt Col M. Sarbini"]),
      G("Selected battalions in the campaign",["inf|bn|I|1st Battalion · Soerjosoempeno|Ngipik","inf|bn|VIII|VIII Battalion, Division III · Surabaya|Major Sarjono","inf|bn|X|X Battalion, Division IX · Yogyakarta|Major Soeharto"])
    ],"October–December 1945");
  R(rev,1948,"SLW","Siliwangi Division · evacuation from West Java","inf","division","Tasikmalaya to Central Java",
    "The Renville Agreement of 17 January prompted the division’s move east. Troops travelled by rail through Gombong or by road to Cirebon and then by sea to Rembang.",
    [march],[G("Formations leaving Tasikmalaya",["inf|list|T|Tarumanegara Brigade","inf|list|10|10th Regiment"])],"Early 1948");
  R(rev,1948,"II","II Brigade · Siliwangi Division","inf","brigade","Surakarta area",
    "Lt Col Sadikin’s four battalions occupied separate stations after the evacuation. The Tarumanegara Battalion also had a company at Cokrotulung.",
    [march,["Yogyakarta State University · Siliwangi in Surakarta, chapter III","https://eprints.uny.ac.id/21707/4/BAB%20III.pdf#page=20"]],[
      G("Infantry battalions",["inf|bn|I|I Battalion · Sunan Gunung Jati|Tasikmadu · Major Rukman","inf|bn|II|II Battalion · Tarumanegara|Delanggu · Major Sentot Iskandardinata","inf|bn|III|III Battalion · Ciremai|Colomadu · Major Umar","inf|bn|IV|IV Battalion · Kian Santang|Ngawi, later Sragen · Major Sambas Atmadinata"])
    ],"1948 · after the evacuation");
  R(rev,1949,"SLW","Siliwangi Division · return to West Java","inf","division","West Java",
    "The westward march began after the Dutch offensive in December 1948. The two battalion accounts identify separate routes through West Java.",
    [march],[G("Units on the march",["inf|bn|II|II Battalion, XIII Brigade|Major Lucas Kustaryo · toward Cikampek","inf|bn|III|III Battalion|Major Mohamad · Nyalenghor to Antarlina"])],"Winter 1948–49");
  R(rev,1949,"10","10th Brigade · Wehrkreis III","inf","brigade","Yogyakarta",
    "Lt Col Soeharto commanded the brigade and defence district. These were territorial sectors during the 1 March offensive. The sector numbers follow the provincial account of the day’s operations.",
    [["Yogyakarta Cultural Service · 1 March 1949 offensive","https://budaya.jogjaprov.go.id/berita/detail/876-pelaksanaan-serangan-umum-1-maret-1949"],["Yogyakarta provincial study · Wehrkreis III","https://jogjaprov.go.id/storage/files/shares/Pengumuman/2022/Maret/Naskah%20Akademik%20Serangan%20Umum%201%20Maret%201949%20sebagai%20Hari%20Nasional%20Penegakan%20Kedaulatan%20Negara/SO1Maret%20-%202022-4.pdf#page=48"]],[
      G("Subdistricts",["inf|list|101|SWK 101 · Yogyakarta|City reserve","inf|list|102|SWK 102 · Bantul|Southern sector","inf|list|103A|SWK 103A · Godean|Western sector","inf|list|104|SWK 104 · Sleman|North of the city","inf|list|105|SWK 105 · Gunung Kidul|Maguwo airfield and eastern approaches","inf|list|106|SWK 106 · Kulon Progo|Bantar bridge"]),
      G("Reinforcements by type",["navy|list|AL|Naval platoons","inf|list|MB|Mobile Brigade","inf|co|POL|Police company|Representative attachment","inf|list|TP|Tentara Pelajar · student troops","inf|list|L|Local militia"])
    ],"1 March 1949");

  R(early,1952,"III","Siliwangi · first commando company","inf","co","Bandung",
    "Colonel A. E. Kawilarang began organizing the territorial command’s commando unit in April. Mochammad Idjon Djanbi took command of the original company of about 100 men.",
    [commandos],[G("Territorial Army III",["inf|co|TT|Kesatuan Komando Tentara Territorium III · Kesko TT"])],"April 1952");
  R(early,1957,"I","Garuda I · UN Emergency Force","inf","bn","Egypt and Gaza",
    "Indonesia sent 559 personnel under Lt Col Hartoyo. The 15th Regiment contributed personnel and the 18th provided a company. The contingent established its command group at Rafah.",
    [garuda(28),["Indonesian history teaching archive · Garuda I","https://sites.google.com/guru.sma.belajar.id/historiaviteamagistra/xii-sejarah/indonesia-dalam-panggung-dunia/misi-pemeliharaan-perdamaian-garuda"]],[
      G("Contributing units",["inf|list|15|15th Infantry Regiment · Diponegoro|Selected personnel","inf|co|18|Company, 18th Infantry Regiment · Brawijaya|Malang"])
    ],"January–September 1957");

  // The divisional history lists later additions together with the original 1952 reorganization.
  const foot=(n,name)=>"inf|bn|"+n+"|"+n+" Infantry Battalion"+(name?" · "+name:"");
  const regiment=(n,name,place,units)=>G(n+" Infantry Regiment · "+name+" · "+place,units.map(x=>Array.isArray(x)?foot(...x):foot(x)),"inf","reg",n);
  R(early,1959,"SLW","Siliwangi Division · West Java regiments","inf","division","West Java",
    "The division converted its brigades into regiments beginning in 1952. This reconstruction uses the divisional history’s battalion lists, including the 328th formed in 1958 and the five battalions of the 7th Regiment awarded standards in December 1959.",
    [siliwangi(201),siliwangi(202),siliwangi(204),siliwangi(205)],[
      regiment(7,"Mesa Barwang","Purwakarta area",[[307,"Kala Hitam"],[312,"Tirtadjaja"],[317,"Banteng Taruna"],[322,"Siluman Merah"],[324,"Manguni"]]),
      regiment(8,"Surjakantjana","Banten and Bogor",[310,311,[313,"Pandji Malela"],315,325,329]),
      regiment(9,"Sunan Gunung Djati","Cirebon",[[306,"Guntur"],[309,"11 April"],319,320,321,[330,"Kudjang I"]]),
      regiment(10,"Guntur","West Priangan",[[301,"Kian Santang"],[305,"Tengkorak"],[308,"Trisula"],318,[326,"Gada"],328]),
      regiment(11,"Galuh","Tasikmalaya and Ciamis",[302,303,304,316,323,327])
    ],"Late 1950s · reconstructed roster");
  R(early,1960,"II","Garuda II · UN Operation in the Congo","inf","bn","Congo",
    "The first Indonesian contingent in the Congo numbered 1,074. The 330th from Siliwangi provided the infantry.",
    [garuda(28),["Indonesian history textbook · Garuda II","https://sman59jkt.sch.id/wp-content/uploads/2015/08/KelasXII-Sejarah-BS.pdf#page=224"]],[
      G("Contingent",["inf|bn|330|330 Infantry Battalion · Siliwangi","command|list|MP|Military police detachment","marine|list|KKO|Naval commando platoon"])
    ],"September 1960–May 1961");
  R(early,1962,"III","Garuda III · UN Operation in the Congo","inf","list","Congo",
    "The Ministry of Defence lists 3,457 people in the contingent under Brig Gen Kemal Idris and later Colonel Sabirin Mochtar. The register supplies the infantry and cavalry numbers used here.",
    [garuda(28)],[G("Contributing formations",["inf|bn|513|513 Infantry Battalion","armor|bn|7|7th Cavalry Battalion","inf|list|II|Elements of Kodam II · Sriwijaya"])],"December 1962–June 1963");
  R(early,1963,"161","Korem 161 · East Nusa Tenggara","command","list","East Nusa Tenggara",
    "Two new military districts joined the original three in 1963. The Army gave the regional command its Wira Cakti standard in 1966.",
    [districts],[G("Military districts",["command|list|1601|Kodim 1601 · Sumba","command|list|1605|Kodim 1605 · Flores","command|list|1608|Kodim 1608 · Timor","command|list|1611|Kodim 1611 · North Central Timor and Belu","command|list|1607|Kodim 1607 · Sikka and East Flores"])]);
  R(early,1965,"RPK","Army Para-Commando Regiment · RPKAD","airborne","reg","Indonesia",
    "The Army selected veterans of Operation Trikora for the second and third battalions in 1963. The regiment served in the confrontation with Malaysia and participated in the mass killings that began in 1965.",
    [commandos,kostrad(37)],[G("Para-commandos",[1,2,3].map(n=>"airborne|bn|"+n+"|Battalion "+n+", RPKAD"),"airborne")]);

  R(order,1973,"VI","Garuda VI · second UN Emergency Force","inf","bn","Egypt",
    "Colonel Rudini commanded 418 personnel. Brawijaya’s 512th Battalion provided most of the contingent.",
    [garuda(29)],[G("Principal contributing unit",[foot(512,"Brawijaya")])],"26 December 1973–2 October 1974");
  R(order,1975,"A","Operation Seroja · Dili invasion force","airborne","list","Dili, East Timor",
    "Indonesian forces invaded East Timor on 7 December. Marine landings and parachute drops opened the assault on Dili. These entries identify units that contributed troops to the task force. Only part of each unit deployed.",
    [["Timor-Leste truth commission · Indonesian preparations and invasion","https://transitionaljusticedata.org/public_files/reportTCID190.pdf#page=169"],["Airborne operations · Dili force breakdown","https://msmunir-ina.blogspot.com/2009/07/serbuan-pasukan-linud-di-dili.html"]],[
      G("18th Airborne Infantry Brigade · Kostrad",["airborne|bn|501|501 Raider Battalion elements|Major Ismail","airborne|bn|502|502 Raider Battalion elements|Major Warsito"],"airborne","brigade",18),
      G("Other forces",["airborne|list|1|Group 1 · Kopassandha para-commandos","marine|bn|5|5th Battalion landing team · 1st Marine Landing Brigade","air|list|A|Detachment A · Air Force Kopasgat"])
    ],"7 December 1975");
  R(order,1978,"VIII","Garuda VIII · two rotations in Egypt","inf","list","Egypt · UNEF II",
    "Colonel Sugiarto and Colonel R. Atmanto commanded successive contingents of 510 each. The marine company and student platoon served with the second rotation shown.",
    [garuda(30)],[
      G("VIII/7 · April–November 1978",[foot(143,"Sriwijaya")]),
      G("VIII/8 · November 1978–May 1979",["inf|list|I|Bukit Barisan territorial command personnel","marine|co|M|Marine company","inf|list|MW|Student regiment platoon · Menwa"])
    ],"April 1978–May 1979");
  R(order,1980,3,"Group 3 · Kopassandha","airborne","list","Kariango, South Sulawesi",
    "The Army established the group headquarters at the new Kariango complex. Its service history identifies three combat detachments before the 1985 reorganization.",
    [kostrad(34)],[G("Headquarters and detachments",["hq|list|HQ|Group headquarters","airborne|list|31|Combat Detachment 31","airborne|list|32|Combat Detachment 32","airborne|list|33|Combat Detachment 33"])]);
  R(order,1985,3,"3rd Airborne Infantry Brigade · Kopassus","airborne","brigade","Kariango",
    "Colonel Tarub commanded the brigade formed from Group 3. Combat Detachment 31 became the 1st Battalion.",
    [kostrad(34),kostrad(56)],[G("Brigade elements",["hq|list|HQ|Brigade headquarters and headquarters detachment","airborne|bn|1|1st Airborne Infantry Battalion","airborne|bn|2|2nd Airborne Infantry Battalion"])],"6 March 1985");
  R(order,1985,"161","Korem 161 · territorial infantry","inf","list","East Nusa Tenggara",
    "The Army reorganized 743-BS as a territorial battalion on 11 December.",
    [districts],[G("Territorial unit",[foot(743,"Pradnya Samapta Yudha")])],"11 December 1985");
  const airborne=["hq|list|HQ|Brigade headquarters detachment","airborne|bn|431|431 Airborne Infantry Battalion · Satria Setia Perkasa","airborne|bn|432|432 Airborne Infantry Battalion · Waspada Setia Jaya"];
  R(order,1986,3,"3rd Airborne Infantry Brigade · transfer to Kostrad","airborne","brigade","Kariango",
    "The 3rd Brigade transferred from Kopassus to the Army Strategic Reserve. Its two infantry battalions received the numbers 431 and 432.",
    [kostrad(35),kostrad(56)],[G("Tri Budi Maha Sakti",airborne,"airborne")],"9 December 1986");
  R(order,1988,3,"3rd Airborne Infantry Brigade · three battalions","airborne","brigade","Kariango",
    "The conversion of 724 Territorial Infantry Battalion into 433 Airborne Infantry Battalion gave the brigade its third manoeuvre battalion.",
    [kostrad(35),kostrad(37)],[G("Tri Budi Maha Sakti",[...airborne,"airborne|bn|433|433 Airborne Infantry Battalion · Julu Siri"],"airborne")],"22 November 1988");
  R(order,1992,"XII","Garuda XII · UN Transitional Authority in Cambodia","inf","list","Cambodia",
    "Four Indonesian contingents each numbered 850. The dates show overlapping deployments. The register identifies the battalion that supplied the core of each force and the marine contribution to B and D.",
    [garuda(30)],[
      G("XII-A · March–December 1992",["airborne|bn|503|503 Infantry Battalion · Kostrad"]),
      G("XII-B · June 1992–February 1993",["airborne|bn|305|305 Airborne Infantry Battalion","marine|co|1|Marine company · first of two","marine|co|2|Marine company · second of two"]),
      G("XII-C · December 1992–October 1993",[foot(411,"Kostrad")]),
      G("XII-D · January 1993–February 1994",[foot(303,"Kostrad"),"marine|list|M|Marine contingent|213 personnel"])
    ],"1992–94 · four contingents");
  R(order,1995,"431","431 Airborne Infantry Battalion · Rajawali Company","airborne","bn","East Timor",
    "The battalion’s deployment log records a 127-person company under Captain Udjiono Hary S during the occupation of East Timor.",
    [kostrad(62)],[G("Deployed company",["airborne|co|R|Kompi Rajawali"])],"1995–96");

  R(reform,1998,"164","Korem 164 · Wira Dharma","inf","list","East Timor",
    "During Indonesia’s occupation, the provincial command controlled two local infantry battalions and thirteen district commands. The commission distinguishes these permanent units from temporary deployments.",
    [timor],[G("Organic battalions",["inf|bn|744|744 Infantry Battalion|Dili","inf|bn|745|745 Infantry Battalion|Lospalos"]),G("Territorial network",["command|list|KD|Military districts 1627–1639"])],"Before the 1999 withdrawal");
  R(reform,1999,"161","Korem 161 · withdrawal from East Timor","inf","list","East Nusa Tenggara",
    "Army order Skep/26/IX/1999 placed 744 Battalion under Korem 161. The same order dissolved 745 Battalion.",
    [districts,timor],[G("Transferred to Wira Sakti",[foot(744,"Satya Yudha Bhakti")]),G("Disbanded",["inf|list|745|745 Infantry Battalion · Sampada Yudha Bhakti"])],"21 September 1999");
  R(reform,1999,"431","Kostrad · Maluku deployment","airborne","list","Maluku",
    "Major Amrin led 650 personnel from 431 Battalion on security duty in Maluku.",
    [kostrad(62)],[G("3rd Airborne Infantry Brigade",[airborne[1]],"airborne","brigade",3)]);
  R(reform,2000,"431","Kostrad · Papua New Guinea border","airborne","list","Indonesian side of the Papua New Guinea border",
    "The battalion’s service record lists a 650-person border contingent commanded by Major Abdul Rachim Siregar.",
    [kostrad(62)],[G("3rd Airborne Infantry Brigade",[airborne[1]],"airborne","brigade",3)],"2000–01");
})();
