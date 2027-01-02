"use strict";
(()=>{
  const {R,G}=window.Century;

  R("independence",1991,"27","27th Protection Brigade · MORiS","inf","brigade","Kočevska Reka · Territorial Defence of Slovenia",
    "The 30th Development Group formed the professional core of the brigade. Soldiers began using the name MORiS in July 1991. The unit formally became the 1st Special Brigade in 1992.",
    [["MORiS veterans’ association • June 1991 organisation","https://www.zvezamoris.si/historiat-enote-po-kateri-smo-dobili-ime"],["Slovenian Armed Forces • War of independence","https://www.slovenskavojska.si/o-vojski/zgodovina/osamosvojitvena-vojna/"]],[
      G("Command and reaction units",[
        "hq|list|HQ|Command Detachment",
        "recon|co|R|Reconnaissance Company",
        "inf|list|Q|Rapid Intervention Detachment",
        "command|co|P|Police Company"
      ]),
      G("Protective and supply detachments",[
        "inf|list|1|1st Protection Detachment",
        "inf|list|2|2nd Protection Detachment",
        "inf|list|3|3rd Protection Detachment",
        "train|list|S|Republic Supply Detachment"
      ])
    ],"June 1991");

  R("army",1992,"TO","Territorial Defence · expansion","inf","army","Slovenia · Territorial Defence headquarters",
    "The force retained the Territorial Defence name until 1995. The mountain brigade paired a trained manoeuvre battalion with two territorial reserve battalions.",
    [["Slovenian Armed Forces • Mountain battalion history","https://www.slovenskavojska.si/medijsko-sredisce/novica/slovesno-ob-dnevu-132-gorskega-bataljona/"],["Slovenian Armed Forces • 74th Battalion","https://www.slovenskavojska.si/medijsko-sredisce/novica/v-mariboru-slovesno-ob-dnevu-74-srednjega-pehotnega-bataljona/"],["Slovenian Armed Forces • History of the Honour Guard","https://www.slovenskavojska.si/fileadmin/user_upload/Dokumenti/Medijsko_sredisce/Publikacije/Za_koga-Garda-25let2016.pdf#page=4"],["Slovenian Armed Forces • Historical timeline","https://www.slovenskavojska.si/o-vojski/zgodovina/30-let/"]],[
      G("32nd Mountain Brigade",[
        "inf|bn|1|1st Mountain Battalion",
        "inf|list|Res|Two territorial reserve battalions"
      ],"inf","brigade","32"),
      G("1st Battalion · 52nd Brigade",[
        "guards|co|HG|Honour Guard Company|Formed on 7 October and renumbered 106th Company on 1 January 1993"
      ],"inf","bn","1"),
      G("Maribor",[
        "mech|bn|74|74th Armoured Mechanised Battalion|Formed on 30 March 1992"
      ])
    ],"October 1992");

  R("army",1997,"SV","International service · first deployment","inf","army","Slovenia and Albania",
    "The army established a battalion for international cooperation in May 1996. A separate entry records the medical contingent that undertook Slovenia’s first overseas peacekeeping deployment.",
    [["Slovenian Armed Forces • Historical timeline","https://www.slovenskavojska.si/o-vojski/zgodovina/30-let/"],["Government of Slovenia • First overseas deployment","https://www.gov.si/novice/2021-05-14-24-let-od-prve-napotitve-slovenskih-vojakov-na-mednarodne-operacije-in-misije/"]],[
      G("Home establishment",[
        "inf|bn|10|10th International Cooperation Battalion|Formed 27 May 1996"
      ]),
      G("Operation Alba · Albania",[
        "medical|list|Med|Medical contingent|21 personnel · 14 May to 27 July 1997"
      ])
    ],"May – July 1997");

  R("army",1998,"1","1st Brigade","inf","brigade","Slovenian Armed Forces",
    "The new brigade received most of the regular personnel of the 1st Special Brigade MORiS. The brigade received its colours on 17 December.",
    [["Slovenian Armed Forces • 1st Brigade","https://www.slovenskavojska.si/o-vojski/obseg-in-struktura/poveljstvo-sil/1-brigada-slovenske-vojske/"],["Slovenian Armed Forces • Historical timeline","https://www.slovenskavojska.si/o-vojski/zgodovina/30-let/"]],[
      G("Units transferred at formation",[
        "inf|bn|10|10th International Cooperation Battalion",
        "inf|list|Q|Rapid Intervention Detachment|Transferred intact from MORiS"
      ])
    ],"22 June 1998");

  R("army",1998,"72","72nd Brigade","mech","brigade","Slovenian Armed Forces · Maribor",
    "The brigade headquarters dates to 1992. These five battalions joined between 1996 and 1998.",
    [["Slovenian Armed Forces • 72nd Brigade","https://www.slovenskavojska.si/o-vojski/obseg-in-struktura/poveljstvo-sil/72brigada-slovenske-vojske/"],["Slovenian Armed Forces • 74th Battalion","https://www.slovenskavojska.si/medijsko-sredisce/novica/v-mariboru-slovesno-ob-dnevu-74-srednjega-pehotnega-bataljona/"]],[
      G("Infantry and armour",[
        "inf|bn|1|1st Infantry Battalion",
        "inf|bn|2|2nd Infantry Battalion",
        "mech|bn|24|24th Armoured Mechanised Battalion",
        "mech|bn|74|74th Armoured Mechanised Battalion"
      ]),
      G("Artillery",[
        "art|bn|760|760th Artillery Battalion"
      ])
    ],"End of 1998");

  R("independence",1990,"Z","Territorial Defence Protection Brigade","inf","brigade","Primoži · Kočevska Reka",
    "The Territorial Defence brigade based at Primoži drew mainly on reservists for its first public formation. It later became known as MORiS. The sources identify the brigade and the assembled element without giving company returns.",
    [["Kočevska Reka · anniversary of the first Territorial Defence formation","https://www.kocevje.si/objava/1207440"],
      ["Slovenian independence encyclopedia · Prva brigada MORiS","https://enciklopedija-osamosvojitve.si/clanek/prva-brigada-moris/"]],[
      G("First public formation",[
        "hq|list|HQ|Protection Brigade command|Tone Krkovič",
        "inf|list|R|Reservists of the Protection Brigade|Kočevska Reka"
      ],"inf")
    ],"17 December 1990");
})();
