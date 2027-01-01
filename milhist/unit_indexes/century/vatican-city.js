"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="guards", later="swiss-guard";
  const regs=["Vatican Secretariat of State · Swiss Guard establishments, 1914–1998","https://www.vatican.va/roman_curia/secretariat_state/documents/informazione_generale/guardia-svizzera_it.html"];
  const police=["Vatican Secretariat of State · history of the Gendarmerie","https://www.vatican.va/roman_curia/secretariat_state/documents/informazione_generale/gendarmeria_it.html"];
  const war=["David Alvarez · Defending the Vatican, pp. 487–508","https://www.nam-sism.org/fascicoli/NAM%20Fasc.%20N.%2020.%20Storia%20Militare%20Contemporanea%202024.pdf#page=489"];
  const guard=note=>"guards|co|SG|Pontifical Swiss Guard|"+note;
  const duty=(officers,ncos,halberdiers,drummers=0)=>G("Authorized ranks and duties",[
    "hq|list|O|"+officers+" officers|Includes the colonel commanding",
    "command|list|Ch|One chaplain","guards|list|NCO|"+ncos+" noncommissioned officers",
    ...(drummers?["guards|list|D|Two drummers"]:[]),"guards|list|H|"+halberdiers+" halberdiers"
  ],"guards");

  R(early,1929,"SG","Swiss Guard · frontiers of the new state","guards","list","Vatican City",
    "The Lateran Treaty created a new boundary for the guard to police. The guard opened two regular checkpoints and closed the Borgia Gate. The figures below come from the 1914 regulations and describe the paper establishment.",
    [regs,["Pontifical Swiss Guard · 1929 and the Lateran Treaty","https://guardiasvizzera.ch/en/paepstliche-schweizergarde/en/about-us/history/"]],[
    G("Papal guard", [guard("132 authorized under the 1914 regulations")],"guards"),
    duty(6,15,110),
    G("New checkpoints",["guards|list|AC|Arco delle Campane|Bell Gate","guards|list|SA|Porta Sant’Anna|St Anne’s Gate"],"guards")
  ],"1929 · Lateran settlement");

  R(early,1943,"CA","Four papal corps · occupation of Rome","guards","list","Vatican City and papal properties in Rome",
    "When German troops entered Rome, only 62 Swiss Guards were available. The busiest shifts needed 37 guards at once. Guards on wartime duty carried Mauser rifles in place of halberds. The figures refer to the opening weeks of the occupation.",[war],[
    G("Professional corps",[guard("62 personnel · up to 37 at guard posts"),"command|list|GP|Pontifical Gendarmerie|About 150 personnel · city police and perimeter security"],"guards"),
    G("Volunteer corps",["guards|list|GN|Noble Guard|32 of 75 authorized","guards|list|GP|Palatine Guard of Honour|About 300 of 500 authorized, including staff, depot and band"],"guards")
  ],"September 1943");

  R(early,1944,"PG","Palatine Guard of Honour · wartime posts","guards","list","Vatican City and Rome",
    "The Palatine Guard reached its enlarged establishment of 2,000 by the end of December 1943. Its full-time garrison rotated within Vatican City while detachments guarded papal institutions across Rome. The posts below are a selection from the occupation records.",[war],[
    G("Inside Vatican City",["guards|list|VG|Rotating garrison|150 personnel in barracks at a time"],"guards"),
    G("Posts in Rome",["guards|list|SL|St John Lateran|Basilica and dependent buildings","guards|list|UC|Pontifical Urban College|Night watch documented in January","guards|list|BG|Bambino Gesù Hospital|Hospital guard"],"guards")
  ],"January–June 1944");

  R(early,1959,"SG","Swiss Guard · John XXIII’s establishment","guards","list","Apostolic Palace",
    "John XXIII’s regulation authorized 100 personnel. The colonel counted among the four officers, and the two drummers had their own places in the establishment.",[regs],[
    G("Palace guard",[guard("100 authorized")],"guards"),duty(4,23,70,2)
  ],"6 August 1959");

  R(early,1970,"CA","Paul VI · dissolution of three corps","guards","list","Vatican City",
    "Paul VI retained the Swiss Guard and ordered three other corps dissolved. His letter provided for a separate office in the Governorate to take over the Gendarmerie’s duties once the transfer was ready.",
    [["Paul VI · letter to Cardinal Jean Villot, 14 September 1970","https://www.vatican.va/content/paul-vi/it/letters/1970/documents/hf_p-vi_let_19700914_vigilanza-vaticano.html"],regs,police],[
    G("Retained in service",[guard("1959 establishment")],"guards"),
    G("Corps ordered dissolved",["guards|list|GH|Guard of Honour|Former Noble Guard","guards|list|PG|Palatine Guard of Honour","command|list|GP|Pontifical Gendarmerie"],"guards")
  ],"14 September 1970");

  R(later,1971,"SG","Sole military guard of the Apostolic Palace","guards","list","Vatican City",
    "On 20 January the Swiss Guard took sole responsibility for guarding the Apostolic Palace. The Governorate’s security office handled the policing duties inherited from the Gendarmerie.",[regs,police],[
    G("Papal protection",[guard("Palace guard · 1959 establishment")],"guards"),
    G("Governorate · separate police service",["command|list|UV|Ufficio Centrale di Vigilanza|Central surveillance office"],"command")
  ],"20 January 1971");

  R(later,1976,"SG","Swiss Guard · provisional establishment","guards","list","Apostolic Palace",
    "Paul VI approved a five-year trial establishment. It reduced the number of halberdiers by ten and retained both drummers.",[regs],[
    G("Palace guard",[guard("90 authorized")],"guards"),duty(4,23,60,2)
  ],"28 June 1976");

  R(later,1979,"SG","Swiss Guard · restoration of ten posts","guards","list","Apostolic Palace",
    "John Paul II restored the ten halberdier positions before the five-year trial ended. The revised establishment again provided for 100 members.",[regs],[
    G("Palace guard",[guard("100 authorized")],"guards"),duty(4,23,70,2)
  ],"5 April 1979");

  R(later,1998,"SG","Swiss Guard · expansion to 110","guards","list","Vatican City",
    "The Secretariat of State authorized ten additional positions. Its account of the 110-member establishment lists five officers, a chaplain, 27 noncommissioned officers and 77 halberdiers. The separate Vatican police still used the name Corpo di Vigilanza.",[regs,police],[
    G("Papal protection",[guard("110 authorized")],"guards"),duty(5,27,77),
    G("Governorate · separate police service",["command|list|CV|Corpo di Vigilanza|Vatican City police under the 1991 law"],"command")
  ],"17 September 1998");
})();
