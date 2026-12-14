// Media IDs resolve through dichat-media.js. Article links retain the supplied QR order.
const dcBase = 'assets/dichat/';
const dcIndustries = [
 'Hospitality|酒店|酒店','Retail & Shopping Malls|零售与购物中心|零售與商場',
 'Fashion & Lifestyle|时尚与生活方式|時尚與生活風格','Finance & FinTech|金融与金融科技|金融與金融科技',
 'Education|教育|教育','Real Estate|房地产|地產'
];
const dcClients = [
 {id:'sheraton',name:'Sheraton Hong Kong Tung Chung Hotel',sector:0,logo:[604,'335 105 330 207'],
 job:'I paired animated Christmas scenes with dining photography and laid out the hotel’s New Year offers.|我把圣诞动图和餐饮摄影编排成长图文，并设计新年住宿和餐饮推广内容。|我將聖誕動圖和餐飲攝影編排成長圖文，並設計新年住宿及餐飲推廣內容。',
 links:["https://mp.weixin.qq.com/s/XtfLMIq8sd_bHnrtgq6_AQ","https://mp.weixin.qq.com/s/ahivMZ91n9i_Du3EzqYJbg","https://mp.weixin.qq.com/s/NOs3o9huSCFgAzk8HpJEbw"],
 stories:[
 {title:'Christmas at the hotel|圣诞浓度播报|聖誕濃度播報',parts:[573,575,577,578,580,582,{swap:[586,587]},589,591,593,595]},
 {title:'A new year in Tung Chung|新年东涌之旅|新年東涌之旅',parts:[889,787,788,789,790,791,792,794,795,797,798,799,800,803,806,807]},
 {title:'Festive dining · Photo story|新春餐饮 · 小绿书|新春餐飲 · 小綠書',parts:[1205,{swap:[1207,1208,1209,1210]},1206]}]},
 {id:'four',name:'Four Points by Sheraton Hong Kong, Tung Chung',sector:0,logo:[2162,'335 122 332 280'],
 job:'I designed a maple leaf route guide, animated holiday features and a Lunar New Year dining sequence.|我以枫叶为入口设计赏枫路线，制作节日动图和新春餐饮图文。|我以楓葉為入口設計賞楓路線，製作節日動圖及新春餐飲圖文。',
 links:["https://mp.weixin.qq.com/s/n5eD62GA0wAFFR2stsAzpg","https://mp.weixin.qq.com/s/cD7UN0me94kzkFxhF7ArKg","https://mp.weixin.qq.com/s/3kZq7Gnbup_TOa4AeB7bZQ"],
 stories:[
 {title:'Autumn walks|赏枫路线|賞楓路線',parts:[2176,2170,{map:2148,leaves:[2442,2444,2445,2446]},2171,{swap:[2203,2204]}]},
 {title:'A holiday offline|不为发圈的假期|不為發圈的假期',parts:[2311,2313,2314,2315,2318,2319,2320,2321,2322,2325,2328,2329,2330]},
 {title:'Lunar New Year|新春团圆宴|新春團圓宴',parts:[2003,2004,{swap:[2005,2006,2007,2008,2009]},2010,2011]}]},
 {id:'times',logo:['times'],sector:1,name:'Times Square Hong Kong',mark:'Times Square',
 job:'I designed a Christmas invitation and styled gift and fashion edits for social feeds.|我设计了圣诞邀请函，把商场的节日装置、穿搭与礼物推荐编排成社交图集。|我設計了聖誕邀請函，將商場的節日裝置、穿搭與禮物推介編排成社交圖集。',
 links:['https://mp.weixin.qq.com/s/4um7SvCpJTt9L8MrbUwF6A'],
 stories:[{title:'Christmas invitation|圣诞邀请函|聖誕邀請函',invite:1262,parts:[1263,1264,{swap:[1393,1265,1390]},1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1286]}],
 feed:true,series:[
 ['Lunar New Year · Gifts|新春好礼|新春好禮',[1455,1448,1451,1445,1449,1450,1452,1403]],
 ['Jewellery & accessories|珠宝与配饰|珠寶與配飾',[1415,1416,1417,1418,1420,1569]],
 ['Around the mall|商场漫游|商場漫遊',[1434,1431,1432,1433,1446,1438,1439,1440,1441]],
 ['The Pink Christmas',[1469,1468,1464,1465,1466,1467,1470]],
 ['Jellycat',[1558,1561,1550,1551,1553,1555,1557]]]},
 {id:'plaza',logo:['plaza'],sector:1,name:'Tsuen Wan Plaza',platform:'Digital posters|数字海报|數碼海報',
 job:'I designed seasonal covers and promotional banners for dining and shopping campaigns.|我为节日活动、餐饮和购物推广设计封面与横幅。|我為節日活動、餐飲及購物推廣設計封面與橫幅。',series:[
 ['Seasonal covers|节日封面|節日封面',[2484,2485,2486]],
 ['Dining & shopping|餐饮与购物|餐飲與購物',[2504,2509,2553,2574]],
 ['Lunar New Year|新春活动|新春活動',[2518]]]},
 {id:'agnes',sector:2,name:'agnès b.',logo:[139],job:'I built fashion and jewellery stories around Valentine’s Day and Lunar New Year.|我围绕情人节与新春，设计服装、配饰与珠宝系列图文。|我圍繞情人節與新春，設計服裝、配飾與珠寶系列圖文。',feed:true,series:[
 ['Art prints|艺术印花|藝術印花',[212,215,216,213]],
 ['Holiday treats & gifts|节日甜点与礼赠|節日甜點與禮贈',[99,103,104,105,95,96,97,98]],
 ['Handbags & letters|包袋与手写信|手袋與手寫信',[61,62,63,64]],
 ['Valentine’s Day|情人节|情人節',[48,42,43,44,45,46]],
 ['Winter styling|冬日穿搭|冬日穿搭',[82,78,79,80,81]],
 ['Lunar New Year|新春系列|新春系列',[84,85,86,87,88]]]},
 {id:'sport',sector:2,name:'SPORT b.',logo:[483],job:'I combined lookbook photography and product cutouts for children’s wear, collaborations and winter outfits.|我用造型照与单品拼贴呈现童装、联名系列及冬季穿搭。|我用造型照與單品拼貼呈現童裝、聯乘系列及冬季穿搭。',feed:[347,336,337,340,341,342,355,350,351,352,353,451,452,453,454,455,456]},
 {id:'aspire',logo:['aspire', '40 220 1920 560'],sector:3,name:'Aspire',job:'I split a guide to multi-currency accounts and international payments into illustrated steps.|我把多币种账户与跨境收款流程拆成分步图解。|我將多幣種帳戶與跨境收款流程拆成分步圖解。',gallery:[2,8,9,10,11,12,13,3,4,5]},
 {id:'mr',sector:3,name:'Mr. Card 卡先生',job:'I laid out a Hong Kong credit card guide by spending occasion and reward type.|我按消费场景和回赠类别编排香港信用卡指南。|我按消費場景和回贈類別編排香港信用卡指南。',gallery:[3007,3009,3010,3011]},
 {id:'v',logo:['v', '89 89 249 290'],sector:5,name:'V Group · Castle One by V',job:'I laid out a residential tour of Castle One by V, from the entrance to apartment interiors.|我为 Castle One by V 编排住宅导览图集，从入口展示到公寓内部。|我為 Castle One by V 編排住宅導覽圖集，從入口展示到公寓內部。',feed:true,series:[['Photo campaign|拍照打卡赢住宿|拍照打卡贏住宿',['v-event']],['Castle One by V',[24,25,26,27,28,29]]]},
 {id:'fleming',sector:0,name:'The Fleming',logo:[2454,'163 150 575 263'],platform:'Animated greeting|动态贺卡|動態賀卡',job:'I animated a nautical rope into a snake for the hotel’s Lunar New Year greeting.|我用航海绳索勾勒蛇形，制作酒店的新春动态贺卡。|我以航海繩索勾勒蛇形，製作酒店的新春動態賀卡。',gallery:[2470]},
 {id:'langham',logo:['langham', '264 193 672 244'],sector:1,name:'Langham Place',platform:'Illustrated poster|插画海报|插畫海報',job:'I paired Cantonese office slang with an illustrated afternoon at work.|我用粤语职场俚语和办公室插画，设计了「三点几啦」主题海报。|我用廣東話職場俚語配搭辦公室插畫，設計了「三點幾啦」主題海報。',gallery:['lp-art']},{id:'hkust',logo:['hkust', '320 610 2360 780'],sector:4,name:'HKUST',platform:'Campus social series|校园社交图文|校園社交圖文',job:'I designed a cover and five campus stories about finding friends at HKUST.|我为科大「找搭子」系列设计了封面和五张校园生活图文，从结伴吃饭到一起练外语。|我為科大「找搭子」系列設計了封面和五張校園生活圖文，從結伴吃飯到一起練外語。',gallery:['ust0','ust1','ust2','ust3','ust4','ust5']}
];
