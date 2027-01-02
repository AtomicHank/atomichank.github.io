"use strict";
(()=>{
  const {R,G}=window.Century;
  const usn=["US Navy · Civil Affairs Handbook, 1944, South Seas district garrisons","https://www.govinfo.gov/content/pkg/GOVPUB-N27-a23c0035e1ef233819170f5e7910862d/html/GOVPUB-N27-a23c0035e1ef233819170f5e7910862d.htm"];
  const jal=["Marshall Islands · German administration and Japanese occupation","https://marshall.csu.edu.au/Marshalls/html/german2/admin.html"];
  const survey=["National Park Service · Japanese mandate, police stations","https://npshistory.com/series/archeology/scrc/36/report.pdf#page=199"];
  const mar=["US Army · Seizure of the Gilberts and Marshalls, Japanese forces","https://history.army.mil/portals/143/Images/Publications/catalog/5-6.pdf#page=235"];
  const army=["US Army · Operation Flintlock","https://www.army.mil/article/253604/the_bayonet_division_in_operation_flintlock"];
  const maj=["US Army Command and General Staff College · Majuro civil affairs","https://cgsc.contentdm.oclc.org/digital/api/collection/p4013coll8/id/3052/download#page=46"];
  const trust=["United Nations · T/1762, district constabularies, 30 June 1974","https://digitallibrary.un.org/nanna/record/3939685/files/T_1762-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=188"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("mandate",1914,"NG","South Seas Defense Corps · regional garrison","navy","list","Jaluit",
    "Japanese forces occupied Jaluit on 3 October. In December, Jaluit became a regional garrison under the provisional naval administration at Truk.",[usn,jal],[
      G("Naval administration",["navy|list|G|Regional garrison · Jaluit"],"navy")
    ],"December 1914","jp");
  R("mandate",1933,"SS","South Seas Bureau · police posts","police","list","Jaluit",
    "The bureau maintained police offices at the locations shown. The strength diagram counts all 159 members throughout the mandate, including Saipan. The three modern country pages share this total. The report gives no local breakdown.",[survey],[
      G("Local offices",["police|list|1|Jaluit police office",
        "police|list|2|Kwajalein police office",
        "police|list|3|Wotje police office"],"police"),
      G("Mandate-wide return",[roll("police","SS","Entire South Seas Bureau",[["All districts combined",159,"crew"]],"One overall total across the mandate.")],"police")
    ]);
  R("world-war-ii",1944,"6","Kwajalein · 6th Base Force","marine","list","Kwajalein and nearby islands",
    "A company of about 250 from the Yokosuka 4th Special Naval Landing Force reinforced the base. The 952nd Air Unit had about 160 personnel on Burton Island.",[mar],[
      G("6th Base Force",["marine|co|4|Yokosuka 4th Special Naval Landing Force · one company",
        "air|list|952|952nd Air Unit · Burton",
        "signal|list|6|6th Communications Unit",
        "navy|list|6|6th Submarine Base Force"],"marine")
    ],"January 1944","jp");
  R("world-war-ii",1944,"7","7th Infantry Division · Operation Flintlock","inf","division","Kwajalein Island",
    "The two regimental combat teams landed on adjacent beaches under cover of artillery from Carlos. The 4th Marine Division operated separately at Roi and Namur in the north.",[army],[
      G("7th Infantry Division",["inf|reg|184|184th Infantry · Red Beach 1",
        "inf|reg|32|32nd Infantry · Red Beach 2",
        "art|list|A|Division artillery · Carlos"]),
      G("Northern objective",["marine|list|4|4th Marine Division · Roi and Namur"],"marine")
    ],"1 February 1944","usww2");
  R("world-war-ii",1944,"P","Majuro police · transfer of authority","police","list","Majuro Atoll",
    "Under Japanese rule the chief magistrate doubled as chief of police with four local officers. The US civil affairs report records the allocation of four policemen after the change of authority.",[maj],[
      G("Local police",[roll("police","P","Four local officers",[["Laura Village",2,"crew"],["Lillian and Lorroime",1,"crew"],["Evacuees on Vivian",1,"crew"]],"The magistrate supervised the four officers.")],"police")
    ],"1944 civil affairs report","usww2");
  R("trust",1974,"M","Marshall Islands district constabulary","police","list","Marshall Islands",
    "The district return records 33 personnel including firefighters. The command row combines chiefs, captains and lieutenants. The sergeant row includes detective sergeants. The 92 deputy sheriffs on Kwajalein worked outside the Trust Territory establishment.",[trust],[
      G("District personnel",[roll("police","M","Marshall Islands establishment",[["Command",4,"officer"],["Sergeants",4,"crew"],["Patrolmen and detectives",21,"crew"],["Firefighters",4,"crew"]],"21 patrolmen.")],"police")
    ],"30 June 1974");
  R("compact",1991,"PP","Sea Patrol · Lomor","navy","list","Marshall Islands",
    "The Marshall Islands received Lomor in June 1991. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Sea Patrol",[boat("L","Lomor")],"navy")
    ]);

  R("trust",1970,"M","Pacific Island Constabulary · Marshall Islands district","police","list","Marshall Islands",
    "The US Army handbook dates its district table to 1970 and credits an earlier trusteeship report. These counts exclude the other districts of the Trust Territory.",
    [["US Army · Area Handbook for Oceania, p. 528, table 20","https://files.eric.ed.gov/fulltext/ED056946.pdf#page=541"]],[
      G("District personnel",[roll("police","M","Marshall Islands district",[["Sheriff and deputies",3,"officer"],["Sergeants",2,"crew"],["Corporals",4,"crew"],["Constables",11,"crew"]],"20 personnel. The sheriff had two deputies.")],"police")
    ],"1970 table");

  R("world-war-ii",1942,"6","6th Base Force · new guard units","navy","list","Kwajalein and outlying atolls",
    "The table gives the initial strength of four naval guard units raised on 10 April. The 61st later expanded to 1,900. The ship lists cover the three local divisions.",
    [["Nafziger · Marshall Islands garrison, April 1942","https://www.generalstaff.org/NAF/Pt_I_1941-1942/942pdae.pdf#page=1"]],[
      G("6th Base Force · Kwajalein",[["61","Kwajalein"],["62","Ejidj"],["63","Taroa"],["64","Wotje"]].map(([n,place])=>
        roll("marine",n,n+({61:"st",62:"nd",63:"rd"}[n]||"th")+" Guard Unit · "+place,[["Initial strength",547,"rifle"]],"547 personnel at formation.")),"marine"),
      G("16th Minesweeper Division · Kwajalein",["navy|list|3|Tama Maru No. 3","navy|list|5|Tama Maru No. 5","navy|list|7|Showa Maru No. 7","navy|list|8|Showa Maru No. 8"],"navy"),
      G("63rd Subchaser Division · Jaluit",["navy|list|3|Shonan Maru No. 3","navy|list|3|Fumi Maru No. 3","navy|list|3|Kotobuki Maru No. 3"],"navy"),
      G("65th Subchaser Division · Wotje",["navy|list|7|Kyo Maru No. 7","navy|list|U|Uji Maru"],"navy")
    ],"April 1942","jp");
  for(const [year,majuro,ebeye,majuroLocal,ebeyeLocal] of [[1991,102,33,44,55],[1996,105,30,50,47]]){
    R("compact",year,"P","Majuro and Ebeye · national and local police","police","list","Majuro and Ebeye",
      "The yearbook separates national police from local officers at each station. Its early columns give no separate Sea Patrol or outer atoll figures.",
      [["Marshall Islands Statistical Yearbook 2002 · table 5.6","https://marshall.csu.edu.au/Marshalls/html/STATS/RMIYearbook2002.pdf#page=147"]],[
        G("Police by service",[roll("police","N","National police",[["Majuro",majuro,"crew"],["Ebeye",ebeye,"crew"]],"135 across the two stations."),
          roll("police","L","Local police",[["Majuro",majuroLocal,"crew"],["Ebeye",ebeyeLocal,"crew"]],(majuroLocal+ebeyeLocal)+" local officers.")],"police")
      ]);
  }
})();
