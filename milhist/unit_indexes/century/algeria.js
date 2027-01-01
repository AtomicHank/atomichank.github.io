"use strict";
(()=>{
  const {R,G}=window.Century;
  const pre="colonial", ww1="world-war-i", mid="interwar", ww2="world-war-ii", aln="liberation", post="republic";
  const sources={
    1:"https://www.les-tirailleurs.fr/documents/3cb24445-6e8b-4894-9772-c717751b0150/telecharger",
    2:"https://www.les-tirailleurs.fr/documents/0534c64d-0a9e-413d-9c0a-0bc41e662e41/telecharger",
    3:"https://www.les-tirailleurs.fr/documents/dc4939a5-e4cd-4fa9-b5d5-3da67682f4a9/telecharger",
    5:"https://www.les-tirailleurs.fr/documents/0bcd30b1-34fa-421a-bc86-4321e4afbbdf/telecharger",
    7:"https://www.les-tirailleurs.fr/documents/ef0a85e5-f818-46fb-bed8-0c5ed7c0ab75/telecharger"
  };
  const hist=(n,p)=>["Éric de Fleurian · "+n+"e RTA, PDF p. "+p,sources[n]+"#page="+p];
  const battalion=(n,r,note="")=>"inf|bn|"+n+"|Battalion "+n+", "+r+" Algerian Tirailleurs|"+note+"||4";
  const group=(r,ids)=>G(r+" Algerian Tirailleurs",ids.map(n=>battalion(n,r)),"inf","reg",r);
  const lineage=(n,parents,old)=>G(n+" Algerian Tirailleurs",parents.map((p,i)=>battalion(i+1,n,"Former Battalion "+p+" of Regiment "+old)),"inf","reg",n);
  const reg=n=>"inf|reg|"+n+"|"+n+" Algerian Tirailleurs";
  const founding=[hist(1,4),hist(2,4),hist(3,4)];
  const congress=["Algerian Defence Ministry · the Soummam Congress","https://www.mdn.dz/site_principal/sommaire/revues/images/EldjeichAout2024Fr.pdf#page=65"];
  const zones=["Algerian military organization · 1954–56","https://www.almanach-dz.com/index.php?fiche=2755&op=fiche"];
  const egypt=["Algerian Defence Ministry · El Djeïch, October 2023","https://www.mdn.dz/site_principal/sommaire/revues/images/EldjeichOct2023Fr.pdf#page=69"];
  const study=["Library of Congress · Algeria, national security","https://tile.loc.gov/storage-services/master/frd/frdcstdy/al/algeriacountryst00metz_0/algeriacountryst00metz_0.pdf#page=305"];

  R(pre,1900,"RTA","Algerian tirailleurs · three parent regiments","inf","list","Algeria",
    "The decree of February 1899 added a fifth and sixth battalion to each regiment. The infantry establishment provided four companies per battalion. The units served in the French Army.",founding,[1,2,3].map(n=>group(n,[1,2,3,4,5,6])),"1900","fr");
  R(pre,1908,2,"2nd Algerian Tirailleurs · Vigy column","inf","list","Algerian–Moroccan frontier",
    "The 4th and 6th Battalions joined the column operating toward Bou Denib. The 15th Company had reached the frontier in August 1907, followed by the 13th in March 1908.",[hist(2,11)],[
    G("IV Battalion · companies already on the frontier",["inf|co|13|13th Company","inf|co|15|15th Company"],"inf","bn","IV"),G("Other battalion",[battalion(6,2)])
  ],"8 April–15 May 1908","fr");
  R(pre,1912,"RTA","Expansion for service in Morocco","inf","list","Algeria and Morocco",
    "Each regiment raised a seventh battalion in 1911 and an eighth in August 1912. These were the additional battalions before the regimental split.",founding,[1,2,3].map(n=>group(n,[7,8])),"August 1912","fr");
  R(pre,1913,"RTA","Algerian tirailleurs · regimental split","inf","list","Algeria and Morocco",
    "The new organization redistributed the battalions between seven regiments. Earlier numbers follow the parent regiment’s history. The 2nd raised a ninth battalion during the change.",founding,[
    lineage(1,[4,6,3],1),lineage(5,[7,2,8],1),lineage(9,[1,5],1),lineage(2,[5,2,3,6,9],2),lineage(6,[1,7,8,4],2),lineage(3,[5,2,7,4],3),lineage(7,[1,6,3,8],3)
  ],"15 August 1913","fr");

  [
    [1,11,"Blida and Médéa",["Blida","Médéa, Boghar and Laghouat","Western Morocco"]],
    [2,12,"Oran and Mostaganem",["Eastern Morocco","Oran","Eastern Morocco","Eastern Morocco","Mostaganem","Oran"]],
    [3,13,"Bône and Constantine region",["Western Morocco","Bougie","Western Morocco","Bône","Sétif"]],
    [5,7,"Maison Carrée and Tizi Ouzou",["Western Morocco","Maison Carrée and Tizi Ouzou","Western Morocco"]],
    [7,8,"Biskra and Morocco",["Marrakesh area","Returning to Algeria from Morocco","Biskra","Fez area"]]
  ].forEach(([n,p,place,stations])=>R(ww1,1914,n,n+" Algerian Tirailleurs · mobilization","inf","reg",place,
    "The battalions still belonged to their peacetime regiment at mobilization. Several soon joined separate field regiments in France.",[hist(n,p)],[
    G("Battalion stations",stations.map((s,i)=>battalion(i+1,n,s)))
  ],"1 August 1914","fr"));
  R(ww1,1914,37,"37th Infantry Division · Algerian field regiments","inf","division","Algeria to France",
    "The two regiments combined battalions from four parent regiments. The 2nd embarked from Oran and the 3rd from Algiers on 5 August.",[hist(2,12),hist(3,13),hist(5,7),hist(7,8)],[
    G("2nd field regiment · 73rd Brigade",[battalion(2,2),battalion(5,2),battalion(2,5)],"inf","reg",2),
    G("3rd field regiment · 74th Brigade",[battalion(2,3),battalion(4,3),battalion(5,3),battalion(3,7)],"inf","reg",3)
  ],"August 1914","fr");
  R(ww1,1918,"RM","Algerian field regiments · Armistice","inf","list","Western Front",
    "The field regiments retained battalion numbers from their recruiting depots. These are the first three field regiments as they began moving east after the Armistice.",[hist(1,13),hist(2,15),hist(3,15)],[
    group(1,[2,3,11]),group(2,[2,3,6]),group(3,[1,2,4])
  ],"November 1918","fr");

  R(mid,1920,3,"3rd Algerian Tirailleurs · reconstitution","inf","reg","Algeria",
    "When III/3 left for the eastern Mediterranean the three remaining battalions received consecutive numbers.",[hist(3,4)],[lineage(3,[5,10,12],3)],"June 1920","fr");
  R(mid,1925,1,"1st Algerian Tirailleurs · Rif campaign","inf","bn","Blida to Oujda",
    "A provisional battalion assembled four companies from two garrison battalions. It left Blida on 12 May and joined the Cambay mobile group in Morocco.",[hist(1,17)],[
    G("From I Battalion",["inf|co|1|1st Company","inf|co|3|3rd Company"]),G("From III Battalion",["inf|co|9|9th Company","inf|co|10|10th Company"])
  ],"May–October 1925","fr");
  R(mid,1939,81,"81st African Infantry Division · mobilization","inf","division","Gafsa and Maknessy, Tunisia",
    "Three Algerian regiments formed the division at mobilization. The 5th changed divisions in November.",[hist(1,18),hist(5,14)],[
    G("Infantry",[1,5,9].map(reg))
  ],"September 1939","fr");
  R(mid,1939,7,"7th Algerian Infantry Brigade","inf","brigade","Constantine Division",
    "The brigade included three Algerian regiments. The third battalion of the 7th was already on temporary duty in Tunisia.",[hist(7,16)],[
    G("7th Algerian Tirailleurs",["Constantine","Guelma","Batna · temporarily in Tunisia"].map((x,i)=>battalion(i+1,7,x)),"inf","reg",7),
    G("Other regiments",[3,11].map(reg))
  ],"1 September 1939","fr");

  R(ww2,1941,1,"1st Algerian Tirailleurs · armistice garrisons","inf","reg","Algeria",
    "The 3rd Battalion moved from Laghouat to Dellys in June. A separate reinforcement for Syria reached Salonika before the July armistice.",[hist(1,18)],[
    G("Garrisons",[battalion(1,1,"Cherchell"),battalion(2,1,"Blida · regimental headquarters"),battalion(3,1,"Dellys")])
  ],"June 1941","fr");
  R(ww2,1942,5,"5th Infantry Brigade · Algiers","inf","brigade","Algiers region",
    "General de Monsabert commanded these regiments at the time of Operation Torch. The 1st joined the Algiers field division later in November.",[hist(1,18)],[G("Infantry",[1,9,29].map(reg))],"November 1942","fr");
  R(ww2,1943,7,"7th Algerian Tirailleurs · Tunisia campaign","inf","reg","Tunisia",
    "The regiment fought with the Constantine field division. III Battalion joined II Battalion near Gafsa on 20 January before the move back toward Fériana.",[hist(7,17)],[
    G("Faid and Fondouk",[battalion(1,7)]),G("Gafsa sector",[battalion(2,7),battalion(3,7)])
  ],"January–February 1943","fr");
  R(ww2,1944,3,"3rd Algerian Infantry Division · Garigliano","inf","division","Italy · French Expeditionary Corps",
    "Two Algerian regiments and one Tunisian regiment provided the division’s infantry during the May offensive.",[hist(7,17),["Nafziger · French Expeditionary Corps","https://www.generalstaff.org/NAF/Pt_I_1943-1945/944feaa.pdf"]],[
    G("Infantry",[reg(3),reg(7),"inf|list|4|4th Tunisian Tirailleurs"]),
    G("Reconnaissance and artillery",["recon|bn|3|3rd Algerian Spahis|||4","art|reg|67|67th Artillery Regiment"],"command")
  ],"11 May 1944","fr");

  R(aln,1951,5,"5th Tirailleur Battalion · French service","inf","list","Dellys",
    "A battalion formed at Dellys inherited the flag and traditions of the former 5th Regiment. It served as an operational battalion of the 1st Regiment.",[hist(5,15)],[
    G("1st Algerian Tirailleurs",["inf|bn|5|5th Algerian Tirailleur Battalion"],"inf","reg",1)
  ],"1 June 1951","fr");
  R(aln,1954,"ALN","National Liberation Army · initial zones","command","army","Algeria",
    "Independence leaders assigned commanders to five operational zones in June. The planned sixth zone initially fell under the first commander.",[zones],[
    G("Operational zones",["I|Aurès|Mustapha Ben Boulaïd","II|North Constantine|Didouche Mourad","III|Kabylia|Krim Belkacem","IV|Algiers|Rabah Bitat","V|Oran|Larbi Ben M’hidi"].map(x=>"command|list|"+x))
  ],"June 1954");
  R(aln,1956,"ALN","National Liberation Army · Soummam establishment","inf","bn","Soummam Valley",
    "The Soummam Congress formalized the combat organization. A 350-person battalion had three companies of 110 and a balance of 20. Each company had five headquarters personnel and three platoons of 35. Each platoon had a leader and deputy plus three squads of eleven.",
    [congress,zones,["University of Tizi Ouzou · ALN organization","https://dspace.ummto.dz/server/api/core/bitstreams/031a3760-9bf6-4690-be4d-79a6113bd1e7/content#page=21"]],[
    G("Battalion · faïlek",["hq|list|HQ|Headquarters and other personnel|20 by subtraction",...[1,2,3].map(n=>"inf|co|"+n+"|Katiba "+n+" · infantry company|110 personnel")],"inf","bn","F")
  ],"August 1956");
  R(aln,1961,"ALN","Army of the frontiers · eastern sector","inf","list","Tunisian frontier",
    "A wartime account gives 23 battalions and five heavy companies in the east. Independent artillery and mortar elements reinforced the sector in 1961. The Tunisian account locates the headquarters and one battalion base.",
    [["Frontier Army recollections · eastern units","https://hoggar.org/documents/uploads/hizbfransa-fr.pdf#page=66"],["La Presse · ALN bases in Tunisia","https://www.lapresse.tn/2025/03/20/tribune-guerre-dindependance-de-lalgerie-protection-de-nos-frontieres-et-contribution-au-maintien-de-la-paix-dans-le-monde-2e-partie/"]],[
    G("Command and infantry",["hq|list|HQ|Headquarters · Ghardimaou","inf|bn|AS|Chadli Bendjedid’s battalion · Aïn Soltane|One of 23 infantry battalions"]),
    G("Fire support",["heavy|list|C|Five heavy companies","art|list|87|Independent 87 mm gun groups","mortar|list|120|Independent 120 mm mortar groups"],"art")
  ],"1961");

  R(post,1967,"ANP","People’s National Army · Egyptian front","inf","list","Egypt",
    "The 4th Brigade served from 1967 to 1968. The 1st followed in 1968. The entries cover successive deployments.",[egypt],[
    G("Brigade rotations",["inf|list|4|4th Brigade · 1967–68","inf|list|1|1st Brigade · 1968"])
  ],"1967–68");
  R(post,1973,8,"8th Armoured Brigade · Egyptian front","armor","brigade","Egypt",
    "Lt Col Abdelmalek Guenaizia commanded the brigade. His account identifies three tank battalions, a mechanized infantry battalion and two artillery groups. The air squadrons belonged to the wider Algerian contingent.",[egypt],[
    G("Tank battalions",[2,4,10].map(n=>"armor|bn|"+n+"|Tank Battalion "+n),"armor"),
    G("Infantry and fire support",["mech|bn|9|9th Mechanized Infantry Battalion","aa|bn|267|267th Anti-Aircraft Group","art|bn|2|2nd Field Artillery Group"]),
    G("Air component",["air|list|AF|Four aviation squadrons"],"air")
  ],"October 1973");
  R(post,1979,"TT","Underground telephone works battalion","signal","bn","1st Military Region · Algiers",
    "The Army dates this battalion to the late 1970s. Two companies installed, extended and repaired telephone networks in greater Algiers and other military regions.",
    [["Algerian Defence Ministry · history of the RGTT","https://www.mdn.dz/site_principal/sommaire/revues/images/EldjeichJan2023Fr.pdf#page=43"]],[
    G("Telephone companies",["signal|co|MI|Installation and intervention company","signal|co|TT|Telephone construction company"],"signal")
  ],"Late 1970s");
  R(post,1993,"ANP","People’s National Army · divisional establishments","command","army","Algeria",
    "The 1993 survey counted two armoured and two mechanized divisions. Each group below represents one example of its type. Ordinal labels show positions in the establishment where the survey omits regimental numbers.",[study],[
    G("Armoured division · one of two",["armor|reg|A|Tank regiment A","armor|reg|B|Tank regiment B","armor|reg|C|Tank regiment C","mech|reg|M|Mechanized regiment"],"armor","division","A"),
    G("Mechanized division · one of two",["mech|reg|A|Mechanized regiment A","mech|reg|B|Mechanized regiment B","mech|reg|C|Mechanized regiment C","armor|reg|T|Tank regiment"],"mech","division","M"),
    G("Other formations",["motor|list|MI|Five motorized infantry brigades","airborne|list|SF|Airborne special forces brigade","art|list|FA|Seven independent artillery battalions","aa|list|AA|Five air defence battalions","pioneer|list|E|Four engineer battalions"])
  ]);
})();
