// Northern campaign. The final return covers Scott's staff in the same archive.
// Groups preserve their command paths. A fourth column identifies the Nafziger page.
window.taylor1846 = (() => {
  "use strict";
  const history = "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/r%26h/r%26h-";
  const art2 = ["U.S. Army · Second Regiment of Artillery, pp. 316–317",history+"2art.htm"];
  const art3 = ["U.S. Army · Third Regiment of Artillery, Mexican War",history+"3art.htm"];
  const art4 = ["U.S. Army · Fourth Regiment of Artillery, Mexican War",history+"4art.htm"];
  const army = "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/";
  const rio = ["U.S. Army · Guns Along the Rio Grande, pp. 16–27",
    army+"G%20Pdf/CMH_Pub_73-2.pdf?ver=9n-zV-G826wMadvAloY80w%3D%3D#page=17"];
  const buena = ["U.S. Army · The Battle of Buena Vista, pp. 10–29",
    army+"D%20PDF/CMH_73-4.pdf?ver=y7O0j7tLh88DS4ioIAwoAg%3D%3D#page=10"];
  const reports = ["Taylor’s official reports · The Medallic History of the United States, pp. 282–298",
    "https://www.gutenberg.org/cache/epub/21880/pg21880-images.html#:~:text=Camp%20Near%20Monterey"];
  const campaign = ["U.S. Army Center of Military History · Mexican War campaigns",
    "https://history.army.mil/Research/Reference-Topics/Army-Campaigns/Brief-Summaries/Mexican-War-Campaigns/"];
  const group = (path,rows,page=1) => [Array.isArray(path) ? path : [path],
    rows.map(row=>page && row.length===3 ? [...row,page] : row)];
  const ord = ["","1st","2nd","3rd","4th","5th","6th","7th","8th"];
  const line = (n,detail="") => [ord[n]+" U.S. Infantry",detail,"US:inf-reg-"+n];
  const dragoons = (n,detail) => [ord[n]+" U.S. Dragoons",detail,"US:cav-reg-"+n];
  const volunteers = (code,n,detail) => {
    const state = {IL:"Illinois",IN:"Indiana",KY:"Kentucky",OH:"Ohio",TN:"Tennessee"}[code];
    return [ord[n]+" "+state+" Volunteer Infantry",detail,code+":inf-reg-"+n];
  };
  const davis = (detail="Col. Jefferson Davis") => ["1st Mississippi Rifles",detail,"MS:light-reg-1"];
  const watson = detail => ["Watson’s Maryland and District of Columbia Volunteer Battalion",detail,"MD:inf-bn"];
  const hays = detail => ["Hays’s Texas Mounted Volunteers",detail,"TX:cav-reg"];
  const wood = detail => ["Wood’s Texas Mounted Volunteers",detail,"TX:cav-reg"];
  const battery = (letter,n,detail) => ["Company "+letter+", "+ord[n]+" U.S. Artillery",detail,"US:art-co-"+letter+"-"+n];
  const duncan = battery("A",2,"Capt. James Duncan · light artillery");
  const ridgely = battery("C",3,"Randolph Ridgely · light artillery");
  const bragg = battery("E",3,"Braxton Bragg · light artillery");
  const child = ["Artillery battalion","Lt. Col. Thomas Childs · serving as infantry","US:art-bn"];
  const heavy = ["Heavy battery","Lt. William H. Churchill · two 18-pounders","US:art-co"];
  const may = ["May’s squadron, 2nd U.S. Dragoons","Capt. Charles A. May","US:cav-det--2"];
  const ker = ["Ker’s squadron, 2nd U.S. Dragoons","Capt. Croghan Ker · wagon train guard","US:cav-det--2"];
  const blanchard = ["Blanchard’s Louisiana Volunteers","One company","LA:inf-co"];
  const twiggs = "1st Division · Brig. Gen. David E. Twiggs";
  const worth = "2nd Division · Brig. Gen. William J. Worth";
  const butler = "Volunteer Division · Maj. Gen. William O. Butler";
  const hamer = "Brig. Gen. Thomas L. Hamer";
  const quitman = "Brig. Gen. John A. Quitman";
  const lane = "Indiana Brigade · Brig. Gen. Joseph Lane";
  const indiana = [
    volunteers("IN",2,"Col. William Bowles"),volunteers("IN",3,"Col. James H. Lane")
  ];
  const kentucky = ["1st Kentucky Mounted Volunteers","Col. Humphrey Marshall · 330 men","KY:cav-reg-1"];
  const arkansas = ["1st Arkansas Mounted Volunteers","Col. Archibald Yell · 479 men","AR:cav-reg-1"];
  const conner = ["Texas Volunteers","Capt. Conner · 61 men","TX:inf-co"];
  const scouts = ["McCulloch’s Texas Rangers","Maj. Ben McCulloch · 27 scouts","TX:cav-co"];
  const staff = ["General staff","Gen. Zachary Taylor · 41 officers and men","US:hq"];
  const records = [{
    year:1846,date:"3–9 May 1846",battle:"Siege of Fort Texas",
    title:"Maj. Jacob Brown’s garrison opposite Matamoros",
    note:"Taylor left the garrison on the Rio Grande while he moved to Point Isabel. The defenders renamed the position Fort Brown after their commander died on 9 May.",
    sources:[
      ["National Park Service · Fort Texas and Fort Brown","https://www.nps.gov/paal/learn/historyculture/siegeofforttexas.htm"],
      ["Maj. Brown’s dispatch of 4 May 1846","https://dmwv.org/mexwar/docs/fttexas.html"],
      art2,art3,["The artillery defending Fort Brown · University of North Texas, p. 36","https://digital.library.unt.edu/ark:/67531/metadc131088/m1/41/"]
    ],
    groups:[group("Fort Texas · Maj. Jacob Brown",[
      line(7,"Garrison infantry"),battery("I",2,"Capt. Lowd · 18-pounders"),
      battery("E",3,"Braxton Bragg · 6-pounders and howitzers")
    ],0)]
  },{
    year:1846,date:"8 May 1846",battle:"Battle of Palo Alto",file:"846ueaa.pdf",
    title:"Taylor’s Army of Occupation",
    note:"Nafziger lists 2,288 men. The two wings follow Taylor’s report of 16 May. Ker guarded the wagons on the left while May stayed in reserve. The heavy battery follows Taylor’s account of two 18-pounders.",
    sources:[rio,art2,art3,art4],
    groups:[
      group(["Right wing · Col. David E. Twiggs","Infantry and guns on the road"],[
        line(5,"Lt. Col. James S. McIntosh"),battery("C",3,"Maj. Samuel Ringgold · light artillery"),heavy
      ]),
      group(["Right wing · Col. David E. Twiggs","3rd Brigade · Lt. Col. John Garland"],[
        line(3,"Capt. Lewis Morris"),line(4,"Maj. George W. Allen")
      ]),
      group("Left wing · 1st Brigade · Lt. Col. William G. Belknap",[
        child,duncan,line(8,"Capt. William Montgomery · left flank")
      ]),
      group("Dragoon squadrons",[ker,may])
    ]
  },{
    year:1846,date:"9 May 1846",battle:"Battle of Resaca de la Palma",file:"846ueab.pdf",
    title:"Taylor’s advance along the Matamoros road",
    note:"The Army campaign history places about 1,800 men in the advance and nearly 500 with the wagons. The train guard below shows the initial dispositions. Some of these troops later joined the pursuit.",
    sources:[reports,art2,art3,["National Park Service · Resaca de la Palma","https://www.nps.gov/paal/learn/historyculture/resacadelapalma.htm"],rio],
    groups:[
      group("1st Brigade · Lt. Col. William G. Belknap",[
        line(4,"Capt. George McCall led the advance party"),line(8,"Reserve, then assault on the guns")
      ]),
      group("2nd Brigade · Col. David E. Twiggs",[
        line(3,"Skirmish line"),line(5,"Lt. Col. James S. McIntosh"),may
      ]),
      group("Artillery on the road",[battery("C",3,"Lt. Randolph Ridgely · Ringgold’s former battery")]),
      group("Supply train guard",[heavy,duncan,ker,child],0)
    ]
  },{
    year:1846,date:"18 August 1846",kind:"return",battle:"Taylor’s field divisions",file:"846uhaa.pdf",
    title:"Regulars and volunteers assembling for Monterrey",
    note:"The return gives 6,670 men in all, including 2,080 with Twiggs and 1,780 with Worth. Henderson’s Texans joined later in August. The Baltimore and Washington contingents served together under Watson.",
    sources:[art2,art3,campaign],
    groups:[
      group([twiggs,"Attached troops"],[dragoons(2,"4 companies · Charles A. May"),ridgely]),
      group([twiggs,"3rd Brigade · Lt. Col. John Garland"],[bragg,line(3,"Maj. Lear"),line(4,"Maj. Allen")]),
      group([twiggs,"4th Brigade · Col. Wilson"],[line(1,"Maj. Abercrombie"),watson("Baltimore and Washington volunteers")]),
      group([worth,"1st Brigade"],[duncan,child,line(8)]),
      group([worth,"2nd Brigade · Col. P. F. Smith"],[
        ["Mackall’s battery","Lt. Mackall","US:art-co"],line(5,"Maj. M. Scott"),line(7,"Capt. Miles"),blanchard
      ]),
      group([butler,"1st Brigade · "+hamer],[volunteers("KY",1,"Col. Ormsby"),volunteers("OH",1,"Col. Mitchell")]),
      group([butler,"2nd Brigade · "+quitman],[volunteers("TN",1,"Col. Campbell"),davis()]),
      group("Texas Division · Maj. Gen. J. Pinckney Henderson",[hays("1st mounted regiment"),wood("2nd mounted regiment")])
    ]
  },{
    year:1846,date:"3 September 1846",kind:"return",battle:"Taylor’s army before Monterrey",file:"846uiaa.pdf",
    title:"Troop strengths in the three divisions",
    note:"Where the return combines strengths, the group heading gives the total for the units listed together.",
    sources:[art2,art3],
    groups:[
      group([twiggs,"Dragoons and volunteers"],[dragoons(2,"4 companies · May · 250 men"),watson("Baltimore battalion · 400 men")]),
      group([twiggs,"Two batteries · 110 men combined"],[ridgely,["Webster’s battery","Capt. Webster","US:art-co--1"]]),
      group([twiggs,"Infantry and Bragg’s battery · 1,320 men combined"],[line(1),line(3),line(4),bragg]),
      group([worth,"Artillery · 100 men combined"],[duncan,["Taylor’s battery","Field artillery","US:art-co"]]),
      group([worth,"Regular infantry · 1,500 men combined"],[line(5),line(7),line(8)]),
      group([worth,"Volunteers"],[["Blanchard’s Louisiana Volunteers","80 men","LA:inf-co"],["Texas Rangers","2 companies · 100 men","TX:cav-det"]]),
      group(butler,[volunteers("OH",1,"Col. Mitchell · 540 men"),volunteers("KY",1,"Col. Ormsby · 540 men"),
        volunteers("TN",1,"Col. Campbell · 540 men"),davis("Col. Davis · 690 men"),hays("Col. Hays · 500 men")])
    ]
  },{
    year:1846,date:"20–24 September 1846",battle:"Battle of Monterrey",file:"846uiac.pdf",
    title:"Taylor’s columns east and west of the city",
    note:"Worth marched on 20 September. The main assaults began the next day. These groups follow Taylor’s report where attachments differ from the 20 September list. Taylor reported two heavy howitzers. Nafziger lists three.",
    sources:[art2,art3,art4,campaign,
      ["U.S. Army · First Regiment of Infantry, companies at Monterrey",history+"1in.htm"],reports],
    groups:[
      group([twiggs,"Garland’s column · eastern approaches"],[
        [...line(1,"Maj. Abercrombie · 4 companies · C, E, G and K"),1,["C","E","G","K"]],
        line(3,"Maj. Lear"),watson("Lt. Col. William Watson · Baltimore and Washington"),bragg
      ]),
      group([twiggs,"Support and field artillery"],[
        line(4,"Covered the siege guns before reinforcing the assault"),ridgely
      ]),
      group([worth,"1st Brigade and attachments · western heights"],[
        line(8),child,blanchard,[...hays("Col. John C. Hays · 1st Texas Mounted Volunteers"),0]
      ]),
      group([worth,"2nd Brigade · Col. P. F. Smith"],[line(5),line(7)]),
      group([worth,"Field batteries"],[duncan,["Taylor’s battery","Field artillery","US:art-co"]]),
      group([butler,hamer],[volunteers("OH",1,"Col. Mitchell"),volunteers("KY",1,"Col. Ormsby · covered the siege guns")]),
      group([butler,quitman],[davis(),volunteers("TN",1,"Col. Campbell")]),
      group("Mounted support · Maj. Gen. J. Pinckney Henderson",[
        dragoons(2,"4 companies · Lt. Col. May"),wood("2nd Texas Mounted Volunteers · fought dismounted on 23 September")
      ]),
      group("Siege guns and other detachments",[
        ["Webster’s battery","Capt. Webster · two 24-pounder howitzers","US:art-co--1"],
        ["Mortar detachment","Capt. Ramsay · 10-inch mortar","US:art-det"],
        ["Mackall’s battery","Assignment uncertain in the return","US:art-co"],
        ["McCulloch’s Texas Rangers","Ranger company","TX:cav-co"]
      ])
    ]
  },{
    year:1846,date:"27 October 1846",kind:"return",battle:"Rio Grande garrisons",file:"846ujac.pdf",
    title:"Maj. Gen. Robert Patterson’s commands along the river",
    note:"The station list names the 1st Indiana at both Reynosa and the river mouth. These entries refer to one regiment. The return gives no strength for either station.",
    sources:[art2],
    groups:[
      group(["Camargo","2nd Brigade · Brig. Gen. Gideon Pillow"],[
        volunteers("TN",2,"Col. Haskell"),["Coffee’s Alabama Volunteer Regiment","Col. Coffee","AL:inf-reg"]
      ]),
      group(["Camargo","Ohio and Kentucky Brigade · Gen. Marshall"],[
        volunteers("KY",2,"Col. McKee"),volunteers("OH",2,"Col. Morgan")
      ]),
      group(["Camargo","Illinois Brigade · Brig. Gen. James Shields"],[
        volunteers("IL",3,"Col. Forman"),volunteers("IL",4,"Col. Baker"),line(2,"Col. Riley")
      ]),
      group("Reynosa · Capt. Swartwout",[battery("H",2,"Capt. Swartwout"),volunteers("IN",1,"Also listed at the river mouth")]),
      group("Matamoros · Col. Clark",[
        volunteers("OH",3,"Col. Curtis"),["Lowd’s battery","Artillery","US:art-co"],
        ["Van Ness’s battery","Artillery","US:art-co"],["Norman’s battery","Artillery","US:art-co"]
      ]),
      group(["Camp Belknap",lane],indiana),
      group("Mouth of the Rio Grande",[volunteers("IN",1,"Col. Drake · also listed at Reynosa")]),
      group("Brazos Island",[["Porter’s battery","Capt. Porter","US:art-co"]]),
      group("Point Isabel · Maj. Gardner",[["Artillery company","Post garrison","US:art-co"]])
    ]
  },{
    year:1846,date:"30 October 1846",kind:"return",battle:"Taylor’s regulars and volunteers",file:"846ujab.pdf",
    title:"Roster with a disputed date",
    note:"Nafziger dates the list 30 October 1846. Its units and many of its strengths match Buena Vista in February 1847, after Scott took most of Taylor’s regulars. The date here preserves the document heading and remains uncertain.",
    sources:[buena,art3],
    groups:[
      group("Regular Army",[
        staff,dragoons(1,"Capt. Steen · 133 men"),dragoons(2,"May · 76 men"),
        ["3rd U.S. Artillery detachment","Capt. Bragg · 150 men","US:art-det--3"],
        ["4th U.S. Artillery detachment","Capt. Washington · 117 men","US:art-det--4"]
      ]),
      group(["Volunteers",lane+" · 1,253 men combined"],indiana),
      group(["Volunteers","Other state troops"],[
        davis("Col. Davis · 368 men"),arkansas,volunteers("IL",1,"Col. Hardin · 580 men"),
        volunteers("IL",2,"Col. Bissell · 573 men"),kentucky,volunteers("KY",2,"Col. McKee · 571 men"),conner,scouts
      ])
    ]
  },{
    year:1847,date:"22–23 February 1847",battle:"Battle of Buena Vista",file:"847ubaa.pdf",
    title:"Taylor’s defensive line and the Saltillo garrison",
    note:"The positions show the opening deployment. Taylor’s report identifies the companies on the ridges and the rear guard at Saltillo. The 4th Artillery history places O’Brien’s guns with Washington’s battery in the field. The men and guns in detachments also appear in their parent units.",
    sources:[buena,art3,art4,["Gen. Taylor’s official report, 6 March 1847","https://www.dmwv.org/mexwar/docs/bvista.html"]],
    groups:[
      group("Headquarters · Maj. Gen. Zachary Taylor",[staff,scouts]),
      group("Road and ridges · Brig. Gen. John E. Wool",[
        battery("B",4,"Capt. Washington · 150 men · eight guns including O’Brien’s three"),
        volunteers("IL",1,"8 companies · Col. John J. Hardin · 580 men"),
        volunteers("IL",2,"8 companies · Col. William H. Bissell · 573 men"),
        ["Texas Volunteers","Capt. Conner · 61 men attached to the 2nd Illinois","TX:inf-co"],
        volunteers("KY",2,"Col. William R. McKee · 571 men")
      ]),
      group("Left flank · Col. Humphrey Marshall",[
        kentucky,arkansas,["Indiana rifle battalion","Maj. Willis Gorman · 4 companies from Lane’s brigade","IN:light-bn"]
      ]),
      group(["Reserve",lane+" · 1,253 men including the rifle battalion"],indiana),
      group(["Reserve","Riflemen, dragoons and artillery"],[
        davis("Col. Jefferson Davis · 368 men"),
        dragoons(1,"Capt. Steen · one squadron · 133 men"),dragoons(2,"Lt. Col. May · one squadron · 76 men"),
        battery("C",3,"Capt. Braxton Bragg · 75 men · four 6-pounders"),
        battery("E",3,"Capt. Thomas W. Sherman · 75 men · four guns")
      ]),
      group("Saltillo · rear guard",[
        ["Illinois detachment","Maj. Warren · 4 companies","IL:inf-det"],
        ["Webster’s company, 1st U.S. Artillery","Two 24-pounder howitzers","US:art-co--1"],
        ["Mississippi rifle detachment","Capt. Rogers · 2 companies guarded the train and camp","MS:light-det--1"],
        ["Shover’s detachment, 3rd U.S. Artillery","One fieldpiece with the train","US:art-det--3",0]
      ])
    ]
  },{
    year:1847,date:"6 August 1847",kind:"return",battle:"Scott’s headquarters at Puebla",file:"847uhab.pdf",
    title:"General staff and departments before the march on Mexico City",
    note:"The Nafziger heading names Taylor. The list identifies Scott’s staff and the four divisions that left Puebla under Scott. This entry covers the staff. See the 7 August Puebla return for Harney’s cavalry and the four divisions.",
    sources:[
      ["U.S. Army · From the Golden Gate to Mexico City, chapter on the advance from Puebla",
        "https://history.army.mil/portals/143/Images/Publications/catalog/70-10.pdf#page=211"],
      ["U.S. Army · The Inspectors General of the United States Army, 1777–1903",
        "https://history.army.mil/portals/143/Images/Publications/catalog/70-16.pdf#page=200"]
    ],
    groups:[
      group("Headquarters · Maj. Gen. Winfield Scott",[
        ["Assistant inspector general","Lt. Col. Ethan Allen Hitchcock","US:hq"],
        ["Acting adjutant general","Capt. H. L. Scott","US:hq"],
        ["Aides to the commanding general","T. Williams, G. W. Lay, S. Hamilton and volunteer aide J. P. Gaines","US:hq"]
      ]),
      group("Engineers and siege train",[
        ["Corps of Engineers","Maj. J. L. Smith · R. E. Lee, P. G. T. Beauregard, I. I. Stevens, Z. B. Tower, G. W. Smith, G. B. McClellan and J. G. Foster","US:eng-det"],
        ["Topographical engineers","Maj. W. Turnbull · J. McClellan, G. Thom and E. L. F. Hardcastle","US:eng-det"],
        ["Ordnance Department","Capt. B. Huger · P. V. Hagner and C. P. Stone with the siege train","US:art-det"]
      ]),
      group("Supply and pay",[
        ["Quartermaster’s department","Capt. J. R. Irwin · eight other captains","US:hq"],
        ["Subsistence Department","Capt. J. B. Grayson and Capt. T. P. Randle","US:hq"],
        ["Pay Department","Majs. E. Kirby, A. Van Buren and A. G. Bennett","US:hq"]
      ]),
      group("Medical Department",[
        ["Surgeon general and regular surgeons","Thomas Lawson · B. F. Harney, R. Satterlee, C. S. Tripler, B. Randall and J. M. Cuyler","US:hq"],
        ["Assistant surgeons","Thirteen officers listed across pages 1 and 2","US:hq",2],
        ["Volunteer surgeons","Four surgeons and two assistant surgeons","US:hq",2],
        ["Surgeons with the volunteers","R. Ritchie, J. Barry, Edwards, L. W. Jordan, R. McSherry and Roberts","US:hq",2]
      ])
    ]
  }];
  return records;
})();
