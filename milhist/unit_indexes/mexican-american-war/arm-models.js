// U.S. company establishments during the war. Field returns supply actual
// strengths and armament when known. The annual view uses wartime figures.
window.armModels1846 = (() => {
  "use strict";
  const statute = (label,volume,page) => [label,
    "https://www.govinfo.gov/content/pkg/STATUTE-"+volume+"/pdf/STATUTE-"+volume+"-Pg"+page+".pdf"];
  const dragoons = statute("Act of March 2, 1833 · Dragoon company officers and trades",4,"652");
  const prewar = statute("Act of August 23, 1842 · Peacetime company strengths",5,"511-2");
  const increase = statute("Act of May 13, 1846 · Wartime ceiling of 100 privates",9,"11");
  const volunteers = statute("Act of May 13, 1846 · Volunteer service, §§ 3–6",9,"9-2");
  const batteries = ["U.S. Army · The Organizational History of Field Artillery, pp. 41–44",
    "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/O%20titles%20PDF/CMH_60-16-1.pdf?ver=mFIbIgH5kJI%3D#page=61"];
  const light = ["National Park Service · A Thunder of Cannon, U.S. field batteries",
    "https://irma.nps.gov/DataStore/FileSource/Get/2198457?filename=Palo_Alto_Battlefield_NHS_A_Thunder_of_Cannon.pdf#page=29"];

  // Use the opening day of a battle spanning several days. The undated
  // Texas frontier return for May 1846 describes the outbreak of hostilities.
  function companyDate(year,field) {
    if (!field?.date || field.muster) return year*10000+1231;
    const months = "January February March April May June July August September October November December".split(" ");
    const month = months.findIndex(m=>field.date.includes(m))+1;
    return year*10000+month*100+(parseInt(field.date,10)||1);
  }

  function model(year,code,arm,key="",name="",field) {
    if (arm!=="art" && arm!=="cav") return null;
    const {refs} = window.musters1846;
    const date = companyDate(year,field);
    const local = code!=="US" || field?.muster;
    const artillery = arm==="art";
    const rifles = !artillery && !local && (/^(?:US:)?cav-reg$/.test(key) || /mounted riflemen/i.test(name));
    const third = !artillery && !local && (/-3$/.test(key) || /3rd\b.*dragoons/i.test(name));
    const marchAct = !local && date>=18470303;
    const privates = local || (rifles && !marchAct) ? 64 : date<18460513 ? (artillery ? 42 : 50) : 100;
    const roles = {
      Captain:1, ...(artillery ? {"First lieutenants":2} : {"First lieutenant":1}),
      "Second lieutenant":1, Sergeants:4, Corporals:4,
      ...(artillery ? {Artificers:2,Musicians:2} :
        {Buglers:2,...(rifles ? {Farrier:1,Blacksmith:1} : {"Farrier and blacksmith":1})}),
      ...(marchAct ? {Teamsters:2} : {}), Privates:privates
    };
    const total = Object.values(roles).reduce((sum,n)=>sum+n,0);
    let title, description, sources;
    if (local) {
      title = artillery ? "Volunteer artillery company" : "Volunteer cavalry company";
      description = artillery ?
        "This example uses regular artillery officers and specialists with the volunteer allowance of 64 privates. State organizations varied." :
        "The May 1846 volunteer plan assigned 64 privates, two buglers and one man who served as both farrier and blacksmith.";
      sources = artillery ? [volunteers,refs.artillery,refs.volunteer] : [refs.volunteer];
      if (date>=18460618) {
        description+=" From June 18, 1846, volunteer companies could have up to 100 privates and an additional second lieutenant.";
        sources.push(refs.officers);
      }
    } else if (rifles) {
      title = "Mounted rifle company";
      description = "The May 19, 1846 act provided 64 privates and separate posts for a farrier and a blacksmith.";
      sources = [refs.mounted];
      if (marchAct) {
        description+=" In March 1847 Congress extended the wartime ceiling of 100 privates to the mounted riflemen.";
        sources.push(increase);
      }
    } else {
      title = artillery ? "Regular artillery company" : "Regular dragoon company";
      sources = [artillery ? refs.artillery : dragoons,prewar];
      if (third) sources.push(refs.expansion);
      if (date<18460513) {
        description = "The 1842 establishment still applied at the outbreak of war, with "+privates+" privates per company.";
      } else {
        description = "The model uses the wartime maximum of 100 privates authorized on May 13, 1846. Field strengths varied.";
        sources.push(increase);
      }
    }
    if (marchAct) {
      description+=" The March 3, 1847 act added two teamsters per company.";
      if (third) description+=" The 3rd Dragoons could also appoint an extra second lieutenant. This example retains the original officers.";
      sources.push(refs.march);
    }
    const result = {title,roles,total,description,sources};
    if (artillery) {
      // The gun count includes howitzers. Taylor used four pieces for
      // most of the war, despite the brief six-piece plan in May 1846.
      result.guns = date>=18460513 && date<18460601 ? 6 : 4;
      result.howitzers = 2;
      sources.push(batteries,light);
    }
    return result;
  }
  return {model};
})();
