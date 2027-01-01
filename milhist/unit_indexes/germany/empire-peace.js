"use strict";
// The key is the start of a period. Each return retains its own date.
// Rows give the division, corps, headquarters, then numbered brigades.
// In a brigade, bare numbers denote infantry. C and A mark cavalry and
// field artillery brigades. Other prefixes distinguish arms and named units.
window.EmpirePeace = (() => {
  const rows=[];
  const ordinal=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const handbook=["Walter von Bremen · Das deutsche Heer, 1 October 1913 · pp. 32–33",
    "https://kpbc.umk.pl/Content/273888/Magazyn_502_20.pdf#page=36"];
  const stations=["The Prussian Machine · Division headquarters, May 1914","https://prussianmachine.com/army/division.htm"];
  const brigades=["The Prussian Machine · Peacetime brigade rosters, May 1914","https://prussianmachine.com/army/brigade.htm"];
  const militaryLaw=["Reichs-Militärgesetz, 2 May 1874 · §§ 2–3","https://de.wikisource.org/wiki/Reichs-Milit%C3%A4rgesetz"];
  const corpsHistory=["Eckhard Karlitzky · Corps districts and the expansion of the army",
    "https://www.deutschesheer-zweiteskaiserreich.de/aufsatz-2-neu/"];
  const branch={D:"Dragoon",H:"Hussar",U:"Uhlan",K:"Cuirassier",J:"Jäger zu Pferde",
    L:"Chevaulegers",S:"Heavy Cavalry",M:"Mounted Grenadier",LH:"Leib Hussar"};
  const arms={G:"Grenadier",F:"Fusilier",R:"Schützen",I:"Infantry",FG:"Foot Guards",
    LG:"Leib Grenadier",LI:"Leib Guard Infantry"};
  const named={GK:"Gardes du Corps",GC:"Guard Cuirassier Regiment",GH:"Leib Guard Hussar Regiment",
    SR:"Saxon Guard Reiter Regiment",SC:"Saxon Carabinier Regiment",BL:"Bavarian Infantry Leib Regiment",
    GF:"Guard Fusilier Regiment",GS:"Guard Schützen Battalion",GJ:"Guard Jäger Battalion",
    LB:"Infantry Lehr Battalion"};
  function decode(token,kind,prefix,year){
    const [,key,digits,small]=token.match(/^([A-Z]*)(\d*)(-?)$/);
    const n=Number(digits);
    const short=digits||key;
    const num=n?ordinal(n)+" ":"";
    const name=type=>num+prefix+type+" Regiment";
    if(kind==="art"){
      // The 1895 list includes each regiment’s mounted Abteilung.
      const bns=year!==1890?2:!prefix&&[1,3,5,35].includes(n)?5:n===25?3:4;
      return {title:name("Field Artillery"),kind,short,bns,companies:year===1871?4:3};
    }
    if(kind==="cav")return {title:named[key]||name(branch[key]),kind,short,companies:5};
    if(["GJ","GS","LB","B"].includes(key))return {title:named[key]||num+prefix+"Jäger Battalion",
      kind:key==="LB"?"inf":"jaeger",level:"bn",short,bns:1,companies:4,mg:year===1912&&key!=="LB"};
    const title=named[key]||(key==="FG"?num+"Foot Guards Regiment":name(arms[key||"I"]));
    return {title,kind:"inf",short,bns:year===1890?4:small?2:3,halfBn:year===1890,companies:4,mg:year===1912};
  }
  function roster(year,date,sources,table,note,details={}){
    for(const line of table.trim().split("\n")){
      const [head,...blocks]=line.trim().split("|");
      const [id,higher,station]=head.split("/");
      const n=parseInt(id,10);
      const bav=id.endsWith("bav"),guard=id.endsWith("gd"),mounted=["gcd","scd","xvcd"].includes(id);
      const kind=mounted?"cavalry":guard?"guard":bav?"bavarian":"active";
      const state=id==="scd"?"Saxony":bav?"Bavaria":guard||mounted?"Prussia":[23,24,32,40].includes(n)?"Saxony":
        [26,27].includes(n)?"Württemberg":[28,29].includes(n)?"Baden":n===25?"Hesse":"Prussia";
      const prefix=bav?"Bavarian ":guard||id==="gcd"?"Guard ":"";
      const title=id==="scd"?"Saxon Cavalry Division":id==="xvcd"?"XV Corps Cavalry Division":mounted?"Guard Cavalry Division":ordinal(n)+" "+prefix+(guard?"":"Infantry ")+"Division";
      const german=id==="scd"?"Sächsische Kavallerie-Division":id==="xvcd"?"Kavallerie-Division des XV. Armee-Korps":mounted?"Garde-Kavallerie-Division":n+". "+(guard?"Garde-":bav?"Bayerische ":"")+"Division";
      const groups=blocks.map(block=>{
        const [brigade,...units]=block.split(" ");
        const kind=brigade.startsWith("A")?"art":brigade.startsWith("C")?"cav":"inf";
        const number=brigade.replace(/^[AC]/,"");
        const arm=kind==="art"?"Field Artillery":kind==="cav"?"Cavalry":"Infantry";
        const title=number==="0"?"Field artillery":number==="LH"?"Leib Hussar Brigade":ordinal(+number)+" "+prefix+arm+" Brigade";
        return {title,short:number==="0"?"FA":number,kind,units:units.map(t=>decode(t,kind,prefix,year))};
      });
      rows.push({year,id,kind,title,german,short:mounted?{scd:"S",xvcd:"XV",gcd:"G"}[id]:String(n),state,date,station,
        corps:higher+(bav?" Bavarian":"")+" Corps",groups,note,sources,...details[id]});
    }
  }

  // Von Bremen's table lists Regiment 105 twice. Show its attachment in
  // Strasbourg only. Cross-check duplicated 19th Brigade entry and the 11th,
  // 53rd and 78th brigades with the pre-mobilization brigade lists.
  roster(1912,"1 October 1913",[handbook,stations,brigades],`
1gd/Guard/Berlin|1 FG1 FG3 GJ LB|2 FG2 GF FG4|A1 1 3
2gd/Guard/Berlin|3 G1 G3 GS|4 G2 G4|5 FG5 G5|A2 2 4
gcd/Guard/Berlin|C1 GK GC|C2 U1 U3|C3 D1 D2|C4 GH U2
1id/I/Königsberg|1 G1 41|2 G3 43|C1 D1 K3|A1 16 52
2id/I/Insterburg|3 G4 44|4 F33 45|C2 U12 J9|C43 U8 J10|A2 1 37
3id/II/Stettin|5 G2 G9 54|6 F34 42|C3 K2 U9|A3 2 38
4id/II/Bromberg|7 14 149|8 49 140|C4 M3 D12|A4 17 53
5id/III/Frankfurt an der Oder|9 LG8 48|10 G12 52|C5 D2 U3|A5 18 54
6id/III/Brandenburg an der Havel|11 20 F35|12 24 64|C6 K6 H3|A6 3 39
7id/IV/Magdeburg|13 26 66|14 27 165|C7 H10 U16|A7 4 40
8id/IV/Halle an der Saale|15 F36 93|16 72 153|C8 K7 H12|A8 74 75
9id/V/Glogau|17 19 58|18 G7 154|C9 D4 U10|A9 5 41
10id/V/Posen|19 G6 46|20 47 50|77 F37 155|C10 U1 J1|A10 20 56
11id/VI/Breslau|21 G10 F38|22 G11 51|78 156 157|C11 K1 D8|A11 6 42
12id/VI/Neiße|23 22 62|24 23 63|C12 H4 H6|C44 U2 J11|A12 21 57
13id/VII/Münster|25 13 158|26 15 55|C13 K4 H8|A13 22 58
14id/VII/Düsseldorf|27 16 53|28 F39 159|79 56 57|C14 H11 U5|A14 7 43
15id/VIII/Köln|29 25 161|80 65 160|C15 H7 K8|A15 59 83
16id/VIII/Trier|30 28 68|31 29 69|C16 J7 J8|A16 23 44
17id/IX/Schwerin|33 75 76|34 G89 F90|81 162 163|C17 D17 D18|A17 24 60
18id/IX/Flensburg|35 84 F86|36 31 85|C18 H15 H16|A18 9 45
19id/X/Hannover|37 78 91|38 F73 74|C19 D19 U13|A19 26 62
20id/X/Hannover|39 79 164|40 77 92|C20 D16 H17|A20 10 46
21id/XVIII/Frankfurt am Main|41 87 88|42 F80 81|C21 D6 U6|A21 27 63
22id/XI/Kassel|43 82 83|44 32 167|C22 D5 H14|A22 11 47
23id/XII/Dresden|45 LG100 G101|46 R108 182 B12|C23 SR U17|A23 12 48
24id/XIX/Leipzig|47 139 179|48 106 107|C24 H19 U18|A24 77 78
25id/XVIII/Darmstadt|49 LI115 116 168|50 117 118|C25 D23 D24|A25 25 61
26id/XIII/Stuttgart|51 G119 125|52 121 F122|C26 D25 D26|A26 29 65
27id/XIII/Ulm|53 G123 124|54 120 127 180|C27 U19 U20|A27 13 49
28id/XIV/Karlsruhe|55 LG109 G110|56 F40 111|C28 D20 D21|A28 14 50
29id/XIV/Freiburg im Breisgau|57 113 114|58 112 142|84 169 170|C29 D22 J5|A29 30 76
30id/XV/Straßburg|60 99 143|85 105 136|C30 D15 H9|A30 51 84
31id/XXI/Saarbrücken|32 70 174|62 60 137 166|C31 D7 U7|A31 31 67
32id/XII/Bautzen|63 102 103|64 177 178 B13|C32 H18 H20|A32 28 64
33id/XVI/Metz|66 98 130|67 135 144|C33 D9 D13|A33 33 34
34id/XVI/Metz|68 67 145|86 30 173|C34 U14 J12|C45 H13 J13|A34 69 70
35id/XVII/Thorn|70 21 61|87 141 176|C35 H5 J4|A35 71 81
36id/XVII/Danzig|69 129 175|71 G5 128|CLH LH1 LH2|A36 36 72
37id/XX/Allenstein|73 147 151|75 146 150|C37 D10 D11|A37 73 82
38id/XI/Erfurt|76 71 95|83 94 96|C38 J2 J6|A38 19 55
39id/XV/Colmar|61 126 132|82 171 172|C39 D14 J3|A39 66 80
40id/XIX/Chemnitz|88 104 181|89 133 134|C40 SC U21|A40 32 68
41id/XX/Deutsch-Eylau|72 18 59|74 148 152|C41 K5 U4|A41 35 79
42id/XXI/Saarburg|59 97 138|65 17 131|C42 U11 U15|A42 8 15
1bav/I/München|1 BL 1|2 2 16 B1|C1 S1 S2|A1 1 7
2bav/I/Augsburg|3 3 20|4 12 15|C2 L4 L8|A2 4 9
3bav/II/Landau|5 22 23|6 17 18|C3 L3 L5|A3 5 12
4bav/II/Würzburg|7 5 9 B2|8 4 8|C4 U1 U2|A4 2 11
5bav/III/Nürnberg|9 14 21|10 7 19|C5 L1 L6|A5 6 10
6bav/III/Regensburg|11 10 13|12 6 11|C6 L2 L7|A6 3 8
`,"The peacetime roster shows the brigades before mobilization. The headquarters locations and brigade assignments incorporate corrections from the May 1914 lists.",{
    "10id":{note:"Von Bremen lists the same regiments twice under the 19th and 20th Brigades. The May 1914 roster places the 6th Grenadiers and 46th Infantry in the 19th Brigade."},
    "30id":{note:"The Saxon 105th Infantry served with the 85th Brigade in Straßburg. Its home formation was the 89th Brigade of the 40th Division."},
    "40id":{note:"The 105th Infantry was on detached service with the 30th Division in Straßburg. Its companies appear there."},
    "gcd":{note:"The Guard Cavalry Division was the army’s only standing cavalry division. The other mounted brigades served under infantry divisions or corps before mobilization."}
  });

  // The 1895 register places the artillery brigades directly under corps.
  // Each infantry regiment had a two-company IV half-battalion until 1897.
  const book95=["Prussian War Ministry · Rang- und Quartier-Liste 1895 · pp. 42–89, 365–406, 927–929",
    "https://archive.org/details/ranglistederkoe00armegoog/page/n88/mode/2up"];
  const law93=["Army strength law, 3 August 1893 · § 2",
    "https://de.wikisource.org/wiki/Gesetz%2C_betreffend_die_Friedenspr%C3%A4senzst%C3%A4rke_des_deutschen_Heeres._Vom_3._August_1893"];
  const note95="The fourth battalion trained just two companies. In 1897 the army combined these half-battalions to form new regiments.";
  const training=["Eckhard Karlitzky · From the 1893 increase to the 1897 reorganization",
    "https://www.deutschesheer-zweiteskaiserreich.de/aufsatz-1-b-hergang-frieden/"];
  const saxony=["Saxon Army · Peacetime organization through 1914","https://de.wikipedia.org/wiki/S%C3%A4chsische_Armee"];
  const saxBrigade=(n,i,cav=false)=>[(cav?"Cavalry":"Infantry")+" Brigade "+n+" · Saxon brigade history",
    "https://de.wikipedia.org/wiki/"+i+"._"+(cav?"Kavallerie":"Infanterie")+"-Brigade_Nr._"+n];
  roster(1890,"1 May 1895",[book95,law93,training],`
1gd/Guard/Berlin|1 FG1 FG3 GJ LB|2 FG2 GF FG4
2gd/Guard/Berlin|3 G1 G3 GS|4 G2 G4
gcd/Guard/Berlin|C1 GK GC|C2 U1 U3|C3 D1 D2|C4 GH U2
1id/I/Königsberg|1 G1 41|2 F33 59|C1 K3 D1|C37 D11 U12
2id/I/Königsberg|3 G4 45|4 G3 43|C2 D10 U8
3id/II/Stettin|5 G2 42|6 G9 54|C3 K2 U9
4id/II/Bromberg|7 F34 129|8 49 140|C4 D3 D12
5id/III/Frankfurt an der Oder|9 LG8 48|10 G12 52|C5 D2 U3
6id/III/Brandenburg an der Havel|11 20 F35|12 24 64|C6 K6 H3
7id/IV/Magdeburg|13 26 66|14 27 93|C7 H10 U16
8id/IV/Erfurt|15 F36 71|16 72 96|C8 K7 H12
9id/V/Glogau|17 50 58|18 G7 19|C9 D4 U10
10id/V/Posen|19 G6 46|20 F37 47|C10 LH2 U1
11id/VI/Breslau|21 G10 F38|22 G11 51|C11 K1 D8 H4
12id/VI/Neiße|23 22 62|24 23 63|C12 H6 U2
13id/VII/Münster|25 13 56|26 15 55|C13 K4 H8
14id/VII/Düsseldorf|27 16 53|28 F39 57|C14 H11 U5
15id/VIII/Köln|29 F40 65|30 28 68|C15 K8 H7
16id/VIII/Trier|31 29 69|32 30 70|C16 D7 H9
17id/IX/Schwerin|33 75 76|34 G89 F90|C17 D17 D18
18id/IX/Flensburg|35 84 F86|36 31 85|C18 H15 H16
19id/X/Hannover|37 78 91|38 F73 74|C19 D19 U13
20id/X/Hannover|39 79 82|40 77 92|C20 D16 H17
21id/XI/Frankfurt am Main|41 87 88|42 F80 81|C21 H13 U6
22id/XI/Kassel|43 83 95|44 32 94|C22 D5 H14
25id/XI/Darmstadt|49 LI115 116|50 117 118|C25 D23 D24
28id/XIV/Karlsruhe|55 LG109 G110|56 25 111|C28 D20 D21
29id/XIV/Freiburg im Breisgau|57 113 114|58 112 142|C29 D14 D22
30id/XV/Straßburg|59 97 136|60 99 143 105|C30 U7 U11
31id/XV/Straßburg|61 132 138 126|62 60 137|C31 D15 U15
33id/XVI/Metz|65 17 144|66 98 130|C33 D9 D13
34id/XVI/Metz|67 67 131|68 135 145|C34 D6 U14
35id/XVII/Graudenz|69 14 141|70 21 61|C35 K5 U4
36id/XVII/Danzig|71 G5 128|72 18 44|C36 LH1 H5
26id/XIII/Stuttgart|51 G119 125|52 121 F122|C26 D25 D26
27id/XIII/Ulm|53 G123 124|54 120|C27 U19 U20
`,note95,{
    gcd:{note:"The fourth Guard Cavalry Brigade now commands the Leib Guard Hussars and the 2nd Guard Uhlans."},
    "27id":{note:"The Württemberg 126th Infantry was detached to the 61st Brigade of the 31st Division in Straßburg. The 54th Brigade retained the 120th Infantry."},
    "30id":{note:"The 60th Brigade included Saxony’s 105th Infantry on detached service."}
  });
  roster(1890,"1895",[saxony,saxBrigade(46,2),saxBrigade(47,3),saxBrigade(64,6),law93,training],`
23id/XII/Dresden|45 LG100 G101|46 102 103|C23 SR U17
24id/XII/Leipzig|47 134 139|48 106 107|C24 H18 H19
32id/XII/Dresden|63 104 133|64 R108 B12 B13 B15|C32 SC U18
`,note95);
  const bav95=["Bavarian War Ministry · Militär-Handbuch 1895 · pp. 27–36",
    "https://books.google.com/books?id=o4epVX--iI8C&pg=PA27"];
  roster(1890,"1895",[bav95,law93,training],`
1bav/I/München|1 BL 1|2 2 16|C1 S1 S2
2bav/I/Augsburg|3 3 12 B1|4 10 13|C2 L2 L4
3bav/II/Nürnberg|5 11 15|6 14 19|C3 L1 L6
4bav/II/Würzburg|7 5 9 B2|8 6 7|C4 U1 U2
5bav/II/Landau|9 17 18|10 4 8|C5 L3 L5
`,note95,{"5bav":{note:"The headquarters was in Landau. The 10th Infantry Brigade served in the garrison at Metz."}});

  const book78=["Prussian War Ministry · Rang- und Quartier-Liste 1878 · pp. 42–85",
    "https://www.digitale-sammlungen.de/de/view/bsb11371359?page=60"];
  const note78="The brigades show active troops. Landwehr districts administered by the same headquarters are omitted. Artillery belonged to the corps.";
  roster(1871,"1878",[book78,militaryLaw],`
1gd/Guard/Berlin|1 FG1 FG3 GJ LB|2 FG2 FG4 GF
2gd/Guard/Berlin|3 G1 G3 GS|4 G2 G4
gcd/Guard/Berlin|C1 GK GC|C2 GH U1 U3|C3 D1 D2 U2
1id/I/Königsberg|1 G1 41|2 G3 43|C1 K3 D1 U12
2id/I/Danzig|3 G4 44|4 G5 F33|C2 LH1 U8
3id/II/Stettin|5 G2 F34|6 14 54|C3 K2 D3 U9
4id/II/Bromberg|7 G9 49|8 21 61|C4 D11 H5
5id/III/Frankfurt an der Oder|9 LG8 48|10 G12 52|C5 D2 D12 U3
6id/III/Brandenburg an der Havel|11 20 F35|12 24 64|C6 K6 H3 U11
7id/IV/Magdeburg|13 26 66|14 27 93|C7 K7 H10 U16
8id/IV/Erfurt|15 F36 71|16 72 96|C8 D6 H12
9id/V/Glogau|17 58 59|18 G7 19|C9 K5 D4 U10
10id/V/Posen|19 G6 46|20 F37 50|C10 LH2 U1
11id/VI/Breslau|21 G10 F38|22 G11 51|C11 K1 D8 H4
12id/VI/Neiße|23 18 62|24 23 63|C12 H6 U2
13id/VII/Münster|25 13 53|26 15 55|C13 K4 H8
14id/VII/Düsseldorf|27 16 F39|28 56 57|C14 H11 U5
15id/VIII/Köln|29 F40 65|30 28 68|C15 K8 H7
16id/VIII/Trier|31 29 69|32 30 70|C16 D7 H9
17id/IX/Schwerin|33 75 76|34 G89 F90|C17 D17 D18
18id/IX/Flensburg|35 84 F86|36 31 85|C18 H15 H16
19id/X/Hannover|37 78 91|38 F73 74|C19 D19 U14
20id/X/Hannover|39 79 82|40 67 77|C20 D16 U13 H17
21id/XI/Frankfurt am Main|41 87 88|42 F80 81|C21 D5 H13
22id/XI/Kassel|43 83 95|44 32 94|C22 H14 U6
25id/XI/Darmstadt|49 LI115 116|50 117 118|C25 D23 D24
26id/XIII/Stuttgart|51 G119 125|52 121 F122|C26 D25 D26
27id/XIII/Ulm|53 G123 124|54 120|C27 U19 U20
28id/XIV/Karlsruhe|55 LG109 G110|56 22 111|C28 D20 D22
29id/XIV/Freiburg im Breisgau|57 113 114|58 17 112|C29 D14 D21
30id/XV/Metz|59 45 60|60 42 92
31id/XV/Straßburg|61 25 105|62 47 126
xvcd/XV/Metz|C30 D9 D10 D13 U4|C31 D15 U7 U15
`,note78,{
    "16id":{note:"The 7th Dragoons replaced the 7th Uhlans in spring 1878."},
    "30id":{note:"See also the Bavarian garrison brigade in Metz. Its regiments remain under the Bavarian army list."},
    "31id":{note:"Saxony’s 105th Infantry and Württemberg’s 126th Infantry served in the Straßburg garrison."},
    xvcd:{note:"The 31st Cavalry Brigade received the 7th Uhlans in spring 1878. The attached 5th Bavarian Chevaulegers appear with their home brigade."}
  });
  roster(1871,"1878",[saxony,saxBrigade(47,3),saxBrigade(23,1,true),saxBrigade(24,2,true)],`
23id/XII/Dresden|45 LG100 G101|46 102 103
24id/XII/Leipzig|47 104 R108|48 106 107
scd/XII/Dresden|C23 SR H18 U17|C24 H19 SC U18
`,note78,{scd:{note:"The Saxon Cavalry Division commanded both mounted brigades until its dissolution on 1 April 1887."}});
  const bav78=["Bavarian War Ministry · Militär-Handbuch 1878 · pp. 17–24",
    "https://www.digitale-sammlungen.de/de/view/bsb11369921?page=45"];
  roster(1871,"1 February 1878",[bav78,militaryLaw],`
1bav/I/München|1 BL 1 B2 B9|2 2 11 B4|C1 K1 K2 L3
2bav/I/Augsburg|3 3 12 B1|4 10 13 B7|C2 L2 L4
3bav/II/Nürnberg|5 6 7 B8|6 14 15 B3|C3 L1 L6
4bav/II/Würzburg|7 5 9 B6|8 B5 B10|C4 U1 U2 L5
`,note78);
  rows.push({year:1871,date:"1 February 1878",id:"metz",kind:"other",state:"Bavaria",level:"brigade",
    title:"Bavarian Garrison Brigade",short:"M",german:"Besatzungs-Brigade Metz",station:"Metz",
    corps:"II Bavarian Corps",sources:[bav78,book78],note:"The brigade served in Metz while remaining on the Bavarian army list.",
    groups:[{title:"Garrison regiments",kind:"inf",units:["4","8"].map(t=>decode(t,"inf","Bavarian ",1871))}]});

  // 1911 predates the creation of XX and XXI Corps. A trailing dash
  // after a regiment number marks a two-battalion regiment.
  const pre12=["Eckhard Karlitzky · Reichsarchiv, corps returns of 1 October 1911 and 1912",
    "https://www.deutschesheer-zweiteskaiserreich.de/anlagen-zu-aufsatz-4/"];
  const transfers=["Thorn · Army reorganization of October 1912",
    "https://kpbc.umk.pl/Content/166640/PDF/KM_01427_1912_II_155.pdf#page=9"];
  const note11="Reconstructed from brigade histories and the transfers of October 1912. Two-battalion regiments appear where identified. Machine-gun assignments varied by garrison.";
  roster(1899,"1 October 1911",[pre12,transfers,handbook],`
1gd/Guard/Berlin|1 FG1 FG3 GJ LB|2 FG2 GF FG4|A1 1 3
2gd/Guard/Berlin|3 G1 G3 GS|4 G2 G4|5 FG5- G5-|A2 2 4
gcd/Guard/Berlin|C1 GK GC|C2 U1 U3|C3 D1 D2|C4 GH U2
1id/I/Königsberg|1 G1 41|2 G3 43|C1 D1 K3|A1 16 52
2id/I/Insterburg|3 G4 44|4 F33 45|C2 U8 U12|A2 1 37
3id/II/Stettin|5 G2 G9|6 F34 42|74 54 149-|C3 K2 U9|A3 2 38
4id/II/Bromberg|7 14 148-|8 49 140|C4 M3 D12|A4 17 53
5id/III/Frankfurt an der Oder|9 LG8 48|10 G12 52|C5 D2 U3|A5 18 54
6id/III/Brandenburg an der Havel|11 20 F35|12 24 64|C6 K6 H3|A6 3 39
7id/IV/Magdeburg|13 26 66|14 27 165-|C7 H10 U16|A7 4 40
8id/IV/Halle an der Saale|15 F36 93|16 72 153-|C8 K7 H12|A8 74 75
9id/V/Glogau|17 19 58|18 G7 154-|C9 D4 U10|A9 5 41
10id/V/Posen|19 G6 46|20 47 50|77 F37 155-|C10 U1 J1|A10 20 56
11id/VI/Breslau|21 G10 F38|22 G11 51|78 156- 157-|C11 K1 D8 H4|A11 6 42
12id/VI/Neiße|23 22 62|24 23 63|C12 H6 U2|A12 21 57
13id/VII/Münster|25 13 158-|26 15 55|C13 K4 H8|A13 22 58
14id/VII/Düsseldorf|27 16 53|28 F39 159-|79 56 57|C14 H11 U5|A14 7 43
15id/VIII/Köln|29 25 65|30 28 68|C15 H7 K8|A15 23 59
16id/VIII/Trier|31 29 69|32 30 70|80 160- 161-|C16 D7 U7|A16 8 44
17id/IX/Schwerin|33 75 76|34 G89 F90|81 162- 163-|C17 D17 D18|A17 24 60
18id/IX/Flensburg|35 84 F86|36 31 85|C18 H15 H16|A18 9 45
19id/X/Hannover|37 78 91|38 F73 74|C19 D19 U13|A19 26 62
20id/X/Hannover|39 79 164-|40 77 92|C20 D16 H17|A20 10 46
21id/XVIII/Frankfurt am Main|41 87 88|42 F80 81|C21 D6 U6|A21 27 63
22id/XI/Kassel|43 82 83|44 32 167-|C22 D5 H14|A22 11 47
25id/XVIII/Darmstadt|49 LI115 116 168-|50 117 118|C25 D23 D24|A25 25 61
26id/XIII/Stuttgart|51 G119 125|52 121 F122|C26 D25 D26|A26 29 65
27id/XIII/Ulm|53 G123 124|54 120 127 180-|C27 U19 U20|A27 13 49
28id/XIV/Karlsruhe|55 LG109 G110|56 F40 111|C28 D20 D21|A28 14 50
29id/XIV/Freiburg im Breisgau|57 113 114|58 112 142|C29 D22 J5|A29 30 76
30id/XV/Straßburg|59 97 136|60 99 143|85 105 138|C30 U11 U15|A30 15 51
31id/XV/Straßburg|61 132 126|62 60 137 166-|C31 D15 H9|A31 31 67
33id/XVI/Metz|65 17 131|66 98 130|C33 D13 H13|A33 33 70
34id/XVI/Metz|67 67 144|68 135 145|86 173- 174-|C34 U14 D9|A34 34 69
35id/XVII/Graudenz|69 129 141|70 21 61|87 175- 176-|C35 H5 J4|C41 K5 U4|A35 71 72
36id/XVII/Danzig|71 G5 128|72 18 59 152-|CLH LH1 LH2|A36 35 36
37id/I/Allenstein|73 147 151|75 146 150|C37 D10 D11|A0 73
38id/XI/Erfurt|76 71 95|83 94 96|C38 J2 J6|A38 19 55
39id/XIV/Colmar|82 171 172|84 169- 170-|C39 D14 J3|A0 66
`,note11);
  roster(1899,"1 October 1911",[saxony,saxBrigade(46,2),saxBrigade(47,3),saxBrigade(64,6),
    saxBrigade(24,2,true),saxBrigade(32,3,true)],`
23id/XII/Dresden|45 LG100 G101|46 177- 178-|C23 SR U17|A23 12 48
24id/XIX/Leipzig|47 139 179-|48 106 107|C24 H19 U18|A24 77 78
32id/XII/Bautzen|63 102 103|64 R108 B12 B13|C32 H18 H20|A32 28 64
40id/XIX/Chemnitz|88 104 181-|89 133 134|C40 SC U21|A40 32 68
`,note11);
  const bav11=["Bavarian War Ministry · Militär-Handbuch 1911 · pp. 19–31, 43",
    "https://books.google.com/books?id=I95ZT0KDX9MC&pg=PA19"];
  roster(1899,"1911",[bav11,handbook],`
1bav/I/München|1 BL 1|2 2 16 B1|C1 S1 S2|A1 1 7
2bav/I/Augsburg|3 3 20|4 12 15|C2 L4 L8|A2 4 9
3bav/II/Landau|5 22 23|6 17 18|C3 L3 L5|A3 5 12
4bav/II/Würzburg|7 5 9 B2|8 4 8|C4 U1 U2|A4 2 11
5bav/III/Nürnberg|9 14 21|10 7 19|C5 L1 L6|A5 6 10
6bav/III/Regensburg|11 10 13|12 6 11|C6 L2 L7|A6 3 8
`,"The Bavarian War Ministry lists the standing brigades and regiments. Machine-gun detachments were still separate commands.");
  rows.find(d=>d.year===1899&&d.id==="2bav").groups.push({title:"Attached to III Battalion, 3rd Bavarian Infantry",
    kind:"support",units:[{title:"1st Bavarian Machine-Gun Detachment",kind:"mg",short:"1",level:"co"}]});
  function brigadeHistory(g){
    const branch={inf:"Infanterie",cav:"Kavallerie",art:"Feldartillerie"}[g.kind];
    const suffix=branch==="Infanterie"&&g.short==="50"?"2._Gro%C3%9Fherzoglich_Hessische":
      branch==="Kavallerie"&&g.short==="17"?"Gro%C3%9Fherzoglich_Mecklenburgische":"Deutsches_Kaiserreich";
    return [g.title+" · Brigade history","https://de.wikipedia.org/wiki/"+g.short+"._"+branch+"-Brigade_("+suffix+")"];
  }
  for(const d of rows){
    if(d.year===1912&&["11id","12id"].includes(d.id)){
      d.sources=[...d.sources,brigadeHistory({title:"78th Infantry Brigade",short:"78",kind:"inf"})];
    }
    if(d.year!==1899||d.kind!=="active"||d.state==="Saxony")continue;
    const related=d.groups.filter(g=>{
      const n=Number(g.short);
      if(g.kind==="inf")return ![49,51,52,53,54].includes(n);
      if(g.kind==="cav")return n<=22||[28,29,30,31,33,34,35,36,37,38,39,41].includes(n);
      return [1,2,15,16,29,30,31,33,34,35,36].includes(n);
    });
    d.sources=[...d.sources,...related.map(brigadeHistory)];
  }

  // Selected standing corps troops by return. The columns after the station
  // refer to 1878, 1895, 1911 and 1913. A dash marks a corps not yet formed.
  // A = field artillery, F = foot artillery, J = Jäger, P = pioneers, T = train.
  const corpsTable=`
Guard/Berlin|A1 A2 F P T|A1 A2 F P T|F P T|F P T
I/Königsberg|A1 A16 J1 F1 P1 T1|A1 A16 J1 F1 P1 P18 T1|J1 F1 P1 P18 T1|F1 P1 P18 T1
II/Stettin|A2 A17 J2 F2 P2 T2|A2 A17 F2 P17 T2|F2 P2 T2|F2 F15 P2 T2
III/Berlin|A3 A18 J3 F3 P3 T3|A3 A18 J3 P3 T3|J3 P3 T3|J3 P3 P28 T3
IV/Magdeburg|A4 A19 J4 F4 P4 T4|A4 A19 F4 P4 T4|J4 F4 P4 T4|J4 F4 P4 T4
V/Posen|A5 A20 J5 F5 P5 T5|A5 A20 J5 F5 P5 T5|J5 F5 P5 T5|J5 F5 P5 P29 T5
VI/Breslau|A6 A21 J6 F6 P6 T6|A6 A21 J6 F6 P6 T6|J6 F6 P6 T6|J6 F6 P6 T6
VII/Münster|A7 A22 J7 F7 P7 T7|A7 A22 J7 F7 P7 T7|J7 F7 P7 T7|J7 F7 P7 P24 T7
VIII/Koblenz|A8 A23 J8 F8 P8 T8|A8 A23 F9 P8 T8|F9 P8 T8|F9 P8 P30 T8
IX/Altona|A9 A24 J14 F9 P9 T9|A9 A24 J9 P9 T9|J9 P9 T9|J9 F20 P9 T9
X/Hannover|A10 A26 J10 P10 T10|A10 A26 P10 T10|J10 P10 T10|J10 P10 T10
XI/Kassel|A11 A25 A27 J11 P11 T11|A11 A25 A27 J11 F3 P11 T11 T25|J11 P11 T11|J11 F18 P11 T11
XII/Dresden|A12 A28 P12 T12|A12 A28 P12 T12|P12 T12|P12 T12
XIII/Stuttgart|A13 A29 P13 T13|A13 A29 P13 T13|P13 T13|P13 T13
XIV/Karlsruhe|A14 A30 F14 P14 T14|A14 A30 J4 J8 J10 J14 F14 P14 T14|F14 P14 T14|F14 P14 T14
XV/Straßburg|A15 J9 F15 P15 T15|A15 A31 F10 F13 P15 P19 T15|J8 J14 F10 F13 P15 P19 T15|J8 J14 F10 F13 P15 P19 T15
XVI/Metz|-|A33 A34 F8 F12 P16 T16|F8 P16 T16|F8 F16 P16 P20 T16
XVII/Danzig|-|A35 A36 J2 F11 F15 P2 T17|J2 F11 P17 T17|J2 F11 F17 P17 T17
XVIII/Frankfurt am Main|-|-|F3 P21 P25 T18|F3 P21 P25 T18
XIX/Leipzig|-|-|P22 T19|P22 T19
XX/Allenstein|-|-|-|J1 P23 P26 T20
XXI/Saarbrücken|-|-|-|P27 T21
I Bavarian/München|A1 A3 P1 T1|A1 A3 P1 T1|P1 T1|P1 T1
II Bavarian/Würzburg|A2 A4 P2 T2|A2 A4 P2 T2|P2 T2|P2 T2
III Bavarian/Nürnberg|-|-|P3 T3|P3 T3`;
  for(const line of corpsTable.trim().split("\n")){
    const [heading,...years]=line.split("|");
    const [higher,station]=heading.split("/");
    const bav=higher.includes("Bavarian"),guard=higher==="Guard";
    const short=guard?"G":higher.split(" ")[0];
    const state=bav?"Bavaria":["XII","XIX"].includes(short)?"Saxony":
      short==="XIII"?"Württemberg":short==="XIV"?"Baden":"Prussia";
    const prefix=guard?"Guard ":bav?"Bavarian ":"";
    const corps=higher+" Corps";
    const german=guard?"Gardekorps":short+". "+(bav?"Bayerisches ":"")+"Armee-Korps";
    const id="ak-"+higher.toLowerCase().replace(" ","-");
    years.forEach((entry,i)=>{
      if(entry==="-")return;
      const year=[1871,1890,1899,1912][i];
      const date=["1878","1895","1 October 1911","1 October 1913"][i];
      const sources=[[book78,militaryLaw],[book95,law93],[pre12,handbook],[handbook,corpsHistory]][i];
      if(bav)sources.unshift([bav78,bav95,bav11,handbook][i]);
      if(state==="Saxony")sources.unshift(saxony);
      const field=[],support=[];
      for(const token of entry.split(" ")){
        const letter=token[0],num=token.slice(1);
        if(letter==="A"){
          field.push(decode(num,"art",prefix,year));
          continue;
        }
        const arm={J:"Jäger Battalion",F:"Foot Artillery Regiment",P:"Pioneer Battalion",T:"Train Battalion"}[letter];
        const kind={J:"jaeger",F:"heavy",P:"pioneer",T:"train"}[letter];
        const title=(num?ordinal(+num)+" ":"")+prefix+arm;
        const battalion=letter!=="F"||year===1871&&short==="XIV";
        support.push({title:battalion?title.replace("Regiment","Battalion"):title,kind,short:num||short,
          level:battalion?"bn":"reg",bns:battalion?1:2,companies:["J","F"].includes(letter)||letter==="P"&&year===1871?4:3,
          mg:letter==="J"&&year===1912});
      }
      const groups=[];
      if(field.length)groups.push({title:field.length>1?"Corps Field Artillery Brigade":"Corps Field Artillery",kind:"art",short:"FA",units:field});
      groups.push({title:"Corps troops",kind:"support",units:support});
      const note="Selected standing units under corps headquarters. "+(field.length?
        "The corps commanded the field artillery. Battery counts are illustrative and include mounted batteries where present.":"The field artillery brigades appear with the divisions.");
      rows.push({year,id,title:corps+" · Corps Troops",kind:"corps",level:"corps",german,short,
        date,state,station,corps,groups,note,sources:[...new Set(sources)]});
    });
  }
  return rows;
})();
