// Selected expeditionary orders. Local formations have their own home-station records.
// The field groupings below retain attached units and partial commitments explicitly.
"use strict";
(() => {
  const nam = (slug, label) => ["National Army Museum · " + label, "https://www.nam.ac.uk/explore/" + slug];
  const hansard = (slug, label) => ["Hansard · " + label, "https://api.parliament.uk/historic-hansard/" + slug];
  const unit = (short, title, kind = "inf", level = "bn", extra) => ({ short: String(short), title, kind, level, ...extra });
  const co = (short, title, kind) => unit(short, title, kind, "co");
  const list = (short, title, kind, extra) => unit(short, title, kind, "list", extra);
  const group = (title, ...units) => ({ title, units });
  const brigade = (short, title, kind, ...units) => ({ title, units, short: String(short), kind, level: "brigade" });
  const infantry = (title, kind = "inf") => unit(1, "1st Battalion, " + title, kind);
  const para = n => unit(n, ["", "1st", "2nd", "3rd"][n] + " Battalion, The Parachute Regiment", "airborne");
  const rm = n => unit(n, n + " Commando, Royal Marines", "commando");
  const gun = (n, type = "Field") => unit(n, n + " " + type + " Regiment, Royal Artillery", "art");
  const re = n => unit(n, n + " Engineer Regiment, Royal Engineers", "pioneer");
  const card = (id, number, title, station, date, notes, sources, groups) =>
    ({ id, number, title, station, date, notes, sources, groups, kind: "campaign", level: "list" });

  function korea(y) {
    const history = ["Canadian Army Historical Section · Commonwealth Division and reliefs",
      "https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/general/book-1956-korea-aftermath-en.pdf#page=" + (y < 1952 ? 23 : y === 1952 ? 43 : 47)];
    const roster = ["Republic of Korea · British contingent and dates of service", "https://www.mpva.go.kr/english/contents.do?key=1407"];
    const first29 = () => brigade(29, "29th Independent Infantry Brigade Group", "inf",
      infantry("The Gloucestershire Regiment"), infantry("Royal Northumberland Fusiliers"), infantry("Royal Ulster Rifles"));
    const imjin = nam("battle-imjin", "Battle of the Imjin River");
    const qr = ["Queen’s Royal Hussars Museum · Korea", "https://www.qrhmuseum.com/timeline/korea-1950-51"];
    const support = () => [gun(45), co(170, "170 Independent Mortar Battery, Royal Artillery", "mortar"),
      co(55, "55 Field Squadron, Royal Engineers", "pioneer")];
    if (y === 1950) return card("korea", "KR", "Korean War · First deployments", "Pusan and the Korean peninsula", "August–December 1950",
      ["The first two British battalions arrived from Hong Kong in August. The 29th Brigade came out from Britain later in the year. The two brigades initially served under separate commands."],
      [roster, qr, nam("korean-war", "Korean War")], [
        brigade(27, "27th Infantry Brigade · British battalions", "inf", infantry("The Middlesex Regiment"), infantry("Argyll and Sutherland Highlanders")),
        first29(),
        group("29th Brigade · supporting arms", unit(8, "8th King’s Royal Irish Hussars", "armor"),
          co("C", "C Squadron, 7th Royal Tank Regiment", "armor"), ...support())
      ]);
    if (y === 1951) return card("korea", "KR", "Korean War · Battle of the Imjin River", "29th Brigade · Imjin River", "22–25 April 1951",
      ["The Gloucesters held Hill 235 while the other battalions fought across the brigade front. C Troop of 170 Battery stayed with the Gloucesters.",
       "This action preceded the formation of the 1st Commonwealth Division in July."],
      [imjin, qr, ["Royal Irish · brigade support at the Imjin", "https://royal-irish.net/events/1st-british-commonwealth-division-korea"]], [
        first29(),
        group("Attached infantry", list("BE", "Belgian Battalion with Luxembourg platoon", "inf")),
        group("Armour, guns and engineers", co("C", "C Squadron, 8th King’s Royal Irish Hussars", "armor"), ...support())
      ]);
    const late = y === 1953;
    const arms = [late ? unit(1, "1st Royal Tank Regiment", "armor") : unit(5, "5th Royal Inniskilling Dragoon Guards", "armor"),
      gun(late ? 20 : 14), unit(61, "61 Light Regiment, Royal Artillery · mortars", "mortar")];
    if (late) arms.push(co(74, "74 Medium Battery, Royal Artillery", "art"));
    const groups = [
      brigade(28, "28th Commonwealth Infantry Brigade · British battalions", "inf", infantry("Royal Fusiliers"), infantry("Durham Light Infantry")),
      brigade(29, "29th Infantry Brigade", "inf", infantry("The Black Watch"), infantry("The King’s Regiment (Liverpool)"), infantry("Duke of Wellington’s Regiment")),
      group("Divisional armour and artillery · British units", ...arms)
    ];
    if (late) groups.push(group("28 Field Engineer Regiment · Royal Engineers",
      co(12, "12 Field Squadron", "pioneer"), co(55, "55 Field Squadron", "pioneer"), co(64, "64 Field Park Squadron", "pioneer")));
    return card("korea", "KR", "Korean War · " + (late ? "The Hook and the armistice" : "Winter on the Hook"),
      "1st Commonwealth Division · Korea", late ? "May–June 1953" : "November 1952",
      [late ? "The Duke of Wellington’s Regiment defended the Hook in May. The Royal Scots relieved the Black Watch in July, before the armistice of 27 July."
            : "The Black Watch defended the Hook in November. The tank and field artillery regiments changed in December.",
       "The chart follows the British contribution. Other Commonwealth armies provided additional battalions, guns and supporting services."],
      [history, roster, nam("korean-war", "Korean War")], groups);
  }

  function suez() {
    return card("suez", "EG", "Operation Musketeer · Suez", "El Gamil and Port Said, Egypt", "5–6 November 1956",
      ["3 PARA jumped at El Gamil on 5 November. The next day 2 PARA arrived by sea, 40 and 42 Commando crossed the beaches, and helicopters carried 45 Commando ashore.",
       "This chart follows the British assault echelon. French units operated alongside it."],
      [["Airborne Assault Museum · Operation Musketeer", "https://paradata.org.uk/content/4634952"],
       ["Royal Marines History · Port Said landings", "https://www.royalmarineshistory.com/post/2019/10/22/3-cdo-bde-operation-musketeer"],
       ["General Keightley · despatch on operations in Egypt", "https://www.naval-history.net/WXLG-Suez.htm"]], [
        brigade(16, "16th Independent Parachute Brigade Group · landings", "airborne", para(3), para(2)),
        brigade(3, "3 Commando Brigade, Royal Marines", "commando", rm(40), rm(42), rm(45)),
        group("6th Royal Tank Regiment · Centurion squadrons", co("C", "C Squadron · beach assault", "armor"), co("B", "B Squadron · canal advance", "armor"))
      ]);
  }

  function corporate() {
    const paras = (n, patrol) => ({
      ...para(n),
      names: ["A", "B", "C", "D"].map(letter => letter === patrol ? letter + " Patrols Company" : letter)
    });
    return card("corporate", "FI", "Operation Corporate · Falklands War", "Land Forces Falkland Islands", "21 May–14 June 1982",
      ["2 and 3 PARA sailed with 3 Commando Brigade. The Guards reinforced 5th Infantry Brigade before it sailed south. The landing at San Carlos preceded the arrival of 5th Brigade.",
       "The chart groups units by their principal attachments. Individual troops and batteries moved between formations during the advance."],
      [nam("british-army-and-falklands-war", "The British Army and the Falklands War"),
       ["Airborne Assault Museum · 4 Field Regiment", "https://paradata.org.uk/content/4634659-4-field-regiment-ra"],
       ["Battle Atlas · 3 Commando Brigade", "https://www.naval-history.net/F23cdobde.htm"],
       ["Battle Atlas · 5th Infantry Brigade", "https://naval-history.net/F24infbde.htm"]], [
        brigade(3, "3 Commando Brigade, Royal Marines", "commando", rm(40), rm(42), rm(45), paras(2, "C"), paras(3, "D")),
        group("3 Commando Brigade · supporting arms",
          unit(29, "29 Commando Regiment, Royal Artillery", "art", "bn", { companies: 3, names: ["7", "8", "79"] }),
          list(148, "148 Commando Forward Observation Battery", "art"),
          co(59, "59 Independent Commando Squadron, Royal Engineers", "pioneer"),
          co("HQ", "Headquarters and Signal Squadron", "signal"),
          co(3, "3 Commando Brigade Air Squadron", "air"), unit("C", "Commando Logistic Regiment", "train")),
        brigade(5, "5th Infantry Brigade", "inf", unit(2, "2nd Battalion, Scots Guards"), infantry("Welsh Guards"),
          unit("1/7", "1st Battalion, 7th Duke of Edinburgh’s Own Gurkha Rifles")),
        group("5th Infantry Brigade · supporting arms",
          unit(4, "4 Field Regiment, Royal Artillery", "art", "bn", { companies: 2, names: ["29", "97"] }),
          re(36), co(9, "9 Parachute Squadron, Royal Engineers", "pioneer"), co(656, "656 Squadron, Army Air Corps", "air"),
          co(16, "16 Field Ambulance", "medical")),
        group("Land force detachments",
          list("3/4", "3 and 4 Troops, B Squadron, The Blues and Royals", "recon"),
          co("T", "T Battery, 12 Air Defence Regiment", "aa"), list("D/G", "D and G Squadrons, 22 SAS", "inf")),
        group("Naval forces", list("317", "South Atlantic Task Force", "navy", { link: "south-atlantic" }))
      ]);
  }

  function granby(y) {
    const first = y === 1990;
    const groups = [brigade(7, "7th Armoured Brigade", "armor",
      unit("SDG", "Royal Scots Dragoon Guards", "armor"), unit("QRIH", "Queen’s Royal Irish Hussars", "armor"),
      infantry("The Staffordshire Regiment", "mech"), gun(40, "Field (self-propelled)"), re(21))];
    if (first) {
      groups.push(group("Reinforcements announced on 22 November",
        list(1, "Headquarters, 1st (British) Armoured Division", "hq"), list(4, "4th Armoured Brigade", "armor")));
    } else {
      groups.push(
        brigade(4, "4th Armoured Brigade", "armor", infantry("The Royal Scots", "mech"), unit(3, "3rd Battalion, Royal Regiment of Fusiliers", "mech"),
          unit("14/20", "14th/20th King’s Hussars", "armor"), gun(2, "Field (self-propelled)"), re(23)),
        group("Divisional reconnaissance and aviation", unit("16/5", "16th/5th The Queen’s Royal Lancers", "recon"),
          unit("QDG", "1st The Queen’s Dragoon Guards", "recon"), unit(4, "4 Regiment, Army Air Corps", "air")),
        group("Divisional artillery", gun(26, "Field (self-propelled)"), gun(32, "Heavy (self-propelled)"),
          list(39, "39 Heavy Regiment, Royal Artillery · M270 rocket launchers", "art"), unit(12, "12 Air Defence Regiment", "aa"),
          co(46, "46 Air Defence Battery", "aa"), co(10, "10 Air Defence Battery", "aa")),
        group("Divisional engineers and signals", unit(32, "32 Armoured Engineer Regiment", "pioneer"), re(39),
          unit(1, "1 Armoured Division Signal Regiment", "signal"), unit(30, "30 Signal Regiment", "signal")),
        group("Transport and supply", ...[1, 4].map(n => unit(n, n + " Armoured Division Transport Regiment", "train")),
          unit(7, "7 Tank Transporter Regiment", "train"), ...[10, 27].map(n => unit(n, n + " Regiment, Royal Corps of Transport", "train")),
          ...[3, 6].map(n => unit(n, n + " Ordnance Battalion", "train"))),
        group("Medical and repair units", ...[1, 5].map(n => co(n, n + " Armoured Field Ambulance", "medical")),
          co(24, "24 Airmobile Field Ambulance", "medical"), ...[22, 32].map(n => list(n, n + " Field Hospital", "medical")),
          ...[6, 7, 11].map(n => co(n, n + " Armoured Workshop, REME", "train")))
      );
    }
    return card("granby", "GF", first ? "Operation Granby · Gulf build-up" : "Operation Granby · Gulf War",
      first ? "Saudi Arabia" : "1st (British) Armoured Division · Iraq and Kuwait", first ? "September–November 1990" : "24–28 February 1991",
      [first ? "Britain sent 7th Armoured Brigade first. The November reinforcement decision expanded the commitment to a division."
             : "The British division fought under US VII Corps. The brigades exchanged squadrons and companies to form mixed battlegroups. Supporting formations are grouped by role."],
      [hansard("commons/1990/nov/22/the-gulf-troop-deployments", "Gulf reinforcements, 22 November 1990"),
       hansard("written-answers/1991/mar/04/1st-armoured-division", "Divisional units, 4 March 1991"),
       ["Imperial War Museums · 39 Heavy Regiment", "https://film.iwmcollections.org.uk/record/14403"],
       ["University of Reading · Granby order of battle, Appendix L", "https://centaur.reading.ac.uk/69597/1/21813746_White_thesis.pdf#page=370"]], groups);
  }

  function bosnia() {
    return card("bosnia", "BA", "Operation Grapple · Bosnia", "UNPROFOR II · Central Bosnia", "October–November 1992",
      ["The Ministry of Defence named the main contributing units in October. In November the Cheshire battlegroup began escorting aid convoys. The supporting regiments supplied detachments."],
      [nam("bosnia", "Bosnia"), hansard("written-answers/1992/oct/19/bosnia", "UNPROFOR II contributors")], [
        group("Cheshire battlegroup", infantry("The Cheshire Regiment", "mech"),
          co("Rec", "Reconnaissance Squadron, 9th/12th Royal Lancers", "recon")),
        group("Other contributing units", list(2, "2nd Battalion, Royal Irish Regiment · elements", "inf"),
          list(35, "35 Engineer Regiment · elements", "pioneer"))
      ]);
  }

  function kosovo() {
    return card("kosovo", "KS", "Operation Agricola · Kosovo", "KFOR · Kačanik to Pristina", "12–13 June 1999",
      ["The airborne force secured the Kačanik defile. Armoured battlegroups passed through it to Pristina. On 13 June the airborne formation came under 4th Armoured Brigade.",
       "The battalion entries identify the parent units of the leading companies. The second group also includes detachments recorded with the Irish Guards during the build-up."],
      [nam("kosovo", "Kosovo"), ["Ministry of Defence · Air Manoeuvre, Kačanik case study", "https://assets.publishing.service.gov.uk/media/667d6e8f7d26b2be17a4b423/20160901-Archive_JDN_1_16_Air_Manoeuvre-O.pdf#page=38"],
       ["Soldier · June 1999, Irish Guards battlegroup", "https://soldier.army.mod.uk/media/zuqp1sdo/june-1999-vol-55-no6.pdf#page=13"],
       ["Gurkha Museum · Operation Agricola", "https://thegurkhamuseum.co.uk/blog/25-years-on-the-gurkhas-at-kosovo/"]], [
        brigade(5, "5th Airborne Brigade · helicopter assault", "airborne", para(1), infantry("Royal Gurkha Rifles")),
        brigade(4, "4th Armoured Brigade · leading elements", "armor",
          unit("KRH", "The King’s Royal Hussars", "armor"), infantry("Irish Guards", "mech"),
          co("RHF", "Armoured infantry company, Royal Highland Fusiliers", "mech"),
          co("GH", "Company, 1st Battalion, The Green Howards", "mech"), co(52, "52 (Niagara) Battery, Royal Artillery", "art"),
          list(21, "21 Engineer Regiment · elements", "pioneer"))
      ]);
  }

  function telic() {
    return card("telic", "IQ", "Operation Telic · Iraq", "1st (UK) Armoured Division · Southern Iraq", "March–April 2003",
      ["The chart follows the opening campaign from the Al-Faw peninsula and the southern oilfields to Basra. Infantry companies and tank squadrons formed mixed battlegroups.",
       "The Irish Guards reinforced the force at Basra. The units below cover the initial deployment and exclude subsequent reliefs."],
      [nam("iraq-war-invasion", "Iraq War · the invasion"),
       ["House of Commons · deployed force, 3 April", "https://publications.parliament.uk/pa/cm200203/cmhansrd/vo030407/text/30407w03.htm"],
       hansard("commons/2003/apr/07/iraq-military-operations", "Basra, 7 April 2003"),
       ["Defence Committee · evidence from the divisional commander", "https://publications.parliament.uk/pa/cm200203/cmselect/cmdfence/695/3062502.htm"],
       ["US Marine Corps · 15th MEU command history", "https://www.15thmeu.marines.mil/about/history.aspx"],
       ["Coalition order of battle · United Kingdom", "https://en.wikipedia.org/wiki/2003_invasion_of_Iraq_order_of_battle"]], [
        brigade(7, "7th Armoured Brigade · Basra", "armor", unit("SDG", "Royal Scots Dragoon Guards", "armor"),
          unit(2, "2nd Royal Tank Regiment", "armor"), infantry("The Black Watch", "mech"),
          infantry("Royal Regiment of Fusiliers", "mech"), infantry("Irish Guards · attached", "mech"),
          unit(3, "3 Regiment Royal Horse Artillery · self-propelled", "art")),
        brigade(16, "16 Air Assault Brigade · southern oilfields", "airborne",
          para(1), para(3), infantry("Royal Irish Regiment"), unit(7, "7 Parachute Regiment Royal Horse Artillery", "art"),
          re(23), co("HCR", "Reconnaissance squadron, Household Cavalry Regiment", "recon"),
          unit(3, "3 Regiment, Army Air Corps", "air")),
        brigade(3, "3 Commando Brigade · Al-Faw peninsula", "commando",
          rm(40), rm(42), gun(29, "Commando"), list("15", "15th Marine Expeditionary Unit · US attachment", "marine")),
        group("Divisional troops and support", unit("QDG", "1st The Queen’s Dragoon Guards", "recon"),
          infantry("Duke of Wellington’s Regiment"), re(28), unit(30, "30 Signal Regiment", "signal"),
          list(102, "102 Logistic Brigade", "train"))
      ]);
  }

  // Monthly dates retain the precision of the released resident battalion tables.
  // Range ends are inclusive. A relief can put both units at a station in one year.
  const regiments={
    Q:"Queen’s Regiment",PARA:"Parachute Regiment",PWO:"Prince of Wales’s Own Regiment of Yorkshire",
    RRW:"Royal Regiment of Wales",KOSB:"King’s Own Scottish Borderers",GH:"Gordon Highlanders",
    RA:"Royal Anglian Regiment",RF:"Royal Regiment of Fusiliers",RHF:"Royal Highland Fusiliers",
    KB:"King’s Own Royal Border Regiment",DW:"Duke of Wellington’s Regiment",RGJ:"Royal Green Jackets",
    LI:"Light Infantry",ASH:"Argyll and Sutherland Highlanders",BW:"Black Watch",SC:"Royal Regiment of Scotland",
    WFR:"Worcestershire and Sherwood Foresters Regiment",RH:"Royal Hampshire Regiment",
    GLO:"Gloucestershire Regiment",CH:"Cheshire Regiment",GG:"Grenadier Guards",K:"King’s Regiment",
    WG:"Welsh Guards",RW:"Royal Welch Fusiliers",RS:"Royal Scots",GR:"Green Howards",
    PW:"Princess of Wales’s Royal Regiment",CG:"Coldstream Guards",ST:"Staffordshire Regiment",HL:"Highlanders",
    QL:"Queen’s Lancashire Regiment",DD:"Devonshire and Dorset Regiment",SG:"Scots Guards",
    GW:"Royal Gloucestershire, Berkshire and Wiltshire Regiment",DE:"Duke of Edinburgh’s Royal Regiment"
  };
  const tours={
    Ballykinler:"7211-7307-1KB 7307-7501-1DE 7501-7607-1QL 7801-7907-2LI 7907-8103-2PARA 8103-8303-1RS 8303-8504-1DD 8504-8705-1PWO 8705-8907-1RW 8907-9108-1BW 9108-9402-2RF 9402-9602-1ST 9602-9803-1GG 9803-0004-1SG 0004-0204-1GW 0204-0403-1DD 0403-0508-2RGJ 0508-0704-1CH",
    Ballykelly:"7106-7303-2RGJ 7303-7409-1DW 7409-7603-1WFR 7603-7710-1RH 7710-7903-1GLO 7903-8003-RM 8003-8203-1ASH 8203-8401-1CH 8401-8602-1RF 8602-8803-1GG 8803-9002-1GLO 9002-9203-1K 9203-9409-1WG 9409-9607-1RRW 9607-9808-1CH 9808-0008-1RW 0008-0204-1RS 0204-0402-1GR 0402-0512-2RA 0512-0803-2PW",
    Ebrington:"7007-7203-1RA 7203-7309-1RW 7309-7503-1RF 7503-7609-1K 7608-7803-2CG 7803-7909-3RGJ 7909-8101-1ST 8101-8301-2RA 8301-8411-2Q 8411-8706-1RA 8701-8903-1GR 9104-9208-3RA 9208-9504-1KB 9504-9704-1HL 9704-9905-1RF 9905-0105-1RA 0105-0305-1CG 0305-0312-1WG",
    Holywood:"6903-7009-2Q 7009-7205-1PARA 7205-7311-1PWO 7311-7505-1RRW 7505-7611-1KOSB 7611-7805-1GH 7805-7911-3RA 7911-8104-2RF 8104-8303-3RF 8303-8503-1RHF 8503-8702-1KB 8702-8902-1DW 8902-9102-3PARA 9102-9306-1PARA 9306-9506-2PARA 9506-9701-2RGJ 9701-9903-2LI 9903-0103-1RGJ 0103-0309-1ASH 0309-0512-2RF 0512-0603-1BW 0603-0710-3SC",
    Omagh:"8211-8501-1Q 8501-8611-3LI 8611-8901-1LI 8901-9102-1WFR 9102-9209-2RGJ 9209-9309-1RGJ 9309-9509-1PW 9509-9708-2PW 9708-9912-1QL 9912-0112-1WFR 0112-0401-1PWO 0401-0604-1KOSB 0604-0608-1SC"
  };
  function banner(y){
    const yr=s=>+s.slice(0,2)+(s[0]==="0"?2000:1900);
    const month=s=>"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[+s.slice(2)-1]+" "+yr(s);
    const groups=Object.entries(tours).map(([title,dates])=>{
      const units=[];
      for(const item of dates.split(" ")){
        const [from,to,code]=item.split("-");
        if(yr(from)>y||yr(to)<y)continue;
        const station=month(from)+" – "+month(to);
        const name=code.slice(1),n=code[0];
        if(code==="RM")units.push({...rm(40),station});
        else units.push(unit(n,n+["","st","nd","rd"][n]+" Battalion, "+regiments[name],name==="PARA"?"airborne":"inf","bn",{station}));
      }
      return {title,units};
    }).filter(g=>g.units.length);
    return card("banner","NI","Operation Banner · Resident battalions","Northern Ireland",String(y),
      ["The station tables show selected resident battalions whose tours overlapped this year. A handover can put two units at the same station in the annual list.",
       "Dates show the full resident posting, which could begin before the operation or continue after it ended in July 2007. The tables omit uncertain dates, short rotations and temporary reinforcements."],
      [["Ministry of Defence · FOI 2021/01128, resident battalion returns, PDF pages 137–141","https://assets.publishing.service.gov.uk/media/61a643fad3bf7f054f43e15c/Information_regarding_tour_dates_of_the_Army_and_Navy_on_Op._BANNER_.pdf#page=137"]],groups);
  }

  window.UKExpeditions = function (year) {
    const y = Number(year);
    if (y >= 1950 && y <= 1953) return [korea(y)];
    const records = y>=1969&&y<=2007 ? [banner(y)] : [];
    if (y === 1990 || y === 1991) records.push(granby(y));
    const build = { 1956: suez, 1982: corporate, 1992: bosnia, 1999: kosovo, 2003: telic }[y];
    if(build)records.push(build());
    return records;
  };
})();
