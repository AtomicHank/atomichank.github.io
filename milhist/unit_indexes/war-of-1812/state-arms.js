// Companies absent from the campaign returns and the original annual index.
// The source numbers are local until the annual roster registers these rows.
(() => {
  "use strict";
  const sources = [];
  const ref = (title,url) => sources.push([title,url]) - 1;
  const commissions = ref("Public Records of the State of Connecticut, May 1812–October 1813 · Militia commissions",
    "https://usge13.com/snap/30002_720536482.pdf#page=166");
  const plymouth = ref("Historical Sketches of the Towns and Cities of Plymouth and Barnstable Counties · Plymouth, p. 99",
    "https://ldsgenealogy.com/MA/books/Historical-sketches-of-the-towns-and-cities-of-Plymouth-and-Barnstable-counties-Mass-part-2.htm");
  const register = ref("Connecticut State Library · Connecticut Register and United States Calendar, 1814, p. 105",
    "https://cslib.contentdm.oclc.org/digital/api/collection/p128501coll2/id/233830/download");
  const delaware = ref("Delaware Public Archives · Military Records, vol. 5, commissions and brigade orders for 1814",
    "https://archivesfiles.delaware.gov/ebooks/Military_Records_Vol_5.pdf");
  const rodney = ref("Delaware Public Archives · Military Records, vol. 5, Rodney’s muster roll",
    "https://archivesfiles.delaware.gov/ebooks/Military_Records_Vol_5.pdf#page=119");
  const georgia = ref("Digital Library of Georgia · Roll of Officers and Members of the Georgia Hussars, records of captains",
    "https://dlg.usg.edu/record/dlg_zlgb_gb5065");
  const illinois = ref("Illinois adjutant general · Territorial militia muster rolls, War of 1810–1813, pp. 8–26",
    "https://clintonilgenweb.org/military/1810appendix/roll002.htm");
  const weymouth = ref("Weymouth Historical Society · War of 1812, Jacob Loud’s company",
    "https://www.weymouthhistoricalsociety.org/war-of-1812/");
  const jersey = ref("New Jersey adjutant general · Officers and Men of New Jersey, pp. 92–93",
    "https://www.1812nj.org/uploads/5/8/4/5/58454211/records_of_officers_and_men_of_new_jersey_in_the_war_against_great_britain.pdf#page=93");
  const ohio = ref("Cincinnati & Hamilton County Public Library · Roster of Ohio Soldiers in the War of 1812, p. 145",
    "https://cdm16998.contentdm.oclc.org/digital/api/collection/p16998coll15/id/463792/download");
  const first = ref("First Troop Philadelphia City Cavalry · The War of 1812",
    "https://firsttroop.com/history/");
  const second = ref("A Trooper’s Narrative · Second Troop, Camp Dupont muster of 2 October 1814",
    "https://upload.wikimedia.org/wikipedia/commons/e/ee/A_Trooper%27s_narrative_of_service_in_the_Anthracite_Coal_Strike%2C_1902_%28IA_cu31924050123227%29.pdf#page=17");
  const carolina = ref("Piedmont Historical Society · Charleston Courier, 1 February 1814, reporting the Pendleton militia orders",
    "https://www.piedmont-historical-society.org/quarterlies/phs_vol16_no3.pdf#page=11");
  // The Society's biographical entries identify a soldier, his company and
  // dates of service. A soldier's dates only document the unit for that period.
  const society = ref("General Society of the War of 1812 · Constitution and Register of Membership, service records",
    "https://upload.wikimedia.org/wikipedia/commons/e/e3/The_constitution_and_register_of_membership_of_the_general_Society_of_the_war_of_1812_%28IA_constitutionregi00soci%29.pdf");
  const militia = "Militia", volunteer = "Volunteers", horse = "cav-co", guns = "art-co";
  const states = {
    CT:[
      [1812,1812,"Independent Artillery Company, 3rd Connecticut Militia",militia,
        "Connecticut dated the commissions of Capt. John French, 1st Lt. Henry Dennis and 2nd Lt. Daniel Whittemore to 6 June 1812.",guns,commissions],
      [1813,1813,"Pettibone’s Connecticut Artillery Company",militia,
        "Sgt. Roswell Robe served under Capt. Sereno Pettibone from 2 August to 16 September 1813.",guns,society],
      [1814,1814,"Bishop’s Connecticut Artillery Company",militia,
        "Capt. Joseph A. Bishop and three lieutenants appear in Maj. Charles Sherman’s artillery battalion attached to the 2nd Brigade.",guns,register],
      ...["Thaddeus Harrison","Lewis Clark","Chauncey Hall","Icha. A. Woodruff"].map((captain,i) =>
        [1814,1814,["1st","2nd","3rd","4th"][i] + " Troop, 2nd Connecticut Cavalry",militia,
          "Capt. " + captain + " commanded this troop in Lt. Col. Seth P. Staples’s regiment in the 1814 state register.",horse,register])
    ],
    DE:[
      [1814,1814,"Rodney’s Delaware Artillery Company",militia,
        "Capt. Caesar A. Rodney’s 2nd Company of Artillery, 1st Brigade, served from 24 August to 5 October 1814.",guns,rodney],
      [1814,1814,"Wilson’s Delaware Artillery Company",militia,
        "The 1814 brigade orders placed Capt. Wilson’s gunners on the right of the 1st Regiment’s 2nd Battalion for the June parade.",guns,delaware],
      [1814,1814,"Wright’s Delaware Troop of Horse",militia,
        "The governor commissioned Capt. Peter Wright on 3 March 1814 to command a cavalry troop attached to the 3rd Brigade.",horse,delaware]
    ],
    DC:[
      [1813,1813,"Briscoe’s District of Columbia Cavalry Company",militia,
        "James Watson served in Capt. Richard S. Briscoe’s company of Lt. Col. George Magruder’s 1st Regiment from 15 to 31 July 1813.",horse,society]
    ],
    GA:[
      [1812,1815,"Chatham Hussars",volunteer,
        "The Savannah troop’s register lists Richard F. Williams as captain from 31 August 1812 into 1815.",horse,georgia],
      [1813,1814,"Chatham Light Dragoons",volunteer,
        "John Macpherson Berrien commanded from August 1813 to May 1814. James Moore Wayne took command in July 1814. This troop later merged with the Chatham Hussars.",horse,georgia]
    ],
    IL:[
      [1812,1812,"Moore’s Illinois Volunteer Cavalry",volunteer,
        "Capt. James B. Moore’s St. Clair County roll lists 64 men for the tour from 27 July to 11 August 1812.",horse,illinois],
      [1812,1812,"Tramell’s Illinois Mounted Militia",militia,
        "Lt. Col. Philip Tramell acted as captain of the 4th Regiment’s mounted escort for supplies from Shawneetown to Camp Russell on 30–31 October 1812.",horse,illinois],
      [1812,1812,"Williams’s Illinois Mounted Riflemen",volunteer,
        "Capt. Dudley Williams’s volunteer company of the 4th Illinois Territorial Militia served from 14 October to 5 November 1812.",horse,illinois]
    ],
    MA:[
      ...["Abington","Hanover","Plymouth"].map(town=>[1812,1812,town + " Artillery Company",militia,
        (town === "Plymouth" ? "Capt. William Davis Jr. commanded the Plymouth company when war began. " : "") +
        "The Plymouth, Abington and Hanover companies formed a battalion. Each furnished men for coastal defense.",guns,plymouth]),
      [1814,1814,"Jacobs’s Massachusetts Artillery Company",militia,
        "Capt. Edward F. Jacobs’s company belonged to the 2nd Regiment, 1st Brigade, 5th Division. Joseph Damon served in June, July, September and October 1814.",guns,society],
      [1814,1814,"Loud’s Massachusetts Artillery Company",militia,
        "Capt. Jacob Loud’s company of the 1st Artillery Division answered the Cohasset alarm in June 1814.",guns,weymouth],
      [1814,1814,"New England Guards",militia,
        "Capt. George Sullivan’s Boston artillery company served at the Charlestown Navy Yard under Capt. William Bainbridge from 13 to 23 June 1814.",guns,society]
    ],
    NH:[
      [1814,1814,"Concord Volunteer Artillery",volunteer,
        "Josiah Fernald served in Capt. Peter Robertson’s company at Portsmouth from 10 to 29 September 1814.",guns,society]
    ],
    NJ:[
      [1814,1814,"Van Dyke’s New Jersey Horse Artillery",militia,
        "Capt. James C. Van Dyke’s New Brunswick company served as cavalry with the 3rd New Jersey Detailed Militia. The September–December roll lists 41 men, including 4 teamsters.",horse,jersey],
      [1814,1814,"Cook’s New Jersey Light Dragoons",militia,
        "Capt. James Cook’s Middlesex County company served with the 3rd New Jersey Detailed Militia. Its roll beginning 8 September 1814 lists 22 men. A second roll covers November and December.",horse,jersey]
    ],
    NY:[
      [1812,1813,"Babcock’s New York Volunteer Cavalry",volunteer,
        "The service record of Capt. Lodowick Stanton Babcock dates his command from 6 October 1812 to 15 October 1813.",horse,society]
    ],
    OH:[
      [1812,1812,"McNeal’s Ohio Cavalry Company",militia,
        "William Ferguson served under Capt. John McNeal from 23 August to 14 October 1812.",horse,society],
      [1812,1812,"Nye’s Ohio Cavalry Company",militia,
        "Capt. Ichabod Nye’s company served from 26 August to 4 October 1812.",horse,ohio],
      [1812,1813,"Pearce’s Ohio Light Dragoons",militia,
        "Capt. Benoni Pearce’s company served from 1 November 1812 to 25 January 1813. Part had also served from 8 August to 8 October 1812.",horse,ohio],
      [1812,1813,"Vance’s Ohio Dragoons",militia,
        "Capt. Joseph Vance’s company served from 24 August to 14 October 1812. Part returned for another tour from 1 August to 4 September 1813.",horse,ohio],
      [1813,1813,"Coonrod’s Ohio Cavalry Company",militia,
        "Capt. Henry Coonrod’s company served from 9 to 24 May 1813.",horse,ohio]
    ],
    PA:[
      [1813,1814,"Thomas’s Pennsylvania Artillery Company",militia,
        "Lt. Ziba Hoyt served in Capt. Samuel Thomas’s artillery company of Col. Reese Hill’s regiment in 1813–14.",guns,society],
      [1814,1814,"1st Troop Philadelphia City Cavalry",volunteer,
        "Capt. Charles Ross’s troop scouted between the Delaware River and Chesapeake Bay from late August until its discharge on 12 December 1814.",horse,first],
      [1814,1814,"2nd Troop Philadelphia City Cavalry",volunteer,
        "The Camp Dupont muster of 2 October 1814 names Capt. William Rawle Jr. as commander of the second city troop.",horse,second]
    ],
    SC:[
      [1814,1814,"1st Division Cavalry Company",militia,
        "January 1814 orders directed the division’s detached cavalry company to muster at Pendleton Court House on 20 January and proceed to Abbeville. The notice omits the captain’s name.",horse,carolina],
      [1814,1814,"1st Division Artillery Company",militia,
        "The January 1814 call for federal service included one company of artillery from the 1st Division. The notice gives no captain, strength or gun count.",guns,carolina]
    ],
    TN:[
      [1813,1814,"Nashville Artillery Company",militia,
        "Lt. Robert Armstrong commanded the company in Jackson’s Creek campaign. His service record includes Talladega in November 1813 and Emuckfaw and Enotochopco in January 1814.",guns,society]
    ],
    VA:[
      [1814,1814,"Sower’s Virginia Artillery Company",militia,
        "Joseph Trout served in Capt. John C. Sower’s company of the Augusta County Battalion from 4 January to 13 April 1814.",guns,society]
    ]
  };
  window.stateArms1812 = {sources,states};
})();
