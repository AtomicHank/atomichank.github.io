"use strict";
(()=>{
  const {R,G}=window.Century;
  R("slutsk",1920,"1","1st Slutsk Brigade","inf","brigade","Slutsk district",
    "The brigade fought under the banner of the Belarusian People’s Republic. Each regiment had three battalions. Accounts disagree on how many volunteers actually served.",
    [["Slavic Review · Slutsk in 1920, note 58","https://www.cambridge.org/core/journals/slavic-review/article/slutsk-in-1920-entangled-fighters-locals-and-conflicts/EB6014C4D578C56D63ADD6248121FD7B"]],[
      G("Regiments of the uprising",["inf|reg|1|1st Slutsk Regiment||3","inf|reg|2|2nd Hrozaŭski Regiment||3"])
    ],"November–December 1920");
  const vitebsk=["103rd Guards Airborne Division · Transfer to Belarus and reorganisation","https://en.wikipedia.org/wiki/103rd_Separate_Guards_Airborne_Brigade"];
  const mobile=["Mobile Forces of Belarus · Organisation in September 1995","https://ru.wikipedia.org/wiki/%D0%9C%D0%BE%D0%B1%D0%B8%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5_%D1%81%D0%B8%D0%BB%D1%8B_%D0%91%D0%B5%D0%BB%D0%B0%D1%80%D1%83%D1%81%D0%B8"];
  const context=["Library of Congress · Belarus and Moldova, country studies, ground forces","https://tile.loc.gov/storage-services/master/frd/frdcstdy/be/belarusmoldovaco00fedo_0/belarusmoldovaco00fedo_0.pdf#page=117"];
  R("republic",1992,103,"103rd Guards Airborne Division","airborne","division","Vitebsk",
    "The Belarusian Ministry of Defence took the division into national service on 20 May. Its regiments later supplied the core of the mobile forces.",
    [vitebsk,mobile,context],[
      G("Airborne regiments",["airborne|reg|317|317th Guards Airborne Regiment","airborne|reg|350|350th Guards Airborne Regiment","airborne|reg|357|357th Guards Airborne Regiment"]),
      G("Artillery",["art|reg|1179|1179th Artillery Regiment"],"art")
    ],"20 May 1992");
  R("republic",1995,"MF","Mobile Forces","airborne","command","Brest and Vitebsk regions",
    "The 38th Assault Landing Brigade and the former 103rd Division supplied three mobile brigades and a training battalion. The new units kept the numbers of their predecessors.",
    [mobile,vitebsk],[
      G("Mobile brigades",["airborne|list|38|38th Separate Guards Mobile Brigade|Brest","airborne|list|317|317th Separate Guards Mobile Brigade|Vitebsk","airborne|list|350|350th Separate Guards Mobile Brigade|Borovukha"]),
      G("Training",["airborne|bn|357|357th Separate Guards Mobile Training Battalion"])
    ],"September 1995");

  R("slutsk",1919,"1","Belarusian forces in Lithuanian service","inf","reg","Grodno",
    "The Belarusian infantry regiment and the command’s special battalion formed in parallel under Lithuanian authority. Estimates refer to two separate bodies of troops.",
    [["1st Belarusian Infantry Regiment · formation and strength in Grodno","https://en.wikipedia.org/wiki/1st_Belarusian_Regiment"]],[
      G("1st Belarusian Infantry Regiment",[
        {kind:"inf",level:"co",short:"1",title:"Estimated regimental strength",note:"About 800 men",roll:[["All ranks",800,"rifle",5]]}
      ],"inf"),
      G("Grodno military command",[
        {kind:"inf",level:"co",short:"S",title:"Special Battalion",note:"About 350 men",roll:[["All ranks",350,"rifle",5]]}
      ],"inf")
    ],"Early 1919");
})();
