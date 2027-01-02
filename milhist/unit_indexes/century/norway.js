"use strict";
(()=>{
  const {R,G}=window.Century;
  const rows=[
    ["swedish-union",1905,"H","Norwegian Army · mobilisation","command","army","Norway","Each of the five infantry brigades raised four corps. A corps grouped line, reserve and local defence battalions. The mounted diagrams show one levy.",["https://www.oslomilsamfund.no/artikler/foredrag-de-landmilitaere-forbredelsene-i-1905","https://www.forsvaret.no/om-forsvaret/organisasjon/haeren/haeren-400-ar/historien/haeren-i-unionstida/haeren-i-unionstida-opprustning-og-brudd"],[["Infantry brigades",["inf|list|1|1st Infantry Brigade|Fredrikshald","inf|list|2|2nd Infantry Brigade|Kristiania","inf|list|3|3rd Infantry Brigade|Kristiansand","inf|list|4|4th Infantry Brigade|Bergen","inf|list|5|5th Infantry Brigade|Trondheim"]],["Organisation of an infantry corps",["inf|bn|L|Line battalion","inf|bn|LV|Landvern battalion","inf|bn|LS|Landstorm battalion"]],["Cavalry corps",["cav|bn|A|Akershus Cavalry Corps|Kristiania||3","cav|bn|O|Oplandske Cavalry Corps|Hamar||3","cav|bn|T|Trondhjemske Cavalry Corps|Levanger||2"]]],"1905"],
    ["independence",1914,"1","1st Brigade","inf","brigade","South-eastern Norway","Infantry regiments in the brigade district after the 1911 reforms. The army mobilised to defend Norwegian neutrality.",["https://en.wikipedia.org/wiki/Norwegian_Army","https://no.wikipedia.org/wiki/1._divisjon_(Norge)"],[["Units",["inf|reg|1|1st Infantry Regiment","inf|reg|2|2nd Infantry Regiment","inf|reg|3|3rd Infantry Regiment"]]],"1914"],
    ["world-war-ii",1940,"1","1st Military District and Division","inf","division","Halden","This return gives the peacetime districts on the eve of the invasion. Mobilisation and field attachments changed the composition of the brigades.",[["L. Niehorster · WWII armed forces · no_army-01.html","https://www.niehorster.org/022_norway/no_army-01.html"]],[["1st Brigade",["inf|reg|1|1st Infantry Regiment|Fredrikstad","inf|reg|2|2nd Infantry Regiment|Oslo","inf|reg|3|3rd Infantry Regiment|Kongsberg"]],["Other district units",["cav|bn|1|1st Dragoon Regiment|Gardermoen","art|reg|1|1st Field Artillery Regiment|Ski","hq|list|F|Fossumstrøket Fortress","hq|list|S|Sarpsborg Fortress"]]],"8 April 1940"],
    ["world-war-ii",1940,"2","2nd Military District and Division","inf","division","Oslo","This return gives the peacetime districts on the eve of the invasion. Mobilisation and field attachments changed the composition of the brigades.",[["L. Niehorster · WWII armed forces · no_army-02.html","https://www.niehorster.org/022_norway/no_army-02.html"]],[["2nd Brigade",["inf|reg|4|4th Infantry Regiment|Trandum","inf|reg|5|5th Infantry Regiment|Elverum","inf|reg|6|6th Infantry Regiment|Hønefoss"]],["Other district units",["cav|bn|2|2nd Dragoon Regiment|Hamar","art|reg|2|2nd Field Artillery Regiment|Gardermoen","guards|bn|G|Royal Guards|Oslo","hq|list|K|Kongsvinger Fortress"]]],"8 April 1940"],
    ["world-war-ii",1940,"3","3rd Military District and Division","inf","division","Kristiansand","This return gives the peacetime districts on the eve of the invasion. Mobilisation and field attachments changed the composition of the brigades.",[["L. Niehorster · WWII armed forces · no_army-03.html","https://www.niehorster.org/022_norway/no_army-03.html"]],[["3rd Brigade",["inf|reg|7|7th Infantry Regiment|Kristiansand","inf|reg|8|8th Infantry Regiment|Stavanger"]],["Other district units",["art|bn|1|1st Mountain Artillery Battalion|Evje"]]],"8 April 1940"],
    ["world-war-ii",1940,"4","4th Military District and Division","inf","division","Bergen","This return gives the peacetime districts on the eve of the invasion. Mobilisation and field attachments changed the composition of the brigades.",[["L. Niehorster · WWII armed forces · no_army-04.html","https://www.niehorster.org/022_norway/no_army-04.html"]],[["4th Brigade",["inf|reg|9|9th Infantry Regiment|Bergen","inf|reg|10|10th Infantry Regiment|Voss"]],["Other district units",["art|bn|2|2nd Mountain Artillery Battalion|Voss","pioneer|co|E|Engineer Company|Bergen"]]],"8 April 1940"],
    ["world-war-ii",1940,"5","5th Military District and Division","inf","division","Trondheim","This return gives the peacetime districts on the eve of the invasion. Mobilisation and field attachments changed the composition of the brigades.",[["L. Niehorster · WWII armed forces · no_army-05.html","https://www.niehorster.org/022_norway/no_army-05.html"]],[["5th Brigade",["inf|reg|11|11th Infantry Regiment|Åndalsnes","inf|reg|12|12th Infantry Regiment|Trondheim","inf|reg|13|13th Infantry Regiment|Steinkjer"]],["Other district units",["cav|bn|3|3rd Dragoon Regiment|Stjørdal","art|reg|3|3rd Field Artillery Regiment|Trondheim","pioneer|bn|I|I Engineer Battalion"]]],"8 April 1940"],
    ["world-war-ii",1940,"6","6th Military District and Division","inf","division","Harstad","This return gives the peacetime districts on the eve of the invasion. Mobilisation and field attachments changed the composition of the brigades.",[["L. Niehorster · WWII armed forces · no_army-06.html","https://www.niehorster.org/022_norway/no_army-06.html"]],[["6th Brigade",["inf|reg|14|14th Infantry Regiment|Mosjøen","inf|reg|15|15th Infantry Regiment|Elvegårdsmoen","inf|reg|16|16th Infantry Regiment|Tromsø/Bardufoss"]],["Other district units",["inf|bn|A|Alta Battalion","art|bn|3|3rd Mountain Artillery Battalion|Bardufoss","pioneer|bn|II|II Engineer Battalion"]]],"8 April 1940"],
    ["cold-war",1953,"N","Brigade North","inf","brigade","Troms","The army raised a standing brigade in the north following the withdrawal of its occupation force from Germany. The supporting elements illustrate the early brigade.",["https://www.forsvaret.no/om-forsvaret/organisasjon/haeren/haeren-400-ar/historien/haeren-etter-1905/haeren-etter-1905-etterkrigstid-og-gjenoppbygging","https://no.wikipedia.org/wiki/Brigaden_i_Nord-Norge"],[["Units",["inf|bn|I|Infantry battalion, Setermoen","inf|bn|II|Infantry battalion, Skjold","pioneer|co|E|Engineer company","train|co|T|Transport company","signal|co|S|Signals company","medical|co|M|Medical company"]]],"1953"],
    ["cold-war",1989,"N","Brigade North","mech","brigade","Type 90 mechanised brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","armor|bn|P|Armoured battalion|Leopard 1","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"S","Brigade South · 4th Brigade","mech","brigade","Type 90 mechanised brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","armor|bn|P|Armoured battalion|M48","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"12","12th Brigade","mech","brigade","Type 90 mechanised brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","armor|bn|P|Armoured battalion|Leopard 1","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"1","1st Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"3","3rd Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"5","5th Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"7","7th Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"8","8th Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"13","13th Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"14","14th Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"15","15th Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["cold-war",1989,"V","Vestlandet Brigade","inf","brigade","Type 78 infantry brigade","The diagram uses the brigade type in the late Cold War mobilisation tables. Battalion numbers indicate positions. Brigade North maintained a standing force. The others relied on reservists.",[["Norwegian Army · brigade tables, local modcwnorwegian.ppt","https://www.fireandfury.com/orbats/modcwnorwegian.pdf"]],[["Mobilisation establishment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion","art|bn|FA|Field artillery battalion","pioneer|co|E|Engineer company","recon|co|R|Reconnaissance company"]]],"1989"],
    ["modern",1999,"TMBN","Telemark Battalion","inf","bn","Kosovo · KFOR","The battalion deployed to Kosovo in 1999. The company layout is a model of the infantry component. Letters are illustrative.",["https://en.wikipedia.org/wiki/Telemark_Battalion"],[["Units",["hq|co|HQ|Headquarters element","inf|co|A|Infantry company A","inf|co|B|Infantry company B","inf|co|C|Infantry company C"]]],"1999"],
  ];
  for(const [period,y,code,title,kind,level,station,note,sources,groups,date] of rows){
    R(period,y,code,title,kind,level,station,note,sources,groups.map(g=>G(...g)),date);
  }

  R("world-war-ii",1945,"RP","Reserve Police · return from Sweden","inf","list","Sweden and Norway",
    "Eight of twelve planned battalions were ready for the return. The larger police force in Sweden also included personnel outside these battalions.",
    [["Norwegian reserve police training and organisation · p. 177","https://www.diva-portal.org/smash/get/diva2%3A1339763/FULLTEXT01.pdf#page=177"]],[
      G("Reserve police",[
        "inf|bn|RP|Reserve police battalion|Illustrative organisation of one of eight",
        "command|list|HQ|Group and brigade headquarters|Introduced in December 1944"
      ],"inf")
    ],"May 1945");
  const mountedCompanies1937=()=>[
    {kind:"cav",short:"1",title:"Cavalry Squadron 1"},
    {kind:"cav",short:"2",title:"Cavalry Squadron 2"},
    {kind:"cav",short:"3",title:"Cavalry Squadron 3"},
    {kind:"mg",short:"MG",title:"Machine Gun Company"}
  ];
  R("independence",1937,"1","Division 1 · peacetime organisation","inf","division","Halden",
    "The line regiments each had three active battalions and a fourth Landwehr battalion. The internal numbers show the sequence in the chart. The cyclist squadron served with the cavalry.",
    [["League of Nations · Armaments Year-Book 1937 · Norway","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=640"]],[
      G("Infantry",[
        "inf|reg|1|Infantry regiment 1|Three line battalions and one Landwehr battalion|4",
        "inf|reg|2|Infantry regiment 2|Three line battalions and one Landwehr battalion|4",
        "inf|reg|3|Infantry regiment 3|Three line battalions and one Landwehr battalion|4"
      ],"inf"),
      G("Other formations",[
        {kind:"cav",level:"reg",short:"C",title:"Dragoon regiment",bns:0,subunits:mountedCompanies1937()},
        "inf|co|Cy|Cyclist squadron",
        "art|reg|A|Field artillery regiment",
        "support|list|F|Fossumstrøket fortifications"
      ],"support")
    ]);
  R("independence",1937,"2","Division 2 · peacetime organisation","inf","division","Oslo",
    "The line regiments each had three active battalions and a fourth Landwehr battalion. The internal numbers show the sequence in the chart. The cyclist squadron served with the cavalry.",
    [["League of Nations · Armaments Year-Book 1937 · Norway","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=640"]],[
      G("Infantry",[
        "inf|reg|1|Infantry regiment 1|Three line battalions and one Landwehr battalion|4",
        "inf|reg|2|Infantry regiment 2|Three line battalions and one Landwehr battalion|4",
        "inf|reg|3|Infantry regiment 3|Three line battalions and one Landwehr battalion|4"
      ],"inf"),
      G("Other formations",[
        "guards|bn|G|Royal Guard||0|4",
        {kind:"cav",level:"reg",short:"C",title:"Dragoon regiment",bns:0,subunits:mountedCompanies1937()},
        "inf|co|Cy|Cyclist squadron",
        "art|reg|A|Field artillery regiment",
        "support|list|F|Kongsvinger fortifications"
      ],"support")
    ]);
  R("independence",1937,"3","Division 3 · peacetime organisation","inf","division","Kristiansand",
    "The line regiments each had three active battalions and a fourth Landwehr battalion. The internal numbers show the sequence in the chart. The mountain gunners served three batteries of 75 mm howitzers.",
    [["League of Nations · Armaments Year-Book 1937 · Norway","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=640"]],[
      G("Infantry",[
        "inf|reg|1|Infantry regiment 1|Three line battalions and one Landwehr battalion|4",
        "inf|reg|2|Infantry regiment 2|Three line battalions and one Landwehr battalion|4"
      ],"inf"),
      G("Other formations",[
        "inf|co|Cy|Cyclist company|Attached to an infantry regiment",
        "art|bn|A|Mountain artillery battalion||0|3"
      ],"support")
    ]);
  R("independence",1937,"4","Division 4 · peacetime organisation","inf","division","Bergen",
    "The line regiments each had three active battalions and a fourth Landwehr battalion. The internal numbers show the sequence in the chart. The mountain gunners served three batteries of 75 mm howitzers.",
    [["League of Nations · Armaments Year-Book 1937 · Norway","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=640"]],[
      G("Infantry",[
        "inf|reg|1|Infantry regiment 1|Three line battalions and one Landwehr battalion|4",
        "inf|reg|2|Infantry regiment 2|Three line battalions and one Landwehr battalion|4"
      ],"inf"),
      G("Other formations",[
        "inf|co|Cy|Cyclist company|Attached to an infantry regiment",
        "art|bn|A|Mountain artillery battalion||0|3"
      ],"support")
    ]);
  R("independence",1937,"5","Division 5 · peacetime organisation","inf","division","Trondheim",
    "The line regiments each had three active battalions and a fourth Landwehr battalion. The internal numbers show the sequence in the chart. The cyclist squadron served with the cavalry.",
    [["League of Nations · Armaments Year-Book 1937 · Norway","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=640"]],[
      G("Infantry",[
        "inf|reg|1|Infantry regiment 1|Three line battalions and one Landwehr battalion|4",
        "inf|reg|2|Infantry regiment 2|Three line battalions and one Landwehr battalion|4",
        "inf|reg|3|Infantry regiment 3|Three line battalions and one Landwehr battalion|4"
      ],"inf"),
      G("Other formations",[
        {kind:"cav",level:"reg",short:"C",title:"Dragoon regiment",bns:0,subunits:mountedCompanies1937()},
        "inf|co|Cy|Cyclist squadron",
        "art|reg|A|Field artillery regiment",
        "pioneer|bn|E|Engineer battalion",
        "air|list|S|Air section",
        "support|list|F|Stjørdal and Verdal fortifications"
      ],"support")
    ]);
  R("independence",1937,"6","Division 6 · peacetime organisation","inf","division","Harstad",
    "The line regiments each had three active battalions and a fourth Landwehr battalion. The internal numbers show the sequence in the chart. One independent battalion also included a garrison company.",
    [["League of Nations · Armaments Year-Book 1937 · Norway","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=640"]],[
      G("Infantry",[
        "inf|reg|1|Infantry regiment 1|Three line battalions and one Landwehr battalion|4",
        "inf|reg|2|Infantry regiment 2|Three line battalions and one Landwehr battalion|4",
        "inf|reg|3|Infantry regiment 3|Three line battalions and one Landwehr battalion|4"
      ],"inf"),
      G("Other formations",[
        "inf|bn|I|Independent battalion I",
        "inf|bn|II|Independent battalion II",
        "art|bn|A|Mountain artillery battalion||0|3",
        "pioneer|bn|E|Engineer battalion"
      ],"support")
    ]);
  R("modern",1996,"UNI","UNIFIL · UN Interim Force in Lebanon","command","list","Southern Lebanon",
    "The UN listed 4,483 troops across nine contributing countries. Poland had assumed the Norwegian maintenance role in May.",
    [["UN Security Council · S/1996/575, force composition","https://digitallibrary.un.org/record/218489/files/S_1996_575-EN.pdf#page=7"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["Troops",615,"soldier",5]],note:"615 personnel in the national return."}
      ],"command")
    ],"July 1996");
  R("modern",2000,"UNT","UNTAET · UN Transitional Administration in East Timor","command","list","East Timor",
    "The return counts all military personnel including observers. The national figure does not specify their distribution among units.",
    [["UN Security Council · S/2000/738, paragraph 55","https://digitallibrary.un.org/record/419525/files/S_2000_738-EN.pdf#page=8"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["All military personnel",6,"soldier",1]],note:"6 personnel in the national return."}
      ],"command")
    ],"July 2000");

  R("swedish-union",1902,"FA","Fortress Artillery","art","corps","Border and coast defences",
    "In 1902 Norway combined the border forts and the Coastal Artillery into a single arm. The coastal stations include the mine defences at Fredrikstad and Fredrikshald.",
    [["Store norske leksikon · Norway’s defences from 1880 to 1905","https://snl.no/Norges_forsvar_fra_1880_til_1905"]],[
      G("Coastal defences",[
        "art|list|O|Oscarsborg Fortress",
        "art|list|T|Tønsbergfjord fortifications",
        "art|list|OT|Odderøya and Topdalsfjord fortifications",
        "art|list|B|Bergen fortifications",
        "art|list|A|Agdenes fortifications",
        "art|list|V|Vardøhus Fortress",
        "pioneer|list|F|Fredrikstad and Fredrikshald mine defences"
      ],"art"),
      G("Inland defences",[
        "art|list|G|Border fortifications"
      ],"art")
    ]);
})();
