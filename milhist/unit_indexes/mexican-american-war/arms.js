// Field armament is a count of pieces, including howitzers and mortars.
// Calibers and the strength of a detached section are not battery totals.
window.arms1846 = (() => {
  "use strict";
  function equipment(field,{name,key,detail}) {
    if (!field || field.muster) return null;
    const report = window.gunReturns1846(field,name,key);
    if (report) return report;
    if (field.battle==="Siege of Fort Texas") {
      const sources = [["Lester R. Dillon · American Artillery in the Mexican War, Fort Texas",
        "https://digital.library.unt.edu/ark:/67531/metadc131088/m1/41/"]];
      if (key==="art-co-I-2") return {guns:4,sources,note:"Four 18-pounders defended Fort Texas."};
      if (key==="art-co-E-3") return {guns:4,howitzers:2,sources,note:"Two 6-pounders and two 12-pounder howitzers defended Fort Texas."};
    }
    if (name==="Army siege batteries" && field.battle==="Siege of Veracruz")
      return {guns:7,mortars:7,note:"The diagram shows the seven 10-inch mortars that opened fire on March 22. Scott reported ten in action by noon the next day.",
        sources:[["Winfield Scott · March 23, 1847 report from Veracruz","https://www.gutenberg.org/cache/epub/21880/pg21880-images.html"]]};
    if (/10-inch mortar/i.test(detail)) return {guns:1,mortars:1};
    if (/two 9-pounders and four smaller guns|three 8-inch shell guns and three 32-pounders/i.test(detail)) return {guns:6};
    if (/eight guns including/i.test(detail)) return {guns:8,note:"O’Brien’s three guns are included in Washington’s eight."};
    if (/one .+ and two .*howitzers/i.test(detail)) return {guns:3,howitzers:2};
    if (/two (?:(?:12|24)-pounder )?howitzers/i.test(detail) || /howitzer section/i.test(name) && /two /i.test(detail))
      return {guns:2,howitzers:2};
    if (/four (?:6-pounders|12-pounders|guns)/i.test(detail)) return {guns:4,howitzers:/howitzer/i.test(name) ? 4 : 0};
    if (/two 18-pounders/i.test(detail)) return {guns:2};
    if (/one (?:gun|fieldpiece)|serve the captured piece/i.test(detail)) return {guns:1};
    return null;
  }

  function strength(detail) {
    if (/officers and|enrolled in all/i.test(detail)) return 0;
    return Number(/\b(\d+) (?:mounted |dismounted )?(?:men|dragoons|scouts)\b/i.exec(detail)?.[1]) || 0;
  }
  function company(unit,year,field,match,branch,single) {
    const {name,code,detail,key,context} = unit;
    const volunteer = code!=="US" || match?.[3]==="Volunteers";
    const m = window.armModels1846.model(year,volunteer ? "VOL" : code,branch,match?.[5] || key,name,field);
    const report = field && !field.muster;
    const personnel = single && (report ? strength(detail) : match?.[9]);
    const equipmentReturn = branch==="art" && single && equipment(field,unit);
    if (personnel || equipmentReturn) {
      // A gun-only return supplies no basis for adding a full crew.
      m.total = personnel || 0;
      m.roles = personnel ? {Personnel:personnel} : {};
      m.strength = m.total;
      m.contingent = m.returnOnly = true;
      m.title = report ? "Field return" : "Muster strength";
      m.description = personnel ? (/About \d+/i.test(detail) ? "About " : "")+personnel+" personnel." :
        "The record gives the armament without a separate crew strength.";
      if (branch!=="art" || equipmentReturn) m.sources = [];
    }
    m.single = single;
    m.riderHat = volunteer ? "hat" : "cap";
    if (branch==="cav") {
      m.dismounted = !!report && /\bdismounted\b|on foot/i.test(detail+" "+context);
      if (m.dismounted) m.description+=" The figures show service on foot.";
      if (report && /riding mules/i.test(detail)) m.description+=" The mounted silhouette also represents men riding mules.";
      return m;
    }
    if (equipmentReturn) {
      m.guns = equipmentReturn.guns;
      m.howitzers = equipmentReturn.howitzers || 0;
      m.mortars = equipmentReturn.mortars || 0;
      m.sources.push(...equipmentReturn.sources || []);
      m.gunNote = equipmentReturn.note || "The diagram shows the pieces listed in the return.";
    } else {
      m.gunExample = true;
      const howitzer = /mountain howitzer/i.test(name+" "+detail);
      if (howitzer) m.guns = m.howitzers = 2;
      m.gunNote = (howitzer ? "The pair of mountain howitzers is illustrative." :
        "The field battery example shows "+m.guns+" pieces, including "+m.howitzers+" howitzers.")+
        " Actual armament varied. Companies could also serve in garrisons or on foot.";
    }
    m.platoons = [Math.ceil(m.guns/2),Math.floor(m.guns/2)].filter(Boolean);
    return m;
  }

  function picture(m,unit,label,id,headgear) {
    const [,size,own,parent] = unit.key.split("-");
    const spec = {...m,arm:unit.arm,name:unit.name,title:label,lines:[],
      number:m.single ? (size==="reg" ? "" : own || "") : id,
      parent:m.single ? parent || (size==="reg" ? own : "") || unit.code : own || unit.code,
      person:(c,role,...pos)=>window.civilWarCompanies.drawPerson(c,{headgear},
        role ? ["","officer","drummer","fifer"][role] : unit.arm==="art" ? "wagoner" : "rifle", ...pos)};
    const draw = pixels=>window.company1775.draw(spec,pixels);
    const description = unit.arm==="cav" ? window.troop1775.description(spec) :
      [m.total && m.total+" figures.",m.guns===1 ? "One artillery piece." :
        "Two platoons with "+m.platoons.join(" and ")+" artillery pieces respectively.",m.gunNote].filter(Boolean).join(" ");
    return {formation:true,title:unit.name+" · "+label,description,preview:draw(360),original:()=>draw(1500)};
  }
  return {company,picture,strength};
})();
