"use strict";
window.coldWar = {
  eras: {
    early: {
      title: "Early Cold War", start: 1946, end: 1976, home: "cold-war.html",
      lead: "U.S. Army units outside Korea and Vietnam.",
      scope: "Stations generally reflect year-end service outside Korea and Vietnam.",
      example: "3ID", comparisons: [[1955,"3 infantry regiments"],[1960,"5 battle groups"],[1964,"3 brigade headquarters"]]
    },
    late: {
      title: "Late Cold War", start: 1977, end: 1990, home: "cold-war.html?era=late",
      lead: "Trace the U.S. Army’s changing organization and home stations through the end of 1990.",
      scope: "Stations identify home headquarters, including units stationed overseas. Deployments may take a unit away from its home station.",
      example: "9ID", comparisons: [[1979,"Infantry division"],[1982,"High Technology Test Bed"],[1989,"Motorized division with the 81st Infantry Brigade"]]
    },
    drawdown: {
      title: "Post-Cold War Army", start: 1990, end: 2001, home: "cold-war.html?era=drawdown",
      lead: "Trace the drawdown from 18 active divisions to 10, the Force XXI experiments and the first steps toward Stryker brigades.",
      scope: "Home stations reflect year-end records through 2000. The final chart shows the Army on 10 September 2001.",
      example: "3ID",
      reflagging: [
        ["Würzburg, Germany","3ID","1ID"],
        ["Fort Stewart, Georgia","24ID","3ID"],
        ["Fort Hood, Texas","2AD","4ID"]
      ]
    },
    gwot: {
      title: "Global War on Terror", start: 2001, end: 2021, home: "cold-war.html?era=gwot",
      lead: "Follow the Army from 11 September 2001 through the withdrawal from Afghanistan. See how divisions reorganized around brigade combat teams.",
      scope: "Charts show year-end home stations. Units that deployed to Afghanistan, Iraq or other theaters remain under their home headquarters.",
      example: "3ID",
      comparisons: [[2001,"Before modular reorganization"],[2007,"Brigade combat teams during the Iraq surge"],[2021,"After brigade consolidation"]]
    }
  },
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
    },
    {
      key: "total-force", title: "Total Force", start: 1977, end: 1979, icon: "1CD",
      lead: "Active divisions, Guard round-out brigades and the Army Reserve’s training mission.",
      focus: "The Army paired some active divisions with National Guard brigades that would complete their wartime organization. Compare the divisions at their home stations with the Guard units earmarked to join them.",
      source: ["Maneuver and Firepower · The Total Army, tables 35–36", "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter13.htm"]
    },
    {
      key: "division-86", title: "Division 86", start: 1980, end: 1982, icon: "9ID",
      lead: "New designs for heavy divisions and experiments with mobile infantry at Fort Lewis.",
      focus: "As planners developed Division 86 for the heavy forces, the 9th Infantry Division tested new tactics and equipment at Fort Lewis. The Army published its AirLand Battle doctrine in 1982.",
      source: ["Maneuver and Firepower · Division 86 and AirLand Battle", "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter14.htm"]
    },
    {
      key: "excellence", title: "Army of Excellence", start: 1983, end: 1986, icon: "10ID",
      lead: "Heavy divisions modernize as new light infantry divisions join the force.",
      focus: "Heavy divisions began reorganizing around new equipment. The Army activated the 10th Mountain Division at Fort Drum and the 6th Infantry Division in Alaska. The Guard’s 29th Infantry Division returned as a light formation.",
      source: ["Maneuver and Firepower · Heavy and light divisions", "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter14.htm"]
    },
    {
      key: "force-1989", title: "Heavy and Light Forces", start: 1987, end: 1989, icon: "3AD",
      lead: "Heavy forces in Europe, light infantry and the 1989 division charts down to company level.",
      focus: "Compare the 18 active divisions in 1989 with the Guard’s 10 combat divisions and the Reserve’s 12 training divisions. Open a 1989 combat unit to see its company, troop and battery diagrams.",
      source: ["Maneuver and Firepower · Divisions and brigades, tables 37–38", "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter14.htm"]
    },
    {
      key: "home-stations", title: "Army Home Stations", start: 1990, end: 1990, icon: "42ID",
      lead: "Active and reserve formations at their U.S. and overseas home stations.",
      focus: "Follow the Regular Army, National Guard and Army Reserve in 1990. Units appear under their home headquarters even when they deployed overseas.",
      source: ["Department of the Army Historical Summary · FY 1990–91, force structure", "https://history.army.mil/portals/143/Images/Publications/catalog/101-22.pdf#page=77"]
    },
    {
      era: "drawdown", key: "initial-reductions", title: "Initial Reductions", start: 1990, end: 1991, icon: "1AD",
      lead: "Compare the 1990 force with the first division cuts and the return of troops from the Gulf.",
      focus: "The Army began the drawdown with 18 active divisions. At Fort Lewis the 9th Infantry Division inactivated in 1991. In Texas the 2nd Armored Division headquarters fell to zero strength while its designation remained on the rolls.",
      source: ["Department of the Army Historical Summary · FY 1990–91, division changes", "https://history.army.mil/portals/143/Images/Publications/catalog/101-22.pdf#page=76"]
    },
    {
      era: "drawdown", key: "consolidation", title: "Division Consolidation", start: 1992, end: 1994, icon: "42ID",
      lead: "Fewer divisions in Europe, a smaller National Guard and new Army Reserve exercise commands.",
      focus: "The Army reduced its presence in Germany. In the Northeast, the Guard consolidated the 26th Infantry, 42nd Infantry and 50th Armored Divisions under the 42nd. The Army Reserve reorganized its training and exercise missions.",
      source: ["Department of the Army Historical Summary · FY 1993, Guard and Reserve changes", "https://history.army.mil/LinkClick.aspx?fileticket=3X6bn3WKXtI%3D&portalid=143#page=53"]
    },
    {
      era: "drawdown", key: "reflagging", title: "The Ten-Division Army", start: 1995, end: 1996, icon: "3ID",
      lead: "Follow the division flags that changed hands in Germany, Georgia and Texas.",
      focus: "The Army kept ten active division designations. At several posts, soldiers stayed in place as their formations took on new names and insignia. Compare the headquarters at each station before and after the 1996 changes.",
      source: ["U.S. Army Center of Military History · Reflagging the Army", "https://history.army.mil/Portals/143/UnitHistory/Reflagging%20the%20Army.pdf#page=32"]
    },
    {
      era: "drawdown", key: "force-xxi", title: "Force XXI", start: 1997, end: 1999, icon: "4ID",
      lead: "Digital communications in the 4th Infantry Division and peacekeeping in Bosnia and Kosovo.",
      focus: "In March 1997, Task Force XXI tested digital equipment at Fort Irwin. Follow the 4th Infantry Division at Fort Hood and the divisions that sent troops to the Balkans. In 1999 Task Force Falcon joined the NATO force in Kosovo.",
      source: ["Department of the Army Historical Summary · FY 1997, Task Force XXI", "https://history.army.mil/portals/143/Images/Publications/catalog/101-28-1.pdf#page=105"],
      related: [["U.S. Army Center of Military History · Operation Joint Guardian in Kosovo", "https://history.army.mil/portals/143/Images/Publications/catalog/70-109-1.pdf#page=18"]]
    },
    {
      era: "drawdown", key: "army-transformation", title: "Army Transformation", start: 2000, end: 2001, icon: "2ID",
      lead: "The first interim brigades at Fort Lewis and the Army’s home-station MTOE on 10 September 2001.",
      focus: "At Fort Lewis, two brigades began converting to a more mobile force. Their wheeled armored vehicles would become known as Strykers. Compare December 2000 with the last prewar chart, dated 10 September 2001.",
      source: ["Department of the Army Historical Summary · FY 2001, the first interim brigades", "https://history.army.mil/portals/143/Images/Publications/catalog/101-32-1.pdf#page=33"]
    },
    {
      era: "gwot", key: "opening-campaigns", title: "Afghanistan and Iraq", start: 2001, end: 2003, icon: "10ID",
      lead: "The response to 11 September, the Afghanistan campaign and the invasion of Iraq.",
      focus: "The first chart covers the Army at the end of 2001, after operations in Afghanistan began in October. Compare the 10th Mountain Division at Fort Drum with the 3rd Infantry Division at Fort Stewart as the Army entered Iraq in 2003.",
      source: ["U.S. Army Center of Military History · Operation Enduring Freedom", "https://history.army.mil/Publications/Publications-Catalog/Operation-ENDURING-FREEDOM-2001/"],
      related: [["New York Army National Guard · 42nd Infantry Division history and the World Trade Center response","https://dmna.ny.gov/arng/42div/?id=history"]]
    },
    {
      era: "gwot", key: "modular-army", title: "The Modular Army", start: 2004, end: 2006, icon: "3ID",
      lead: "Divisions reorganize around infantry, heavy and Stryker brigade combat teams.",
      focus: "The 3rd Infantry Division was among the first to reorganize. Brigade combat teams gained their own reconnaissance, artillery and support units. Open a brigade to compare its battalions and companies.",
      source: ["Department of the Army Historical Summary · FY 2004, modular brigades", "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/DAHSUM/PDF/cmhPub_101-35-1.pdf?ver=RIdDk2yrLOVYQt6CCrtE4Q%3D%3D#page=39"]
    },
    {
      era: "gwot", key: "surge", title: "Iraq and Afghanistan Surges", start: 2007, end: 2011, icon: "101ID",
      lead: "Brigade rotations, increased deployments and the 2011 withdrawal from Iraq.",
      focus: "During the Iraq surge, the 2nd Brigade Combat Team of the 3rd Infantry Division fielded two maneuver battalions. Compare its structure with that of a light infantry or Stryker brigade as the Army increased its presence in Afghanistan.",
      source: ["U.S. Army Center of Military History · The Surge, 2006–2008", "https://history.army.mil/portals/143/Images/Publications/catalog/78-1.pdf#page=22"]
    },
    {
      era: "gwot", key: "brigade-reorganization", title: "Brigade Reorganization", start: 2012, end: 2015, icon: "1AD",
      lead: "Fewer brigade headquarters and a third maneuver battalion in the remaining infantry and armored brigades.",
      focus: "The Army announced its restructuring in 2013. As brigades inactivated, the remaining infantry and armored brigades gained a third maneuver battalion. Brigade engineer battalions took over many of the duties of special troops battalions.",
      source: ["U.S. Army · Brigade combat team reductions and reorganization", "https://www.army.mil/article/106373"]
    },
    {
      era: "gwot", key: "advise-and-assist", title: "Advisory Missions and Withdrawal", start: 2016, end: 2021, icon: "82ID",
      lead: "Advisory missions in Iraq and Afghanistan through the Kabul evacuation in 2021.",
      focus: "Follow the Army’s home-station organization through the final years of the Afghanistan campaign. Elements of the 82nd Airborne Division helped secure the Kabul evacuation in August 2021. The last chart shows the Army that December.",
      source: ["Department of the Army Historical Summary · FY 2021, withdrawal from Afghanistan", "https://history.army.mil/portals/143/Images/Publications/catalog/101-52-1.pdf#page=62"]
    }
  ],
  // The two indexes share a 1990 roster. Old year-only links open Late Cold War.
  eraOf(period) {
    return this.eras[period.era] || (period.start < this.eras.late.start ? this.eras.early : this.eras.late);
  },
  periodsFor(era) {
    return this.periods.filter(p=>this.eraOf(p) === era);
  },
  // 1990 is a shared roster. In 2001 there are two different cutoffs.
  recordsIn(era) {
    return this.rows.filter(r => r.from <= era.end && r.to >= era.start &&
      r.collection.startsWith("gwot-") === (era === this.eras.gwot));
  },
  rows: [],
  add(collection, sources, rows) {
    for (const row of rows) {
      const refs = row.refs ? row.refs.map(i => sources[i]) : sources;
      this.rows.push({ ...row, collection, sources: refs });
    }
  }
};
