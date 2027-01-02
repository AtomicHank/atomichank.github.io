"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index)return;
  const {slug,year,phase,flag,branch,current,esc}=index;
  const easternBloc=phase==="cold-war"&&["albania","bulgaria","czechoslovakia","hungary","romania"].includes(slug);
  const centralAsia=["kazakhstan","kyrgyzstan","tajikistan","turkmenistan","uzbekistan"].includes(slug);
  const red=centralAsia&&year>=1920&&year<1992||slug==="cuba"&&year>=1961&&current?.affiliation!=="us"||
    current?.affiliation==="pdry"||easternBloc||slug==="mongolia"&&year>=1921&&year<1992||slug==="afghanistan"&&year>=1979&&phase==="republic"||slug==="laos"&&phase==="republic"||slug==="cambodia"&&["democratic-kampuchea","peoples-republic"].includes(phase)||slug==="north-korea"||slug==="soviet-union"||["soviet-russia","communist-poland","red-army","prc","liberation-front","north","reunified","viet-minh","eighth-route"].includes(phase);
  const blue=red?"#bc2735":index.blue;
  const codes={
    "antigua-and-barbuda":"ATG",
    "bahamas":"BHS",
    "barbados":"BRB",
    "dominica":"DMA",
    "grenada":"GRD",
    "jamaica":"JAM",
    "saint-kitts-and-nevis":"KNA",
    "saint-lucia":"LCA",
    "saint-vincent-and-the-grenadines":"VCT",
    "trinidad-and-tobago":"TTO",
    "cuba":"CUB",
    "dominican-republic":"DOM",
    "haiti":"HTI",
    "belize":"BLZ",
    "brunei":"BRN",
    "bhutan":"BTN",
    "maldives":"MDV",
    "panama":"PAN",
    "nicaragua":"NIC",
    "costa-rica":"CRI",
    "guatemala":"GTM",
    "honduras":"HND",
    "el-salvador":"SLV",
    "cook-islands":"COK",
    "niue":"NIU",
    "samoa":"WSM",
    "fiji":"FJI",
    "tonga":"TON",
    "vanuatu":"VUT",
    "papua-new-guinea":"PNG",
    "solomon-islands":"SLB",
    "kiribati":"KIR",
    "tuvalu":"TUV",
    "nauru":"NRU",
    "micronesia":"FSM",
    "palau":"PLW",
    "marshall-islands":"MHL",
    "kazakhstan":"KAZ",
    "kyrgyzstan":"KGZ",
    "tajikistan":"TJK",
    "turkmenistan":"TKM",
    "uzbekistan":"UZB",
    "timor-leste":"TLS",
    "taiwan":"TWN",
    "palestine":"PSE",
    "yemen":"YEM",
    "comoros":"COM","madagascar":"MDG","mauritius":"MUS","seychelles":"SYC","lesotho":"LSO","eswatini":"SWZ","equatorial-guinea":"GNQ","sao-tome-and-principe":"STP","guinea":"GIN","mauritania":"MRT","djibouti":"DJI","south-sudan":"SSD","western-sahara":"ESH","cameroon":"CMR","chad":"TCD","central-african-republic":"CAF","gabon":"GAB","republic-of-the-congo":"COG","dr-congo":"COD","rwanda":"RWA","burundi":"BDI","angola":"AGO","mozambique":"MOZ","guinea-bissau":"GNB","cape-verde":"CPV","benin":"BEN","togo":"TGO","mali":"MLI","niger":"NER","burkina-faso":"BFA","cote-divoire":"CIV","kenya":"KEN","uganda":"UGA","tanzania":"TZA","malawi":"MWI","zambia":"ZMB","zimbabwe":"ZWE","botswana":"BWA","namibia":"NAM","ethiopia":"ETH","eritrea":"ERI","somalia":"SOM","sudan":"SDN","nigeria":"NGA","ghana":"GHA","gambia":"GMB","sierra-leone":"SLE","senegal":"SEN","liberia":"LBR","iraq":"IRQ","saudi-arabia":"SAU","kuwait":"KWT","lebanon":"LBN","myanmar":"MMR","laos":"LAO","cambodia":"KHM","mongolia":"MNG","morocco":"MAR","algeria":"DZA","tunisia":"TUN","libya":"LBY","afghanistan":"AFG","nepal":"NPL","oman":"OMN","united-arab-emirates":"ARE","bahrain":"BHR","qatar":"QAT","colombia":"COL","ecuador":"ECU","peru":"PER","venezuela":"VEN","guyana":"GUY","suriname":"SUR","thailand":"THA","sri-lanka":"LKA","south-korea":"KOR","north-korea":"PRK","pakistan":"PAK","bangladesh":"BGD","indonesia":"IDN","malaysia":"MYS","singapore":"SGP","philippines":"PHL","andorra":"AND","liechtenstein":"LIE","iceland":"ISL","kosovo":"XKX","monaco":"MCO","san-marino":"SMR","vatican-city":"VAT","new-zealand":"NZL","south-africa":"ZAF","argentina":"ARG","brazil":"BRA","bolivia":"BOL","paraguay":"PRY","chile":"CHL","uruguay":"URY",malta:"MLT",cyprus:"CYP","albania":"ALB","bosnia-and-herzegovina":"BIH","croatia":"HRV","estonia":"EST","latvia":"LVA","lithuania":"LTU","montenegro":"MNE","north-macedonia":"MKD","serbia":"SRB","slovenia":"SVN","belarus":"BLR","moldova":"MDA","ukraine":"UKR","armenia":"ARM","azerbaijan":"AZE","georgia":"GEO","czech-republic":"CZE","slovakia":"SVK","austria":"AUT","belgium":"BEL","bulgaria":"BGR","czechoslovakia":"CSK","denmark":"DNK","greece":"GRC","hungary":"HUN","netherlands":"NLD","portugal":"PRT","romania":"ROU","switzerland":"CHE","turkey":"TUR","ireland":"IRL","luxembourg":"LUX","australia":"AUS","austria-hungary":"K.u.K.","canada":"CAN","china":"CHN","egypt":"EGY","finland":"FIN","france":"FRA","germany":"DEU","india":"IND","iran":"IRN","israel":"ISR","italy":"ITA","japan":"JPN","jordan":"JOR","mexico":"MEX","norway":"NOR","poland":"POL","russia":"RUS","soviet-union":"USSR","spain":"ESP","sweden":"SWE","syria":"SYR","vietnam":"VIE","yugoslavia":"YUG"};
  const roles={guards:"rifle",inf:"rifle",cav:"rifle",motor:"rifle",mech:"mech",armor:"armor",recon:"mech",art:"arty",aa:"ad",pioneer:"engineer",mortar:"arty",heavy:"arty",medical:"med",train:"supply",signal:"signals",airborne:"airborne",at:"at",air:"air",command:"hq",hq:"hq"};
  Object.assign(branch,{marine:branch.amphibious,campaign:branch.command,corps:branch.command,engineer:branch.pioneer});
  branch.police='<path d="M75 14 110 25V52Q106 75 75 88Q44 75 40 52V25Z" fill="none" stroke="black" stroke-width="6"/>';
  branch.rescue=branch.medical;
  const img=(src,x,y,w,h)=>`<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const territories={
    "ghana-colony":"ghana","gambia-colony":"gambia","sierra-leone-1916":"sierra-leone","nigeria-1914":"nigeria",
    "uganda-protectorate":"uganda","tanzania-1923":"tanzania","malawi-1925":"malawi","zambia-1939":"zambia"
  };
  function badges(wide,banner=flag,origin){
    const code=codes[origin?territories[origin]:slug];
    if(origin)banner="../flags/"+origin+".svg";
    return (slug==="japan"?img("../flags/japan-chrysanthemum.svg",60,26,264,264):
      `<text x="213" y="212" font-size="${Math.min(146,510/code.length)}" font-weight="800" text-anchor="middle" fill="white">${code}</text>`)+img(banner,wide?1065:565,40,404,230);
  }
  const base=index.mini;
  function mini(kind,level,left,right,x,y,w){
    const frame=red?img("../soviet/art/"+(roles[kind]||"blank")+".png",20,-3,110,110)+
      (kind==="mg"?'<g transform="translate(30 20) scale(.6)">'+branch.mg+'</g>':""):undefined;
    return base(branch[kind]?kind:"command",level,left,right,x,y,w,frame);
  }
  function marker(kind,level,left,right,naval=false,big=false,banner=flag,origin){
    return `<svg class="unit-mark${big?" division-mark":""}" aria-hidden="true" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="${blue}"/>`+
      badges(false,banner,origin)+mini(kind,level,left,right,229,515,542)+"</svg>";
  }
  const symbol=(d,big=false)=>marker(d.kind,d.level,d.number,"",false,big,index.flagFor(d.year,d));
  Object.assign(index,{marker,symbol,mini,red,blue,unitBadges:origin=>badges(true,flag,origin),companyBadges:current?badges(true):""});
})();
