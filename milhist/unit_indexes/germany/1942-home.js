"use strict";
// The 1942 histories give the status of the territorial headquarters. Use a
// dated assignment list separately, never interpolating guard company counts.
(() => {
  const base="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const changes={401:"25 September",402:"25 September",404:"25 September",
    407:"1 October",408:"1 October",409:"1 October",432:"1 October"};
  const stations={401:"Königsberg · Wehrkreis I",407:"Augsburg · Wehrkreis VII",
    428:"Graudenz · Wehrkreis XX",429:"Posen · Wehrkreis XXI"};
  window.DEHome42=DEHome.filter(u=>u.n!==526).map(u=>{
    const {id,n,type,title,german}=u;
    const d={id,n,type,title,german,reg:[],higher:stations[n]||u.higher,date:"1942",
      source:base+"DivisionsnzbV/"+n+"zbV-R.htm"};
    if(n===405) return {...d,date:"1 May 1942",guardRegiments:[51,55],guard:[],
      extra:["Landesschützen Replacement Battalion 5"],related:["nr405"],
      note:"The May list identifies two regimental staffs. The staff histories give different dates for the change to replacement duties. The November entry shows the reorganized command."};
    if(n===407) return {...d,date:"1 July 1942",commander:"Walter Hartmann",guardRegiments:[71],
      guard:[501,506,507,510,512,513,518].map(b=>[b,0]),
      extra:["Landesschützen Replacement Battalion 71"],related:["nr407"],
      note:"The July list identifies seven guard battalions and a replacement battalion. The staff became Division No. 407 on 1 October."};
    if(changes[n]){
      d.note="The staff became Division No. "+n+" on "+changes[n]+" 1942.";
      d.related=["nr"+n];
      d.source3=base+"DivisionNr/DivisionNr"+n+"-R.htm";
    }
    if(n===413) d.note="The Nuremberg headquarters disbanded on 10 June 1942.";
    if(n===431) d.note="The headquarters at Łódź continued until March 1943.";
    d.source2=u.source;
    d.guard=u.guard;
    d.guardRegiments=u.guardRegiments;
    d.rosterDate="22 June 1941";
    d.note=[d.note,"The subordinate units and company counts come from the 22 June 1941 district tables. Their continued assignment in 1942 is unconfirmed."].filter(Boolean).join(" ");
    return d;
  });
})();
