window.battle = Industrial.scene({
  folder: "jutland",
  sea: true,
  phases: [["Battlecruisers", 0], ["Battle lines", 4], ["Night action", 8]],
  views: ["Follow action", "Whole map", "Southward run", "Fleet action", "Horns Reef"],
  cameras: [[0,0,1000,660], [128,160,720,475], [156,0,750,495], [289,191,711,469]],
  follow: [0,1,1,0,2,2,2,2,0,3,3],
  key: [["Britain", "#165c99"], ["Germany", "#b02f23"], ["Fire", "#ffbe47"]],
  events: [
    ["14:28", "31 May · 14:28", "The first shots", "British light cruisers open fire on German torpedo boats. The battlecruisers of David Beatty and Franz Hipper close in. The two admirals’ battleships are still far apart.", "Scouts make contact"],
    ["15:48", "31 May · from 15:48", "The run to the south", "Hipper draws Beatty toward the German battleships. Both lines open fire as they race southeast. Shells reach the ammunition magazines of Indefatigable and Queen Mary. Both ships explode.", "Britain loses two battlecruisers"],
    ["16:40", "31 May · 16:40", "Beatty reverses course", "British scouts spot Admiral Scheer’s High Seas Fleet coming up from the south. Beatty turns north. The four battleships of the 5th Battle Squadron follow after a delay.", "German battleships in sight"],
    ["17:00", "31 May · after 17:00", "The chase runs north", "Hipper and Scheer pursue Beatty. Now the British ships are the lure. The chase brings the Germans toward Admiral Jellicoe’s Grand Fleet, approaching from the northwest.", "The 5th Squadron covers the rear"],
    ["18:15", "31 May · 18:15", "Jellicoe forms a line", "Jellicoe orders six columns of battleships to form a single line across Scheer’s path. The British can fire whole broadsides. Only the leading German ships have a clear shot ahead.", "The British cross the German T"],
    ["18:35", "31 May · about 18:35", "All ships turn together", "Under fire from a fleet he could barely see in the haze, Scheer orders a simultaneous turn. Each captain reverses course at once. The rear of the German line now leads.", "The High Seas Fleet breaks away"],
    ["18:55", "31 May · 18:55", "Back into range", "Scheer turns back east. The British line has moved south across his course. As the range closes, the leading German battleships again face concentrated British fire.", "A second crossing"],
    ["19:15", "31 May · from 19:15", "A screen of torpedoes", "German battlecruisers and torpedo boats attack to cover another reversal. Jellicoe turns his ships away from the torpedoes. Scheer draws off behind smoke.", "The German line escapes"],
    ["21:00", "31 May · 21:00", "Two courses after dark", "Jellicoe steers south, trying to keep his fleet between Scheer and the German ports. He stations destroyers behind his battleships. Scheer steers southeast for Horns Reef.", "The main fleets lose contact"],
    ["Night", "31 May – 1 June · night", "Across the British wake", "Scheer passes behind the British battleships. Cruisers and destroyers on both sides fight at close range in the dark. The British main body continues south.", "Fighting among the screens"],
    ["1 June", "1 June · dawn", "The way home", "Scheer reaches the approaches to Horns Reef and the route home. Britain has lost more ships and men, but the Grand Fleet can still enforce its blockade of Germany.", "The blockade holds"]
  ],
  units: {
    jellicoe: ["Jellicoe", "British Grand Fleet, led by Admiral John Jellicoe in HMS Iron Duke", 4, "blue", "ship"],
    beatty: ["Beatty", "British Battle Cruiser Fleet, Vice Admiral David Beatty", 1, "blue", "ship"],
    fifth: ["5th BS", "British 5th Battle Squadron, Rear Admiral Hugh Evan-Thomas", 2, "blue", "ship"],
    screen: ["Screen", "British destroyer flotillas astern of the Grand Fleet", 9, "blue", "ship"],
    scheer: ["Scheer", "German High Seas Fleet, Vice Admiral Reinhard Scheer", 5, "red", "ship"],
    hipper: ["Hipper", "German 1st Scouting Group, Vice Admiral Franz Hipper’s battlecruisers", 1, "red", "ship"],
    boats: ["Boats", "German torpedo boat flotillas covering Scheer’s withdrawal", 7, "red", "ship"]
  },
  terrain({ land, lake, wood, line, area, dot }) {
    // The western shore of Denmark and the shoals running out from Blåvand.
    land([[1010,5],[967,43],[940,59],[889,110],[865,164],[856,231],[864,273],[851,326],[859,375],[854,418],[877,471],[855,496],[845,521],[888,532],[902,551],[923,558],[910,588],[934,616],[942,670],[1010,670]]);
    lake([[878,172],[907,144],[931,151],[952,134],[974,147],[994,116],[1003,125],[990,154],[963,165],[979,188],[951,195],[931,168],[908,189],[895,196]]);
    lake([[865,355],[883,365],[898,388],[878,409],[865,400]]);
    land([[891,544],[906,560],[900,578],[889,569]]);
    land([[905,601],[914,607],[919,635],[908,632]]);
    wood([952,258],30,50,24);
    wood([954,447],34,28);
    area([[851,512],[796,485],[730,503],[686,520],[745,524],[784,508],[849,521]], "#d8ebae73", "#fae9be", 1.3, [3,4]);
    line([[705,518],[776,500],[850,519]], "#193d4c", 1.2, [2,6]);
    for (const p of [[705,518],[776,500],[850,519]]) dot(p,3,"#fbf0ce","#26444f");
  },
  draw(a) {
    const { i, f, blue, red, unit, label, note, area, line, dot, burst, blend, ramp } = a;
    const { vessel, sail, salvo, wreck } = Fleet(a);
    if (i >= 8 && i <= 9) area([[0,0],[1000,0],[1000,660],[0,660]], "#091b39a6");

    // Each fleet has a center, an axis and a heading relative to that axis.
    // On Scheer’s reversals the ships turn in place, keeping their order.
    const british = [
      [196,99,129], [240,103,129], [266,106,135], [328,111,135],
      [377,115,135], [482,144,101], [514,182,116], [586,241,149],
      [644,302,150], [632,430,183], [585,580,186], [410,491,315]
    ];
    const german = [
      [659,546,329,0], [619,526,330,0], [587,511,330,0], [531,469,327,0],
      [468,357,341,0], [458,270,367,0], [371,343,393,180], [452,350,422,0],
      [351,415,422,180], [458,449,460,0], [658,476,480,0], [771,571,507,0]
    ];
    function fleet(id, route, color, count) {
      const [x,y,axis,reverse = 0] = blend(route[i],route[i+1],f);
      const heading = axis + reverse;
      const angle = axis * Math.PI / 180;
      const formation = [];
      const deploy = id === "jellicoe" ? ramp(i+f,4,5) : 1;
      for (let j = 0; j < count; j++) {
        const d = 39 * (j - (count-1)/2);
        const lateral = (2.5-Math.floor(j/2))*30, ahead = (j%2-.5)*44;
        const column = [x + lateral*Math.cos(angle) + ahead*Math.sin(angle),
          y + lateral*Math.sin(angle) - ahead*Math.cos(angle)];
        const row = [x + d*Math.sin(angle), y - d*Math.cos(angle)];
        const p = blend(column,row,deploy);
        formation.push(p);
        vessel(p,heading,color);
      }
      const offset = i > 5 ? [69,-17] : blend([112,-20],[0,-67],deploy);
      unit(id,[x,y],id === "jellicoe" ? offset : [-70,12]);
      return formation;
    }
    const grand = fleet("jellicoe",british,blue,12);
    const highSeas = fleet("scheer",german,red,5);
    const beatty = sail("beatty", [
      [181,292], [358,272], [459,421], [[476,457],[442,471],[405,407]],
      [385,206], [[443,208],[642,220]], [715,285]
    ], i < 2 ? 4 : 3, i === 0 ? [-13,54] : i >= 4 ? [49,-45] : [-55,6]);
    const fifth = sail("fifth", [
      [110,219], [236,209], [344,346], [[395,445],[368,484],[342,441]],
      [317,276], [327,178]
    ], 2, i === 0 ? [2,-53] : [-56,12]);
    const hipper = sail("hipper", [
      [689,176], [498,251], [588,405], [[596,436],[560,433],[525,362]],
      [485,237], [571,221], [465,302], [540,340], [[600,360],[571,382],[457,405]]
    ], 3, i === 0 ? [-10,-57] : i >= 4 ? [40,55] : [60,8]);
    if (i === 0) {
      const p = blend([329,210],[411,233],f), q = blend([521,231],[465,236],f);
      vessel(p,106,blue,"boat");
      vessel(q,265,red,"boat");
      salvo(p,q);
      label("First shots", [442,231], [0,-44]);
    }
    if (i === 1) {
      salvo(hipper[0],beatty[0]);
      salvo(beatty[1],hipper[1],.45);
      for (const [n,name,p] of [[.28,"Indefatigable",[360,302]],[.76,"Queen Mary",[417,366]]]) {
        if (f < n) continue;
        wreck(p);
        if (f < n + .17) burst(p,1.5);
        label(name,p,[-67,11]);
      }
    }
    if (i === 2 || i === 3) {
      salvo(highSeas.at(-1),fifth[0]);
      salvo(beatty[0],hipper[1],.45);
      line([[477,456],[442,471],[405,407]],blue,2,[4,5]);
    }
    if (i >= 4 && i <= 6) {
      if (i === 4) salvo(hipper[0],beatty[1],.25);
      if (i === 4 && f > .5 || i === 5 && f < .48 || i === 6 && f > .6) {
        for (const n of [2,5,8]) salvo(grand[n],highSeas.at(-1),n / 10);
      }
    }
    if (i === 7) {
      const boats = sail("boats", [[429,341],[554,287]], 3, [-44,-40], 7, "boat");
      for (let n = 0; n < 3; n++) salvo(boats[n],grand[2+n*3],n/3,true);
      for (let n = 0; n < 12; n++) dot([420+n*8,289+n*11],14+n,"#e7e7d77a");
    }
    if (i >= 8) {
      const screen = sail("screen", [[645,196],[658,303],[598,478],[413,565]], 4, [55,18], 8, "boat");
      if (i === 9) {
        salvo(screen[0],highSeas.at(-1),.3,true);
        salvo(highSeas.at(-1),screen[1]);
      }
      if (i === 10) label("To Wilhelmshaven",[788,605],[36,8]);
    }
    label("Horns Reef",[781,501],[26,34]);
    note("JUTLAND",[931,315]);
    note("North Sea",[174,383]);
    note("To the Skagerrak",[772,67]);
  }
});
