"use strict";
(()=>{
  const {R,G,contingent}=window.Century;
  const colony=["Colonial Reports · Gambia, 1906, p. 24","https://libsysdigi.library.illinois.edu/ilharvest/africana/books2011-05/466568/466568_1906/466568_1906_opt.pdf#page=24"];
  const lineage=["Regiments.org · The Gambia Regiment","https://www.regiments.org/milhist/africawest/regts/gambia.html"];
  const yearbook=["League of Nations · Gambia, p. 161","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=165"];
  const dictionary=["Historical Dictionary of The Gambia · Gambia Regiment","https://gambia.actionaid.org/sites/gambia/files/publications/Historical%20Dictionary%20of%20the%20Gambia.pdf#page=141"];
  const naf=["George Nafziger · British Colonial Infantry Brigades 1939–1945, pp. 7–8 (local collection)",""];
  const army=["The Paradox of Third-Wave Democratization in Africa · army and gendarmerie","https://gambia.actionaid.org/sites/gambia/files/publications/The%20Paradox%20of%20Third%20Wave%20Democratisation%20in%20Africa-The%20Gambia%20under%20APRC%20Rule%201994-2008.pdf#page=37"];
  const yundum=["The Standard · an officer’s account of the Yundum command, 22 July 1994","https://standard.gm/four-gna-officers-successfully-led-the-1994-coup-within-7-hours/"];
  const company=(note)=>G("West African Frontier Force",["inf|co|G|Gambia Company|"+note]);
  const roll=(off,nco,men)=>G("Company return",[{kind:"inf",level:"co",companyRoll:true,short:"G",title:"Gambia Company",note:"The return separates seconded personnel from the locally recruited ranks.",roll:[["Officers",off,"officer"],["Seconded other ranks",nco,"rifle"],["African NCOs and men",men,"rifle"]]}]);
  R("colonial",1901,"G","Gambia Company · formation","inf","co","Bathurst",
    "The Colonial Office raised the company late in 1901 after the fighting that year. The early ordinance placed it within the Sierra Leone Battalion.",[colony,["Colonial Reports · Gambia, 1902, ordinances","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/466568/466568_1902/466568_1902_opt.pdf#page=7"]],[company("Sierra Leone Battalion")],"Late 1901");
  R("colonial",1906,"G","Bathurst garrison","inf","co","Bathurst",
    "A captain, two lieutenants and two British sergeants led 126 African NCOs and men. About two thirds of the African ranks came from Sierra Leone.",[colony],[roll(3,2,126)]);
  R("world-war-i",1914,"G","Company at mobilisation","inf","co","Gambia",
    "The prewar return gives two officers, two other British ranks and 128 African ranks. The company later received campaign honours for the Cameroons and East Africa.",[lineage,["Centre for Historical Analysis and Conflict Research · Forgotten Fronts, force table","https://chacr.org.uk/wp-content/uploads/2020/10/20171115-Forgotten_Fronts.pdf#page=52"]],[roll(2,2,128)]);
  R("world-war-i",1916,"G","Gambia Company · wartime ordinance","inf","co","Colony and protectorate",
    "Ordinance 19 put the company on a new statutory footing. It could serve outside the territory by royal authority.",[yearbook],[company("Consolidation ordinance of 1916")]);
  R("interwar",1923,"G","Gambia Company · establishment","inf","co","Cape St Mary",
    "A captain or major commanded three platoons. The yearbook gives four officers, two British other ranks and 152 African other ranks. The personnel return and the platoon diagram show the same company.",[yearbook],[company("Three platoons"),roll(4,2,152)]);
  R("interwar",1928,"SL","Gambia Company · Sierra Leone Battalion","inf","co","Gambia",
    "The regimental chronology places the company under the Sierra Leone Battalion in the Royal West African Frontier Force.",[lineage],[company("Sierra Leone Battalion")]);
  R("world-war-ii",1940,"GR","The Gambia Regiment","inf","reg","Gambia",
    "The prewar company expanded into a regiment. A second battalion followed in 1941.",[lineage,dictionary],[G("First battalion",["inf|bn|1|1st Battalion, Gambia Regiment"])]);
  R("world-war-ii",1942,7,"7th West African Infantry Brigade","inf","brigade","Gambia",
    "The brigade brought together the two Gambian battalions and the 4th Gold Coast Battalion. Its headquarters disbanded in February 1943.",[naf,lineage],[G("Brigade infantry",["inf|bn|1|1st Battalion, Gambia Regiment","inf|bn|2|2nd Battalion, Gambia Regiment",contingent("ghana-colony","inf|bn|4|4th Battalion, Gold Coast Regiment")])],"29 April 1942");
  R("world-war-ii",1943,6,"6th West African Infantry Brigade Group","inf","brigade","81st West African Division",
    "The 1st Gambian Battalion joined the brigade on 4 April. The May return shows the change from the 6th to the 3rd Light Battery.",[naf,["British Military History · 81st West African Division","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2019/11/81-W.A.-Division-1943-45.pdf"]],[
      G("Infantry",["inf|bn|1G|1st Battalion, Gambia Regiment",contingent("sierra-leone-1916","inf|bn|1S|1st Battalion, Sierra Leone Regiment"),contingent("nigeria-1914","inf|bn|4|4th Battalion, Nigeria Regiment")]),
      G("Group troops",["art|co|3|3rd West African Light Battery","pioneer|co|6|6th West African Field Company","medical|co|6|6th West African Field Ambulance","support|list|4|4th West African Auxiliary Group","police|list|6|Brigade provost section"],"support")
    ],"After 14 May 1943");
  R("world-war-ii",1944,1,"1st Gambia Regiment · Arakan","inf","bn","Burma",
    "In Burma the battalion served with the 6th Brigade of the 81st West African Division. North Arakan and Kaladan feature among the regiment’s battle honours.",[naf,lineage],[G("6th West African Infantry Brigade",["inf|bn|1|1st Battalion, Gambia Regiment"])]);
  R("transition",1950,"A","A Company, Gambia Regiment","inf","co","Gambia",
    "Postwar reductions left A Company in service. The company survived until 1958.",[lineage,dictionary],[G("Royal West African Frontier Force",["inf|co|A|A Company, Gambia Regiment"])]);
  R("transition",1958,"A","Last regular company","inf","co","Gambia",
    "The colonial government disbanded the remaining infantry company for financial reasons. This entry shows the unit just before disbandment.",[dictionary],[G("Final establishment",["inf|co|A|A Company, Gambia Regiment"])]);
  R("transition",1981,"FF","Field Force · crisis of 1981","police","list","Banjul",
    "The Field Force was the principal armed police formation. The crisis brought Senegalese intervention and a reorganisation under the Senegambian Confederation.",[army,["Gambian Office of National Security · security sector assessment","https://ons.gov.gm/wp-content/uploads/2024/10/Security-Sector-Reform-Assessment-Report-2017-The-Gambia.pdf#page=26"]],[G("Security forces",["police|list|FF|Field Force"],"police")]);
  R("army",1984,"GNA","Gambia National Army · initial battalion","inf","army","Gambia",
    "The new army began with a battalion. The gendarmerie remained a separate part of the security establishment.",[army],[G("National forces",["inf|bn|1|Army battalion","police|list|G|National Gendarmerie"])]);
  R("army",1994,1,"1st Battalion · Yundum Barracks","inf","bn","Yundum",
    "A Nigerian lieutenant colonel commanded the battalion with a Gambian major as deputy. Two Gambian captains commanded the principal rifle companies. An officer’s account also identifies the supporting services.",[yundum,army],[
      G("Battalion command",["hq|list|HQ|Battalion headquarters","inf|co|B|B Company","inf|co|C|C Company"]),
      G("Supporting elements",["support|list|S|Heavy weapons","train|list|L|Logistic supplies","pioneer|list|E|Engineering","police|list|MP|Military police","train|list|MT|Motor transport","support|list|B|Band"],"support")
    ],"22 July 1994");
})();
