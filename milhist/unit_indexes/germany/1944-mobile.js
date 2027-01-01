"use strict";
// Divisional rosters from Tessin and Lexikon der Wehrmacht. Western returns
// use Niehorster's Normandy charts. Dates identify the organization shown.
// Equipment codes describe illustrative company tables, not tank returns.
(() => {
  const list=window.DEMobile44=[];
  const add=d=>list.push({mobile44:true,mobile43:true,extra:[],field:false,armored:[],...d});
  const ord=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const tess=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const west=id=>"http://niehorster.org/011_germany/44-oob/44-06-01_neptune/divisons/div_"+id+".html";
  const allocations="https://www.panther1944.de/index.php/en/sdkfz-171-pzkpfwg-panther/truppenteile/panther-zuweisungslisten/panther-zuweisungsliste-1944";
  const summer="Summer 1944",june="1 June 1944",east="Eastern Front";
  const norm=(id,commander,higher)=>({date:june,commander,higher,source:west(id)});
  // [battalion, first company, equipment codes, optional regiment, status].
  // P Panther, M Panzer IV, S StuG, J Jagdpanzer, T Tiger, F French light/medium.
  const pair=()=>[["I",1,"PPPP"],["II",5,"MMMM"]];
  const second=()=>[["II",5,"MMMM"]];
  const tankBn=no=>({tank:no,tankSolo:true,tankRows:[["",1,"SSS"]]});
  // Support numbers follow artillery, flak, antitank, engineer, signal,
  // supply and reconnaissance. Each space separates artillery battalions.
  const support=(art,flak,at,pioneer,signal,svc,recon)=>({art,flak,at,pioneer,signal,svc,recon});
  const panzer={battalions:2,art44:"wwu lll ghh",aa44:"HHL",at44:"jjt",scout44:"wcaah",eng44:"mmaB",fieldCompanies:4};
  const motor={battalions:3,art44:"LLL LLL GHH",aa44:"HHL",at44:"ggt",scout44:"rrrh",eng44:"mmmB",fieldCompanies:4};
  const late={art44:"wwu LL hhh",late:true};
  function pz(n,tank,reg,nums,note,opts={}){
    const history=lex+"Panzerdivisionen/"+n+"PD-R.htm";
    add({id:n+"pz",n,type:"panzer",date:summer,higher:east,reg,armored:["0.1"],tank,tankRows:pair(),note,
      ...panzer,...support(...nums),recon:nums[6]||n,
      source:history,source2:opts.source?history:allocations,source3:tess(1,214),...opts});
  }
  pz(1,1,[1,113],[73,299,37,37,37,81],
    "The division fought in Galicia before moving to Hungary. Its Panther battalion was temporarily separated during the Slovak uprising.",
    {armored:["1.1"],source3:tess(2,42)});
  pz(2,3,[2,304],[74,273,38,38,38,82],
    "The June chart lists 94 operational Panzer IVs and 67 Panthers. I/2 was the armored infantry battalion. The 301st Radio-Control Tank Battalion appears as an attachment.",
    {...norm("pz-002","Heinrich von Lüttwitz","Courcelles · France"),aa44:"HHLL",at44:"jjj",remote:301});
  pz(3,6,[3,394],[75,314,543,39,39,83],
    "I/6 served with Panzer Lehr in France. The division retained II/6 in the east.",
    {tankRows:second(),related:["lehr"],source3:tess(3,33)});
  pz(4,35,[12,33],[103,290,49,79,79,84],
    "The tank battalions exchanged designations in May. The Panther battalion appears here as I/35.",
    {date:"June 1944",source3:tess(5,56)});
  pz(5,31,[13,14],[116,288,53,89,77,85],
    "The division moved from Ukraine to Belarus in June. The third battalion assigned on paper remained outside the field regiment.",
    {date:"July 1944",source3:tess(5,15)});
  pz(6,11,[4,114],[76,298,41,57,82,57],
    "The regimental staff and II/11 refitted at Bergen. The attached Panther battalion came from Großdeutschland.",
    {date:"July 1944",tankRows:[["I",1,"PPPP","GD","Attached"]],related:["gd"],source3:tess(3,216)});
  pz(7,25,[6,7],[78,296,42,58,83,58],
    "The chart follows the summer reorganization of Panzer Regiment 25. I/25 received Panthers in July.",
    {date:"August 1944"});
  pz(8,10,[8,28],[80,286,43,59,84,59],
    "The autumn organization follows the conversion of I/10 to Panthers. The tank regiment went through further rebuilding late in the year.",
    {...late,date:"October 1944",source3:tess(3,184)});
  pz(9,33,[10,11],[102,287,50,86,85,60],
    "Reserve Panzer Division 155 contributed to the refit. I/33 reported 57 operational Panzer IVs. II/33 trained on Panthers at Mailly-le-Camp. The division lacked its self-propelled 105 mm howitzers.",
    {...norm("pz-009","Erwin Jolasse","Avignon · France"),tankRows:[["I",1,"MMMM"],["II",5,"PPPP",33,"Training"]],related:["155rpz"]});
  pz(11,15,[110,111],[119,277,61,209,89,61],
    "Reserve Panzer Division 273 helped rebuild the division. II/15 had 61 operational Panzer IVs. I/15 remained on the Eastern Front. Antitank weapons included captured equipment.",
    {...norm("pz-011","Wend von Wietersheim","Bordeaux · France"),tankRows:second(),related:["273rpz"],art44:"wuw lll ghh",at44:"sst"});
  pz(12,29,[5,25],[2,303,2,32,2,2],
    "The division fought on the northern sector of the Eastern Front. II/29 provided the field regiment’s tank companies while I/29 was detached.",
    {tankRows:second(),source3:tess(4,287)});
  pz(13,4,[66,93],[13,271,13,4,13,13],
    "The Panther battalion I/4 was in Italy. II/4 served with the division in Romania before the August losses and subsequent rebuilding in Hungary.",
    {date:"July 1944",higher:"Romania",tankRows:second(),source3:tess(2,257)});
  pz(14,36,[103,108],[4,276,4,13,4,4],
    "The regiment used I and III Battalions. The Panther companies retained numbers 1–3. Companies 7–9 illustrate the mix of tanks and assault guns in III/36.",
    {date:"Autumn 1944",...late,tankRows:[["I",1,"PPP"],["III",7,"MMS"]],source3:tess(5,67)});
  pz(16,2,[64,79],[16,274,16,16,16,16],
    "The XXIV Panzer Corps table shows four Panther and four Panzer IV companies at a planned 17 vehicles each.",
    {date:"22 April 1944",higher:"XXIV Panzer Corps · Eastern Front"});
  pz(17,39,[40,63],[27,297,27,27,27,27],
    "The corps plan provided for two tank battalions. II/39 actually fielded Companies 4–7. The Panther battalion did not join until 1945.",
    {date:"22 April 1944",higher:"XXIV Panzer Corps · Eastern Front",tankRows:[["II",4,"MMMM"]],source3:tess(5,91)});
  pz(19,27,[73,74],[19,272,19,19,19,19],
    "The division refitted in the Netherlands before returning east. Its Panther battalion received vehicles during the summer refit.",
    {date:"August 1944",higher:"Poland"});
  pz(20,21,[59,112],[92,295,92,92,92,92],
    "The former Panzer Battalion 21 became I/21. II/21 came from Panzer Battalion 2101 with Panthers and tank destroyers. Its companies took numbers 5–8.",
    {date:"October 1944",...late,tankRows:[["I",1,"MMM"],["II",5,"PPPJ"]],source3:tess(4,173)});
  pz(21,100,[125,192],[155,305,200,220,200,200],
    "Panzer Regiment 100, later 22, reported 98 long-gun and six short-gun Panzer IVs and 35 SOMUA tanks. Both first infantry battalions had carriers. French conversions equipped the artillery and Assault Gun Battalion 200.",
    {...norm("pz-021","Edgar Feuchtinger","Saint-Pierre-sur-Dives · Normandy"),armored:["0.1","1.1"],
      tankRows:[["I",1,"MMMM"],["II",5,"FFFM"]],art44:"vvl xxz xxz",at44:"ee",frenchAssault:200});
  pz(23,23,[126,128],[128,278,128,51,128,128],
    "The Panther companies served in II/23. I/23 operated Panzer IVs. The regiment also had a ninth company of heavy infantry guns.",
    {tankRows:[["I",1,"MMMM"],["II",5,"PPPP"]],tankIG:9,source3:tess(4,208)});
  pz(24,24,[21,26],[89,283,40,40,86,40],
    "The Panther battalion I/24 served in France. III/24 retained Companies 9–12 in the east with a mixture of tanks and assault guns. The company split is illustrative.",
    {tankRows:[["III",9,"MMSS"]],source3:tess(4,224)});
  pz(25,9,[146,147],[91,279,87,87,87,87,87],
    "Panzer Division Norwegen contributed to the reconstruction. On 6 November, Battalions 2104 and 2111 became I and II of Panzer Regiment 9. Their companies ran from 1 to 3 and 4 to 7.",
    {...late,date:"November 1944",higher:"Narew · Poland",related:["norwegen"],tankRows:[["I",1,"ppp"],["II",4,"mmmm"]],source3:tess(3,150)});
  pz(26,26,[9,67],[93,304,51,93,93,93],
    "The division fought in Italy with II/26. The Panther battalion I/26 operated separately in the east.",
    {tankRows:second(),higher:"Italy",source3:tess(4,252)});
  pz(116,16,[60,156],[146,281,228,675,228,666],
    "The 16th Panzergrenadier and 179th Reserve Panzer Divisions provided the parent formations. II/16 had 55 long-gun and three short-gun Panzer IVs. I/16 trained at Grafenwöhr.",
    {...norm("pz-116","Gerhard von Schwerin","Bernouville · France"),badge:"pz116",related:["16pg","179rpz"],tankRows:[["I",1,"PPPP",16,"Training"],["II",5,"MMMM"]]});
  add({id:"lehr",n:0,type:"panzer",short:"L",badge:"lehr",title:"Panzer Lehr Division",german:"Panzer-Lehr-Division",
    ...panzer,...support(130,311,130,130,130,130,130),...norm("pz-lehr","Fritz Bayerlein","Nogent-le-Rotrou · France"),
    reg:[901,902],armored:["0.1","0.2","1.1","1.2"],tank:130,tankRows:[["I",1,"PPPP",6,"Attached"],["II",5,"MMMM"]],
    art44:"wwu lll rrr",remote:316,related:["3pz"],source2:tess(14,283),source3:tess(3,33),
    note:"All four infantry battalions had armored carriers. The return shows 97 Panzer IVs and 86 Panthers, the latter with I/6 from the 3rd Panzer Division. Company 316 combined radio-controlled demolition vehicles with assault guns and five Tiger IIs."});
  add({id:"norwegen",n:0,type:"panzer",short:"N",badge:"norwegen",title:"Panzer Division Norwegen",german:"Panzer-Division Norwegen",
    date:"11 June 1944",higher:"Army Norway",commander:"Reinhold Gothsche",reg:["Panzergrenadier Regiment Norwegen"],battalions:3,tank:"N",tankSolo:true,tankRows:[["",1,"FFF"]],
    art:"N",art44:"lll",at:"N",at44:"tt",pioneer:"N",eng44:"mm",signal:"N",svc:"Supply Troops Norwegen",limited:true,related:["25pz"],
    source:tess(14,186),source2:lex+"Panzerdivisionen/NorPD-R.htm",
    note:"The formation kept captured French vehicles when the 25th Panzer Division left Norway. It remained at brigade strength until disbandment on 1 July. Parts helped rebuild the 25th. The tank battalion became Panzer Battalion 2103."});
  add({id:"tatra",n:0,type:"panzer",short:"Ta",badge:"tatra",title:"Panzer Division Tatra",german:"Panzer-Division Tatra",
    alias:"Panzer-Feldausbildungs-Division Tatra",date:"October 1944",higher:"Slovakia",reg:[82,85],battalions:2,
    trainingBns:[[2,10],[13,"30/51"]],tank:4,tankSolo:true,tankRows:[["",1,"m"]],art:"Ta",art44:"lll",at:8,at44:"t",
    pioneer:"Ta",eng44:"mm",limited:true,related:["nr178"],extra:["1st and 2nd Companies, Grenadier Training Battalion I/482"],
    note:"Replacement and training units supplied two regiments. Each training battalion numbered its companies 1–4. The tank and antitank units each contributed a single company. The division became a field training division in December.",
    source:tess(14,249),source2:tess(7,207),source3:lex+"Panzerdivisionen/PDTatra-R.htm"});
  function pg(n,reg,tank,flak,recon,date,higher,note,opts={}){
    add({id:n+"pg",n,type:"mot",code:"PzG",title:ord(n)+" Panzergrenadier Division",german:n+". Panzergrenadier-Division",
      date,higher,note,reg,...motor,...tankBn(tank),...support(n,flak,n,n,n,n,recon),aa44:flak?"HHL":"",
      source:lex+"Panzergrenadierdivisionen/"+n+"PGD-R.htm",source2:tess(1,203),...opts});
  }
  pg(3,[8,29],103,312,103,"Summer 1944","Italy",
    "Regiments 8 and 29 fought in Italy before the move to the Western Front. Panzer Battalion 103 used assault guns.",
    {source:tess(2,179),source2:tess(2,180)});
  pg(10,[20,41],7,0,10,"Summer 1944","Romania",
    "The summer organization precedes the division’s destruction in Romania and its reconstruction in the autumn.");
  pg(15,[104,115],115,315,115,"Autumn 1944","Western Front",
    "The two-regiment organization retained artillery and support units of the 33 series. The tank and reconnaissance battalions both carried 115.",
    {...support(33,315,33,33,33,33,115),badge:"pg15"});
  pg(16,[60,156],116,281,116,"March 1944","Reorganization in France",
    "The two infantry regiments and division staff formed the nucleus of the 116th Panzer Division. The chart shows the organization before conversion.",
    {...support(146,281,228,675,228,66,116),badge:"pg16",related:["116pz","179rpz"],art44:"lll lll ghh"});
  pg(18,[30,51],118,300,118,"Autumn 1944","East Prussia",
    "The rebuilt division retained Regiments 30 and 51. An earlier plan had called for just one infantry regiment.");
  pg(20,[76,90],8,284,120,"Autumn 1944","Poland",
    "The infantry regiments retained their old numbers. The division’s armored component was Panzer Battalion 8.");
  pg(25,[35,119],5,292,125,"December 1944","Western Front",
    "The December reconstruction restored Regiment 119 and Panzer Battalion 5. The smaller October battle group had only Regiment 35.");
  pg(29,[15,71],29,29,129,"Autumn 1944","Italy",
    "The division served in Italy. Its two motorized regiments kept numbers 15 and 71. Reconnaissance Battalion 129 retained the older numbering.");
  pg(90,[200,361],190,0,190,"Autumn 1944","Italy",
    "The division retained Regiments 200 and 361 after the loss of Regiment 155 in 1943. Most divisional troops carried number 190.",
    {...support(190,0,190,190,190,190,190),badge:"af90"});
  add({id:"gd",n:0,type:"mot",short:"GD",badge:"gd",title:"Panzergrenadier Division Großdeutschland",german:"Panzergrenadier-Division Großdeutschland",
    date:"July 1944",higher:"Romania",reg:["Panzergrenadier Regiment Großdeutschland","Panzerfüsilier Regiment Großdeutschland"],
    ...panzer,...support("GD","GD","GD","GD","GD","GD","GD"),battalions:3,armored:["0.1"],tank:"GD",
    tankRows:[["II",5,"MMMM"],["III",9,"TTT"]],art44:"wwu lll lll ghh",assault:"GD",
    related:["6pz","brandenburg"],source:lex+"Panzergrenadierdivisionen/PGDGD-R.htm",source2:tess(3,216),
    note:"The tank regiment included a heavy Tiger battalion. I/GD served with the 6th Panzer Division during the summer. The division later formed part of Panzer Corps Großdeutschland alongside Brandenburg."});
  const fh={n:0,short:"FH",badge:"in60",...support("FH","FH","FH","FH","FH","FH","FH"),source:tess(14,85),source2:tess(14,86)};
  add({...fh,id:"fhh",type:"mot",code:"PzG",title:"Panzergrenadier Division Feldherrnhalle",german:"Panzergrenadier-Division Feldherrnhalle",
    date:"June 1944",higher:"Army Group Centre",reg:["Grenadier Regiment Feldherrnhalle","Fusilier Regiment Feldherrnhalle"],
    ...motor,...tankBn("FH"),related:["fhh-pz"],art44:"lll lll ghh",
    note:"The division expanded its antitank company into a battalion in June. It was destroyed near Minsk in July. A new formation took the name later in the year."});
  add({...fh,id:"fhh-pz",badge:"fhhpz",type:"panzer",title:"Panzer Division Feldherrnhalle",german:"Panzer-Division Feldherrnhalle",
    date:"27 November 1944",higher:"Hungary",reg:["Panzergrenadier Regiment Feldherrnhalle"],
    ...panzer,...late,armored:["0.1"],tank:"FH",tankRows:pair(),related:["fhh","13pz"],
    note:"Rebuilt around Panzer Brigade 109, this formation received its Panzer division title in November. The new organization had one infantry regiment and a two-battalion tank regiment. Equipment follows the establishment."});
  add({id:"1kos",n:1,type:"cavalry",short:"1 K",badge:"kos1",title:"1st Cossack Cavalry Division",german:"1. Kosaken-Kavallerie-Division",
    date:"Summer 1944",commander:"Helmuth von Pannwitz",higher:"Croatia",reg:["1st Don","2nd Siberian","3rd Composite","4th Kuban","5th Don","6th Terek"].map(n=>n+" Cossack Cavalry Regiment"),
    rifle43:"mounted",battalions:2,art:"Don / Kuban",art43:"cc cc",recon:55,scout43:"bbb",pioneer:55,eng43:"mm",signal:55,svc:55,
    note:"The Army formation had two brigades of three mounted regiments. Each brigade had a horse artillery battalion. The two brigades supplied the divisions forming under Waffen-SS control in December.",
    source:tess(2,50),source2:tess(2,51),source3:"local:kos"});
  // The December entries in Tessin II place Regiment 4 with the first
  // division and Regiment 3 with the second. This differs from the brigades.
  for(const [n,regNos,regions,page] of [[1,[1,2,4],["Don","Siberian","Kuban"],93],[2,[3,5,6],["Kuban","Don","Terek"],162]]){
    add({id:"ss"+n+"kos",n,type:"sscavalry",mark:"recon",short:n+" K",code:"Kos.",rifle43:"mounted",
      title:ord(n)+" Cossack Cavalry Division (Waffen-SS)",german:n+". Kosaken-Kavallerie-Division",
      date:"December 1944",higher:"Croatia · Forming",cossackNos:regNos,related:["1kos"],battalions:2,
      reg:regNos.map((no,i)=>ord(no)+" "+regions[i]+" Cossack Cavalry Regiment"),
      note:"The "+ord(n)+" Army Cossack Brigade provided the nucleus. The regimental assignments follow Tessin’s December listing. The squadrons illustrate the inherited Army organization. Corps headquarters followed in February 1945.",
      source:tess(2,page),source2:tess(2,n===1?261:193),source3:tess(4,16),source4:"local:kos"});
  }
  // Waffen-SS. Separate the temporary August designations from the later
  // divisions using the same numbers. Forming units use illustrative tables.
  const ssID=["","sslah","ssreich","sstotenkopf","sspolizei","sswiking","ssnord","ssprinz","sscav"];
  const ssPages=[0,87,157,225,288,334,57,95,131,168,200,235,269,295,325,32,58,88,119,138,161,184,200,215,231,245,259,270,281,291,302,21];
  const ssReplacement={1:0,3:6,4:5,6:2,9:5,10:5,11:5,12:9,14:5,15:5,16:5,17:3,18:5,19:5,21:4,25:5,27:4,28:0,30:0,31:5};
  const ssNames={
    panzer:["Panzer","SS-Panzer-Division"],motor:["Panzergrenadier","SS-Panzergrenadier-Division"],
    volunteer:["Volunteer Panzergrenadier","SS-Freiwilligen-Panzergrenadier-Division"],
    police:["Police Panzergrenadier","SS-Polizei-Panzergrenadier-Division"],
    mountain:["Mountain","SS-Gebirgs-Division"],mountVolunteer:["Volunteer Mountain","SS-Freiwilligen-Gebirgs-Division"],
    mountWaffen:["Waffen Mountain","Waffen-Gebirgs-Division der SS"],
    cavalry:["Cavalry","SS-Kavallerie-Division"],horseVolunteer:["Volunteer Cavalry","SS-Freiwilligen-Kavallerie-Division"],
    grenadier:["Waffen Grenadier","Waffen-Grenadier-Division der SS"],foot:["Volunteer Grenadier","SS-Freiwilligen-Grenadier-Division"]
  };
  function ss(n,form,name,reg,date,higher,note,opts={}){
    const [en,de]=ssNames[form],suffix=name?" "+name:"";
    const vol=n<=5?2:n<=14?3:n===31?5:4,page=ssPages[n];
    const type=en.includes("Mountain")?"ssmountain":en.includes("Cavalry")?"sscavalry":form==="foot"||form==="grenadier"?"ssinf":"ss";
    const armor=form==="panzer";
    const base=armor?{...panzer,battalions:3,tank:n,tankRows:pair(),armored:["1.3"],art44:"wwu lll hhhg",aa44:"HHHDD"}:
      type==="ss"?{...motor,...tankBn(n),art44:"lll lll lll ghh"}:
      type==="ssmountain"?{battalions:3,art44:"ggg ggg lll hhh",at44:"ttt",scout44:"bbbh",eng44:"fff",fieldCompanies:4}:
      type==="sscavalry"?{battalions:1,art44:"ccc ccc lll",at44:"ggt",scout44:"bbbh",eng44:"ff",aa44:"HHL"}:
      {battalions:2,art44:"lll lll lll hhh",at44:"tga",scout44:"bbbh",eng44:"fff",fieldCompanies:4};
    const mark=type==="sscavalry"?"recon":type==="ssmountain"?"mountain":type==="ssinf"?"infantry":armor?"tank":"motor";
    const rifle43=type==="sscavalry"?"mounted":type==="ss"?"motor":"foot";
    add({id:ssID[n]||"ss"+n,n,type,reg,date,higher,note,mark,rifle43,ssArmor:armor,...support(n,n,n,n,n,n,n),...base,
      fieldCompanies:ssReplacement[n]??base.fieldCompanies,
      title:ord(n)+" SS "+en+" Division"+suffix,german:n+". "+de+suffix,source:tess(vol,page),source2:tess(vol,page+1),
      ...(opts.source?{source3:tess(vol,page)}:{}),...opts});
  }
  ss(1,"panzer","Leibstandarte SS Adolf Hitler",[1,2],june,"Belgium",
    "The June chart lists 42 Panzer IVs and 38 Panthers. III/2 had the armored infantry carriers. A rocket battalion reinforced the three gun battalions.",
    {...norm("ss-01","Theodor Wisch","Belgium"),short:"LAH",art44:"LLL wuw hhhg nnnn",at44:"SSS",scout44:"wcaahh",eng44:"mmmaB"});
  ss(2,"panzer","Das Reich",[3,4],june,"France",
    "Regiments 3 and 4 were Deutschland and Der Führer. The return shows 44 Panthers and 25 Panzer IVs. The assault gun element included 13 attached vehicles.",
    {...norm("ss-02","Heinz Lammerding","Southern France"),at44:"sss",regNames:["Deutschland","Der Führer"]});
  ss(3,"panzer","Totenkopf",[5,6],summer,east,
    "Regiments 5 and 6 bore the names Thule and Theodor Eicke. The tank regiment retained a separate heavy Tiger company.",
    {regNames:["Thule","Theodor Eicke"],tankTiger:9,assault:3});
  ss(4,"police","",[7,8],summer,"Greece",
    "The division retained SS Police Panzergrenadier Regiments 7 and 8 and the divisional units numbered 4.",
    {aa44:"HL",scout44:"wcaah",source3:tess(2,291)});
  ss(5,"panzer","Wiking",[9,10],summer,"Poland",
    "Regiments 9 and 10 were Germania and Westland. II/5 was the Panther battalion. The division rebuilt after the fighting around Korsun.",
    {regNames:["Germania","Westland"],tankRows:[["I",1,"MMMM"],["II",5,"PPPP"]]});
  ss(6,"mountain","Nord",[11,12],summer,"Northern Finland",
    "Regiment 12 received the name Michael Gaißmair on 21 June. The division withdrew through Norway later in the year.",
    {aa44:"HHL",regNames:["Reinhard Heydrich","Michael Gaißmair"],ski:true,companiesPerBn:5,source3:tess(3,236),source4:tess(3,270)});
  ss(7,"mountVolunteer","Prinz Eugen",[13,14],summer,"Yugoslavia",
    "The two mountain regiments carried numbers 13 and 14. The former divisional reconnaissance battalion had transferred to V SS Mountain Corps.",
    {battalions:3,art44:"gg gg gg hhh",scout44:"",aa44:"HHL",extra:["SS Tank Company Prinz Eugen"],source3:tess(3,296),source4:tess(3,326)});
  ss(8,"cavalry","Florian Geyer",[15,16,18],"Autumn 1944","Hungary",
    "The division transferred Regiment 17 to the 22nd SS Cavalry Division. Its assault guns joined the antitank battalion in June.",
    {related:["ss22"],source:tess(3,132),source2:tess(3,133),source3:tess(4,33)});
  ss(9,"panzer","Hohenstaufen",[19,20],"June 1944","II SS Panzer Corps · Normandy",
    "The division moved west in June. II/9 combined Panzer IVs and assault guns. I/9 trained separately with Panthers. The company mix is illustrative.",
    {tankRows:[["I",1,"PPPP",9,"Training"],["II",5,"MMSS"]]});
  ss(10,"panzer","Frundsberg",[21,22],"June 1944","II SS Panzer Corps · Normandy",
    "II/10 provided a mixture of Panzer IVs and assault guns. The Panther battalion remained away from the division during the Normandy fighting.",
    {tankRows:[["II",5,"MMSS"]]});
  ss(11,"volunteer","Nordland",[23,24],summer,"Narva · Estonia",
    "The Norwegian and Danish regiments retained numbers 23 and 24. The armored battalion later bore the name Hermann von Salza.",
    {regNames:["Norge","Danmark"]});
  ss(12,"panzer","Hitlerjugend",[25,26],june,"France",
    "The return lists 91 Panzer IVs and 48 Panthers. III/26 was armored. The planned rocket unit is excluded. The antitank battalion used self-propelled guns.",
    {...norm("ss-12","Fritz Witt","Western France"),at44:"sss"});
  ss(13,"mountWaffen","Handschar (1st Croatian)",[27,28],summer,"Bosnia",
    "The division took its Waffen mountain title in June. Regiments 27 and 28 were the first and second Croatian mountain regiments.",
    {aa44:"HHL",art44:"gg gg gg hhh",related:["ss21","ss23"],source3:tess(4,270),source4:tess(4,282)});
  ss(14,"grenadier","(1st Galician)",[29,30,31],"Autumn 1944","Rebuilding after Brody",
    "The formation retained the numbers 29–31 under the Waffen Grenadier designation introduced in August. The antiaircraft battalion was not reconstituted after Brody.");
  ss(15,"grenadier","(1st Latvian)",[32,33,34],"June 1944","Army Group North",
    "The regiments appear to have retained their third battalions. In July survivors joined the 19th Division before the 15th reformed in West Prussia.",
    {battalions:3,related:["ss19"]});
  ss(16,"motor","Reichsführer-SS",[35,36],summer,"Italy",
    "The former assault brigade expanded into a division with Regiments 35 and 36. The armored component was a single battalion.");
  ss(17,"motor","Götz von Berlichingen",[37,38],june,"France",
    "The division had no tank regiment. Assault guns equipped its armored component. The artillery had three two-battery light battalions and a heavy battalion. In September the infantry received remnants of Brigades 49 and 51.",
    {...norm("ss-17","Werner Ostendorff","Western France"),art44:"ll ll ll hhg",at44:"",related:["ss26","ss27-pz"]});
  ss(18,"volunteer","Horst Wessel",[39,40],summer,"Hungary",
    "The former 1st SS Infantry Brigade supplied the two infantry regiments and elements of the divisional troops.");
  ss(19,"grenadier","(2nd Latvian)",[42,43,44],"June 1944","Army Group North",
    "The former 2nd Latvian Brigade supplied the nucleus of the division. Third battalions from Regiments 42 and 43 formed Regiment 44. The initial establishment provided only one antitank company.",
    {at44:"t",aa44:"HHL",related:["ss15"]});
  ss(20,"grenadier","(1st Estonian)",[45,46,47],"Spring 1944","Estonia",
    "The 3rd Estonian Brigade expanded into a division. Regiments 45 and 46 supplied the two battalions of Regiment 47. The former Narwa battalion became the divisional fusiliers.",
    {aa44:"HHL"});
  ss(21,"mountWaffen","Skanderbeg (1st Albanian)",[50,51],"October 1944","Kosovo",
    "Regimental numbers 50 and 51 appear in the October listing. The chart shows the intended organization. The division never reached full strength and contracted to a regimental group.",
    {related:["ss13"],signalCompanies:3,companiesPerBn:5,source3:tess(5,183)});
  ss(22,"horseVolunteer","Maria Theresia",[52,53,17],"December 1944","Budapest · Hungary",
    "Regiment 17 transferred from the 8th SS Cavalry Division and retained its number in the organization charts. The planned number 54 does not appear there.",
    {related:["sscav"],source3:tess(5,193),scout44:"wcaah",eng44:"fff"});
  ss(23,"mountWaffen","Kama (2nd Croatian)",[55,56],"Summer 1944","Southern Hungary · Forming",
    "The chart follows the individual unit entries in Tessin, including the 23rd Artillery Regiment. Each infantry regiment planned four battalions with 22 companies. Formation stopped in September. Personnel went to the 13th and 31st Divisions.",
    {related:["ss13","ss31"],battalions:4,companiesPerBn:[6,6,6,4],art44:"gg gg gg hhh",source3:tess(4,217),source4:tess(5,212),source5:tess(5,219)});
  ss(24,"mountWaffen","Karstjäger",[59],"Autumn 1944","Adriatic Littoral",
    "Only Regiment 59 formed. Regiment 60 remained a proposal. The artillery reached a single battalion with three batteries. The engineers and signals each supplied a company.",
    {art44:"ggg",at44:"",scout44:"",eng44:"f",signalCompanies:1,fieldCompanies:0,svc:0,limited:true,source3:tess(5,241)});
  ss(25,"grenadier","Hunyadi (1st Hungarian)",[61,62,63],"November 1944","Hungary · Forming",
    "The November organization called for three two-battalion infantry regiments and an artillery regiment of four battalions.",
    {eng44:"ff"});
  // The original brigade strengths and temporary divisional titles must not
  // generate full-strength Panzer divisions for August.
  for(const [n,brigade,recipient] of [[26,49,37],[27,51,38]]){
    ss(n,"panzer","",[brigade],"10 August 1944","Champagne · France",
      "SS Panzergrenadier Brigade "+brigade+" briefly received a division title. It remained at brigade strength until 8 September. Its survivors reinforced Regiment "+recipient+" of the 17th SS Division. The chart illustrates the brigade’s infantry.",
      {id:n===26?"ss26":"ss27-pz",badge:"ss"+n+"pz",brigade,related:["ss17"],limited:true,battalions:n===26?3:2,armored:[],
        tank:0,tankRows:[],art:brigade,art44:"lll",at44:"",scout44:"",eng44:"",aa44:"",signal:0,svc:0,fieldCompanies:0,
        source2:tess(5,n===26?170:183)});
  }
  ss(27,"foot","Langemarck",[66,67,68],"19 October 1944","Soltau · Forming",
    "The Flemish assault brigade provided the nucleus of this infantry division. It was unrelated to the temporary August Panzer designation. The chart follows the individual regimental entries, including two battalions for Regiment 68.",
    {art44:"ppp ll ll hh",artNumbers:[1,4,7,10],eng44:"ff",related:["ss27-pz"],source3:tess(5,282),source4:tess(5,287),source5:tess(5,294)});
  ss(28,"foot","Wallonien",[69,70],"19 October 1944","Southern Hanover · Forming",
    "The Walloon assault brigade expanded into two identifiable regiments. The planned Regiment 71 received no field post numbers. Only II and III of the artillery are shown.",
    {art44:"ll ll",artStart:2,artNumbers:[4,7],eng44:"ff",source3:tess(5,300),source4:tess(5,306)});
  ss(29,"grenadier","(1st Russian)",[72,73,74],"August 1944","Proposed · Kaminski Brigade",
    "The order allocated three regimental numbers to a proposed expansion of the Kaminski brigade. The division never formed. The chart stops at the proposed regiments. The later Italian formation received this number in 1945.",
    {proposal:true,planned:true,battalions:0,art:0,art44:"",at44:"",scout44:"",eng44:"",signal:0,svc:0,fieldCompanies:0});
  ss(30,"grenadier","(2nd Russian)",[75,76,77],"August 1944","Belfort · France",
    "The initial order reorganized Brigade Siegling into three two-battalion regiments. An October order called for a third battalion in each. The engineers and signals each had one company.",
    {art44:"lll lll",at44:"",eng44:"f",signalCompanies:1});
  ss(31,"foot","",[78,79,80],"October 1944","Hungary · Forming",
    "The cadres, equipment and field post numbers of the disbanded Kama formation passed to this division. It had three two-battalion regiments, a fusilier battalion and a five-company field replacement battalion.",
    {fieldCompanies:5,related:["ss23"]});
})();
