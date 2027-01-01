"use strict";
(() => {
  const tessin="https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Schriften_Formationsgeschichte_Wehrmacht.pdf#page=";
  const reich="https://www.lexikon-der-wehrmacht.de/Wehrmachtbis39/Reichwehr1932-R.htm";
  const districts=["I","II","III","IV","V","VI","VII"];
  // Regiment headquarters, then the three field battalions and the training battalion.
  // The station list is the baseline at the end of 1932, before the expansion.
  const stations=[
    ["Königsberg","Königsberg","Insterburg","Gumbinnen","Königsberg"],
    ["Allenstein","Ortelsburg","Allenstein","Lötzen","Rastenburg"],
    ["Deutsch Eylau","Marienburg","Deutsch Eylau","Osterode","Marienwerder"],
    ["Kolberg","Stargard","Kolberg","Deutsch Krone","Neustettin"],
    ["Stettin","Stettin","Neuruppin","Rostock","Greifswald"],
    ["Lübeck","Schwerin","Lübeck","Flensburg","Ratzeburg"],
    ["Schweidnitz","Oppeln","Hirschberg","Breslau","Schweidnitz"],
    ["Frankfurt an der Oder","Frankfurt an der Oder","Glogau","Görlitz","Liegnitz"],
    ["Potsdam","Potsdam","Potsdam","Spandau","Lübben"],
    ["Dresden","Dresden","Bautzen","Dresden","Löbau"],
    ["Leipzig","Freiberg","Leipzig","Leipzig","Döbeln"],
    ["Halberstadt","Dessau","Quedlinburg","Magdeburg","Halberstadt"],
    ["Ludwigsburg","Stuttgart","Ludwigsburg","Ulm","Schwäbisch Gmünd"],
    ["Konstanz","Meiningen","Tübingen","Konstanz","Donaueschingen"],
    ["Kassel","Gießen","Eisenach","Kassel","Marburg"],
    ["Oldenburg","Bremen","Hannover","Oldenburg","Osnabrück"],
    ["Braunschweig","Braunschweig","Göttingen","Goslar","Celle"],
    ["Paderborn","Paderborn","Münster","Bückeburg","Detmold"],
    ["München","München","Augsburg","Kempten and Lindau","Landshut"],
    ["Regensburg","Regensburg","Ingolstadt","Passau","Amberg"],
    ["Nürnberg","Würzburg","Nürnberg","Bayreuth","Erlangen"]
  ];
  const division=(n,town,commander,pioneer,signal,motor,horse,artStations,note)=>{
    const reg=[3*n-2,3*n-1,3*n];
    const region=i=>i<=5||i>=7&&i<=9?"Prussian":i===10||i===11?"Saxon":i===13?"Württemberg":i===14?"Baden":i>=19?"Bavarian":"";
    return {n,id:n+"id",type:"inf",date:"1 October 1933",german:n+". Division · Wehrkreis "+districts[n-1],
      title:["1st","2nd","3rd","4th","5th","6th","7th"][n-1]+" Division",badge:"",code:"RW",
      commander,higher:town+" · Group Command "+(n<=4?"1 · Berlin":"2 · Kassel"),
      reg,battalions:[3,3,3],trainingBns:[1,1,1],regStations:reg.map(i=>stations[i-1]),
      regLabels:Object.fromEntries(reg.map(i=>[i,[region(i),"Infantry Regiment",i].filter(Boolean).join(" ")])),
      art:n,artStations,artBattalionNames:["I","II","III"].map(k=>k+"/"+n),batteries:3,gunBatteries:[3,3,3],
      pioneer:n,signal:n,transport:[n],horseTransport:[n],medical:n,places:{pioneer,signal,motor,horse,medical:town},
      note,source:reich,source2:tessin+38,source3:tessin+51,
      source4:"https://de.wikipedia.org/wiki/"+n+"._Division_(Reichswehr)"};
  };
  const old=[
    division(1,"Königsberg","Walther von Brauchitsch","Königsberg","Königsberg","Königsberg","Königsberg",
      ["Königsberg","Insterburg","Königsberg","Allenstein"],
      "Infantry headquarters was at Allenstein. The transport branch also provided personnel for survey, sound ranging and artillery work."),
    division(2,"Stettin","Fedor von Bock","Stettin","Stettin","Stettin","Rendsburg",
      ["Schwerin","Stettin","Güstrow","Itzehoe"],
      "Infantry Regiment 6 drew its battalions from Mecklenburg, the Hanseatic cities and Prussia. The regiment’s mortar company was at Schwerin."),
    division(3,"Berlin","Werner von Fritsch","Küstrin","Potsdam","Berlin-Lankwitz","Berlin-Lankwitz",
      ["Frankfurt an der Oder","Schweidnitz","Frankfurt an der Oder","Jüterbog"],
      "The artillery school directed III/3 at Jüterbog. Horse artillery battalions IV/3 and V/3 appear with the cavalry. Infantry regiments rotated companies through Berlin for guard duty."),
    division(4,"Dresden","Wilhelm List","Magdeburg","Dresden","Dresden","Dresden",
      ["Dresden","Halberstadt","Bautzen","Dresden"],
      "The Dresden division included the two Saxon infantry regiments. The transport battalion’s headquarters served in Berlin. Its mountain company served with the 7th Division."),
    division(5,"Stuttgart","Curt Liebmann","Ulm","Stuttgart-Bad Cannstatt","Stuttgart-Bad Cannstatt","Ludwigsburg",
      ["Ulm","Fulda","Ulm","Ludwigsburg"],
      "The three infantry regiments had headquarters at Ludwigsburg, Konstanz and Kassel. I/14 at Meiningen later helped form a motorized regiment."),
    division(6,"Münster","Wolfgang Fleck","Minden","Hannover","Hannover","Hannover",
      ["Minden","Münster","Minden","Hannover"],
      "The motor battalion trained motorcycle and reconnaissance troops. Horse artillery battalion IV/6 at Verden appears with the cavalry."),
    division(7,"München","Wilhelm Adam","München","München","München","München",
      ["Nürnberg","Würzburg","Landsberg am Lech","Nürnberg"],
      "III/19 at Kempten and Lindau was the Reichswehr’s mountain infantry battalion. The 4th and 6th batteries had mountain equipment. Mountain transport came from the 4th Division.")
  ];

  // October 1934. Each tuple records the garrison name, contributing 1933
  // regiment, training battalion count and the confidential regiment number.
  const field=(n,town,german,commander,units,art,pioneer,signal,detail="")=>{
    const reg=units.map(([name])=>"Infantry Regiment "+name);
    const fifth=[1,4,5,12,13,16,17].includes(n);
    const numbers=fifth?["I","II","III","IV","V"]:["I","II","III","IV"];
    return {n,id:n+"id",type:"inf",title:"Division "+town,german,date:"1 October 1934",commander,
      badge:"",code:"Inf.",short:town.slice(0,3)+".",alias:n+". Infanterie-Division "+units.map(u=>"Regiment "+u[3]).join(" "),
      higher:"Headquarters · "+town,reg,origins:units.map(u=>u[1]),regNumbers:units.map(u=>u[3]),
      trainingBns:units.map(u=>u[2]),battalions:units.map(([name])=>["Rostock","Heilbronn"].includes(name)?2:3),
      noRegHQ:n===12?[reg[1]]:[],battalionNames:n===12?[null,["II","III"]]:[],
      art:"Artillery Regiment "+art,artBattalionNames:numbers,gunBatteries:numbers.map(()=>2),
      batteries:3,heavyCount:fifth?2:1,pioneer:"Pioneer Battalion "+pioneer,
      signal:signal?"Signals Battalion "+signal:false,
      note:"The headquarters used the cover name "+german+". In October 1935 it took the open designation "+n+". Infanterie-Division."+(detail?" "+detail:""),
      source:"https://www.lexikon-der-wehrmacht.de/Gliederungen/Infanteriedivisionen/"+n+"ID-R.htm",
      source2:tessin+31,source3:tessin+39,source4:tessin+52,source5:tessin+73};
  };
  const expanded=[
    field(1,"Königsberg","Artillerieführer I","Georg von Küchler",[["Königsberg",1,1,1],["Gumbinnen",1,1,22]],"Königsberg","Königsberg A","Königsberg",
      "The two training battalions later supplied the nucleus of Infantry Regiment 43."),
    field(2,"Stettin","Artillerieführer II","Hubert Gercke",[["Kolberg",4,0,4],["Stettin",5,0,5],["Stargard",4,0,25]],"Stettin","Stettin A","Stettin"),
    field(3,"Frankfurt an der Oder","Kommandant von Frankfurt/Oder","Curt Haase",[["Frankfurt an der Oder",8,1,8],["Crossen",9,1,29]],"Frankfurt an der Oder","Küstrin","Potsdam A"),
    field(4,"Dresden","Artillerieführer IV","Erich Raschick",[["Dresden",10,1,10],["Plauen",10,1,31]],"Dresden","Magdeburg","Dresden"),
    field(5,"Ulm","Kommandant von Ulm","Eugen Hahn",[["Konstanz",14,1,14],["Tübingen",14,1,35]],"Ulm","Ulm A","Cannstatt"),
    field(6,"Bielefeld","Infanterieführer VI","Konrad von Goßler",[["Oldenburg",16,1,16],["Osnabrück",16,1,37]],"Minden","Minden","Hannover"),
    field(7,"München","Artillerieführer VII","Franz Halder",[["München",19,2,19],["Augsburg",19,0,40]],"München","München","München A"),
    field(8,"Oppeln","Artillerieführer III","Heinrich Höring",[["Schweidnitz",7,1,7],["Breslau",7,1,49]],"Schweidnitz","Neiße"),
    field(9,"Gießen","Infanterieführer V","",[["Kassel",15,1,15],["Gießen",15,1,36]],"Fulda","Hann. Münden","Hofgeismar"),
    field(10,"Regensburg","Kommandant von Regensburg","Alfred Wäger",[["Regensburg",20,2,20],["Amberg",20,0,41]],"Amberg","Ingolstadt A"),
    field(11,"Allenstein","Infanterieführer I","Günther von Niebelschütz",[["Allenstein",2,1,2],["Rastenburg",2,1,23]],"Allenstein","Lyck","Allenstein"),
    field(12,"Schwerin","Infanterieführer II","",[["Lübeck",6,1,6],["Rostock",5,0,27],["Döberitz",null,0,48]],"Schwerin","Stettin B","Pasewalk",
      "Rostock consisted of II and III Battalions without a regimental staff. Döberitz was an additional regiment."),
    field(13,"Magdeburg","Infanterieführer IV","Paul Otto",[["Potsdam",9,0,9],["Halberstadt",12,1,12]],"Halberstadt","Riesa A",false,
      "The Magdeburg signals battalion formed from Potsdam A during the winter of 1934–35."),
    field(14,"Leipzig","Kommandant von Leipzig","Erich Friderici",[["Leipzig",11,1,11],["Königsbrück",11,1,53]],"Naumburg","Riesa B","Königsbrück"),
    field(15,"Würzburg","Artillerieführer V","Fritz Brandt",[["Ludwigsburg",13,1,13],["Heilbronn",13,1,34]],"Ludwigsburg","Ulm B",false,
      "Heilbronn had two field battalions. The artillery follows Tessin’s station table, which also lists II and III Battalions at Ludwigsburg."),
    field(16,"Münster","Kommandant von Münster","Gerhard Glokke",[["Paderborn",18,1,18],["Münster",18,1,39]],"Münster","Höxter","Münster"),
    field(17,"Nürnberg","Infanterieführer VII","Eugen Ritter von Schobert",[["Nürnberg",21,2,21],["Bayreuth",21,0,42]],"Nürnberg","Ingolstadt B","München B"),
    field(18,"Liegnitz","Infanterieführer III","Hermann Hoth",[["Görlitz",8,1,30],["Glogau",12,1,54]],"Glogau","Glogau","Liegnitz"),
    field(19,"Hannover","Artillerieführer VI","Wilhelm Ulex",[["Braunschweig",17,1,17],["Göttingen",17,1,38]],"Hannover","Holzminden"),
    field(20,"Hamburg","Reichswehrdienststelle Hamburg","Maximilian Schwandner",[["Flensburg",6,0,26],["Neumünster",6,0,46]],"Rendsburg","Sperenberg"),
    field(21,"Elbing","Kommandant von Elbing","Albert Wodrig",[["Deutsch Eylau",3,1,3],["Marienburg",3,1,24]],"Elbing","Königsberg B",false,
      "Marienburg carried the internal number 24 before taking the number 45.")
  ];
  expanded[14].source6=tessin+162;
  expanded[16].source6=tessin+160;
  expanded[18].source6="https://de.wikipedia.org/wiki/Wilhelm_Ulex";
  window.DEReichswehr={1933:old,1934:expanded};
})();
