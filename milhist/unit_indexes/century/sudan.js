"use strict";
(()=>{
  const {R,G}=window.Century;
  const army=["Sudanese Armed Forces · organisation and changes of command","https://en.wikipedia.org/wiki/Sudanese_Armed_Forces"];
  const sdf=["Melik Society · Sudan Defence Force","https://www.melik.org.uk/discover/soldiers-of-the-nile/the-sudan-defence-force/"];
  const dar=["Invasion of Darfur · composition of Kelly’s force","https://en.wikipedia.org/wiki/Invasion_of_Darfur_(1916)"];
  const war=["British official history · The Mediterranean and Middle East, vol. I","https://www.generalstaff.org/WW2/Hist_UK/MedMiddleEastVol1.pdf#page=224"];
  const we=["War Establishment VI/SDF/162A/1 · infantry battalion","https://vickersmg.blog/wp-content/uploads/2020/03/vi_sdf_162a_1-16-march-1942-sudan-defence-force-an-infantry-battalion-1.pdf#page=5"];
  const south=["The First Sudanese Civil War · Torit mutiny","https://online.norwich.edu/documents/first-sudanese-civil-war#page=52"];
  const wb=["World Bank · Sudan, the emergence of the SPLA","https://documents1.worldbank.org/curated/en/165521468321282897/pdf/344110v10PAPER101Official0Use0only1.pdf#page=219"];
  const frd=["Federal Research Division · Sudan, Army","https://allrefer.hksapientia.org/country-guide-study/sudan/sudan140.html"];
  const csis=["CSIS · The Military Balance and Arms Sales in Yemen and the Red Sea States","https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/9309_yemen%26redseamilbal.pdf#page=37"];
  const slots=(k,l,n,name)=>Array.from({length:n},(_,i)=>`${k}|${l}|${String.fromCharCode(65+i)}|${name} ${String.fromCharCode(65+i)}`);
  const labels="Letters distinguish units when the return gives only their number.";
  R("colonial",1900,14,"14th Sudanese Battalion","inf","bn","Anglo-Egyptian Sudan",
    "Sudanese battalions formed part of the Egyptian Army. A study of the Sudanese military records a mutiny in the 14th Battalion in 1900.",
    [["White Rose eTheses · Sudanese units in the Egyptian Army","https://etheses.whiterose.ac.uk/id/eprint/294/1/uk_bl_ethos_392278.pdf#page=113"],sdf],[
      G("Sudanese infantry",["inf|bn|14|14th Sudanese Battalion"])
    ]);
  R("colonial",1916,"DF","Darfur expedition · assembled force","inf","list","Kordofan to Darfur",
    "Philip Kelly commanded about 2,000 men. The 13th and 14th Sudanese battalions contributed six companies between them. "+labels,[dar],[
      G("Sudanese infantry",slots("inf","co",6,"Company from 13th or 14th Sudanese Infantry")),
      G("Other infantry",[...slots("inf","co",2,"Arab Battalion company"),...slots("inf","co",2,"14th Egyptian Infantry company")]),
      G("Mounted troops",[...slots("cav","co",5,"Camel Corps company"),...slots("cav","co",2,"Mounted infantry company")],"cav"),
      G("Guns",[...slots("art","co",2,"12-pounder battery"),"mg|co|MG|Maxim battery"],"art")
    ],"March 1916");
  R("colonial",1916,"FC","Kelly’s flying column","cav","list","Um Shanga to Jebel el Hella",
    "Water shortages forced Kelly to split the expedition. He sent a smaller column forward on 22 March. The charts show the column’s reported strengths and gun totals.",[dar],[
      G("Mobile column",["cav|list|C|Camel Corps detachment|240 men",
        {kind:"inf",level:"co",short:"S",title:"Mounted infantry scouts",roll:[["Scouts",30,"rifle"]],note:"The figures count scouts on foot."},
        {kind:"art",level:"co",short:"G",title:"Field guns",roll:[["Field guns",2,"gun"]],note:"One silhouette for each of the two field guns."},
        {kind:"mg",level:"co",short:"M",title:"Maxim guns",roll:[["Machine guns",8,"mg"]],note:"Eight machine guns with crews omitted."}],"cav")
    ],"22 March 1916");
  R("interwar",1924,11,"11th Sudanese Battalion · Khartoum","inf","bn","Military hospital compound",
    "A group from the battalion took part in the November mutiny. The chart shows the parent formation. Only part of the battalion joined the rising.",[sdf,["Abbots Langley Scouts history · Sudanese troops in 1924","https://abbotslangleyscouts.org.uk/History/1st%20Abbots%20Langley%20Scout%20History%20Vol%20I%201909-1918.pdf#page=131"]],[
      G("Parent unit",["inf|bn|11|11th Sudanese Battalion"])
    ],"27 November 1924");
  R("interwar",1925,"SDF","Sudan Defence Force · formation","command","list","Anglo-Egyptian Sudan",
    "The new force of about 6,000 replaced the old numbered system with regional corps. British officers transferred from the Egyptian Army. Example companies show the main forms of service.",[sdf,["Sudan Defence Force · regional recruiting","https://en.wikipedia.org/wiki/Sudan_Defence_Force"]],[
      G("Regional corps",["cav|list|CC|Camel Corps · Kordofan","inf|list|EA|Eastern Arab Corps · Kassala","cav|list|WA|Western Arab Corps · Darfur","inf|list|EQ|Equatoria Corps · southern provinces"]),
      G("Illustrative companies",["cav|co|C|Camel Corps company","inf|co|E|Eastern Arab Corps infantry company","cav|co|W|Western Arab Corps mounted company","inf|co|Q|Equatoria Corps infantry company"])
    ],"January 1925");
  R("interwar",1930,9,"9th Sudanese Battalion · disbandment","inf","bn","Sudan",
    "The last numbered Sudanese battalion handed its colours to the Cameron Highlanders on disbandment.",[sdf],[
      G("Outgoing formation",["inf|bn|9|9th Sudanese Battalion"])
    ]);
  R("world-war-ii",1940,"SDF","Sudan Defence Force · mobilisation","inf","list","Sudan",
    "The force had 21 companies and about 4,500 men. Five motor machine gun companies used vans and trucks. A sixth followed. The Sudan Horse was converting to artillery. "+labels,[war],[
      G("Mobile companies",slots("mg","co",5,"Motor Machine Gun Company"),"mg"),
      G("Other elements",["inf|list|S|Remaining sixteen companies","art|list|SH|Sudan Horse|Converting to 3.7-inch howitzers"])
    ],"June 1940");
  R("world-war-ii",1940,"BG","British garrison · General Platt’s dispositions","inf","list","Sudan",
    "Three British battalions defended key centres at the opening of the East African campaign. The Sudan Defence Force appears separately.",[war],[
      G("Garrison",["inf|bn|2|2nd Battalion, West Yorkshire Regiment|Khartoum","inf|bn|1|1st Battalion, Essex Regiment|Atbara","inf|bn|1|1st Battalion, Worcestershire Regiment|Gebeit and Port Sudan"])
    ],"June 1940","british");
  R("world-war-ii",1942,"SDF","Sudan Defence Force · infantry battalion","inf","bn","War Establishment VI/SDF/162A/1",
    "The table assigns three rifle companies and a machine gun company. A rifle platoon had five at headquarters and three sections of eleven. The battalion return lists twelve machine guns and four 3-inch mortars. Headquarters figures in the diagrams are illustrative.",[we],[
      G("Battalion troops",["hq|list|HQ|Battalion headquarters","signal|list|1|No. 1 Signal Platoon","aa|list|2|No. 2 Anti-Aircraft Platoon","mortar|list|3|No. 3 Mortar Platoon"]),
      G("Companies",[...slots("inf","co",3,"Rifle company"),"mg|co|MG|Machine gun company|Three platoons"])
    ],"16 March 1942");
  R("transition",1948,"V","Sudanese volunteers · Palestine","inf","list","Egyptian service",
    "Colonel Hamid Saleh al-Malik selected 250 men for service alongside the Egyptian Army. Many had served in the Second World War.",[army],[
      G("Volunteers",[{kind:"inf",level:"co",short:"V",title:"Sudanese detachment",note:"One figure represents five volunteers.",roll:[["Selected personnel",250,"rifle",5]]}])
    ]);
  R("transition",1951,"SDF","Sudan Defence Force · service branches","command","list","Sudan",
    "The commandant’s description identified four infantry and camel units, a signals regiment and an anti-aircraft regiment among the larger formations.",[army],[
      G("Principal units",["inf|list|4|Four infantry and camel units","signal|reg|S|Signals regiment","aa|reg|AA|Anti-aircraft artillery regiment"])
    ],"July 1951");
  R("transition",1955,"EQ","Equatoria Corps · Torit","inf","list","Torit, Equatoria",
    "The garrison included three numbered companies. No. 2 Company mutinied after receiving orders to transfer north.",[south,army],[
      G("Torit garrison",[1,2,5].map(n=>`inf|co|${n}|No. ${n} Company, Equatoria Corps`))
    ],"18 August 1955");
  R("independence",1964,"W","Wau garrison","inf","list","Wau, Bahr al-Ghazal",
    "The attack on the Wau barracks was an early engagement of the southern war. The account gives the post but no reliable battalion identification.",[army],[
      G("Government forces",["inf|list|W|Wau barracks garrison"])
    ],"January 1964");
  R("independence",1969,"SA","Sudanese Army · national establishment","command","army","Sudan",
    "The reported 26,500 personnel included four infantry brigades and three independent battalions. The two armoured regiments used armoured cars. "+labels,[army],[
      G("Infantry",["inf|list|4|Four infantry brigades",...slots("inf","bn",3,"Independent infantry battalion")]),
      G("Other arms",[...slots("recon","bn",2,"Armoured car regiment"),"airborne|reg|P|Parachute regiment",...slots("art","bn",3,"Artillery regiment")])
    ]);
  R("republic",1973,"EG","Sudanese reinforcement brigade","inf","brigade","Egypt",
    "The brigade reached Egypt after the October fighting. The source identifies the brigade-sized deployment without detailing subordinate units.",[army],[
      G("Expeditionary force",["inf|list|S|Sudanese brigade"])
    ],"28 October 1973");
  R("republic",1983,"SPLA","Sudan People’s Liberation Army · founding groups","inf","list","Southern Sudan",
    "Soldiers from two Sudanese Army battalions joined elements of Anyanya II to form the nucleus of the SPLA. Only remnants of each battalion were present.",[wb],[
      G("Initial forces",["inf|list|104|Remnants of Battalion 104","inf|list|105|Remnants of Battalion 105","inf|list|A|Anyanya II elements"])
    ],"1983","spla");
  R("republic",1989,"SPLA","SPLA · successive training intakes","inf","list","Southern Sudan and Ethiopian training camps",
    "The movement identified successive classes of trained fighters as divisions. The dates give the graduation sequence. They give no indication of current divisional strength.",[wb],[
      G("Graduating divisions",["Jarad","Mour Mour","Kazuk","Zaizal","Intifadha","Intisar"].map((name,i)=>`inf|list|${i+1}|${name} Division|${1984+i}`))
    ],"1984–89","spla");
  R("republic",1991,"HQ","Army headquarters · regional commands","command","army","Khartoum",
    "The six commands reported to the general staff. The country study locates five of the divisional headquarters by number.",[frd,csis],[
      G("Regional commands",["inf|list|5|5th Division · Central|Al Ubayyid","inf|list|2|2nd Division · Eastern|Khashm al Qirbah","inf|list|6|6th Division · Western|Al Fashir","inf|list|1|1st Division · Southern|Juba","armor|list|7|7th Armoured Division · Khartoum|Ash Shajarah","command|list|N|Northern Command"])
    ]);
  R("republic",1991,"SA","Sudanese Army · field formations","inf","army","Sudan",
    "The totals span the regional commands. The specialised regiments and special forces battalion illustrate the lower levels of the establishment.",[frd,csis],[
      G("Manoeuvre brigades",["inf|list|17|Seventeen infantry brigades","armor|list|2|Two armoured brigades","mech|list|1|Mechanised brigade","recon|list|R|Reconnaissance brigade","airborne|list|P|Paratroop brigade","airborne|list|A|Air assault brigade"]),
      G("Supporting formations",[...slots("art","bn",3,"Artillery regiment"),"aa|list|AD|Two air defence brigades","pioneer|bn|E|Engineer regiment","inf|bn|SF|Special forces battalion"])
    ]);
})();
