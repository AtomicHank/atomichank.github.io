"use strict";
(()=>{
  const types={battleship:"Battleship",capital:"Battleship",carrier:"Aircraft carrier",cruiser:"Cruiser",destroyer:"Destroyer",auxiliary:"Seaplane tender",sub:"Submarine"};
  function squadron(title,kind,names,note=types[kind]){
    return {title,units:names.split(" ").map(name=>({title:name,level:"ship",kind,note}))};
  }
  const carriers=(n,names)=>squadron(n+" Carrier Division","carrier",names);
  const escorts=(n,names)=>squadron(n+" Destroyer Division","destroyer",names);
  const nav=(name,file)=>["NavWeaps · "+name+" order of battle","https://www.navweaps.com/index_oob/OOB_WWII_Pacific/OOB_WWII_"+file+".php"];
  const combined=(title,file)=>["Combined Fleet · "+title,"https://www.combinedfleet.com/"+file];
  const airHistory=combined("Japanese carrier operations in China","kojinshavolume6.pdf");
  const missions=[
    [1922,"treaty","Capital ships retained","Washington Naval Treaty","6 February 1922","10",
      "The treaty allowed Japan to keep these ten capital ships. The classes show the fleet after the disposal of older ships and the cancellation of new construction.",[
        squadron("Nagato class","battleship","Mutsu Nagato"),
        squadron("Ise class","battleship","Hyūga Ise"),
        squadron("Fusō class","battleship","Yamashiro Fusō"),
        squadron("Kongō class","battleship","Kirishima Haruna Hiei Kongō","Battlecruiser")
      ],[["Five-Power Treaty · Chapter II, Part 1, Japan’s retained ships","https://wwws.loc.gov/law/help/us-treaties/bevans/m-ust000002-0351.pdf#page=9"]]],
    [1932,"shanghai-sea","Shanghai · Carrier operations","East China Sea","February 1932","1",
      "The 1st Carrier Division supported Japanese troops at Shanghai. Compare the two carriers here with the force that returned in 1937.",
      [carriers("1st","Kaga Hōshō")],[airHistory,combined("Hōshō service record","Hosho.htm")]],
    [1937,"shanghai-sea","Shanghai · Carrier operations","East China Sea","August 1937","3",
      "The Third Fleet brought together two carrier divisions to support the campaign around Shanghai and inland.",
      [carriers("1st","Ryūjō Hōshō"),carriers("2nd","Kaga")],[airHistory,combined("Ryūjō service record","ryujo.htm")]],
    [1938,"amoy","Fifth Fleet · Amoy","Xiamen, Fujian","10–12 May 1938","5",
      "Vice Admiral Shiozawa Kōichi commanded the landing operation. These groups show the cruiser and aviation elements offshore.",[
        squadron("9th Cruiser Division","cruiser","Myōkō Tama"),squadron("10th Cruiser Division","cruiser","Tenryū Tatsuta"),
        carriers("1st","Kaga"),squadron("Seaplane support","auxiliary","Kamoi")
      ],[["U.S. Naval Institute · Capture of Amoy by a naval landing force","https://www.usni.org/magazines/proceedings/1939/june/capture-amoy-china-japanese-naval-landing-force"],
        ["Amoy operation · ships and landing parties","https://en.wikipedia.org/wiki/Amoy_Operation_order_of_battle"]]],
    [1939,"hainan","Fifth Fleet · Hainan","South China Sea","February 1939","5",
      "The landing force crossed to northern Hainan under cruiser and destroyer escort. Akagi and Chiyoda provided air cover. The transports below carried the landing troops.",[
        squadron("Covering cruisers","cruiser","Myōkō Nagara Natori"),
        squadron("Carrier support","carrier","Akagi"),squadron("Seaplane support","auxiliary","Chiyoda"),
        squadron("Landing convoy","auxiliary","Mankō-maru Kagu-maru Katsuragi-maru Kinugasa-maru Kōtoku-maru","Transport")
      ],[combined("Manko Maru · Hainan operation","Manko_t.htm")]],
    [1941,"hawaii","Pearl Harbor · Carrier Strike Force","North Pacific","7 December 1941","1",
      "Vice Admiral Nagumo Chūichi led six carriers to the launch point north of Oahu. The roster shows the carrier divisions and their surface escort.",[
        carriers("1st","Akagi Kaga"),carriers("2nd","Sōryū Hiryū"),carriers("5th","Shōkaku Zuikaku"),
        squadron("3rd Battleship Division · Detachment","capital","Hiei Kirishima"),
        squadron("8th Cruiser Division","cruiser","Tone Chikuma"),
        squadron("1st Destroyer Squadron · Leader","cruiser","Abukuma","Light cruiser"),
        escorts("17th","Urakaze Isokaze Tanikaze Hamakaze"),escorts("18th","Kagerō Shiranui Arare Kasumi"),
        squadron("Attached destroyer","destroyer","Akigumo")
      ],[nav("Pearl Harbor","Pearl_Harbor"),combined("Sōryū service record","soryu.htm")]],
    [1942,"midway","Midway · First Carrier Striking Force","Central Pacific","4 June 1942","1",
      "Nagumo’s striking force lost all four fleet carriers at Midway. The battleships and cruisers below accompanied the carriers. The invasion transports and main battle fleet operated separately.",[
        carriers("1st","Akagi Kaga"),carriers("2nd","Sōryū Hiryū"),
        squadron("3rd Battleship Division · Detachment","capital","Haruna Kirishima"),
        squadron("8th Cruiser Division","cruiser","Tone Chikuma"),squadron("10th Destroyer Squadron · Leader","cruiser","Nagara","Light cruiser"),
        escorts("4th","Nowaki Arashi Hagikaze Maikaze"),escorts("10th","Kazagumo Yūgumo Makigumo"),escorts("17th","Urakaze Isokaze Tanikaze Hamakaze")
      ],[nav("Midway","Midway"),combined("Battle of Midway","battles/Battle_of_Midway")]],
    [1943,"augusta","Empress Augusta Bay","Bougainville","2 November 1943","5",
      "Rear Admiral Ōmori Sentarō led the Japanese cruiser and destroyer force against the Allied landings. Sendai and Hatsukaze were lost in the night action.",[
        squadron("5th Cruiser Division","cruiser","Myōkō Haguro","Heavy cruiser"),
        squadron("3rd Destroyer Squadron · Leader","cruiser","Sendai","Light cruiser"),escorts("27th","Shigure Samidare Shiratsuyu"),
        squadron("2nd Destroyer Squadron · Detachment","destroyer","Naganami"),
        squadron("10th Destroyer Squadron · Leader","cruiser","Agano","Light cruiser"),
        squadron("10th Destroyer Squadron · Destroyers","destroyer","Hatsukaze Wakatsuki")
      ],[nav("Empress Augusta Bay","Augusta-Bay")]],
    [1944,"philippine-sea","Philippine Sea · Mobile Fleet","Mariana Islands","19–20 June 1944","1",
      "Vice Admiral Ozawa Jisaburō deployed nine carriers in three groups. This view isolates their flight decks. Taihō, Shōkaku and Hiyō sank during the battle.",[
        carriers("1st","Taihō Shōkaku Zuikaku"),carriers("2nd","Jun’yō Hiyō Ryūhō"),carriers("3rd","Chitose Chiyoda Zuihō")
      ],[nav("Philippine Sea","Phillipine_Sea")]],
    [1945,"ten-go","Operation Ten-Gō","East China Sea","6–7 April 1945","2",
      "Yamato sailed toward Okinawa with the light cruiser Yahagi and eight destroyers. The formation below shows the surface force at departure.",[
        squadron("Second Fleet · Flagship","capital","Yamato"),
        squadron("2nd Destroyer Squadron · Leader","cruiser","Yahagi","Light cruiser"),
        squadron("Destroyer screen","destroyer","Fuyutsuki Suzutsuki Hamakaze Isokaze Yukikaze Asashimo Kasumi Hatsushimo")
      ],[["U.S. Strategic Bombing Survey · Special Attack Force, interview and chronology","https://www.ibiblio.org/hyperwar/AAF/USSBS/IJO/IJO-32.html"],
        ["Naval History and Heritage Command · H-Gram 044","https://www.history.navy.mil/content/history/nhhc/about-us/leadership/director/directors-corner/h-grams/h-gram-044.html"]]]
  ];
  window.JPFleets=year=>missions.filter(m=>m[0]===year).map(([,id,title,station,date,number,note,groups,sources])=>({
    kind:"navy",level:"fleet",id,title,station,date,number,notes:[note],groups,sources
  }));
})();
