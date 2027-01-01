"use strict";
(()=>{
  // Number, activation year within this index, raising district, last sector,
  // last command (a = area army), and the principal wartime units. The
  // late roster is adjusted below for earlier organizations and transfers.
  const formations=[
    [1, 37, "Tokyo", "Cebu", "14a", "i1 i49 i57 r1 a1 e1 t1 s1"],
    [2, 37, "Sendai", "Saigon", "38", "i4 i16 i29 r2 a2 e2 t2 s2 d2"],
    [3, 37, "Nagoya", "Zhenjiang", "China Expeditionary Army", "i6 i34 i68 c3 a3 e3 t3 s3 d3"],
    [4, 37, "Osaka", "Lampang", "15", "i8 i37 i61 r4 a4 e4 t4"],
    [5, 37, "Hiroshima", "Seram", "2", "i11 i21 i42 a5 r5 e5 t5 s5 d5"],
    [6, 37, "Kumamoto", "Bougainville", "17", "i13 i23 i45 a6 c6 e6 t6 s6 d6"],
    [7, 37, "Asahikawa", "Obihiro", "5a", "i26 i27 i28 m7 r7 e7 t7 s7 d7"],
    [8, 37, "Hirosaki", "Luzon", "41", "i5 i17 i31 r8 a8 e8 t8 s8"],
    [9, 37, "Kanazawa", "Taiwan", "10a", "i7 i19 i35 m9 e9 t9 s9"],
    [10, 37, "Himeji", "Luzon", "14a", "i10 i39 i63 r10 a10 e10 t10 s10"],
    [11, 37, "Zentsūji", "Kōchi", "55", "i12 i43 i44 c11 m11 e11 t11 s11"],
    [12, 37, "Kokura", "Hsinchu", "10a", "i24 i46 i48 a24 e18 t18 s12"],
    [13, 37, "Sendai", "Changsha", "China Expeditionary Army", "i65 i104 i116 m19 e13 t13 s13 d13"],
    [14, 37, "Utsunomiya", "Palau", "Palau District Group", "i2 i15 i59 c18 a20 e14 t14 s14"],
    [15, 38, "Kyoto", "Thailand", "18a", "i51 i60 i67 a21 e15 t15 s15 d15"],
    [16, 37, "Kyoto", "Leyte", "35", "i9 i20 i33 r16 a22 e16 t16 s16 d16"],
    [17, 38, "Himeji", "New Britain", "8a", "i53 i54 i81 a23 e17 t17 s17"],
    [18, 37, "Kurume", "Burma", "33", "i55 i56 i114 m18 e12 t12 s18 d18"],
    [19, 37, "Ranam", "Luzon", "14a", "i73 i75 i76 r19 m25 e19 t19 s19"],
    [20, 37, "Yongsan", "New Guinea", "18", "i78 i79 i80 a26 e20 t20 s20 d20"],
    [21, 38, "Kanazawa", "Hanoi", "38", "i62 i82 i83 m51 e21 t21 q21 d21 s21"],
    [22, 38, "Utsunomiya", "Bangkok", "18a", "i84 i85 i86 m52 e22 t22 C22 d22 s22"],
    [23, 38, "Kumamoto", "Luzon", "14a", "i64 i71 i72 r23 a13 e23 t23 s23 d23"],
    [24, 39, "Harbin", "Okinawa", "32", "i22 i32 i89 r24 a42 e24 t24 s24"],
    [25, 40, "Dongning", "Kobayashi", "16a", "i14 i40 i70 c75 m15 e25 t25 s25 d25"],
    [26, 37, "North China", "Leyte", "14a", "u11 u12 u13 a11 e26 t26 s26"],
    [27, 38, "Beiping", "Nanchang", "China Expeditionary Army", "z1 z2 z3 m27 e27 t27 s27 d27"],
    [28, 40, "Changchun", "Miyako Island", "32", "i3 i30 i36 c28 m28 e28 t28 s28"],
    [29, 41, "Nagoya", "Guam", "31", "i18 i38 i50 c29 m29 e29 t29 s29"],
    [30, 43, "Pyongyang", "Mindanao", "35", "i41 i74 i77 r30 a30 e30 t30 s30 d30"],
    [31, 43, "Bangkok", "Burma", "Burma Area Army", "i58 i124 i138 m31 e31 t31 s31 d31"],
    [32, 39, "Tokyo", "Halmahera", "2", "i210 i211 i212 a32 e32 t32 s32 d32"],
    [33, 39, "Sendai", "Thailand", "Burma Area Army", "i213 i214 i215 m33 e33 t33 s33 d33"],
    [34, 39, "Osaka", "Jiujiang", "China Expeditionary Army", "i216 i217 i218 r34 a34 e34 t34 s34 d34"],
    [35, 39, "Tokyo", "New Guinea", "2", "i219 i220 i221 a35 e35 t35 s35 d35"],
    [36, 39, "Hirosaki", "New Guinea", "2", "i222 i223 i224 a36 e36 t36 s36"],
    [37, 39, "Kurume", "Thailand", "38", "i225 i226 i227 m37 e37 t37 s37"],
    [38, 39, "Nagoya", "New Britain", "8a", "i228 i229 i230 m38 e38 t38 s38 d38"],
    [39, 39, "Hiroshima", "Siping", "30", "i231 i232 i233 a39 e39 t39 s39"],
    [40, 39, "Zentsūji", "Nanchang", "China Expeditionary Army", "i234 i235 i236 c40 m40 e40 t40 s40 d40"],
    [41, 39, "Yongsan", "New Guinea", "18", "i237 i238 i239 m41 e41 t41 s41"],
    [42, 43, "Sendai", "Wakkanai", "5a", "i129 i130 i158 r42 a12 e42 t42 s42"],
    [43, 43, "Nagoya", "Saipan", "31", "i118 i135 i136 r43 a43 e43 t43 s43"],
    [44, 44, "Osaka", "Ibaraki", "51", "i92 i93 i94 a44 e44 t44 p44 s44 d44"],
    [46, 43, "Kumamoto", "Malaya", "7a", "i123 i145 i147 a46 e46 t46 s46"],
    [47, 43, "Hirosaki", "Jinan", "43", "i91 i105 i131 c47 m47 e47 t47 s47 d47"],
    [48, 40, "Nanning", "Timor", "16", "f1 f2 i47 r48 m48 e48 t48 s48 d48"],
    [49, 44, "Seoul", "Thailand", "Burma Area Army", "i106 i153 i168 c49 m49 e49 t49 s49"],
    [50, 44, "Taiwan", "Taiwan", "10a", "i301 i302 i303 r50 m50 e50 t50 s50 d50"],
    [51, 40, "Utsunomiya", "New Guinea", "18", "i66 i102 i115 r51 a14 e51 t51 s51 d51"],
    [52, 40, "Kanazawa", "Truk", "31", "i69 i107 i150 c52 m16 e52 t52 s52"],
    [53, 41, "Kyoto", "Burma", "Burma Area Army", "i119 i128 i151 r53 a53 e53 t53 s53 d53"],
    [54, 40, "Himeji", "Burma", "28", "i111 i121 i154 r54 a54 e54 t54 s54 d54"],
    [55, 40, "Zentsūji", "Cambodia", "38", "i112 i143 i144 c55 m55 e55 t55 s55 d55"],
    [56, 40, "Kurume", "Burma", "15", "i113 i146 i148 r56 a56 e56 t56 s56 d56"],
    [57, 40, "Hirosaki", "Fukuoka", "16a", "i52 i117 i132 a57 e57 t57 s57"],
    [58, 42, "Hankou", "Guangxi", "11", "j51 b92 b93 b94 b95 j52 b96 b106 b107 b108 v58 l58 s58"],
    [59, 42, "Jinan", "Hamhŭng", "34", "j53 b41 b42 b43 b44 j54 b45 b109 b110 b111 n59 v59 s59 l59"],
    [60, 42, "Central China", "Suzhou", "13", "j55 b46 b47 b48 b49 j56 b50 b112 b113 b114 g60 s60 v60 l60"],
    [61, 43, "Tokyo", "Shanghai", "13", "i101 i149 i157 n61 s61 v61 l61"],
    [62, 43, "Taiyuan", "Okinawa", "32", "j63 b11 b12 b13 b14 j64 b15 b21 b22 b23 s62 v62 l62"],
    [63, 43, "North China", "Mukden", "44", "j66 b77 b78 b79 b137 j67 b24 b25 b80 b81 n63 s63 v63 l63"],
    [64, 43, "Central China", "Changsha", "20", "j69 b51 b52 b53 b131 j70 b54 b55 b132 b133 s64 v64 l64"],
    [65, 43, "Luzhou", "Xuzhou", "13", "j71 b56 b57 b58 b59 j72 b60 b134 b135 b136 g65 s65 v65 l65"],
    [66, 44, "Taiwan", "Taiwan", "10a", "i249 i304 i305 n66 p66 v66 l66 s66 d66"],
    [68, 42, "Jiujiang", "Central China", "20", "j57 b61 b62 b63 b64 j58 b65 b115 b116 b117 s68 v68 l68"],
    [69, 42, "Linfen", "Jiading", "13", "j59 b82 b83 b84 b85 j60 b86 b118 b119 b120 g69 s69 v69 l69"],
    [70, 42, "Ningbo", "Jiaxing", "6", "j61 b102 b103 b104 b105 j62 b121 b122 b123 b124 g70 s70 v70 l70"],
    [71, 42, "Hunchun", "Taiwan", "10a", "i87 i88 i140 m71 e71 t71 s71"],
    [72, 44, "Sendai", "Fukushima", "11a", "i134 i152 i155 a72 e72 t72 p72 s72"],
    [73, 44, "Nagoya", "Toyohashi", "13a", "i196 i197 i198 a73 e73 t73 p73 s73 d73"],
    [77, 44, "Asahikawa", "Kagoshima", "16a", "i98 i99 i100 c77 m77 e77 t77 p77 s77 d77"],
    [79, 45, "Ranam", "Tumen", "3", "i289 i290 i291 c79 m79 e79 t79 s79"],
    [81, 44, "Utsunomiya", "Yūki", "36", "i171 i172 i173 a81 e81 t81 p81 s81 d81"],
    [84, 44, "Himeji", "Odawara", "53", "i199 i200 i201 a84 e84 t84 p84 s84 d84"],
    [86, 44, "Kurume", "Shibushi Bay", "57", "i187 i188 i189 a86 e86 t86 p86 s86 d86"],
    [88, 45, "Shikuka", "Southern Sakhalin", "5a", "i25 i125 i306 m88 e88 t88 s88 d88"],
    [89, 45, "Asahikawa", "Etorofu", "5a", "j3 b294 b295 b296 b297 b419 b420 j4 b421 b422 b423 b424 b460 b461 s89 d89"],
    [91, 45, "Shumshu", "Northern Kurils", "5a", "j73 b282 b283 b284 b285 b286 b287 j74 b288 b289 b290 b291 b292 b293 k11 s91 d91 v91 l91 p91"],
    [93, 44, "Kanazawa", "Japan", "36", "i202 i203 i204 c93 m93 e93 t93 p93 s93 d93"],
    [94, 44, "Malaya", "Malaya", "29", "i256 i257 i258 a94 e94 t94 s94 d94"],
    [96, 45, "Kurume", "Jeju", "58", "i292 i293 i294 n96 v96 s96"],
    [100, 44, "Mindanao", "Mindanao", "35", "j75 b163 b164 b165 b166 j76 b167 b168 b352 b353 g100 v100 s100 l100"],
    [101, 37, "Tokyo", "Central China", "11", "i101 i149 i103 i157 c101 a101 e101 t101"],
    [102, 44, "Visayas", "Visayas", "35", "j77 b170 b171 b172 b354 j78 b169 b173 b174 b355 g102 v102 s102 l102"],
    [103, 44, "Luzon", "Luzon", "14a", "j79 b175 b176 b178 b356 j80 b177 b179 b180 b357 g103 v103 s103 l103"],
    [104, 38, "Osaka", "Guangdong", "23", "i108 i137 i161 a104 e104 t104 s104"],
    [105, 44, "Luzon", "Luzon", "14a", "j81 b181 b182 b183 b185 j82 b184 b186 b358 b359 g105 v105 s105 l105"],
    [106, 38, "Kumamoto", "Kumamoto", "South China Area Army", "i113 i147 i123 i145 C106 a106 e106 t106"],
    [107, 44, "Manchuria", "Inner Mongolia", "44", "i90 i177 i178 r107 a107 e107 t107 o107 s107"],
    [108, 44, "Manchuria", "Manchuria", "3a", "i240 i241 i242 c171 a108 o108 s108 v108 l108 d108"],
    [109, 44, "Bonin Islands", "Bonin Islands", "Imperial General Headquarters", "j1 b303 b304 b305 b306 b307 b308 j2 b309 b310 b311 b312 b313 b314 g109 n109 v109 s109 i145 k26"],
    [110, 38, "Himeji", "Luoyang", "12", "i110 i139 i163 g110 v110 l110 s110"],
    [111, 44, "Manchuria", "Jeju", "58", "i243 i244 i245 g111 v111 s111 l111"],
    [112, 44, "Manchuria", "Hunchun", "3", "i246 i247 i248 a112 v112 s112 o112 l112"],
    [114, 44, "Linfen", "Shanxi", "1", "j83 b199 b200 b201 b202 j84 b381 b382 b383 b384 s114 g114 v114 l114"],
    [115, 44, "Central China", "Henan", "12", "j85 b26 b27 b28 b29 j86 b30 b385 b386 b387 l115 n115 s115"],
    [116, 38, "Kyoto", "Hengyang", "20", "i109 i120 i133 a122 e116 t116 s116 d116"],
    [117, 44, "Xinxiang", "Jilin", "44", "j87 b203 b204 b205 b206 j88 b388 b389 b390 b391 n117 v117 l117 s117"],
    [118, 44, "Shanxi", "Zhangjiakou", "13", "j89 b223 b224 b225 b226 j90 b392 b401 b402 b403 g118 v118 l118 s118"],
    [119, 44, "Hailar", "Manchuria", "4", "i253 i254 i255 r119 a119 e119 t119 o119 s119"],
    [120, 44, "Manchuria", "Seoul", "17a", "i259 i260 i261 g120 v120 s120 l120"],
    [121, 45, "Chenggaozi", "Jeju", "58", "i262 i263 i264 a121 e121 t121 s121"],
    [122, 45, "Xinglong", "Jilin", "1a", "i265 i266 i267 o122 a124 e122 s122 t122 d122"],
    [123, 45, "Manchuria", "Sunwu", "4", "i268 i269 i270 a123 e123 t123 o123 s123"],
    [124, 45, "Mudanjiang", "Ning’an", "5", "i271 i272 i273 a116 o124 s124 v124 l124"],
    [125, 45, "Heihe", "Tonghua", "30", "i275 i276 i388 a125 e125 t125 o125 s125"],
    [126, 45, "Dongan", "Yehe", "5", "i277 i278 i279 a126 o126 s126 v126 l126"],
    [127, 45, "Manchuria", "Tumen", "3", "i280 i281 i282 a127 o127 s127 v127 l127"],
    [128, 45, "Manchuria", "Manchuria", "3", "i283 i284 i285 a128 o128 s128 v128 l128"],
    [129, 45, "Daya Bay", "Guangzhou", "23", "j91 b98 b278 b279 b280 j92 b588 b589 b590 g129 v129 l129 s129"],
    [130, 45, "Guangdong", "Panyu", "23", "j93 b97 b99 b100 b277 j94 b281 b620 b621 b622 g130 l130 s130"],
    [131, 45, "Guangdong", "Anqing", "China Expeditionary Army", "j95 b591 b592 b593 b594 j96 b595 b596 b597 b598 g131 v131 l131 s131"],
    [132, 45, "Hubei", "Dangyang", "6a", "j97 b599 b600 b601 b602 j98 b603 b604 b605 b606 g132 v132 l132 s132"],
    [133, 45, "Guangxi", "Hangzhou", "6", "j99 b607 b608 b609 b610 j100 b611 b612 b613 b614 s133 v133 l133 g133"],
    [134, 45, "Jiamusi", "Fangzheng", "1a", "i365 i366 i367 a134 e134 t134 o134 s134"],
    [135, 45, "Manchuria", "Hengdaohezi", "5", "i368 i369 i370 a135 e135 t135 o135 s135"],
    [136, 45, "Haicheng", "Mukden", "3a", "i371 i372 i373 a136 e136 t136 o136 s136"],
    [137, 45, "Ranam", "South Hamgyong", "34", "i374 i375 i376 a137 e137 t137 o137 s137"],
    [138, 45, "Jilin", "Fushun", "30", "i377 i378 i379 a138 e138 t138 o138 s138"],
    [139, 45, "Jilin", "Dunhua", "1a", "i380 i381 i382 a139 e139 t139 o139 s139"],
    [140, 45, "Tokyo", "Kanagawa", "53", "i401 i402 i403 i404 g140 p140 l140 s140"],
    [142, 45, "Sendai", "Miyagi", "11a", "i405 i406 i407 i408 p142 l142 s142"],
    [143, 45, "Nagoya", "Shizuoka", "54", "i409 i410 i411 i412 p143 l143 s143"],
    [144, 45, "Osaka", "Wakayama", "15a", "i413 i414 i415 i416 g144 p144 l144 s144"],
    [145, 45, "Hiroshima", "Fukuoka", "56", "i417 i418 i419 i420 p145 l145 s145"],
    [146, 45, "Kumamoto", "Kagoshima", "40", "i421 i422 i423 i424 g146 p146 l146 s146"],
    [147, 45, "Asahikawa", "Mobara", "52", "i425 i426 i427 i428 g147 p147 l147 s147"],
    [148, 45, "Manchuria", "Changchun", "30", "i383 i384 i385 a148 e148 t148 o148 s148"],
    [149, 45, "Manchuria", "Harbin", "4", "i274 i386 i387 a149 o149 s149"],
    [150, 45, "Seoul", "South Jeolla", "17a", "i429 i430 i431 i432 p150 l150 s150"],
    [151, 45, "Utsunomiya", "Mito", "51", "i433 i434 i435 i436 p151 l151 s151"],
    [152, 45, "Kanazawa", "Chōshi", "52", "i437 i438 i439 i440 g152 p152 l152 s152"],
    [153, 45, "Kyoto", "Mie", "13a", "i441 i442 i443 i444 g153 p153 l153 s153"],
    [154, 45, "Hiroshima", "Miyazaki", "57", "i445 i446 i447 i448 g154 p154 l154 s154"],
    [155, 45, "Zentsūji", "Kōchi", "55", "i449 i450 i451 i452 p155 g155 l155 s155"],
    [156, 45, "Kurume", "Miyazaki", "57", "i453 i454 i455 i456 g156 p156 l156 s156"],
    [157, 45, "Hirosaki", "Aomori", "50", "i457 i458 i459 i460 p157 l157 s157"],
    [158, 45, "Manchuria", "Changchun", "11a", "i389 i390 i391"],
    [160, 45, "Pyongyang", "North Jeolla", "17a", "i461 i462 i463 i464 p160 l160 s160"],
    [161, 45, "Shanghai", "Nanjing", "13", "j101 b528 b475 b476 b477 j102 b478 b479 b480 b481 g161 v161 s161 l161"],
    [201, 45, "Tokyo", "Kunitachi", "36", "i501 i502 i503 a201 p201 v201 l201 s201"],
    [202, 45, "Sendai", "Takasaki", "36", "i504 i505 i506 a202 p202 v202 l202 s202"],
    [205, 45, "Hiroshima", "Kōchi", "55", "i507 i508 i509 a205 p205 v205 l205 s205"],
    [206, 45, "Kumamoto", "Hitoyoshi", "16a", "i510 i511 i512 m206 p206 v206 l206 s206"],
    [209, 45, "Kanazawa", "Tsubata", "36", "i513 i514 i515 m209 h209 p209 v209 l209 s209"],
    [212, 45, "Kurume", "Tsuno", "16a", "i516 i517 i518 m212 p212 v212 l212 s212"],
    [214, 45, "Utsunomiya", "Utsunomiya", "36", "i519 i520 i521 a214 p214 v214 l214 s214"],
    [216, 45, "Kyoto", "Uto", "16a", "i522 i523 i524 a216 p216 v216 l216 s216"],
    [221, 45, "Nagano", "Kashima", "51", "i316 i317 i318"],
    [222, 45, "Hirosaki", "Iwate", "11a", "i307 i308 i309"],
    [224, 45, "Hiroshima", "Hiroshima", "54", "i340 i341 i342"],
    [225, 45, "Osaka", "Tatsuno", "15a", "i343 i344 i345"],
    [229, 45, "Kanazawa", "Tsubata", "13a", "i334 i335 i336"],
    [230, 45, "Tokyo", "Okayama", "59", "i319 i320 i321"],
    [231, 45, "Hiroshima", "Yamaguchi", "59", "i346 i347 i348"],
    [234, 45, "Tokyo", "Yōkaichiba", "52", "i322 i323 i324"],
    [303, 45, "Nagoya", "Sendai", "40", "i337 i338 i339"],
    [308, 45, "Hirosaki", "Noheji", "50", "i310 i311 i312"],
    [312, 45, "Kurume", "Imari", "56", "i358 i359 i360"],
    [316, 45, "Kyoto", "Isehara", "53", "i349 i350 i351"],
    [320, 45, "Seoul", "Busan", "17a", "i361 i362 i363 v320 s320 l320"],
    [321, 45, "Tokyo", "Ōshima", "12a", "i325 i326 i327 g321 v321 s321 l321 b670"],
    [322, 45, "Sendai", "Ōgawara", "11a", "i313 i314 i315"],
    [344, 45, "Zentsūji", "Sukumo", "55", "i352 i353 i354"],
    [351, 45, "Utsunomiya", "Fukuma", "56", "i328 i329 i330"],
    [354, 45, "Tokyo", "Maruyama", "Tokyo Bay Group", "i331 i332 i333"],
    [355, 45, "Himeji", "Himeji", "54", "i355 i356 i357"]
  ];
  const types={
    i:["inf","Infantry Regiment","reg"],b:["inf","Independent Infantry Battalion","bn"],
    u:["inf","Independent Infantry Regiment","reg"],f:["inf","Taiwan Infantry Regiment","reg"],
    z:["inf","China Garrison Infantry Regiment","reg"],x:["inf","Mixed Regiment","list"],
    a:["art","Field Artillery Regiment","reg"],m:["mountain","Mountain Artillery Regiment","reg"],
    h:["heavy","Mortar Regiment","list"],r:["recon","Reconnaissance Regiment","reg"],
    k:["armor","Tank Regiment","reg"],c:["cav","Cavalry Regiment","reg"],
    C:["cav","Cavalry Battalion","list"],e:["pioneer","Engineer Regiment","reg"],
    t:["train","Transport Regiment","reg"],w:["inf","Mobile Infantry Regiment","reg"],
    A:["art","Mobile Artillery Regiment","reg"],P:["inf","Raiding Regiment","reg"],
    F:["inf","Glider Infantry Regiment","reg"],G:["inf","Guards Infantry Regiment","reg"],
    E:["pioneer","Engineer Battalion","bn"],T:["train","Transport Battalion","bn"]
  };
  const detachments={
    d:["medical","Medical Unit"],g:["art","Artillery Unit"],s:["signal","Signal Unit"],
    q:["recon","Reconnaissance Unit"],v:["pioneer","Engineer Unit"],l:["train","Transport Unit"],
    p:["art","Antitank Unit"],n:["heavy","Mortar Unit"],o:["inf","Raiding Unit"],
    y:["armor","Tank Unit"],M:["train","Maintenance Unit"],H:["art","Antiaircraft Unit"]
  };
  const ordinal=n=>n+((n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const wiki=page=>"https://ja.wikipedia.org/wiki/"+page;
  const naf=["George Nafziger · Japanese infantry divisions, 1939–1945","https://www.generalstaff.org/NAF/Pt_I_1939-1940/939jxaa.pdf"];
  const stationTable=["Japan Center for Asian Historical Records · standing Army station table, 1935","https://www.jacar.archives.go.jp/das/meta/C12121123700"];
  const handbook=["US War Department · Handbook on Japanese Military Forces, 1942, division listings","https://upload.wikimedia.org/wikipedia/commons/a/a4/TM_30-480_Handbook_On_Japanese_Military_Forces%2C_1942_%28IA_1942TM30-480%29.pdf#page=27"];
  const register=["Japanese Army · directory of divisions and formation districts",wiki("大日本帝国陸軍師団一覧")];
  const record=(ja,name)=>[name+" · unit history and subordinate formations (Japanese)",wiki(ja+(ja==="第321師団"||ja==="第1挺進集団"?"":"_(日本軍)"))];
  const command=code=>/^\d+a?$/.test(code)?ordinal(parseInt(code,10))+(code.endsWith("a")?" Area Army":" Army"):code;

  // Last year in the earlier organization, followed by its brigade assignments.
  // A regiment detached permanently for another division drops out at transfer.
  const earlier={
    1:[39,"j1 i1 i49 j2 i3 i57 c1 a1 e1 t1 s1"],
    2:[39,"j3 i4 i29 j15 i16 i30 c2 a2 e2 t2 s2"],
    3:[40,"j5 i6 i68 j29 i18 i34 c3 a3 e3 t3 s3"],
    4:[39,"j7 i8 i70 j32 i37 i61 c4 a4 e4 t4 s4"],
    5:[41,"j9 i11 i41 j21 i21 i42 c5 a5 e5 t5 s5"],
    6:[39,"j11 i13 i47 j36 i23 i45 c6 a6 e6 t6 s6"],
    7:[39,"j13 i25 i26 j14 i27 i28 c7 a7 e7 t7 s7"],
    8:[38,"j4 i5 i31 j16 i17 i32 c8 a8 e8 t8 s8"],
    9:[39,"j6 i7 i35 j18 i19 i36 c9 m9 e9 t9 s9"],
    10:[39,"j8 i39 i40 j33 i10 i63 c10 a10 e10 t10 s10"],
    11:[38,"j10 i12 i22 j22 i43 i44 c11 m11 e11 t11 s11"],
    12:[39,"j12 i14 i24 j24 i46 i48 c12 a24 e18 t18 s12"],
    13:[41,"j26 i58 i116 j103 i65 i104 C17 m19 e13 t13 s13"],
    14:[39,"j27 i2 i59 j28 i15 i50 c18 a20 e14 t14 s14"],
    16:[38,"j19 i9 i20 j30 i33 i38 c20 a22 e16 t16 s16"],
    18:[40,"j23 i55 i56 j35 i114 i124 C22 m18 e12 t12 s18"],
    19:[42,"j37 i73 i74 j38 i75 i76 c27 a25 e19 s19"],
    20:[42,"j39 i77 i78 j40 i79 i80 c28 a26 e20 t20 s20"],
    101:[40,"j101 i101 i149 j102 i103 i157 c101 a101 e101 t101"],
    104:[40,"j107 i108 i170 j132 i137 i161 a104 e104 t104 s104"],
    106:[40,"j111 i113 i147 j136 i123 i145 C106 a106 e106 t106"],
    108:[40,"j25 i117 i132 j104 i52 i105 C108 a108 e108 t108"],
    109:[39,"j31 i69 i107 j118 i119 i136 C109 m109 e109 t109"],
    110:[41,"j108 i139 i140 j133 i110 i163 g110 v110 l110 s110"],
    114:[39,"j127 i102 i66 j128 i115 i150 C18 a120 e114 t114"],
    116:[41,"j119 i109 i120 j130 i133 i138 a122 e116 t116 s116"]
  };
  const original={108:"Hirosaki",109:"Kanazawa",114:"Utsunomiya"};
  const closed={101:40,106:40,108:40,109:39,114:39,43:44};
  function parse(spec,n,guards=false){
    const groups=[],support=[];
    let brigade,lastRole;
    for(const token of spec.split(" ")){
      const role=token[0],short=token.slice(1);
      if(role==="j"){
        const name=[109,89].includes(n)&&Number(short)<5?"Mixed":guards?"Guards Infantry":"Infantry";
        brigade={level:"brigade",kind:"inf",short,title:ordinal(short)+" "+name+" Brigade",units:[]};
        groups.push(brigade);
        continue;
      }
      const direct="ibufzxkwPGF".includes(role);
      const [kind,arm,level="list"]=types[role]||detachments[role];
      const title=types[role]?ordinal(short)+" "+(guards&&role!=="G"?"Guards ":"")+arm:arm;
      const unit={kind,level,title,short};
      if(direct){
        const attached=brigade?.level&&((n===109&&brigade.short==="2"&&role==="i")||role==="k");
        const separate=!brigade?.level&&lastRole!==role&&"kFw".includes(role);
        if(!brigade||attached||separate){
          brigade={title:role==="k"?"Tank regiments":role==="w"?"Mobile infantry":role==="P"?"Raiding regiments":role==="F"?"Glider infantry":"Infantry",units:[]};
          groups.push(brigade);
        }
        brigade.units.push(unit);
        lastRole=role;
      }else support.push(unit);
    }
    if(support.length)groups.push({title:"Divisional troops",units:support});
    return groups;
  }
  const niehorster=page=>["Leo Niehorster · Japanese division tables, 8 December 1941",
    "https://niehorster.org/014_japan/41-12-08_army/ija_divs/_div_"+page+".html"];
  function line(row,y){
    const [n,raised,home,last,superior,normal]=row;
    const first=original[n]&&y<=closed[n];
    if(!first&&(y<raised||!original[n]&&y>closed[n]))return;
    const closing=y===closed[n]?({101:"February",106:"April",108:"February",109:"December",114:"July",43:"July"})[n]:"";
    const name=ordinal(n)+" Division",ja="第"+n+"師団";
    const place=first?original[n]:home;
    const sources=[record(ja,name),register];
    const notes=[];
    const old=earlier[n]&&y<=earlier[n][0];
    let units=old?earlier[n][1]:normal;
    if(old&&n<=20&&![13,18].includes(n))sources.push(stationTable);
    if(old)sources.push(handbook);
    if(!first&&y>=39&&n<=140)sources.push(naf);
    if(y===41)sources.push(niehorster([3,5,13,18,19,20,110,116].includes(n)?"4-rgt-a":
      [15,17,21,22,26,27,32,33,34,35,36,37,38,39,40,41,104].includes(n)?"3-rgt-s":"3-rgt-a"));
    if(y===41){
      units=({
        5:"j9 i11 i41 j21 i21 i42 r5 a5 e5 t5 s5 y5",
        18:"j23 i55 i56 j35 i114 i124 r22 m18 e12 t12 s18",
        19:"j37 i73 i74 j38 i75 i76 r19 a15 m25 e19 t19 s19",
        20:"j39 i77 i78 j40 i79 i80 r20 a26 e20 t20 s20",
        110:"j108 i139 i140 j133 i110 i163 c110 a110 e110 t110 s110",
        116:"j119 i109 i120 j130 i133 i138 c120 a122 e116 t116 s116"
      })[n]||units;
    }
    if(n===20&&y===40)units=units.replace("c28","r20");
    if(n===20&&y>=42)units=units.replace(" c28","").replace("a26","m26");
    if(n===23&&y>=41)units=units.replace("a13","a17");
    if(n===12&&y===41)units+=" r12";
    if(n===14&&y===41)units=units.replace("c18","r14");
    if(n===36&&y===41)units=units.replace("a36","m36");
    if(n===39&&y===41)units+=" r39";
    if(n===104&&y===41)units+=" c104";
    if(n===124)notes.push("The formation history gives two numbers for the field artillery regiment. This chart follows Nakayama’s identification of the 116th. The 124th also appears on the roster of the 122nd Division.");
    if(n===224)notes.push("The 340th Infantry Regiment helped care for Hiroshima residents in the immediate aftermath of the atomic bombing.");
    if(n===158)notes.push("The Army ordered formation on 10 August around officer and NCO trainees in Manchuria. The division had yet to complete its organization when Japan surrendered. The charts show the intended structure.");
    if(y===40&&[56,57].includes(n))notes.push("The Army raised this division in July. Some regiment numbers had belonged to a formation demobilized earlier in the year.");
    if(n===23&&y===39){
      notes.push("The division fought at Nomonhan on the Mongolian–Manchurian frontier. Its original artillery regiment was the 13th.");
      sources.push(["Edward Drea · Nomonhan, U.S. Army Combat Studies Institute","https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Drea-Nomonhan.pdf"]);
    }
    if(n===18&&y===41)notes.push("The 35th Brigade headquarters and 124th Infantry formed the Kawaguchi Detachment. They appear with their parent division here and operated separately in the opening Pacific campaigns.");
    if(n===26&&y===37)notes.push("The Army organized this early triangular division around three independent infantry regiments for operations in northern China.");
    if(n===17&&y>=44){
      units=units.replace("i81","x2 x6");
      notes.push("The 81st Infantry went to Bougainville. In July 1944 the detached force became part of the 38th Independent Mixed Brigade.");
    }
    if(n===38&&y>=44)units=units.replace("i230","x3");
    if(n===46&&y>=44)units=units.replace(" i145","");
    if(n===109&&y>=44)notes.push("The division covered the Bonin Islands. The 1st Mixed Brigade served on Chichi Jima and the 2nd on Iwo Jima. The chart includes reinforcements to the island garrisons.");
    if(n===129){
      notes.push("The chart omits a disputed battalion in the 92nd Brigade. Japanese archive records place the 100th Independent Infantry Battalion with the neighboring 130th Division.");
      sources.push(["JACAR · 130th Division, China Expeditionary Army","https://www.jacar.go.jp/exhibition/glossary/term/0100-0040-0080-0010-0010-0050-0030.html"]);
    }
    if(n===29&&y===45){
      notes.push("The main force fell on Guam in 1944. Survivors continued fighting into 1945. The chart preserves the earlier divisional organization.");
      sources.push(["JACAR · 29th Division and the surrender on Guam","https://jacar.go.jp/english/exhibition/glossary_en/term/0100-0040-0110-0010-0010-0010.html"]);
    }
    if(n===43&&y===44)notes.push("The division fought on Saipan in 1944. The roster shows its organization before the destruction of its main force.");
    if(y===45&&[1,16,19,23,24,26,62,109].includes(n))notes.push("Fighting had destroyed or dispersed major elements of this division by the end of the war. The roster shows the parent organization before those losses.");
    if(y===closed[n]&&n!==43)notes.push("The Army dissolved this formation in 19"+y+". The roster shows its organization before demobilization.");
    if(original[n]&&!first)notes.push("The Army reused this division number in 1944 after the original division disbanded in 19"+closed[n]+". The two rosters cover separate mobilizations.");
    if(y===45)notes.push("The division formed in the "+place+" area. Its last recorded higher command was "+(superior==="Imperial General Headquarters"?"":"the ")+command(superior)+".");
    else if(old)notes.push("The four infantry regiments formed two brigades. The station identifies the division’s organizing district. Field detachments could serve elsewhere.");
    else if(earlier[n]&&earlier[n][0]+1===y)notes.push("Compare the preceding year to follow the change from two infantry brigades to three infantry regiments.");
    else notes.push("The division organized in the "+place+" area. Its regiments could serve elsewhere on detached duty.");
    notes.push("The chart follows the principal units of this wartime organization. Support elements draw on the divisional history and may reflect a later return. Detachments and losses changed actual strengths.");
    const groups=parse(units,n);
    if(n===18&&y===41)groups[1].units[1].note="Kawaguchi Detachment";
    if(n===26)groups[1].units[0].title="11th Independent Field Artillery Regiment";
    return {id:"div"+n,kind:"inf",number:String(n),level:"division",title:name,japanese:ja,
      date:closing?closing+" 19"+y:y===40&&[56,57].includes(n)?"July 1940":"19"+y,station:y===45?last:"Base · "+place,notes,sources,groups};
  }

  function guards(n,y){
    const number=n||"",title=n?ordinal(n)+" Guards Division":"Imperial Guards Division";
    const japanese="近衛"+(n?"第"+n:"")+"師団";
    const sources=[record(n?japanese:"近衛第2師団",title),naf,stationTable,
      ["Guards Mixed Brigade · detached regiments","https://en.wikipedia.org/wiki/Guards_Mixed_Brigade"]];
    const spec=[
      y<=38?"j1 G1 G2 j2 G3 G4 c1 a1 E1 T1":y===39?"G3 G4 a1 e1 t1 s1":"G3 G4 G5 r1 a1 e1 t1 s1",
      "G1 G2 G6 G7 c1 a1 e1 t1 s1","G3 G4 G5 r2 a2 e2 t2 s2 d2","G8 G9 G10 a3 e3 t3 s3 p3 d3"
    ][n];
    const notes=[
      y<=38?"Tokyo provided the Imperial Guard’s two infantry brigades.":"The 1st and 2nd Guards Infantry left with the Guards Mixed Brigade in 1939. The remaining division was redesignated the 2nd Guards Division in 1943.",
      "The Army organized the 1st Guards Division in Tokyo in June 1943 around the returning Guards Mixed Brigade.",
      "The existing Guards Division became the 2nd Guards Division in June 1943. It remained in Sumatra with the 25th Army.",
      "The Army raised the 3rd Guards Division in July 1944 for the defense of Japan."
    ];
    if(y===41)sources.push(niehorster("3-rgt-a"));
    if(n===1)sources.push(["7th Guards Infantry Regiment · organization in Tokyo, June 1943",wiki("近衛歩兵第7連隊")]);
    return {id:"guards"+number,number:"G"+number,kind:"guards",title,japanese,level:"division",
      date:"19"+y,station:n===2?"Sumatra":n===3?"Japan":"Base · Tokyo",
      sources,notes:n===1?[notes[n],"The Japanese divisional history also lists the 7th Guards Infantry, which served in Tokyo. Nafziger lists only the 1st, 2nd and 6th Regiments."]:[notes[n]],groups:parse(spec,0,true)};
  }
  function tank(n,y){
    const title=ordinal(n)+" Tank Division",japanese="戦車第"+n+"師団";
    const spec=["",
      (y<44?"k1 k5 k3 k9 q1 H1 ":"k1 k5 ")+"w1 A1 p1 v1 M1 l1 s1",
      (y<44?"k6 k7 k10 k11 q2 H2 ":"k6 k7 k10 ")+"w2 A2 p2 v2 M2 l2",
      (y<44?"k8 k12 k13 k17 ":y===44?"k12 k13 k17 ":"k13 k17 ")+"w3 A3 p3 q3 H3 v3 M3 l3",
      "k28 k29 k30 H4 s4 M4 l4"
    ][n];
    const sources=[record(japanese,title),register];
    if(n===3)sources.push(["3rd Tank Division · detachment of the 8th and 12th Tank Regiments","https://en.wikipedia.org/wiki/3rd_Tank_Division_(Imperial_Japanese_Army)"]);
    const notes=["",
      "The 3rd and 9th Tank Regiments left in 1944. The remaining regiments returned to Japan for home defense.",
      "The Army sent the 11th Tank Regiment north to the Kurils in 1944. The remaining tank regiments deployed to Luzon.",
      "The division took part in Operation Ichi-gō in China in 1944. The 8th and later the 12th Tank Regiments left for separate assignments.",
      "The Army raised three tank regiments for this home defense division at Narashino."
    ];
    const stations=["",y<45?"Manchuria":"Japan",y<44?"Manchuria":"Luzon","China","Narashino"];
    return {id:"tank"+n,number:String(n),kind:"armor",title,japanese,level:"division",station:stations[n],
      date:"19"+y,groups:parse(spec,n),sources,notes:[notes[n],"Mobile infantry and artillery diagrams use the standard branch models."]};
  }
  function airborne(y){
    const title="1st Raiding Group",japanese="第1挺進集団";
    const groups=parse("P1 P2 F1 F2 y1 H1 v1 s1 M1",1);
    groups[0].title="1st Raiding Brigade";
    groups.splice(1,0,{title:"2nd Raiding Brigade",units:parse("P3 P4",1)[0].units});
    groups.push({title:"Air transport",units:[1,2].map(n=>({title:ordinal(n)+" Raiding Flying Regiment",short:String(n),level:"list",kind:"air"}))});
    return {id:"airborne1",number:"1",kind:"airborne",title,japanese,level:"division",station:"Kawaminami",
      date:y===44?"Late 1944":"1945",groups,sources:[record(japanese,title),register],
      notes:["The Army brought parachute, glider and aviation units together in a division-sized raiding command. The chart shows the parent organization, including units deployed separately.","The infantry diagrams illustrate the subordinate combat formations. Airborne units had different strengths and equipment."]};
  }
  window.JPWartime=year=>{
    const y=Number(year)-1900;
    if(!Number.isInteger(y)||y<37||y>45)return [];
    const result=(y<43?[0]:y===43?[1,2]:[1,2,3]).map(n=>guards(n,y));
    for(const row of formations){
      const division=line(row,y);
      if(division)result.push(division);
    }
    if(y>=42)for(let i=1;i<=(y>=44?4:3);i++)result.push(tank(i,y));
    if(y>=44)result.push(airborne(y));
    return result;
  };
})();
