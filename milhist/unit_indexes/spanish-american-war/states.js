// State service records that differ from the standard twelve-company diagram.
window.states1898 = (() => {
  "use strict";
  const volunteer = ["Adjutant General · American Volunteer Forces in the War with Spain",
    "https://en.wikisource.org/wiki/American_Volunteer_Forces_in_the_War_with_Spain"];
  const ohio = ["Ohio in Four Wars · Cavalry and artillery, pp. 272–273",
    "https://ldsgenealogy.com/OH/books/Ohio-in-four-wars-a-military-history-part-15.htm"];
  const territorial = {
    AZ:[3,"Sharlot Hall Museum · Arizona companies at Whipple Barracks",
      "https://archives.sharlothallmuseum.org/articles/days-past-articles/1/new-life-for-an-old-fort-instead-of-closure-whipple-is-rejuvenated"],
    NM:[4,"The Raton Range · New Mexico battalion recruiting notices",
      "https://spanamwar.com/1stterritorialraton.htm"],
    OK:[5,"Oklahoma Historical Society · Oklahoma and Indian Territory companies",
      "https://www.okhistory.org/publications/enc/entry.php?entry=SP002"]
  };
  const make = (arm,label,letters)=>({arm,label,letters:[...letters],count:letters.length});
  const positions = n=>Array.from({length:n},(_,i)=>String(i+1));
  function register(roster) {
    // Keep distinct letters on the independent troop and battery markers.
    for (const state of Object.values(roster.states)) for (const row of state.units) {
      const id = /\b(?:Battery|Company|Troop) ([A-Z])\b/.exec(row[2]);
      if (id && /-co$/.test(row[5])) row[5]+="-"+id[1];
    }
    roster.note = "U.S. Army markers distinguish regulars (US) from federal volunteers (USV). Present-day state flags identify geographic origins. Named batteries also appear under their parent regiments. Count them only once.";
  }
  function plan(code,key,name) {
    const [arm,size] = key.split("-");
    const artillery = arm==="art";
    const horse = arm==="cav";
    const level = horse ? "Squadron" : "Battalion";
    const one = (letters,note,source,label="Battalion")=>({
      groups:[make(arm,label,letters)],note,sources:source ? [source] : []
    });
    if (name.includes("1st Territorial Volunteer Infantry")) {
      const [n,title,url] = territorial[code];
      return one(positions(n),"This card covers the companies raised in this territory for the 1st Territorial Infantry. Numbers show places in the list because local letters can repeat across territories.",[title,url]);
    }
    if (artillery) {
      if (code==="MA") return {groups:["GHAL","DCKB","MFEI"].map((ids,i)=>
        make(arm,["1st","2nd","3rd"][i]+" Battalion · Heavy artillery",ids)),
        note:"The battery letters follow the three battalions listed by Col. James A. Frye at mobilization.",
        sources:[["James A. Frye · First Massachusetts Heavy Artillery, pp. 37–39","https://www.gutenberg.org/files/51510/51510-h/51510-h.htm"]]};
      if (code==="OH") return one("ACGH","Ohio sent four light batteries from Cleveland, Zanesville, Newark and Columbus.",ohio,"Light artillery");
      if (code==="UT") return one("ABC","Batteries A and B went to the Philippines. Battery C mustered in July.","","Light artillery");
      if (code==="LA") return {groups:[make(arm,"State artillery","B")],note:"The state battalion furnished Battery B for federal service. Only that battery is illustrated.",sources:[]};
      if (code==="CA" || code==="ME") return one("ABCD","Four heavy batteries formed the battalion.",code==="CA" ?
        ["California State Military Museum · Heavy artillery batteries, p. 113","https://www.militarymuseum.org/The%20California%20National%20Guard%20in%20the%20Spanish-American%20War%20and%20the%20Philippine%20Insurrection.pdf#page=113"] : null,"Heavy artillery");
    }
    if (size==="bn") {
      if (code==="OH") return one("ABCD","Company D joined the 9th Ohio in July, bringing it to four companies.",
        ["National Park Service · Charles Young and the 9th Ohio Battalion","https://www.nps.gov/articles/000/young9thohiobattalion.htm"]);
      const sources = {
        NV:["Nevada State Library and Archives · Nevada’s infantry battalion","https://nsla.nv.gov/blogs/system/spanish-american-war-post"],
        WA:["Spanish American War Centennial · Washington Volunteer Infantry Battalion","https://spanamwar.com/1stWashinfbatt.htm"]
      };
      return one("ABCD","The battalion had four companies. Letters illustrate their positions.",sources[code]);
    }
    const ohioHorse = horse && code==="OH";
    const short = ohioHorse || name==="6th Virginia Volunteer Infantry";
    const groups = ["ABCD","EFGH","IKLM"].slice(0,short ? 2 : 3).map((ids,i)=>
      make(arm,["1st","2nd","3rd"][i]+" "+level,ids));
    return {groups,sources:[ohioHorse ? ohio : volunteer],
      note:ohioHorse ? "Ohio’s cavalry roster lists Troops A through H. The grouping into squadrons is illustrative." :
        "The diagram illustrates "+(short ? "two battalions" : horse ? "three squadrons" : "the usual three volunteer battalions")+
        " of four "+(horse ? "troops" : "companies")+". Letter assignments and strengths varied."};
  }
  return {register,plan};
})();
