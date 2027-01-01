"use strict";
(()=>{
  // Year-end rosters. The numbers identify postwar formations only.
  const ord=n=>n+((n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const wiki=(article,label)=>[label||article+" · unit history (Japanese)","https://ja.wikipedia.org/wiki/"+article];
  const study=page=>["National Institute for Defense Studies · From the Police Reserve to thirteen divisions (Japanese)",
    "https://www.nids.mod.go.jp/publication/kiyo/pdf/bulletin_j22_1_7.pdf#page="+page];
  const source18=()=>["JGSDF · 18th Infantry Regiment, Makomanai","https://www.mod.go.jp/gsdf/nae/11d/garrison_hp/18i/18i.html"];
  const unit=(title,short,kind,level="list",station="",extra={})=>({title,short:String(short),kind,level,station,...extra});
  const group=(title,units)=>({title,units:units.filter(Boolean)});
  const co=(title,short,kind,station)=>unit(title,short,kind,"co",station);
  const bn=(title,short,kind,station,companies=3)=>unit(title,short,kind,"bn",station,{companies,mortar:false});
  const reg=(title,short,kind,station,companies=4)=>unit(title,short,kind,"reg",station,{companies,mortar:false});
  const ref=r=>unit(r.title,r.number,r.kind,"list",r.station,{link:r.id});
  const hq=(station,short="HQ")=>co("Headquarters Company",short,"hq",station);
  const origins=[0,1950,1950,1950,1950,1954,1954,1955,1955,1956,1958,1962,1962,1962];
  const areaNames=["Northern","North Eastern","Eastern","Middle","Western"];
  const areaJp=["北部","東北","東部","中部","西部"];
  const areaIds=["north","northeast","east","central","west"];
  const areas=[[2,5,7,11],[6,9],[1,12],[3,10,13,14],[4,8,15]];
  const divisions=[[],[1,31,32,34],[3,9,25,26],[7,36,37],[16,19,40,41],[4,6,27],[20,21,22],
    [11,23,24],[12,42,43],[5,38,39],[14,33,35],[10,18,28,29],[2,13,30],[8,15,17]];
  const modernize={2:1988,4:1990,5:1989,6:1990,7:1981,8:1990,9:1990,11:1989};
  const basis=y=>y<1952?"National Police Reserve":y<1954?"National Safety Force":"Japan Ground Self-Defense Force";
  const formation=(y,id,number,title,japanese,station,kind,level,notes,sources,groups)=>({
    id,number:String(number),title,japanese,station,kind,level,date:"December "+y,notes,sources,groups:groups.filter(g=>g&&g.units.length)
  });

  function districtRegiments(y,n){
    if(y===1950)return [];
    if(y===1951)return [[],[1,2,3,5,6],[4],[7,8,9],[10,11,12]][n];
    if(y<1954)return [[],y===1952?[1,2,3]:[1,2,5],y===1952?[4,5,6]:[3,4,6],[7,8,9],[10,11,12]][n];
    return [
      [], y<1958?[1,13,14]:[1,2,13], [3,9,10], [7,8,15], y<1956?[12,16,17]:[16,17,19],
      y<1961?[4,6,11]:[4,6,18], y<1956?[2,5]:y===1956?[2,5,20]:y===1957?[2,20,21]:[20,21,22],
      y<1956?[]:y<1961?[18]:[11,23,24], y<1956?[]:[12], y<1957?[]:[5], [14]
    ][n];
  }
  function roster(y,n){
    if(y<1962)return districtRegiments(y,n);
    let ids=divisions[n].slice();
    if(y>=1970&&[3,6,13].includes(n))ids.push(({3:45,6:44,13:46})[n]);
    if(y>=1981){
      if(n===7)ids=[11];
      if(n===8)ids.splice(1,0,24);
      if(n===13)ids=ids.filter(i=>i!==15);
    }
    return ids;
  }
  function divisionHQ(y,n){
    if(y===1950)return ["","Etchūjima","Makomanai","Mizushima","Fukuoka"][n];
    return ["","Nerima",y<1952?"Sapporo":"Asahikawa",y<1959?"Itami":"Senzō","Fukuoka","Obihiro",
      y<1961?"Tagajō":"Jinmachi",y<1962?"Makomanai":"Higashi-Chitose",y<1957?"Kumamoto":"Kita-Kumamoto",
      "Aomori",y===1958?"Hisai":"Moriyama","Makomanai","Sōmagahara","Kaitaichi"][n];
  }
  function infantryHQ(y,i){
    return ["","Nerima",y<1953?"Matsumoto":"Takada",y===1951?"Takada":y===1952?"Utsunomiya":"Nayoro","Obihiro",
      y===1951?"Kanazawa":y>=1956&&y<1962?"Hachinohe":"Aomori",y===1951?"Utsunomiya":"Bihoro",
      y<1952?"Mizushima":"Fukuchiyama",y===1951?"Hiro":y<1954?"Mizushima":y<1962?"Kaitaichi":"Yonago",
      y<1954?"Zentsūji":y===1954?"Makomanai":"Asahikawa",y===1951?"Fukuoka":y<1954?"Ōmura":y===1954?"Makomanai":"Takikawa",
      y<1954?"Ozuki":"Higashi-Chitose",y<1955?"Kanoya":"Kokubu","Matsumoto","Kanazawa","Zentsūji","Ōmura",
      y<1955?"Ozuki":"Yamaguchi","Makomanai","Fukuoka","Jinmachi","Akita",y<1961?"Sendai":"Tagajō",
      "Higashi-Chitose",y===1961?"Makomanai":y<1981?"Higashi-Chitose":"Ebino","Engaru","Rumoi","Kushiro",
      "Hakodate","Kutchan","Shibata","Asaka","Ichigaya","Hisai","Itazuma","Moriyama","Itami","Shinodayama",
      "Hachinohe",y<1968?"Hachinohe":"Hirosaki","Kokura","Beppu","Kita-Kumamoto","Miyakonojō","Fukushima","Ōkubo","Kaitaichi"][i];
  }
  function infantry(y,n,i){
    const mech=(n===7&&y>=1961)||(i===3&&y>=1988)||(i===27&&y>=1989);
    const type=mech?"Mechanized Infantry":y>=modernize[n]?"Motorized Infantry":"Infantry";
    const extra={companies:i===11&&y>=1981?6:4};
    if(y<1962&&!mech){
      extra.bns=3;
      if((y===1951&&i===5)||(y===1952&&i===3)||(y<=1955&&(i===13||i===17)))extra.bns=2;
      if((y>=1956&&i===12)||(i===18&&y>=1956&&y<=1960)||(i===5&&y>=1957))extra.bns=4;
      extra.mortar=false;
      if(i===5&&y===1951)extra.note="3rd Battalion served under 2nd District in Hakodate.";
    }
    return unit(ord(i)+" "+(y<1954?"Regiment":type+" Regiment"),i,mech?"mech":"inf","reg",infantryHQ(y,i),extra);
  }
  function tankHQ(y,n){
    return ["",y<1959?"Narashino":y<1962?"Sōmagahara":"Komakado","Nayoro","Imazu",
      y<1956?"Kengun":y<1966?"Yufuin":"Kusu",y<1957?"Obihiro":"Shikaoi",y<1956?"Fukushima":"Taiwa",
      y<1962?"Higashi-Chitose":"Kita-Chitose",y<1979?"Kita-Kumamoto":"Kusu",y<1970?"Hachinohe":"Iwate",
      "Imazu","Makomanai","Sōmagahara",y<1965?"Imazu":"Nihonbara"][n];
  }
  function artilleryHQ(y,n){
    return ["",y<1953?"Toyokawa":y<1962?"Utsunomiya":"Komakado",y<1953?"Eniwa":"Asahikawa",
      "Himeji",y<1952?"Hario":"Kurume",y<1957?"Higashi-Chitose":"Obihiro","Kōriyama",
      y<1962?"Makomanai":"Higashi-Chitose",y<1957?"Hario":"Kita-Kumamoto","Iwate",y<1960?"Ōkubo":"Toyokawa",
      "Makomanai","Utsunomiya",y<1971?"Himeji":"Nihonbara"][n];
  }
  function division(y,n){
    const mixed=n>6&&y<1962, mechanized=n===7&&y>=1961, armored=n===7&&y>=1981;
    const formed=y>=1962, streamlined=y>=modernize[n], rifles=roster(y,n);
    const station=divisionHQ(y,n), name=ord(n), jp="第"+n;
    const type=formed?(armored?"Armored Division":mechanized?"Mechanized Division":"Division"):mixed?"Combined Brigade":"District";
    const japanese=jp+(formed?"師団":mixed?"混成団":y===1950?"管区総監部":"管区隊");
    const sources=[wiki(jp+"師団_(陸上自衛隊)",name+" Division · formation and transfers (Japanese)"),
      study(y<1952?7:y<1954?12:y<1962?18:33)];
    if(!rifles.length){
      return formation(y,"div"+n,n,name+" "+type+" Headquarters",japanese,station,"command",mixed?"brigade":"division",
        [y===1950?"The National Police Reserve set up the four district headquarters on 29 December 1950. The regiments followed on 1 May 1951.":
          "The headquarters formed in December. Its regiments remained with their earlier commands until the following year."],
        sources,[group("Headquarters",[unit(name+" "+type+" Headquarters","HQ","hq","list",station),
          mixed&&hq(station)])]);
    }
    const notes=[];
    if(!formed){
      notes.push(basis(y)+" · "+(mixed?"The combined brigades were smaller than the six districts.":"The district headquarters controlled the regiments shown here."));
      if(y===1951&&n<=2)notes.push("The 5th Regiment’s headquarters served under 1st District. Its 3rd Battalion served under 2nd District in Hakodate.");
      if(!mechanized)notes.push("The usual infantry regiment had three battalions. Battalion and company diagrams follow that establishment where individual returns are unavailable.");
    }else{
      if(y===1962)notes.push(([4,6,7,8,9].includes(n)?"15 August":"18 January")+" 1962 · "+
        (n===11?"Northern Army formed this division at Makomanai.":n===12?"The former 1st District supplied the nucleus.":n===13?"Regiments came from the former 3rd and 4th Districts.":"The "+name+(n>6?" Combined Brigade":" District")+" became a division."));
      if(y===1970&&[3,6,13].includes(n))notes.push("The new "+ord(rifles.at(-1))+" Infantry Regiment became the fourth infantry regiment. The tank battalion also gained a fourth company.");
      if(y>=1981&&n===13)notes.push("The 15th Infantry Regiment and parts of the tank and artillery units transferred to the 2nd Combined Brigade on Shikoku in March 1981.");
      if(y>=1981&&n===8)notes.push("The 24th Infantry Regiment moved from Hokkaidō to Ebino when the 7th Division converted to armor in 1981.");
      if(n===4)notes.push(y<1980?"The 4th Company of the 41st Infantry Regiment provided the Tsushima detachment.":"The Tsushima Guard Unit formed at Tsushima in March 1980.");
      if(n>=12&&y===1990)notes.push("The tank battalion lost its 3rd Company in March as the army shifted tanks to Hokkaidō.");
      if(streamlined&&!armored)notes.push("In "+modernize[n]+" the division separated its air defense battalion from the field artillery regiment. A logistics support regiment took over ordnance, supply, transport and medical duties.");
    }
    if(mechanized)notes.push(armored?"The 7th Tank Battalion became the 71st Tank Regiment in March 1981. The 2nd and 3rd Tank Groups became the 72nd and 73rd Regiments. The 11th Infantry expanded to six rifle companies, the 23rd disbanded and the 24th transferred to Kyūshū.":
      "The mechanized organization dates to February 1961. The 11th Infantry exchanged places with the 18th and provided personnel for the 23rd. The former 4th Battalion of the 18th formed the 24th.");
    if(y===1990&&armored)notes.push("Each tank regiment added a fifth tank company in March 1990.");
    if(formed||mechanized)notes.push("Rifle companies report directly to regimental headquarters. Support company layouts illustrate the unit type where exact returns are unavailable.");
    for(const i of rifles)sources.push(i===18?source18():wiki("第"+i+"普通科連隊",ord(i)+" Infantry · regimental history (Japanese)"));
    if(n===9)sources.push(["Aomori Prefectural Library · 9th Division chronology","https://www.plib.pref.aomori.lg.jp/uploads/584e74d69b8e0.pdf#page=1"]);
    if(armored)for(const i of [71,72,73])sources.push(wiki("第"+i+"戦車連隊"));
    if(![1,5,13].includes(n))sources.push(wiki(jp+"特科連隊",name+" Artillery Regiment · unit history (Japanese)"));
    if(y>=1954&&!armored&&(formed||n<7)&&![2,7,13].includes(n))sources.push(wiki(jp+"戦車大隊"));
    const line=rifles.map(i=>infantry(y,n,i));
    if(n===2&&y===1951)line.push(bn("3rd Battalion, 5th Regiment","3/5","inf","Hakodate",4));
    if(armored)line.unshift(...[71,72,73].map(i=>reg(ord(i)+" Tank Regiment",i,"armor",
      i===71?"Kita-Chitose":i===73&&y===1990?"Minami-Eniwa":"Kita-Eniwa",y===1990?5:4)));
    else if(formed||mechanized||(!mixed&&y>=1954)){
      const cos=y===1990&&n>=12?2:formed?rifles.length:3;
      line.push(bn(name+" Tank Battalion",n,"armor",tankHQ(y,n),cos));
    }
    if(y>=1980&&n===4)line.push(bn("Tsushima Guard Unit","TS","inf","Tsushima"));
    const a=y<1954?60+n:n;
    const artillery=reg(ord(a)+(y<1954?" Regiment · Artillery":" Field Artillery Regiment"),a,"art",artilleryHQ(y,n),3);
    // Count firing battalions only. Before separation, air defense belonged to this regiment.
    artillery.bns=formed?(armored?4:rifles.length+1):mixed&&!mechanized?2:4;
    if(!streamlined)artillery.note="The diagrams show the field artillery battalions. Air defense remained under the regiment.";
    const fires=[artillery,
      n===1&&y>=1954&&y<1958&&reg("2nd Artillery Group",2,"art","Fuji"),
      n===3&&y===1957&&reg("10th Field Artillery Regiment",10,"art","Ōkubo"),
      n===4&&y>=1954&&y<=1955&&reg("3rd Artillery Group",3,"art","Maegawara"),
      n===6&&y>=1958&&y<1960&&reg("2nd Artillery Group",2,"art","Minami-Sendai"),
      n===9&&y>=1959&&y<1962&&bn("122nd Artillery Battalion",122,"aa","Hachinohe"),
      armored&&reg("7th Antiaircraft Artillery Regiment",7,"aa","Shizunai"),
      streamlined&&!armored&&bn(name+" Antiaircraft Artillery Battalion",n,"aa"),
      formed&&n!==7&&co(name+" Antitank Unit",n,"at")];
    const support=[bn(name+" Engineer Battalion",n,"pioneer"),co(name+" Reconnaissance Unit",n,"recon"),
      formed||mechanized?bn(name+" Signal Battalion",n,"signal"):co(name+" Signal Company",n,"signal"),
      y>=1954&&y<1962&&(!mixed||mechanized)&&co(name+" Aviation Unit",n,"air")];
    const services=streamlined?[reg(name+" Logistics Support Regiment",n,"train")]:[
      co(name+" Ordnance Unit",n,"train"),co(name+" Supply Unit",n,"train"),
      (formed||mechanized)&&co(name+(mechanized?" Armored Transport Unit":" Transport Unit"),n,"train"),
      !mixed&&!formed?bn(name+" Medical Battalion",n,"medical"):co(name+" Medical Unit",n,"medical")];
    return formation(y,"div"+n,n,name+" "+type,japanese,station,armored?"armor":mechanized?"mech":mixed?"mixed":"inf",mixed?"brigade":"division",
      notes,sources,[group("Headquarters",[hq(station)]),group("Maneuver units",line),group("Artillery and antitank units",fires),
        group("Combat support",support),group("Logistics and medical units",services)]);
  }
  function combined(y,n){
    const okinawa=n===1,provisional=y===1972,station=okinawa?"Naha":"Zentsūji";
    const title=provisional?"Provisional 1st Combined Group":ord(n)+" Combined Brigade";
    const japanese=provisional?"臨時第1混成群":"第"+n+"混成団";
    const sources=okinawa?[wiki("第1混成団"),wiki("第1混成群"),wiki("第6高射特科群")]:[wiki("第2混成団"),wiki("第13師団_(陸上自衛隊)"),wiki("第15普通科連隊")];
    const notes=okinawa?[provisional?"The provisional group formed at Kita-Kumamoto in March and moved to Naha in October after Okinawa returned to Japan. The company breakdown below follows the group’s later organization.":
      "Western Army combined the 1st Combined Group and the 6th Antiaircraft Artillery Group under a brigade headquarters at Naha on 16 October 1973."]:
      ["The 13th Division transferred the 15th Infantry and portions of its tank and artillery units to this brigade on 25 March 1981. Its district covered Shikoku and Awaji Island."];
    if(n===2&&y===1990)notes.push("The tank unit disbanded in March as part of the shift of armor to Hokkaidō.");
    return formation(y,"div"+(okinawa?15:14),n,title,japanese,station,"mixed","brigade",notes,sources,okinawa?[
      !provisional&&group("Brigade headquarters",[hq(station)]),
      group(provisional?title:"1st Combined Group",[hq(station),co("301st Infantry Company",301,"inf"),co("302nd Infantry Company",302,"inf"),co("301st Engineer Company",301,"pioneer")]),
      !provisional&&group("6th Antiaircraft Artillery Group",[hq("Yoza"),...["Koza","Katsuren","Chinen","Minami-Yoza"].map((s,i)=>co(ord(323+i)+" Antiaircraft Battery",323+i,"aa",s)),
        co("306th Signal Company",306,"signal","Yoza"),co("107th Direct Support Unit",107,"train","Yoza")]),
      !provisional&&group("Aviation and support",[co("101st Aviation Squadron",101,"air","Naha Airfield"),bn("101st Logistics Support Unit",101,"train"),
        y>=1974&&co("Provisional Bomb Disposal Unit","EOD","pioneer")])
    ]:[
      group("Headquarters and infantry",[hq(station),infantry(y,14,15)]),
      group("Brigade troops",[y<1990&&co("Tank Unit","TK","armor","Nihonbara"),bn("Artillery Battalion","FA","art","Nihonbara"),
        unit("Antitank Unit","AT","at"),unit("Reconnaissance Platoon","REC","recon"),unit("Signal Platoon","SIG","signal"),
        co("Engineer Unit","EN","pioneer","Kōchi"),co("Logistics Support Company","LOG","train",station)])
    ]);
  }
  function airborne(y){
    const station="Narashino",full=y>=1958;
    const notes=[full?"On 25 June 1958 the 1st Airborne Brigade succeeded the 101st Airborne Battalion at Narashino.":
      "The Airborne Training Unit organized the 101st Airborne Battalion at Narashino on 25 January 1956."];
    if(y>=1960)notes.push(y<1973?"The airborne infantry group had a five-tank M24 element, designated a tank platoon in 1962.":"In 1973 the armored transport unit replaced the infantry group’s five M24 tanks with five Type 60 personnel carriers.");
    if(y>=1987)notes.push("The airborne infantry group added its fourth rifle company in March 1987.");
    return formation(y,"airborne1",full?1:101,full?"1st Airborne Brigade":"101st Airborne Battalion",full?"第1空挺団":"第101空挺大隊",
      station,"airborne",full?"brigade":"bn",notes,[wiki("第1空挺団_(陸上自衛隊)"),wiki("空挺普通科群")],full?[
        group("Headquarters and infantry",[hq(station),reg("Airborne Infantry Group","AB","airborne",station,y>=1987?4:3),
          y>=1960&&unit(y<1962?"Light Tank Section":y<1973?"Airborne Tank Platoon":"Airborne Armored Transport Unit",y<1973?"TK":"APC",y<1973?"armor":"mech")]),
        group("Airborne artillery and support",[bn("Airborne Artillery Battalion","FA","art"),co(y<1968?"Recoilless Rifle Unit":"Antitank Unit","AT","at"),
          co("Engineer Unit","EN","pioneer"),co("Medical Unit","MED","medical"),co("Administration Company","ADM","train"),
          co("Parachute Maintenance Company","RIG","train"),unit("Airborne Training Unit","TRG","inf")])
      ]:[group("Airborne Training Unit",[bn("101st Airborne Battalion",101,"airborne",station)])]);
  }
  function aviation(y){
    const full=y>=1968;
    return formation(y,"helo1",1,full?"1st Helicopter Brigade":"1st Helicopter Unit",full?"第1ヘリコプター団":"第1ヘリコプター隊",
      full?"Kisarazu":"Kasumigaura","air","brigade",
      [full?"The former Aviation School helicopter unit supplied the nucleus for the brigade in March 1968. Both transport units moved to Kisarazu that spring.":
        "The Aviation School formed its 1st Helicopter Unit at Akeno in March 1959 and moved the unit to Kasumigaura that month."],
      [wiki("第1ヘリコプター団")],[group(full?"Transport aviation":"Aviation School",full?[hq("Kisarazu"),bn("1st Helicopter Unit",1,"air"),bn("2nd Helicopter Unit",2,"air"),
        y>=1986&&co("Special Transport Squadron","VIP","air","Kisarazu")]:[co("1st Helicopter Unit",1,"air","Kasumigaura")])]);
  }
  function tanks(y){
    const brigade=y>=1974&&y<1981, early=y<1974;
    const name=brigade?"1st Tank Brigade":"1st Tank Group",station="Kita-Eniwa";
    return formation(y,"tank1",1,name,brigade?"第1戦車団":y<1962?"第1特車群":"第1戦車群",station,"armor","brigade",
      [early?"Northern Army formed the group at Kita-Eniwa in January 1956 with three separate tank battalions.":
        brigade?"On 1 August 1974 the 101st, 103rd and 104th Tank Battalions became three groups with five tank companies each.":
          "The brigade disbanded on 25 March 1981. Northern Army retained the 1st Tank Group. The 2nd and 3rd Groups became the 72nd and 73rd Tank Regiments of the 7th Division."],
      [wiki("第1戦車群"),wiki("第1戦車団_(陸上自衛隊)")],[group(early?"Tank battalions":brigade?"Tank groups":"Tank companies",
        [hq(station),...(early?[101,103,104].map(i=>bn(ord(i)+" Tank Battalion",i,"armor")):brigade?
          [1,2,3].map(i=>reg(ord(i)+" Tank Group",i,"armor",station,5)):[1,2,3,4,5].map(i=>co(ord(i)+" Tank Company",i,"armor")))])]);
  }
  function artillery(y){
    const station=y<1954?"Sapporo":y<1962?"Higashi-Chitose":"Kita-Chitose";
    return formation(y,"artillery1",1,y<1954?"Northern Army Artillery Brigade":"1st Artillery Brigade",y<1954?"北部方面特科団":"第1特科団",
      station,"art","brigade",[y<1954?"The National Safety Force organized the artillery brigade in October 1952 and moved its headquarters to Sapporo in December.":
        "The Northern Army Artillery Brigade took the designation 1st Artillery Brigade on 1 July 1954.",
        y>=1972?"The antiaircraft groups transferred to the new 1st Antiaircraft Brigade in March 1972.":"This chart separates brigade troops from the field artillery groups."],
      [wiki("第1特科団"),wiki("北部方面隊")],[group("Headquarters and field artillery",[hq(station),reg(y<1954?"1st Independent Artillery Group":"1st Artillery Group",1,"art",y<1954?"Chitose":"Kita-Chitose"),
        y<1954&&bn("61st Independent Artillery Battalion",61,"art",y===1952?"Takada":"Sapporo"),
        y>=1954&&y<1956&&bn("105th Artillery Battalion",105,"art"),y>=1954&&y<1956&&bn("113th Artillery Battalion",113,"art"),
        y>=1956&&reg("4th Artillery Group",4,"art","Higashi-Chitose"),
        y>=1969&&bn("125th Rocket Artillery Battalion",125,"art"),y>=1971&&bn("126th Rocket Artillery Battalion",126,"art",y<1978?"Higashi-Chitose":"Bibai")]),
        group("Brigade troops",[y>=1953&&co(y===1953?"1st Independent Observation Company":"301st Observation Company",y===1953?1:301,"recon"),
          y>=1954&&y<1962&&co("Brigade Aviation Unit","AV","air"),y>=1954&&y<1972&&reg("1st Antiaircraft Artillery Group",1,"aa")])]);
  }
  function antiaircraft(y,n){
    const station=n===1?"Higashi-Chitose":"Iizuka";
    return formation(y,"aa"+n,n,ord(n)+" Antiaircraft "+(y<1976?"":"Artillery ")+"Brigade","第"+n+(y<1976?"高射団":"高射特科団"),
      station,"aa","brigade",[n===1?"The 1st and 4th Antiaircraft Artillery Groups left the 1st Artillery Brigade in March 1972.":"Western Army established this headquarters at Iizuka in August 1973. The 7th Group joined in August 1974."],
      [wiki("第"+n+"高射特科団"),wiki(n===1?"第1特科団":"第3高射特科群")],
      [group("Headquarters and air defense groups",[hq(station),...(n===1?[[1,"Higashi-Chitose"],[4,"Nayoro"]]:
        y===1973?[[3,"Iizuka"]]:[[3,"Iizuka"],[7,"Takematsu"]]).map(([i,s])=>reg(ord(i)+" Antiaircraft Artillery Group",i,"aa",s)),
        n===2&&co("304th Target Drone Unit",304,"air",y<1978?"Kita-Kumamoto":"Iizuka"),
        n===1&&y>=1985&&co(y<1989?"301st Target Drone Unit":"101st Unmanned Reconnaissance Unit",y<1989?301:101,"air","Shizunai")])]);
  }
  function flights(y,a){
    if(y<[1954,1962,1962,1962,1956][a])return null;
    const base=["Okadama","Kasuminome",y>=1972?"Tachikawa":"Utsunomiya","Yao",y===1956?"Ozuki":y<1971?"Takumabaru":"Takayūbaru"][a];
    const stations=["",y>=1972?"Tachikawa":"Kasumigaura","Asahikawa","Yao","Metabaru","Obihiro",y>=1969?"Yamagata":"Kasuminome",
      "Okadama",y>=1971?"Takayūbaru":"Metabaru","Hachinohe","Akeno","Kita-Chitose","Kasumigaura","Hōfu"];
    const attack=({0:1,1:2,4:3})[a];
    return group(areaNames[a]+" Army Aviation Group",[
      unit("Aviation Headquarters","HQ","hq","list",base),
      ...(y<1962?[]:areas[a].filter(i=>i<=13).map(i=>co(ord(i)+" Aviation Squadron",i,"air",stations[i]))),
      y>=(a===2?1969:1968)&&bn("Army Helicopter Unit","HEL","air"),
      y>=[0,1986,1988,1990][attack]&&bn(ord(attack)+" Antitank Helicopter Unit",attack,"air",["","Obihiro","Hachinohe","Metabaru"][attack])
    ]);
  }

  // Brigade number by regional army. The 1970s conversion replaced construction
  // and engineer battalions with groups that reported directly to each brigade.
  const engineerIds=[3,2,1,4,5];
  function engineers(y,a){
    const n=engineerIds[a], station=["","Asaka",y<1963?"Sendai":"Funaoka","Minami-Eniwa","Ōkubo","Ogōri"][n];
    const conversion=[0,1972,1974,1976,1973,1973][n], converted=y>=conversion;
    const eq=[0,101,104,105,102,103][n];
    const sources=[wiki("第"+n+"施設団",ord(n)+" Engineer Brigade · chronology (Japanese)")];
    const notes=[areaNames[a]+" Army organized the "+ord(n)+" Engineer Brigade in August 1961."];
    const groups=[];
    if(!converted){
      const bns=[[],[[102,y<1971?"Asaka":"Zama"],[104,y<1962?"Asaka":"Utsunomiya"],[107,y<1962?"Katsuta":"Takada"]],
        [[103,"Funaoka"],[105,"Fukushima"]],[[102,"Iwamizawa"],[103,"Horobetsu"],[104,"Minami-Eniwa"]],
        [[101,"Toyokawa"],y>=1962&&[105,"Ōkubo"],[109,"Zentsūji"]],[[106,"Ogōri"],[108,y<1966?"Kokura":"Iizuka"]]][n];
      groups.push(group(n===3?"1st Engineer Group":n===5?"2nd Engineer Group":"Construction and engineer battalions",
        bns.filter(Boolean).map(([i,s])=>bn(ord(i)+(i<106&&n!==3&&!(i===105&&n===2)?" Construction":" Engineer")+" Battalion",i,"pioneer",s))));
    }else{
      notes.push("In "+conversion+" the brigade reorganized its battalions into groups. The cards include the numbered engineer companies and selected transport and equipment units.");
      // Group, HQ, first line company, equipment company, dump truck company, year of transfer or closure.
      const list=[[],[[3,"Zama",302,301,301,1984],[4,"Utsunomiya",305,306,308,1984],[5,"Takada",308,307,309,1984]],
        [[10,"Funaoka",326,304,312,1983],[11,"Fukushima",329,311,302,1983]],
        [[1,"Minami-Eniwa",332,302,303,1982],[12,"Iwamizawa",335,312,304,1982],[13,"Horobetsu",338,313,313,1982]],
        [[6,"Toyokawa",311,308,310,1985],[7,"Ōkubo",314,305,307,1986],[8,"Zentsūji",317,309,311,1985]],
        [[2,"Iizuka",320,310,306,1981],[9,"Ogōri",323,303,305,1981]]][n];
      const added={1:[1988,341,"Kushiro"],12:[1988,342,"Nayoro"],13:[1988,343,"Hakodate"],2:[1989,344,"Yufuin"],
        9:[1989,345,"Miyakonojō"],10:[1989,346,"Iwate"],11:[1989,347,"Akita"],6:[1990,348,"Gifu"],7:[1990,349,"Izumo"],8:[1990,350,"Sangenya"]};
      for(const [i,s,c,e,t,until] of list){
        const extra=added[i];
        sources.push(wiki("第"+i+"施設群",ord(i)+" Engineer Group · company history (Japanese)"));
        groups.push({...group(ord(i)+" Engineer Group",[hq(s),...[c,c+1,c+2].map(k=>co(ord(k)+" Engineer Company",k,"pioneer",s)),
          extra&&y>=extra[0]&&co(ord(extra[1])+" Engineer Company",extra[1],"pioneer",extra[2]),
          co(ord(e)+" Engineer Equipment Company",e,"pioneer"),y<until&&co(ord(t)+" Dump Truck Company",t,"train")]),
          short:String(i),kind:"pioneer",level:"reg"});
      }
    }
    const truck=[0,301,312,303,307,305][n];
    groups.unshift(group("Brigade headquarters and troops",[hq(station),converted&&(n!==3||y>=1980)&&unit(ord(eq)+" Engineer Equipment Unit",eq,"pioneer"),
      y>=[0,1984,1983,1982,1986,1981][n]&&co(ord(truck)+" Dump Truck Company",truck,"train"),
      n===5&&y>=1964&&y<1973&&co("302nd Bridging Company",302,"pioneer"),n===3&&y>=1976&&y<1980&&co("301st Bridging Company",301,"pioneer")]));
    return formation(y,"engineer"+n,n,ord(n)+" Engineer Brigade","第"+n+"施設団",station,"pioneer","brigade",notes,sources,groups);
  }


  function army(y,a,records){
    const name=areaNames[a]+" Army", jp=areaJp[a]+"方面隊";
    const link=id=>records.find(r=>r.id===id);
    const attached=areas[a].filter(i=>i!==4||y>=1956).map(i=>link("div"+i)).filter(Boolean);
    const specialists=[["artillery1","tank1","aa1"],[],["airborne1"],[],["aa2"]][a].map(link).filter(Boolean);
    const station=["Sapporo","Sendai","Ichigaya","Itami",y===1955?"Fukuoka":"Kengun"][a];
    const sources=[wiki(jp+(a===2?"_(陸上自衛隊)":""),name+" · unit assignments (Japanese)"),study(y<1954?12:33)];
    const dates=["The National Safety Force created the first regional army in October 1952.",
      "The new headquarters assumed responsibility for Tōhoku on 14 January 1960.",
      "The Eastern Army took command of the 1st District and the 1st Airborne Brigade in January 1960.",
      "The Middle Army opened with the 3rd District and 10th Combined Brigade in January 1960.",
      y===1955?"The headquarters formed in Fukuoka in December. It took command of 4th District and 8th Combined Brigade the next January.":
      "Western Army assumed command in January 1956. Its headquarters moved from Fukuoka to Kengun."];
    const notes=[dates[a]];
    if(y>=1962)notes.push("The regional aviation headquarters controls the numbered squadrons that support the divisions. Army troops below show selected combat and support units.");
    const troops=[hq(station)];
    const aa=(i,s)=>{sources.push(wiki("第"+i+"高射特科群"));troops.push(reg(ord(i)+" Antiaircraft Artillery Group",i,"aa",s));};
    if(a===0){
      if(y===1953)troops.push(bn("1st Independent Tank Battalion",1,"armor","Minami-Eniwa"));
      if(y>=1954&&y<1956){
        troops.push(infantry(y,0,18),bn("101st Tank Battalion",101,"armor","Kita-Eniwa"));
        sources.push(source18(),wiki("第1戦車群"));
      }
      if(y<1961)troops.push(reg(y<1954?"1st Independent Engineer Group":"1st Engineer Group",1,"pioneer","Minami-Eniwa"));
    }
    if(a===1){
      troops.push(reg("2nd Artillery Group",2,"art","Sendai"));
      if(y>=1973)aa(5,"Hachinohe");
    }
    if(a===2){
      if(y<1972)troops.push(bn("124th Artillery Battalion",124,"aa","Asaka"));
      if(y>=1966)aa(2,y<1967?"Asaka":"Matsudo");
      if(y===1972)aa(6,"Asaka");
      if(y===1960)troops.push(reg("1st Construction Group",1,"pioneer"));
    }
    if(a===3&&y>=1976)aa(8,"Aonohara");
    if(a===4&&y>=1956){
      troops.push(reg("3rd Artillery Group",3,"art",y<1957?"Maegawara":y<1977?"Beppu":"Yufuin"));
      if(y>=1971&&y<1973)aa(3,"Iizuka");
    }
    if(y>=1961)specialists.push(link("engineer"+engineerIds[a]));
    const signals=y>=[1960,1960,1983,1963,1960][a];
    const flightGroup=flights(y,a);
    if(flightGroup)sources.push(wiki(areaJp[a]+"方面航空隊"));
    const services=[
      signals&&bn("Army Signal "+(y>=1968?"Group":"Unit"),"SIG","signal"),
      a===4&&y>=1956&&y<1960&&bn("102nd Army Signal Battalion",102,"signal"),
      y>=1964&&bn("Army Ordnance Unit","ORD","train",["Shimamatsu","Sendai","Asaka","Katsura","Metabaru"][a]),
      y>=[1975,1976,1975,1976,1976][a]&&bn("Army Transport Unit","TR","train"),
      a===2&&y>=1969&&y<1975&&bn("101st Transport Battalion",101,"train")
    ];
    return formation(y,"army-"+areaIds[a],["N","NE","E","MA","W"][a],name+(y===1955&&a===4?" Headquarters":""),jp,station,"army","army",notes,sources,
      [group(y>=1962?"Divisions and combined brigades":"Districts and combined brigades",attached.map(ref)),group("Independent formations",specialists.map(ref)),
        group("Army headquarters and troops",troops),flightGroup,group("Signals and services",services)]);
  }
  function central(y,armies,records){
    const japan=y<1952?"警察予備隊総隊総監部":y<1954?"保安庁第一幕僚監部":"陸上幕僚監部";
    const subordinate=new Set(armies.flatMap(r=>r.groups.flatMap(g=>g.units.map(u=>u.link))));
    const notes=[y===1950?"An August ordinance created the National Police Reserve. The central headquarters and four regional headquarters followed in December.":
      y===1951?"The National Police Reserve organized its regiments in May 1951. The headquarters and battalions of a regiment sometimes served in different districts.":
      y<=1953?"The National Safety Force succeeded the police reserve in October 1952. Northern Army controlled the 2nd District, while the remaining districts reported centrally.":
      "The Japan Ground Self-Defense Force came into being on 1 July 1954. Several districts and combined brigades reported directly to national headquarters until five regional armies took shape in 1960."];
    return formation(y,"ground-hq","HQ",basis(y),japan,y<1956?"Etchūjima, Tokyo":"Kasumigaseki, Tokyo","command","army",
      notes,[wiki("陸上幕僚監部"),study(y<1952?7:y<1954?12:18),wiki(y<1952?"警察予備隊":y<1954?"保安隊":"陸上自衛隊")],
      [group("Regional commands",armies.map(ref)),group("Districts and separate formations",records.filter(r=>!subordinate.has(r.id)).map(ref))]);
  }

  window.JPGroundEarly=year=>{
    const y=Number(year);
    if(!Number.isInteger(y)||y<1950||y>1990)return [];
    const records=[];
    for(let n=1;n<=13;n++)if(y>=origins[n])records.push(division(y,n));
    if(y>=1972)records.push(combined(y,1));
    if(y>=1981)records.push(combined(y,2));
    if(y>=1956)records.push(airborne(y));
    if(y>=1959)records.push(aviation(y));
    if(y>=1956)records.push(tanks(y));
    if(y>=1952)records.push(artillery(y));
    if(y>=1972)records.push(antiaircraft(y,1));
    if(y>=1973)records.push(antiaircraft(y,2));
    if(y>=1961)for(let a=0;a<5;a++)records.push(engineers(y,a));
    const armies=[0,1,2,3,4].filter(a=>y>=[1952,1960,1960,1960,1955][a]).map(a=>army(y,a,records));
    return [...(y<1960?[central(y,armies,records)]:[]),...armies,...records];
  };
})();
