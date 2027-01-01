"use strict";
(()=>{
  const {squadrons,jutland,modern,classes,dreadnoughts}=window.UKShips;
  const wiki=key=>"https://en.wikipedia.org/wiki/"+key;
  const hist="https://www.naval-history.net/";
  const rn="https://www.royalnavy.mod.uk/";
  const present=["Royal Navy · surface fleet",rn+"organisation/surface-fleet"];
  const register=["Ship register · classes and commissioning dates",wiki("List_of_active_Royal_Navy_ships")];
  const type={battleship:"Battleship",cruiser:"Cruiser",destroyer:"Destroyer",carrier:"Aircraft carrier",
    frigate:"Frigate",sub:"Submarine",patrol:"Patrol vessel",minesweeper:"Mine warfare",landing:"Amphibious ship",auxiliary:"Support ship"};
  const ship=(kind,name,note=type[kind])=>({kind,level:"ship",title:/^(RFA |HMS )/.test(name)?name:"HMS "+name,note,equip:note});
  const group=(title,kind,names,note)=>({title,units:names.split("|").map(n=>ship(kind,n,note))});
  const carriers={
    "Early carriers":[["Furious",1918,1944],["Argus",1918,1944],["Eagle",1924,1942],["Hermes",1924,1942],["Courageous",1928,1939],["Glorious",1930,1940],["Ark Royal",1938,1941]],
    "Armoured carriers":[["Illustrious",1940,1954],["Formidable",1940,1947],["Victorious",1941,1968],["Indomitable",1941,1953],["Implacable",1944,1954],["Indefatigable",1944,1954]],
    "Light fleet and maintenance carriers":[["Unicorn",1943,1953],["Colossus",1944,1946],["Glory",1945,1956],["Ocean",1945,1958],["Theseus",1946,1957],["Triumph",1946,1956],["Vengeance",1945,1952],["Warrior",1946,1946],["Warrior",1948,1958]],
    "Postwar fleet carriers":[["Eagle",1951,1972],["Ark Royal",1955,1979],["Centaur",1953,1965],["Albion",1954,1973],["Bulwark",1954,1981],["Hermes",1959,1984]],
    "Invincible class":[["Invincible",1980,2005],["Illustrious",1982,2014],["Ark Royal",1985,2011]],
    "Queen Elizabeth class":[["Queen Elizabeth",2017],["Prince of Wales",2019]]
  };
  const escorts={
    "Daring class":[["Daring",1952,1968],["Defender",1952,1969],["Diamond",1952,1970],["Duchess",1952,1964],["Dainty",1953,1969],["Delight",1953,1970],["Decoy",1953,1969],["Diana",1954,1969]],
    "County class":[["Devonshire",1962,1978],["Hampshire",1963,1976],["Kent",1963,1980],["London",1963,1981],["Fife",1966,1987],["Glamorgan",1966,1986],["Norfolk",1970,1982],["Antrim",1970,1984]],
    "Type 82":[["Bristol",1973,1991]],"Type 42":classes["Type 42"],"Type 22":classes["Type 22"],"Type 23":classes["Type 23"]
  };
  const boats={
    "First nuclear fleet submarine":[["Dreadnought",1963,1980]],
    "Resolution class":classes.Resolution,
    "Churchill class":[["Churchill",1970,1991],["Conqueror",1971,1990],["Courageous",1971,1992]],
    "Swiftsure class":[["Swiftsure",1973,1992],["Sovereign",1974,2006],["Superb",1976,2008],["Sceptre",1978,2010],["Spartan",1979,2006],["Splendid",1981,2004]],
    "Trafalgar class":[["Trafalgar",1983,2009],["Turbulent",1984,2012],["Tireless",1985,2014],["Torbay",1987,2017],["Trenchant",1989,2022],["Talent",1990,2022],["Triumph",1991,2025]]
  };
  window.UKNavy=y=>{
    const out=[];
    const add=(id,number,title,station,note,groups,sources,date=String(y))=>{
      groups=groups.filter(g=>g.units.length);
      if(groups.length)out.push({id,number,title,station,notes:[note],groups,sources,date,kind:"navy",level:"list"});
    };
    const registerGroups=(data,kind)=>Object.entries(data).map(([label,rows])=>({
      title:label.replace("Atlantic Fleet",y>=1932?"Home Fleet":"Atlantic Fleet"),
      units:rows.filter(([,start,end])=>start<=y&&(!end||end>=y)).map(([name])=>{
        const k=typeof kind==="function"?kind(label,name):kind;
        return ship(k,name,/Battlecruiser/.test(label)?"Battlecruiser":type[k]);
      })
    }));
    const now=(key,title,kind)=>({title,units:modern[key].filter(([,code,start])=>y>=start)
      .map(([name,code,start])=>ship(kind,name,code+" · "+type[kind]+" · "+start))});
    if(y<=1900)add("ladysmith","NB","Naval Brigade at Ladysmith","Natal","Sailors and guns from the ships supported the defence and relief of Ladysmith. Only the contributing vessels are shown.",
      [group("Naval landing parties","cruiser","Powerful|Terrible","Protected cruiser")],
      [["Scottish Maritime Museum · Ladysmith","https://www.scottishmaritimemuseum.org/collections/siege-of-ladysmith-pocket-watch-and-medal/"],
        ["Anglo Boer War · HMS Terrible","https://www.angloboerwar.com/unit-information/rn-ships/hms-terrible"]]);
    if(y>=1900&&y<=1938&&(y<1914||y>=1919)){
      add("rn-capital","BS","Battle squadrons and stations",y<1914?"Home and overseas fleets":"Home waters and the Mediterranean",
        "The station lists follow Graham Watson’s deployment tables. Transfers are grouped by year. Refit and reserve periods can interrupt a ship’s assignment.",
        registerGroups(squadrons,k=>/Battlecruiser/.test(k)?"cruiser":"battleship"),
        [["Graham Watson · Royal Navy organisation and deployments",hist+(y<1914?"xGW-RNOrganisation1900-14.htm":"xGW-RNOrganisation1919-39.htm")]]);
    }
    if(y>=1914&&y<=1918||y>=1939&&y<=1960){
      const data=y<=1918?dreadnoughts:{
        "Queen Elizabeth class":dreadnoughts["Queen Elizabeth"],
        "Revenge class":dreadnoughts.Revenge.filter(([name])=>name!=="Royal Sovereign"||y<=1944),
        "Nelson class":[["Nelson",1927,1948],["Rodney",1927,1948]],
        "King George V class":[["King George V",1940,1957],["Prince of Wales",1941,1941],["Duke of York",1941,1957],["Anson",1942,1957],["Howe",1942,1958]],
        "Vanguard class":[["Vanguard",1946,1960]]};
      add("rn-battleships","BB","Battleships by class","Royal Navy",
        "The register covers dreadnought battleships from completion to loss, withdrawal or disposal. It includes reserve ships and does not imply operational availability.",
        registerGroups(data,"battleship"),[["Royal Navy · dreadnoughts, service dates and disposals",wiki("List_of_dreadnought_battleships_of_the_Royal_Navy")]]);
    }
    if(y===1916)add("jutland","GF","Grand Fleet at Jutland","North Sea",
      "Jellicoe’s main fleet and Beatty’s battlecruisers are grouped by squadron and flotilla. This is a formation return. Some ships listed with a force did not fight.",
      Object.entries(jutland).map(([title,rows])=>({title,units:rows.map(([name,role])=>ship(
        role==="Battleship"?"battleship":/destroyer|leader/i.test(role)?"destroyer":/Tender/.test(role)?"auxiliary":"cruiser",name,role))})),
      [["George Nafziger · British Fleet, Battle of Jutland, 31 May – 1 June 1916 · local collection",""],
        ["Admiral Jellicoe · The Grand Fleet",hist+"WW1Book-Adm_Jellicoe-Grand_Fleet.htm"]],"31 May – 1 June 1916");
    if(y>=1918)add("rn-carriers","CV","Aircraft carriers","Royal Navy",
      "The class lists follow selected fleet, light and training carriers. They include conversion and reserve intervals. Some later ships also served as commando carriers.",
      registerGroups(carriers,"carrier"),[["Royal Navy · carrier register and construction histories",wiki("List_of_aircraft_carriers_of_the_Royal_Navy")],present]);
    if(y===1939)add("rn-stations","HF","Fleets at the outbreak of war","Scapa Flow, Alexandria and Hong Kong",
      "Selected battle and cruiser squadrons from the September return. The carrier register covers the fleet aviation complement separately.",
      [group("Home Fleet · 2nd Battle Squadron","battleship","Nelson|Ramillies|Rodney|Royal Oak|Royal Sovereign"),
        group("Home Fleet · Battlecruiser Squadron","cruiser","Hood|Repulse","Battlecruiser"),
        group("Mediterranean Fleet · 1st Battle Squadron","battleship","Warspite|Barham|Malaya"),
        group("Mediterranean Fleet · carrier","carrier","Glorious"),
        group("China Station · 5th Cruiser Squadron","cruiser","Kent|Cornwall|Dorsetshire|Birmingham")],
      [["Naval-History.net · Royal Navy commands and ships",hist+"xDKWW2-3909-04RN.htm"]],"September 1939");
    if(y===1941)add("bismarck","RH","Pursuit of Bismarck","North Atlantic","Selected British ships in the Denmark Strait action, the pursuit and the final engagement.",
      [group("Denmark Strait","battleship","Hood|Prince of Wales","Capital ship"),group("Cruiser patrol","cruiser","Norfolk|Suffolk"),
        group("Carrier strikes","carrier","Victorious|Ark Royal"),group("Final action · battleships","battleship","King George V|Rodney"),
        group("Final action · cruiser","cruiser","Dorsetshire")],
      [["Royal Navy · Bismarck action",rn+"news/2021/may/26/20210526-bismarck-hit"]],"May 1941");
    if(y===1944)add("neptune","N","Operation Neptune","Normandy","Selected British naval gunfire support ships from the eastern task force.",
      [group("Gold · bombardment cruisers","cruiser","Ajax|Argonaut|Emerald|Orion"),group("Juno · bombardment cruisers","cruiser","Belfast|Diadem"),
        group("Sword · heavy bombardment","battleship","Warspite|Ramillies"),group("Sword · cruisers","cruiser","Mauritius|Arethusa|Frobisher")],
      [["Naval History and Heritage Command · Neptune operational plans","https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/o/operation-neptune-invasion-normandy/chapter-4-neptune-operations-plans.html"]],"6 June 1944");
    if(y===1945)add("pacific","57","British Pacific Fleet","Task Force 57",
      "British capital ships and fleet carriers in the opening strikes against the Sakishima Islands. Escorts and the fleet train are outside this selection.",
      [group("Battle line","battleship","King George V|Howe"),group("1st Aircraft Carrier Squadron","carrier","Indomitable|Victorious|Indefatigable|Illustrious")],
      [["Admiralty war diary · British Pacific Fleet",hist+"xDKWD-BPF4504BritishPacificFleetFeb-Jul45.htm"]],"March 1945");
    if(y>=1952){
      const rows=registerGroups(escorts,title=>["Type 22","Type 23"].includes(title)?"frigate":"destroyer");
      if(y===2026)rows.find(g=>g.title==="Type 23").units=now("Frigates","","frigate").units;
      rows.push(now("Destroyers","Type 45","destroyer"));
      if(y===2026)rows.push(now("Offshore patrol","Offshore patrol","patrol"),now("Mine countermeasures","Mine warfare","minesweeper"),now("Coastal & fast patrol","Coastal patrol","patrol"));
      add("rn-escorts","DD",y===2026?"Escorts, patrol and mine warfare vessels":"Destroyers and frigates","Surface fleet",
        "The register includes selected postwar classes and counts the year of withdrawal. The 2026 list uses the active register and adds selected patrol and mine warfare vessels.",
        rows,[present,register,...["Daring-class_destroyer_(1949)","County-class_destroyer","Type_42_destroyer","Type_22_frigate","Type_23_frigate"].map(v=>[v.replaceAll("_"," ")+" · ship histories",wiki(v)])]);
    }
    if(y>=1963)add("rn-subs","SS","Nuclear submarines","Submarine Service",
      "The ballistic missile boats appear alongside selected fleet submarine classes. Service years include periods of refit and training.",
      [...registerGroups(boats,"sub"),now("Strategic","Vanguard class · ballistic missile submarines","sub"),now("Fleet","Astute class · fleet submarines","sub")],
      [register,...["Resolution","Churchill","Trafalgar","Swiftsure"].map(c=>[c+" class · service histories",wiki(c+"-class_submarine")]),["Royal Navy · HMS Agamemnon commissioning",rn+"news/2025/september/22/20250922-agamemnon-royal-navy-newest-submarine-commissioned"]]);
    if(y===1982)add("south-atlantic","317","South Atlantic Task Force","Operation Corporate",
      "The task force sailed in groups. These ships include later reinforcements. Open the landing force to follow the troops ashore.",
      [group("Task Group 317.8 · carriers","carrier","Hermes|Invincible"),group("Destroyers","destroyer","Glamorgan|Coventry|Glasgow|Sheffield|Exeter"),
        group("Frigates","frigate","Broadsword|Alacrity|Arrow|Yarmouth|Ambuscade"),group("Amphibious ships","landing","Fearless|Intrepid"),
        group("Fleet auxiliaries","auxiliary","RFA Olmeda|RFA Resource|RFA Regent"),
        {title:"Land forces",units:[{title:"British landing force",short:"LF",level:"list",kind:"amphibious",link:"corporate"}]}],
      [["Naval-History.net · task groups, ships and aircraft",hist+"F18-Falklands_War-British_task_force.htm"]],"April–June 1982");
    if([2021,2025].includes(y)){
      const first=y===2021;
      add("csg","CSG","UK Carrier Strike Group","Operation "+(first?"Fortis":"Highmast"),
        "Selected British ships at the start of the deployment. Allied escorts and later changes of station are outside this view.",
        [group("Flagship","carrier",first?"Queen Elizabeth":"Prince of Wales"),group("Air defence","destroyer",first?"Diamond|Defender":"Dauntless"),
          group("Frigate escort","frigate",first?"Kent|Richmond":"Richmond"),group("Royal Fleet Auxiliary","auxiliary",first?"RFA Fort Victoria|RFA Tidespring":"RFA Tidespring")],
        [["Royal Navy · deployment announcement",rn+(first?"news/2021/april/26/210426-csg21-deployment":"news/2025/april/22/20250422-headline-deployment-of-2025-begins-as-thousands-wave-off-task-group-ships")]]);
    }
    return out;
  };
})();
