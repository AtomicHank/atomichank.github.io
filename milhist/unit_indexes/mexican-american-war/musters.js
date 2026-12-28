// The War Department's Table A distinguishes numbers present from aggregate
// strength. Table C counts recruits over time, including replacements.
window.musters1846 = (() => {
  "use strict";
  const gov = "https://www.govinfo.gov/content/pkg/";
  const report = gov + "SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf";
  const tableA = ["War Department · Executive Document 62, Table A and remarks, pp. 10–14",report+"#page=10"];
  const tableC = ["War Department · Executive Document 62, Table C, pp. 28–55",report+"#page=28"];
  const act = (page,text) => [text,gov+"STATUTE-9/pdf/STATUTE-9-Pg"+page+".pdf"];
  const refs = {
    tableA,tableC,
    regular:["U.S. Army · The Regular Army Before the Civil War, pp. 9–16",
      "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/R%20Pdf/CMH%20Pub%2075-1%20-%20The%20Regular%20Army%20Before%20the%20Civil%20War.pdf?ver=uaBFdE2emphCElSVKxj8sQ%3D%3D#page=15"],
    volunteer:["War Department · Organization of volunteer corps, May 1846, pp. 7–9",
      "https://lldc.mainelegislature.org/Open/Rpts/PubDocs/PubDocs1847/PD1847_00G.pdf#page=7"],
    officers:act("17","Act of June 18, 1846 · Volunteer officers and battalion staff"),
    mounted:act("13","Act of May 19, 1846 · Regiment of Mounted Riflemen"),
    expansion:act("123-2","Act of February 11, 1847 · Ten wartime regiments and additional staff"),
    march:act("184","Act of March 3, 1847 · Subalterns, mounted troops and artillery"),
    artillery:["U.S. Army · The Organizational History of Field Artillery, Table 4",
      gov+"GOVPUB-D114-PURL-gpo89275/pdf/GOVPUB-D114-PURL-gpo89275.pdf#page=53"],
    flags:["Smithsonian Institution · Dates of the United States flags","https://www.si.edu/spotlight/flag-day/flag-facts"]
  };
  const ordinal = n=>n+(n>=11 && n<=13 ? "th" : ["th","st","nd","rd"][n%10] || "th");
  const regulars = [];
  function add(y,name,branch,note,key,ref) {
    regulars.push([y,1848,name,branch,note,key,ref]);
  }
  for (let n=1;n<=16;n++) {
    add(n<=8 ? 1846 : 1847,ordinal(n)+" U.S. Infantry","Infantry",n<=8 ?
      "One of the eight Regular Army infantry regiments in service at the outbreak of war." :
      "Congress raised this regiment in 1847 for the duration of the war. The Army discharged it in 1848.",
      "inf-reg-"+n,n<=8 ? refs.regular : refs.expansion);
  }
  add(1847,"U.S. Voltigeurs and Foot Riflemen","Riflemen",
    "One of the nine infantry regiments raised in 1847. The regiment served as skirmishers on foot. Ordnance troops manned the rocket and mountain howitzer battery.",
    "light-reg",refs.expansion);
  for (let n=1;n<=4;n++) {
    add(1846,ordinal(n)+" U.S. Artillery","Artillery",
      "Artillery companies served at the guns and on foot. The regiment expanded from ten companies to twelve in March 1847.",
      "art-reg-"+n,refs.artillery);
  }
  for (let n=1;n<=3;n++) {
    add(n===3 ? 1847 : 1846,ordinal(n)+" U.S. Dragoons","Dragoons",n===3 ?
      "The 3rd Dragoons joined the temporary establishment in 1847 and left service after the war." :
      "The regiment was part of the Regular Army before the war. Its companies often operated in separate detachments.",
      "cav-reg-"+n,n===3 ? refs.expansion : refs.regular);
  }
  add(1846,"U.S. Regiment of Mounted Riflemen","Mounted riflemen",
    "Congress authorized ten companies on May 19, 1846. The regiment also fought on foot in Scott’s campaign.","cav-reg",refs.mounted);
  add(1846,"Company of Sappers, Miners and Pontoniers","Engineers",
    "Congress organized the company in May 1846. It served with the Corps of Engineers.",
    "eng-co",act("12","Act of May 15, 1846 · Engineer company"));

  const names = new Map(regulars.map(r=>[r[5],r[2]]));
  const group = (name,rows)=>[[name],rows];
  const format = n=>n.toLocaleString("en-US");
  function frontier(key,n,officers,men) {
    return [names.get(key),n+" companies · "+officers+" officers and "+men+" men present","US:"+key];
  }
  function reported(key,officers,men,total,name=names.get(key)) {
    return [name,officers+" officers and "+format(men)+" men present · "+format(total)+" on rolls","US:"+key];
  }
  const returns = [{
    year:1846,date:"May 1846",kind:"return",battle:"Texas frontier",
    title:"Regulars at the outbreak of hostilities",
    note:"The War Department counted 73 companies on the frontier. Its figures include officers and men present. The rolls also carried absentees.",
    sources:[tableA],
    groups:[
      group("General staff",[["General staff","20 officers present","US:hq"]]),
      group("Dragoons and artillery",[frontier("cav-reg-2",7,13,253),frontier("art-reg-1",4,17,288),
        frontier("art-reg-2",4,13,185),frontier("art-reg-3",4,12,187),frontier("art-reg-4",4,11,169)]),
      group("Infantry",[frontier("inf-reg-3",10,25,372),frontier("inf-reg-4",10,23,295),
        frontier("inf-reg-5",10,18,370),frontier("inf-reg-7",10,30,345),frontier("inf-reg-8",10,27,375)])
    ]
  },{
    year:1846,date:"20 October 1846",kind:"return",battle:"Army of the Center",
    file:"846ujaa.pdf",title:"Brig. Gen. John E. Wool’s expedition",
    note:"The return lists 1,600 Illinois volunteers under Col. John J. Hardin. It gives a combined strength for the two regiments.",
    sources:[tableC],
    groups:[
      group("Headquarters · Brig. Gen. John E. Wool",[
        ["Inspector general","Col. Churchill","US:hq",1],["Quartermaster","Capt. Cross","US:hq",1],
        ["Engineer","Capt. W. D. Fraser","US:eng-det",1]]),
      group("Regulars",[["U.S. Dragoons","Col. Harney · 5 companies · 300 men","US:cav-det",1],
        ["Washington’s artillery company","Capt. Washington · 100 men","US:art-co",1],
        ["6th U.S. Infantry","Capt. Bonneville · 2 companies · 100 men","US:inf-reg-6",1]]),
      group("Volunteers",[["1st Arkansas Mounted Volunteers","Col. Yell · 750 men","AR:cav-reg-1",1],
        ["1st Illinois Volunteer Infantry","Col. Hardin","IL:inf-reg-1",1],
        ["2nd Illinois Volunteer Infantry","Included in the Illinois total","IL:inf-reg-2",1],
        ["Kentucky cavalry company","Capt. Williams · 90 men","KY:cav-co",1]])
    ]
  },{
    year:1847,date:"31 December 1847",kind:"return",battle:"Regular Army strength",
    title:"Regular forces in Mexico, New Mexico and California",
    note:"The War Department compiled its latest available returns, some dating to October. The rolls include absentees. The figures for personnel present exclude those absentees.",
    sources:[tableA],
    groups:[
      group("Staff and technical services",[reported("hq",136,0,136,"General staff"),
        reported("eng-det",2,42,55,"Engineers"),reported("art-det",2,145,147,"Ordnance")]),
      group("Dragoons and mounted riflemen",[reported("cav-reg-1",16,719,804),reported("cav-reg-2",15,513,682),
        reported("cav-reg-3",24,620,856),reported("cav-reg",28,497,717)]),
      group("Artillery",[[14,752,897],[13,599,791],[18,877,1011],[20,854,1037]].map((a,i)=>reported("art-reg-"+(i+1),...a))),
      group("Infantry · Original establishment",[[13,494,538],[16,651,783],[18,587,800],[14,493,706],
        [15,436,660],[17,494,589],[17,617,916],[19,632,765]].map((a,i)=>reported("inf-reg-"+(i+1),...a))),
      group("Infantry · Wartime regiments",[...[[14,370,615],[27,911,986],[24,441,717],[21,606,823],
        [25,678,785],[20,419,663],[23,631,838],[25,882,1086]].map((a,i)=>reported("inf-reg-"+(i+9),...a)),
        reported("light-reg",15,608,797)]),
      group("Other personnel",[reported("inf-det",15,233,309,"United States Marines"),["Unattached recruits","693 present","US:inf-det"]])
    ]
  }];

  function register(roster) {
    const army = roster.states.US;
    const volunteers = Object.entries(roster.states).map(([code,state])=>[code,state.name,state.units.slice()]);
    const refIndex = new Map();
    for (const [a,b,name,service,detail,key,ref] of regulars) {
      if (!refIndex.has(ref)) refIndex.set(ref,roster.sources.push(ref)-1);
      army.units.push([a,b,name,service,detail,key,refIndex.get(ref)]);
    }
    army.units.sort((a,b)=>(a[3]==="Volunteers")-(b[3]==="Volunteers"));
    for (const year of [1846,1847]) {
      const groups=[];
      for (const [code,name,units] of volunteers) {
        const rows=[];
        for (const [a,,title,,,key,ref,count,strength,mustered] of units) {
          if (a!==year) continue;
          const n=Array.isArray(count) ? count.reduce((a,b)=>a+b,0) : count;
          const description = mustered ? mustered+" men at muster" : n+(n===1 ? " company" : " companies");
          rows.push([title,description+" · "+format(strength)+" enrolled in all",code+":"+key,null,null,roster.sources[ref]]);
        }
        if (rows.length) groups.push(group(code==="US" ? "Mormon and remustered volunteers" : name,rows));
      }
      returns.push({year,date:(year===1846 ? "May" : "January")+"–December "+year,kind:"return",battle:"Volunteer musters",muster:true,
        title:"Volunteer commands by year of entry and origin",
        note:"These commands first entered service in "+year+". The totals include subsequent recruits through the reporting period. They measure enrollment over time. Individual battle returns show strength in the field.",
        file:"846uxab.pdf",sources:[tableC],groups});
    }
    return returns;
  }
  return {register,refs};
})();
