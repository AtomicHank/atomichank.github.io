"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current)return;
  const {current:d,nav,path,esc,symbol,marker,card,artillery,get,art}=index;
  const ordinal=n=>n+(n>=11&&n<=13?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const details=u=>[u.station,u.note].filter(Boolean).join(" · ");
  const label=kind=>artillery(kind)?"Battery":({
    inf:"Rifle Company",cav:"Squadron",pioneer:"Engineer Company",train:"Transport Company",signal:"Telegraph Company"
  })[kind];
  function companies(u,bn=1){
    const count=u.companies??(u.kind==="inf"?4:3);
    return Array.from({length:count},(_,i)=>{
      const n=(bn-1)*(u.stride??count)+i+1;
      return card(u.kind,n,ordinal(n)+" "+label(u.kind),u.guns);
    });
  }
  function structure(u){
    if(index.model){
      const result=index.model(u,companies,ordinal);
      if(result)return result;
    }
    const battalions=[],attached=[];
    if(u.level==="reg"){
      attached.push(card("hq","HQ","Regimental Headquarters"));
      if(u.kind==="cav"||u.bns===0){
        attached.push(...companies(u));
      }else{
        const count=u.bns??(u.kind==="inf"?3:2);
        for(let n=1;n<=count;n++){
          battalions.push({left:n,name:ordinal(n)+" Battalion",
            children:[card("hq","HQ","Battalion Headquarters"),...companies(u,n)]});
        }
        if(u.kind==="inf"&&u.mg!==false)attached.push(card("mg","MG","Machine Gun Detachment"));
      }
    }else if(u.level==="bn"){
      attached.push(card("hq","HQ","Battalion Headquarters"),...companies(u,u.part??1));
    }else if(u.level==="co"){
      attached.push(card(u.kind,u.short,u.title,u.guns));
    }
    return {battalions,attached};
  }
  function unitMark(u,level,left,right,naval=false){
    if(!u.origin)return marker(u.kind,level,left,right,naval);
    return marker(u.kind,level,left,right,naval,false,undefined,u.origin);
  }
  function unit(u,id,above,{header,chart,tiles}){
    const {battalions,attached}=structure(u);
    const icon=unitMark(u,u.level,u.short,u.parent||above);
    let html=header(icon,u.title,details(u),2,true);
      if(u.detailLabel&&get(u.link))html+='<nav class="links">'+nav(path(get(u.link)),u.detailLabel)+'</nav>';
    if(battalions.length){
      html+='<div class="columns">';
      for(const b of battalions){
        const stamp=unitMark(b.kind?{...u,kind:b.kind}:u,"bn",b.left,u.short);
        const station=u.battalionStations?.[b.left-1];
        const label=header(stamp,b.name,[u.title,station].filter(Boolean).join(" · "),3,false);
        const parent={left:b.left,name:b.name+" · "+u.title};
        html+=`<article class="column">${label}${b.children.map(c=>chart(c,parent)).join("")}</article>`;
      }
      html+="</div>";
    }
    const heading=battalions.length?"<h3>Regimental troops</h3>":"";
    return `<section class="unit" id="${id}">${html}<div class="attached">${heading}`+
      tiles(attached,{left:u.short,name:u.title})+"</div></section>";
  }
  function listed(u,id){
    const target=get(u.link);
    const title=target?nav(path(target),u.title):esc(u.title)+(u.source?` · ${nav(u.source,index.serviceProfiles?"Source ↗":"JACAR ↗")}`:"");
    const detail=details(u);
    const serviceProfiles=index.postwar||index.serviceProfiles;
    const aircraft=serviceProfiles?u.profile:/Balloon/.test(u.title)?"balloon":/Airship/.test(u.title)?"airship":index.year>=1937?"fighter":"air";
    const profile=(serviceProfiles?!!aircraft:u.kind==="air"&&!u.title.includes("depot"))?
      `<svg class="aircraft" aria-hidden="true" viewBox="0 0 160 62">${art(aircraft,0,0,160,62)}</svg>`:"";
    let badge;
    if(u.level==="ship"){
      badge=`<svg class="ship" viewBox="0 0 320 100" aria-hidden="true">${art(u.kind,0,0,320)}</svg>`;
    }else if(target){
      badge=symbol(target);
    }else{
      const level=/Division\b/.test(u.title)?"division":/Brigade\b/.test(u.title)?"brigade":/Regiment\b/.test(u.title)?"reg":/Battalion\b/.test(u.title)?"bn":/Company\b/.test(u.title)?"co":"list";
      badge=unitMark(u,level,u.short,"",d.kind==="navy"||d.kind==="navalStation");
    }
    return `<article class="listed" id="${id}">${badge}<div><h3>${title}</h3>${detail?`<p>${esc(detail)}</p>`:""}${profile}</div></article>`;
  }
  function group(g,i,tools){
    const links=[],expanded=[],items=[],separate=[];
    const above=g.level&&g.level!=="list"?g.short:d.number;
    g.units.forEach((u,j)=>{
      const id=`g${i}-u${j}`;
      if(u.level==="list"||u.level==="ship"){
        items.push(listed(u,id));
      }else if(u.level==="co"){
        separate.push(tools.chart(structure(u).attached[0],{name:g.title,left:u.parent||above},id,details(u)));
      }else{
        if(g.units.length>1)links.push(nav("#"+id,u.title));
        expanded.push(unit(u,id,above,tools));
      }
    });
    const stamp=g.level&&g.level!=="list"?marker(g.kind,g.level,g.short,g.short===d.number?"":d.number):"";
    const html=`<div class="brigade" id="g${i}">${stamp}<div><h2>${esc(g.title)}</h2>`+
      (g.station?`<p>${esc(g.station)}</p>`:"")+
      (links.length?`<nav class="links" aria-label="${esc(g.title)}">${links.join("")}</nav>`:"")+"</div></div>"+
      expanded.join("")+
      (separate.length?`<div class="tiles independent">${separate.join("")}</div>`:"")+
      (items.length?`<div class="formation-grid listed-units">${items.join("")}</div>`:"");
    if((index.compact||index.postwar&&["sea-air","air-support","peace"].includes(d.id))&&d.groups.length>1){
      return `<section class="service-group">${html}</section>`;
    }
    return html;
  }
  Object.assign(index,{group,structure});
})();
