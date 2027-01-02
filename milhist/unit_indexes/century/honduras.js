"use strict";
(()=>{
  const {R,G}=window.Century;
  const survey=["League of Nations · Honduras, p. 180","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=186"];
  const history=["Honduran Armed Forces · origins of military schools","https://www.ffaa.mil.hn/?page_id=349"];
  const first=["Honduran Armed Forces · 1st Battalion formation order","https://www.ffaa.mil.hn/?p=28719"];
  const south=["Costa Rican Foreign Ministry · southern theatre, p. 76","https://www.rree.go.cr/files/includes/files.php?id=460&tipo=documentos#page=76"];
  const west=["La Prensa · 3rd Battalion veterans","https://www.laprensa.hn/premium/series/los-detuvimos-testimonios-de-combatientes-hondurenos-en-guerra-contra-el-salvador-en-1969-KXLP1300802"];
  const army=["Library of Congress · 1993 force strength","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ho/hondurascountrys00merr_0/hondurascountrys00merr_0.pdf#page=258"];
  const chart=["Library of Congress · 1993 army organisation, figure 9","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ho/hondurascountrys00merr_0/hondurascountrys00merr_0.pdf#page=268"];
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  const units=(kind,n,name)=>Array.from({length:n},(_,i)=>C(kind,String(i+1),name+" "+(i+1)));
  R("early",1939,"E","Regular army · prewar establishment","inf","list","Honduras",
    "The League of Nations gives a regular establishment of about 1,500 personnel. The yearbook counts 23 infantry companies in addition to two machine-gun companies. The chart numbers the units for reference. Company diagrams show roles and do not add up to the army headcount.",[survey],[
      G("Infantry",units("inf",23,"Infantry company")),G("Machine guns",units("mg",2,"Machine-gun company"),"mg"),G("Artillery",units("art",2,"Artillery battery"),"art")
    ],"1939 survey");
  R("battalions",1954,"1","1st Infantry Battalion · foundation","inf","bn","Honduras",
    "The Armed Forces trace preparations to 1949 and date the formal order to 20 July 1954. The NCO school and General Francisco Morazán school belonged to the wider training system.",[history,first],[
      G("Infantry",["inf|bn|1|1st Infantry Battalion"]),G("Training institutions",["support|list|N|School for corporals and sergeants · 1949","support|list|FM|General Francisco Morazán school · 1952"],"support")
    ],"20 July 1954");
  R("war",1969,"1","1st Infantry Battalion · southern front","inf","bn","Southern theatre",
    "The 1st Battalion took part in the Honduran counterattack of 16 July. The account identifies the battalion but gives no company return.",[south],[
      G("Southern theatre",["inf|bn|1|1st Infantry Battalion"])
    ],"16 July 1969");
  R("war",1969,"3","3rd Infantry Battalion · western front","inf","bn","San Pedro Sula and the western approaches",
    "Veterans from the 3rd Battalion describe leaving San Pedro Sula during the fighting. The diagram shows the parent battalion and does not imply that every company moved together.",[west],[
      G("Western theatre",["inf|bn|3|3rd Infantry Battalion"])
    ],"July 1969");
  const battalions=ns=>ns.map(n=>"inf|bn|"+n+"|Infantry battalion "+n);
  for(const [number,title,inf,support] of [
    ["101","101st",[1,2],["pioneer|bn|1|1st Engineer Battalion","signal|bn|1|1st Signal Battalion","art|bn|1|1st Artillery Battalion","inf|list|T|Special Tactical Group","inf|list|J|Special Jungle Group"]],
    ["105","105th",[3,4,12],["armor|bn|2|2nd Armoured Battalion"]],
    ["110","110th",[6,9,11],["art|bn|4|4th Artillery Battalion"]]
  ]){
    R("brigades",1993,number,title+" Infantry Brigade","inf","brigade","Honduras",
      "The 1993 chart places this brigade under general army headquarters. About 14,000 personnel served across the army. The chart preserves the battalion numbers. The subordinate companies are illustrative.",[chart,army],[
        G("Infantry",battalions(inf)),G("Other brigade units",support,"support")
      ]);
  }
  R("brigades",1993,"RC","Armoured Cavalry Regiment","armor","reg","Honduras",
    "The regiment reported directly to army headquarters. The chart distinguishes its four armoured car squadrons from the reconnaissance and tank squadrons. Equipment profiles illustrate their roles.",[chart],[
      G("Squadrons",[...units("recon",4,"Armoured car squadron"),C("recon","R","Reconnaissance Squadron"),C("armor","T","Tank Squadron")],"armor"),
      G("Artillery",["art|bn|3|3rd Artillery Battalion"],"art")
    ]);
  R("brigades",1993,"FT","Territorial forces","airborne","list","Honduras",
    "The 1993 army chart groups the two airborne battalions with the military schools and the presidential guard outside the three infantry brigades.",[chart],[
      G("Airborne units",["inf|bn|1|1st Special Forces Battalion · airborne","inf|bn|2|2nd Airborne Battalion"],"airborne"),
      G("Guard and schools",["guards|list|G|Presidential Honor Guard","support|list|FM|Francisco Morazán Military School","support|list|C|Command School","support|list|O|Officer Candidate School"],"support")
    ]);

  R("early",1934,"EH","Regular army and public order establishment","army","army","Honduras",
    "The budget lists the public order force separately from the 1,487 regulars. The recruitment figures count names on the rolls, including men away from service.",
    [["League of Nations · 1937 Armaments Year-Book · Honduras · 1933–34 strength return","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=435"]],[
      G("Budgeted strength",[
        {"kind":"inf","level":"co","short":"ER","title":"Regular army","roll":[["Officers",236,"officer"],["Other ranks",1251,"rifle",3]],"note":"Regular officers, NCOs and men.","companyRoll":false},
        {"kind":"police","level":"co","short":"OP","title":"Extraordinary public order forces","roll":[["Officers",60,"officer"],["Other ranks",1948,"crew",4]],"note":"2,008 additional posts.","companyRoll":false}
      ]),
      G("Conscription rolls",[
        "inf|list|I|First category · 59,578",
        "inf|list|II|Second category · 32,729",
        "guards|list|GN|National Guard · 15,253"
      ])
    ],"1933–34");
  R("battalions",1964,"2","Formation of the airborne battalion","airborne","bn","Honduras",
    "The army combined the 2nd Infantry Battalion with the Agrupamiento Táctico Especial on 22 August. The 3rd Battalion had formed separately under General Staff Order 93 in 1963. Internal company groupings are illustrative.",
    [["Honduran Army · creation of units, 1963–76","https://www.conferenciafac.org/wp-content/uploads/2020/01/4.-GUI%C3%93N-HISTORICO-EJ%C3%89RCITO-DE-HONDURAS.pdf#page=7"]],[
      G("Formation on 22 August",[
        "airborne|bn|2|2º Batallón de Infantería Aerotransportado|Combined the 2nd Infantry Battalion and the special tactical group."
      ],"airborne"),
      G("Other standing formations",[
        "inf|bn|1|1er Batallón de Infantería",
        "inf|bn|3|3er Batallón de Infantería · San Pedro Sula",
        "pioneer|bn|I|Engineer battalion"
      ])
    ],"22 August 1964");
  R("brigades",1983,"EH","Three-brigade army","army","army","Honduras",
    "The army history describes two infantry battalions and one artillery battalion per brigade. Letters and positions distinguish identical slots where the account omits unit numbers. Additional independent units are shown separately.",
    [["Honduran Army · organisation in 1983","https://www.conferenciafac.org/wp-content/uploads/2020/01/4.-GUI%C3%93N-HISTORICO-EJ%C3%89RCITO-DE-HONDURAS.pdf#page=11"]],[
      G("Brigade · slot A",[
        "inf|bn|1|Infantry battalion · slot 1",
        "inf|bn|2|Infantry battalion · slot 2",
        "art|bn|A|Artillery battalion"
      ],"inf","brigade","A"),
      G("Brigade · slot B",[
        "inf|bn|1|Infantry battalion · slot 1",
        "inf|bn|2|Infantry battalion · slot 2",
        "art|bn|A|Artillery battalion"
      ],"inf","brigade","B"),
      G("Brigade · slot C",[
        "inf|bn|1|Infantry battalion · slot 1",
        "inf|bn|2|Infantry battalion · slot 2",
        "art|bn|A|Artillery battalion"
      ],"inf","brigade","C"),
      G("Guardia de Honor Presidencial · Tegucigalpa",[
        "guards|bn|1|Presidential Guard infantry battalion · slot 1",
        "guards|bn|2|Presidential Guard infantry battalion · slot 2"
      ],"guards","command","GHP"),
      G("Other formations",[
        "inf|bn|10|10º Batallón de Infantería · independent",
        "armor|reg|CB|Regimiento de Caballería Blindada|Raised in 1983.",
        "signal|bn|1|1er Batallón de Comunicaciones",
        "inf|list|FE|Special forces unit · La Venta"
      ])
    ]);
})();
