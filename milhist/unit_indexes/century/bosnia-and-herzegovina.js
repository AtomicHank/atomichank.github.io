"use strict";
(()=>{
  const {R,G}=window.Century;

  R("war",1992,"5","ARBiH · 5th Corps at formation","inf","corps","Bihać · Army of the Republic of Bosnia and Herzegovina",
    "The Una-Sana Operational Group provided the headquarters and troops for the new corps. Its seven original brigades used local designations.",
    [["5th Corps • ARBiH formation and unit roster","https://en.wikipedia.org/wiki/5th_Corps_%28Army_of_the_Republic_of_Bosnia_and_Herzegovina%29"]],[
      G("Original infantry brigades",[
        "inf|list|1|1st Bihać Infantry Brigade",
        "inf|list|2|2nd Bihać Muslim-Croat Infantry Brigade",
        "inf|list|1|1st Cazin Infantry Brigade",
        "inf|list|105|105th Bužim Infantry Brigade",
        "inf|list|101|101st Muslim Krajina Infantry Brigade",
        "inf|list|111|111th Bosanska Krupa Infantry Brigade",
        "inf|list|1|1st Velika Kladuša Infantry Brigade"
      ])
    ],"21 October 1992");

  R("war",1995,"5","ARBiH · 5th Corps","inf","corps","Bihać · Army of the Republic of Bosnia and Herzegovina",
    "The numbered brigades reflect wartime reorganisation in the Bihać pocket. The 101st Home Defence Regiment in the sector was an HVO formation under ARBiH operational control.",
    [["Vojska • ARBiH, 1995","http://www.vojska.net/eng/armed-forces/bosnia-and-herzegovina/army/organization/1995/"],["5th Corps • ARBiH formation and unit roster","https://en.wikipedia.org/wiki/5th_Corps_%28Army_of_the_Republic_of_Bosnia_and_Herzegovina%29"],["Vojska • HVO, 1995","http://www.vojska.net/eng/armed-forces/bosnia-and-herzegovina/hvo/organization/1995/"]],[
      G("Corps brigades",[
        "inf|list|501|501st Mountain Brigade",
        "inf|list|502|502nd Mountain Brigade",
        "inf|list|503|503rd Mountain Brigade",
        "motor|list|505|505th Motorised Brigade",
        "inf|list|506|506th Liberation Brigade",
        "inf|list|511|511th Mountain Brigade",
        "inf|list|517|517th Light Brigade"
      ]),
      G("Corps troops",[
        "command|bn|5|5th Military Police Battalion",
        "pioneer|bn|5|5th Engineer Battalion",
        "recon|co|5|5th Reconnaissance and Sabotage Company · Havarija",
        "armor|co|5|5th Armoured Company",
        "art|reg|5|5th Mixed Artillery Regiment",
        "train|list|5|5th Logistics Base"
      ])
    ]);

  R("war",1995,"HVO","HVO · Croatian Defence Council","inf","army","Posušje · Bosnian Croat forces",
    "The HVO maintained four operational zones. This roster pairs the Guards brigade in each zone with its numbered Home Defence regiments.",
    [["Vojska • HVO, 1995","http://www.vojska.net/eng/armed-forces/bosnia-and-herzegovina/hvo/organization/1995/"]],[
      G("Mostar · Čitluk",[
        "motor|list|1|1st Guards Motorised Brigade · Bruno Bušić",
        "inf|reg|1|1st Home Defence Regiment",
        "inf|reg|40|40th Home Defence Regiment",
        "inf|reg|50|50th Home Defence Regiment",
        "inf|reg|56|56th Home Defence Regiment",
        "inf|reg|81|81st Home Defence Regiment",
        "inf|reg|82|82nd Home Defence Regiment",
        "inf|reg|83|83rd Home Defence Regiment"
      ]),
      G("Tomislavgrad",[
        "motor|list|2|2nd Guards Motorised Brigade",
        "inf|reg|42|42nd Home Defence Regiment",
        "inf|reg|55|55th Home Defence Regiment",
        "inf|reg|80|80th Home Defence Regiment"
      ]),
      G("Central Bosnia · Vitez",[
        "motor|list|3|3rd Guards Motorised Brigade · Hawks",
        "inf|reg|91|91st Home Defence Regiment",
        "inf|reg|93|93rd Home Defence Regiment",
        "inf|reg|94|94th Home Defence Regiment",
        "inf|reg|96|96th Home Defence Regiment",
        "inf|reg|110|110th Home Defence Regiment",
        "inf|reg|111|111th Home Defence Regiment"
      ]),
      G("Bosanska Posavina",[
        "motor|list|4|4th Guards Motorised Brigade · Sons of Posavina",
        "inf|reg|106|106th Home Defence Regiment",
        "inf|reg|201|201st Home Defence Regiment",
        "inf|reg|202|202nd Home Defence Regiment"
      ])
    ],"","hvo");

  R("war",1995,"VRS","VRS · Army of Republika Srpska","inf","army","Bosnian Serb forces · wartime corps",
    "The VRS fielded six corps. This selection shows named brigades and corps support regiments from the 1995 return. The June 1996 reorganisation changed their designations.",
    [["Vojska • Army of Republika Srpska, 1995","http://www.vojska.net/eng/armed-forces/bosnia-and-herzegovina/vrs/organization/1995/"]],[
      G("1st Krajina Corps · Banja Luka",[
        "armor|list|1|1st Armoured Brigade",
        "armor|list|2|2nd Armoured Brigade",
        "mech|list|43|43rd Brigade · Prijedor",
        "inf|list|2|2nd Posavina Brigade",
        "inf|list|5|5th Kozara Infantry Brigade"
      ],"inf","corps","1"),
      G("2nd Krajina Corps",[
        "art|reg|Art|Mixed Artillery Regiment",
        "aa|reg|AA|Light Air Defence Artillery Regiment",
        "pioneer|reg|E|Engineer Regiment"
      ],"inf","corps","2K"),
      G("East Bosnia Corps",[
        "art|reg|Art|Mixed Artillery Regiment",
        "aa|reg|AA|Light Air Defence Artillery Regiment",
        "pioneer|reg|E|Engineer Regiment"
      ],"inf","corps","EB"),
      G("Sarajevo-Romanija Corps",[
        "art|reg|Art|Mixed Artillery Regiment",
        "aa|reg|AA|Light Air Defence Artillery Regiment"
      ],"inf","corps","SR"),
      G("Drina Corps",[
        "inf|list|Zv|Zvornik Brigade",
        "inf|list|Br|Bratunac Brigade",
        "inf|list|Mi|Milići Brigade",
        "inf|list|Sk|Skelani Brigade",
        "art|reg|Art|Mixed Artillery Regiment"
      ],"inf","corps","Dr"),
      G("Herzegovina Corps",[
        "motor|list|10|10th Motorised Brigade",
        "motor|list|13|13th Motorised Brigade",
        "motor|list|472|472nd Motorised Brigade",
        "art|reg|Art|Mixed Artillery Regiment",
        "aa|reg|AA|Light Air Defence Artillery Regiment",
        "pioneer|reg|E|Engineer Regiment"
      ],"inf","corps","Hz")
    ],"","vrs");

  R("dayton",1996,"1","VRS · 1st Corps","inf","corps","Banja Luka · Army of Republika Srpska",
    "The June order established three corps during demobilisation. A December decision changed the plan to four corps. The entries below follow the June establishment and include reserve formations.",
    [["Goran Latinović • Reorganisation of the VRS, pp. 38–42","https://www.researchgate.net/publication/384187994_Reorganisation_of_the_Army_of_the_Republic_of_Srpska_1995-1996"]],[
      G("Armour and motorised formations",[
        "armor|list|101|101st Armoured Brigade",
        "motor|list|112|112th Motorised Brigade",
        "motor|list|116|116th Motorised Brigade",
        "motor|list|143|143rd Motorised Brigade"
      ]),
      G("Infantry",[
        "inf|list|102|102nd Infantry Brigade",
        "inf|list|105|105th Infantry Brigade",
        "inf|list|106|106th Infantry Brigade",
        "inf|list|107|107th Infantry Brigade",
        "inf|list|108|108th Infantry Brigade",
        "inf|list|109|109th Infantry Brigade",
        "inf|list|111|111th Infantry Brigade",
        "inf|list|113|113th Infantry Brigade",
        "inf|list|156|156th Infantry Brigade"
      ]),
      G("Artillery and engineers",[
        "art|reg|11|11th Mixed Artillery Regiment",
        "at|reg|11|11th Mixed Anti-Tank Artillery Regiment",
        "aa|reg|11|11th Light Air Defence Regiment",
        "pioneer|reg|11|11th Engineer Regiment",
        "pioneer|bn|11|11th Pontoon Battalion"
      ]),
      G("Headquarters troops",[
        "command|bn|11|11th Military Police Battalion",
        "signal|bn|11|11th Signals Battalion",
        "recon|list|11|11th Reconnaissance Detachment",
        "medical|bn|11|11th Medical Battalion",
        "train|bn|11|11th Transport Battalion"
      ])
    ],"5 June 1996","vrs");

  R("dayton",1996,"3","VRS · 3rd Corps","inf","corps","Bijeljina · Army of Republika Srpska",
    "The June order established three corps during demobilisation. A December decision changed the plan to four corps. The entries below follow the June establishment and include reserve formations.",
    [["Goran Latinović • Reorganisation of the VRS, pp. 38–42","https://www.researchgate.net/publication/384187994_Reorganisation_of_the_Army_of_the_Republic_of_Srpska_1995-1996"]],[
      G("Armour and motorised formations",[
        "armor|list|302|302nd Armoured Brigade",
        "motor|list|301|301st Motorised Brigade",
        "motor|list|303|303rd Motorised Brigade"
      ]),
      G("Infantry",[
        "inf|list|304|304th Infantry Brigade",
        "inf|list|305|305th Infantry Brigade",
        "inf|list|306|306th Infantry Brigade",
        "inf|list|307|307th Infantry Brigade",
        "inf|list|308|308th Infantry Brigade",
        "inf|list|309|309th Infantry Brigade",
        "inf|list|310|310th Infantry Brigade",
        "inf|list|311|311th Infantry Brigade",
        "inf|list|312|312th Infantry Brigade",
        "inf|list|313|313th Infantry Brigade",
        "inf|list|314|314th Infantry Brigade",
        "inf|list|327|327th Infantry Brigade"
      ]),
      G("Artillery and engineers",[
        "art|reg|33|33rd Mixed Artillery Regiment",
        "at|reg|33|33rd Mixed Anti-Tank Artillery Regiment",
        "aa|reg|33|33rd Light Air Defence Regiment",
        "pioneer|reg|33|33rd Engineer Regiment",
        "pioneer|bn|33|33rd Pontoon Battalion"
      ]),
      G("Headquarters troops",[
        "command|bn|33|33rd Military Police Battalion",
        "signal|bn|33|33rd Signals Battalion",
        "recon|list|33|33rd Reconnaissance Detachment",
        "medical|bn|33|33rd Medical Battalion",
        "train|bn|33|33rd Transport Battalion"
      ])
    ],"5 June 1996","vrs");

  R("dayton",1996,"7","VRS · 7th Corps","inf","corps","Bileća · Army of Republika Srpska",
    "The June order established three corps during demobilisation. A December decision changed the plan to four corps. The entries below follow the June establishment and include reserve formations.",
    [["Goran Latinović • Reorganisation of the VRS, pp. 38–42","https://www.researchgate.net/publication/384187994_Reorganisation_of_the_Army_of_the_Republic_of_Srpska_1995-1996"]],[
      G("Armour and motorised formations",[
        "armor|bn|74|74th Armoured Battalion|Sokolac",
        "armor|bn|77|77th Armoured Battalion|Trebinje",
        "motor|list|701|701st Motorised Brigade",
        "motor|list|705|705th Motorised Brigade",
        "motor|list|708|708th Motorised Brigade",
        "motor|list|712|712th Motorised Brigade"
      ]),
      G("Infantry",[
        "inf|list|709|709th Infantry Brigade",
        "inf|list|711|711th Infantry Brigade",
        "inf|list|715|715th Infantry Brigade",
        "inf|list|721|721st Infantry Brigade",
        "inf|list|714|714th Light Infantry Brigade",
        "inf|list|718|718th Light Infantry Brigade"
      ]),
      G("Artillery and engineers",[
        "art|reg|77|77th Mixed Artillery Regiment",
        "art|reg|78|78th Mixed Artillery Regiment",
        "at|reg|77|77th Mixed Anti-Tank Artillery Regiment",
        "aa|reg|77|77th Light Air Defence Regiment",
        "pioneer|reg|77|77th Engineer Regiment"
      ]),
      G("Headquarters troops",[
        "command|bn|77|77th Military Police Battalion",
        "signal|bn|77|77th Signals Battalion",
        "recon|list|77|77th Reconnaissance Detachment",
        "medical|bn|77|77th Medical Battalion",
        "train|bn|77|77th Transport Battalion"
      ])
    ],"5 June 1996","vrs");

  R("dayton",2000,"VF","Army of the Federation · corps","inf","army","Federation of Bosnia and Herzegovina",
    "The Federation’s Joint Command retained separate Bosniak and Croat formations. The Army of Republika Srpska operated under its own chain of command.",
    [["Vojska • Army of the Federation, 2000","http://www.vojska.net/eng/armed-forces/bosnia-and-herzegovina/army-of-federation/organization/2000/"]],[
      G("I Corps · Sarajevo",[
        "mech|list|7|7th Mechanised Brigade|Zenica",
        "motor|list|167|167th Motorised Brigade",
        "motor|list|401|401st Motorised Brigade",
        "motor|list|820|820th Motorised Brigade"
      ]),
      G("II Corps · Tuzla",[
        "inf|list|247|247th Brigade",
        "motor|list|281|281st Motorised Brigade · Nesib Malkić"
      ]),
      G("V Corps · Bihać",[
        "motor|list|501|501st Motorised Brigade"
      ]),
      G("I Guards Corps · Mostar",[
        "armor|list|1|1st Guards Armoured Brigade",
        "armor|list|2|2nd Guards Armoured Brigade",
        "motor|list|3|3rd Guards Motorised Brigade",
        "motor|list|4|4th Guards Motorised Brigade"
      ])
    ],"","federation");

  R("dayton",2000,"1","Federation · 1st Rapid Reaction Brigade","mech","brigade","Butile, Jajce and Kiseljak · Army of the Federation",
    "The brigade split its two combined arms battalions between Butile and Jajce. Kiseljak housed its artillery, engineers and air defence.",
    [["Vojska • Army of the Federation, 2000","http://www.vojska.net/eng/armed-forces/bosnia-and-herzegovina/army-of-federation/organization/2000/"]],[
      G("Butile",[
        "hq|co|HQ|Headquarters Company",
        "armor|bn|CA|Armoured Combined Arms Battalion",
        "inf|bn|R|Ranger Battalion",
        "train|bn|S|Support Battalion",
        "recon|co|Rec|Reconnaissance Company",
        "signal|co|Sig|Signals Company"
      ]),
      G("Jajce",[
        "mech|bn|CA|Combined Arms Battalion"
      ]),
      G("Kiseljak",[
        "art|bn|Art|Artillery Battalion",
        "pioneer|co|E|Engineer Company",
        "aa|co|AA|Air Defence Battery"
      ])
    ],"","federation");
})();
