// The annual index keeps state establishments separate from later Continental service.
// A field return can show a different strength or a smaller detachment.
(() => {
  "use strict";
  const sources = [];
  const ref = (label,url) => sources.push([label,url]) - 1;
  const wright = (name,page) => ref("Robert K. Wright Jr. · The Continental Army, " + name,
    "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=" + page);
  const order = (label,id) => ref("Nafziger · " + label, "us-orders.html?order=" + id);
  const ri = ref("Rhode Island Historical Society · Crane’s Rhode Island Company of Artillery, 1775",
    "https://www.rihs.org/assetts/files/publications/1970_JanApril.pdf#page=47");
  const riPlan = wright("Rhode Island, p. 17, note 23",37);
  const bristol = ref("Bristol in the Revolutionary War · Bristol Train of Artillery",
    "https://revwarbristol.net/bristol-train-of-artillery/");
  const riRoll = (name,slug) => ref("Rhode Island Historical Society · " + name,
    "https://www.rihs.org/rihs-revolutionary-war-military-papers/" + slug + "/");
  const west = riRoll("Westcott’s company, July 1777","a-return-of-men-enlisted-by-joseph-west-3rd-lieutenant-in-colonel-robert-elliots-regiment-of-artillery-raised-for-15-months");
  const carlile = riRoll("Carlile’s company, March 1778 to March 1779","muster-roll-pawtuxet-3");
  const snow = riRoll("Snow’s command, October 1779 to March 1780","25335-2");
  const hamilton = ref("U.S. Army · Lineage of the 1st Battalion, 5th Field Artillery",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/1st%20Battalion%205th%20Field%20Artillery%20Regiment.pdf?ver=2sd41Ljm1fpmSNviM4KTMQ%3D%3D#page=1");
  const nj = ref("History of Hunterdon and Somerset Counties · New Jersey artillery ordinance, 2 March 1776",
    "https://upload.wikimedia.org/wikipedia/commons/d/dc/History_of_Hunterdon_and_Somerset_counties%2C_New_Jersey%2C_with_illustrations_and_biographical_sketches_of_its_prominent_men_and_pioneers_%28IA_cu31924104752518%29.pdf#page=49");
  const campaign = ref("Jac Weller · Guns of Destiny, field artillery at Trenton and Princeton",
    "https://www.reenactor.ru/ARH/PDF/Weller_01.pdf#page=9");
  const proctor = wright("Proctor’s regiment",359);
  const paOfficers = ref("Pennsylvania Archives · Proctor’s officers and dates of rank, pp. 972–974",
    "https://wolfensberger.org/pages/library/books/Pennsylvania/pennsylvaniaarch24penn.pdf#page=982");
  const fort = ref("Proctor’s Pennsylvania Artillery Company · Formation at Fort Island",
    "https://www.proctorsartillery.org/history/");
  const council = ref("Pennsylvania Council of Safety · Appointments of 5 October 1776, in Major William Ferguson",
    "https://static1.squarespace.com/static/590be125ff7c502a07752a5b/t/5dfa9179f9cc2c0a44462158/1576702331966/Alexander%2C%2BCharles%2BBeatty%2C%2BMajor%2BWilliam%2BFerguson.pdf#page=53");
  const maryland = ref("National Park Service · Fort Whetstone and the Maryland matross companies",
    "https://www.nps.gov/fomc/learn/historyculture/fort-whetstone.htm");
  const mdLaw = ref("Archives of Maryland, vol. 18, p. 571 · Artillery resolutions, 23 October 1776",
    "https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000018/html/am18--571.html");
  const vaMd = wright("Virginia and Maryland company lineages",356);
  const vaPlan = wright("Virginia artillery establishment",90);
  const marshall = ref("Virginia’s Soldiers in the Revolution · State Artillery Regiment, p. 341",
    "https://wvancestry.com/Files/Partial_list_of_Virginia%27s_Soldiers_in_the_Revolution.pdf#page=6");
  const vaReturns = ref("Library of Virginia · State artillery officers, accession 44210",
    "https://arvasarchive.org/catalog/vi_vi06397_c81");
  const southern = wright("North Carolina and Georgia companies",361);
  const ncJournal = ref("North Carolina · Fourth Provincial Congress, 9 May 1776",
    "https://www.carolana.com/NC/Revolution/Journal_of_the_Fourth_Provincial_Congress_of_North_Carolina_April_May_1776.pdf#page=52");
  const ncIndex = ref("Carolana · North Carolina artillery companies",
    "https://www.carolana.com/NC/Revolution/nc_artillery.html");
  const grimball = ref("Charleston County Public Library · Thomas Grimball and the Charleston artillery",
    "https://www.ccpl.org/charleston-time-machine/life-and-times-thomas-grimball-1744%E2%80%931783");
  const georgia = ref("Chatham Artillery · Thomas Lee and the defense of Savannah",
    "https://www.chathamartillerycorporation.com/about-us.html");
  const june = order("June 1776, p. 1","june-1776-american-army-of-the-united-colonies");
  const july = order("July 1776, Flying Camp, p. 2","july-1776-american-army-of-the-united-colonies");
  const december = order("American forces in New Jersey, December 1776","december-1776-american-forces-in-new-jersey");
  const siege = order("Siege of Charleston, 1780, p. 1","7-march-12-may-1780-siege-of-charleston");
  const state = "State troops", militia = "Militia";
  const states = {
    RI:[
      [1775,1775,"Rhode Island Artillery Company",state,"Crane’s train · Army of Observation through 14 June","art-co",ri],
      [1776,1783,"Bristol Train of Artillery",militia,"Bristol militia company · Coastal defense","art-co",bristol],
      [1777,1777,"Rhode Island State Artillery",state,"Colonel Robert Elliott’s regiment · Providence","art-reg",west],
      [1778,1779,"Rhode Island State Artillery",state,"Colonel Robert Elliott’s regiment · Rhode Island defenses","art-reg",carlile],
      [1780,1780,"Rhode Island State Artillery",state,"Colonel Robert Elliott’s regiment · March muster","art-reg",snow]
    ],
    NY:[[1776,1777,"New York Artillery Company",state,"Hamilton’s New York Provincial Company of Artillery","art-co",hamilton]],
    NJ:[[1776,1777,"New Jersey Artillery",state,"Eastern and Western companies · Neil and Hugg","art-unit",nj]],
    PA:[
      [1775,1775,"Pennsylvania State Artillery",state,"Proctor’s company · Fort Island","art-co",proctor],
      [1776,1776,"Pennsylvania State Artillery",state,"Proctor’s battalion · Two companies from August","art-bn",proctor],
      [1777,1777,"Pennsylvania State Artillery",state,"Proctor’s regiment · State service through 10 June","art-reg",proctor],
      [1776,1777,"Philadelphia Artillery",militia,"Philadelphia Associators · Trenton and Princeton","art-unit",campaign]
    ],
    MD:[[1776,1777,"Maryland State Artillery",state,"Independent matross companies · Baltimore and Annapolis","art-unit",vaMd]],
    VA:[
      [1776,1776,"Virginia State Artillery Company",state,"Williamsburg · State service through November","art-co",vaMd],
      [1776,1776,"Virginia Artillery Batteries",state,"Two unidentified batteries · New Jersey, December 1776","art-unit",december],
      [1777,1782,"Virginia State Artillery Regiment",state,"Marshall’s regiment · Local defense","art-reg",marshall]
    ],
    NC:[
      [1776,1776,"North Carolina Artillery",state,"Vance’s company · Wilmington","art-co",ncJournal],
      [1777,1777,"North Carolina Artillery",state,"Vance and Clark · Two companies authorized","art-unit",ncIndex]
    ],
    SC:[
      [1776,1777,"Charleston Artillery Company",militia,"Thomas Grimball · Charleston town militia","art-co",grimball],
      [1778,1780,"Charleston Battalion of Artillery",militia,"Major Thomas Grimball · Three militia companies","art-bn",grimball]
    ],
    GA:[[1776,1777,"Georgia Provincial Artillery Company",state,"Thomas Lee’s company · Savannah defenses","art-co",southern]]
  };
  const labels = ["1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th"];
  const company = (title,roles,extra = {}) => ({arm:"art", title, roles, ...extra});
  const numbered = (n,roles,extra) => company(labels[n-1] + " Company",roles,{number:String(n), ...extra});
  const officers = (...names) => names.map((person,i) => [labels[i] + " Lt.",person]);
  const command = (title,captain,extra) => company(title,{Captain:1},{captain,partialRoles:true, ...extra});
  function rhodeIsland(year,name,date) {
    if (year === 1775) return {
      staff:[["Commander","John Crane"],["Captain lieutenant","Joseph Balch"]],
      companies:[company("Crane’s Company",{Captain:1,"Captain lieutenant":1,Lieutenants:3,Conductor:1,Sergeants:2,Corporals:4,
        Bombardiers:2,Gunners:4,Drummers:2,Fifers:2,Privates:75},
        {guns:4,number:"",note:"Four brass fieldpieces"})],
      strength:"4 fieldpieces", companyTitle:"May establishment · 97 personnel",
      companyNote:"Wright describes the authorized company. Providence supplied volunteers from the United Train of Artillery.",
      note:"Crane’s company joined the siege of Boston and entered Continental service on 14 June. It retained its separate identity through 1775.",
      references:[riPlan]
    };
    if (name.startsWith("Bristol")) return {
      staff:[["Parent unit","Bristol militia company"],["Wartime captains","Robert Jolls and William Wardwell"]],
      companies:[company("Bristol Train",{"Militia detail":14},{number:"",caption:"1776 organization",contingent:true})],
      countLabel:"1 militia detachment", companyTitle:"Original detail · 14 men",
      companyNote:"Rhode Island drew fourteen men from Bristol’s existing militia company in 1776. This is the initial allocation. Later yearly strengths are unknown.",
      note:"The train served within the town militia during the war and became an independent company by 1794."
    };
    const late = year === 1780 || (year === 1779 && /October|November|December/.test(date));
    const record = year === 1777
      ? company("Westcott’s Company",{Captain:1,"Third lieutenant":1},{captain:"Gideon Westcott",officers:[["3rd Lt.","Joseph West"]]})
      : late ? company("Carlile’s former company",{"Captain lieutenant":1},{officers:[["Capt. Lt.","Samuel Snow"]]})
      : command("Carlile’s Company","Thomas Carlile");
    return {
      staff:[["Colonel","Robert Elliott"]], count:0, countLabel:"1 documented company", companies:[record],
      partialRoles:true, companyTitle:"Officers on the selected roll",
      companyNote:"This company appears in a surviving enlistment or muster roll. The return for the whole regiment cannot establish its individual strength.",
      note:year === 1777 ? "Lieutenant Joseph West reported recruits for fifteen months of service at Providence on 25 July." :
        "Thomas Carlile’s muster covers the year from 16 March 1778. Captain Lieutenant Samuel Snow commanded the former Carlile company on the roll from October 1779 to March 1780.",
      references:year === 1779 ? [snow] : []
    };
  }
  function newJersey(year,date) {
    if (date === "July 1776") return {
      staff:[["Formation","Hugh Mercer’s Flying Camp"]],
      companies:[company("Eastern and Western companies",{"Reported strength":120},{guns:6,number:"",contingent:true})],
      countLabel:"2 companies combined",strength:"6 guns",companyTitle:"Flying Camp · July 1776",
      companyNote:"The return lists 120 men and six guns for the New Jersey artillery as a whole. It gives no allocation between the two companies.",
      references:[july]
    };
    const roles = {Captain:1,"Captain lieutenant":1,Lieutenants:2,Fireworker:1,Sergeants:4,Corporals:4,Bombardier:1,Matrosses:50};
    return {
      staff:[["Eastern battery","Daniel Neil"],["Western battery","Samuel Hugg"]],
      companies:[
        company("Eastern Company",roles,{number:"E",guns:2,officers:[["Capt. Lt.","Daniel Neil"]],note:"Two 3-pounders at Trenton"}),
        company("Western Company",roles,{number:"W",guns:2,captain:"Samuel Hugg",note:"Two 3-pounders at Trenton"})
      ],
      companyTitle:"Each company · 64 authorized", caption:"March 1776 establishment",
      companyNote:"The 2 March ordinance authorized four commissioned officers and sixty other men per company. Frederick Frelinghuysen was the original Eastern captain. Neil commanded its guns at Trenton.",
      note:year === 1776 ? "The July Flying Camp return totals 120 men and six guns for both companies. At Trenton, Sullivan’s column had two guns from each." :
        "The one-year companies appear in the Princeton order of battle on 3 January under Neil and Hugg. The gun allocations shown are those recorded at Trenton.",
      references:[campaign,july]
    };
  }
  function philadelphia(year,date) {
    if (date === "July 1776") return {
      staff:[["Command","Mifflin"]], countLabel:"1 field contingent", strength:"2 guns",
      companies:[company("Flying Camp artillery",{"Reported strength":50},{guns:2,number:"",contingent:true})],
      companyTitle:"New Jersey · July 1776",companyNote:"The Flying Camp return reports 50 men and two guns without identifying the company.",
      references:[july]
    };
    if (date === "December 1776") return {
      staff:[["Brigadier general","John Cadwalader"]], partialRoles:true,
      companies:[numbered(1,{}),numbered(2,{})], companyTitle:"Philadelphia militia · December 1776",
      companyNote:"Cadwalader’s brigade received two artillery companies by 25 December. The return omits their officers, strengths and guns.",
      references:[december]
    };
    return {
      staff:[["Command","Moulder"],["Parent unit","Philadelphia Associators"]],
      count:0,countLabel:"1 documented company", strength:"3 fieldpieces",
      companies:[command("2nd Company","Moulder",{guns:3,number:"2",note:"Three French 4-pounders"})],
      partialRoles:true,companyTitle:"Battery command",companyNote:"Weller identifies the second company by its commander and three guns. The campaign list gives no crew strength.",
      note:year === 1776 ? "Moulder’s company advanced with Sullivan at Trenton. The July Flying Camp and December brigade returns also list Philadelphia artillery without identifying individual companies." :
        "At Princeton on 3 January the battery went into action near the Thomas Clarke house. Weller reports that two of its three guns reached the firing position.",
      references:year === 1776 ? [july,december] : []
    };
  }
  function pennsylvania(year,date,period) {
    if (year === 1775 || (year === 1776 && period === "early")) return {
      staff:[["Captain","Thomas Proctor"]],companies:[company("Proctor’s Company",{Officers:2,"Enlisted men":27},{captain:"Thomas Proctor",number:""})],
      summary:"Proctor’s company · Fort Island",early:true,switchPeriod:year === 1776 ? "Show the August battalion" : null,
      companyTitle:"Fort Island · 29 personnel",companyNote:"The Council of Safety authorized the company on 16 October 1775 and commissioned Proctor on 27 October. The chart shows its original strength.",
      note:"This garrison company formed the basis of the state artillery battalion in August 1776.",references:[fort]
    };
    const expansion = year === 1777 && (period === "late" || (period !== "early" && !/January/.test(date)));
    const roles = {Captain:1,Lieutenants:3};
    const captains = ["Isaac Craig","Amos Wilkinson","Hercules Courtenay","Joseph Rice","Francis Procter Sr.","Bartholomew von Heer"];
    const companies = expansion ? labels.slice(0,8).map((_,i) => numbered(i+1,{Captain:1},{captain:captains[i]})) : [
      numbered(1,roles,{captain:"John Martin Strohbogh",officers:officers("Worsley Emes","Charles Turnbull","William Ferguson")}),
      numbered(2,roles,{captain:"Thomas Forrest",officers:officers("Hercules Courtney","Francis Proctor","Patrick Duffy"),
        guns:4,howitzers:2,note:"Two 6-pounders and two 5½-inch howitzers at Trenton"})
    ];
    return {
      summary:expansion ? "Proctor’s regiment · February to June 1777" : "Proctor’s battalion · August 1776 to February 1777",
      early:year === 1777 && !expansion,
      switchPeriod:year === 1776 ? "Show the original company" : expansion ? "Show the January battalion" : "Show the February regiment",
      staff:expansion ? [["Colonel","Thomas Proctor"],["Lieutenant colonel","John Martin Strobagh"],["Major","Thomas Forrest"]] :
        [["Major","Thomas Proctor"]],companies,partialRoles:true,
      companyTitle:expansion ? "Eight-company establishment" : "Company officers · 5 October 1776",
      companyNote:expansion ? "The regiment expanded on 6 February. The Pennsylvania Archives name six captains with March commissions. The other two received their promotions in July, after the transfer to Continental service." :
        "The Council appointed a captain and three lieutenants per company. Forrest led the second battery in Greene’s column. The ordnance shown is its Trenton allocation.",
      note:"The original company expanded into a battalion on 14 August 1776. The eight-company state regiment entered Continental service on 10 June 1777.",
      references:expansion ? [paOfficers] : [council,campaign]
    };
  }
  function marylandCompanies(year) {
    const captain = year === 1776 ? "Nathaniel Smith" : "Alexander Furnival";
    const roles = {Captain:1,"Captain lieutenant":1,Lieutenants:2,Sergeants:4,Corporals:4,Drummer:1,Fifer:1,Privates:92};
    return {
      staff:[["Major · from late 1776","Nathaniel Smith"]],
      companies:[
        numbered(1,roles,{captain,note:"Fort Whetstone, Baltimore"}),
        numbered(2,roles,{captain:"John Fulford",note:"Annapolis"}),
        numbered(3,roles,{note:"Assigned to Annapolis by the October resolution"})
      ],
      companyTitle:"Each company · 106 authorized",strength:"318 authorized",
      companyNote:"The October resolution assigned one company to Baltimore and two to Annapolis. Each had four officers and 102 enlisted men.",
      note:"Maryland authorized two companies on 14 January 1776 and added a third in October. All three entered Continental service on 22 November 1777.",
      references:[mdLaw,maryland]
    };
  }
  function virginia(year,name) {
    if (name === "Virginia Artillery Batteries") return {
      staff:[["Command","Unidentified"]],companies:[numbered(1,{}),numbered(2,{})],
      partialRoles:true,countLabel:"2 batteries",strength:"100 men combined",
      companyTitle:"New Jersey · December 1776",companyNote:"The return records only the combined strength. Neither the distribution of men nor the number of guns is known.",
      note:"The two batteries retain their field description because the return gives no parent organization."
    };
    if (year === 1776) return {
      staff:[["Garrison","Williamsburg"]],companies:[company("State Company",
        {Captain:1,Lieutenants:3,Sergeant:1,Bombardiers:4,Gunners:8,Matrosses:48},{number:""})],
      companyTitle:"Virginia company model · 65 personnel",
      companyNote:"The diagram uses the Virginia convention’s artillery establishment. The state company organized at Williamsburg in the spring of 1776.",
      note:"Wright’s lineage dates the state authorization to 11 January and the transfer into Harrison’s Continental regiment to 26 November 1776.",
      references:[vaPlan]
    };
    return {
      staff:year <= 1780 ? [["Colonel","Thomas Marshall"],["Lieutenant colonel",year < 1780 ? "George Muter" : "Elias Edmunds"],["Major","Thomas Mathews"]] :
        [["Lieutenant colonel","Elias Edmunds"],["Major","John Mazarett"]],
      companies:labels.map((_,i) => numbered(i+1,{"Enlisted men":68})),
      partialRoles:true, companyTitle:"June 1777 establishment · 68 enlisted per company",
      companyNote:"The ten companies show the original authorization, which excluded officers from the figure of 68. The regiment reported about 350 men in December 1779.",
      note:"Virginia raised the regiment for local defense. A detachment surrendered at Charleston in 1780. Most survivors left service in 1781 and the remainder joined Dabney’s Legion in February 1782.",
      references:[vaReturns]
    };
  }
  function charleston(year) {
    if (year < 1778) return {
      staff:[["Captain","Thomas Grimball"]], companies:[command("Charleston Company","Thomas Grimball",{number:""})],
      partialRoles:true,companyTitle:"Militia command", companyNote:"The company history identifies Grimball as commander before the three-company expansion.",
      note:"The Charleston militia retained its own artillery company after several officers joined South Carolina’s provincial army."
    };
    const roles = {Captain:1,Lieutenants:3,Sergeants:4,Musicians:4};
    return {
      staff:[["Major","Thomas Grimball"]],companies:[1,2,3].map(n => numbered(n,roles)),
      partialRoles:true,companyTitle:"Per company · officers, sergeants and musicians",
      companyNote:"The diagram divides the battalion’s three captains, nine lieutenants, twelve sergeants and twelve musicians evenly. Its more than 200 rank and file lack individual company counts.",
      note:year === 1780 ? "The Charleston siege list records 168 men. The battalion defended the Horn Work and surrendered on 12 May." :
        "The legislature enlarged the town’s artillery company to a militia battalion of three companies in spring 1778.",
      references:year === 1780 ? [siege] : []
    };
  }
  function make(code,year,row,date = "",period) {
    const name = row[2];
    let unit;
    switch (code) {
      case "RI": unit = rhodeIsland(year,name,date); break;
      case "NJ": unit = newJersey(year,date); break;
      case "PA": unit = name === "Philadelphia Artillery" ? philadelphia(year,date) : pennsylvania(year,date,period); break;
      case "MD": unit = marylandCompanies(year); break;
      case "VA": unit = virginia(year,name); break;
      case "SC": unit = charleston(year); break;
      case "NY": unit = {
        staff:[["Captain","Alexander Hamilton"]],companies:[company("Hamilton’s Company",{Officers:5,"Noncommissioned officers":16,"Rank and file":61},
          {number:"",captain:"Alexander Hamilton",...(date === "June 1776" ? {} : {guns:2,note:"Two 6-pounders at Trenton"})})],
        companyTitle:"June 1776 return · 82 personnel", caption:"June 1776 return",
        companyNote:"The strength of 82 comes from the June 1776 return. Weller identifies Hamilton’s two 6-pounders at Trenton in December. The company’s strength varied over the campaign.",
        note:"New York authorized this provincial company on 6 January 1776. It entered Lamb’s Continental artillery regiment under John Doughty on 17 March 1777.",
        references:[june,campaign]
      }; break;
      case "NC": {
        const companies = [numbered(1,{Captain:1,Lieutenants:2,Ensign:1,"Enlisted men":50},
          {captain:"John Vance",officers:[...officers("James Bradly","John Allen"),["Ensign","John Kingsberry"]]})];
        if (year === 1777) companies.push(numbered(2,{Captain:1},{captain:"Thomas Clark",partialRoles:true}));
        unit = {
          staff:[["Station","Wilmington"]], companies,companyTitle:"Vance’s company · 54 authorized",
          companyNote:"The provincial congress appointed four officers and ordered fifty other men to serve under Vance on 9 May 1776.",
          note:year === 1776 ? "Vance recruited in eastern North Carolina for service with General Moore." :
            "North Carolina authorized Clark’s second company on 7 January. The companies entered Continental service in July. Wright traces Vance’s company and Carolana lists both.",
          references:year === 1776 ? [southern] : [ncJournal,southern]
        };
        break;
      }
      case "GA": unit = {
        staff:[["Captain","Thomas Lee"]],companies:[command("Lee’s Company","Thomas Lee",{number:""})],
        partialRoles:true,companyTitle:"Savannah garrison command",
        companyNote:"Georgia commissioned Lee to raise the provincial company for the defense of Savannah. Its exact complement is unknown.",
        note:"The company organized on 15 May 1776. On 6 February 1777 it entered the Continental Army as the 3rd Georgia Continental Artillery Company.",
        references:[georgia]
      }; break;
    }
    const count = unit.companies.length;
    return {
      summary:row[4],count,countLabel:count + (count === 1 ? " company" : " companies"),
      notes:count > 1 ? "Numbers identify positions in the chart unless the source specifies a company number." : "",
      sources:(unit.references || []).map(i => sources[i]),
      ...unit
    };
  }
  window.stateArtillery = {sources,states,make};
})();
