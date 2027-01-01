"use strict";
(()=>{
  // Selected parent units of deployed contingents. Each row is one relief in place.
  const rotations=[
    ["April–September 2004","","1 Green Howards"],
    ["October 2004 – March 2005","","1 Worcestershire and Sherwood Foresters Regiment"],
    ["April–September 2005","","2 Royal Gurkha Rifles"],
    ["October 2005 – March 2006","","1 Royal Gloucestershire, Berkshire and Wiltshire Regiment"],
    ["April–September 2006","16 Air Assault Brigade","3 Parachute Regiment|1 Royal Irish Regiment|2 Royal Regiment of Fusiliers"],
    ["October 2006 – April 2007","3 Commando Brigade","45 Commando|42 Commando|Light Dragoons|29 Commando Regiment Royal Artillery|Commando Logistic Regiment"],
    ["April–October 2007","12 Mechanised Brigade","1 Worcestershire and Sherwood Foresters Regiment|1 Grenadier Guards|1 Royal Anglian Regiment|Light Dragoons|2 Royal Tank Regiment"],
    ["November 2007 – April 2008","52 Infantry Brigade","2 Yorkshire Regiment|40 Commando|1 Coldstream Guards|1 Scots Guards|1 Royal Gurkha Rifles|4 Regiment Royal Artillery|36 Engineer Regiment"],
    ["May–October 2008","16 Air Assault Brigade","1 Royal Irish Regiment|Royal Scots Dragoon Guards|Queen’s Royal Lancers|2 Royal Regiment of Scotland|4 Royal Regiment of Scotland|5 Royal Regiment of Scotland|2 Parachute Regiment|3 Parachute Regiment"],
    ["November 2008 – April 2009","3 Commando Brigade","42 Commando|45 Commando|1st The Queen’s Dragoon Guards|2 Royal Gurkha Rifles|1 Rifles"],
    ["May–October 2009","19 Light Brigade","2 Royal Tank Regiment|Light Dragoons|1 Welsh Guards|2 Royal Welsh|3 Royal Regiment of Scotland|2 Rifles|4 Rifles|2 Royal Regiment of Fusiliers"],
    ["November 2009 – April 2010","11 Light Brigade","Household Cavalry Regiment|1 Grenadier Guards|1 Coldstream Guards|3 Rifles|1 Royal Welsh|2 Royal Welsh"],
    ["May–October 2010","4 Mechanised Brigade","Queen’s Royal Lancers|40 Commando|1 Royal Gurkha Rifles|1 Duke of Lancaster’s Regiment|1 Scots Guards"],
    ["November 2010 – April 2011","16 Air Assault Brigade","2 Royal Tank Regiment|2 Parachute Regiment|3 Parachute Regiment|1 Royal Irish Regiment|2 Royal Regiment of Scotland|1 Irish Guards"],
    ["May–October 2011","3 Commando Brigade","1 Rifles|42 Commando|45 Commando|4 Royal Regiment of Scotland"],
    ["November 2011 – April 2012","20 Armoured Brigade","Queen’s Royal Hussars|5 Rifles|3 Royal Regiment of Scotland|1 Grenadier Guards|2 Mercian Regiment"],
    ["May–October 2012","12 Mechanised Brigade","King’s Royal Hussars|1 Grenadier Guards|3 Yorkshire Regiment|1 Royal Anglian Regiment"],
    ["November 2012 – April 2013","4 Mechanised Brigade","Queen’s Royal Lancers|1 Scots Guards|40 Commando|1 Mercian Regiment|1 Duke of Lancaster’s Regiment"],
    ["May–October 2013","1 Mechanised Brigade","2 Royal Tank Regiment|2 Duke of Lancaster’s Regiment|1 Royal Regiment of Fusiliers"],
    ["November 2013 – June 2014","7 Armoured Brigade","1 Coldstream Guards|2 Royal Anglian Regiment|3 Mercian Regiment|4 Royal Regiment of Scotland|9th/12th Royal Lancers|Royal Scots Dragoon Guards"],
    ["June–December 2014","20 Armoured Brigade elements and 102 Logistic Brigade HQ","1 Princess of Wales’s Royal Regiment|2 Rifles|5 Rifles|7 Rifles|1st The Queen’s Dragoon Guards|Queen’s Royal Hussars|26 Regiment Royal Artillery"]
  ];
  const phases="0 I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX".split(" ");
  const names={
    "4-3 Parachute Regiment":["A Company","B Company and 6 (Guards) Platoon","C Company and Ranger Platoon","Support Company"],
    "9-45 Commando":["Victor Company","Whiskey Company","X-Ray Company","Yankee Company","Zulu Company"],
    "16-1 Royal Anglian Regiment":["A (Norfolk) Company","B (Suffolk) Company","C (Essex) Company"]
  };
  function unit(title,i){
    const kind=/Commando$/.test(title)?"commando":/Parachute/.test(title)?"airborne":
      /Artillery/.test(title)?"art":/Engineer/.test(title)?"pioneer":/Logistic/.test(title)?"train":
      /Lancers|Light Dragoons|Queen’s Dragoon|Cavalry/.test(title)?"recon":/Hussars|Tank|Scots Dragoon/.test(title)?"armor":"inf";
    const short=title.match(/^\d+/)?.[0]||title.replace(/[a-z’ ]/g,"");
    const roster=names[i+"-"+title];
    if(kind==="commando")title+=", Royal Marines";
    if(["inf","airborne"].includes(kind))title=title.replace(/^([1-7]) /,(_,n)=>n+([,"st","nd","rd"][n]||"th")+" Battalion, ");
    return {level:"bn",kind,title,short,names:roster,note:roster?"Companies identified in the rotation record":"Contributing unit"};
  }
  window.UKHerrick=y=>{
    if(y<2004||y>2014)return [];
    const groups=[];
    rotations.forEach(([dates,hq,list],i)=>{
      if(!dates.includes(String(y)))return;
      const title="Herrick"+(i?" "+phases[i]:"")+(hq?" · "+hq:" · Kabul");
      groups.push({title,station:dates,level:hq?"brigade":"list",short:hq.split(" ")[0],
        kind:/Air/.test(hq)?"airborne":/Armoured/.test(hq)?"armor":/Commando/.test(hq)?"commando":"inf",
        units:list.split("|").map(name=>unit(name,i))});
    });
    return [{id:"herrick",kind:"campaign",title:"Operation Herrick",station:y<2006?"Kabul, Afghanistan":"Afghanistan",date:String(y),
      level:"list",number:"H",groups,notes:[
        "Each rotation lists selected British units that contributed troops. Some sent a single detachment. Rotations spanning two years appear in both directories.",
        "The company diagrams describe the parent units. A battle group could combine detachments from several regiments and use different equipment in theatre."
      ],sources:[
        ["Ministry of Defence · UK forces in Afghanistan","https://www.gov.uk/guidance/uk-forces-operations-in-afghanistan"],
        ["Operation Herrick · rotation dates and contributing units","https://en.wikipedia.org/wiki/Operation_Herrick_order_of_battle"]
      ]}];
  };
})();
