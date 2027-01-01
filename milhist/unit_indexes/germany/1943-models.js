"use strict";
// Tessin, vol. 1, pp. 67–69. Use the new establishment only on rosters
// identified as such. The October order allowed time for conversion.
(() => {
  const m=DE41Models.models;
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const platoons=(n,name,...args)=>Array.from({length:n},(_,i)=>group(name+" "+(i+1),...args));
  // 12 cm Granatwerfer 42, bipod and circular base plate.
  DE41Kit.mortar120=[135,127,'<path d="M8 114L75 3 87 10 21 120ZM71 6L76 0 91 9 87 15ZM41 48L65 62 60 70 35 56ZM46 55L52 50 106 119H99ZM64 63H69L77 119H71ZM73 92H84L90 99H74ZM95 118H112V122H95ZM68 118H84V122H68Z"/><ellipse cx="24" cy="120" rx="24" ry="6"/>'];
  m.grenadier43={
    note:"The October establishment allowed sixteen light machine guns and two 81 mm mortars. The grouping, personnel and distribution of weapons are illustrative.",
    groups:[group("HQ and supporting weapons",{mg:4,heavyMortar:2},16),...platoons(3,"Rifle platoon",{mg:4},33,true)]};
  m.mg43={
    note:"The fourth and eighth companies each had an allowance of twelve heavy and three light machine guns and four heavy mortars. The silhouettes show the initial machine gun allocation.",
    groups:[...platoons(3,"Machine gun platoon",{hmg:4,mg:1},24),group("120 mm mortars",{mortar120:4},24)]};
  m.guns43={
    note:"The 13th company had six light and two heavy infantry guns and five light machine guns. The gun teams illustrate the roles.",
    groups:[...platoons(3,"Light gun platoon",{infGun:2,mg:1},16),group("Heavy gun platoon",{heavyInfGun:2,mg:2},20)]};
  m.at43={
    note:"The 14th company had an allowance of twelve heavy antitank guns and thirteen light machine guns. Transport, crews and the platoon breakdown are illustrative.",
    groups:[group("Headquarters",{mg:1,car:1},6),...platoons(3,"Antitank platoon",{at:4,mg:4,tractor:4},24)]};
  m.mortar43={note:"Heavy mortar platoons illustrate a separate mortar company. The crews are examples.",
    groups:platoons(3,"Mortar platoon",{mortar120:4},24)};
})();
