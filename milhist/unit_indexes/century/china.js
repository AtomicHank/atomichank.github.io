"use strict";
(()=>{
  const {R,G}=window.Century;

  R("qing",1905,"BY","Beiyang Army · Six divisions","inf","army","Northern China",
    "Yuan Shikai brought the modernized northern forces to six divisions. The separate establishment card shows the intended structure of one division.",
    ["https://hk.drsunyatsen.museum/documents/3.-Exhibition/3.-Past-Exhibitions/past-exhib-18b/warlords_QR4.pdf#page=1","https://en.wikipedia.org/wiki/Beiyang_Army"],[
      G("Northern New Army",[
        "inf|list|1|1st Division",
        "inf|list|2|2nd Division",
        "inf|list|3|3rd Division",
        "inf|list|4|4th Division",
        "inf|list|5|5th Division",
        "inf|list|6|6th Division"
      ])
    ]);

  R("qing",1905,"Z","New Army · Divisional establishment","inf","division","Qing military reforms",
    "The national regulations specified two infantry brigades per division. The labels show places in the establishment. Actual recruitment and equipment varied between provinces.",
    ["https://en.wikipedia.org/wiki/Beiyang_Army","https://research.bond.edu.au/files/18370976/Tuo_Mao.pdf#page=38"],[
      G("1st Infantry Brigade",[
        "inf|reg|1|1st Infantry Regiment",
        "inf|reg|2|2nd Infantry Regiment"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|reg|3|3rd Infantry Regiment",
        "inf|reg|4|4th Infantry Regiment"
      ],"inf","brigade","2"),
      G("Divisional troops",[
        "cav|bn|C|Cavalry regiment",
        "art|bn|A|Artillery regiment",
        "pioneer|bn|E|Engineer battalion",
        "train|bn|T|Transport battalion"
      ])
    ]);

  R("early-republic",1913,"BY","Beiyang forces · Second Revolution","command","army","Yangtze valley",
    "Cao Kun’s forces assembled in Hubei while Feng Guozhang directed operations toward Nanjing. These are selected elements of the two commands.",
    ["https://tile.loc.gov/storage-services/master/frd/frdcstdy/ch/chinacountrystud00word/chinacountrystud00word.pdf#page=79","https://history.state.gov/historicaldocuments/frus1912/d68","https://en.wikipedia.org/wiki/Beiyang_Army"],[
      G("Hubei concentration",[
        "inf|list|3|3rd Division|Cao Kun",
        "inf|list|20|20th Division|One brigade from Fengtian"
      ]),
      G("Lower Yangtze",[
        "command|list|F|Feng Guozhang’s command|Jiangxi, Jiangsu and Anhui"
      ])
    ]);

  R("early-republic",1926,"4","National Revolutionary Army · Fourth Army","inf","army","Northern Expedition · Hunan and Hubei",
    "The divisions advancing from Guangdong operated alongside Ye Ting’s Independent Regiment, which took part in the fighting for Wuchang.",
    ["https://en.wikipedia.org/wiki/Ye_Ting","https://manifold.uhpress.hawaii.edu/read/the-northern-expedition-china-s-national-revolution-of-1926-1928/section/b1024a2b-c664-4582-94a4-d1956e02e5a2","https://chiculture.org.hk/en/node/2768"],[
      G("Fourth Army field contingent",[
        "inf|list|10|10th Division",
        "inf|list|12|12th Division",
        "inf|reg|IR|Independent Regiment|Ye Ting"
      ])
    ]);

  R("red-army",1934,"C","Central Red Army · Long March","inf","army","Yudu · Jiangxi",
    "The Central Military Commission led five corps and two field columns out of the Jiangxi base. Headquarters and support agencies moved in the columns.",
    ["https://en.people.cn/n3/2016/1023/c90000-9131361.html","https://en.people.cn/english/199809/21/a101.html","https://dangshi.people.com.cn/n1/2016/0901/c85037-28683918.html"],[
      G("Marching corps",[
        "inf|list|1|1st Red Army Corps",
        "inf|list|3|3rd Red Army Corps",
        "inf|list|5|5th Red Army Corps",
        "inf|list|8|8th Red Army Corps",
        "inf|list|9|9th Red Army Corps"
      ]),
      G("Military Commission",[
        "command|list|1|1st Field Column|Army headquarters and cadre regiment",
        "train|list|2|2nd Field Column|Civil administration, supply and medical services"
      ])
    ],"October 1934");

  R("nationalists",1937,"SH","National Revolutionary Army · Shanghai","inf","army","Nanjing–Shanghai garrison",
    "The garrison roll precedes the opening battles in Shanghai. The air groups listed here operated from separate inland airfields.",
    ["https://en.wikipedia.org/wiki/Battle_of_Shanghai_order_of_battle","https://forum.axishistory.com/viewtopic.php?t=239349"],[
      G("Garrison divisions",[
        "inf|list|36|36th Division",
        "inf|list|87|87th Division",
        "inf|list|88|88th Division",
        "inf|list|55|55th Division",
        "inf|list|56|56th Division",
        "inf|list|57|57th Division",
        "inf|list|20|20th Independent Brigade"
      ]),
      G("4th Pursuit Group · Zhoujiakou",[
        "airforce|list|21|21st Pursuit Squadron",
        "airforce|list|22|22nd Pursuit Squadron",
        "airforce|list|23|23rd Pursuit Squadron"
      ]),
      G("3rd Pursuit Group · Jurong",[
        "airforce|list|8|8th Pursuit Squadron",
        "airforce|list|17|17th Pursuit Squadron",
        "airforce|list|34|34th Provisional Pursuit Squadron"
      ])
    ],"7 August 1937");

  R("nationalists",1937,"88","88th Division · Shanghai","inf","division","Zhabei · Sihang Warehouse",
    "The 1st Battalion of the 524th Regiment held the warehouse when the division withdrew. The diagram below shows its parent regiment and the sister regiment of the 262nd Brigade.",
    ["https://english.shanghai.gov.cn/en-ScenicSpots/20250220/48accefa828c45bd908dab51fdd77bcc.html","https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/chinese-history/70th_victory_album_20161013_part_2.pdf#page=17","https://www.mnd.gov.tw/en/File/14712#page=4","https://www.thepaper.cn/newsDetail_forward_25066761"],[
      G("262nd Infantry Brigade",[
        "inf|reg|523|523rd Infantry Regiment",
        "inf|reg|524|524th Infantry Regiment"
      ],"inf","brigade","262")
    ],"August–October 1937");

  R("eighth-route",1937,"115","115th Division · Eighth Route Army","inf","division","Northern China",
    "The reorganized division paired two infantry brigades with a separate divisional regiment. The line regiments are grouped under their original brigade numbers.",
    ["https://global.chinadaily.com.cn/a/201808/01/WS5b60ed92a31031a351e914f9_4.html","https://english.news.cn/20250905/a31aa6ff0ad649cf94cdb085a9f5eb7d/f8d18b82ae7e41998d0a22cbe940d11d.pdf#page=11","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/76/11/29/2021761129/2021761129.pdf#page=36","https://en.wikipedia.org/wiki/Eighth_Route_Army"],[
      G("343rd Infantry Brigade",[
        "inf|reg|685|685th Infantry Regiment",
        "inf|reg|686|686th Infantry Regiment"
      ],"inf","brigade","343"),
      G("344th Infantry Brigade",[
        "inf|reg|687|687th Infantry Regiment",
        "inf|reg|688|688th Infantry Regiment"
      ],"inf","brigade","344"),
      G("Divisional troops",[
        "inf|reg|I|Independent Regiment"
      ])
    ],"August 1937");

  R("eighth-route",1937,"120","120th Division · Eighth Route Army","inf","division","Northern China",
    "The reorganized division paired two infantry brigades with a separate divisional regiment. The line regiments are grouped under their original brigade numbers.",
    ["https://global.chinadaily.com.cn/a/201808/01/WS5b60ed92a31031a351e914f9_4.html","https://english.news.cn/20250905/a31aa6ff0ad649cf94cdb085a9f5eb7d/f8d18b82ae7e41998d0a22cbe940d11d.pdf#page=11","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/76/11/29/2021761129/2021761129.pdf#page=36","https://en.wikipedia.org/wiki/Eighth_Route_Army"],[
      G("358th Infantry Brigade",[
        "inf|reg|715|715th Infantry Regiment",
        "inf|reg|716|716th Infantry Regiment"
      ],"inf","brigade","358"),
      G("359th Infantry Brigade",[
        "inf|reg|717|717th Infantry Regiment",
        "inf|reg|718|718th Infantry Regiment"
      ],"inf","brigade","359"),
      G("Divisional troops",[
        "inf|list|T|Training Regiment"
      ])
    ],"August 1937");

  R("eighth-route",1937,"129","129th Division · Eighth Route Army","inf","division","Northern China",
    "The reorganized division paired two infantry brigades with a separate divisional regiment. The line regiments are grouped under their original brigade numbers.",
    ["https://global.chinadaily.com.cn/a/201808/01/WS5b60ed92a31031a351e914f9_4.html","https://english.news.cn/20250905/a31aa6ff0ad649cf94cdb085a9f5eb7d/f8d18b82ae7e41998d0a22cbe940d11d.pdf#page=11","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/76/11/29/2021761129/2021761129.pdf#page=36","https://en.wikipedia.org/wiki/Eighth_Route_Army"],[
      G("385th Infantry Brigade",[
        "inf|reg|769|769th Infantry Regiment",
        "inf|reg|770|770th Infantry Regiment"
      ],"inf","brigade","385"),
      G("386th Infantry Brigade",[
        "inf|reg|771|771st Infantry Regiment",
        "inf|reg|772|772nd Infantry Regiment"
      ],"inf","brigade","386"),
      G("Divisional troops",[
        "inf|list|T|Training Regiment"
      ])
    ],"August 1937");

  R("eighth-route",1940,"8","Eighth Route Army · Regional forces","inf","army","Northern China",
    "The wartime expansion brought additional brigades, detachments and military subareas under the original divisional headquarters. This roll shows selected changes.",
    ["https://en.wikipedia.org/wiki/Eighth_Route_Army"],[
      G("115th Infantry Division",[
        "inf|list|1|1st Teaching Brigade",
        "inf|list|2|2nd Teaching Brigade",
        "inf|list|3|3rd Teaching Brigade",
        "inf|list|4|4th Teaching Brigade",
        "inf|list|5|5th Teaching Brigade",
        "inf|list|6|6th Teaching Brigade"
      ],"inf","division","115"),
      G("Shandong Column",[
        "inf|list|1|1st Brigade",
        "inf|list|2|2nd Brigade",
        "inf|list|3|3rd Brigade",
        "inf|list|5|5th Brigade",
        "inf|list|1|1st Detachment",
        "inf|list|4|4th Detachment",
        "inf|list|5|5th Detachment"
      ]),
      G("120th Infantry Division",[
        "inf|list|1|1st Independent Brigade",
        "inf|list|2|2nd Independent Brigade",
        "inf|list|358|358th Brigade",
        "cav|list|C|Cavalry Detachment"
      ],"inf","division","120"),
      G("129th Infantry Division",[
        "inf|list|386|386th Brigade",
        "command|list|TH|Taihang Military Subarea",
        "command|list|SH|Southern Hebei Military Subarea"
      ],"inf","division","129")
    ],"Winter 1940");

  R("prc",1949,"28","People’s Liberation Army · Kinmen landings","inf","army","Taiwan Strait",
    "The assault drew regiments from three divisions of the 28th and 29th Armies. Only part of the planned second echelon crossed the strait.",
    ["https://en.wikipedia.org/wiki/Battle_of_Guningtou"],[
      G("First echelon",[
        "inf|reg|244|244th Regiment|82nd Division",
        "inf|reg|251|251st Regiment|84th Division",
        "inf|reg|253|253rd Regiment|85th Division"
      ]),
      G("Reinforcement detachments",[
        "inf|list|246|246th Regiment|Two companies",
        "inf|list|259|259th Regiment|Two companies"
      ])
    ],"October 1949");

  R("prc",1950,"20","20th Army · Chinese People’s Volunteers","inf","corps","9th Army Group · Chosin Reservoir",
    "These divisions belonged to the 9th Army Group in Korea. The roll includes reserve formations and attachments from the 30th Army where identified.",
    ["https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo27248/pdf/GOVPUB-D114-PURL-gpo27248.pdf#page=168","https://www.govinfo.gov/content/pkg/CREC-2014-04-03/html/CREC-2014-04-03-pt1-PgE505-2.htm","https://en.wikipedia.org/wiki/Battle_of_Chosin_Reservoir_order_of_battle","https://www.usmcu.edu/Portals/218/Frozen%20Chosin%20US%20Marines%20at%20the%20Changjin%20Reservoir%20%20PCN%2019000410000.pdf#page=54"],[
      G("58th Infantry Division",[
        "inf|reg|172|172nd Infantry Regiment",
        "inf|reg|173|173rd Infantry Regiment",
        "inf|reg|174|174th Infantry Regiment"
      ],"inf","division","58"),
      G("59th Infantry Division",[
        "inf|reg|175|175th Infantry Regiment",
        "inf|reg|176|176th Infantry Regiment",
        "inf|reg|177|177th Infantry Regiment"
      ],"inf","division","59"),
      G("60th Infantry Division",[
        "inf|reg|178|178th Infantry Regiment",
        "inf|reg|179|179th Infantry Regiment",
        "inf|reg|180|180th Infantry Regiment"
      ],"inf","division","60"),
      G("89th Infantry Division",[
        "inf|reg|265|265th Infantry Regiment",
        "inf|reg|266|266th Infantry Regiment",
        "inf|reg|270|270th Infantry Regiment"
      ],"inf","division","89")
    ],"November–December 1950");

  R("prc",1950,"26","26th Army · Chinese People’s Volunteers","inf","corps","9th Army Group · Chosin Reservoir",
    "These divisions belonged to the 9th Army Group in Korea. The roll includes reserve formations and attachments from the 30th Army where identified.",
    ["https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo27248/pdf/GOVPUB-D114-PURL-gpo27248.pdf#page=168","https://www.govinfo.gov/content/pkg/CREC-2014-04-03/html/CREC-2014-04-03-pt1-PgE505-2.htm","https://en.wikipedia.org/wiki/Battle_of_Chosin_Reservoir_order_of_battle","https://www.usmcu.edu/Portals/218/Frozen%20Chosin%20US%20Marines%20at%20the%20Changjin%20Reservoir%20%20PCN%2019000410000.pdf#page=54"],[
      G("76th Infantry Division",[
        "inf|reg|226|226th Infantry Regiment",
        "inf|reg|227|227th Infantry Regiment",
        "inf|reg|228|228th Infantry Regiment"
      ],"inf","division","76"),
      G("77th Infantry Division",[
        "inf|reg|229|229th Infantry Regiment",
        "inf|reg|230|230th Infantry Regiment",
        "inf|reg|231|231st Infantry Regiment"
      ],"inf","division","77"),
      G("78th Infantry Division",[
        "inf|reg|232|232nd Infantry Regiment",
        "inf|reg|233|233rd Infantry Regiment",
        "inf|reg|234|234th Infantry Regiment"
      ],"inf","division","78"),
      G("88th Infantry Division",[
        "inf|reg|262|262nd Infantry Regiment",
        "inf|reg|263|263rd Infantry Regiment",
        "inf|reg|264|264th Infantry Regiment"
      ],"inf","division","88")
    ],"November–December 1950");

  R("prc",1950,"27","27th Army · Chinese People’s Volunteers","inf","corps","9th Army Group · Chosin Reservoir",
    "These divisions belonged to the 9th Army Group in Korea. The roll includes reserve formations and attachments from the 30th Army where identified.",
    ["https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo27248/pdf/GOVPUB-D114-PURL-gpo27248.pdf#page=168","https://www.govinfo.gov/content/pkg/CREC-2014-04-03/html/CREC-2014-04-03-pt1-PgE505-2.htm","https://en.wikipedia.org/wiki/Battle_of_Chosin_Reservoir_order_of_battle","https://www.usmcu.edu/Portals/218/Frozen%20Chosin%20US%20Marines%20at%20the%20Changjin%20Reservoir%20%20PCN%2019000410000.pdf#page=54"],[
      G("79th Infantry Division",[
        "inf|reg|235|235th Infantry Regiment",
        "inf|reg|236|236th Infantry Regiment",
        "inf|reg|237|237th Infantry Regiment"
      ],"inf","division","79"),
      G("80th Infantry Division",[
        "inf|reg|238|238th Infantry Regiment",
        "inf|reg|239|239th Infantry Regiment",
        "inf|reg|240|240th Infantry Regiment"
      ],"inf","division","80"),
      G("81st Infantry Division",[
        "inf|reg|241|241st Infantry Regiment",
        "inf|reg|242|242nd Infantry Regiment",
        "inf|reg|243|243rd Infantry Regiment"
      ],"inf","division","81"),
      G("Attachment",[
        "inf|list|94|94th Division|From the 30th Army"
      ])
    ],"November–December 1950");

  R("prc",1979,"LS","People’s Liberation Army · Lạng Sơn","inf","army","Vietnamese border",
    "The divisional lists identify the main Chinese forces that participated at different stages of the campaign around Lạng Sơn.",
    ["https://en.wikipedia.org/wiki/Battle_of_L%E1%BA%A1ng_S%C6%A1n_%281979%29","https://en.wikipedia.org/wiki/Sino-Vietnamese_War"],[
      G("55th Army",[
        "inf|list|163|163rd Division",
        "inf|list|164|164th Division",
        "inf|list|165|165th Division"
      ],"inf","corps","55"),
      G("43rd Army",[
        "inf|list|127|127th Division",
        "inf|list|128|128th Division",
        "inf|list|129|129th Division"
      ],"inf","corps","43"),
      G("54th Army",[
        "inf|list|160|160th Division",
        "inf|list|161|161st Division"
      ],"inf","corps","54")
    ],"February–March 1979");

  R("roc-taiwan",1949,"KM","Republic of China · Defence of Kinmen","inf","corps","Guningtou",
    "The island garrison included troops of the 18th and 19th Armies and the 201st Division. The roster omits regiments that arrived after the fighting.",
    ["https://www.mnd.gov.tw/NewUpload/201910/p7-28_281162.pdf#page=7","https://www.kinmen.travel/en/travel/attraction/1310","https://history.state.gov/milestones/1945-1952/chinese-rev","https://en.wikipedia.org/wiki/Battle_of_Guningtou"],[
      G("11th Infantry Division",[
        "inf|reg|31|31st Infantry Regiment",
        "inf|reg|32|32nd Infantry Regiment",
        "inf|reg|33|33rd Infantry Regiment"
      ],"inf","division","11"),
      G("118th Infantry Division",[
        "inf|reg|352|352nd Infantry Regiment",
        "inf|reg|353|353rd Infantry Regiment",
        "inf|reg|354|354th Infantry Regiment"
      ],"inf","division","118"),
      G("14th Infantry Division",[
        "inf|reg|41|41st Infantry Regiment",
        "inf|reg|42|42nd Infantry Regiment"
      ],"inf","division","14"),
      G("18th Infantry Division",[
        "inf|reg|52|52nd Infantry Regiment",
        "inf|reg|54|54th Infantry Regiment"
      ],"inf","division","18"),
      G("201st Infantry Division",[
        "inf|reg|601|601st Infantry Regiment",
        "inf|reg|602|602nd Infantry Regiment"
      ],"inf","division","201"),
      G("Armoured support",[
        "armor|bn|1|1st Battalion, 3rd Tank Regiment"
      ])
    ],"25–27 October 1949");

  R("roc-taiwan",1958,"KM","Republic of China · Kinmen sectors","inf","corps","Taiwan Strait crisis",
    "The sector assignments show the six divisions before the 1959–60 garrison changes.",
    ["https://www.mnd.gov.tw/File/29457#page=6","https://www.mnd.gov.tw/NewUpload/202102/p107-116_463929.pdf#page=4"],[
      G("Main island",[
        "inf|list|27|27th Division|East",
        "inf|list|10|10th Division|South",
        "inf|list|41|41st Division|Centre",
        "inf|list|58|58th Division|West"
      ]),
      G("Lieyu and reserve",[
        "inf|list|9|9th Division|Lieyu",
        "inf|list|69|69th Division|Reserve"
      ])
    ]);

  R("prc",1985,"6","6th Tank Division","armor","division","38th Group Army · Beijing Military Region",
    "The 1984 reorganization added an antiaircraft regiment and expanded the mechanized infantry component. The 23rd Tank Regiment had transferred to the 81st Division in 1971.",
    ["https://en.wikipedia.org/wiki/6th_Armored_Division_%28People%27s_Republic_of_China%29","https://en.wikipedia.org/wiki/82nd_Group_Army"],[
      G("Maneuver regiments",[
        "armor|reg|21|21st Tank Regiment",
        "armor|reg|22|22nd Tank Regiment",
        "armor|reg|24|24th Tank Regiment",
        "mech|reg|MI|Mechanized Infantry Regiment"
      ]),
      G("Fire support",[
        "art|reg|FA|Artillery Regiment",
        "aa|reg|AA|Antiaircraft Artillery Regiment"
      ])
    ]);

  R("prc",1985,"112","112th Mechanized Infantry Division","mech","division","38th Group Army · Beijing Military Region",
    "The division adopted its mechanized designation in September 1985. The antiaircraft battalion expanded to regimental strength.",
    ["https://en.wikipedia.org/wiki/112th_Mechanized_Infantry_Division","https://en.wikipedia.org/wiki/82nd_Group_Army"],[
      G("Maneuver regiments",[
        "mech|reg|334|334th Mechanized Infantry Regiment",
        "mech|reg|335|335th Mechanized Infantry Regiment",
        "mech|reg|336|336th Mechanized Infantry Regiment",
        "armor|reg|TK|Tank Regiment"
      ]),
      G("Fire support",[
        "art|reg|FA|Artillery Regiment",
        "aa|reg|AA|Antiaircraft Artillery Regiment"
      ])
    ]);

  R("prc",1998,"6","6th Armored Division","armor","division","38th Group Army · Beijing Military Region",
    "In 1998 the army distributed the mechanized infantry regiment among the three tank regiments. These became armored regiments.",
    ["https://en.wikipedia.org/wiki/6th_Armored_Division_%28People%27s_Republic_of_China%29","https://en.wikipedia.org/wiki/82nd_Group_Army"],[
      G("Maneuver regiments",[
        "armor|reg|21|21st Armored Regiment",
        "armor|reg|22|22nd Armored Regiment",
        "armor|reg|24|24th Armored Regiment"
      ]),
      G("Fire support",[
        "art|reg|FA|Artillery Regiment",
        "aa|reg|AA|Antiaircraft Artillery Regiment"
      ])
    ]);

  R("prc",1998,"112","112th Mechanized Infantry Division","mech","division","38th Group Army · Beijing Military Region",
    "The 1998 changes removed the 336th Regiment. The divisional tank regiment became an armored regiment.",
    ["https://en.wikipedia.org/wiki/112th_Mechanized_Infantry_Division","https://en.wikipedia.org/wiki/82nd_Group_Army"],[
      G("Maneuver regiments",[
        "mech|reg|334|334th Mechanized Infantry Regiment",
        "mech|reg|335|335th Mechanized Infantry Regiment",
        "armor|reg|AR|Armored Regiment"
      ]),
      G("Fire support",[
        "art|reg|FA|Artillery Regiment",
        "aa|reg|AA|Antiaircraft Artillery Regiment"
      ])
    ]);

  R("red-army",1935,"1","1st Red Army Corps · Dadu River crossings","inf","corps","Anshunchang and Luding · Sichuan",
    "Selected units from the two crossing operations. The 1st Regiment sent a detachment from its 2nd Company across the river at Anshunchang. Farther upstream, men of the 4th Regiment’s 2nd Company led the crossing at Luding Bridge.",
    ["https://dangshi.people.com.cn/n1/2016/1028/c85037-28815653.html","https://dangshi.people.com.cn/n1/2016/1021/c85037-28796934.html","https://cpc.people.com.cn/n1/2022/0721/c443712-32481508.html"],[
      G("1st Division · Anshunchang",[
        "inf|bn|1|1st Battalion · 1st Red Regiment|2nd Company under Xiong Shanglin"
      ],"inf","division","1"),
      G("2nd Division · Luding Bridge",[
        "inf|reg|4|4th Red Regiment|2nd Company under Liao Dazhu"
      ],"inf","division","2"),
      G("Additional troops on the eastern bank",[
        "inf|reg|C|Cadre Regiment|Chen Geng and Song Renqiong"
      ])
    ],"May 1935");

  R("qing",1900,"W","Wuwei Corps · five divisions","army","corps","Northern China · Boxer uprising",
    "The five commands were separate forces under a collective title. The Right Division under Yuan Shikai remained apart from the fighting around Beijing. The Rear Division included the Gansu army.",
    [["Wuwei Corps · five divisions and commanders","https://en.wikipedia.org/wiki/Wuwei_Corps"],
      ["Gansu Braves · Rear Division","https://en.wikipedia.org/wiki/Kansu_Braves"]],[
      G("Capital defence forces",[
        "inf|list|F|Front Division|Nie Shicheng",
        "inf|list|R|Rear Division|Dong Fuxiang",
        "inf|list|L|Left Division|Song Qing",
        "inf|list|Y|Right Division|Yuan Shikai",
        "inf|list|C|Centre Division|Ronglu"
      ],"inf")
    ]);
  R("nationalists",1942,"5","Fifth Army · Burma expedition","army","army","Burma · Tu Tu-ming",
    "The regiments follow the expeditionary force order of battle. Lower diagrams illustrate roles. Many formations were substantially below their nominal strength.",
    [["India-Burma Soldiers · Chinese Expeditionary Force, Burma 1942","https://indiaburmasoldiers.co.uk/ChineseXForce.htm"]],[
      G("22nd Division",[
        "inf|reg|64|Infantry Regiment 64",
        "inf|reg|65|Infantry Regiment 65",
        "inf|reg|66|Infantry Regiment 66"
      ],"army"),
      G("96th Division",[
        "inf|reg|286|Infantry Regiment 286",
        "inf|reg|287|Infantry Regiment 287",
        "inf|reg|288|Infantry Regiment 288"
      ],"army"),
      G("200th Division",[
        "inf|reg|598|Infantry Regiment 598",
        "inf|reg|599|Infantry Regiment 599",
        "inf|reg|600|Infantry Regiment 600"
      ],"army"),
      G("Training depot",[
        "inf|reg|1|Reserve Regiment 1",
        "inf|reg|2|Reserve Regiment 2"
      ],"inf"),
      G("Attached troops",[
        "cav|reg|C|Cavalry regiment",
        "art|reg|A|Artillery regiment",
        "pioneer|reg|E|Engineer regiment",
        "armor|reg|T|Armoured regiment",
        "motor|reg|M|Motor regiment",
        "signal|bn|S|Signal battalion"
      ],"art")
    ],"March 1942");
  R("nationalists",1942,"6","Sixth Army · Burma expedition","army","army","Burma · Kan Li-chu",
    "The regiments follow the expeditionary force order of battle. Lower diagrams illustrate roles. Many formations were substantially below their nominal strength.",
    [["India-Burma Soldiers · Chinese Expeditionary Force, Burma 1942","https://indiaburmasoldiers.co.uk/ChineseXForce.htm"]],[
      G("49th Division",[
        "inf|reg|145|Infantry Regiment 145",
        "inf|reg|146|Infantry Regiment 146",
        "inf|reg|147|Infantry Regiment 147"
      ],"army"),
      G("55th Division",[
        "inf|reg|1|Infantry Regiment 1",
        "inf|reg|2|Infantry Regiment 2",
        "inf|reg|3|Infantry Regiment 3"
      ],"army"),
      G("93rd Division",[
        "inf|reg|277|Infantry Regiment 277",
        "inf|reg|278|Infantry Regiment 278",
        "inf|reg|279|Infantry Regiment 279"
      ],"army"),
      G("Attached troops",[
        "pioneer|bn|E|Engineer battalion",
        "train|bn|T|Transport battalion",
        "signal|bn|S|Signal battalion",
        "art|bn|13|1st Battalion, 13th Artillery Regiment"
      ],"pioneer")
    ],"February 1942");
  R("nationalists",1942,"66","Sixty-Sixth Army · Burma expedition","army","army","Burma · Ma Wei-chi",
    "The regiments follow the expeditionary force order of battle. Lower diagrams illustrate roles. Many formations were substantially below their nominal strength.",
    [["India-Burma Soldiers · Chinese Expeditionary Force, Burma 1942","https://indiaburmasoldiers.co.uk/ChineseXForce.htm"]],[
      G("28th Division",[
        "inf|reg|82|Infantry Regiment 82",
        "inf|reg|83|Infantry Regiment 83",
        "inf|reg|84|Infantry Regiment 84"
      ],"army"),
      G("38th Division",[
        "inf|reg|112|Infantry Regiment 112",
        "inf|reg|113|Infantry Regiment 113",
        "inf|reg|114|Infantry Regiment 114"
      ],"army"),
      G("29th Division",[
        "inf|reg|85|Infantry Regiment 85",
        "inf|reg|86|Infantry Regiment 86",
        "inf|reg|87|Infantry Regiment 87"
      ],"army"),
      G("Attached troops",[
        "art|bn|18|1st Battalion, 18th Artillery Regiment"
      ],"art")
    ],"April 1942");
})();
