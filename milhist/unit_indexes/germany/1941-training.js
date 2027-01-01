"use strict";
// Ersatzheer. Dates refer to the command in 1941. Earlier and undated rosters
// retain their source dates in the notes. Only dated charts supply child arrays.
(() => {
  const lex = n => "https://www.lexikon-der-wehrmacht.de/Gliederungen/DivisionNr/DivisionNr"+n+"-R.htm";
  const base = "http://niehorster.org/011_germany/41-oob/bde/";
  const org = n => base+"divs_brigs/div_"+n+".html";
  // District charts identify commands on 22 June. The dated division history
  // supplies the roster whenever the command had moved by the month shown.
  const districts = {
    147:[7],148:[12],154:[4,5],155:[5],156:[6,20],157:[7],158:[5],159:[9],
    165:[5],166:[6],171:[11],172:[12],173:[13],174:[4],177:[17],178:[8],
    179:[9],180:[10],182:[12],187:[17],188:[18],190:[10],191:[11],193:[13]
  };
  const regiments = (branch,...numbers) => numbers.map(n=>branch+" Replacement Regiment "+n);
  const infantry = (...numbers) => regiments("Infantry",...numbers);
  const artillery = (...numbers) => regiments("Artillery",...numbers);
  const units = (branch,...numbers) => numbers.map(n=>branch+" Replacement Battalion "+n);
  const engineer = (...numbers) => units("Engineer",...numbers);
  const motor = (...numbers) => units("Motor Transport",...numbers);
  const horse = (...numbers) => units("Horse Transport",...numbers);
  const signals = (...numbers) => units("Signals",...numbers);
  const cavalry = (...numbers) => units("Cavalry",...numbers);
  const antitank = (...numbers) => units("Antitank",...numbers);
  const construction = (...numbers) => units("Construction",...numbers);
  const prior = date => "The "+date+" roster is the closest earlier list in the division history. Individual assignments may have changed by 1941.";
  const undated = "The division history lists these replacement units without a precise roster date.";
  const june = "22 June 1941";
  function division(n,date,higher,commander,reg,extra,note,children) {
    const data = {
      id:"nr"+n,n,type:"training",title:"Replacement Division No. "+n,german:"Division Nr. "+n,
      date,higher,reg,extra,note,source:lex(n)
    };
    if (commander) data.commander=commander;
    if (children) Object.assign(data,{children,source:org(n),source2:lex(n)});
    else districts[n].forEach((district,i)=>{
      data["source"+(2+i)]=base+"_wk_"+String(district).padStart(2,"0")+".html";
    });
    return data;
  }

  window.DETraining = [
    division(141,june,"Military District I · Prague","Ulrich von Waldow",
      [...infantry(1,21,206,491),...artillery(1),...regiments("Cavalry",1)],
      [...engineer(1),...signals(1),...horse(1),...antitank(1),...units("Artillery Observation",1)],
      "The command retained its East Prussian district affiliation while stationed in occupied Bohemia and Moravia. The chart shows its organization before the return to Insterburg.",
      [[1,43,301,413],[24,176],[22,151,312],[492,493,494],[1,37,161,"I/206","II/206"],["I/1","II/1",206]]),

    division(143,june,"Military District III · Frankfurt an der Oder","Paul Stoewer",
      [...infantry(3,68,208,257),...artillery(3)],
      [...cavalry(9),...antitank(43),...engineer(68),...units("Railway Engineer",1,5),
       ...horse(3),...motor(23),...construction(3)],
      "The June chart precedes the August move to the Warthegau. The command continued to report to Military District III after that move.",
      [[8,169,338],[29,122,188],[196,309,337,512],[457,466,477,479],[3,39,"I/168","II/208",257]]),

    division(147,"1941","Military District VII · Augsburg","Karl Held",
      [...infantry(27,212),...artillery(27)],engineer(27),
      "The second replacement command in Military District VII formed at Augsburg in April 1940. "+undated),

    division(148,"1941","Metz · Military District XII","Hermann Böttcher",
      [...infantry(8,28,239,252),...artillery(8)],[...units("Rifle",13),...engineer(8)],
      "This District VIII command moved to Metz in November 1940. The June District XII chart names H. Gercke. The division history gives Hermann Böttcher for 1941 and dates Gercke’s appointment to January 1942. The roster is undated."),

    division(151,june,"Military District I · Budweis","Leopold von Reibnitz",
      [...infantry(11,61,217,228),...artillery(11)],
      [...engineer(206,311),...horse(1)],
      "The division operated in occupied Bohemia and Moravia before returning to Allenstein. The June chart shows the replacement regiments distributed across several garrisons.",
      [[23,311,389],[44,356],[2,3,346],[45,162,400],[11,21,47,217,228]]),

    division(152,june,"Military District II · Stettin","Hans Windeck",
      [...infantry(32,207),...artillery(2)],
      [...units("Infantry",374),...units("Rifle",5),...cavalry(5),...engineer(2),...antitank(2),
       ...motor(2),...construction(2),...units("Artillery Observation",2)],
      "The June chart places Battalion 374 at Belgard under both Regiments 32 and 207. It appears once here among the other units because its regimental assignment is uncertain.",
      [[4,27,94],[96,322,368],[2,32,38,207]]),

    division(153,june,"Military District III · Potsdam","Otto Schröder",
      [...infantry(23,76),...regiments("Rifle",83),...infantry(218),...regiments("Motorized Artillery",23),...artillery(168)],
      [...engineer(3),...antitank(3),...motor(3),...units("Railway Engineer",4),...units("Landesschützen",3),
       ...units("Motorized Reconnaissance",3),...units("Tank",5)],
      "The June chart distinguishes motorized rifle and artillery formations from the infantry replacements. Rifle Regiment 83 included the 3rd and 8th rifle battalions and Infantry Replacement Battalion 99.",
      [[9,178,323],[68,230,386],[3,8,99],[67,203,397],[59,75],[3,176,218]]),

    division(154,"1941","Military District IV · Dresden","Arthur Boltze",
      [...infantry(4,223,255,256),...artillery(4)],
      [...units("Artillery Observation",4),...units("Reconnaissance",10),...units("Bridge Engineer",1),
       ...engineer(24),...motor(4),...horse(24)],
      "The roster dates to June 1940. The division history names Arthur Boltze for 1941. The June 1941 district charts list O. Tscherning for both this command and No. 155."),

    division(155,"September 1941","Military District V · Stuttgart","Otto Tscherning",
      [...infantry(25,35,215,260),...artillery(25)],[...cavalry(18),...antitank(5),...engineer(35),...horse(5)],
      "The June chart already lists Stuttgart. The division history dates the move to 23 August. Regiments 215 and 260 appear under No. 165 in August and here in September."),

    division(156,"August 1941","Spa, Belgium","Max Noack",
      infantry(26,227,254),units("Artillery",26,254),
      "The June charts place No. 156 in both Cologne and Thorn. The division history records a move from Cologne to Spa on 24 July. This roster dates to August."),

    division(157,"1941","Military District VII · Munich","Karl Graf",
      [...infantry(7,157),...regiments("Mountain Infantry",1),...artillery(7)],
      [...units("Artillery Observation",7),...units("Motorized Reconnaissance",7),...antitank(7),
       ...engineer(7),...signals(7),...motor(7,27),...horse(7,27),...construction(7)],
      prior("April 1940")),

    division(158,"January 1941","Alsace · Replacements from Military District VIII","Josef Rußwurm",
      [...infantry(18,62,213,221),...artillery(18)],engineer(213),
      "The headquarters moved from Silesia to Alsace in November 1940. The January roster predates the June chart, which places the command at Strasbourg under District V."),

    division(159,"1941","Military District IX · Frankfurt am Main","Albert Fett",
      [...infantry(9,15,214,251),...artillery(9)],
      [...antitank(9),...engineer(9,19),...units("Railway Engineer",3),...signals(9),...motor(9,29),...horse(9)],
      undated),

    division(160,june,"Copenhagen, Denmark","Otto Schünemann",
      infantry(58,225),[...units("Artillery",58),"Convalescent Battalion 160"],
      "Regiments 58 and 225 trained replacements in Denmark. The division’s convalescent battalion remained in Flensburg, Germany.",
      [[26,209,220],[333,376]]),

    division(165,"August 1941","Épinal, France",null,
      infantry(205,215,260),units("Artillery",5,61),
      "The June chart places the headquarters in Ulm. It moved to Épinal in July. Regiments 215 and 260 appear here in August and under No. 155 in September."),

    division(166,"1941","Military District VI · Bielefeld","Fritz Willich",
      [...infantry(6,16,69,86),...artillery(6),"Special Purpose Replacement Regiment"],
      [...units("Artillery Observation",6),...engineer(6,26),...units("Bridge Engineer",2),...antitank(6),
       ...horse(6),...motor(6),...construction(6)],
      prior("September 1940")+" Fritz Willich took command in March 1941."),

    division(171,"1941","Military District XI · Hanover","Eugen Schlenther",
      [...infantry(19,71,216),...artillery(19)],[...signals(13),...engineer(4),...motor(11,31),...horse(11)],
      "The June district chart names G. Fischer as commander. The division history names Eugen Schlenther and gives no precise date for this roster."),

    division(172,"1941","Military District XII · Mainz","Kurt Fischer",
      [...infantry(33,34,36),...regiments("Frontier Infantry",125),...artillery(33)],
      [...cavalry(6),...antitank(33),...engineer(33),...motor(12),...horse(12)],
      prior("September 1940")),

    division(173,"1941","Military District XIII · Nuremberg","Heinrich von Behr",
      [...infantry(17,73,231),...artillery(17)],
      [...cavalry(17),...signals(10),...units("Tank",35),...engineer(17,46),...horse(13),...motor(13)],
      undated),

    division(174,"1941","Military District IV · Chemnitz","Konrad Guhl",
      [...infantry(14,24,209),...artillery(24)],
      [...antitank(4),...engineer(14),...construction(4),...horse(4),...motor(24)],
      "This command shared replacement duties with No. 154. The history gives conflicting 1942 dates for Regiment 223, so the chart retains that regiment with No. 154 under its earlier roster."),

    division(177,"1941","Military District XVII · Vienna","Hermann von Gimborn",
      [...infantry(44,131,262),...regiments("Rifle",82),...artillery(44,262)],
      [...units("Artillery Observation",44),...cavalry(11),...units("Tank",4),...engineer(80),
       ...units("Railway Engineer",3),...signals(17),...horse(17),...construction(17)],
      prior("March 1940")+" Hermann von Gimborn commanded from June to September 1941."),

    division(178,"1941","Military District VIII · Liegnitz","Curt Bernard",
      regiments("Rifle",85),[...units("Tank",15),...units("Motorized Infantry",30,51),...units("Motorized Artillery",116)],
      "This headquarters controlled replacement troops remaining in Silesia. The division itself received the motorized designation in April 1942. "+undated),

    division(179,"1941","Military District IX · Weimar","Max von Hartlieb",
      [...regiments("Motorized Infantry",29),...infantry(52),...regiments("Rifle",81),...artillery(15)],
      [...units("Infantry",205),...units("Tank",1),...cavalry(3),...units("Motorized Reconnaissance",4),
       ...engineer(29),...units("Motorized Signals",81),...motor(15),...construction(9)],
      prior("March 1940")),

    division(180,"1941","Military District X · Bremen","Martin Gilbert",
      [...infantry(22,269),...artillery(22)],[...antitank(20),...cavalry(13),...units("Smoke Troops",2),...motor(20)],
      prior("1 October 1940")),

    division(182,"August 1941","Nancy, France","Franz Karl",
      [...infantry(79,246,263,342),...artillery(34)],[],
      "The June District XII chart omits this headquarters. The division history documents its July move from Koblenz to Nancy and gives the August roster shown here."),

    division(187,"1941","Military District XVII · Linz","Konrad Stephanus",
      [...infantry(45,130,462),...artillery(45)],[...antitank(17),...engineer(86),...motor(17,45)],
      prior("March 1940")),

    division(188,"1941","Military District XVIII · Salzburg","Hans von Hößlin",
      [...regiments("Mountain Infantry",136,138,139),...artillery(112)],
      [...antitank(48),...units("Mountain Engineer",82,83),...signals(18),...horse(18),...motor(18),...construction(18)],
      "Elements took part in the April 1941 campaign against Yugoslavia. The list describes the replacement command as a whole. "+undated),

    division(190,"December 1941","Military District X · Neumünster","Kurt Wolff",
      [...regiments("Motorized Infantry",20),...infantry(30,225),...artillery(20)],
      [...antitank(20),...units("Army Antiaircraft Artillery",280),...engineer(20,30),...horse(10),...motor(10)],
      "This December list includes Regiment 225. The same history series also lists that regiment in Denmark under No. 160. The sources leave the administrative relationship unclear."),

    division(191,"1941","Military District XI · Braunschweig","Richard Veith",
      [...regiments("Motorized Infantry",13),...infantry(31,267),...artillery(13)],
      [...cavalry(14),...antitank(13),...construction(11)],
      prior("March 1940")+" Richard Veith commanded until 18 December 1941."),

    division(192,june,"Military District II · Rostock","Hans Petri",
      [...infantry(12,75,258),...artillery(12)],
      [...engineer(12),...horse(2),...motor(32),"Railway Artillery Replacement Battalion 100 (attached)"],
      "The headquarters formed when Division No. 152 split in June 1940. Railway Artillery Replacement Battalion 100 was attached for territorial administration.",
      [[89,202,222],[48,92,172],[458,478],[12,48,258]]),

    division(193,"1941","Military District XIII · Amberg","Paul Löhning",
      [...infantry(10,46),...artillery(10)],[...antitank(10),...construction(13),...motor(46)],
      prior("March 1940")+" The headquarters moved from Amberg to Pilsen in October 1941.")
  ];
})();
