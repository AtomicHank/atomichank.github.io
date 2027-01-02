"use strict";
(()=>{
  const {R,G}=window.Century;
  const coto=["Costa Rican heritage service · Guerra de Coto, 1921","https://www.patrimonio.go.cr/biblioteca_digital/publicaciones/1988/abolicion_ejercito.pdf#page=45"];
  const league=["League of Nations · Costa Rica, 1939","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=106"];
  const war=["El Espíritu del 48 · campaign chronology","https://elespiritudel48.org/ctl-stories/revolucion/"];
  const rosa=["Santa Rosa 1955 · customs post and Mario Charpantier company","https://elespiritudel48.org/55/Santa_Rosa_1955.pdf#page=22"];
  const study=["Costa Rica, a Country Study · public security forces in 1983","https://sites.usc.edu/latinamerica/files/2022/04/Costa-Rica.-A-Country-Study-1983.pdf#page=18"];
  const border=["CINEP press archive · Costa Rican border reinforcement, 1985","https://biblioarchivo.bogota.gov.co/opac-tmpl/IMG_CINEP1/BB03-1985-2S-2.pdf#page=60"];
  const rural=["Ministry of Public Security · 1992–93 report, Rural Assistance Guard","https://www.asamblea.go.cr/sd/Memoriasgobierno/Memoria%20Seguridad%20P%C3%BAblica%201992-1993.pdf#page=55"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  R("border",1921,"C","Coto campaign · reinforcement parties","inf","list","Pueblo Nuevo de Coto",
    "Héctor Zúñiga Mora led the original entry into Pueblo Nuevo. The first reinforcement left on 25 February and the second two days later. These rolls count departures, not the strength present after the fighting.",[coto],[
      G("Reinforcements",[T("1","Miguel Ángel Obregón’s party",40),T("2","Colonel Amadeo Vargas’s party",65)])
    ],"25–27 February 1921");
  R("army",1939,"E","Regular army · peacetime return","inf","list","Costa Rica",
    "The League of Nations recorded 294 officers and other ranks serving in infantry and artillery. The government could legally retain up to 500 in peacetime. The chart uses the actual return.",[league],[
      G("Combined strength",[T("E","Infantry and artillery",294,3),"inf|list|I|Infantry","art|list|A|Artillery"])
    ]);
  R("civil",1948,"F","Government column from Tres Ríos","inf","list","Tres Ríos",
    "Carlos Luis Fallas led this column against the insurgent forces. Colonel Abelardo Cuadra and Eduardo Mora Valverde accompanied him.",[war],[
      G("Government forces",[T("F","Fallas column",300,3,"inf","rifle","Reported strength")])
    ]);
  R("guard",1955,"MC","Mario Charpantier Company","inf","co","La Cinchona and Alajuela",
    "The company stood guard on the slopes of La Cinchona before moving to Alajuela. The platoons illustrate the company’s field role because the narrative does not provide a muster roll.",[rosa],[
      G("Government forces",[C("inf","MC","Compañía Mario Charpantier")])
    ],"January 1955");
  R("northern",1983,"GC","Civil Guard · national strength","police","list","Costa Rica",
    "The Civil Guard accounted for roughly 4,300 of the country’s 7,300 public security personnel. The Rural Assistance Guard also performed local policing.",[study],[
      G("Civil Guard",[T("GC","Guardia Civil",4300,43,"police","rifle","Approximate strength")],"police")
    ]);
  R("northern",1985,"R","Batallón Relámpago","police","bn","Northern border",
    "The National Security Council voted to reinforce the border with this battalion. The contemporary report gives its strength without breaking it down by company.",[border],[
      G("Border reinforcement",[T("R","Batallón Relámpago",450,3,"police","rifle","Reported strength")],"police")
    ]);
  R("rural",1993,"GAR","Rural Assistance Guard · training programme","police","list","Costa Rica",
    "The ministry counted 756 personnel trained since January 1992. This figure covers course participants and excludes separate counts of applicants and legal seminars.",[rural],[
      G("Training return",[T("GAR","Guardia de Asistencia Rural",756,7,"police","crew","Trained")],"police")
    ],"1992–93 report");

  R("border",1936,"SP","Public Security · regular and police returns","command","command","Costa Rica",
    "The 1936 army combined infantry and artillery. Its 335 regulars are listed separately from the military police.",
    [["League of Nations · 1937 Armaments Year-Book · Costa Rica · regulars and military police","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=264"]],[
      G("Department of Public Security",[
        {"kind":"inf","level":"co","short":"ER","title":"Regular army","roll":[["Officers",56,"officer"],["Other ranks",279,"rifle",1]],"note":"Infantry and artillery combined.","companyRoll":false},
        {"kind":"police","level":"co","short":"PM","title":"Military Police","roll":[["All ranks",444,"crew",1]],"note":"Budgeted strength for this year.","companyRoll":false}
      ],"command")
    ]);
  R("border",1937,"SP","Public Security · regular and police returns","command","command","Costa Rica",
    "The 1937 army combined infantry and artillery. Its 339 regulars are listed separately from the military police. The 500-man peacetime ceiling and 33 battalions on mobilisation rolls refer to different measures of strength.",
    [["League of Nations · 1937 Armaments Year-Book · Costa Rica · regulars and military police","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=264"]],[
      G("Department of Public Security",[
        {"kind":"inf","level":"co","short":"ER","title":"Regular army","roll":[["Officers",59,"officer"],["Other ranks",280,"rifle",1]],"note":"Infantry and artillery combined.","companyRoll":false},
        {"kind":"police","level":"co","short":"PM","title":"Military Police","roll":[["All ranks",443,"crew",1]],"note":"Budgeted strength for this year.","companyRoll":false}
      ],"command")
    ]);
  R("guard",1978,"GC","Nicaraguan border crisis · security forces","police","command","Costa Rica",
    "The Civil Guard reinforced the border during fighting in Nicaragua. Director Ramón Umaña gave national headcounts for both services without specifying the number sent to the frontier.",
    [["Associated Press · Costa Rica, 25 September 1978","https://archives.nd.edu/observer/v13/1978-09-25_v13_020.pdf#page=2"]],[
      G("National strength",[
        {"kind":"police","level":"co","short":"GC","title":"Guardia Civil","roll":[["All ranks",3500,"crew",10]],"note":"Main force, ordinarily responsible for urban policing.","companyRoll":false},
        {"kind":"police","level":"co","short":"GAR","title":"Guardia de Asistencia Rural","roll":[["All ranks",3000,"crew",10]],"note":"Rural assistance force.","companyRoll":false}
      ],"police")
    ],"September 1978");
  R("rural",1996,"FP","Creation of the Fuerza Pública","police","command","Costa Rica",
    "The Ministry of Public Security consolidated these three guards in 1996. The cards identify the services entering the new force. The ministry also operated specialist police units.",
    [["US Department of State · Costa Rica, consolidation of the public force","https://1997-2001.state.gov/global/human_rights/1999_hrp_report/costaric.html"]],[
      G("Fuerza Pública · predecessor services",[
        "police|list|GF|Guardia de Fronteras · border duties",
        "police|list|GAR|Guardia de Asistencia Rural · rural policing",
        "police|list|GC|Guardia Civil · civil policing"
      ],"police","command","FP"),
      G("Ministry specialist service",[
        "police|list|PCD|Drug control police"
      ],"police")
    ]);

  R("army",1942,"US","US Army · emergency airfield detachments","air","command","Costa Rica",
    "After Pearl Harbor the US Army placed a servicing detachment and a small guard at the Costa Rican emergency airfield. Its official history distinguishes these two functions without identifying the assigned strength.",
    [["US Army · The Framework of Hemisphere Defense, chapter X","https://www.ibiblio.org/hyperwar/USA/USA-WH-Frame/USA-WH-Frame-10.html"]],[
      G("Emergency air base",[
        "inf|list|G|Military guard",
        "air|list|S|Aircraft servicing detachment"
      ],"air")
    ],"1942","usww2");
})();
