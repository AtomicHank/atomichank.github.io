"use strict";
(()=>{
  const {R,G}=window.Century;
  const police=["Botswana Police Service · timeline","https://www.police.gov.bw/about/history-of-bps"];
  const annual=(y,p)=>["Bechuanaland annual report "+String(y).replace("_","–"),"https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/466540/466540_"+y+"/466540_"+y+"_opt.pdf#page="+p];
  const labour=["Mmegi · Batswana in the Union Defence Force","https://www.mmegi.bw/ampArticle/76943"];
  const pioneers=["Mmegi · Batswana in the world wars","https://www.mmegi.bw/features/batswanas-contribution-to-the-world-wars/news"];
  const italy=["The Springbok · Bechuana 1981 Company and military postal records","https://southafricancollectorssociety.com/wp-content/uploads/The_Springbok_Vol56_Issue4_No_304_cpr-compressed.pdf#page=14"];
  const bdf=[["African Security Review 13(4) · development of the Botswana Defence Force","https://www.files.ethz.ch/isn/112183/Full%20Issue.pdf#page=75"],["BDF · history and overseas operations","https://xairforces.net/history.asp?id=5"]];
  const roll=(short,title,rows,kind="police")=>({kind,short,title,level:"co",roll:rows,note:"The chart shows the reported strength. Figures are grouped by category."});
  const field=(title,n,s)=>roll("BW",title,[["Personnel",n,"soldier",s]],"inf");
  R("colonial",1900,"BK","Bakgatla forces · South African War","inf","list","Derdepoort and the Rustenburg frontier",
    "Linchwe’s Bakgatla continued the fighting at Derdepoort after Plumer’s column left for Gaborone. Fighting over cattle and grazing on the frontier lasted into 1902.",
    [["University of Botswana · The Boer War in Botswana","https://www.thuto.org/ubh/afhist/saw/saw01.htm"]],[
      G("Local forces",["inf|list|BK|Bakgatla under Linchwe","inf|list|BN|Bangwaketse under Bathoen|Protected Plumer’s flank near Kanye"])
    ],"January–March 1900");
  R("colonial",1902,"BP","Bechuanaland Protectorate Police · merger","police","list","Francistown and Gaberones",
    "Two forces merged into a single protectorate service. Its two divisions covered the northern and southern districts.",[police],[
      G("District commands",["police|list|N|Northern Division|Francistown","police|list|S|Southern Division|Gaberones"],"police")
    ]);
  R("colonial",1904,"BP","Protectorate Police · strength return","police","list","Bechuanaland",
    "The 1902–04 report lists 180 personnel including 136 Basotho. The categories follow the colonial return.",[annual("1902_1904",9)],[
      G("Force total",[roll("BP","Protectorate Police",[["Officers",12,"officer"],["European NCOs and men",32,"rifle"],["Basotho personnel",136,"rifle",4]])],"police")
    ],"1902–04");
  R("world-war-i",1917,"LC","South African Native Labour Contingent","support","list","France",
    "About 800 Batswana served in Europe out of roughly 4,000 in Union Defence Force labour units during the war. Recruits came chiefly from Kgatleng, Kweneng, Gangwaketse and the Tati District.",[labour,["1914–1918 Online · Southern Africa","https://encyclopedia.1914-1918-online.net/article/southern-africa-1-1/"]],[
      G("Labour contingent",[roll("LC","Batswana in France",[["Approximate wartime total",800,"crew",20]],"support")],"support")
    ],"1916–18");
  R("world-war-i",1917,"RN","Bakalanga volunteers","inf","list","East African campaign",
    "Bakalanga from north-eastern Botswana joined the Rhodesia Native Regiment. The account gives no separate company or reliable count of volunteers.",[labour],[
      G("Regional enlistment",["inf|list|RN|Rhodesia Native Regiment"])
    ],"1916–18");
  R("interwar",1929,"BP","Police training depot","police","list","Gaberones",
    "Three squads of dismounted constables completed training at the depot. The selected ranks below cover the whole protectorate.",[annual(1929,24)],[
      G("Selected ranks",[roll("PC","Mounted and dismounted personnel",[["Mounted police",50,"rifle",5],["Dismounted constables",215,"rifle",5]])],"police")
    ]);
  R("interwar",1933,"BP","Protectorate Police · establishment","police","list","Bechuanaland",
    "The Resident Commissioner commanded the police. The protectorate had no separate defence force. The return lists 276 posts below the commandant.",[annual(1933,31)],[
      G("Authorised posts",[roll("HQ","Staff and instructors",[["Staff officer",1,"officer"],["Sub-inspectors",6,"officer"],["European NCOs",27,"rifle"],["Drill corporal",1,"rifle"]]),
        roll("PC","Mounted and dismounted personnel",[["Mounted police",60,"rifle"],["Dismounted constables",181,"rifle"]])],"police")
    ]);
  R("interwar",1935,"BP","Protectorate Police · year-end strength","police","list","Bechuanaland",
    "The strength return lists 268 personnel below the commandant, including two grades of constables and a messenger service.",[annual(1935,36)],[
      G("Personnel on strength",[roll("HQ","Supervisors and instructors",[["Deputy commandant",1,"officer"],["Sub-inspectors and cadets",6,"officer"],["European NCOs",27,"rifle"],["Corporals including instructor",10,"rifle"]]),
        roll("PC","Troopers, constables and messengers",[["Troopers",39,"rifle"],["Dismounted constables",124,"rifle"],["Other dismounted constables",42,"rifle"],["Messengers",19,"rifle"]])],"police")
    ],"31 December 1935");
  R("world-war-ii",1941,"AP","African Pioneer Corps · Bechuanaland Depot","pioneer","list","Bechuanaland",
    "Chiefs called up age regiments known as mephato. At the new depot recruits formed companies by locality before leaving for overseas service.",[pioneers],[
      G("Formation and training",["hq|list|D|Bechuanaland Depot","pioneer|co|P|Pioneer company · example"],"pioneer")
    ]);
  R("world-war-ii",1943,"AP","African Pioneer Corps · Eighth Army","pioneer","list","Italy",
    "Two Bechuana companies transferred to Italy in October to support the Eighth Army.",[italy,pioneers],[
      G("Bechuana companies",["pioneer|co|1980|1980 Company","pioneer|co|1981|1981 Company"],"pioneer")
    ],"October 1943");
  R("world-war-ii",1944,"1981","1981 Company · Adriatic ports and railways","pioneer","co","Ancona and Jesi, Italy",
    "The company worked at the docks at Ancona and the railhead at Jesi. It later moved to Rimini for railway work and mule care.",[italy],[
      G("African Pioneer Corps",["pioneer|co|1981|1981 Bechuana Company"],"pioneer")
    ],"August 1944");
  R("transition",1963,"BP","Protectorate Police · territorial organisation","police","list","Mafeking, Francistown and Gaberones",
    "The mobile unit had its own transport at Gaberones. The establishment covers the entire force.",[["Bechuanaland Protectorate report · Police, pp. 78–79","https://device.report/m/4f7d69b4041367e043aedacbf97e553e13583332fb554a13b6de319d6823c2a9"]],[
      G("Commands",["hq|list|HQ|Force headquarters|Mafeking","police|list|N|Northern Division|Francistown","police|list|S|Southern Division|Gaberones"],"police"),
      G("Gaberones",["police|list|M|Police Mobile Unit","police|list|D|Training depot","police|list|CR|Criminal Record Bureau"],"police"),
      G("Authorised posts",[roll("BP","Force establishment",[["Officers",64,"officer"],["Sub-inspectors",7,"officer"],["NCOs",66,"rifle"],["Constables",407,"rifle"]])],"police")
    ]);
  R("transition",1965,"GS","Preparations for independence","police","list","Gaborone",
    "Police headquarters moved from Mafeking to the new capital. Members of the mobile force trained for ceremonial and military duties.",[police,["Policing Bechuanaland · service recollections","https://www.britishempire.co.uk/article/policingbechuanaland.htm"]],[
      G("Police",["hq|list|HQ|Force headquarters","police|list|GS|General Service Unit|Mobile force"],"police")
    ]);
  const army=(year,num,title,station,note,units,date)=>R("independence",year,num,title,"inf","list",station,note,bdf,[G("Botswana Defence Force",units)],date);
  army(1977,"BDF","Botswana Defence Force · founding cadre","Gaborone","Major General Mompati Merafhe commanded the new force. The Police Mobile Unit supplied its first cadre.",[field("Police Mobile Unit intake",132,2)],"April 1977");
  army(1977,"BDF","Botswana Defence Force · first companies","Gaborone","By December about 600 personnel served in the new force. Letters distinguish the five companies in the account.",[...[..."ABCDE"].map(s=>"inf|co|"+s+"|Light infantry company "+s),"recon|co|R|Reconnaissance company","airforce|list|A|Air Arm","support|list|S|Small support units"],"December 1977");
  army(1988,"BDF","Brigade commands","Gaborone and Francistown","Two infantry brigades covered the country. The reconnaissance company had developed into a commando squadron of about 120 personnel.",["inf|list|G|Infantry brigade · Gaborone","inf|list|F|Infantry brigade · Francistown",field("Commando squadron · approximate strength",120,2)]);
  army(1992,"TF","Mogadishu task force","Somalia","Several infantry companies initially served with a US Marine battalion in Mogadishu.",["inf|list|TF|Infantry task force","inf|co|I|Infantry company · example"]);
  army(1993,"UN","ONUMOZ · Tete corridor","Mozambique","A battalion-sized contingent provided security along the transport route through Tete as part of the UN operation.",["inf|bn|UN|Infantry battalion"]);
  army(1998,"SD","SADC task force · Lesotho","Lesotho","About 380 BDF members joined the regional force alongside roughly 600 South African troops. Botswana later contributed to a joint training programme.",[field("BDF contingent · approximate strength",380,10)],"September 1998");
  R("world-war-i",1915,"B","Protectorate contingent · South West Africa campaign","support","list","German South West Africa",
    "The Botswana account counts 1,325 Batswana from the Protectorate with Louis Botha’s invading force. This contingent served in southern Africa before the later labour drafts to Europe.",
    [["International Court of Justice · Botswana submissions, Caprivi wartime history","https://icj-web.leman.un-icc.cloud/sites/default/files/case-related/98/8576.pdf#page=44"]],[
      G("Union expeditionary force",[{"kind":"support","level":"co","short":"B","title":"Bechuanaland Protectorate contingent","roll":[["Batswana serving with the force",1325,"soldier",25]],"note":"","companyRoll":false}],"support")
    ],"Campaign ending July 1915");
})();
