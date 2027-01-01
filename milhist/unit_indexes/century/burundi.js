"use strict";
(()=>{
  const {R,G}=window.Century;
  const german=["Elias Sentamba · Schutztruppe station list","https://iedes.pantheonsorbonne.fr/sites/default/files/2022-05/15.%20FDN%20Expos%C3%A9%20MDAC%20Elias%20SENTAMBA.pdf#page=16"];
  const war=["1914–1918 Online · Ruanda and Urundi","https://encyclopedia.1914-1918-online.net/article/ruanda-and-urundi/"];
  const machine=["Lefèvre and Lefèvre · machine-gun company stations, photo caption","https://www.flickr.com/photos/pgkivu/16644749150"];
  const mandate=["Université du Burundi · Force Publique and territorial police","https://repository.ub.edu.bi/server/api/core/bitstreams/32c726aa-e268-4aa9-bb7c-5e65f722bfd4/content#page=29"];
  const un=(year,id,path,page)=>["UN · Ruanda-Urundi administration report for "+year,`https://digitallibrary.un.org/record/${id}/files/${path}.pdf#page=${page}`];
  const dartnell=["UN · E. J. J. Dartnell, Addis Ababa conference, Annex VIII","https://digitallibrary.un.org/record/844102/files/A_5126_Add.1-EN.pdf#page=38"];
  const germanNo="9",station="Usumbura",country="Burundi";
  R("colonial",1914,germanNo,germanNo+". Feldkompanie · Schutztruppe","inf","army",station,
    "German East Africa stationed this company in the military district of "+country+". The establishment diagram illustrates field organization across the district.",[german],[
      G("District garrison",[`inf|co|${germanNo}|${germanNo}. Feldkompanie|${station}`])
    ],"1914","de");
  R("colonial",1916,"Sud","Force Publique · Brigade Sud","inf","brigade","Usumbura",
    "Olsen’s second regiment advanced through the Ruzizi valley and occupied Usumbura. Belgium held the rest of Urundi later that month.",[war],[
      G("Belgian advance",["inf|reg|2|2e régiment de la Force Publique"])
    ],"6 June 1916","be");
  R("mandate",1921,"FP","Force Publique · machine-gun posts","mg","army","Usumbura and Kitega",
    "An account of the occupation before the formal mandate identifies three Congolese machine-gun companies across Ruanda-Urundi. The cards cover the posts in "+country+". Weapon and crew layouts are illustrative.",[machine],[
      G("Garrisons","Usumbura and Kitega".split(" and ").map(s=>`mg|co|${s.slice(0,3)}|Compagnie de mitrailleuses · ${s}`),"mg")
    ],"February 1921");
  R("mandate",1936,"XIV","XIVe bataillon · Force Publique","inf","army","Ruanda-Urundi",
    "The battalion at Usumbura maintained detachments in Kigali and Kitega. Territorial police operated separately. The battalion diagram represents the shared command across both territories.",[mandate],[
      G("Shared headquarters",["inf|bn|XIV|XIVe bataillon|Usumbura","inf|list|DET|Local post · Kitega"])
    ],"1930s");
  R("mandate",1944,"FP","Wartime garrison and police","inf","army","Ruanda-Urundi",
    "The return counted six European officers and NCOs and about 460 African soldiers across both territories. Separate police forces staffed four localities. The return gives no strength by post.",[un(1944,3814151,"T_132-FR",8)],[
      G("Military contingent",[
        {kind:"inf",level:"co",short:"FP",title:"Force Publique · both territories",roll:[["Officers and NCOs",6,"officer"],["African troops · estimate",460,"rifle",5]],note:"The same combined strength appears under both Rwanda and Burundi."},
        {kind:"train",level:"co",short:"MT",title:"Motor transport service",roll:[["European mechanics",2,"rifle"],["African personnel",30,"rifle"]],note:"Transport personnel across both territories."}
      ],"inf"),
      G("Urundi police",["police|list|P1|Police post · Usumbura","police|list|P2|Police post · Kitega"],"police")
    ]);
  R("transition",1951,"ST","Territorial service company","inf","army","Kitega",
    "The territorial company had one rifle platoon and a machine-gun section. The chart uses the personnel totals reported to the United Nations. The soldiers came from the Belgian Congo.",[un(1951,1317528,"A_2199--T_998-FR",34)],[
      G("Force Publique",[{kind:"inf",level:"co",short:"ST",title:"Compagnie en service territorial · Kitega",companyRoll:true,roll:[["European cadre",2,"officer"],["African personnel",76,"rifle"]]}])
    ]);
  R("transition",1959,"G","Gendarmerie · territorial posts","police","bn","Kitega",
    "The gendarmerie battalion stationed one company in each residence capital. Two additional platoons served in "+country+". The chart lists stations without assigning a command relationship.",[un(1959,841146,"T_1552-F",42)],[
      G("Residence and outposts",["police|co|G|Gendarmerie company · Kitega","police|list|P1|Platoon · Nyanza-Lac","police|list|P2|Platoon · Muhinga"],"police")
    ]);
  R("transition",1960,"GT","Territorial Guard · first recruits","inf","army",country,
    "The new volunteer guard replaced the departing Congolese contingent. The recruiting target was 650 personnel for each territory. Training proceeded in stages. The two national branches separated in September.",[un(1960,843957,"T_1583-F",42),dartnell],[
      G("Local force",[{kind:"inf",level:"co",short:"GT",title:"Garde territoriale · Urundi",note:"Recruiting goal for this territory. Actual strength varied as training progressed.",roll:[["Recruiting target",650,"soldier",5]]},"inf|list|E|Cadre training school"])
    ]);
  R("independence",1962,"ANB","Armée nationale burundaise · pre-independence return","inf","army",country,
    "Dartnell counted 789 personnel including 41 Belgian officers and NCOs. Most posts held independent companies or platoons. The chart shows the types of assignment, with one representative company.",[dartnell],[
      G("Territorial deployment",["inf|co|C|Independent company|Representative post","inf|list|P|Independent platoon","inf|list|R|Mobile central reserve"])
    ],"9 April 1962","be");
  const fdnb=["Burundi Ministry of Defence · national army history","https://fdnb.gov.bi/fr/historique-de-la-fdnb"];
  const overview=["Burundi National Defence Force · historical IISS estimates","https://en.wikipedia.org/wiki/Burundi_National_Defence_Force"];
  const dia=["Defense Intelligence Agency · Burundi, major units","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=48"];
  const inquiry=["UN International Commission of Inquiry for Burundi · October 1993","https://www.usip.org/sites/default/files/file/resources/collections/commissions/Burundi-Report.pdf#page=25"];
  const journal=(y,n,p)=>["Bulletin officiel du Burundi · "+n+"/"+y,`https://amategeko.gov.bi/wp-content/uploads/2019/12/BOB_No${n}-${y}.pdf#page=${p}`];
  R("transition",1951,"TC","Force Publique · mobile company","inf","army","Usumbura",
    "The mobile company had two rifle platoons and one machine-gun section. Its 127 personnel formed a separate force from the territorial company at Kitega.",[un(1951,1317528,"A_2199--T_998-FR",34)],[
      G("Troupes campées",[{kind:"inf",level:"co",short:"TC",title:"Compagnie campée · Usumbura",companyRoll:true,roll:[["European cadre",4,"officer"],["African personnel",123,"rifle"]]}])
    ]);
  R("transition",1960,"BE","Belgian parachute battalions","airborne","army","Usumbura and the interior",
    "The metropolitan troops provided a central reserve and a dispersed parachute battalion. The latter covered Kitega, Muramvya, Ngozi, Muhinga, Bururi, Nyanza-Lac and Rumonge.",[un(1960,843957,"T_1583-F",42)],[
      G("Belgian contingent",["airborne|bn|R|Para-commando reserve|390 at Usumbura","airborne|bn|P|Parachute battalion|411 across seven stations"],"airborne")
    ],"31 December 1960","be");
  R("independence",1962,"ANB","Army of the kingdom","inf","army","Bujumbura",
    "At independence the army had eight platoons available for frontier defence. The gendarmerie handled internal security. Letters identify positions on the chart.",[fdnb,overview],[
      G("Armée nationale",[..."ABCDEFGH"].map(s=>`inf|list|${s}|Platoon ${s}`)),
      G("Internal security",["police|list|G|Gendarmerie nationale"],"police")
    ],"1 July 1962");
  for(const [year,strength] of [[1981,"6,000"],[1988,"5,500"]])R("independence",year,"FAB","Forces armées burundaises · IISS estimate","inf","army","Burundi",
    "The Military Balance estimated a total of "+strength+" for the armed forces. Letters distinguish the two infantry battalions. The US survey used a wider list of units in 1984.",[overview],[
      G("Infantry and specialized battalions",["inf|bn|A|Infantry battalion A","inf|bn|B|Infantry battalion B","airborne|bn|P|Parachute battalion","inf|bn|C|Commando battalion"]),
      G("Armoured cars",["recon|co|R|Armoured car company"],"recon")
    ],year+"–"+(year+1));
  R("independence",1984,"FAB","Army · battalion establishments","inf","army","Burundi",
    "The US assessment included a training battalion in its total of six. Letters identify the three unnamed infantry battalions.",[dia],[
      G("Field battalions",[...[..."ABC"].map(s=>`inf|bn|${s}|Infantry battalion ${s}`),"airborne|bn|P|Parachute battalion","inf|bn|Cdo|Commando battalion"]),
      G("Training",["inf|bn|T|Training battalion"])
    ]);
  R("independence",1984,"FAB","Independent companies and squadrons","recon","army","Burundi",
    "The survey counted independent companies and armoured squadrons separately from the six battalions. Letters mark their positions in each list.",[dia],[
      G("Independent infantry",[..."ABCDEF"].map(s=>`inf|co|${s}|Independent infantry company ${s}`)),
      G("Armoured reconnaissance",["recon|co|A|Armoured squadron A","recon|co|B|Armoured squadron B"],"recon")
    ]);
  R("civil-war",1993,"FAB","Bujumbura · October coup","inf","army","Bujumbura",
    "The UN inquiry identified the first two units in accounts of the revolt. The second commando battalion had responsibility for protecting President Ndadaye. These listings identify the formations, without attributing responsibility to every soldier.",[inquiry],[
      G("Units named in testimony",["airborne|bn|1|1er bataillon parachutiste","armor|bn|11|11e bataillon blindé"]),
      G("Presidential protection",["inf|bn|2|2e bataillon commando"])
    ],"21 October 1993");
  R("civil-war",1996,"Cdo","Commando battalions","inf","army","Burundi",
    "Appointment orders identify these two battalions by number. The charts model their subordinate companies.",[journal(1996,5,16),journal(1996,7,7)],[
      G("Commando units",["inf|bn|2|2e bataillon commando","inf|bn|3|3e bataillon commando|Major Germain Niyoyankana"])
    ]);
  for(const [year,num,source] of [[1996,2,journal(1996,7,7)],[1997,3,journal(1997,9,8)]])R("civil-war",year,num,"Bujumbura intervention battalion · "+num,"inf","army","Bujumbura",
    "The defence ministry recorded this command in the official appointments bulletin. The appointment identifies the battalion without a company return.",[source],[
      G("Capital garrison",[`inf|bn|${num}|${num}e bataillon d’intervention de Bujumbura`])
    ]);
})();
