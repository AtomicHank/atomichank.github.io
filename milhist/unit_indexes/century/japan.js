"use strict";
(()=>{
  const {R,G}=window.Century;

  R("overseas",1900,"5","5th Division · China Relief Expedition","inf","division","Tianjin to Beijing",
    "The Hiroshima division supplied the main Japanese contingent for the August relief march. Numbers here count battalions, batteries and squadrons in the column. Their individual designations are unconfirmed.",
    ["https://www.battle-of-qurman.com.cn/literature/Harrington-2001.pdf#page=32","https://www.jacar.go.jp/exhibition/glossary/term4/0010-0060-0080.html","https://www.jacar.go.jp/exhibition/glossary/term4/0010-0080-0060.html"],[
      G("Infantry · nine battalions",[
        "inf|bn|1|Infantry battalion · 1",
        "inf|bn|2|Infantry battalion · 2",
        "inf|bn|3|Infantry battalion · 3",
        "inf|bn|4|Infantry battalion · 4",
        "inf|bn|5|Infantry battalion · 5",
        "inf|bn|6|Infantry battalion · 6",
        "inf|bn|7|Infantry battalion · 7",
        "inf|bn|8|Infantry battalion · 8",
        "inf|bn|9|Infantry battalion · 9"
      ]),
      G("Mounted troops · four squadrons",[
        "cav|co|1|Cavalry squadron · 1",
        "cav|co|2|Cavalry squadron · 2",
        "cav|co|3|Cavalry squadron · 3",
        "cav|co|4|Cavalry squadron · 4"
      ]),
      G("Artillery · six batteries",[
        "art|co|1|Artillery battery · 1",
        "art|co|2|Artillery battery · 2",
        "art|co|3|Artillery battery · 3",
        "art|co|4|Artillery battery · 4",
        "art|co|5|Artillery battery · 5",
        "art|co|6|Artillery battery · 6"
      ])
    ],"August 1900");

  R("late-meiji",1904,"G","Imperial Guards Division · Yalu River","guards","division","1st Army · Korea–Manchuria frontier",
    "General Kuroki’s 1st Army crossed the Yalu with three divisions. Each infantry regiment fielded three battalions. The division had three cavalry squadrons and 36 field guns.",
    ["https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/904JEAA.pdf#page=1"],[
      G("1st Guards Infantry Brigade",[
        "inf|reg|1|1st Guards Infantry Regiment",
        "inf|reg|2|2nd Guards Infantry Regiment"
      ],"inf","brigade","1"),
      G("2nd Guards Infantry Brigade",[
        "inf|reg|3|3rd Guards Infantry Regiment",
        "inf|reg|4|4th Guards Infantry Regiment"
      ],"inf","brigade","2"),
      G("Divisional attachments",[
        "art|reg|G|Guards Artillery Regiment|Field artillery|2|3",
        "cav|bn|G|Guards Cavalry Regiment|Three squadrons||3",
        "pioneer|bn|G|Guards Engineer Battalion"
      ])
    ],"1 May 1904");

  R("late-meiji",1904,"2","2nd Division · Yalu River","inf","division","1st Army · Korea–Manchuria frontier",
    "General Kuroki’s 1st Army crossed the Yalu with three divisions. Each infantry regiment fielded three battalions. The division had three cavalry squadrons and 36 field guns.",
    ["https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/904JEAA.pdf#page=1"],[
      G("3rd Infantry Brigade",[
        "inf|reg|4|4th Infantry Regiment",
        "inf|reg|29|29th Infantry Regiment"
      ],"inf","brigade","3"),
      G("15th Infantry Brigade",[
        "inf|reg|16|16th Infantry Regiment",
        "inf|reg|30|30th Infantry Regiment"
      ],"inf","brigade","15"),
      G("Divisional attachments",[
        "art|reg|2|2nd Artillery Regiment|Field artillery|2|3",
        "cav|bn|2|2nd Cavalry Regiment|Three squadrons||3",
        "pioneer|bn|2|2nd Engineer Battalion"
      ])
    ],"1 May 1904");

  R("late-meiji",1904,"12","12th Division · Yalu River","inf","division","1st Army · Korea–Manchuria frontier",
    "General Kuroki’s 1st Army crossed the Yalu with three divisions. Each infantry regiment fielded three battalions. The division had three cavalry squadrons and 36 mountain guns.",
    ["https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/904JEAA.pdf#page=1"],[
      G("12th Infantry Brigade",[
        "inf|reg|14|14th Infantry Regiment",
        "inf|reg|47|47th Infantry Regiment"
      ],"inf","brigade","12"),
      G("23rd Infantry Brigade",[
        "inf|reg|24|24th Infantry Regiment",
        "inf|reg|46|46th Infantry Regiment"
      ],"inf","brigade","23"),
      G("Divisional attachments",[
        "art|reg|12|12th Artillery Regiment|Mountain artillery|2|3",
        "cav|bn|12|12th Cavalry Regiment|Three squadrons||3",
        "pioneer|bn|12|12th Engineer Battalion"
      ])
    ],"1 May 1904");

  R("late-meiji",1904,"1","1st Army · Yalu River","inf","army","Kuroki Tamemoto · Yalu River",
    "The three divisions each brought 36 guns. The army also concentrated 20 Krupp howitzers in five batteries, numbered here by position.",
    ["https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/904JEAA.pdf#page=1"],[
      G("Divisions",[
        "guards|division|G|Imperial Guards Division",
        "inf|division|2|2nd Division",
        "inf|division|12|12th Division"
      ]),
      G("Corps artillery · 4.72-inch howitzers",[
        "heavy|co|1|Howitzer battery · 1",
        "heavy|co|2|Howitzer battery · 2",
        "heavy|co|3|Howitzer battery · 3",
        "heavy|co|4|Howitzer battery · 4",
        "heavy|co|5|Howitzer battery · 5"
      ])
    ],"1 May 1904");

  R("late-meiji",1905,"1","1st Army · Mukden","inf","army","Manchuria",
    "At Mukden the 12th Division also had the 5th Kōbi Brigade. Its reserve regiments each fielded two battalions. The Guards retained only two cavalry squadrons and added a battery of captured Russian guns.",
    ["https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/905JBAA.pdf#page=1"],[
      G("Guards Division",[
        "inf|reg|1|1st Guards Infantry Regiment",
        "inf|reg|2|2nd Guards Infantry Regiment",
        "inf|reg|3|3rd Guards Infantry Regiment",
        "inf|reg|4|4th Guards Infantry Regiment",
        "art|reg|G|Guards Artillery Regiment|Six batteries|2|3",
        "heavy|co|H|Hijikata’s Battery|Twelve captured guns",
        "cav|bn|G|Guards Cavalry Regiment|Two squadrons||2",
        "pioneer|bn|G|Guards Engineer Battalion"
      ],"guards","division","G"),
      G("2nd Division · selected units",[
        "inf|reg|4|4th Infantry Regiment",
        "inf|reg|29|29th Infantry Regiment",
        "inf|reg|16|16th Infantry Regiment",
        "inf|reg|30|30th Infantry Regiment",
        "cav|bn|2|2nd Cavalry Regiment|||3",
        "cav|bn|13|13th Cavalry Regiment|||2",
        "pioneer|bn|2|2nd Engineer Battalion"
      ],"inf","division","2"),
      G("12th Division · brigades and heavy batteries",[
        "inf|brigade|12|12th Infantry Brigade",
        "inf|brigade|23|23rd Infantry Brigade",
        "inf|brigade|5|5th Kōbi Brigade",
        "heavy|co|120|120 mm Battery",
        "heavy|co|150|150 mm Battery"
      ],"inf","division","12"),
      G("5th Kōbi Brigade · attached to 12th Division",[
        "inf|reg|11|11th Kōbi Infantry Regiment||2",
        "inf|reg|21|21st Kōbi Infantry Regiment||2",
        "inf|reg|42|42nd Kōbi Infantry Regiment||2"
      ],"inf","brigade","5")
    ],"19 February–10 March 1905");

  R("late-meiji",1912,"G","Imperial Guards Division","guards","division","Tokyo",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0010.html"],[
      G("1st Guards Infantry Brigade · Tokyo",[
        "inf|reg|1|1st Guards Infantry Regiment|Tokyo",
        "inf|reg|2|2nd Guards Infantry Regiment|Tokyo"
      ],"inf","brigade","1"),
      G("2nd Guards Infantry Brigade · Tokyo",[
        "inf|reg|3|3rd Guards Infantry Regiment|Tokyo",
        "inf|reg|4|4th Guards Infantry Regiment|Tokyo"
      ],"inf","brigade","2"),
      G("Divisional troops",[
        "cav|bn|G|Guards Cavalry Regiment|Tokyo",
        "art|reg|G|Guards Field Artillery Regiment|Tokyo|2|3",
        "pioneer|bn|G|Guards Engineer Battalion|Tokyo",
        "train|bn|G|Guards Train Battalion|Tokyo"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"1","1st Division","inf","division","Tokyo",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0020.html"],[
      G("1st Infantry Brigade · Tokyo",[
        "inf|reg|1|1st Infantry Regiment|Tokyo",
        "inf|reg|49|49th Infantry Regiment|Kōfu"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade · Tokyo",[
        "inf|reg|3|3rd Infantry Regiment|Tokyo",
        "inf|reg|57|57th Infantry Regiment|Sakura"
      ],"inf","brigade","2"),
      G("Divisional troops",[
        "cav|bn|1|1st Cavalry Regiment|Tokyo",
        "art|reg|1|1st Field Artillery Regiment|Tokyo|2|3",
        "pioneer|bn|1|1st Engineer Battalion|Tokyo",
        "train|bn|1|1st Train Battalion|Tokyo"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"2","2nd Division","inf","division","Sendai",
    "The division completed two years of garrison service in Korea in 1912. Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0030.html"],[
      G("3rd Infantry Brigade · Sendai",[
        "inf|reg|29|29th Infantry Regiment|Sendai",
        "inf|reg|65|65th Infantry Regiment|Aizuwakamatsu"
      ],"inf","brigade","3"),
      G("25th Infantry Brigade · Yamagata",[
        "inf|reg|4|4th Infantry Regiment|Sendai",
        "inf|reg|32|32nd Infantry Regiment|Yamagata"
      ],"inf","brigade","25"),
      G("Divisional troops",[
        "cav|bn|2|2nd Cavalry Regiment|Sendai",
        "art|reg|2|2nd Field Artillery Regiment|Sendai|2|3",
        "art|bn|1|1st Mountain Artillery Battalion|Sendai|1|3",
        "pioneer|bn|2|2nd Engineer Battalion|Sendai",
        "train|bn|2|2nd Train Battalion|Sendai"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"3","3rd Division","inf","division","Nagoya",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0040.html"],[
      G("5th Infantry Brigade · Nagoya",[
        "inf|reg|6|6th Infantry Regiment|Nagoya",
        "inf|reg|68|68th Infantry Regiment|Gifu"
      ],"inf","brigade","5"),
      G("30th Infantry Brigade · Tsu",[
        "inf|reg|33|33rd Infantry Regiment|Nagoya",
        "inf|reg|51|51st Infantry Regiment|Tsu"
      ],"inf","brigade","30"),
      G("Divisional troops",[
        "cav|bn|3|3rd Cavalry Regiment|Nagoya",
        "art|reg|3|3rd Field Artillery Regiment|Nagoya|2|3",
        "pioneer|bn|3|3rd Engineer Battalion|Nagoya",
        "train|bn|3|3rd Train Battalion|Nagoya"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"4","4th Division","inf","division","Osaka",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0050.html"],[
      G("7th Infantry Brigade · Osaka",[
        "inf|reg|8|8th Infantry Regiment|Osaka",
        "inf|reg|70|70th Infantry Regiment|Sasayama"
      ],"inf","brigade","7"),
      G("32nd Infantry Brigade · Wakayama",[
        "inf|reg|37|37th Infantry Regiment|Osaka",
        "inf|reg|61|61st Infantry Regiment|Wakayama"
      ],"inf","brigade","32"),
      G("Divisional troops",[
        "cav|bn|4|4th Cavalry Regiment|Osaka",
        "art|reg|4|4th Field Artillery Regiment|Osaka|2|3",
        "pioneer|bn|4|4th Engineer Battalion|Takatsuki",
        "train|bn|4|4th Train Battalion|Osaka"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"5","5th Division","inf","division","Hiroshima",
    "The division had relieved the 11th Division in southern Manchuria in April 1911. Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0060.html"],[
      G("9th Infantry Brigade · Hiroshima",[
        "inf|reg|11|11th Infantry Regiment|Hiroshima",
        "inf|reg|22|22nd Infantry Regiment|Matsuyama"
      ],"inf","brigade","9"),
      G("21st Infantry Brigade · Yamaguchi",[
        "inf|reg|42|42nd Infantry Regiment|Yamaguchi",
        "inf|reg|71|71st Infantry Regiment|Hiroshima"
      ],"inf","brigade","21"),
      G("Divisional troops",[
        "cav|bn|5|5th Cavalry Regiment|Hiroshima",
        "art|reg|5|5th Field Artillery Regiment|Hiroshima|2|3",
        "pioneer|bn|5|5th Engineer Battalion|Hiroshima",
        "train|bn|5|5th Train Battalion|Hiroshima"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"6","6th Division","inf","division","Kumamoto",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0070.html"],[
      G("11th Infantry Brigade · Kumamoto",[
        "inf|reg|13|13th Infantry Regiment|Kumamoto",
        "inf|reg|23|23rd Infantry Regiment|Kumamoto"
      ],"inf","brigade","11"),
      G("36th Infantry Brigade · Kagoshima",[
        "inf|reg|45|45th Infantry Regiment|Kagoshima",
        "inf|reg|64|64th Infantry Regiment|Miyakonojō"
      ],"inf","brigade","36"),
      G("Divisional troops",[
        "cav|bn|6|6th Cavalry Regiment|Kumamoto",
        "art|reg|6|6th Field Artillery Regiment|Kumamoto|2|3",
        "pioneer|bn|6|6th Engineer Battalion|Kumamoto",
        "train|bn|6|6th Train Battalion|Kumamoto"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"7","7th Division","inf","division","Asahikawa",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0080.html"],[
      G("13th Infantry Brigade · Asahikawa",[
        "inf|reg|25|25th Infantry Regiment|Sapporo",
        "inf|reg|26|26th Infantry Regiment|Asahikawa"
      ],"inf","brigade","13"),
      G("14th Infantry Brigade · Asahikawa",[
        "inf|reg|27|27th Infantry Regiment|Asahikawa",
        "inf|reg|28|28th Infantry Regiment|Asahikawa"
      ],"inf","brigade","14"),
      G("Divisional troops",[
        "cav|bn|7|7th Cavalry Regiment|Asahikawa",
        "art|reg|7|7th Field Artillery Regiment|Asahikawa|2|3",
        "pioneer|bn|7|7th Engineer Battalion|Asahikawa",
        "train|bn|7|7th Train Battalion|Asahikawa"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"8","8th Division","inf","division","Hirosaki",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0090.html"],[
      G("4th Infantry Brigade · Hirosaki",[
        "inf|reg|5|5th Infantry Regiment|Aomori",
        "inf|reg|31|31st Infantry Regiment|Hirosaki"
      ],"inf","brigade","4"),
      G("16th Infantry Brigade · Akita",[
        "inf|reg|17|17th Infantry Regiment|Akita",
        "inf|reg|52|52nd Infantry Regiment|Hirosaki"
      ],"inf","brigade","16"),
      G("Divisional troops",[
        "cav|bn|8|8th Cavalry Regiment|Hirosaki",
        "art|reg|8|8th Field Artillery Regiment|Hirosaki|2|3",
        "pioneer|bn|8|8th Engineer Battalion|Morioka",
        "train|bn|8|8th Train Battalion|Hirosaki"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"9","9th Division","inf","division","Kanazawa",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0100.html"],[
      G("6th Infantry Brigade · Kanazawa",[
        "inf|reg|7|7th Infantry Regiment|Kanazawa",
        "inf|reg|36|36th Infantry Regiment|Sabae"
      ],"inf","brigade","6"),
      G("31st Infantry Brigade · Toyama",[
        "inf|reg|35|35th Infantry Regiment|Kanazawa",
        "inf|reg|69|69th Infantry Regiment|Toyama"
      ],"inf","brigade","31"),
      G("Divisional troops",[
        "cav|bn|9|9th Cavalry Regiment|Kanazawa",
        "art|reg|9|9th Field Artillery Regiment|Kanazawa|2|3",
        "pioneer|bn|9|9th Engineer Battalion|Kanazawa",
        "train|bn|9|9th Train Battalion|Kanazawa"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"10","10th Division","inf","division","Himeji",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0110.html"],[
      G("8th Infantry Brigade · Himeji",[
        "inf|reg|10|10th Infantry Regiment|Himeji",
        "inf|reg|40|40th Infantry Regiment|Tottori"
      ],"inf","brigade","8"),
      G("20th Infantry Brigade · Fukuchiyama",[
        "inf|reg|20|20th Infantry Regiment|Fukuchiyama",
        "inf|reg|39|39th Infantry Regiment|Himeji"
      ],"inf","brigade","20"),
      G("Divisional troops",[
        "cav|bn|10|10th Cavalry Regiment|Himeji",
        "art|reg|10|10th Field Artillery Regiment|Himeji|2|3",
        "pioneer|bn|10|10th Engineer Battalion|Fukuchiyama",
        "train|bn|10|10th Train Battalion|Himeji"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"11","11th Division","inf","division","Zentsūji",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0120.html"],[
      G("10th Infantry Brigade · Tokushima",[
        "inf|reg|12|12th Infantry Regiment|Marugame",
        "inf|reg|62|62nd Infantry Regiment|Tokushima"
      ],"inf","brigade","10"),
      G("22nd Infantry Brigade · Zentsūji",[
        "inf|reg|43|43rd Infantry Regiment|Zentsūji",
        "inf|reg|44|44th Infantry Regiment|Kōchi"
      ],"inf","brigade","22"),
      G("Divisional troops",[
        "cav|bn|11|11th Cavalry Regiment|Zentsūji",
        "art|reg|11|11th Field Artillery Regiment|Zentsūji|2|3",
        "pioneer|bn|11|11th Engineer Battalion|Zentsūji",
        "train|bn|11|11th Train Battalion|Zentsūji"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"12","12th Division","inf","division","Kokura",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0130.html"],[
      G("12th Infantry Brigade · Kokura",[
        "inf|reg|47|47th Infantry Regiment|Kokura",
        "inf|reg|72|72nd Infantry Regiment|Ōita"
      ],"inf","brigade","12"),
      G("35th Infantry Brigade · Fukuoka",[
        "inf|reg|14|14th Infantry Regiment|Kokura",
        "inf|reg|24|24th Infantry Regiment|Fukuoka"
      ],"inf","brigade","35"),
      G("Divisional troops",[
        "cav|bn|12|12th Cavalry Regiment|Kokura",
        "art|reg|12|12th Field Artillery Regiment|Kokura|2|3",
        "pioneer|bn|12|12th Engineer Battalion|Kokura",
        "train|bn|12|12th Train Battalion|Kokura"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"13","13th Division","inf","division","Takada",
    "In 1913 the division left Takada for a tour in Manchuria. Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0140.html"],[
      G("15th Infantry Brigade · Shibata",[
        "inf|reg|16|16th Infantry Regiment|Shibata",
        "inf|reg|30|30th Infantry Regiment|Muramatsu"
      ],"inf","brigade","15"),
      G("26th Infantry Brigade · Takada",[
        "inf|reg|50|50th Infantry Regiment|Matsumoto",
        "inf|reg|58|58th Infantry Regiment|Takada"
      ],"inf","brigade","26"),
      G("Divisional troops",[
        "cav|bn|17|17th Cavalry Regiment|Takada",
        "art|reg|19|19th Field Artillery Regiment|Takada|2|3",
        "pioneer|bn|13|13th Engineer Battalion|Ojiya",
        "train|bn|13|13th Train Battalion|Takada"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"14","14th Division","inf","division","Utsunomiya",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0150.html"],[
      G("27th Infantry Brigade · Mito",[
        "inf|reg|2|2nd Infantry Regiment|Mito",
        "inf|reg|59|59th Infantry Regiment|Utsunomiya"
      ],"inf","brigade","27"),
      G("28th Infantry Brigade · Utsunomiya",[
        "inf|reg|15|15th Infantry Regiment|Takasaki",
        "inf|reg|66|66th Infantry Regiment|Utsunomiya"
      ],"inf","brigade","28"),
      G("Divisional troops",[
        "cav|bn|18|18th Cavalry Regiment|Utsunomiya",
        "art|reg|20|20th Field Artillery Regiment|Utsunomiya|2|3",
        "pioneer|bn|14|14th Engineer Battalion|Mito",
        "train|bn|14|14th Train Battalion|Utsunomiya"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"15","15th Division","inf","division","Toyohashi",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0160.html"],[
      G("17th Infantry Brigade · Toyohashi",[
        "inf|reg|18|18th Infantry Regiment|Toyohashi",
        "inf|reg|60|60th Infantry Regiment|Takashi"
      ],"inf","brigade","17"),
      G("29th Infantry Brigade · Shizuoka",[
        "inf|reg|34|34th Infantry Regiment|Shizuoka",
        "inf|reg|67|67th Infantry Regiment|Hamamatsu"
      ],"inf","brigade","29"),
      G("Divisional troops",[
        "cav|bn|19|19th Cavalry Regiment|Toyohashi",
        "art|reg|21|21st Field Artillery Regiment|Toyohashi|2|3",
        "pioneer|bn|15|15th Engineer Battalion|Toyohashi",
        "train|bn|15|15th Train Battalion|Toyohashi"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"16","16th Division","inf","division","Kyoto",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0170.html"],[
      G("18th Infantry Brigade · Tsuruga",[
        "inf|reg|9|9th Infantry Regiment|Ōtsu",
        "inf|reg|19|19th Infantry Regiment|Tsuruga"
      ],"inf","brigade","18"),
      G("19th Infantry Brigade · Kyoto",[
        "inf|reg|38|38th Infantry Regiment|Kyoto",
        "inf|reg|53|53rd Infantry Regiment|Nara"
      ],"inf","brigade","19"),
      G("Divisional troops",[
        "cav|bn|20|20th Cavalry Regiment|Kyoto",
        "art|reg|22|22nd Field Artillery Regiment|Kyoto|2|3",
        "pioneer|bn|16|16th Engineer Battalion|Kyoto",
        "train|bn|16|16th Train Battalion|Kyoto"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"17","17th Division","inf","division","Okayama",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0180.html"],[
      G("33rd Infantry Brigade · Okayama",[
        "inf|reg|41|41st Infantry Regiment|Fukuyama",
        "inf|reg|54|54th Infantry Regiment|Okayama"
      ],"inf","brigade","33"),
      G("34th Infantry Brigade · Matsue",[
        "inf|reg|21|21st Infantry Regiment|Hamada",
        "inf|reg|63|63rd Infantry Regiment|Matsue"
      ],"inf","brigade","34"),
      G("Divisional troops",[
        "cav|bn|21|21st Cavalry Regiment|Okayama",
        "art|reg|23|23rd Field Artillery Regiment|Okayama|2|3",
        "art|bn|2|2nd Mountain Artillery Battalion|Okayama|1|3",
        "pioneer|bn|17|17th Engineer Battalion|Okayama",
        "train|bn|17|17th Train Battalion|Okayama"
      ])
    ],"1912–13 station roll");

  R("late-meiji",1912,"18","18th Division","inf","division","Kurume",
    "Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.",
    ["https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12","https://jahis.law.nagoya-u.ac.jp/lawdb/l/140imb004","https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-0190.html"],[
      G("23rd Infantry Brigade · Ōmura",[
        "inf|reg|46|46th Infantry Regiment|Ōmura",
        "inf|reg|55|55th Infantry Regiment|Saga"
      ],"inf","brigade","23"),
      G("24th Infantry Brigade · Kurume",[
        "inf|reg|48|48th Infantry Regiment|Kurume",
        "inf|reg|56|56th Infantry Regiment|Kurume"
      ],"inf","brigade","24"),
      G("Divisional troops",[
        "cav|bn|22|22nd Cavalry Regiment|Kurume",
        "art|reg|24|24th Field Artillery Regiment|Kurume|2|3",
        "art|bn|3|3rd Mountain Artillery Battalion|Kurume|1|3",
        "pioneer|bn|18|18th Engineer Battalion|Kurume",
        "train|bn|18|18th Train Battalion|Kurume"
      ])
    ],"1912–13 station roll");
  R("overseas",1904,"2","Second Army · Nanshan","army","army","Liaodong Peninsula",
    "General Oku Yasukata landed with about 38,500 troops. Two battalions of the 1st Division entered Jinzhou on 25 May. A and B distinguish the unnamed battalions. All three divisions took part in the attack at Nanshan the following day.",
    [["Battle of Nanshan · Japanese Second Army and the landings","https://en.wikipedia.org/wiki/Battle_of_Nanshan"],["Victoria Daily Times · Japanese divisions and artillery, 30 May 1904","https://upload.wikimedia.org/wikipedia/commons/a/aa/Victoria_Daily_Times_%281904-05-30%29_%28IA_victoriadailytimes19040530%29.pdf#page=1"]],[
      G("Right flank",["inf|list|4|4th Division · Osaka"]),
      G("Centre",["inf|list|1|1st Division · Tokyo","inf|bn|A|1st Division battalion A · Jinzhou attack","inf|bn|B|1st Division battalion B · Jinzhou attack"]),
      G("Left flank",["inf|list|3|3rd Division · Nagoya"]),
      G("Artillery and naval support",["art|reg|4|4th Artillery Regiment","navy|list|G|Gunboats supporting the attack"],"art")
    ],"25–26 May 1904");
})();
