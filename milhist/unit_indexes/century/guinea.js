"use strict";
(()=>{
  const {R,G}=window.Century;
  const history=["Guinea Tirailleurs · regimental history, companies and operations","https://fr.wikipedia.org/wiki/R%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais_de_Guin%C3%A9e"];
  const west=["Lower Guinea battalion · Kindia and Conakry","https://fr.wikipedia.org/wiki/Bataillon_autonome_de_Basse-Guin%C3%A9e"];
  const stations=["Fortif’Séré · colonial garrisons in 1914","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"];
  const survey=["French West Africa · La Guinée française, 1931","https://kwize.com/fr/textes/Afrique-occidentale-fran%C3%A7aise-La-Guin%C3%A9e-fran%C3%A7aise/"];
  const army=["AfricaGuinée · formation and deployments of the national army","https://www.africaguinee.com/armee-guineenne-sa-creation-ses-mutations-ses-campagnes-heroiques-et-ses/"];
  const un=["United Nations · S/4389/Add.4, contingent strengths","https://digitallibrary.un.org/record/620785/files/S_4389_Add.4-EN.pdf#page=1"];
  const unRoute=["United Nations · Security Council reports, July 1960","https://digitallibrary.un.org/record/604471/files/S_SUPP_1960_3--%5EOR_SC_1960_III%5E-FR.pdf#page=37"];
  const icg=["International Crisis Group · Guinea, Reforming the Army","https://www.files.ethz.ch/isn/121619/164%20Guinea%20-%20Reforming%20the%20Army.pdf#page=8"];
  const dia=["US Defense Intelligence Agency · Guinea, land forces","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=195"];
  const initial=["UNIDIR · ECOMOG deployment in Liberia","https://unidir.org/wp-content/uploads/2023/05/peacekeeping-in-africa-capabilities-and-culpabilities-en-11.pdf#page=122"];
  const mission=["United Nations · UNOMIL, technical team report","https://peacekeeping.un.org/sites/default/files/past/unomilFT.htm"];
  const border=["United Nations · lessons from Sierra Leone, ECOMOG deployments","https://peacekeepingresourcehub.un.org/sites/default/files/2026-02/Lessons%20Learned%20on%20UN%20Peacekeeping%20in%20Sierra%20Leone%20%282003%29.pdf#page=34"];
  const early="colonial",war="world-war-i",inter="interwar",ww="world-war-ii",post="transition",ind="independence",late="regional";
  const companies=letters=>[...letters].map(c=>`inf|co|${c}|Rifle company ${c}`);
  const contingent=(short,title,n,scale)=>({kind:"inf",level:"co",short,title,roll:[["Personnel",n,"soldier",scale]],note:`The return covers all ${n} personnel. Each figure represents ${scale}.`});
  R(early,1907,"G","Bataillon de Guinée · first formation","inf","bn","Conakry, the Liberian frontier and Coniagui country",
    "Three companies from the 1er régiment de tirailleurs sénégalais formed the new battalion. Its depot was in Conakry. The letters distinguish the companies where their former numbers are unknown.",[history],[
      G("Former companies of the 1er RTS",companies("ABC")),
      G("Depot",["support|list|D|Conakry depot"],"support")
    ],"1 January 1907");
  R(early,1907,"BI","Three colonial guard brigades","guards","list","French Guinea",
    "In April, three small guard formations replaced the short-lived battalion. The French designation brigade indigène referred to local security units commanded by detached officers.",[history],[
      G("Colonial guard",[1,2,3].map(n=>`guards|list|${n}|Brigade indigène No. ${n}`),"guards")
    ],"1 April 1907");
  R(war,1914,"4","4e RTS · detached companies in Guinea","inf","list","Kindia, Kankan, Nzérékoré and frontier posts",
    "The 1914 station list places two companies of the Dakar-based regiment in Guinea. Their posts extended to Guéckédou, Kouankan and Gouécké. The list omits the distribution of each company’s detachments.",[stations],[
      G("4e régiment de tirailleurs sénégalais",companies("AB")),
      G("Local guards",[1,2,3].map(n=>`guards|list|${n}|Brigade indigène No. ${n}`),"guards")
    ]);
  R(war,1915,"G","Re-formation of the Guinea battalion","inf","bn","French Guinea",
    "The Guinea battalion reappeared on 1 January 1915. The battalion history identifies a company that later served in the Volta region.",[history],[
      G("Territorial infantry",["inf|bn|G|Bataillon de Guinée|The internal wartime organisation is illustrative."])
    ],"1 January 1915");
  R(war,1916,"G","Guinea battalion · company with the Mollard column","inf","co","Dédougou, present-day Burkina Faso",
    "The battalion detached one company for the French operations against the Volta-Bani uprising. The card covers the Guinean contribution to the column.",[history,["Le Pays · Dédougou and the Bwa revolt","https://lepays.bf/revolte-bwa-de-1915-1916-regard-dun-historien/"]],[
      G("Detached infantry",["inf|co|G|Guinea battalion company"])
    ],"1915–16 campaign");
  R(inter,1919,"4","Bataillon de tirailleurs sénégalais No. 4","inf","bn","Kindia",
    "The postwar numbering system gave the Guinea battalion number 4. In the interwar period the battalion had four companies and maintained its main body at Kindia.",[history],[
      G("Territorial battalion",["inf|bn|4|BTS No. 4|Four rifle companies||4"])
    ],"1 October 1919");
  R(inter,1931,"4","Guinea garrison · 3rd Brigade","inf","bn","Kindia",
    "The colonial survey lists No. 4 Battalion under the 3rd Brigade in French West Africa. The letters show the four company positions in the interwar establishment.",[survey,history],[
      G("BTS No. 4",companies("ABCD"),"inf","bn","4")
    ]);
  R(ww,1939,"4","4e bataillon mobile de tirailleurs sénégalais","inf","bn","French Guinea",
    "Mobilisation gave the battalion its mobile designation on 2 September. It resumed its territorial title in April 1940.",[history],[
      G("Mobilised troops",["inf|bn|4|4e BMTS"])
    ],"2 September 1939");
  R(ww,1940,"G","Régiment de tirailleurs sénégalais de Guinée","inf","reg","French Guinea",
    "The battalion became the Guinea regiment in October. It took the full tirailleur title on 1 November. The regimental diagram illustrates its internal organisation.",[history],[
      G("Guinea regiment",["inf|reg|G|Régiment de tirailleurs sénégalais de Guinée"])
    ],"1 November 1940","vichy");
  R(ww,1944,"2","Guinea regiment · return to battalion strength","inf","bn","French Guinea",
    "The regiment became BTS No. 2 in January. In November the battalion resumed its territorial name, preserving a single formation across the change.",[history],[
      G("Territorial battalion",["inf|bn|G|Bataillon de tirailleurs sénégalais de Guinée|Former BTS No. 2"])
    ],"1 November 1944");
  R(post,1946,"BA","Bataillon autonome de Guinée","inf","bn","French Guinea",
    "The army redesignated the wartime battalion as an autonomous battalion in July. It remained a single unit until the division of responsibilities in 1948.",[history],[
      G("Postwar troops",["inf|bn|BA|Bataillon autonome de Guinée"])
    ],"1 July 1946");
  R(post,1948,"G","Lower and Upper Guinea battalions","inf","list","French Guinea",
    "The territorial battalion split into two autonomous units. The lower Guinea battalion held Kindia and Conakry. Its counterpart in Upper Guinea used the shorter Guinea designation again from 1950 to 1955.",[history,west],[
      G("Territorial battalions",["inf|bn|BG|Bataillon autonome de Basse-Guinée","inf|bn|HG|Bataillon autonome de Haute-Guinée"])
    ],"1 January 1948");
  R(ind,1958,"GN","Guinean Army · founding personnel","army","list","Camp Général Gallieni, Kindia",
    "Captain Noumandian Keita formed the first units at Kindia. The founding account lists 737 soldiers already in Guinea, including 50 NCOs and 687 other ranks. Further contingents arrived from French service later that year.",[army],[
      G("Personnel by grade",[{kind:"inf",level:"co",short:"GN",title:"Initial muster · 737 personnel",note:"Each rank group has its own figure scale. The chart covers the entire muster.",roll:[["NCOs",50,"soldier"],["Caporaux-chefs",75,"soldier"],["Corporals",135,"soldier"],["Soldiers",477,"soldier",3]]}])
    ],"1 November 1958");
  R(ind,1959,"GN","Two regional battalions and the transit company","army","list","Kankan, Kindia and Conakry",
    "Three contingents returned between November 1958 and July 1959. The 1st Battalion drew personnel from Upper Guinea and Forest Guinea. The 2nd drew from Lower and Middle Guinea.",[army],[
      G("Infantry",["inf|bn|1|1st Battalion · Kankan","inf|bn|2|2nd Battalion · Kindia"]),
      G("Movement of personnel",["train|co|T|Transit company · Conakry"],"train")
    ],"1958–59 formation");
  R(ind,1960,"GN","United Nations Force in the Congo · Guinea battalion","inf","bn","Mushie, Banningville and Kutu",
    "The Secretary-General’s 26 July report counted 741 personnel in one Guinean battalion. Its movement order directed the entire battalion upriver to three stations the following day.",[un,unRoute,army],[
      G("ONUC contingent",[contingent("GN","Guinea battalion · personnel return",741,3)])
    ],"26–27 July 1960");
  R(ind,1970,"GN","Conakry · November attack","inf","list","Conakry",
    "Regular infantry and civilian militias took part in the defence of the capital during the Portuguese-backed landing. The accounts identify the forces involved without an establishment for each unit.",[army,icg],[
      G("Defending forces",["inf|list|I|Regular army infantry","guards|list|M|Civilian militias"])
    ],"22 November 1970");
  R(ind,1984,"GN","Army · six military zones","army","list","Guinea",
    "The survey counts six infantry battalions with 400–600 personnel apiece. It also reports nineteen tactical battalions with 200–400 each, without identifying their individual designations or assignments. Letters distinguish the six infantry battalions.",[dia],[
      G("Zone headquarters",["Kindia","Labé","Kankan","Nzérékoré","Boké","Faranah"].map((s,i)=>`hq|list|${i+1}|Zone ${i+1} · ${s}`),"hq"),
      G("Infantry",[..."ABCDEF"].map(s=>`inf|bn|${s}|Infantry battalion ${s}|Estimated strength 400–600`).concat(["inf|list|T|Nineteen additional tactical battalions"])),
      G("Other ground battalions",["armor|bn|B|Armoured battalion|Estimated strength 200","airborne|bn|P|Paracommando battalion|Estimated strength 450","inf|bn|S|Special battalion|Estimated strength 650–850","pioneer|bn|G|Engineer battalion|Estimated strength 815","art|bn|A|Artillery battalion|Estimated strength 300"])
    ],"1984–85 survey");
  R(late,1990,"GN","Guinea · initial ECOMOG contribution","inf","list","Liberia",
    "The account of the initial West African deployment identifies 500 Guinean personnel. This figure covers the entire national contribution.",[initial,army],[
      G("ECOMOG",[contingent("GN","Guinean contingent · first deployment",500,5)])
    ],"August 1990");
  R(late,1995,"GN","ECOMOG · Monrovia return","inf","list","Liberia",
    "ECOMOG reported 609 personnel from Guinea to the UN technical team. The force as a whole fielded ten infantry battalions from six countries.",[mission],[
      G("National contribution",[contingent("GN","Guinea · 609 personnel",609,3)])
    ],"6–10 February 1995");
  R(late,1997,"GN","ECOMOG · Sierra Leone frontier","inf","list","Sierra Leone",
    "Guinean troops were already operating in Sierra Leone when ECOWAS extended the mandate. The UN study describes two Guinean battalions, mostly along the frontier. Letters distinguish the two units.",[border],[
      G("Frontier contingent",["inf|bn|A|Guinean battalion A","inf|bn|B|Guinean battalion B"])
    ],"From August 1997");

  const aug43=["George Nafziger · French Forces in West Africa, 12 August 1943, pp. 1–2","https://cgsc.contentdm.oclc.org/digital/api/collection/p15040coll6/id/5229/download#page=2"];
  R("world-war-ii",1943,"GN","Guinea regiment and garrison companies","inf","list","Dakar and French Guinea",
    "The August intelligence return places II Battalion of the Guinea regiment with the 2nd Colonial Division, which was reforming in Dakar. Seven companies in Guinea came under a separate divisional command.",[aug43],[
      G("2nd Colonial Division",["inf|bn|II|II Battalion · Guinea Tirailleurs"]),
      G("Middle West African Division",[31,32,33,34,35,36,37].map(n=>`inf|co|${n}|Guinea Garrison Company ${n}`))
    ],"12 August 1943");
  R("world-war-ii",1943,"A","Guinea artillery battalion","art","bn","Middle West African Division",
    "The 21st Battery had four documented heavy guns and an unspecified anti-aircraft component. The 22nd had two pairs of guns of different calibres. The illustrations show the eight guns whose numbers are recorded.",[aug43],[
      G("Batteries",[
        {kind:"heavy",level:"co",short:"21",title:"21st Battery · 164 mm guns",pieces:4,note:"The anti-aircraft guns have no recorded total."},
        {kind:"art",level:"co",short:"22",title:"22nd Battery · 90 mm and 65 mm",pieces:4,sections:[{count:2,profile:"pounder"},{count:2,profile:"gun"}],note:"Two 90 mm guns and two 65 mm mountain guns. The crews and gun profiles are illustrative."}
      ],"art")
    ],"12 August 1943");
  R("colonial",1912,"GC","Gardes de cercle · district command","police","list","French Guinea",
    "October instructions placed the guards at the disposal of each district administrator. They carried official orders, policed the district and escorted prisoners. The duties below belonged to a single guard body.",
    [["Gardes de cercle · account of the October 1912 instructions for Guinea","https://www.passionmilitaria.com/t120069-chechia-peu-courante-corps-des-gardes-cercle"]],[
      G("District establishment",["hq|list|C|Commandant de cercle · district administrator","police|list|GC|Gardes de cercle · police, dispatch and escort duties"],"police")
    ],"October 1912");
})();
