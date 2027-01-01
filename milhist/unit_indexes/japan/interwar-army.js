"use strict";
(()=>{
  const ord=n=>n+((n>=11&&n<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const jacar=n=>["Japan Center for Asian Historical Records · "+(n?ord(n)+" Division":"Imperial Guards"),
    "https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-"+String((n+1)*10).padStart(4,"0")+".html"];
  const stations=["Army Ministry · 1935 standing units and garrison assignments, JACAR C12121123700","https://www.jacar.archives.go.jp/das/meta/C12121123700"];
  const handbook=["Japan Year Book, 1931 · Army distribution after April 1925, pp. 146–148",
    "https://upload.wikimedia.org/wikipedia/commons/9/91/NDL12921696_Pros._Doc._No._1771-_%22Japan_Year_Book%22_published_by_Foreign_Affairs_Assn._of_Japan._%281931%29_part1.pdf#page=99"];
  const reductions=["Yamaguchi University · Yamanashi reductions and the new arms","https://petit.lib.yamaguchi-u.ac.jp/16860/files/150737#page=8"];
  const companyOrder=["Ehime Prefecture · 22nd Infantry and the numbering of peacetime companies","https://i-manabi.jp/system/regionals/regionals/ecode%3A2/66/view/8329"];
  const ugaki=["National Institute for Defense Studies · Ugaki’s 1925 reorganization","https://www.nids.mod.go.jp/military_archives/news/pdf/nids_news/nids_news201203.pdf#page=1"];
  const cavOrder=["Cavalry organization · Changes in squadron strength","https://ja.wikipedia.org/wiki/騎兵連隊"];
  const koreaStudy=["Japan–Korea joint history project · Army expansion in Korea, 1916–21","https://www.jkcf.or.jp/cms/wp-content/uploads/2019/11/08-0j_j.pdf#page=4"];
  const guns=["Fukuoka Prefecture · Kurume garrison and artillery records","https://kyureki.jp/wp-content/uploads/2021/03/report_274_sensoiseki.pdf#page=225"];
  const mukden=["George Nafziger · Japanese garrison in Manchuria, 18 September 1931","https://www.generalstaff.org/NAF/Pt_I_1901-08-1939/931jiaa.pdf#page=1"];
  const stationSources=[handbook,stations];
  const changes=[reductions,companyOrder,cavOrder];
  const item=(title,short,kind,station,extra={})=>({title,short:String(short),kind,station,level:"list",...extra});
  const reg=(n,title,kind,station,extra)=>item(ord(n)+" "+title+" Regiment",n,kind,station,{level:"reg",...extra});
  const group=(title,units)=>({title,units});
  const link=(n,note)=>item(ord(n)+" Division",n,"inf","",{link:"div"+n,note});
  const rifle=y=>({bns:3,companies:y<1922?4:3,stride:4});
  const date=y=>y===1937?"June 1937":String(y);

  // 1935 ministry schedule, scans 337–341, cross-checked against the 1931 yearbook.
  // Brigade station followed by regiment numbers and home stations.
  const reorganized={
    2:[[3,"Sendai",4,"Sendai",29,"Aizuwakamatsu"],[15,"Takada",16,"Shibata",30,"Takada"]],
    3:[[5,"Nagoya",6,"Nagoya",68,"Gifu"],[29,"Shizuoka",18,"Toyohashi",34,"Shizuoka"]],
    5:[[9,"Hiroshima",11,"Hiroshima",41,"Fukuyama"],[21,"Yamaguchi",21,"Hamada",42,"Yamaguchi"]],
    6:[[11,"Kumamoto",13,"Kumamoto",47,"Ōita"],[36,"Kagoshima",23,"Miyakonojō",45,"Kagoshima"]],
    8:[[4,"Hirosaki",5,"Aomori",31,"Hirosaki"],[16,"Akita",17,"Akita",32,"Yamagata"]],
    9:[[6,"Kanazawa",7,"Kanazawa",35,"Toyama"],[18,"Tsuruga",19,"Tsuruga",36,"Sabae"]],
    10:[[8,"Himeji",39,"Himeji",40,"Tottori"],[33,"Okayama",10,"Okayama",63,"Matsue"]],
    11:[[10,"Zentsūji",12,"Zentsūji",22,"Matsuyama"],[22,"Tokushima",43,"Tokushima",44,"Kōchi"]],
    12:[[12,"Fukuoka",14,"Kokura",24,"Fukuoka"],[24,"Kurume",46,"Ōmura",48,"Kurume"]],
    14:[[27,"Utsunomiya",2,"Mito",59,"Utsunomiya"],[28,"Takasaki",15,"Takasaki",50,"Matsumoto"]],
    16:[[19,"Kyoto",9,"Kyoto",20,"Fukuchiyama"],[30,"Tsu",33,"Tsu",38,"Nara"]],
    19:[[37,"Hamhŭng",73,"Ranam",74,"Hamhŭng"],[38,"Ranam",75,"Hoeryŏng",76,"Ranam"]],
    20:[[39,"Pyongyang",77,"Pyongyang",78,"Yongsan"],[40,"Yongsan",79,"Yongsan",80,"Daegu"]]
  };
  const detachments={9:["Kyoto","Kyoto","Ōtsu"],16:["Shibata","Shibata","Muramatsu"],
    18:["Toyohashi","Toyohashi","Hamamatsu"],48:["Kurume","Kurume","Saga"],80:["Daegu","Daegu","Daejeon"]};
  function brigade([n,hq,a,x,b,z],year){
    const infantry=(r,s)=>reg(r,"Infantry","inf",s,{...rifle(year),battalionStations:year>=1925?detachments[r]:null});
    return item(ord(n)+" Infantry Brigade",n,"inf",hq,{level:"brigade",units:[infantry(a,x),infantry(b,z)]});
  }
  function troops(n,hq,y){
    const modern=y>=1925,expanded=y>=1936;
    const cavalry=n>12?n+(n>=19?8:4):n;
    const artillery=modern&&n===12?24:n>12?n+6:n;
    const engineer=modern&&n===12?18:n;
    const hills=y>=1922&&(n===9||n===11);
    const support=(name,kind,station)=>item((engineer?ord(engineer):"Guards")+" "+name+(expanded?" Regiment":" Battalion"),
      engineer||"G",kind,station,{level:expanded?"reg":"bn",companies:3,bns:0});
    const units=[
      item((cavalry?ord(cavalry):"Guards")+" Cavalry Regiment",cavalry||"G","cav",n===0?"Narashino":n===19?"Hoeryŏng":hq,
        {level:"reg",companies:y<1922?3:2}),
      item((artillery?ord(artillery):"Guards")+(hills?" Mountain":" Field")+" Artillery Regiment",artillery||"G",hills?"mountain":"art",n===19?"Hoeryŏng":hq,
        {level:"reg",bns:artillery===21?2:3,companies:3,guns:4})
    ];
    if(y<1922&&[2,17,18].includes(n))units.push(reg(({2:1,17:2,18:3})[n],"Mountain Artillery","mountain",hq,{bns:2,companies:2,guns:4}));
    if(y<1922&&n===15)units.push(item("Horse Artillery Battalion",21,"horseArt",hq,{level:"bn",companies:2,guns:4}));
    if(n===20&&y===1919)units.splice(0,2,item("26th Field Artillery Regiment · Forming","26","art",hq));
    if(n===20&&y===1920)units[1].bns=2;
    if(n!==20||y>=1920)units.push(support("Engineer","pioneer",({4:"Takatsuki",8:"Morioka",10:modern?"Okayama":"Fukuchiyama",13:"Ojiya",14:"Mito",19:"Hoeryŏng"})[n]||hq));
    if(n<19)units.push(support("Train","train",hq));
    return group(n===20&&y===1919?"Service units forming":"Divisional troops",units);
  }
  const service={
    1919:{0:"Most of the specialist units sent to Siberia returned in the first half of the year.",
      5:"The division’s main body undertook garrison duty in Transbaikal in August.",
      7:"The main body completed its tour in southern Manchuria in May.",
      11:"The division provided the 4th Garrison Infantry Battalion at Qingdao from September 1919.",
      13:"The division deployed to Vladivostok in September 1919.",
      14:"The 3rd Battalion of the 2nd Infantry went to Siberia in June.",
      16:"The division began a two-year tour in Manchuria. Its 9th Infantry also fought in Siberia."},
    1920:{7:"The Army sent the division to Nikolayevsk after violence there in February.",
      11:"The main body deployed to Vladivostok in September.",
      14:"The 3rd Battalion of the 2nd Infantry was lost at Nikolayevsk in May.",
      19:"In October the division took part in operations against Korean independence fighters in the Hunchun area."},
    1921:{9:"The division deployed to Vladivostok in April.",13:"The division returned from Siberia in May.",15:"A two-year tour in Manchuria began in 1921."},
    1922:{8:"The division served in Siberia from April until its return in October."},
    1923:{1:"The division provided the main force for martial law in the Kantō region after the earthquake.",
      2:"The 3rd Brigade sent troops to Tokyo after the Great Kantō earthquake.",
      7:"The division sent relief supplies, engineers and medical personnel after the Great Kantō earthquake.",
      8:"The 5th and 31st Infantry sent troops to Tokyo and Kanagawa after the earthquake.",
      13:"The 50th and 58th Infantry sent troops to Tokyo after the earthquake."},
    1931:{2:"On 18 September the 3rd Brigade was at Changchun and the 15th at Liaoyang. The chart gives home stations in Japan."}
  };
  function division(d,n,y){
    const changed=y>=1925;
    const sources=[jacar(n),...(changed?[ugaki,...stationSources]:[d.sources[0],d.sources[1]])];
    const notes=[];
    if(service[y]?.[n])notes.push(service[y][n]);
    if(y===1931&&n===2)sources.push(mukden);
    if(n===19||n===20){
      sources.push(koreaStudy,stations,["Nagoya University · Army barracks at Yongsan","https://nagoya.repo.nii.ac.jp/record/2003973/files/k14298_thesis.pdf#page=178"]);
      if(n===19){
        notes.push("The 39th Brigade transferred to the 20th Division in 1919. The Army formed the 75th and 76th Infantry in 1920 for the 38th Brigade.");
        sources.push(["75th Infantry · Officer assignments","https://www.srkb.link/歩兵第75聯隊"],["76th Infantry · Formation date","https://zh.wikipedia.org/wiki/步兵第76聯隊"]);
      }else{
        sources.push(["26th Field Artillery · Formation of its headquarters and batteries","https://www.yahouhei.sakura.ne.jp/7_data_V9.pdf#page=16"]);
        notes.push("The headquarters opened at Yongsan in April 1919. The 39th Brigade came from the 19th Division and the 40th from the Korea Army. The garrison expanded in stages through 1921.");
      }
    }
    const base=changed&&n===12?"Kurume":d.station;
    if(changed&&n===9){
      notes.push("The 35th Infantry moved to Toyama in 1925. The station table and the local heritage register confirm its survival despite the conflicting summary in the JACAR division history.");
      sources.push(["Agency for Cultural Affairs · Transfer of the 35th Infantry to Toyama","https://online.bunka.go.jp/db/heritages/detail/589876"]);
    }
    if(changed&&n===12)notes.push("The division moved its headquarters from Kokura to Kurume in 1925. The 24th Field Artillery and the 18th Engineer and Train units kept their numbers from the former 18th Division.");
    if(changed)notes.push("The roster follows the Army’s 1925 reorganization and the 1935 station table. Locations are home stations, including those of units serving overseas.");
    else if(n<19)notes.push("The diagram follows the standing Army’s district organization before the 1925 reductions. Stations identify home bases, including those of troops serving overseas.");
    if(y>=1922){
      sources.push(...changes);
      notes.push("The 1922 reductions removed the fourth rifle company of each peacetime battalion. A regiment kept Companies 1–3, 5–7 and 9–11. The Army could restore the missing companies on mobilization.");
      if([9,11].includes(n))sources.push(["Conversion to mountain artillery in 1922",n===9?"https://www.srkb.link/山砲兵第9聯隊":"https://shinkokunippon.blog122.fc2.com/blog-entry-1405.html"]);
    }
    if(y>=1936){
      notes.push("The 1936 changes gave engineer and train battalions regimental titles. The charts retain their company organization as a model.");
      sources.push(["Sendai garrison · June 1936 train reorganization","https://photo-sendai.com/search/decisions/kensaku/itemname/page%3A3/sort%3Areference/direction%3Adesc"],
        ["Engineer reorganization in June 1936","https://shirakaba.link/工兵第11聯隊"]);
    }
    let groups;
    if((changed||n>=19)&&reorganized[n]){
      groups=reorganized[n].filter(([b])=>b!==38||y>=1920).map(b=>brigade(b,y));
    }else{
      groups=d.groups.slice(0,2);
      for(const g of groups)for(const u of g.units)Object.assign(u,rifle(y));
    }
    const tail=troops(n,base,y);
    if(tail.units.length)groups.push(tail);
    return {...d,title:n?ord(n)+" Division":d.title,japanese:n?"第"+n+"師団":d.japanese,
      number:n?String(n):"G",level:"division",station:base,date:date(y),groups,notes,sources};
  }

  function heavy(y){
    const rows=[["Mishima",2,3],[y<1925?"Shimonoseki":"Kokura",5,6]];
    if(y>=1922)rows.push(["Kōnodai",1,7],["Tokyo",4,8]);
    return rows.map(([station,a,b],i)=>({
      id:"fieldheavy"+(i+1),title:ord(i+1)+" Field Heavy Artillery Brigade",japanese:"野戦重砲兵第"+(i+1)+"旅団",
      number:String(i+1),kind:"heavy",level:"brigade",station,
      notes:[[
        "The 2nd Regiment reached Mishima in 1919 and the 3rd followed in 1920.",
        "The brigade moved from Shimonoseki to Kokura after the 1925 reductions.",
        "The 1922 reorganization created two additional field heavy artillery brigades. This brigade served in the 1st Division district.",
        "The 1922 reorganization created two additional field heavy artillery brigades. The 4th and 8th Regiments served in the Guards district."
      ][i],"The diagrams use a common field battery model. The 1935 station schedule identifies the parent regiments."],
      sources:[...stationSources,reductions,guns,["City of Mishima · Arrival of the heavy regiments","https://www.city.mishima.shizuoka.jp/page/2700.html"]],
      groups:[group("Field heavy artillery",[a,b].map(n=>reg(n,"Field Heavy Artillery","heavy",
        n===3&&y===1919?"Miyama and Yura":n===4?"Shimoshizu":station,{bns:2,companies:3,guns:4})))]
    }));
  }
  function mountain(){
    return {id:"mountain",title:"Independent mountain artillery",kind:"art",number:"M",level:"area",station:"Takada and Kurume",
      notes:["The 1922 reorganization separated these units from the division artillery. They served at different stations."],
      sources:[jacar(2),guns,reductions,...stationSources],
      groups:[group("Independent regiments",[reg(1,"Independent Mountain Artillery","mountain","Takada",{bns:2,companies:2,guns:4}),
        reg(3,"Independent Mountain Artillery","mountain","Kurume",{bns:2,companies:2,guns:4})])]};
  }
  function equipment(y){
    const armor=y>=1933;
    const tank=(n,name,station)=>armor?reg(n,"Tank","armor",station,{bns:0,companies:3}):item(name,n,"armor",station,{level:"co"});
    return {id:"tankcorps",kind:"armor",level:"area",title:"Army tank units",number:"T",station:armor?"Kurume and Narashino":"Kurume and Chiba",
      notes:[armor?"The Army reorganized its first tank units as regiments in 1933. The 2nd moved from the Infantry School to Narashino. The company breakdown is illustrative.":
        "The 1st Tank Unit at Kurume began with a headquarters, one company and a stores depot. The Infantry School also maintained tanks at Chiba."],
      sources:[ugaki,guns,stations,["Narashino City Library · 2nd Tank Regiment","https://adeac.jp/narashino-lib/catalog/mp002400-100010"],
        ["JACAR · 1st Tank Regiment reorganization","https://www.jacar.archives.go.jp/das/meta-en/C01002685400"]],
      groups:[group("Tank units in Japan",[tank(1,"1st Tank Unit · Tank Company","Kurume"),
        armor?tank(2,"","Narashino"):item("Infantry School Tank Unit","IS","armor","Chiba")])]};
  }
  function specialists(y,previous){
    const units=previous.groups[0].units;
    units.push(reg(1,"Telegraph","signal","Tokyo",{bns:0,companies:3}));
    if(y>=1925)units.push(reg(2,"Telegraph","signal","Hiroshima",{bns:0,companies:3}));
    const airbase=[y<1925?"Tokorozawa":"Kakamigahara","Kakamigahara","Yōkaichi","Tachiarai","Tachikawa","Pyongyang",y===1925?"Tachikawa":"Hamamatsu"];
    const initial=[1915,1917,1918,1918,1921,1920,1925];
    const flights=["Two reconnaissance and two fighter","One reconnaissance and one fighter","One reconnaissance and two fighter",
      "Two reconnaissance and two fighter","Two reconnaissance and two fighter","Two reconnaissance and one fighter",
      "Two heavy and two light bomber"];
    const flyers=airbase.flatMap((s,i)=>y<initial[i]?[]:[
      item(ord(i+1)+(y>=1925?" Air Regiment":" Aviation Battalion"),i+1,"air",s,
        y>=1925?{level:"reg",bns:[2,0,0,2,2,0,2][i],companies:[2,2,3,2,2,3,2][i],
          note:flights[i]+" squadrons at formation in 1925."}:{})]);
    return [
      {id:"communications",title:"Railway and telegraph troops",kind:"support",level:"area",number:"C",station:y>=1925?"Tokyo, Chiba and Hiroshima":"Tokyo and Chiba",
        notes:["The Army dissolved the Communications Command in 1919. This branch index groups railway engineers and telegraph troops by station. The telegraph company counts illustrate a model."],
        sources:[...previous.sources,...stationSources,["Army reorganization in 1919","https://mltr.ganriki.net/unc0091k.html"]],
        groups:[group("Railway engineers",units.slice(0,2)),group("Telegraph service",units.slice(2))]},
      {id:"aviation",title:"Army aviation",kind:"air",level:"area",number:"A",station:y>=1925?"Japan and Korea":"Japan",
        notes:[y>=1925?"In 1925 aviation became a separate Army branch. The list follows the first seven regiments and their home bases. The 8th appears in the Taiwan Army roster. Squadron counts describe the 1925 establishment.":
          "The Army took aviation out of the Communications Command in 1919. The first four battalions were joined by the 6th in 1920 and the 5th in 1921."],
        sources:[...previous.sources,ugaki,...stationSources,["Army aviation units · redesignations and squadron strengths in 1925","https://gigaplus.makeshop.jp/modelkasten/book/233576-.pdf#page=7"],["Japan Air Self-Defense Force · 7th Regiment at Hamamatsu","https://www.mod.go.jp/asdf/hamamatsu/kiti_gaiyou/kiti_gaiyou.html"]],
        groups:[group(y>=1925?"Air regiments":"Early battalions",flyers),group("Observation",[
          item("Balloon Unit","B","air","Chiba")
        ])]}
    ];
  }

  function taiwan(y){
    const enlarged=y>=1936;
    const infantry=[1,2].map((n,i)=>reg(n,"Taiwan Infantry","inf",i?"Tainan":"Taipei",{...rifle(y),bns:y>=1923?2:3}));
    const coastal=["Keelung","Magong"].map(s=>item(s+" Heavy Artillery Regiment",s.slice(0,2),"heavy",s));
    const guns=item("Taiwan Mountain Artillery "+(enlarged?"Regiment":"Battalion"),"TW","mountain","Taipei",
      {level:enlarged?"reg":"bn",bns:2,companies:2,guns:4});
    return {id:"taiwan",kind:"command",level:"army",title:"Taiwan Army",japanese:"台湾軍",number:"TW",station:"Taipei",
      notes:["Japan separated the Taiwan Army headquarters from the colonial government in 1919.",
        "The 1923 cuts removed two infantry battalions in Taiwan. In 1925 the Army dissolved the second garrison headquarters. The diagrams distribute the remaining battalions evenly between the two regiments.",
        ...(y>=1927?["The 1st Infantry maintained detachments at Yilan, Su’ao and Taichung. The 2nd covered Taitung, Yuli and Hualien."]:[])],
      sources:[["Army aviation · 1925 organization","https://gigaplus.makeshop.jp/modelkasten/book/233576-.pdf#page=7"],["National Taiwan Library · Taiwan Army organization and stations, table 3","https://www.ntl.edu.tw/public/Attachment/2959312346.pdf#page=13"],
        ["Yamanashi reductions · Taiwan battalions","https://maroon-lance.hatenadiary.org/entry/20060305/1141563104"],...changes],
      groups:[group(y<1925?"Taipei and Tainan garrisons":"Garrison infantry",infantry),group("Artillery",[guns,...coastal]),
        ...(y>=1925?[group("Aviation",[item("8th Air Regiment",8,"air",y>=1927?"Pingtung":"Taiwan",
          {level:"reg",bns:0,companies:2,note:"One reconnaissance and one fighter squadron at formation in 1925."})])]:[])]};
  }

  function china(y,previous){
    const expanded=y>=1936;
    return {...previous,notes:[expanded?
      "The April 1936 expansion placed two infantry regiments under a brigade at Beijing. The Army also assigned artillery and specialist detachments to the garrison.":
      "The China Garrison Army maintained posts at Tianjin and Beijing under the Boxer Protocol. Units in Japan supplied men on rotation.",
      ...(y===1929?["In June the 5th Company of the 22nd Infantry dispatched 144 men to Tianjin."]:[])],
      sources:[...previous.sources,...changes,["China Garrison Army · expansion and order of battle","https://zh.wikipedia.org/wiki/支那駐屯軍"]],
      groups:expanded?[
        group("China Garrison Infantry Brigade",[
          reg(1,"China Garrison Infantry","inf","Beijing",rifle(y)),
          reg(2,"China Garrison Infantry","inf","Tianjin",rifle(y))]),
        group("Army troops",[item("Garrison Artillery Regiment","A","art","Tianjin"),
          item("Tank Detachment","T","armor","Tianjin"),item("Air Detachment","F","air","Tianjin")])
      ]:previous.groups};
  }
  const manchuria=["Chinese University of Hong Kong · Kwantung garrison units","https://www.cuhk.edu.hk/ics/21c/media/online/0512046.pdf#page=5"];
  const mechanization=["Keio University · Early mechanization of the Japanese Army","https://aslp.law.keio.ac.jp/pdf/AN10086101-20220315-0095.pdf#page=19"];
  function kwantung(y){
    const sources=[["JACAR · Kwantung Army","https://www.jacar.go.jp/exhibition/glossary/term/0100-0040-0070-0010-0010.html"],manchuria];
    sources.push(["Independent Garrison · Orders of battle, 1907–45","https://marc73.hatenadiary.jp/entry/2019/11/01/110000"],
      ["JACAR · 12th Independent Garrison Battalion, December 1933 onward","https://www.jacar.archives.go.jp/das/meta/C12122505100"]);
    const groups=[];
    const rotation=y<=1920?16:y<=1922?15:y===1931?2:0;
    if(rotation){
      groups.push(group("Rotating formation",[link(rotation,"Open the home organization.")]));
      sources.push(y===1931?mukden:jacar(rotation));
    }
    const battalion=(i,station)=>item(ord(i)+" Independent Garrison Battalion",i,"inf",station,{level:"bn",companies:4,stride:4});
    if(y<=1932){
      const posts=["Gongzhuling","Mukden","Dashiqiao","Lianshanguan","Tieling","Anshan"];
      groups.push(group("Independent Garrison",posts.map((p,i)=>battalion(i+1,y===1931?p:"South Manchuria Railway"))));
      sources.push(mukden,["Academia Sinica · Independent Garrison battalions","https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_10933.pdf#page=23"]);
    }else{
      const posts=["Mukden","Jinzhou","Andong","Tonghua","Tieling","Anshan"];
      const count=y===1933?3:y<1936?4:5;
      for(let i=0;i<count;i++){
        groups.push(group(ord(i+1)+" Independent Garrison",
          posts.map((p,j)=>battalion(i*6+j+1,i===0?p:"Manchuria"))));
      }
      if(y>=1934){
        sources.push(mechanization);
        groups.push(group("Mixed brigades",[
          item("1st Independent Mixed Brigade",1,"inf","Gongzhuling",{link:"imb1"}),
          item("11th Independent Mixed Brigade",11,"inf","Manchuria")
        ]));
      }
    }
    return {id:"kwantung",title:"Kwantung Army",japanese:"関東軍",kind:"command",number:"KW",level:"army",
      station:y<=1931?"Port Arthur":y===1932?"Manchuria":"Changchun",
      notes:[y<=1932?"The Kwantung Army became a separate command in 1919. Its garrison protected Japan’s leased territory and the South Manchuria Railway. The six battalions follow the railway garrison model.":
        "The first three numbered garrisons date to 1933. The 4th followed in 1934 and the 5th in 1936. The chronology follows the battalion histories where these differ from the earlier date in the Hong Kong survey.",
        "The company diagrams illustrate the four-company railway guard organization. The original companies had 155 men each, fewer than in the standard wartime rifle company drawing."],groups,sources};
  }
  function mixed(y){
    return {id:"imb1",title:"1st Independent Mixed Brigade",japanese:"独立混成第1旅団",kind:"mixed",number:"1",level:"brigade",station:"Gongzhuling",
      notes:["The Kwantung Army formed an experimental mechanized brigade in 1934. This chart traces its principal arms using the organization reported for 1937."],
      sources:[mechanization,["3rd and 4th Tank Battalions · Early Army mechanization","https://lightmaha.blogspot.com/2021/08/IJA1937Mech.html"],["1st Independent Mixed Brigade · Subordinate units","https://en.wikipedia.org/wiki/1st_Independent_Mixed_Brigade"],companyOrder],
      groups:[group("Combined arms",[
        reg(1,"Independent Infantry","inf","",rifle(y)),
        item("3rd Tank Battalion",3,"armor","",{level:"bn",companies:3}),
        item("4th Tank Battalion",4,"armor","",{level:"bn",companies:3}),
        item("1st Independent Artillery Battalion",1,"art","",{level:"bn",companies:3,guns:4}),
        item("1st Independent Engineer Company",1,"pioneer","",{level:"co"})
      ])]};
  }

  window.JPInterwar=year=>{
    const y=Number(year);
    if(y<1919||y>1937)return [];
    const divisions=window.JPDivisions(1918).flatMap((d,n)=>y>=1925&&[13,15,17,18].includes(n)?[]:[division(d,n,y)]);
    const previous=window.JPIndependent(1918),lookup=id=>previous.find(d=>d.id===id);
    const cavalry=previous.filter(d=>d.kind==="cav");
    if(y>=1922)for(const d of cavalry){
      for(const u of d.groups[0].units)u.companies=4;
      d.notes=["The 1922 reductions left four squadrons in each brigade regiment and two in a divisional cavalry regiment. These are the brigade’s home stations."];
      d.sources.push(...stationSources,cavOrder);
    }
    const korea=lookup("korea");
    korea.notes=["The 20th Division headquarters opened at Yongsan in April 1919, taking command of the 39th and 40th Brigades. The 19th Division retained responsibility for the northern frontier."];
    korea.groups[0]=group("Permanent garrison",[link(19,"Northern Korea"),link(20,"Central and southern Korea")]);
    korea.sources.push(koreaStudy,...stationSources);
    return [...divisions,...cavalry,
      ...(y<1922?previous.filter(d=>d.kind==="art"):[mountain()]),
      ...heavy(y),...specialists(y,lookup("communications")),
      ...(y>=1925?[equipment(y)]:[]),taiwan(y),korea,china(y,lookup("china")),kwantung(y),
      ...(y>=1934?[mixed(y)]:[])
    ].map(d=>({...d,date:date(y)}));
  };
})();
