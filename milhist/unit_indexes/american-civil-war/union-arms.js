// Individual Union entries from F. H. Dyer's A Compendium of the War
// of the Rebellion, Part III, as transcribed by the Civil War Archive.
// Use the service years in the unit histories, limited to 1861–65.
// Bare cross-references, uncompleted organizations and entries lacking
// service dates are omitted. Each fragment links to the original entry.
window.unionArms = (() => {
  "use strict";
  const archive = "https://www.civilwararchive.com/Unreghst/";
  const parents = new WeakMap();
  // [state, source page, [first year, last year, title, marker, fragment][]]
  const lists = [
    ["AR","unartr",[
      [1863,1865,"1st Arkansas Light Battery","art-co-1","1starty"],
      [1864,1864,"1st Arkansas Light Battery (African Descent)","art-co-1","1startyad"]
    ]],
    ["CO","uncotr",[
      [1862,1865,"McLain’s Independent Battery, Colorado Territory","art-co","arty"]
    ]],
    ["CT","unctarty",[
      [1861,1865,"1st Connecticut Light Battery","art-co-1","1stlt"],
      [1862,1865,"2nd Connecticut Light Battery","art-co-2","2ndlt"],
      [1864,1865,"3rd Connecticut Light Battery","art-co-3","3rdlt"]
    ]],
    ["DE","undetr",[
      [1864,1864,"Mulligan’s (Milligan’s) Independent Cavalry Company, Delaware","cav-co","mill"],
      [1863,1865,"Ahl’s Delaware Heavy Artillery Company","art-co","ahls"]
    ]],
    ["DC","undctr",[
      [1861,1861,"Owens’ Militia Cavalry Company, District of Columbia","cav-co","owen"]
    ]],
    ["IL","unilcav2",[
      [1861,1862,"Carmichael’s Independent Cavalry Company, Illinois","cav-co","carmichaels"],
      [1861,1862,"Dollins’ Independent Cavalry Company, Illinois","cav-co","dollins"],
      [1862,1862,"Ford’s Independent Cavalry Company, Illinois","cav-co","fords"],
      [1861,1862,"Gilbert’s Independent Cavalry Company, Illinois","cav-co","gilberts"],
      [1861,1862,"Hutchin’s Independent Cavalry Company, Illinois","cav-co","hutchins"],
      [1861,1862,"Jenk’s Independent Cavalry Company, Illinois","cav-co","jenks"],
      [1861,1862,"Dodson’s Kane County Independent Cavalry Company, Illinois","cav-co","dodsons"],
      [1861,1861,"Marx’s Independent Cavalry Company, Illinois","cav-co","marxs"],
      [1861,1862,"O’Harnett’s Independent Cavalry Company, Illinois","cav-co","oharnetts"],
      [1861,1864,"Schambeck’s Independent Cavalry Company, Illinois","cav-co","schambecks"],
      [1861,1863,"Sherer’s Independent Cavalry Company, Illinois","cav-co","sherers"],
      [1861,1862,"Stewart’s Independent Cavalry Company, Illinois","cav-co","stewartsind"],
      [1861,1861,"Thielman’s Independent Cavalry Company, Illinois","cav-co","thielmansind"]
    ]],
    ["IL","unilart1",[
      [1861,1865,"Battery A, 1st Illinois Light Artillery","art-co-A-1","bata"],
      [1861,1865,"Battery B, 1st Illinois Light Artillery","art-co-B-1","batb"],
      [1861,1865,"Battery C, 1st Illinois Light Artillery","art-co-C-1","batc"],
      [1861,1865,"Battery D, 1st Illinois Light Artillery","art-co-D-1","batd"],
      [1861,1865,"Battery E, 1st Illinois Light Artillery","art-co-E-1","bate"],
      [1862,1865,"Battery F, 1st Illinois Light Artillery","art-co-F-1","batf"],
      [1862,1865,"Battery G, 1st Illinois Light Artillery","art-co-G-1","batg"],
      [1862,1865,"Battery H, 1st Illinois Light Artillery","art-co-H-1","bath"],
      [1862,1865,"Battery I, 1st Illinois Light Artillery","art-co-I-1","bati"],
      [1862,1864,"Battery K, 1st Illinois Light Artillery","art-co-K-1","batk"],
      [1865,1865,"Battery K, 1st Illinois Light Artillery","art-co-K-1","batkre"],
      [1862,1865,"Battery L, 1st Illinois Light Artillery","art-co-L-1","batl"],
      [1862,1865,"Battery M, 1st Illinois Light Artillery","art-co-M-1","batm"],
      [1861,1865,"Battery A, 2nd Illinois Light Artillery","art-co-A-2","2ndbata"],
      [1861,1865,"Battery B, 2nd Illinois Light Artillery","art-co-B-2","2ndbatb"],
      [1861,1865,"Battery C, 2nd Illinois Light Artillery","art-co-C-2","2ndbatc"],
      [1861,1864,"Battery D, 2nd Illinois Light Artillery","art-co-D-2","2ndbatd"]
    ]],
    ["IL","unilart2",[
      [1861,1864,"Battery E, 2nd Illinois Light Artillery","art-co-E-2","2ndbate"],
      [1861,1865,"Battery F, 2nd Illinois Light Artillery","art-co-F-2","2ndbatf"],
      [1861,1865,"Battery G, 2nd Illinois Light Artillery","art-co-G-2","2ndbatg"],
      [1861,1865,"Battery H, 2nd Illinois Light Artillery","art-co-H-2","2ndbath"],
      [1861,1865,"Battery I, 2nd Illinois Light Artillery","art-co-I-2","2ndbati"],
      [1861,1865,"Battery K, 2nd Illinois Light Artillery","art-co-K-2","2ndbatk"],
      [1862,1865,"Battery L, 2nd Illinois Light Artillery","art-co-L-2","2ndbatl"],
      [1862,1864,"Battery M, 2nd Illinois Light Artillery","art-co-M-2","2ndbatm"],
      [1863,1864,"Bridges’ Independent Battery, Illinois","art-co","bridges"],
      [1861,1861,"Busteed’s Independent Battery, Illinois","art-co","busteeds"],
      [1862,1865,"Chicago Board of Trade Independent Battery, Illinois","art-co","chicago"],
      [1862,1862,"Chapman’s Peoria Independent Battery, Illinois","art-co","chapmans"],
      [1862,1865,"Chicago Mercantile Independent Battery, Illinois","art-co","chicagomer"],
      [1861,1865,"Cogswell’s Independent Battery, Illinois","art-co","cogswells"],
      [1863,1865,"Colvin’s Independent Battery, Illinois","art-co","colvins"],
      [1862,1865,"Renwick’s Elgin Independent Battery, Illinois","art-co","renwicks"],
      [1862,1865,"Henshaw’s Independent Battery, Illinois","art-co","henshaws"],
      [1862,1865,"Springfield Independent Battery, Illinois","art-co","springfield"]
    ]],
    ["IN","unincav",[
      [1861,1865,"Stewart’s Independent Cavalry Company, Indiana","cav-co","stewarts"],
      [1861,1865,"Bracken’s Independent Cavalry Company, Indiana","cav-co","brackens"]
    ]],
    ["IN","uninarty",[
      [1861,1865,"1st Indiana Independent Battery","art-co-1","1st"],
      [1861,1865,"2nd Indiana Independent Battery","art-co-2","2nd"],
      [1861,1865,"3rd Indiana Independent Battery","art-co-3","3rd"],
      [1861,1865,"4th Indiana Independent Battery","art-co-4","4th"],
      [1861,1864,"5th Indiana Independent Battery","art-co-5","5th"],
      [1861,1865,"6th Indiana Independent Battery","art-co-6","6th"],
      [1861,1865,"7th Indiana Independent Battery","art-co-7","7th"],
      [1861,1865,"8th Indiana Independent Battery","art-co-8","8th"],
      [1861,1865,"9th Indiana Independent Battery","art-co-9","9th"],
      [1862,1865,"10th Indiana Independent Battery","art-co-10","10th"],
      [1861,1864,"11th Indiana Independent Battery","art-co-11","11th"],
      [1862,1865,"12th Indiana Independent Battery","art-co-12","12th"],
      [1862,1865,"13th Indiana Independent Battery","art-co-13","13th"],
      [1862,1865,"14th Indiana Independent Battery","art-co-14","14th"],
      [1862,1865,"15th Indiana Independent Battery","art-co-15","15th"],
      [1862,1865,"16th Indiana Independent Battery","art-co-16","16th"],
      [1862,1865,"17th Indiana Independent Battery","art-co-17","17th"],
      [1862,1865,"18th Indiana Independent Battery","art-co-18","18th"],
      [1862,1865,"19th Indiana Independent Battery","art-co-19","19th"],
      [1862,1865,"20th Indiana Independent Battery","art-co-20","20th"],
      [1862,1865,"21st Indiana Independent Battery","art-co-21","21st"],
      [1862,1865,"22nd Indiana Independent Battery","art-co-22","22nd"],
      [1862,1865,"23rd Indiana Independent Battery","art-co-23","23rd"],
      [1862,1865,"24th Indiana Independent Battery","art-co-24","24th"],
      [1864,1865,"25th Indiana Independent Battery","art-co-25","25th"],
      [1861,1865,"26th Indiana Independent Battery","art-co-26","wilders"]
    ]],
    ["IA","uniaarty",[
      [1861,1865,"1st Iowa Independent Battery","art-co-1","1starty"],
      [1861,1865,"2nd Iowa Independent Battery","art-co-2","2ndarty"],
      [1861,1865,"3rd Iowa Independent Battery","art-co-3","3rdarty"],
      [1863,1865,"4th Iowa Independent Battery","art-co-4","4tharty"]
    ]],
    ["KS","unksarty",[
      [1861,1865,"1st Kansas Independent Battery","art-co-1","1starty"],
      [1862,1865,"2nd Kansas Independent Battery","art-co-2","2ndarty"],
      [1861,1865,"3rd Kansas Independent Battery","art-co-3","3rdarty"],
      [1864,1864,"Zisch’s Militia Battery, Kansas","art-co","zisch"]
    ]],
    ["KY","unkyarty",[
      [1861,1865,"Battery A, Kentucky Light Artillery","art-co-A","stone"],
      [1861,1864,"Battery B, Kentucky Light Artillery","art-co-B","hewitt"],
      [1863,1865,"Battery C, Kentucky Light Artillery","art-co-C","batc"],
      [1863,1865,"Battery E, Kentucky Light Artillery","art-co-E","bate"],
      [1861,1865,"Simmond’s Battery, Kentucky","art-co","simmond"]
    ]],
    ["LA","unlaarty",[
      [1863,1864,"1st Louisiana Light Battery (African Descent)","art-co-1","1stlight"],
      [1863,1864,"2nd Louisiana Light Battery (African Descent)","art-co-2","2ndlight"],
      [1863,1864,"3rd Louisiana Light Battery (African Descent)","art-co-3","3rdlight"]
    ]],
    ["ME","unmearty",[
      [1861,1865,"1st Maine Light Battery","art-co-1","1stlight"],
      [1861,1865,"2nd Maine Light Battery","art-co-2","2ndlight"],
      [1861,1865,"3rd Maine Light Battery","art-co-3","3rdlight"],
      [1861,1865,"4th Maine Light Battery","art-co-4","4thlight"],
      [1861,1865,"5th Maine Light Battery","art-co-5","5thlight"],
      [1862,1865,"6th Maine Light Battery","art-co-6","6thlight"],
      [1863,1865,"7th Maine Light Battery","art-co-7","7thlight"]
    ]],
    ["MD","unmdcav",[
      [1862,1865,"Smith’s Independent Cavalry Company, Maryland","cav-co","smiths"]
    ]],
    ["MD","unmdarty",[
      [1861,1865,"Battery A, Maryland Light Artillery","art-co-A","rigbys"],
      [1863,1864,"Battery A, Maryland Junior Light Artillery","art-co-A","bata"],
      [1861,1865,"Battery B, Maryland Light Artillery","art-co-B","snows"],
      [1863,1864,"Battery B, Maryland Junior Light Artillery","art-co-B","batb"],
      [1864,1865,"Battery D, Maryland Light Artillery","art-co-D","batd"],
      [1862,1865,"Baltimore Independent Battery, Maryland","art-co","baltimore"]
    ]],
    ["MA","unmaarty",[
      [1861,1861,"Cook’s Boston Battery, Massachusetts","art-co","cooks"],
      [1861,1864,"1st Massachusetts Light Battery","art-co-1","1st"],
      [1861,1865,"2nd Massachusetts Light Battery","art-co-2","2nd"],
      [1861,1864,"3rd Massachusetts Light Battery","art-co-3","3rd"],
      [1861,1865,"4th Massachusetts Light Battery","art-co-4","4th"],
      [1861,1865,"5th Massachusetts Light Battery","art-co-5","5th"],
      [1862,1865,"6th Massachusetts Light Battery","art-co-6","6th"],
      [1861,1865,"7th Massachusetts Light Battery","art-co-7","7th"],
      [1862,1862,"8th Massachusetts Light Battery","art-co-8","8th"],
      [1862,1865,"9th Massachusetts Light Battery","art-co-9","9th"],
      [1862,1865,"10th Massachusetts Light Battery","art-co-10","10th"],
      [1862,1863,"11th Massachusetts Light Battery","art-co-11","11th"],
      [1864,1865,"11th Massachusetts Light Battery","art-co-11","11thr"],
      [1862,1865,"12th Massachusetts Light Battery","art-co-12","12th"],
      [1862,1865,"13th Massachusetts Light Battery","art-co-13","13th"],
      [1864,1865,"14th Massachusetts Light Battery","art-co-14","14th"],
      [1863,1865,"15th Massachusetts Light Battery","art-co-15","15th"],
      [1864,1865,"16th Massachusetts Light Battery","art-co-16","16th"]
    ]],
    ["MI","unmiarty",[
      [1861,1865,"Battery A, 1st Michigan Light Artillery","art-co-A-1","bata"],
      [1861,1865,"Battery B, 1st Michigan Light Artillery","art-co-B-1","batb"],
      [1861,1865,"Battery C, 1st Michigan Light Artillery","art-co-C-1","batc"],
      [1861,1865,"Battery D, 1st Michigan Light Artillery","art-co-D-1","batd"],
      [1861,1865,"Battery E, 1st Michigan Light Artillery","art-co-E-1","bate"],
      [1862,1865,"Battery F, 1st Michigan Light Artillery","art-co-F-1","batf"],
      [1862,1865,"Battery G, 1st Michigan Light Artillery","art-co-G-1","batg"],
      [1862,1865,"Battery H, 1st Michigan Light Artillery","art-co-H-1","bath"],
      [1862,1865,"Battery I, 1st Michigan Light Artillery","art-co-I-1","bati"],
      [1862,1865,"Battery K, 1st Michigan Light Artillery","art-co-K-1","batk"],
      [1863,1865,"Battery L, 1st Michigan Light Artillery","art-co-L-1","batl"],
      [1863,1865,"Battery M, 1st Michigan Light Artillery","art-co-M-1","batm"],
      [1864,1865,"13th Michigan Independent Battery","art-co-13","13th"],
      [1864,1865,"14th Michigan Independent Battery","art-co-14","14th"]
    ]],
    ["MN","unmnarty",[
      [1861,1865,"1st Minnesota Independent Battery","art-co-1","1stlight"],
      [1862,1865,"2nd Minnesota Independent Battery","art-co-2","2ndlight"],
      [1863,1865,"3rd Minnesota Independent Battery","art-co-3","3rdlight"]
    ]],
    ["MO","unmocav2",[
      [1861,1861,"Company A, 1st U.S. Reserve Corps Cavalry (Missouri)","cav-co","1st"],
      [1861,1862,"Hawkin’s Cavalry Company, Missouri","cav-co","hawkins"],
      [1861,1861,"Irish Dragoons · Naughton’s Cavalry Company, Missouri","cav-co","irish"],
      [1861,1861,"Loring’s Cavalry Company, Missouri","cav-co","lorings"]
    ]],
    ["MO","unmoarty",[
      [1862,1864,"1st Missouri State Militia Battery","art-co-1","1stbat"],
      [1861,1865,"Battery A, 1st Missouri Light Artillery","art-co-A-1","bata1"],
      [1861,1864,"Battery B, 1st Missouri Light Artillery","art-co-B-1","batb1"],
      [1861,1865,"Battery C, 1st Missouri Light Artillery","art-co-C-1","batc1"],
      [1862,1865,"Battery D, 1st Missouri Light Artillery","art-co-D-1","batd1"],
      [1861,1864,"Battery E, 1st Missouri Light Artillery","art-co-E-1","bate1"],
      [1861,1865,"Battery F, 1st Missouri Light Artillery","art-co-F-1","batf1"],
      [1861,1865,"Battery G, 1st Missouri Light Artillery","art-co-G-1","batg1"],
      [1862,1865,"Battery H, 1st Missouri Light Artillery","art-co-H-1","bath1"],
      [1862,1865,"Battery I, 1st Missouri Light Artillery","art-co-I-1","bati1"],
      [1862,1865,"Battery K, 1st Missouri Light Artillery","art-co-K-1","batk1"],
      [1862,1865,"Battery L, 1st Missouri Light Artillery","art-co-L-1","batl1"],
      [1861,1865,"Battery M, 1st Missouri Light Artillery","art-co-M-1","batm1"],
      [1862,1865,"Battery A, 2nd Missouri Light Artillery","art-co-A-2","bata2"],
      [1862,1865,"Battery B, 2nd Missouri Light Artillery","art-co-B-2","batb2"],
      [1862,1865,"Battery C, 2nd Missouri Light Artillery","art-co-C-2","batc2"],
      [1862,1865,"Battery D, 2nd Missouri Light Artillery","art-co-D-2","batd2"],
      [1862,1865,"Battery E, 2nd Missouri Light Artillery","art-co-E-2","bate2"],
      [1862,1865,"Battery F, 2nd Missouri Light Artillery","art-co-F-2","batf2"],
      [1862,1865,"Battery G, 2nd Missouri Light Artillery","art-co-G-2","batg2"],
      [1862,1865,"Battery H, 2nd Missouri Light Artillery","art-co-H-2","bath2"],
      [1862,1865,"Battery I, 2nd Missouri Light Artillery","art-co-I-2","bati2"],
      [1862,1865,"Battery K, 2nd Missouri Light Artillery","art-co-K-2","batk2"],
      [1862,1865,"Battery L, 2nd Missouri Light Artillery","art-co-L-2","batl2"],
      [1862,1865,"Battery M, 2nd Missouri Light Artillery","art-co-M-2","batm2"],
      [1861,1862,"Buell’s Independent Battery, Missouri","art-co","buells"],
      [1861,1863,"Landgraeber’s Battery Horse Artillery, Missouri","art-co","landgraebers"],
      [1861,1862,"Mann’s Independent Battery, Missouri","art-co","manns"],
      [1862,1862,"Schofield’s Battery A, Missouri","art-co","schofields"],
      [1861,1862,"Schwartz’s Battery, Missouri","art-co","schwartzs"],
      [1862,1864,"Walling’s Battery, Mississippi Marine Brigade, Missouri","art-co","wallings"],
      [1861,1862,"Welfley’s Independent Battery, Missouri","art-co","welfleys"]
    ]],
    ["NH","unnhtr2",[
      [1861,1865,"1st New Hampshire Light Battery","art-co-1","1stlight"]
    ]],
    ["NJ","unnjarty",[
      [1861,1865,"1st New Jersey Light Battery","art-co-1","1starty"],
      [1861,1865,"2nd New Jersey Light Battery","art-co-2","2ndarty"],
      [1863,1865,"3rd New Jersey Light Battery","art-co-3","3rdarty"],
      [1863,1865,"4th New Jersey Light Battery","art-co-4","4tharty"],
      [1863,1865,"5th New Jersey Light Battery","art-co-5","5tharty"]
    ]],
    ["NM","unnmtr",[
      [1861,1861,"Mink’s Independent Cavalry Company, New Mexico Territory","cav-co","mink"],
      [1862,1862,"Graydon’s Independent Cavalry Company, New Mexico Territory","cav-co","graydon"],
      [1862,1862,"Graydon’s Independent Cavalry Company (reorganized), New Mexico Territory","cav-co","graydonre"],
      [1861,1861,"Haspell’s Independent Cavalry Company, New Mexico Territory","cav-co","haspell"],
      [1861,1861,"Vidal’s Independent Cavalry Company, New Mexico Territory","cav-co","vidal"]
    ]],
    ["NY","unnycav2",[
      [1861,1861,"Devin’s Company, 1st New York Militia Cavalry (Jackson Horse Guard)","cav-co","devins"],
      [1861,1865,"Oneida Independent Cavalry Company, New York","cav-co","oneida"],
      [1861,1861,"Sauer’s Company C, 3rd New York Militia Cavalry (Hussars)","cav-co","sauers"]
    ]],
    ["NY","unnyart2",[
      [1861,1865,"Battery A, 1st New York Light Artillery","art-co-A-1","bata"],
      [1861,1865,"Battery B, 1st New York Light Artillery","art-co-B-1","batb"],
      [1861,1865,"Battery C, 1st New York Light Artillery","art-co-C-1","batc"],
      [1861,1865,"Battery D, 1st New York Light Artillery","art-co-D-1","batd"],
      [1861,1865,"Battery E, 1st New York Light Artillery","art-co-E-1","bate"],
      [1861,1865,"Battery F, 1st New York Light Artillery","art-co-F-1","batf"],
      [1861,1865,"Battery G, 1st New York Light Artillery","art-co-G-1","batg"],
      [1861,1865,"Battery H, 1st New York Light Artillery","art-co-H-1","bath"],
      [1861,1865,"Battery I, 1st New York Light Artillery","art-co-I-1","bati"],
      [1861,1865,"Battery K, 1st New York Light Artillery","art-co-K-1","batk"],
      [1861,1865,"Battery L, 1st New York Light Artillery","art-co-L-1","batl"],
      [1861,1865,"Battery M, 1st New York Light Artillery","art-co-M-1","batm"]
    ]],
    ["NY","unnyart3",[
      [1861,1865,"Battery A, 3rd New York Light Artillery","art-co-A-3","bata"],
      [1861,1865,"Battery B, 3rd New York Light Artillery","art-co-B-3","batb"],
      [1861,1865,"Battery C, 3rd New York Light Artillery","art-co-C-3","batc"],
      [1861,1865,"Battery D, 3rd New York Light Artillery","art-co-D-3","batd"],
      [1861,1865,"Battery E, 3rd New York Light Artillery","art-co-E-3","bate"],
      [1861,1865,"Battery F, 3rd New York Light Artillery","art-co-F-3","batf"],
      [1861,1865,"Battery G, 3rd New York Light Artillery","art-co-G-3","batg"],
      [1862,1865,"Battery H, 3rd New York Light Artillery","art-co-H-3","bath"],
      [1861,1865,"Battery I, 3rd New York Light Artillery","art-co-I-3","bati"],
      [1861,1865,"Battery K, 3rd New York Light Artillery","art-co-K-3","batk"],
      [1865,1865,"Battery L, 3rd New York Light Artillery","art-co-L-3","batl"],
      [1862,1865,"Battery M, 3rd New York Light Artillery","art-co-M-3","batm"],
      [1861,1865,"1st New York Independent Battery","art-co-1","1stind"],
      [1861,1863,"2nd New York Independent Battery","art-co-2","2ndind"],
      [1861,1865,"3rd New York Independent Battery","art-co-3","3rdind"],
      [1861,1863,"4th New York Independent Battery","art-co-4","4thind"],
      [1861,1865,"5th New York Independent Battery","art-co-5","5thind"],
      [1861,1865,"6th New York Independent Battery","art-co-6","6thind"]
    ]],
    ["NY","unnyart4",[
      [1861,1865,"7th New York Independent Battery","art-co-7","7thind"],
      [1861,1865,"8th New York Independent Battery","art-co-8","8thind"],
      [1861,1864,"9th New York Independent Battery","art-co-9","9thind"],
      [1861,1864,"10th New York Independent Battery","art-co-10","10thind"],
      [1862,1865,"11th New York Independent Battery","art-co-11","11thind"],
      [1862,1865,"12th New York Independent Battery","art-co-12","12thind"],
      [1861,1865,"13th New York Independent Battery","art-co-13","13thind"],
      [1862,1863,"14th New York Independent Battery","art-co-14","14thind"],
      [1862,1865,"15th New York Independent Battery","art-co-15","15thind"],
      [1862,1865,"16th New York Independent Battery","art-co-16","16thind"],
      [1862,1865,"17th New York Independent Battery","art-co-17","17thind"],
      [1862,1865,"18th New York Independent Battery","art-co-18","18thind"],
      [1862,1865,"19th New York Independent Battery","art-co-19","19thind"],
      [1862,1865,"20th New York Independent Battery","art-co-20","20thind"],
      [1862,1865,"21st New York Independent Battery","art-co-21","21stind"],
      [1862,1863,"22nd New York Independent Battery","art-co-22","22ndind"],
      [1863,1865,"23rd New York Independent Battery","art-co-23","23rdind"],
      [1863,1865,"24th New York Independent Battery","art-co-24","24thind"],
      [1862,1865,"25th New York Independent Battery","art-co-25","25thind"],
      [1862,1865,"26th New York Independent Battery","art-co-26","26thind"],
      [1862,1865,"27th New York Independent Battery","art-co-27","27thind"],
      [1862,1865,"28th New York Independent Battery","art-co-28","28thind"],
      [1863,1864,"29th New York Independent Battery","art-co-29","29thind"],
      [1863,1865,"30th New York Independent Battery","art-co-30","30thind"],
      [1863,1864,"31st New York Independent Battery","art-co-31","31stind"],
      [1863,1865,"32nd New York Independent Battery","art-co-32","32ndind"],
      [1863,1865,"33rd New York Independent Battery","art-co-33","33rdind"],
      [1861,1865,"34th New York Independent Battery","art-co-34","34thind"],
      [1863,1863,"Goodwin’s State Militia Battery, New York","art-co","goodwins"],
      [1861,1863,"Varian’s State Militia Battery \"1st Troop Washington Grays\", New York","art-co","varians"]
    ]],
    ["OH","unohcav",[
      [1861,1861,"Burdsell’s Independent Cavalry Company, Ohio","cav-co","burdsells"],
      [1861,1865,"3rd Independent Cavalry Company, Ohio","cav-co","3rdind"],
      [1861,1865,"4th Independent Cavalry Company, Ohio","cav-co","4thind"],
      [1861,1861,"6th Independent Cavalry Company, Ohio","cav-co","6thind"]
    ]],
    ["OH","unohart1",[
      [1861,1861,"Cotter’s Independent Battery, Ohio","art-co","cotters"],
      [1862,1862,"Paulson’s Independent Battery, Ohio","art-co","paulsons"],
      [1861,1861,"Williams’ Independent Battery, Ohio","art-co","williams"],
      [1861,1865,"Battery A, 1st Ohio Light Artillery","art-co-A-1","bata"],
      [1861,1865,"Battery B, 1st Ohio Light Artillery","art-co-B-1","batb"],
      [1861,1865,"Battery C, 1st Ohio Light Artillery","art-co-C-1","batc"],
      [1861,1865,"Battery D, 1st Ohio Light Artillery","art-co-D-1","batd"],
      [1861,1865,"Battery E, 1st Ohio Light Artillery","art-co-E-1","bate"],
      [1861,1865,"Battery F, 1st Ohio Light Artillery","art-co-F-1","batf"],
      [1861,1865,"Battery G, 1st Ohio Light Artillery","art-co-G-1","batg"],
      [1861,1865,"Battery H, 1st Ohio Light Artillery","art-co-H-1","bath"],
      [1861,1865,"Battery I, 1st Ohio Light Artillery","art-co-I-1","bati"],
      [1861,1865,"Battery K, 1st Ohio Light Artillery","art-co-K-1","batk"],
      [1861,1865,"Battery L, 1st Ohio Light Artillery","art-co-L-1","batl"],
      [1861,1865,"Battery M, 1st Ohio Light Artillery","art-co-M-1","batm"]
    ]],
    ["OH","unohart2",[
      [1861,1865,"1st Ohio Independent Battery","art-co-1","1st"],
      [1861,1865,"2nd Ohio Independent Battery","art-co-2","2nd"],
      [1864,1864,"2nd Ohio Independent Battery (National Guard)","art-co-2","2ndnat"],
      [1861,1865,"3rd Ohio Independent Battery","art-co-3","3rd"],
      [1861,1865,"4th Ohio Independent Battery","art-co-4","4th"],
      [1861,1865,"5th Ohio Independent Battery","art-co-5","5th"],
      [1861,1865,"6th Ohio Independent Battery","art-co-6","6th"],
      [1862,1865,"7th Ohio Independent Battery","art-co-7","7th"],
      [1862,1865,"8th Ohio Independent Battery","art-co-8","8th"],
      [1864,1865,"8th Ohio Independent Battery (National Guard)","art-co-8","8thnat"],
      [1861,1865,"9th Ohio Independent Battery","art-co-9","9th"],
      [1862,1865,"10th Ohio Independent Battery","art-co-10","10th"],
      [1861,1864,"11th Ohio Independent Battery","art-co-11","11th"],
      [1861,1865,"12th Ohio Independent Battery","art-co-12","12th"],
      [1862,1862,"13th Ohio Independent Battery","art-co-13","13th"],
      [1861,1865,"14th Ohio Independent Battery","art-co-14","14th"],
      [1862,1865,"15th Ohio Independent Battery","art-co-15","15th"],
      [1861,1865,"16th Ohio Independent Battery","art-co-16","16th"],
      [1862,1865,"17th Ohio Independent Battery","art-co-17","17th"],
      [1862,1865,"18th Ohio Independent Battery","art-co-18","18th"],
      [1862,1865,"19th Ohio Independent Battery","art-co-19","19th"],
      [1862,1865,"20th Ohio Independent Battery","art-co-20","20th"],
      [1863,1865,"21st Ohio Independent Battery","art-co-21","21st"],
      [1863,1865,"22nd Ohio Independent Battery","art-co-22","22nd"],
      [1861,1865,"23rd Ohio Independent Battery","art-co-23","23rd"],
      [1862,1865,"25th Ohio Independent Battery","art-co-25","25th"],
      [1861,1865,"26th Ohio Independent Battery","art-co-26","26th"]
    ]],
    ["PA","unpacav3",[
      [1861,1863,"Anderson Troop Cavalry, Pennsylvania","cav-co","anderson"],
      [1863,1863,"Bell’s Independent Militia Cavalry Company, Pennsylvania","cav-co","bells"],
      [1863,1863,"Brown’s Independent Militia Cavalry Company, Pennsylvania","cav-co","browns"],
      [1863,1863,"Comley’s Independent Militia Cavalry Company, Pennsylvania","cav-co","comleys"],
      [1863,1863,"Dick’s Independent Militia Cavalry Company, Pennsylvania","cav-co","dicks"],
      [1863,1863,"Hammill’s Independent Militia Cavalry Company, Pennsylvania","cav-co","hammills"],
      [1864,1864,"Hebble’s Independent Cavalry Company, Pennsylvania","cav-co","hebbles"],
      [1863,1863,"Jones’ Independent Militia Cavalry Company, Pennsylvania","cav-co","jones"],
      [1862,1864,"Lafayette Cavalry Company, Pennsylvania","cav-co","lafayette"],
      [1864,1864,"Lambert’s Independent Cavalry Company, Pennsylvania","cav-co","lamberts"],
      [1861,1862,"Morehead Cavalry Company, Pennsylvania","cav-co","morehead"],
      [1863,1863,"Murray’s Independent Militia Cavalry Company, Pennsylvania","cav-co","murrays"],
      [1863,1863,"Myers’ Independent Militia Cavalry Company, Pennsylvania","cav-co","myers"],
      [1861,1862,"Ringgold Cavalry Company, Pennsylvania","cav-co","ringgoldcav"],
      [1864,1864,"Sanno’s Independent Cavalry Company, Pennsylvania","cav-co","sannos"],
      [1864,1864,"Stroud’s Independent Cavalry Company, Pennsylvania","cav-co","strouds"],
      [1861,1862,"Union Cavalry Company, Pennsylvania","cav-co","union"],
      [1864,1864,"Warren’s Independent Cavalry Company, Pennsylvania","cav-co","warrens"],
      [1861,1864,"Washington County Cavalry Company, Pennsylvania","cav-co","washington"],
      [1864,1865,"Weaver’s Independent Cavalry Company, Pennsylvania","cav-co","weavers"]
    ]],
    ["PA","unpaart1",[
      [1861,1861,"Commonwealth Independent Company Heavy Artillery, Pennsylvania","art-co","commonwealth"],
      [1863,1863,"Guss’ Battery Militia, Pennsylvania","art-co","guss"],
      [1863,1864,"Tyler’s Independent Battery Heavy Artillery, Pennsylvania","art-co","tylers"],
      [1863,1864,"Woodward’s Independent Company Heavy Artillery, Pennsylvania","art-co","woodwards"]
    ]],
    ["PA","unpaart2",[
      [1861,1865,"Battery A, 1st Pennsylvania Light Artillery","art-co-A-1","bata"],
      [1861,1865,"Battery B, 1st Pennsylvania Light Artillery","art-co-B-1","batb"],
      [1861,1863,"Battery C, 1st Pennsylvania Light Artillery","art-co-C-1","batc"],
      [1864,1865,"Battery C, 1st Pennsylvania Light Artillery","art-co-C-1","2ndbatc"],
      [1861,1865,"Battery D, 1st Pennsylvania Light Artillery","art-co-D-1","batd"],
      [1861,1865,"Battery E, 1st Pennsylvania Light Artillery","art-co-E-1","bate"],
      [1861,1865,"Battery F, 1st Pennsylvania Light Artillery","art-co-F-1","batf"],
      [1861,1865,"Battery G, 1st Pennsylvania Light Artillery","art-co-G-1","batg"],
      [1861,1865,"Battery H, 1st Pennsylvania Light Artillery","art-co-H-1","bath"],
      [1865,1865,"Battery I, 1st Pennsylvania Light Artillery","art-co-I-1","bati"],
      [1861,1865,"Battery A, Pennsylvania Independent Light Artillery","art-co-A","indbata"],
      [1861,1865,"Battery B, Pennsylvania Independent Light Artillery","art-co-B","indbatb"],
      [1861,1865,"Battery C, Pennsylvania Independent Light Artillery","art-co-C","indbatc"],
      [1861,1865,"Battery D, Pennsylvania Independent Light Artillery","art-co-D","indbatd"],
      [1861,1865,"Battery E, Pennsylvania Independent Light Artillery","art-co-E","indbate"],
      [1861,1865,"Battery F, Pennsylvania Independent Light Artillery","art-co-F","indbatf"],
      [1862,1865,"Battery G, Pennsylvania Independent Light Artillery","art-co-G","indbatg"],
      [1862,1865,"Battery H, Pennsylvania Independent Light Artillery","art-co-H","indbath"],
      [1863,1865,"Battery I, Pennsylvania Independent Light Artillery","art-co-I","indbati"],
      [1864,1864,"Hasting’s Independent Battery, Pennsylvania","art-co","hastingsbat"],
      [1862,1863,"Keystone Independent Battery, Pennsylvania","art-co","keystone"],
      [1863,1863,"Keystone Independent Militia Battery No. 2, Pennsylvania","art-co","keystone2"],
      [1863,1863,"Knap’s Independent Militia Battery, Pennsylvania","art-co","knapsmil"],
      [1863,1863,"Landis’ Independent Militia Battery, Pennsylvania","art-co","landis"],
      [1863,1863,"Miller’s Independent Militia Battery, Pennsylvania","art-co","millers"],
      [1862,1862,"Ulman’s Independent Battery, Pennsylvania","art-co","ulmans"]
    ]],
    ["RI","unriarty",[
      [1862,1865,"Battery A, 3rd Rhode Island Heavy Artillery","art-co-A-3","3rdhvya"],
      [1862,1865,"Battery B, 3rd Rhode Island Heavy Artillery","art-co-B-3","3rdhvyb"],
      [1861,1865,"Battery C, 3rd Rhode Island Heavy Artillery","art-co-C-3","3rdhvyc"],
      [1862,1865,"Battery D, 3rd Rhode Island Heavy Artillery","art-co-D-3","3rdhvyd"],
      [1862,1864,"Battery E, 3rd Rhode Island Heavy Artillery","art-co-E-3","3rdhvye"],
      [1862,1864,"Battery F, 3rd Rhode Island Heavy Artillery","art-co-F-3","3rdhvyf"],
      [1862,1864,"Battery G, 3rd Rhode Island Heavy Artillery","art-co-G-3","3rdhvyg"],
      [1862,1864,"Battery H, 3rd Rhode Island Heavy Artillery","art-co-H-3","3rdhvyh"],
      [1861,1864,"Battery I, 3rd Rhode Island Heavy Artillery","art-co-I-3","3rdhvyi"],
      [1862,1864,"Battery K, 3rd Rhode Island Heavy Artillery","art-co-K-3","3rdhvyk"],
      [1862,1865,"Battery L, 3rd Rhode Island Heavy Artillery","art-co-L-3","3rdhvyl"],
      [1862,1865,"Battery M, 3rd Rhode Island Heavy Artillery","art-co-M-3","3rdhvym"],
      [1861,1864,"Battery A, 1st Rhode Island Light Artillery","art-co-A-1","1stlighta"],
      [1861,1865,"Battery B, 1st Rhode Island Light Artillery","art-co-B-1","1stlightb"],
      [1861,1864,"Battery C, 1st Rhode Island Light Artillery","art-co-C-1","1stlightc"],
      [1861,1865,"Battery D, 1st Rhode Island Light Artillery","art-co-D-1","1stlightd"],
      [1861,1865,"Battery E, 1st Rhode Island Light Artillery","art-co-E-1","1stlighte"],
      [1861,1865,"Battery F, 1st Rhode Island Light Artillery","art-co-F-1","1stlightf"],
      [1861,1865,"Battery G, 1st Rhode Island Light Artillery","art-co-G-1","1stlightg"],
      [1862,1865,"Battery H, 1st Rhode Island Light Artillery","art-co-H-1","1stlighth"],
      [1861,1861,"Tompkins’ Rhode Island Marine Artillery","art-co-1","tompkins"]
    ]],
    ["TN","untnarty",[
      [1862,1865,"Battery A, 1st Tennessee Light Artillery Battalion","art-co-A-1","Bata"],
      [1863,1865,"Battery B, 1st Tennessee Light Artillery Battalion","art-co-B-1","batb"],
      [1864,1865,"Battery C, 1st Tennessee Light Artillery Battalion","art-co-C-1","batc"],
      [1864,1865,"Battery D, 1st Tennessee Light Artillery Battalion","art-co-D-1","batd"],
      [1863,1865,"Battery E, 1st Tennessee Light Artillery Battalion","art-co-E-1","bate"],
      [1865,1865,"Battery F, 1st Tennessee Light Artillery Battalion","art-co-F-1","batf"],
      [1865,1865,"Battery G, 1st Tennessee Light Artillery Battalion","art-co-G-1","batg"],
      [1865,1865,"Battery K, 1st Tennessee Light Artillery Battalion","art-co-K-1","batk"],
      [1863,1864,"Memphis Battery (African Descent), Tennessee","art-co","memphis"]
    ]],
    ["VT","uncttr1",[
      [1865,1865,"1st Company Heavy Artillery, Vermont","art-co","1stcohvy"],
      [1862,1864,"1st Vermont Light Battery","art-co-1","1stlight"],
      [1861,1865,"2nd Vermont Light Battery","art-co-2","2ndlight"],
      [1864,1865,"3rd Vermont Light Battery","art-co-3","3rdlight"]
    ]],
    ["WV","unwvarty",[
      [1861,1865,"Battery A, West Virginia Light Artillery","art-co-A","bata"],
      [1861,1865,"Battery B, West Virginia Light Artillery","art-co-B","batb"],
      [1862,1865,"Battery C, West Virginia Light Artillery","art-co-C","batc"],
      [1862,1865,"Battery D, West Virginia Light Artillery","art-co-D","batd"],
      [1862,1865,"Battery E, West Virginia Light Artillery","art-co-E","bate"],
      [1863,1864,"Battery F, West Virginia Light Artillery","art-co-F","batf"],
      [1863,1864,"Battery G, West Virginia Light Artillery","art-co-G","batg"],
      [1864,1865,"Battery H, West Virginia Light Artillery","art-co-H","bath"]
    ]],
    ["WI","unwiarty",[
      [1861,1865,"1st Wisconsin Independent Battery","art-co-1","1stlight"],
      [1861,1865,"2nd Wisconsin Independent Battery","art-co-2","2ndlight"],
      [1861,1865,"3rd Wisconsin Independent Battery","art-co-3","3rdlight"],
      [1861,1865,"4th Wisconsin Independent Battery","art-co-4","4thlight"],
      [1861,1865,"5th Wisconsin Independent Battery","art-co-5","5thlight"],
      [1861,1865,"6th Wisconsin Independent Battery","art-co-6","6thlight"],
      [1861,1865,"7th Wisconsin Independent Battery","art-co-7","7thlight"],
      [1862,1865,"8th Wisconsin Independent Battery","art-co-8","8thlight"],
      [1862,1865,"9th Wisconsin Independent Battery","art-co-9","9thlight"],
      [1862,1865,"10th Wisconsin Independent Battery","art-co-10","10thlight"],
      [1862,1862,"11th Wisconsin Independent Battery","art-co-11","11thlight"],
      [1862,1865,"12th Wisconsin Independent Battery","art-co-12","12thlight"],
      [1863,1865,"13th Wisconsin Independent Battery","art-co-13","13thlight"]
    ]],
    ["US","unrgcav",[
      [1861,1865,"1st U.S. Cavalry","cav-reg-1","1stcav"],
      [1861,1865,"2nd U.S. Cavalry","cav-reg-2","2ndcav"],
      [1861,1865,"3rd U.S. Cavalry","cav-reg-3","3rdcav"],
      [1861,1865,"4th U.S. Cavalry","cav-reg-4","4thcav"],
      [1861,1865,"5th U.S. Cavalry","cav-reg-5","5thcav"],
      [1861,1865,"6th U.S. Cavalry","cav-reg-6","6thcav"]
    ]],
    ["US","unrgarty1",[
      [1861,1865,"Battery A, 1st U.S. Artillery","art-co-A-1","1sta"],
      [1861,1865,"Battery B, 1st U.S. Artillery","art-co-B-1","1stb"],
      [1861,1865,"Battery C, 1st U.S. Artillery","art-co-C-1","1stc"],
      [1861,1865,"Battery D, 1st U.S. Artillery","art-co-D-1","1std"],
      [1861,1865,"Battery E, 1st U.S. Artillery","art-co-E-1","1ste"],
      [1861,1865,"Battery F, 1st U.S. Artillery","art-co-F-1","1stf"],
      [1861,1865,"Battery G, 1st U.S. Artillery","art-co-G-1","1stg"],
      [1861,1865,"Battery H, 1st U.S. Artillery","art-co-H-1","1sth"],
      [1861,1865,"Battery I, 1st U.S. Artillery","art-co-I-1","1sti"],
      [1861,1865,"Battery K, 1st U.S. Artillery","art-co-K-1","1stk"],
      [1861,1865,"Battery L, 1st U.S. Artillery","art-co-L-1","1stl"],
      [1861,1865,"Battery M, 1st U.S. Artillery","art-co-M-1","1stm"]
    ]],
    ["US","unrgarty2",[
      [1861,1865,"Battery A, 2nd U.S. Artillery","art-co-A-2","2nda"],
      [1861,1865,"Battery B, 2nd U.S. Artillery","art-co-B-2","2ndb"],
      [1861,1865,"Battery C, 2nd U.S. Artillery","art-co-C-2","2ndc"],
      [1861,1865,"Battery D, 2nd U.S. Artillery","art-co-D-2","2ndd"],
      [1861,1865,"Battery E, 2nd U.S. Artillery","art-co-E-2","2nde"],
      [1861,1865,"Battery F, 2nd U.S. Artillery","art-co-F-2","2ndf"],
      [1861,1865,"Battery G, 2nd U.S. Artillery","art-co-G-2","2ndg"],
      [1861,1865,"Battery H, 2nd U.S. Artillery","art-co-H-2","2ndh"],
      [1861,1865,"Battery I, 2nd U.S. Artillery","art-co-I-2","2ndi"],
      [1861,1865,"Battery K, 2nd U.S. Artillery","art-co-K-2","2ndk"],
      [1861,1865,"Battery L, 2nd U.S. Artillery","art-co-L-2","2ndl"],
      [1861,1865,"Battery M, 2nd U.S. Artillery","art-co-M-2","2ndm"]
    ]],
    ["US","unrgarty3",[
      [1861,1865,"Battery A, 3rd U.S. Artillery","art-co-A-3","3rda"],
      [1861,1865,"Battery B, 3rd U.S. Artillery","art-co-B-3","3rdb"],
      [1861,1865,"Battery C, 3rd U.S. Artillery","art-co-C-3","3rdc"],
      [1861,1865,"Battery D, 3rd U.S. Artillery","art-co-D-3","3rdd"],
      [1861,1865,"Battery E, 3rd U.S. Artillery","art-co-E-3","3rde"],
      [1861,1865,"Battery F, 3rd U.S. Artillery","art-co-F-3","3rdf"],
      [1861,1865,"Battery G, 3rd U.S. Artillery","art-co-G-3","3rdg"],
      [1861,1865,"Battery H, 3rd U.S. Artillery","art-co-H-3","3rdh"],
      [1861,1865,"Battery I, 3rd U.S. Artillery","art-co-I-3","3rdi"],
      [1861,1865,"Battery K, 3rd U.S. Artillery","art-co-K-3","3rdk"],
      [1861,1865,"Battery L, 3rd U.S. Artillery","art-co-L-3","3rdl"],
      [1861,1865,"Battery M, 3rd U.S. Artillery","art-co-M-3","3rdm"],
      [1861,1865,"Battery A, 4th U.S. Artillery","art-co-A-4","4tha"],
      [1861,1865,"Battery B, 4th U.S. Artillery","art-co-B-4","4thb"],
      [1861,1865,"Battery C, 4th U.S. Artillery","art-co-C-4","4thc"],
      [1861,1865,"Battery D, 4th U.S. Artillery","art-co-D-4","4thd"],
      [1861,1865,"Battery E, 4th U.S. Artillery","art-co-E-4","4the"],
      [1861,1865,"Battery F, 4th U.S. Artillery","art-co-F-4","4thf"],
      [1861,1865,"Battery G, 4th U.S. Artillery","art-co-G-4","4thg"],
      [1861,1865,"Battery H, 4th U.S. Artillery","art-co-H-4","4thh"],
      [1861,1865,"Battery I, 4th U.S. Artillery","art-co-I-4","4thi"],
      [1861,1865,"Battery K, 4th U.S. Artillery","art-co-K-4","4thk"],
      [1861,1865,"Battery L, 4th U.S. Artillery","art-co-L-4","4thl"],
      [1861,1865,"Battery M, 4th U.S. Artillery","art-co-M-4","4thm"],
      [1861,1865,"Battery A, 5th U.S. Artillery","art-co-A-5","5tha"],
      [1862,1865,"Battery B, 5th U.S. Artillery","art-co-B-5","5thb"],
      [1861,1865,"Battery C, 5th U.S. Artillery","art-co-C-5","5thc"],
      [1861,1865,"Battery D, 5th U.S. Artillery","art-co-D-5","5thd"],
      [1862,1865,"Battery E, 5th U.S. Artillery","art-co-E-5","5the"],
      [1861,1865,"Battery F, 5th U.S. Artillery","art-co-F-5","5thf"],
      [1862,1865,"Battery G, 5th U.S. Artillery","art-co-G-5","5thg"],
      [1861,1865,"Battery H, 5th U.S. Artillery","art-co-H-5","5thh"],
      [1861,1865,"Battery I, 5th U.S. Artillery","art-co-I-5","5thi"],
      [1861,1865,"Battery K, 5th U.S. Artillery","art-co-K-5","5thk"],
      [1862,1865,"Battery L, 5th U.S. Artillery","art-co-L-5","5thl"],
      [1861,1865,"Battery M, 5th U.S. Artillery","art-co-M-5","5thm"]
    ]],
    ["US","uncolcav",[
      [1863,1865,"1st U.S. Colored Cavalry","cav-reg-1","1stcav"],
      [1863,1865,"2nd U.S. Colored Cavalry","cav-reg-2","2ndcav"],
      [1864,1865,"3rd U.S. Colored Cavalry","cav-reg-3","3rdcav"],
      [1864,1865,"4th U.S. Colored Cavalry","cav-reg-4","4thcav"],
      [1864,1865,"5th U.S. Colored Cavalry","cav-reg-5","5thcav"],
      [1864,1865,"6th U.S. Colored Cavalry","cav-reg-6","6thcav"]
    ]],
    ["US","uscolarty",[
      [1864,1865,"1st U.S. Colored Heavy Artillery","art-reg-1","1sthvy"],
      [1864,1865,"3rd U.S. Colored Heavy Artillery","art-reg-3","3rdhvy"],
      [1864,1865,"4th U.S. Colored Heavy Artillery","art-reg-4","4thhvy"],
      [1864,1865,"5th U.S. Colored Heavy Artillery","art-reg-5","5thhvy"],
      [1864,1865,"6th U.S. Colored Heavy Artillery","art-reg-6","6thhvy"],
      [1864,1865,"7th U.S. Colored Heavy Artillery","art-reg-7","7thhvy"],
      [1864,1865,"8th U.S. Colored Heavy Artillery","art-reg-8","8thhvy"],
      [1864,1865,"9th U.S. Colored Heavy Artillery","art-reg-9","9thhvy"],
      [1864,1865,"10th U.S. Colored Heavy Artillery","art-reg-10","10thhvy"],
      [1864,1865,"11th U.S. Colored Heavy Artillery","art-reg-11","11thhvy"],
      [1864,1865,"12th U.S. Colored Heavy Artillery","art-reg-12","12thhvy"],
      [1864,1865,"13th U.S. Colored Heavy Artillery","art-reg-13","13thhvy"],
      [1864,1865,"14th U.S. Colored Heavy Artillery","art-reg-14","14thhvy"],
      [1864,1865,"Battery A, 2nd U.S. Colored Light Artillery","art-co-A-2","2nda"],
      [1864,1865,"Battery B, 2nd U.S. Colored Light Artillery","art-co-B-2","2ndb"],
      [1864,1865,"Battery C, 2nd U.S. Colored Light Artillery","art-co-C-2","2ndc"],
      [1864,1865,"Battery D, 2nd U.S. Colored Light Artillery","art-co-D-2","2ndd"],
      [1864,1865,"Battery E, 2nd U.S. Colored Light Artillery","art-co-E-2","2nde"],
      [1864,1865,"Battery F, 2nd U.S. Colored Light Artillery","art-co-F-2","2ndf"],
      [1864,1865,"Battery G, 2nd U.S. Colored Light Artillery","art-co-G-2","2ndg"],
      [1864,1865,"Battery H, 2nd U.S. Colored Light Artillery","art-co-H-2","2ndh"],
      [1864,1865,"Battery I, 2nd U.S. Colored Light Artillery","art-co-I-2","2ndi"]
    ]]
  ];

  const services = (code,title) => code === "US" ?
    (title.includes("U.S. Colored") ? "U.S. Colored Troops" : "Regular Army") :
    /Militia|National Guard/.test(title) ? "Militia" : "Volunteers";

  function register(roster, tables) {
    roster.states.US ||= {name:"U.S. Army",units:[]};
    const engagements = new Map();
    for (const table of tables || []) {
      for (const group of table.groups) {
        for (const [name,detail,id] of group.units || []) {
          if (!/^(art|cav)-/.test(id)) continue;
          const label = [table.battle,table.date,detail].filter(Boolean).join(" · ");
          const address = id+" "+name;
          if (!engagements.has(address)) engagements.set(address,new Set());
          engagements.get(address).add(label);
        }
      }
    }
    const indexes = new Map(roster.sources.map((s,i)=>[s[1],i]));
    function reference(title,page,fragment) {
      const url = archive + page + ".htm#" + fragment;
      if (!indexes.has(url)) indexes.set(url,roster.sources.push(["Dyer · " + title,url])-1);
      return indexes.get(url);
    }
    // A few state overviews record only the organization year. Complete
    // the gaps from dated subordinate batteries without changing the base row.
    function append(code,title,key,first,last,page,fragment,note) {
      const rows = roster.states[code].units;
      const same = rows.filter(r=>r[2]===title);
      let start;
      for (let y=first; y<=last+1; y++) {
        if (y<=last && !same.some(r=>r[0]<=y && y<=r[1])) {
          start ??= y;
        } else if (start) {
          const period = start===y-1 ? String(start) : start+"–"+(y-1);
          const dates = note || "Service recorded in "+period+".";
          const field = engagements.get(key+"-"+code+" "+title) || [];
          const row = [start,y-1,title,services(code,title),[dates,...field].join(" "),
            key,reference(title,page,fragment)];
          rows.push(row);
          same.push(row);
          start = undefined;
        }
      }
      return same;
    }
    const units = new Map();
    for (const [code,page,entries] of lists) {
      for (const [a,b,title,key,fragment] of entries) {
        const children = append(code,title,key,a,b,page,fragment);
        const lettered = /^art-co-[A-Z]-(\d+)$/.exec(key);
        if (!lettered) continue;
        const name = title.slice(title.indexOf(", ")+2);
        const id = code + ":" + name;
        if (!units.has(id)) units.set(id,{code,name,page,fragment,
          marker:(name.endsWith(" Battalion") ? "art-bn-" : "art-reg-") + lettered[1],
          first:a,last:b,children:[]});
        const owner = units.get(id);
        owner.first = Math.min(owner.first,a);
        owner.last = Math.max(owner.last,b);
        owner.children.push(...children);
      }
    }
    for (const {code,name,marker,first,last,page,fragment,children} of units.values()) {
      const rows = append(code,name,marker,first,last,page,fragment,
        "Dyer lists the batteries separately. They often served with different commands.");
      for (const row of children) parents.set(row,rows);
    }
  }

  function parent(row,year=row?.[0]) {
    return parents.get(row)?.find(([a,b])=>a<=year && year<=b) || null;
  }

  function match(roster,year,code,key,name,table) {
    if (!/^(art|cav)-/.test(key)) return null;
    const active = (roster.states[code]?.units || []).filter(([a,b])=>a<=year && year<=b);
    // Heavy and light artillery or regular and USCT units can share a
    // number. A matching marker alone never identifies the regiment.
    const exact = active.filter(row=>row[2]===name && row[5]===key);
    if (exact.length===1) return exact[0];
    const company = /^cav-co-[A-Z]-(\d+)$/.exec(key);
    if (company && /^Company [A-Z], /.test(name)) {
      const title = name.replace(/^Company [A-Z], /,"");
      const owners = active.filter(row=>row[2]===title && row[5]==="cav-reg-"+company[1]);
      if (owners.length===1) return owners[0];
    }
    return null;
  }
  return {register,match,parent};
})();

