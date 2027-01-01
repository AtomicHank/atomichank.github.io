"use strict";
(()=>{
  const {R,G}=window.Century;
  const german=["Elias Sentamba · Schutztruppe station list","https://iedes.pantheonsorbonne.fr/sites/default/files/2022-05/15.%20FDN%20Expos%C3%A9%20MDAC%20Elias%20SENTAMBA.pdf#page=16"];
  const war=["1914–1918 Online · Ruanda and Urundi","https://encyclopedia.1914-1918-online.net/article/ruanda-and-urundi/"];
  const machine=["Lefèvre and Lefèvre · machine-gun company stations, photo caption","https://www.flickr.com/photos/pgkivu/16644749150"];
  const mandate=["Université du Burundi · Force Publique and territorial police","https://repository.ub.edu.bi/server/api/core/bitstreams/32c726aa-e268-4aa9-bb7c-5e65f722bfd4/content#page=29"];
  const un=(year,id,path,page)=>["UN · Ruanda-Urundi administration report for "+year,`https://digitallibrary.un.org/record/${id}/files/${path}.pdf#page=${page}`];
  const dartnell=["UN · E. J. J. Dartnell, Addis Ababa conference, Annex VIII","https://digitallibrary.un.org/record/844102/files/A_5126_Add.1-EN.pdf#page=38"];
  const germanNo="11",station="Kisenyi and Ruhengeri",country="Rwanda";
  R("colonial",1914,germanNo,germanNo+". Feldkompanie · Schutztruppe","inf","army",station,
    "German East Africa stationed this company in the military district of "+country+". The establishment diagram illustrates field organization across the district.",[german],[
      G("District garrison",[`inf|co|${germanNo}|${germanNo}. Feldkompanie|${station}`])
    ],"1914","de");
  R("colonial",1916,"Nord","Force Publique · Brigade Nord","inf","brigade","Kigali",
    "Molitor’s regiment advanced through British Uganda to occupy Kigali. The rest of Ruanda fell under Belgian control later that month.",[war],[
      G("Belgian advance",["inf|reg|3|3e régiment de la Force Publique"])
    ],"9 May 1916","be");
  R("mandate",1921,"FP","Force Publique · machine-gun posts","mg","army","Kigali",
    "An account of the occupation before the formal mandate identifies three Congolese machine-gun companies across Ruanda-Urundi. The cards cover the posts in "+country+". Weapon and crew layouts are illustrative.",[machine],[
      G("Garrisons","Kigali".split(" and ").map(s=>`mg|co|${s.slice(0,3)}|Compagnie de mitrailleuses · ${s}`),"mg")
    ],"February 1921");
  R("mandate",1936,"XIV","XIVe bataillon · Force Publique","inf","army","Ruanda-Urundi",
    "The battalion at Usumbura maintained detachments in Kigali and Kitega. Territorial police operated separately. The battalion diagram represents the shared command across both territories.",[mandate],[
      G("Shared headquarters",["inf|bn|XIV|XIVe bataillon|Usumbura","inf|list|DET|Local post · Kigali"])
    ],"1930s");
  R("mandate",1944,"FP","Wartime garrison and police","inf","army","Ruanda-Urundi",
    "The return counted six European officers and NCOs and about 460 African soldiers across both territories. Separate police forces staffed four localities. The return gives no strength by post.",[un(1944,3814151,"T_132-FR",8)],[
      G("Military contingent",[
        {kind:"inf",level:"co",short:"FP",title:"Force Publique · both territories",roll:[["Officers and NCOs",6,"officer"],["African troops · estimate",460,"rifle",5]],note:"The same combined strength appears under both Rwanda and Burundi."},
        {kind:"train",level:"co",short:"MT",title:"Motor transport service",roll:[["European mechanics",2,"rifle"],["African personnel",30,"rifle"]],note:"Transport personnel across both territories."}
      ],"inf"),
      G("Ruanda police",["police|list|P1|Police post · Kigali","police|list|P2|Police post · Kisenyi"],"police")
    ]);
  R("transition",1951,"ST","Territorial service company","inf","army","Kigali",
    "The territorial company had one rifle platoon and a machine-gun section. The chart uses the personnel totals reported to the United Nations. The soldiers came from the Belgian Congo.",[un(1951,1317528,"A_2199--T_998-FR",34)],[
      G("Force Publique",[{kind:"inf",level:"co",short:"ST",title:"Compagnie en service territorial · Kigali",companyRoll:true,roll:[["European cadre",2,"officer"],["African personnel",76,"rifle"]]}])
    ]);
  R("transition",1959,"G","Gendarmerie · territorial posts","police","bn","Kigali",
    "The gendarmerie battalion stationed one company in each residence capital. Two additional platoons served in "+country+". The chart lists stations without assigning a command relationship.",[un(1959,841146,"T_1552-F",42)],[
      G("Residence and outposts",["police|co|G|Gendarmerie company · Kigali","police|list|P1|Platoon · Ruhengeri","police|list|P2|Platoon · Astrida"],"police")
    ]);
  R("transition",1960,"GT","Territorial Guard · first recruits","inf","army",country,
    "The new volunteer guard replaced the departing Congolese contingent. The recruiting target was 650 personnel for each territory. Training proceeded in stages. The two national branches separated in September.",[un(1960,843957,"T_1583-F",42),dartnell],[
      G("Local force",[{kind:"inf",level:"co",short:"GT",title:"Garde territoriale · Ruanda",note:"Recruiting goal for this territory. Actual strength varied as training progressed.",roll:[["Recruiting target",650,"soldier",5]]},"inf|list|E|Cadre training school"])
    ]);
  R("independence",1962,"GNR","Garde nationale rwandaise · pre-independence return","inf","army",country,
    "Dartnell counted 858 personnel including 52 Belgian officers and NCOs. Most posts held independent companies or platoons. The chart shows the types of assignment, with one representative company.",[dartnell],[
      G("Territorial deployment",["inf|co|C|Independent company|Representative post","inf|list|P|Independent platoon","inf|list|R|Mobile central reserve"])
    ],"9 April 1962","be");
  const dia=["Defense Intelligence Agency · Rwanda, major units","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=372"];
  const tribunal=["ICTR · Bagosora et al., Trial Judgment, paragraphs 160–162","https://francegenocidetutsi.org/BagosoraJudgment-fr.pdf#page=56"];
  const estimate=["The Rwandan Patriotic Front Offensive · force composition, May 1994","https://francegenocidetutsi.fr/documents/TheRwandanPatroticsFrontOffensive9mai1994.pdf#page=6"];
  const muse=["Muse report · 3rd Battalion in Kigali","https://www.gov.rw/fileadmin/user_upload/gov_user_upload/2021.04.19_MUSE_REPORT.pdf"];
  const history=["Rwandan Defence Force · wartime units and RPA brigade sectors","https://en.wikipedia.org/wiki/Rwandan_Defence_Force"];
  R("transition",1960,"BE","Belgian commando battalion","inf","army","Ruanda",
    "The Belgian contingent reported 393 commandos distributed among Kigali, Biumba, Kisenyi, Kibuye, Shangugu and Astrida. The company diagram represents a dispersed battalion.",[un(1960,843957,"T_1583-F",42)],[
      G("Metropolitan contingent",["inf|bn|Cdo|Bataillon de commandos"])
    ],"31 December 1960","be");
  R("independence",1962,"BI","Bataillon d’intervention de Kigali","inf","bn","Kigali",
    "Laurent Serubuga’s account identifies the second company in basic training under Juvénal Habyarimana at the time of independence.",[["L. Serubuga · National Guard recollections","https://francegenocidetutsi.org/HommageDeSerubugaAhabyarimanaTheRwandan10042019.pdf#page=9"]],[
      G("Documented company",["inf|co|2|2e compagnie|Basic training"])
    ],"July 1962");
  R("independence",1984,"FAR","Army · mobile battalions","airborne","army","Rwanda",
    "The US estimate described three para-commando battalions and one reconnaissance squadron. Letters distinguish the battalions in the survey.",[dia],[
      G("Para-commandos",[..."ABC"].map(s=>`airborne|bn|${s}|Para-commando battalion ${s}`),"airborne"),
      G("Reconnaissance",["recon|co|R|Reconnaissance squadron"],"recon")
    ]);
  R("independence",1984,"FAR","Prefectural light infantry","inf","army","Rwanda",
    "The US estimate gives nine or ten companies. The chart shows the lower figure and leaves a possible tenth company unconfirmed. Letters distinguish the nine positions.",[dia],[
      G("Prefectural troops",[..."ABCDEFGHI"].map(s=>`inf|co|${s}|Light infantry company ${s}`))
    ]);
  R("independence",1984,"FAR","Army support companies","support","army","Rwanda",
    "Army aviation operated the country’s military aircraft. The survey records two Twin Otters, one Noratlas, four Gazelles and three Alouette IIIs. The aviation card shows personnel.",[dia],[
      G("Support units",["pioneer|co|G|Engineer company","heavy|co|AL|Heavy weapons company","support|list|L|Logistics base"],"support"),
      G("Aviation",[{kind:"air",level:"co",short:"Av",title:"Aviation company",companyRoll:true,roll:[["Company personnel",150,"soldier",5]]}],"air")
    ]);
  R("civil-war",1994,"PC","FAR · Bataillon para-commando","airborne","bn","Kigali",
    "The tribunal recorded four manoeuvre companies, a heavy artillery support company and a command company. The CRAP platoon answered directly to battalion command. Members of this battalion participated in the genocide against the Tutsi.",[tribunal,history],[
      G("Command and administration",["hq|co|CC|Compagnie de commandement","inf|list|CRAP|Commando de recherche et d’action en profondeur|33 personnel"],"hq"),
      G("Manoeuvre companies",[1,2,3,4].map(i=>`airborne|co|${i}|${i}${i===1?"re":"e"} compagnie`),"airborne"),
      G("Fire support",["heavy|co|A|Compagnie d’appui d’armée"],"heavy")
    ],"April 1994");
  R("civil-war",1994,"GP","FAR · Presidential Guard","guards","bn","Kigali",
    "The Guard answered directly to the president. The tribunal identified two numbered companies and one logistics company. Guard members participated in the genocide against the Tutsi.",[tribunal,history],[
      G("Guard battalion",["guards|co|1|1re compagnie","guards|co|2|2e compagnie","support|co|S|Compagnie de services"],"guards")
    ],"April 1994");
  R("civil-war",1994,"FAR","FAR · selected sector units","inf","army","Kigali, Butare and the northwest",
    "The May estimate located two commando battalions in the northwest, a reconnaissance battalion in Kigali and a training battalion in Butare. Locations distinguish the commands.",[estimate],[
      G("Northern sectors",["inf|bn|R|Commando battalion · Ruhengeri","inf|bn|G|Commando battalion · Gisenyi"]),
      G("Other stations",["recon|bn|R|Armoured reconnaissance battalion|Kigali","inf|bn|T|Training battalion|Butare"])
    ],"May 1994");
  R("civil-war",1994,"3","RPA · 3rd Battalion","inf","bn","Parliament building, Kigali",
    "Charles Kayonga commanded the Rwandan Patriotic Army contingent of 600. Five companies deployed from the parliamentary compound. Letters show the five company positions. Their individual strengths are unknown.",[muse],[
      G("Rwandan Patriotic Army",[..."ABCDE"].map(s=>`inf|co|${s}|Infantry company ${s}`))
    ],"April 1994");
  R("civil-war",1995,"RPA","Rwandan Patriotic Army · brigade sectors","inf","army","Rwanda",
    "Brigade sectors followed prefectural boundaries after the RPA took power. The survey names these five commands for the period ending in December 1997.",[history],[
      G("Regional commands",["inf|brigade|402|402nd Brigade|Kigali and Kigali Rural","inf|brigade|201|201st Brigade|Kibungo, Umutara and Byumba","inf|brigade|301|301st Brigade|Butare, Gikongoro and Cyangugu","inf|brigade|305|305th Brigade|Gitarama and Kibuye","inf|brigade|211|211th Brigade|Gisenyi and Ruhengeri"])
    ],"1994–97");
})();
