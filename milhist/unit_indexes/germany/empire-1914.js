"use strict";
// First mobilization. August command assignments follow the field-army return,
// checked against the corresponding German corps rosters and AEF unit histories.
// Page references point to the start of each entry, not a divisional strength report.
window.Empire1914 = (() => {
  const rows=[];
  const naf="https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/914GHBC.pdf#page=";
  const aef="https://www.gutenberg.org/cache/epub/55620/pg55620-images.html#Page_";
  const ruhmeshalle="https://denstorekrig1914-1918.dk/wp-content/uploads/2021/05/Ruhmeshalle_unsere_alten_Armee_5_Aufl_Bd-1_s_342-497s.pdf#page=";
  const mobilizationPages=[
    "gers bers 1gd 1id","1bav 1gres 1res 1bres 1lw 2gd 2id 2bav 2gres",
    "2lw 3gd 3id 3bav 3res 3lw","4id 4bav 4lw 4ers 5id 5bav 5res 5bres",
    "6id 6bav 6res 7id 7res 8id","8ers 9id 9res 10id 10res 10ers",
    "11id 11res 12id 12res 13id 13res","14id 14res 15id 15res 16id 16res",
    "17id 17res 18id 18res 19id 19res 19ers 20id","21id 21res 22id 22res 23id 23res 24id 24res",
    "25id 25res 26id 26res 27id 28id 28res 29id 30id 30res","31id 32id 33id 33res 34id 35id 35res 36id 36res 37id","38id 39id 40id 41id 42id"
  ].map(s=>s.split(" "));
  const pm="https://prussianmachine.com/army/OB";
  const armyNames=["","First Army","Second Army","Third Army","Fourth Army","Fifth Army","Sixth Army","Seventh Army","Eighth Army","Army of the North"];
  const ordinal=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const word=(n,type)=>n?ordinal(n)+" "+type:type;
  const unit=(title,kind,short,opts={})=>({title,kind,short:String(short||""),...opts});
  const co=(title,kind,short)=>unit(title,kind,short,{level:"co",companies:1});
  const bn=(title,kind,short,companies=4)=>unit(title,kind,short,{bns:1,level:"bn",companies,mg:false});
  const group=(title,kind,units,short="")=>({title,kind,units,short:String(short)});
  const support=units=>group("Divisional troops","support",units);
  function add(id,title,short,kind,state,army,corps,groups,page,history,meta={}){
    const sources=[["George Nafziger · German field armies, 17 August 1914 · p. "+page,naf+page]];
    const p=meta.level==="brigade"||id==="gcd"?24:["8cd","9cd"].includes(id)?26:kind==="cavalry"?25:3+mobilizationPages.findIndex(ids=>ids.includes(id));
    if(p>=3)sources.push(["Ruhmeshalle unserer alten Armee · Mobilization roster · p. "+(339+p),ruhmeshalle+p]);
    const field=armyNames[army];
    if(kind==="cavalry"&&id!=="1cd")sources.push(["The Prussian Machine · Higher Cavalry Commands",pm+"x.htm"]);
    else if(field)sources.push(["The Prussian Machine · "+field,pm+(army===9?"nord":"abcdefgh"[army-1])+".htm"]);
    if(history)sources.push(["U.S. Army · Histories of 251 German Divisions · p. "+history,aef+history]);
    rows.push({year:1914,id,title,short:String(short),kind,state,army:field||army,corps,date:"August 1914",groups,sources,...meta});
  }

  const jaeger=(n,prefix="",mg=true)=>unit(word(n,prefix+"Jäger Battalion"),"jaeger",n||"G",{level:"bn",bns:1,mg});
  const artillery=(n,prefix="",bns=2)=>unit(word(n,prefix+"Field Artillery Regiment"),"art",n,{bns,companies:3});
  const pioneer=(c,p,prefix="",branch="")=>co(word(c,prefix+"Company")+", "+word(p,branch+"Pioneer Battalion"),"pioneer",c);
  const bridge=name=>unit(name+" Bridging Train","train","Br");
  const machineGun=(n,prefix="")=>co(word(n,prefix+"Machine Gun Detachment"),"mg",n);
  const horseTypes={D:"Dragoon",H:"Hussar",U:"Uhlan",K:"Cuirassier",J:"Jäger zu Pferde",L:"Bavarian Chevauleger",S:"Bavarian Heavy Cavalry",C:"Cavalry"};
  function horse(key,companies=4,prefix=""){
    const m=key.match(/^([DHUKJLSC])(\d+)$/);
    if(!m)return unit(key+" Regiment","cav",key.match(/\d+/)?.[0]||"K",{companies});
    const n=+m[2];
    return unit(word(n,prefix+horseTypes[m[1]]+" Regiment"),"cav",n,{companies});
  }

  // Infantry entries use brigade number followed by its regiments. A negative
  // brigade or regiment number marks a regular unit in a reserve formation.
  // Suffixes distinguish Grenadiers (g), Fusiliers (f), units lacking an MG
  // company (-) and units carrying two MG companies (+).
  function infantry(key,prefix){
    if(typeof key==="object")return key;
    const n=Math.abs(parseInt(key,10)),text=String(key);
    if(text.startsWith("-"))prefix=prefix.replace("Reserve ","");
    const branch=text.includes("g")?"Grenadier":text.includes("f")?"Fusilier":"Infantry";
    const opts=text.endsWith("-")?{mg:false}:text.endsWith("+")?{mg:2}:{};
    return unit(word(n,prefix+branch+" Regiment"),"inf",n,opts);
  }
  const named=(name,short,opts)=>unit(name+" Regiment","inf",short,opts);

  // ID, army, corps, mobilization station, brigades, artillery regiments,
  // divisional cavalry, pioneer battalion, companies, medical units, sources.
  function line(id,army,corps,station,brigades,art,cav,p,engineers,medical,page,history,opts={}){
    const n=parseInt(id,10),reserve=id.endsWith("res"),guard=/g(d|res)$/.test(id),bav=/b(av|res)$/.test(id);
    const state=bav?"Bavaria":[23,24,32,40].includes(n)?"Saxony":[26,27].includes(n)?"Württemberg":
      [28,29].includes(n)?"Baden":n===25?"Hesse":"Prussia";
    const kind=reserve?"reserve":guard?"guard":bav?"bavarian":"active";
    const local=bav?"Bavarian ":guard?"Guard ":"";
    const prefix=local+(reserve?"Reserve ":"");
    const title=word(n,prefix+(guard||reserve?"":"Infantry ")+"Division");
    const german=n+". "+(bav?"Bayerische ":"")+(guard?"Garde-":"")+(reserve?"Reserve-":"")+(reserve||guard?"":"Infanterie-")+"Division";
    const groups=brigades.map(([b,...reg])=>{
      const bprefix=b<0?local:opts.reserveBrigade===b?"Bavarian Reserve ":guard&&reserve&&b!==1?"Reserve ":prefix;
      return group(word(Math.abs(b),bprefix+"Infantry Brigade"),"inf",reg.map(r=>infantry(r,bprefix)),Math.abs(b));
    });
    const artPrefix=id==="2gres"?"Reserve ":prefix;
    // These entries explicitly identify the second battalion as howitzers.
    const mixedRegiment={"1gd":3,"2gd":2,"14id":43,"17id":60,"19id":62,
      "20id":46,"23id":48,"32id":64,"6bav":8}[id];
    groups.push(group(reserve&&art.length===1?"Field artillery":word(id==="1gres"?0:n,prefix+"Field Artillery Brigade"),
      "art",art.map(r=>{
        const regiment=artillery(r,artPrefix,opts.artBns||2);
        if(mixedRegiment||["5res","6res"].includes(id))regiment.guns=4;
        if(r===mixedRegiment){
          regiment.howitzerBn=2;
          regiment.note="I Battalion · 77 mm field guns, II Battalion · 105 mm howitzers";
        }
        return regiment;
      }),art.length===1?"":n));
    const mount=horse(cav,opts.squadrons||(reserve?3:4),reserve?artPrefix:"");
    if(opts.squadrons&&opts.squadrons<4)mount.title+=" · "+opts.squadrons+" squadrons";
    const troops=[mount];
    for(const c of engineers)troops.push(pioneer(Math.abs(c),p,c<0?"Reserve ":"",bav?"Bavarian ":!p?"Guard ":""));
    troops.push(bridge(word(n,prefix+"Divisional")));
    for(const c of medical)troops.push(co(word(c,prefix+"Medical Company"),"medical",c));
    groups.push(support(troops));
    add(id,title,n,kind,state,army,corps?corps+" Corps":"",groups,page,history,{station,german,note:opts.note||""});
  }
  const split={squadrons:3};
  const rj=n=>jaeger(n,"Reserve ",false);
  const bj=n=>jaeger(n,"Bavarian ");
  const brj=n=>jaeger(n,"Bavarian Reserve ",false);
  const foot=n=>named(word(n,"Foot Guards"),n);
  const ggren=n=>named(word(n,"Guard Grenadier"),n);

  // First Army
  line("3id",1,"II","Stettin",[[5,"2g","9g"],[6,"34f",42]],[2,38],"3rd Mounted Grenadier",2,[1],[1,3],6,76);
  line("4id",1,"II","Bromberg",[[7,14,149],[8,49,140]],[17,53],"D12",2,[2,3],[2],6,92);
  line("5id",1,"III","Frankfurt an der Oder",[[9,named("8th Leib Grenadier",8),48],[10,"12g",52,jaeger(3)]],[18,54],"H3",3,[1],[1,3],6,108,split);
  line("6id",1,"III","Brandenburg an der Havel",[[11,20,"35f"],[12,24,64]],[3,39],"H3",3,[2,3],[2],7,127,split);
  line("7id",1,"IV","Magdeburg",[[13,26,66],[14,27,165]],[4,40],"H10",4,[1],[1],7,145,split);
  line("8id",1,"IV","Halle an der Saale",[[15,"36f",93,jaeger(4)],[16,72,153]],[74,75],"H10",4,[2,3],[2],8,157,split);
  line("17id",1,"IX","Schwerin",[[33,75,76],[34,"89g","90f"]],[24,60],"D16",9,[1],[1,3],8,275,split);
  line("18id",1,"IX","Flensburg",[[35,84,"86f"],[36,31,85]],[9,45],"D16",9,[2,3],[2],9,285,split);
  line("5res",1,"III Reserve","Frankfurt an der Oder",[[9,8,48],[10,12,52,rj(3)]],[5],"D2",3,[4],[3],9,112);
  line("6res",1,"III Reserve","Brandenburg an der Havel",[[11,20,24],[12,"26-",35]],[6],"U3",3,[-1,-2],[16],9,131);
  line("7res",1,"IV Reserve","Magdeburg",[[13,27,"36-"],[14,"66-",72,rj(4)]],[7],"1st Bavarian Reserve Heavy Cavalry",4,[4],[4],10,149);
  line("22res",1,"IV Reserve","Kassel",[[43,"71-",94,rj(11)],[44,"32-",82]],[22],"J1",4,[-1,-2],[11],10,327);

  // Second Army
  line("1gd",2,"Guard","Berlin",[[1,foot(1),foot(3),jaeger(0,"Guard ",true)],[2,foot(2),foot(4)]],[1,3],"Leib Guard Hussar",0,[1],[1,3],12,18);
  line("2gd",2,"Guard","Berlin",[[3,ggren(1),ggren(3),bn("Guard Schützen Battalion","jaeger","G")],[4,ggren(2),ggren(4)]],[2,4],"2nd Guard Uhlan",0,[2,3],[2],12,50);
  line("3gd",2,"Guard Reserve","Berlin",[[5,foot(5),ggren(5)],[6,named("Guard Fusilier","GF"),named("Lehr Infantry","L",{mg:2})]],[5,6],"Guard Reserve Uhlan",28,[1],[1,3],13,72,
    {note:"The Guard Reserve Corps paired this active Guard division with the 1st Guard Reserve Division. The Lehr regiment had two machine gun companies."});
  line("1gres",2,"Guard Reserve","Berlin",[[1,1,2,jaeger(0,"Guard Reserve ",false)],[15,64,93,bn("Guard Reserve Schützen Battalion","jaeger","G")]],[1,3],"Guard Reserve Dragoon",28,[2,3],[2],14,22);
  line("13id",2,"VII","Münster",[[25,13,158],[26,15,55]],[22,58],"U16",7,[1],[1,3],14,225,split);
  line("14id",2,"VII","Düsseldorf",[[27,16,53],[79,56,57]],[7,43],"U16",7,[2,3],[2],15,236,split);
  line("19id",2,"X","Hannover",[[37,78,91],[38,"73f",74]]﻿,[26,62],"H17",10,[1],[1,3],15,295,split);
  line("20id",2,"X","Hannover",[[39,79,164],[40,77,92]],[10,46],"H17",10,[2,3],[2],16,308,split);
  line("13res",2,"VII Reserve","Münster",[[25,13,56],[28,39,57,rj(7)]],[13],"H5",7,[4],[7],16,229);
  line("14res",2,"VII Reserve","Düsseldorf",[[27,16,53],[-28,"39f",159]],[14],"H8",7,[-1,-2],[21],17,240);
  line("2gres",2,"X Reserve","Berlin",[[26,15,55],[38,77,91,rj(10)]],[20],"U2",10,[4],[2],17,55);
  line("19res",2,"X Reserve","Hannover",[[37,73,78],[39,74,92,bn("III Battalion, 79th Reserve Infantry Regiment","inf","79")]],[19],"D6",10,[-1,-2],[10],17,299);

  // Third Army
  line("22id",3,"XI","Kassel",[[43,82,83],[44,32,167]],[11,47],"K6",11,[1],[1,3],19,324,{squadrons:2});
  line("38id",3,"XI","Erfurt",[[76,71,95],[83,94,96]],[19,55],"K6",11,[2,3],[2],19,429,split);
  line("23id",3,"XII","Dresden",[[45,named("100th Leib Grenadier",100),"101g"],[46,named("108th Schützen",108),182]],[12,48],"H20",12,[1],[1,3],20,333);
  line("32id",3,"XII","Bautzen",[[63,102,103],[64,177,178]],[28,64],"H18",12,[2,3],[2],20,399);
  line("24id",3,"XIX","Leipzig",[[47,139,179],[48,106,107]],[77,78],"U18",22,[1],[1,3],21,343);
  line("40id",3,"XIX","Chemnitz",[[88,104,181],[89,133,134]],[32,68],"H19",22,[2,3],[2],21,442);
  line("23res",3,"XII Reserve","Dresden",[[45,"100g",101,rj(12)],[46,"102-",103]],[23],"Saxon Reserve Hussar",12,[4],[1],22,337,{artBns:3});
  line("24res",3,"XII Reserve","Leipzig",[[47,104,106,rj(13)],[48,107,"133-"]],[24],"Saxon Reserve Uhlan",12,[-1,-2],[2],22,347,{artBns:3});

  // Fourth Army
  line("11id",4,"VI","Breslau",[[21,"10g","38f"],[22,"11g",51]],[6,42],"J11",6,[1],[1,3],23,197);
  line("12id",4,"VI","Neiße",[[24,23,62],[78,63,157]],[21,57],"U2",6,[2,3],[2],24,211);
  line("15id",4,"VIII","Köln",[[29,25,161],[80,65,160]],[59,83],"K8",8,[1],[1,3],24,249);
  line("16id",4,"VIII","Trier",[[30,28,68],[31,29,69]],[23,44],"H7",8,[2,3],[2],25,262);
  line("21id",4,"XVIII","Frankfurt am Main",[[41,87,88],[42,"80f",81]],[27,63],"U6",21,[1],[1,3],25,314);
  line("25id",4,"XVIII","Darmstadt",[[49,named("115th Leib Guard Infantry",115),116],[50,named("117th Leib Infantry",117),118]],[25,61],"D6",21,[2,3],[2],25,351);
  line("15res",4,"VIII Reserve","Köln",[[30,25,"69-"],[32,"17-",30]],[15],"U5",8,[4],[8],26,254);
  line("16res",4,"VIII Reserve","Trier",[[29,29,"65-"],[31,"28-",68]],[16],"2nd Bavarian Reserve Heavy Cavalry",8,[-1,-2],[12],26,266);
  line("21res",4,"XVIII Reserve","Frankfurt am Main",[[41,80,"87-"],[42,"81-",88]],[21],"D7",11,[4],[17],27,318);
  line("25res",4,"XVIII Reserve","Darmstadt",[[49,116,"118-"],[50,83,-168]],[25],"D4",11,[-1,-2],[18],27,355);

  // Fifth Army
  line("9id",5,"V","Glogau",[[17,19,58],[18,"7g",154]],[5,41],"U1",5,[1],[1,3],28,167);
  line("10id",5,"V","Posen",[[19,"6g",46],[20,47,50]],[20,56],"J1",5,[2,3],[2],29,180);
  line("26id",5,"XIII","Stuttgart",[[51,"119g",125],[52,121,"122f"]],[29,65],"U20",13,[1],[1,3],29,361);
  line("27id",5,"XIII","Ulm",[[53,"123g",124],[54,120,127]],[13,49],"U19",13,[2,3],[2],30,370);
  line("33id",5,"XVI","Metz",[[66,98,130],[67,135,144]],[33,34],"J12",16,[1],[1,3],30,402);
  line("34id",5,"XVI","Metz",[[68,67,named("145th King’s Infantry",145)],[86,30,173]],[69,70],"U14",16,[2,3],[2],30,409);
  line("9res",5,"V Reserve","Glogau",[[17,6,7],[19,19,rj(5)]],[9],"D3",5,[4],[19],31,171);
  line("10res",5,"V Reserve","Posen",[[18,37,46],[-77,"37f",155]],[10],"U6",5,[-1,-2],[5],31,184);
  line("11res",5,"VI Reserve","Breslau",[[21,10,11],[-23,22,156]],[11],"H4",6,[4],[6],31,201);
  line("12res",5,"VI Reserve","Neiße",[[22,23,38,rj(6)],[23,22,51]],[12],"U4",6,[-1,-2],[20],32,215);

  // Sixth Army
  line("31id",6,"XXI","Saarbrücken",[[32,70,174],[62,60,137,166]],[31,67],"U7",27,[1],[1],33,395);
  line("42id",6,"XXI","Saarburg",[[59,97,138],[65,17,131]],[8,15],"D7",27,[2,3],[2,3],34,451);
  line("1bav",6,"I Bavarian","München",[[1,named("Bavarian Infantry Leib","L"),1],[2,2,16,bj(1)]],[1,7],"L8",1,[1,3],[1,3],34,39);
  line("2bav",6,"I Bavarian","Augsburg",[[3,3,20],[4,12,15]],[4,9],"L4",1,[2],[2],34,64);
  line("3bav",6,"II Bavarian","Landau",[[5,22,23],[6,17,18]],[5,12],"L3",2,[1,3],[1,3],35,80);
  line("4bav",6,"II Bavarian","Würzburg",[[7,5,9,bj(2)],[5,5,"8-"]],[2,11],"L5",2,[2],[2],36,101,{reserveBrigade:5});
  line("5bav",6,"III Bavarian","Nürnberg",[[9,14,21,brj(2)],[10,7,19]],[6,10],"L7",3,[1,3],[1,3],36,120);
  line("6bav",6,"III Bavarian","Regensburg",[[11,10,13],[12,6,11]],[3,8],"L2",3,[2],[2],37,134);
  line("1bres",6,"I Bavarian Reserve","München",[[1,1,2],[2,3,"12-"]],[1],"C1",1,[-1],[1],37,42);
  line("5bres",6,"I Bavarian Reserve","Nürnberg",[[9,6,"7-"],[11,10,"13-",brj(1)]],[5],"C5",2,[4,-1],[5],38,123);

  // Seventh Army
  line("28id",7,"XIV","Karlsruhe",[[55,named("109th Leib Grenadier",109),"110g"],[56,"40f",111]],[14,50],"J5",14,[2,3],[2],39,374);
  line("29id",7,"XIV","Freiburg im Breisgau",[[57,113,114],[58,112,142],[84,169,170]],[30,76],"D22",14,[1],[1,3],39,382);
  line("30id",7,"XV","Straßburg",[[60,99,143],[85,105,136]],[51,84],"J3",15,[1],[1,3],40,388);
  line("39id",7,"XV","Colmar",[[61,126,132,jaeger(8)],[82,171,172,jaeger(14)]],[66,80],"D14",15,[2,3],[2],40,436);
  line("26res",7,"XIV Reserve","Stuttgart",[[51,-180,121],[52,119,120]],[26],"Württemberg Reserve Dragoon",13,[4],[0],40,365,{artBns:3});
  line("28res",7,"XIV Reserve","Karlsruhe",[[55,40,109,rj(8)],[56,110,111,rj(14)]],[29],"D8",13,[-1,-2],[14],41,378,{artBns:3});

  // Eighth Army
  line("1id",8,"I","Königsberg",[[1,"1g",41],[2,"3g",43]],[16,52],"U8",1,[1],[1,3],42,30);
  line("2id",8,"I","Insterburg",[[3,"4g",44],[4,"33f",45]],[1,37],"J10",1,[2,3],[2],43,59);
  line("35id",8,"XVII","Thorn",[[70,21,61],[87,141,176]],[71,81],"J4",17,[1],[1,3],43,413);
  line("36id",8,"XVII","Danzig",[[69,129,175],[71,"5g",128]],[36,72],"H5",17,[2,3],[2],43,418);
  line("37id",8,"XX","Allenstein",[[73,147,151,jaeger(1)],[75,146,150]],[73,82],"D11",26,[1],[1],44,425);
  line("41id",8,"XX","Deutsch-Eylau",[[72,18,59],[74,148,152]],[35,79],"D10",26,[2,3],[2,3],44,446);
  line("1res",8,"I Reserve","Königsberg",[[1,"1+","3+"],[72,18,59,rj(1)]],[1],"U1",2,[4],[1],45,33);
  line("36res",8,"I Reserve","Danzig",[[69,21,61,rj(2)],[70,5,-54]],[36],"H1",2,[-1],[15],46,422,
    {note:"The 2nd Reserve Infantry Regiment served with the 3rd Reserve Division at mobilization. It joined this division later."});
  line("3res",8,"","Stettin",[[5,2,9],[6,34,49]],[3],"D5",2,[-2],[2],46,83);

  // Army of the North
  line("17res",9,"IX Reserve","Schwerin",[[-81,162,163],[33,75,"76-"]],[17],"H6",9,[4],[9],48,279);
  line("18res",9,"IX Reserve","Flensburg",[[34,31,"90-"],[35,"84-",86,rj(9)]],[18],"H7",9,[-1,-2],[13],48,289);

  // The four higher commands controlled ten cavalry divisions. The 1st
  // Cavalry Division served separately in East Prussia. Temporary Jäger
  // detachments changed hands during August and are not repeated here.
  function mounted(n,hkk,brigades,gun,mg,page){
    const guard=n==="g",bav=n==="b";
    const name=guard?"Guard":bav?"Bavarian":ordinal(n);
    const state=bav?"Bavaria":n===8?"Saxony":"Prussia";
    const army=[8,3,"First and Second Armies",6,"Fourth and Fifth Armies"][hkk];
    const higher=hkk?ordinal(hkk)+" Higher Cavalry Command":"";
    const groups=brigades.map(b=>{
      const label=b==="LH"?"Leib Hussar Brigade":word(parseInt(String(b).replace(/[BG]/,""),10),(guard||bav?name+" ":"")+"Cavalry Brigade");
      return group(label,"cav",window.EmpireCavalryBrigades[b].map(t=>horse(t)),b);
    });
    groups.push(support([
      bn("Horse Battalion, "+word(gun,(bav||guard?name+" ":"")+"Field Artillery Regiment"),"horseArt",gun,3),
      machineGun(mg,n===4||guard?"Guard ":bav?"Bavarian ":""),
      co("Cavalry Pioneer Detachment","pioneer","Pi"),
      co("Cavalry Signals Detachment","signal","S")
    ]));
    add(n+"cd",name+" Cavalry Division",String(n).toUpperCase(),"cavalry",state,army,higher,groups,page,0,{
      german:(guard?"Garde-":bav?"Bayerische ":n+". ")+"Kavallerie-Division",
      note:"The chart shows the mobilization roster. Temporary Jäger attachments changed during the opening operations."
    });
  }
  mounted("g",1,["G1","G2","G3"],1,1,1);
  mounted(5,1,[9,11,12],5,1,1);
  mounted(2,2,[5,8,"LH"],35,4,2);
  mounted(4,2,[3,17,18],3,2,2);
  mounted(9,2,[13,14,19],10,7,3);
  mounted(7,3,[26,30,42],15,3,3);
  mounted(8,3,[23,38,40],12,8,4);
  mounted("b",3,["B1","B4","B5"],5,1,4);
  mounted(3,4,[16,22,25],11,2,4);
  mounted(6,4,[28,33,45],8,6,5);
  mounted(1,0,[1,2,41],1,5,45);

  // Fortress reserves and eastern garrisons. The Strasbourg command changed
  // rapidly. The 18 August return supersedes the initial Bavarian attachments.
  const ersArt=(n,prefix="")=>({...bn(word(n,prefix+"Ersatz Field Artillery Battalion"),"art",n,2),guns:4});
  const ersBn=(n,prefix="")=>bn(word(n,prefix+"Brigade Ersatz Battalion"),"inf",n);
  const land=(n,bav=false,bns=3)=>unit(word(n,(bav?"Bavarian ":"")+"Landwehr Infantry Regiment"),"inf",n,{mg:false,bns});
  const fort="Fortress reserves";
  const mixed=(n,units,bav=false)=>group(word(n,(bav?"Bavarian ":"")+"Mixed Landwehr Brigade"),"inf",units,n);
  const ersGroup=(n,numbers,cavalry,art,eng,local="")=>group(word(n,local+"Mixed Ersatz Brigade"),"inf",[
    ...numbers.map(b=>ersBn(b,local)),
    unit("Ersatz Cavalry Detachment · "+cavalry,"cav","K",{level:"co"}),
    ...art.map(a=>{
      if(![9,13,33].includes(n)||local)return ersArt(a,local);
      const howitzer=[39,75,60].includes(a);
      return {...co(word(a,"Ersatz Field Artillery Battery")+(howitzer?" · 105 mm":" · 77 mm"),howitzer?"howitzer":"art",a),guns:4};
    }),...(eng?[eng]:[])
  ],n);
  add("30res","30th Reserve Division",30,"reserve","",fort,"",[
    group("10th﻿ Bavarian Reserve Infantry Brigade","inf",[
      named("11th Bavarian Reserve Infantry",11,{bns:2}),infantry(14,"Bavarian Reserve "),
      machineGun(2,"Fortress "),machineGun(3,"Reserve ")],10),
    ersGroup(5,[5,6,7,8],"II Bavarian Corps",[2,12],null,"Bavarian "),
    support([ersArt(80),ersArt(84),co("3rd Battery, 14th Foot Artillery Regiment","heavy",3)])
  ],50,392,{station:"Straßburg",date:"18 August 1914",german:"30. Reserve-Division",
    note:"The initial fortress reserve included the 3rd Bavarian and 60th Reserve Infantry Brigades. The German return for 18 August lists the 10th Bavarian Reserve and 5th Bavarian Ersatz Brigades. The division received its Bavarian designation later."});
  add("33res","33rd Reserve Division",33,"reserve","",fort,"",[
    group("8th Bavarian Infantry Brigade","inf",[infantry(4,"Bavarian "),infantry(8,"Bavarian ")],8),
    group("66th Reserve Infantry Brigade","inf",[infantry(67,"Reserve "),infantry(130,"Reserve ")],66),
    group("Fortress artillery","art",[33,34,69,70].map(n=>ersArt(n))),
    support([horse("H2",1,"Reserve "),pioneer(4,22)])
  ],50,405,{station:"Metz",german:"33. Reserve-Division",note:"The fortress reserve combined a regular Bavarian infantry brigade with locally mobilized reserve units. Two squadrons of the 2nd Reserve Hussars were detached."});
  add("35res","35th Reserve Division",35,"reserve","Prussia",fort,"",[
    group("5th Landwehr Infantry Brigade","inf",[land(2),land(9)],5),
    group("20th Landwehr Infantry Brigade","inf",[land(19),land(107)],20),
    group("Fortress machine guns","mg",[machineGun(4,"Reserve "),...[1,2,3,4].map(i=>machineGun(i,"Fortress "))]),
    group("Fortress artillery","art",[ersArt(35),ersArt(81),bn("I Battalion, 11th Reserve Foot Artillery Regiment","heavy",11),
      co("4th Battery, 15th Reserve Foot Artillery Regiment","heavy",4)]),
    support([horse("3rd Heavy Reserve Cavalry",3),pioneer(1,17,"Reserve ")])
  ],51,416,{station:"Thorn",german:"35. Reserve-Division",note:"The two infantry brigades of the Thorn reserve came from the Landwehr."});

  const garrison=(id,city,mark,groups,page,note)=>add(id,city+" Garrison",mark,"other","Prussia","Eastern border defenses","",groups,page,0,
    {german:"Festung "+city,station:city,note});
  garrison("koenigsberg","Königsberg","K",[
    group("Königsberg Ersatz Infantry Brigade","inf",[infantry(1,"Ersatz "),named("2nd Ersatz Infantry",2,{bns:2,mg:false})]),
    mixed(9,[land(24),land(48),machineGun(3,"Ersatz ")]),
    group("Garrison artillery","art",[ersArt(1),ersArt(37),ersArt(52),co("1st Battery, 4th Reserve Foot Artillery Regiment","heavy",1)]),
    group("Other garrison troops","support",[horse("D1",3,"Reserve "),horse("I Corps Ersatz Cavalry"),pioneer(4,1)])
  ],51,"The mobile troops of the fortress included replacement battalions and Landwehr infantry.");
  garrison("posen","Posen","P",[
    group("19th Landwehr Infantry Brigade","inf",[land(47),land(72),land(133)],19),
    group("Garrison machine guns","mg",[machineGun(5,"Reserve "),machineGun(1,"Fortress "),machineGun(2,"Fortress ")]),
    group("Garrison artillery","art",[ersArt(17),ersArt(56),bn("II Battalion, 6th Reserve Foot Artillery Regiment","heavy",6)]),
    group("Other garrison troops","support",[co("Ersatz Squadron, 1st Jäger zu Pferde Regiment","cav",1),pioneer(2,1,"Reserve "),pioneer(2,26,"Reserve ")])
  ],51,"The 19th Landwehr Infantry Brigade later formed the core of Division Bredow.");
  garrison("graudenz","Graudenz","Gr",[
    group("69th Infantry Brigade · Ersatz battalions","inf",[5,34,59,129,141,175].map(n=>
      bn("Ersatz Battalion, "+word(n,(n===5?"Grenadier":n===34?"Fusilier":"Infantry")+" Regiment"),"inf",n)),69),
    group("Other garrison troops","support",[machineGun(3,"Fortress "),machineGun(4,"Fortress "),
      co("Ersatz Squadron, 5th Cuirassier Regiment","cav",5),bn("72/73 Ersatz Field Artillery Battalion","art","72",2),
      co("1st Battery, 17th Reserve Artillery Regiment","heavy",1),pioneer(1,26,"Reserve "),
      unit("6th Fortress Aviation Detachment","air",6,{level:"co"})])
  ],52,"The fortress brigade commanded replacement battalions from six different infantry regiments.");

  // The senior Landwehr commands preceded the numbered divisions.
  const squad=(n,c)=>co(word(n,"Landwehr Squadron")+", "+c+" Corps","cav",n);
  const battery=(n,c)=>co(word(n,"Landsturm Battery")+", "+c+" Corps","art",n);
  const pair=c=>[battery(1,c),battery(2,c)];
  const lw=(n,army,groups,page,history)=>add(n+"lw",word(n,"Landwehr Division"),n,"landwehr","",army,n>=3?"Landwehr Corps":"",
    groups,page,history,{german:"Höherer Landwehr-Kommandeur "+n,
      note:"The mobilization order lists this formation under the "+ordinal(n)+" Senior Landwehr Command. The brigades shown here reflect its initial organization."});
  lw(1,9,[
    mixed(33,[land(75),land(76),squad(1,"IX"),squad(2,"Guard"),battery(1,"IX")]),
    mixed(34,[land(31),land(84),squad(2,"IX"),squad(3,"Guard"),battery(2,"IX")]),
    mixed(37,[land(73),land(74),squad(2,"X"),bn("II Landwehr Field Artillery Battalion, X Corps","art","II",2)]),
    mixed(38,[land(77),land(78),squad(3,"X")])
  ],49,36);
  lw(2,5,[
    mixed(43,[land(32),land(83),squad(1,"XI"),...pair("XI")]),
    mixed(45,[land(100),land(102),squad(1,"XII"),battery(1,"XII")]),
    mixed(53,[land(124),land(125),squad(3,"XIII"),battery(1,"XIII")]),
    mixed(9,[land(6,true),land(7,true),squad(1,"III Bavarian"),...pair("III Bavarian")],true)
  ],32,62);
  const lwDivision=(n,corps,p,art)=>support([
    horse(word(n,"Landwehr Cavalry"),3),
    ...pair(corps),...art.map(x=>ersArt(x)),pioneer(1,p,"Ersatz "),
    bridge("Landwehr Division"),unit("Ersatz Telephone Platoon","signal","Tel",{level:"co",grade:"platoon"})
  ]);
  lw(3,8,[
    group("17th Landwehr Infantry Brigade","inf",[land(6),land(7)],17),
    group("18th Landwehr Infantry Brigade","inf",[land(37),land(46)],18),
    lwDivision(1,"V",5,[20,41])
  ],47,78);
  lw(4,8,[
    group("22nd Landwehr Infantry Brigade","inf",[land(11),land(51)],22),
    group("23rd Landwehr Infantry Brigade","inf",[land(22),land(23)],23),
    lwDivision(2,"VI",6,[6,57])
  ],47,99);

  // Independent mixed brigades. The mobilization list identifies the 13th
  // and 25th differently from the field-army transcription.
  function independent(n,army,reg,support,page,state="Prussia"){
    const bav=state==="Bavaria",title=word(n,(bav?"Bavarian ":"")+"Mixed Landwehr Brigade");
    add(n+(bav?"blwb":"lwb"),title,n,"landwehr",state,army,"",[
      group("Landwehr infantry","inf",reg.map(i=>land(Math.abs(i),bav,i<0?2:3))),
      group("Attached troops","support",support)
    ],page,0,{level:"brigade",german:n+". "+(bav?"Bayerische ":"")+"gemischte Landwehr-Brigade"});
  }
  independent(10,1,[12,52],[squad(1,"III"),battery(1,"III")],11);
  independent(11,1,[20,35],[squad(1,"Guard"),battery(2,"III")],11);
  independent(27,1,[53,55],[squad(2,"VII")],11);
  independent(25,2,[13,16],[squad(1,"VII"),battery(1,"VII")],18);
  independent(29,2,[28,29],[squad(2,"VII"),battery(2,"VII")],18);
  independent(47,3,[104,106],[squad(1,"XIX"),squad(2,"XIX"),battery(1,"XIX")],23,"Saxony");
  independent(49,4,[116,118],[squad(2,"XI"),squad(3,"XI"),squad(4,"XVIII"),battery(2,"XVIII")],27,"Hesse");
  independent(13,5,[26,27],[squad(1,"IV"),...pair("IV")],32);
  independent(5,6,[4,5],[squad(1,"II Bavarian"),battery(1,"II Bavarian")],38,"Bavaria");
  independent(60,7,[60,99],[squad(1,"XIV")],41);
  independent(55,7,[40,109],[squad(1,"XIII"),squad(2,"XIII"),bn("Landwehr Field Artillery Battalion, XIV Corps","art","XIV",2),ersArt(67)],41,"Baden");
  for(const n of [1,2])independent(n,7,n===1?[1,2]:[3,12],[
    squad(n,"I Bavarian"),battery(n,"I Bavarian"),co(word(n,"Landwehr Pioneer Company, I Bavarian Corps"),"pioneer",n)
  ],42,"Bavaria");
  independent(2,8,[-4,33],[squad(2,"I"),squad(3,"I"),bn("I Landwehr Artillery Battalion, I Corps","art","I",2)],47);
  independent(6,8,[34,49],[squad(1,"II"),squad(2,"II"),squad(3,"II"),...pair("II")],47);
  independent(70,8,[5,18],[squad(2,"XVII"),squad(3,"XVII"),squad(1,"XX"),squad(2,"XX"),squad(3,"XX"),...pair("XVII")],47);

  // The brigade replacement battalions fought directly under mixed brigades.
  // The German mobilization tables give the numbered battalions even where
  // the composite regiments in the later American tables differ.
  const er="Mobile Ersatz formations";
  function ersatz(key,groups,page,history,opts={}){
    const guard=key==="g",bav=key==="b",name=guard?"Guard":bav?"Bavarian":ordinal(key);
    add(key+"ers",name+" Ersatz Division",String(key).toUpperCase(),"ersatz",bav?"Bavaria":guard?"Prussia":"",er,"",groups,page,history,{
      german:(guard?"Garde-":bav?"Bayerische ":key+". ")+"Ersatz-Division",
      note:"These mixed brigades grouped replacement battalions with their own cavalry and artillery detachments.",...opts
    });
  }
  ersatz("g",[
    ersGroup(1,[1,2,3,4,5,6],"Berlin",[1,2],pioneer(1,0,"Ersatz ","Guard "),"Guard "),
    ersGroup(5,[5,6,7,8],"Pasewalk",[2,38],pioneer(1,2,"Ersatz ")),
    ersGroup(17,[17,18,19,20,77],"Posen",[20,41])
  ],52,26);
  ersatz("b",[
    ersGroup(1,[1,2,3,4],"München",[1,4],pioneer(2,1,"Ersatz ","Bavarian "),"Bavarian "),
    ersGroup(5,[5,6,7,8],"Landau",[2,12],null,"Bavarian "),
    ersGroup(9,[9,10,11,12],"Nürnberg",[8,10],pioneer(1,3,"Ersatz ","Bavarian "),"Bavarian ")
  ],54,13,{date:"Mobilization, August 1914",note:"The three replacement brigades show the initial Bavarian organization. The 5th Brigade joined the 3﻿0th Reserve Division at Straßburg later that month."});
  ersatz(4,[
    ersGroup(9,[9,10,11,12],"Brandenburg",[18,39],pioneer(1,3,"Ersatz ")),
    ersGroup(13,[13,14,15,16],"Halberstadt",[40,75],pioneer(1,4,"Ersatz ")),
    ersGroup(33,[33,34,35,36,81],"Wandsbek",[45,60],pioneer(1,9,"Ersatz "))
  ],52,96);
  ersatz(8,[
    ersGroup(29,[29,30,31,32,80,86],"29th Brigade",[23,44]),
    ersGroup(51,[51,52,53,54],"51st Brigade",[29,65]),
    ersGroup(41,[41,42,49,50],"41st Brigade",[25,27],pioneer(1,21,"Ersatz "))
  ],53,0,{note:"The German mobilization return supplies the battalion numbers omitted from the field-army list. The division later became the 243rd Infantry Division."});
  ersatz(10,[
    ersGroup(25,[25,26,27,28],"VII Corps",[43]),
    ersGroup(37,[37,38,39,40],"X Corps",[42,62],pioneer(1,10,"Ersatz ")),
    ersGroup(43,[43,44,76,83],"XI Corps",[47,55],pioneer(3,11,"Ersatz "))
  ],53,188);
  ersatz(19,[
    ersGroup(45,[45,46,63,64],"Dresden",[28,48],pioneer(1,12,"Ersatz "),"Saxon "),
    ersGroup(47,[47,48,88,89],"Leipzig",[32,77],pioneer(1,22,"Ersatz "),"Saxon ")
  ],53,303,{date:"19 August 1914",state:"Saxony"});
  add("55ersb","55th Mixed Ersatz Brigade",55,"ersatz","Baden",er,"",[
    group("Replacement infantry","inf",[55,56,57,58,82,84].map(n=>ersBn(n))),
    group("Attached troops","support",[unit("Ersatz Cavalry Detachment, 20th Dragoon Regiment","cav",20,{level:"co"}),ersArt(14),ersArt(76)])
  ],54,0,{level:"brigade",german:"55. gemischte Ersatz-Brigade"});

  // Organic corps troops are recorded once, alongside links to the divisions.
  // The Roman numeral in a foot artillery entry is the assigned battalion.
  const roman=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
  function corps(name,short,page,state,groups,note=""){
    const child=rows.find(r=>r.corps===name);
    const id="ak-"+name.toLowerCase().replaceAll(" ","-").replace(/-corps$/,"");
    add(id,name+" · Corps Troops",short,"corps",state,armyNames.indexOf(child.army)>0?armyNames.indexOf(child.army):child.army,
      name,groups,page,0,{level:"corps",note});
  }
  const train=title=>unit(title,"train","Tr");
  const phone=title=>co(title+" Telephone Detachment","signal","Tel");
  const searchlight=n=>unit(word(n,n?"Pioneer Searchlight Platoon":"Guard Pioneer Searchlight Platoon"),"searchlight","Pi",{level:"co",grade:"platoon"});
  const footArt=(part,reg,prefix="")=>bn(roman[part]+" Battalion, "+word(reg,prefix+"Foot Artillery Regiment"),"heavy",reg);
  const fieldTrain=()=>group("Corps trains","support",[
    train("Infantry ammunition columns"),train("Artillery ammunition columns"),
    train("Provision columns"),train("Field bakery columns"),unit("Field hospitals, horse depots and vehicle parks","other","")
  ]);
  // Corps number, artillery battalion, parent regiment, aviation detachment,
  // searchlight platoon and the supporting page of the field-army return.
  function activeCorps(n,part,reg,air,light,page,local=""){
    const short=roman[n]||"G",name=(n?short+(local?" "+local:""):"Guard")+" Corps";
    const label=word(n,(local?local+" ":!n?"Guard ":""));
    const state=local==="Bavarian"?"Bavaria":[12,19].includes(n)?"Saxony":n===13?"Württemberg":n===14?"Baden":"Prussia";
    const assigned=reg?footArt(part,reg,local?local+" ":n===3||!n?"Guard ":""):bn("Heavy Foot Artillery Battalion","heavy","F");
    corps(name,short,page,state,[
      group("Heavy artillery","heavy",[assigned]),
      group("Engineers and communications","support",[
        unit(word(air,(local?local+" ":"")+"Field Aviation Detachment"),"air",air,{level:"co"}),
        bridge(label.trim()+" Corps"),phone(label.trim()),searchlight(light)
      ]),fieldTrain()
    ],"The corps retained these units to support its divisions. Each train diagram illustrates a single column.");
  }
  activeCorps(0,1,1,1,0,13);
  activeCorps(1,1,1,14,1,43);
  activeCorps(2,1,15,30,2,6);
  activeCorps(3,1,2,7,3,7);
  activeCorps(4,1,4,9,4,8);
  activeCorps(5,1,5,19,5,29);
  activeCorps(6,2,6,13,6,24);
  activeCorps(7,1,7,18,7,15);
  activeCorps(8,3,9,10,8,25);
  activeCorps(9,1,20,11,9,9);
  activeCorps(10,2,20,21,10,16);
  activeCorps(11,1,18,28,11,19);
  activeCorps(12,1,0,29,12,21);
  activeCorps(13,1,13,4,13,30);
  activeCorps(14,2,14,20,14,39);
  activeCorps(15,2,10,3,15,40);
  activeCorps(16,1,10,2,16,30);
  activeCorps(17,1,11,17,17,44);
  activeCorps(18,1,3,27,21,26);
  activeCorps(19,2,19,24,22,21);
  activeCorps(20,2,5,15,26,44);
  activeCorps(21,2,3,8,27,34);
  activeCorps(1,2,1,1,1,35,"Bavarian");
  activeCorps(2,1,1,2,2,36,"Bavarian");
  activeCorps(3,1,3,3,3,37,"Bavarian");

  const reserveTrain=()=>group("Reserve trains","support",[
    train("Reserve ammunition columns"),train("Reserve transport columns"),train("Reserve bakery columns")
  ]);
  function reserveCorps(n,page,bav=false){
    const mark=roman[n],name=mark+(bav?" Bavarian":"")+" Reserve Corps";
    const troops=[phone(word(n,bav?"Bavarian Reserve":"Reserve"))];
    if(n===9)troops.push(footArt(2,2,"Guard "),unit("31st Pioneer Regiment","other",31),unit("5th Airship Detachment","airship",5,{level:"co"}));
    corps(name,mark,page,bav?"Bavaria":n===12?"Saxony":"Prussia",[
      group("Corps attachments","support",troops),reserveTrain()
    ],"The reserve corps had fewer supporting units than an active corps. The train diagrams show individual columns.");
  }
  corps("Guard Reserve Corps","G",14,"Prussia",[
    group("Heavy artillery","heavy",[footArt(2,1,"Guard ")]),
    group("Engineers and communications","support",[bridge("Guard Reserve Corps"),phone("Guard Reserve"),searchlight(28)]),fieldTrain()
  ]);
  for(const [n,page] of [[1,46],[3,10],[4,11],[5,31],[6,32],[7,17],[8,27],[9,49],[10,18],[12,22],[14,41],[18,27]])
    reserveCorps(n,page);
  reserveCorps(1,38,true);
  corps("Landwehr Corps","L",47,"Prussia",[
    group("Corps supply columns","support",[
      train("Landwehr infantry ammunition columns"),train("Landwehr artillery ammunition columns"),
      train("Line of communications wagon columns"),train("Landwehr bakery columns"),unit("Two magazine vehicle parks","other","")
    ])
  ]);

  // Temporary Jäger attachments are associated with the higher commands
  // when the evidence does not identify a particular cavalry division.
  function cavalryCommand(n,page,units,note){
    const title=word(n,"Higher Cavalry Command");
    const sub=rows.find(d=>d.corps===title);
    add("hkk"+n,title,n,"corps","",sub.army,title,[group("Attached light infantry","jaeger",units)],page,0,
      {level:"corps",german:"Höherer Kavallerie-Kommandeur "+n,note,date:"17 August 1914"});
    rows.at(-1).sources.push(["The Prussian Machine · Higher Cavalry Commands",pm+"x.htm"]);
  }
  const mixedNote="These Jäger battalions reinforced the cavalry in August. Cron places them under the higher command without assigning each battalion to a division. Their temporary attachment can overlap a mobilization entry.";
  cavalryCommand(1,1,[11,12,13].map(n=>jaeger(n)),mixedNote);
  cavalryCommand(2,2,[3,4,7,9,10].map(n=>jaeger(n)),mixedNote);
  const cycle=n=>co("Cyclist Company, "+word(n,"Jäger Battalion"),"cyclist",n);
  cavalryCommand(3,4,[1,2].map(n=>co("Cyclist Company, "+word(n,"Bavarian Jäger Battalion"),"cyclist",n)),
    "The Bavarian cavalry received mobile detachments from both Bavarian Jäger battalions. Their parent battalions also appear with infantry divisions.");
  cavalryCommand(4,4,[jaeger(6),cycle(6),jaeger(5),cycle(5)],
    "The 6th Jäger Battalion supported the 3rd Cavalry Division and the 5th Jäger Battalion supported the 6th Cavalry Division.");

  return rows;
})();
