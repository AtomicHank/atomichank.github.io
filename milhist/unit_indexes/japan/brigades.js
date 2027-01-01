"use strict";
(()=>{
  // Independent mixed brigades with identifiable components. Station entries point to JACAR.
  const stations=[
    [1,"0080-0010-0010-0010-0010","Handan","Mainland China"],
    [2,"0080-0010-0010-0010-0060-0010","Zhangjiakou","Mainland China"],
    [3,"0080-0010-0010-0010-0040-0020","Guoxian","Mainland China"],
    [5,"0080-0010-0010-0010-0070-0020","Qingdao","Mainland China"],
    [8,"0080-0010-0010-0010-0020","Miyun","Mainland China"],
    [9,"0080-0010-0010-0010-0070-0030","Taigu","Mainland China"],
    [17,"0080-0010-0010-0020-0020","Yuezhou","Mainland China"],
    [22,"0080-0010-0010-0020-0100-0020","Guangxi Province","Mainland China"],
    [23,"0080-0010-0010-0050-0040","Foshan","Mainland China"],
    [24,"0170-0010-0010-0010-0050","Thanbyuzayat","British Burma"],
    [26,"0190-0010-0010-0010-0030","Singapore","British Malaya"],
    [27,"0130-0010-0020-0020-0010-0020","Bandung","Dutch East Indies"],
    [28,"0130-0010-0020-0020-0010-0030","Surabaya, Java Island","Dutch East Indies"],
    [29,"0160-0010-0010-0010-0030","Prachuap Khiri Khan","Thailand"],
    [34,"0150-0010-0010-0010-0050","Hue","French Indochina"],
    [35,"0190-0010-0010-0010-0010-0020","Port Blair, Andaman Island","British Malaya"],
    [38,"0120-0010-0020-0020","Numanuma, Bougainville Island","South Pacific Islands"],
    [39,"0120-0010-0010-0030","Rabaul","South Pacific Islands"],
    [40,"0120-0010-0010-0040","Namatanai, New Ireland Island","South Pacific Islands"],
    [44,"0050-0010-0010-0040","Main Island of Okinawa","Okinawa"],
    [45,"0050-0010-0010-0050","Ishigakijima","Okinawa"],
    [47,"0110-0010-0010-0040","Saipan Island","Central Pacific Islands"],
    [50,"0110-0010-0010-0060","Mereyon Island (Woleai Atoll)","Central Pacific Islands"],
    [54,"0140-0010-0010-0010-0120-0050","Zamboanga, Mindanao Island","Philippines"],
    [55,"0140-0010-0010-0010-0080","Jolo Island","Philippines"],
    [56,"0130-0010-0020-0010-0010","Tenom, North Borneo","Dutch East Indies"],
    [57,"0130-0010-0010-0050","Tomohon, Celebes Island","Dutch East Indies"],
    [58,"0140-0010-0010-0010-0090","Bukiyasu, Luzon Island","Philippines"],
    [71,"0130-0010-0020-0010-0020","Kuching, North Borneo","Dutch East Indies"],
    [72,"0170-0010-0010-0010-0060","Thanbyuzayat","British Burma"],
    [105,"0170-0010-0010-0010-0070","Thadon","British Burma"],
    [108,"0060-0010-0020-0040","Jeju-do","Korean Peninsula"],
    [127,"0060-0010-0010-0050","Busan (Pusan)","Korean Peninsula"],
    [128,"0130-0010-0010-0060","Wasile, Halmahera Island","Dutch East Indies"],
    [133,"0070-0010-0010-0040-0030","Xinjing","Northeast China (Manchuria)"],
  ];
  // [year first shown, documented infantry battalions, brigade services]
  const roster={
    1:[1939,[72,73,74,75,76],"aes"],2:[1938,[1,2,3,4,5],"aes"],3:[1938,[6,7,8,9,10],"aes"],
    5:[1938,[16,17,18,19,20],"as"],8:[1939,[31,32,33,34,35],"aes"],9:[1939,[36,37,38,39,40],"aes"],
    17:[1939,[87,88,89,90,91],"aes"],22:[1942,[66,70,71,125,126],"aest"],23:[1943,[128,129,130,247,248],"aes"],
    24:[1944,[138,139,140,141],"aes"],26:[1944,[149]],27:[1944,[151]],28:[1944,[155]],
    29:[1943,[158,159,160,161,162],"aes"],34:[1944,[189]],35:[1944,[251,252,253,254,255,256],"aes"],
    38:[1944,[81],"aes"],39:[1944,[],"aest"],40:[1944,[],"aest"],44:[1944,[],"aes"],
    45:[1944,[271,298,299,300,301],"aes"],47:[1944,[315]],50:[1944,[331,332,333,334]],
    54:[1944,[360,361,362],"aes"],55:[1944,[363,364,365],"aes"],56:[1944,[366,367,368,369,370,371],"aes"],
    57:[1944,[372,373,374,375,376,377],"aes"],58:[1944,[378,379,380,544,545,546],"aes"],
    71:[1944,[539]],72:[1944,[87,88]],105:[1945,[453]],108:[1945,[642,643,644,645,646,647],"aes"],
    127:[1945,[760,761,762,763,764],"aes"],128:[1945,[770]],133:[1945,[787,788,789,790],"aest"]
  };
  const ord=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const arms={a:["art","Artillery"],e:["pioneer","Engineer"],s:["signal","Signal"],t:["train","Transport"]};
  function formation([n,key,place,region],year){
    const [start,bns,services=""]=roster[n];
    if(year<start||(n===47&&year>1944))return [];
    const sources=[["Japan Center for Asian Historical Records · "+ord(n)+" Independent Mixed Brigade",
      "https://www.jacar.go.jp/english/exhibition/glossary_en/term/0100-0040-"+key+".html"]];
    if(services&&n<100)sources.push(["George Nafziger · Independent infantry brigades and groups, 939JXAJ",
      "https://cgsc.contentdm.oclc.org/digital/search/collection/p15040coll6/searchterm/939JXAJ/field/all"]);
    if(n===9)sources.push(["North China · mixed brigades formed in early 1939","https://marc73.hatenadiary.jp/entry/20110413/1302711799"]);
    const units=bns.map(b=>({title:ord(b)+" Independent Infantry Battalion",short:String(b),level:"bn",kind:"inf"}));
    if(n===39||n===40||n===44){
      const extra={39:["4th Mixed Regiment","5th Mixed Regiment"],40:["230th Infantry Regiment","1st Independent Mixed Regiment"],44:["1st Infantry Unit","2nd Infantry Unit"]};
      for(const title of extra[n])units.push({title,short:title.match(/^\d+/)[0],level:title==="230th Infantry Regiment"?"reg":"list",kind:"inf"});
    }
    if(n===133)units.push({title:"Raiding Battalion",kind:"airborne",level:"list",short:"R"});
    const support=Array.from(services,k=>({kind:arms[k][0],level:"list",short:String(n),title:"Brigade "+arms[k][1]+" Unit"}));
    if(n===39)support.push({kind:"pioneer",level:"list",short:"12",title:"12th Shipping Engineer Regiment"});
    const groups=[{title:"Identified infantry units",units}];
    if(support.length)groups.push({title:"Brigade troops",units:support});
    const notes=["The brigade history and wartime tables identify the components below. They cover different dates. The battalion diagrams show a standard infantry organization and may overstate garrison strength."];
    if(!services||n===38)notes.unshift("Only part of this brigade’s infantry roster is documented here.");
    if(n===1)notes.unshift("The Army formed this brigade in 1939 with personnel from the 109th Division. An earlier brigade in Manchuria had used the same number.");
    if(n===44||n===45)notes.unshift("The brigade suffered heavy losses in transit to the Ryukyus in 1944. The unit list describes its organization across the campaign.");
    if(n===47)notes.unshift("This brigade fought on Saipan in 1944. The Japanese repatriation index records its history among the forces in the Central Pacific.");
    return [{id:"imb"+n,kind:"mixed",level:"brigade",number:String(n),title:ord(n)+" Independent Mixed Brigade",
      japanese:"独立混成第"+n+"旅団",station:year===1945?place:region,date:String(year),notes,sources,groups}];
  }
  window.JPBrigades=y=>stations.flatMap(row=>formation(row,y));
})();
