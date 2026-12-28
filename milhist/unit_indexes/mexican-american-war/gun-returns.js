// The gun count includes howitzers and mortars. Where a source gives only
// the number that could engage, the note identifies that narrower count.
window.gunReturns1846 = (() => {
  "use strict";
  const army = "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/K%20Pdf/cmhPub_70-27.pdf?ver=R096O-BDIUNa66fCuYR07A%3D%3D#page=";
  const dillon = "https://digital.library.unt.edu/ark:/67531/metadc131088/m2/1/high_res_d/n_03882.pdf#page=";
  const palo = ["U.S. Army · King of Battle, pp. 73–75",army+"82"];
  const weapons = ["National Park Service · A Thunder of Cannon, evidence for Duncan’s armament",
    "https://irma.nps.gov/DataStore/FileSource/Get/2198457?filename=Palo_Alto_Battlefield_NHS_A_Thunder_of_Cannon.pdf#page=119"];
  const taylor = ["Zachary Taylor · Report on Resaca de la Palma, May 17, 1846",
    "https://dmwv.org/mexwar/docs/resaca.html"];
  const ridgely = ["Randolph Ridgely · Report on Company C, House Document 209, pp. 20–21",
    "https://www.govinfo.gov/content/pkg/SERIALSET-00486_00_00-002-0209-0000/pdf/SERIALSET-00486_00_00-002-0209-0000.pdf#page=20"];
  const resaca = ["Lester R. Dillon · American Artillery in the Mexican War, p. 44",dillon+"49"];
  const siege = ["U.S. Army · King of Battle, pp. 80–81",army+"89"];
  const heavy = ["Lester R. Dillon · Chapultepec siege batteries, p. 83",dillon+"88"];
  const engineers = ["Isaac Stevens · Campaign diary, siege batteries near the foundry",
    "https://www.gutenberg.org/files/43589/43589-h/43589-h.htm#:~:text=one%2024-pounder%20and%20one%208-inch%20howitzer"];
  const field = ["Lester R. Dillon · Chapultepec field artillery, p. 84",dillon+"89"];
  const pieces = (guns,howitzers,mortars,note,...sources) => ({guns,howitzers,mortars,note,sources});

  function chapultepec(name,key) {
    switch (key) {
      case "art-co-1": return pieces(3,1,0,"Drum’s battery had two 16-pounders and one 8-inch howitzer.",siege,heavy);
      case "art-co-2": return pieces(2,1,0,
        "The diagram follows Stevens’s account of one 24-pounder and one 8-inch howitzer. Quitman’s sketch shows one 24-pounder, while Kendall reported two.",engineers,heavy);
      case "art-co-3": return pieces(2,1,0,"Battery 3 opened with one 16-pounder and one 8-inch howitzer.",siege,heavy);
      case "art-co-4": return pieces(1,0,1,"Stone’s battery served a single 10-inch mortar.",siege,heavy);
      case "art-co": break;
      default: return null;
    }
    switch (name) {
      case "Reno’s mountain howitzers": return pieces(4,4,0,"Reno had four 12-pounder mountain howitzers.",field);
      case "Magruder’s field battery": return pieces(3,1,0,"Magruder had two 12-pounder guns and one small howitzer.",field);
      case "Duncan’s field battery": return pieces(4,0,0,"Duncan had four 6-pounders. Two supported Quitman’s advance.",field);
      case "Taylor’s light battery": return pieces(4,0,0,"Taylor had four 6-pounders.",field);
      case "Steptoe’s field battery": return pieces(4,2,0,"Steptoe had two 12-pounder guns and two 24-pounder howitzers.",field);
      default: return null;
    }
  }

  return (table,name,key="") => {
    const marker = key.replace(/^US:/,"");
    switch (table?.battle) {
      case "Battle of Chapultepec": return chapultepec(name,marker);
      case "Battle of Palo Alto":
        if (marker==="art-co-C-3") return pieces(4,0,0,"Ringgold’s four 6-pounders fought in two sections.",palo,ridgely);
        if (marker==="art-co-A-2") return pieces(4,0,0,
          "The Army history lists four 6-pounders for Duncan. The National Park Service discusses evidence that one piece may have been a 12-pounder howitzer.",palo,weapons);
        if (marker==="art-co" && name==="Heavy battery") return pieces(2,0,0,"Churchill served two 18-pounder siege guns.",palo);
        break;
      case "Battle of Resaca de la Palma":
        if (marker==="art-co-C-3") return pieces(2,0,0,
          "Ridgely advanced with Company C. The diagram shows the two 6-pounders he could bring into action on the narrow road.",resaca,ridgely,palo);
        if (marker==="art-co" && name==="Heavy battery") return pieces(2,0,0,
          "Churchill’s two 18-pounders guarded the train. Taylor’s report lists two additional 12-pounders with the guard.",taylor,palo);
        break;
    }
    return null;
  };
})();
