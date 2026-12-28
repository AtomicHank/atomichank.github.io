// Scott’s 1847 campaign. Path and unit rows follow the field index convention.
// Page numbers refer only to rows supported by that record’s Nafziger sheet.
window.scott1847 = (() => {
  "use strict";
  const marines = "https://www.marines.mil/Portals/1/Publications/Marines%20in%20the%20Mexican%20War%20%20PCN%2019000412200.pdf";
  const march = ["U.S. Marine Corps · Marines in the Mexican War, composition of Scott’s army",marines+"#page=66"];
  const valley = ["Winfield Scott · Report of 28 August 1847, Contreras and Churubusco",
    "https://www.americanhistorycentral.com/entries/battle-of-contreras/"];
  const castle = ["Winfield Scott · Report on Chapultepec and the advance into Mexico City",
    "https://www.americanhistorycentral.com/entries/battle-of-chapultepec/"];
  const chapter = ["Veterans of the Mexican War · Assault on Chapultepec, p. 20",
    "https://tile.loc.gov/storage-services/public/gdcmassbookdig/annualreunionofn00nati/annualreunionofn00nati.pdf#page=94"];
  const ordinal = n => n + (["","st","nd","rd"][n] || "th");
  const inf = (n,detail="") => [ordinal(n)+" U.S. Infantry",detail,"US:inf-reg-"+n];
  const art = (n,detail="Serving as infantry") => [ordinal(n)+" U.S. Artillery",detail,"US:art-reg-"+n];
  const horse = (n,commander) => [ordinal(n)+" U.S. Dragoons",commander+" · Detachment","US:cav-reg-"+n];
  const guns = (name,detail="") => [name,detail,"US:art-co"];
  const rifle = (detail="") => ["U.S. Regiment of Mounted Riflemen",detail,"US:cav-reg"];
  const volt = (detail="") => ["U.S. Voltigeurs",detail,"US:light-reg"];
  const ny = (detail="") => ["Burnett’s New York Volunteer Regiment",detail,"NY:inf-reg-2"];
  const sc = (detail="") => ["1st South Carolina Volunteers (Palmetto Regiment)",detail,"SC:inf-reg-1"];
  const pa = (n,detail="") => [ordinal(n)+" Pennsylvania Volunteer Infantry",detail,"PA:inf-reg-"+n];
  const tn = (n,detail="") => [ordinal(n)+" Tennessee Volunteer Infantry",detail,"TN:inf-reg-"+n];
  const il = (n,detail="") => [ordinal(n)+" Illinois Volunteer Infantry",detail,"IL:inf-reg-"+n];
  const sappers = ["U.S. Sappers and Miners","Lt. Gustavus W. Smith","US:eng-co"];
  const duncan = guns("Duncan’s field battery");
  const taylor = guns("Taylor’s light battery");
  const magruder = guns("Magruder’s field battery","1st U.S. Artillery");
  const reno = guns("Reno’s mountain howitzers","Ordnance Department");
  const light = ["Light battalion","Lt. Col. C. F. Smith","US:light-bn"];
  const cavalry = ["Dragoon squadrons","Maj. Edwin Sumner · Three squadrons","US:cav-det"];
  const illinois = [il(3,"Col. Ferris Foreman"),il(4,"Col. Edward Baker")];
  const garland = [art(2),art(3),inf(4),duncan];
  const clarke = [inf(5),inf(6),inf(8)];
  const riley = [art(4),inf(2),inf(7)];
  const cadwalader = [volt(),inf(14),inf(11)];
  const group = (path,rows) => [Array.isArray(path) ? path : [path],rows];
  const pageOne = (path,rows) => group(path,rows.map(row=>[...row,1]));
  const worth = "1st Division · William Worth";
  const twiggs = "2nd Division · David Twiggs";
  const pillow = "3rd Division · Gideon Pillow";
  const quitman = "4th Division · John Quitman";
  const volunteers = "Volunteer Division · Robert Patterson";
  const army = () => [
    pageOne("Cavalry Brigade · William Harney",[
      horse(1,"Capt. Philip Kearny"),horse(2,"Maj. Edwin Sumner"),horse(3,"Capt. McReynolds")]),
    pageOne([worth,"1st Brigade · John Garland"],garland),
    pageOne([worth,"2nd Brigade · Newman Clarke"],clarke),
    pageOne([twiggs,"1st Brigade · Persifor Smith"],[rifle(),art(1),inf(3),taylor]),
    pageOne([twiggs,"2nd Brigade · Bennet Riley"],riley),
    pageOne([pillow,"Franklin Pierce’s brigade"],[inf(9),inf(12),inf(15),magruder]),
    pageOne([pillow,"George Cadwalader’s brigade"],cadwalader),
    pageOne([quitman,"James Shields’s brigade"],[ny(),sc()]),
    pageOne([quitman,"Samuel Watson’s brigade"],[
      pa(2,"Detachment"),["U.S. Marine Battalion","Maj. Levi Twiggs","US:inf-bn"]]),
    pageOne([quitman,"Division artillery"],[guns("Steptoe’s field battery")])
  ];

  return [{
    year:1847,date:"9–29 March 1847",battle:"Siege of Veracruz",
    title:"Scott’s landing force and the siege batteries",
    note:"Worth’s regulars landed first. Patterson’s volunteers followed, with Twiggs in reserve. Four companies of the 1st Infantry remained to garrison the city and castle after the surrender.",
    sources:[
      ["Commodore David Conner and Winfield Scott · Reports on the landing and surrender",
        "https://www.americanhistorycentral.com/entries/battle-of-veracruz/"],
      ["U.S. Army Medical Department · Organization at Lobos Island","https://achh.army.mil/history/book-medicaldepartment-partfour/"],
      ["U.S. Marine Corps · Edson’s battalion at Veracruz",marines],
      ["K. Jack Bauer · The Veracruz landing and the naval battery","https://www.latinamericanstudies.org/mex-war/veracruz-1847.pdf#page=5"],
      ["U.S. Army Center of Military History · First Regiment of Infantry",
        "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/r%26h/r%26h-1in.htm"],
      ["Philip Katcher · The Mexican-American War, Worth’s and Twiggs’s regulars",
        "https://ciia-historia-militar.iniseg.es/administracion/public/uploads/adjuntos/the-mexican-american-war-1846-1848-archivo_3358.pdf#page=43"],
      ["The United States and Mexico · Vera Cruz, pp. 378–379",
        "https://cdigital.cabu.uanl.mx/ffdr/3/1020002343/1020002343_038.pdf#page=7"]
    ],
    groups:[
      group("Regulars · William Worth",[
        inf(4),inf(5,"With a company of Louisiana volunteers"),inf(6,"With a company of Kentucky volunteers"),inf(8),
        art(2),art(3,"First landing wave · Southeast sector"),duncan,
        ["U.S. Marine Battalion","Capt. Alvin Edson · Attached to the 3rd Artillery","US:inf-bn"]]),
      group([volunteers,"Gideon Pillow’s brigade"],[
        tn(1,"Col. William Campbell"),tn(2,"Col. William Haskell"),pa(1,"Col. Francis Wynkoop"),pa(2,"Col. William Roberts"),guns("Artillery battery")]),
      group([volunteers,"John Quitman’s brigade"],[
        sc("Col. Pierce Butler"),["1st Georgia Volunteer Infantry","Col. Henry Jackson","GA:inf-reg-1"],
        ["Coffee’s Alabama Volunteer Regiment","","AL:inf-reg"]]),
      group([volunteers,"James Shields’s brigade"],[ny("Col. Ward Burnett"),...illinois]),
      group("Regulars · David Twiggs",[
        [...inf(1,"4 companies · C, E, G and K · Lt. Col. Henry Wilson"),null,["C","E","G","K"]],
        inf(2),inf(3),inf(7),art(1),art(4),rifle("Dismounted"),taylor]),
      group("Mounted troops",[
        horse(1,"Composite command"),horse(2,"Composite command"),
        ["1st Tennessee Mounted Volunteers","Served with the regular dragoons","TN:cav-reg-1"]]),
      group("Home Squadron and siege batteries",[
        ["Home Squadron","Commodores David Conner and Matthew Perry","US:nav-unit"],
        ["Naval battery ashore","Three 8-inch shell guns and three 32-pounders","US:art-co"],
        ["Army siege batteries","Bombardment began on 22 March","US:art-det"]])
    ]
  },{
    year:1847,date:"18 April 1847",battle:"Battle of Cerro Gordo",
    title:"Harney’s assault and the turning movement toward Jalapa",
    file:"847udaa.pdf",
    note:"Harney took command of Smith’s brigade during Smith’s illness. The field reports place the New York and two Illinois regiments with Shields. The volunteer assignments below follow those reports and Semmes’s account where they differ from the Nafziger sheet.",
    sources:[
      ["Raphael Semmes · The Campaign of General Scott in the Valley of Mexico, pp. 67–68",
        "https://upload.wikimedia.org/wikipedia/commons/4/4b/The_campaign_of_General_Scott%2C_in_the_valley_of_Mexico_%28IA_campaignofgenera00semm_0%29.pdf#page=75"],
      ["Scott and Twiggs · Reports from Cerro Gordo, National Intelligencer, 22 May 1847",
        "https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_firedrake_ver01/data/sn83045784/00415661575/1847052201/0556.pdf"]
    ],
    groups:[
      group([twiggs,"William Harney · Assault on the heights"],[
        rifle("Maj. Edwin Sumner, then Maj. William Loring"),art(1,"Lt. Col. Thomas Childs"),
        inf(7,"Lt. Col. Joseph Plympton"),inf(3,"Capt. Alexander · Attached from Riley"),sappers]),
      group([twiggs,"Bennet Riley · Flank march"],[
        art(4,"Maj. Gardner"),inf(2,"Capt. Morris · Two companies deployed as skirmishers")]),
      group([twiggs,"Artillery on the heights"],[
        guns("Steptoe’s battery","One 24-pounder and two 24-pound howitzers"),
        guns("Talcott’s battery","Rockets and mountain howitzers")]),
      group([volunteers,"James Shields · Jalapa road"],[...illinois,ny("Col. Ward Burnett")]),
      group([volunteers,"Gideon Pillow · Assault on the river flank"],[
        tn(2,"Col. William Haskell · Assault column"),pa(1,"Col. Francis Wynkoop · Assault column"),
        tn(1,"Col. William Campbell · Support"),pa(2,"Col. William Roberts · Support"),
        ["Tennessee mounted detachment","","TN:cav-det"],["Kentucky Volunteers","Capt. Williams","KY:inf-co"]]),
      pageOne([worth,"John Garland · Support"],garland),
      pageOne([worth,"Newman Clarke · Support"],clarke)
    ]
  },{
    year:1847,date:"7 August 1847",battle:"Puebla",kind:"return",file:"847uhaa.pdf",
    title:"Scott’s army on the march from Puebla",
    note:"Harney commanded detachments of three dragoon regiments. The Marine Corps history places the Marine battalion and the Pennsylvania detachment together under Lt. Col. Samuel Watson. The Nafziger return puts the Marines under Shields and names Roberts with the Pennsylvanians.",
    sources:[march],groups:army()
  },{
    year:1847,date:"19–20 August 1847",battle:"Battle of Contreras",file:"846uhab.pdf",
    title:"Persifor Smith’s dawn attack at Padierna",
    note:"The archive sheet headed “Contreres” gives 24 August 1846 and lists a different force. Scott’s report dates the action to 19–20 August 1847 and identifies the assault brigades and detachments shown here.",
    sources:[march,valley],
    groups:[
      group(["Rear attack · Persifor Smith","Bennet Riley · Leading brigade"],riley),
      group(["Rear attack · Persifor Smith","George Cadwalader · Assault regiments"],[volt(),inf(11)]),
      group(["Rear attack · Persifor Smith","Smith’s brigade · Maj. Justin Dimick"],[
        sappers,art(1),inf(3,"Less the companies with Ransom"),rifle("Less the companies with Ransom")]),
      group("Village guard · James Shields",[ny("Held the road toward the capital"),sc("Defended the village")]),
      group("Detached from Pierce’s brigade",[inf(15,"Col. George Morgan · With the brigades near the village")]),
      group("Frontal attack · Col. Truman Ransom",[
        inf(9,"Col. Ransom · Guided by Capt. Robert E. Lee"),
        inf(3,"Detached companies"),inf(12,"Detached companies"),rifle("Detached companies")]),
      group("Artillery · 19 August",[magruder])
    ]
  },{
    year:1847,date:"20 August 1847",battle:"Battle of Churubusco",
    title:"San Antonio, the bridgehead and the convent",
    note:"After Contreras, Scott redirected the divisions against San Antonio and Churubusco. The 4th Artillery stayed at Contreras to guard the camp. The mounted riflemen joined Shields on the left.",
    sources:[march,valley],
    groups:[
      group(["William Worth · San Antonio and the bridge","John Garland’s brigade"],[
        art(2,"Maj. Galt · Serving as infantry"),art(3,"Lt. Col. Belton · Serving as infantry"),
        inf(4,"Maj. Lee"),light,guns("Duncan’s field battery","Two guns later fired against the convent")]),
      group(["William Worth · San Antonio and the bridge","Newman Clarke’s brigade"],[
        inf(5,"Lt. Col. Scott"),inf(6,"Followed the 5th and 8th across the ditch"),inf(8,"Maj. Waite")]),
      group("Gideon Pillow · George Cadwalader’s brigade",[
        inf(11,"Lt. Col. Graham · Bridgehead"),inf(14,"Col. Trousdale · Bridgehead"),volt("Reserve")]),
      group(["David Twiggs · Convent","Persifor Smith’s brigade and supporting arms"],[
        art(1),inf(3,"Capt. Alexander · Assault on the convent"),taylor,sappers]),
      group(["David Twiggs · Convent","Bennet Riley’s brigade"],[
        inf(2,"Capt. Morris"),inf(7,"Lt. Col. Plympton")]),
      group(["James Shields · Left flank","Franklin Pierce’s brigade"],[
        inf(9,"Col. Ransom"),inf(12,"Capt. Wood"),inf(15,"Col. Morgan, then Lt. Col. Howard")]),
      group(["James Shields · Left flank","Volunteer brigade and supporting arms"],[
        ny("Col. Burnett, then Lt. Col. Baxter"),sc("Col. Butler, then Lt. Col. Dickinson and Maj. Gladden"),
        reno,rifle("Maj. Loring · Reinforcements under Maj. Sumner"),
        ["Sibley’s troop","2nd U.S. Dragoons","US:cav-co--2"]]),
      group("William Harney · Pursuit to the San Antonio gate",[
        ["Kearny’s troop","1st U.S. Dragoons · Led the charge","US:cav-co--1"],
        ["McReynolds’s troop","3rd U.S. Dragoons","US:cav-co--3"]])
    ]
  },{
    year:1847,date:"8 September 1847",battle:"Mexico City",kind:"return",file:"847uiaa.pdf",
    title:"Scott’s four divisions and cavalry brigade",
    note:"The Nafziger sheet names both Mexico City and Chapultepec but bears the date of Molino del Rey. This return shows the wider army. Separate orders of battle cover the attacks on 8 and 13 September. Watson’s brigade follows the Marine Corps account.",
    sources:[march,castle],
    groups:[...army(),pageOne("Additional troops",[
      ["Sappers","","US:eng-det"],["Miners","","US:eng-det"],reno])]
  },{
    year:1847,date:"8 September 1847",battle:"Battle of Molino del Rey",
    title:"Worth’s reinforced division at the mill and Casa Mata",
    note:"Scott assigned the attack to Worth. Cadwalader’s brigade, three dragoon squadrons and heavy guns reinforced him. Pierce reached the field as the fighting ended. The assault column drew men from the regiments listed here.",
    sources:[
      march,["Aztec Club of 1847 · Deployment at the mill","https://www.aztecclub.com/Molino.htm"],
      ["Winfield Scott · Dispatch of 11 September 1847","https://www.dmwv.org/mexwar/docs/molino.html"]
    ],
    groups:[
      group("Right · John Garland",[
        art(2),art(3),inf(4),guns("Drum’s battery","4th U.S. Artillery")]),
      group("Center · Assault column and supports",[
        ["Assault column","Maj. George Wright · 500 men","US:inf-det"],light,
        guns("Heavy guns","Capt. Benjamin Huger · Siege train")]),
      group("Left · James McIntosh",[...clarke,duncan]),
      group("Reserve · George Cadwalader",cadwalader),
      group("Cavalry · Edwin Sumner",[cavalry])
    ]
  },{
    year:1847,date:"13 September 1847",battle:"Battle of Chapultepec",
    title:"Pillow’s western assault and Quitman’s advance from the southeast",
    note:"Shields’s New York and South Carolina volunteers crossed the meadows with the 2nd Pennsylvania on Quitman’s left and joined the final assault. The two main columns drew storming parties from other divisions. Scott then sent Worth toward San Cosmé and Quitman toward Belén.",
    sources:[chapter,march,castle],
    groups:[
      group(["Gideon Pillow · Western assault","Storming column and supports"],[
        ["Worth’s storming party","Capt. McKenzie · About 250 officers and men with ladders","US:inf-det"],
        volt("Col. Andrews and Lt. Col. Johnstone · Two detachments"),reno,
        inf(9,"Col. Truman Ransom"),inf(15,"Lt. Col. Howard and Maj. Woods · Later garrisoned the castle")]),
      group(["Gideon Pillow · Western assault","Newman Clarke’s brigade from Worth"],[
        inf(5,"Capt. Chapman"),inf(8,"Maj. Montgomery"),inf(6,"Lt. Edward Johnson · Part of the regiment")]),
      group(["Gideon Pillow · Western assault","Northern base of the hill"],[
        inf(11,"Lt. Col. Hébert"),inf(14,"Col. Trousdale"),guns("Magruder’s field battery","Lt. Jackson took one section forward")]),
      group(["John Quitman · Southeastern assault","James Shields’s volunteer brigade"],[
        ny("Left of Quitman’s line"),sc("Left of Quitman’s line")]),
      group(["John Quitman · Southeastern assault","Samuel Watson’s brigade"],[
        pa(2,"Detachment · Crossed the meadows with Shields"),
        ["U.S. Marine Battalion","Marines joined both the road and hill assaults","US:inf-bn"]]),
      group(["John Quitman · Southeastern assault","Storming parties on the causeway"],[
        ["Twiggs’s storming party","Capt. Casey, then Capt. Paul","US:inf-det"],
        ["Quitman’s storming party","Maj. Levi Twiggs, then Capt. Miller · 120 Marines and soldiers","US:inf-det"]]),
      group(["John Quitman · Southeastern assault","Persifor Smith · Right flank"],[
        rifle("Men under Capt. Roberts helped take the road batteries"),art(1),inf(3)]),
      group("Heavy batteries · Capt. Benjamin Huger",[
        ["Battery 1","Capt. Drum and Lt. Andrews · Quitman’s front","US:art-co-1"],
        ["Battery 2","Lt. Hagner · Quitman’s front","US:art-co-2"],
        ["Battery 3","Capt. Brooks and Lt. Anderson · Pillow’s front","US:art-co-3"],
        ["Battery 4","Lt. Stone · Pillow’s front","US:art-co-4"]]),
      group("William Worth · Advance toward San Cosmé",[...garland,light,cavalry]),
      group("David Twiggs · Diversion at the southern gates",[
        ...riley,taylor,guns("Steptoe’s field battery","Later rejoined Quitman")])
    ]
  }];
})();
