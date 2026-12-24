// Mid-Atlantic and southern establishments that differed from the standard line.
(() => {
  const ranks = (names, titles = ["Colonel","Lieutenant colonel","Major"]) =>
    names.map((value,i) => [titles[i],value]);
  const militia = ["New York State Library, Public Papers of George Clinton, militia organization",
    "https://nysl.ptfs.com/aw-server/rest/product/purl/NYSL/s/4b40fa1d-e103-4c08-984f-edc4a977cfff#page=152"];
  const njPlan = ["Continental Congress, New Jersey establishment of 9 October 1775",
    "https://tile.loc.gov/storage-services/service/ll/llscd/lljc003/lljc003.pdf#page=24"];
  const maryland = "https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000018/html/am18--";
  const virginia = "https://www.2va.org/2VA%20History001.pdf#page=";
  const mdCompanies = [
    ["John Hoskins Stone","John Kidd","Benjamin Chambers","James Farnandis"],
    ["Patrick Sim","Alexander Murray","Henry Chew Gaither","Walter Brooke Cox"],
    ["Barton Lucas","William Sterrett","William Ridgely","Peter Brown"],
    ["Daniel Bowie","Joseph Butler","Edward Prall","William Courts"],
    ["Nathaniel Ramsay","Levin Winder","David Plunket","John Gassaway"],
    ["Peter Adams","Nathaniel Ewing","Walker Muse","John Jordan"],
    ["John Day Scott","Thomas Harwood","Thomas Goldsmith","James Peale"],
    ["Samuel Smith","Alexander Roxburgh","Joseph Ford","Bryan Philpot"],
    ["Benjamin Ford","John H. Beanes","Hatch Dent Jr."]
  ];
  const njNames = [
    ["Joseph Morris","Silas Howell","John Conway","John Polhemus","Joseph Meeker","Andrew M’Mires","Elias Longstreet","Daniel Piatt"],
    ["William Faulkner","Joseph Brearley","James Lawrie","William Shute","Richard Howell","John B. Scott","Joseph Stout","Archibald Shaw"]
  ];
  function replace(unit, data) {
    for (const key of Object.keys(unit)) delete unit[key];
    Object.assign(unit, data);
  }
  window.warRosters.add((code, year, row, unit, date, period) => {
    if (!["DE","GA","MD","NJ","NY","VA"].includes(code)) return;
    const [, , name, service, detail] = row;
    const n = parseInt(name,10);
    if (code === "MD" && year === 1776) {
      if (service === "Continental Army") {
        const roles = {Captain:1,Lieutenants:2,Ensign:1,Sergeants:4,Corporals:4,Musicians:2,Privates:60};
        replace(unit, {
          count:9, roles, strength:"670 company positions",
          staff:ranks(["William Smallwood","Francis Ware","Mordecai Gist"]),
          summary:"Smallwood’s battalion assembled six companies in Annapolis and three in Baltimore. The chart follows the Maryland State Archives roster for the Brooklyn campaign.",
          companies:mdCompanies.map(([captain, first, second, ensign], i) => ({
            captain, officers:[["1st Lt.",first],["2nd Lt.",second],["Ensign",ensign]].filter(a => a[1]),
            roles:i === 8 ? {...roles,Privates:64} : roles
          })),
          companyTitle:"Companies 1–8 · 74 personnel",
          companyNote:"The 9th Company had four more privates, bringing its authorized strength to 78.",
          note:"Maryland’s independent companies served separately. The Maryland 400 project lists the men associated with each company and records their service at Brooklyn.",
          sources:[["Maryland State Archives, company officers and biographies","https://msamaryland400.com/biographies/"],
            ["Maryland State Archives, 1776 company establishments","https://msamaryland400.com/2018/04/06/whats-in-a-name-companies-regiments-and-battalions/"],
            ["Maryland State Archives, march to New York","https://msamaryland400.com/2013/07/10/237-years-ago/"]]
        });
      } else {
        const commander = ["Griffith","Hall","Ewing","Richardson"][n-1];
        const companies = n === 3 ? [{captain:"Uriah Forrest",title:"St. Mary’s County Company",
          officers:[["1st Lt.","William Bond"],["2nd Lt.","Moses Tabbs"],["Ensign","Edward Mattingley"]],note:"Mustered 28 July"}] : [];
        Object.assign(unit, {
          count:9, companies, staff:[["Battalion command",commander],["Brigade","Beall"]],
          summary:"Maryland raised four battalions and one additional company for the Flying Camp. The September return places this battalion under " + commander + ".",
          roles:{Captain:1,Lieutenants:2,Ensign:1}, partialRoles:true,
          companyNote:"The convention’s warrants assigned recruiting quotas to each officer. The chart shows the officer complement only.",
          note:"The convention authorized nine companies per battalion on 25 June. Service extended through 1 December unless Congress released the men earlier.",
          sources:[["Maryland Convention, Flying Camp resolves",maryland + "29.html"],["Maryland muster rolls, officer appointments",maryland + "30.html"]]
        });
      }
      return;
    }
    if (code === "DE" && service === "Continental Army" && year === 1776) {
      replace(unit, {
        count:8, staff:ranks(["John Haslet","Gunning Bedford","Thomas McDonough"]),
        companies:["Joseph Stidham","Nathan Adams","Samuel Smith","Charles Pope","Jonathan Caldwell","Henry Darby","Joseph Vaughan","David Hall"],
        roles:{Captain:1,Lieutenants:3,Sergeants:4,Corporals:4,"Drummer or trumpeter":1,Privates:68},
        summary:"John Haslet’s eight companies drew recruits from Kent, Sussex and New Castle Counties. The regiment joined Washington’s army in New York in August.",
        companyNote:"The diagram follows Delaware’s December 1775 authorization. The captains received commissions in January 1776.",
        note:"The Delaware Public Archives names the eight captains in its account of the campaign.",
        sources:[["Delaware Archives, Military Records, vol. 1","https://archivesfiles.delaware.gov/ebooks/Military_Records_Vol_1.pdf#page=19"],
          ["Delaware Public Archives, Delaware Troops with Washington","https://archivesfiles.delaware.gov/markers/pdfs/NCC-045-03.pdf#page=1"]]
      });
      return;
    }
    if (code === "NJ" && service === "Continental Army" && year === 1776 && n <= 2) {
      replace(unit, {
        count:8, roles:{Captain:1,Lieutenant:1,Ensign:1,Sergeants:4,Corporals:4,Privates:68},
        companies:njNames[n-1], staff:[["Original colonel",n === 1 ? "William Alexander" : "William Maxwell"],["Lieutenant colonel",n === 1 ? "William Winds" : "Israel Shreve"]],
        summary:"The " + (n === 1 ? "Eastern" : "Western") + " Battalion entered 1776 under New Jersey’s first establishment. Its eight companies enlisted for one year.",
        companyNote:"Congress specified a captain, lieutenant and ensign in October 1775. New Jersey also commissioned second lieutenants during recruitment.",
        note:"The list identifies the original companies by their founding captains. Command changed during the campaign.",
        sources:[njPlan,["William S. Stryker, New Jersey’s first establishment","https://upload.wikimedia.org/wikipedia/commons/a/ac/Official_register_of_the_officers_and_men_of_New_Jersey_in_the_revolutionary_war_%28IA_cu31924103073692%29.pdf#page=76"]]
      });
      return;
    }
    if (code === "GA" && name.includes("Horse Rangers")) {
      const count = year === 1776 ? 10 : 12;
      replace(unit, {
        count, countLabel:count + " troops", staff:[["Command","Lieutenant colonel commandant and major"],["Staff","Surgeon and paymaster"]],
        summary:"Georgia raised two troops of horse, expanded to four in June and joined the Continental Army with ten on 24 July 1776. The regiment expanded to twelve troops on 1 January 1777." +
          (year === 1780 ? " It was captured at Charleston on 12 May." : ""),
        companies:Array.from({length:count},(_,i) => ({title:"Troop " + (i+1),arm:"cav"})),
        roles:{Captain:1,Lieutenants:2,Sergeants:2,Privates:50}, caption:"1776 troop model",
        companyTitle:"Troop model · 55 personnel",
        companyNote:"Congress gave Georgia and South Carolina the same ranger establishment in July 1776. The model distributes the ten captains, twenty lieutenants, twenty sergeants and 500 privates evenly.",
        note:"Rangers could serve mounted or on foot. The troop diagrams use the July model even after the regiment expanded. They do not establish later troop strengths.",
        sources:[["Journals of the Continental Congress, 24 July 1776, pp. 606–607","https://upload.wikimedia.org/wikipedia/commons/5/52/Journals_of_the_Continental_Congress%2C_1774-1789_%28IA_journalscontinen05unit%29.pdf#page=199"]]
      });
      return;
    }
    if (code === "GA" && name === "Georgia State Legion") {
      Object.assign(unit, {count:2,countLabel:"2 arms · 200 authorized",staff:[["Command","James Jackson"]],
        companies:[{title:"Mounted contingent",arm:"cav",roles:{"Mounted men":100},number:""},{title:"Infantry contingent",arm:"inf",roles:{Infantry:100},number:""}],
        roles:{"Mounted men":100,Infantry:100},companyTitle:"Legion · 200 personnel",
        companyNote:"The two cards show the authorized arms of the legion. Company subdivisions are unknown.", notes:"",note:detail});
      return;
    }
    if (code === "VA" && name.includes("Guards")) {
      const early = year === 1779 && (period === "early" || (period !== "late" && date && !date.includes("December")));
      replace(unit, {
        count:early ? 9 : 7, early, switchPeriod:year === 1779 ? (early ? "From" : "Before") + " 10 December" : null,
        summary:"The regiment guarded prisoners at Albemarle Barracks near Charlottesville. It reduced from nine companies to seven on 10 December 1779 and disbanded in spring 1781.",
        staff:[["Duty","Prisoner guard"],["Station","Albemarle Barracks"]],
        roles:{Captain:1,Lieutenant:1,Ensign:1}, partialRoles:true, caption:"Officer model",
        companyNote:"The guard lineage establishes the company count. The diagrams illustrate a line company’s officer posts because enlisted totals are unavailable.",
        note:"The guard companies remained separate from the numbered Virginia line.",sources:[["Wright, infantry officer model","https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=147"]]
      });
      return;
    }
    if (service === "Continental Army") return;
    if (code === "VA") {
      const first = n === 1, second = n === 2;
      const companies = year === 1778 && second ? ["James Quarles","John Quarles","John Lee","John Dudley","Peter Bernard","Benjamin C. Spiller","Harry Dudley","Thomas Minor"] :
        second ? ["Harry Dudley","Augustine Tabb","Machen Boswell","John Hudson","William Long","James Moody","Nathaniel Welch","John McElhaney","John Lewis"] : [];
      Object.assign(unit, {
        count:first ? 10 : null, companies, staff:first ? [["Colonel","George Gibson"]] :
          second ? [["Field officer","William Brent"],["Major","John Lee"]] : [["Command","Charles Dabney"]],
        roles:{Captain:1,Lieutenant:1,Ensign:1}, partialRoles:true, caption:"Officer model",
        companyNote:"The diagrams illustrate the officer posts of an infantry company. Enlisted strengths are unknown.",
        note:first ? "The ten-company plan included a light company. Virginia sent this state regiment north in 1777. It returned to state service in 1779." :
          second ? (year === 1778 ? "These captains appear in the arrangement through April 1778. The regiment reorganized later that year." :
            "The appointments span September 1778 through 1779. The 10th Company’s captain is recorded only in 1781.") :
            "Surviving state troops served under Dabney at Yorktown. The chart illustrates one company without assigning a company count to his command.",
        sources:[["Virginia Military Organizations, Virginia State Line, pp. 112–113",virginia+"53"],
          [first ? "1st Virginia State Regiment" : "2nd Virginia State Regiment","https://en.wikipedia.org/wiki/" + (first ? "1st" : "2nd") + "_Virginia_State_Regiment"]]
      });
      if (first) companies[9] = {title:"Light Infantry Company",arm:"light"};
      return;
    }
    const leader = detail.match(/^Colonel (.+?) (?:led|commanded)/)?.[1] || name.split(" · ")[1] ||
      name.split("’")[0].match(/^[A-Za-z]+$/)?.[0];
    const dover = code === "DE" && name.includes("Kent County");
    const nj = name === "New Jersey State Regiment";
    Object.assign(unit, {
      staff:dover ? [["Light infantry captain","Thomas Rodney"]] :
        [["Command",name.startsWith("Duff") ? "Thomas Duff" : name.startsWith("Neill") ? "Henry Neill" : leader || "Unrecorded"]],
      count:nj ? 8 : null, companies:dover ? [{title:"Dover Light Infantry",captain:"Thomas Rodney",arm:"light"}] : [],
      roles:nj ? {Privates:78} : {Captain:1,Lieutenants:2,Ensign:1,Sergeants:4,Corporals:4,Clerk:1,Drummer:1,Fifer:1,Privates:68},
      partialRoles:nj, caption:nj ? "Private soldiers only" : "Militia example",
      companyTitle:nj ? "Each company · 78 privates" : "Militia company · example",
      companyNote:nj ? "The June 1776 levy called for eight companies per battalion. The diagrams show private soldiers only." :
        "The diagrams use Congress’s July 1775 militia recommendation, including approximately 68 privates. Local company sizes varied.",
      note:nj ? "The October return identifies this regiment in Heard’s brigade. The model follows the five-battalion levy for service through 1 December." :
        "The available sources identify the unit but do not establish its full set of companies. The illustration uses a period model.",
      sources:[nj ? ["History of Chatham, New Jersey, 1776 militia levies","https://upload.wikimedia.org/wikipedia/commons/3/35/History_of_Chatham%2C_New_Jersey_%28IA_historyofchatham00vand%29.pdf#page=77"] : militia]
    });
  });
})();
