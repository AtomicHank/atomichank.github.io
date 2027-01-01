"use strict";
(()=>{
  const {R,G}=window.Century;

  R("independence",1992,"ARM","Army of the Republic of Macedonia","inf","army","Skopje and Prilep · newly independent republic",
    "The army established its first guard and engineer units in March and April. The military police received 66 soldiers in their first intake at Ilinden Barracks. The guard brigade gained a tank platoon in June.",
    [["Macedonian Army • Honour Guard","https://mil.mk/honour-guard-battalion/?lang=en"],["Macedonian Army • Infantry Battalion ‘Scorpions’","https://mil.mk/operations-command/1st-infantry-brigade/2nd-infantry-battalion/?lang=en"],["Macedonian Army • Military Police Battalion","https://mil.mk/operations-command/military-police-battalion/?lang=en"],["Macedonian Army • Engineers","https://mil.mk/operations-command/1st-infantry-brigade/engineer-battalion/?lang=en"],["Macedonian Army • Tank Battalion anniversary","https://mil.mk/komanda-za-operacii/odbelezhuvanje-na-denot-na-tenkovskiot-bataljon-2/"],["Macedonian Army • Signals","https://mil.mk/komanda-za-operacii/bataljon-za-vrski/"],["Macedonian Army • Artillery","https://mil.mk/komanda-za-operacii/1-peshadiska-brigada/artileriski-bataljon/"]],[
      G("1st Honour Guard Brigade · Skopje",[
        "armor|list|Tk|Tank Platoon|June 1992"
      ],"guards","brigade","1"),
      G("11th Infantry Brigade",[
        "inf|bn|1|1st Infantry Battalion|Formed on 15 April and named Scorpions in 1996"
      ],"inf","brigade","11"),
      G("Artillery and support formations",[
        "art|reg|2|2nd Mixed Artillery Regiment|Mirče Acev Barracks · Prilep",
        "pioneer|reg|1|1st Engineer Regiment|Formed on 1 April",
        "signal|reg|Sig|Signals Regiment",
        "command|bn|MP|Military Police Battalion|Independent battalion · Ilinden Barracks, Skopje"
      ])
    ],"June 1992");

  R("independence",1996,"MP","Military Police Battalion","command","bn","Ministry of Defence · Skopje",
    "The ministry took command of the independent battalion in 1995. In April 1996 the 2nd Company became the training centre for military police across the army.",
    [["Macedonian Army • Military Police Battalion","https://mil.mk/operations-command/military-police-battalion/?lang=en"]],[
      G("Training establishment before the conversion",[
        "command|co|2|2nd Military Police Company|Reorganised the following month"
      ])
    ],"March 1996");

  R("independence",1999,"ARM","Guard and special forces","guards","army","Army of the Republic of Macedonia · Skopje",
    "The service records identify the guard and engineer companies below. The separate Wolves unit began as the 6th Detachment in 1994 and adopted a team structure in 1998.",
    [["Macedonian Army • Honour Guard","https://mil.mk/honour-guard-battalion/?lang=en"],["Macedonian Army • 1st Infantry Brigade • Officer service records","https://mil.mk/operations-command/1st-infantry-brigade/?lang=en"],["Macedonian Army • Special Forces","https://mil.mk/komanda-za-operacii/bataljon-na-specijalni-sili/"]],[
      G("1st Guard Battalion · 1st Honour Guard Brigade",[
        "guards|co|3|3rd Guard Company"
      ],"guards","bn","1"),
      G("1st Honour Guard Brigade · engineers",[
        "pioneer|co|Eng|Engineer Company|Includes the engineer platoon"
      ],"guards","brigade","1"),
      G("Separate special forces",[
        "inf|list|SF|Special Forces Unit · Wolves|Former 6th Detachment"
      ])
    ]);
})();
