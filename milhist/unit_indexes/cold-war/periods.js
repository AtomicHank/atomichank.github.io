"use strict";
window.coldWar = {
  periods: [
    {
      key: "occupation", title: "Occupation Army", start: 1946, end: 1949, icon: "1ID",
      lead: "Occupation forces in Europe and Japan, the U.S. Constabulary and the return of state divisions.",
      focus: "Follow the regiments that stayed overseas as the wartime Army demobilized. At home, states began rebuilding the National Guard and the Army organized its reserve divisions.",
      source: ["Maneuver and Firepower · The postwar Army", "https://history.army.mil/portals/143/Images/Publications/catalog/60-14.pdf#page=229"]
    },
    {
      key: "outside-korea", title: "Outside Korea", start: 1950, end: 1953, icon: "28ID",
      lead: "Guard mobilization, stateside training and the buildup of NATO forces in Europe.",
      focus: "The 28th and 43rd Infantry Divisions went to Europe during the Korean War. Look under the National Guard to follow them into federal service.",
      source: ["U.S. Army Mobilization and Logistics in the Korean War", "https://history.army.mil/portals/143/Images/Publications/catalog/70-19.pdf#page=54"]
    },
    {
      key: "early", title: "Early Cold War Army", start: 1954, end: 1956, icon: "3AD",
      lead: "Armored formations, regimental combat teams and Operation Gyroscope.",
      focus: "Under Operation Gyroscope, whole units rotated between the United States and overseas stations. Infantry regiments and armored combat commands gave those divisions different shapes.",
      source: ["Maneuver and Firepower · Changes after Korea", "https://history.army.mil/portals/143/Images/Publications/catalog/60-14.pdf#page=274"]
    },
    {
      key: "pentomic", title: "Pentomic Army", start: 1957, end: 1962, icon: "82ID",
      lead: "Five battle groups, the Berlin Crisis and the first mechanized conversions.",
      focus: "In a Pentomic infantry division, five battle groups reported directly to division headquarters. Compare the first four-company groups with the later five-company organization. Armored divisions retained their combat commands.",
      source: ["Army Lineage Series · The Pentomic battle group", "https://history.army.mil/portals/143/Images/Publications/catalog/60-3-1.pdf#page=107"]
    },
    {
      key: "road", title: "ROAD Army", start: 1963, end: 1967, icon: "3ID",
      lead: "Brigade headquarters, maneuver battalions and the spread of mechanized infantry.",
      focus: "Under the Reorganization Objective Army Divisions plan, commanders could shift battalions among three brigade headquarters. In Germany the 3rd, 8th and 24th Infantry Divisions traded their battle groups for brigades in 1963.",
      source: ["Forging the Shield · Transition to ROAD", "https://history.army.mil/portals/143/Images/Publications/catalog/45-3.pdf#page=471"]
    },
    {
      key: "outside-vietnam", title: "Outside Vietnam", start: 1968, end: 1972, icon: "8ID",
      lead: "Separate brigades, the reorganized National Guard and forces defending Europe.",
      focus: "The 1968 reorganization left the Guard with eight combat divisions and eighteen combat brigades. Follow the new separate brigades alongside the active formations in Europe and at home.",
      source: ["National Guard Bureau · Annual report, 1968", "https://www.nationalguard.mil/About-the-Guard/Historical-Publications/Annual-Reports/FileId/134541/#page=29"]
    },
    {
      key: "volunteer", title: "All-Volunteer Army", start: 1973, end: 1976, icon: "1CD",
      lead: "The end of the draft, the Total Force policy and the rebuilding of active divisions.",
      focus: "The Army moved to an all-volunteer force in 1973. Compare active formations with the Guard brigades and Army Reserve units that supported mobilization under the Total Force policy.",
      source: ["U.S. Army’s Transition to the All-Volunteer Force", "https://history.army.mil/Publications/Publications-Catalog/US-Armys-Transition-to-the-All-Volunteer-Force/"]
    }
  ],
  rows: [],
  add(collection, sources, rows) {
    for (const row of rows) {
      const refs = row.refs ? row.refs.map(i => sources[i]) : sources;
      this.rows.push({ ...row, collection, sources: refs });
    }
  }
};
