// Companies were administrative units. Field batteries could draw crews from several companies.
(() => {
  "use strict";
  const army = "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=";
  const book = "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/revwar/contarmy/";
  const sources = [
    ["Robert K. Wright Jr., The Continental Army · Gridley and Knox, p. 335", army + 355],
    ["Wright · Harrison’s regiment and the Maryland companies, pp. 335–336", army + 355],
    ["Wright · Lamb’s regiment and its New York companies, pp. 337–338", army + 357],
    ["Wright · Crane’s regiment and Stevens’ battalion, pp. 338–339", army + 358],
    ["Wright · Proctor’s regiment and the independent Pennsylvania company, pp. 339–341", army + 359],
    ["Wright · North Carolina and Georgia companies, pp. 341–342", army + 361],
    ["Wright · Chart 1, Massachusetts artillery, 1775", book + "ca-chart01.jpg"],
    ["Wright · Chart 4, Continental artillery, 1776", book + "ca-chart04.jpg"],
    ["Wright · The artillery of 1777, pp. 102–104, including note 25 on Virginia", book + "ca-05.htm"],
    ["Wright · Changes to the artillery companies in 1778", book + "ca-06.htm"],
    ["Wright · Chart 12, artillery regiment, 1781", book + "ca-cht12.jpg"],
    ["Wright · New England artillery organization, including Rhode Island", book + "ca-01.htm"],
    ["Francis S. Drake, Life and Correspondence of Henry Knox · 16 March 1776 roster, pp. 130–131",
      "https://upload.wikimedia.org/wikipedia/commons/8/8e/Life_and_correspondence_of_Henry_Knox_-_major-general_in_the_American_Revolutionary_Army_%28IA_lifecorrespond00drakrich%29.pdf#page=138"],
    ["Nafziger · Bunker Hill, 17 June 1775", "us-orders.html?order=17-june-1775-battle-of-bunker-hill"],
    ["Nafziger · American Army, March 1776", "us-orders.html?order=march-1776-american-army-of-the-united-colonies"],
    ["Wright · The separate artillery companies in the north", book + "ca-03.htm"],
    ["Wright · Expansion in the South, Virginia artillery", book + "ca-04.htm"],
    ["Valley Forge Park Alliance · Artillery field officers and company commanders, 1777–78",
      "https://valleyforgemusterroll.org/category/regiment/page/10/"],
    ["Pennsylvania Archives · Artillery officers and dates of service, pp. 972–974",
      "https://wolfensberger.org/pages/library/books/Pennsylvania/pennsylvaniaarch24penn.pdf#page=982"],
    ["Nafziger · White Plains, 1 August 1778", "us-orders.html?order=1-august-1778-white-plains"],
    ["J. D. Lewis, The American Revolution in North Carolina · Artillery captains",
      "https://www.carolana.com/NC/Revolution/nc_artillery.html"],
    ["Archives of Maryland, vol. 18 · William Brown’s November 1778 muster, pp. 575–576",
      "https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000018/html/am18--575.html"],
    ["Maryland Convention · Three artillery companies, 23 October 1776",
      "https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000018/html/am18--571.html"],
    ["University of Georgia · Savannah and Sunbury garrisons, resolution of 5 July 1776",
      "https://archaeology.uga.edu/sites/default/files/2021-12/uga_lab_series_87.pdf#page=137"],
    ["Wright · New York artillery organization in 1775", book + "ca-02.htm"],
    ["Jac Weller, Guns of Destiny · Batteries at Trenton", "https://www.reenactor.ru/ARH/PDF/Weller_01.pdf"],
    ["Nafziger · Trenton, 26 December 1776", "us-orders.html?order=26-december-1776-battle-of-trenton"],
    ["Journals of the Continental Congress · Georgia artillery consolidation, February 1778",
      "https://tile.loc.gov/storage-services/service/ll/llscd/lljc010/lljc010.pdf#page=160"],
    ["Chatham Artillery · Thomas Lee and the Savannah provincial company", "https://www.chathamartillerycorporation.com/about-us.html"],
    ["North Carolina Provincial Congress · Wilmington company establishment, 9 May 1776",
      "https://www.carolana.com/NC/Revolution/Journal_of_the_Fourth_Provincial_Congress_of_North_Carolina_April_May_1776.pdf#page=52"]
  ];
  const ordinals = ["1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th","11th","12th"];
  const units = [];
  function add(from, to, title, summary, marker, reference) {
    units.push([from, to, title, "Continental Army", summary, marker, reference]);
  }
  add(1775,1776,"Continental Artillery Regiment",
    "Gridley’s and Knox’s regiment · The Main Army’s artillery at Boston and in the New York campaign.", "art-reg",0);
  const commanders = ["", "Charles Harrison", "John Lamb", "John Crane", "Thomas Proctor"];
  const origins = [
    "",
    "Two Virginia companies formed the nucleus of the regiment at Williamsburg. Congress authorized its expansion on 26 November 1776.",
    "Six New York, four Connecticut and two Pennsylvania companies served with the Main Army and in the Hudson Highlands.",
    "Crane recruited in New England. Three of his twelve companies served separately under Ebenezer Stevens in the north.",
    "Pennsylvania transferred Thomas Proctor’s artillery regiment to the Continental Army on 10 June 1777."
  ];
  for (let n = 1; n <= 4; n++) {
    const name = commanders[n].split(" ")[1] + "’s Continental Artillery Regiment";
    add(n === 1 ? 1776 : 1777,1778,name,origins[n],"art-reg-" + n,n);
    add(1779,1783,ordinals[n - 1] + " Continental Artillery Regiment",
      name + " received its number on 10 August 1779.", "art-reg-" + n,n);
  }
  add(1777,1778,"Stevens’ Provisional Artillery Battalion",
    "Three companies from Crane’s regiment and a company of artificers served under Ebenezer Stevens.", "art-bn",3);

  // Keep the title as a stable lookup key. The combined index remaps the source numbers.
  const independent = new Map();
  function separate(from, to, title, summary, reference, options) {
    add(from,to,title,summary,"art-co",reference);
    independent.set(title,options);
  }
  separate(1775,1775,"Rhode Island Train of Artillery",
    "Rhode Island raised the company at Providence. It joined the Main Army on 14 June 1775.",0,{
      captain:"John Crane", refs:[11], guns:4, gunNote:"Four fieldpieces in the May 1775 plan",
      note:"On 1 January 1776 the train became two companies under Ebenezer Stevens and Jotham Drury in Knox’s regiment.",
      roles:{Captain:1,"Captain-lieutenant":1,Lieutenants:3,Conductor:1,Sergeants:2,Bombardiers:2,
        Gunners:4,Corporals:4,Drummers:2,Fifers:2,Privates:75},
      companyNote:"The chart follows Rhode Island’s original plan. The two senior posts later carried the ranks of major and captain."
    });
  separate(1775,1775,"Lamb’s Artillery Company",
    "Congress authorized John Lamb’s New York artillery company on 30 June 1775. It served in the invasion of Canada.",2,{
      captain:"John Lamb", refs:[6,24], plan:1775,
      companyNote:"Wright describes the New York company as following the artillery organization at Boston. This chart uses that establishment.",
      note:"Part of the company fell into British hands at Quebec on 31 December. Isaiah Wool took command of the survivors."
    });
  separate(1776,1776,"Wool’s Artillery Detachment",
    "The survivors of Lamb’s New York company served in Canada and then with the Northern Department.",2,{
      officers:[["Capt. Lt.","Isaiah Wool"]], refs:[14,15], roles:{"Men reported":31}, partial:true,
      companyNote:"The March 1776 field return lists 31 under Lamb’s name. It gives no breakdown by rank.",
      note:"On 1 January 1777 this detachment became Andrew Moodie’s company in Lamb’s regiment."
    });
  separate(1775,1776,"Bauman’s Continental Artillery Company",
    "Congress authorized this New York company on 28 October 1775 for the defenses of the Hudson Highlands.",2,{
      captain:"Sebastian Bauman", refs:[7], plan:"highlands",
      companyNote:"Wright reconstructs this detached company with 60 matrosses, compared with 32 in Knox’s regiment.",
      note:"Recruiting continued through May 1776. Bauman’s company transferred to the Main Army in April and became part of Lamb’s regiment on 1 January 1777."
    });
  separate(1776,1776,"Virginia Continental Artillery Company",
    "The Virginia company entered Continental service on 19 March 1776 and served in the Southern Department.",1,{
      refs:[16], roles:{Captain:1,Lieutenants:3,Sergeant:1,Bombardiers:4,Gunners:8,Matrosses:48},
      companyNote:"The chart follows the Virginia Convention’s company establishment.",
      note:"This company joined Harrison’s regiment on 27 November 1776. The Virginia State Artillery Company had joined the day before."
    });
  separate(1776,1776,"Romans’ Continental Artillery Company",
    "Bernard Romans recruited this Pennsylvania company at Philadelphia for service in Canada.",4,{
      captain:"Bernard Romans", officers:[["Capt. Lt.","Gibbs Jones"]], refs:[15],
      note:"Jones led the company north. It transferred to the Northern Department on 2 July and became Jones’ company on 1 January 1777."
    });
  separate(1777,1779,"Jones’ Continental Artillery Company",
    "Formerly Romans’ company, the Pennsylvania artillerymen served with the Main Army from 1 January 1777.",4,{
      captain:"Gibbs Jones", note:"The company transferred to the Hudson Highlands on 22 November 1778. It remained independent until January 1781."
    });
  separate(1780,1780,"Freeman’s Continental Artillery Company",
    "Gibbs Jones’ independent Pennsylvania company took Jeremiah Freeman’s name on 16 April 1780.",4,{
      captain:"Jeremiah Freeman", note:"On 1 January 1781 this company merged with Jonas Simonds’ company of the 2nd to form one company in the 4th."
    });
  for (let i = 0; i < 3; i++) {
    separate(1777,1780,ordinals[i] + " Maryland Continental Artillery Company",
      "Raised at " + (i ? "Annapolis" : "Baltimore") + ". Congress adopted the three Maryland artillery companies on 22 November 1777.",1,{
        refs:[22,21], caption:"Maryland plan · October 1776",
        roles:{Captain:1,"Captain-lieutenant":1,Lieutenants:2,Sergeants:4,Corporals:4,Drummer:1,Fifer:1,Privates:92},
        heading:"Original Maryland establishment",
        companyNote:"The chart shows Maryland’s 23 October 1776 authorization for these three companies. Actual Continental musters differed, as William Brown’s November 1778 roll illustrates.",
        note:i ? "On 9 May 1780 the 2nd and 3rd Maryland companies combined as the 12th Company of the 1st Continental Artillery Regiment." :
          "On 9 May 1780 this became the 11th Company of the 1st Continental Artillery Regiment."
      });
    const ga = [
      "Organized at Savannah in the fall of 1776. The 1st absorbed the 3rd company on 19 February 1778.",
      "Organized at Sunbury in the fall of 1776 for service in the Southern Department.",
      "The Georgia Provincial Artillery Company at Savannah entered Continental service on 6 February 1777."
    ];
    separate(i === 2 ? 1777 : 1776,i === 2 ? 1778 : 1779,ordinals[i] + " Georgia Continental Artillery Company",ga[i],5,{
      ...(i < 2 ? {roles:{"Personnel including officers":50}, refs:[23,27], caption:"Authorized July 1776",
        heading:"Original garrison establishment",
        companyNote:"Congress allowed 50 personnel, including officers, for each of the Savannah and Sunbury garrisons. The resolution gives no breakdown by rank."} :
        {captain:"Thomas Lee", refs:[27,28], caption:"Original commander",
          companyNote:"Thomas Lee raised the provincial company. The February 1778 consolidation plan named him to command the combined Savannah garrison."}),
      note:[
        "The February 1778 plan named Thomas Lee to lead the combined Savannah company. The British captured it on 29 December 1778. Congress disbanded it on 29 November 1779.",
        "The February 1778 plan named Thomas Morris to command at Sunbury. The British captured the company on 10 January 1779. Congress disbanded it on 29 November.",
        "The 3rd merged with the 1st Georgia Continental Artillery Company on 19 February 1778."
      ][i]
    });
  }
  separate(1777,1780,"North Carolina Continental Artillery Company",
    "The Wilmington company joined the Main Army in July 1777 and transferred to the Southern Department on 11 November 1779.",5,{
      captain:"John Kingsbury", refs:[20,29], roles:{Captain:1,Lieutenants:2,Ensign:1,"Enlisted men":50},
      caption:"North Carolina plan · May 1776", heading:"Original North Carolina establishment",
      companyNote:"The Provincial Congress authorized four officers and fifty enlisted men. Wright traces this Wilmington company. Lewis also identifies a separate company under Thomas Clark through June 1779.",
      note:"John Vance commanded until John Kingsbury succeeded him on 16 November 1777. The company surrendered at Charleston on 12 May 1780 and disbanded on 1 January 1781."
    });

  const officers = {Captain:1,"Captain-lieutenant":1,"First lieutenant":1,"Second lieutenants":2};
  const plans = {
    1775:{...officers,Sergeants:3,Corporals:3,Bombardiers:6,Gunners:6,Matrosses:32},
    1776:{...officers,Sergeants:4,Corporals:4,Drummer:1,Fifer:1,Bombardiers:8,Gunners:8,Matrosses:32},
    1777:{...officers,Sergeants:6,Corporals:6,Drummer:1,Fifer:1,Bombardiers:6,Gunners:6,Matrosses:28},
    virginia:{Officers:4,Sergeant:1,Corporals:4,Bombardiers:4,Gunners:8,Matrosses:48}
  };
  plans.highlands = {...plans[1776],Matrosses:60};
  plans[1778] = {...plans[1777],"Second lieutenants":3};
  plans[1781] = {...plans[1778],Matrosses:39};
  const stevens = ["Stephen Buckland","Nathaniel Donnell","John Winslow"];
  const valleyForge = [
    [],
    ["Anthony Singleton","John C. Carter","Thomas Baytop","Drury Ragsdale","James Pendleton","Samuel Eddens","John Henry","John Dandridge","Nathaniel Burwell"],
    ["Sebastian Bauman","Theodore Bliss","Jonathan Brown","John Doughty","James Lee","Samuel Lockwood","Samuel Mansfield","Andrew Moodie","Gershom Mott","Andrew Porter"],
    ["David Allen","Henry Burbeck","David Cook","Benjamin Eustis","Benjamin Frothingham","William Perkins","Winthrop Sargent","Thomas Seward","William Treadwell",...stevens]
  ];
  const months = "January February March April May June July August September October November December".split(" ");
  const total = roles => Object.values(roles).reduce((a,b) => a + b, 0);
  const refs = ids => ids.map(id => sources[id]);
  function single(year, title, data, when) {
    const captain = year === 1777 && when < 1116 && data.captain === "John Kingsbury" ? "John Vance" :
      when < 416 && data.captain === "Jeremiah Freeman" ? "Gibbs Jones" : data.captain;
    const staff = captain ? [["Captain",captain]] : [];
    if (data.officers) staff.push(...data.officers);
    if (!staff.length) staff.push(["Service","Continental Army"]);
    const roles = data.roles || plans[data.plan] || {...(captain && {Captain:1}),...(data.officers && {"Captain-lieutenant":1})};
    const partialRoles = !!data.partial || !data.roles && !data.plan;
    const trenton = year === 1776 && captain === "Sebastian Bauman";
    return {
      count:1, roles, staff, partialRoles, sources:refs(trenton ? [...data.refs,25,26] : data.refs || []), note:data.note,
      countLabel:title.includes("Detachment") ? "1 detachment" : "1 company",
      companies:[{arm:"art",title,number:"",captain,officers:data.officers,roles,partialRoles,caption:data.caption,
        ...(data.guns && {guns:data.guns,note:data.gunNote}),
        ...(trenton && {guns:3,note:"Three 3-pounders at Trenton, 26 December"})}],
      companyTitle:partialRoles ? data.partial ? "Reported strength" : Object.keys(roles).length ? "Recorded officers" : "Company strength unrecorded" :
        (data.heading || "Company") + " · " + total(roles) + " personnel",
      companyNote:data.companyNote || "The lineage identifies the company without a complete return of its personnel or guns.",
      notes:"The annual list includes companies that transferred, merged or ceased operations during the year."
    };
  }

  function make(year, row, date, period) {
    const [, ,title, , ,marker] = row;
    const match = date?.match(/(?:(\d+) )?([A-Za-z]+) \d{4}$/);
    const when = match ? (months.indexOf(match[2]) + 1) * 100 + Number(match[1] || 1) : 1231;
    if (independent.has(title)) return single(year,title,independent.get(title),when);
    const battalion = marker === "art-bn";
    const n = battalion ? 3 : Number(marker.split("-")[2] || 0);
    const change = year === 1775 ? [6,0] : battalion && year === 1778 ? [8,28] :
      year === 1778 ? [5,27] : n === 1 && year === 1780 ? [5,9] :
      year === 1783 && (n === 2 || n === 3) ? [6,n === 2 ? 11 : 12] : null;
    let early = false, switchPeriod;
    if (change) {
      const [month, day] = change;
      early = period === "early" || (period !== "late" && when < month * 100 + (day || 30));
      switchPeriod = day ? (early ? "From " : "Before ") + day + " " + months[month-1] + " " + year :
        early ? "Late June 1775" : "Bunker Hill · 17 June 1775";
    }
    const plan = !n ? year : n === 1 && (year < 1778 || year === 1778 && early) ? "virginia" :
      year >= 1781 ? 1781 : year < 1778 || (year === 1778 && (battalion ? when < 527 : early)) ? 1777 : 1778;
    const roles = plans[plan];
    const ids = !n ? year === 1775 ? [6,11,13] : [7,12] :
      plan === 1781 ? [10] : plan === 1778 ? [8,9] : [8];
    let count = year >= 1781 ? 10 : 12;
    let captains = [], note = "", countLabel, companyNote = "";
    let staff = [["Original colonel",commanders[n]],["Field officers","Colonel, lieutenant colonel and major"]];
    const details = {};
    if (!n && year === 1775) {
      count = early ? 10 : 11;
      countLabel = early ? "10 artillery companies authorized" : "10 artillery companies · 1 artificer company";
      staff = [["Colonel","Richard Gridley, succeeded by Henry Knox on 17 November"],
        ["Field officers","One lieutenant colonel and two majors"],["Ordnance storekeeper","Ezekiel Cheever"],
        ["Staff","Four conductors and two clerks"]];
      note = "Massachusetts raised the regiment at Cambridge and Roxbury. It entered Continental service on 14 June. Wright records ten artillery companies authorized, nine initially organized and an artificer company added in June.";
      companyNote = "The Bunker Hill return identifies three companies, each with two guns. The remaining artillery cards show the authorized company positions.";
      ["Gridley","Trevett","Callender"].forEach((name, i) => {
        details[i] = {title:name + " Artillery Company", guns:2, note:"Two guns at Bunker Hill, 17 June"};
      });
      if (!early) details[10] = {title:"Artificer Company",guns:0,roles:{"Master carpenter":1,"Master blacksmith":1,"Master wheelwright":1,Workmen:47},
        note:"Maintenance and repair"};
    } else if (!n) {
      staff = [["Colonel","Henry Knox"],["Lieutenant colonels","William Burbeck and David Mason"],["Majors","John Crane and John Lamb"]];
      captains = ["Edward Crafts","Thomas Pierce","Thomas Waite Foster","Edward Burbeck","William Perkins","Dimond Morton",
        "Stephen Badlam","Eliphalet Newell",null,"William Dana","Ebenezer Stevens","Jotham Drury"];
      ids.push(25,26);
      note = "On 1 January the Rhode Island train joined the regiment as Stevens’ and Drury’s companies. At Trenton, Sargent’s Massachusetts battery served two 6-pounders. The regiment disbanded on 1 January 1777 at Trenton, Peekskill and Fort Ticonderoga.";
      companyNote = "The arrangement of 16 March 1776 names eleven captains and leaves one place blank. Wright reconstructs the company establishment. One second lieutenant performed fireworker duties.";
    } else if (battalion) {
      count = year === 1777 || early ? 4 : 3;
      countLabel = count === 4 ? "3 artillery companies · 1 artificer company" : "3 artillery companies";
      staff = [["Commander","Ebenezer Stevens"],["Parent regiment","Crane’s Continental Artillery Regiment"]];
      captains = stevens;
      if (count === 4) details[3] = {title:"Artificer Company",guns:0,captain:"Noah Nichols",roles:{Captain:1},partialRoles:true,
        note:"Maintenance company. Full complement unknown."};
      note = "Stevens organized this detachment for the Northern Department in early 1777. Nichols’ artificers left on 28 August 1778. The three artillery companies returned to Crane at Pluckemin on 22 December.";
      companyNote = "These three gun companies also appear in Crane’s twelve-company establishment. Count each company only once.";
      ids.push(3);
    } else {
      if (year === 1778 && n !== 4) {
        captains = valleyForge[n];
        ids.push(17);
        companyNote = "Names follow the Valley Forge roster and include officers who served during different parts of the encampment. ";
      }
      if (n === 1) {
        count = year === 1780 && !early ? 12 : 10;
        if (year === 1776) countLabel = "10 companies authorized · 2 transferred in November";
        if (year <= 1778) staff.push(["Lieutenant colonel","Edward Carrington"]);
        if (year < 1778) {
          details[0] = {title:"Former Virginia State Company"};
          details[1] = {title:"Former Virginia Continental Company"};
        }
        if (year === 1778) {
          ids.push(19,21);
          companyNote += "The Maryland companies served with Harrison before formal incorporation. The August return lists eleven companies in the field.";
        }
        if (count === 12) {
          details[10] = {note:"Former 1st Maryland company"};
          details[11] = {note:"Combined 2nd and 3rd Maryland companies"};
        }
        note = year < 1778 ? "The ten-company regiment formed during the spring and summer of 1777 and served in Virginia that year." :
          "Harrison’s regiment joined the Main Army in March 1778 and returned south in April 1780. Maryland provided the 11th and 12th companies on 9 May. The regiment returned to ten companies on 1 January 1781 and disbanded on 15 November 1783.";
      } else if (n === 2) {
        if (year === 1777) captains = ["Andrew Moodie","Sebastian Bauman","John Doughty","Andrew Porter","James Lee"];
        if (year === 1779 || year === 1780) captains = ["Andrew Porter",year === 1779 && when < 1112 ? "James Lee" : "Jonas Simonds"];
        if (year === 1783 && !early) {
          count = 2;
          captains = ["John Doughty"];
        }
        note = "Lamb combined three existing New York companies with nine new ones. Porter’s and Simonds’ companies transferred to the 4th on 1 January 1781. The 2nd shrank to two companies on 11 June 1783. Doughty’s remained in service when the regiment disbanded on 1 January 1784.";
        if (year <= 1780) ids.push(4);
      } else if (n === 3) {
        if (year === 1777) captains = [...Array(9),...stevens];
        if (year <= 1778) for (let i = 9; i < 12; i++) details[i] = {note:"Detached to Stevens’ battalion"};
        if (year === 1783 && !early) count = 4;
        note = "Stevens’ three artillery companies count toward the twelve in Crane’s regiment. They returned on 22 December 1778. The regiment reduced to ten companies on 1 January 1781 and four on 12 June 1783. It disbanded at West Point on 1 January 1784.";
      } else {
        ids.push(18);
        count = year < 1781 ? 8 : year === 1783 ? 4 : 10;
        if (year === 1777) captains = ["Isaac Craig","Amos Wilkinson","Hercules Courtenay","Joseph Rice","Francis Procter Sr.","Bartholomew von Heer","Francis Procter Jr.","Charles Turnbull"];
        if (year >= 1778 && year <= 1781) captains = ["Isaac Craig","Amos Wilkinson","Patrick Duffey","Francis Procter Jr.","William Ferguson","John Brice","Robert Coultman",year < 1780 ? "Joseph Rice" : "Worley Emes"];
        if (year === 1781) captains.push("Andrew Porter","Jonas Simonds");
        if (year >= 1782) staff.push(["Lieutenant colonel commandant","Andrew Porter"]);
        companyNote = "The Pennsylvania Archives list captains by dates of rank. Names include officers promoted, exchanged or replaced during the year.";
        note = "The chart follows Wright’s regimental lineage of eight companies in 1777, although his narrative gives ten. On 1 January 1781 the regiment added two companies under Porter and Simonds, incorporating Coren’s and Freeman’s men. It reduced to four companies on 1 January 1783 and disbanded on 15 November.";
      }
      if (year >= 1781) staff.push(["Staff duties","Company officers served as paymaster, adjutant and quartermaster"],
        ["Regimental staff","Surgeon, surgeon’s mate, sergeant major, quartermaster sergeant, drum major and fife major"]);
    }
    const companies = Array.from({length:count}, (_,i) => ({
      arm:"art", title:ordinals[i] + " Company", number:String(i + 1), roles, captain:captains[i], ...details[i]
    }));
    return {
      count, countLabel, staff, companies, roles, note, early, switchPeriod, sources:refs(ids),
      companyTitle:"Artillery company · " + total(roles) + " personnel",
      companyNote:companyNote || "The establishment shows positions authorized for one artillery company. Matrosses assisted the gunners in serving the pieces.",
      notes:"Company numbers indicate positions in this chart unless the source identifies a number. The Army formed field batteries for particular assignments."
    };
  }
  window.continentalArtillery = {sources, units, make};
})();
