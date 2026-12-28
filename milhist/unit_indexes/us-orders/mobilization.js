// The same regiments appear in the transformation chart and border roster.
(async () => {
  "use strict";
  const guard = {
    MA:["Massachusetts",2,"2nd","Columbus, New Mexico",104,26],
    NY:["New York",69,"69th","Mission, Texas",165,42],
    OH:["Ohio",4,"4th","Fort Bliss, Texas",166,42],
    PA:["Pennsylvania",10,"10th","El Paso, Texas",110,28]
  };
  const id = key=>document.getElementById(key);
  const el = (tag,text)=>{
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const icon = src=>{
    const img = el("img");
    img.alt = "";
    img.src = src;
    return img;
  };
  const caption = (title,detail)=>{
    const span = el("span");
    span.append(el("b",title),el("small",detail));
    return span;
  };
  const source = id("sources");
  function followHash() {
    const target = id(location.hash.slice(1));
    // Buttons may be added after the browser has already resolved the fragment.
    document.querySelector(".units [aria-current]")?.removeAttribute("aria-current");
    if (target?.matches(".units button")) target.setAttribute("aria-current","location");
    if (target===source) source.open = true;
    if (target) target.scrollIntoView({block:"start"});
  }
  window.addEventListener("hashchange",followHash);
  // Canvas needs an embedded copy of flags/united-states-48.svg for downloads
  // on file://. The earlier stars come from the 1898 index on the chart page.
  const flags = {48:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMTIzNSIgaGVpZ2h0PSI2NTAiIHZpZXdCb3g9IjAgMCAzNi4xIDE5Ij48ZGVmcz48ZyBpZD0iYiI+PHVzZSB4bGluazpocmVmPSIjYSIgeD0iLjkwMiIgeT0iLjg1Ii8+PHVzZSB4bGluazpocmVmPSIjYSIgeD0iMi43MDgiIHk9Ii44NSIvPjx1c2UgeGxpbms6aHJlZj0iI2EiIHg9IjQuNTEzIiB5PSIuODUiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB4PSI2LjMxNyIgeT0iLjg1Ii8+PHVzZSB4bGluazpocmVmPSIjYSIgeD0iOC4xMjMiIHk9Ii44NSIvPjx1c2UgeGxpbms6aHJlZj0iI2EiIHg9IjkuOTI4IiB5PSIuODUiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB4PSIxMS43MzIiIHk9Ii44NSIvPjx1c2UgeGxpbms6aHJlZj0iI2EiIHg9IjEzLjUzNyIgeT0iLjg1Ii8+PC9nPjxnIGlkPSJjIj48dXNlIHhsaW5rOmhyZWY9IiNiIi8+PHVzZSB4bGluazpocmVmPSIjYiIgeT0iMS43MDUiLz48dXNlIHhsaW5rOmhyZWY9IiNiIiB5PSIzLjQxIi8+PHVzZSB4bGluazpocmVmPSIjYiIgeT0iNS4xMTUiLz48dXNlIHhsaW5rOmhyZWY9IiNiIiB5PSI2LjgyIi8+PHVzZSB4bGluazpocmVmPSIjYiIgeT0iOC41MjUiLz48L2c+PHBhdGggaWQ9ImEiIHRyYW5zZm9ybT0ic2NhbGUoLjU4NTE1KSIgZmlsbD0iI2ZmZiIgZD0iTTAtMSAuNTg4LjgwOS0uOTUyLS4zMDlILjk1MkwtLjU4OC44MDl6Ii8+PC9kZWZzPjxwYXRoIGZpbGw9IiNiZjBhMzAiIGQ9Ik0wIDBoMzYuMXYxOUgweiIvPjxwYXRoIHN0cm9rZT0iI0ZGRiIgc3Ryb2tlLXdpZHRoPSIxLjQ2MiIgZD0iTTAgMi4xOTJoMzYuMU0wIDUuMTE1aDM2LjFNMCA4LjAzOGgzNi4xTTAgMTAuOTYxaDM2LjFNMCAxMy44ODRoMzYuMU0wIDE2LjgwN2gzNi4xIi8+PHBhdGggZmlsbD0iIzAwMjA1QiIgZD0iTTAgMGgxNC40NHYxMC4yM0gweiIvPjx1c2UgeGxpbms6aHJlZj0iI2MiLz48L3N2Zz4="};
  const paths = id("paths");
  const [early,late] = await Promise.all([
    paths && window.stateMarkers(45,window.usOriginFlags),
    window.stateMarkers(48,window.usOriginFlags,flags)
  ]);
  for (const cell of document.querySelectorAll("[data-symbol]")) {
    const [year,code,key] = cell.dataset.symbol.split(" ");
    cell.prepend(icon((year==="45" ? early : late)(code,key).preview));
  }

  function showTransformation() {
    const divisions = new Map();
    const rows = document.querySelectorAll(".formation-list nav");
    for (const [title,page,image] of window.usOrders.divisions.wwi) {
      const n = parseInt(title,10);
      const link = el("a",title.split(" ")[0]+(n===93 ? "*" : ""));
      link.setAttribute("aria-label",title);
      link.title = title;
      link.href = "US%20Divisions/"+page;
      rows[n<26 ? 0 : n<76 ? 1 : 2].append(link);
      divisions.set(n,{href:link.getAttribute("href"),image:"US%20Divisions/"+image});
    }
    const picker = document.querySelector(".state-choice");
    for (const cell of paths.querySelectorAll("[data-when]"))
      cell.querySelector("span").dataset.period = cell.dataset.when;
    const path = id("state-path");
    const stop = (date,href,src,title,detail)=>{
      const a = el("a");
      a.href = href;
      a.dataset.when = date;
      const text = caption(title,detail);
      text.dataset.period = date;
      a.append(icon(src),text);
      return a;
    };
    function choose(code) {
      const [state,n,ordinal,station,r,d] = guard[code];
      const key = "inf-reg-"+n;
      const title = ordinal+" "+state;
      const annual = new URLSearchParams({era:"spanish-american-war",year:1898,state:code,
        unit:title+" Volunteer Infantry",regiment:n});
      const division = divisions.get(d);
      const divisionName = d+(d===42?"nd":"th");
      const record = "army-transformation/"+divisionName+"-division.html#unit-"+r+"-inf";
      path.replaceChildren(el("h3","State militia and National Guard"),
        stop("1898","us-orders.html?"+annual,early(code,key).preview,title,"Volunteer Infantry"),
        stop("1916","mexican-expedition.html#guard-"+code,late(code,key).preview,title+" Infantry",station),
        stop("World War I",record,division.image,divisionName+" Division",
          r+"th Infantry"+(code==="PA" ? " · Merged with the 3rd Pennsylvania" : "")));
      for (const button of picker.querySelectorAll("button"))
        button.setAttribute("aria-pressed",button.value===code);
    }
    for (const [code,[state]] of Object.entries(guard)) {
      const button = el("button",state);
      button.type = "button";
      button.value = code;
      button.setAttribute("aria-controls","state-path");
      button.prepend(icon(window.usOriginFlags[code]));
      button.onclick = ()=>{
        choose(code);
        const url = new URL(location.href);
        url.searchParams.set("state",code);
        // Some browsers restrict changing a local file's query string.
        if (url.protocol!=="file:") history.replaceState(null,"",url);
      };
      picker.append(button);
    }
    const selected = new URLSearchParams(location.search).get("state");
    choose(Object.hasOwn(guard,selected) ? selected : "MA");
    picker.hidden = false;
  }

  function showExpedition() {
    const {units,finish} = window.expedition1916({id,el,icon,caption,marker:late});
    const field = letter=>["art-co-"+letter+"-6","Battery "+letter+", 6th Field Artillery","Horse artillery",
      "The battery’s authorized armament was four 3-inch field guns.",["6th Field Artillery in WWI →","US%20Divisions/1ID_WWI.html#6-fa"]];
    units("west","US",[
      ["cav-reg-7","7th U.S. Cavalry","2nd Provisional Cavalry Brigade"],
      ["cav-reg-10","10th U.S. Cavalry","2nd Provisional Cavalry Brigade","Troops L and M missed the western march. Troop M crossed separately on 16 March."],
      field("B")
    ]);
    units("east","US",[
      ["cav-reg-11","11th U.S. Cavalry","1st Provisional Cavalry Brigade"],
      ["cav-reg-13","13th U.S. Cavalry","Columbus garrison","The regiment took part in the defense of Columbus before joining the pursuit."],
      field("C")
    ]);
    units("infantry","US",[
      ["inf-reg-6","6th U.S. Infantry","1st Provisional Infantry Brigade","",
        ["6th Infantry in WWI →","US%20Divisions/5ID_WWI.html#6-inf"]],
      ["inf-reg-16","16th U.S. Infantry","1st Provisional Infantry Brigade","The regiment joined the 1st Division in 1917.",
        ["16th Infantry in WWI →","US%20Divisions/1ID_WWI.html#16-inf"],"us-16"],
      ...["E","H"].map(letter=>["eng-co-"+letter+"-2","Company "+letter+", 2nd Battalion of Engineers","Road construction and repair"])
    ]);
    units("mountain","US",["A","B","C"].map(letter=>["art-co-"+letter+"-4","Battery "+letter+", 4th Field Artillery",
      "Pack artillery","The battery’s authorized armament was four 2.95-inch mountain guns. Mules carried the guns in sections."]));
    units("support","US",[
      ["aero-co-1","1st Aero Squadron","Capt. Benjamin D. Foulois","Eight Curtiss JN-3s took off on 19 March. One returned almost immediately."],
      ["sig-det-H","Company H, Signal Corps","Line detachment","A section extended communications south from Columbus."],
      ["med-co-7","Ambulance Company No. 7","Medical support"],
      ["med-unit-7","Field Hospital No. 7","Medical support","The hospital moved from Columbus to Colonia Dublán."],
      ...[1,2].map(n=>["wagon-co-"+n,"Wagon Company No. "+n,"Quartermaster transport"])
    ]);
    const wwi = (division,unit,title)=>[title+" in WWI →","US%20Divisions/"+division+"ID_WWI.html#"+unit];
    units("southwest","AZ",[["inf-reg-1","1st Arizona Infantry","Naco and other Arizona posts",
      "The 1st Arizona became the 158th Infantry in the 40th Division.",wwi(40,"158-inf","158th Infantry")]]);
    units("southwest","NM",[["inf-reg-1","1st New Mexico Infantry","Columbus, New Mexico",
      "The 40th Division drew on this regiment for its 144th Machine Gun Battalion and military police.",wwi(40,"144-mg","144th Machine Gun Battalion")]]);
    units("texas","TX",[
      ["inf-reg-2","2nd Texas Infantry","Lower Rio Grande",
        "The 1st and 2nd Texas supplied the 141st Infantry.",wwi(36,"141-inf","141st Infantry")],
      ["inf-reg-3","3rd Texas Infantry","Lower Rio Grande",
        "Most of the 3rd Texas joined the 5th Texas to form the 143rd Infantry.",wwi(36,"143-inf","143rd Infantry")],
      ["inf-reg-4","4th Texas Infantry","Big Bend · HQ at Marfa",
        "Most of the 4th Texas joined the 6th Texas to form the 144th Infantry.",wwi(36,"144-inf","144th Infantry")],
      ["cav-bn-1","1st Texas Cavalry Squadron","Laredo, then Ruidosa",
        "In 1917 most of the expanded 1st Texas Cavalry converted to field artillery.",wwi(36,"132-fa","132nd Field Artillery")],
      ...["A","B"].map(letter=>["eng-co-"+letter+"-1","Company "+letter+", 1st Texas Engineer Battalion","Texas National Guard",
        "Texas and Oklahoma engineers formed the 111th Engineers.",wwi(36,"111-eng","111th Engineers")]),
      ["art-co-A-1","Battery A, 1st Texas Field Artillery","Camp Scurry · Corpus Christi",
        "The 1st Texas Field Artillery became the 133rd Field Artillery.",wwi(36,"133-fa","133rd Field Artillery")],
      ["med-co-1","Texas Field Hospital Company No. 1","Lower Rio Grande",
        "The company joined the 111th Sanitary Train as Field Hospital 142.",wwi(36,"card-111-hosp-fh-142","Field Hospital 142")]
    ]);
    for (const [code,[state,n,ordinal,station,r,d]] of Object.entries(guard))
      units("state-duty",code,[["inf-reg-"+n,ordinal+" "+state+" Infantry",station,
        (code==="PA" ? "The 10th and 3rd Pennsylvania combined to form the " : "In 1917 the regiment became the ")+r+"th Infantry, "+d+(d===42?"nd":"th")+" Division.",
        ["Trace the regiment into WWI →","army-transformation.html?state="+code+"#paths"],"guard-"+code]]);
    finish();
  }

  if (paths) showTransformation();
  else {
    await window.troop1775.ready;
    showExpedition();
  }
  followHash();
})();
