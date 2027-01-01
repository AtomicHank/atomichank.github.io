"use strict";
(() => {
  const vol=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const previous=n=>DEHome44.find(d=>d.id===n+"zbv");
  const carry=(n,note,detail={})=>{
    const d=previous(n);
    return {...d,date:"January 1945",rosterDate:d.date,note,...detail};
  };
  const districts=[
    carry(406,"The headquarters returned to the front in February. Tessin gives 13 March as the date of dissolution. The guard companies belong to the earlier district mobilization.",
      {date:"February 1945",higher:"Lower Rhine · Wehrkreis VI",source3:vol(10,113),rosterDate:"September 1944",guard:[["B",5],[254,3]],extra:[
        "Guard Training Battalion I/6","Guard Training Battalion II/6","Guard Training Battalion III/6","3rd Company, Recruit Battalion 406"]}),
    carry(417,"The Vienna command controlled the guard and transport security battalions in the January return.",
      {date:"5 January 1945",rosterDate:null,extra:[...previous(417).extra.slice(0,4),"Transport Security Regiment Vienna HQ",
        "Transport Security Battalion 370","Transport Security Battalion 569","Transport Security Battalion 707"]}),
    carry(438,"The chart preserves the last numbered guard return for the district. The January company strengths are unknown."),
    carry(539,"Regiment 49 went to the 48th Infantry Division in Slovakia. Regiment 72 served with the 168th Infantry Division in Silesia. The district artillery battalion had two batteries.",
      {batteryExtras:{"Light Artillery Battalion 539":2}}),
    carry(540,"The last district return identifies Regiment 182 and one independent guard battalion. Later assignments remain uncertain.")
  ];
  function command(id,short,title,german,date,higher,page,rows,extra,note,detail={}){
    return {id,n:0,short,title,german,date:date+" 1945",higher,type:"training",source:vol(14,page),
      reg:rows.map(r=>r[0]),children:rows.map(r=>r.slice(1)),extra,note,...detail};
  }
  // The emergency commands had no standard divisional support establishment.
  const alert=(a,v)=>[...Array.from({length:a},(_,i)=>"A"+(i+1)),...Array.from({length:v},(_,i)=>"V"+(i+1))];
  const emergency=[
    command("baerwalde","Bä","Division Bärwalde","Division Bärwalde","8 February","Corps Tettau · 11th Army · Pomerania",40,[
      ["Regiment Kopp",...alert(4,3)],["Regiment Wolff",...alert(2,2)],["Regiment Boehmer",...alert(2,2)],["Regiment Freund",...alert(2,0)],
      ["Regiment Jaeckel",...alert(1,2)],["Regiment Klotzsche",...alert(2,0)],["Blocking Group Fierbandt",...alert(3,0)],["Blocking Group Hellermann",...alert(2,0)]],
      [],"The commander of Artillery School I at Groß Born organized the defense. A identifies alarm battalions and V identifies Volkssturm battalions. The numbers distinguish the battalions in this chart.",{emergency:true}),
    command("deneke","De","Division Deneke","Division Deneke","23 January","Wehrkreis XI · Pomerania",64,[],[],
      "The Hanover district supplied the emergency units sent to Army Group Vistula. The source identifies the staff and command assignments without a complete regimental return.",{staffOnly:true}),
    command("raegener","Ra","Division Raegener","Division Raegener","February","V SS Corps · 9th Army · Oder",217,
      [["Grenadier Regiment Becker","I","II"]],["Grenadier Regiment Petersdorf HQ","Antitank Company Raegener","Füsilier Company Raegener",
        "Pioneer Company Raegener","Field Replacement Battalion Raegener","Supply Regiment Raegener"],
      "Survivors of Divisions 433 and 463 joined alarm units and Volkssturm on 4 February. The later field post entries identify two battalions under Becker and only a staff under Petersdorf.",{alias:"Division Rägener Regiment Fischer"}),
    command("bayern","By","Training Division Bayern","Ausbildungs-Division Bayern","April","1st Army · Franconia",40,
      [["Grenadier Training Regiment 407","I","II"],["Grenadier Training Regiment 467","I","II","III"]],
      ["Artillery Battalion 407","Rocket Launcher Battalion 407","Artillery Battery 467"],
      "Wehrkreis VII combined its remaining training units under the two former divisional numbers. The 212th absorbed the formation.",{related:["212vg"]}),
    command("nr805","805","Division No. 805","Division Nr. 805","22 March","XVIII SS Corps · 19th Army · Upper Rhine",41,
      [["Volunteer Cadre Regiment 3","Training","Replacement","Convalescent"],["Upper Rhine Regiment 5","XI","XII","XX"],
       ["Artillery Regiment 1089",1314,1523,993,"IV/658"]],
      ["Grenadier Regiment 1212 HQ","Mountain Gun Battery 1085","Mountain Gun Battery 1089","Pioneer Battalion 1089 HQ","Pioneer Company 6/V","Signal Company 805"],
      "The Breisach staff became Division 805 in January. The three battalions of Upper Rhine Regiment 5 came from the Baden Volkssturm. The staff formed the new 352nd Volksgrenadier Division on 14 April.",
      {n:805,source:vol(13,17),source2:vol(14,41),source3:vol(1,141),related:["352re"],alias:"Breisach"}),
    command("nr905","905","Division No. 905","Division Nr. 905","February","LXXXIX Corps · 1st Army · Saarpfalz",263,[],
      ["Light SS Antitank Company 95","Light Artillery Battalion 905","Pioneer Company 905"],
      "The former Division von Witzleben served as a headquarters with attached troops. The staff was lost in the Palatinate in March.",
      {n:905,source:vol(13,120),source2:vol(14,263),alias:"Division von Witzleben"})
  ];
  window.DEHome45=[...districts,...emergency];
})();
