// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=448",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=449",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=450",
    /* 3 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=451",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=453",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=454",
    /* 6 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/SupportSustainment/Headquarters%20and%20Headquarters%20Company%20369th%20Sustainment%20Brigade.pdf?ver=Me3TXU1gn3DT6A2NwByS1g%3D%3D",
    /* 7 */ "https://www.army.mil/article-amp/243084/the_story_of_the_only_regiment_commanded_entirely_by_black_officers_during_world_war_i",
    /* 8 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-3-PDF-Book.pdf#page=150",
    /* 9 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-4-PDF-Book.pdf#page=62",
    /* 10 */ "https://dc.ng.mil/Public-Affairs/Features/Article/2999020/apr-13-1918-soldiers-and-officers-of-the-dcngs-1st-separate-battalion-of-infant/",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=513",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://www.army.mil/medalofhonor/johnson/",
    /* 15 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=91",
    /* 16 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=110",
    /* 17 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=93",
    /* 18 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=95",
    /* 19 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=105",
    /* 20 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=107",
    /* 21 */ "https://www.army.mil/MedalOfHonor/citations16.html",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=452",
    /* 23 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=514",
  ];

  const description = {
    "369-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "369-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "369-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-369-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
  };

  return {
    number: 93,
    name: "93rd Division",
    subtitle: "Provisional Division · World War I",
    order: [
        ["hq", "Division headquarters", []],
        ["brigade-1", "185th Infantry Brigade", ["369-inf", "370-inf"]],
        ["brigade-2", "186th Infantry Brigade", ["371-inf", "372-inf"]]
      ],
    nav: ["Headquarters", "185th Brigade", "186th Brigade"],
    notes: [
        "The War Department paired four Black infantry regiments for administration. In France the regiments adopted French tables and served under French command. The U.S. division headquarters ceased operating in May 1918.",
        "The American company diagrams illustrate the U.S. regimental table. The French formations in the histories identify operational commands. The U.S. roster lists no separate headquarters troop, divisional troops, artillery brigade or trains for the 93rd.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Formation and dissolution of headquarters"],
        [source[2], "Army War College · Training in France"],
        [source[3], "Army War College · French assignments"],
        [source[4], "Army War College · The 370th Infantry"],
        [source[5], "Army War College · Demobilization"],
        [source[6], "U.S. Army · 369th lineage"],
        [source[7], "U.S. Army · The 8th Illinois"],
        [source[8], "Massachusetts Guard · Company L"],
        [source[9], "Ohio Guard · 9th Battalion"],
        [source[10], "District of Columbia Guard · 1st Separate Battalion"],
        [source[11], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/93d-infantry.png",
    markers: {
      "hq": "../US%20Divisions/1918/93ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/93ID/units/brigade-1.png",
      "369-inf": "../US%20Divisions/1918/93ID/units/369-inf.png",
      "1-369-inf": "../US%20Divisions/1918/93ID/units/1-369.png",
      "2-369-inf": "../US%20Divisions/1918/93ID/units/2-369.png",
      "3-369-inf": "../US%20Divisions/1918/93ID/units/3-369.png",
      "370-inf": "../US%20Divisions/1918/93ID/units/370-inf.png",
      "1-370-inf": "../US%20Divisions/1918/93ID/units/1-370.png",
      "2-370-inf": "../US%20Divisions/1918/93ID/units/2-370.png",
      "3-370-inf": "../US%20Divisions/1918/93ID/units/3-370.png",
      "brigade-2": "../US%20Divisions/1918/93ID/units/brigade-2.png",
      "371-inf": "../US%20Divisions/1918/93ID/units/371-inf.png",
      "1-371-inf": "../US%20Divisions/1918/93ID/units/1-371.png",
      "2-371-inf": "../US%20Divisions/1918/93ID/units/2-371.png",
      "3-371-inf": "../US%20Divisions/1918/93ID/units/3-371.png",
      "372-inf": "../US%20Divisions/1918/93ID/units/372-inf.png",
      "1-372-inf": "../US%20Divisions/1918/93ID/units/1-372.png",
      "2-372-inf": "../US%20Divisions/1918/93ID/units/2-372.png",
      "3-372-inf": "../US%20Divisions/1918/93ID/units/3-372.png"
    },
    entries: {
      "hq": {
        name: "93rd Division (Provisional)",
        origin: "Two infantry brigades",
        stages: [
          {symbol: "US.48.inf.bde", year: "23 Nov 1917", title: "Two infantry brigades", sub: "War Department directive", ref: source[1]},
          {symbol: "US.48.hq.div", year: "Dec 1917", title: "Provisional headquarters", sub: "Camp Stuart · Virginia", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "93rd Division (Provisional)", sub: "Administrative headquarters · France", ref: source[0]},
          {symbol: "US.48.hq.div.93", year: "15 May 1918", title: "Staff reassigned", sub: "Bar-sur-Seine · France", ref: source[1]}
        ],
        body: [
          ["Formation", "The War Department told Brig. Gen. Roy Hoffman to administer the 185th and 186th Brigades from Camp Stuart. On 5 January 1918 it gave the provisional division the number 93. The Army restricted staff positions to white officers."],
          ["Bar-sur-Seine", "Headquarters sailed on 18 February and arrived at Brest on 4 March. The staff opened its office at Bar-sur-Seine on 11 March. On 15 May headquarters closed and the Army reassigned its personnel."],
          ["1918 order of battle", "The 93rd Division grouped four Black infantry regiments for administration. They fought under French command, with the 371st and 372nd Infantry serving together in the French 157th Division."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "brigade-1": {
        name: "185th Infantry Brigade",
        origin: "New York and Illinois Guard",
        stages: [
          {symbol: "NY+IL.48.inf.unit", year: "23 Nov 1917", title: "New York and Illinois Guard", sub: "15th New York · 8th Illinois", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "185th Infantry Brigade", sub: "Provisional command", ref: source[0]}
        ],
        body: [
          ["Separate crossings", "The New York regiment had already sailed when Albert H. Blanding took command of the brigade in December. The 370th joined at Camp Stuart in March. Brigade headquarters sailed from Newport News on 7 April."],
          ["French assignments", "Blanding’s command ended on 8 May. The 369th fought with the French 161st Division in Champagne and the 370th with the French 59th in the Aisne sector."],
          ["1918 organization", "369th Infantry and the 370th Infantry served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Army War College · 369th in Champagne"],
          [source[4], "Army War College · 370th in the Aisne"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "369-inf": {
        name: "369th Infantry",
        origin: "15th New York Infantry",
        stages: [
          {symbol: "NY.48.inf.reg.15", year: "1913–16", title: "15th New York Infantry", sub: "New York National Guard", ref: source[6]},
          {symbol: "NY.48.inf.reg.15", year: "25 July 1917", title: "15th New York Infantry", sub: "Camp Whitman · Federal service", ref: source[6]},
          {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "185th Infantry Brigade", ref: source[0]},
          {symbol: "NY.48.inf.reg.369", year: "1924", title: "369th Infantry", sub: "Harlem · New York National Guard", ref: source[12]},
          {symbol: "NY.48.art.reg.369", year: "1940", title: "369th Coast Artillery", sub: "New York National Guard", ref: source[6]}
        ],
        body: [
          ["Harlem", "New York constituted the regiment on 2 June 1913 and organized it on 29 June 1916. The 15th sailed from Hoboken in December 1917. The Army redesignated it the 369th on 1 March 1918."],
          ["French service", "After work around Saint-Nazaire, the regiment trained with the French 16th Division and took over a sector in Champagne. The Army released it from the 185th Brigade on 8 May. In September it joined the French 161st Division."],
          ["New York after the war", "The regiment demobilized at Camp Upton on 28 February 1919. The state rebuilt the regiment in stages. The Army recognized its Harlem headquarters in September 1924 and converted the regiment to coast artillery in August 1940."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "369-inf-hq",
            label: "HQ Company",
            station: "369th Infantry",
            group: "Regimental companies",
            info: description["369-inf-hq"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "369-inf-mg",
            label: "Machine Gun Company",
            station: "369th Infantry",
            group: "Regimental companies",
            info: description["369-inf-mg"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "369-inf-supply",
            label: "Supply Company",
            station: "369th Infantry",
            group: "Regimental companies",
            info: description["369-inf-supply"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-369-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@1-369-inf", year: "1918", title: "1st Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-369-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@1-369-inf", year: "1918", title: "1st Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-369-c",
            label: "Company C",
            station: "Champagne · May 1918",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Henry Johnson joined Company C of the 15th New York. In May 1918 he and Needham Roberts defended an outpost in the French sector.",
            stages: [
                {symbol: "NY.48.inf.co.C.15", year: "June 1917", title: "Company C", sub: "15th New York Infantry", ref: source[14]},
                {symbol: "@1-369-inf", year: "1918", title: "1st Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-369-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@1-369-inf", year: "1918", title: "1st Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-369-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@2-369-inf", year: "1918", title: "2nd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-369-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@2-369-inf", year: "1918", title: "2nd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-369-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@2-369-inf", year: "1918", title: "2nd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-369-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@2-369-inf", year: "1918", title: "2nd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-369-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-369-inf", year: "1918", title: "3rd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-369-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-369-inf", year: "1918", title: "3rd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-369-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-369-inf", year: "1918", title: "3rd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-369-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@369-inf", year: "1918", title: "369th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-369-inf", year: "1918", title: "3rd Battalion", sub: "369th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["370-inf"],
        links: [
          [source[6], "U.S. Army · 369th lineage"],
          [source[2], "Army War College · Champagne"],
          [source[14], "U.S. Army · Henry Johnson"],
          [source[12], "Clay · Harlem headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "370-inf": {
        name: "370th Infantry",
        origin: "9th Battalion",
        stages: [
          {symbol: "IL.44.inf.bn.9", year: "1891", title: "9th Battalion", sub: "Illinois militia · Early companies", ref: source[15]},
          {symbol: "IL.45.inf.reg.8", year: "1898", title: "8th Illinois Volunteers", sub: "Spanish-American War", ref: source[7]},
          {symbol: "IL.48.inf.reg.8", year: "1916", title: "8th Illinois Infantry", sub: "Mexican border service", ref: source[16]},
          {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "185th Infantry Brigade", ref: source[0]},
          {symbol: "IL.48.inf.reg.370", year: "11 Mar 1919", title: "370th Infantry", sub: "Camp Grant · Demobilization", ref: source[5]}
        ],
        body: [
          ["From Illinois to Texas", "Companies from the 9th Battalion helped form the 8th Illinois in 1898. Its men served in Cuba and later on the Mexican border. The regiment mobilized again in 1917 under Colonel Franklin Denison. On 1 December the Army redesignated the 8th as the 370th Infantry at Camp Logan, Texas. Black officers held command at every level of the regiment."],
          ["Aisne front", "After training in Texas and Virginia, the regiment went to France. In September it joined the French 59th Division. On 12 October it crossed the canal and the Ailette River and advanced into the Bois de Mortier."],
          ["Homecoming", "The regiment returned through New York in February. The Army records its demobilization at Camp Grant, Illinois, on 11 March 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "370-inf-hq",
            label: "HQ Company",
            station: "370th Infantry",
            group: "Regimental companies",
            info: description["369-inf-hq"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "370-inf-mg",
            label: "Machine Gun Company",
            station: "370th Infantry",
            group: "Regimental companies",
            info: description["369-inf-mg"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "370-inf-supply",
            label: "Supply Company",
            station: "370th Infantry",
            group: "Regimental companies",
            info: description["369-inf-supply"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-370-a",
            label: "Company A",
            station: "Illinois National Guard",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Captain John R. Marshall led Company A in the 9th Battalion. The company served in Cuba and later trained at Camp Wilson in San Antonio.",
            stages: [
                {symbol: "IL.44.inf.co.A.9", year: "1891", title: "Company A", sub: "9th Battalion · Illinois", ref: source[15]},
                {symbol: "IL.48.inf.co.A.8", year: "1916", title: "Company A", sub: "8th Illinois · Texas", ref: source[15]}
              ],
            ref: source[15]
          },
          {
            id: "1-370-b",
            label: "Company B",
            station: "Illinois National Guard",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "The company retained its rifle designation from the 9th Battalion through service in the Spanish-American War and at Camp Wilson on the Mexican border.",
            stages: [
                {symbol: "IL.44.inf.co.B.9", year: "1891", title: "Company B", sub: "9th Battalion · Illinois", ref: source[17]},
                {symbol: "IL.48.inf.co.B.8", year: "1916", title: "Company B", sub: "8th Illinois · Texas", ref: source[17]}
              ],
            ref: source[17]
          },
          {
            id: "1-370-c",
            label: "Company C",
            station: "Illinois National Guard",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Captain Charles Hunt led the company in the Spanish-American War. In 1916 it served at Fort Sam Houston. The company left Illinois for Camp Logan in October 1917.",
            stages: [
                {symbol: "IL.44.inf.co.C.9", year: "1891", title: "Company C", sub: "9th Battalion · Illinois", ref: source[18]},
                {symbol: "IL.48.inf.co.C.8", year: "1916", title: "Company C", sub: "8th Illinois · Texas", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-370-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@1-370-inf", year: "1918", title: "1st Battalion", sub: "370th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-370-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@2-370-inf", year: "1918", title: "2nd Battalion", sub: "370th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-370-f",
            label: "Company F",
            station: "Illinois National Guard",
            group: "2nd Battalion",
            info: description["1-369-a"],
            history: "The company mustered at Camp Tanner on 13 July 1898 and left for Cuba in August. It returned to Guard duty in 1899 and served on the Mexican border in 1916.",
            stages: [
                {symbol: "IL.45.inf.co.F.8", year: "1898", title: "Company F", sub: "8th Illinois Volunteers", ref: source[19]},
                {symbol: "IL.48.inf.co.F.8", year: "1916", title: "Company F", sub: "8th Illinois · Texas", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "2-370-g",
            label: "Company G",
            station: "Illinois National Guard",
            group: "2nd Battalion",
            info: description["1-369-a"],
            history: "Company G first mustered for the war with Spain and later served at Camp Wilson. It retained its letter when the Army redesignated the regiment at Camp Logan.",
            stages: [
                {symbol: "IL.45.inf.co.G.8", year: "1898", title: "Company G", sub: "8th Illinois Volunteers", ref: source[20]},
                {symbol: "IL.48.inf.co.G.8", year: "1916", title: "Company G", sub: "8th Illinois · Texas", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "2-370-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@2-370-inf", year: "1918", title: "2nd Battalion", sub: "370th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-370-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-370-inf", year: "1918", title: "3rd Battalion", sub: "370th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-370-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-370-inf", year: "1918", title: "3rd Battalion", sub: "370th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-370-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-370-inf", year: "1918", title: "3rd Battalion", sub: "370th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-370-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "@370-inf", year: "1918", title: "370th Infantry", sub: "Parent unit · 93rd Division", ref: source[0]},
                {symbol: "@3-370-inf", year: "1918", title: "3rd Battalion", sub: "370th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["369-inf"],
        links: [
          [source[7], "U.S. Army · The 8th Illinois"],
          [source[15], "Illinois National Guard · Company histories"],
          [source[16], "Illinois National Guard · Mobilization"],
          [source[4], "Army War College · French 59th Division"],
          [source[5], "Army War College · Ailette and return"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "186th Infantry Brigade",
        origin: "National Army and Guard",
        stages: [
          {symbol: "US.48.inf.bde.186", year: "23 Nov 1917", title: "National Army and Guard", sub: "Camp Jackson · Camp Stuart", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "186th Infantry Brigade", sub: "Provisional command", ref: source[0]}
        ],
        body: [
          ["Two recruiting systems", "The 371st came from the draft at Camp Jackson. The 372nd brought together Guard units at Camp Stuart. George H. Harries took command in December. Perry L. Miles briefly followed him in May."],
          ["French 157th Division", "The 371st joined the French division in June and the 372nd in July. They fought alongside one another in Champagne and returned to American control when the French division disbanded in December."],
          ["1918 organization", "371st Infantry and the 372nd Infantry served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Verdun"],
          [source[3], "Army War College · Aire sector"],
          [source[4], "Army War College · Return to the AEF"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "371-inf": {
        name: "371st Infantry",
        origin: "National Army infantry",
        stages: [
          {symbol: "US.48.inf.reg", year: "Oct 1917", title: "National Army infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
          {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
          {symbol: "@371-inf", year: "1918", title: "371st Infantry", sub: "186th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.371", year: "28 Feb 1919", title: "371st Infantry", sub: "Camp Jackson · Demobilization", ref: source[5]}
        ],
        body: [
          ["National Army", "The regiment grew from a unit of Black draftees organized in October. It reached Camp Stuart on 6 April. Most of the regiment sailed the next day. Three companies arrived separately at Saint-Nazaire on 29 April."],
          ["Verdun and Champagne", "The 371st trained with French XIII Corps and joined the French 157th Division on 6 June. It served west of Hill 304 near Verdun and attacked in Champagne in September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "371-inf-hq",
            label: "HQ Company",
            station: "371st Infantry",
            group: "Regimental companies",
            info: description["369-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "371-inf-mg",
            label: "Machine Gun Company",
            station: "371st Infantry",
            group: "Regimental companies",
            info: description["369-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "371-inf-supply",
            label: "Supply Company",
            station: "371st Infantry",
            group: "Regimental companies",
            info: description["369-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "1-371-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@1-371-inf", year: "1918", title: "1st Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-371-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@1-371-inf", year: "1918", title: "1st Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-371-c",
            label: "Company C",
            station: "Hill 188 · 28 September",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Company C led the attack on Hill 188. Corporal Freddie Stowers led a squad in the assault and received the Medal of Honor posthumously.",
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@1-371-inf", year: "1918", title: "1st Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-371-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@1-371-inf", year: "1918", title: "1st Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-371-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@2-371-inf", year: "1918", title: "2nd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-371-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@2-371-inf", year: "1918", title: "2nd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-371-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@2-371-inf", year: "1918", title: "2nd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-371-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@2-371-inf", year: "1918", title: "2nd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-371-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@3-371-inf", year: "1918", title: "3rd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-371-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@3-371-inf", year: "1918", title: "3rd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-371-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@3-371-inf", year: "1918", title: "3rd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-371-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.371", year: "1 Dec 1917", title: "371st Infantry", sub: "Camp Jackson · South Carolina", ref: source[1]},
                {symbol: "@3-371-inf", year: "1918", title: "3rd Battalion", sub: "371st Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["372-inf"],
        links: [
          [source[2], "Army War College · Verdun"],
          [source[22], "Army War College · Champagne"],
          [source[21], "U.S. Army · Freddie Stowers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[5], "371st Infantry · 28 Feb 1919"]
        ]
      },
      "372-inf": {
        name: "372nd Infantry",
        origin: "Separate battalions",
        stages: [
          {symbol: "DC+OH.48.inf.bn", year: "1917", title: "Separate battalions", sub: "Washington, D.C. · Ohio", ref: source[1]},
          {symbol: "US.48.inf.reg.372", year: "1 Jan 1918", title: "372nd Infantry", sub: "Camp Stuart · Virginia", ref: source[1]},
          {symbol: "@372-inf", year: "1918", title: "372nd Infantry", sub: "186th Infantry Brigade", ref: source[0]},
          {symbol: "DC+OH+MA.48.inf.reg.372", year: "1925", title: "372nd Infantry", sub: "Guard battalions · DC, OH, MA", ref: source[23]}
        ],
        body: [
          ["Six Guard contingents", "The regiment brought together Black National Guard units from Connecticut, the District of Columbia, Maryland, Massachusetts, Ohio and Tennessee. Washington supplied the 1st Separate Battalion. Ohio’s 9th Battalion became the 2nd Battalion. Company L came from the 6th Massachusetts."],
          ["French command", "The 372nd trained with French XIII Corps, served with the French 63rd Division and joined the French 157th on 2 July. It fought at Bellevue Signal Ridge on 28 September."],
          ["Battalions after 1919", "The regiment demobilized at Camp Sherman on 6 March 1919. By 1925 the Army had allotted its battalions to the District of Columbia, Ohio and Massachusetts. Interwar regimental headquarters remained inactive."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "372-inf-hq",
            label: "HQ Company",
            station: "372nd Infantry",
            group: "Regimental companies",
            info: description["369-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.372", year: "1 Jan 1918", title: "372nd Infantry", sub: "Camp Stuart · Virginia", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "372-inf-mg",
            label: "Machine Gun Company",
            station: "372nd Infantry",
            group: "Regimental companies",
            info: description["369-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.372", year: "1 Jan 1918", title: "372nd Infantry", sub: "Camp Stuart · Virginia", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "372-inf-supply",
            label: "Supply Company",
            station: "372nd Infantry",
            group: "Regimental companies",
            info: description["369-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.372", year: "1 Jan 1918", title: "372nd Infantry", sub: "Camp Stuart · Virginia", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "1-372-a",
            label: "Company A",
            station: "District of Columbia",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Washington’s 1st Separate Battalion supplied the nucleus of the 1st Battalion. The earlier card traces the parent battalion.",
            stages: [
                {symbol: "DC.48.inf.bn.1", year: "1917", title: "1st Separate Battalion", sub: "District of Columbia Guard", ref: source[10]},
                {symbol: "@1-372-inf", year: "1918", title: "1st Battalion", sub: "372nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-372-b",
            label: "Company B",
            station: "District of Columbia",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Washington’s 1st Separate Battalion supplied the nucleus of the 1st Battalion. The earlier card traces the parent battalion.",
            stages: [
                {symbol: "DC.48.inf.bn.1", year: "1917", title: "1st Separate Battalion", sub: "District of Columbia Guard", ref: source[10]},
                {symbol: "@1-372-inf", year: "1918", title: "1st Battalion", sub: "372nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-372-c",
            label: "Company C",
            station: "District of Columbia",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Washington’s 1st Separate Battalion supplied the nucleus of the 1st Battalion. The earlier card traces the parent battalion.",
            stages: [
                {symbol: "DC.48.inf.bn.1", year: "1917", title: "1st Separate Battalion", sub: "District of Columbia Guard", ref: source[10]},
                {symbol: "@1-372-inf", year: "1918", title: "1st Battalion", sub: "372nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-372-d",
            label: "Company D",
            station: "District of Columbia",
            group: "1st Battalion",
            info: description["1-369-a"],
            history: "Washington’s 1st Separate Battalion supplied the nucleus of the 1st Battalion. The earlier card traces the parent battalion.",
            stages: [
                {symbol: "DC.48.inf.bn.1", year: "1917", title: "1st Separate Battalion", sub: "District of Columbia Guard", ref: source[10]},
                {symbol: "@1-372-inf", year: "1918", title: "1st Battalion", sub: "372nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-372-e",
            label: "Company E",
            station: "Ohio National Guard",
            group: "2nd Battalion",
            info: description["1-369-a"],
            history: "Ohio records the conversion of the 9th Battalion into the 2nd Battalion of the 372nd. This traces the battalion through its temporary depot assignment.",
            stages: [
                {symbol: "OH.48.inf.bn.9", year: "July 1917", title: "9th Battalion", sub: "Ohio National Guard", ref: source[9]},
                {symbol: "@2-372-inf", year: "1 Jan 1918", title: "2nd Battalion", sub: "372nd Infantry", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "2-372-f",
            label: "Company F",
            station: "Ohio National Guard",
            group: "2nd Battalion",
            info: description["1-369-a"],
            history: "Ohio records the conversion of the 9th Battalion into the 2nd Battalion of the 372nd. This traces the battalion through its temporary depot assignment.",
            stages: [
                {symbol: "OH.48.inf.bn.9", year: "July 1917", title: "9th Battalion", sub: "Ohio National Guard", ref: source[9]},
                {symbol: "@2-372-inf", year: "1 Jan 1918", title: "2nd Battalion", sub: "372nd Infantry", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "2-372-g",
            label: "Company G",
            station: "Ohio National Guard",
            group: "2nd Battalion",
            info: description["1-369-a"],
            history: "Ohio records the conversion of the 9th Battalion into the 2nd Battalion of the 372nd. This traces the battalion through its temporary depot assignment.",
            stages: [
                {symbol: "OH.48.inf.bn.9", year: "July 1917", title: "9th Battalion", sub: "Ohio National Guard", ref: source[9]},
                {symbol: "@2-372-inf", year: "1 Jan 1918", title: "2nd Battalion", sub: "372nd Infantry", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "2-372-h",
            label: "Company H",
            station: "Ohio National Guard",
            group: "2nd Battalion",
            info: description["1-369-a"],
            history: "Ohio records the conversion of the 9th Battalion into the 2nd Battalion of the 372nd. This traces the battalion through its temporary depot assignment.",
            stages: [
                {symbol: "OH.48.inf.bn.9", year: "July 1917", title: "9th Battalion", sub: "Ohio National Guard", ref: source[9]},
                {symbol: "@2-372-inf", year: "1 Jan 1918", title: "2nd Battalion", sub: "372nd Infantry", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "3-372-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.372", year: "1 Jan 1918", title: "372nd Infantry", sub: "Camp Stuart · Virginia", ref: source[1]},
                {symbol: "@3-372-inf", year: "1918", title: "3rd Battalion", sub: "372nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-372-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.372", year: "1 Jan 1918", title: "372nd Infantry", sub: "Camp Stuart · Virginia", ref: source[1]},
                {symbol: "@3-372-inf", year: "1918", title: "3rd Battalion", sub: "372nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-372-l",
            label: "Company L",
            station: "Boston · Massachusetts",
            group: "3rd Battalion",
            info: description["1-369-a"],
            history: "The Boston company began in 1863. It disbanded in 1876 and reorganized in 1877. In 1878 it became Company L of the 6th Massachusetts, served in Puerto Rico in 1898 and became Company L of the 372nd on 1 January 1918.",
            stages: [
                {symbol: "MA.35.inf.co", year: "1863", title: "Unattached company", sub: "Boston · Massachusetts militia", ref: source[8]},
                {symbol: "MA.38.inf.co.L.6", year: "1878", title: "Company L", sub: "6th Massachusetts Infantry", ref: source[8]},
                {symbol: "MA.45.inf.co.L.6", year: "1898", title: "Company L", sub: "6th Massachusetts · Puerto Rico", ref: source[8]}
              ],
            ref: source[8]
          },
          {
            id: "3-372-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-369-a"],
            stages: [
                {symbol: "US.48.inf.reg.372", year: "1 Jan 1918", title: "372nd Infantry", sub: "Camp Stuart · Virginia", ref: source[1]},
                {symbol: "@3-372-inf", year: "1918", title: "3rd Battalion", sub: "372nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["371-inf"],
        links: [
          [source[10], "D.C. National Guard · 1st Separate Battalion"],
          [source[9], "Ohio Guard · 9th Battalion"],
          [source[8], "Massachusetts Guard · Company L"],
          [source[3], "Army War College · French service"],
          [source[22], "Army War College · Bellevue"],
          [source[5], "Army War College · Camp Sherman"],
          [source[23], "Clay · Interwar Guard battalions"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
