"use strict";
(()=>{
  const {R,G}=window.Century;
  const chi=["Moldovenii · Formation of Moldavian units in 1917","https://moldovenii.md/md/section/234/content/4294"];
  const regular=["Moldavian Democratic Republic · Infantry and special units, 1917–18","https://ibn.idsi.md/sites/default/files/imag_file/204-209_12.pdf#page=1"];
  R("bessarabia",1917,"1","Moldavian forces at Chișinău","inf","command","Chișinău, Bessarabia",
    "Two infantry battalions formed the first regiment before the opening of the Sfatul Țării. The first Moldavian battery arrived in Chișinău on 17 November.",[chi,regular],[
      G("1st Moldavian Infantry Regiment",["inf|bn|1|First battalion","inf|bn|2|Second battalion"],"inf","reg","1"),
      G("Artillery",["art|co|1|1st Moldavian Battery"],"art")
    ],"November 1917");
  R("bessarabia",1917,"DM","Infantry expansion orders","inf","command","Moldavian Democratic Republic",
    "Colonel Petru Bivol took command of the new Orhei regiment in December. The two additional regiments shown below appear in orders. Their eight companies each represent authorised strength only.",
    [regular,["2nd Moldavian Infantry Regiment · Orhei records","https://ibn.idsi.md/sites/default/files/imag_file/414-425.pdf#page=2"]],[
      G("Organising at Orhei",["inf|list|2|2nd Moldavian Infantry Regiment|Commander appointed 19 December"]),
      ...["Bălți","Tighina"].map((town,i)=>G(`${i?"4th":"3rd"} Moldavian Infantry Regiment · ${town} · planned`,
        Array.from({length:8},(_,j)=>`inf|co|${j+1}|Company ${j+1}|Authorised on paper`),"inf","reg",String(i+3)))
    ],"December 1917 · authorised organisation");
  R("bessarabia",1918,"1","1st German Infantry Regiment","inf","reg","Bessarabia · Moldavian Democratic Republic",
    "The republic organised this local German unit with one battalion. Recruitment fell short and the regiment disbanded in March. The companies follow the recorded officer appointments.",
    [["Anatolie Leșcu · 1st German Infantry Regiment, Romanian Military Thinking","https://en-gmr.mapn.ro/webroot/fileslib/upload/files/arhiva%20reviste/RMT/2020/2%202020%20rmt/RMT_2_2020.pdf#page=53"]],[
      G("Infantry battalion · Captain Peter August Schlichenmaer",[
        "inf|co|1|1st Company|Michael Wilhelm Steinert","inf|co|2|2nd Company|Wilhelm Ivan Zweigardt",
        "inf|co|3|3rd Company|Vsevolod Richard von Prüssing","inf|co|4|4th Company|Adolf Grossberg"
      ],"inf","bn","1"),G("Regimental services",["train|co|S|Support company|Ciastek"])
    ],"Early 1918 · officer roster");
  const mod=(name,url)=>["Ministry of Defence of Moldova · "+name,url];
  R("republic",1992,"AN","National Army · establishment","army","army","Republic of Moldova",
    "The army raised three motorised infantry brigades in 1992. The dates below mark the formation of individual units, which joined the army at different stages of the year.",
    [mod("General Staff","https://old.army.md/?action=show&cat=122&lng=3&obj=3802"),mod("Dacia Brigade","https://old.army.md/?action=show&cat=122&lng=2&obj=5553"),mod("Moldova Brigade","https://old.army.md/?action=show&cat=122&lng=2&obj=4294"),mod("Ștefan cel Mare Brigade","https://old.army.md/?action=show&cat=122&lng=2&obj=3582"),
     mod("Signals","https://old.army.md/?action=show&cat=122&lng=2&obj=2641"),mod("Codru","https://old.army.md/?action=show&cat=122&lng=2&obj=4068"),mod("Guard Battalion","https://old.army.md/?action=show&cat=122&lng=2&obj=4085"),mod("Fulger","https://old.army.md/?action=show&cat=122&lng=2&obj=7844")],[
      G("Command and communications",["hq|list|GS|General Staff|24 April","signal|reg|S|Independent Signals Regiment|17 April"]),
      G("Motorised infantry",["motor|list|D|Dacia Motorised Infantry Brigade|Cahul · 24 February","motor|list|M|Moldova Motorised Infantry Brigade|Bălți · 10 April","motor|list|Ș|Ștefan cel Mare Motorised Infantry Brigade|16 October"]),
      G("Separate battalions",["pioneer|bn|C|Codru Engineer Battalion|16 October","guards|bn|G|Guard Battalion|16 October","inf|bn|F|Fulger Special Purpose Battalion|1 November"])
    ],"1992 · formation dates");
  R("republic",1992,"FP","Moldovan peacekeeping contingent","inf","command","Security Zone on the Dniester",
    "The Ministry of Defence identifies two infantry battalions and a separate infantry element for the three sectors. The chart covers the Moldovan contribution to the joint force.",
    [mod("Peacekeeping in the Security Zone","https://old.army.md/?action=show&cat=122&lng=3&obj=2827"),mod("Varnița infantry company","https://old.army.md/?action=show&cat=122&lng=3&obj=8316")],[
      G("Peacekeeping units",["inf|bn|1|Infantry battalion · Cocieri","inf|bn|2|Infantry battalion · Coșnița","inf|co|V|Independent infantry company · Varnița"])
    ],"From July 1992");

  R("republic",1994,"MD","National Army · land component","army","army","Republic of Moldova",
    "An early 1994 survey reports 9,800 personnel. The brigade labels show the number of formations by arm. The reconnaissance battalion’s companies are illustrative.",
    [["Moldovan Ground Forces · force structure in early 1994","https://en.wikipedia.org/wiki/Moldovan_Ground_Forces"]],[
      G("Maneuver",[
        "motor|list|1|Motorised infantry brigade 1",
        "motor|list|2|Motorised infantry brigade 2",
        "motor|list|3|Motorised infantry brigade 3"
      ],"motor"),
      G("Army troops",[
        "art|list|A|Artillery brigade",
        "recon|bn|R|Reconnaissance and assault battalion"
      ],"recon")
    ],"Early 1994");
})();
