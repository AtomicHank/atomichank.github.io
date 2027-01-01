"use strict";
// Federal Republic of Germany. Army, corps and territorial forces.
// Battalions retain their mobilization stations. Operational assignments are noted.
(()=>{
  const wiki=(label,path)=>[label,"https://de.wikipedia.org/wiki/"+encodeURI(path.replaceAll(" ","_"))];
  const structure=(n,section="Heeres")=>wiki(`Heeresstruktur ${["","I","II","III","IV"][n]} · ${section==="Feldheeres"?"field army":section==="Territorialheeres"?"territorial army":"Army organization"}`,`Gliederung des ${section} (Bundeswehr, Heeresstruktur ${n})`);
  const field=structure(4,"Feldheeres"),territory=structure(4,"Territorialheeres");
  const territorial1989=["Die Bundeswehr 1989 · territorial units and reorganization","https://www.microarmormayhem.com/BW_territorials.pdf"];
  const field1989=["Die Bundeswehr 1989 · field army and company tables","https://www.panzerbataillone-augustdorf.de/app/download/5784505335/Die%2BBundeswehr%2B1989.pdf"];
  const corpsHistory=["Relikte · I Corps formation and headquarters","https://www.relikte.com/nds_heer/korps1.htm"];
  const register=(role,title)=>wiki(role+" · unit register",`Liste der Truppenteile der ${title} des Heeres der Bundeswehr`);
  const aviation=register("Army aviation","Heeresfliegertruppe");
  const signals=register("Signals","Fernmeldetruppe"),engineers=register("Engineers","Pioniertruppe");
  const missile350=["City of Montabaur · Missile Artillery Battalion 350","https://www.montabaur.de/leben/freizeit-und-kultur/stadtlexikon-a-z/r/raketenartilleriebataillon-350/"];
  const earlyTV=wiki("Territorial Defense Command · organization and dates","Kommando Territoriale Verteidigung");
  const north=wiki("LANDJUT · German-Danish corps headquarters","Hauptquartier der Alliierten Landstreitkräfte Schleswig-Holstein und Jütland");
  const transition=wiki("Brigade 55 · transfer to the Franco-German Brigade","Heimatschutzbrigade 55");
  const roman=["","I","II","III","IV","V","VI"];
  const corpsTowns=["","Münster","Ulm","Koblenz"];
  const areaTowns=["","Kiel","Hannover","Düsseldorf","Mainz","Stuttgart","München"];
  const areas=["","Schleswig-Holstein and Hamburg","Lower Saxony and Bremen","North Rhine-Westphalia","Hesse, Rhineland-Palatinate and Saarland","Baden-Württemberg","Bavaria"];
  const yearLabels={1958:"December 1958",1965:"1965",1978:"1978",1985:"1985",1989:"July 1989",1990:"September 1990"};
  const status={"*":"Mobilization unit with stored equipment.","~":"Partly active.","+":"Cadre strength."};

  // Each entry contains a German abbreviation, branch, echelon and English title.
  const types=Object.fromEntries(`StK hq co Headquarters Company
StBttr hq co Headquarters Battery
StStff hq co Headquarters Flight
FmBtl signal bn Signal Battalion
FmKp signal co Signal Company
FmAusbKp signal co Signal Training Company
FrontNaKp recon co Field Intelligence Company
FrontNaLehrKp recon co Field Intelligence Demonstration Company
FeSpähKp recon co Long-Range Reconnaissance Company
DrohnenBttr recon hq Drone Battery
DrohnenLehrBttr recon hq Drone Demonstration Battery
RakArtBtl missile bn Missile Artillery Battalion
NschBtlSW supply bn Special Weapons Supply Battalion
NschKpSW supply co Special Weapons Supply Company
SichBtl security bn Security Battalion
SichKp security co Security Company
FlaRgt sam reg Air Defense Regiment
FlaBtl aa bn Antiaircraft Battalion
HFlgStff helicopter co Army Aviation Squadron
HFlgInstStff repair co Aircraft Maintenance Squadron
HFlgAusbStff training co Flight Training Squadron
HFlgRgt helicopter reg Army Aviation Regiment
InstBtl repair bn Maintenance Battalion
InstKp repair co Repair Company
InstAusbKp repair co Maintenance Training Company
NschBtl supply bn Supply Battalion
NschKp supply co Supply Company
TrspBtl transport bn Transport Battalion
NschAusbKp supply co Supply Training Company
PiBtl engineer bn Engineer Battalion
PiKp engineer co Engineer Company
PiLehrBtl engineer bn Engineer Demonstration Battalion
AmphPiBtl engineer bn Amphibious Engineer Battalion
AmphPiKp engineer co Amphibious Engineer Company
SchwBrBtl engineer bn Floating Bridge Battalion
SchwBrKp engineer co Floating Bridge Company
ABCAbwBtl chemical bn NBC Defense Battalion
ABCAbwLehrBtl chemical bn NBC Defense Demonstration Battalion
ABCAbwKp chemical co NBC Defense Company
SanBtl med bn Medical Battalion
SanLehrBtl med bn Medical Demonstration Battalion
SanKp med co Medical Company
KrTrspBtl med bn Medical Transport Battalion
KrTrspKp med co Medical Transport Company
KrKwKp med co Ambulance Company
FErsBtl training bn Field Replacement Battalion
PzAusbKp training hq Tank Driver Training Company
PzGrenAusbKp training hq Mechanized Infantry Driver Training Company
FJgBtl security bn Military Police Battalion
TopoBttr recon hq Survey Battery
FAusbBtl training bn Field Training Battalion
PplPiKp engineer co Pipeline Engineer Company
PplPiBtl engineer bn Pipeline Engineer Battalion
JgBtl infantry bn Jäger Battalion
PzBtl tank bn Tank Battalion
FArtBtl arty bn Field Artillery Battalion
MrsKp mortar co Mortar Company
VersKp supply co Service Company
WltErsBtl training bn Personnel Replacement Battalion
HSchKp security co Home Defense Company
HSchBtl security bn Home Defense Battalion
BglBttr security co Escort Battery
FlPiKp engineer co River Engineer Company
PzJgKp at co Antitank Company
PzPiKp engineer co Armored Engineer Company
PzPiLehrKp engineer co Armored Engineer Demonstration Company
VersBtl supply bn Service Battalion
PzGrenBtl mech bn Mechanized Infantry Battalion
PzArtBtl arty bn Armored Artillery Battalion
VBK hq hq District Defense Command
VKK hq hq Local Defense Command
HSchRgt infantry hq Home Defense Regiment
FJgKp security co Military Police Company
PiRgt engineer hq Engineer Regiment
SanRgt med hq Medical Regiment
FAusbRgt training hq Field Training Regiment
PplPiRgt engineer hq Pipeline Engineer Regiment
TrspRgt transport hq Transport Regiment
NschRgt supply hq Supply Regiment
HFlgBtl helicopter bn Army Aviation Battalion
PzMrsKp mortar co Armored Mortar Company
WachBtl security bn Guard Battalion
FlaBttr aa co Air Defense Battery
ErsKp training co Replacement Company
SchwPiBtl engineer bn Heavy Engineer Battalion
FArtBttr arty co Field Artillery Battery
PzAufklBtl recon bn Armored Reconnaissance Battalion
FmRgt signal hq Signal Regiment
PzGrenKp mech co Mechanized Infantry Company
JgKp infantry co Jäger Company
FzBtl repair bn Ordnance Battalion
FmLehrBtl signal bn Signal Demonstration Battalion
FmEloKaBtl signal bn Electronic Warfare Battalion
MusKorps hq hq Army Band
FmKdo signal hq Signal Command
ArtKdo arty hq Artillery Command
FlaKdo aa hq Air Defense Command
HFlgKdo helicopter hq Army Aviation Command
InstKdo repair hq Maintenance Command
NschKdo supply hq Supply Command
PiKdo engineer hq Engineer Command
SanKdo med hq Medical Command
PSVKp signal hq Psychological Defense Company
PSVBtl signal hq Psychological Defense Battalion
PSVAusbKp training hq Psychological Defense Training Company
VfgTrKdo hq hq Task Force Headquarters
VersKdo supply hq Service Support Command
Ukdo supply hq Host Nation Support Command
HSchBrig infantry bde Home Defense Brigade
WBK hq hq Military Area Command
FzRgt repair hq Ordnance Regiment
QmRgt supply hq Quartermaster Regiment
FlaArtBtl aa hq Antiaircraft Artillery Battalion
JgRgt infantry hq Jäger Regiment
LePiBtl engineer bn Light Engineer Battalion
FueFmBrig signal hq Command Signal Brigade
FmStab signal hq Signal Staff
StVersBtl supply bn Headquarters and Support Battalion
SichVersRgt security hq Security and Support Regiment
StHQ hq hq Wartime Headquarters
WachAusbKp training co Guard Training Company`.split("\n").map(line=>{
    const [code,kind,level,...words]=line.split(" ");
    return [code,{kind,level,name:words.join(" ")}];
  }));
  // One row per command or regiment. The first field names its headquarters.
  // * = Geräteeinheit, ~ = teilaktiv, + = gekadert. Garrison may be unknown.
  const roster={
    "corps": {
      "1": [
        "StK I Münster|MusKorps 100 Münster|FrontNaKp 100* Münster|FeSpähKp 100 Braunschweig|FErsBtl 110* Greven|FErsBtl 120* Unna-Massen|FErsBtl 130* Preußisch Oldendorf|FErsBtl 140* Erwitte|PzAusbKp 101 Munster|PzAusbKp 102 Augustdorf|PzAusbKp 103 Fürstenau",
        "FmKdo 1 Münster|FmBtl 110 Coesfeld|FmBtl 120 Rotenburg (Wümme)|FmBtl 130 Coesfeld|FmAusbKp 1/I Coesfeld|FmAusbKp 2/I Coesfeld|FmAusbKp 3/I Northeim|FmAusbKp 4/I Rotenburg (Wümme)|FmAusbKp 5/I Rotenburg (Wümme)",
        "ArtKdo 1 Münster|DrohnenBttr 100 Coesfeld|RakArtBtl 150 Wesel|NschBtlSW 120 Werlte|SichBtl 100* Ahaus",
        "FlaKdo 1 Münster|FlaRgt 100 Wuppertal|FlaBtl 130* Greven|FlaBtl 140* Greven",
        "HFlgKdo 1 Rheine|HFlgStff 100* Rheine|HFlgInstStff 102 Rotenburg (Wümme)|HFlgAusbStff 8/I Rotenburg (Wümme)|HFlgRgt 10 Faßberg|HFlgRgt 15 Rheine|HFlgRgt 16 Celle-Wietzenbruch",
        "InstKdo 1 Bielefeld|InstBtl 110~ Coesfeld|InstBtl 120~ Rheine|InstBtl 130* Bad Rothenfelde|InstAusbKp 9/I Stadtoldendorf|InstAusbKp 10/I Dülmen|InstAusbKp 11/I Coesfeld",
        "NschKdo 1 Rheine|NschBtl 110 Rheine|TrspBtl 170~ Rheine|TrspBtl 180* Bad Rothenfelde|NschAusbKp 14/I Lüneburg|NschAusbKp 15/I Delmenhorst|NschAusbKp 16/I Rheine|NschAusbKp 17/I Rheine|NschAusbKp 18/I Wesel",
        "PiKdo 1 Münster|PiBtl 110~ Minden|PiBtl 120 Dörverden|AmphPiBtl 130~ Minden|PiBtl 140 Emmerich am Rhein|PiBtl 150* Höxter|SchwBrBtl 160* Minden|SchwBrBtl 170* Dünsen|ABCAbwBtl 110+ Emden",
        "SanKdo 1 Münster|SanBtl 110* Uedem|SanBtl 120* Ochtrup|KrTrspBtl 130+ Vechta"
      ],
      "2": [
        "StK II Ulm|FrontNaKp 200* Nersingen|FeSpähKp 200 Weingarten|FErsBtl 210* Dillingen|FErsBtl 220* Engstingen|FErsBtl 230* Weißenhorn|FErsBtl 240* Calw|PzAusbKp 201 Dornstadt|PzAusbKp 202 Dornstadt|PzAusbKp 203 Feldkirchen",
        "FmKdo 2 Ulm|FmBtl 210 Dillingen an der Donau|FmBtl 220 Donauwörth|FmBtl 230 Dillingen an der Donau|FmAusbKp 1/II Dillingen an der Donau|FmAusbKp 2/II Dillingen an der Donau|FmAusbKp 3/II Donauwörth|FmAusbKp 4/II Bruchsal|FmAusbKp 5/II Bruchsal",
        "HFlgKdo 2 Laupheim|HFlgStff 200* Laupheim|HFlgAusbStff 8/II Roth|HFlgRgt 20 Neuhausen ob Eck|HFlgRgt 25 Laupheim|HFlgRgt 26 Roth",
        "ArtKdo 2 Ulm|DrohnenBttr 200 München|RakArtBtl 250 Engstingen|NschBtlSW 220 Günzburg|SichBtl 200* Engstingen",
        "FlaKdo 2 Ulm|FlaRgt 200 München|FlaBtl 230* Garching|FlaBtl 240* Garching",
        "PiKdo 2 Ulm|PiBtl 210 München|PiLehrBtl 220 München|AmphPiBtl 230 Ingolstadt|PiBtl 240~ Passau|PiBtl 250* Rainau|SchwBrBtl 260* Münchsmünster|SchwBrBtl 270* Hemau|ABCAbwLehrBtl 210 Sonthofen",
        "SanKdo 2 Ulm|SanBtl 210* Münsingen|SanBtl 220* Sigmaringen|KrTrspBtl 230+ Münsingen",
        "NschKdo 2 Ulm|NschBtl 210 Ulm|TrspBtl 270~ Nürnberg|TrspBtl 280* Fürth|NschAusbKp 14/II Ulm|NschAusbKp 18/II Ulm|NschAusbKp 19/II Nürnberg",
        "InstKdo 2 Ulm|InstBtl 210~ Engstingen|InstBtl 220~ Ulm|InstBtl 230* Engstingen|InstAusbKp 9/II Kempten (Allgäu)|InstAusbKp 10/II Bruchsal|InstAusbKp 11/II Bruchsal"
      ],
      "3": [
        "StK III Koblenz|MusKorps 300 Koblenz|FrontNaLehrKp 300 Diez an der Lahn|FeSpähKp 300 Fritzlar|FErsBtl 310* Diez|FErsBtl 320* Buch|FErsBtl 330* Diez|FErsBtl 340* Saarlouis|PzAusbKp 301 Stadtallendorf|PzAusbKp 302 Külsheim|PzGrenAusbKp 303 Hammelburg",
        "FmKdo 3 Koblenz|FmBtl 310 Koblenz|FmBtl 320 Frankenberg (Eder)|FmBtl 330 Koblenz|FmAusbKp 1/III Koblenz|FmAusbKp 2/III Koblenz|FmAusbKp 3/III Gerolstein|FmAusbKp 4/III Mayen|FmAusbKp 5/III Frankenberg",
        "HFlgKdo 3 Mendig|HFlgStff 300* Mendig|HFlgAusbStff 8/III Niederstetten|HFlgRgt 30 Niederstetten|HFlgRgt 35 Mendig|HFlgRgt 36 Fritzlar",
        "ArtKdo 3 Koblenz|DrohnenLehrBttr 300 Idar-Oberstein|RakArtBtl 350 Montabaur|NschBtlSW 320 Herborn-Seelbach|SichBtl 300 Gießen",
        "FlaKdo 3 Koblenz|FlaRgt 300 Marburg|FlaBtl 330* Marburg|FlaBtl 340* Marburg",
        "PiKdo 3 Koblenz|PiBtl 310 Koblenz|PiBtl 320 Koblenz|AmphPiBtl 330 Speyer|PiBtl 340* Emmerzhausen|PiBtl 350* Stadtallendorf|SchwBrBtl 360~ Koblenz|ABCAbwBtl 310* Zweibrücken",
        "SanKdo 3 Koblenz|SanBtl 310* Buch|SanBtl 320* Gießen|KrTrspBtl 330 Wetzlar",
        "NschKdo 3 Diez an der Lahn|NschBtl 310 Diez|TrspBtl 370 Hermeskeil|TrspBtl 380 Buch|NschAusbKp 14/III Gießen|NschAusbKp 16/III Hermeskeil|NschAusbKp 18/III Gießen",
        "InstKdo 3 Koblenz|InstBtl 310 Koblenz|InstBtl 320~ Koblenz|InstBtl 330* Koblenz|InstAusbKp 9/III Bexbach|InstAusbKp 10/III Volkach|InstAusbKp 11/III Frankenberg (Eder)"
      ]
    },
    "areas": {
      "wbk1": [
        "|FJgBtl 610 Heide|FrontNaKp 600* Neumünster|PSVKp 600* Süderbrarup|TopoBttr 600~ Rendsburg|HFlgStff 600* Hohenlockstedt|ABCAbwBtl 610+ Albersdorf|FErsBtl 610* Husum|FErsBtl 620* Idstedt",
        "FAusbRgt 60* Rendsburg|FAusbBtl 602* Rendsburg|FAusbBtl 603* Rendsburg|FAusbBtl 604* Rendsburg",
        "PiRgt 60* Klein Wittensee|FmKp 600* Klein Wittensee|AmphPiKp 600 Plön|PiBtl 620 Schleswig|PiBtl 630* Albersdorf|PiBtl 640* Idstedt|SchwBrBtl 660+ Schleswig|SchwBrKp 631* Burg|SchwBrBtl 670* Albersdorf|PplPiKp 601 Schleswig|PplPiBtl 600* Idstedt",
        "VfgTrKdo 41~ Schleswig",
        "HSchRgt 71* Neumünster|MrsKp 710* Neumünster|VersKp 710* Neumünster|JgBtl 711* Neumünster|JgBtl 712* Seeth|JgBtl 713* Albersdorf",
        "HSchRgt 81* Süderlügum|VersKp 810* Süderlügum|JgBtl 811* Süderbrarup|JgBtl 812* Idstedt|JgBtl 813* Eutin",
        "FmKdo 600 Kiel|FmBtl 620 Flensburg|FmAusbKp 601 Flensburg",
        "SanKdo 600 Neumünster|SanBtl 610+ Itzehoe|KrTrspKp 601* Hohenwestedt|KrTrspKp 602* Hohenwestedt|KrTrspKp 603* Hohenwestedt|KrTrspKp 604* Hohenwestedt|KrTrspKp 605* Heide|KrTrspKp 606* Heide",
        "VersKdo 600 Flensburg|TrspBtl 610+ Heide|NschBtl 610+ Seeth|NschBtl 620* Süderlügum|InstBtl 610~ Flensburg|InstAusbKp 605 Boostedt|NschAusbKp 607 Seeth",
        "VKK 111* Flensburg|HSchKp 1111* Süderlügum|HSchKp 1112* Süderlügum|HSchKp 1113* Süderlügum|HSchKp 1114* Süderlügum|HSchKp 1115* Süderlügum|WltErsBtl 601* Flensburg|WltErsBtl 602* Süderlügum",
        "VKK 112* Osterrönfeld|HSchKp 1121* Burg|HSchKp 1122* Burg|WltErsBtl 604* Breitenburg",
        "VKK 113* Bad Segeberg|HSchKp 1131* Neumünster|WltErsBtl 603* Neumünster",
        "VKK 114* Lübeck|HSchKp 1141* Panker|HSchKp 1142* Panker"
      ],
      "north": [
        "|TopoBttr 800 Münster|HFlgStff 800* Rheine|FErsBtl 801* Düsseldorf|FAusbBtl 842*|FAusbBtl 843*|FAusbBtl 844*",
        "FAusbRgt 80|FAusbBtl 801*|FAusbBtl 802*|FAusbBtl 803*|FAusbBtl 804*|FAusbBtl 805*",
        "FAusbRgt 81|FAusbBtl 811*|FAusbBtl 812*",
        "FAusbRgt 82|FAusbBtl 821*|FAusbBtl 822*|FAusbBtl 823*",
        "FAusbRgt 83|FAusbBtl 831*",
        "VfgTrKdo 42* Munster",
        "FmKdo 800 Hilden|FmKp 801* Borken|FrontNaKp 800* Düsseldorf|FmBtl 810 Wuppertal|FmBtl 820~ Düsseldorf|FmBtl 830* Borken|FmBtl 840 Essen|PSVBtl 800~ Clausthal-Zellerfeld|PSVAusbKp 801 Neuwied|FmAusbKp 811 Wuppertal|FmAusbKp 821 Düsseldorf",
        "PiKdo 800 Hilden|FmKp 800* Düsseldorf|SchwBrBtl 810* Kranenburg|SchwBrBtl 811* Kranenburg|PplPiBtl 800~ Wuppertal|FErsBtl 802* Wesel",
        "PplPiRgt 80* Wuppertal|PplPiBtl 801* Wuppertal|PplPiBtl 802* Uedem|PplPiBtl 803* Meppen",
        "SanKdo 800 Mönchengladbach|SanBtl 801* Xanten|SanBtl 802* Bückeburg|SanBtl 803* Gütersloh|SanBtl 804* Emden|SanBtl 805* Dortmund|KrTrspKp 801* Burgsteinfurt|KrTrspKp 802* Burgsteinfurt|KrTrspKp 803* Burgsteinfurt|KrTrspKp 804* Burgsteinfurt|KrTrspKp 805* Sendenhorst|KrTrspKp 806* Sendenhorst|KrTrspKp 807* Sendenhorst|KrTrspKp 808* Meppen|KrTrspKp 809* Meppen|KrTrspKp 810* Meppen",
        "VersKdo 800 Lingen (Ems)|InstKp 800 Borken|TrspBtl 801+ Köln|TrspBtl 802* Dortmund|NschBtl 804~ Lingen|NschBtl 805~ Köln",
        "Ukdo 7* Mönchengladbach|VersKp 4701* Borken|SichBtl 471* Xanten|NschBtl 471* Köln|NschBtl 472* Kevelaer|NschBtl 473* Borken|InstBtl 471* Köln|FErsBtl 471* Köln"
      ],
      "wbk2": [
        "|FJgBtl 720 Hannover|FJgBtl 721* Hasbergen|FJgBtl 722* Bremen|TrspBtl 720* Wietmarschen|NschKp 720+ Hannover|InstKp 720+ Hannover|ABCAbwBtl 720* Hage|ABCAbwBtl 4201* Bad Rothenfelde|FmKp 720+ Hannover",
        "PiRgt 72* Meppen|PiBtl 720* Meppen|PiBtl 721* Hage|PiBtl 722* Bremen",
        "SanRgt 72 Hannover|KrKwKp 720* Bremen",
        "SanRgt 720* Hage|KrKwKp 721* Hage"
      ],
      "wbk3": [
        "|FJgBtl 730 Düsseldorf|FJgBtl 731* Düsseldorf|FJgBtl 732* Issum|FJgBtl 733* Münster|ABCAbwBtl 730* Düsseldorf|ABCAbwBtl 4301* Düsseldorf|TrspBtl 730* Düsseldorf|NschKp 730+ Hilden|InstKp 730+ Hilden|FmKp 730+ Hilden",
        "PiRgt 73* Hilden|PiBtl 730* Issum|PiBtl 731* Kranenburg|PiBtl 732* Grefrath|PiBtl 733* Köln",
        "SanRgt 73 Düsseldorf|KrKwKp 730* Düsseldorf",
        "SanRgt 730* Dortmund|KrKwKp 731* Dortmund",
        "Ukdo 3~ Köln|VersKp 4301* Menden|SichKp 4301* Selm|BglBttr 4301* Hasbergen|BglBttr 4302* Münster|KrTrspBtl 431* Dülmen|NschBtl 431* Ochtrup|NschBtl 432* Münster|NschBtl 433* Selm|TrspBtl 431* Münster|TrspBtl 432* Münster|TrspBtl 433* Ochtrup|TrspBtl 434~ Selm|FErsBtl 431* Menden"
      ],
      "south": [
        "|TopoBttr 850* Ulm|HFlgStff 850* Rohrbach (Pfalz)|FErsBtl 851* Urbach|FErsBtl 852* Kraichtal",
        "FAusbRgt 85* Idar-Oberstein|FAusbBtl 851* Idar-Oberstein|FAusbBtl 852* Idar-Oberstein|FAusbBtl 853* Idar-Oberstein|FAusbBtl 854* Idar-Oberstein|FAusbBtl 855* Idar-Oberstein|FAusbBtl 857* Pfungstadt",
        "FAusbRgt 86* München|FAusbBtl 861* München|FAusbBtl 862* München|FAusbBtl 863* München|FAusbBtl 871* Altenstadt",
        "FAusbRgt 88* Sonthofen|FAusbBtl 881* Sonthofen|FAusbBtl 882* Sonthofen",
        "FAusbRgt 89* Feldafing|FAusbBtl 891* Feldafing|FAusbBtl 892* Feldafing|FAusbBtl 893* Feldafing",
        "VfgTrKdo 45* Hammelburg",
        "FmKdo 850 Mannheim|FmKp 851* Bad Dürkheim|FmBtl 860 Bad Bergzabern|FmBtl 870~ Weingarten (Württemberg)|FmBtl 880* Kaiserslautern|FmBtl 890 Philippsburg|FmKp 880 Bad Bergzabern|FrontNaKp 850* Oftersheim|PSVBtl 850~ Andernach|FmAusbKp 861 Bad Bergzabern|FmAusbKp 871 Weingarten (Württemberg)",
        "PiKdo 850 Mainz|SchwBrBtl 850 Speyer|SchwBrBtl 860|SchwBrBtl 861|SchwBrBtl 862|PiBtl 863|FlPiKp 850 Neuwied|FlPiKp 800 Neuwied|FlPiKp 851* Wiesbaden|FlPiKp 801* Wiesbaden",
        "PplPiRgt 85|PplPiBtl 850",
        "SanKdo 850 Mannheim|SanLehrBtl 851+ München|SanBtl 852* Schorndorf|SanBtl 853* Friedrichshafen|SanBtl 854* Bengel|SanBtl 855* Külsheim|SanBtl 856* Bensheim|SanBtl 857* Muggensturm|SanBtl 858* Weißenhorn|KrTrspKp 851* Sankt Ingbert|KrTrspKp 852* Sankt Ingbert|KrTrspKp 853* Sankt Ingbert|KrTrspKp 854* Sankt Ingbert|KrTrspKp 855* Sankt Ingbert|KrTrspKp 856* Walkertshofen|KrTrspKp 857* Walkertshofen|KrTrspKp 858* Aalen|KrTrspKp 859* Aalen|KrTrspKp 860* Aalen|KrTrspKp 861* Aalen|KrTrspKp 862* Aalen|KrTrspKp 863* Walkertshofen|KrTrspKp 864* Walkertshofen",
        "VersKdo 850 Limburg|InstKp 850~ Mainz|TrspBtl 851* Homburg|NschBtl 854* Wüschheim",
        "VersKdo 860 Germersheim|InstKp 860~ Karlsruhe|TrspBtl 861+ Achern|TrspBtl 862* Kirchzarten|TrspBtl 863* Muggensturm|NschBtl 864* Achern|NschBtl 865* Worms",
        "Ukdo 8~ Zweibrücken|VersKp 4801* Oberdiebach|SichBtl 481* Kaiserslautern|SichBtl 482* Bexbach|BglBttr 4801* Nünschweiler|BglBttr 4802* Nersingen|BglBttr 4803* Nünschweiler|FmBtl 481* Bruchsal|NschBtl 485* Oftersheim|FErsBtl 481* Bexbach",
        "NschRgt 48* Oberdiebach|NschBtl 481* Oberdiebach|NschBtl 482* Kirchheimbolanden|NschBtl 483* Nünschweiler|NschBtl 484* Kirchheimbolanden",
        "Ukdo 9~ Mannheim|VersKp 4901* Kaiserslautern|PiBtl 491* Bruchsal|KrTrspBtl 491* Hoppstädten|KrTrspBtl 492* Köln|FErsBtl 491* Buch",
        "TrspRgt 49* Wittlich|TrspBtl 492* Borken|TrspBtl 493* Kranenburg",
        "TrspRgt 490* Kaiserslautern|TrspBtl 494* Bexbach|TrspBtl 495* Oftersheim|TrspBtl 496* Kaiserslautern"
      ],
      "wbk4": [
        "|FJgBtl 740 Mainz|FJgBtl 741* Gau-Algesheim|FJgBtl 742* Lahnstein|FJgBtl 743*|ABCAbwBtl 740* Bingen am Rhein|ABCAbwBtl 4401* Baumholder|ABCAbwBtl 4402* Mainz|TrspBtl 740* Gau-Algesheim|NschKp 740+ Mainz|InstKp 740+ Mainz|FmKp 740+ Mainz",
        "PiRgt 74* Budenheim|PiBtl 740* Bingen am Rhein|PiBtl 741* Mainz|PiBtl 742* Bad Dürkheim",
        "SanRgt 74 Mainz|KrKwKp 740* Mainz",
        "SanRgt 740* Sankt Ingbert|KrKwKp 741* Sankt Ingbert",
        "Ukdo 4~ Mainz|VersKp 4401* Bad Schwalbach|SichBtl 441* Mainz|BglBttr 4401* Gießen|BglBttr 4402* Friedberg (Hessen)|SchwBrKp 4401* Speyer|ABCAbwBtl 441* Philippsburg|KrTrspBtl 441* Friedberg|TrspBtl 441* Pfungstadt|TrspBtl 442* Friedberg|TrspBtl 443* Gießen|TrspBtl 444* Buch|NschBtl 444* Friedberg|FErsBtl 441* Bad Schwalbach|FErsBtl 442* Oberdiebach",
        "NschRgt 44* Gau-Algesheim|NschBtl 441* Friedberg|NschBtl 442* Gau-Algesheim|NschBtl 443* Philippsburg"
      ],
      "wbk5": [
        "|FJgBtl 750 Ludwigsburg|FJgBtl 751* Ludwigsburg|ABCAbwBtl 750* Bruchsal|ABCAbwBtl 4501* Pforzheim|TrspBtl 750* Ludwigsburg|NschKp 750+ Ludwigsburg|InstKp 750+ Bruchsal|FmKp 750+ Karlsruhe",
        "SanRgt 75 Stuttgart|KrKwKp 750* Aalen",
        "SanRgt 750* Waldshut|KrKwKp 751* Waldshut",
        "PiRgt 75* Muggensturm|PiBtl 751* Muggensturm",
        "Ukdo 5~ Ludwigsburg|VersKp 4501* Schorndorf|SichBtl 451* Walldürn|BglBttr 4501* Fürth|BglBttr 4502* Alzenau|SchwBrKp 4501* Bruchsal|ABCAbwBtl 451* Philippsburg|InstBtl 451* Urbach|KrTrspBtl 451* Fürth|NschBtl 454* Urbach|FErsBtl 451* Bietigheim-Bissingen",
        "NschRgt 45* Bad Mergentheim|NschBtl 451* Elztal|NschBtl 452* Bad Mergentheim|NschBtl 453* Walldürn",
        "TrspRgt 45* Waldenburg|TrspBtl 451* Waldenburg|TrspBtl 452* Elztal|TrspBtl 453* Fürth|TrspBtl 454* Elztal"
      ],
      "wbk6": [
        "|FJgBtl 760 München|FJgBtl 761* Fürth|FJgBtl 762* Nersingen|ABCAbwBtl 760* Dillingen an der Donau|TrspBtl 760* Weißenhorn|NschKp 760+ München|InstKp 760+ München|FmKp 760+ München",
        "PiRgt 760* Garching|PiBtl 760* Münchsmünster|PiBtl 761* Garching",
        "SanRgt 76 München|KrKwKp 760* Kirchseeon",
        "SanRgt 760* München|KrKwKp 761* Aichach"
      ]
    },
    "districts": {
      "10": [
        "VBK 10* Hamburg|WltErsBtl 605* Hamburg|WltErsBtl 606* Hamburg"
      ],
      "20": [
        "VBK 20* Bremen|HSchKp 2001* Bremen|HSchKp 2002* Bremen|HSchKp 2003* Bremen|WltErsBtl 801* Bremen",
        "HSchRgt 72* Bremen|MrsKp 720* Bremen|VersKp 720* Bremen|JgBtl 721* Emden|JgBtl 722* Bremen|JgBtl 723* Varel"
      ],
      "22": [
        "VBK 22* Hannover|FmKp 722* Hannover|WltErsBtl 803* Hannover",
        "VKK 221* Bückeburg|HSchKp 2211* Bückeburg|HSchKp 2212* Bückeburg|HSchKp 2213* Bückeburg|HSchKp 2214* Bückeburg|WltErsBtl 804* Neustadt am Rübenberge",
        "VKK 222* Nienburg/Weser|HSchKp 2221* Achim|HSchKp 2222* Achim|HSchKp 2223* Leese|HSchKp 2224* Leese",
        "VKK 223* Hildesheim"
      ],
      "23": [
        "VBK 23* Braunschweig",
        "VKK 231* Braunschweig",
        "VKK 232* Göttingen"
      ],
      "24": [
        "VBK 24* Oldenburg|FmKp 724* Oldenburg|NschKp 721* Varel|NschKp 722* Gersten|InstKp 721* Varel|InstKp 722* Gersten",
        "HSchRgt 82* Hasbergen|MrsKp 820* Hasbergen|VersKp 820* Hasbergen|JgBtl 821* Hasbergen|JgBtl 822* Fürstenau|JgBtl 823* Hasbergen",
        "VKK 241* Großenkneten|HSchKp 2411* Bremen|HSchKp 2412* Bremen|HSchKp 2413* Delmenhorst|HSchKp 2414* Delmenhorst|WltErsBtl 807* Oldenburg",
        "VKK 242* Wilhelmshaven|HSchKp 2421* Varel|HSchKp 2422* Varel|WltErsBtl 808* Varel",
        "VKK 243* Aurich|HSchKp 2431* Hage|HSchKp 2432* Hage|WltErsBtl 809* Aurich",
        "VKK 244* Lingen (Ems)|HSchKp 2441* Wietmarschen|HSchKp 2442* Wietmarschen|HSchKp 2443* Wietmarschen|HSchKp 2444* Wietmarschen|WltErsBtl 802* Wietmarschen|WltErsBtl 806* Wietmarschen",
        "VKK 245* Osnabrück|HSchKp 2451* Hasbergen|HSchKp 2452* Hasbergen|WltErsBtl 805* Osnabrück"
      ],
      "25": [
        "VBK 25 Lüneburg|FmKp 725* Rotenburg (Wümme)",
        "VKK 251* Celle|WltErsBtl 810* Celle",
        "VKK 252* Lüneburg",
        "VKK 253* Stade|WltErsBtl 812* Stade",
        "VKK 254* Verden|HSchKp 2541* Verden|HSchKp 2542* Verden|HSchKp 2543* Verden|HSchKp 2544* Verden|WltErsBtl 811* Verden"
      ],
      "31": [
        "VBK 31* Köln|FmKp 731* Köln|NschKp 731* Köln|InstKp 731* Köln|SichBtl 4311* Köln",
        "HSchRgt 93* Aachen|MrsKp 930* Nettersheim|VersKp 930* Nettersheim|JgBtl 931* Aachen|JgBtl 932* Grefrath|JgBtl 933* Hennef",
        "VKK 311* Köln|HSchKp 3111* Köln|HSchKp 3112* Köln|HSchKp 3113* Köln|HSchKp 3114* Köln|HSchKp 3115* Köln",
        "VKK 312* Bonn|HSchKp 3121* Bergisch Gladbach|HSchKp 3122* Bergisch Gladbach|WltErsBtl 816* Hennef",
        "VKK 313* Düren|HSchKp 3131* Düren|WltErsBtl 823* Düren",
        "VKK 314* Aachen|HSchKp 3141* Aachen|HSchKp 3142* Aachen|WltErsBtl 817* Rath|WltErsBtl 820* Rath"
      ],
      "32": [
        "VBK 32* Düsseldorf|FmKp 732* Düsseldorf|NschKp 732* Issum|InstKp 732* Issum|SichBtl 4321* Düsseldorf",
        "HSchRgt 83* Xanten|MrsKp 830* Xanten|VersKp 830* Xanten|JgBtl 831* Xanten|JgBtl 832* Issum|JgBtl 833* Issum",
        "VKK 321* Düsseldorf|HSchKp 3211* Grefrath|HSchKp 3212* Grefrath|HSchKp 3213* Grefrath|HSchKp 3214* Grefrath|WltErsBtl 824* Grefrath|WltErsBtl 825* Grefrath",
        "VKK 322* Wesel|HSchKp 3221* Issum|HSchKp 3222* Issum|WltErsBtl 826* Wesel",
        "VKK 323* Essen|HSchKp 3231* Heiligenhaus|HSchKp 3232* Heiligenhaus|HSchKp 3233* Heiligenhaus|WltErsBtl 829* Essen",
        "VKK 324* Wuppertal|HSchKp 3241* Wuppertal|WltErsBtl 830* Heiligenhaus"
      ],
      "33": [
        "VBK 33* Münster|FmKp 733* Münster|NschKp 733* Greven|InstKp 733* Greven",
        "HSchRgt 73* Greven|MrsKp 730* Greven|VersKp 730* Greven|JgBtl 731* Greven|JgBtl 732* Greven|JgBtl 733* Münster",
        "VKK 331* Münster|HSchKp 3311* Münster|HSchKp 3312* Münster|WltErsBtl 832* Ahlen",
        "VKK 333* Rheine|HSchKp 3331* Rheine|HSchKp 3332* Rheine|WltErsBtl 827* Rheine",
        "VKK 334* Borken|HSchKp 3341* Borken|WltErsBtl 828* Borken",
        "VKK 335* Recklinghausen|HSchKp 3351* Borken"
      ],
      "34": [
        "VBK 34* Arnsberg|FmKp 734* Menden|NschKp 734* Menden|InstKp 734* Menden",
        "VKK 342* Lippstadt|WltErsBtl 818* Erwitte",
        "VKK 343* Dortmund|HSchKp 3431* Dortmund|HSchKp 3432* Dortmund|WltErsBtl 819* Dortmund|WltErsBtl 831* Hamm",
        "VKK 344* Hemer|HSchKp 3441* Menden|HSchKp 3442* Menden|WltErsBtl 815* Menden|WltErsBtl 821* Erwitte",
        "VKK 345* Siegen|WltErsBtl 822* Siegen"
      ],
      "35": [
        "VBK 35* Detmold|InstKp 735* Paderborn",
        "VKK 352* Minden|HSchKp 3521* Minden|HSchKp 3522* Minden|WltErsBtl 813* Minden",
        "VKK 353* Höxter|HSchKp 3531* Paderborn|HSchKp 3532* Paderborn|WltErsBtl 814* Paderborn",
        "VKK 354* Bielefeld|HSchKp 3541* Gütersloh|HSchKp 3542* Gütersloh"
      ],
      "41": [
        "VBK 41* Koblenz|FmKp 741* Koblenz|NschKp 744* Koblenz|InstKp 744* Koblenz|SichBtl 4411* Lautzenhausen",
        "HSchRgt 74* Koblenz|MrsKp 740* Lager Schauren|VersKp 740* Koblenz|JgBtl 741* Koblenz|JgBtl 742* Koblenz|JgBtl 743* Lager Schauren",
        "VKK 411* Mendig|HSchKp 4111* Mendig|HSchKp 4112* Mendig|HSchKp 4113* Mendig|WltErsBtl 865* Mendig",
        "VKK 412* Diez an der Lahn|WltErsBtl 852* Diez an der Lahn",
        "VKK 413* Idar-Oberstein|HSchKp 4131* Baumholder|HSchKp 4132* Baumholder|HSchKp 4133* Baumholder|WltErsBtl 855* Baumholder"
      ],
      "42": [
        "VBK 42* Trier|SichBtl 4421* Naurath|SichBtl 4422* Naurath|VersKp 4420* Naurath",
        "VKK 421* Wittlich|HSchKp 4211* Naurath|HSchKp 4212* Naurath|HSchKp 4213* Naurath|HSchKp 4214* Naurath|SichKp 4421/1* Lautzenhausen|SichKp 4421/2* Lautzenhausen|SichKp 4421/3* Naurath|SichKp 4421/4* Naurath|WltErsBtl 854* Naurath",
        "VKK 422* Gerolstein|HSchKp 4221* Naurath|HSchKp 4222* Naurath|HSchKp 4223* Naurath|HSchKp 4224* Naurath|WltErsBtl 853* Naurath"
      ],
      "43": [
        "VBK 43* Darmstadt|FmKp 743* Mainz|NschKp 743* Bensheim|InstKp 743* Bensheim|SichBtl 4431* Mainz|SichBtl 4432* Mainz|SichBtl 4433* Mainz",
        "HSchRgt 84* Trebur|MrsKp 840* Trebur|VersKp 840* Trebur|JgBtl 841* Trebur|JgBtl 842* Bensheim|JgBtl 843* Hasselroth",
        "VKK 431* Frankfurt am Main|HSchKp 4311* Hasselroth|HSchKp 4312* Hasselroth|HSchKp 4313* Hasselroth|HSchKp 4314* Hasselroth|WltErsBtl 856* Hasselroth",
        "VKK 432* Wiesbaden|HSchKp 4321* Mainz|HSchKp 4322* Mainz|WltErsBtl 857* Bad Schwalbach"
      ],
      "44": [
        "VBK 44* Kassel",
        "VKK 441* Fritzlar|WltErsBtl 859* Emmerzhausen",
        "VKK 442* Rotenburg an der Fulda|WltErsBtl 860* Ockershausen"
      ],
      "45": [
        "VBK 45* Neustadt an der Weinstraße|FmKp 745* Neustadt an der Weinstraße|NschKp 741* Neustadt an der Weinstraße|InstKp 741* Neustadt an der Weinstraße|SichBtl 4451* Kaiserslautern|SichBtl 4452* Kaiserslautern|SichBtl 4453* Zweibrücken|VersKp 4450* Bexbach",
        "HSchRgt 94* Neustadt an der Weinstraße|MrsKp 940* Neustadt an der Weinstraße|VersKp 940* Neustadt an der Weinstraße|JgBtl 941* Neustadt an der Weinstraße|JgBtl 942* Nünschweiler|JgBtl 943* Rohrbach (Pfalz)",
        "VKK 451* Landau in der Pfalz|HSchKp 4511* Rohrbach (Pfalz)|HSchKp 4512* Rohrbach (Pfalz)|HSchKp 4513* Rohrbach (Pfalz)|WltErsBtl 863* Neustadt an der Weinstraße",
        "VKK 452* Worms|HSchKp 4521* Worms|HSchKp 4522* Worms|WltErsBtl 862* Gau-Algesheim",
        "VKK 453* Zweibrücken|HSchKp 4531* Kaiserslautern|HSchKp 4532* Kaiserslautern|HSchKp 4533* Kaiserslautern|HSchKp 4534* Kaiserslautern|HSchKp 4535* Kaiserslautern|SichKp 4453/1* Kaiserslautern|SichKp 4453/2* Zweibrücken|WltErsBtl 861* Kaiserslautern"
      ],
      "46": [
        "VBK 46* Saarbrücken|NschKp 742* Nünschweiler|InstKp 742* Nünschweiler",
        "VKK 461* Merzig|HSchKp 4611* Merzig|HSchKp 4612* Nünschweiler|HSchKp 4613* Nünschweiler|HSchKp 4614* Merzig|WltErsBtl 864* Bexbach"
      ],
      "47": [
        "VBK 47* Gießen|HSchBtl 27 Gießen|HSchBtl 56 Gießen",
        "VKK 471* Marburg an der Lahn|WltErsBtl 851* Gießen|WltErsBtl 858* Gießen"
      ],
      "51": [
        "VBK 51* Ludwigsburg|FmKp 751* Schorndorf|NschKp 751* Schorndorf|InstKp 751* Schorndorf|SichBtl 4511* Schorndorf",
        "HSchRgt 75* Waldenburg|MrsKp 750* Waldenburg|VersKp 750* Waldenburg|JgBtl 751* Waldenburg|JgBtl 752* Oftersheim|JgBtl 753* Ludwigsburg",
        "VKK 511* Stuttgart|HSchKp 5111* Renningen|HSchKp 5112* Renningen|WltErsBtl 870* Renningen",
        "VKK 512* Schwäbisch Gmünd|HSchKp 5121* Rainau|WltErsBtl 871* Schorndorf",
        "VKK 513* Heilbronn|HSchKp 5131* Waldenburg|HSchKp 5132* Waldenburg|WltErsBtl 872* Siegelsbach"
      ],
      "52": [
        "VBK 52* Karlsruhe|FmKp 752* Oftersheim|NschKp 752* Oftersheim|InstKp 752* Oftersheim",
        "VKK 521* Karlsruhe|HSchKp 5211* Bruchsal|HSchKp 5212* Bruchsal|HSchKp 5213* Muggensturm",
        "VKK 522* Mannheim|HSchKp 5221* Oftersheim|HSchKp 5222* Oftersheim|HSchKp 5223* Oftersheim|WltErsBtl 874* Oftersheim",
        "VKK 523* Pforzheim|HSchKp 5231* Pforzheim|HSchKp 5232* Pforzheim|WltErsBtl 875* Pforzheim"
      ],
      "53": [
        "VBK 53* Freiburg im Breisgau|FmKp 753* Kirchzarten|NschKp 753* Kirchzarten|InstKp 753* Kirchzarten",
        "VKK 532* Immendingen|HSchKp 5321* Immendingen|WltErsBtl 876* Neuhausen ob Eck",
        "VKK 533* Freiburg im Breisgau|HSchKp 5331* Achern|HSchKp 5332* Achern|HSchKp 5333* Kirchzarten|HSchKp 5334* Kirchzarten|WltErsBtl 866* Kirchzarten"
      ],
      "54": [
        "VBK 54* Tübingen|FmKp 754* Engstingen|NschKp 754* Hechingen|InstKp 754* Hechingen",
        "HSchRgt 85* Hechingen|MrsKp 850* Hechingen|VersKp 850* Hechingen|JgBtl 851* Burladingen|JgBtl 852* Hechingen|JgBtl 853* Kirchzarten",
        "VKK 541* Reutlingen|HSchKp 5411* Burladingen|HSchKp 5412* Burladingen|WltErsBtl 867* Hechingen",
        "VKK 542* Ulm|HSchKp 5421* Biberach an der Riß|WltErsBtl 868* Amstetten",
        "VKK 543* Weingarten (Württemberg)|HSchKp 5431* Weingarten|HSchKp 5432* Weingarten|WltErsBtl 869* Weingarten"
      ],
      "61": [
        "VBK 61* Augsburg|FmKp 761* Augsburg|NschKp 762* Dillingen an der Donau|InstKp 762* Dillingen an der Donau",
        "HSchRgt 96* Dillingen an der Donau|MrsKp 960* Dillingen an der Donau|VersKp 960* Dillingen an der Donau|JgBtl 961* Nersingen|JgBtl 962* Augsburg|JgBtl 963* Dillingen an der Donau",
        "VKK 611* Donauwörth|WltErsBtl 885* Dillingen an der Donau",
        "VKK 612* Kempten (Allgäu)|HSchKp 6121* Kempten|WltErsBtl 877* Kempten",
        "VKK 613* Augsburg|HSchKp 6131* Augsburg|HSchKp 6132* Augsburg|WltErsBtl 886* Augsburg"
      ],
      "62": [
        "VBK 62* Regensburg",
        "VKK 621* Amberg",
        "VKK 622* Weiden in der Oberpfalz",
        "VKK 623* Regensburg|HSchKp 6231* Regensburg"
      ],
      "63": [
        "VBK 63* Ansbach|FmKp 763* Marktbergel|NschKp 763* Marktbergel|InstKp 763* Marktbergel",
        "HSchRgt 76* Marktbergel|MrsKp 760* Marktbergel|VersKp 760* Marktbergel|JgBtl 761* Veitshöchheim|JgBtl 762* Aschaffenburg|JgBtl 763* Marktbergel",
        "VKK 631* Ansbach|HSchKp 6311* Pfofeld|HSchKp 6312* Pfofeld|HSchKp 6313* Pfofeld|WltErsBtl 878* Roth|WltErsBtl 879* Roth",
        "VKK 632* Nürnberg|HSchKp 6321* Fürth|WltErsBtl 887* Fürth"
      ],
      "64": [
        "VBK 64* Würzburg",
        "VKK 641* Würzburg",
        "VKK 642* Aschaffenburg|HSchKp 6421* Aschaffenburg|HSchKp 6422* Aschaffenburg|HSchKp 6423* Aschaffenburg|WltErsBtl 880* Alzenau"
      ],
      "65": [
        "VBK 65* München|FmKp 765* München|NschKp 761* München|InstKp 761* München",
        "HSchRgt 86* München|MrsKp 860* München|VersKp 860* München|JgBtl 861* Neuburg an der Donau|JgBtl 862* Hemau|JgBtl 863* Eggenfelden",
        "VKK 651* München|HSchKp 6511* Krailling|HSchKp 6512* Krailling|HSchKp 6513* München|WltErsBtl 883* München|WltErsBtl 884* Pöcking",
        "VKK 652* Ingolstadt|HSchKp 6521* Münchsmünster|HSchKp 6522* Münchsmünster|WltErsBtl 881* Garching",
        "VKK 653* Murnau am Staffelsee|HSchKp 6531* Peiting|WltErsBtl 882* Murnau am Staffelsee",
        "VKK 654* Traunstein|SichKp 6516* Traunstein"
      ],
      "66": [
        "VBK 66* Landshut",
        "VKK 661* Deggendorf",
        "VKK 662* Eggenfelden|HSchKp 6621* Eggenfelde"
      ],
      "67": [
        "VBK 67* Bayreuth",
        "VKK 671* Bamberg",
        "VKK 672* Bayreuth"
      ]
    },
    "brigades": {
      "51": "HSchBrig 51~ Eutin|PiKp 510 Plön|ABCAbwKp 510* Eutin|NschKp 510~ Schleswig|InstKp 510~ Schleswig|SanKp 510* Idstedt|JgBtl 511 Flensburg-Weiche|JgBtl 512 Putlos|PzBtl 513 Flensburg-Weiche|PzBtl 514* Putlos|FArtBtl 515 Kellinghusen|FErsBtl 517* Süderbrarup",
      "52": "HSchBrig 52~ Lingen (Ems)|PiKp 520* Wietmarschen|ABCAbwKp 520* Nordhorn|SanKp 520* Nordhorn|NschKp 520~ Lingen|InstKp 520~ Lingen|JgBtl 521 Northeim|JgBtl 522 Fürstenau|PzBtl 523 Lingen|PzBtl 524+ Lingen|FArtBtl 525~ Fürstenau|FErsBtl 527* Nordhorn",
      "53": "HSchBrig 53~ Düren|PiKp 530* Greven|NschKp 530~ Düren|InstKp 530~ Düren|ABCAbwKp 530* Greven|SanKp 530* Menden|JgBtl 531 Ahlen|JgBtl 532~ Euskirchen|PzBtl 533 Düren|PzBtl 534+ Köln|FArtBtl 535~ Euskirchen|FErsBtl 537* Menden",
      "54": "HSchBrig 54~ Trier|PiKp 540* Kaiserslautern|ABCAbwKp 540* Kaiserslautern|SanKp 540* Kaiserslautern|NschKp 540~ Trier|InstKp 540~ Trier|JgBtl 541* Bexbach|JgBtl 542~ Bexbach|PzBtl 543~ Hermeskeil|PzBtl 544~ Hermeskeil|FArtBtl 545~ Lahnstein|FErsBtl 547* Nünschweiler",
      "55": "HSchBrig 55~ Böblingen|PiKp 550* Renningen|ABCAbwKp 550* Renningen|SanKp 550* Renningen|NschKp 550~ Engstingen|InstKp 550~ Stetten am kalten Markt|JgBtl 551* Renningen|JgBtl 552 Böblingen|PzBtl 553+ Stetten am kalten Markt|PzBtl 554+ Stetten am kalten Markt|FArtBtl 555~ Böblingen|FErsBtl 557* Renningen",
      "56": "HSchBrig 56 Oberhausen|PzJgKp 560 Bogen|PzPiLehrKp 560 München|NschKp 560 München|InstKp 560 München|SanKp 560* Garching|PzGrenBtl 561 München|PzGrenBtl 562 Oberhausen|PzBtl 563 Landshut|PzBtl 564* Landshut|PzArtBtl 565 München|FErsBtl 567* Landshut",
      "61": "HSchBrig 61* Idstedt|PiKp 610* Idstedt|JgBtl 611* Klein Wittensee|JgBtl 612* Flensburg|PzBtl 613* Hamburg|FArtBtl 615* Hamburg",
      "62": "HSchBrig 62* Damme|PiKp 620* Damme|VersKp 620* Damme|JgBtl 621* Damme|JgBtl 622* Meppen|PzBtl 623* Wietmarschen|FArtBtl 625* Fürstenau",
      "63": "HSchBrig 63* Menden|PiKp 630* Ahlen|VersKp 630* Menden|JgBtl 631* Menden|JgBtl 632* Erwitte|PzBtl 633* Ahlen|FArtBtl 635* Unna",
      "64": "HSchBrig 64* Gau-Algesheim|PiKp 640* Baumholder|VersKp 640* Gau-Algesheim|JgBtl 641* Baumholder|JgBtl 642* Baumholder|PzBtl 643* Baumholder|FArtBtl 645* Baumholder",
      "65": "HSchBrig 65* Renningen|PiKp 650* Renningen|VersKp 650* Renningen|JgBtl 651* Renningen|JgBtl 652* Schorndorf|PzBtl 653* Münsingen|FArtBtl 655* Philippsburg",
      "66": "HSchBrig 66* Garching|PiKp 660* Garching|VersKp 660* Garching|JgBtl 661* München|JgBtl 662* Heidenheim am Hahnenkamm|PzBtl 663* Heidenheim am Hahnenkamm|FArtBtl 665* Pöcking"
    }
  };

  function commandSet(year){
    const late=year>=1985,detail=year>=1989;
    const phase=structure(year===1958?1:year===1965?2:year===1978?3:4);
    const add=entry=>window.BRD.push({year,date:yearLabels[year],...entry});
    const group=(title,units)=>({title,units:units.filter(Boolean)});
    function unit(row){
      const [type,token,...town]=row.split(" ");
      const n=token.replace(/[*+~]$/,""),code=type+" "+n;
      const {kind,level,name}=types[type];
      const u={kind,level,code,title:name+(n==="-"?"":" "+n),station:town.join(" ")};
      if(n==="-")u.code=type;
      if(status[token.slice(-1)])u.note=status[token.slice(-1)];
      const revise=(changes)=>Object.assign(u,changes);
      if(type==="RakArtBtl"){
        if(year===1965)revise({level:"hq",note:"MGM-29 Sergeant missile system."});
        else if(detail)revise({equip:"lance",companies:n==="250"?3:2,count:3});
        else revise({equip:"lance",companies:3,count:2});
      }
      if(type==="HFlgRgt")u.equip=n.endsWith("6")?"bo105":n.endsWith("5")?"ch53":"uh1";
      if(type==="HFlgStff"&&year===1978)u.equip="alouette";
      if(type==="HFlgBtl")revise({level:"hq",note:"Early mixed aviation battalion."});
      if(type==="FlaRgt"&&n!=="600")revise({equip:"roland",companies:6,count:6});
      if(type==="FlaBtl")revise({equip:"bofors",companies:4,count:6});
      if(type==="PzBtl")revise({equip:/^5[16]/.test(n)?"leo1":"m48",companies:3,count:13});
      if(type==="PzGrenBtl")revise({equip:"marder",third:"m113",companies:3});
      if(type==="JgBtl"){
        u.equip="truck";
        if(n==="532"&&detail)u.note="M113s gave way to trucks in 1988 for reserve training. The battalion resumed a combat role with a training mission in September 1989.";
        else if(late&&/^5[1-5]2$/.test(n)){
          const fuchs=n==="552"&&detail;
          revise({kind:"mech",equip:fuchs?"fuchs":"m113",companies:3,count:fuchs?13:10});
          if(fuchs)u.note="Conversion from M113 to Fuchs carriers began in March 1989.";
        }
      }
      if(type==="PzArtBtl")revise({equip:"m109",companies:2,count:9});
      if(type==="FArtBtl"){
        const reserve=n.startsWith("6");
        revise({equip:n==="555"&&u.station==="Horb am Neckar"?"fh70":"m101",companies:reserve?3:2,count:reserve?6:9});
      }
      if(type==="PzJgKp")u.equip=n==="560"?"jaguar2":n==="550"?"jaguar1":"m48";
      if(type==="PzJgKp"&&late)u.count=12;
      // Date-sensitive changes to the structure IV register.
      if(code==="FErsBtl 340"&&!detail)u.station="Zweibrücken";
      if(code==="PiBtl 630"&&!detail)u.station="Brickeln";
      if(code==="InstKp 560"&&!detail)u.station="Oberhausen";
      if(code==="FJgBtl 900"&&!detail)u.station="Daun";
      if(code==="PzJgKp 560"&&year===1990)u.station="Oberhausen";
      if(code==="FmAusbKp 5/I"&&year===1990)u.station="Clausthal-Zellerfeld";
      if(code==="SanKp 550"&&year===1989)u.station="Stetten am kalten Markt";
      if(code==="SanBtl 110"&&year===1985)revise({station:"Budel, Netherlands",note:"Active in the Netherlands until 1986."});
      if(code==="SchwBrBtl 670"&&!detail)return null;
      if((code==="SchwBrKp 631"||code==="PSVBtl 850")&&detail)return null;
      if(["PzAusbKp 302","PzGrenAusbKp 303"].includes(code)&&year<1990)return null;
      if(code==="PzBtl 553"&&detail)return null;
      if(year===1990&&["FArtBtl 545","PSVKp 600","PSVBtl 800","PSVAusbKp 801","FlPiKp 850","FlPiKp 800","FlPiKp 851","FlPiKp 801"].includes(code))return null;
      return u;
    }
    const list=rows=>rows.split("|").filter(Boolean).map(unit).filter(Boolean);
    const line=(title,rows)=>group(title,list(rows));
    function formation(head,units){
      const {title,code,station,kind}=head;
      const level=/Rgt|VKK/.test(code)?"reg":"bde";
      return {title,code,station,kind,level,units};
    }
    function aviationRegiment(reg,command){
      const {station,equip}=reg;
      const base=Number(reg.code.split(" ")[1])*10;
      const sq=(kind,level,code,title,note)=>({kind,level,code,title,station,note});
      const flight=sq("helicopter","bn","FlgAbt "+(base+1),"Flying Battalion "+(base+1),
        "The staff platoon had five "+(base>=200&&base<300?"Bo 105M":"Alouette II")+" liaison helicopters.");
      Object.assign(flight,{equip,count:{uh1:24,ch53:16,bo105:28}[equip]});
      return {...reg,note:command.title,units:[
        sq("hq","co","StStff","Headquarters Squadron"),flight,
        sq("repair","bn","LfzTAbt "+(base+2),"Aircraft Maintenance Battalion "+(base+2),"The staff platoon directed two squadrons."),
        sq("security","co","HFlgSichStff "+(base+3),"Airfield Defense Squadron "+(base+3),"Mobilization unit with twelve 20 mm guns."),
        sq("security","co","HFlgSichStff "+(base+4),"Airfield Security Squadron "+(base+4),"Mobilization unit."),
        sq("supply","co","HFlgVersStff "+(base+5),"Aviation Supply Squadron "+(base+5))
      ]};
    }
    function organized(rows,label,extras=[]){
      const direct=extras.map(unit),commands=[];
      for(const row of rows){
        if(!row.includes("|")||row.startsWith("|")||row.startsWith("StK ")||row.startsWith("VBK ")){
          direct.push(...list(row));
          continue;
        }
        const [head,...units]=list(row);
        if(units.length)commands.push(formation(head,units));
        else direct.push(head);
      }
      return [group(label,direct),...commands].filter(g=>g.units.length);
    }
    const headquarters=(title,code,station)=>({title,code,station,kind:"hq",level:"hq"});
    const reference=late?"The Structure IV roster combines active formations, cadres and mobilization units. Stations for reserve units identify assembly or equipment sites.":"Only independently identified units are listed under each headquarters.";
    const abridged="This 1985 reconstruction uses the principal commands and battalions of Army Structure IV. The later snapshots show the detailed reserve and local defense network.";
    const notes=year===1985?[abridged]:[reference];
    const staff=year<1978?"Troop Office":"Army Office";
    const office=[headquarters(staff,year<1978?"TrA":"HA","Köln"),headquarters("Army Personnel Office","SDH","Köln")];
    if(year===1965)office.push(headquarters("Depot Organization Command","Kdo DepOrg","Bad Neuenahr-Ahrweiler"));
    if(year>=1978)office.push(headquarters("Army Materiel Office","MatAH","Bad Neuenahr-Ahrweiler"));
    const higher=[group("Army administration",office)];
    const schools=rows=>group("Army schools",rows.map(([name,abbr,town])=>({...headquarters(name+" School",abbr,town),kind:"training"})));
    if(year===1958)higher.push(schools([
      ["Infantry","InfS","Hammelburg"],["Armor","PzTrS","Munster"],["Mechanized Infantry","PzGrenS","Munster"],
      ["Armored Reconnaissance","PzAufklS","Bremen"],["Antitank","PzJgS","Bremen"],["Artillery","ArtS","Idar-Oberstein"],
      ["Engineer","PiS","München"],["Signals","FmS","Sonthofen"],["Air Defense","FlaS","Rendsburg"],
      ["Medical","SanS","München"],["NBC Defense","ABCAbwS","Sonthofen"],["Military Police","FJgS","Sonthofen"],
      ["Quartermaster","QmS","Andernach"],["Airborne and Air Transport","LL/LTS","Altenstadt"],
      ["Ordnance","FzTrS","Sonthofen"],["Mountain and Winter Warfare","Geb/WiKS","Mittenwald"]
    ]),group("Armor School demonstration troops",[
      {...unit("StK PzLehrKGr Munster"),title:"Armored Demonstration Battle Group Headquarters",note:"The group formed at the Armor School on 1 July 1958."}
    ]));
    if(late)higher.push(schools([
      ["Army Officer","OSH","Hannover"],["Military Police and Staff","FJg/StDstS","Sonthofen"],
      ["International Long-Range Reconnaissance","ILRRPS","Weingarten"],["Signals and Electrical Engineering","FmS","Feldafing"],
      ["Combat Arms I","KpfTrS 1","Hammelburg"],["Combat Arms II","KpfTrS 2","Munster"],
      ["Mountain and Winter Warfare","Geb/WiKS","Mittenwald"],["Airborne and Air Transport","LL/LTS","Altenstadt"],
      ["Army Aviation","HFlgWaS","Bückeburg"],["Artillery","ArtS","Idar-Oberstein"],["Air Defense","FlaS","Rendsburg"],
      ["Engineer and Construction","PiS","München"],["NBC Defense","ABCAbwS","Sonthofen"],
      [year===1990?"Army Technical":"Technical Troops I",year===1990?"TSH":"STTr 1","Aachen"],
      [year===1990?"Army Supply":"Technical Troops II",year===1990?"NschS":"STTr 2","Bremen"]
    ]),group("School demonstration and test units",[
      {title:"Airborne Demonstration and Test Company 909",code:"LLLehrVersKp 909",station:"Altenstadt",kind:"training",level:"co"},
      {title:"Army Aviation Test Squadron 910",code:"HFlgVersStff 910",station:"Celle",kind:"helicopter",level:"hq"},
      {title:"Antiaircraft Gun Training Battery 903",code:"FlakAusbBttr 903",station:"Lütjenburg",kind:"training",level:"hq"},
      year===1990&&{title:"Armored Artillery Driver Training Battery 304",code:"PzArtAusbBttr 304",station:"Baumholder",kind:"training",level:"hq"}
    ]));
    if(year===1978)higher.push(line("Headquarters communications","FueFmBrig 900 Meckenheim"));
    if(late)higher.push(
      formation(unit("SichVersRgt BMVg Bonn"),list("StVersBtl BMVg Bonn|WachBtl BMVg~ Siegburg|WachAusbKp 902 Bergisch Gladbach|SichBtl 901* Daun|SichBtl 902* Köln|HFlgStff 900 Bückeburg|TopoBttr 900 Koblenz|FJgBtl 900+ Bonn|ABCAbwBtl 900~ Zweibrücken|FErsBtl 900* Köln|FErsBtl 901* Köln")),
      line("Ministry of Defense wartime headquarters","StHQ I* Gerolstein|StHQ II* Mayen|StHQ III* Mechernich|StHQ IV* Kastellaun|StHQ V* Mayen"),
      formation(unit("FmKdo 900 Rheinbach"),list("FmKp 901* Kastellaun|FmBtl 910 Rheinbach|FmBtl 920 Kastellaun|FmBtl 930 Gerolstein|FmBtl 960~ Mayen|FmBtl 970~ Mannheim|FmAusbKp 921 Kastellaun|FmAusbKp 931 Gerolstein|FmAusbKp 971 Mannheim")),
      formation(unit("FmStab 94 Daun"),list("FmBtl 940 Daun|FmKp 945 Ehra-Lessien|FmKp 946 Hof an der Saale|FmKp 947 Hessisch Lichtenau|FmAusbKp 941 Daun"))
    );
    add({id:"army",kind:"command",number:"H",title:"Army Staff",german:"Führungsstab des Heeres",station:"Bonn",groups:higher,
      sources:late?[phase,field,territory]:[phase,year<1978?earlyTV:north],
      notes:[year<1978?"The Inspector of the Army headed the field army. Territorial defense still reported separately to the Ministry of Defense.":"The Army Staff directed the field and territorial armies. NATO would take operational control of the assigned field forces in wartime. Territorial commands remained under German authority.",
        ...(late?["The ministry’s security and support regiment appears with the Army Office for training and employment. Military Area IV handled its administration."]:[])]});
    for(let i=1;i<=3;i++){
      const num=roman[i],town=corpsTowns[i],hq=`StK ${num} ${town}`;
      const sources=[late?field:phase,wiki("Corps history",num+"._Korps_(Bundeswehr)")];
      if(i===1)sources.push(corpsHistory);
      let groups;
      if(year===1958){
        const first=["","ArtKdo 401 Münster|PiKdo 701 Münster|FzRgt 502 Bielefeld|QmRgt 901 Coesfeld|FlaArtBtl 180 Rheine","FmAusbKp 1/II München","FzRgt 504 Koblenz|ArtKdo 403 Koblenz|PiKdo 703 Koblenz|SanKdo 253 Koblenz"];
        groups=[line("Corps headquarters and early support formations",hq+"|"+first[i])];
        if(i===2)sources.push(signals);
      }else if(!late){
        const signal=year===1965?
          ["","FmBtl 110 Borken|FmBtl 120 Rotenburg (Wümme)|FmBtl 130 Borken","FmBtl 210 Dillingen an der Donau|FmBtl 220 Ansbach|FmBtl 230 Dillingen an der Donau","FmBtl 310 Koblenz|FmBtl 320 Frankenberg (Eder)"]:
          ["","FmBtl 110 Coesfeld|FmBtl 120 Rotenburg (Wümme)|FmBtl 130 Coesfeld","FmBtl 210 Dillingen an der Donau|FmBtl 220 Donauwörth|FmBtl 230 Dillingen an der Donau","FmBtl 310 Koblenz|FmBtl 320 Frankenberg (Eder)|FmBtl 330 Koblenz"];
        const pi=["","SchwPiBtl 110 Minden|SchwPiBtl 120 Dörverden-Barme","SchwPiBtl 220* Hemau","SchwPiBtl 310 Koblenz"];
        if(year===1978){
          pi[1]+="|AmphPiBtl 130 Minden|SchwBrBtl 160* Minden|SchwBrBtl 170* Dünsen";
          pi[2]+="|AmphPiBtl 230 Ingolstadt|SchwBrBtl 260* Ingolstadt|SchwBrBtl 270* Neuenhinzenhausen";
          pi[3]+="|SchwPiBtl 320* Stadtallendorf|AmphPiBtl 330 Speyer";
        }
        signal[i]+=["","|FmAusbKp 2/I Coesfeld","|FmAusbKp 1/II München","|FmAusbKp 1/III Koblenz"][i];
        const aviationTown=["","Rheine-Bentlage","Laupheim","Mendig"][i];
        const missileTown=["","Wesel","Großengstingen",year===1965?"Mayen":"Montabaur"][i];
        const arty=`RakArtBtl ${i}50 ${missileTown}`;
        if(year===1965){
          groups=[line("Headquarters and communications",hq+"|"+signal[i]),line("Army aviation and artillery",`HFlgBtl ${i}00 ${aviationTown}|`+arty)];
          if(i!==2)groups.push(line("Corps engineers",pi[i]));
        }else{
          const aux=["","InstKdo 1 Bielefeld|NschKdo 1 Rheine|SanKdo 1 Münster","FlaKdo 2 Ulm|InstKdo 2 Ulm|NschKdo 2 Ulm|SanKdo 2 Ulm","FlaKdo 3 Koblenz|InstKdo 3 Koblenz|NschKdo 3 Diez|SanKdo 3 Koblenz"];
          const air=["","HFlgStff 101 Rheine-Bentlage|HFlgRgt 10 Celle|HFlgRgt 15 Rheine","HFlgStff 201 Laupheim|HFlgRgt 20 Roth|HFlgRgt 25 Laupheim","HFlgStff 301 Mendig|HFlgRgt 30 Niederstetten|HFlgRgt 35 Mendig"];
          if(i===1)aux[i]+="|FlaKdo 1 Rheine|FlaBtl 110 Wuppertal|SanBtl 110 Budel, Netherlands";
          groups=organized([hq+"|"+aux[i],`FmKdo ${i} ${town}|`+signal[i],`ArtKdo ${i} ${town}|`+arty,
            `HFlgKdo ${i} ${i===1?town:aviationTown}|`+air[i],`PiKdo ${i} ${i===1?"Minden":town}|`+pi[i]],"Corps headquarters and support commands");
        }
        sources.push(aviation,signals,engineers,wiki("Missile artillery · Sergeant and Lance","Raketenartilleriebataillon"));
        if(i===3)sources.push(missile350);
      }else{
        const rows=roster.corps[i].map(row=>detail?row:row.split("|").filter(v=>!/(?:Ausb|FErsBtl|Drohnen|MusKorps)/.test(v)).join("|"));
        groups=organized(rows,"Corps troops").flatMap(g=>{
          if(g.kind!=="helicopter")return [g];
          const corps=g.units.filter(u=>u.level!=="reg");
          return [{...g,units:corps},...g.units.filter(u=>u.level==="reg").map(reg=>aviationRegiment(reg,g))];
        });
        sources.push(aviation,field1989);
        if(i===3)sources.push(missile350);
      }
      add({id:"corps"+i,kind:"corps",number:num,title:num+" Corps",german:num+". Korps",station:town,parent:"army",groups,sources,
        notes:[...notes,...(year===1958?["Corps troops were still forming during this first phase of expansion."]:[
          `In wartime this corps was assigned to ${i===1?"Northern Army Group (NORTHAG)":"Central Army Group (CENTAG)"}.`,
          ...(late?[`Airborne Brigade ${[0,27,25,26][i]} was earmarked as the corps reserve. Its peacetime roster appears under 1st Airborne Division.`]:[]),
          ...(late&&i===1?["The 3rd Panzer Division was earmarked for the Netherlands I Corps. The 6th Panzergrenadier Division trained under I Corps and appears under LANDJUT here."]:[])
        ])]});
    }
    if(year>=1965){
      const troops=[group("Combined headquarters",[headquarters("German headquarters element","DEU LANDJUT","Rendsburg")])];
      const description=["This German-Danish NATO corps covered Schleswig-Holstein and Jutland. The German 6th Panzergrenadier Division came under LANDJUT for operations. Danish units are outside this index."];
      if(late){
        description.push("The division’s artillery listing includes Missile Artillery Battalion 650 and its support units. The German signals, engineers and air defense below transferred from Territorial Command Schleswig-Holstein on mobilization.");
        troops.push(formation(unit("FlaRgt 600+ Rendsburg"),list("FlaBtl 610~ Rendsburg|FlaBtl 620* Rendsburg|FlaBtl 630* Rendsburg")),
          line("Corps signals and engineers","FmBtl 610 Rendsburg|PiBtl 650* Rendsburg"));
      }
      add({id:"landjut",kind:"corps",number:"LJ",parent:"army",title:"LANDJUT · German Contingent",german:"Alliierte Landstreitkräfte Schleswig-Holstein und Jütland",station:"Rendsburg",groups:troops,
        notes:description,sources:late?[north,field,territory,field1989]:[north,phase]});
    }
    if(year<1978){
      const description=year===1958?
        "Territorial Defense Command began organizing district staffs in 1958. The six military areas coordinated mobilization, local security and support to the field army.":
        "The six military areas controlled district defense commands. Local defense commands started forming in 1964. The active territorial force in 1965 included 15 signal, five heavy engineer, seven transport and two pipeline engineer battalions.";
      const groups=[group("Military area headquarters",areaTowns.slice(1).map((town,index)=>({...unit(`WBK ${roman[index+1]} ${town}`),note:areas[index+1]})))];
      if(year===1965)groups.push(line("Ministry guard","WachBtl BMVg Siegburg"));
      add({id:"tv",number:"TV",kind:"territorial",title:"Territorial Defense Command",german:"Kommando Territoriale Verteidigung",station:"Bonn",
        sources:[earlyTV,phase],notes:[description,"This command reported directly to the defense ministry until the 1969 reorganization."],groups});
      return;
    }
    const areaKey=i=>i===1?"terrsh":"wbk"+i;
    const lateSources=[territory,phase,territorial1989];
    function areaRows(key){
      if(detail)return roster.areas[key];
      return roster.areas[key]
        .filter(row=>!/^(?:Ukdo |VKK |NschRgt 4|TrspRgt 4)/.test(row))
        .map(row=>row.split("|").filter(s=>!/(?:Ausb|FErsBtl|PSV|^ABCAbwBtl 4|^KrTrspKp|^KrKwKp)/.test(s)).join("|"))
        .filter(Boolean);
    }
    for(const south of [false,true]){
      const title=south?"South":"North",station=south?"Mannheim":"Mönchengladbach";
      const rows=year===1978?[south?"|VersKdo 850 Limburg an der Lahn|VersKdo 860 Germersheim":"|VersKdo 800 Lingen|SanKdo 800 Mönchengladbach"]:areaRows(south?"south":"north");
      const groups=organized(rows,"Direct support");
      add({id:south?"terrs":"terrn",title:"Territorial Command "+title,number:south?"S":"N",kind:"territorial",german:"Territorialkommando "+(south?"Süd":"Nord"),station,parent:"army",groups,
        sources:late?lateSources:[phase],notes:[south?"The southern command supported Central Army Group through military areas IV, V and VI.":"The northern command supported Northern Army Group through military areas II and III.",
          ...(detail?["Host nation support commands organized German logistical support for incoming American forces. The roster includes mobilization plans and units still forming."]:[]),...notes]});
    }
    const districts=Object.entries(roster.districts);
    for(let i=1;i<=6;i++){
      const key=areaKey(i),first=i===1,number=roman[i],station=areaTowns[i];
      const districtHQ=districts.filter(([id])=>Number(id[0])===i).map(([,rows])=>rows[0].split("|")[0]);
      const direct=year===1978&&first?["VersKdo 600 Flensburg","SanKdo 600 Neumünster","VfgTrKdo 600* Schleswig"]:[];
      if(!detail)direct.push(...districtHQ.map(line=>year===1978?line.replace("*","").replace("43 Darmstadt","43 Wiesbaden"):line));
      if(year===1978&&i===2)direct.splice(1,0,"VBK 21 Osnabrück");
      if(year===1990&&i===5)direct.push("ABCAbwKp 550* Renningen");
      const groups=organized(late?areaRows("wbk"+i):[],year===1978?"Districts and direct commands":"Area troops",direct);
      const name=first?"Territorial Command Schleswig-Holstein":"Military Area "+number;
      add({id:key,number,kind:"territorial",title:name,german:(first?"Territorialkommando Schleswig-Holstein / ":"")+"Wehrbereichskommando "+number,station,
        parent:first?"army":i<4?"terrn":"terrs",groups,sources:late?lateSources:[phase],
        notes:[first?"The staff in Kiel also served as Military Area I for Schleswig-Holstein and Hamburg.":"Military Area "+number+" covered "+areas[i]+".",
          ...(first&&late?["Signal Battalion 610, Engineer Battalion 650 and Air Defense Regiment 600 appear under LANDJUT in their wartime assignments."]:[]),
          ...(i===5&&year===1989?["Brigade 55 is shown in July. The Franco-German Brigade card shows the October transfer of several of the same units."]:[]),...notes]});
    }
    if(year===1978){
      // Army Structure III. Some regimental support companies have no published number.
      const rows=[
        ["Eutin","JgRgt 38|JgBtl 381 Flensburg|JgBtl 382*","JgRgt 39|JgBtl 391 Putlos|JgBtl 392*"],
        ["Lingen","JgRgt 41|JgBtl 411|JgBtl 412* Ochtrup|PzMrsKp 410*","JgRgt 42|JgBtl 421|JgBtl 422* Fürstenau|PzMrsKp 420* Damme|PzJgKp 420*|PzJgKp 421*|PzJgKp 422* Ochtrup"],
        ["Wuppertal","JgRgt 44|JgBtl 441 Ahlen|JgBtl 442*","JgRgt 45|JgBtl 451 Unna|JgBtl 452*"],
        ["Zweibrücken","JgRgt 47|JgBtl 471 Oberbexbach|JgBtl 472*","JgRgt 48|JgBtl 481|JgBtl 482*"],
        ["Böblingen","JgRgt 50|JgBtl 501 Böblingen|JgBtl 502* Böblingen","JgRgt 51|JgBtl 511 Münsingen|JgBtl 512* Renningen"],
        ["Neuburg / Oberhausen","JgRgt 53|JgBtl 531 München|JgBtl 532* München","JgRgt 54|JgBtl 541 Neuburg / Oberhausen|JgBtl 542* Neuburg / Oberhausen"]
      ];
      rows.forEach(([station,first,second],index)=>{
        const n=13+index;
        const support=n===18?"LePiBtl 18*|VersBtl 18*|FErsBtl -*|MrsKp 530*|MrsKp 540*|PzJgKp 530*|PzJgKp 540*|PzJgKp 541*|PzJgKp 542*":
          n===14?"LePiBtl -*|VersBtl 14* Ochtrup|FErsBtl 14* Lingen":"LePiBtl -*|VersBtl -*|FErsBtl -*";
        const regiments=[first,second].map((row,j)=>{
          const [head,...units]=list(row);
          if(n!==18&&(n!==14||j===0)){
            if(n!==14)units.push(unit("MrsKp -*"));
            units.push(...["I","II"].map(suffix=>({...unit("PzJgKp -*"),code:"PzJgKp "+suffix,title:"Antitank Company "+suffix,note:"Mobilization unit. Roman numerals distinguish the two companies here."})));
          }
          return formation(head,units);
        });
        add({id:"hsk"+n,number:String(n),kind:"reserve",level:"bde",branch:"infantry",title:"Home Defense Command "+n,german:"Heimatschutzkommando "+n,station,parent:areaKey(index+1),
          groups:[line("Command and service troops","StK "+n+"+ "+station+"|"+support),...regiments],sources:[phase,wiki("Home defense · organization of Command "+n,"Heimatschutzkommando "+n)],
          notes:["Each regiment paired an active Jäger battalion with a mobilization battalion. Cadre headquarters and stored equipment allowed these commands to expand in wartime."]});
      });
      return;
    }
    if(detail){
      for(const [number,rows] of districts){
        const head=unit(rows[0].split("|")[0]),area=Number(number[0]);
        const extra=year===1990&&number==="51"?["JgBtl 551* Renningen"]:[];
        add({id:"vbk"+number,number,kind:"territorial",title:head.title,german:"Verteidigungsbezirkskommando "+number,station:head.station,parent:areaKey(area),
          groups:organized(rows,"District headquarters and direct troops",extra),sources:[territory,territorial1989],
          notes:["District and local commands organized security, personnel replacements and mobilization in their areas. Home defense regiments are shown where assigned. The roster omits schools and static hospital sites."]});
      }
    }
    for(const [number,row] of Object.entries(roster.brigades)){
      if(number==="55"&&year===1990)continue;
      const [head,...units]=list(row);
      const fieldArmy=number==="51"||number==="56",reserve=number.startsWith("6");
      const station=head.station,area=Number(number[1]);
      const parent=fieldArmy?(number==="51"?"div6":"div8"):areaKey(area);
      const extra=number==="55"&&year===1989;
      if(extra)units.unshift(unit("PzJgKp 550 Stetten am kalten Markt"));
      const src=fieldArmy?field:territory;
      const sources=[src,wiki("Brigade "+number+" · organization and equipment","Heimatschutzbrigade "+number),fieldArmy?field1989:territorial1989];
      const caption=fieldArmy?"The brigade transferred from the territorial army to the field army in 1985.":reserve?"The brigade relied on reservists and stored equipment for mobilization.":"The brigade combined active troops with cadres and units raised on mobilization.";
      add({id:"b"+number,number,title:head.title,kind:fieldArmy?"independent":"reserve",branch:number==="56"?"mech":"infantry",level:"bde",german:"Heimatschutzbrigade "+number,
        station,parent,groups:[group("Brigade headquarters and support", [unit(`StK ${number}${reserve?"*":number==="56"?"":"~"} ${station}`),...units.filter(u=>u.level==="co")]),
          group("Battalions",units.filter(u=>u.level!=="co"))],sources,notes:[caption,...(extra?["This July roster predates the September dissolution. The October Franco-German Brigade card follows the transferring units."]:[])]});
    }
    if(detail){
      add({id:"df",number:"DF",kind:"independent",title:"Franco-German Brigade",german:"Deutsch-Französische Brigade",parent:"wbk5",station:"Böblingen",date:year===1989?"October 1989":yearLabels[year],
        groups:[line("German elements","PzJgKp 550 Stetten am kalten Markt|PzPiKp 550 Donaueschingen|JgBtl 552 Böblingen|FArtBtl 555 Horb am Neckar"),
          line("Binational elements","StK DE/FR Böblingen|VersBtl DE/FR Stetten am kalten Markt")],
        notes:["The brigade formed from German and French units. This view follows the German elements of former Home Defense Brigade 55 and the shared support organization. French national battalions are excluded."],
        sources:[territory,transition,territorial1989,wiki("Franco-German Brigade · formation history","Deutsch-Französische Brigade")]});
    }
  }
  for(const year of [1958,1965,1978,1985,1989,1990])commandSet(year);
})();
