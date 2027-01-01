"use strict";
(()=>{
  const data=[];
  function unit(row){
    if(typeof row!=="string")return row;
    const [kind,level,short,title,note,bns,companies]=row.split("|");
    return {kind,level:["brigade","division"].includes(level)?"list":level,short,title,note,bns:bns?Number(bns):undefined,companies:companies?Number(companies):undefined};
  }
  function G(title,units,kind="inf",level="list",short=""){
    return {title,units:units.map(unit),kind,level,short};
  }
  function source(item){
    if(Array.isArray(item))return item;
    if(!/^https?:/.test(item))return [item,""];
    const url=new URL(item);
    const host=url.hostname.replace(/^www\./,"");
    const path=url.pathname.split("/").filter(Boolean);
    let caption=path.at(-1)||"";
    if(/^(index|home|default)\./i.test(caption))caption=path.at(-2)||"";
    try{caption=decodeURIComponent(caption);}catch{}
    caption=caption.replace(/\.(html?|php|asp)$/i,"").replaceAll("_"," ");
    return [host+(caption?" · "+caption:""),item];
  }
  const keys=new Map();
  function R(period,year,number,title,kind,level,station,notes,refs,groups,date,affiliation){
    const token=(String(number)+"-"+title).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,70).replace(/-+$/,"");
    const key=[period,year,token].join("/");
    const n=1+(keys.get(key)||0);
    keys.set(key,n);
    const id="u-"+(token||"roster")+(n>1?"-"+n:"");
    data.push({id,period,affiliation,year:+year,number:String(number),title,kind,level,station,date:date||String(year),
      notes:Array.isArray(notes)?notes:[notes],sources:(Array.isArray(refs)?refs:[refs]).map(source),groups});
  }
  // Mixed brigades retain each constituent unit's own territorial insignia.
  const contingent=(origin,row)=>({...unit(row),origin});
  window.Century={R,G,data,contingent};
})();
