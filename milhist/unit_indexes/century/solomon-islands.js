"use strict";
(()=>{
  const {R,G}=window.Century;
  const league=["League of Nations · Armaments Year-Book 1937, p. 202","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=212"];
  const scouts=["Australian National University · Solomon Islanders in World War II","https://press-files.anu.edu.au/downloads/press/n4039/html/ch02.xhtml?page=7&referer=4039"];
  const sidf=["University of Hawaiʻi Press · local defence and scouts","https://manifold.uhpress.hawaii.edu/read/war-at-the-margins/section/778df0d8-ef41-41b0-8121-a68b34c46848"];
  const us=["US Army · Guadalcanal, landing force organisation","https://history.army.mil/portals/143/Images/Publications/catalog/5-3.pdf#page=72"];
  const pol=["Library of Congress · Solomon Islands police establishment","https://www.marines.mil/portals/1/Publications/Oceania%20Study_2.pdf?ver=2012-10-11-163252-860#page=92"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const field=["Solomon Star · field and surveillance forces","https://www.solomonstarnews.com/policing-a-clash-of-cultures/"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("protectorate",1937,"AC","Protectorate armed constabulary","police","list","British Solomon Islands",
    "The League of Nations recorded one armed constabulary for the protectorate. Its rifle-equipped members provided a pool of trained men for wartime service.",[league,scouts],[
      G("Authorised personnel",[roll("police","AC","Protectorate armed constabulary",[["Authorised personnel",126,"rifle",1]],"126 personnel.")],"police")
    ]);
  R("world-war-ii",1942,"DF","British Solomon Islands Defence Force","recon","list","Guadalcanal and Malaita",
    "Former constables served with coastwatchers and guided Allied patrols. District officers enlisted local scouts while labourers carried supplies after the landings. Jacob Vouza returned from police retirement to serve.",[scouts,sidf],[
      G("Local personnel",["recon|list|S|Island scouts",
        "signal|list|C|Coastwatching posts",
        "train|list|LC|Labour Corps"],"recon")
    ]);
  R("world-war-ii",1942,"1","Guadalcanal group · 1st Marine Division","marine","list","Guadalcanal",
    "Major General Alexander Vandegrift directed the force on Guadalcanal. The landing order allocated about 3,300 men to Group A, 4,500 to Group B and 3,500 to the support group.",[us],[
      G("Guadalcanal group",["marine|reg|5|Combat Group A · 5th Marines|Combat Team 2 detached|2|3",
        "marine|reg|1|Combat Group B · 1st Marines",
        "support|list|S|Support group"],"marine")
    ],"7 August 1942","usww2");
  R("world-war-ii",1942,"NG","Northern group · Tulagi and Gavutu","marine","list","Florida, Tulagi and Gavutu",
    "Brigadier General William Rupertus commanded three landing groups. Their planned strengths were 1,300 at Florida, 2,200 at Tulagi and 400 at Gavutu.",[us],[
      G("Florida",["marine|bn|1|1st Battalion, 2nd Marines"],"marine"),
      G("Tulagi",["marine|bn|R|1st Raider Battalion",
        "marine|bn|2|Combat Team 2 · 5th Marines",
        "aa|list|3|3rd Defense Battalion detachment"],"marine"),
      G("Gavutu",["airborne|bn|1|1st Parachute Battalion"],"airborne")
    ],"7 August 1942","usww2");
  R("postwar",1980,"P","Royal Solomon Islands Police Force","police","list","Solomon Islands",
    "The post-independence service counted 423 personnel across the islands. The return distinguishes senior officers, inspectors and other ranks.",[pol],[
      G("Police establishment",[roll("police","P","National force",[["Senior officers",16,"officer"],["Inspectors",19,"officer"],["Other ranks",388,"crew",4]],"One figure per four other ranks.")],"police")
    ]);
  R("regional",1991,"PP","Police patrol boats","police","list","Solomon Islands",
    "The police took delivery of Lata in 1988 and Auki in 1991. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Police maritime patrols",[boat("1","Lata · July 1988"),
        boat("2","Auki · November 1991")],"police")
    ]);
  R("regional",1998,"NS","National Reconnaissance and Surveillance Force","police","list","Solomon Islands",
    "The government transferred Field Force personnel to cover the border during the Bougainville crisis. Their responsibilities also included remote area policing and offshore surveillance.",[field],[
      G("Police field service",["police|list|FF|Police Field Force · personnel source",
        "recon|list|NS|National Reconnaissance and Surveillance Force"],"police")
    ],"1990s");

  const constabularyHistory=["Solomon Islands Historical Encyclopaedia · Police Force","https://www.solomonencyclopaedia-net.paulturnbull.org/biogs/E000293b.htm"];
  R("protectorate",1911,"T","Tanna reinforcement","police","list","British Solomon Islands Protectorate",
    "The protectorate received a four-year detachment from Tanna in the New Hebrides. The count covers only the incoming personnel.",[constabularyHistory],[
      G("Armed Constabulary",[roll("police","T","Tanna detachment",[["Reinforcement",21,"rifle"]],"21 police posted from Tanna.")],"police")
    ]);
  R("protectorate",1922,"AC","Armed Constabulary · district posts","police","list","Tulagi",
    "The command trained recruits at headquarters and sent non-commissioned officers to Fiji for instruction. The posts below shared the colony-wide establishment.",
    [constabularyHistory,["League of Nations · Armaments Year-Book 1924, pp. 198–199","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=202"]],[
      G("Protectorate strength",[roll("police","AC","Armed Constabulary",[["Officers",3,"officer"],["Other ranks",150,"rifle"]],"153 personnel.")],"police"),
      G("Detachments",["Auki","Kira Kira","Shortland Island","Aola","Gizo","Ysabel"].map(name=>"police|list|D|"+name),"police")
    ]);
  for(const [year,officers,others] of [[1950,3,210],[1954,8,200]]){
    R("postwar",year,"P",year===1950?"Armed Constabulary · postwar establishment":"Solomon Islands Police Force · new establishment","police","list","Honiara and district stations",
      year===1950?"Headquarters and the training depot operated separately. District stations included Auki, Malu’u, Kirakira, Gizo and Tataba.":"The Police Force replaced the Armed Constabulary under the November 1954 regulation.",
      [constabularyHistory],[G("Approved posts",[roll("police","P","Protectorate establishment",[["Commissioned officers",officers,"officer"],["Sub-officers and constables",others,"crew"]],(officers+others)+" posts across the protectorate.")],"police")
      ],"December "+year);
  }

  R("world-war-ii",1943,"43","43rd Infantry Division · drive on Munda","inf","division","New Georgia",
    "The 169th and 172nd Infantry fought on separate approaches to Munda. The 3rd Battalion of the 103rd also entered the fighting. Its antitank platoon brought a 37 mm gun forward against pillboxes. The battalion diagrams illustrate the infantry establishment.",
    [["US Army · CARTWHEEL, the advance on Munda","https://www.ibiblio.org/hyperwar/USA/USA-P-Rabaul/USA-P-Rabaul-7.html"]],[
      G("43rd Division · selected elements",["inf|reg|169|169th Infantry","inf|reg|172|172nd Infantry","inf|bn|3|3rd Battalion, 103rd Infantry|Antitank platoon employed a 37 mm gun."])
    ],"July 1943","usww2");
})();
