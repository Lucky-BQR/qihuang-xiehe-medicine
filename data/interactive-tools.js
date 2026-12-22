// 交互式中医辨证速筛与经方/针灸选穴规则库（零依赖前端智能匹配引擎）
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.interactiveTools = {
  // 24 个核心四诊症状标签
  symptoms: [
    { id: 'chill', label: '恶寒怕冷', group: '寒热表里' },
    { id: 'fever_high', label: '高热不恶寒', group: '寒热表里' },
    { id: 'alt_chill', label: '忽冷忽热（寒热往来）', group: '寒热表里' },
    { id: 'sweat_yes', label: '微微自汗怕风', group: '寒热表里' },
    { id: 'sweat_no', label: '无汗身痛紧绷', group: '寒热表里' },
    { id: 'neck_stiff', label: '后项肩背强紧', group: '痛症部位' },
    { id: 'headache_side', label: '偏头痛/目眩', group: '痛症部位' },
    { id: 'chest_rib', label: '胸胁苦满/善叹息', group: '痛症部位' },
    { id: 'epigastric', label: '心下痞满/胃胀反酸', group: '消化二便' },
    { id: 'bitter_mouth', label: '口苦咽干', group: '寒热表里' },
    { id: 'thirst_cold', label: '大渴喜冷饮', group: '寒热表里' },
    { id: 'thirst_warm', label: '不渴或渴喜热饮', group: '寒热表里' },
    { id: 'phlegm_clear', label: '清稀白痰/流清涕', group: '呼吸津液' },
    { id: 'phlegm_yellow', label: '黄稠痰/咽喉肿痛', group: '呼吸津液' },
    { id: 'insomnia', label: '心烦失眠/早醒多梦', group: '神志气血' },
    { id: 'palpitation', label: '心悸胸闷/气短乏力', group: '神志气血' },
    { id: 'constipation', label: '大便秘结/腹实胀', group: '消化二便' },
    { id: 'loose_stool', label: '便溏泄泻/腹冷喜按', group: '消化二便' },
    { id: 'cold_limbs', label: '手脚冰凉/畏寒夜尿', group: '神志气血' },
    { id: 'edema', label: '下肢水肿/头重身困', group: '呼吸津液' },
    { id: 'dysmenorrhea', label: '痛经血块/下腹冷痛', group: '妇科痛症' },
    { id: 'low_back', label: '腰腿痛/坐骨神经痛', group: '痛症部位' },
    { id: 'tongue_pale', label: '舌淡胖有齿痕/苔白滑', group: '舌脉铁证' },
    { id: 'tongue_red', label: '舌红绛少苔/苔黄燥', group: '舌脉铁证' }
  ],

  // 8 大高频主诉一键快捷预设
  presets: [
    { name: '🌬 外感风寒有汗', symptoms: ['chill', 'sweat_yes'] },
    { name: '🥶 重感冒无汗项强', symptoms: ['chill', 'sweat_no', 'neck_stiff'] },
    { name: '🔥 流感寒包火高热', symptoms: ['chill', 'sweat_no', 'thirst_cold', 'phlegm_yellow'] },
    { name: '😮‍💨 少阳感冒/偏头痛', symptoms: ['alt_chill', 'bitter_mouth', 'chest_rib', 'headache_side'] },
    { name: '🌙 顽固失眠/心肾不交', symptoms: ['insomnia', 'palpitation', 'tongue_red'] },
    { name: '🥣 脾胃寒热痞满胃胀', symptoms: ['epigastric', 'bitter_mouth', 'loose_stool'] },
    { name: '🩸 宫寒血瘀痛经', symptoms: ['dysmenorrhea', 'cold_limbs', 'thirst_warm'] },
    { name: '❄️ 阳虚水肿/手脚冰冷', symptoms: ['cold_limbs', 'edema', 'tongue_pale', 'thirst_warm'] }
  ],

  // 18 大经典辨证论治匹配规则（经方 + 时方 + 正经配穴 + 董氏奇穴）
  patterns: [
    {
      name: '太阳中风证（营卫不和 · 表虚）',
      tags: ['chill', 'sweat_yes', 'neck_stiff'],
      coreTags: ['chill', 'sweat_yes'],
      mechanism: '风寒袭表、卫强营弱，腠理疏松故怕风微汗，肌肉不紧绷、脉浮缓。',
      formulas: '【首选经方】桂枝汤（桂枝、白芍、生姜、大枣、炙甘草）；伴项背强几几选 桂枝加葛根汤。服后啜热稀粥以助谷气微汗。',
      acupoints: '【正经配穴】风池、合谷（补）、复溜（泻）调和营卫；【董氏奇穴】重子、重仙、灵骨。',
      courseId: 'tcm-shanghan-deep',
      courseName: '精读《伤寒论》太阳篇'
    },
    {
      name: '太阳伤寒证（寒邪束表 · 表实无汗）',
      tags: ['chill', 'sweat_no', 'low_back', 'phlegm_clear'],
      coreTags: ['chill', 'sweat_no'],
      mechanism: '寒邪闭郁肌表玄府，卫阳被遏故极怕冷、完全无汗、全身骨节疼痛、脉浮紧。',
      formulas: '【首选经方】麻黄汤（麻黄、桂枝、杏仁、炙甘草）；体弱、高血压或心脏基础病患者慎用重剂麻黄。',
      acupoints: '【正经配穴】大椎、风门、列缺、合谷（泻法发汗解表），风门/大椎可配合拔罐。',
      courseId: 'tcm-renji-mastery',
      courseName: '精读倪海厦外感六经方'
    },
    {
      name: '太阳阳明合病 · 项背强紧证',
      tags: ['chill', 'sweat_no', 'neck_stiff', 'loose_stool'],
      coreTags: ['neck_stiff'],
      mechanism: '风寒客于太阳经输，津液不能上润项背经筋，见怕冷无汗、后颈肩背僵硬，或兼下利。',
      formulas: '【首选经方】葛根汤（葛根、麻黄、桂枝、白芍、生姜、大枣、炙甘草），外感项强与急性落枕王牌方。',
      acupoints: '【正经配穴】后溪（通督脉）、束骨、风池、大杼；【董氏奇穴】重子、重仙、正筋、正宗。',
      courseId: 'tcm-renji-mastery',
      courseName: '精读六个治感冒经方'
    },
    {
      name: '外寒内热 · 寒包火证（太阳表实兼阳明郁热）',
      tags: ['chill', 'sweat_no', 'thirst_cold', 'phlegm_yellow', 'insomnia'],
      coreTags: ['sweat_no', 'thirst_cold'],
      mechanism: '外有风寒紧束无汗身痛，内有阳明郁热烦躁口渴、咳吐黄痰，属表里同病实证。',
      formulas: '【首选经方】大青龙汤（壮实无汗高热烦躁）或 麻杏石甘汤（汗出而喘、肺热咳喘黄痰）。高热持续伴呼吸困难须排查肺炎！',
      acupoints: '【正经配穴】大椎、曲池、合谷、鱼际、少商点刺放血清泄肺胃郁热。',
      courseId: 'tcm-shanghan-deep',
      courseName: '精读大青龙与麻杏石甘'
    },
    {
      name: '外寒内饮 · 寒饮射肺证',
      tags: ['chill', 'sweat_no', 'phlegm_clear', 'thirst_warm', 'tongue_pale'],
      coreTags: ['phlegm_clear'],
      mechanism: '素体肺脾有寒饮停聚，外寒引动内饮上冲肺系，见喷嚏清涕、白稀泡沫痰、咳喘难卧。',
      formulas: '【首选经方】小青龙汤（麻黄、桂枝、芍药、干姜、细辛、半夏、五味子、炙甘草）；细辛严格遵守《药典》根及根茎限量。',
      acupoints: '【正经配穴】定喘、肺俞、尺泽、丰隆、太渊；【董氏奇穴】重子、重仙配水金、水通。',
      courseId: 'tcm-jingui-deep',
      courseName: '精读《金匮》痰饮咳喘'
    },
    {
      name: '少阳枢机不利证（半表半里）',
      tags: ['alt_chill', 'bitter_mouth', 'chest_rib', 'headache_side', 'epigastric'],
      coreTags: ['alt_chill', 'bitter_mouth', 'chest_rib'],
      mechanism: '邪入少阳胆与三焦半表半里，正邪交争于枢机，见往来寒热、胸胁苦满、口苦咽干目眩。',
      formulas: '【首选经方】小柴胡汤（柴胡、黄芩、半夏、党参、生姜、大枣、炙甘草）；兼大便秘结腹实满选 大柴胡汤；兼失眠惊悸选 柴胡加龙骨牡蛎汤。',
      acupoints: '【正经配穴】外关配足临泣（八脉交会黄金对）、阳陵泉、率谷、太冲；【董氏奇穴】三重穴、侧三里。',
      courseId: 'tcm-shanghan-deep',
      courseName: '精读《伤寒论》少阳柴胡七方'
    },
    {
      name: '阳明气分实热 / 腑实热结证',
      tags: ['fever_high', 'thirst_cold', 'constipation', 'tongue_red', 'insomnia'],
      coreTags: ['fever_high', 'thirst_cold'],
      mechanism: '里热炽盛充斥阳明气分（大热大汗大渴脉洪大），或与肠中燥屎相结成痞满燥实坚。',
      formulas: '【首选经方】气分无形热盛用 白虎汤（生石膏、知母、炙甘草、粳米）；阳明腑实便秘用 大承气汤 / 调胃承气汤；津亏便秘用 增液承气汤。',
      acupoints: '【正经配穴】曲池、内庭、天枢、支沟、上巨虚通腑泄热；【董氏奇穴】门金、四花中下。',
      courseId: 'tcm-wenbing-huoshen',
      courseName: '精读阳明与温病清下法'
    },
    {
      name: '卫分温热 / 肺卫风热证',
      tags: ['fever_high', 'phlegm_yellow', 'thirst_cold', 'tongue_red', 'bitter_mouth'],
      coreTags: ['phlegm_yellow', 'tongue_red'],
      mechanism: '温热邪气从口鼻上受犯肺卫，见发热重恶寒轻、咽喉红肿疼痛、咳嗽黄痰、舌尖边红。',
      formulas: '【首选名方】银翘散（辛凉平剂，咽痛发热重）或 桑菊饮（辛凉轻剂，干咳为主）；化脓性扁桃体炎/高热须排查链球菌感染。',
      acupoints: '【正经配穴】少商（井穴点刺泄热）、鱼际、列缺配照海（利咽黄金对）、合谷、大椎。',
      courseId: 'tcm-wenbing-huoshen',
      courseName: '精读温病四大家方阵'
    },
    {
      name: '中焦寒热错杂 · 心下痞证',
      tags: ['epigastric', 'bitter_mouth', 'loose_stool', 'insomnia'],
      coreTags: ['epigastric', 'loose_stool'],
      mechanism: '中焦脾胃升降失司，上热（黄连黄芩证）与下寒（干姜半夏证）互结于胃脘，见胃胀反酸口苦却又便溏怕冷。',
      formulas: '【首选经方】半夏泻心汤（半夏、黄芩、黄连、干姜、党参、大枣、炙甘草），辛开苦降、寒热平调之千古祖方。',
      acupoints: '【正经配穴】中脘、内关配公孙（胃心胸黄金对）、足三里、阴陵泉；【董氏奇穴】门金、四花上。',
      courseId: 'tcm-bencao-deep',
      courseName: '精读半夏黄连干姜药对'
    },
    {
      name: '心肾不交 / 阴虚火旺失眠证',
      tags: ['insomnia', 'palpitation', 'tongue_red', 'bitter_mouth'],
      coreTags: ['insomnia', 'tongue_red'],
      mechanism: '肾阴亏虚于下不能上济心火，心火独亢于上扰动神明，见心烦难以入睡、盗汗、舌红少苔脉细数。',
      formulas: '【首选经方】黄连阿胶汤（黄连、黄芩、白芍、阿胶、鸡子黄）或 酸枣仁汤（肝血虚虚烦不眠）、交泰丸（黄连配肉桂交通心肾）。',
      acupoints: '【正经配穴】神门、内关、三阴交、照海（补水）、申脉（泻火）、太溪、安眠穴；【董氏奇穴】镇静、下三皇。',
      courseId: 'tcm-shanghan-deep',
      courseName: '精读少阴热化与安神方'
    },
    {
      name: '少阴虚寒 · 肾阳衰微水饮证',
      tags: ['cold_limbs', 'edema', 'tongue_pale', 'thirst_warm', 'loose_stool', 'palpitation'],
      coreTags: ['cold_limbs', 'tongue_pale'],
      mechanism: '命门真阳不足、温煦气化失职，寒水泛溢，见手脚冰冷、畏寒嗜卧、下肢水肿、夜尿频多、舌淡胖齿痕。',
      formulas: '【首选经方】真武汤（炮附子先煎、茯苓、白术、白芍、生姜）温阳利水；极寒下利清谷用 四逆汤；肾气亏虚夜尿用 金匮肾气丸。炮附子严守先煎 45–60 分钟无麻感！',
      acupoints: '【正经配穴】关元、气海、肾俞、命门、足三里（重用艾灸温阳！）；【董氏奇穴】下三皇（天皇、肾关、地皇、人皇）。',
      courseId: 'tcm-renji-mastery',
      courseName: '精读扶阳与真武肾气思路'
    },
    {
      name: '太阴脾胃虚寒 · 中气不足证',
      tags: ['loose_stool', 'epigastric', 'thirst_warm', 'tongue_pale', 'palpitation'],
      coreTags: ['loose_stool', 'thirst_warm'],
      mechanism: '脾阳虚衰、运化无权，寒湿中阻，见食少腹胀、遇冷即痛即泻、喜温喜按、神疲气短。',
      formulas: '【首选经方】理中丸/附子理中汤（人参、白术、干姜、炙甘草）；中气下陷气短无力用 补中益气汤；腹痛拘急用 小建中汤。',
      acupoints: '【正经配穴】中脘、足三里、脾俞、公孙、神阙隔姜/隔盐灸；【董氏奇穴】灵骨、大白、门金。',
      courseId: 'tcm-wenbing-huoshen',
      courseName: '精读李东垣脾胃论'
    },
    {
      name: '冲任虚寒夹瘀 · 妇科痛经调经证',
      tags: ['dysmenorrhea', 'cold_limbs', 'thirst_warm', 'palpitation'],
      coreTags: ['dysmenorrhea'],
      mechanism: '胞宫冲任虚寒兼夹血瘀，寒凝血滞不通则痛，见经行小腹冷痛拒按、血块色暗、手足不温、唇干掌心微热。',
      formulas: '【首选经方】温经汤（吴茱萸、当归、川芎、芍药、桂枝、丹皮、阿胶、麦冬、半夏、人参、生姜、甘草）；伴子宫肌瘤血瘀腹痛合 桂枝茯苓丸 或 当归芍药散。',
      acupoints: '【正经配穴】三阴交、地机（脾经郄穴止痛）、关元（温灸）、次髎、血海；【董氏奇穴】妇科穴配还巢穴（王牌调经止痛对）。',
      courseId: 'tcm-jingui-deep',
      courseName: '精读《金匮》妇人三篇'
    },
    {
      name: '太阳/少阳经筋瘀阻 · 腰腿坐骨神经痛证',
      tags: ['low_back', 'cold_limbs', 'neck_stiff'],
      coreTags: ['low_back'],
      mechanism: '寒湿瘀血留滞足太阳膀胱经与足少阳胆经经筋，气血痹阻不通，见腰脊板僵、痛引臀腿外侧或后侧放射。',
      formulas: '【首选名方】寒湿重着选 甘姜苓术汤（肾着汤）或 独活寄生汤；气血痹阻合 身痛逐瘀汤 / 芍药甘草汤缓急止痛。伴马尾大小便障碍立即急诊外科！',
      acupoints: '【正经配穴】后溪配申脉、委中（刺络）、环跳、阳陵泉、秩边、昆仑；【董氏奇穴】健侧灵骨＋大白倒马针法（配合动气行步效如桴鼓）。',
      courseId: 'tcm-acupuncture-deep',
      courseName: '精读针灸坐骨痛大阵与董氏奇穴'
    },
    {
      name: '痰湿水饮上蒙 · 眩晕肥胖水肿证',
      tags: ['edema', 'epigastric', 'tongue_pale', 'headache_side', 'palpitation'],
      coreTags: ['edema', 'tongue_pale'],
      mechanism: '脾虚失运、水湿停聚中焦成痰饮，清阳不升故头晕沉重、心悸胸满、下肢浮肿、苔白腻。',
      formulas: '【首选经方】苓桂术甘汤（茯苓、桂枝、白术、炙甘草）配 泽泻汤；气虚汗出浮肿选 防己黄芪汤；痰湿眩晕选 半夏白术天麻汤。',
      acupoints: '【正经配穴】丰隆（化痰第一穴）、阴陵泉、水分、足三里、百会；【董氏奇穴】下三皇、水曲。',
      courseId: 'tcm-jingui-deep',
      courseName: '精读《金匮》水气痰饮篇'
    },
    {
      name: '气阴两虚 / 肺胃津伤久咳证',
      tags: ['insomnia', 'palpitation', 'tongue_red', 'thirst_cold'],
      coreTags: ['palpitation', 'tongue_red'],
      mechanism: '久病或温病后期耗伤肺胃心气阴，虚火上炎、津液不布，见干咳咽干、心悸气短、口干舌红少苔。',
      formulas: '【首选经方】炙甘草汤（复脉汤，心悸脉结代）或 麦门冬汤（肺胃阴虚呛咳咽干）、生脉散。',
      acupoints: '【正经配穴】太渊、太溪（金水相生）、尺泽、内关、照海、膏肓。',
      courseId: 'tcm-neijing-deep',
      courseName: '精读《内经》咳论与津液篇'
    }
  ]
};
