// The original infantry entries retain their group and row addresses.
// These are selected commands from the actions, not complete army returns.
window.addUnionFieldArms = tables => {
  const gettysburg = tables.find(t=>t.battle==="Battle of Gettysburg");
  gettysburg.title = "Iron Brigade, Buford’s cavalry and Calef’s battery";
  gettysburg.note += " The cavalry entries cover Gamble’s and Devin’s brigades on July 1. Calef’s horse artillery supported Buford’s line.";
  gettysburg.sources.push(
    ["Gettysburg National Military Park · Army of the Potomac, Cavalry Corps and Horse Artillery",
      "https://www.nps.gov/gett/learn/historyculture/aop-orderofbattle.htm"],
    ["Gettysburg National Military Park seminar · Calef’s guns on McPherson Ridge",
      "https://www.npshistory.com/series/symposia/gettysburg_seminars/10/essay6.pdf#page=7"]);
  gettysburg.groups.push(
    {name:"Buford’s 1st Division · 1st Brigade · Col. William Gamble",units:[
      ["8th Illinois Cavalry","Maj. John L. Beveridge","cav-reg-8-IL"],
      ["12th Illinois Cavalry","6 companies · Col. George H. Chapman’s command","cav-reg-12-IL"],
      ["3rd Indiana Cavalry","6 companies · Col. George H. Chapman’s command","cav-reg-3-IN"],
      ["8th New York Cavalry","Lt. Col. William L. Markell","cav-reg-8-NY"]
    ]},
    {name:"Buford’s 1st Division · 2nd Brigade · Col. Thomas C. Devin",units:[
      ["6th New York Cavalry","Maj. William E. Beardsley","cav-reg-6-NY"],
      ["9th New York Cavalry","Col. William Sackett","cav-reg-9-NY"],
      ["17th Pennsylvania Cavalry","Col. Josiah H. Kellogg","cav-reg-17-PA"],
      ["3rd West Virginia Cavalry","2 companies · Capt. Seymour B. Conger","cav-reg-3-WV"]
    ]},
    {name:"Horse artillery supporting Buford’s division",units:[
      ["Battery A, 2nd U.S. Artillery","Lt. John H. Calef · 6 guns · 3-inch Ordnance rifles","art-co-A-2-US"]
    ]});
  const vicksburg = tables.find(t=>t.battle==="Siege of Vicksburg");
  vicksburg.title = "Logan’s 3rd Division · Leggett’s brigade, escort and selected batteries";
  vicksburg.note += " The escort and artillery served at division level in McPherson’s XVII Corps.";
  const nps = (name,page)=>["Vicksburg National Military Park · "+name,
    "https://www.nps.gov/vick/learn/historyculture/"+page+".htm"];
  const escort = nps("Company A, 2nd Illinois Cavalry","2nd-illinois-cavalry-company-a");
  const battery = nps("Battery D, 1st Illinois Light Artillery","1st-illinois-light-artillery-battery-d");
  const ohio = nps("3rd Ohio Battery","3rd-battery-ohio-light-artillery");
  vicksburg.sources.push(escort,battery,ohio);
  vicksburg.groups.push(
    {name:"Logan’s headquarters escort",units:[
      ["Company A, 2nd Illinois Cavalry","Lt. William B. Commins","cav-co-A-2-IL",null,null,escort]
    ]},
    {name:"3rd Division · Selected light batteries",units:[
      ["Battery D, 1st Illinois Light Artillery","Capt. Henry A. Rogers","art-co-D-1-IL",null,null,battery],
      ["3rd Ohio Independent Battery","Attached to Logan’s division","art-co-3-OH",null,null,ohio]
    ]});
};
