// U.S. Army wartime establishments and dated field returns, 1898.
window.models1898 = (() => {
  "use strict";
  const act = ["Act of 26 April 1898, §§3–5 · Wartime strengths and additional artillery officers",
    "https://www.govinfo.gov/content/pkg/STATUTE-30/pdf/STATUTE-30-Pg364-2.pdf"];
  const statutes = "https://dheller.org/Timeline-files/US-Statutes/v18-1a/Revised-Statutes/Title-14-The-Army.pdf#page=";
  const officers = ["Revised Statutes, §§1100, 1103 and 1107 · Officers by arm", statutes+"3"];
  const engineers = ["Revised Statutes, §§1155–1156 · Engineer troops and assignment of officers", statutes+"8"];
  const volunteers = ["Engineering News, 22 June 1899 · The volunteer engineers",
    "https://upload.wikimedia.org/wikipedia/commons/2/25/Engineering_News-Record_and_American_Railway_Journal_1899-06-22-_Vol_41_Iss_25_%28IA_sim_enr_1899-06-22_41_25%29.pdf#page=17"];
  const engineerRoster = ["3rd U.S. Volunteer Engineers · Company officer roster",
    "https://www.spanamwar.com/3rdengineersroster.htm"];
  const astor = ["War Department · Correspondence Relating to the War with Spain, vol. 1, Astor Battery",
    "https://history.army.mil/portals/143/Images/Publications/catalog/70-28-p1.pdf#page=638"];
  const mountain = ["E. D. Scott · Gunner in Luzon, The Field Artillery Journal, November–December 1939",
    "https://tradocfcoeccafcoepfwprod.blob.core.usgovcloudapi.net/fires-bulletin-archive/1939/NOV_DEC_1939/NOV_DEC_1939_FULL_EDITION.pdf#page=52"];
  const fieldGuns = ["U.S. Army Center of Military History · The Organizational History of Field Artillery, pp. 87–88",
    "https://history.army.mil/portals/143/Images/Publications/catalog/60-16.pdf#page=108"];
  const fort = ["National Park Service · Battery Cranston at the Presidio, 1898",
    "https://www.nps.gov/prsf/learn/historyculture/fort-scott-battery-cranston.htm"];
  const cuba = ["U.S. Army Center of Military History · War with Spain, Santiago campaign",
    "https://history.army.mil/Research/Reference-Topics/Army-Campaigns/Brief-Summaries/War-with-Spain/"];
  const second = ["Second Cavalry Association · Mounted service in Cuba",
    "https://history.2dcavalryassociation.com/2018/03/13/history-of-the-second-cavalry-regiment/"];
  const parker = ["Lt. John H. Parker · History of the Gatling Gun Detachment, assault on San Juan",
    "https://www.gutenberg.org/cache/epub/6888/pg6888-images.html"];
  const bigelow = ["John Bigelow Jr. · Reminiscences of the Santiago Campaign, Las Guasimas",
    "https://upload.wikimedia.org/wikipedia/commons/8/86/Reminiscences_of_the_Santiago_campaign_%28IA_reminiscencesofs00bige%29.pdf#page=106"];
  const manila = ["War Department · Orders for the assault on Manila, 13 August 1898",
    "https://upload.wikimedia.org/wikipedia/commons/3/3e/Cornell_University_Library_digitization_%28IA_cu31924022842417%29.pdf#page=147"];

  const line = {Captain:1,"First lieutenant":1,"Second lieutenant":1,"First sergeant":1,"Quartermaster sergeant":1};
  const battery = {Captain:1,"First lieutenant":1,"Second lieutenants":2,"First sergeant":1};
  function chart(title,roles,description,...sources) {
    return {title,roles,description,sources,total:Object.values(roles).reduce((a,b)=>a+b,0)};
  }
  function establishment(arm,heavy) {
    if (arm==="inf") return chart("U.S. infantry company",
      {...line,Sergeants:4,Corporals:12,Musicians:2,Artificer:1,Wagoner:1,Privates:84},
      "The 1898 wartime ceiling allowed 106 enlisted men. The company also had three officers.",act,officers);
    if (arm==="cav") return chart("U.S. cavalry troop",
      {...line,Sergeants:6,Corporals:8,"Farriers and blacksmiths":2,Trumpeters:2,Saddler:1,Wagoner:1,Privates:78},
      "The 1898 wartime ceiling allowed 100 enlisted men. Three officers complete the troop.",act,officers);
    if (arm==="eng") return chart("U.S. engineer company",
      {"First sergeant":1,Sergeants:10,Corporals:10,Musicians:2,"First-class privates":64,"Second-class privates":63},
      "The 1898 law allowed 150 enlisted engineers per company. Officers received separate assignments and are excluded from this count.",act,engineers);
    const note = " The four officers include the additional second lieutenant authorized at war strength.";
    if (heavy) return chart("U.S. heavy artillery battery",
      {...battery,Sergeants:22,Corporals:10,Musicians:2,Artificers:2,Wagoner:1,Privates:162},
      "The 1898 law allowed up to 200 enlisted men per heavy battery."+note,act,officers);
    return chart("U.S. light artillery battery",
      {...battery,"Quartermaster sergeant":1,"Veterinary sergeant":1,Sergeants:6,Corporals:15,
        Farriers:2,Artificers:2,Saddler:1,Musicians:2,Wagoner:1,Privates:141},
      "The 1898 law allowed up to 173 enlisted men per field battery."+note,act,officers);
  }

  function reported(roles,description,...sources) {
    const m=chart("Field return",roles,description,...sources);
    m.returnOnly=m.contingent=true;
    m.strength=m.total;
    return m;
  }
  function equipment(m,gunType,guns,gunNote,gunExample=false) {
    return Object.assign(m,{gunType,guns,howitzers:0,mortars:0,heavy:gunType==="coast",gunNote,gunExample});
  }
  function model(arm,name="",detail="",context="",group={},field=null) {
    if (!["inf","cav","art","eng"].includes(arm)) return null;
    const text=name+" "+detail;
    const labels=text+" "+(group.label||"");
    const battle=field?.battle||"";
    const noCrew="The field record lists the guns without a separate crew strength.";
    if (!field && arm==="eng" && /Volunteer Engineers/i.test(name))
      return chart("U.S. volunteer engineer company",
        {Captain:1,"First lieutenant":1,"Second lieutenant":1,"Enlisted men":91},
        "This example pairs the 91 men per company reported in Engineering News with the three officer positions listed for Company A, 3rd U.S. Volunteer Engineers.",
        volunteers,engineerRoster);
    if (!field && arm==="art" && /Astor Battery/i.test(name)) {
      const m=reported({Officers:3,"Enlisted men":98},"The battery mustered in New York on 1 June 1898 with three officers and 98 enlisted men.",astor,mountain);
      m.title="Astor Battery at muster";
      return equipment(m,"hotchkiss",6,"The battery carried six 3-inch Hotchkiss mountain guns.");
    }
    if (field && arm==="art") {
      if (name==="3rd U.S. Artillery" && battle==="Battle of Manila") {
        const m = establishment("art",true);
        m.title = "Heavy battery on foot";
        m.sources.push(manila);
        return equipment(m,"coast",0,"These batteries served on foot in the trenches. The artillerymen carry rifles in the diagram.");
      }
      if (/Gatling Gun Detachment/i.test(name) && /San Juan/i.test(battle))
        return equipment(reported({},noCrew,parker),"gatling",3,
          "Parker brought three Gatlings into action beyond the ford. Lt. Miley took charge of the fourth gun and its crew.");
      if (/Hotchkiss/i.test(name) && /Las Gu[aá]simas/i.test(battle))
        return equipment(reported({},noCrew,bigelow),"hotchkiss",3,
          "Capt. Watson’s men from the 10th Cavalry brought four mountain guns and fired three.");
      if (/Batteries A and B, Utah/i.test(name) && /Manila/i.test(battle))
        return equipment(reported({},noCrew,manila),"field",7,
          "The assault order assigned seven guns from the two Utah batteries to the trenches. The figure covers both batteries together.");
      if (/Webb.*Utah artillery detachment/i.test(name) && /Manila/i.test(battle))
        return equipment(reported({Lieutenant:1,Artillerymen:30},
          "Lt. W. C. Webb led two details of 15 men each from Utah Batteries A and B.",manila),"field",2,
          "Webb’s detachment served two 3-pounder naval pieces. The gun silhouettes are illustrative.");
    }

    // A formation's total must never be copied onto each subordinate company.
    const single=field && group.count===1 && !/\b(?:batteries|companies|troops|squadron|combined|regimental total)\b/i.test(text);
    const strength=single && /(?:^|[\s(])(?:(\d+) officers? (?:and |& )?)?(\d+) (?:enlisted )?(?:men|personnel)\b/i.exec(text);
    const count=single && arm==="art" && /(?:^|[\s(])(\d+) (?:guns?|pieces?)\b/i.exec(text);
    // The parent regiment describes both types. The selected battery group takes precedence.
    const light=group.light || /\blight\b/i.test(group.label);
    const siege=!light && !group.heavy && /\bsiege\b/i.test(labels);
    const heavy=!light && !siege && (group.heavy || /\b(?:heavy|garrison|(?:sea)?coast(?:al)?)\b/i.test(labels));
    let m;
    if (strength || count) {
      const roles=strength ? (strength[1] ? {Officers:+strength[1],"Enlisted men":+strength[2]} : {Personnel:+strength[2]}) : {};
      m=reported(roles,strength ? "The diagram follows the personnel count in the field return." : noCrew);
    } else {
      m=establishment(arm,heavy||siege);
      if (field) m.description+=" Actual strength in the field could be lower.";
    }
    if (arm==="cav") {
      const mounted=/\b2nd U\.S\. Cavalry\b/i.test(name);
      const campaign=/Las Gu[aá]simas|Santiago|San Juan (?:Hill|Heights)|Kettle Hill/i.test(battle+" "+context);
      m.dismounted=!!field && (/\bdismounted\b|\bon foot\b/i.test(labels+" "+context) ||
        (campaign && !mounted && !/\bmounted\b/i.test(labels)));
      if (m.dismounted) {
        m.description+=" The troopers fought on foot.";
        if (campaign) m.sources.push(cuba);
      } else if (mounted && field && (campaign || /El Caney/i.test(battle))) {
        m.description+=" Troops A, C, D and F of the 2nd U.S. Cavalry served mounted in Cuba.";
        m.sources.push(second);
      }
    }
    if (arm!=="art") return m;
    const type=heavy ? "coast" : siege ? "siege" : "field";
    if (count) {
      if (/3\.2-inch\b/i.test(detail)) m.sources.push(fieldGuns);
      return equipment(m,type,+count[1],"The diagram shows the gun count in the field record.");
    }
    if (siege) return equipment(m,type,0,"The record gives no separate siege gun count.");
    m.sources.push(heavy ? fort : fieldGuns);
    return equipment(m,type,heavy ? 2 : 4,heavy ?
      "The two guns illustrate Battery Cranston’s 10-inch disappearing guns in 1898. Armament varied by post." :
      "Four 3.2-inch guns illustrate the field batteries equipped at Chickamauga in 1898.",true);
  }
  return {model};
})();
