// U.S. returns and field orders. Each group holds a command path and rows
// [designation, detail, marker, PDF page]. Counts refer to the dated return.
(() => {
  "use strict";
  const records = [];
  const group = (path, rows, page=1) => [Array.isArray(path) ? path : [path],
    rows.map(([name,detail,id,p]) => [name,detail,id,p ?? page])];
  const ordinal = n => n + (n%100 >= 11 && n%100 <= 13 ? "th" : ["th","st","nd","rd"][n%10] || "th");
  const infantry = (num,detail="") => [ordinal(num) + " U.S. Infantry",String(detail),"US:inf-reg-"+num];
  const troops = (name, count, key) => [name,count ? String(count) + " men" : "",key];
  const guns = n => troops("Artillerists",n,"US:art-det");
  const light = n => troops("Light artillery",n,"US:art-det");
  const drag = n => troops("Light dragoons",n,"US:cav-det");
  const regulars = (...rows) => rows.map(([n,count])=>infantry(n,count+" men"));

  records.push({
    year:1814, date:"1814", kind:"return", battle:"Ninth Military District",
    title:"The divisions of George Izard and Jacob Brown",
    file:"1814-American Forces Ninth Military District 18l4 lst (Right) Division- Major Gebneral George Izard.pdf",
    note:"This undated 1814 list places elements of the 1st Rifle Regiment in both divisions. It gives no strengths.",
    groups:[
      group("1st Division · Maj. Gen. George Izard",[
        ["Regiment of Light Artillery","","US:art-reg"],["Light dragoons","Two squadrons","US:cav-det"],
        ...[4,5,6,10,12,13,14,15,16,29,30,31,33,34,37,45].map(n=>infantry(n)),
        ["1st Rifle Regiment","Part of the regiment","US:light-reg-1"]]),
      group("2nd Division · Maj. Gen. Jacob Brown",[
        ["Light dragoons","Two squadrons","US:cav-det"],["Artillery detachment","","US:art-det"],
        ["Corps of Artillery","Serving as infantry","US:art-det"],
        ...[1,9,11,21,22,23,25].map(n=>infantry(n)),["1st Rifle Regiment","Part of the regiment","US:light-reg-1"]])
    ]
  },{
    year:1814, date:"14 July 1814", kind:"return", battle:"U.S. Army strength and distribution",
    title:"Nine military districts and the Lake Ontario frontier",
    file:"1814-07-U.S. Army Strength and Distribution.pdf",
    note:"Some regiments had detachments in several districts. The return lists troops under orders and recruits separately from those already at their stations.",
    groups:[
      group("1st District · Boston, Portsmouth, Portland and Eastport",[...regulars([40,352]),guns(363)]),
      group("2nd District · New London",[...regulars([37,490]),guns(137)]),
      group("3rd District · New York",[guns(378),...regulars([32,335],[41,628],[42,331]),troops("Sea Fencibles",0,"US:nav-det")]),
      group("4th District · Fort Mifflin",[guns(108),drag(200)]),
      group(["5th District","Norfolk · 873 infantry"],[guns(210),infantry(20),infantry(35),infantry(38,"First contingent")]),
      group(["5th District","Baltimore"],[guns(65),infantry(38,"Second contingent · 300 men"),troops("Sea Fencibles",167,"US:nav-det")]),
      group(["5th District","Other posts"],[["Annapolis artillerists","40 men","US:art-det"],
        ["Fort Washington artillerists","79 men","US:art-det"],infantry(36,"St. Mary’s · 320 men")]),
      group("6th District · The Carolinas and Georgia",[drag(135),guns(413),...regulars([8,688],[18,443],[43,261]),
        troops("1st Company, 1st Rifle Regiment",87,"US:light-co-1-1"),troops("Sea Fencibles",100,"US:nav-det")]),
      group("7th District · New Orleans, Mobile and the Creek Nation",[guns(339),...regulars([2,408],[3,400],[7,670],[39,370],[44,89])]),
      group("8th District · Detroit, Sandwich and Sandusky",[guns(142),...[17,19,24,28].map(n=>infantry(n,"Part of the district’s 1,591 infantry")),troops("Rangers",388,"US:light-det")]),
      group(["9th District","Division of the Right"],[light(458),drag(97),guns(181),
        ...regulars([4,655],[5,275],[6,250],[10,254],[12,482],[13,194],[14,137],[15,317],[16,299],[29,374],[30,274],[31,90],[32,165],[34,183]),
        ["1st Rifle Regiment","Second contingent · 223 men","US:light-reg-1"]],2),
      group(["9th District","Under orders to join the division · 4,687 men in all"],[
        ["District recruits","","US:inf-det"],infantry(48),drag(300),light(264)],2),
      group(["Buffalo, Oswego and Sackets Harbor","At the posts"],[
        light(60),drag(443),guns(624),...regulars([9,227],[11,492],[21,458],[25,392]),
        ["1st Rifle Regiment","First contingent · 345 men","US:light-reg-1"]],2),
      group(["Buffalo, Oswego and Sackets Harbor","Under orders to join"],[
        guns(248),...regulars([1,200],[22,359],[23,600]),["Infantry recruits","910 for the 1st, 9th, 11th, 21st and 25th","US:inf-det"]],2)
    ]
  },{
    year:1814, date:"24 August 1814", battle:"Battle of Bladensburg",
    title:"American defenders of Washington", file:"1814-08-Battle of Bladensburg.pdf",
    note:"The American force included regulars, sailors, Marines and militia. The return gives conflicting Maryland totals, so the entries retain individual strengths where available.",
    groups:[
      group("U.S. regulars and naval forces",[
        infantry(36,"One battalion · 350 men"),["12th U.S. Infantry","One company","US:inf-co--12"],
        ["38th U.S. Infantry","One company","US:inf-co--38"],["Dragoon squadron","Lt. Col. J. Laval · 140 men","US:cav-det"],
        ["Sailors and Marines","Commodore Joshua Barney · 600, mostly naval gunners","US:nav-det"]]),
      group("District of Columbia",[
        ["1st Regiment of Militia","Col. Magruder · 535 men","DC:inf-reg-1"],
        ["2nd Regiment of Militia","Col. Brent · 535 men","DC:inf-reg-2"],
        ["Union Rifle Company","Capt. Davidson · 116 men","DC:light-co"],
        ["District of Columbia Rifles","Capt. Stull · 116 men","DC:light-co"],
        ["Navy Yard Rifles","Capt. Doughty · 116 men","DC:light-det"],
        ["Maynard’s militia company","100 men","DC:inf-co"],["Waring’s militia company","100 men","DC:inf-co"],
        troops("District dragoons",50,"DC:cav-det"),["Washington Irish Artillery","Capt. Burch · 75 men","DC:art-co"],
        ["Militia artillery","Maj. Peters · 75 men","DC:art-det"]]),
      group("Maryland militia",[
        ["1st Baltimore County Militia","Col. Schutz · 1,353 men with the 2nd","MD:inf-reg-1"],
        ["2nd Baltimore County Militia","Col. Ragan · strength included with the 1st","MD:inf-reg-2"],
        ["5th Baltimore City Volunteers","Col. Sterrett · 500 men","MD:inf-reg-5"],
        ["Baltimore Rifles","Maj. Pinkney · 150 men","MD:light-det"],
        ["Baltimore Artillery","Two batteries of 6-pounders · 150 men","MD:art-det"],
        ["Annapolis militia","Col. Hood · 800 men","MD:inf-det"],["State militia","Lt. Col. Kramer · 250 men","MD:inf-det"]]),
      group("Virginia militia",[troops("Virginia dragoons",100,"VA:cav-det"),
        ["10th Virginia Militia","Col. G. Minor · 700 men · late arrival in reserve","VA:inf-reg-10"],
        troops("James City County Light Infantry",100,"VA:light-co")]),
      group("American artillery total",[["Field guns","Two 18-pounders, three 12-pounders and twenty-three 6-pounders","US:art-unit"]])
    ]
  },{
    year:1814, date:"25 August 1814", kind:"return", battle:"Plattsburgh garrison",
    title:"American troops before the September battle", file:"1814-08-US Forces at Plattsburg.pdf",
    note:"The strength of 1,771 applies to the six regiments listed together. The return lists Shell’s company and other detachments separately.",
    groups:[
      group("Infantry · 1,771 men combined",[6,29,30,31,33,34].map(n=>infantry(n))),
      group("Separate entries",[troops("Miscellaneous detachments",77,"US:mixed-det"),
        ["Leonard’s light artillery company","100 men","US:art-co"],infantry(15,"Capt. McGlassin · 50 men"),
        ["Shell’s company, 6th U.S. Infantry","80 men","US:inf-co--6"],["13th U.S. Infantry detachment","200 men","US:inf-det-13"]])
    ]
  });

  const movements = "1814-12-American Forces Moving into New Orleans Area.pdf";
  const orleans = (art,a,b,volunteers) => [guns(art), ...regulars([7,a],[44,b]), troops("Louisiana volunteers",volunteers,"LA:inf-det")];
  const horse = [drag(45),troops("Mounted rangers",72,"US:cav-det"),troops("Teche Volunteer Hussars",41,"LA:cav-co")];
  const marines = n => troops("U.S. Marines",n,"US:inf-det");
  const carroll = troops("Carroll’s division",2521,"TN:inf-div");
  const coffee = n => troops("Coffee’s brigade",n,"TN:cav-bde");
  records.push({
    year:1814, date:"14–28 December 1814", kind:"return", battle:"Reinforcements at New Orleans",
    title:"Four dated troop returns",file:movements,
    note:"Each date shows a new count of the force. Many of the same men appear in successive returns. The series continues on 1 January 1815.",
    groups:[
      group("14 December",[...orleans(109,528,395,32),horse[2]]),
      group("18 December",[...orleans(109,636,399,32),...horse]),
      group("20 December",[...orleans(109,636,399,32),...horse,marines(164)]),
      group("28 December",[...orleans(111,635,400,30),drag(40),horse[1],troops("Sprigg’s company",110,"US:inf-co"),
        marines(165),carroll,coffee(175),troops("Mounted dragoons",351,"MS:cav-det")])
    ]
  },{
    year:1814,date:"28 December 1814",battle:"Skirmish near New Orleans",
    title:"The American line on 28 December",file:"1814-12-American Forces Skirmish near New Orleans.pdf",
    note:"The right-wing entries total 818 men, although the return gives 884. The center lists the five companies of Plauché’s battalion. The return also lists 18 Choctaw allies separately.",
    groups:[
      group("Right · U.S. regulars",[["Field artillery","Col. M’Rea · two 6-pounders · 22 men","US:art-det"],
        infantry(7,"Maj. Perie · 465 men"),infantry(44,"Capt. Baker · 331 men")]),
      group("Center · Maj. Plauché’s battalion",[
        ["Carabiniers","Maj. Plauché · 86 men","LA:light-co"],["Dismounted dragoons","Maj. St. Geme · 78 men","LA:cav-co"],
        ["Louisiana Blues","Capt. White · 31 men","LA:inf-co"],["Company of Francs","Capt. Hudry · 33 men","LA:inf-co"],
        ["Chasseurs","Capt. Guibert · 59 men","LA:light-co"]]),
      group("Additional troops",[["Saint-Domingue Free Men of Color","Maj. D’Aquin · 210 men","LA:inf-bn"]]),
      group("Left",[["Tennessee Volunteer Mounted Rifles","Coffee · 563 men","TN:cav-det"],
        ["Orleans Rifle Company","Capt. Beale · 62 men","LA:light-co"],troops("Mississippi dragoons",107,"MS:cav-det")])
    ]
  },{
    year:1815, date:"1 January 1815", kind:"return",battle:"New Orleans troop return",file:movements,
    title:"Jackson’s commands at the start of January",
    note:"The last entry in the series that began on 14 December groups the troops by command.",
    groups:[group("American commands",[troops("Artillery and Marines",170,"US:mixed-det"),
      troops("Col. Ross’s command",1643,"US:inf-bde"),carroll,coffee(1008),troops("Hinds’s dragoons",351,"MS:cav-bn"),
      troops("Col. Young’s command",380,"LA:inf-det")])]
  },{
    year:1815, date:"8 January 1815",battle:"Battle of New Orleans",file:"1815-01-Battle of New Orleans.pdf",
    title:"Line Jackson · Regulars, volunteers and eight batteries",
    note:"The battery numbers run from the Mississippi River toward the swamp. Some men listed with their units also served the guns. The Marine company comes from the Army’s staff ride handbook.",
    groups:[
      group("Line Jackson · Artillery",[
        ["Battery 1","Capt. Humphreys · two 12-pounders and a 6-inch howitzer · regulars and St. Geme’s dragoons","US:art-co-1"],
        ["Battery 2","Lt. Norris · one 24-pounder · sailors from Carolina","US:art-co-2"],
        ["Battery 3","Capts. Dominique and Bluche · two 24-pounders · privateers","US:art-co-3"],
        ["Battery 4","Lt. Crawley · one 32-pounder · sailors from Carolina","US:art-co-4"],
        ["Battery 5","Col. Perry and Lt. Kerr · two 6-pounders","US:art-co-5"],
        ["Battery 6","Gen. Garrigues Flaujeac · one 12-pounder · Lt. Bertel’s detachment","US:art-co-6"],
        ["Battery 7","Lts. Spotts and Chaveau · one 18-pounder and one 6-pounder","US:art-co-7"],
        ["Battery 8","An artillery corporal · brass carronade · Carroll’s militia","US:art-co-8"]]),
      group("Col. George Ross · Regulars and Marines",[
        infantry(7,"Maj. Pire · 430 men · less the Fort St. Philip detachment"),infantry(44,"Capt. Isaac Baker · 240 men in several companies"),
        ["44th U.S. Infantry detachment","Lt. Marant · serving the guns","US:art-det-44"],
        ["U.S. Marine company","1st Lt. Francis DeBellevue","US:inf-co",0]]),
      group("Louisiana volunteers and Mississippi cavalry",[
        ["Orleans Rifle Company","Capt. Thomas Beale · 30 men","LA:light-co"],
        ["New Orleans Volunteer Battalion","Maj. Plauché · 289 men","LA:inf-bn"],
        ["Orleans Free Men of Color","Maj. Lacoste · 280 men","LA:inf-bn"],
        ["Saint-Domingue Free Men of Color","Maj. D’Aquin · 150 men","LA:inf-bn"],
        ["Mississippi cavalry","Maj. Hinds · 150 men","MS:cav-bn"],
        ["Louisiana militia","Col. Young · 250 men","LA:inf-det"]],2),
      group("Carroll’s command",[
        ["Ogden’s cavalry company","50 men with the Attakapas Dragoons","US:cav-co"],
        ["Attakapas Dragoons","Strength included with Ogden’s company","LA:cav-co"],
        ["Chaveau’s horse volunteers","30 men","US:cav-co"]],2),
      group("Kentucky and Tennessee volunteers",[
        ["Kentucky volunteers","Gen. Adair · 1,600 men","KY:inf-det"],["Tennessee volunteers","Gen. Coffee · 500 men","TN:inf-det"]],2)
    ]
  });
  window.districts1812 = records;
})();
