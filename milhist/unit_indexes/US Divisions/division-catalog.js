// Both pages load this catalog as a classic script so the index also works from file://.
const divisionCatalog = (() => {
  const groups = [
    {
      sectionId: "infantry",
      title: "Infantry Divisions",
      label: "Infantry",
      code: "ID",
      description: "The 1980s links include the 10th Mountain Division, both airborne divisions, and the Army Reserve training divisions.",
      numbers: Array.from({ length: 108 }, (_, index) => index + 1),
    },
    {
      sectionId: "armored",
      title: "Armored Divisions",
      label: "Armored",
      code: "AD",
      description: "The 1980s pages cover the 1st, 2nd, and 3rd Armored Divisions and the National Guard’s 49th and 50th Armored Divisions.",
      numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20, 22, 27, 30, 40, 48, 49, 50],
    },
    {
      sectionId: "cavalry",
      title: "Cavalry Divisions",
      label: "Cavalry",
      code: "CD",
      description: "The 1st Cavalry Division’s 1980s page shows its two active brigades and the National Guard units assigned to reinforce them.",
      numbers: [1, 2, 3, 21, 24, 61, 62, 63, 65, 66],
    },
  ];

  const reserveDivisions = [70, 76, 78, 80, 84, 85, 91, 95, 98, 100, 104, 108];

  function ordinal(number) {
    if (number % 100 >= 11 && number % 100 <= 13) return number + "th";
    return number + (["th", "st", "nd", "rd"][number % 10] || "th");
  }

  function divisionName(group, number) {
    const prefix = ordinal(number);
    if (group.code === "ID") {
      if (number === 82 || number === 101) return prefix + " Airborne Division";
      if (reserveDivisions.includes(number)) return prefix + " Division";
    }
    return prefix + " " + group.label + " Division";
  }

  // The card descriptions summarize the corresponding orders of battle.
  const wwi = {
    "1ID": "The 28th Infantry captured Cantigny in May 1918 as part of the 2nd Brigade.",
    "2ID": "The Army’s 3rd Infantry Brigade served alongside the 4th Marine Brigade in France.",
    "3ID": "The 30th and 38th Infantry defended the Marne together in the 6th Brigade.",
    "4ID": "The 7th and 8th Infantry Brigades trained with different French divisions in 1918.",
    "5ID": "The 7th Engineers helped the division cross the Meuse at Brieulles in November 1918.",
    "6ID": "The infantry held a sector in the Vosges while the artillery brigade trained separately.",
    "7ID": "The division assembled in France and relieved the French 38th Division in Upper Alsace.",
    "8ID": "Division headquarters reached Brest two days before the Armistice. The 15th Brigade was still in New York.",
    "26ID": "The 26th Division fought at Saint-Mihiel in September 1918. The 13th and 77th Field Artillery of the 4th Division reinforced its guns during the operation.",
    "27ID": "During the Somme offensive, British and Australian guns supported the 27th Division. Its own 52nd Field Artillery Brigade was fighting elsewhere in France.",
    "28ID": "Units of both infantry brigades served with French formations near Château-Thierry in June and July 1918. The 111th Infantry then joined the 3rd Division from 16 to 19 July.",
    "29ID": "The 29th Division’s two infantry brigades took turns serving with the French 18th Division in October 1918. The 58th Brigade went first, followed by the 57th.",
    "30ID": "British and Australian artillery supported the 30th Division during the Somme offensive. British field ambulances also served with the division in 1918.",
    "31ID": "In October 1918, the 31st Division’s engineers and medical units were at Brest while its supply train operated at Le Mans.",
    "32ID": "The 32nd Division drew artillery support from several divisions in the Meuse-Argonne. Its own 57th Field Artillery Brigade also supported other American formations.",
    "33ID": "Four companies of the 33rd Division served with the Australian 4th Division from 28 June to 5 July 1918. They came from the 131st and 132nd Infantry.",
    "34ID": "The 34th Division’s support units spread across France in autumn 1918. Soldiers of the 109th Engineers served at stations from Saint-Nazaire to Lyon.",
    "35ID": "Most of the 344th Tank Battalion joined the 35th Division during the opening days of the Meuse-Argonne offensive in September 1918.",
    "36ID": "Two French tank battalions reinforced the 36th Division’s 71st Infantry Brigade on 8 October 1918. The brigade was then serving with the 2nd Division.",
    "37ID": "The 37th Division fought in the Meuse-Argonne in September 1918 and at Ypres-Lys later that autumn. French artillery and tanks reinforced it in Belgium.",
    "38ID": "The 38th Division’s 113th Engineers and their train worked across France. In November 1918 the motorized companies of the 113th Ammunition Train moved to Marseille.",
    "39ID": "The 39th Division’s 114th Engineers and their train served with First Army in the Meuse-Argonne from 4 October through the Armistice.",
    "40ID": "In October 1918 the 40th Division’s 115th Engineers and their train joined VI Corps and the 7th Division. The 115th Field Signal Battalion served with Second Army near Toul.",
    "41ID": "The 41st Division supplied troops to schools and the Services of Supply in France. Its 66th Field Artillery Brigade fought as corps artillery at Saint-Mihiel.",
    "42ID": "The 42nd Division’s 83rd and 84th Infantry Brigades fought in France in 1918. Brigadier General Douglas MacArthur commanded the 84th Brigade from August and briefly led the division in November.",
    "76ID": "The 301st Engineers and their train left the 76th Division to serve with IV Corps at Saint-Mihiel. They went on to serve in Germany with the Army of Occupation.",
    "77ID": "In August 1918, the 77th Division fought along the Vesle. The 4th and 57th Field Artillery Brigades took turns supporting it there.",
    "78ID": "The 78th Division held the Limey sector in September 1918. Its own 153rd Field Artillery Brigade supported the 90th Division at Saint-Mihiel.",
    "79ID": "French tank battalions and American artillery supported the 79th Division in the opening days of the Meuse-Argonne offensive.",
    "80ID": "The 80th Division sent the 320th Infantry and 315th Machine Gun Battalion to serve with the French 2nd Dismounted Cavalry Division from 13 to 16 September 1918.",
    "81ID": "French artillery supported the 81st Division in the Saint-Dié sector in October 1918. The 35th Division supplied artillery and ammunition support in the Meuse-Argonne in November.",
    "82ID": "During the Saint-Mihiel offensive, the 82nd Division sent a battalion of the 328th Infantry to the 90th Division. Later that month the 327th Infantry joined the 28th Division in the Meuse-Argonne.",
    "83ID": "The 83rd Division sent the 332nd Infantry and Field Hospital 331 to Italy in July 1918. The 49th Infantry joined the division in August and stayed through demobilization.",
    "84ID": "Most of the 84th Division’s artillery trained at Camp de Souge in the fall of 1918. The 309th Trench Mortar Battery went separately to Vitrey.",
    "85ID": "The 85th Division sent the 339th Infantry to northern Russia in August 1918. The expedition also included the 1st Battalion of the 310th Engineers, Ambulance Company 337 and Field Hospital 337.",
    "86ID": "The 86th Division’s artillery trained at Le Courneau in October and November 1918. Its trench mortar battery trained separately at Vitrey.",
    "87ID": "In September 1918, the 87th Division’s four infantry regiments began work with the Services of Supply. The 346th Infantry served in Base Section 1 and the 348th in Base Section 2.",
    "88ID": "Artillery from the French 38th Division supported the 88th Division in the Center sector from 15 October to 4 November 1918. The 163rd Field Artillery Brigade never rejoined the division.",
    "89ID": "The 89th Division fought at Saint-Mihiel with artillery from the 30th Division and French units. Its own 164th Field Artillery Brigade joined I Corps on 15 September 1918.",
    "90ID": "At Saint-Mihiel the 90th Division drew support from the 78th Division’s artillery and a battalion of the 82nd Division’s 328th Infantry.",
    "91ID": "The 91st Division fought in the Meuse-Argonne in September 1918 and in the Ypres-Lys offensive that autumn. French and Belgian units supported it in Flanders.",
    "92ID": "French artillery supported the 92nd Division in the Saint-Dié sector in 1918. The 136th and 328th Field Artillery later supported the division in the Marbache sector.",
    "93ID": "The 93rd Division grouped four Black infantry regiments for administration. They fought under French command, with the 371st and 372nd Infantry serving together in the French 157th Division.",
  };

  const lateEighties = {
    "1ID": { headquarters: "at Fort Riley, Kansas",
      description: "Two brigades trained at Fort Riley and the forward brigade served in West Germany." },
    "2ID": { headquarters: "at Camp Casey, South Korea",
      description: "At Camp Casey in South Korea, the division combined armor, mechanized infantry and infantry." },
    "3ID": { headquarters: "in Würzburg, West Germany",
      description: "Five tank battalions and five mechanized infantry battalions served in West Germany." },
    "4ID": { headquarters: "at Fort Carson, Colorado",
      description: "The Fort Carson division trained to reinforce V Corps in Europe." },
    "5ID": { headquarters: "at Fort Polk, Louisiana",
      description: "The mobilization plan paired two Fort Polk brigades with Louisiana’s 256th Infantry Brigade." },
    "6ID": { headquarters: "at Fort Richardson, Alaska",
      description: "The division’s light infantry brigades operated from Fort Richardson and Fort Wainwright in Alaska." },
    "7ID": { headquarters: "at Fort Ord, California",
      description: "The three Regular Army brigades at Fort Ord fielded nine light infantry battalions." },
    "8ID": { headquarters: "in Bad Kreuznach, West Germany",
      description: "The division’s three maneuver brigades were based in Mainz, Baumholder and Mannheim." },
    "9ID": { headquarters: "at Fort Lewis, Washington",
      description: "The division tested new ways to combine vehicles and infantry at Fort Lewis, Washington." },
    "10ID": { headquarters: "at Fort Drum, New York",
      description: "The 10th Mountain Division paired its Fort Drum brigades with New York’s 27th Infantry Brigade for mobilization." },
    "24ID": { headquarters: "at Fort Stewart, Georgia",
      description: "Georgia’s 48th Infantry Brigade would join the two Fort Stewart brigades on mobilization." },
    "25ID": { headquarters: "at Schofield Barracks, Hawaii",
      description: "Three brigades in Hawaii fielded nine light infantry battalions." },
    "26ID": { headquarters: "in Boston, Massachusetts",
      description: "Infantry from Massachusetts and Connecticut served alongside Vermont’s 86th Brigade." },
    "28ID": { headquarters: "in Harrisburg, Pennsylvania",
      description: "Pennsylvania’s three brigade headquarters were in Uniontown, Scranton and Philadelphia." },
    "29ID": { headquarters: "at Fort Belvoir, Virginia",
      description: "Virginia and Maryland supplied nine light infantry battalions for the division’s NATO mission." },
    "35ID": { headquarters: "at Fort Leavenworth, Kansas",
      description: "Brigades from Nebraska, Kansas and Kentucky fielded five armor and five mechanized infantry battalions." },
    "38ID": { headquarters: "in Indianapolis, Indiana",
      description: "Two Indiana brigades served alongside Michigan’s 46th Infantry Brigade." },
    "40ID": { headquarters: "in Los Alamitos, California",
      description: "Nevada’s 1st Battalion, 221st Armor joined the division’s California units in the 3rd Brigade." },
    "42ID": { headquarters: "in New York, New York",
      description: "Each of the three New York brigades included a tank battalion." },
    "47ID": { headquarters: "in St. Paul, Minnesota",
      description: "Brigades from Minnesota, Iowa and Illinois drew helicopter support from Wisconsin." },
    "70ID": { headquarters: "in Livonia, Michigan",
      description: "Four brigades trained reservists across Michigan and Indiana." },
    "76ID": { headquarters: "in West Hartford, Connecticut",
      description: "The division trained soldiers across New England from its headquarters in West Hartford." },
    "78ID": { headquarters: "in Edison, New Jersey",
      description: "Three training brigades operated from New Jersey, with units preparing to train soldiers at mobilization stations." },
    "80ID": { headquarters: "in Richmond, Virginia",
      description: "The division ran the Old Dominion Forward mobilization exercise at Fort Bragg in 1988." },
    "82ID": { headquarters: "at Fort Bragg, North Carolina",
      description: "Each brigade drew its battalions from one of three parachute infantry regiments, the 504th, 325th and 505th." },
    "84ID": { headquarters: "in Milwaukee, Wisconsin",
      description: "The division trained recruits and sent artillerymen to Fort Sill for a 13-week course." },
    "85ID": { headquarters: "in Arlington Heights, Illinois",
      description: "Training brigades in Illinois and Missouri included crews who trained on M60 tanks at Fort McCoy." },
    "91ID": { headquarters: "at Fort Baker, Sausalito, California",
      description: "The division’s four training brigades operated across California." },
    "95ID": { headquarters: "in Oklahoma City, Oklahoma",
      description: "Four brigades trained soldiers in Oklahoma and a fifth operated in Louisiana." },
    "98ID": { headquarters: "in Rochester, New York",
      description: "The division trained soldiers across New York from brigade headquarters in Schenectady, Ithaca and Buffalo." },
    "100ID": { headquarters: "in Louisville, Kentucky",
      description: "The division trained crews for M1 Abrams tanks and M3 Bradley cavalry fighting vehicles." },
    "101ID": { headquarters: "at Fort Campbell, Kentucky",
      description: "The division combined nine air assault infantry battalions with helicopter units at Fort Campbell." },
    "104ID": { headquarters: "at Vancouver Barracks, Washington",
      description: "All four training brigades had headquarters in Washington State." },
    "108ID": { headquarters: "in Charlotte, North Carolina",
      description: "One training brigade operated from Clemson and three more had headquarters in North Carolina." },
    "1AD": { headquarters: "in Ansbach, West Germany",
      description: "The division’s three brigades in West Germany fielded six tank and four mechanized infantry battalions." },
    "2AD": { headquarters: "at Fort Hood, Texas",
      description: "Two brigades served in Texas and a forward brigade served at Garlstedt in West Germany." },
    "3AD": { headquarters: "in Frankfurt am Main, West Germany",
      description: "The division’s maneuver brigades were based at Kirch-Göns, Gelnhausen and Friedberg." },
    "49AD": { headquarters: "in Austin, Texas",
      description: "Each of the three Texas brigades paired two tank battalions with mechanized infantry." },
    "50AD": { headquarters: "in Somerset, New Jersey",
      description: "Two New Jersey brigades served alongside the 36th Armored Brigade from Texas." },
    "1CD": { headquarters: "at Fort Hood, Texas",
      description: "Mississippi’s 155th Armored Brigade would join the division’s two Fort Hood brigades on mobilization." },
  };

  // A description gives an era a working page. A listed era without a page
  // keeps its gray label on the index and has no link on the history page.
  const eras = [
    { suffix: "WWI", label: "WWI", title: "World War I", period: "1918", pages: wwi },
    { suffix: "WWII", label: "WWII", title: "World War II",
      pages: { "1ID": "The division’s three infantry regiments and their battalions." },
      labels: ["2ID", "3ID", "4ID", "5ID", "6ID", "7ID", "8ID", "9ID", "10ID"] },
    { suffix: "Korea", label: "Korea", title: "Korean War",
      pages: {}, labels: ["2ID", "3ID", "7ID"] },
    { suffix: "Vietnam", label: "1960s / Vietnam", title: "1960s / Vietnam",
      pages: { "1ID": "The division’s organization during the Vietnam War." },
      labels: ["2ID", "3ID", "4ID", "5ID", "6ID", "7ID", "8ID", "9ID"] },
    { suffix: "1970s", label: "1970s", title: "1970s",
      pages: { "1ID": "The reorganization at Fort Riley and the division’s REFORGER structure." } },
    { suffix: "1980s", label: "1980s", title: "1980s", period: "1989", pages: lateEighties },
  ];

  const divisions = new Map();
  for (const group of groups) {
    for (const number of group.numbers) {
      const key = number + group.code;
      const title = divisionName(group, number);
      const entries = [];
      for (const era of eras) {
        const page = era.pages[key];
        const description = page?.description || page;
        if (!description && !era.labels?.includes(key)) continue;
        entries.push({
          title: era.title,
          period: era.period || era.title,
          label: era.label,
          tag: era.suffix === "1980s" ? "1989" : era.suffix,
          unitName: era.suffix === "WWI" ? (number === 93 ? "93rd Division (Provisional)" : ordinal(number) + " Infantry Division")
            : key === "10ID" && era.suffix === "1980s" ? "10th Mountain Division" : title,
          symbol: era.suffix === "WWI" && number > 8 ? "1918/" + key + "/units/hq.png" : null,
          href: description ? key + "_" + era.suffix + ".html" : null,
          description,
        });
      }
      divisions.set(key, {
        key,
        title,
        symbol: "BLU%20" + key + "%20short%20v1.png",
        history: key === "1ID" ? "1ID.html" : "division.html?unit=" + key,
        headquarters: lateEighties[key]?.headquarters,
        entries,
      });
    }
  }

  return { groups, divisions };
})();
