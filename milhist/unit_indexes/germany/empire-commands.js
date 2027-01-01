"use strict";
// Selected field assignments. Keep the date of a higher command independent
// of the annual lists of regiments in the AEF division histories.
(() => {
  const naf="https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/";
  function command(year,battle,date,source,army,groups){
    for(const [corps,list] of Object.entries(groups)){
      for(const id of list.split(" ")){
        const d=EmpireWar.find(v=>v.year===year&&v.id===id);
        if(!d)throw Error("Missing formation for "+battle+" · "+id);
        d.command={army,corps,battle,date,source:["George Nafziger · "+battle+", "+date,naf+source+".pdf"]};
      }
    }
  }
  command(1915,"Carpathians","March 1915","915GCAA","",{"Corps Bothmer":"1id 3gd"});
  command(1915,"Argonne","June 1915","915GFAA","",{"XVI Corps":"34id 33id 27id"});
  command(1916,"Verdun","March–September 1916","916GCAF","Fifth Army",{
    "VI Reserve Corps":"11bav 192id 11res 12res 22res",
    "XXII Reserve Corps":"43res 44res 56id 4id",
    "XXIV Reserve Corps":"54id 38id",
    "X Reserve Corps":"19res 113id 58id",
    "I Bavarian Corps":"1bav 2bav",
    "VII Reserve Corps":"13res 14res"
  });
  command(1917,"Cambrai","November–December 1917","917GKAA","Second Army",{
    "XIV Reserve Corps · Arras":"111id 240id 20id",
    "XIII Corps · Caudry":"20lw 54id 9res 183id",
    "Reinforcements":"107id 214id 30id 119id 3gd 21res 221id 28id 34id 220id 5gd 208id 49res"
  });
  const michael=(army,groups)=>command(1918,"Operation Michael","21 March 1918","918GCAA",army,groups);
  michael("Seventeenth Army",{
    "XVIII Corps":"111id 221id 234id 2gres 6bav 239id",
    "VI Reserve Corps":"17id 195id 1gres 5bav 24id",
    "XIV Reserve Corps":"3gd 20id 39id",
    "XI Corps":"24res 53res 119id 4id"
  });
  michael("Second Army",{
    "XXXIX Reserve Corps":"16res 21res",
    "XIII Corps":"27id 107id 183id 54res 3mar",
    "XXIII Reserve Corps":"18id 50res 79res 9res 13id 199id",
    "XIV Corps":"4gd 25id 1id 228id",
    "LI Corps":"208id 19id gers"
  });
  michael("Eighteenth Army",{
    "III Corps":"28id 88id 113id 5id 6id 206id 23id",
    "IX Corps":"45res 50id 5gd 231id 1gd",
    "XVII Corps · Group Webern":"1bav 36id 238id 9id 10id 7res 10res",
    "IV Reserve Corps":"34id 37id 103id 33id",
    "Group Gayl":"13lw 47res 223id 211id"
  });
})();
