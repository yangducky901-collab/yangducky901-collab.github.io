/* 词库数据：专业英语.xlsx 三个子表 276 条 + 皮革/毛皮术语汇总 PDF 723 条 = 999 条 */
const RAW = {
'补充': `肉感|round|
耐光、耐热性能|Light Fastness & Heat Fastness|
回潮，补水|rehydration|
伸展|stretch|
合成鞣剂（简称）|Syntans|`,
'涂饰': `皮胚|Crust|
静置过夜|rest overnight|
绷板|toggling|
振软|staking|
丰满度|Fullness|Q爽、厚实、弹
表面触感|touch feel|有很多种
柔软度|softness|软
绵泡感|spongy feel （Sponginess）|绵软、回弹
辊涂|Roller|
磨革|Buffing|
平细度|smoothness|
封底|sealer coat|
底浆|Base Coat|
渗透性|permeability|
压花|embossing|
摔软|milling|
面浆（中涂）|medium coat|
综合树脂|compact resin|
中和|neutralise|
摔亮顶|Glossy Top|
顶涂（光油）|Top Coat|
配方|Formula|
物 性|Physical|
擦|rub|
硝化棉|Nitrocellulose Lacquer|
漆皮|patent leather|
填充（涂饰）|Impregnation|
填充(水场)|fill|
真空|Vacuum|
刮补|patch|
粒面|Grain side|
肉面|Flesh side|
烫光|iron finish|
气泡|bubbles|
鱼眼|fish eyes|
修面纳帕|Corrected Nappa|
补伤膏|Stucco|
辊补伤|Roller Stucco|
振软|staking|
刷涂|pad|
压毛孔板|Hair seling|
喷砂|sandblast|
自然摔|Floater|
细毛孔纹|fine pore grain|
说明书|Catalogue|
毛孔|pores|
苯胺涂饰|Aniline finish|
半苯胺涂饰|Semi-Aniline finish|
全涂料涂饰|Pigmented finish|
酪素涂饰|Casein finish|
树脂涂饰|Resin finish|
硝化棉涂饰|NC finish|
醋酸棉涂饰|CAB finish|
聚氨酯涂饰|PU finish|
漆革涂饰|Patent finish|
喷涂涂饰法|Spray|
滚筒涂饰法|Roller Coating|
帘幕涂饰法|Curtain Coating|
刷涂涂饰法|Padding|
贴箔涂饰法|Foil Transfer|
贴膜涂饰法|Lamination finish|
丝印涂饰法|Silk screen printing|
高光|High gloss|
中光|Medium gloss|
消光|Matt / Dull|
丝绒感|Silky|
油感|Oily|
蜡感|Waxy|
滑感|Smooth|
滞感|Grabby|
起皮机|Splitting machine|
挤水机|Samming machine|
削里机|Shaving machine|
再鞣鼓|Coloring Drum|
鞣制鼓|Tanning Drum|
伸展机|Setting out machine|
真空干燥机|Vacuum dry machine|
快夹皮机|Quick toggle machine|
打软机|Staking machine|
滚轮压花机|Roller press machine|
直立压花机|Vertical press machine|
手涂机|Padding machine|
喷漆台|Spray machine|
刷油机|Season machine|
烫平机|Iron machine|
磨皮机|Buffing machine|
磨光机|Polish machine|
量皮机|Measuring machine|
划槽 (半边鼓)|Paddle|
湿夹皮机|Wet toggle machine|
印刷机|Dubbois|
厚度计|Gauge|
海绵|Sponge|
抗拉|Tensile Strength|
延伸|Elongation|
撕裂|Tongue tear|
爆破|Bursting strength|
油含量|Oil content|
曲折|Bally flex|
染色坚牢度|Color fastness|
摩擦|Crocking|
耐光性|Light resistant|
掉漆|Finish adhesion|
耐热|Heating resistant|
磨耗|Taber abrasion|
收缩|Shrinkage|
动态防水曲折|Measure Flex|
静态吸水|Static water absorption|
厚度|Thickness, Substance|
擦|Wipe rag|
测试封销涂|Sealed|
拆包|Unpack|
选皮|Sorting|
起皮|Splitting|
挤水|Samming|
削里|Shaving|
修边|Trimming|
再鞣|Retan|
染色|Coloring|
加脂|Fatliquoring|
马挂|Horse up|
伸展|Setting out|
真空干燥|Vacuum dry|
夹皮|Toggle|
吊干|Hang dry|
湿度|Moisture|
打软|Staking|
滚轮压花|Roller press|
磨面|Buffing|
品管确认|Quality Confirm|
底漆|Base coat|
手涂|Padding, Swabbing|
喷漆|Spray coat|
光油|Top coat|
调色|Stain|
刷油|Oiling off|
封销涂|Sealing|
烫平|Iron|
压平板|Plating|
磨砂轮|Sand roller|
摔鼓|Milling|
背油回湿|Wet back|
对色|Color matching|
检验|Inspection|
量皮|Measuring|
压花|Embossing|
包装|Packing|
血管|Vein|
烙印|Brand|
疥癣|Mange (Scrabs)|
癣，金钱癣|Ringworm|
痘疤|Manure damage|
痘痕|Pock (Pitts)|
刺痕 (裂面和愈合痕)|Scratches (Both open and healed)|
烂坏|Decomposition|
虫斑 (孔)|Grub|
肿瘤疣|Wart|
喷点|Speckle|
裂漆|Finish crack (Cracking)|
破洞|Hole|
刺伤|Scratch|
蛀孔|Pits|
发霉|Moldy|
白斑|Insect bite|
破皮|Grain damage|
刀伤|Cut|
腿部破碎|Split damage|
铬斑|Chrome Stain|
红斑|Red dirt|
烙印重|Heavy brand|
色差|Color difference|
吐盐|Salting out|
片皮太薄|Split weight too thin|
严重吐盐|Heavily salting out|
轻微发霉|Slightly moldy somewhat moldy|
蓝湿皮|Wet blue|
胚革|Crust|
成品皮|Finished leather|
在制品|W.I.P|
压花不清|Print retention|
吐霜|Spew fat|
铬鞣|Chrome tannage|
斑点|Flecks|
毛孔|Hair Cell|
毛根|Hair Root|
毛茬|Hair Stubble|
不够 Q (太硬)|Not full & Round enough|
压花纹路不易恢复|Print too deep|
鞋型外观很挺|Shoe shape / model is good|
有延伸率|Stretchy|
软硬度|Temper|
级数|Grade|
摔软皮|Milling nappa|
珠 (粒) 面皮|Full grain|
磨面皮|Corrected grain|
牛巴戈 (绒面皮)|Nubuck|
污垢|Scud|
平整|Flat|
平滑|Smooth|
较好的珠 (粒) 面|Finer grain|
致密珠 (粒) 面|Dense grain|
紧密珠 (粒) 面|Tight grain|
细致纹路|Fine grain|
突出珠 (粒) 面|Higher grain|
珠 (粒) 面弹性|Elasticity grain|
平滑珠 (粒) 面|Smooth grain|
松花 (粒面)|Loose grain|
丰满性|Fullness|
饱满|Fuller|
手感|Hand feeling|
绒毛|Napa|
皱面|Drawn grain|
生长纹|Growth mark|
蜡感|Wax feel|
吐金|Bronzing|
涂料涂饰|Pigment finish|
含水率|Moisture content|
隐形瑕疵|Sealed defect|
裂面刺伤|Open Scratch|
涂料太厚|Pigment too heavy|
破皮 (珠面受伤)|Grain damage / Open grain|
损耗面积值|Wasting area|
少量集中|a few focus|
隆起|apophysis / knurl|
纹路太粗|Coarse grain|
皮性能满|Full and Round|
在制程中|IN WIP|
松面 (前后腹松)|Loose grain (Loose Pocket)|
颈纹|Neck Wrinkle|
折纹|Pleat|
血管突出|Raise Veins|
柔软度|Softness|
染透心|Struck (v/n)|
粒面|Grain side|
肉面|Flesh side|
血筋|veininess（vein）|
隔离光（硝化棉）|NC（cellulose nitrate）|
元明粉|Anhydrous Sodium Sulphate|`,
'Sheet1': `沙发革|Upholstery Leather|
鞋包革|Shoe & Bag Leather|
绒面革|Suede Leather|
户外革|Outdoor Leather|
羊皮革|Sheepskin Leather|
汽车革|Automotive Leather|
沙发革（无铬鞣）|Upholstery Leather（Chrome-Free）|
鞋包革（无铬鞣）|Shoe & Bag Leather（Chrome-Free）|
绒面革（无铬鞣）|Suede Leather（Chrome-Free）|
户外革（无铬鞣）|Outdoor Leather（Chrome-Free）|
羊皮革（无铬鞣）|Sheepskin Leather（Chrome-Free）|
汽车革（无铬鞣）|Automotive Leather（Chrome-Free）|
牛二层绒面|Cowhide Suede Leather|
牛皮鞋面|Cowhide Shoe Upper|
牛皮包袋|Cowhide Bag|
牛皮汽车革|Cowhide Automotive Leather|
牛皮沙发|Cowhide Floater Upholstery|
绵羊服装|Sheepskin Garment|
绵羊鞋面|Sheepskin Shoe Upper|
绵羊鞋包|Sheepskin Shoe & Bag|
牛皮沙发（平纹）|Cowhide Floater Upholstery（Fine Grain）|
牛皮沙发（自然摔）|Cowhide Floater Upholstery（Natural Milling）|
牛二层绒面（高丝光）|Cowhide Suede Leather（Silky）|
牛二层绒面（防水）|Cowhide Suede Leather（Waterproof）|
牛皮鞋面（半植鞣）|Cowhide Shoe Upper（Semi-Vegetable Tanned）|
牛二层绒面（无铬鞣）|Cowhide Suede Leather（Chrome-Free）|
牛皮鞋面（无铬鞣）|Cowhide Shoe Upper（Chrome-Free）|
牛皮包袋（无铬鞣）|Cowhide Bag（Chrome-Free）|
牛皮汽车革（无铬鞣）|Cowhide Automotive Leather（Chrome-Free）|
牛皮沙发（无铬鞣）|Cowhide Floater Upholstery（Chrome-Free）|
绵羊服装（无铬鞣）|Sheepskin Garment（Chrome-Free）|
绵羊鞋面（无铬鞣）|Sheepskin Shoe Upper（Chrome-Free）|
绵羊鞋包（无铬鞣）|Sheepskin Shoe & Bag（Chrome-Free）|`,
'皮革术语汇总': `蓝湿革|wet blue|类别：生皮、在制品及皮革 · 别名：铬湿革
生皮|hide/skin|类别：生皮、在制品及皮革
剖层皮|split|类别：生皮、在制品及皮革
猪皮|pig skin|类别：生皮、在制品及皮革
粒面剖层|grain split; outer split|类别：生皮、在制品及皮革
黄牛皮|cattle hide|类别：生皮、在制品及皮革
肉面剖层|flesh split; inner split|类别：生皮、在制品及皮革
水牛皮|buffalo hide, water buffalo hide|类别：生皮、在制品及皮革
中间剖层|middle split|类别：生皮、在制品及皮革
牦牛皮|yak hide|类别：生皮、在制品及皮革
白湿革|wet white|类别：生皮、在制品及皮革
犏牛皮|pienin hide|类别：生皮、在制品及皮革
坯革|crust; crust leather|类别：生皮、在制品及皮革 · 别名：半硝革
阉牛皮|steer hide|类别：生皮、在制品及皮革
羊皮纸|parchment|类别：生皮、在制品及皮革 · 别名：证书革
犊牛皮|calf skin|类别：生皮、在制品及皮革
皮粉|hide powder|类别：生皮、在制品及皮革
胎牛皮|slunk|类别：生皮、在制品及皮革
铬皮粉|chrome-tanned hide powder|类别：生皮、在制品及皮革
小牛皮|kip skin|类别：生皮、在制品及皮革
皮革|leather|类别：生皮、在制品及皮革
山羊皮|goat skin|类别：生皮、在制品及皮革
植鞣革|vegetable-tanned leather|类别：生皮、在制品及皮革
绵羊皮|sheep skin|类别：生皮、在制品及皮革
矿物鞣革|mineral-tanned leather|类别：生皮、在制品及皮革 · 别名：无机鞣革
羊羔皮|lamb skin|类别：生皮、在制品及皮革
铬鞣革|chrome-tanned leather|类别：生皮、在制品及皮革
小羊皮|kid skin|类别：生皮、在制品及皮革
半铬鞣革|semi-chrome leather|类别：生皮、在制品及皮革
马皮|horse hide|类别：生皮、在制品及皮革
无铬鞣革|chrome-free leather|类别：生皮、在制品及皮革
驴皮|ass hide|类别：生皮、在制品及皮革
铝鞣革|aluminium-tanned leather|类别：生皮、在制品及皮革
骡皮|mule hide|类别：生皮、在制品及皮革
锆鞣革|zircomium-tanned leather|类别：生皮、在制品及皮革
鹿皮|deer skin|类别：生皮、在制品及皮革
钛鞣革|tatanium-tanned leather|类别：生皮、在制品及皮革
袋鼠皮|kangaroo skin|类别：生皮、在制品及皮革
铁鞣革|iron-tanned leather|类别：生皮、在制品及皮革
鱼皮|fish skin|类别：生皮、在制品及皮革
无矿物鞣革|metal-free leather|类别：生皮、在制品及皮革
蛇皮和蟒皮|snake skin and boa skin|类别：生皮、在制品及皮革
有机鞣革|organic-tanned leather|类别：生皮、在制品及皮革
原料皮|raw hides/skins|类别：生皮、在制品及皮革
硅鞣革|silica-tanned leather|类别：生皮、在制品及皮革
鲜皮|fresh hide/skin|类别：生皮、在制品及皮革 · 别名：血皮
醛鞣革|aldehyde-tanned leather|类别：生皮、在制品及皮革
冻鲜皮|frozen hide/skin|类别：生皮、在制品及皮革 · 别名：冻板皮
油鞣革|oil-tanned leather|类别：生皮、在制品及皮革 · 别名：麂皮革
盐鲜皮|fresh salted hide/skin|类别：生皮、在制品及皮革 · 别名：咸鲜皮
结合鞣革|combination-tanned leather|类别：生皮、在制品及皮革
盐湿皮|wet salted hide/skin|类别：生皮、在制品及皮革 · 别名：咸湿皮
全粒面革|full grain leather|类别：生皮、在制品及皮革
盐干皮|dry salted hide/skin|类别：生皮、在制品及皮革 · 别名：盐板皮，咸板皮
轻磨面革|snuffed leather|类别：生皮、在制品及皮革
淡干皮|air dried hide/skin；flint hide/skin|类别：生皮、在制品及皮革 · 别名：甜干板
修饰面革|corrected grain leather|类别：生皮、在制品及皮革
撑板皮|frame dried hide/skin|类别：生皮、在制品及皮革
正绒面革|nubuck|类别：生皮、在制品及皮革 · 别名：磨砂革
在制品|semi-finished products|类别：生皮、在制品及皮革
反绒面革|suede; velour|类别：生皮、在制品及皮革 · 别名：司伟革
浸水皮|soaked hide/skin|类别：生皮、在制品及皮革
反毛面革|hunting suede|类别：生皮、在制品及皮革
灰皮|limed hide/skin|类别：生皮、在制品及皮革
带毛革|hair-on leather|类别：生皮、在制品及皮革
裸皮|pelt|类别：生皮、在制品及皮革
毛革|double face|类别：生皮、在制品及皮革
软化皮|bated hide/skin|类别：生皮、在制品及皮革
毛革两用革|nappalan|类别：生皮、在制品及皮革
酸皮|acid hide/skin|类别：生皮、在制品及皮革 · 别名：浸酸皮
编织革|weaved leather|类别：生皮、在制品及皮革
生揉皮|rawhide|类别：生皮、在制品及皮革
剖层革|split leather|类别：生皮、在制品及皮革
压花革|embossed leather|类别：生皮、在制品及皮革
服装革|garment leather|类别：生皮、在制品及皮革
搓纹革|boarded [grain] leather|类别：生皮、在制品及皮革 · 别名：搓花革
手套革|glove leather|类别：生皮、在制品及皮革
缩纹革|shrunken grain leather|类别：生皮、在制品及皮革 · 别名：皱纹革
沿条革|welting leather|类别：生皮、在制品及皮革
摔纹革|dry milled leather|类别：生皮、在制品及皮革
外底革|out sole leather|类别：生皮、在制品及皮革
摩洛哥革|morocco leather|类别：生皮、在制品及皮革 · 别名：植物鞣山羊搓纹革
内底革|insole leather E.I.|类别：生皮、在制品及皮革 · 别名：膛底革
皮革|E.I. leather|类别：生皮、在制品及皮革 · 别名：东印度皮革
帽革|hat leather|类别：生皮、在制品及皮革
方格粒纹小牛革|box calf leather|类别：生皮、在制品及皮革
帽围革|hat-band leather|类别：生皮、在制品及皮革 · 别名：帽口革
移膜革|transfer coating leather|类别：生皮、在制品及皮革 · 别名：贴膜革
腰带革|waist belt leather|类别：生皮、在制品及皮革
涂饰革|coated leather|类别：生皮、在制品及皮革
表带革|watch strap leather|类别：生皮、在制品及皮革
颜料涂饰革|pigmented leather|类别：生皮、在制品及皮革
票夹革|wallet leather|类别：生皮、在制品及皮革 · 别名：皮夹革
苯胺革|aniline leather|类别：生皮、在制品及皮革
箱用革|case leather|类别：生皮、在制品及皮革
半苯胺革|semi-aniline leather|类别：生皮、在制品及皮革
包袋革|bag leather|类别：生皮、在制品及皮革
消光革|dull-finished leather|类别：生皮、在制品及皮革
家具用革|upholstery leather, furniture leather|类别：生皮、在制品及皮革
压花磨面革|embodded buffs|类别：生皮、在制品及皮革
球革|ball leather|类别：生皮、在制品及皮革
漆革|patent leather|类别：生皮、在制品及皮革
篮球革|basketball leather|类别：生皮、在制品及皮革
金属色革|metallised leather|类别：生皮、在制品及皮革
排球革|volleyball leather|类别：生皮、在制品及皮革
金色革|gold leather|类别：生皮、在制品及皮革
足球革|football leather|类别：生皮、在制品及皮革
银色革|siliver leather|类别：生皮、在制品及皮革
棒球革|baseball leather|类别：生皮、在制品及皮革
双色效应革|two-tone effect leather|类别：生皮、在制品及皮革
乐器革|music instrument leather|类别：生皮、在制品及皮革
多色效应革|multi-tone effect leather|类别：生皮、在制品及皮革
鼓皮|drumhead leather,drum skin|类别：生皮、在制品及皮革
珠光革|pearl leather|类别：生皮、在制品及皮革
钢琴用革|piano leather|类别：生皮、在制品及皮革
荧光革|fluorescent leather|类别：生皮、在制品及皮革
手风琴用革|accordion leather|类别：生皮、在制品及皮革
变色革|pull-up leather|类别：生皮、在制品及皮革
风琴管革|organ-pipe leather|类别：生皮、在制品及皮革
擦色效应革|brush-off|类别：生皮、在制品及皮革
民族乐器用革|leather for national musical instruments|类别：生皮、在制品及皮革
印花革|printed leather|类别：生皮、在制品及皮革
装具革|harness leather|类别：生皮、在制品及皮革
美术染花革|fancy dyeing leather|类别：生皮、在制品及皮革
马具革|harness leather|类别：生皮、在制品及皮革
美术革|fancy leather|类别：生皮、在制品及皮革 · 别名：精致皮革
马颈圈革|collar leather|类别：生皮、在制品及皮革
照相革|photo-sensitive leather|类别：生皮、在制品及皮革 · 别名：感光革
鞍具革|saddle leather|类别：生皮、在制品及皮革
仿旧革|imitative second-hand leather|类别：生皮、在制品及皮革
鞍褥革|skirting leather|类别：生皮、在制品及皮革
仿古革|antique grain leather|类别：生皮、在制品及皮革
缰绳革|bridle leather, rein leather|类别：生皮、在制品及皮革
纳帕革|nappa|类别：生皮、在制品及皮革 · 别名：纳巴革
工业用革|industrial leather|类别：生皮、在制品及皮革 · 别名：机器用革
打光革|glazed leather|类别：生皮、在制品及皮革
皮圈革|apron leather|类别：生皮、在制品及皮革
擦光革|burnishable leather|类别：生皮、在制品及皮革
皮辊革|roller leather|类别：生皮、在制品及皮革
薄皮革|skiver|类别：生皮、在制品及皮革
精梳机用革|leather|类别：生皮、在制品及皮革
重革|heavy leather|类别：生皮、在制品及皮革
针梳机用革|gill box leather, gilling leather|类别：生皮、在制品及皮革
轻革|light leather|类别：生皮、在制品及皮革
梳毛机用革|condenser rubbing leather [|类别：生皮、在制品及皮革
鞋面革|shoe upper leather|类别：生皮、在制品及皮革
搓条皮圈革|condenser tape leather|类别：生皮、在制品及皮革
衬里革|lining leather|类别：生皮、在制品及皮革 · 别名：夹里革
打棱皮带革|picking band leather, loom strap leather|类别：生皮、在制品及皮革
皮结革|picker leather|类别：生皮、在制品及皮革 · 别名：皮仁革，皮马子革
酶脱毛|enzyme unhairing|类别：生皮、在制品及皮革
轮带革|belting leather|类别：生皮、在制品及皮革 · 别名：传动带革
氧化脱毛|oxidative unhairing|类别：生皮、在制品及皮革
密封革|seal leather|类别：生皮、在制品及皮革
烫退脱毛|scalding unhairing|类别：生皮、在制品及皮革
仪表革|gas meter leather; meter leather|类别：生皮、在制品及皮革 · 别名：气表革
回收毛|hair recovery|类别：生皮、在制品及皮革
擦拭用革|cleaning leather; wash leather|类别：生皮、在制品及皮革
分割|rounding|类别：生皮、在制品及皮革
可洗革|washable leather|类别：生皮、在制品及皮革
剖层|splitting|类别：生皮、在制品及皮革 · 别名：片皮
防水革|waterproof leather|类别：生皮、在制品及皮革
刮面|scudding|类别：生皮、在制品及皮革
脱碱|de-alkali|类别：生皮、在制品及皮革
矫形制品革|orthopedic leather|类别：生皮、在制品及皮革 · 别名：假肢革
脱灰|deliming|类别：生皮、在制品及皮革
书面革|book-binding leather|类别：生皮、在制品及皮革
软化|bating|类别：生皮、在制品及皮革
浸酸|pickling|类别：生产工艺
浸硝|soak with glauber salt|类别：原料皮保存 · 别名：滚硝
防腐|curing|类别：原料皮保存
去酸|depickling|类别：原料皮保存 · 别名：脱酸，退酸
盐腌|wet salting|类别：原料皮保存
盐干|dry salting|类别：鞣制与染色工序
鞣制|tanning|类别：鞣制与染色工序
干燥|drying|类别：鞣制与染色工序
预鞣|pre-tanning|类别：鞣制与染色工序
冷藏|cool curing|类别：鞣制与染色工序
少浴鞣|less float tanning; short float tanning|类别：鞣制与染色工序
冷冻|freeze curing|类别：鞣制与染色工序
速鞣|rapid tanning|类别：鞣制与染色工序 · 别名：快速鞣
划槽鞣|paddle tanning|类别：鞣制与染色工序
鼓鞣|drum tanning|类别：准备工序
组批|sorting|类别：准备工序
池鞣|pit tanning|类别：准备工序
称重|weighing|类别：准备工序
矿物鞣|mineral tanning|类别：准备工序
浸水|soaking|类别：准备工序
铬鞣|chrome tanning|类别：准备工序
刮里|breaking|类别：准备工序 · 别名：打里
一浴铬鞣|one-bath chrome tanning|类别：准备工序
开折|unfolding|类别：准备工序
二浴铬鞣|two-bath chrome tanning|类别：准备工序
割头、尾、腿|cut the head,tail and legs off|类别：准备工序
变型二浴铬鞣|modified two-bath chrome tanning|类别：准备工序
去肉|fleshing|类别：准备工序 · 别名：刮肉
铝鞣|aluminium tanning|类别：准备工序 · 别名：明矾鞣
刨皮|hand shaving|类别：准备工序 · 别名：刨里
锆鞣|zirconium tanning|类别：准备工序
水洗|washing|类别：准备工序
铁鞣|iron tanning|类别：准备工序
脱脂|degreasing|类别：准备工序
钛鞣|titanium tanning|类别：准备工序
浸灰|liming|类别：准备工序
植物鞣|vegetable tanning|类别：准备工序
浸碱|alkali treating|类别：准备工序
吊鞣|suspender tanning|类别：准备工序 · 别名：悬鞣
碱膨胀|alkali swelling|类别：准备工序
平鞣|handle tanning|类别：准备工序 · 别名：卧鞣
脱毛|unhairing/dehairing|类别：准备工序 · 别名：去毛
腌鞣|layer tanning|类别：准备工序 · 别名：焖鞣
涂灰碱脱毛|lime paint unhairing|类别：准备工序 · 别名：包灰脱毛
热鞣|hot pitting|类别：准备工序 · 别名：烫鞣
浸灰碱脱毛|lime and sodium sulfide unhairing|类别：准备工序
退鞣|detanning|类别：准备工序 · 别名：退栲
盐碱脱毛|sodium sulfide and calcium chloride unhairing|类别：准备工序
植鞣革漂洗|bleaching of vegetable-tanned leather|类别：准备工序
碱 碱 脱 毛|sodium sulfide and sodium hydroxide unhairing|类别：准备工序
油鞣|oil tanning; fat tanning|类别：准备工序
合成鞣剂鞣|syntans tanning|类别：准备工序
远红外干燥|far-infrared drying|类别：准备工序
树脂鞣|polymerization tanning|类别：准备工序 · 别名：聚合鞣
缩 合鞣）|resin tanning|类别：准备工序
回潮|moistening; conditioning|类别：准备工序 · 别名：回湿
醛鞣|aldehyde tanning|类别：准备工序
拉软|staking|类别：准备工序
硅鞣|silica tanning|类别：准备工序
振荡拉软|vibration staking|类别：准备工序 · 别名：振软
结合鞣|combination tanning|类别：准备工序
铲软|perching|类别：准备工序 · 别名：刮软
提碱|basification|类别：准备工序
摔软|milling;tumbling|类别：准备工序
自动提碱|self-basifying|类别：准备工序
搓软|back boarding|类别：准备工序
堆置|pilling|类别：准备工序
磨革|buffing|类别：准备工序
搭马|horsing|类别：准备工序
湿磨|wet-buffing; wet-wheeling|类别：准备工序
控水|draining|类别：准备工序
振荡磨面|vibration buffing|类别：准备工序
挤水|wringing; sammying|类别：准备工序
磨面|grain buffing|类别：准备工序
平展|stretching; setting out|类别：准备工序 · 别名：伸展
磨里|flesh side buffing|类别：准备工序
滚锯末|saw dust milling|类别：准备工序 · 别名：滚木屑
磨绒|napping|类别：准备工序
削匀|shaving|类别：准备工序 · 别名：削里
砂轮磨绒|plush wheeling|类别：准备工序
修边|trimming|类别：准备工序
除尘|dedusting|类别：准备工序
复鞣|retanning|类别：准备工序
气流除尘|air blast dedusting|类别：准备工序
中和|neutralizing|类别：准备工序
起绒|napping|类别：准备工序
漂白|bleaching|类别：准备工序
打光|glazing|类别：准备工序
染色|dyeing|类别：准备工序
机械打光|mechanical glazing|类别：准备工序
鼓染|drum dyeing|类别：准备工序
手工打光|hand glazing|类别：准备工序
浸染|tray dyeing|类别：准备工序
轧光|rolling off|类别：准备工序
刷染|brush dyeing|类别：准备工序 · 别名：刷色
熨光|plating|类别：准备工序 · 别名：压光
喷染|spray dyeing|类别：准备工序
抛光|polishing|类别：准备工序 · 别名：磨光
印染|print dyeing|类别：准备工序
净面|grain cleaning|类别：准备工序 · 别名：揩面
扎染|bound dyeing|类别：准备工序
涂饰|finishing|类别：准备工序
蜡染|wax dyeing|类别：准备工序
揩涂|padding|类别：准备工序 · 别名：揩浆
套染|dye-coupling;overdye|类别：准备工序
喷涂|spray finishing|类别：准备工序
糊染|pasted dyeing|类别：准备工序
辊涂|roller coating|类别：准备工序
加脂|fatliquoring|类别：准备工序
幕涂|curtain coating|类别：准备工序 · 别名：淋浆
乳液加脂|fat fatliquoring|类别：准备工序
底涂|base coating|类别：准备工序
加油|stuffing|类别：准备工序
中涂|middle coating|类别：准备工序
填充|filling|类别：准备工序
顶涂|top coating|类别：准备工序
涂油|oiling-off|类别：准备工序 · 别名：揩油
喷光亮剂|spray seasoning|类别：准备工序
喷固定剂|spray fixing|类别：整饰工序
补伤|patching damage|类别：整饰工序
晾干|air drying|类别：整饰工序 · 别名：挂晾干燥
搓纹|boarding; graining|类别：整饰工序
钉板干燥|tack drying; tacking|类别：整饰工序
压花|embossing|类别：整饰工序
绷板干燥|toggle drying; toggling|类别：整饰工序
印花|printing|类别：整饰工序
贴板干燥|paste drying|类别：整饰工序
手工压花|tooling|类别：整饰工序
真空干燥|vacuum drying|类别：整饰工序
熨平|ironing|类别：整饰工序
高频干燥|high-frequency drying|类别：整饰工序
分级|grading|类别：整饰工序
微波干燥|microwave drying|类别：整饰工序
量革|measuring|类别：整饰工序
打捆|bundling|类别：整饰工序
透水汽性|water vapour permeability|类别：整饰工序
称重|weighing |类别：整饰工序
颜）色牢度|colour fastness|类别：整饰工序
入库|warehousing|类别：整饰工序
沾色牢度|staining fastness|类别：整饰工序
耐摩擦色牢度|colour fastness to rubbing|类别：仪器设备
巴克表|barkometer|类别：仪器设备
耐光色牢度|colour fastness to light|类别：仪器设备
横梁|beam|类别：仪器设备
耐热色牢度|colour fastness to heat|类别：仪器设备
转鼓|drum|类别：仪器设备
耐水色牢度|colour fastness to water|类别：仪器设备
划槽|paddle|类别：仪器设备
耐汗色牢度|colour fastness to perspiration|类别：仪器设备
耐皂洗色牢度|colour fastness to soaping|类别：物理机械性能
波美度|baume|类别：物理机械性能
耐溶剂色牢度|colour fastness to solvents|类别：物理机械性能
抗张强度|tensile strength|类别：物理机械性能
伸长率|elongation|类别：化学性能
挥发物|volatile matter|类别：化学性能
规定负荷伸长率|elongation at set strength|类别：化学性能
二 氯 甲 烷 萃 取 物|matter soluble in dichloromethane|类别：化学性能
断裂伸长率|elongation at break pH|类别：化学性能
稀释差|difference of pH value between original and diluted aqueous solution|类别：化学性能
撕裂强度|tearing strength|类别：化学性能
灰分|ash|类别：化学性能
针孔撕裂强度|stitch tear resistance|类别：化学性能
水溶物|water-soluble matter|类别：化学性能
崩裂强度|bursting strength|类别：化学性能
鞣质|tannin|类别：化学性能
崩裂高度|bursting height|类别：化学性能
结合鞣质|combination tannin|类别：化学性能
崩破强度|bursting strength|类别：化学性能
含氮量|nitrogen content|类别：化学性能
崩破高度|bursting height|类别：化学性能
皮质|hide substance|类别：化学性能
皮革耐折|bleak of leather|类别：化学性能
革质|leather substance|类别：化学性能
耐折牢度|flex resistance|类别：化学性能
鞣制系数|degree of tannage|类别：化学性能
粒面抗裂性能|grain crack resistance|类别：化学性能
鞣质系数|T/NT ratio|类别：化学性能
裂纹指数|crack index|类别：化学性能
碱度|basicity of chromium|类别：化学性能
抗冲击强度|impact strength|类别：化学性能
耐磨性能|abrasion resistance|类别：感官性能
外观|appearance|类别：感官性能
涂层粘着牢度|adhesion of finish|类别：感官性能
手感|hand feel|类别：感官性能
收缩温度|shrinkage temperature|类别：感官性能
丰满|full,plump|类别：感官性能
沸点测试|boil test|类别：感官性能
柔软|softness|类别：感官性能
耐候性|weather resistance|类别：感官性能
弹性|elasticity|类别：感官性能
耐湿热稳定性|stability to wet and heat|类别：感官性能
柔韧性|flexbility|类别：感官性能
耐寒性|cold resistance|类别：感官性能
色泽|shade|类别：感官性能
低温脆裂性能|cold crack resistance|类别：感官性能
光泽|lustre|类别：感官性能
耐热性|heat resistance|类别：感官性能
丝光感|mercerization|类别：感官性能
雾化性能|fog resistance|类别：感官性能
丝绸感|silky feel|类别：感官性能
视密度|apparent density|类别：感官性能
洁净|clear|类别：感官性能
单位面积质量|mass per unit area|类别：感官性能
精工|precision extent of process|类别：感官性能
吸水性|water absorbability|类别：感官性能
透水性|water permeability|类别：原料皮缺陷
伤痕|scars|类别：原料皮缺陷
防水性|water proofing|类别：原料皮缺陷
划伤|scratches|类别：原料皮缺陷
透气性|air permeability|类别：原料皮缺陷
擦伤|chafe|类别：原料皮缺陷
角伤|horn damages|类别：原料皮缺陷
刺伤|prod damages|类别：加工伤
浸水伤|damage caused by soaking|类别：加工伤
鞍伤|saddle marks|类别：加工伤
刮皮伤|damage caused by scraping|类别：加工伤
挽具伤|coltar marks|类别：加工伤
浸灰伤|damage caused by liming|类别：加工伤
鞭伤|whip damages, lash marks|类别：加工伤
酶鞣伤|damage caused by bating|类别：加工伤
烙印|brand marks|类别：加工伤
片刨伤|damage caused by splitting|类别：加工伤
烫伤|scalds|类别：加工伤
削匀伤|damage caused by shaving|类别：加工伤
灼伤|heat damages|类别：加工伤
推挤伤|scudding damage|类别：加工伤
虫伤|insect damages|类别：加工伤
打光伤|glazing damage|类别：加工伤
虻眼|grub holes|类别：加工伤
铲软伤|staking damage|类别：加工伤
虱疔|tick marks|类别：加工伤
磨伤|buffing damage|类别：加工伤
蚤疔|flea marks|类别：加工伤
钉板伤|striking damage|类别：加工伤
癣癞|mange|类别：加工伤
熨伤|iron damage|类别：加工伤
疥疮|scabies|类别：加工伤
滚压伤|rolling damage|类别：加工伤
痘疤|pock marks|类别：加工伤
松面|loose grain|类别：观感缺陷
剥皮伤|butcher cuts，flay cuts|类别：观感缺陷
管皱|piping|类别：观感缺陷
剪伤|shearing cuts|类别：观感缺陷
分层|separation|类别：观感缺陷 · 别名：起壳
皮形不整|poor pattern|类别：观感缺陷
粗面|coarse grain|类别：观感缺陷 · 别名：粗纹
干裂|grain cracks|类别：观感缺陷
龟纹|marbled grain|类别：观感缺陷
折裂|crack caused by folding|类别：观感缺陷
折纹|crease,folded wrinkle|类别：观感缺陷 · 别名：死折
破洞|holes|类别：观感缺陷
肥皱|fat crease,fat wrinkle|类别：观感缺陷 · 别名：脖头纹
充血|congestion|类别：观感缺陷
皱面|drawn grain|类别：观感缺陷
血管腺|blood vessel marks|类别：观感缺陷 · 别名：血筋
菌伤|bacterial damages|类别：观感缺陷
腐烂|putrifying|类别：观感缺陷 · 别名：烂面
溜毛|hair slips|类别：观感缺陷
受潮|wetting damage|类别：观感缺陷
过热|overheating|类别：观感缺陷
胶化|gelatinization|类别：观感缺陷
砂眼|sandish holes|类别：观感缺陷
勾捆伤|damage caused by bundling|类别：观感缺陷
盐斑|salting stains|类别：观感缺陷
污染|contamination|类别：观感缺陷
油烧板|grease stain|类别：观感缺陷
瘦皮|thin hide,thin skin|类别：观感缺陷 · 别名：瘦板
皱皮|crumpled hides|类别：观感缺陷 · 别名：缩板
陈板|aged hide|类别：观感缺陷
铁板死皮|murrian hide|类别：观感缺陷 · 别名：死板
伤残皮|damaged hides|类别：观感缺陷`,
'毛皮术语汇总': `皮病板||无英文对照 · 类别：原料皮术语
原料皮||无英文对照 · 类别：原料皮术语
冻康板||无英文对照 · 类别：原料皮术语 · 别称：冻干皮、康皮
路分||无英文对照 · 类别：原料皮术语
油煎板||无英文对照 · 类别：原料皮术语 · 别称：油烧板、油脍板、油浸板
板皮||无英文对照 · 类别：原料皮术语
烫伤板||无英文对照 · 类别：原料皮术语 · 别称：烫坏皮、胶化板
绒皮||无英文对照 · 类别：原料皮术语
硬块板||无英文对照 · 类别：原料皮术语 · 别称：过干板
鲜皮||无英文对照 · 类别：原料皮术语 · 别称：血皮、湿皮
虱叮板||无英文对照 · 类别：原料皮术语 · 别称：虱咬板
干皮||无英文对照 · 类别：原料皮术语 · 别称：干板、甜干皮
描刀||无英文对照 · 类别：原料皮术语
冷冻皮||无英文对照 · 类别：原料皮术语 · 别称：冻板
撕破板||无英文对照 · 类别：原料皮术语 · 别称：撕裂板
盐湿皮||无英文对照 · 类别：原料皮术语 · 别称：盐腌皮
孔洞板||无英文对照 · 类别：原料皮术语
盐干皮||无英文对照 · 类别：原料皮术语 · 别称：盐干版、盐板皮
伤痕板||无英文对照 · 类别：原料皮术语 · 别称：刺伤板
片状皮||无英文对照 · 类别：原料皮术语 · 别称：张子皮
皱缩板||无英文对照 · 类别：原料皮术语 · 别称：缩板皮
筒状皮||无英文对照 · 类别：原料皮术语 · 别称：筒子皮
肥皱板||无英文对照 · 类别：原料皮术语
皮板||无英文对照 · 类别：原料皮术语
毛空||无英文对照 · 类别：原料皮术语
板质||无英文对照 · 类别：原料皮术语
鸡鹐毛||无英文对照 · 类别：原料皮术语
嫩板||无英文对照 · 类别：原料皮术语
火燎毛||无英文对照 · 类别：原料皮术语 · 别称：火烧毛
中板||无英文对照 · 类别：原料皮术语
焦针毛||无英文对照 · 类别：原料皮术语 · 别称：焦真皮
老板||无英文对照 · 类别：原料皮术语
圈黄毛||无英文对照 · 类别：原料皮术语 · 别称：尿黄
肥板||无英文对照 · 类别：原料皮术语
剪伤毛||无英文对照 · 类别：原料皮术语 · 别称：剪坏毛
新板||无英文对照 · 类别：原料皮术语
蹲裆毛||无英文对照 · 类别：原料皮术语
毛被||无英文对照 · 类别：原料皮术语
擦伤毛||无英文对照 · 类别：原料皮术语
真毛||无英文对照 · 类别：原料皮术语 · 别称：盖毛
次脖毛||无英文对照 · 类别：原料皮术语 · 别称：塌脖毛
绒毛||无英文对照 · 类别：原料皮术语 · 别称：底毛
咬伤毛||无英文对照 · 类别：原料皮术语
毛性||无英文对照 · 类别：原料皮术语
杂毛||无英文对照 · 类别：原料皮术语
毛型||无英文对照 · 类别：原料皮术语
浮毛||无英文对照 · 类别：原料皮术语
死毛||无英文对照 · 类别：原料皮缺陷术语 · 别称：枯毛、白毛
病死皮||无英文对照 · 类别：原料皮缺陷术语
结毛||无英文对照 · 类别：原料皮缺陷术语 · 别称：擀针、绣花
疫菌皮||无英文对照 · 类别：原料皮缺陷术语 · 别称：有菌皮
龟盖毛||无英文对照 · 类别：原料皮缺陷术语 · 别称：龟盖皮
缺材皮||无英文对照 · 类别：原料皮缺陷术语 · 别称：皮形不完整
露毛根||无英文对照 · 类别：原料皮缺陷术语
枪伤皮||无英文对照 · 类别：原料皮缺陷术语 · 别称：打伤皮
掉毛||无英文对照 · 类别：原料皮缺陷术语 · 别称：掉针
铗伤皮||无英文对照 · 类别：原料皮缺陷术语
钩毛||无英文对照 · 类别：原料皮缺陷术语 · 别称：钩针
空薄板||无英文对照 · 类别：原料皮缺陷术语 · 别称：空板
缺针||无英文对照 · 类别：原料皮缺陷术语 · 别称：秃针
虫蛀皮||无英文对照 · 类别：原料皮缺陷术语 · 别称：虫咬皮、虫食皮
断针||无英文对照 · 类别：原料皮缺陷术语
发霉皮||无英文对照 · 类别：原料皮缺陷术语 · 别称：长霉皮、生霉皮
血污皮||无英文对照 · 类别：毛皮生产工序术语 · 别称：血渍皮
分路||无英文对照 · 类别：毛皮生产工序术语 · 别称：选皮、挑皮、组批
记号皮||无英文对照 · 类别：毛皮生产工序术语
割头尾||无英文对照 · 类别：毛皮生产工序术语 · 别称：剁头尾
毛松皮||无英文对照 · 类别：毛皮生产工序术语 · 别称：口松皮、毛口松
回潮||无英文对照 · 类别：毛皮生产工序术语 · 别称：喷水、洒水、回软
母子肷||无英文对照 · 类别：毛皮生产工序术语 · 别称：抡窝毛、抡窝皮
缝破口||无英文对照 · 类别：毛皮生产工序术语 · 别称：缝破皮、缝口皮、缝口
顶绒皮||无英文对照 · 类别：毛皮生产工序术语 · 别称：浮绒皮
刮毛||无英文对照 · 类别：毛皮生产工序术语 · 别称：打毛、除杂、打羊污、出杂
陈板||无英文对照 · 类别：毛皮生产工序术语 · 别称：旧版、旧皮
抓毛||无英文对照 · 类别：毛皮生产工序术语 · 别称：梳毛、刮毛刺、招毛
秃板||无英文对照 · 类别：毛皮生产工序术语 · 别称：秃毛、秃皮
剪毛||无英文对照 · 类别：毛皮生产工序术语
折裂板||无英文对照 · 类别：毛皮生产工序术语 · 别称：断板
浸水||无英文对照 · 类别：毛皮生产工序术语 · 别称：泡水、浸软
折沮||无英文对照 · 类别：毛皮生产工序术语 · 别称：褶皱
洗皮||无英文对照 · 类别：毛皮生产工序术语 · 别称：水洗、洗涤
开筒||无英文对照 · 类别：毛皮生产工序术语 · 别称：割筒、挑筒
吊染||无英文对照 · 类别：毛皮生产工序术语
揭里||无英文对照 · 类别：毛皮生产工序术语 · 别称：去肉里、撕肉膜、剥膜
防染||无英文对照 · 类别：毛皮生产工序术语 · 别称：遮染
去肉||无英文对照 · 类别：毛皮生产工序术语 · 别称：去油、贴铲、水铲
喷染||无英文对照 · 类别：毛皮生产工序术语 · 别称：喷色
割边||无英文对照 · 类别：毛皮生产工序术语 · 别称：割边腿、净边
印花||无英文对照 · 类别：毛皮生产工序术语 · 别称：刷花、漏花、漏板
脱脂||无英文对照 · 类别：毛皮生产工序术语 · 别称：洗油脂、去脂
仿染||无英文对照 · 类别：毛皮生产工序术语
水洗||无英文对照 · 类别：毛皮生产工序术语 · 别称：洗皮、冲洗
漂白||无英文对照 · 类别：毛皮生产工序术语 · 别称：漂色、漂皮
甩水||无英文对照 · 类别：毛皮生产工序术语 · 别称：摔水、绞水
增白||无英文对照 · 类别：毛皮生产工序术语
挤水||无英文对照 · 类别：毛皮生产工序术语 · 别称：压水
褪色||无英文对照 · 类别：毛皮生产工序术语 · 别称：漂白、扒色
控水||无英文对照 · 类别：毛皮生产工序术语 · 别称：搭马
洗浮色||无英文对照 · 类别：毛皮生产工序术语 · 别称：去净色
称重||无英文对照 · 类别：毛皮生产工序术语 · 别称：称量、称皮
削匀||无英文对照 · 类别：毛皮生产工序术语
酶软化||无英文对照 · 类别：毛皮生产工序术语 · 别称：霉软、软化、酶软
磨绒||无英文对照 · 类别：毛皮生产工序术语 · 别称：起绒
酸肿||无英文对照 · 类别：毛皮生产工序术语 · 别称：酸肿胀
片皮||无英文对照 · 类别：毛皮生产工序术语
消肿||无英文对照 · 类别：毛皮生产工序术语 · 别称：去肿胀
拔针||无英文对照 · 类别：毛皮生产工序术语
浸酸||无英文对照 · 类别：毛皮生产工序术语 · 别称：打酸汤、打盐汤
上光||无英文对照 · 类别：毛皮生产工序术语
预鞣||无英文对照 · 类别：毛皮生产工序术语 · 别称：前鞣
滚锯末||无英文对照 · 类别：毛皮生产工序术语 · 别称：转锯末
铬鞣||无英文对照 · 类别：毛皮生产工序术语 · 别称：红矾鞣、吃绿盐
铝鞣||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：明矾鞣
量尺||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：量皮、打尺
锆鞣||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
选料||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
油鞣||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
配制||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：配皮
醛鞣||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
考活||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
结合鞣||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
吹缝||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：删皮、剪补
硝面熟皮||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：硝面鞣、米粉鞣、面鞣、硝皮
平皮||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
复鞣||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：重鞣、再鞣
裁制||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
静置||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：放置、停放
检验||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：印活
中和||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
缝制||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：缝皮、缝水、缝
加油||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
刮浮毛||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：刮毛、去浮毛
干燥||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：晾皮、晾干
抓衣||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：搔皮
伸展||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：推皮
水花||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：水绺吊洗、吊活
铲软||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：铲干皮
复样||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
磨里||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：磨皮、砂皮
走刀||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：拔刀
修整||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：修边、割皮
串刀||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
溶剂脱脂||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：干洗
加革条||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
滚软||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：摔软
入相||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
除尘||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：除灰、去灰
方做||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
绷皮||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：绷板、钉板
暗缝||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
吹汽||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语 · 别称：喷汽、汽吹
镶头||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
梳毛||无英文对照 · 类别：毛皮衣（裤）筒、片等制品工序术语
刷酸||无英文对照 · 类别：毛皮服装吊制工序术语
整平||无英文对照 · 类别：毛皮服装吊制工序术语
刷固定剂||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：刷甲醛
齐边||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：旋边
去酸醛||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：撤酸、中和
划线||无英文对照 · 类别：毛皮服装吊制工序术语
酶染处理||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：媒介
缝皮缝||无英文对照 · 类别：毛皮服装吊制工序术语
染色||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：上染、上色
缝牵条||无英文对照 · 类别：毛皮服装吊制工序术语
刷染||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：刷色
手针攥袖||无英文对照 · 类别：毛皮服装吊制工序术语
绱领袖||无英文对照 · 类别：毛皮服装吊制工序术语
掉材||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：缺材、掉料
缉开线||无英文对照 · 类别：毛皮服装吊制工序术语 · 别称：嵌线、绱牙子、滚条
扳开线||无英文对照 · 类别：毛皮皮板缺陷术语 · 别称：扳边、扳滚条、绊边
油脊||无英文对照 · 类别：毛皮皮板缺陷术语 · 别称：油背
附里||无英文对照 · 类别：毛皮皮板缺陷术语
油板||无英文对照 · 类别：毛皮皮板缺陷术语 · 别称：大油皮
签边||无英文对照 · 类别：毛皮皮板缺陷术语 · 别称：扦边、缲边
油块||无英文对照 · 类别：毛皮皮板缺陷术语 · 别称：油片、油渍
肉渣||无英文对照 · 类别：毛皮半成品术语 · 别称：油渣
湿皮||无英文对照 · 类别：毛皮半成品术语 · 别称：水皮
抓眼||无英文对照 · 类别：毛皮半成品术语 · 别称：抓洞、抓伤、招眼
浸酸皮||无英文对照 · 类别：毛皮半成品术语
磨伤||无英文对照 · 类别：毛皮半成品术语 · 别称：磨坏
浸酸带毛干皮||无英文对照 · 类别：毛皮半成品术语
破口||无英文对照 · 类别：毛皮半成品术语 · 别称：开口
铬鞣湿毛皮||无英文对照 · 类别：毛皮半成品术语
刀伤||无英文对照 · 类别：毛皮半成品术语 · 别称：刀花、跳刀
胚毛皮||无英文对照 · 类别：毛皮半成品术语 · 别称：闷子皮
硬脊||无英文对照 · 类别：毛皮半成品术语 · 别称：硬背
硬边||无英文对照 · 类别：毛皮成品术语
毛皮||无英文对照 · 类别：毛皮成品术语 · 别称：毛革、熟皮、皮革、裘皮
硬板||无英文对照 · 类别：毛皮成品术语 · 别称：硬皮
本色毛皮||无英文对照 · 类别：毛皮成品术语 · 别称：原色毛皮
响板||无英文对照 · 类别：毛皮成品术语
染色毛皮||无英文对照 · 类别：毛皮成品术语
糟板||无英文对照 · 类别：毛皮成品术语 · 别称：烂板
剪绒毛皮||无英文对照 · 类别：毛皮成品术语
贴板||无英文对照 · 类别：毛皮成品术语 · 别称：黄沙里
拔针毛皮||无英文对照 · 类别：毛皮成品术语 · 别称：绒皮、绒毛皮
色花板||无英文对照 · 类别：毛皮成品术语 · 别称：花板
毛革两用毛皮||无英文对照 · 类别：毛皮成品术语 · 别称：革面毛皮
脏污||无英文对照 · 类别：毛皮成品术语
异味||无英文对照 · 类别：毛皮半制品术语 · 别称：臭味、臭气
衣片||无英文对照 · 类别：毛皮半制品术语 · 别称：衣料
烫伤||无英文对照 · 类别：毛皮半制品术语
衣筒||无英文对照 · 类别：毛皮半制品术语 · 别称：褛筒
裂面||无英文对照 · 类别：毛皮半制品术语 · 别称：炸面、断面
裤筒||无英文对照 · 类别：毛皮半制品术语
透毛||无英文对照 · 类别：毛皮半制品术语 · 别称：露毛根
褥子||无英文对照 · 类别：毛皮半制品术语
分层||无英文对照 · 类别：毛皮半制品术语 · 别称：层板
领子||无英文对照 · 类别：毛皮半制品术语 · 别称：领头
张面||无英文对照 · 类别：毛皮半制品术语 · 别称：张板、翻面
帽扇||无英文对照 · 类别：毛皮半制品术语 · 别称：帽料
皮形完整||无英文对照 · 类别：毛皮半制品术语
鞋里||无英文对照 · 类别：毛皮半制品术语 · 别称：鞋衬
制造伤||无英文对照 · 类别：毛皮半制品术语
不耐洗涤||无英文对照 · 类别：毛皮制品术语 · 别称：翻生、不熟
大衣||无英文对照 · 类别：毛皮制品术语
裂浆||无英文对照 · 类别：毛皮制品术语 · 别称：爆浆
帽子||无英文对照 · 类别：毛皮制品术语
光板||无英文对照 · 类别：毛皮制品术语 · 别称：秃毛
披肩||无英文对照 · 类别：毛皮制品术语
背心||无英文对照 · 类别：毛皮毛被观感质量术语 · 别称：坎肩、马甲
光泽||无英文对照 · 类别：毛皮毛被观感质量术语 · 别称：光亮、亮光
靠垫||无英文对照 · 类别：毛皮毛被观感质量术语 · 别称：靠背、背垫
洁白||无英文对照 · 类别：毛皮毛被观感质量术语 · 别称：发白
毯子||无英文对照 · 类别：毛皮毛被观感质量术语
洁净||无英文对照 · 类别：毛皮毛被观感质量术语 · 别称：干净、清洁
手笼||无英文对照 · 类别：毛皮毛被观感质量术语 · 别称：手筒
松散灵活||无英文对照 · 类别：毛皮毛被观感质量术语
平整||无英文对照 · 类别：毛皮皮板观感质量术语
丰满||无英文对照 · 类别：毛皮皮板观感质量术语 · 别称：饱满、结实
花穗毛||无英文对照 · 类别：毛皮皮板观感质量术语 · 别称：花弯
柔软||无英文对照 · 类别：毛皮皮板观感质量术语 · 别称：软和
毛峰齐全||无英文对照 · 类别：毛皮皮板观感质量术语
平展||无英文对照 · 类别：毛皮皮板观感质量术语 · 别称：平坦、平整
弹性||无英文对照 · 类别：毛皮皮板观感质量术语
颜色均匀不花||无英文对照 · 类别：毛皮皮板观感质量术语
细致||无英文对照 · 类别：毛皮皮板观感质量术语 · 别称：细腻
厚薄均匀||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：厚度均匀
漏剪毛||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：剪漏
延展性||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：延伸性、可塑性、随和
阶梯毛||无英文对照 · 类别：毛皮毛被缺陷术语
凹凸毛||无英文对照 · 类别：毛皮毛被缺陷术语
机啃毛||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：剪伤毛
露毛||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：透毛
手剪伤毛||无英文对照 · 类别：毛皮毛被缺陷术语
走刀脱节||无英文对照 · 类别：毛皮毛被缺陷术语
齐毛||无英文对照 · 类别：毛皮毛被缺陷术语
腿印不好||无英文对照 · 类别：毛皮毛被缺陷术语
絮毛||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：虚毛
板面不平整||无英文对照 · 类别：毛皮毛被缺陷术语
油毛||无英文对照 · 类别：毛皮毛被缺陷术语
绿毛||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：挂铬
掉浮色||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：脱色
根尖颜色不遂||无英文对照 · 类别：毛皮毛被缺陷术语
直毛深度不足||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：直毛不够
酸醛味||无英文对照 · 类别：毛皮毛被缺陷术语
直毛不稳定||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：直毛回缩
色锈||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：熨花
熨变色||无英文对照 · 类别：毛皮毛被缺陷术语 · 别称：熨花
抓空毛||无英文对照 · 类别：毛皮毛被缺陷术语
添材适当||无英文对照 · 类别：毛皮制品主要观感质量术语 · 别称：添材相遂、添材相当
线缝正直||无英文对照 · 类别：毛皮制品主要观感质量术语
线缝适当||无英文对照 · 类别：毛皮制品主要观感质量术语
配制均匀||无英文对照 · 类别：毛皮制品主要观感质量术语 · 别称：配制合理、配料合理
用料合理||无英文对照 · 类别：毛皮制品主要观感质量术语
路分相遂||无英文对照 · 类别：毛皮制品主要观感质量术语
毛性相遂||无英文对照 · 类别：毛皮制品主要观感质量术语 · 别称：毛质相遂
毛色相遂||无英文对照 · 类别：毛皮制品主要观感质量术语
前后身相遂||无英文对照 · 类别：毛皮制品主要观感质量术语
花弯相遂||无英文对照 · 类别：毛皮制品主要观感质量术语
克毛平顺||无英文对照 · 类别：毛皮制品主要观感质量术语
脊线正直||无英文对照 · 类别：毛皮制品主要观感质量术语 · 别称：脊子直、脊骨正直
部位对称||无英文对照 · 类别：毛皮制品主要观感质量术语
腿印对正||无英文对照 · 类别：毛皮制品主要观感质量术语
板面平整||无英文对照 · 类别：毛皮制品主要观感质量术语
周边整齐||无英文对照 · 类别：毛皮制品主要观感质量术语 · 别称：四边整齐
跳线||无英文对照 · 类别：毛皮制品主要缺陷术语
重缝||无英文对照 · 类别：毛皮制品主要缺陷术语
针码不足||无英文对照 · 类别：毛皮制品主要缺陷术语 · 别称：针码过虚
漏缝||无英文对照 · 类别：毛皮制品主要缺陷术语 · 别称：缺缝、落口、脱缝
线头||无英文对照 · 类别：毛皮制品主要缺陷术语
针码过深||无英文对照 · 类别：毛皮制品主要缺陷术语 · 别称：缝口过紧
线松||无英文对照 · 类别：毛皮制品主要缺陷术语 · 别称：松线、缝线不紧
缝偏||无英文对照 · 类别：毛皮制品主要缺陷术语 · 别称：缝侧
拴毛||无英文对照 · 类别：毛皮制品主要缺陷术语 · 别称：口毛、缠毛、裹毛`
};

const BOOK_META = {
  '补充':  '零散补充词条',
  '涂饰':  '涂饰工艺术语主库',
  'Sheet1':'成品革品类名称',
  '皮革术语汇总':'皮革工业术语汇总 PDF · 中英对照',
  '毛皮术语汇总':'毛皮工业术语汇总 PDF · 纯中文术语',
  '自定义':'你自己导入的词表'
};

function parseBook(name, text){
  return text.trim().split('\n').map((line,i)=>{
    const p = line.split('|');
    return {id:name+'-'+i, cn:(p[0]||'').trim(), en:(p[1]||'').trim(), note:(p[2]||'').trim(), book:name};
  }).filter(w=>w.cn && (w.en || w.note));
}
const BUILTIN = {};
Object.keys(RAW).forEach(k=>BUILTIN[k]=parseBook(k,RAW[k]));
