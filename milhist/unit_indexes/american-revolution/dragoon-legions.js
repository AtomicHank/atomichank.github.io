// Continental partisan corps, independent horse and mounted provosts.
(() => {
  "use strict";
  const wright = "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=";
  const journal = "https://tile.loc.gov/storage-services/service/ll/llscd/";
  const sources = [
    ["Wright, The Continental Army, partisan corps and independent troops, pp. 348–350", wright + 368],
    ["Wright, The Continental Army, Marechaussee Corps, p. 331", wright + 351],
    ["Wright, formation of the independent corps, pp. 133–134", wright + 154],
    ["Wright, partisan corps establishment, chart 14", wright + 181],
    ["Continental Congress, light dragoon establishment, 14 March 1777", journal + "lljc007/lljc007.pdf#page=177"],
    ["Continental Congress, authorization for Pulaski’s corps, 28 March 1778", journal + "lljc010/lljc010.pdf#page=291"],
    ["Continental Congress, expansion of Lee’s corps, 14 February 1780", journal + "lljc016/lljc016.pdf#page=172"],
    ["Continental Congress, union of Pulaski’s and Armand’s corps, 23 February 1780", journal + "lljc016/lljc016.pdf#page=195"],
    ["Nafziger, Battle of Camden, 16 August 1780", "us-orders.html?order=16-august-1780-battle-of-camden"],
    ["U.S. Army Center of Military History, Military Police, the first mounted provosts",
      "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/M%20Pdf/cmhPub_60-9-1.pdf?ver=L4ig3OF_uZv503ubdd5hoA%3D%3D#page=19"],
    ["William T. Sherman, Calendar and Record of the Revolutionary War in the South, Lee’s Legion",
      "https://battleofcamdensc.org/sherman9.pdf#page=71"],
    ["Casimir Pulaski Museum, York roster of 19 March 1779, after F. C. Kajencki, p. 18",
      "https://archiwum.muzeumpulaski.pl/materia3dokonkursu2014.pdf#page=18"]
  ];
  const lee = "Lee’s Legion", pulaski = "Pulaski’s Legion", armand = "Armand’s Legion";
  const bedkin = "Bedkin’s Independent Troop of Light Horse", provost = "Marechaussee Corps";
  const units = [
    [1778,1778,lee,"Continental Army","Lee’s Corps of Partisan Light Dragoons · three mounted troops by May.","cav-unit",0],
    [1779,1779,lee,"Continental Army","Three mounted troops and McLane’s infantry company from July.","mixed-unit",0],
    [1780,1780,lee,"Continental Army","Lee’s Legionary Corps · three mounted and three dismounted troops from February.","mixed-unit",0],
    [1781,1783,lee,"Continental Army","2nd Partisan Corps · three mounted and three dismounted troops.","mixed-unit",0],
    [1778,1778,pulaski,"Continental Army","One lancer troop, two dragoon troops, one rifle company and two light infantry companies.","mixed-unit",0],
    [1779,1779,pulaski,"Continental Army","York, 19 March · three mounted troops and five foot companies, including Bedkin’s troop.","mixed-unit",11],
    [1780,1780,pulaski,"Continental Army","The survivors joined Armand’s corps in February. The cards show the original organization for reference.","mixed-unit",0],
    [1780,1780,armand,"Continental Army","Five companies formed from Armand’s chasseurs and the remnants of Pulaski’s Legion.","mixed-unit",0],
    [1781,1783,armand,"Continental Army","1st Partisan Corps · three mounted and three dismounted troops.","mixed-unit",0],
    [1778,1780,bedkin,"Continental Army","Independent troop of light horse detached from Ottendorf’s Corps.","cav-co",0],
    [1778,1783,provost,"Continental Army","Mounted provost company attached to the Main Army.","cav-co",1]
  ];

  const dragoon = {Captain:1, Lieutenant:1, Cornet:1, "Quartermaster sergeant":1, "Orderly sergeant":1,
    Corporals:4, Trumpeter:1, Farrier:1, Armorer:1, Privates:32};
  const foot = {Captain:1, "First lieutenant":1, "Second lieutenant":1, Cornet:1, Sergeants:2,
    "Quartermaster sergeant":1, Corporals:5, Trumpeter:1, Privates:50};
  const horse = {...foot, Farrier:1};
  const mounted = (title, roles, extra) => ({title, arm:"cav", roles, ...extra});
  const dismounted = (title, roles, extra) => ({title, arm:"inf", dismounted:true, roles, ...extra});
  const ordinals = ["1st","2nd","3rd"];

  function partisan(unit, year, isLee) {
    const corps = isLee ? "2nd Partisan Corps" : "1st Partisan Corps";
    unit.staff = [["Corps",corps],["Founding commander",isLee ? "Henry Lee" : "Charles Armand Tuffin"],
      ["Field officers","Colonel, lieutenant colonel and major"],["Staff","Surgeon, surgeon’s mate, saddler and trumpet major"],
      ["Additional duties of company officers","Riding master, paymaster, adjutant and quartermaster"]];
    unit.note = isLee ? "Lee’s Legionary Corps became the 2nd Partisan Corps on 1 January 1781. The Army disbanded it at Winchester, Virginia, on 15 November 1783." :
      "Armand’s Legion absorbed Bedkin’s troop on 1 January 1781 and became the 1st Partisan Corps. It disbanded at York, Pennsylvania, on 25 November 1783.";
    unit.countLabel = "3 mounted troops · 3 dismounted troops";
    unit.roles = horse;
    unit.companyTitle = "Mounted troop · 64 personnel";
    unit.companyNote = "Each dismounted troop had 63 positions. Only the mounted troops included a farrier.";
    unit.notes = "The diagrams follow the 1781 establishment. Numbers distinguish the troops within each arm. Campaign strengths varied.";
    unit.companies = [
      ...ordinals.map((n,i) => mounted(n + " Mounted Troop", horse, {number:String(i+1)})),
      ...ordinals.map((n,i) => dismounted(n + " Dismounted Troop", foot, {number:String(i+1)}))
    ];
    unit.sources.push(sources[3]);
    if (isLee && year === 1781) {
      const officers = ["Joseph Eggleston","Ferdinand O’Neal","James Armstrong","Patrick Carnes","Michael Rudolph","George Handy"];
      unit.companies.forEach((c,i) => { c.captain = officers[i]; });
      unit.sources.push(sources[10]);
    }
  }

  function earlyLee(unit, year) {
    unit.staff = [["Commander","Henry Lee"],["Formation",year === 1780 ? "Lee’s Legionary Corps" : "Lee’s Corps of Partisan Light Dragoons"]];
    unit.note = "Lee’s troop left the 1st Continental Light Dragoons on 7 April 1778 and expanded to two troops. A third followed on 28 May.";
    unit.countLabel = "3 mounted troops";
    unit.roles = dragoon;
    unit.companyTitle = "Mounted troop · 44 personnel";
    unit.companyNote = "Lee’s original mounted troops followed the 1777 light dragoon establishment.";
    unit.notes = "Numbers distinguish the troops in the diagram. The establishment gives authorized positions. Field strength varied.";
    unit.companies = ordinals.map(n => mounted(n + " Troop", dragoon));
    unit.sources.push(sources[2], sources[4]);
    if (year === 1779) {
      unit.countLabel += " · 1 infantry company";
      unit.companies.push(dismounted("4th Troop", {Captain:1}, {captain:"Allen McLane", partialRoles:true, note:"Delaware infantry"}));
      unit.note += " Captain Allen McLane’s Delaware infantry company joined as the 4th Troop on 13 July 1779.";
    } else if (year === 1780) {
      unit.countLabel += " · 3 dismounted troops";
      unit.companies.push(...ordinals.map((n,i) => dismounted(n + " Dismounted Troop", {}, {number:String(i+1),partialRoles:true})));
      unit.note += " On 14 February 1780 Congress added 70 privates to the infantry and authorized three dismounted troops. The corps joined the Southern Department on 31 October.";
      unit.sources.push(sources[6]);
    }
    if (year > 1778) unit.companyNote += " The sources give no complete breakdown of the foot companies by rank.";
  }

  function yorkRoster(unit) {
    unit.staff = [["Brigadier general","Casimir Pulaski"],["Commandant","Col. Michael Kovats"],
      ["Infantry commander","Lt. Col. Charles Bedaux"],["Brigade major","Maj. Peter Vernier"],
      ["Paymaster","Capt. Joseph Baldesqui (absent)"],["Quartermaster","Capt. Samuel Sullivan"],
      ["Surgeons","Felix Tixier and Nicholas de Bellville (absent)"],["Surgeon’s mates","Frederick Sander and Frederick Sunn"],
      ["Riding master","Godfried Leopold"]];
    unit.roles = {Lancers:42, Dragoons:97, Infantry:186};
    unit.countLabel = "3 mounted troops · 5 infantry companies";
    unit.companyTitle = "York · 325 men in the eight units";
    unit.companyNote = "The figures sum the eight strengths recorded on 19 March 1779. The roster lists the commanders and staff separately.";
    unit.note = "The legion assembled at York, Pennsylvania, before its march south. Its roster included Bedkin’s independent troop as the 3rd Troop.";
    unit.notes = "Bedkin’s separate entry covers the same 49 dragoons. Lieutenant Seydelin commanded the supernumeraries during Captain Baldesqui’s absence.";
    unit.caption = "York · 19 March";
    unit.companies = [
      mounted("1st Lancers", {Lancers:42}, {captain:"Jan Zielinski"}),
      mounted("2nd Troop", {Dragoons:48}, {captain:"Paul Bentalou"}),
      mounted("3rd Troop", {Dragoons:49}, {captain:"Henry Bedkin"}),
      dismounted("1st Grenadier Company", {Soldiers:40}, {number:"1",captain:"Maria de Ségond"}),
      dismounted("2nd Company", {Soldiers:38}, {number:"2",captain:"Jerome de Bellcour"}),
      dismounted("3rd Company", {Soldiers:36}, {number:"3",captain:"Frederick Paschke"}),
      dismounted("4th Chasseur Company", {Soldiers:47}, {number:"4",captain:"Alexander O’Neill"}),
      dismounted("Supernumerary Company", {Soldiers:25}, {number:"",officers:[["Lt.","John Seydelin"]]})
    ];
    unit.sources.push(sources[0]);
  }

  function make(year, row) {
    const name = row[2];
    const unit = {summary:row[4], sources:[sources[row[6]]], staff:[], notes:""};
    if (name === provost) {
      unit.staff = [["Captain","Bartholomew von Heer"],["Assignment","Main Army"]];
      unit.roles = {Captain:1, Lieutenants:4, Clerk:1, "Quartermaster sergeant":1, Trumpeters:2,
        Sergeants:2, Corporals:5, Provosts:43, Executioners:4};
      unit.companies = [mounted("Mounted Provost Company",unit.roles,{captain:"Bartholomew von Heer",number:""})];
      unit.countLabel = "1 mounted company";
      unit.companyTitle = "Provost company · 63 personnel";
      unit.companyNote = "Congress authorized this mounted company for camp patrols, prisoner custody and rear guard duties.";
      unit.note = "Organized at Valley Forge on 1 June 1778, the corps served until 4 November 1783, when it disbanded at Rock Hill, New Jersey.";
      unit.sources.push(sources[9]);
    } else if (name === bedkin) {
      unit.staff = [["Captain","Henry Bedkin"],["Assignment",year === 1778 ? "Middle Department" : "Main Army from 3 June 1779"]];
      unit.roles = year === 1779 ? {Dragoons:49} : {Captain:1};
      unit.partialRoles = year !== 1779;
      unit.companies = [mounted("Independent Troop",unit.roles,{captain:"Henry Bedkin",number:""})];
      unit.countLabel = "1 troop";
      unit.companyTitle = "Recorded troop command";
      unit.companyNote = "The lineage identifies the captain and one troop. Its full strength is unknown.";
      unit.note = "The troop became independent in April 1778. It joined Armand’s 1st Partisan Corps on 1 January 1781.";
      if (year === 1779) {
        unit.caption = "York · 19 March";
        unit.companyTitle = "York · 49 dragoons";
        unit.companyNote = "The 19 March roster includes these men as the 3rd Troop of Pulaski’s Legion. Count them only once.";
        unit.sources.push(sources[11]);
      }
    } else if (name === pulaski && year === 1779) {
      yorkRoster(unit);
    } else if (name === pulaski) {
      unit.staff = [["Founding commander","Casimir Pulaski"],["Organized","Baltimore, Maryland"]];
      unit.roles = {"Mounted men":68, Infantry:200};
      unit.countLabel = "3 mounted troops · 3 infantry companies";
      unit.companyTitle = "Original authorization · 268 men";
      unit.companyNote = "Congress gave totals by arm on 28 March 1778. The diagrams divide the 68 mounted and 200 foot positions as evenly as possible. Individual strengths are unknown.";
      unit.notes = "The six cards identify the elements organized in Baltimore. Numbers distinguish units of the same type.";
      unit.companies = [
        mounted("Lancer Troop", {}, {number:"",diagramStrength:22}),
        mounted("1st Dragoon Troop", {}, {number:"1",diagramStrength:23}),
        mounted("2nd Dragoon Troop", {}, {number:"2",diagramStrength:23}),
        dismounted("Rifle Company", {}, {number:"",diagramStrength:66}),
        dismounted("1st Light Infantry Company", {}, {number:"1",diagramStrength:67}),
        dismounted("2nd Light Infantry Company", {}, {number:"2",diagramStrength:67})
      ];
      unit.note = "Pulaski organized the legion in 1778 with recruits from Maryland and Pennsylvania. It transferred south in February 1779. After Pulaski’s death from wounds at Savannah, Congress united the survivors with Armand’s corps on 23 February 1780.";
      unit.sources.push(sources[5],sources[7]);
    } else if (name === armand && year === 1780) {
      unit.staff = [["Colonel","Charles Armand Tuffin"],["Assignment","Southern Department"]];
      unit.countLabel = "5 companies · 2 arms at Camden";
      unit.roles = {"Mounted men":60,"Men on foot":60};
      unit.companyTitle = "Camden · 120 men";
      unit.companyNote = "Nafziger gives strengths by arm at Camden on 16 August 1780. The return gives no figures for individual companies.";
      unit.note = "On 23 February 1780 Congress combined Armand’s chasseurs with the survivors of Pulaski’s Legion.";
      unit.notes = "The Army lists five companies. The two cards group them by arm because the sources do not identify the distribution of companies.";
      unit.companies = [mounted("Mounted contingent", {"Mounted men":60}, {number:"",contingent:true,caption:"Camden · 16 August"}),
        dismounted("Infantry contingent", {"Men on foot":60}, {number:"",contingent:true,caption:"Camden · 16 August"})];
      unit.sources.push(sources[7], sources[8]);
    } else if (name === lee && year < 1781) {
      earlyLee(unit, year);
    } else if (name === lee || name === armand) {
      partisan(unit, year, name === lee);
    } else return;
    unit.count = unit.companies.length;
    return unit;
  }
  window.dragoonLegions = {sources, units, make};
})();
