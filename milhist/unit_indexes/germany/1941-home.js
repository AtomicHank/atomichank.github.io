"use strict";
// Niehorster, vol. 3/5, pp. 56–63. A guard pair gives the battalion and its
// reported company count. Zero means unreported. The regimental staffs did
// not have a fixed allocation of battalions, so retain both lists separately.
(() => {
  const base = "http://niehorster.org/011_germany/";
  const tables = base+"books_gwwii/vol_3-5__20-01-10-.pdf#page=";
  const district = base+"41-oob/bde/";
  function command(n,higher,guardRegiments,guard,note) {
    const data = {
      n,id:n+"zbv",type:"home",title:"Territorial Command "+n,
      german:"Divisionskommando z.b.V. "+n,date:"22 June 1941",higher,
      reg:[],guardRegiments,guard,source:tables+"60"
    };
    if (note) data.note=note;
    if (guardRegiments.length) data.source2=tables+"61";
    if ([401,402,429,431,539,540].includes(n)) {
      data[data.source2?"source3":"source2"]=district+"divs_brigs/div_"+n+".html";
    }
    if (n===526) Object.assign(data,{
      german:"526. Division",commander:"Fritz Kühne",
      source:district+"_wk_06.html",source2:tables+"61",
      source3:"https://www.lexikon-der-wehrmacht.de/Gliederungen/Infanteriedivisionen/526ID-R.htm"
    });
    return data;
  }

  window.DEHome=[
    command(401,"Königstein · Wehrkreis I",[],
      [[201,0],[203,0],[206,0],[208,0],[211,0],[213,0],[215,0],[216,0],[218,0],[223,6],[224,6],[236,0],[237,0],[238,0],[617,4],[854,0]],
      "The headquarters table gives Königstein. The divisional chart gives Königsberg and lists additional guard details. This roster follows the table’s direct assignments."),
    command(402,"Stettin · Wehrkreis II",[],
      [[251,0],[252,0],[253,0],[255,0],[256,0],[260,0],[261,0],[262,0],[263,0],[267,0],[269,0],[275,3],[276,3],[280,6],[281,6],[975,3],[976,3],[977,3],[978,3],[979,0],[980,3],[981,3],[982,3]],
      "The divisional chart also shows Battalions 257, 290 and 632. The table assigns 257 to the 221st Security Division and 632 to district prisoner-of-war duties. These three assignments remain outside this roster."),
    command(404,"Dresden · Wehrkreis IV",[],
      [[351,4],[353,4],[359,5],[360,0],[361,4],[362,0],[364,0],[365,4],[367,3],[368,4],[375,6],[376,0],[379,0],[383,0],[384,4],[393,6],[394,6],[395,6],[396,6],[399,4],[400,4],[942,3],[984,0],[986,3]]),
    command(405,"Stuttgart · Wehrkreis V",[51,55],
      [[403,4],[404,3],[406,4],[408,2],[409,3],[410,3],[411,3],[422,0],[423,0],[424,6],[506,4],[747,0],[970,6]]),
    command(406,"Münster · Wehrkreis VI",[172,183],
      [[254,0],[319,4],[357,0],[460,4],[461,4],[462,4],[464,4],[465,4],[466,4],[468,4],[470,4],[471,4],[472,4],[474,0],[477,4],[478,4],[479,4],[486,6],[487,6],[488,6],[489,6],[490,6],[491,6],[902,4],[909,4]]),
    command(407,"Munich · Wehrkreis VII",[71,74],
      [[428,0],[435,0],[436,3],[437,0],[439,0],[440,0],[441,0],[442,0],[443,0],[445,4],[501,4],[507,4],[510,4],[512,4],[513,3],[529,4],[530,4],[531,4],[532,3]],
      "The June table confirms Regimental Headquarters 71 and 74. It marks the assignment of Headquarters 77 at Landshut as uncertain."),
    command(408,"Breslau · Wehrkreis VIII",[87],
      [[553,4],[554,4],[556,4],[557,4],[559,5],[560,0],[561,5],[565,0],[567,0],[568,0],[569,3],[584,6],[585,6],[586,6],[590,6]]),
    command(409,"Kassel · Wehrkreis IX",[],
      [[602,0],[603,0],[604,0],[606,0],[609,0],[612,0],[613,0],[614,0],[616,0],[619,0],[620,0],[621,4],[622,0],[624,0],[631,6]]),
    command(410,"Hamburg · Wehrkreis X",[],
      [[233,0],[234,0],[496,4],[653,0],[655,0],[659,0],[660,0],[661,0],[664,4],[665,5],[666,5],[675,0],[676,0],[679,6],[680,6],[681,6],[682,6]]),
    command(411,"Hannover · Wehrkreis XI",[111],
      [[701,4],[704,4],[706,0],[708,4],[710,0],[711,4],[712,4],[715,0],[716,4],[718,0],[719,0],[720,0],[721,4],[739,6],[740,6],[741,6]]),
    command(413,"Nuremberg · Wehrkreis XIII",[],
      [[801,0],[804,4],[805,4],[806,4],[807,4],[810,4],[814,4],[819,4],[820,4],[823,3],[824,3],[825,3],[826,3],[827,3],[828,3],[829,3],[840,5],[841,5]]),
    command(417,"Vienna · Wehrkreis XVII",[174],
      [[851,0],[864,4],[866,0],[870,4],[872,0],[873,4],[875,6],[876,4],[878,0],[879,0],[890,6],[891,6],[892,6],[893,5],[896,6],[897,5]]),
    command(428,"Danzig · Wehrkreis XX",[23],
      [[259,0],[265,0],[354,4],[363,0],[397,6],[713,0],[714,0],[717,0],[985,0]],
      "The headquarters table places Command 428 in District XX. The regimental table lists Headquarters 23 under Command 428 but gives District II."),
    command(429,"Wongrowitz · Wehrkreis XXI",[],
      [[312,0],[317,0],[356,0],[371,5],[475,4],[476,4]],
      "The table places the headquarters at Wongrowitz. The divisional chart shows Posen and lists Battalions 312, 356 and 475. The table also assigns 317, 371 and 476 to the command."),
    command(431,"Łódź · Wehrkreis XXI",[],
      [[723,0]],
      "Both accounts list Battalion 723. The divisional chart adds 317 and 843. The table assigns 317 to Command 429 and describes 843 as forming in Łódź."),
    command(432,"Kattowitz · Wehrkreis VIII",[84],
      [[370,0],[398,6],[707,0],[752,0]]),
    command(526,"Aachen · Wehrkreis VI",[33],
      [[217,0],[308,0],[871,0]],
      "The Aachen staff guarded the Belgian and Dutch borders. The June tables list Regimental Headquarters 33 and three battalions. They give no company counts. The command disbanded on 15 December 1941."),
    command(539,"Prague · Protectorate",[72],
      [[504,4],[983,4]],
      "Both sources show Regimental Headquarters 72 and Battalions 504 and 983. The diagram also links 373, 374, 618 and 822 to the regiment. The battalion table assigns them elsewhere or only to the Protectorate."),
    command(540,"Brno · Protectorate",[182],
      [[905,4],[911,4],[912,4]],
      "The divisional chart adds Battalion 355 to Regiment 182. The battalion table places it with prisoner-of-war duties in District IV and lists 905, 911 and 912 under Command 540.")
  ];
})();
