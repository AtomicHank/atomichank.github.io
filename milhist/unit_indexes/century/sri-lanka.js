"use strict";
(()=>{
  const {R,G}=window.Century;
  const army=["Sri Lanka Army · volunteer forces and early service","https://www.army.lk/history"];
  const gw=["Gemunu Watch · Origins and early battalions","https://alt.army.lk/highlanders/history-of-highlanders"];
  const gun=["Sri Lanka Artillery · Regimental history","https://alt.army.lk/gunner/history-sri-lanka-artillery"];
  const scout=["Sri Lanka Armoured Corps · 1st Reconnaissance Regiment","https://alt.army.lk/slac/1slac"];
  const armour=["Sri Lanka Armoured Corps · Armoured Brigade","https://alt.army.lk/slac/history-of-the-armoured-brigade"];
  const slac=["Sri Lanka Armoured Corps · 5 SLAC in the Jaffna operations, pp. 23–25","https://alt.army.lk/slac/sites/default/files/slac_images/publication_5slac.pdf#page=23"];
  const v="volunteers",war="world-war-ii",c="ceylon",late="republic";
  R(v,1910,"CDF","Ceylon Defence Force · volunteers","command","list","Ceylon",
    "The volunteer force drew on local infantry, mounted troops, artillery and specialist corps. The list follows the arms recorded in the Gemunu Watch history.",[gw,army],[
      G("Infantry and mounted troops",["inf|bn|CLI|Ceylon Light Infantry","cav|bn|MR|Ceylon Mounted Rifles","inf|list|PR|Ceylon Planters’ Rifle Corps"]),
      G("Artillery and supporting services",["art|bn|CA|Ceylon Artillery Volunteers","train|list|SC|Ceylon Service Corps","medical|list|MC|Ceylon Medical Corps"])
    ]);
  R(v,1914,"PR","Ceylon Planters’ Rifle Corps · overseas contingent","inf","list","Ceylon to Egypt",
    "The Army history records eight officers and 221 other ranks in the overseas contingent. The volunteers went to Egypt for service on the Suez Canal.",[army],[
      G("Overseas draft",[{kind:"inf",level:"co",short:"PR",title:"Planters’ Rifle Corps contingent",note:"The figures show the recorded personnel by rank group.",roll:[["Officers",8,"officer"],["Other ranks",221,"rifle"]]}])
    ]);
  R(v,1918,"CGA","Ceylon Garrison Artillery · formation","art","list","Colombo",
    "Two volunteer artillery bodies that had guarded Colombo combined under the Ceylon Defence Force.",[gun],[
      G("Contributing units",["art|list|AV|Ceylon Artillery Volunteers","art|list|TG|Town Guard Artillery of Colombo"],"art"),
      G("Combined force",["art|bn|CGA|Ceylon Garrison Artillery"],"art")
    ]);
  R(war,1939,"CDF","Ceylon Defence Force · volunteers at mobilisation","command","list","Colombo and coastal stations",
    "The local volunteer component included four garrison artillery batteries. The British regular units stationed on the island appear separately in the source.",[["British Military History · Ceylon Defence Force, 1939","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2021/06/Ceylon-Command-1939.pdf"],gun],[
      G("Ceylon Garrison Artillery (Volunteer)",["hq|co|HQ|Artillery headquarters","heavy|co|1|1st Heavy Battery","heavy|co|2|2nd Heavy Battery","aa|co|3|3rd Anti-Aircraft Battery","heavy|co|4|4th Heavy Battery"],"art"),
      G("Other volunteer units",["inf|bn|CLI|Ceylon Light Infantry","inf|list|PR|Ceylon Planters’ Rifles","cav|list|MR|Ceylon Mounted Rifles","pioneer|list|E|Ceylon Engineers","inf|list|C|Ceylon Cadet Battalion"])
    ]);
  R(war,1941,"CGA","Ceylon Garrison Artillery · Cocos Islands","heavy","list","Horsburgh Island",
    "Captain Koch’s detachment installed two six-inch guns to guard the entrance and anchorage of the atoll.",[gun,["Horsburgh Island · history of the six-inch guns","https://en.wikipedia.org/wiki/Six_Inch_Guns,_Horsburgh_Island"]],[
      G("Coast defence",["heavy|co|H|Horsburgh Island battery|Two six-inch guns"],"heavy")
    ]);
  R(c,1949,"CA","Ceylon Artillery · regular and volunteer units","art","list","Ceylon",
    "The former garrison artillery supplied personnel to the new army. The first regiment provided heavy air defence and the second combined coastal and anti-aircraft duties.",[gun],[
      G("Regulars",["aa|bn|1|1st Heavy Anti-Aircraft Regiment"],"aa"),
      G("Volunteers",["heavy|bn|2|2nd (Volunteer) Coastal Artillery and Anti-Aircraft Regiment"],"heavy")
    ]);
  R(c,1950,"CLI","Ceylon Light Infantry · regular and volunteer battalions","inf","reg","Ceylon",
    "On 12 May the army raised a regular battalion and redesignated its volunteer light infantry as the 2nd Battalion. B Company in southern Ceylon became the Ruhuna Volunteer Regiment later that year.",[gw],[
      G("Ceylon Light Infantry",["inf|bn|1|1st Battalion · regular","inf|bn|2|2nd Battalion · volunteer"]),
      G("Southern volunteers",["inf|co|B|B Company · antecedent of the Ruhuna volunteers|Galle and Matara"])
    ]);
  R(c,1953,"CA","Ceylon Artillery · field regiment added","art","list","Ceylon",
    "The air defence regiment became a light anti-aircraft unit and a new field regiment joined the artillery.",[gun],[
      G("Artillery units",["aa|bn|1|1st Light Anti-Aircraft Regiment","heavy|bn|2|2nd (Volunteer) Coastal Artillery and Anti-Aircraft Regiment","art|bn|3|3rd Field Artillery Regiment"],"art")
    ]);
  R(c,1956,1,"Sinha Regiment · first battalion","inf","bn","Imperial Camp, Diyatalawa",
    "The new Sinha battalion became the army’s second regular infantry battalion.",[gw],[
      G("Regular infantry",["inf|bn|1|1st Battalion, Sinha Regiment"])
    ],"October 1956");
  R(c,1959,1,"1st Reconnaissance Regiment · expansion","recon","list","Ceylon Armoured Corps",
    "The corps divided the original reconnaissance troops between A and B Squadrons. Twelve Daimler armoured cars joined the regiment that year. The illustrated troop groupings are estimates.",[scout],[
      G("Reconnaissance squadrons",["recon|co|A|A Squadron","recon|co|B|B Squadron"],"recon")
    ]);
  R(c,1959,"G","Gemunu Regiment · volunteer nucleus","inf","list","Galle",
    "Captain D. S. Amarasuriya took command of the new volunteer unit. Its initial 110 men came from C Company of the 2nd (Volunteer) Battalion, Sinha Regiment.",[gw],[
      G("Transferred company",[{kind:"inf",level:"co",short:"C",title:"C Company, 2nd (Volunteer) Sinha",note:"The company provided the first 110 men.",roll:[["Transferred personnel",110,"rifle"]]}])
    ],"23 November 1959");
  R(c,1962,"GW","Gemunu Watch · new regular infantry","inf","bn","Diyatalawa",
    "The army raised its third regular infantry battalion at the Volunteer Force camp.",[gw],[
      G("Regular infantry",["inf|bn|1|1st Battalion, Gemunu Watch"])
    ],"7 December 1962");
  R(c,1963,4,"4th Regiment, Ceylon Artillery","art","list","Ceylon",
    "The first and third regiments merged. The second volunteer regiment had disbanded in 1962.",[gun],[
      G("Predecessors",["aa|list|1|1st Air Defence Regiment","art|list|3|3rd Field Artillery Regiment"],"art"),
      G("New regiment",["art|bn|4|4th Regiment, Ceylon Artillery"],"art")
    ]);
  R(c,1971,1,"1st Reconnaissance Regiment · C Squadron","recon","list","Ceylon",
    "The regiment expanded after the 1971 insurrection. C Squadron formed in November.",[scout],[
      G("Additional squadron",["recon|co|C|C Squadron"],"recon")
    ],"November 1971");
  R(late,1974,1,"1st Reconnaissance Regiment · Delta Squadron","recon","list","Sri Lanka",
    "Delta Squadron followed C Squadron in the regiment’s expansion. The regiment used Ferret scout cars, Saladin armoured cars and BTR-152 carriers during this period.",[scout],[
      G("Additional squadron",["recon|co|D|Delta Squadron"],"recon")
    ]);
  R(late,1988,3,"3rd Reconnaissance Regiment · formation","recon","list","Sri Lanka",
    "The 1st Reconnaissance Regiment supplied much of the personnel for the new unit. The squadron grouping is illustrative.",[scout],[
      G("New regiment",["recon|bn|3|3rd Reconnaissance Regiment"],"recon")
    ],"November 1988");
  R(late,1990,1,"1st Reconnaissance Regiment · squadron stations","recon","reg","Northern and eastern Sri Lanka",
    "The regimental history identifies three deployed squadrons at the start of renewed fighting in June.",[scout],[
      G("Squadrons in the field",["recon|co|A|A Squadron|Palaly","recon|co|B|B Squadron|Vavuniya","recon|co|C|C Squadron|Trincomalee"],"recon")
    ],"June 1990");
  R(late,1991,4,"4th Armoured Regiment · tank deliveries","armor","list","Sri Lanka Armoured Brigade",
    "The brigade history records an initial delivery of 25 T-55 tanks and two recovery vehicles. This is an equipment return for the new regiment.",[armour],[
      G("Initial equipment",["armor|list|25|T-55 main battle tanks|25 vehicles","support|list|2|Armoured recovery vehicles|Two vehicles"],"armor")
    ]);
  R(late,1995,"LF","Operation Leap Forward · armoured squadrons","armor","list","Jaffna Peninsula",
    "The Armoured Corps identified the squadrons that contributed vehicles to the July operation. B and C Squadrons of 3 SLAC together supplied 20 vehicles.",[slac],[
      G("3rd Regiment, Sri Lanka Armoured Corps",["mech|list|B|B Squadron","mech|list|C|C Squadron"],"mech","reg","3"),
      G("4th Armoured Regiment",["armor|co|A|A Squadron|10 T-55 tanks","armor|co|B|B Squadron|10 T-55 tanks"],"armor","reg","4"),
      G("5th Regiment",["mech|co|B|B Squadron|10 BMPs"],"mech","reg","5")
    ],"9 July 1995");
  R(late,1995,51,"Operation Riviresa I · 51 Division armour","armor","division","Jaffna Peninsula",
    "The division took 5 SLAC under command. A squadron of T-55 tanks from 4 SLAC joined its battle group. The surviving account identifies the three participating 5 SLAC squadrons.",[slac,armour],[
      G("5th Regiment, Sri Lanka Armoured Corps",["A","B","C"].map(l=>`mech|co|${l}|${l} Squadron`),"mech","reg","5"),
      G("Attached tanks",["armor|co|4|Tank squadron, 4th Armoured Regiment|T-55 tanks"],"armor")
    ],"17 October 1995");
})();
