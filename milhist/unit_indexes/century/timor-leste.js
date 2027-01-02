"use strict";
(()=>{
  const {R,G}=window.Century;
  const macau=["Macau and Timor · Portuguese reinforcements","https://www.icm.gov.mo/rc/viewer/pdfViewerParts/40018/3760#page=5"];
  const m=["Nação e Defesa · forces sent to Timor, 1912","https://www.idn.gov.pt/pt/publicacoes/nacao/Documents/NeD031/NeD31.pdf#page=84"];
  const awm=["Australian War Memorial · the battles on Timor","https://www.awm.gov.au/articles/blog/1942-timor"];
  const garr=["Portuguese withdrawal · military disposition in Timor, 1974","https://www.defesa.gov.pt/pt/defesa/organizacao/comissoes/cphm/rphm/edicoes/ano5/9_2025/Documents/159-182.pdf#page=7"];
  const garr2=["Political Continuity and Conflict in East Timor · garrison","https://api.pageplace.de/preview/DT0400.9781000381016_A40678647/preview-9781000381016_A40678647.pdf#page=24"];
  const sector=["Occupation and Resistance · military sectors","https://hkr.diva-portal.org/smash/get/diva2%3A1343692/FULLTEXT01.pdf#page=215"];
  const fal=["FALINTIL · reserve and local defence","https://hmcwordpress.humanities.mcmaster.ca/Truthcommissions/wp-content/uploads/2019/01/TimorLeste.CAVR_.Report-FULL.pdf#page=455"];
  const dili=["Australian War Memorial · 2nd Battalion, Royal Australian Regiment","https://www.awm.gov.au/collection/U61336"];
  const third=["Australian War Memorial · 3rd Battalion, Royal Australian Regiment","https://www.awm.gov.au/collection/U61337"];
  const un=["United Nations · UNTAET transition update","https://peacekeeping.un.org/mission/past/etimor/untaetPU/ETupdateFE.pdf#page=12"];

  R("portuguese",1912,"8","Manufahi · reinforcements from Macau","inf","list","Dili",
    "Portugal brought troops and the gunboat Pátria from Macau during the suppression of the rebellion. The published account lists the 75 men and the Mozambique company separately.",[m,macau],[
      G("Expedition",["inf|co|8|8th Indigenous Company · Mozambique",{kind:"inf",level:"co",short:"M",title:"Macau contingent",roll:[["Reinforcements",75,"rifle"]],note:"The arrival report gives 75 men."},"navy|list|P|Gunboat Pátria"])
    ],"February 1912","pt");
  R("world-war-ii",1942,"2/2","Sparrow Force · Dili airfield","inf","co","Dili and the surrounding hills",
    "No. 2 Section defended the airfield while other sections occupied the hills. The full company diagram gives context for the separate count of the men on the airfield.",[awm],[
      G("2/2 Independent Company",["inf|co|2/2|Independent company · outline",{kind:"inf",level:"co",short:"2",title:"No. 2 Section · airfield",roll:[["Lieutenant McKenzie",1,"officer"],["Other ranks",18,"rifle"]],note:"These 19 men are part of the company above."}])
    ],"February 1942","australia");
  R("garrison",1974,"T","Territorial command · Timor","command","list","Dili, Baucau, Maubisse and Bobonaro",
    "Six locally raised rifle companies and two cavalry squadrons served across the territory. The table also lists metropolitan units and a second line of 52 companies.",[garr,garr2],[
      G("Caçadores",["Ermera","Oecusse","Baucau","Laclubar","Lospalos","Dili"].map((p,i)=>"inf|co|"+(10+i)+"|Companhia de Caçadores "+(10+i)+"|"+p)),
      G("Cavalry",["recon|co|5|5th Squadron|Bobonaro","recon|co|6|6th Squadron|Atabai"],"recon"),
      G("Metropolitan units",["inf|co|O|Rifle company · Ossu","art|co|M|Artillery company · Maubisse","police|co|P|Military police company · Dili"]),
      G("Headquarters and support",["train|co|Q|Quartermaster company","pioneer|list|E|Engineer detachment · Taibesse","support|list|S|Materiel detachment · Balide","inf|list|52|Second line · 52 companies"],"support")
    ],"1974 disposition","pt");
  R("resistance",1976,"F","FALINTIL · sector and zone forces","inf","list","Six resistance sectors",
    "FRETILIN divided the territory into six sectors. The diagrams illustrate the two kinds of company. The reserve at Fada Bloko drew experienced fighters, many with prior Portuguese service.",[sector,fal],[
      G("Command and local forces",["hq|list|S|Sector commands","inf|co|S|Sector company · representative","inf|co|Z|Zone company · representative","inf|list|L|Força Auto Defesa · settlement defence"]),
      G("Mobile reserve",[{kind:"inf",level:"co",short:"R",title:"Fada Bloko reserve",roll:[["Approximate strength",100,"rifle"]],note:"About one hundred fighters."}])
    ]);
  R("transition",1999,"3","INTERFET · Australian battalions","inf","brigade","Dili and the western border",
    "The 2nd Battalion arrived at Dili on 20 September. Its rifle companies moved to Balibo on 1 October. These two battalions represent the Australian component of a multinational force.",[dili,third],[
      G("Royal Australian Regiment",["inf|bn|2|2nd Battalion · 2 RAR","inf|bn|3|3rd Battalion · 3 RAR"])
    ],"September–October 1999","australia");
  R("transition",2000,"UN","UNTAET · western and central sectors","command","list","Suai and Dili",
    "The UN took over responsibility from INTERFET in stages. These two sector returns identify the troop contributors. The company charts show illustrative internal arrangements.",[un],[
      G("Sector West · Suai",["inf|bn|AU|Australian battalion","inf|bn|NZ|New Zealand battalion"]),
      G("Sector Central · Dili",["inf|bn|PT|Portuguese battalion","inf|co|KE|Reinforced Kenyan infantry company"])
    ],"February 2000","un");

  R("world-war-ii",1941,"2/2","Sparrow Force · Allied landing","inf","list","Dili",
    "Australian and Netherlands East Indies troops landed near Dili on 17 December. The balance of the independent company arrived by 22 December. Most of Sparrow Force remained around Koepang in Dutch Timor.",[awm],[
      G("Portuguese Timor landing",["inf|co|2/2|2/2nd Independent Company · Australian Imperial Force","inf|list|NEI|Netherlands East Indies troops"])
    ],"17–22 December 1941","australia");

  const roll=(short,title,rows,note,companyRoll=false)=>({kind:"inf",level:"co",short,title,roll:rows,note,companyRoll});
  R("portuguese",1913,"G","Timor garrison · permanent infantry companies","inf","list","Portuguese Timor",
    "Decree 179 replaced rotating detachments with two permanent companies. Each establishment combined a captain, three subalterns, seven sergeants, twelve corporals, 190 privates and five bugler posts including the apprentice. The 436 places are the statutory total for both companies.",
    [["Diário do Governo · 22 October 1913, decree 179, p. 3935","https://files.diariodarepublica.pt/gratuitos/1s/1913/10/24700.pdf#page=7"]],[
      G("Permanent garrison",[1,2].map(n=>roll(String(n),"Infantry company · "+n+" of 2",[
        ["Commissioned officers",4,"officer"],["Sergeants",7,"rifle"],["Corporals",12,"rifle"],["Privates",190,"rifle",2],["Bugler posts",5,"rifle"]
      ],"218 posts per company. The numbers distinguish the two establishments.",true)))
    ],"22 October 1913","pt");
  R("garrison",1959,"G","Timor garrison · regulars and second line","inf","list","Portuguese Timor",
    "The 1959 estimate gives 730 regular personnel. It identifies the Timorese second line separately and gives no reserve strength in this return.",
    [["Ernest Chamberlain · Faltering Steps, Portuguese forces in 1959","https://www.scribd.com/document/39308110/Faltering-Steps-Independence-Movements-in-East-Timor-1940s-to-the-early-1970s"]],[
      G("Regular troops",[roll("R","Regular garrison",[["Portuguese officers",30,"officer"],["Portuguese NCOs",50,"rifle"],["Timorese regulars",650,"rifle",5]],"Reported total of 730.")]),
      G("Reserve",["inf|list|SL|Segunda Linha · Timorese reserve"])
    ],"1959","pt");
  const cavr=page=>["CAVR · Chega!, Resistance Structure and Strategy, p. "+page,"https://www.etan.org/etanpdf/2006/CAVR/05-Resistance-Structure-and-Strategy.pdf#page="+page];
  R("resistance",1980,"K","FALINTIL · Kablaki column","inf","list","Mount Kablaki",
    "Xanana Gusmão recalled taking a company west to locate other resistance groups in the mountains. The estimate covers that expedition alone.",[cavr(27)],[
      G("Mobile force",[roll("K","Company under Xanana Gusmão",[["Estimated personnel",60,"rifle"]],"About 60 people.",true)])
    ],"May 1980");
  R("resistance",1981,"F","FALINTIL · mobile companies","inf","list","Resistance regions",
    "The March reorganisation placed four mobile companies under Xanana Gusmão and Reinaldo Correia (Kilik Wae Gae). They operated without fixed bases. The numbers below distinguish the four companies and the internal layouts are illustrative.",[cavr(28)],[
      G("General staff",["command|list|HQ|Xanana Gusmão and Kilik Wae Gae"],"command"),
      G("Regional forces",[1,2,3,4].map(n=>"inf|co|"+n+"|Mobile company · "+n+" of 4"))
    ],"March 1981");
  R("resistance",1991,"F","FALINTIL · strength after Santa Cruz","inf","list","Timor-Leste",
    "The commission compared two successive counts surrounding the massacre of 12 November. FALINTIL gained 102 guerrillas and 30 rifles between the returns. The cards describe the same force at different times.",[cavr(39)],[
      G("Reported strength",[
        roll("A","Before Santa Cruz · 100 rifles",[["Guerrillas",143,"rifle"]],"143 guerrillas with 100 rifles."),
        roll("B","After Santa Cruz · 130 rifles",[["Guerrillas",245,"rifle",5]],"245 guerrillas with 130 rifles.")
      ])
    ],"November 1991");
})();
