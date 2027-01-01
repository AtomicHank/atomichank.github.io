// West German field-army divisions, Heeresstrukturen I–IV.
(() => {
  "use strict";
  // Location follows a colon. + marks a partly active unit, * a mobilization unit.
  // Each row begins with the station of the formation headquarters.
  const battleGroups = {
    div1: "Hannover|FmBtl1:Hannover|PiBtl1:Hamburg-Harburg|FlaBtl1:Hannover|ArtRgt1:Hannover",
    A1: "Hannover|PzBtl1:Dedelstorf|GrenBtl11:Wolfenbüttel|GrenBtl61:Braunschweig",
    B1: "Hildesheim|GrenBtl1:Hannover|GrenBtl21:Hannover|FArtBtl15:Hildesheim",
    C1: "Nienburg|PzPiKp30:Minden|PzJgBtl1:Nienburg|PzBtl33:Munster|GrenBtl51:Nienburg|VersBtl36:Loccum",
    div2: "Gießen|QmKp2:Diez|FmBtl2:Kassel|PiBtl2:Holzminden|PzJgBtl2:Marburg|FArtRgt2:Gießen",
    A2: "Hann. Münden|GrenBtl2:Neustadt|GrenBtl22:Fritzlar",
    B2: "Kassel|FlaBtl2:Niederlahnstein|PzBtl2:Hemer|GrenBtl12:Göttingen|GrenBtl32:Wolfenbüttel",
    C2: "Göttingen|GrenBtl41:Höxter|GrenBtl42:Kassel|PzGrenBtl43:Göttingen",
    div3: "Buxtehude|PzFmBtl3:Hamburg|PzPiBtl3:Schleswig|PzAufklBtl3:Lingen|PzArtRgt3:Bremen|FlaBtl3:Schleswig|SanBtl3:Bad Eilsen|InstKp3|FJgKp3:Hamburg",
    A3: "Hamburg|PzGrenBtl3|PzBtl3:Hamburg",
    B3: "Schwanewede|PzBtl23:Schwanewede|PzGrenBtl23:Schwanewede",
    div4: "Regensburg|FmBtl4:Regensburg|ArtRgt4:Weiden|InstKp4:Amberg|QmKp4:Murnau|FJgKp4:Regensburg",
    A4: "Amberg|GrenBtl4:Deggendorf|GrenBtl14:Hof|PzBtl4:Amberg|PzAufklBtl4",
    B4: "Bogen|GrenBtl34:Wildflecken|PzGrenBtl113:Roding|PiBtl4:Ingolstadt|PzJgBtl4:Murnau|FlaBtl4:Murnau|PzPiKp110:Bogen",
    C4: "Ellwangen|GrenBtl24:Ellwangen",
    div5: "Koblenz|PzFmBtl5:Grafenwöhr|PiBtl5:Dillingen an der Donau|SanBtl5:Degerndorf|InstKp5:Grafenwöhr|FJgKp5:Grafenwöhr|PzAufklBtl5:Hemer|PzJgBtl5:Grafenwöhr|PzArtRgt5:Grafenwöhr|FlaBtl5:Grafenwöhr|PzBtl5:Hohenfels|PzGrenBtl5:Hohenfels",
    A5: "Koblenz",
    B5: "Grafenwöhr|PzGrenBtl15:Grafenwöhr|PzBtl15:Grafenwöhr",
    C5: "Koblenz",
    div6: "Neumünster|FmBtl6:Neumünster|PiBtl6:Plön|FlaBtl6",
    A6: "Flensburg|PzAufklKp168|GrenBtl16:Flensburg|GrenBtl26:Flensburg|GrenBtl162:Husum",
    B6: "Neumünster|PzJgBtl3:Neumünster|PzBtl13:Boostedt|GrenBtl31:Itzehoe|GrenBtl46:Boostedt",
    div7: "Lippstadt|PzGrenBtl13:Hemer|PzAufklBtl7:Augustdorf|QmBtl7:Lippstadt|FJgKp7:Lippstadt",
    C3: "Unna|PzGrenBtl212:Augustdorf|PzArtBtl215:Augustdorf",
    div8: "Mittenwald|HFlgStff8:Oberschleißheim|GebFmKp8:Mittenwald|GebPzAufklKp8|GebArtRgt8:Mittenwald|GebPzJgBtl8:Traunstein|GebPiBtl8:Brannenburg|GebFlaBtl8:Mittenwald|GebSanBtl8:Brannenburg|GebQmKp8:Mittenwald|GebInstKp8|GebFJgKp8",
    A8: "Bad Reichenhall|GebJgBtl28:Mittenwald|GebJgBtl38:Bischofswiesen",
    B8: "Mittenwald|GebJgBtl8:Mittenwald|GebJgBtl18:Mittenwald",
    div9: "Esslingen am Neckar|LLFmKp9:Esslingen am Neckar|LLPzAufklKp9:Böblingen|LLJgBtl9:Sigmaringen|LLJgBtl19:Kempten|LLJgBtl29:Böblingen|LLArtBtl9:Engstingen|LLPzJgBtl9:Böblingen|LLFlaBtl9:Altenstadt|LLPiKp9:Kempten",
    A9: "Sigmaringen",
    B9: "Sigmaringen"
  };

  // Middle-period brigade lists omit unconfirmed stations.
  const structureII = {
    div1: "Hannover|FmBtl1:Hannover|PzAufklBtl1:Braunschweig|PiBtl1:Holzminden|FlaBtl1|SanBtl1:Bückeburg|NschKp1:Hannover|InstBtl410:Giesen|HMusKorps1:Hannover",
    div2: "Marburg|FmBtl2|PiBtl2|PzAufklBtl2|FlaBtl2|SanBtl2",
    div3: "Buxtehude|FmBtl3:Buxtehude|PiBtl3:Hamburg|PzAufklBtl3:Lüneburg|FlaBtl3|SanBtl3+:Hamburg|InstBtl430:Rotenburg|HMusKorps3:Lüneburg",
    div4: "Regensburg|FmBtl4|PiBtl4|PzAufklBtl4|FlaBtl4|SanBtl4",
    div5: "Diez|FmBtl5|PiBtl5|PzAufklBtl5|FlaBtl5|SanBtl5",
    div6: "Neumünster|FmBtl6:Neumünster|PiBtl6:Plön|PzAufklBtl6:Eutin|SanBtl6+:Itzehoe|FJgKp6:Neumünster|NschKp6|HMusKorps6:Hamburg",
    div7: "Unna|FmBtl7|PiBtl7:Höxter|PzAufklBtl7:Augustdorf|FlaBtl7:Münster|SanBtl7:Hamm|HFlgStff7:Rheine|ABCAbwKp7:Höxter|HMusKorps7",
    div8: "Garmisch-Partenkirchen|GebFmBtl8|GebPiBtl8|GebFlaBtl8:Traunstein|GebSanBtl8",
    div9: "Bruchsal|LLFmBtl9:Bruchsal|HFlgStff9|HMusKorps9:Stuttgart",
    div10: "Sigmaringen|FmBtl10:Sigmaringen|InstKp10:Sigmaringen|NschKp10:Sigmaringen|PzAufklBtl10:Ingolstadt|PiBtl10:Ingolstadt|FlaBtl10:Kempten|SanLehrBtl10:München|HMusKorps10:Ulm",
    div11: "Oldenburg|FmBtl11:Oldenburg|HFlgBtl11:Celle|FlaBtl11:Achim|PiBtl11:Dörverden|PzAufklLehrBtl11:Munster|SanBtl11:Leer|ABCAbwKp11*:Holzminden|HMusKorps11:Bremen",
    div12: "Veitshöchheim|FmBtl12|PiBtl12|FlaBtl12|SanBtl12",
    brig1: "PzGrenBtl11|PzGrenBtl12|PzGrenBtl13|PzBtl14|FArtBtl15|PzPiKp10|PzJgKp10",
    brig2: "PzGrenBtl21|PzGrenBtl22|PzGrenBtl23|PzBtl24|FArtBtl25|PzPiKp20",
    brig3: "PzGrenBtl32|PzBtl33|PzBtl34|PzArtBtl35|PzPiKp30|PzJgKp30",
    brig4: "PzGrenBtl41|PzGrenBtl42|PzGrenBtl43|PzBtl44:Arolsen|FArtBtl45|VersBtl46|PzPiKp40|PzJgKp40",
    brig5: "PzGrenBtl51|PzGrenBtl52|PzGrenBtl53|PzBtl54|FArtBtl55|VersBtl56|PzPiKp50|PzJgKp50",
    brig6: "PzGrenBtl62|PzBtl63|PzBtl64|PzArtBtl65|VersBtl66|PzPiKp60",
    brig7: "PzGrenBtl71|PzGrenBtl72|PzGrenBtl73|PzBtl74|FArtBtl75|VersBtl76|PzPiKp70|PzJgKp70",
    brig8: "PzGrenBtl82|PzBtl83|PzBtl84|PzArtBtl85|VersBtl86|PzPiKp80",
    brig9: "PzGrenLehrBtl92:Munster|PzLehrBtl93:Munster|PzArtLehrBtl95|VersLehrBtl96|PzPiLehrKp90:Munster",
    brig10: "PzGrenBtl101:Ebern|PzGrenBtl102:Bayreuth|PzBtl104:Amberg|FArtBtl105|VersBtl106|PzPiKp100:Weiden|PzJgKp100",
    brig11: "PzGrenBtl111:Freyung|PzGrenBtl112:Regen|PzGrenBtl113:Cham|PzBtl114:Neunburg vorm Wald|FArtBtl115:Neunburg vorm Wald|VersBtl116|PzPiKp110:Weiden|PzJgKp110",
    brig12: "PzGrenBtl122|PzBtl123:Kümmersbruck|PzBtl124:Kümmersbruck|PzArtBtl125|VersBtl126|PzPiKp120:Kümmersbruck|PzJgKp120",
    brig13: "PzGrenBtl131|PzGrenBtl132|PzGrenBtl133|PzBtl134|FArtBtl135|VersBtl136|PzPiKp130|PzJgKp130",
    brig14: "PzGrenBtl142|PzBtl143|PzBtl144|PzArtBtl145|VersBtl146|PzPiKp140|PzJgKp140",
    brig15: "PzGrenBtl152|PzBtl153|PzBtl154:Westerburg|PzArtBtl155|VersBtl156|PzPiKp150|PzJgKp150",
    brig16: "PzGrenBtl161|PzGrenBtl162|PzGrenBtl163|PzBtl164|FArtBtl165|VersBtl166|PzPiKp160|PzJgKp160",
    brig17: "PzGrenBtl171|PzGrenBtl172|PzGrenBtl173|PzBtl174|FArtBtl177|VersBtl176|PzPiKp170|PzJgKp170",
    brig18: "PzGrenBtl182:Bad Segeberg|PzBtl183:Boostedt|PzBtl184:Neumünster|PzArtBtl185|VersBtl186:Neumünster|PzPiKp180",
    brig19: "PzGrenBtl191|PzGrenBtl192|PzGrenBtl193|PzBtl194|FArtBtl195:Münster-Handorf|VersBtl196|PzPiKp190:Ahlen|PzJgKp190",
    brig20: "PzGrenBtl202:Hemer|PzGrenBtl203:Wuppertal|PzBtl204:Hemer|VersBtl206:Essen-Kupferdreh",
    brig21: "PzGrenBtl212|PzBtl213|PzBtl214|PzArtBtl215:Augustdorf|VersBtl216|PzPiKp210",
    brig22: "GebJgBtl221:Mittenwald|GebJgBtl222:Mittenwald|GebJgBtl223*:Kempten|GebPzArtBtl225:Sonthofen|GebVersBtl226|GebPiKp220|GebPzJgKp220",
    brig23: "GebJgBtl231:Bad Reichenhall|GebJgBtl232:Bischofswiesen|GebJgBtl233*|GebArtBtl235:Bad Reichenhall|GebVersBtl236|GebPiKp230:Brannenburg",
    brig24: "PzGrenBtl242|PzBtl243|PzBtl244|PzArtBtl245|VersBtl246:Murnau|PzPiKp240:Straubing",
    brig25: "FschJgBtl251|FschJgBtl252:Nagold|LLArtBtl255:Calw|LLVersBtl256",
    brig26: "FschJgBtl261:Lebach|FschJgBtl262|LLVersBtl266",
    brig28: "PzGrenBtl281|PzGrenBtl282|PzGrenBtl283|PzBtl284|VersBtl286",
    brig29: "FschJgBtl291:Stetten am kalten Markt|PzGrenBtl34:Immendingen|PzGrenBtl293|PzBtl294|FArtBtl295:Immendingen|PzJgKp290",
    brig30: "PzGrenBtl302:Ellwangen|PzBtl303:Dornstadt|PzBtl304:Münsingen|PzArtBtl305:Donauwörth|VersBtl306|PzPiKp300",
    brig31: "PzGrenBtl311|PzGrenBtl312|PzGrenBtl313|PzBtl314|FArtBtl315|VersBtl316|PzJgKp310|PzPiKp310",
    brig32: "PzGrenBtl322|PzGrenBtl323|PzBtl324|FArtBtl325|VersBtl326|PzJgKp320|PzPiKp320",
    brig33: "PzGrenBtl332|PzBtl333|PzBtl334|PzArtBtl335:Luttmersen|VersBtl336|PzPiKp330|PzJgKp330",
    brig35: "JgLehrBtl351|PzGrenBtl352:Wildflecken|PzGrenBtl353|PzBtl354:Hammelburg|FArtBtl355:Hammelburg|VersBtl356:Hammelburg|PzPiKp350:Hammelburg|PzJgLehrKp350",
    brig36: "PzGrenBtl362:Walldürn|PzBtl363|PzBtl364|PzArtBtl365:Walldürn|VersBtl366:Walldürn|PzPiKp360"
  };

  const structureIII = {
    div1: "Hannover|FmBtl1:Hannover|HFlgStff1:Celle|PzAufklBtl1:Braunschweig|PiBtl1:Holzminden|FlaRgt1:Langenhagen|SanBtl1:Hildesheim|VersBtl1|InstBtl1:Giesen|HMusKorps1:Hannover",
    div2: "Kassel|FmBtl2:Kassel|HFlgStff2:Fritzlar|PiBtl2:Hann. Münden|PzAufklBtl2:Hessisch Lichtenau|FlaBtl2|SanBtl2:Marburg|VersBtl2|InstBtl2",
    div3: "Buxtehude|FmBtl3:Buxtehude|HFlgStff3|PiBtl3:Stade|PzAufklBtl3:Lüneburg|FlaRgt3|SanBtl3+:Hamburg|VersBtl3|InstBtl3:Rotenburg|HMusKorps3:Lüneburg",
    div4: "Regensburg|FmBtl4:Regensburg|HFlgStff4|PiBtl4:Bogen|PzAufklBtl4:Roding|FlaBtl4|SanBtl4|VersBtl4|InstBtl4",
    div5: "Diez|FmBtl5:Diez|HFlgStff5|PiBtl5:Lahnstein|PzAufklBtl5:Sontra|FlaRgt5|SanBtl5|VersBtl5|InstBtl5",
    div6: "Neumünster|FmBtl6:Neumünster|PiBtl6:Plön|PzAufklBtl6:Eutin|FlaBtl6|SanBtl6+:Itzehoe|VersBtl6|InstBtl6|HMusKorps6:Hamburg",
    div7: "Unna|FmBtl7:Lippstadt|PiBtl7:Höxter|HFlgStff7:Rheine|PzAufklBtl7:Augustdorf|FlaRgt7|SanBtl7:Hamm|ABCAbwKp7|VersBtl7|InstBtl7:Unna|HMusKorps7",
    div8: "Garmisch-Partenkirchen|GebFmBtl8|GebPiBtl8:Brannenburg|GebPzAufklBtl8:Freyung|GebFlaBtl8:Traunstein|GebSanBtl8|GebVersBtl8|GebInstBtl8",
    div9: "Bruchsal|LLFmBtl9|LLFmKp9:Bruchsal|LLArtBttr9|HMusKorps9:Stuttgart",
    div10: "Sigmaringen|FmBtl10:Sigmaringen|HFlgStff10|PzAufklBtl10:Ingolstadt|FlaRgt10|PiBtl10:Ingolstadt|SanBtl10|VersBtl10|InstBtl10|HMusKorps10",
    div11: "Oldenburg|FmBtl11:Oldenburg|HFlgStff11|FlaRgt11:Achim|PiBtl11:Dörverden|PzAufklLehrBtl11:Munster|SanBtl11:Leer|VersBtl11|InstBtl11|HMusKorps11:Bremen",
    div12: "Veitshöchheim|FmBtl12:Veitshöchheim|HFlgStff12|PiBtl12|PzAufklBtl12:Ebern|FlaRgt12|SanBtl12|VersBtl12|InstBtl12",
    brig1: "PzGrenBtl11|PzGrenBtl12|PzGrenBtl13|PzBtl14|PzArtBtl15|PzPiKp10|PzJgKp10|NschKp10|InstKp10",
    brig2: "PzGrenBtl22|PzBtl23|PzBtl24|PzArtBtl25|PzPiKp20|NschKp20|InstKp20",
    brig3: "PzGrenBtl32|PzBtl33|PzBtl334|PzArtBtl335:Luttmersen|PzPiKp30:Dedelstorf|PzJgKp30|NschKp30|InstKp30",
    brig4: "JgBtl41|JgBtl42|JgBtl43|PzArtBtl45|PzPiKp40|PzJgKp40|NschKp40|InstKp40",
    brig5: "PzGrenBtl51|PzGrenBtl52|PzBtl53|JgBtl56|PzArtBtl55|PzPiKp50|NschKp50|InstKp50",
    brig6: "PzGrenBtl62|PzBtl63|PzBtl64|PzArtBtl65|PzPiKp60|NschKp60|InstKp60",
    brig7: "PzGrenBtl71|PzGrenBtl72|PzBtl74|PzArtBtl75|PzPiKp70|PzJgLehrKp70|NschKp70:Stade|InstKp70:Stade",
    brig8: "PzGrenBtl82|PzBtl83|PzBtl84|PzArtBtl85|PzPiKp80|NschKp80|InstKp80",
    brig9: "PzGrenLehrBtl92:Munster|PzLehrBtl93:Munster|PzArtLehrBtl95|PzPiLehrKp90:Munster|PzJgLehrKp90|NschLehrKp90|InstLehrKp90",
    brig10: "JgBtl101:Ebern|JgBtl102:Bayreuth|PzJgBtl104:Pfreimd|FArtBtl105|PzPiKp100:Weiden|InstKp100|NschKp100",
    brig11: "JgBtl111*|JgBtl112:Regen|JgBtl113:Cham|PzJgBtl114|PzArtBtl115:Neunburg vorm Wald|PzPiKp110|InstKp110|NschKp110",
    brig12: "PzGrenBtl122|PzBtl123:Kümmersbruck|PzBtl124:Kümmersbruck|PzArtBtl125|PzPiKp120:Kümmersbruck|PzJgKp120|InstKp120|NschKp120",
    brig13: "PzGrenBtl131|PzGrenBtl132|PzGrenBtl133|PzBtl134|PzArtBtl135|PzPiKp130|PzJgKp130|InstKp130|NschKp130",
    brig14: "PzGrenBtl142|PzBtl143|PzBtl144|PzArtBtl145|PzPiKp140|PzJgKp140|InstKp140|NschKp140",
    brig15: "PzGrenBtl152|PzBtl153|PzBtl154:Westerburg|PzArtBtl155|PzPiKp150|PzJgKp150|InstKp150|NschKp150",
    brig16: "PzGrenBtl161|PzGrenBtl162|PzBtl164|PzArtBtl165|PzPiKp160|PzJgKp160|InstKp160|NschKp160",
    brig17: "JgBtl171*|JgBtl172:Lübeck|PzGrenBtl173|PzBtl174|PzArtBtl177|PzPiKp170|PzJgKp170|InstKp170|NschKp170",
    brig18: "PzGrenBtl182:Bad Segeberg|PzBtl183:Boostedt|PzBtl184|PzArtBtl185|PzPiKp180|InstKp180|NschKp180",
    brig19: "PzGrenBtl191|PzGrenBtl193|PzBtl194|PzArtBtl195|PzPiKp190:Ahlen|PzJgKp190|InstKp190:Münster|NschKp190:Ahlen",
    brig20: "PzGrenBtl201|PzBtl202|PzBtl203|PzBtl204|PzArtBtl205:Dülmen|PzPiKp200|InstKp200|NschKp200:Unna",
    brig21: "PzGrenBtl212|PzBtl213|PzBtl214|PzArtBtl215:Augustdorf|PzPiKp210|PzJgKp210|InstKp210|NschKp210",
    brig22: "GebJgBtl221:Mittenwald|GebJgBtl222:Mittenwald|GebJgBtl223*:Kempten|GebPzJgBtl224|GebPzArtBtl225:Füssen|GebPiKp220|GebInstKp220|GebNschKp220",
    brig23: "GebJgBtl231:Bad Reichenhall|GebJgBtl232:Bischofswiesen|GebArtBtl235:Bad Reichenhall|GebPiKp230:Brannenburg|GebSanKp230|GebInstKp230|GebNschKp230|GebTrgTKp230",
    brig24: "PzGrenBtl242|PzGrenLehrBtl243|PzBtl244|PzArtBtl245|PzPiKp240:Straubing|InstKp240|NschKp240",
    brig25: "FschJgBtl251|FschJgBtl252:Nagold|FschJgBtl253|LLMrsKp250|LLPiKp250|LLSanKp250|LLVersKp250",
    brig26: "FschJgBtl261:Lebach|FschJgBtl262|FschJgBtl263|LLMrsKp260|LLPiKp260|LLSanKp260|LLVersKp260",
    brig27: "FschJgBtl271:Iserlohn|FschJgBtl272|FschJgBtl273|LLMrsKp270|LLPiKp270|LLSanKp270|LLVersKp270",
    brig28: "PzGrenBtl281|PzBtl282|PzBtl283|PzArtBtl285:Münsingen|PzJgKp280:Dornstadt|NschKp280|InstKp280|PzAusbKp201:Dornstadt",
    brig29: "PzGrenBtl292:Immendingen|PzBtl293|PzBtl294|PzArtBtl295:Immendingen|PzPiKp290|PzJgKp290|InstKp290|NschKp290",
    brig30: "PzGrenBtl302:Ellwangen|PzBtl284|PzBtl303:Heidenheim|PzBtl304|PzArtBtl305:Donauwörth|PzPiKp300|PzJgKp300|InstKp300|NschKp300",
    brig31: "PzGrenBtl311|PzGrenBtl312|PzBtl314|PzArtBtl315|PzJgKp310|PzPiKp310|InstKp310|NschKp310",
    brig32: "PzGrenBtl322|PzGrenBtl323|PzBtl324|PzArtBtl325|PzJgKp320|PzPiKp320|InstKp320|NschKp320",
    brig33: "PzGrenBtl21|PzBtl333|PzBtl34|PzArtBtl35|PzPiKp330|PzJgKp330|InstKp330|NschKp330",
    brig34: "PzGrenBtl341:Wolfhagen|PzBtl342:Arolsen|PzBtl343:Arolsen|PzBtl54:Wolfhagen|PzPiKp340:Hann. Münden|PzJgKp340:Wolfhagen|NschKp340:Fuldatal|InstKp340|InstAusbKp16",
    brig35: "JgLehrBtl351|PzGrenBtl352:Mellrichstadt|PzBtl354:Hammelburg|PzArtBtl355:Wildflecken|PzPiKp350:Hammelburg|PzJgLehrKp350|InstKp350:Hammelburg|NschKp350:Hammelburg",
    brig36: "PzGrenBtl362:Walldürn|PzBtl363|PzBtl364|PzArtBtl365:Walldürn|PzPiKp360|PzJgKp360|InstKp360|NschKp360"
  };

  // Heeresstruktur IV baseline. The date-specific changes are applied below.
  const structureIV = {
    div1: "Hannover|HMusKorps1:Langenhagen|FmBtl1:Hannover|FmKp1:Dannenberg|HFlgStff1:Celle|PzAufklBtl1:Braunschweig|FlaRgt1:Langenhagen|PiBtl1:Holzminden|ABCAbwKp1:Emden|SanBtl1+:Hildesheim|NschBtl1+:Hannover|InstBtl1+:Giesen|FErsBtl11*:Bad Rothenfelde|FErsBtl12*:Bad Rothenfelde|FErsBtl13*:Minden|FErsBtl15*:Neustadt am Rübenberge|JgBtl16*:Minden|JgBtl17*:Giesen|SichBtl18*:Giesen|FmAusbKp1/1:Hannover|StAusbKp2/1:Northeim|PzAufklAusbKp3/1:Braunschweig|InstAusbKp5/1:Wolfenbüttel|InstAusbKp6/1:Hannover|NschAusbKp7/1:Hannover",
    art1: "Hannover|BeglBttr1:Steyerberg|FArtBtl11:Hannover|RakArtBtl12:Nienburg|BeobBtl13:Wolfenbüttel",
    brig1: "Hildesheim|PzJgKp10:Hildesheim|PzPiKp10:Holzminden|NschKp10:Hildesheim|InstKp10:Hildesheim|PzGrenBtl11+:Hildesheim|PzGrenBtl12:Osterode am Harz|PzGrenBtl13:Wesendorf|PzBtl14:Hildesheim|PzArtBtl15:Stadtoldendorf",
    brig2: "Braunschweig|PzJgKp20:Braunschweig|PzPiKp20:Braunschweig|NschKp20:Braunschweig|InstKp20:Braunschweig|PzBtl21+:Braunschweig|PzGrenBtl22:Braunschweig|PzBtl23:Braunschweig|PzBtl24:Braunschweig|PzArtBtl25:Braunschweig",
    brig3: "Nienburg|PzJgKp30:Neustadt am Rübenberge|PzPiKp30:Nienburg|NschKp30:Nienburg|InstKp30:Nienburg|PzBtl31+:Nienburg|PzGrenBtl32:Nienburg|PzBtl33:Neustadt am Rübenberge|PzBtl34:Nienburg|PzArtBtl35:Neustadt am Rübenberge",
    div2: "Kassel|HMusKorps2:Kassel|FmBtl2:Kassel|FmKp2:Frankenberg|HFlgStff2:Fritzlar|PzAufklBtl2:Hessisch Lichtenau|FlaRgt2:Kassel|PiBtl2:Hann. Münden|ABCAbwKp2:Zweibrücken|SanBtl2+:Marburg|NschBtl2+:Kassel|InstBtl2+:Kassel|FErsBtl21*:Ockershausen|FErsBtl22*:Ockershausen|FErsBtl23*:Arolsen|FErsBtl24*:Wolfhagen|FErsBtl25*:Fuldatal|JgBtl26*:Wolfhagen|JgBtl27*:Fuldatal|SichBtl28*:Frankenberg|FmAusbKp1/2:Fuldatal|StAusbKp2/2:Warburg|PzAufklAusbKp3/2:Hess. Lichtenau|InstAusbKp5/2:Hofgeismar|InstAusbKp6/2:Baunatal|NschAusbKp7/2:Kassel",
    art2: "Kassel|BeglBttr2:Schwalmstadt|FArtBtl21:Schwalmstadt|RakArtBtl22:Schwalmstadt|BeobBtl23:Stadtallendorf",
    brig4: "Göttingen|PzJgKp40:Kassel|PzPiKp40:Kassel|NschKp40:Fuldatal|InstKp40:Göttingen|PzGrenBtl41+:Göttingen|PzGrenBtl42:Kassel|PzGrenBtl43:Göttingen|PzBtl44:Göttingen|PzArtBtl45:Göttingen",
    brig5: "Homberg an der Efze|PzJgKp50:Homberg an der Efze|PzPiKp50:Fritzlar|NschKp50:Homberg an der Efze|InstKp50:Homberg an der Efze|PzGrenBtl51+:Homberg an der Efze|PzGrenBtl52:Rotenburg an der Fulda|PzGrenBtl53:Fritzlar|PzBtl54:Hessisch Lichtenau|PzArtBtl55:Homberg an der Efze",
    brig6: "Hofgeismar|PzJgKp60:Arolsen|PzPiKp60:Hann. Münden|NschKp60:Fuldatal|InstKp60:Hofgeismar|PzBtl61+:Arolsen|PzGrenBtl62:Wolfhagen|PzBtl63:Arolsen|PzBtl64:Wolfhagen|PzArtBtl65:Arolsen",
    div3: "Buxtehude|HMusKorps3:Lüneburg|FmBtl3:Buxtehude|FmKp3:Rotenburg|HFlgStff3:Rotenburg|PzAufklBtl3:Lüneburg|FlaRgt3:Hamburg|PiBtl3:Stade|ABCAbwKp3:Munster|SanBtl3+:Hamburg|NschBtl3+:Stade|InstBtl3+:Rotenburg|FErsBtl31*:Zeven|FErsBtl32*:Zeven|FErsBtl33*:Verden|FErsBtl34*:Achim|FErsBtl35*:Verden|JgBtl36*:Zeven|JgBtl37*:Munster|SichBtl38*:Zeven|FmAusbKp1/3:Buxtehude|StAusbKp2/3:Munster|PzAufklAusbKp3/3:Lüneburg|InstAusbKp5/3:Lüneburg|InstAusbKp6/3:Lüneburg|NschAusbKp7/3:Stade",
    art3: "Stade|BeglBttr3:Dörverden|FArtBtl31:Lüneburg|RakArtBtl32:Dörverden|BeobBtl33:Stade",
    brig7: "Hamburg|PzJgLehrKp70:Cuxhaven|PzPiKp70:Stade|NschKp70:Stade|InstKp70:Stade|PzGrenBtl71+:Hamburg|PzGrenBtl72:Hamburg|PzGrenBtl73:Cuxhaven|PzBtl74:Cuxhaven|PzArtBtl75:Hamburg",
    brig8: "Lüneburg|PzJgKp80:Lüneburg|PzPiKp80:Lüneburg|NschKp80:Lüneburg|InstKp80:Lüneburg|PzBtl81+:Lüneburg|PzGrenBtl82:Lüneburg|PzBtl83:Lüneburg|PzBtl84:Lüneburg|PzArtBtl85:Lüneburg",
    brig9: "Munster|PzJgLehrKp90:Munster|PzJgAusbKp904:Munster|PzPiLehrKp90:Munster|NschLehrKp90:Munster|InstLehrKp90:Munster|PzLehrBtl91+:Munster|PzGrenLehrBtl92:Munster|PzLehrBtl93:Munster|PzLehrBtl94:Munster|PzArtLehrBtl95:Munster",
    div4: "Regensburg|HMusKorps4:Regensburg|FmBtl4:Regensburg|FmKp4:Donauwörth|HFlgStff4:Feldkirchen|PzAufklBtl4:Roding|FlaRgt4:Regensburg|PiBtl4:Bogen|ABCAbwLehrKp4:Sonthofen|SanBtl4+:Regensburg|NschBtl4+:Regensburg|InstBtl4+:Regensburg|FErsBtl41*:Regensburg|FErsBtl42*:Münchsmünster|FErsBtl43*:Roth|FErsBtl44*:Feldkirchen|FErsBtl45*:Amberg|JgBtl46*:Hemau|JgBtl47*:Feldkirchen|SichBtl48*:Amberg|FmAusbKp1/4:Regensburg|StAusbKp2/4:Amberg|PzAufklAusbKp3/4:Roding|InstAusbKp5/4:Hemau|InstAusbKp6/4:Pfreimd|NschAusbKp7/4:Amberg",
    art4: "Regensburg|BeglBttr4:Hemau|FArtBtl41:Regensburg|RakArtBtl42:Hemau|BeobBtl43:Amberg",
    brig10: "Weiden in der Oberpfalz|PzJgKp100:Pfreimd|PzPiKp100:Weiden|NschKp100:Weiden|InstKp100:Pfreimd|PzGrenBtl101+:Weiden|PzGrenBtl102:Bayreuth|PzGrenBtl103:Ebern|PzBtl104:Pfreimd|PzArtBtl105:Weiden",
    brig11: "Bogen|PzJgKp110:Neunburg vorm Wald|PzPiKp110:Bogen|NschKp110:Roding|InstKp110:Roding|PzGrenBtl111+:Bogen|PzGrenBtl112:Regen|PzGrenBtl113:Cham|PzBtl114:Neunburg vorm Wald|PzArtBtl115:Neunburg vorm Wald",
    brig12: "Amberg|PzJgKp120:Oberviechtach|PzPiKp120:Kümmersbruck|NschKp120:Amberg|InstKp120:Amberg|PzBtl121+:Kümmersbruck|PzGrenBtl122:Oberviechtach|PzBtl123:Kümmersbruck|PzBtl124:Kümmersbruck|PzArtBtl125:Bayreuth",
    div5: "Diez an der Lahn|HMusKorps5:Gießen|FmBtl5:Diez an der Lahn|FmKp5:Frankenberg|HFlgStff5:Mendig|PzAufklBtl5:Sontra|FlaRgt5:Lorch am Rhein|PiBtl5:Lahnstein|ABCAbwKp5:Zweibrücken|SanBtl5+:Rennerod|NschBtl5+:Wetzlar|InstBtl5+:Gießen|FErsBtl51*:Lahnstein|FErsBtl52*:Diez|FErsBtl53*:Ockershausen|FErsBtl54*:Stadtallendorf|FErsBtl55*:Haiger|JgBtl56*:Gießen|JgBtl57*:Emmerzhausen|SichBtl58*:Emmerzhausen|FmAusbKp1/5:Diez|StAusbKp2/5:Stadtallendorf|PzAufklAusbKp3/5:Sontra|InstAusbKp5/5:Koblenz|InstAusbKp6/5:Homberg an der Efze|NschAusbKp7/5:Wetzlar",
    art5: "Idar-Oberstein|BeglBttr5:Gießen|FArtLehrBtl51:Idar-Oberstein|RakArtBtl52:Gießen|BeobLehrBtl53:Idar-Oberstein",
    brig13: "Wetzlar|PzJgKp130:Sontra|PzPiKp130:Wetzlar|NschKp130:Wetzlar|InstKp130:Wetzlar|PzGrenBtl131+:Wetzlar|PzGrenBtl132:Wetzlar|PzGrenBtl133:Wetzlar|PzBtl134+:Wetzlar|PzArtBtl135:Wetzlar",
    brig14: "Neustadt|PzJgKp140:Stadtallendorf|PzPiKp140:Stadtallendorf|NschKp140:Neustadt|InstKp140:Neustadt|PzBtl141+:Stadtallendorf|PzGrenBtl142:Neustadt|PzBtl143:Stadtallendorf|PzBtl144:Stadtallendorf|PzArtBtl145:Stadtallendorf",
    brig15: "Koblenz|PzJgKp150:Westerburg|PzPiKp150:Westerburg|NschKp150:Rennerod|InstKp150:Rennerod|PzBtl151+:Koblenz|PzGrenBtl152:Schwarzenborn|PzBtl153:Koblenz|PzBtl154:Westerburg|PzArtBtl155:Lahnstein",
    div6: "Neumünster|FErsBtl61*:Neumünster|FErsBtl62*:Itzehoe|FErsBtl63*:Hamburg|FErsBtl64*:Hamburg|FErsBtl65*:Neumünster|StAusbKp2/6:Neumünster|PzAufklBtl6:Eutin|PzAufklAusbKp3/6:Eutin|JgBtl66:Wentorf bei Hamburg|JgBtl67+:Breitenburg|SichBtl68*:Breitenburg|FlaRgt6:Lütjenburg|PiBtl6:Plön|PiBtl61:Lübeck|NschBtl6+:Neumünster|NschAusbKp7/6:Boostedt|InstBtl6+:Hamburg|InstAusbKp5/6:Hamburg|InstAusbKp6/6:Hamburg|SanBtl6+:Itzehoe|HMusKorps6:Hamburg|ABCAbwKp6:Albersdorf|FmBtl6:Neumünster|FmAusbKp1/6:Neumünster|FmKp6:Neumünster",
    art6: "Kellinghusen|BeglBttr6:Kellinghusen|FArtBtl61:Albersdorf|RakArtBtl62:Kellinghusen|BeobBtl63:Itzehoe",
    aviation6: "Hohenlockstedt|HFlPlKdtr601:Hohenlockstedt-Hungriger Wolf|FlAbt61:Hohenlockstedt|LfzTAbt62:Hohenlockstedt|HFlgSichStff63*:Hohenlockstedt|HFlgSichStff64*:Hohenlockstedt|HFlgVersStff65:Hohenlockstedt",
    division6landjut: "|RakArtBtl650:Flensburg-Weiche|SondNschKp611:Flensburg-Weiche|SichBtl610*:Flensburg",
    brig16: "Wentorf bei Hamburg|PzJgKp160:Schwarzenbek|PzPiKp160:Schwarzenbek|NschKp160:Wentorf|InstKp160:Schwarzenbek|PzGrenBtl161+:Wentorf|PzGrenBtl162:Wentorf|PzGrenBtl163:Wentorf|PzBtl164+:Schwarzenbek|PzArtBtl165:Wentorf",
    brig17: "Hamburg|PzJgKp170:Lübeck|PzPiKp170:Lübeck|NschKp170:Hamburg|InstKp170:Hamburg|PzGrenBtl171+:Hamburg|PzGrenBtl172:Lübeck|PzGrenBtl173:Hamburg|PzBtl174+:Hamburg|PzArtBtl177:Hamburg",
    brig18: "Neumünster|PzJgKp180:Bad Segeberg|PzPiKp180:Lübeck|NschKp180:Boostedt|InstKp180:Boostedt|PzBtl181+:Neumünster|PzGrenBtl182:Bad Segeberg|PzBtl183:Boostedt|PzBtl184:Boostedt|PzArtBtl185:Boostedt",
    div7: "Unna|HMusKorps7:Düsseldorf|FmBtl7:Lippstadt|FmKp7:Clausthal-Zellerfeld|HFlgStff7:Rheine|PzAufklBtl7:Augustdorf|FlaRgt7:Borken|PiBtl7:Höxter|ABCAbwKp7:Emden|SanBtl7+:Hamm|NschBtl7+:Unna|InstBtl7+:Unna|FErsBtl71*:Paderborn|FErsBtl72*:Ahlen|FErsBtl73*:Ahlen|FErsBtl74*:Menden|FErsBtl75*:Paderborn|JgBtl76*:Preußisch Oldendorf|JgBtl77*:Paderborn|SichBtl78*:Paderborn|FmAusbKp1/7:Lippstadt|StAusbKp2/7:Wuppertal|PzAufklAusbKp3/7:Augustdorf|InstAusbKp5/7:Unna|InstAusbKp6/7:Unna|NschAusbKp7/7:Ahlen",
    art7: "Dülmen|BeglBttr7:Dülmen|FArtBtl71:Dülmen|RakArtBtl72:Wuppertal|BeobBtl73:Dülmen",
    brig19: "Ahlen|PzJgKp190:Münster|PzPiKp190:Ahlen|NschKp190:Ahlen|InstKp190:Münster|PzGrenBtl191+:Ahlen|PzGrenBtl192:Ahlen|PzGrenBtl193:Münster|PzBtl194:Münster|PzArtBtl195:Münster",
    brig20: "Iserlohn|PzJgKp200:Wuppertal|PzPiKp200:Hemer|NschKp200:Unna|InstKp200:Unna|PzBtl201+:Hemer|PzGrenBtl202:Hemer|PzBtl203:Hemer|PzBtl204:Ahlen|PzArtBtl205:Dülmen",
    brig21: "Augustdorf|PzJgKp210:Augustdorf|PzPiKp210:Augustdorf|NschKp210:Augustdorf|InstKp210:Augustdorf|PzBtl211+:Augustdorf|PzGrenBtl212:Augustdorf|PzBtl213:Augustdorf|PzBtl214:Augustdorf|PzArtBtl215:Augustdorf",
    div8: "Garmisch-Partenkirchen|GebMusKorps8:Garmisch-Partenkirchen|GebFmBtl8:Murnau am Staffelsee|GebFmLehrKpEloKa8:Pöcking|GebHFlgStff8:Penzing|GebPzAufklBtl8:Freyung|GebPzBtl8:Kirchham|GebFlaRgt8:Traunstein|GebPiBtl8:Brannenburg|GebABCAbwLehrKp8:Sonthofen|GebSanBtl8+:Kempten|GebNschBtl8+:Mittenwald|GebInstBtl8+:Sonthofen|GebFErsBtl81*:Mittenwald|GebFErsBtl82*:Bad Tölz|GebFErsBtl83*:Kempten|GebFErsBtl84*:Bruckmühl|GebFErsBtl85*:Landshut|GebJgBtl86*:Landsberg am Lech|GebJgBtl87*:Bruckmühl|GebSichBtl88*:Bad Tölz|GebFmAusbKp1/8:Murnau|StAusbKp2/8:Füssen|PzAufklAusbKp3/8:Freyung|InstAusbKp5/8:Bad Reichenhall|InstAusbKp6/8:Sonthofen|NschAusbKp7/8:Mittenwald",
    art8: "Landsberg am Lech|GebBeglBttr8:Landsberg|GebFArtBtl81:Kempten|GebRakArtBtl82:Landsberg|GebBeobBtl83:Landsberg",
    brig22: "Murnau am Staffelsee|GebPzJgKp220:Feldkirchen|GebPzPiKp220:Brannenburg|GebNschKp220:Füssen|GebInstKp220:Füssen|GebPzGrenBtl221+:Murnau|GebPzGrenBtl222:Murnau|GebPzGrenBtl223:München|GebPzBtl224:Landsberg am Lech|GebPzArtBtl225:Füssen",
    brig23: "Bad Reichenhall|GebPzJgKp230:Landsberg am Lech|GebPiKp230:Brannenburg|GebABCAbwKp230*:Bad Reichenhall|GebVersKp230:Bad Reichenhall|GebTrgTKp230:Bad Reichenhall|GebJgBtl231:Bad Reichenhall|GebJgBtl232:Bischofswiesen|GebJgBtl233:Mittenwald|GebJgBtl234:Mittenwald|GebArtBtl235:Bad Reichenhall",
    brig24: "Landshut|PzJgKp240:Feldkirchen|PzPiKp240:Feldkirchen|NschKp240:Feldkirchen|InstKp240:Feldkirchen|PzBtl241+:Landshut|PzGrenBtl242:Feldkirchen|PzBtl243:Kirchham|PzBtl244:Landshut|PzArtBtl245:Landshut",
    div9: "Bruchsal|LLFmLehrBtl9:Pöcking|LLFmKp9:Bruchsal|HMusKorps9:Bad Cannstatt",
    art9: "Philippsburg|LLArtBttr9:Lahnstein",
    brig25: "Calw|FschJgBtl251:Calw|FschJgBtl252:Nagold|FschJgBtl253:Nagold|FschJgBtl254*:Calw|LLMrsKp250+:Calw|LLPiKp250:Passau|LLSanKp250:Calw|LLVersKp250:Calw",
    brig26: "Saarlouis|FschJgBtl261:Lebach|FschJgBtl262:Merzig|FschJgBtl263:Saarlouis|FschJgBtl264*:Saarlouis|LLMrsKp260+:Lebach|LLPiKp260:Koblenz|LLSanKp260:Lebach|LLVersKp260:Lebach",
    brig27: "Lippstadt|FschJgBtl271:Iserlohn|FschJgBtl272:Wildeshausen|FschJgBtl273:Iserlohn|FschJgBtl274*:Iserlohn|LLMrsKp270+:Wildeshausen|LLPiKp270:Minden|LLSanKp270:Lippstadt|LLVersKp270:Lippstadt",
    div10: "Sigmaringen|HMusKorps10:Sigmaringen|FmBtl10:Sigmaringen|FmKp10:Donauwörth|HFlgStff10:Neuhausen ob Eck|PzAufklBtl10:Ingolstadt|FlaRgt10:Sigmaringen|PiBtl10:Ingolstadt|ABCAbwLehrKp10:Bruchsal|SanBtl10+:Esslingen am Neckar|NschBtl10+:Ellwangen an der Jagst|InstBtl10+:Sigmaringen|FErsBtl101*:Sigmaringen|FErsBtl102*:Pfullendorf|FErsBtl103*:Sigmaringen|FErsBtl104*:Sigmaringen|FErsBtl105*:Rainau|JgBtl106*:Amstetten|JgBtl107*:Münchsmünster|SichBtl108*:Pfullendorf|FmAusbKp1/10:Sigmaringen|StAusbKp2/10:Todtnau|PzAufklAusbKp3/10:Ingolstadt|InstAusbKp5/10:Stetten am kalten Markt|InstAusbKp6/10:Engstingen|NschAusbKp7/10:Ellwangen",
    art10: "Pfullendorf|BeglBttr10:Pfullendorf|FArtBtl101:Pfullendorf|RakArtBtl102:Pfullendorf|BeobBtl103:Pfullendorf",
    brig28: "Dornstadt|PzJgKp280:Dornstadt|PzPiKp280:Ingolstadt|NschKp280:Dornstadt|InstKp280:Dornstadt|PzBtl281+:Dornstadt|PzGrenBtl282:Dornstadt|PzBtl283:Münsingen|PzBtl284:Dornstadt|PzArtBtl285:Münsingen",
    brig29: "Sigmaringen|PzJgKp290:Stetten am kalten Markt|PzPiKp290:Immendingen|NschKp290:Stetten|InstKp290:Stetten|PzBtl291+:Stetten|PzGrenBtl292:Immendingen|PzBtl293:Stetten|PzBtl294:Stetten|PzArtBtl295:Immendingen",
    brig30: "Ellwangen an der Jagst|PzJgKp300:Ellwangen|PzPiKp300:Ellwangen|NschKp300:Ellwangen|InstKp300:Ellwangen|PzGrenBtl301+:Ellwangen|PzGrenBtl302:Ellwangen|PzGrenBtl303:Ellwangen|PzBtl304:Heidenheim|PzArtBtl305:Donauwörth",
    div11: "Oldenburg|HMusKorps11:Bremen|FmBtl11:Oldenburg|FmKp11:Rotenburg|HFlgStff11:Rotenburg|PzAufklLehrBtl11:Munster|FlaRgt11:Achim|PiBtl11:Dörverden|ABCAbwKp11:Emden|SanBtl11+:Leer|NschBtl11+:Delmenhorst|InstBtl11+:Delmenhorst|FErsBtl111*:Varel|FErsBtl112*:Varel|FErsBtl113*:Oldenburg|FErsBtl114*:Schwanewede|FErsBtl115*:Hodenhagen|JgBtl116*:Varel|JgBtl117*:Bremen|SichBtl118*:Delmenhorst|FmAusbKp1/11:Oldenburg|StAusbKp2/11:Achim|PzAufklAusbKp3/11:Munster|InstAusbKp5/11:Varel|InstAusbKp6/11:Varel|NschAusbKp7/11:Delmenhorst",
    art11: "Oldenburg|BeglBttr11:Delmenhorst|FArtBtl111:Oldenburg|RakArtBtl112:Delmenhorst|BeobBtl113:Delmenhorst",
    brig31: "Oldenburg|PzJgKp310:Oldenburg|PzPiKp310:Delmenhorst|NschKp310:Oldenburg|InstKp310:Oldenburg|PzGrenBtl311+:Varel|PzGrenBtl312:Delmenhorst|PzGrenBtl313:Varel|PzBtl314:Oldenburg|PzArtBtl315:Wildeshausen",
    brig32: "Schwanewede|PzJgKp320:Schwanewede|PzPiKp320:Dörverden|NschKp320:Schwanewede|InstKp320:Schwanewede|PzGrenBtl321+:Schwanewede|PzGrenBtl322:Schwanewede|PzGrenBtl323:Schwanewede|PzBtl324:Schwanewede|PzArtBtl325:Schwanewede",
    brig33: "Celle|PzJgKp330:Dedelstorf|PzPiKp330:Dedelstorf|NschKp330:Celle|InstKp330:Celle|PzBtl331+:Celle|PzGrenBtl332:Wesendorf|PzBtl333:Celle|PzBtl334:Celle|PzArtBtl335:Dedelstorf",
    div12: "Veitshöchheim|HMusKorps12:Veitshöchheim|FmBtl12:Veitshöchheim|FmKp12:Veitshöchheim|HFlgStff12:Niederstetten|PzAufklBtl12:Ebern|FlaRgt12:Hardheim|PiBtl12:Volkach|ABCAbwKp12:Zweibrücken|SanBtl12+:Veitshöchheim|NschBtl12:Bad Mergentheim|InstBtl12:Tauberbischofsheim, Volkach|FErsBtl121*:Veitshöchheim|FErsBtl122*:Bad Mergentheim|FErsBtl123*:Koblenz|FErsBtl124*:Hammelburg|FErsBtl125*:Bad Mergentheim|JgBtl126*:Walldürn|JgBtl127*:Hammelburg|SichBtl128*:Tauberbischofsheim|FmAusbKp1/12:Veitshöchheim|StAusbKp2/12:Hammelburg|PzAufklAusbKp3/12:Ebern|InstAusbKp5/12:Külsheim|InstAusbKp6/12:Volkach|NschAusbKp7/12:Hammelburg",
    art12: "Tauberbischofsheim|BeglBttr12:Philippsburg|FArtBtl121:Tauberbischofsheim|RakArtBtl122:Philippsburg|BeobBtl123:Tauberbischofsheim",
    brig34: "Koblenz|PzJgKp340:Koblenz|PzPiKp340:Koblenz|NschKp340:Koblenz|InstKp340:Koblenz|PzBtl341+:Koblenz|PzGrenBtl342:Koblenz|PzBtl343:Koblenz|PzBtl344:Koblenz|PzArtLehrBtl345:Kusel",
    brig35: "Hammelburg|PzJgKp350:Mellrichstadt|PzPiKp350:Hammelburg|NschKp350:Hammelburg|InstKp350:Hammelburg|PzGrenBtl351+:Hammelburg|PzGrenBtl352:Mellrichstadt|PzGrenLehrBtl353:Hammelburg|PzBtl354:Hammelburg|PzArtBtl355:Wildflecken",
    brig36: "Bad Mergentheim|PzJgKp360:Külsheim|PzPiKp360:Bad Mergentheim|NschKp360:Bad Mergentheim|InstKp360:Bad Mergentheim|PzBtl361+:Külsheim|PzGrenBtl362:Walldürn|PzBtl363:Külsheim|PzBtl364:Külsheim|PzArtBtl365:Walldürn"
  };

  const branches = {
    Pz:["tank","Tank"], PzGren:["mech","Panzergrenadier"], Gren:["infantry","Grenadier"],
    FschJg:["airborne","Parachute Infantry"], Jg:["infantry","Light Infantry"],
    Fm:["signal","Signal"], PzFm:["signal","Armored Signal"], FmKpEloKa:["signal","Electronic Warfare"],
    Pi:["engineer","Engineer"], PzPi:["engineer","Armored Engineer"], PzAufkl:["recon","Armored Reconnaissance"],
    San:["med","Medical"], Qm:["supply","Quartermaster"], Inst:["repair","Maintenance"],
    Vers:["supply","Service"], Nsch:["supply","Supply"], SondNsch:["supply","Special Weapons Supply"],
    Fla:["aa","Air Defense"], FJg:["security","Military Police"], Sich:["security","Security"],
    FErs:["training","Field Replacement"], ABCAbw:["chemical","NBC Defense"],
    PzJg:["at","Antitank"], Mrs:["mortar","Mortar"], Art:["arty","Artillery"],
    FArt:["arty","Field Artillery"], PzArt:["arty","Self-Propelled Artillery"],
    RakArt:["rocket","Rocket Artillery"], Beob:["recon","Artillery Observation"], Begl:["security","Escort"],
    FmAusb:["training","Signal Training"], PzAufklAusb:["training","Reconnaissance Training"],
    StAusb:["training","Staff and Driver Training"], InstAusb:["training","Maintenance Training"],
    NschAusb:["training","Supply Training"], PzJgAusb:["training","Antitank Training"],
    PzAusb:["training","Tank Driver Training"], PzGrenAusb:["training","Panzergrenadier Driver Training"],
    TrgT:["supply","Pack Animal"], HFlg:["helicopter","Army Aviation"], Fl:["helicopter","Flying"],
    LfzT:["repair","Aircraft Maintenance"], HFlgSich:["security","Airfield Security"],
    HFlgVers:["supply","Aviation Supply"], HMusKorps:["hq","Army Band"], MusKorps:["hq","Band"],
    HFlPlKdtr:["hq","Army Airfield Command"]
  };
  const ordinal = n => n + ((n%100>=11 && n%100<=13) ? "th" : (["th","st","nd","rd"][n%10] || "th"));
  const tankBrigades = [2,3,6,8,9,12,14,15,18,20,21,24,28,29,33,34,36];

  function unit(entry, year, brigade) {
    const [key, station=""] = entry.split(":");
    const [,tag,num,status] = key.match(/^([A-Za-z]+)(\d+(?:\/\d+)?)([+*]?)$/);
    const n = Number(num);
    const name = tag.replace(/^Geb|^LL|Lehr/g,"");
    const [suffix,level] = name.endsWith("Btl") || name.endsWith("Abt") ? ["Battalion","bn"]
      : name.endsWith("Rgt") ? ["Regiment","reg"] : name.endsWith("Bttr") ? ["Battery","co"]
      : name.endsWith("Stff") ? ["Squadron","co"] : name.includes("Kp") ? ["Company","co"] : ["","hq"];
    const branch = name.replace(/(Btl|Rgt|Kp|Stff|Abt|Bttr)$/,"");
    let [kind,description] = branches[branch];
    if(tag.startsWith("Geb")){
      if(branch==="Jg"){kind="mountain";description="Infantry";}
      description="Mountain "+description;
    }
    if(tag.startsWith("LL")){
      if(branch==="Jg"){kind="airborne";description="Infantry";}
      description="Airborne "+description;
    }
    if(tag.includes("Lehr")) description+=" Demonstration";
    const title=(Number.isFinite(n) ? ordinal(n)+" " : "")+description+(suffix?" "+suffix:"");
    const u={code:tag+" "+num,title,kind,level,station};
    if(status==="+") u.note="Partially active.";
    if(status==="*") u.note="Mobilization unit. Equipment held in reserve.";
    // Operational units with no comparable company template retain their own marker.
    if(branch==="TrgT")u.level="hq";
    if(branch==="Beob")u.kind="observation";
    if(branch==="PzArt" && year>=1978) u.equip="m109";
    if(branch==="FArt" && year>=1985) u.equip="fh70";
    if(tag==="GebArtBtl" && year>=1985) Object.assign(u,{equip:"fh70",companies:2,count:9});
    if(kind==="mech"){
      u.equip=year===1958?"truck":year===1965?(num.endsWith("1")?"truck":"hs30"):"marder";
      if(year>=1985) u.third=tankBrigades.includes(brigade)||brigade===22?"marder":"m113";
    }
    if(year>=1985){
      if((kind==="mech" || kind==="tank") && n===10*brigade+1){
        u.kind=kind==="tank"?"mixedTank":"mixedMech";
        u.title=u.title.replace(" "," Mixed ");
        u.carrier="marder";
        delete u.equip;
      }
      if(tag==="FschJgBtl" && status==="*") u.companies=3;
      if(tag==="JgBtl" || tag==="SichBtl") u.equip="truck";
      if(tag==="JgBtl" && [66,67].includes(n)){
        u.equip="m113";
        u.note="Partially active. M113 carriers supported Brigade "+(n===66?17:18)+".";
      }
      if(tag==="PzGrenLehrBtl" && n===92) u.companies=4;
      if(kind==="at") u.equip=tankBrigades.includes(brigade)||brigade===17?"jaguar1":"jaguar2";
      if(tag==="GebPzJgKp" && n===230) Object.assign(u,{equip:"leo1",count:17,note:"17 Leopard 1 tanks."});
      if(branch==="PzAufkl") u.equip="luchs";
      if(kind==="aa") u.equip="gepard";
      if(kind==="rocket") u.equip="lars";
      if(tag==="RakArtBtl" && n===650) Object.assign(u,{kind:"missile",equip:"lance",companies:2,count:2,note:"Two firing batteries, each with two Lance launchers."});
      if(tag==="LLArtBttr") u.equip="m101";
      if(tag==="HFlgStff" || tag==="GebHFlgStff") Object.assign(u,{equip:[4,8,10].includes(n)?"bo105":"alouette",count:10});
      if(tag==="GebFArtBtl" && n===81) Object.assign(u,{code:"GebArtBtl 81",equip:"m110",companies:4});
      if((tag==="GebPzBtl" && n===8) || (tag==="PzBtl" && [164,174].includes(n))){
        u.companies=4;
        u.note="The 5th Company was a reserve formation.";
      }
      if(tag==="FmKp" && n===5) u.title="5th Electronic Warfare Company";
    }
    if(year>=1989){
      if(tag==="PzGrenBtl" && n===41) Object.assign(u,{
        code:"PzBtl 41",title:"41st Tank Battalion",kind:"tank",equip:"leo1",
        note:"The mixed battalion converted to a tank cadre in January 1989. The chart illustrates a mobilized tank battalion. The trial’s actual company strengths are uncertain."
      });
      if(tag==="SanBtl" && n===10) u.station="Horb am Neckar";
      if(tag==="PzBtl" && n===291) return {
        code:"2./291",title:"2nd Company, 291st Tank Battalion",station:"Immendingen",
        level:"co",kind:"mech",equip:"marder",note:"Assigned to Panzergrenadier Battalion 292 when the rest of the mixed battalion disbanded in late 1988."
      };
      if(tag==="PzGrenBtl" && n===303) u.note="Reduced to cadre in October 1988 for an organizational trial.";
      if(tag==="PzBtl" && n===244) u.note="Largely converted to a mobilization unit during the 1989 trial.";
    }
    if(year===1990){
      if(tag==="PzGrenBtl" && n===193) u.note="Mobilization unit since March 1990.";
      if(tag==="JgBtl" && n===16) u.station="Celle";
      if(tag==="RakArtBtl" && n===122){
        u.equip="mlrs";
        u.note="The battalion received 16 MARS multiple launch rocket systems in 1990.";
      }
    }
    return u;
  }

  const names = {
    armor:["Panzer","Panzerdivision"],mech:["Panzergrenadier","Panzergrenadierdivision"],
    airborne:["Airborne","Luftlandedivision"],mountain:["Mountain","Gebirgsdivision"],
    infantry:["Jäger","Jägerdivision"],grenadier:["Grenadier","Grenadierdivision"]
  };
  const orders = [
    [],
    ["grenadier","grenadier","armor","grenadier","armor","grenadier","armor","mountain","airborne"],
    ["mech","mech","armor","mech","armor","mech","mech","mountain","airborne","mech","mech","mech"],
    ["mech","infantry","armor","infantry","armor","mech","mech","mountain","airborne","armor","mech","armor"],
    ["armor","mech","armor","mech","armor","mech","armor","mountain","airborne","armor","mech","armor"]
  ];
  const brigadeNames={
    Pz:["Panzer","tank"], PzGren:["Panzergrenadier","mech"], PzLehr:["Panzer Demonstration","tank"],
    Jg:["Jäger","infantry"], GebJg:["Mountain Infantry","mountain"], GebPzGren:["Mountain Panzergrenadier","mech"],
    LL:["Airborne","airborne"], FschJg:["Parachute Infantry","airborne"]
  };
  const assigned=[
    [],[],[[1,2,3],[4,5,6],[7,8,9],[10,11,12],[13,14,15],[16,17,18],[19,20,21],[22,23,24],[25,26],[28,29,30],[31,32,33],[35,36]],
    [[1,2,3],[4,5,34],[7,8,9],[10,11,12],[13,6,15],[16,17,18],[19,20,21],[22,23,24],[25,26,27],[28,29,30],[31,32,33],[14,35,36]],
    [[1,2,3],[4,5,6],[7,8,9],[10,11,12],[13,14,15],[16,17,18],[19,20,21],[22,23,24],[25,26,27],[28,29,30],[31,32,33],[34,35,36]]
  ];
  const groups1958=[["A1","B1","C1"],["A2","B2","C2"],["A3","B3"],["A4","B4","C4"],["A5","B5","C5"],["A6","B6"],["C3"],["A8","B8"],["A9","B9"]];
  const typesII={2:"PzGren",22:"GebJg",25:"FschJg",26:"FschJg",28:"PzGren",29:"PzGren",30:"Pz"};
  const typesIII={2:"PzGren",4:"Jg",10:"Jg",11:"Jg",22:"GebJg",24:"PzGren",30:"Pz"};
  const stationsII={6:"Neustadt",14:"Koblenz",16:"Flensburg",20:"Hemer",22:"Mittenwald",24:"Murnau",26:"Zweibrücken",28:"Donauwörth",33:"Lingen"};
  const stationsIII={6:"Neustadt",14:"Koblenz",22:"Mittenwald",34:"Kassel"};
  const wiki="https://de.wikipedia.org/wiki/";
  const histories=[
    "Panzergrenadierbrigade_1",
    "Panzerbrigade_2",
    "Panzerbrigade_3",
    "Panzergrenadierbrigade_4",
    "Panzergrenadierbrigade_5",
    "Panzerbrigade_6",
    "Panzergrenadierbrigade_7",
    "Panzerbrigade_8",
    "Panzerlehrbrigade_9",
    "Panzergrenadierbrigade_10",
    "Panzergrenadierbrigade_11",
    "Panzerbrigade_12",
    "Panzergrenadierbrigade_13",
    "Panzerbrigade_14",
    "Panzerbrigade_15",
    "Panzergrenadierbrigade_16",
    "Panzergrenadierbrigade_17",
    "Panzerbrigade_18",
    "Panzergrenadierbrigade_19",
    "Panzerbrigade_20",
    "Panzerbrigade_21",
    "Panzergrenadierbrigade_22",
    "Gebirgsjägerbrigade_23",
    "Panzerbrigade_24",
    "Luftlandebrigade_25",
    "Luftlandebrigade_26",
    "Luftlandebrigade_27",
    "Panzerbrigade_28",
    "Panzerbrigade_29",
    "Panzergrenadierbrigade_30",
    "Panzergrenadierbrigade_31",
    "Panzergrenadierbrigade_32",
    "Panzerbrigade_33",
    "Panzerbrigade_34",
    "Panzergrenadierbrigade_35",
    "Panzerbrigade_36"
];
  const equipmentSource=["O. W. Dragoner · Die Bundeswehr 1989, field army","https://www.panzerbataillone-augustdorf.de/app/download/5784505335/Die%2BBundeswehr%2B1989.pdf"];
  function parent(d,hs) {
    if(d===6 && hs>=2) return "landjut";
    if([1,3,6,11].includes(d) || d===7 && hs>=3) return "corps1";
    if([4,8,9,10].includes(d) || d===12 && hs<=2) return "corps2";
    return "corps3";
  }
  function roster(row,year,brigade=0) {
    const [station,...entries]=row.split("|");
    const units=entries.filter(e=>!(year>=1989 && /^(NschAusbKp7\/|PzJgAusbKp904)/.test(e)))
      .filter(e=>!(year<1990 && /^BeglBttr2:/.test(e)))
      .map(e=>unit(e,year,brigade));
    return {station,units};
  }
  function hq(station,code="StKp",title="Headquarters Company"){
    return {code,title,station,level:"co",kind:"hq"};
  }
  function headquarters(group) {
    const battery=group.kind==="arty";
    group.units.unshift(battery?hq(group.station,"StBttr","Headquarters Battery"):hq(group.station));
    return group;
  }
  function brigade(n,hs,year,table) {
    const override=hs===2?typesII:hs===3?typesIII:{};
    const type=override[n] || ({9:"PzLehr",22:"GebPzGren",23:"GebJg",25:"LL",26:"LL",27:"LL"}[n])
      || (tankBrigades.includes(n)?"Pz":"PzGren");
    const [desc,kind]=brigadeNames[type];
    const key="brig"+n;
    const location=(hs===2?stationsII:stationsIII)[n] || structureIV[key].split("|")[0];
    const row=hs===4?table[key]:location+"|"+table[key];
    return headquarters({title:ordinal(n)+" "+desc+" Brigade",code:type+"Brig "+n,kind,level:"bde",...roster(row,year,n)});
  }
  function artillery(d,hs,year){
    const key="art"+d;
    const code=(d===8?"Geb":d===9?"LL":"")+"ArtRgt "+d;
    const desc=d===8?" Mountain":d===9?" Airborne":"";
    let row=structureIV[key];
    if(hs<4){
      const location=hs===2?({1:"Hannover",3:"Buxtehude",6:"Neumünster",7:"Ahlen",10:"Pfullendorf",11:"Oldenburg"}[d]||""):row.split("|")[0];
      const fieldStation={3:":Lüneburg",6:":Albersdorf",10:":Pfullendorf"}[d]||"";
      const prefix=d===8?"Geb":"";
      row=location+"|"+prefix+(d===5?"FArtLehrBtl":"FArtBtl")+d+"1"+fieldStation;
      if(hs===3) row+="|"+prefix+"RakArtBtl"+d+"2";
    }
    return headquarters({title:ordinal(d)+desc+" Artillery Regiment",code,level:"reg",kind:"arty",...roster(row,year)});
  }

  function build(d,year,hs,table){
    const role=orders[hs][d-1], number=(d===8||d===9)?1:d;
    const [desc,german]=names[role];
    const label=hs===1 && d===7?"7th Division":ordinal(number)+" "+desc+" Division";
    const data=roster(table["div"+d],year);
    const reserve=u=>u.kind==="training" || u.note?.startsWith("Mobilization");
    const groups=[{title:"Division headquarters and troops",units:[hq(data.station),...data.units.filter(u=>!reserve(u))]}];
    const notes=[];
    const sources=[["Bundeswehr field army · Heeresstruktur "+hs,wiki+"Gliederung_des_"+(hs===4?"Feldheeres":"Heeres")+"_(Bundeswehr,_Heeresstruktur_"+hs+")"]];
    if(d===2) sources.push(["2nd Division veterans’ association · division history","https://www.kameradschaft-zweite-division.de/geschichte.html"]);
    if([7,10,12].includes(d)) sources.push([ordinal(d)+" Division · historical assignments",wiki+d+"._Panzerdivision_(Bundeswehr)"]);
    if(hs===1){
      notes.push("Battle groups drew battalions from the division as needed. These groupings reflect the build-up in late 1958 and early 1959. Units with uncertain assignments appear under division headquarters.");
      if(d===7) notes.push("Still forming in December 1958, the division received Battle Group C 3 from the 3rd Panzer Division and transferred to III Corps.");
      if(d===9) notes.push("In October 1958 Battle Group B 9 became the headquarters of the 26th Airborne Brigade at Sigmaringen.");
      for(const id of groups1958[d-1]){
        const kind=id==="C4"?"tank":({armor:"tank",grenadier:"infantry"}[role]||role);
        const title=id==="B9"?"26th Airborne Brigade":"Battle Group "+id[0]+" "+id[1];
        const code=id==="B9"?"LLBrig 26":"KGr "+id;
        groups.push(headquarters({title,code,kind,level:"bde",...roster(table[id],year)}));
      }
    }else{
      if(hs<4) notes.push("The brigade and division histories give different dates for some transfers. This reconstruction shows the principal battalions and selected independent companies for the period. Equipment and company strengths are representative.");
      if(hs===2 && [9,12].includes(d)) notes.push("The division had two brigades. Its third brigade formed during the next reorganization.");
      if(hs===3 && [2,5,12].includes(d)) notes.push("The army transferred Brigades 6, 14 and 34 between divisions during its trials. They kept their previous numbers until the next reorganization.");
      if(hs===4){
        sources.push(equipmentSource);
        notes.push("The late Cold War roster uses the 1989 field army as a baseline. Stations and equipment are representative where reports do not give a transfer or conversion date. Brigade equipment also draws on NATO Order of Battle, Mod 8.");
        if(d===3) notes.push("The division trained with German I Corps. NATO planned to place it under the Netherlands I Corps in wartime.");
        if(d===12) notes.push("The division belonged to III Corps in peacetime. NATO assigned it to U.S. VII Corps for wartime operations.");
        if(d===8) notes.push("Home Defense Brigade 56 has its own linked roster.");
        if(d===9) notes.push("The 9th Airborne Artillery Regiment maintained a headquarters to command attached artillery on mobilization.");
      }
      if(d===6) notes.push("German I Corps supervised peacetime training. The division would join the German–Danish LANDJUT command on mobilization."+(hs===4?" Home Defense Brigade 51 has its own linked roster.":""));
      if(d===9 && hs>=3) notes.push("The division administered the airborne brigades in peacetime. On mobilization, Brigades 25, 26 and 27 provided reserves for II, III and I Corps respectively.");
      for(const n of assigned[hs][d-1]){
        groups.push(brigade(n,hs,year,table));
        const page=histories[(hs===4?n:({6:14,14:34,34:6}[n]||n))-1];
        sources.push(["Brigade "+n+" · formation and changes",wiki+page]);
      }
      if(d!==9 || hs===4) groups.push(artillery(d,hs,year));
      if(d===6 && hs===4){
        const aviation=roster(table.aviation6,year);
        const flying=aviation.units.find(u=>u.code==="FlAbt 61");
        aviation.units=aviation.units.filter(u=>u!==flying);
        aviation.units.unshift(hq(aviation.station,"StStff","Headquarters Squadron"));
        groups.push({title:"6th Army Aviation Regiment",code:"HFlgRgt 6",level:"reg",kind:"helicopter",...aviation});
        groups.push({...flying,title:"61st Flying Battalion · 6th Army Aviation Regiment",units:[
          {code:"1./FlAbt 61",title:"1st Squadron · Antitank",kind:"helicopter",level:"co",equip:"bo105",count:21,station:flying.station,note:"21 PAH-1 antitank helicopters."},
          {code:"2./FlAbt 61",title:"2nd Squadron · Transport",kind:"helicopter",level:"co",equip:"uh1",count:24,station:flying.station,note:"24 UH-1D transports."},
          {code:"3./FlAbt 61",title:"3rd Squadron · Liaison",kind:"helicopter",level:"co",equip:"bo105",count:15,station:flying.station,note:"15 Bo 105M liaison helicopters."}
        ]});
        groups.push({title:"Attached in peacetime · LANDJUT on mobilization",units:roster(table.division6landjut,year).units});
      }
    }
    const training=data.units.filter(reserve);
    if(training.length) groups.push({title:"Mobilization and training units",units:training});
    window.BRD.push({
      year,id:"div"+d,number:String(number),kind:role==="grenadier"?"infantry":role,title:label,
      german:hs===1&&d===7?"7. Division":number+". "+german,station:data.station,parent:parent(d,hs),
      date:({1958:"December 1958",1989:"July 1989",1990:"Before reunification · 1990"}[year]||String(year)),
      groups,notes,sources
    });
  }
  for(const [year,hs,table] of [[1958,1,battleGroups],[1965,2,structureII],[1978,3,structureIII],[1985,4,structureIV],[1989,4,structureIV],[1990,4,structureIV]]){
    orders[hs].forEach((_,i)=>build(i+1,year,hs,table));
  }
})();
