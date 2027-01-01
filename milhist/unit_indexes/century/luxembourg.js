"use strict";
(()=>{
  const {R,G}=window.Century;
  const museum="https://policemusee.lu/page/contentitemtype/8/FRE/index.html";
  const nato="https://www.nato.int/en/about-us/nato-history/history-by-theme/my-country-and-nato/luxembourg-and-nato";
  const diekirch="https://diekirch.lu/fileadmin/user_upload/Deiwelselter/DWE_SPECIAL_ARMEI_orc_1.pdf#page=5";
  const effort="https://gouvernement.lu/dam-assets/documents/actualites/2022/03-mars/28-effort-defense/Conf%C3%A9rence-de-presse-effort-defense.pdf#page=9";
  const volunteers=()=>G("Forces under the major-commandant",["inf|co|V|Compagnie des volontaires","command|list|G|Compagnie de gendarmes"]);
  R("neutrality",1900,"FA","Force armée · peacetime establishment","command","list","Luxembourg City","The 1881 law established a volunteer company and a gendarmerie company under one commander. This two-company organisation remained in force at the turn of the century.",[museum],[volunteers()],"1900 · 1881 establishment");
  R("neutrality",1914,"FA","Force armée · invasion and occupation","command","list","Grand Duchy of Luxembourg","The country retained its two-company force when German troops crossed the frontier on 1 August. The army had no field divisions to mobilise.",[museum,"https://encyclopedia.1914-1918-online.net/article/occupation-of-luxembourg/?format=pdf#page=1"],[volunteers()],"August 1914");
  R("neutrality",1919,"V","Compagnie des volontaires · Saint-Esprit","inf","list","Saint-Esprit barracks, Luxembourg City","Disaffected volunteers challenged their officers in December 1918. Members of the company proclaimed a republic in the barracks courtyard during the January crisis.",[museum,"https://orbilu.uni.lu/bitstream/10993/24808/1/Scuto_Tageblatt_100_Revolution_1918_1919.pdf#page=9"],[
    G("Unit at the barracks",["inf|co|V|Compagnie des volontaires"])
  ],"January 1919");
  R("world-war-ii",1940,"FA","Force armée · May invasion","command","list","Luxembourg City","The two companies still answered to a single major-commandant on the eve of the occupation. The government in exile later repealed the legislation governing the old force.",[museum],[volunteers()],"10 May 1940");
  R("world-war-ii",1944,"C","Luxembourg artillery troop · Brigade Piron","art","list","1st Belgian Infantry Brigade · Normandy","Luxembourg volunteers formed Troop C in the brigade’s field battery. Each of its four 25-pounders bore the name of a daughter of Grand Duchess Charlotte. The full battery included Belgian personnel.",[nato,"https://www.brigade-piron.be/Luxemburg_en.html","https://alliedspecialforcesmemorialgrove.org/brigade-piron-belgiun-luxembourg/"],[
    G("Parent battery",["art|co|FA|Field Artillery Battery · Brigade Piron|Includes Luxembourg Troop C"],"art","list",""),
    G("Troop C · four guns",["art|list|E|Elisabeth","art|list|MA|Marie-Adélaïde","art|list|MG|Marie-Gabrielle","art|list|A|Alix"],"art","list","C")
  ],"August 1944");
  R("world-war-ii",1945,"G","Garde · reconstitution","guards","list","Grand Duchy of Luxembourg","The government raised a volunteer guard company in March. Conscripts from the 1925 and 1926 classes followed in July to fill the two infantry battalions.",[diekirch],[
    G("First volunteer formation",["guards|co|G|Garde grand-ducale"])
  ],"March 1945");
  R("world-war-ii",1945,"OCC","Occupation contingent in Germany","inf","list","French occupation zone","The Luxembourg army assumed responsibility for Bitburg district and part of Saarburg district on 11 November. The two Saarburg companies returned in 1947.",[diekirch,nato],[
    G("Saarburg district · 1st Infantry Battalion",["inf|co|I|First detached company","inf|co|II|Second detached company"],"inf","bn",1),
    G("Bitburg district",["inf|bn|2|2nd Infantry Battalion · Dudelange"])
  ],"11 November 1945");
  R("cold-war",1954,"GTR","Groupement tactique régimentaire","inf","reg","Luxembourg NATO contingent","The regimental combat team and its logistics group accounted for 5,119 personnel. The territorial command, training centre and technical services stood outside that total.",[diekirch,effort],[
    G("Battalions",["inf|bn|I|First infantry battalion","inf|bn|II|Second infantry battalion","inf|bn|III|Third infantry battalion","art|bn|FA|Artillery battalion"]),
    G("Combat support",["recon|co|R|Reconnaissance company","mortar|co|M|Heavy mortar company","pioneer|co|E|Engineer company","signal|co|S|Signals company"]),
    G("Headquarters and services",["hq|co|HQ|Headquarters company","train|co|SV|Service company","medical|co|MED|Medical company","train|co|T|Transport company","train|list|LG|Logistics support group"],"train","list","")
  ],"1954");
  R("cold-war",1961,"FA","Army headquarters · light artillery period","command","list","Walferdange","A light artillery battalion replaced the regimental contribution to NATO. Luxembourg acquired eighteen 105 mm guns and their towing vehicles. The territorial command retained the Guard.",[diekirch,effort],[
    G("NATO assignment",["art|bn|FA|Light Artillery Battalion|Eighteen 105 mm guns"]),
    G("Home establishment",["command|list|TC|Territorial Command","guards|co|G|Grand Ducal Guard","train|list|DC|Diekirch Training Centre"])
  ],"1961");
  R("cold-war",1968,"LI","Volunteer light infantry battalion","inf","bn","Diekirch","The volunteer army replaced its artillery with four infantry companies on 31 December 1967. Two companies would join a NATO formation in a crisis. The other two had territorial duties.",[diekirch,"https://sip.gouvernement.lu/dam-assets/publications/bulletin/1968/BID_1968_3/BID_1968_3.pdf#page=27"],[
    G("NATO allocation",["inf|co|I|First infantry company","inf|co|II|Second infantry company"]),
    G("Territorial allocation",["inf|co|III|Third infantry company","inf|co|IV|Fourth infantry company"])
  ],"1968 · company positions");
  R("cold-war",1985,"D","Delta Company · reconnaissance conversion","recon","list","Diekirch","The company converted to reconnaissance in 1985. Its attachment to a Belgian division lasted until 1998.",["https://www.defense.gouv.fr/sites/default/files/ministere-armees/20250702_Guide%20Media%202025_c%C3%A9r%C3%A9monie%20militaire.pdf#page=111"],[
    G("Reconnaissance",["recon|co|D|Compagnie Delta"])
  ],"1985");
  R("post-cold-war",1995,"EC","Luxembourg contribution to Eurocorps","recon","list","Eurocorps · multinational force plan","The initial Eurocorps force plan allocated a Luxembourg reconnaissance and support company of roughly 120 to 130 personnel.",["https://www.defence-institute.be/wp-content/uploads/2020/03/ss-136.pdf#page=22"],[
    G("Luxembourg allocation",["recon|co|LU|Compagnie d’éclairage et d’appui"])
  ],"1995 force plan");
  R("post-cold-war",1996,"IFOR","Transport contingent · IFOR","train","list","Visoko · Bosnia and Herzegovina","Luxembourg personnel served under Belgian command in a multinational transport company north of Sarajevo. The third contingent remained in place when SFOR took over on 20 December.",["https://gouvernement.lu/dam-assets/documents/actualites/2022/10-octobre/27-ceremonie-armee/dossier-presse30-ans-omp.pdf#page=2"],[
    G("Parent company",["train|co|T|Multinational transport company|Includes the Luxembourg detachment"])
  ],"January–December 1996");
})();
