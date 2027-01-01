"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="first-republic", late="independence";
  const army="https://en.wikipedia.org/wiki/Regular_Army_of_the_Georgian_Democratic_Republic";
  const land="https://en.wikipedia.org/wiki/Georgian_Land_Forces";
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1));

  R(early,1918,"GA","Regular Army · divisional establishment","inf","army","Democratic Republic of Georgia",
    "The August law authorized 41,260 personnel. By late September the 1st Division had 2,333 men and the 2nd had 3,032, against 11,178 authorized in each. Roman numerals mark places in the establishment where regiment numbers are unknown. The People’s Guard had its own organization.",army,[
    ...[1,2].map(n=>G(n===1?"1st Division":"2nd Division",[
      ...["I","II","III"].map(i=>"inf|reg|"+i+"|Infantry regiment "+i+"|Establishment slot"),
      "art|list|A|Divisional Artillery Brigade","cav|co|C|Independent Cavalry Squadron","pioneer|co|S|Sapper Company"
    ],"inf","division",n)),
    G("Engineering-Technical Force",["pioneer|bn|S|Sapper Battalion","pioneer|bn|T|Technical Battalion","train|co|M|Special Motor Company","armor|co|AC|Armoured Vehicle Company","air|co|AV|Aviation Squadron"],"pioneer"),
    G("Independent formations",["art|list|A|Army Artillery Brigade|600 personnel in September","cav|list|C|Cavalry Brigade|993 personnel in September","guards|list|CG|Coastal Guard|Three detachments and a training detachment"],"command")
  ],"August–September 1918");

  R(early,1918,"A","Army Artillery Brigade","art","brigade","Regular Army",
    "The establishment called for 30 guns in peace and 48 in war. Each heavy battery doubled from two howitzers to four on mobilization. Battery numbers indicate positions within their groups.",army,[
    ...["Light artillery group","Heavy field howitzer group I","Heavy field howitzer group II"].map((title,j)=>G(title,
      seq(3,n=>(j?"heavy":"art")+"|co|"+n+"|Battery "+n+(j?"|Two or four howitzers":"|Four light guns")),j?"heavy":"art","bn",["L","I","II"][j]))
  ],"August 1918 establishment");

  R(early,1918,"C","Cavalry Brigade","cav","brigade","Regular Army",
    "The brigade’s paper strength was 3,437 men with 3,173 horses. The three regiments shared the same organization. Numerals identify slots in the table.",army,[
    ...["I","II","III"].map(i=>G("Cavalry regiment "+i,[
      ...seq(3,n=>"cav|co|"+n+"|Cavalry squadron "+n),
      "mg|co|MG|Mounted Machine Gun Squadron","pioneer|co|S|Mounted Sapper Company",
      "signal|list|Sig|Communications group","train|list|T|Training group","train|list|R|Repair group","signal|list|B|Buglers"
    ],"cav","reg",i)),
    G("Brigade troops",["cav|co|R|Reserve Squadron","horseArt|co|HA|Horse Artillery Battery|Four guns"],"cav")
  ],"August 1918 establishment");

  R(early,1919,"GA","Regular Army · independent troops","command","army","Tbilisi and frontier districts",
    "The July reform reduced the peacetime army to a cadre of 16,950. Three infantry brigades would expand into divisions on mobilization. These are the units kept outside those brigades.",army,[
    G("Army Artillery Group",["art|co|M|Mountain Battery","art|co|L|Light Howitzer Battery","heavy|co|H|Heavy Field Battery"],"art","bn","A"),
    G("Cavalry Regiment",[
      ...seq(3,n=>"cav|co|"+n+"|Cavalry squadron "+n),
      "mg|co|MG|Mounted Machine Gun Squadron","signal|co|Sig|Communications Company","pioneer|co|S|Mounted Sapper Squadron","cav|co|T|Training Company","cav|co|NCO|Noncommissioned Officers’ Company"
    ],"cav","reg","C"),
    G("Coastal Guard and frontier troops",[
      ...["Poti","Akhaltsikhe","Sokhumi","Dariali","Sighnaghi","Borchalo"].map(p=>"guards|list|"+p.slice(0,2)+"|"+p+" detachment"),
      "guards|bn|T|Tbilisi Guards Battalion","navy|list|F|Coastal flotilla"
    ],"guards"),
    G("Engineering-Technical Forces",["pioneer|bn|D|Demolition Battalion","train|list|M|Motor detachment","air|list|A|Aviation detachment","air|list|AS|Aviation school","signal|list|RT|Radiotelegraph detachment"],"pioneer")
  ],"July 1919 establishment");

  [
    ["1st","Kutaisi",["Kutaisi","Sokhumi","Poti","Ozurgeti"],"Kutaisi"],
    ["2nd","Tbilisi",["Tbilisi","Telavi","Tbilisi","Dedoplistskaro"],"Mukhrovan–Gombori"],
    ["3rd","Gori",["Akhaltsikhe","Gori","Akhalkalaki","Manglisi"],"Gori"]
  ].forEach(([ord,hq,towns,guns],i)=>{
    R(early,1919,i+1,ord+" Army Infantry Brigade","inf","brigade",hq,
      "The 1919 peacetime table allowed 3,330 men and twelve guns. Stations follow the regular army garrison list. The three batteries at "+guns+" are shown in establishment order.",army,[
      G("Infantry battalions",towns.map((p,j)=>{
        const n=4*i+j+1;
        return "inf|bn|"+n+"|"+n+({1:"st",2:"nd",3:"rd"}[n]||"th")+" Infantry Battalion|"+p;
      })),
      G(ord+" Artillery Group · "+guns,seq(3,n=>"art|co|"+n+"|Battery "+n+"|"+guns),"art","bn",i+1)
    ],"1919 reform · garrison roster");
  });

  R(early,1920,"GA","Regular Army · formations incorporated in June","command","army","Georgia",
    "The June change raised authorized strength to 19,360. The Georgian-Muslim cavalry formation bore a divisional title but had just 276 personnel, including a machine-gun platoon.",army,[
    G("Georgian-Muslim Cavalry Division",["cav|co|C|Cavalry Squadron","inf|co|I|Infantry Squadron","mg|list|MG|Machine Gun Platoon"],"cav","bn","GM"),
    G("Other formations incorporated",["inf|bn|GM|Georgian-Muslim Infantry Battalion","inf|list|GL|Georgian Legion","cav|co|B|Borchalo Azerbaijani Cavalry Company"])
  ],"25 June 1920");

  const study=["George Anchabadze · Armed Forces of the Georgian Democratic Republic, p. 107","https://journal.lu.lv/luzv/article/download/523/495#page=8"];
  R(early,1921,"GA","Regular Army · mobilization plan","command","army","Georgia",
    "Mobilization called for each of the twelve regular infantry battalions to expand into a regiment of 2,225 with 32 machine guns. Four of the army’s five light artillery battalions supported brigades. The ministry controlled the fifth and the heavy battalion.",[study,army],[
    G("Infantry cadres",["inf|list|1|1st Infantry Brigade|Kutaisi · four infantry battalions","inf|list|2|2nd Infantry Brigade|Tbilisi · four infantry battalions","inf|list|3|3rd Infantry Brigade|Gori · four infantry battalions"]),
    G("Cavalry Brigade",["cav|reg|I|Cavalry regiment I|Establishment slot","cav|reg|II|Cavalry regiment II|Establishment slot","art|bn|L|Light Artillery Battalion"],"cav","brigade","C"),
    G("Independent combat troops",["cav|bn|GM|Georgian-Muslim Cavalry Battalion","art|bn|L|Light Artillery Battalion","heavy|bn|H|Heavy Artillery Battalion"]),
    G("Technical and engineering troops",["pioneer|bn|E|Field Engineer Battalion","signal|list|RT|Radiotelegraph troop","armor|list|AC|Armoured motor unit","armor|list|AT|Six armoured trains","train|co|M|Motor Company","air|co|AV|Aviation Company"],"pioneer"),
    G("Security and frontier troops",["guards|bn|T|Tbilisi Guard Battalion","guards|bn|K|Kutaisi Guard Battalion","guards|list|BG|Border Guard|Seven small regiments"],"guards")
  ],"Early 1921");

  R(early,1921,"PG","People’s Guard","guards","army","Georgia",
    "The Guard maintained a standing infantry battalion and 23 district or regional cadres. Its infantry battalions had no permanent intermediate regiment or brigade. The artillery brigade fielded seven batteries across three battalions.",[study],[
    G("Infantry and cavalry",["guards|bn|G|Standing Guard Battalion","guards|list|R|Regional battalion cadres|23 mobilization cadres","cav|reg|C|Guard Cavalry Regiment"],"guards"),
    G("Guard Artillery Brigade",["art|bn|M|Mountain Artillery Battalion","art|bn|L|Light Artillery Battalion","heavy|bn|H|Howitzer Battalion"],"art","brigade","A")
  ],"Early 1921");

  R(late,1991,"GE","First national battalions","inf","army","Sachkhere and Tbilisi",
    "These units formed during Georgia’s return to independence. The Tbilisi artillery battalion later provided the nucleus of the High Command’s reserve artillery brigade.",[
    ["Sachkhere Mountain Training School · history, p. 4","https://mountainschool.mod.gov.ge/assets/uploads/Course%20catalogue%202019.pdf#page=4"],
    "https://en.wikipedia.org/wiki/13th_%22Shavnabada%22_Light_Infantry_Battalion",land
  ],[
    G("Infantry",["inf|bn|16|16th Mountain Battalion|Sachkhere · 1 June","inf|bn|Sh|Shavnabada Light Infantry Battalion|Established in 1991"]),
    G("Artillery",["art|bn|A|Artillery Battalion|Tbilisi · December"],"art")
  ],"1991 · selected formations");

  R(late,1993,"GE","Army corps and artillery reserve","command","army","Georgia and the Abkhazia front",
    "The 2nd Corps fought in Abkhazia under Valeriy Kvaraia. National Guard units formed the 1st Corps in late May. The artillery reserve followed in November, after the fall of Sukhumi.",land,[
    G("2nd Army Corps",["mech|list|23|23rd Mechanized Brigade|Geno Adamia","mech|list|24|24th Mechanized Brigade|Zaur Uchadze","motor|list|M|Mobile Brigade"],"mech","corps",2),
    G("National Guard reorganization",["guards|list|1|1st Army Corps|Late May"],"guards"),
    G("High Command reserve",["art|list|1|1st Artillery Brigade|Formed 10 November in succession to the Tbilisi artillery battalion"],"art")
  ],"May–November 1993 · successive changes");

  const brigades=["mech|list|2|2nd Brigade|Senaki","mech|list|11|11th Brigade|Tbilisi","mech|list|21|21st Brigade|Kutaisi"];
  R(late,1996,"GE","Land Forces · brigade reorganization","command","army","Tbilisi",
    "After the corps headquarters disappeared, brigades reported directly to Army headquarters. Richard Woff’s early 1996 account places five brigades alongside the artillery reserve. The 1995 organization assigned an air defence battalion to each mechanized brigade.",land,[
    G("Army headquarters",["guards|list|1|1st Guards Brigade|National Guard",...brigades,"mech|list|25|25th Brigade|Adjara","art|list|1|1st Artillery Brigade|High Command reserve"],"command"),
    G("Attachment per mechanized brigade",["aa|bn|AD|Air Defence Battalion|One per mechanized brigade"],"aa")
  ],"Early 1996");

  R(late,1997,11,"11th Brigade · demonstration unit","mech","brigade","Tbilisi",
    "In mid-1997 the army drew personnel from the 11th Brigade to create a demonstration rifle battalion. The record covers that detachment only.",land,[
    G("Brigade contribution",["inf|bn|D|Demonstration Rifle Battalion|Reported strength of 1,000"])
  ],"Mid-1997");

  R(late,1999,"GE","Land Forces and Kosovo contingent","command","army","Georgia and Mamuša",
    "The 1999 list distinguishes the National Guard from five mechanized brigades. Georgia’s first KFOR contingent served with a Turkish battalion. The Georgian company in Prizren followed in 2003.",[land,"https://en.wikipedia.org/wiki/Georgian_Kosovo_contingent"],[
    G("National Guard",["guards|list|1|1st National Guard Brigade|Tbilisi"],"guards"),
    G("Mechanized brigades",[...brigades,"mech|list|22|22nd Brigade|Akhaltsikhe","mech|list|25|25th Brigade|Batumi"],"mech"),
    G("Fire support",["art|list|A|Support Brigade|Artillery · Telavi"],"art"),
    G("Kosovo Force",["inf|list|K|Georgian Special Forces Platoon|34 personnel · Mamuša"])
  ],"1999");
})();
