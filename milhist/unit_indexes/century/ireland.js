"use strict";
(()=>{
  const {R,G}=window.Century;
  const naf="https://www.generalstaff.org/NAF/Pt_I_1939-1940/939bibe.pdf";
  const fourthBattalionHistory="https://www.military.ie/media/jyzaft2w/september-2019.pdf#page=30";
  const battalions=nums=>nums.map(n=>"inf|bn|"+n+"|"+n+" Infantry Battalion");
  R("volunteers",1916,1,"1st Battalion · Irish Volunteers","inf","bn","Dublin Brigade","A 1935 recollection estimates 550 volunteers on the company rolls. The witness recalled only 84 on parade at Columcille’s Hall on Easter Monday after the Sunday mobilisation was cancelled.",["https://mspcsearch.militaryarchives.ie/docs%5Cfiles%5C%5CPDF_Membership%5C8%5CRO1%20-%20150%5CMA-MSPC-RO-12.pdf#page=13"],[
    G("Approximate strength on Easter Sunday",["inf|co|A|A Company|95 volunteers","inf|co|B|B Company|110 volunteers","inf|co|C|C Company|125 volunteers","inf|co|D|D Company|50 volunteers","inf|co|F|F Company|120 volunteers","inf|co|G|G Company|50 volunteers"])
  ],"23 April 1916");
  // Companies use their recorded localities. Sequence numbers indicate display order.
  const truce=[
    ["1 Kerry","https://www.militaryarchives.ie/en/online-collections/military-service-pensions-collection-1916-1923/brigade-activity-reports/brigades/1-kerry-brigade-1-southern-division",[
      ["1","1,312",["Boherbee","Strand Street","Curraheen","Rock Street Tralee","Ballyroe","Farmer’s Bridge","Oak Park","Blennerville"]],
      ["2","1,161",["Ardfert","Ballyheigue","Kerryhead","Causeway","Kilmoyley","Abbeydorney","Kilflynn","Churchill"]],
      ["3","748",["Lixnaw","Leam","Rathea","Ballydonoghue","Ballybunion","Ballyduff","Ardoughter","Kilflynn"]],
      ["5","856",["Inch","Annascaul","Lispole","Dingle","Ventry","Ballyferriter","Ballydavid","Cuas","Milltown"]],
      ["6","1,077",["Tarbert","Behins","Bedford","Finuge","Newtown","Listowel","Knockanure","Beale","Duagh","Ballylongford","Asdee","Kilmorna"]]
    ]],
    ["2 Kerry","https://www.militaryarchives.ie/en/online-collections/military-service-pensions-collection-1916-1923/brigade-activity-reports/brigades/2-kerry-brigade-1-southern-division",[
      ["1","981",["Brosna","Castleisland","Cordal","Currow","Knocknagoshel","Lyreacroumpane","Scartaglin"]],
      ["2","744",["Ashill","Ballymacelligott","Currans","Firies","Kiltallagh","Keel"]],
      ["3","944",["Glenlough","Sneem","Tahilla","Templenoe","Kenmare","Crossroads","Kilgarvan","Bonane","Dauros","Ardea","Lauragh"]],
      ["4","1,022",["Ballyhar","Beaufort","Black Valley","Fossa","Killarney","Kilcummin","Lissivigeen","Listry","Muckross"]],
      ["5","711",["Anablaha","Barraduff","Bealnadeega","Glenflesk","Rathmore","Greeveguilla"]],
      ["6","723",["Milltown","Killorglin","Glencar","Kilgobnet","Glenbeigh","Dungeel","Caragh Lake"]]
    ]],
    ["3 Kerry","https://www.militaryarchives.ie/en/online-collections/military-service-pensions-collection-1916-1923/brigade-activity-reports/brigades/3-kerry-brigade-1-southern-division",[
      ["1","528",["Caherciveen","Killoe","Ballycarbery","Foilmore","Kells","Coonana"]],
      ["2","312",["Ballinskelligs","Glen","Portmagee","Valentia","Fermoyler"]],
      ["3","458",["Knopogue","Dromid","Masterguihy","Tullig","Waterville","Baslicon","Lohar"]],
      ["4","401",["Coomacloughane","Reen","Castlecove","Glenlough","Sneem"]]
    ]],
    ["1 Cork","https://www.militaryarchives.ie/en/online-collections/military-service-pensions-collection-1916-1923/brigade-activity-reports/brigades/1-cork-brigade-1-southern-division",[
      ["3","368",["Inniscarra","Kilumney","Waterfall","Aherla","Farran","Farnanes"]],
      ["5","386",["Whitechurch","Carrignavar","White’s Cross","Riverstown"]],
      ["6","763",["Courtbrack","Blarney","Donoughmore","Rylane","Inniscarra","Grenagh","Coachford"]],
      ["7","830",["Macroom","Clondrohid","Ballinagree","Rusheen","Canovee","Crookstown","Kilmurry","Toames","Kilmichael"]],
      ["8","653",["Ballyvoige","Ballymakeera","Coolea","Ballingeary","Inchigeela"]],
      ["9","698",["Rochestown","Monkstown","Passage West","Ringaskiddy","Carrigaline","Ballygarvan","Ballinhassig","Kinsale","Minane Bridge"]]
    ]],
    ["2 Cork","https://www.militaryarchives.ie/en/online-collections/military-service-pensions-collection-1916-1923/brigade-activity-reports/brigades/2-cork-brigade-1-southern-division",[
      ["1","825",["Araglin/Araglen","Kilworth","Fermoy","Clondulane","Ballynoe or Conna","Castlelyons","Bartlemy","Watergrasshill","Glenville","Kildinan","Rathcormac"]],
      ["2","753",["Ballygiblin or Kilbehenny","Kildorrery","Ballindangan","Mitchelstown","Glanworth","Shanballymore","Ballyhooley","Doneraile","Killavullen","Castletownroche"]]
    ]],
    ["3 Cork","https://www.militaryarchives.ie/en/online-collections/military-service-pensions-collection-1916-1923/brigade-activity-reports/brigades/3-cork-brigade-1-southern-division",[
      ["1","1,079",["Balinadee","Kilbrittain","Ballinspittle","Timoleague","Barryroe","Clogagh","Bandon","Innishannon","Crosspound","Kilpatrick","Farnivane","Newcestown","Quarry’s Cross"]],
      ["2","667",["Clonakilty","Lyre","Ahiohill","Kilmeen","Ardfield","Ross","Reenascreena","Shannon Vale","Barryroe","Timoleague","Kilkerranmore","Roscarbery","Ring"]]
    ]],
    ["4 Cork","https://www.militaryarchives.ie/en/online-collections/military-service-pensions-collection-1916-1923/brigade-activity-reports/brigades/4-cork-brigade-1-southern-division",[
      ["1","813",["Millstreet","Dooneen","Coole Cross","Kilmeedy","Rathduane","Cullen","Derrinagree","Rathcool","Mushera","Kilcorney"]],
      ["2","867",["Tullylease","Freemount","Meelin","Newmarket","Rockchapel","Taur","Williamstown (Ballydesmond)","Kiskeam","Knocknagree","Umeraboy"]],
      ["3","537",["Charleville","Newtownshandrum","Milford","Dromina","Liscarroll","Churchtown","Ballyhea","Effin","Lisgriffin","Buttevant"]],
      ["4","750",["Lacklawn","Nadd","Kanturk","Castlemagner","Dromtarriffe","Kilbrin","Boherbue","Banteer","Bawnmore","Derrygallon"]],
      ["5","552",["Analeentha","Kilshannig","Twopothouse","Ballyclough","Lombardstown","Ahadillane","Mallow","Burnfort"]]
    ]]
  ];
  for(const [brigade,url,rows] of truce){
    const groups=rows.map(([n,count,places])=>G(n+" Battalion · "+count+" all ranks",places.map((place,i)=>"inf|co|"+(i+1)+"|"+place+" Company"),"inf","bn",n));
    R("volunteers",1921,brigade[0],brigade+" Brigade · IRA","inf","brigade","1st Southern Division","Selected battalion rolls at the Truce. The Military Archives give company localities and total battalion strengths. Marker numbers show the order of the localities in the return.",[url],groups,"11 July 1921");
  }
  R("free-state",1922,"DG","Dublin Guard","guards","brigade","Dublin","The Guard took over Beggar’s Bush Barracks on 1 February. Its initial company expanded to nine during the formation of the National Army. Numbers show company positions in the brigade.",["https://www.military.ie/media/tjrjx5o4/defence-forces-review-2016.pdf#page=62"],[
    G("Independent brigade",Array.from({length:9},(_,i)=>"guards|co|"+(i+1)+"|Guard company "+(i+1)))
  ],"1922 expansion");
  R("free-state",1924,"AC","Armoured Car Corps","recon","corps","The Curragh","Corps headquarters moved from Dublin to the Curragh. Four companies remained after the reduction from nine. The other three joined the Curragh company in 1925.",[naf+"#page=5"],[
    G("Company stations",["The Curragh","Dublin","Cork","Athlone"].map((s,i)=>"recon|co|"+(i+1)+"|Armoured car company · "+s))
  ],"1924");
  R("free-state",1933,"CAV","Cavalry Corps","cav","corps","The Curragh","The corps adopted its new name when the cyclists joined. The horse squadrons used bicycles despite their titles.",[naf+"#page=5"],[
    G("Squadrons",["recon|co|1|1st Armoured Car Squadron","recon|list|2|2nd Armoured Car Squadron|Cadre","inf|co|1|1st Cyclist Squadron","inf|co|1|1st Horse Squadron","inf|co|2|2nd Horse Squadron"]),
    G("Training and maintenance",["train|list|S|School and workshops"])
  ],"1933");
  R("free-state",1934,"RF","Regular rifle regiment","inf","reg","Permanent Force","Five regular battalions provided a permanent infantry force alongside the territorial regiments.",[naf+"#page=4"],[G("Regular battalions",battalions([1,2,3,4,5]))],"30 July 1934");
  for(const [name,area] of [["Oriel","Louth, Meath and Monaghan"],["Leinster","Kildare, west Wicklow, Wexford and Carlow"],["Dublin","Dublin and east Wicklow"],["Ormond","Kilkenny, Waterford and Tipperary"],["Thomond","Limerick and Clare"],["Connaught","Galway, Mayo and Roscommon"],["Breffni","Cavan, Longford, Leitrim and Sligo"],["Tír Chonaill","Donegal"],["Uisneach","Laois, Offaly and Westmeath"]]){
    R("free-state",1934,name.slice(0,2).toUpperCase(),"Regiment of "+name,"inf","reg",area,"A regular staff administered reservists and volunteers by recruiting district. The numbered positions illustrate the planned establishment. Actual mobilisation strengths varied.",[naf+"#page=4"],[
      ...["A and B reserves","First-line volunteers","Second-line volunteers"].map(label=>G(label,["inf|bn|I|First battalion","inf|bn|II|Second battalion"])),
      G("Third line",["inf|bn|D|Depot battalion"])
    ],"30 July 1934");
  }
  R("emergency",1939,"PF","Regular infantry · mobilisation","inf","army","Ireland","Five regular battalions provided the permanent infantry cadre. The 1st was an Irish-speaking unit. The army also mobilised the 10th Battalion.",[naf+"#page=2"],[
    G("Permanent battalions",["inf|bn|1|1 Infantry Battalion · An Chéad Chath|Galway","inf|bn|2|2 Infantry Battalion|Dublin","inf|bn|3|3 Infantry Battalion|The Curragh","inf|bn|4|4 Infantry Battalion|Cork","inf|bn|5|5 Infantry Battalion|Dublin"]),
    G("Mobilised infantry",["inf|bn|10|10 Infantry Battalion · Uisneach"])
  ],"3 September 1939");
  R("emergency",1940,"AA","Dublin Air Defence Command","aa","list","Dublin","The army expanded its anti-aircraft defences in June. A separate searchlight battalion was forming.",[naf+"#page=2"],[
    G("Anti-aircraft battalion",["aa|co|I|First medium battery","aa|co|II|Second medium battery","aa|co|III|Third medium battery","aa|co|L|Light battery"],"aa","bn","AA"),G("Additional unit",["aa|list|SL|Searchlight battalion|Forming"])
  ],"June 1940");
  const brigade=(n,city,nums)=>G(n+" Infantry Brigade · "+city,battalions(nums).concat(n===8?["art|co|FA|Field artillery battery"]:["art|list|FA|Field artillery regiment","pioneer|co|E|Engineer company","signal|co|S|Signals company"]),"inf","brigade",n);
  const emergencyNote="This return captures the field force during reorganisation. Other accounts place 7 Brigade in the south. The Nafziger roster lists a partially formed 8 Brigade at Rineanna instead.";
  const order=[naf+"#page=3","https://northstrandbombing.ie/interviewees/army-during-the-emergency/"];
  R("emergency",1941,1,"1st Division · Thunderbolt","inf","division","Cork",emergencyNote,[...order,fourthBattalionHistory],[brigade(1,"Clonmel",[10,13,21]),brigade(3,"Cork",[4,19,31])],"1941–42 field force");
  R("emergency",1941,2,"2nd Division · Spearhead","inf","division","John’s Road, Dublin","The division covered the northern approaches. Its brigades had three infantry battalions each.",order,[brigade(2,"Dublin",[2,5,11]),brigade(4,"Mullingar",[6,8,20]),brigade(6,"Dublin",[7,18,22])],"1941–42 field force");
  R("emergency",1941,"IND","Independent brigades and garrisons","inf","list","The Curragh and Rineanna",emergencyNote,order,[brigade(5,"The Curragh",[3,16,25]),brigade(8,"Rineanna · forming",[1,23]),G("Garrison battalions",["inf|bn|14|14 Infantry Battalion|Dublin","inf|bn|17|17 Infantry Battalion|Donegal","inf|bn|24|24 Infantry Battalion|The Curragh"])],"1941–42 field force");
  R("cold-war",1961,35,"35 Infantry Battalion · ONUC","inf","bn","Katanga · Congo","The Defence Forces review records 623 personnel in the battalion. A Company Group at Jadotville had 156 personnel.",["https://www.military.ie/media/lj4na1l4/independent-review-group-report.pdf#page=8"],[
    G("Infantry",["inf|co|A|A Company|Jadotville","inf|co|B|B Company","inf|co|C|C Company"]),G("Headquarters and armour",["hq|co|HQ|Headquarters Company","recon|list|AC|Armoured Car Group"])
  ],"September 1961");
  R("cold-war",1988,64,"64 Infantry Battalion · UNIFIL","inf","bn","South Lebanon","The rifle companies each had three platoons. Western Command provided C Company from 1, 6 and 28 Infantry Battalions.",["https://www.military.ie/en/public-information/publications/independent_review_15_september_2011.pdf#page=9"],[
    G("Operational companies",["inf|co|A|A Company","inf|co|B|B Company","inf|co|C|C Company","recon|co|R|Reconnaissance Company"]),G("Battalion support",["hq|co|HQ|Headquarters Company"])
  ],"October 1988 – April 1989");
  const missions="https://www.military.ie/en/public-information/publications/df_1913-2013_pictorial_book__low_res_.pdf#page=43";
  R("post-cold-war",1993,"UN","Somalia · UNOSOM II","train","list","Somalia","Two Irish companies served in succession on the UN transport mission. The tour ended in September 1994.",[missions],[
    G("First rotation · September 1993",["train|co|1|1 Transport Company"]),G("Relief contingent",["train|co|2|2 Transport Company"])
  ],"September 1993 – September 1994");
  R("post-cold-war",1999,"IRL","IRISHBATT · UNIFIL","inf","list","South Lebanon","The Defence Forces roll of honour identifies two successive Irish contingents serving in 1999. The battalion diagrams are representative.",["https://www.military.ie/media/fwjpg01z/june-2018.pdf#page=57"],[
    G("February 1999",battalions([84])),G("May–September 1999",battalions([85]))
  ],"1999 rotations");
  R("post-cold-war",1999,"KFOR","Irish contingent · KFOR","train","list","Kosovo","Ireland’s initial KFOR contribution provided transport and logistics. The mechanised company came later in 2004.",[missions],[G("Irish contingent",["train|co|T|Transport and logistics company"])],"1999");
})();
