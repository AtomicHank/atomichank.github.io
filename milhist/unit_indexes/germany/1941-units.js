"use strict";
(() => {
  const {diagram,icon} = window.DE41Art;
  const {models} = window.DE41Models;
  const ordinal = n => n + (n%100>=11 && n%100<=13 ? "th" : ["th","st","nd","rd"][n%10] || "th");
  const romans = ["I","II","III"];
  const roster = document.getElementById("roster");
  const three = cb => romans.map((roman,i) => cb(i+1,roman)).join("");

  function diagramFor(parent,ref) {
    return (key,title,no,kind,grade="company") => {
      const svg = diagram({title,parent,no,ref,kind,key,grade});
      return `<article class="chart" data-model="${key}">
        <button type="button" aria-expanded="false">${svg}<span>${title}</span></button>
        <p hidden>${models[key].note}</p>
      </article>`;
    };
  }
  function section(id,title,subtitle,content,mark="") {
    return `<section id="${id}" class="unit">
      <div class="heading">${mark}<div><h2>${title}</h2><p>${subtitle}</p></div>
        <a href="#division" aria-label="Back to division">↑</a></div>${content}</section>`;
  }
  function column(title,subtitle,kind,left,right,content,bars=2) {
    return `<section class="column">
      <div class="heading">${icon(title,kind,left,right,bars)}
        <div><h3>${title}</h3><p>${subtitle}</p></div></div>${content}</section>`;
  }
  function row(title,content) {
    return `<section class="attached"><h3>${title}</h3><div class="tiles">${content}</div></section>`;
  }
  if (!roster) return;
  window.DEUnits={ordinal,three,section,row,column,diagramFor};
  function show(button,open) {
    button.setAttribute("aria-expanded",open);
    button.closest(".chart").classList.toggle("open",open);
    button.nextElementSibling.hidden=!open;
  }
  roster.addEventListener("click",event=>{
    const button=event.target.closest(".chart button");
    if (!button) return;
    const current=roster.querySelector(".open button");
    if (current) show(current,false);
    if (button!==current) show(button,true);
    button.scrollIntoView({block:button===current?"center":"start"});
  });
  document.addEventListener("keydown",event=>{
    if (event.key!=="Escape") return;
    const button=roster.querySelector(".open button");
    if (button) {
      show(button,false);
      button.focus();
      button.scrollIntoView({block:"center"});
    }
  });
})();
