// Company comparisons for annual rosters and dated returns. A reported gun
// count includes the howitzers and mortars, never the number of gun crews.
window.civilWarArms = (() => {
  "use strict";
  const volunteers = ["New York State Military Museum · General Orders 113, November 26, 1861, III–IV",
    "https://museum.dmna.ny.gov/unit-history/conflict/us-civil-war-1861-1865/civil-war-muster-rolls"];
  const july = ["Act of July 17, 1862 · Cavalry organization, § 11",
    "https://www.govinfo.gov/content/pkg/STATUTE-12/pdf/STATUTE-12-Pg597.pdf#page=3"];
  const march = ["Act of March 3, 1863 · Changes to cavalry grades",
    "https://www.govinfo.gov/content/pkg/STATUTE-12/pdf/STATUTE-12-Pg731.pdf#page=7"];
  const orders = ["U.S. War Department · General Orders 110, April 29, 1863, pp. 126–127",
    "https://upload.wikimedia.org/wikipedia/commons/c/cc/General_orders_of_the_War_Department%2C_embracing_the_years_1861%2C_1862_%26_1863_-_adapted_specially_for_the_use_of_the_Army_and_Navy_of_the_United_States_-_chronologically_%28IA_add2bc01-51de-4a68-8e78-b8ef4df59ac4%29.pdf#page=157"];
  const garrison = ["U.S. War Department · Heavy artillery staffing, April 5, 1862",
    "https://upload.wikimedia.org/wikipedia/commons/a/aa/Partial_memorandum_index_-_for_the_information_of_officers_of_the_Pay_Department_of_the_United_States_Army%2C_to_June_30%2C_1863_%28IA_101193193.nlm.nih.gov%29.pdf#page=7"];
  const fort = ["National Park Service · Fort Foote and the proposed Jones Point battery",
    "https://www.nps.gov/places/fort-foote.htm"];
  const section = ["National Park Service · Two-gun sections at Winchester",
    "https://www.nps.gov/articles/000/civil-war-forts-of-winchester.htm"];
  const laws = "https://dheller.org/Timeline-files/US-Statutes/CSA/";
  const corps = ["Confederate act of March 6, 1861 · Artillery and cavalry, §§ 5–7",
    laws+"cp/Public-Laws-cp-s1.pdf#page=22"];
  const sergeant = ["Confederate act of August 21, 1861 · Fifth sergeant, § 5",
    laws+"cp/Public-Laws-cp-s3.pdf#page=22"];
  const ranks = ["Confederate act of April 16, 1862 · Company strengths, § 12",
    laws+"c1/Public-Laws-c1-s1.pdf#page=32"];
  const history = "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/O%20titles%20PDF/CMH_60-16-1.pdf?ver=mFIbIgH5kJI%3D#page=";
  const batteries = ["U.S. Army · The Organizational History of Field Artillery, pp. 56–58 and table 7",history+"76"];
  const grant = ["U.S. Army · Army of the Potomac artillery in 1864, p. 67",history+"87"];

  function dateOf(year,field) {
    // Annual models use the changes enacted during the year. For a range
    // of dates, use the opening day rather than the end of the campaign.
    const date = field?.date || "";
    const month = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/.exec(date);
    if (!month) return year*10000+1231;
    return year*10000+("JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(month[1])/3+1)*100+(parseInt(date,10)||1);
  }

  function chart(title,roles,description,...sources) {
    const total = Object.values(roles).reduce((sum,n)=>sum+n,0);
    return {title,roles,total,description,sources};
  }
  const officers = {Captain:1,"First lieutenant":1,"Second lieutenant":1};
  const ncos = {"First sergeant":1,"Quartermaster sergeant":1};

  function cavalry(csa,date) {
    if (csa) {
      const fifth = date>=18610821;
      const revised = date>=18620416;
      return chart("Confederate cavalry company",
        {Captain:1,"First lieutenant":1,"Second lieutenants":2,Sergeants:fifth?5:4,Corporals:4,
          Farrier:1,Blacksmith:1,Musicians:2,Privates:revised?67:60},
        revised ? "The April 1862 act set cavalry strength at 80 rank and file. This illustration distributes those 80 among the enlisted grades and trades and adds four officers." :
          "The 1861 regular cavalry establishment included 60 privates, a farrier and a blacksmith. Volunteer strengths varied."+
          (fifth ? " The August act added a fifth sergeant." : ""),
        corps,...(fifth?[sergeant]:[]),...(revised?[ranks]:[]));
    }
    if (date<18620717) return chart("Union cavalry company",
      {...officers,...ncos,Sergeants:4,Corporals:8,Musicians:2,Farriers:2,Saddler:1,Wagoner:1,Privates:72},
      "New York’s 1861 volunteer plan allowed 56 to 72 privates. This example shows the upper strength.",volunteers);
    const early = date<18630303;
    return chart("Union cavalry troop",
      {...officers,...(early?{"Supernumerary second lieutenant":1}:{}),...ncos,"Commissary sergeant":1,
        Sergeants:5,Corporals:8,...(early?{Teamsters:2}:{Trumpeters:2}),
        "Farriers or blacksmiths":2,Saddler:1,Wagoner:1,Privates:78},
      early ? "The July 1862 organization provided an extra second lieutenant, two teamsters and 78 privates." :
        "The March 1863 act removed the extra lieutenant and teamsters and allowed two trumpeters. The volunteer model shows the maximum of 78 privates.",
      ...(early?[july]:[march,orders]));
  }

  function artillery(csa,date,heavy,short) {
    if (csa) {
      if (heavy || date<18620101) {
        const fifth = date>=18610821;
        return chart(heavy ? "Confederate heavy artillery company" : "Confederate artillery company",
          {Captain:1,"First lieutenants":2,"Second lieutenant":1,Sergeants:fifth?5:4,Corporals:4,Musicians:2,Privates:70},
          "The comparison uses the 1861 Confederate artillery corps establishment with 70 privates."+
          (heavy ? " Permanent batteries also used infantry organizations. Their crews varied by post." : ""),
          corps,...(fifth?[sergeant]:[]),batteries);
      }
      return chart("Confederate field battery",
        {Captain:1,"First lieutenants":2,"Second lieutenants":2,...ncos,Sergeants:4,Corporals:8,
          Musicians:2,Artificers:2,"Guidon bearer":1,Privates:125},
        "The 1862 four-gun organization allowed 64 to 125 privates. This example uses 125 and includes two buglers among the personnel.",batteries);
    }
    const later = date>=18630429;
    return chart(heavy ? "Union heavy artillery company" : "Union field battery",
      {...(short?officers:{Captain:1,"First lieutenants":2,"Second lieutenants":2}),...ncos,
        Sergeants:short?4:6,Corporals:short?8:12,Musicians:2,Artificers:later?2:6,Wagoner:1,Privates:122},
      (later ? "The 1863 volunteer table lists 122 privates and two artificers." :
        "New York’s 1861 volunteer table lists up to 122 privates and six artificers.")+
      (short ? " This example uses the smaller officer and NCO complement." :
        " This example includes the additional lieutenants, sergeants and corporals.")+
      (heavy ? " The War Department allowed this staffing for heavy artillery in forts and siege trains." : ""),
      later?orders:volunteers,...(heavy?[garrison,fort]:[short?grant:batteries]));
  }

  // Match a quantity AND a piece or a caliber. Consume the entire caliber
  // so that e.g. 2 12pdr howitzers cannot become twelve howitzers.
  const numbers = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
  const value = s=>Number(s) || numbers.indexOf(s.toLowerCase());
  function ordnance(name,detail) {
    const text = (detail+" "+(name.match(/\([^()]*\)/g)||[]).join(" "))
      .replace(/\b212pdr Napoleons/i,"2 12pdr Napoleons")
      .replace(/\ba6pdr/i,"6pdr").replace(/\b1ight\b/i,"light");
    if (/\bno guns\b|serving as (?:an )?infantry/i.test(text)) return {guns:0,note:"The return records no guns in service."};
    if (/\b5[-–]6 guns\b/i.test(text)) return {guns:5,note:"The return gives five or six guns. The diagram shows the lower figure."};
    const total = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+(?:unknown )?(?:guns?|pieces?|cannons?)\b/i.exec(text);
    let guns = 0, howitzers = 0, mortars = 0;
    const pieces = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)(?:\s*[-–]\s*|\s+)(?:rifled |light )?(?:(\d+(?:\.\d+)?\s*(?:pdrs?\b|[- ]?pounders?\b|["”’]|[- ]?inch\b))\s*)?(?:bronze |shell |ordnance )?(how(?:itzer)?s?|mortars?|napoleons?|parrotts?|whitworths?|hotchkiss|james|rifles?|columbiads?|smoothbores?)?(?!\w)/gi;
    for (const [,qty,caliber,type] of text.matchAll(pieces)) {
      if (!caliber && !type) continue;
      const count = value(qty);
      guns+=count;
      if (/^how/i.test(type)) howitzers+=count;
      if (/^mortar/i.test(type)) mortars+=count;
    }
    if (total) guns=value(total[1]);
    if (!guns && /\bsection\b/i.test(name+" "+detail)) return {guns:2,example:true,
      note:"The return identifies one artillery section. Two pieces illustrate a typical section at Winchester."};
    if (!guns || guns<howitzers+mortars) return null;
    if (name.includes("212pdr Napoleons")) return {guns,howitzers,mortars,
      note:"The diagram reads the compressed entry “212pdr Napoleons” as two 12-pounders alongside two rifles."};
    return {guns,howitzers,mortars,note:"The diagram follows the armament listed for this position."};
  }

  function model(csa,year,arm,name="",detail="",context="",group={},field=null) {
    if (arm!=="art" && arm!=="cav") return null;
    const date = dateOf(year,field);
    const single = field && group.count===1 && !/\b(?:companies|batteries|combined|regimental total)\b/i.test(detail);
    const personnel = single && (detail==="96" && field.battle==="Camp Buckner" ? 96 :
      Number(/(?:^|[\s(])(\d{1,3}) men\b/i.exec(detail)?.[1]));
    const equipment = single && arm==="art" && ordnance(name,detail);
    let m;
    if (personnel || equipment?.guns) {
      m = chart("Field return",personnel?{Personnel:personnel}:{},
        personnel ? "The return reports "+personnel+" personnel." : equipment.example ?
          "The section has no recorded crew strength." : "The return lists the pieces without a separate crew strength.");
      m.strength=m.total;
      m.returnOnly=m.contingent=true;
    }
    if (arm==="cav") {
      m ||= cavalry(csa,date);
      m.dismounted = /\bdismoun(?:t)?ed\b|\bon foot\b/i.test([name,detail,context,group.label].join(" "));
      if (m.dismounted) m.description+=" The figures show service on foot.";
      return m;
    }
    const heavy = /heavy|siege|garrison|emplacement/i.test(name+" "+group.label) ||
      csa && /^1st (?:Texas|Louisiana) Artillery\b/.test(name);
    const short = !csa && !heavy && date>=18640601 && !/horse artillery/i.test(name+" "+group.label);
    m ||= artillery(csa,date,heavy,short);
    if (equipment) {
      m.guns=equipment.guns;
      m.howitzers=equipment.howitzers || 0;
      m.mortars=equipment.mortars || 0;
      m.gunNote=equipment.note;
      m.gunExample=!!equipment.example;
      if (equipment.example) m.sources.push(section);
    } else {
      m.gunExample=true;
      m.guns=heavy ? 6 : csa || short ? 4 : 6;
      m.howitzers=m.mortars=0;
      m.gunNote=heavy ? (csa ? "The six-piece example uses the low end of the six to nine guns usual at permanent Confederate batteries." :
        "The six-gun example follows the proposed Jones Point battery near Washington. Fort armament varied.") :
        (short ? "The four-gun example follows Grant’s 1864 reduction in the Army of the Potomac." :
          "The "+m.guns+" guns illustrate a "+(csa?"Confederate":"Union")+" field battery. Actual equipment varied.");
      if (personnel) m.sources.push(heavy && !csa ? fort : short ? grant : batteries);
    }
    return m;
  }
  return {model};
})();
