// Independent mounted companies listed outside the regiments and battalions.
// A later enrollment in a listed regiment stays with that parent formation.
(() => {
  "use strict";
  const sources = [
    ["National Archives · Native Americans in the Antebellum U.S. Military, Black Beaver’s Spy Company",
      "https://www.archives.gov/publications/prologue/2007/winter/indians-military.html"],
    ["Texas State Historical Association · John T. Price and his mounted volunteers",
      "https://www.tshaonline.org/handbook/entries/price-john-t"],
    ["William Hugh Robarts · Mexican War Veterans (1887), Independent Companies of Texas Volunteers, pp. 77–78",
      "https://vt.public.ng.mil/Portals/19/Documents/Museum/Mexican_War_Veterans.pdf#page=77"],
    ["The Papers of Mirabeau Buonaparte Lamar · Texas Adjutant General’s order of 21 August 1847, vol. IV, part 1, no. 2344",
      "https://archive.texashistorytrust.org/view/794182201/181/"]
  ];
  const states = {
    TX:[
      [1846,1846,"Black Beaver’s Spy Company","Volunteers",
        "Black Beaver’s mounted Native American volunteers mustered at San Antonio in June 1846 for six months.","cav-co",0],
      [1846,1846,"Price’s Texas Mounted Volunteers","Volunteers",
        "Capt. John T. Price’s company from Victoria and Goliad counties joined Taylor’s army in May 1846 as scouts and escorts. The company mustered out on 25 June.","cav-co",1],
      [1846,1846,"Bell’s Texas Rangers","Volunteers",
        "Capt. Peter H. Bell’s independent company of Rangers served through July 1846. Bell later commanded a separate frontier force.","cav-co",2],
      [1846,1846,"Cady’s Texas Mounted Volunteers","Volunteers",
        "Capt. David C. Cady’s independent mounted company entered service in October 1845 and renewed its enlistment in January 1846.","cav-co",2],
      [1846,1847,"Lamar’s Texas Mounted Volunteers","Volunteers",
        "Capt. Mirabeau B. Lamar’s company entered service at Monterrey in October 1846 and guarded Laredo in 1847. The August order to raise a replacement company applied to the next term of service.","cav-co",3]
    ]
  };
  window.stateArms1846 = {sources,states};
})();
