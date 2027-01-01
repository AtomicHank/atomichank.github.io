// Dated 1944 field and security formations and Luftwaffe ground commands.
// The personnel and equipment panels illustrate establishments. They are not strength returns.
(() => {
  "use strict";
  const lex = path => "https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const holm = path => "https://www.ww2.dk/ground/"+path;
  const fieldSource = path => holm("infanterie/"+path+".htm");
  const paraSource = path => holm("fallschirm/"+path+".htm");
  const separate = {art:false,heavy:false,recon:false,at:false,pioneer:false,signal:false};
  const ordinal=n=>n+((n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));

  const tessin=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const naf=name=>"local:George Nafziger · "+name;
  const petsamo=naf("German XIX Mountain Corps · October 1944");
  const arcticStudy="https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Petsamo-Kirkenes-Operation.pdf#page=24";
  const arcticRegiments=naf("Organization of German Army Troops · January 1944");
  const mountains = [
    [1,"September","Walter Stettner Ritter von Grabenhofen","Army Detachment Serbia · Niš",[98,99],79,54,
      "After service in Hungary, Greece and Montenegro the division returned to Serbia. The supporting units follow its preceding roster, including Mountain Battalion 54 and Field Replacement Battalion 79.",
      {at:44,field:79,extraMountain:54}],
    [2,"October","Hans Degen","XIX Mountain Corps · 20th Mountain Army · Petsamo",[136,137],111,67,
      "The corps return places II/140 alongside I and III/136. It lists I/113 with II and III/111. For the disputed antitank number the chart follows the divisional history, as the same return also assigns Battalion 47 to the 6th Mountain Division.",
      {at:55,pioneer:82,recon:111,artLabels:["I/113","II/111","III/111"],artCounts:[3,3,3],source4:petsamo,related:["6geb","hoop"]}],
    [3,"November","Paul Klatt","XXIX Corps · 8th Army · Slovakia",[138,144],112,68,
      "The late-year list identifies Reconnaissance Battalion 83 in place of Bicycle Battalion 95. The antitank battalion retained the number 95 after the retreat from Romania.",
      {at:95,recon:83,pioneer:83}],
    [4,"October","Friedrich Breith","XXIX Corps · 8th Army · Carpathians",[13,91],94,94,
      "The roster includes the independent Mountain Battalion 94 in addition to the two mountain regiments. The divisional antitank unit appears at company strength.",
      {atCompany:true,extraMountain:94}],
    [5,"September","Max-Günther Schrank","LXXV Corps · Army Liguria · Western Alps",[85,100],95,95,
      "From the Cassino front the division withdrew north through Italy. It passed to Army Liguria in August. The chart follows the division’s separate reconnaissance and antitank listings."],
    [6,"October","Max-Josef Pemsel","XIX Mountain Corps · 20th Mountain Army · Arctic front",[141,143],118,91,
      "The October corps return lists Bicycle Battalion 112, Antitank Battalion 47 and Field Replacement Battalion 118. Three battalions used 75 mm mountain guns and a fourth had two motorized 150 mm batteries. The attached 388th Grenadier Regiment uses its January establishment.",
      {at:47,recon:112,field:118,artCounts:[3,3,3,2],source4:petsamo,source5:arcticStudy,source6:arcticRegiments,related:["2geb","hoop"]}],
    [7,"January","August Krakau","XVIII Mountain Corps · 20th Mountain Army · Lapland",[206,218],82,99,
      "The 7th Mountain Division remained in Finland until the German withdrawal. Ski Battalion 82, raised from Field Replacement Battalion 99, served alongside the two mountain regiments.",
      {field:false,extraSki:82,source4:lex("SkiBataillone/SkiB82")}],
    [157,"1 October","Paul Schricker","Western Alps · Franco-Italian frontier",[296,297],1057,1057,
      "The reserve division converted in September. Tessin lists three battalions in Regiment 296 and two in Regiment 297 on 1 October. Four artillery battalions combined reserve and army units. The division became the 8th Mountain Division in March 1945.",
      {source:tessin(7,116),source2:lex("Gebirgsdivisionen/8GebD"),badge:"mt157",recon:false,counts:[3,2],related:["157res"]}]
  ].map(([n,date,commander,higher,reg,art,svc,note,details])=>({
    id:n+"geb",n,type:"mountain",special44:true,german:n+". Gebirgs-Division",title:ordinal(n)+" Mountain Division",
    commander,date:date+" 1944",higher,reg,art,svc,note,battalions:3,at:svc,recon:svc,signal:svc,pioneer:svc,
    source:lex("Gebirgsdivisionen/"+(n===1?"GebDiv1":n===5?"5GebDiv":n+"GebD")),source2:lex("ArtRgtGeb/GAR"+art),
    source3:naf("Organization of a German Mountain Division Type 1944 · 27 January 1944"),...details
  }));
  const lights = [
    [5,"January",[56,75],5,"Hellmuth Thumm","IX Corps · 3rd Panzer Army · Vitebsk",
      "The artillery group included I Battalion of Artillery Regiment 41. The division left the Vitebsk front for the Kovel area in spring.",{artLabels:["I/5","II/5","III/5","I/41"]}],
    [8,"March",[28,38],8,"Friedrich-Jobst Volckamer von Kirchensittenbach","XXXVIII Corps · 18th Army · Pskov",
      "Following the retreat from Lake Ilmen, the division served under 18th Army around Pskov. Its two Jäger regiments retained the numbers 28 and 38."],
    [28,"March",[49,83],28,"Hans Speth","VIII Corps · 16th Army · Opochka",
      "The division transferred from 18th Army on the Leningrad front to 16th Army. Artillery Regiment 28 supported the two Jäger regiments."],
    [42,"June",[25,40],142,"Walter Jost","LXXV Corps · Army Detachment Zangen · Liguria",
      "The former 187th Reserve Division completed its reorganization in Croatia and transferred to Italy. The new divisional troops and artillery bore the number 142.",
      {badge:"lt42",svc:142,at:142,recon:142,pioneer:142,signal:142,field:false}],
    [97,"September",[204,207],81,"Friedrich-Karl Rabe von Pappenheim","XLVIII Panzer Corps · 4th Panzer Army · Baranów",
      "After service on the Dniester the division moved to the Vistula front in August. Its artillery regiment retained the number 81."],
    [100,"January",[54,227],83,"Willibald Utz","German General in Albania · Albania",
      "The reconstituted division served in Albania before transferring to the Eastern Front in spring. The regiments shown here belong to the second formation."],
    [101,"October",[228,229],85,"Walter Aßmann","XLIX Mountain Corps · 1st Panzer Army · Carpathians",
      "The division had fought as a battle group in April. The chart illustrates the regimental establishment after the withdrawal from the Lviv area."],
    [104,"January",[724,734],654,"Hartwig von Ludwiger","XXII Mountain Corps · Army Group E · Western Greece",
      "The division held western Greece. Its bicycle company retained the old 704 number from the infantry division that preceded it.",{badge:"in704",recon:false}],
    [114,"October",[721,741],661,"Hans-Joachim Ehlert","LXXVI Panzer Corps · 10th Army · Rimini",
      "After fighting at Anzio and Cassino the division reached the Adriatic front. The roster includes Bicycle Battalion 114 and Artillery Regiment 661.",{badge:"in714"}],
    [117,"January",[737,749],670,"Karl von Le Suire","LXVIII Corps · Army Group E · Peloponnese",
      "Both Jäger regiments served in southern Greece. The division history identifies the supporting cyclist formation as Bicycle Battalion 116.",{badge:"in717",recon:116}],
    [118,"January",[738,750],668,"Josef Kübler","V SS Mountain Corps · 2nd Panzer Army · Dalmatia",
      "The division guarded Brač, Korčula and Hvar. The three artillery battalions shown precede the fourth battalion added in 1945.",{badge:"in718"}]
  ].map(([n,date,reg,art,commander,higher,note,details])=>({
    id:n+"le",n,type:"light",special44:true,title:ordinal(n)+" Jäger Division",german:n+". Jäger-Division",
    date:date+" 1944",commander,higher,note,reg,art,svc:n,battalions:3,at:n,recon:n,pioneer:n,signal:n,field:n<104?n:false,
    artCounts:n<104?[3,3,3,3]:[3,3,3],source:lex("Jagerdivision/"+n+(n===100||n>=104?"JagDiv":"JD")),
    source2:lex("ArtReg/AR"+art),source3:naf("Organization of a German Jäger Division Type 1944 · 20 May 1944"),...details
  }));

  const guardSource=n=>lex("SichReg/SichReg"+n);
  const security = (n,date,commander,higher,guardUnits,svc,note,details={}) => ({
    id:n+"sich",n,type:"security",german:n+". Sicherungs-Division",date:date+" 1944",
    ...separate,commander,higher,guardUnits,reg:[],battalions:3,svc,gunBatteries:[3],note,
    source:lex("SichDiv/"+n+"SichDiv"),...details
  });
  const securityDivisions = [
    security(52,"June","Albert Newiger","Army Group Centre reserve · Belarus",[37,88,611],52,
      "The 52nd Field Training Division became a security division in April. The June list records three regiments and Supply Troops 52.",{related:["52fad"]}),
    security(201,"January","Alfred Jacobi","3rd Panzer Army reserve · Vitebsk",[601],466,
      "The last detailed return, dated 17 November 1943, lists two extra staffs and eight separate battalions. The reconstruction carries these into January. The division broke up in the Soviet summer offensive.",
      {artBn:"III/213",batteryNumbers:[[7,8,9]],signal:201,signalCompany:true,horseUnits:["Eastern Cavalry Squadron 201"],
        guardHQ:[64,609],securityBns:[579,989,795,797],localBns:[860,231,330,750],policeCompanies:[7,27],source2:guardSource(601)}),
    security(203,"June","Rudolf Pilz","2nd Army · Pripyat sector",[608,613],203,
      "The 1944 roster added an eastern battery and a pioneer company. The division converted to the 203rd Infantry Division on 21 October.",
      {signal:203,signalCompany:true,artBn:507,horseUnits:["Eastern Cavalry Squadron 2/230"],source2:guardSource(608),source3:guardSource(613),related:["203id"]}),
    security(207,"March","Bogislav Graf von Schwerin","18th Army · Lake Peipus",[94],374,
      "The divisional list predates the transfer of I/374 in April. The police, mounted and armored attachments are shown from the last complete roster.",
      {reg:["Grenadier Regiment 374"],artBn:"I/207",signal:821,police:"II Battalion · Police Regiment 9",
        horseUnits:["Eastern Cavalry Battalion 207"],armorCompany:207,source2:lex("Grenadieregimenter/GR374")}),
    security(213,"April","Alex Göschen","4th Panzer Army reserve · Kovel",[318,177,180],318,
      "The divisional history adds Security Regiment 180 and Eastern Pioneer Battalion 318 to the 1944 roster. The exact dates of their arrival remain uncertain.",
      {police:"III Battalion · Police Regiment 6",horseUnits:["Cossack Battalion 213"],pioneer:"Eastern Pioneer Battalion 318",source2:guardSource(318)}),
    security(221,"January","Hubert Lendle","Military Commander Belarus · Vilnius",[34],350,
      "During refitting near Vilnius the division controlled Landesschützen Regiment 75, Security Regiment 34 and two separate battalions in place of the detached Regiment 350. The division disbanded on 28 July.",
      {artBn:"I/221",localBns:[446],securityBns:[791],localReg:75,signal:824}),
    security(281,"August","Alois Windisch","I Corps · 16th Army · Army Group North",[107],368,
      "Regiment 322 came from the 285th Security Division. The 1944 list includes the renamed Artillery Battalion 281 and the eastern cavalry and tank units. Conversion to infantry followed in January 1945.",
      {reg:["Grenadier Regiment 368","Grenadier Regiment 322"],artBn:281,signal:822,police:"III Battalion · Police Regiment 9",armorCompany:281,
        horseUnits:["Eastern Cavalry Battalion 281"],source2:lex("Grenadieregimenter/GR322"),related:["285sich"]}),
    security(285,"January","Gustav Adolph-Auffenberg-Komarow","Army Group North rear area · Pskov",[113],322,
      "The chart carries forward the preceding roster before Regiment 322 transferred to the 281st Security Division. The tank company used captured vehicles.",
      {reg:["Grenadier Regiment 322"],signal:823,artBn:285,police:"I Battalion · Police Regiment 9",
        horseUnits:["Eastern Cavalry Battalion 285"],armorCompany:285,related:["281sich"]}),
    security(286,"February","Hans Oschmann","4th Army reserve · Orsha",[61,122,44,78,931],354,
      "The February attachments included French Grenadier Regiment 638 and special-purpose regimental staffs 631 and 632. After the loss at Orsha the staff re-formed and converted to the 286th Infantry Division on 17 December.",
      {reg:["French Grenadier Regiment 638"],guardHQ:[631,632],police:"III Battalion · Police Regiment 8",related:["286id"]}),
    security(325,"February","Hans Freiherr von Boineburg-Lengsfeld","Army Group D reserve · Greater Paris",[1,5,6,190],false,
      "Four security regiments served in Paris. The regiment histories identify additional pioneer and antitank companies. The division ceased to function during the liberation of the city in August.",
      {source2:guardSource(1),source3:guardSource(5),source4:guardSource(6),source5:guardSource(190)}),
    security(390,"August","Hans Bergen","XXVI Corps · 3rd Panzer Army · Lithuania",[603],false,
      "The former 390th Field Training Division became a security command on 18 July. The chart includes its combat school and the reinforced group around Regiment 603. Its staff helped form the 79th Volksgrenadier Division in November.",
      {signal:390,signalCompany:true,related:["390fad","79vg"]}),
    security(391,"28 November","Rudolf Sieckenius","9th Army · Warsaw",[],false,
      "The former field training staff directed fortress units. The dated return assigns eight antitank companies from three military districts to Staff Steiert.",
      {signal:1541,related:["391fad"]}),
    security(444,"January","Adalbert Mikulicz","Army Group South · Rear area",[],360,
      "The remaining regimental staffs passed to Rear Area Command 558 on 27 February. The divisional staff disbanded by order of 11 May.",
      {guardHQ:[46,602],signal:828,related:["454sich"]}),
    security(454,"May","Johannes Nedtwig","4th Panzer Army · Western Ukraine",[360,375],375,
      "The former III Battalion of Artillery Regiment 221 became Artillery Battalion 454. The divisional roster also identifies Eastern Cavalry Regiment 454 and Eastern Pioneer Battalion 454.",
      {signal:829,artBn:454,pioneer:"Eastern Pioneer Battalion 454",related:["444sich"],source2:guardSource(360),source3:guardSource(375)})
  ];

  // Regimental staffs are tied to dated returns. Named groups and changing attachments
  // are kept apart from the individual illustrative battery panels.
  const airDefense=[
    [1,"1 December","Otto Sydow","Berlin",[22,53,126,"Railway Flak Regiment 72"],[82],"Railway Regiment 72 joined the Berlin defense in October."],
    [2,"1 November","Alfons Luczny","Trier",["Flak Assault Regiment 2","Flak Assault Regiment 3","Flak Assault Regiment 4",8,182],[],"Following the move from the Baltic front the division took over three assault regiments at Trier. A fourth joined later in November."],
    [3,"August","Alwin Wolz","Hamburg",[16,51,60,61,66],[161],"The Hamburg groups also covered Lübeck. Regiment 61 joined in August."],
    [4,"1 September","Ludwig Schilffarth","Duisburg · Ruhr",[24,44,46,64,103,112],[74],"The command covered the western Ruhr including Düsseldorf, Essen and Dorsten."],
    [5,"1 August","Julius Kuderna","Romania",[180,202],[188],"Regiments 180 and 188 covered Ploiești and Regiment 202 covered Constanța. The August collapse preceded a second formation in Germany."],
    [6,"1 September","Werner Anton","Northern sector · Eastern Front",[41,43,151],[],"Regiment 151 returned in August. Regiment 136 joined later in September.",{transport:["6/VI","14/VI","15/XI","28/IV"]}],
    [7,"1 August","Alfred Erhard","Cologne",[14,144],[113],"The Cologne and Brühl groups still included the heavy battalion at Aachen. It left in September.",{transport:["3/VI","19/XI","127/IV"],flakBns:["514"]}],
    [8,"1 December","Kurt Wagner","Bremen",[9,13,26,61],[160],"The two Bremen groups and the Osnabrück group appear together with Regiment 61 in the December return."],
    [9,"1 October","Adolf Pirmann","1st Army · Saarbrücken",[27,42,169,"Flak Machine Gun Regiment 200"],[],"Regiments 45 and 86 transferred from the 13th Flak Division later in October.",{transport:["125/IV","3/VI","92/VI","72/XI"],related:["13flak"]}],
    [10,"1 September","Franz Engel","I Flak Corps · Eastern Front",[7,17,48,153],[],"The return includes nine transport batteries and the temporary attachment of Regiment 17.",{transport:["40/IV","106/IV","108/IV","96/VIII","140/IV","91/VI","97/VII","46/XII","136/XI"]}],
    [11,"August","Oskar Kraemer","Heydebreck · Upper Silesia",[54,106,107,150],[84],"The first headquarters became III Flak Corps in February. The new headquarters formed from the 15th Flak Brigade in August."],
    [12,"1 December","Werner Prellberg","Eastern Front · Poland",[21,23,31,77],[],"Regiment 23 joined in October. The short attachment of Home Flak Battalion 60/VIII had ended."],
    [13,"1 October","","Alsace · Sélestat",["Flak Regiment FAS I",18,45,85,86,89],[],"Following the withdrawal from Le Mans the staff reorganized in Alsace. Regiments 45 and 86 soon left for the 9th Flak Division.",{related:["9flak"]}],
    [14,"1 October","Adolf Gerlach","Leipzig",[33,90,120,138,140],[73],"The Leipzig command included the Halle-Leuna group and the regional searchlight regiment."],
    [15,"22 August","Hans Simon","Northern Romania",[4,12,104,133],[],"The spread of the regiments included Romanesti, Cluj and Arad. In September the division absorbed survivors of the 5th Flak Division.",{related:["5flak"]}],
    [16,"1 November","Friedrich-Wilhelm Deutsch","Doetinchem · Netherlands",[11,20,87,100,111,129,132,195],[],"The Doetinchem headquarters controlled eight regimental staffs in November."],
    [17,"1 September","Wilhelm Köppen","Eastern Front · Poland",[35,99,133,134],[],"The September reorganization was brief. Regiments 99 and 133 left during the month.",{flakBns:["59/VIII"]}],
    [18,"1 December","Günther Sachs","East Prussia and Courland",[6,34,116,125,136],[],"Regiment 6 returned in November. The December list also places the 16th Flak Brigade under this headquarters.",{flakBrigade:16}],
    [19,"1 December","Paul Pavel","Ragusa · Dubrovnik",[58,91,201],[],"Following the evacuation of Greece the command reached the Adriatic with three mobile regimental staffs."],
    [20,"1 January","Otto Sydow","Belgrade",[38,40],[],"Two mobile regiments served at the start of the year. Regiment 37 joined in September."],
    [21,"1 December","Erich Gröpler","Darmstadt",[29,49,179,189],[109,119],"Two searchlight regiments supported the four gun groups in the December organization."],
    [22,"1 October","Friedrich Römer","Dortmund",[47,67,124,183],[146],"Münster, Bochum and Dortmund were among the sectors covered by the division."],
    [23,"1 March","Hans-Wilhelm Fichter","Bobruisk",[23,31,101],[],"The March return identifies three regimental staffs under the Bobruisk headquarters."],
    [24,"1 October","Fritz Grieshammer","Vienna",[28,102,98],[6],"The western, southern and northern Vienna groups worked with Searchlight Regiment 6."],
    [25,"1 December","Walter von Hippel","Northern Italy",[5,131,137,149],[],"The December return groups the mobile headquarters of Regiment 131 with three other regimental staffs."],
    [26,"1 December","Rudolf Eibenstein","Munich",[19,55,93,115,148,114],[8],"The southern and northern Munich sectors and Nuremberg appear in the same divisional return."],
    [27,"1 December","Walter Kathmann","East Prussia · 3rd Panzer Army",[62,81,121,"Railway Flak Regiment 97"],[171],"Formed in September and reorganized in November, this command also controlled four home defense battalion staffs.",{flakBns:["5/III","6/III","7/III","27/I"]}],
    [28,"1 November","Hans-Jürgen Heckmanns","Stuttgart · Upper Rhine",[68,130,139,69],[],"The new October headquarters combined the Karlsruhe, Friedrichshafen and Stuttgart groups with mobile Regiment 69."]
  ].map(([n,date,commander,station,guns,lights,note,details])=>({
    id:n+"flak",n,type:"special",flak:true,german:n+". Flak-Division",title:ordinal(n)+" Flak Division",
    commander,date:date+" 1944",higher:"Luftwaffe · "+station,note,
    reg:[...guns.map(r=>typeof r==="number"?"Flak Regiment "+r:r),...lights.map(r=>"Searchlight Regiment "+r)],
    ...separate,battalions:0,auxiliary:"flakSignals",source:holm("flak/"+n+"fladiv.htm"),
    signalCompany:[2,6,9,12,13,15,17,18,19,20,23,25].includes(n),...details
  }));

  // These field divisions had already passed from Luftwaffe to Army control.
  // The new regimental numbers and battalion strengths follow Tessin’s Heer entries.
  const luftwaffe=[
    [1,"January","18th Army · Novgorod",[1],4,2,2,39,
      "Jäger Regiment 1 (L) retained four battalions numbered continuously from Company 1 to Company 16. Its remnants went to the 28th Jäger Division after the fighting at Novgorod.",{related:["28le"],reduced:true}],
    [3,"January","3rd Panzer Army · Vitebsk",[],4,3,2,195,
      "During the January merger, the infantry battalions divided between Regiments 51 and 52. Artillery battalions went to the 4th and 6th Divisions and the antitank battalion disbanded.",
      {related:["4lfd","6lfd"],source3:tessin(2,189),source4:tessin(2,252),source5:tessin(3,29),artCounts:[4,4,3],noFus:true}],
    [4,"June","3rd Panzer Army · Vitebsk",[49,50,51],2,4,2,252,
      "Elements of the disbanded 3rd Field Division supplied Regiment 51 and the nucleus of Füsilier Battalion 4. The division was lost in the summer offensive and formally dissolved on 3 August.",{replacement:5}],
    [5,"April","6th Army · Odessa",[9],2,1,2,304,
      "Tessin lists a battle group in Army service with Jäger Regiment 9 (L) and a single artillery battalion. Holm ends the Luftwaffe account in 1943. The group disbanded in May near Akkerman.",{reduced:true,singleArt:true}],
    [6,"June","3rd Panzer Army · Vitebsk",[52,53,54],2,4,3,29,
      "Winter reorganization incorporated parts of the former 2nd and 3rd Field Divisions. The division was destroyed near Vitebsk in June. Survivors went to Corps Detachment H.",{replacement:5}],
    [9,"January","18th Army · Oranienbaum",[17,18],3,3,3,146,
      "Regiments 17 and 18 retained their three-battalion organization. The division was lost in the fighting around the Oranienbaum bridgehead. Its formal dissolution followed in February.",{source3:tessin(4,71)}],
    [10,"January","18th Army · Oranienbaum",[19,20],3,3,3,180,
      "The staff and two artillery battalions were reassigned after the division disbanded near Narva on 3 February. Other survivors joined the 170th Infantry Division.",{noFus:true}],
    [11,"15 August","Army Group F · Greece",[21,22],3,3,3,212,
      "The August return lists three battalions in each regiment, a motorized Füsilier battalion and four assault guns in Company 1011. The last artillery battalion used Yugoslav and Soviet howitzers.",
      {source3:naf("German Army Group F · 15 August 1944"),replacement:5}],
    [12,"15 May","XXVIII Corps · 18th Army · Pskov",[23,24,25],2,4,3,249,
      "April amalgamation brought Regiment 25 and an artillery battalion from the 13th Field Division. I/374 from the 207th Security Division became the new Füsilier battalion. Strength fell again in December.",
      {source3:naf("German 18th Army · 15–31 May 1944"),related:["13lfd","207sich"]}],
    [13,"March","18th Army · Pskov",[25,26],3,3,3,276,
      "The two regiments supplied battalions to the 12th Field Division in April. The divisional staff became Division z.b.V. 300. The chart precedes the amalgamation.",
      {related:["12lfd","300zbv"],replacement:4,source3:tessin(3,277),noFus:true}],
    [14,"11 June","Army Norway · Central Norway",[27,28],3,2,3,307,
      "The June return lists three battalions in each Jäger regiment. The chart uses Tessin’s divisional number 14 for the artillery and service troops where the June transcription prints 13.",
      {source3:naf("German Forces in Norway and Denmark · 11 June 1944")}],
    [16,"6 June","Netherlands · Coastal defense",[31,32,46],2,3,4,45,
      "The June list shows three artillery battalions after the winter addition of Regiment 46. The division was lost in Normandy in July. Parts of it became the new 16th Infantry Division.",
      {source3:naf("German Forces in the West · 6 June 1944"),related:["16id"]}],
    [17,"June","Northern France · Le Havre",[33,34,47],[2,3,2],2,4,71,
      "In May North Caucasian Battalion 835 became III/34. The remainder of the division followed the two-battalion regimental pattern. The staff disbanded on 28 September."],
    [18,"June","Northern France · Dunkirk",[35,36,48],2,2,4,103,
      "The winter reorganization created Regiment 48. The third artillery battalion appears only in September. The division was lost at Mons and survivors contributed to the 18th Volksgrenadier Division.",{related:["18vg"]}],
    [19,"1 June","Italy · Transfer from the Netherlands",[37,38,45],2,3,4,127,
      "Redesignated the 19th Luftwaffe Assault Division on 1 June. Its remnants supplied troops to the 20th Assault Division, while the staff helped raise the 19th Infantry Division.",{related:["19id","20lfd"]}],
    [20,"August","Italy · Army Group C",[39,40],2,3,4,147,
      "Both Jäger regiments served on bicycles. The 20th took the assault designation in June and received troops from the 19th in July, including I/19 in place of I/20. Its infantry went to the 26th Panzer Division in November.",
      {artLabels:["I/19","II/20","III/20"],related:["19lfd"],replacement:4,source3:tessin(4,148)}],
    [21,"June","Army Group North · Eastern Front",[41,42,43],2,4,4,169,
      "Regiments 41, 42 and 43 each had two battalions after the Army reorganization. In November three of them formed Regimental Group 21 with the 329th Infantry Division."]
  ].map(([n,date,station,reg,battalions,artCount,vol,page,note,details])=>({
    id:n+"lfd",n,type:"lwfield",german:[19,20].includes(n)?n+". Luftwaffen-Sturm-Division":n+". Feld-Division (L)",
    title:ordinal(n)+" Luftwaffe "+([19,20].includes(n)?"Assault":"Field")+" Division",date:date+" 1944",
    higher:"Heer · "+station,note,...separate,reg,battalions,artCount,source:tessin(vol,page),source2:fieldSource("lfd"+n),...details
  }));

  const goeringSource=unit=>holm("goering/"+unit+".htm");
  const hg=[1,2].map(n=>({
    id:n===1?"hg":"hg2",n,type:"lwfield",hg:true,title:ordinal(n)+" Parachute "+(n===1?"Panzer":"Panzergrenadier")+" Division Hermann Göring",
    german:"Fallschirm-"+(n===1?"Panzer":"Panzergrenadier")+"-Division "+n+" Hermann Göring",date:"December 1944",
    commander:n===1?"Hanns-Horst von Necker":"Wilhelm Söth",higher:"Parachute Panzer Corps Hermann Göring · 4th Army",
    short:"HG"+n,badge:"hg",mark:n===1?"tank":"motor",code:n===1?"Pz":"PG",...separate,reg:n===1?[1,2]:[3,4],battalions:2,related:[n===1?"hg2":"hg","6fj"],
    note:(n===1?"Renamed a parachute panzer division in July, the division received its number in October. The former III Panzer Battalion became an independent assault gun unit.":"The second division formed near Radom in September around Regiments 3 and 4. Regiment 3 originated in Parachute Regiment 16. The assault gun battalion served in place of a tank regiment.")+
      " The Füsilier battalion formed in December. The corps handled supplies for both divisions.",
    source:goeringSource("divhg"+n),source2:goeringSource(n===1?"panzerhg":"stughg2"),
    source3:goeringSource("grenhg"+(2*n-1)),source4:goeringSource("grenhg"+(2*n)),
    source5:goeringSource("fushg"+n),source6:goeringSource("artyhg"+n),source7:goeringSource("aufklhg"+n)
  }));

  const bulge=naf("German Army · Battle of the Bulge · 15 December 1944");
  const airborne=[
    [1,"1 February","H. Korte (acting)","XIV Panzer Corps · 10th Army · Monte Cassino",[1,3,4],
      "The 1 February establishment lists I Battalion of Parachute Artillery Regiment 1. The other artillery battalions operated separately or reorganized later. The chart follows the February table at company level.",{artCounts:[3],replacement:4}],
    [2,"December","Walter Lackner","Amersfoort · Netherlands",[2,7,23],
      "After the surrender at Brest the division re-formed at Amersfoort. Regiment 23 came from the cancelled 8th Division plan in place of Regiment 6. The new division was ready in December.",{related:["8fj"],source5:paraSource("fjr23")}],
    [3,"15 December","Walter Wadehn","Ardennes · Western Front",[5,8,9],
      "The division rebuilt at Oldenzaal after Normandy. The Ardennes return identifies nine parachute battalions, a reconnaissance battalion and three artillery battalions with 24 light and 12 heavy howitzers.",
      {source5:bulge,recon:3,replacement:4,mortars:true}],
    [4,"February","Heinrich Trettner","I Parachute Corps · 14th Army · Anzio",[10,11,12],
      "The division completed formation in Italy in February with German and Italian personnel. Only the first artillery battalion served with the division at Anzio.",{artCounts:[3]}],
    [5,"15 December","Ludwig Heilmann","Ardennes · Western Front",[13,14,15],
      "The rebuilt division entered the Ardennes with three artillery battalions. Nafziger numbers the battalions of Regiment 14 as II–IV. Holm’s regimental history gives I–III, the sequence used here. Assault Gun Brigade 11 supported the attack.",
      {source5:bulge,source6:paraSource("fjr14"),replacement:4,mortars:true}],
    [6,"December","Hermann Plocher","LXXXVIII Corps · Arnhem",[16,17,18],
      "The first Regiment 16 became Regiment 3 of the second Hermann Göring division. A replacement formed in October at Meppel. Artillery Regiment 6 was still rebuilding and only its staff is represented.",
      {artCounts:[],source5:paraSource("fjr16"),related:["hg2"],replacement:4,mortars:true}],
    [7,"30 November","Wolfgang Erdmann","1st Parachute Army · Netherlands",[19,20,21],
      "Division Erdmann took its number on 9 October. The regiments received numbers in late November. The mortar unit followed in December and the field replacement battalion in February 1945.",
      {related:["erdmann"],source5:paraSource("erdmann")}],
    [8,"24 September","","Formation order · Cancelled 15 October",[],
      "The plan called for Regiments 22, 23 and 24. Regiment 23 went to the 2nd Parachute Division after cancellation. The operational 8th Division formed in 1945.",
      {planned:true,staffOnly:true,related:["2fj"],source2:paraSource("fjr23")}],
    [9,"December","Gustav Wilke","Forming · Stettin",[],
      "The initial formation order was cancelled on 25 October. A second attempt began near Stettin in December. The field regiments of the completed 1945 division are excluded here.",{staffOnly:true}],
    [10,"24 September","","Formation order · Cancelled 15 October",[],
      "The September order was cancelled before a division assembled. Its signals personnel passed to the Army in January. A new division formed at Graz in March 1945.",{planned:true,staffOnly:true}]
  ].map(([n,date,commander,higher,reg,note,details])=>({
    id:n+"fj",n,type:"airborne",title:ordinal(n)+" Parachute Division",german:n+". Fallschirmjäger-Division",special44:true,
    date:date+" 1944",commander,higher,reg,note,...separate,badge:n<9?"fj"+n:undefined,battalions:reg.length?3:0,svc:false,
    source:paraSource(n+"fjd"),...reg.length?{source2:paraSource("far"+n),source3:paraSource("fjr"+reg[0]),
      source4:naf("Organization German "+ordinal(Math.min(n,5))+" Fallschirmjäger Division · 1 February 1944")}:{},...details
  }));

  const commands=[
    [136,"June","Christoph Graf zu Stolberg-Stolberg","15th Army reserve · Antwerp",
      "Formed on 25 April from the staff of Eastern Troops Commander 721, the headquarters took over Antwerp coastal defense on 28 May. It disbanded on 30 October."],
    [140,"September","Mathias Kräutler","XVIII Mountain Corps · 20th Mountain Army · Finland",
      "Group Kräutler became a divisional staff on 7 September. The mountain regiment uses its January establishment. The division list identifies the special artillery headquarters separately.",
      {reg:[139],battalions:3,auxiliary:"finland",mark:"mountain",source2:arcticRegiments}],
    [300,"August","","Army Detachment Narva · Baltic front",
      "The former 13th Field Division staff became a special command on 1 May. The division list identifies four Estonian border guard regiments. The company panels illustrate border guard units.",
      {reg:[2,4,5,6],battalions:3,auxiliary:"borders",related:["13lfd"],source2:tessin(3,277)}],
    [331,"November","Erich Diestel","Netherlands · Alkmaar",
      "The headquarters formed on 1 October from the former 331st Infantry Division. In November it assumed responsibility for the coast from Texel to IJmuiden, including naval personnel in Den Helder."],
    [601,"November","Max von Hartlieb-Walsporn","Army Group A · Kraków",
      "The staff formed on 14 October to control army troops. The detailed January 1945 list of fortress and security units postdates this entry."]
  ].map(([n,date,commander,higher,note,details])=>({
    id:n+"zbv",n,type:"special",title:"Division z.b.V. "+n,german:"Divisionsstab z.b.V. "+n,date:date+" 1944",
    ...separate,commander,higher,note,reg:[],battalions:0,staffOnly:!details,source:lex("DivisionsnzbV/"+n+"zbV"),...details
  }));
  const other=[
    {
      id:"hoop",type:"special",title:"Van der Hoop Divisional Group",german:"Divisionsgruppe van der Hoop",short:"vH",
      date:"October 1944",higher:"XIX Mountain Corps · Petsamo",...separate,reg:[193,503],battalions:[2,3],
      auxiliary:"hoop",mark:"infantry",related:["2geb","6geb"],
      note:"Gebhardt’s October corps chart and the Nafziger return group Brigades 193 and 503 under this temporary staff. Tessin supplies the battalion and company numbers. Equipment follows the January table for Regiment 193 and a representative infantry establishment for 503.",
      source:tessin(7,278),source2:tessin(11,22),source3:petsamo,source4:arcticStudy,source5:arcticRegiments
    },{
      id:"1ski",n:1,type:"light",title:"1st Ski Jäger Division",german:"1. Skijäger-Division",date:"December 1944",
      commander:"Gustav Hundt",higher:"XI Corps · 1st Panzer Army · Beskids",badge:"ski1",special44:true,mark:"mountain",
      reg:[1,2],battalions:3,art:152,artCounts:[3,3,3],at:152,pioneer:85,signal:152,svc:152,recon:false,
      note:"The brigade expanded on 2 June. The ski regiments received third battalions in December. The original heavy ski battalion and the new heavy ski infantry battalion are shown separately.",
      source:lex("Skidivisionen/SkiDiv1"),source2:tessin(2,38),source3:tessin(2,39)
    },{
      id:"erdmann",type:"airborne",title:"Erdmann Parachute Division",german:"Fallschirmjäger-Division Erdmann",short:"Er",
      date:"9 September 1944",commander:"Wolfgang Erdmann",higher:"Netherlands · Arnhem sector",special44:true,
      ...separate,reg:["Menzel","Grossmehl","Laytved-Hardegg","Greve","Hübner"],battalions:2,svc:false,related:["7fj"],
      note:"An emergency division assembled from training establishments and remnants. Its five regiments each had two battalions. Only the antitank unit had heavy weapons. The division became the 7th on 9 October.",
      source:paraSource("erdmann"),source2:paraSource("fjrmenzel"),source3:paraSource("fjrgross"),
      source4:paraSource("fjrlayt"),source5:paraSource("fjrgreve"),source6:paraSource("fjrhubner")
    },{
      id:"fjers",type:"airborne",title:"Parachute Training and Replacement Division",german:"Fallschirmjäger-Ausbildungs- und Ersatz-Division",
      short:"Ers",date:"31 December 1944",commander:"Walter Barenthin",higher:"Luftwaffe · Berlin-Tempelhof",special44:true,
      ...separate,reg:[],battalions:0,svc:false,staffOnly:true,note:"The replacement and training command became a division on the last day of the year. The first detailed subordination list is dated 13 January 1945.",
      source:paraSource("ersdiv")
    },{
      id:"brandenburg",type:"special",title:"Brandenburg Panzergrenadier Division",german:"Panzergrenadier-Division Brandenburg",short:"Br",
      date:"November 1944",higher:"Reorganization · Baden near Vienna",...separate,
      reg:[1,2],battalions:3,auxiliary:"brandenburg",mark:"motor",badge:"brandenburg",related:["rhodos","gd"],
      note:"The division converted on 15 September. Regiment 4 was absorbed and Regiment 3 remained in Italy. Survivors from Rhodes joined in October. The November establishment at Baden precedes the transfer of battalions to Panzer Corps Großdeutschland on 20 December.",
      source:tessin(14,38),source2:tessin(14,42),source3:tessin(14,43),source4:tessin(14,46),source5:tessin(14,47),
      source6:lex("Divisionen/DivisionBrandenburg"),source7:lex("PanzerArtReg/PARBrandenburg")
    },{
      id:"rhodos",type:"special",title:"Rhodes Assault Division",german:"Sturm-Division Rhodos",short:"Rh",
      date:"16 September 1944",commander:"Ulrich Kleemann",higher:"Eastern Aegean Command · Rhodes",...separate,badge:"rhodos",
      reg:["Rhodes Assault Regiment"],battalions:3,auxiliary:"rhodos",mark:"infantry",related:["brandenburg"],
      note:"Niehorster’s chart dated 16 September shows a separate Füsilier battalion, five replacement companies and IV/999 with four batteries. Much of the division left by air for the Balkans. Survivors joined Brandenburg after the fighting at Belgrade.",
      source:lex("SturmDivisionen/SDRhodos"),source2:lex("Sturmregimenter/SturmRgtRhodos"),source3:lex("ArtReg/AR999"),
      source4:"http://niehorster.org/011_germany/44_organ/44-09-01_rhodos.html"
    }
  ];
  window.DESpecial44=[...mountains,...lights,...securityDivisions,...other,...commands,...airDefense,...luftwaffe,...hg,...airborne];

  const roman=["I","II","III","IV"];
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1)).join("");
  const columns=body=>'<div class="columns">'+body+"</div>";
  function battalion(d,title,kind,lhs,rhs,body,ref=lhs,caption=d.german){
    const {column,diagramFor}=DEUnits;
    const co=diagramFor(title,ref);
    return column(title,caption,kind,lhs,rhs,co("staffGroup","Battalion HQ","HQ","hq","")+body(co));
  }
  function company(co,number,model,name,kind){
    return co(model,DEUnits.ordinal(number)+" "+name,number,kind);
  }
  function fourCompanies(co,i,mode){
    const first=4*(i-1);
    return repeat(4,j=>{
      const no=first+j;
      if(mode==="guard")return company(co,no,"localGuard","Security Company","guard");
      if(mode==="rhodos")return company(co,no,"rhRifle44","Rifle Company","infantry");
      if(mode==="motor")return company(co,no,j===4?"motorHeavy44":"motor44",j===4?"Heavy Company":"Motorized Company",j===4?"support":"motor");
      if(mode==="airborne")return company(co,no,"alarmFJ44","Parachute Company","airborne");
      if(mode==="arctic")return company(co,no,j===4?"mg43":"grenadier43",j===4?"Heavy Company":"Rifle Company",j===4?"mg":"infantry");
      return company(co,no,j===4?"heavy44":"grenadier44",j===4?"Heavy Company":"Rifle Company",j===4?"support":"infantry");
    });
  }
  function fourCompanyRegiment(d,add,prefix,num,count,mode="infantry",attached=null){
    const {diagramFor,row,ordinal}=DEUnits;
    const title=[prefix,num].filter(Boolean).join(" "),kind=mode==="rhodos"?"infantry":mode;
    const co=diagramFor(title,num);
    const units=repeat(count,i=>battalion(d,ordinal(i)+" Battalion · "+title,kind,roman[i-1],num,
      unit=>fourCompanies(unit,i,mode),roman[i-1]+"/"+num));
    const hq=co("staffGroup","Regimental HQ","HQ","hq","")+(attached?attached(co):"");
    add("rgt-"+(num||"rhodos"),num?"Regt "+num:"Assault regiment",title,d.german,columns(units)+row("Regimental troops",hq),DE41Art.icon(title,kind,num,d.number,3));
  }

  window.DESecurity44=(d,add)=>{
    const {diagramFor,column,row}=DEUnits;
    let body="",separateUnits="";
    const co=diagramFor(d.title,d.number);
    for(const r of d.guardUnits){
      const extra=unit=>{
        if(r===1)return company(unit,14,"at","Antitank Company","at");
        if(r===5||r===6)return company(unit,13,"engineer","Pioneer Company","engineer");
        if(r===360)return company(unit,14,"infGun","Infantry Gun Company","arty");
        return "";
      };
      if([1,5,6,190,318,360,375,601,608,610,613].includes(r))
        fourCompanyRegiment(d,add,"Security Regiment",r,r===610?2:3,"guard",extra);
      else {
        const name="Security Regiment "+r,unit=diagramFor(name,r);
        body+=column(name,"Battalion assignments uncertain","guard",r,d.number,
          unit("staffGroup","Regimental HQ","HQ","hq","")+unit("localGuard","Security company example","","guard"),3);
      }
    }
    for(const r of d.guardHQ||[]){
      const name="Security Regiment "+r;
      body+=column(name,"Regimental staff","guard",r,d.number,
        diagramFor(name,r)("staffGroup","Regimental HQ","HQ","hq",""),3);
    }
    for(const n of [...d.securityBns||[],...d.localBns||[]]){
      const title=(d.securityBns?.includes(n)?"Security":"Landesschützen")+" Battalion "+n;
      body+=battalion(d,title,"guard",n,d.number,guard=>guard("guardDetail","Guard company example","","guard"));
    }
    if(d.easternBn)body+=battalion(d,"Eastern Battalion "+d.easternBn,"infantry",d.easternBn,d.number,
      unit=>unit("inf42","Rifle company example","","infantry"));
    for(const n of d.policeCompanies||[])separateUnits+=co("police","Field Police Company "+n,n,"police");
    if(d.n===454)body+=column("Eastern Cavalry Regiment 454","Regimental troops","recon",454,d.number,
      co("staffGroup","Regimental HQ","HQ","hq","")+co("mounted","Mounted squadron example","","recon"),3);
    if(d.police)body+=battalion(d,d.police,"police",d.police.split(" ")[0],d.police.split(" ").pop(),
      police=>police("localGuard","Guard company example","","police"),d.number);
    if(d.n===203)separateUnits+=co("localGuard","Eastern Infantry Company 1/203",1,"guard")+co("fieldGuns","Eastern Battery 203",203,"arty");
    if(d.n===390)separateUnits+=co("replacement","Divisional Combat School","","infantry","");
    if(d.n===203||d.n===390)separateUnits+=co("engineer","Pioneer Company "+d.n,d.n,"engineer");
    if(d.localReg)body+=column("Landesschützen Regiment "+d.localReg,"Temporary assignment","guard",d.localReg,d.number,
      co("staffGroup","Regimental HQ","HQ","hq","")+co("guardDetail","Guard company example","","guard"),3);
    if(d.n===391){
      body+=battalion(d,"Fortress Machine Gun Battalion 23","mg",23,d.number,unit=>unit("mg","Machine gun company example","","mg"))+
        battalion(d,"Fortress Infantry Battalion 1435","infantry",1435,d.number,unit=>unit("grenadier44","Rifle company example","","infantry"));
      const unit=diagramFor("Staff Steiert","St");
      add("steiert","Staff Steiert","Staff Steiert · Fortress antitank companies",d.german,
        row("District companies",unit("staffGroup","Group HQ","HQ","hq","")+["1/II","4/II","5/II","3/V","4/V","5/V","6/V","1/VI"].map(no=>
          unit("pakBattery44","Fortress Antitank Company "+no,no,"at")).join("")));
    }
    for(const title of d.horseUnits||[]){
      if(title.includes("Battalion"))body+=battalion(d,title,"recon",d.number,d.number,
        unit=>unit("mounted","Mounted squadron example","","recon"));
      else separateUnits+=co("mounted",title,"","recon");
    }
    if(d.armorCompany){
      DE41Models.models.securityTank={
        note:"The light tanks illustrate a patrol. The available list does not specify vehicle types or strengths.",
        groups:[{name:"Company command",kit:{radio:1,car:1}},{name:"Tank patrol",kit:{pzII:2}},{name:"Support",kit:{truck:1}}]
      };
      separateUnits+=co("securityTank","Tank Company "+d.armorCompany,d.armorCompany,"tank");
    }
    if(body||separateUnits)add("security","Security troops","Other security units",d.german,
      (body?columns(body):"")+(separateUnits?row("Separate units",separateUnits):""));
  };

  function gunRegiment(d,add,title,ref,counts,opts={}){
    const {diagramFor,row}=DEUnits;
    const co=diagramFor(title,ref);
    let no=0;
    const units=counts.map((count,i)=>{
      const label=d.artLabels?.[i]||roman[i]+"/"+ref;
      const [bn,r]=label.split("/");
      return battalion(d,(d.singleArt?"Artillery Battalion ":"Artillery Battalion "+bn+"/")+r,"arty",d.singleArt?r:bn,d.singleArt?d.number:r,unit=>
        repeat(count,j=>{
          const heavy=opts.heavy===i||(opts.mixed&&i===2&&j===3);
          const alpine=opts.mountain>i;
          const model=heavy?"motorHeavy":alpine?"alpineGuns44":opts.motor?"motorLight":"fieldGuns";
          const number=d.artLabels?roman.indexOf(bn)*3+j:++no;
          return company(unit,number,model,(heavy?"Heavy":alpine?"Mountain Gun":"Howitzer")+" Battery","arty");
        }),label);
    }).join("");
    add("artillery","Artillery",title,opts.caption||d.german,(units?columns(units):"")+
      (d.singleArt?"":row("Regimental troops",co("artyHQ","Regimental HQ","HQ","hq",""))),
      d.singleArt?"":DE41Art.icon(title,"arty",ref,d.number,3));
  }

  function specialists(d,add,body,other=""){
    const troops=(body?columns(body):"")+(other?DEUnits.row("Separate units",other):"");
    add("support","Support","Divisional battalions and companies",d.german, troops);
  }
  const signals=unit=>company(unit,1,"wire","Telephone Company","signals")+company(unit,2,"radio","Radio Company","signals")+
    unit("signalTrain","Signal Column","","transport","");
  const pioneers=unit=>repeat(3,j=>company(unit,j,"engineer","Pioneer Company","engineer"))+unit("engineerTrain","Pioneer Column","","transport","");
  const replacement=(d,no,count)=>battalion(d,"Field Replacement Battalion "+no,"infantry",no,d.number,
    unit=>repeat(count,j=>company(unit,j,"replacement","Replacement Company","infantry")));
  const antiTank=unit=>unit("stug43","Assault Gun Company","","tank")+unit("lightFlak44","Light Flak Company","","flak")+
    unit("pakBattery44","Towed Antitank Company","","at");

  function northernTroops(d,add,no,battalions){
    const brigade=no!==388;
    const title=brigade?"Grenadier Brigade "+no:"Reinforced Grenadier Regiment 388";
    const co=DEUnits.diagramFor(title,no);
    const units=battalions.map(i=>battalion(d,roman[i-1]+" Battalion · "+title,"infantry",roman[i-1],no,
      unit=>fourCompanies(unit,i,no===503?"infantry":"arctic"),roman[i-1]+"/"+no)).join("");
    const staff=co("staffGroup",brigade?"Brigade HQ":"Regimental HQ","HQ","hq","")+
      (no===503?"":company(co,13,"guns43","Infantry Gun Company","arty")+company(co,14,"at43","Antitank Company","at")+
      (brigade?"":co("engineer","Pioneer Company","","engineer"))+co("lightColumn","Light Supply Column","","transport",""));
    add("group-"+no,(brigade?"Brigade ":"Regt ")+no,title,brigade?d.german:"Attached · October 1944",
      columns(units)+DEUnits.row(brigade?"Brigade troops":"Regimental troops",staff),
      DE41Art.icon(title,"infantry",no,d.number,brigade?"division":3,{...d,brigade}));
  }

  function jaegerRegiment(d,add,r,count,ski=false){
    const alpine=d.type==="mountain"||d.id==="140zbv";
    const key=alpine?"alpine":"jaeger";
    const label=ski?"Ski Jäger":alpine?"Mountain Infantry":"Jäger";
    const {diagramFor,row}=DEUnits;
    const title=label+" Regiment "+r,co=diagramFor(title,r);
    const units=repeat(count,i=>{
      const bn=d.n===2&&r===136&&i===2?140:r;
      const seq=roman[i-1];
      const subTitle=bn===r?title:"Attached · Mountain Infantry Regiment 140";
      const companyNo=(i-1)*(ski?4:5);
      return battalion(d,seq+" Battalion · "+subTitle,"mountain",seq,bn,unit=>
        (alpine?unit("regEngineer","Pioneer Platoon","","engineer","platoon"):"")+
        repeat(3,j=>company(unit,companyNo+j,d.id==="140zbv"?"mountainRifle":ski?"grenadier44":key+"44",label+" Company","mountain"))+
        company(unit,companyNo+4,d.id==="140zbv"?"mountainMG":ski?"heavy44":key+"MG44",ski?"Heavy Company":"Machine Gun Company",ski?"support":"mg")+
        (ski?"":company(unit,companyNo+5,d.id==="140zbv"?"mountainSupport":key+"Heavy44","Heavy Company","support")),seq+"/"+bn);
    });
    const hq=co("staffGroup","Regimental HQ","HQ","hq","")+co("liaison","Signal Platoon","","signals","platoon")+
      (ski?company(co,13,"infGun","Infantry Gun Company","arty")+company(co,14,"at44","Antitank Company","at"):
        (d.id==="140zbv"?company(co,16,"at","Antitank Company","at")+company(co,17,"engineer","Pioneer Company","engineer"):
          co(key+"AT44","Antitank Company","","at")+(alpine?"":co("engineer","Pioneer Company","","engineer")))+
        co("lightColumn","Regimental Supply Column","","transport",""));
    add("rgt-"+r,"Regt "+r,title,d.german,columns(units)+row("Regimental troops",hq),DE41Art.icon(title,"mountain",r,d.number,3));
  }

  function lightForces(d,add){
    const mountain=d.type==="mountain",ski=d.id==="1ski";
    const co=DEUnits.diagramFor(d.title,d.number);
    d.reg.forEach((r,i)=>jaegerRegiment(d,add,r,d.counts?.[i]||d.battalions,ski));
    if(d.id==="6geb")northernTroops(d,add,388,[1,2,3]);
    const counts=d.artCounts||[3,3,3,3];
    gunRegiment(d,add,(mountain?"Mountain ":"")+"Artillery Regiment "+d.art,d.art,counts,
      {heavy:counts.length===4?3:-1,mountain:ski?0:mountain&&d.n===6?3:2});
    let units="",solo="";
    if(d.recon)units+=battalion(d,"Bicycle Reconnaissance Battalion "+d.recon,"recon",d.recon,d.number,unit=>
      repeat(3,j=>company(unit,j,"reconLight44","Bicycle Squadron","recon"))+company(unit,4,"reconMixed44","Heavy Squadron","support"));
    if(d.atCompany)solo+=co("pakBattery44","Antitank Company "+d.at,d.at,"at");
    else units+=battalion(d,"Antitank Battalion "+d.at,"at",d.at,d.number,antiTank);
    if(d.id==="104le")solo+=co("reconLight44","Bicycle Company 704",704,"recon");
    units+=battalion(d,"Pioneer Battalion "+d.pioneer,"engineer",d.pioneer,d.number,pioneers)+
      battalion(d,"Signals Battalion "+d.signal,"signals",d.signal,d.number,signals);
    if(d.field)units+=replacement(d,d.field,5);
    if(d.extraSki||d.extraMountain){
      const num=d.extraSki||d.extraMountain;
      units+=battalion(d,(d.extraSki?"Ski":"Mountain Infantry")+" Battalion "+num,"mountain",num,d.number,
        unit=>repeat(3,j=>company(unit,j,"alpine44","Rifle Company","mountain"))+company(unit,4,"alpineMG44","Machine Gun Company","mg"));
    }
    if(ski)units+=battalion(d,"Heavy Ski Battalion 1","support",1,1,unit=>
      unit("motorGun","Self-propelled Gun Company","","arty")+unit("flakPz","Flak Company","","flak")+company(unit,4,"pzIV43","Tank Company","tank"))+
      battalion(d,"Heavy Ski Jäger Battalion 1","mountain",1,1,unit=>repeat(4,j=>company(unit,j,"heavy44","Heavy Company","support")))+
      battalion(d,"Ski Füsilier Battalion 1","recon",1,1,unit=>fourCompanies(unit,1,"infantry"))+
      battalion(d,"Assault Gun Battalion 270","tank",270,1,unit=>repeat(3,j=>company(unit,j,"stugBattery43","Assault Gun Battery","tank")));
    specialists(d,add,units,solo);
  }
  window.DEParachuteRegiment44=(d,add,r,attached=false)=>{
      const {n}=d;
      const {row,diagramFor}=DEUnits;
      const title="Parachute Regiment "+r,unit=diagramFor(title,r);
      const body=repeat(3,i=>battalion(d,roman[i-1]+" Battalion · "+title,"airborne",roman[i-1],r,bn=>
        bn("liaison","Signal Platoon","","signals","platoon")+
        repeat(3,j=>company(bn,(i-1)*4+j,"fjRifle44","Parachute Company","airborne"))+
        company(bn,4*i,"fjHeavy44","Heavy Company","support"),roman[i-1]+"/"+r));
      const staff=unit("staffGroup","Regimental HQ","HQ","hq","")+unit("liaison","Signal Platoon","","signals","platoon")+
        unit("cyclePlatoon","Bicycle Platoon","","recon","platoon")+
        company(unit,13,"fjRocket44","Rocket Company","arty")+company(unit,14,"pakBattery44","Antitank Company","at")+
        (n===1||n===4?unit("regEngineer","Pioneer Platoon","","engineer","platoon"):company(unit,15,"fjEngineer44","Pioneer Company","engineer"))+
        unit("lightColumn","Motorized Supply Column","","transport","");
      add("rgt-"+r,"Regt "+r,title,attached?"Attached from the 2nd Parachute Division":d.german,columns(body)+row("Regimental troops",staff),DE41Art.icon(title,"airborne",r,d.number,3));
    };
  function parachutists(d,add){
    const {n}=d;
    const {row,column,diagramFor}=DEUnits;
    const co=diagramFor(d.title,d.number);
    if(d.planned){
      const projection=n===8?[22,23,24].map(r=>column("Parachute Regiment "+r,"Planned assignment","airborne",r,n,"",3)).join(""):
        column("Luftwaffe Signals Detachment","Raised before cancellation","signals",10,10,"");
      add("plan","Formation order","September formation order","Cancelled on 15 October 1944",columns(projection));
      return;
    }
    if(d.staffOnly)return;
    if(d.id==="erdmann"){
      d.reg.forEach(r=>fourCompanyRegiment(d,add,r==="Greve"?"Parachute Training Regiment":"Parachute Regiment",r,2,"airborne"));
      specialists(d,add,["Schäfer","Schluckebier"].map(name=>battalion(d,"Battalion "+name,"airborne","",d.number,
        unit=>unit("alarmFJ44","Parachute company example","","airborne"),d.number)).join("")+
        battalion(d,"Antitank Battalion Grunwald","at","",d.number,unit=>unit("pakBattery44","Antitank company example","","at"),d.number));
      return;
    }
    for(const r of d.reg)DEParachuteRegiment44(d,add,r);
    gunRegiment(d,add,"Parachute Artillery Regiment "+n,n,d.artCounts||[3,3,3],{motor:true,heavy:2});
    let units=battalion(d,"Parachute Antitank Battalion "+n,"at",n,n,unit=>repeat(3,j=>company(unit,j,"pakBattery44","Antitank Battery","at")))+
      battalion(d,"Parachute Pioneer Battalion "+n,"engineer",n,n,unit=>repeat(4,j=>company(unit,j,"fjEngineer44","Pioneer Company","engineer")))+
      battalion(d,"Parachute Flak Battalion "+n,"flak",n,n,unit=>repeat(3,j=>company(unit,j,"flakHeavy","Heavy Flak Battery","flak"))+
        company(unit,4,"flakPz","Mobile Flak Battery","flak")+company(unit,5,"flakLight","Light Flak Battery","flak"))+
      battalion(d,"Luftwaffe Signals Battalion "+n,"signals",n,n,unit=>unit("radio","Radio Company",1,"signals")+
        unit("wire","Telephone Intercept Company",2,"signals")+unit("signalTrain","Signal Column","","transport",""));
    if(d.recon)units+=battalion(d,"Reconnaissance Battalion "+n,"recon",n,n,unit=>unit("reconCycle","Reconnaissance company example","","recon"));
    if(d.mortars)units+=battalion(d,"Parachute Mortar Battalion "+n,"arty",n,n,unit=>repeat(3,j=>company(unit,j,"mortar43","Mortar Company","arty")));
    if(d.replacement)units+=replacement(d,n,d.replacement);
    specialists(d,add,units);
    if(n!==7)add("medical","Medical","Parachute Medical Battalion "+n,d.german,columns(
      battalion(d,"Medical Battalion "+n,"medical",n,n,unit=>repeat(2,j=>company(unit,j,"medicalMotor","Medical Company","medical"))+
        unit("ambulanceColumn","Ambulance Column","","medical",""))));
    add("supply","Supply","Parachute supply troops",d.german,row("Motorized supply",
      co("unitHQ","Supply Headquarters","HQ","hq","")+co("transport","Transport Column","","transport","")+
      co("supply","Supply Company","","supply")+co("maintenance","Workshop Company","","maintenance")));
  }
  window.DEField44=(d,add)=>d.type==="airborne"?parachutists(d,add):lightForces(d,add);

  function goering(d,add){
    const {n,number}=d;
    const {diagramFor,row}=DEUnits;
    if(n===1){
      const title="Parachute Panzer Regiment Hermann Göring",co=diagramFor(title,number);
      const tanks=repeat(2,i=>battalion(d,roman[i-1]+" Battalion · "+title,"tank",roman[i-1],number,
        unit=>repeat(3,j=>company(unit,3*(i-1)+j,i===1?"panther44Co14":"pzIVCo14","Tank Company","tank")),roman[i-1]+"/"+number));
      add("panzer","Panzer",title,"Illustrative tank mix · Three companies per battalion",
        columns(tanks)+row("Regimental troops",co("staffGroup","Regimental HQ","HQ","hq","")),DE41Art.icon(title,"tank","",number,3));
    }
    for(const r of d.reg)fourCompanyRegiment(d,add,"Parachute Panzergrenadier Regiment",r,2,"motor",unit=>
      company(unit,9,"motorGun","Infantry Gun Company","arty")+company(unit,10,"motorAT","Antitank Company","at")+
      company(unit,11,"engineerMotor","Pioneer Company","engineer"));
    gunRegiment(d,add,"Parachute Panzer Artillery Regiment "+n,n,[3,3,3],{motor:true,heavy:2});
    const units=(n===1?"":battalion(d,"Parachute Assault Gun Battalion Hermann Göring","tank","",number,
      co=>repeat(3,j=>company(co,j,"stugBattery43","Assault Gun Battery","tank")),number))+
      battalion(d,"Armored Füsilier Battalion "+n,"motor",n,number,co=>fourCompanies(co,1,"motor"))+
      battalion(d,"Armored Reconnaissance Battalion "+n,"recon",n,number,co=>
        company(co,1,"scout42","Armored Car Company","recon")+repeat(2,j=>company(co,j+1,"motor44","Reconnaissance Company","recon"))+
        company(co,4,"support42","Heavy Company","support"))+
      battalion(d,"Armored Pioneer Battalion "+n,"engineer",n,number,co=>repeat(3,j=>company(co,j,"engineerMotor","Pioneer Company","engineer")))+
      battalion(d,"Armored Signals Battalion "+n,"signals",n,number,signals)+replacement(d,n,4);
    specialists(d,add,units);
  }
  window.DELuftwaffe44=(d,add)=>{
    if(d.hg)return goering(d,add);
    const {n,reg,battalions}=d;
    const {diagramFor,row}=DEUnits;
    const co=diagramFor(d.title,n);
    const cycle=n===20;
    const kind=cycle?"recon":"infantry";
    reg.forEach((r,k)=>{
      const title=(cycle?"Bicycle Jäger Regiment ":"Jäger Regiment ")+r+" (L)",unit=diagramFor(title,r);
      const count=Array.isArray(battalions)?battalions[k]:battalions;
      const bns=repeat(count,i=>{
        const seq=roman[i-1],name=r===34&&i===3?"III/34 · North Caucasian Battalion 835":seq+" Battalion · "+title;
        return battalion(d,name,kind,seq,r,bn=>repeat(3,j=>company(bn,4*(i-1)+j,cycle?"cycle44":"grenadier44",cycle?"Bicycle Squadron":"Jäger Company",kind))+
          company(bn,4*i,"heavy44",cycle?"Heavy Squadron":"Heavy Company","support"),seq+"/"+r);
      });
      const staff=unit("staffGroup","Regimental HQ","HQ","hq","")+
        (d.reduced?"":company(unit,13,"infGun","Infantry Gun Company","arty")+company(unit,14,n===11?"pakBattery44":"at44","Antitank Company","at"));
      add("rgt-"+r,"Regt "+r,title,d.german,columns(bns)+row("Regimental troops",staff),DE41Art.icon(title,kind,r,n,3));
    });
    if(!reg.length)add("battalions","Infantry","Jäger battalions",d.german,
      columns(repeat(battalions,i=>battalion(d,"Jäger Battalion "+roman[i-1]+"/"+n+" (L)","infantry",roman[i-1],n,
        unit=>fourCompanies(unit,1,"infantry"),roman[i-1]+"/"+n))));
    gunRegiment(d,add,"Artillery "+(d.singleArt?"Battalion ":"Regiment ")+n+" (L)",n,d.artCounts||Array(d.artCount).fill(3),
      {heavy:3,mixed:n===11});
    if(d.reduced)return;
    let units="";
    if(!d.noFus)units+=battalion(d,"Füsilier Battalion "+n+" (L)","recon",n,n,unit=>
      repeat(3,j=>company(unit,j,n===11?"motor44":"fusilier44","Füsilier Company","recon"))+company(unit,4,"heavy44","Heavy Company","support"));
    units+=battalion(d,"Antitank Battalion "+n+" (L)","at",n,n,unit=>
      n===11?company(unit,1,"pakBattery44","Antitank Company","at")+unit("stug1011","Assault Gun Company 1011",1011,"tank"):
      n===3?repeat(3,j=>company(unit,j,"motorAT","Antitank Company","at"))+company(unit,4,"stugBattery43","Assault Gun Battery","tank"):antiTank(unit));
    if(d.replacement)units+=replacement(d,n,d.replacement);
    let separate="";
    if(n===3||n===9||n===10)separate+=co("engineer","Pioneer Company "+n+" (L)",n,"engineer");
    else units+=battalion(d,"Pioneer Battalion "+n+" (L)","engineer",n,n,pioneers);
    if([3,9,10,13].includes(n))separate+=co("liaison","Signal Company "+n+" (L)",n,"signals");
    else units+=battalion(d,"Signals Battalion "+n+" (L)","signals",n,n,signals);
    specialists(d,add,units,separate);
    const svc=diagramFor("Supply Troops "+n+" (L)",n);
    add("supply","Supply","Supply Troops "+n+" (L)",d.german,row("Transport and workshops",
      svc("unitHQ","Supply Headquarters","HQ","hq","")+repeat(2,i=>company(svc,i,"transport","Transport Company","transport"))+
      svc("maintenance","Workshop Company","","maintenance")+svc("supply","Supply Company","","supply"))+
      row("Provisioning and medical services",svc("bakery","Bakery Company","","supply")+svc("butcher","Butchery Company","","supply")+
        svc("admin","Commissary Office","","support","")+svc("medical","Medical Company","","medical")+svc("medicalMotor","Motorized Medical Company","","medical")+
        svc("vet","Veterinary Company","","vet")));
  };

  window.DEAuxiliary44=(d,add)=>{
    const {row,column,diagramFor}=DEUnits;
    const co=diagramFor(d.title,d.number);
    const block=(id,label,title,body)=>add(id,label,title,d.german,columns(body));
    switch(d.auxiliary){
      case "hoop":
        northernTroops(d,add,193,[1,3]);
        northernTroops(d,add,503,[1,2,3]);
        break;
      case "finland":
        jaegerRegiment(d,add,139,3);
        specialists(d,add,battalion(d,"Jäger Battalion 3","mountain",3,140,unit=>fourCompanies(unit,1,"infantry"))+
          column("Special Artillery Staff 931",d.german,"arty",931,140,co("artyHQ","Regimental HQ","HQ","hq",""),3),
          co("engineer","Pioneer Company","","engineer")+co("liaison","Signal Company","","signals"));
        break;
      case "borders":
        for(const r of d.reg)fourCompanyRegiment(d,add,"Estonian Border Guard Regiment",r,3,"guard");
        break;
      case "brandenburg":
        for(const r of d.reg)fourCompanyRegiment(d,add,"Motorized Jäger Regiment",r,3,"motor",unit=>
          company(unit,13,"motorGun","Infantry Gun Company","arty")+company(unit,14,"motorAT","Antitank Company","at"));
        gunRegiment(d,add,"Panzer Artillery Regiment Brandenburg","Br",[3,3,3,3],{motor:true,heavy:3});
        specialists(d,add,battalion(d,"Antitank Battalion Brandenburg","at","","Br",antiTank,"Br")+
          battalion(d,"Signals Battalion Brandenburg","signals","","Br",unit=>repeat(5,j=>company(unit,j,j>2?"radio":"wire","Signal Company","signals")),"Br")+
          battalion(d,"Pioneer Battalion Brandenburg","engineer","","Br",pioneers,"Br"),
          co("unitHQ","Supply Troops Brandenburg","HQ","supply","")+co("transport","Transport Company","","transport")+
          co("maintenance","Workshop Company","","maintenance"));
        break;
      case "rhodos":
        fourCompanyRegiment(d,add,"Rhodes Assault Regiment","",3,"rhodos",unit=>
          company(unit,13,"infGun","Infantry Gun Company","arty")+company(unit,14,"motorAT","Antitank Company","at")+
          unit("regEngineer","Motorized Pioneer Platoon","","engineer","platoon")+unit("liaison","Signal Platoon","","signals","platoon"));
        block("combat","Other arms","Füsiliers, armor, reconnaissance and artillery",
          battalion(d,"Rhodes Füsilier Battalion","infantry","","Rh",unit=>fourCompanies(unit,1,"rhodos"),"Rh")+
          battalion(d,"Rhodes Tank Battalion","tank","","Rh",unit=>
            unit("motorAT","Motorized Antitank Company","","at")+unit("rhTank44","Panzer IV Company","","tank")+
            unit("flakPz","Mobile Flak Company","","flak"),"Rh")+
          battalion(d,"Armored Reconnaissance Battalion 999","recon",999,"Rh",unit=>
            company(unit,1,"scout42","Armored Car Company","recon")+company(unit,2,"motor44","Motorized Company","motor")+
            company(unit,3,"support42","Motorized Company","support")+company(unit,4,"motorAT","Antitank Company","at"))+
          battalion(d,"IV Battalion · Artillery Regiment 999","arty","IV",999,unit=>
            repeat(3,i=>unit("motorLight","Light Battery "+i,i,"arty"))+unit("motorHeavy","Heavy Battery",4,"arty"),"IV/999")+
          replacement(d,"Rh",5));
        add("support","Support","Independent companies and services",d.german,
          row("Combat support",co("flakPz","Mobile Flak Company","","flak")+co("engineerMotor","Pioneer Company 999",999,"engineer")+
            co("engineer","Rhodes Pioneer Company","","engineer")+co("liaison","Panzer Signal Company","","signals"))+
          row("Supply and maintenance",co("supply","Supply Company 999",999,"supply")+co("maintenance","Workshop Company 999",999,"maintenance")+
            co("bakery","Bakery Company 999",999,"supply")+co("butcher","Butchery Company 999",999,"supply"))+
          row("Other services",co("medicalMotor","Medical Company 1/999",1,"medical")+co("ambulanceColumn","Ambulance Platoon 999",999,"medical","platoon")+
            co("police","Field Police Detachment 999",999,"police","")+co("post","Field Post Office","","post","")));
        break;
      case "flakSignals":{
        const n=d.n,num=n+120;
        if(d.signalCompany)add("signals","Signals","Signal operations",d.german,
          row("Separate company",co("liaison","Luftwaffe Signal Operations Company "+num,num,"signals")));
        else block("signals","Signals","Signal troops",
          battalion(d,"Luftwaffe Signals Battalion "+num,"signals",num,n,unit=>unit("liaison","Signal company example","","signals")));
        if(d.transport)add("transport","Transport","Flak transport",d.german,
          row("Transport batteries",d.transport.map(no=>co("transport","Flak Transport Battery "+no,no,"transport")).join("")));
        if(d.flakBns)block("battalions","Battalions","Independent Flak battalions",d.flakBns.map(no=>
          battalion(d,(n===7?"Heavy":"Home")+" Flak Battalion "+no,"flak",no,n,unit=>
            unit(n===7?"flakHeavy":"flakLight","Battery example","","flak"))).join(""));
        if(d.flakBrigade)add("brigade","Brigade","16th Flak Brigade",d.german,
          row("Attached brigade headquarters",co("staffGroup","Brigade HQ","HQ","hq","")),
          DE41Art.icon("16th Flak Brigade","flak",16,n,"division",{...d,brigade:true}));
        break;
      }
    }
  };
})();
