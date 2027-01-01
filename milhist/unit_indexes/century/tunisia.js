"use strict";
(()=>{
  const {R,G}=window.Century;
  const pre="protectorate", ww1="world-war-i", mid="interwar", ww2="world-war-ii", home="independence", post="republic";
  const sources={
    4:"https://www.les-tirailleurs.fr/documents/fa138fb4-b2d0-4dde-9a92-109f93d64d2f/telecharger",
    8:"https://www.les-tirailleurs.fr/documents/40248421-dc55-4e10-9a43-9c87c0f3e87a/telecharger",
    16:"https://www.les-tirailleurs.fr/documents/737bed82-0eb7-414e-a928-916206a71d8c/telecharger",
    24:"https://www.les-tirailleurs.fr/documents/6789f418-28d1-4892-89c8-e4ac96f8862f/telecharger",
    28:"https://www.les-tirailleurs.fr/documents/482b6501-fca9-4d38-ba09-826d15ad9187/telecharger"
  };
  const hist=(n,p)=>["Éric de Fleurian · "+n+"e RTT, PDF p. "+p,sources[n]+"#page="+p];
  const bn=(n,r,detail="")=>"inf|bn|"+n+"|Battalion "+n+", "+r+" Tirailleurs|"+detail;
  const unit=(n,ids)=>G(n+" Tirailleurs",ids.map(i=>bn(i,n)),"inf","reg",n);
  const national=n=>"inf|bn|"+n+"|Infantry Battalion "+n;
  const congo=["Tunisian Ministry of Defence · UN operations","https://defense.tn/missions-de-lonu/?lang=fr"];
  const build=["La Presse · Tunisian Army expansion, 1957–60","https://www.lapresse.tn/2025/03/20/tribune-guerre-dindependance-de-lalgerie-protection-de-nos-frontieres-et-contribution-au-maintien-de-la-paix-dans-le-monde-2e-partie/"];

  R(pre,1900,4,"4th Tirailleurs · Tunisian battalions","inf","reg","Tunisia",
    "Two battalions raised at Sousse in 1899 brought the regiment to six. The French Army called it the 4th Algerian Tirailleurs until 1913, despite its Tunisian recruiting base.",[hist(4,3),hist(4,4)],[unit(4,[1,2,3,4,5,6])],"1900","fr");
  R(pre,1907,4,"4th Tirailleurs · Sousse expansion","inf","reg","Sousse",
    "The decree of 30 July authorized two more battalions. The regiment formed both at Sousse on 1 October.",[hist(4,3)],[
    G("Existing battalions",[1,2,3,4,5,6].map(n=>bn(n,4))),G("New battalions",[bn(7,4),bn(8,4)])
  ],"1 October 1907","fr");
  R(pre,1912,4,"4th Tirailleurs · twelve battalions","inf","reg","Tunisia and Morocco",
    "The 9th and 10th formed in October 1911. Sousse raised the last two in September and October 1912. This was a parent regiment with battalions in separate garrisons.",[hist(4,3)],[
    G("Earlier battalions",[1,2,3,4,5,6,7,8].map(n=>bn(n,4))),G("Raised in 1911–12",[9,10,11,12].map(n=>bn(n,4)))
  ],"1 October 1912","fr");
  R(pre,1913,"TT","Tunisian tirailleurs · regimental split","inf","list","Tunisia and Morocco",
    "France divided the twelve battalions between two regiments. Each entry gives the earlier number in the 4th Regiment.",[hist(4,3),hist(8,3)],[
    G("4th Regiment",[10,2,12,4,5,6].map((n,i)=>bn(i+1,4,"Former Battalion "+n)),"inf","reg",4),
    G("8th Regiment",[1,7,3,8,9,11].map((n,i)=>bn(i+1,8,"Former Battalion "+n)),"inf","reg",8)
  ],"15 August 1913","fr");

  R(ww1,1914,4,"4th Tirailleurs · mobilization","inf","reg","Tunisia and Morocco",
    "The 1st and 6th sailed for France from Algiers in August. The 5th joined them on 31 October. This return precedes those movements.",[hist(4,8)],[
    G("Tunisia",[bn(4,4,"Sousse"),bn(6,4,"Kairouan")]),G("Morocco",[bn(1,4,"East · returning to Algeria"),...[2,3,5].map(n=>bn(n,4,"Western Morocco"))])
  ],"1 August 1914","fr");
  R(ww1,1914,8,"8th Tirailleurs · mobilization","inf","reg","Bizerte and Fez",
    "The Bizerte depot administered the battalions as they dispersed to separate field regiments. The 5th was already on its way back to Tunisia.",[hist(8,7)],[
    G("Tunisia and returning troops",[bn(2,8,"Bizerte"),bn(4,8,"Zaghouan and Tunis"),bn(5,8,"Bound for La Goulette")]),
    G("Morocco",[bn(1,8,"Fez"),bn(3,8,"Fez–Taza"),bn(6,8,"Fez")])
  ],"1 August 1914","fr");
  R(ww1,1915,4,"4th Mixed Zouave and Tirailleur Regiment","inf","reg","Western Front",
    "Two Tunisian battalions stayed with the 4th Moroccan Brigade’s field regiment. A Zouave battalion replaced II/4 when the regiment took its mixed title.",[hist(8,7)],[
    G("Tunisian infantry",[bn(1,8),bn(6,8)]),G("Other French infantry",["inf|bn|6|VI Battalion, 4th Zouaves"])
  ],"21 June 1915","fr");
  R(ww1,1918,"TT","Tunisian field regiments · Armistice","inf","list","France and Alsace",
    "After the Armistice the 4th moved toward Huningue and the 8th toward Weyersheim. They retained the battalion numbers of their parent regiments.",[hist(4,11),hist(8,10)],[
    unit(4,[1,5,6]),unit(8,[2,4,5])
  ],"November 1918","fr");

  R(mid,1920,"TT","Reconstitution of the home regiments","inf","list","Tunisia",
    "The Tunisian depots restored both regiments. At Bizerte the 11th Battalion became the 9th on 11 March. Both regiments renumbered their three battalions in January 1921.",[hist(4,3),hist(8,3)],[
    unit(4,[3,4,7]),unit(8,[8,9,10])
  ],"April 1920","fr");
  R(mid,1920,24,"24th Tirailleurs · formation in Morocco","inf","reg","Morocco",
    "The 24th combined three battalions from the 4th field regiment with two other Tunisian battalions. It soon shrank to three and disbanded in 1922.",[hist(24,3),hist(4,4),hist(8,3)],[
    G("New battalion numbers",["I/4","II/4","VI/4","V/4","III/8"].map((old,i)=>bn(i+1,24,"Former "+old)))
  ],"November 1920","fr");
  R(mid,1925,"RF","Rif campaign · Tunisian detachments","inf","list","Morocco",
    "The Tunisian regiments each sent one battalion to Morocco in late July. Both returned in November.",[hist(4,14),hist(8,12)],[
    G("Reinforcing battalions",[bn(1,4,"Sousse to Taza"),bn(2,8,"From Bizerte")])
  ],"July–November 1925","fr");
  R(mid,1936,24,"24th Tunisian Tirailleurs · reactivation","inf","reg","Vendée, France",
    "La Roche-sur-Yon housed headquarters and one battalion. Two more battalions served at Fontenay-le-Comte.",[hist(24,3)],[
    G("Regimental establishment",[bn(1,24),bn(2,24),bn(3,24)])
  ],"1 October 1936","fr");
  R(mid,1939,16,"16th Tunisian Tirailleurs · Levant reinforcement","inf","reg","Levant",
    "The regiment had operated with two battalions since March 1933. IV/28 sailed from Corsica in December to restore its third battalion.",[hist(16,3),hist(28,3)],[
    G("Infantry",[bn(1,16),bn(2,16),bn(3,16,"Former IV/28 · Bonifacio")])
  ],"December 1939","fr");

  R(ww2,1940,84,"84th African Infantry Division · departure for France","inf","division","Bizerte to Marseille",
    "The division left the Mareth sector for Gafsa and Tunis before embarking for France. Both Tunisian regiments served alongside the Senegalese regiment.",[hist(4,15),hist(8,13)],[
    G("Tunisian infantry",["inf|reg|4|4th Tunisian Tirailleurs","inf|reg|8|8th Tunisian Tirailleurs"]),G("Other divisional infantry",["inf|list|18|18th Senegalese Tirailleurs"])
  ],"25–30 May 1940","fr");
  R(ww2,1942,4,"4th Tunisian Tirailleurs · Operation Torch","inf","reg","Tunisia",
    "The regiment reformed under the armistice establishment in November 1940. Two battalions moved southwest of Tunis two days after the Allied landings.",[hist(4,15),hist(4,16)],[
    G("Southern Tunisia",[bn(1,4,"Gabès · later Tébessa sector")]),G("Teboursouk and Testour",[bn(2,4,"From Sfax"),bn(3,4,"From Sousse")])
  ],"10 November 1942","fr");
  R(ww2,1944,3,"3rd Algerian Infantry Division · Tunisian regiment","inf","division","Italy · Garigliano front",
    "The 4th trained in Algeria with American equipment before joining the French Expeditionary Corps in Italy.",[hist(4,16),["Nafziger · French Expeditionary Corps","https://www.generalstaff.org/NAF/Pt_I_1943-1945/944feaa.pdf"]],[
    unit(4,[1,2,3]),G("Other divisional infantry",["inf|list|3|3rd Algerian Tirailleurs","inf|list|7|7th Algerian Tirailleurs"])
  ],"May 1944","fr");

  R(home,1946,4,"4th Tunisian Tirailleurs · return from Germany","inf","reg","Tunisia",
    "The two remaining battalions returned to separate Tunisian garrisons after occupation duty in Stuttgart and Kaiserslautern.",[hist(4,18)],[
    G("Garrisons",[bn(1,4,"Kairouan"),bn(3,4,"Sousse")])
  ],"June–July 1946","fr");
  R(home,1955,8,"8th Tunisian Tirailleurs · return from Indochina","inf","reg","Bizerte",
    "Two field battalions from the 4th Tunisian Tirailleurs provided the reactivated 8th Regiment.",[hist(8,14)],[
    G("Reorganized battalions",[bn(1,8,"Former 3rd Field Battalion, 4th Tirailleurs"),bn(2,8,"Former 2nd Field Battalion, 4th Tirailleurs")])
  ],"1 May 1955","fr");
  R(home,1956,"TN","First national combined-arms regiment","inf","reg","Bou Ficha and Tunis",
    "The first national force assembled about 1,500 personnel for the June parade. The contemporary account describes four combat companies and one command company, heavy weapons and services.",[["Le Monde · review of the Tunisian Army, 23 June 1956","https://www.lemonde.fr/archives/article/1956/06/23/l-armee-tunisienne-a-ete-mise-sur-pied-par-l-armee-francaise_2260241_1819218.html"]],[
    G("Infantry battalion",["hq|co|HQ|Command Company",...[1,2,3,4].map(i=>"inf|co|"+i+"|Combat company "+i)],"inf","bn",1),
    G("Supporting units",["art|co|105|105 mm battery","recon|co|C|Cavalry squadron|Three armoured platoons and one mounted platoon","train|co|T|Transport company|Two platoons"],"command")
  ],"June 1956");

  R(post,1960,"TN","Tunisian Army · territorial expansion","command","army","Tunisia",
    "The Army raised these units between 1957 and 1960. The 9th and 10th Infantry Battalions went to the UN force in the Congo.",[build],[
    G("New garrisons",["Gafsa","Bizerte","Tunis","Tunis","Le Kef"].map((place,i)=>national(i+4)+"|"+place)),
    G("Congo contingent",[national(9)+"|Mohamed Limam",national(10)+"|Ahmed Elabed"]),
    G("Army troops",["signal|bn|S|Signals Battalion","pioneer|bn|E|Engineer Battalion","train|bn|T|Transport Battalion"],"command")
  ],"By 1960");
  R(post,1960,"ONU","Tunisian brigade · UN Operation in the Congo","inf","brigade","Luluabourg and Tshikapa, Kasai",
    "The UN location return places brigade headquarters at Luluabourg with the 10th Battalion. The 9th had its headquarters and one company at Tshikapa. Company labels use stations because the UN lists deployments without company numbers.",
    [congo,["UN · S/4531, annex 1, entries 58–75","https://digitallibrary.un.org/record/620382/files/S_4531-EN.pdf#page=30"]],[
    G("9th Battalion · Tshikapa",["inf|co|T|Tshikapa company","inf|co|F|Fort Francqui company","inf|co|M|Mweka company","inf|list|K|Katumba platoon"],"inf","bn",9),
    G("10th Battalion · Luluabourg",["inf|co|L|Léopoldville company","inf|co|B|Bakwanga company headquarters","inf|co|M|Mwene-Ditu company headquarters|With one platoon","inf|co|K|Kadima-Diba company headquarters|With one platoon"],"inf","bn",10)
  ],"1960 · ONUC return");
  R(post,1961,"BZ","Bizerte crisis · Tunisian deployment","inf","list","Bizerte and Medjez el Bab",
    "The French estimate of 18 July locates detached companies separately from their parent battalions. The two depleted battalions appear as headquarters entries to avoid counting those companies twice.",[["Bizerte · 18 July strength estimate, section 6","https://www.habib-bourguiba.net/la-bataille-de-bizerte-21-23-juillet-1961/"]],[
    G("Bizerte and base perimeter",["inf|list|5|5th Infantry Battalion less two companies","inf|co|7|Company from 7th Battalion","inf|list|T|Three provisional companies from Tunis","art|co|HQ|Artillery headquarters and services battery","art|co|B|Field battery"]),
    G("Menzel Bourguiba",["inf|co|5|Company from 5th Battalion","inf|co|7|Company from 7th Battalion"]),
    G("Menzel Djemil",["inf|co|5|Company from 5th Battalion","inf|list|M|Two provisional companies"]),
    G("Medjez el Bab",[national(6)+"|Reinforced by elements of 3rd Battalion","inf|list|7|7th Infantry Battalion less two companies","art|list|A|Three field batteries","inf|list|R|Reserve battalion forming"])
  ],"18 July 1961");
  R(post,1962,14,"14th Battalion · UN Operation in the Congo","inf","list","Élisabethville, Katanga",
    "Major Hassine Remiza’s battalion reached Léopoldville by 4 January. It relieved a Swedish battalion guarding a refugee camp near Élisabethville later that month.",[congo,["Leaders · account by a 14th Battalion veteran","https://www.leaders.com.tn/article/30304-15-juillet-1960-le-14eme-bataillon-tunisien-avec-les-casques-bleus-au-maintien-de-la-paix-au-katanga-congo-suite-fin"]],[
    G("Katanga detachment",[national(14)+"|About 800 personnel"])
  ],"January 1962");
  const mixed=()=>["armor|bn|T|Tank battalion","mech|bn|1|Mechanized infantry battalion · first of two","mech|bn|2|Mechanized infantry battalion · second of two"];
  R(post,1985,"TN","Tunisian Army · combined-arms brigades","command","army","Tunisia",
    "The 1985 country study counts two combined-arms brigades in an army of about 30,000. The two groups below distinguish identical establishments where the study omits formation numbers.",[["Library of Congress · Tunisia, country profile","https://www.marines.mil/portals/1/Publications/Tunisia%20Study_1.pdf#page=18"]],[
    G("First of two combined-arms brigades",mixed(),"mech","brigade","A"),G("Second of two combined-arms brigades",mixed(),"mech","brigade","B"),
    G("Other formations",["airborne|list|PC|Para-commando brigade","inf|list|D|Desert troops brigade","recon|list|R|Reconnaissance units","art|list|FA|Artillery units","aa|list|AA|Air defence units","pioneer|list|E|Engineer units"])
  ]);
  R(post,1994,"UN","Tunisian contingent · UNAMIR","inf","list","Rwanda",
    "The Tunisian company served in April. A later UN return lists an 826-person battalion in the northwest. The two entries reflect different stages of the mission.",[congo,["UN General Assembly · April contingent","https://documents.un.org/api/symbol/access?l=en&s=A%2F49%2F501%2FAdd.1&t=pdf#page=17"],["UN Security Council · Sector 5 return","https://digitallibrary.un.org/record/198052/files/S_1994_1344-EN.pdf#page=6"]],[
    G("April 1994",["inf|co|TN|Tunisian infantry company"]),G("Late 1994",["inf|bn|TN|Tunisian infantry battalion · Sector 5"])
  ],"April–December 1994");
  R(post,2000,"UN","UN operations · Central and East Africa","command","list","Congo and the Horn of Africa",
    "The Defence Ministry dates the start of the MONUC contribution to May and the Ethiopia–Eritrea commitment to July. Its personnel figures summarize each mission.",[congo],[
    G("MONUC · Congo",["inf|list|TN|Tunisian contingent|464 personnel · headquarters security and medical support"]),
    G("UNMEE · Ethiopia and Eritrea",["command|list|MO|Six military observers","hq|list|HQ|Two staff officers"])
  ],"From May and July 2000");
})();
