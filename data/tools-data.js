// 全科医学词典与六大临床速查工具大数据库：
// 20大病种中西医对照 + 72味高频核心中药 + 30首经方/时方君臣佐使拆解 + 36大必背经络要穴 + 20项检验危急值 + 16项肌骨评估特殊试验
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.tools = {
  // 1. 中西医双向互参对照表（20 大高频临床疾病，双体系严格独立、精准对照）
  crossReference: [
    { westernName: '冠心病 / 心绞痛 / 心肌梗死', westernCore: '冠脉粥样硬化致心肌缺血坏死；ECG ST-T动态演变+肌钙蛋白；STEMI争分夺秒急诊PCI，双抗+他汀+β阻滞剂二级预防', westernCourse: 'west-internal', tcmName: '胸痹 / 真心痛', tcmCore: '病机“阳微阴弦”（胸阳不足为本，痰浊/血瘀/寒凝/气滞痹阻心脉为标）；瓜蒌薤白半夏汤、血府逐瘀汤、生脉散；急性心梗严禁耽误西医再灌注抢救', tcmCourse: 'tcm-internal' },
    { westernName: '原发性高血压', westernCore: '非同日三次诊室血压≥140/90 mmHg；防控心脑肾靶器官损害；限盐减重+五大一线降压药（ACEI/ARB/CCB/利尿剂/β阻滞剂）平稳达标', westernCourse: 'west-internal', tcmName: '眩晕 / 头痛（肝阳·痰湿·肾虚）', tcmCore: '早期多肝阳上亢（天麻钩藤饮）、肥胖多痰湿中阻（半夏白术天麻汤）、老年多肝肾阴虚（杞菊地黄丸）；辅助改善头晕失眠，切忌擅自停降压药', tcmCourse: 'tcm-internal' },
    { westernName: '2型糖尿病', westernCore: '胰岛素抵抗+β细胞分泌渐衰；空腹≥7.0或餐后2h≥11.1或HbA1c≥6.5%；2-1-1控糖饮食+二甲双胍/SGLT2i/GLP-1RA', westernCourse: 'west-internal', tcmName: '消渴 / 脾瘅', tcmCore: '早期肥胖内热脾瘅（大柴胡汤/葛根芩连汤）、中期阴虚燥热三消（消渴方/玉女煎）、后期气阴两虚兼血瘀（六味地黄丸/参芪地黄汤合丹参）', tcmCourse: 'tcm-internal' },
    { westernName: '急性脑卒中（脑梗/脑出血）', westernCore: 'BE-FAST识别，急查头颅CT排除出血；脑梗≤4.5h静脉溶栓/≤24h取栓；恢复期Brunnstrom偏瘫六期神经分离运动康复', westernCourse: 'west-neuro-em', tcmName: '中风（中经络 / 中脏腑）', tcmCore: '急性期必须首选西医绿色通道急救；恢复期气虚血瘀用补阳还五汤+醒脑开窍针灸+现代运动康复，中西协同恢复步行与上肢功能效果极佳', tcmCourse: 'tcm-internal' },
    { westernName: '腰椎间盘突出症（LDH）', westernCore: 'L4-5/L5-S1髓核突出压迫神经根；直腿抬高试验阳性+MRI确诊；急性控炎+DNS核心稳定与麦肯基康复，马尾综合征急诊手术', westernCourse: 'west-rehab', tcmName: '腰痛 / 痹证（寒湿·瘀血·肾虚）', tcmCore: '腰为肾之府；寒湿用甘姜苓术汤、瘀血用身痛逐瘀汤、肾虚兼风湿用独活寄生汤；配合委中/肾俞/环跳针灸与轻巧理筋正骨（脊髓受压忌重扳）', tcmCourse: 'tcm-internal' },
    { westernName: '慢性阻塞性肺疾病（COPD）', westernCore: '舒张后FEV₁/FVC<70%；戒烟+长效支扩剂（LAMA/LABA）+肺康复缩唇腹式呼吸，急性加重抗感染+低流量吸氧（SpO₂ 88–92%）', westernCourse: 'west-internal', tcmName: '肺胀 / 喘证 / 痰饮', tcmCore: '急性发作期外寒内饮用小青龙汤、痰热郁肺用越婢加半夏汤/麻杏石甘汤；稳定期培土生金补肺纳肾（六君子汤、金匮肾气丸、三伏贴）', tcmCourse: 'tcm-internal' },
    { westernName: '支气管哮喘', westernCore: '气道慢性嗜酸性炎症与可逆性气流受限；呼气相哮鸣音；首选吸入激素联合福莫特罗（ICS-LABA）抗炎缓解，远离过敏原', westernCourse: 'west-internal', tcmName: '哮病（夙根伏痰）', tcmCore: '发作期冷哮用射干麻黄汤、热哮用定喘汤；缓解期扶正固本治肺脾肾（玉屏风散、六君子汤、七味都气丸）以拔除夙痰', tcmCourse: 'tcm-internal' },
    { westernName: '消化性溃疡 / 慢性胃炎', westernCore: '胃镜金标准+呼气试验查幽门螺杆菌（Hp）；四联疗法根除Hp 14天+PPI抑酸护黏膜，停NSAIDs伤胃药', westernCourse: 'west-internal', tcmName: '胃脘痛 / 痞满', tcmCore: '肝气犯胃柴胡疏肝散、寒热错杂半夏泻心汤、脾胃虚寒黄芪建中汤/理中丸、胃阴不足一贯煎；配中脘/足三里/内关调理', tcmCourse: 'tcm-internal' },
    { westernName: '慢性失眠障碍', westernCore: '全球一线首选非药物认知行为疗法（CBT-I），必要时短期规范应用非苯二氮䓬类或双食欲素受体拮抗剂', westernCourse: 'west-nutrition', tcmName: '不寐（心脾·心肾·肝火·痰热）', tcmCore: '肝火扰心龙胆泻肝汤、痰热扰心黄连温胆汤、心脾两虚归脾汤、肝血虚酸枣仁汤、心肾不交交泰丸；配神门/三阴交/百会/安眠穴', tcmCourse: 'tcm-internal' },
    { westernName: '膝骨关节炎（KOA）', westernCore: '关节软骨退变+骨赘增生；减重+股四头肌/臀中肌抗阻强化为基石+外用NSAIDs，终末期行全膝关节置换（TKA）', westernCourse: 'west-rehab', tcmName: '膝痹 / 骨痹', tcmCore: '肝肾亏虚为本、风寒湿瘀痹阻为标；独活寄生汤/防己黄芪汤，配内外膝眼/阳陵泉/血海温针灸与中药热敷熏洗', tcmCourse: 'tcm-acupuncture' },
    { westernName: '普通感冒 / 流行性感冒', westernCore: '多为自限性病毒感染；休息补液对症退热，确诊流感48h内奥司他韦/玛巴洛沙韦，无细菌证据切忌滥用抗生素', westernCourse: 'west-internal', tcmName: '外感风寒 / 风热 / 少阳证', tcmCore: '风寒无汗麻黄汤/葛根汤、有汗桂枝汤；风热咽痛银翘散/桑菊饮；寒热往来口苦小柴胡汤；暑湿夹滞藿香正气散', tcmCourse: 'tcm-shanghan' },
    { westernName: '高尿酸血症与痛风', westernCore: '血尿酸>420 μmol/L；急性期秋水仙碱/NSAIDs/激素迅速抗炎止痛，缓解期别嘌醇/非布司他/苯溴马隆长期降尿酸达标(<360)', westernCourse: 'west-internal', tcmName: '痛风 / 热痹（湿热浊毒）', tcmCore: '急性红肿灼痛为湿热蕴结（四妙散合白虎加桂枝汤加土茯苓/萆薢），慢性期化痰祛瘀泄浊（桃红饮合二陈汤）', tcmCourse: 'tcm-internal' },
    { westernName: '慢性肾脏病（CKD）', westernCore: 'eGFR<60或蛋白尿持续≥3月；控压降蛋白（ACEI/ARB+SGLT2i+非奈利酮）、优质低蛋白低盐饮食、防治肾性贫血与高血钾', westernCourse: 'west-internal', tcmName: '水肿 / 虚劳 / 关格', tcmCore: '早期脾肾气虚兼湿瘀（参芪地黄汤、真武汤、五苓散），辅以大黄通腑泄浊降毒素；注意规避含马兜铃酸及肾毒性草药与高钾煎剂', tcmCourse: 'tcm-internal' },
    { westernName: '甲状腺功能亢进（Graves病）', westernCore: 'FT3/FT4↑+TSH↓↓+TRAb阳性；三大疗法：抗甲状腺药（甲巯咪唑/丙硫氧嘧啶）、¹³¹I碘治疗或手术；防甲状腺危象', westernCourse: 'west-internal', tcmName: '瘿病（肝郁痰结·阴虚火旺）', tcmCore: '情志郁结化火煎津成痰；肝郁痰结用四海舒郁丸，心肝阴虚火旺用天王补心丹合栀子清肝汤；忌食高碘海藻昆布！', tcmCourse: 'tcm-external-gyn-ped' },
    { westernName: '颈椎病（神经根/颈型）', westernCore: '椎间盘退变骨赘压迫颈神经根或脊髓；Spurling挤压试验+颈椎MRI；纠正探颈上交叉体态+深颈屈肌强化，脊髓型须手术减压', westernCourse: 'west-rehab', tcmName: '项痹（经筋拘挛·太阳阳明）', tcmCore: '项背强几几用葛根汤/桂枝加葛根汤，肝肾亏虚加独活寄生汤；配合风池/大椎/后溪/颈夹脊针灸与轻巧理筋（脊髓型严禁扳法）', tcmCourse: 'tcm-tuina-yangsheng' },
    { westernName: '偏头痛 / 紧张型头痛', westernCore: '偏头痛单侧搏动伴畏光恶心（曲坦类/CGRP抑制剂/NSAIDs）；紧张型双侧紧箍感（松解枕下肌与减压）', westernCourse: 'west-neuro-em', tcmName: '头痛 / 偏头风', tcmCore: '风寒川芎茶调散、肝阳天麻钩藤饮、痰浊半夏白术天麻汤、血瘀通窍活血汤、厥阴巅顶痛吴茱萸汤；按分经引药（太阳羌活、阳明白芷、少阳柴胡、厥阴吴茱萸）', tcmCourse: 'tcm-internal' },
    { westernName: '原发性痛经 / 月经不调', westernCore: '前列腺素过度分泌致子宫平滑肌痉挛（布洛芬经前/初起即服效佳）或短效复方避孕药调周期，需超声排除子宫内膜异位症', westernCourse: 'west-obgyn-ped', tcmName: '痛经（寒凝·气滞血瘀·气血虚）', tcmCore: '寒凝胞宫用温经汤/少腹逐瘀汤、气滞血瘀用膈下逐瘀汤、气血虚弱隐痛喜按用圣愈汤；经前艾灸关元/三阴交/地机效佳', tcmCourse: 'tcm-external-gyn-ped' },
    { westernName: '湿疹 / 特应性皮炎', westernCore: '皮肤屏障受损+Th2免疫失衡；大量坚持涂抹保湿润肤剂为基础，急性期规范外用糖皮质激素/钙调磷酸酶抑制剂，重度用生物制剂度普利尤单抗', westernCourse: 'west-immune', tcmName: '湿疮（湿热浸淫·脾虚湿蕴·血虚风燥）', tcmCore: '急性渗液红肿用龙胆泻肝汤/萆薢渗湿汤，亚急性脾虚用除湿胃苓汤，慢性肥厚脱屑用当归饮子；可配合苦参/黄柏/马齿苋冷湿敷', tcmCourse: 'tcm-external-gyn-ped' },
    { westernName: '带状疱疹（水痘-带状疱疹病毒）', westernCore: '潜伏神经节病毒再激活，沿单侧皮节簇集水疱剧痛；72小时黄金期内足量伐昔洛韦/阿昔洛韦抗病毒+普瑞巴林防后遗神经痛', westernCourse: 'west-immune', tcmName: '蛇串疮 / 缠腰火丹', tcmCore: '急性肝胆湿热用龙胆泻肝汤、脾虚湿蕴除湿胃苓汤，后期气滞血瘀顽痛用桃红四物汤合柴胡疏肝散，配围刺与梅花针叩刺拔罐', tcmCourse: 'tcm-external-gyn-ped' },
    { westernName: '非酒精性脂肪肝（MASLD）与血脂异常', westernCore: '内脏脂肪堆积与胰岛素抵抗核心驱动；减重7–10%是逆转脂肪肝甚至纤维化的最有效循证手段+控制精制碳水与果糖+必要时他汀护血管', westernCourse: 'west-nutrition', tcmName: '肝癖 / 痰浊瘀阻', tcmCore: '肝郁脾虚、痰湿膏脂停聚肝络；疏肝健脾化痰降浊（逍遥散合二陈汤、泽泻汤加山楂/荷叶/决明子/丹参）配合规律有氧抗阻运动', tcmCourse: 'tcm-internal' }
  ],

  // 2. 高频核心中药大词典（72味，覆盖全20大功效分类）
  herbs: [
    // 解表药
    { name: '麻黄', category: '解表药', nature: '辛、微苦，温', meridian: '肺、膀胱经', effects: '发汗解表，宣肺平喘，利水消肿', indications: '风寒表实无汗、胸闷喘咳、风水浮肿', caution: '发汗峻烈，体虚自汗、高血压、失眠及心悸者慎用' },
    { name: '桂枝', category: '解表药', nature: '辛、甘，温', meridian: '心、肺、膀胱经', effects: '发汗解肌，温通经脉，助阳化气', indications: '风寒表虚有汗、寒凝血滞痛经/痹痛、痰饮蓄水、心悸', caution: '温热病、阴虚阳亢、血热妄行及孕妇慎用' },
    { name: '紫苏叶', category: '解表药', nature: '辛，温', meridian: '肺、脾经', effects: '解表散寒，行气和胃，解鱼蟹毒', indications: '风寒感冒兼胸闷呕恶、妊娠恶阻、食鱼蟹腹痛吐泻', caution: '不宜久煎；气虚表虚有汗者慎用' },
    { name: '防风', category: '解表药', nature: '辛、甘，微温', meridian: '膀胱、肝、脾经', effects: '祛风解表，胜湿止痛，止痉（风药中之润剂）', indications: '外感表证（风寒风热皆可配伍）、风湿痹痛、风疹瘙痒、破伤风', caution: '阴血亏虚、热病动风者不宜单用' },
    { name: '羌活', category: '解表药', nature: '辛、苦，温', meridian: '膀胱、肾经', effects: '解表散寒，祛风除湿，止痛', indications: '风寒夹湿感冒、上半身肩背酸痛、太阳经后头痛', caution: '辛温燥烈，血虚痹痛及阴虚头痛忌用' },
    { name: '白芷', category: '解表药', nature: '辛，温', meridian: '肺、胃、大肠经', effects: '解表散寒，祛风止痛，宣通鼻窍，燥湿止带，消肿排脓', indications: '阳明前额眉棱骨头痛、鼻渊鼻塞、寒湿带下、疮疡肿痛', caution: '阴虚血热者忌服' },
    { name: '细辛', category: '解表药', nature: '辛，温（小毒）', meridian: '心、肺、肾经', effects: '解表散寒，祛风止痛，通窍，温肺化饮', indications: '少阴风寒表证、剧烈头痛牙痛痹痛、寒饮咳喘', caution: '反藜芦；**散剂不过钱（1–3g），汤剂多 3–6g**，阴虚阳亢忌用' },
    { name: '薄荷', category: '解表药', nature: '辛，凉', meridian: '肺、肝经', effects: '疏散风热，清利头目，利咽透疹，疏肝行气', indications: '风热感冒、头痛目赤、咽喉肿痛、肝郁胁痛', caution: '含挥发油，入汤剂务必**后下**' },
    { name: '桑叶', category: '解表药', nature: '甘、苦，寒', meridian: '肺、肝经', effects: '疏散风热，清肺润燥，平抑肝阳，清肝明目', indications: '风热感冒、燥热咳嗽、肝阳眩晕、目赤昏花', caution: '风寒咳嗽者慎用' },
    { name: '菊花', category: '解表药', nature: '甘、苦，微寒', meridian: '肺、肝经', effects: '散风清热，平肝明目，清热解毒', indications: '风热感冒、头痛眩晕、目赤肿痛视物昏花', caution: '黄菊偏疏风清热，白菊偏平肝明目，野菊偏清热解毒' },
    { name: '柴胡', category: '解表药', nature: '辛、苦，微寒', meridian: '肝、胆、肺经', effects: '疏散退热，疏肝解郁，升举阳气', indications: '少阳往来寒热、胸胁胀痛、月经不调、中气下陷脱垂', caution: '肝阳上亢、肝风内动及阴虚火旺忌用' },
    { name: '葛根', category: '解表药', nature: '甘、辛，凉', meridian: '脾、胃、肺经', effects: '解肌退热，透疹，生津止渴，升阳止泻', indications: '外感项背强痛、热病口渴、脾虚泄泻、颈椎僵紧', caution: '煨用善止泻，生用善解肌生津' },

    // 清热药
    { name: '石膏', category: '清热药', nature: '甘、辛，大寒', meridian: '肺、胃经', effects: '生用清热泻火、除烦止渴；煅用收湿生肌', indications: '阳明气分高热大汗烦渴、肺热喘咳、胃火牙痛', caution: '脾胃虚寒及阴虚发热忌用；入煎打碎**先煎**' },
    { name: '知母', category: '清热药', nature: '苦、甘，寒', meridian: '肺、胃、肾经', effects: '清热泻火，滋阴润燥', indications: '气分热盛（配石膏）、肺热燥咳、骨蒸潮热、消渴', caution: '质润滑肠，脾虚便溏者慎用' },
    { name: '栀子', category: '清热药', nature: '苦，寒', meridian: '心、肺、三焦经', effects: '泻火除烦，清热利湿，凉血解毒（通泻三焦火热）', indications: '热病心烦不眠、湿热黄疸、血淋涩痛、外敷消扭伤瘀肿', caution: '脾虚便溏者忌服' },
    { name: '黄芩', category: '清热药', nature: '苦，寒', meridian: '肺、胆、脾、大肠经', effects: '清热燥湿，泻火解毒，止血，安胎', indications: '上焦肺热咳嗽、湿温暑湿、少阳胆热、胎热不安', caution: '脾胃虚寒者不宜' },
    { name: '黄连', category: '清热药', nature: '苦，寒', meridian: '心、脾、胃、肝、胆、大肠经', effects: '清热燥湿，泻火解毒', indications: '中焦湿热痞满呕吐、泻痢、心火亢盛烦躁失眠、消渴', caution: '大苦大寒易伤胃气，忌过量久服' },
    { name: '黄柏', category: '清热药', nature: '苦，寒', meridian: '肾、膀胱经', effects: '清热燥湿，泻火除蒸，解毒疗疮', indications: '下焦湿热黄带/淋证/足膝肿痛、阴虚骨蒸盗汗（配知母）', caution: '脾胃虚寒者忌用' },
    { name: '龙胆', category: '清热药', nature: '苦，寒', meridian: '肝、胆经', effects: '清热燥湿，泻肝胆火', indications: '肝胆湿热黄疸阴痒、肝火上炎头痛目赤耳鸣胁痛', caution: '极苦寒，中病即止防败胃' },
    { name: '金银花', category: '清热药', nature: '甘，寒', meridian: '肺、心、胃经', effects: '清热解毒，疏散风热', indications: '痈肿疔疮（外科圣药）、外感风热、温病初起、热毒血痢', caution: '脾胃虚寒及气虚疮疡脓清者忌用' },
    { name: '连翘', category: '清热药', nature: '苦，微寒', meridian: '肺、心、小肠经', effects: '清热解毒，消肿散结，疏散风热（“疮家圣药”）', indications: '风热外感、温病入营（透热转气）、瘰疬痰核痈肿', caution: '脾胃虚寒者慎用' },
    { name: '蒲公英', category: '清热药', nature: '苦、甘，寒', meridian: '肝、胃经', effects: '清热解毒，消肿散结，利湿通淋', indications: '乳痈（急性乳腺炎特效要药）、热淋涩痛、湿热黄疸', caution: '用量过大可致轻度腹泻' },
    { name: '生地黄', category: '清热药', nature: '甘、苦，寒', meridian: '心、肝、肾经', effects: '清热凉血，养阴生津', indications: '热入营血舌绛烦渴、斑疹吐衄、阴虚内热、肠燥便秘', caution: '脾虚湿滞、腹满便溏者慎用' },
    { name: '牡丹皮', category: '清热药', nature: '苦、辛，微寒', meridian: '心、肝、肾经', effects: '清热凉血，活血化瘀（透阴分伏热）', indications: '热入营血斑疹、夜热早凉无汗骨蒸、血瘀痛经闭经、肠痈', caution: '血虚有寒、月经过多及孕妇慎用' },

    // 泻下与祛风湿药
    { name: '大黄', category: '泻下药', nature: '苦，寒', meridian: '脾、胃、大肠、肝、心包经', effects: '泻下攻积，清热泻火，凉血解毒，逐瘀通经', indications: '实热积滞便秘、血热吐衄、瘀血闭经、湿热黄疸', caution: '攻下生用**后下**，活血酒制，止血炒炭；经期孕期哺乳期慎用' },
    { name: '芒硝', category: '泻下药', nature: '咸、苦，寒', meridian: '胃、大肠经', effects: '泻下通便，润燥软坚，清火消肿', indications: '实热燥结硬便（配大黄）、外敷乳痈回乳与痔疮肿痛', caution: '畏三棱；**冲服**不入煎；孕妇禁用' },
    { name: '独活', category: '祛风湿药', nature: '辛、苦，微温', meridian: '肾、膀胱经', effects: '祛风除湿，通痹止痛', indications: '下半身腰膝风寒湿痹（羌活走上、独活走下）、少阴头痛', caution: '阴虚血燥者慎用' },
    { name: '威灵仙', category: '祛风湿药', nature: '辛、咸，温', meridian: '膀胱经', effects: '祛风湿，通经络，消骨鲠', indications: '游走性风湿痹痛、肢体麻木筋脉拘挛、诸骨鲠喉', caution: '走窜伤气，气血虚弱者慎用' },
    { name: '桑寄生', category: '祛风湿药', nature: '苦、甘，平', meridian: '肝、肾经', effects: '祛风湿，补肝肾，强筋骨，安胎元', indications: '久痹腰膝酸软、肝肾不足胎动不安、高血压眩晕', caution: '性质平和，虚实夹杂久痹最宜' },

    // 化湿与利水渗湿药
    { name: '苍术', category: '化湿药', nature: '辛、苦，温', meridian: '脾、胃、肝经', effects: '燥湿健脾，祛风散寒，明目', indications: '湿阻中焦脘腹胀满便溏、风寒湿痹、湿热下注配黄柏（二妙散）', caution: '阴虚内热、气虚多汗忌用' },
    { name: '厚朴', category: '化湿药', nature: '苦、辛，温', meridian: '脾、胃、肺、大肠经', effects: '燥湿消痰，下气除满（消除胀满要药）', indications: '湿滞伤中脘腹胀满、食积便秘、痰饮喘咳、梅核气', caution: '气虚津亏及孕妇慎用' },
    { name: '广藿香', category: '化湿药', nature: '辛，微温', meridian: '脾、胃、肺经', effects: '芳香化浊，和中止呕，发表解暑', indications: '湿浊中阻脘痞呕吐、暑湿感冒吐泻（藿香正气散君药）', caution: '不宜久煎；阴虚火旺忌用' },
    { name: '砂仁', category: '化湿药', nature: '辛，温', meridian: '脾、胃、肾经', effects: '化湿开胃，温脾止泻，理气安胎', indications: '湿阻中焦不思饮食、脾胃虚寒吐泻、气滞胎动不安', caution: '入汤剂打碎**后下**；常配熟地防滋腻碍胃' },
    { name: '茯苓', category: '利水渗湿药', nature: '甘、淡，平', meridian: '心、肺、脾、肾经', effects: '利水渗湿，健脾，宁心安神', indications: '水肿尿少、痰饮眩悸、脾虚食少便溏、失眠', caution: '性平和；茯苓皮专行水，茯神偏安神' },
    { name: '泽泻', category: '利水渗湿药', nature: '甘、淡，寒', meridian: '肾、膀胱经', effects: '利水渗湿，泄热，化浊降脂', indications: '小便不利、水肿胀满、痰饮眩晕、高脂血症与脂肪肝', caution: '肾虚精滑无湿热者慎用' },
    { name: '薏苡仁', category: '利水渗湿药', nature: '甘、淡，凉', meridian: '脾、胃、肺经', effects: '利水渗湿，健脾止泻，除痹，排脓解毒', indications: '水肿脚气、脾虚泄泻、风湿痹痛、肺痈肠痈', caution: '生用偏清利除痹，炒用偏健脾止泻' },
    { name: '茵陈', category: '利水渗湿药', nature: '苦、辛，微寒', meridian: '脾、胃、肝、胆经', effects: '清利湿热，利胆退黄（治黄疸第一要药）', indications: '湿热阳黄（配栀子大黄）及寒湿阴黄（配附子干姜）', caution: '血虚萎黄无湿热者忌用' },

    // 温里、理气与消食药
    { name: '附子', category: '温里药', nature: '辛、甘，大热（有毒）', meridian: '心、肾、脾经', effects: '回阳救逆，补火助阳，散寒止痛', indications: '亡阳虚脱、肢冷脉微、肾阳虚水肿、寒湿痹痛', caution: '剧毒须用炮制品并**先煎 30–60 分钟**至无麻舌感；反半夏瓜蒌贝母白蔹白及；孕妇禁用' },
    { name: '干姜', category: '温里药', nature: '辛，热', meridian: '脾、胃、肾、心、肺经', effects: '温中散寒，回阳通脉，温肺化饮', indications: '脘腹冷痛吐泻、亡阳厥逆（配附子）、寒饮咳喘', caution: '阴虚内热、血热妄行忌用' },
    { name: '肉桂', category: '温里药', nature: '辛、甘，大热', meridian: '肾、脾、心、肝经', effects: '补火助阳，引火归元，散寒止痛，温通经脉', indications: '命门火衰、虚阳上浮（上热下寒）、寒疝痛经、阴疽', caution: '畏赤石脂；不宜久煎，宜后下或焗服' },
    { name: '吴茱萸', category: '温里药', nature: '辛、苦，热（小毒）', meridian: '肝、脾、胃、肾经', effects: '散寒止痛，降逆止呕，助阳止泻', indications: '厥阴寒凝巅顶头痛、寒疝腹痛、肝胃虚寒干呕吐涎沫、五更泄', caution: '辛热燥烈，阴虚有热忌用，用量宜轻（2–5g）' },
    { name: '陈皮', category: '理气药', nature: '辛、苦，温', meridian: '脾、肺经', effects: '理气健脾，燥湿化痰', indications: '脾胃气滞脘腹胀满、呕吐呃逆、湿痰寒痰咳嗽', caution: '阴虚燥咳、舌红少津者慎用' },
    { name: '枳实', category: '理气药', nature: '苦、辛、酸，微寒', meridian: '脾、胃、大肠经', effects: '破气消积，化痰散痞', indications: '食积气滞痞满、便秘、痰阻胸痹、脏器下垂', caution: '破气力猛，气虚及孕妇慎用；枳壳力缓偏宽胸' },
    { name: '木香', category: '理气药', nature: '辛、苦，温', meridian: '脾、胃、大肠、三焦、胆经', effects: '行气止痛，健脾消食（善行脾胃大肠滞气）', indications: '脾胃气滞胀痛、泻痢里急后重（香连丸）、胁痛', caution: '煨用实肠止泻，生用行气；阴虚津亏慎用' },
    { name: '香附', category: '理气药', nature: '辛、微苦、微甘，平', meridian: '肝、脾、三焦经', effects: '疏肝解郁，理气宽中，调经止痛（“气病之总司，女科之主帅”）', indications: '肝郁气滞胁痛胃痛、月经不调、痛经乳房胀痛', caution: '气虚无滞及阴虚血热者慎用' },
    { name: '山楂', category: '消食药', nature: '酸、甘，微温', meridian: '脾、胃、肝经', effects: '消食健胃（善消肉食油腻积滞），行气散瘀，化浊降脂', indications: '肉食积滞腹胀、产后瘀阻腹痛、高脂血症与脂肪肝', caution: '胃酸过多、消化性溃疡空腹忌多食' },

    // 活血化瘀与止血药
    { name: '川芎', category: '活血化瘀药', nature: '辛，温', meridian: '肝、胆、心包经', effects: '活血行气，祛风止痛（“血中之气药”）', indications: '血瘀气滞痛证、各型头痛（头痛不离川芎）、风湿痹痛', caution: '阴虚火旺、月经过多者慎用' },
    { name: '丹参', category: '活血化瘀药', nature: '苦，微寒', meridian: '心、心包、肝经', effects: '活血祛瘀，通经止痛，清心除烦，凉血消痈', indications: '胸痹心痛、月经不调痛经、心烦不寐、疮疡肿痛', caution: '反藜芦；无瘀血及出血倾向者慎用' },
    { name: '桃仁', category: '活血化瘀药', nature: '苦、甘，平', meridian: '心、肝、大肠经', effects: '活血祛瘀，润肠通便，止咳平喘', indications: '瘀血闭经痛经癥瘕、跌打损伤、肠燥便秘、肺痈肠痈', caution: '孕妇禁用；便溏者慎用' },
    { name: '红花', category: '活血化瘀药', nature: '辛，温', meridian: '心、肝经', effects: '活血通经，散瘀止痛', indications: '血瘀经闭痛经、胸痹心痛、跌打瘀肿（常与桃仁相须为用）', caution: '孕妇及出血倾向者禁用' },
    { name: '牛膝', category: '活血化瘀药', nature: '苦、甘、酸，平', meridian: '肝、肾经', effects: '逐瘀通经，补肝肾强筋骨，利尿通淋，引血下行', indications: '瘀血痛经、腰膝酸痛、肝阳上亢头痛眩晕/吐衄（引火血下行）', caution: '怀牛膝偏补肝肾，川牛膝偏逐瘀通络；孕妇及月经过多禁用' },
    { name: '三七', category: '止血药', nature: '甘、微苦，温', meridian: '肝、胃经', effects: '化瘀止血，活血定痛（止血不留瘀，化瘀不伤正）', indications: '内外各种出血、跌打损伤瘀肿疼痛、胸痹心痛', caution: '多研末冲服 1–3g；孕妇慎用' },
    { name: '艾叶', category: '止血药', nature: '辛、苦，温（小毒）', meridian: '肝、脾、肾经', effects: '温经止血，散寒止痛；外用祛湿止痒、艾灸温阳', indications: '虚寒性崩漏下血、宫寒痛经不孕、皮肤湿疹瘙痒', caution: '阴虚血热者慎用' },

    // 化痰止咳平喘药
    { name: '半夏', category: '化痰止咳药', nature: '辛，温（有毒）', meridian: '脾、胃、肺经', effects: '燥湿化痰，降逆止呕，消痞散结', indications: '湿痰寒痰咳嗽、痰饮眩悸、胃气上逆呕吐、梅核气心下痞', caution: '反乌头/附子；法半夏偏燥湿，姜半夏偏止呕，清半夏偏化痰' },
    { name: '桔梗', category: '化痰止咳药', nature: '苦、辛，平', meridian: '肺经', effects: '宣肺，祛痰，利咽，排脓，载药上行（舟楫之药）', indications: '咳嗽痰多、咽喉肿痛失音、肺痈吐脓', caution: '阴虚久咳咯血者慎用' },
    { name: '川贝母', category: '化痰止咳药', nature: '苦、甘，微寒', meridian: '肺、心经', effects: '清热润肺，化痰止咳，散结消痈', indications: '肺虚久咳、阴虚燥咳干咳少痰（浙贝则苦寒力强偏清热散结）', caution: '反乌头/附子；寒痰湿痰忌用' },
    { name: '瓜蒌', category: '化痰止咳药', nature: '甘、微苦，寒', meridian: '肺、胃、大肠经', effects: '清热涤痰，宽胸散结，润燥滑肠', indications: '肺热痰稠咳嗽、胸痹心痛（配薤白）、乳痈结胸、肠燥便秘', caution: '反乌头/附子；脾虚便溏及寒痰忌用' },
    { name: '苦杏仁', category: '化痰止咳药', nature: '苦，微温（小毒）', meridian: '肺、大肠经', effects: '降气止咳平喘，润肠通便', indications: '各种新久咳喘（随配伍治寒热燥咳）、肠燥便秘', caution: '含苦杏仁苷有小毒，须炒或煎透，婴儿慎用防过量' },

    // 安神、平肝息风与开窍药
    { name: '酸枣仁', category: '安神药', nature: '甘、酸，平', meridian: '肝、胆、心经', effects: '养心补肝，宁心安神，敛汗生津', indications: '肝血不足虚烦不眠、惊悸多梦、体虚多汗', caution: '宜炒用捣碎入煎；实热邪火失眠忌单用' },
    { name: '远志', category: '安神药', nature: '苦、辛，温', meridian: '心、肾、肺经', effects: '安神益智，交通心肾，祛痰开窍，消散痈肿', indications: '心肾不交失眠健忘、痰阻心窍惊痫、咳嗽痰多', caution: '含皂苷刺激胃黏膜，胃炎溃疡者宜制用（甘草水制）' },
    { name: '龙骨', category: '安神药', nature: '甘、涩，平', meridian: '心、肝、肾、大肠经', effects: '镇惊安神，平肝潜阳，收敛固涩', indications: '心神不安悸恐失眠、肝阳上亢眩晕、自汗盗汗遗精崩带', caution: '入煎打碎**先煎**；湿热积滞者忌用' },
    { name: '天麻', category: '平肝息风药', nature: '甘，平', meridian: '肝经', effects: '息风止痉，平抑肝阳，祛风通络（治眩晕之要药）', indications: '肝阳/风痰所致眩晕头痛、小儿惊风抽搐、肢体麻木', caution: '气血亏虚眩晕须配补益药同用' },
    { name: '钩藤', category: '平肝息风药', nature: '甘，凉', meridian: '肝、心包经', effects: '息风定惊，清热平肝', indications: '肝风内动惊痫抽搐、肝阳上亢高血压头痛眩晕', caution: '有效成分不耐高温，入汤剂务必**后下**（煎 5–10 分钟）' },
    { name: '石菖蒲', category: '开窍药', nature: '辛、苦，温', meridian: '心、胃经', effects: '开窍豁痰，醒神益智，化湿开胃', indications: '痰蒙清窍神昏健忘耳鸣、湿阻中焦痞满、噤口痢', caution: '阴虚阳亢、烦躁多汗者慎用' },

    // 补虚与收涩药（气、血、阴、阳全系）
    { name: '人参', category: '补虚药', nature: '甘、微苦，微温', meridian: '脾、肺、心、肾经', effects: '大补元气，复脉固脱，补脾益肺，生津安神', indications: '气虚欲脱危证、脾肺气虚、津伤口渴、失眠健忘', caution: '反藜芦、畏五灵脂；实证热证忌服；宜文火**另煎**兑服' },
    { name: '黄芪', category: '补虚药', nature: '甘，微温', meridian: '脾、肺经', effects: '补气升阳，固表止汗，利水消肿，托毒生肌', indications: '脾肺气虚、中气下陷、表虚自汗、气虚水肿、中风后遗症、疮疡久不敛口', caution: '表实邪盛、气滞湿阻、阴虚阳亢不宜单用' },
    { name: '白术', category: '补虚药', nature: '苦、甘，温', meridian: '脾、胃经', effects: '健脾益气，燥湿利水，止汗，安胎', indications: '脾虚食少便溏、痰饮眩悸水肿、表虚自汗、胎动不安', caution: '生白术通便，炒白术健脾止泻；阴虚燥渴慎用' },
    { name: '甘草', category: '补虚药', nature: '甘，平', meridian: '心、肺、脾、胃经', effects: '补脾益气，清热解毒，祛痰止咳，缓急止痛，调和诸药', indications: '脾胃虚弱、心动悸脉结代、咽喉肿痛、脘腹四肢挛急痛', caution: '反海藻大戟甘遂芫花；湿盛胀满及高血压水肿忌大剂量久服' },
    { name: '当归', category: '补虚药', nature: '甘、辛，温', meridian: '肝、心、脾经', effects: '补血活血，调经止痛，润肠通便', indications: '血虚萎黄眩晕、月经不调痛经闭经、虚寒腹痛、肠燥便秘', caution: '湿盛中满、大便溏泄慎用' },
    { name: '白芍', category: '补虚药', nature: '苦、酸，微寒', meridian: '肝、脾经', effects: '养血调经，敛阴止汗，柔肝止痛，平抑肝阳', indications: '血虚月经不调、自汗盗汗、胁痛腹痛四肢挛痛、肝阳眩晕', caution: '反藜芦；阳衰虚寒腹泻慎用' },
    { name: '熟地黄', category: '补虚药', nature: '甘，微温', meridian: '肝、肾经', effects: '补血滋阴，益精填髓', indications: '血虚萎黄心悸、肝肾阴虚腰膝酸软盗汗遗精、须发早白', caution: '性质滋腻碍胃，常配砂仁/陈皮防腻滞' },
    { name: '麦冬', category: '补虚药', nature: '甘、微苦，微寒', meridian: '心、肺、胃经', effects: '养阴生津，润肺清心', indications: '肺燥干咳、阴虚劳嗽、胃阴不足口渴、心烦失眠、肠燥便秘', caution: '风寒咳嗽及脾虚寒湿便溏忌用' },
    { name: '枸杞子', category: '补虚药', nature: '甘，平', meridian: '肝、肾经', effects: '滋补肝肾，益精明目', indications: '肝肾阴虚腰膝酸软、头晕目眩、视力减退、虚劳精亏', caution: '外邪实热、脾虚湿盛泄泻者慎用' },
    { name: '杜仲', category: '补虚药', nature: '甘，温', meridian: '肝、肾经', effects: '补肝肾，强筋骨，安胎', indications: '肾虚腰痛及慢性腰肌劳损、筋骨无力、胎动不安', caution: '盐炙入肾力强；阴虚火旺慎用' },
    { name: '淫羊藿', category: '补虚药', nature: '辛、甘，温', meridian: '肝、肾经', effects: '补肾阳，强筋骨，祛风湿', indications: '肾阳虚衰阳痿遗精、筋骨痿软、风湿痹痛、更年期高血压', caution: '阴虚火旺、相火易动者忌服' },
    { name: '五味子', category: '收涩药', nature: '酸、甘，温', meridian: '肺、心、肾经', effects: '收敛固涩，益气生津，补肾宁心', indications: '久咳虚喘、自汗盗汗、遗精滑精、久泻不止、心悸失眠', caution: '表邪未解、内有实热、咳嗽初起忌用（防闭门留寇）' }
  ],

  // 3. 经典经方与时方大词典（30首，全部带君臣佐使彩色拆解、方歌、主治与临证加减）
  formulas: [
    { name: '桂枝汤', source: '《伤寒论》群方之冠', category: '经方 · 解表调营卫', song: '桂枝芍药等量齐，姜枣甘草微火煎；解肌发表调营卫，太阳中风有汗宣。', roles: [{ role: '君', herbs: '桂枝 9g', desc: '解肌发表，散外感风寒，温通卫阳' }, { role: '臣', herbs: '白芍 9g', desc: '益阴敛营，与桂枝等量一散一收调和营卫' }, { role: '佐', herbs: '生姜 9g、大枣 3枚', desc: '姜助散寒止呕，枣助补脾益阴' }, { role: '使', herbs: '炙甘草 6g', desc: '调和诸药，辛甘化阳、酸甘化阴' }], indications: '外感风寒表虚证（发热头痛、汗出恶风、鼻鸣干呕、脉浮缓）；亦治体虚自汗、产后失调。', note: '温服后啜热稀粥助药力，覆取微似有汗，忌大汗！' },
    { name: '麻黄汤', source: '《伤寒论》辛温峻剂', category: '经方 · 辛温解表', song: '麻黄汤中用桂枝，杏仁甘草四般施；发热恶寒头项痛，喘而无汗服之宜。', roles: [{ role: '君', herbs: '麻黄 9g', desc: '发汗解表，宣肺平喘' }, { role: '臣', herbs: '桂枝 6g', desc: '温经散寒，助麻黄解表发汗' }, { role: '佐', herbs: '苦杏仁 9g', desc: '降利肺气，一宣一降平喘' }, { role: '使', herbs: '炙甘草 3g', desc: '缓麻桂峻烈，调和诸药' }], indications: '外感风寒表实证：恶寒发热、头身疼痛、**无汗而喘**、苔薄白、脉浮紧。', note: '表虚自汗、体虚、高血压及淋/疮/衄/亡血家禁用。' },
    { name: '小青龙汤', source: '《伤寒论》外寒内饮主方', category: '经方 · 解表化饮', song: '小小青龙最有功，风寒束表饮停胸；细辛半夏甘和味，姜桂麻黄芍药同。', roles: [{ role: '君', herbs: '麻黄 9g、桂枝 9g', desc: '发汗解表，宣肺平喘' }, { role: '臣', herbs: '干姜 9g、细辛 3g', desc: '温肺化饮，助麻桂散寒' }, { role: '佐', herbs: '半夏 9g、五味子 6g、白芍 9g', desc: '半夏燥湿化痰；五味子白芍酸收防肺气耗散' }, { role: '使', herbs: '炙甘草 6g', desc: '益气和中，调和诸药' }], indications: '外寒内饮证：恶寒发热无汗、喘咳、**痰多清稀白沫**、胸痞干呕、苔白滑、脉浮紧；广泛用于慢阻肺、过敏性鼻炎与寒哮。', note: '阴虚干咳或黄稠热痰忌用！' },
    { name: '小柴胡汤', source: '《伤寒论》和解第一方', category: '经方 · 和解少阳', song: '小柴胡汤和解供，半夏人参甘草从；更加黄芩生姜枣，少阳为病此方宗。', roles: [{ role: '君', herbs: '柴胡 12–24g', desc: '透达少阳半表之邪，疏利枢机' }, { role: '臣', herbs: '黄芩 9g', desc: '苦寒清泄少阳半里郁热' }, { role: '佐', herbs: '半夏 9g、生姜 9g、人参 6g、大枣 4枚', desc: '和胃降逆止呕 + 益气扶正防邪入里' }, { role: '使', herbs: '炙甘草 6g', desc: '助扶正、调和诸药' }], indications: '少阳病：往来寒热、胸胁苦满、默默不欲饮食、心烦喜呕、口苦咽干目眩脉弦；“但见一证便是”。', note: '现代广用于迁延外感、肝胆病、偏头痛、更年期与神经官能症。' },
    { name: '白虎汤', source: '《伤寒论》清气分大热', category: '经方 · 清气分热', song: '白虎膏知甘草粳，气分大热此方清；大热大汗大烦渴，脉象洪大用之灵。', roles: [{ role: '君', herbs: '生石膏 30g（先煎）', desc: '辛甘大寒，直清阳明气分炽热' }, { role: '臣', herbs: '知母 9g', desc: '清热泻火，滋阴润燥' }, { role: '佐使', herbs: '炙甘草 3g、粳米 9g', desc: '益胃护中，防大寒伤胃' }], indications: '阳明气分热盛四大症：大热、大汗、大渴引饮、脉洪大有力。', note: '伴气津两伤加人参即“白虎加人参汤”，治消渴与中暑。' },
    { name: '大承气汤', source: '《伤寒论》峻下热结祖方', category: '经方 · 寒下攻积', song: '大承气汤用硝黄，配伍枳朴效非常；痞满燥实四症见，峻下热结急存阴。', roles: [{ role: '君', herbs: '大黄 12g（后下）', desc: '泻热通便，荡涤肠胃实热积滞' }, { role: '臣', herbs: '芒硝 9g（冲服）', desc: '咸寒润燥软坚，助大黄泻下' }, { role: '佐使', herbs: '厚朴 24g、枳实 12g', desc: '行气散结消痞除满（先煎厚朴枳实）' }], indications: '阳明腑实“痞、满、燥、实”四症：大便不通、频转矢气、脘腹痞满拒按、日晡潮热、谵语、苔黄焦燥、脉沉实。', note: '得下即余勿服！孕妇及年老体弱慎用。' },
    { name: '半夏泻心汤', source: '《伤寒论》辛开苦降祖方', category: '经方 · 调和寒热', song: '半夏泻心黄连芩，干姜甘草与人参；大枣合用辛开降，寒热错杂痞满平。', roles: [{ role: '君', herbs: '半夏 12g', desc: '辛温散结消痞、降逆止呕' }, { role: '臣', herbs: '干姜 9g、黄芩 9g、黄连 3g', desc: '干姜温中，芩连清热，辛开苦降调寒热错杂' }, { role: '佐使', herbs: '人参 9g、炙甘草 9g、大枣 4枚', desc: '补益脾胃中气，复升降枢机' }], indications: '寒热错杂之心下痞满（胃胀按之濡不痛）、呕吐肠鸣下利、苔薄黄腻；广用于慢性胃炎、胃食管反流、口腔溃疡。', note: '纯虚寒或纯实热停食之痞满不宜直接套用。' },
    { name: '五苓散', source: '《伤寒论》利水化气祖方', category: '经方 · 利水渗湿', song: '五苓散治太阳腑，泽泻白术与二苓；温阳化气加桂枝，蓄水消渴水肿平。', roles: [{ role: '君', herbs: '泽泻 15g', desc: '甘淡性寒，直达肾膀胱利水渗湿' }, { role: '臣', herbs: '茯苓 9g、猪苓 9g', desc: '协同淡渗利水消肿' }, { role: '佐', herbs: '白术 9g', desc: '健脾燥湿运化水液' }, { role: '佐使', herbs: '桂枝 6g', desc: '温阳化气助膀胱气化，兼解表邪' }], indications: '太阳蓄水证（小便不利、口渴水入即吐）、水肿、水样腹泻、梅尼埃痰饮眩晕。', note: '黄煌誉其为“天然水液代谢调节剂”。' },
    { name: '苓桂术甘汤', source: '《伤寒论》《金匮要略》温阳化饮', category: '经方 · 温化痰饮', song: '苓桂术甘化饮剂，健脾渗湿温阳气；胸胁支满目眩悸，饮停中焦效最奇。', roles: [{ role: '君', herbs: '茯苓 12g', desc: '健脾渗湿、宁心安神、祛痰饮' }, { role: '臣', herbs: '桂枝 9g', desc: '温阳化气、平冲降逆' }, { role: '佐', herbs: '白术 6g', desc: '燥湿健脾，杜生痰之源' }, { role: '使', herbs: '炙甘草 6g', desc: '益气和中，配桂枝辛甘化阳' }], indications: '中阳不足之痰饮：胸胁支满、目眩心悸、起则头晕、短气而咳、舌苔白滑、脉弦滑；广用于心衰、耳石/梅尼埃眩晕、慢支。', note: '体现仲景“病痰饮者，当以温药和之”大法。' },
    { name: '理中丸（汤）', source: '《伤寒论》太阴温中主方', category: '经方 · 温中祛寒', song: '理中丸主理中乡，甘草人参术干姜；呕利腹痛阴寒盛，或加附子总扶阳。', roles: [{ role: '君', herbs: '干姜 9g', desc: '大辛大热，温中焦脾胃祛里寒' }, { role: '臣', herbs: '人参 9g', desc: '补益中气，扶正助运' }, { role: '佐', herbs: '白术 9g', desc: '健脾燥湿止泻' }, { role: '使', herbs: '炙甘草 9g', desc: '补中缓急，调和诸药' }], indications: '中焦虚寒（太阴病）：脘腹冷痛喜温喜按、自利不渴、呕吐纳呆、畏寒肢冷、舌淡苔白、脉沉细；兼肾阳虚加附子即“附子理中丸”。', note: '湿热腹泻或阴虚内热忌用。' },
    { name: '四逆汤', source: '《伤寒论》回阳救逆第一方', category: '经方 · 温里回阳', song: '四逆汤中附草姜，四肢厥冷急煎尝；腹痛吐泻脉微细，回阳救逆效非常。', roles: [{ role: '君', herbs: '熟附子 9–15g（先煎）', desc: '大辛大热，峻补先天命门真阳' }, { role: '臣', herbs: '干姜 6–9g', desc: '温中守阳，助附子回阳通脉' }, { role: '佐使', herbs: '炙甘草 6g', desc: '益气和中，减附子毒性防阳气浮越' }], indications: '少阴心肾阳虚危证：四肢厥逆、恶寒蜷卧、神衰欲寐、下利清谷、脉沉微细。', note: '真热假寒切忌误用；现代休克急救须先保西医生命支持。' },
    { name: '真武汤', source: '《伤寒论》温阳利水名方', category: '经方 · 温阳利水', song: '真武汤壮肾中阳，茯苓术芍附生姜；少阴腹痛有水气，悸眩瞤动保安康。', roles: [{ role: '君', herbs: '熟附子 9g（先煎）', desc: '温肾助阳，化气行水' }, { role: '臣', herbs: '茯苓 9g、白术 9g', desc: '健脾利水渗湿（培土制水）' }, { role: '佐', herbs: '生姜 9g、白芍 9g', desc: '生姜温散水气；白芍利小便、缓腹痛并防燥热伤阴' }], indications: '脾肾阳虚水气内停：小便不利、肢体浮肿沉重、心下悸、头眩身瞤动振振欲擗地、腹痛下利、舌淡胖苔白滑；广用于慢性心衰、肾病水肿与甲减水肿。', note: '湿热阳水浮肿忌用。' },
    { name: '当归四逆汤', source: '《伤寒论》温经养血通脉', category: '经方 · 温经散寒', song: '当归四逆桂枝芍，细辛甘草木通着；再加大枣治阴厥，脉细欲绝手足凉。', roles: [{ role: '君', herbs: '当归 12g、桂枝 9g', desc: '当归养血和血，桂枝温经散寒' }, { role: '臣', herbs: '细辛 3g、白芍 9g', desc: '细辛温通表里寒邪，白芍养血和营' }, { role: '佐使', herbs: '通草 6g、炙甘草 6g、大枣 8枚', desc: '通利血脉 + 益气健脾助生血' }], indications: '血虚寒厥证：手足厥寒、口不渴、舌淡苔白、脉沉细欲绝；现代广用于雷诺综合征、冻疮、寒凝痛经、血栓闭塞性脉管炎。', note: '即桂枝汤去生姜，加当归、细辛、通草，重用大枣。' },
    { name: '乌梅丸', source: '《伤寒论》厥阴寒热错杂总方', category: '经方 · 寒热并用', song: '乌梅丸用细辛桂，人参附子椒姜继；黄连黄柏及当归，温脏安蛔厥阴治。', roles: [{ role: '君', herbs: '乌梅 15–30g', desc: '酸温柔肝、安蛔止痛、涩肠止利' }, { role: '臣', herbs: '花椒、细辛、干姜、附子、桂枝', desc: '辛热温脏驱下寒' }, { role: '佐', herbs: '黄连、黄柏', desc: '苦寒清上热（寒热并调核心）' }, { role: '佐使', herbs: '人参、当归', desc: '益气养血扶正防寒热攻伐伤正' }], indications: '厥阴病上热下寒、寒热错杂证（烦躁吐蛔、久泻久痢、溃疡性结肠炎、过敏性哮喘、难治性胃肠功能紊乱）。', note: '配伍酸苦辛甘、寒热补泻并用，堪称经方复方之巅。' },
    { name: '炙甘草汤（复脉汤）', source: '《伤寒论》滋阴养血复脉', category: '经方 · 阴阳气血并补', song: '炙甘草汤参桂姜，麦冬生地麻仁襄；大枣阿胶加酒服，虚劳肺痿悸脉彰。', roles: [{ role: '君', herbs: '炙甘草 12g、生地黄 30g', desc: '甘草补心气，重用生地滋心血复脉' }, { role: '臣', herbs: '人参、阿胶、麦冬、麻子仁、大枣', desc: '大补气血滋阴润燥' }, { role: '佐使', herbs: '桂枝 9g、生姜 9g（加清酒煎）', desc: '辛温通阳行脉，使滋补而不滞' }], indications: '阴血不足、阳气虚弱之**心动悸、脉结代**（心律失常早搏/房颤）、气短乏力、舌淡红少苔；亦治虚劳肺痿。', note: '湿盛中满、舌苔厚腻者慎用。' },
    { name: '瓜蒌薤白半夏汤', source: '《金匮要略》胸痹通阳涤痰', category: '经方 · 通阳散结', song: '瓜蒌薤白半夏汤，白酒煎服效非常；胸痹喘息不得卧，心痛彻背化痰良。', roles: [{ role: '君', herbs: '瓜蒌实 12g', desc: '开胸涤痰散结' }, { role: '臣', herbs: '薤白 9g', desc: '辛温通阳散结、行气止痛（治胸痹专药）' }, { role: '佐', herbs: '半夏 9g', desc: '燥湿化痰、降逆和胃' }, { role: '使', herbs: '白酒（黄酒/米酒）适量', desc: '轻扬上行，助通阳行气活血' }], indications: '痰浊闭阻之胸痹：胸闷重痛、心痛彻背、喘息咳唾、不能平卧、苔白厚腻、脉弦滑；广泛用于冠心病心绞痛与慢支。', note: '阴虚火旺胸痛忌用辛温薤白白酒。' },
    { name: '银翘散', source: '《温病条辨》辛凉平剂', category: '温病 · 辛凉解表', song: '银翘散主上焦疴，竹叶荆牛豉薄荷；甘桔芦根凉解法，轻宣温热效如何。', roles: [{ role: '君', herbs: '金银花 15g、连翘 15g', desc: '疏散风热、芳香辟秽、清热解毒' }, { role: '臣', herbs: '薄荷 6g、牛蒡子 9g、荆芥穗 6g、淡豆豉 6g', desc: '辛凉透表利咽，借微温荆豉助透邪' }, { role: '佐', herbs: '淡竹叶 6g、芦根 15g、桔梗 6g', desc: '清热生津止渴，宣肺利咽' }, { role: '使', herbs: '生甘草 6g', desc: '利咽调和诸药' }], indications: '温病初起（风热感冒）：发热、微恶风寒、咽痛口渴、咳嗽、舌尖红、脉浮数。', note: '香气大出即取服，勿过煮！' },
    { name: '清营汤', source: '《温病条辨》清营透热转气', category: '温病 · 清营凉血', song: '清营汤治热传营，身热夜甚神昏蒙；犀地银翘玄连竹，丹麦同煎透热清。', roles: [{ role: '君', herbs: '水牛角（代犀角）30g、生地 15g', desc: '咸寒入营，清心解毒凉血养阴' }, { role: '臣', herbs: '玄参 9g、麦冬 9g', desc: '滋养营阴、清热生津' }, { role: '佐', herbs: '金银花 9g、连翘 6g、竹叶心 3g、黄连 5g', desc: '轻清宣透，导营分热邪转出气分而解（透热转气！）' }, { role: '佐使', herbs: '丹参 6g', desc: '清心活血防热灼成瘀' }], indications: '热入营分证：身热夜甚、口反不甚渴、心烦不寐、时有谵语、斑疹隐隐、舌绛而干、脉细数。', note: '湿热盛、苔白滑腻者忌用滋腻生地麦冬。' },
    { name: '三仁汤', source: '《温病条辨》湿温三焦主方', category: '温病 · 宣畅气机', song: '三仁杏蔻薏苡仁，朴夏白通滑竹伦；水用甘澜扬百遍，湿温初起法堪遵。', roles: [{ role: '君', herbs: '杏仁 15g、白蔻仁 6g、生薏苡仁 18g', desc: '杏仁宣利上焦肺气、蔻仁芳化中焦脾湿、薏苡仁渗利下焦湿热' }, { role: '臣', herbs: '滑石 18g、通草 6g、淡竹叶 6g', desc: '甘寒淡渗，清利湿热' }, { role: '佐使', herbs: '半夏 15g、厚朴 6g', desc: '行气化湿散满' }], indications: '湿温初起、湿重于热：头痛恶寒、身重疼痛、午后身热、胸闷不饥、面色淡黄、苔白不渴、脉弦细而濡。', note: '忌汗、忌下、忌润，专以轻宣通利三焦气机化湿。' },
    { name: '四君子汤', source: '《太平惠民和剂局方》补气总方', category: '时方 · 益气健脾', song: '四君子汤中和义，参术茯苓甘草比；益以夏陈名六君，祛痰补气阳虚宜。', roles: [{ role: '君', herbs: '人参（或党参）9–15g', desc: '甘温大补元气、健脾养胃' }, { role: '臣', herbs: '白术 9g', desc: '苦温健脾燥湿' }, { role: '佐', herbs: '茯苓 9g', desc: '甘淡渗湿健脾（苓术相合健脾祛湿）' }, { role: '使', herbs: '炙甘草 6g', desc: '益气和中，调和诸药' }], indications: '脾胃气虚证：面色萎白、语声低微、气短乏力、食少便溏、舌淡苔白、脉虚弱；加陈皮半夏成“六君子汤”兼化痰。', note: '一切补气健脾方剂之基础母方。' },
    { name: '四物汤', source: '《仙授理伤续断秘方》补血总方', category: '时方 · 补血调血', song: '四物归地芍与芎，补血调血效无穷；血虚血滞经不调，妇科圣药第一宗。', roles: [{ role: '君', herbs: '熟地黄 12g', desc: '滋阴养血填精' }, { role: '臣', herbs: '当归 9g', desc: '补血活血调经' }, { role: '佐', herbs: '白芍 9g', desc: '养血柔肝敛阴' }, { role: '使', herbs: '川芎 6g', desc: '活血行气，使全方补而不滞' }], indications: '营血虚滞证：头晕目眩、心悸失眠、面色无华、爪甲不荣、月经不调量少或闭经、脐腹作痛、舌淡脉细弦。', note: '与四君子汤合方即“八珍汤”（气血双补），再加黄芪肉桂为“十全大补汤”。' },
    { name: '补中益气汤', source: '李东垣《脾胃论》甘温除热', category: '时方 · 补气升阳', song: '补中益气芪术陈，升柴参草当归身；虚劳内伤功独擅，亦治阳虚外感因。', roles: [{ role: '君', herbs: '炙黄芪 18g', desc: '大补脾肺之气，升阳固表' }, { role: '臣', herbs: '人参 9g、白术 9g、炙甘草 6g', desc: '健脾益气培补中焦' }, { role: '佐', herbs: '当归 6g、陈皮 6g', desc: '养血和营、理气醒脾防腻滞' }, { role: '佐使', herbs: '升麻 3g、柴胡 3g', desc: '轻清少量，引清阳上升举陷' }], indications: '脾胃气虚及中气下陷（久泻脱肛、子宫/胃下垂、气虚发热自汗、重症肌无力辅助调理）。', note: '阴虚火旺或实热高热忌用。' },
    { name: '玉屏风散', source: '《究原方》固表止汗名方', category: '时方 · 益气固表', song: '玉屏风散最有灵，芪术防风三味停；表虚自汗易感冒，固表祛风效最精。', roles: [{ role: '君', herbs: '黄芪 18–30g', desc: '大补肺脾之气，固表实卫止汗' }, { role: '臣', herbs: '白术 9–12g', desc: '健脾益气（培土生金）助黄芪固表' }, { role: '佐使', herbs: '防风 6g', desc: '走表祛风邪；黄芪得防风固表不留邪，防风得黄芪祛邪不伤正' }], indications: '表虚自汗、恶风、面色㿠白、体虚反复感冒、过敏性鼻炎缓解期固本。', note: '外感表实邪盛发热时暂缓服用。' },
    { name: '归脾汤', source: '《正体类要》心脾同治名方', category: '时方 · 益气补血养心', song: '归脾汤用术参芪，归草茯神远志随；酸枣木香龙眼肉，煎加姜枣益心脾。', roles: [{ role: '君', herbs: '黄芪、人参、白术、炙甘草', desc: '补益脾气，生化气血并统摄血液' }, { role: '臣', herbs: '当归、龙眼肉', desc: '补血养心安神' }, { role: '佐', herbs: '茯神、酸枣仁、远志、木香', desc: '宁心安神定志 + 木香理气醒脾使补而不腻' }, { role: '使', herbs: '生姜、大枣', desc: '调和脾胃助运化' }], indications: '心脾气血两虚证（思虑过度所致失眠多梦、健忘心悸、体倦食少）及脾不统血证（便血、崩漏、皮下紫癜）。', note: '失眠伴明显实火口苦苔黄腻者不宜。' },
    { name: '六味地黄丸', source: '钱乙《小儿药证直诀》滋阴祖方', category: '时方 · 滋补肾阴', song: '六味地黄益肾肝，茱薯丹泽地苓专；三补三泻开合妙，阴虚内热效非凡。', roles: [{ role: '君', herbs: '熟地黄 24g', desc: '重用滋肾填精，大补真阴' }, { role: '臣', herbs: '山茱萸 12g、山药 12g', desc: '补养肝脾、涩精固肾（三补）' }, { role: '佐', herbs: '泽泻 9g、牡丹皮 9g、茯苓 9g', desc: '泻肾浊、清肝火、渗脾湿（三泻，开合相济）' }], indications: '肝肾阴虚证：腰膝酸软、头晕耳鸣、盗汗遗精、骨蒸潮热、五心烦热、舌红少苔、脉细数。', note: '脾虚便溏、苔厚腻湿重者忌久服。' },
    { name: '金匮肾气丸', source: '《金匮要略》温补肾阳祖方', category: '经方 · 温补肾阳', song: '金匮肾气治肾虚，熟地怀药及山茱；苓泽丹皮加桂附，引火归元水中火。', roles: [{ role: '君', herbs: '熟地（原方干地黄）24g、山药 12g、山茱萸 12g', desc: '大队滋阴填精，取“善补阳者，必于阴中求阳”' }, { role: '臣', herbs: '炮附子 3g、肉桂（原方桂枝）3g', desc: '少量温热微微生火，鼓舞肾中真阳' }, { role: '佐使', herbs: '泽泻 9g、茯苓 9g、丹皮 9g', desc: '利水渗湿、清泄相火防温补滞腻' }], indications: '肾阳不足证：腰痛脚软、身半以下常有冷感、少腹拘急、小便不利或夜尿频多、痰饮水肿、消渴；舌淡胖苔白脉沉迟。', note: '口干咽燥、舌红无苔之纯阴虚火旺忌服。' },
    { name: '逍遥散', source: '《太平惠民和剂局方》调肝圣方', category: '时方 · 调和肝脾', song: '逍遥散用当归芍，柴苓术草加姜薄；肝郁血虚脾气弱，调和肝脾效最卓。', roles: [{ role: '君', herbs: '柴胡 9g', desc: '疏肝解郁，条达肝木' }, { role: '臣', herbs: '当归 9g、白芍 9g', desc: '养血柔肝，使肝体得濡' }, { role: '佐', herbs: '白术 9g、茯苓 9g、煨生姜、薄荷', desc: '健脾实土防木乘土；薄荷助疏郁热' }, { role: '使', herbs: '炙甘草 4.5g', desc: '益气补中缓肝急' }], indications: '肝郁血虚脾弱证：两胁作痛、头痛目眩、神疲食少、月经不调、乳房胀痛、情绪抑郁；化火加丹皮栀子名“丹栀逍遥散”。', note: '妇科与内科情志相关疾病使用频率极高。' },
    { name: '血府逐瘀汤', source: '王清任《医林改错》活血名方', category: '时方 · 活血化瘀', song: '血府当归生地桃，红花甘草壳赤芍；柴胡芎桔牛膝等，血化下行不作劳。', roles: [{ role: '君', herbs: '桃仁 12g、红花 9g', desc: '强力活血化瘀消滞' }, { role: '臣', herbs: '赤芍 6g、川芎 4.5g、牛膝 9g', desc: '活血行气，牛膝引瘀下行' }, { role: '佐', herbs: '生地 9g、当归 9g、柴胡 3g、枳壳 6g、桔梗 4.5g', desc: '活血兼养血 + 桔梗枳壳一升一降宽胸行气' }, { role: '使', herbs: '甘草 3g', desc: '调和诸药' }], indications: '胸中血瘀证：胸痛固定刺痛、顽固头痛、顽固失眠急躁、呃逆心悸、舌暗有瘀斑。', note: '孕妇及出血倾向者禁用。' },
    { name: '补阳还五汤', source: '王清任《医林改错》中风恢复名方', category: '时方 · 益气活血', song: '补阳还五赤芍芎，归尾通经佐地龙；四两黄芪为主药，血中瘀滞用桃红。', roles: [{ role: '君', herbs: '生黄芪 60–120g（重用）', desc: '大补元气，气旺血行、祛瘀不伤正' }, { role: '臣', herbs: '当归尾 6g', desc: '活血通络不伤血' }, { role: '佐', herbs: '赤芍 5g、川芎 3g、桃仁 3g、红花 3g、地龙 3g', desc: '轻剂量协同化瘀通络（重气轻血为精髓）' }], indications: '中风后气虚血瘀证：半身不遂、口眼歪斜、语言謇涩、口角流涎、下肢痿废、脉缓无力。', note: '阴虚阳亢、肝风内动及脑出血急性期严禁使用！' },
    { name: '二陈汤 & 温胆汤', source: '《和剂局方》&《三因方》治痰总方', category: '时方 · 燥湿化痰', song: '二陈汤用半夏陈，益以茯苓甘草臣；加进竹茹与枳实，温胆化痰安神灵。', roles: [{ role: '君', herbs: '法半夏 15g', desc: '燥湿化痰、降逆和胃' }, { role: '臣', herbs: '陈皮 15g', desc: '理气行滞燥湿（治痰先治气）' }, { role: '佐', herbs: '茯苓 9g（温胆汤加竹茹6g、枳实6g）', desc: '健脾渗湿杜生痰之源；竹茹枳实清胆和胃化热痰' }, { role: '使', herbs: '炙甘草 4.5g、生姜、乌梅/大枣', desc: '调和诸药、和胃降逆' }], indications: '二陈汤治一切湿痰（咳嗽白痰易咯、胸膈痞闷、苔白滑腻）；温胆汤治胆郁痰扰（失眠多梦、惊悸眩晕、苔黄腻）。', note: '燥痰干咳及吐血者忌用二陈汤。' },
    { name: '独活寄生汤', source: '孙思邈《千金要方》久痹王牌', category: '时方 · 祛风湿补肝肾', song: '独活寄生艽防辛，归芎地芍桂苓均；杜仲牛膝人参草，冷风顽痹屈能伸。', roles: [{ role: '君', herbs: '独活 9g', desc: '善搜下焦腰膝伏风寒湿' }, { role: '臣', herbs: '细辛 3g、防风 6g、秦艽 6g、肉桂 6g', desc: '祛风除湿、温经散寒通痹' }, { role: '佐', herbs: '桑寄生、杜仲、牛膝、四物汤+参苓', desc: '补肝肾强筋骨 + 益气养血扶正祛邪' }, { role: '使', herbs: '甘草 6g', desc: '调和诸药' }], indications: '久痹肝肾两亏气血不足：腰膝冷痛、关节屈伸不利、麻木畏寒；广用于腰椎间盘突出恢复期与膝骨关节炎。', note: '红肿灼热之急性热痹忌用。' }
  ],

  // 4. 全身 36 大高频必背经络要穴精准速查 + 子午流注时钟
  acupoints: [
    // 头面颈项部
    { name: '百会 (GV20)', meridian: '督脉', special: '诸阳之会', location: '前发际正中直上 5 寸，两耳尖连线中点', indications: '中风眩晕头痛、失眠健忘、脱肛子宫脱垂（灸法升阳）', note: '平刺 0.5–0.8 寸；升阳多灸，泻火降压可点刺放血' },
    { name: '印堂 (EX-HN3)', meridian: '经外奇穴', special: '安神通窍要穴', location: '额部，两眉头连线中点', indications: '前头痛、眩晕、失眠焦虑、鼻炎鼻塞、小儿惊风', note: '提捏皮肤向下平刺 0.3–0.5 寸' },
    { name: '太阳 (EX-HN5)', meridian: '经外奇穴', special: '偏头痛要穴', location: '眉梢与目外眦之间，向后约 1 横指凹陷处', indications: '偏头痛、目赤肿痛、三叉神经痛、面瘫', note: '直刺或斜刺 0.3–0.5 寸，亦可三棱针点刺放血退赤肿' },
    { name: '迎香 (LI20)', meridian: '手阳明大肠经', special: '通鼻窍第一穴', location: '鼻翼外缘中点旁，鼻唇沟中', indications: '过敏性鼻炎、鼻塞鼻衄、嗅觉减退、面瘫口歪', note: '向内上方斜刺 0.3–0.5 寸，禁灸' },
    { name: '颊车 (ST6)', meridian: '足阳明胃经', special: '面口要穴', location: '下颌角前上方约 1 横指，咀嚼时咬肌隆起最高处', indications: '口眼歪斜、下牙痛、颞下颌关节紊乱、腮腺炎', note: '常与地仓透刺治周围性面瘫' },
    { name: '风池 (GB20)', meridian: '足少阳胆经', special: '手足少阳与阳维交会', location: '项后区枕骨之下，胸锁乳突肌与斜方肌上端之间凹陷', indications: '外感风邪、头痛眩晕、颈椎病、失眠、近视、中风', note: '针尖务必**朝向鼻尖方向**斜刺 0.8–1.2 寸，严禁向内上方深刺防伤延髓！' },
    { name: '大椎 (GV14)', meridian: '督脉', special: '诸阳之会', location: '第 7 颈椎棘突下凹陷中（低头颈后最高骨下）', indications: '外感高热（放血拔罐退热奇效）、颈椎病、哮喘、阳虚怕冷（艾灸振阳）', note: '斜向上刺 0.5–1 寸，忌直刺深刺防伤脊髓' },
    { name: '肩井 (GB21)', meridian: '足少阳胆经', special: '肩颈通调要穴', location: '大椎穴与肩峰外侧端连线中点', indications: '肩背酸痛、落枕、乳腺炎缺乳、中风', note: '**严禁直刺深刺（防肺尖气胸）！孕妇禁针！**' },

    // 上肢部
    { name: '尺泽 (LU5)', meridian: '手太阴肺经', special: '合穴（子穴）', location: '肘横纹中，肱二头肌腱桡侧凹陷处', indications: '肺热咳嗽气喘咯血、急性吐泻（点刺放血）、肘臂挛痛', note: '直刺 0.8–1.2 寸；实热喘咳泻子穴极效' },
    { name: '列缺 (LU7)', meridian: '手太阴肺经', special: '络穴 / 八脉交会(任脉) / 四总穴', location: '桡骨茎突上方，腕横纹上 1.5 寸（虎口交叉食指尖处）', indications: '颈项强痛、偏头痛、咳嗽气喘、咽喉肿痛、面瘫', note: '“头项寻列缺”，向上或向下斜刺 0.3–0.5 寸' },
    { name: '太渊 (LU9)', meridian: '手太阴肺经', special: '输/原穴 / 八会穴之脉会', location: '腕掌侧远端横纹桡侧，桡动脉搏动处', indications: '无脉症/脉管炎、久咳气喘、咽痛、腕痛', note: '务必避开桡动脉直刺 0.3–0.5 寸' },
    { name: '合谷 (LI4)', meridian: '手阳明大肠经', special: '原穴 / 四总穴', location: '手背第 1、2 掌骨间，第 2 掌骨桡侧中点', indications: '头面五官一切痛症（牙痛/头痛/面瘫/鼻炎）、外感发热、痛经', note: '**孕妇禁针！**配太冲称“开四关”，行气止痛力极强' },
    { name: '曲池 (LI11)', meridian: '手阳明大肠经', special: '合穴', location: '屈肘成直角，肘横纹外侧端与肱骨外上髁连线中点', indications: '高热、高血压、荨麻疹湿疹皮肤瘙痒、上肢不遂、网球肘', note: '清热凉血消风第一要穴，直刺 1–1.5 寸' },
    { name: '内关 (PC6)', meridian: '手厥阴心包经', special: '络穴 / 八脉交会(阴维)', location: '腕掌侧远端横纹上 2 寸，掌长肌腱与桡侧腕屈肌腱间', indications: '心悸胸闷心绞痛、胃痛呕吐晕车、失眠焦虑抑郁', note: '配公孙善治心胸胃一切疾患，晕车按压速效' },
    { name: '神门 (HT7)', meridian: '手少阴心经', special: '输穴 / 原穴', location: '腕掌侧远端横纹尺侧端，尺侧腕屈肌腱桡侧凹陷', indications: '失眠多梦、心悸怔忡、惊恐健忘、心烦痴呆', note: '养心安神第一要穴，直刺 0.3–0.5 寸' },
    { name: '外关 (TE5)', meridian: '手少阳三焦经', special: '络穴 / 八脉交会(阳维)', location: '腕背侧远端横纹上 2 寸，尺骨与桡骨间隙中点', indications: '热病、偏头痛、耳鸣耳聋、胁痛、落枕、上肢痹痛', note: '与内关内外相对，常透刺治顽固肢痛与热病' },
    { name: '后溪 (SI3)', meridian: '手太阳小肠经', special: '输穴 / 八脉交会(督脉)', location: '微握拳，第 5 掌指关节尺侧近端赤白肉际凹陷处', indications: '急性落枕颈痛、急性腰扭伤（配运动针法）、耳鸣、盗汗', note: '通督脉，治脊柱强痛神穴' },
    { name: '肩髃 (LI15)', meridian: '手阳明大肠经', special: '肩关节主穴', location: '三角肌区，肩峰外侧缘前端下凹陷中（外展臂见前凹）', indications: '肩周炎、肩袖损伤、上肢不遂、风疹', note: '常与肩髎、肩前合称“肩三针”' },

    // 胸腹部与腰背部
    { name: '膻中 (CV17)', meridian: '任脉', special: '心包募穴 / 八会穴之气会', location: '前正中线平第 4 肋间（两乳头连线中点）', indications: '胸闷心悸心痛、气喘咳嗽、乳汁少/乳腺增生、情志郁结', note: '平刺 0.3–0.5 寸，宽胸理气第一要穴' },
    { name: '中脘 (CV12)', meridian: '任脉', special: '胃募穴 / 八会穴之腑会', location: '上腹部前正中线，脐中上 4 寸（胸剑联合与脐中点）', indications: '胃痛、腹胀、反酸、呕吐泄泻、黄疸、失眠', note: '一切胃肠中焦病核心主穴，直刺 1–1.5 寸' },
    { name: '天枢 (ST25)', meridian: '足阳明胃经', special: '大肠募穴', location: '腹部，横平脐中，前正中线旁开 2 寸', indications: '便秘、腹泻、腹痛腹胀、肠易激综合征、月经不调', note: '双向调节肠道蠕动（便秘深刺、腹泻艾灸）' },
    { name: '气海 (CV6)', meridian: '任脉', special: '肓之原穴', location: '下腹部前正中线，脐中下 1.5 寸', indications: '元气虚弱、脏器下垂、遗尿阳痿、痛经崩漏、腹胀泄泻', note: '补气强壮要穴，尤宜艾灸；孕妇慎用' },
    { name: '关元 (CV4)', meridian: '任脉', special: '小肠募穴 / 足三阴任脉交会', location: '下腹部前正中线，脐中下 3 寸', indications: '元气虚脱、肾虚阳痿、宫寒痛经不孕、尿频遗尿、保健长寿', note: '温补下焦培元固本第一灸穴；针刺前须排空膀胱' },
    { name: '肺俞 (BL13)', meridian: '足太阳膀胱经', special: '肺之背俞穴', location: '第 3 胸椎棘突下，后正中线旁开 1.5 寸', indications: '咳嗽气喘、感冒发热、骨蒸盗汗、皮肤瘙痒', note: '**胸背部只宜斜刺 0.5–0.8 寸，严禁直刺深刺防气胸！**' },
    { name: '心俞 (BL15)', meridian: '足太阳膀胱经', special: '心之背俞穴', location: '第 5 胸椎棘突下，后正中线旁开 1.5 寸', indications: '心悸心痛、失眠健忘、梦遗盗汗、癫狂痫', note: '斜刺 0.5–0.8 寸防气胸' },
    { name: '膈俞 (BL17)', meridian: '足太阳膀胱经', special: '八会穴之血会', location: '第 7 胸椎棘突下（平肩胛下角），后正中线旁开 1.5 寸', indications: '一切血证（贫血/吐衄/血瘀痛证）、顽固呃逆、瘾疹', note: '斜刺 0.5–0.8 寸；配血海调血极佳' },
    { name: '肾俞 (BL23)', meridian: '足太阳膀胱经', special: '肾之背俞穴', location: '第 2 腰椎棘突下，后正中线旁开 1.5 寸', indications: '肾虚腰痛、耳鸣耳聋、阳痿遗精、水肿、月经不调', note: '直刺 0.5–1 寸，防过深伤肾脏；艾灸温肾极效' },
    { name: '命门 (GV4)', meridian: '督脉', special: '补肾助阳要穴', location: '第 2 腰椎棘突下凹陷中，后正中线上（与脐相对）', indications: '肾阳虚衰、畏寒肢冷、腰脊强痛、五更泄泻、宫寒', note: '温灸命门配关元乃扶阳大法' },

    // 下肢部
    { name: '环跳 (GB30)', meridian: '足少阳胆经', special: '坐骨神经痛主穴', location: '臀区，股骨大转子最凸点与骶管裂孔连线的外 1/3 与内 2/3 交点', indications: '坐骨神经痛、腰腿痛、下肢痿痹、半身不遂', note: '用长毫针直刺 2–3 寸，常求向下肢放射之“电击样”针感' },
    { name: '血海 (SP10)', meridian: '足太阴脾经', special: '调血祛风要穴', location: '屈膝，髌底内侧端上 2 寸，股内侧肌隆起处', indications: '月经不调痛经、荨麻疹湿疹皮肤瘙痒、膝内侧痛', note: '直刺 1–1.5 寸，“治风先治血，血行风自灭”' },
    { name: '足三里 (ST36)', meridian: '足阳明胃经', special: '合穴 / 胃下合穴 / 四总穴', location: '犊鼻（外膝眼）下 3 寸，胫骨前嵴外 1 横指', indications: '一切脾胃病、气血亏虚、下肢痿痹、强壮防病保健', note: '“若要安，三里常不干”，针灸艾灸强壮第一穴' },
    { name: '阳陵泉 (GB34)', meridian: '足少阳胆经', special: '合穴 / 八会穴之筋会', location: '小腿外侧，腓骨头前下方凹陷中', indications: '一切筋病（抽筋/肌腱炎/落枕/膝痛/肩痛）、胁痛口苦、偏瘫', note: '“筋会阳陵泉”，运动康复与肌筋膜痉挛高频要穴' },
    { name: '丰隆 (ST40)', meridian: '足阳明胃经', special: '络穴（化痰第一穴）', location: '小腿外侧，外踝尖上 8 寸，胫骨前肌外缘', indications: '一切有形/无形痰湿病（咳嗽痰多、痰浊眩晕、高血脂、肥胖、癫狂）', note: '健脾化痰第一要穴，直刺 1–1.5 寸' },
    { name: '委中 (BL40)', meridian: '足太阳膀胱经', special: '合穴 / 膀胱下合穴 / 四总穴', location: '膝后区，腘横纹中点', indications: '急慢性腰背痛、坐骨神经痛、下肢痿痹、中暑吐泻（点刺放血）', note: '“腰背委中求”，深层有腘动静脉须避开血管' },
    { name: '三阴交 (SP6)', meridian: '足太阴脾经', special: '肝脾肾三阴交会穴', location: '内踝尖上 3 寸，胫骨内侧缘后际', indications: '妇科经带胎产一切病、脾胃虚弱、失眠、泌尿生殖病', note: '**孕妇禁针！**调肝脾肾三脏王牌要穴' },
    { name: '太溪 (KI3)', meridian: '足少阴肾经', special: '输穴 / 原穴', location: '踝区，内踝尖与跟腱之间的凹陷中', indications: '肾虚腰酸耳鸣、消渴失眠、阴虚咽痛、足跟痛', note: '滋阴益肾总穴，兼补肾阳' },
    { name: '太冲 (LR3)', meridian: '足厥阴肝经', special: '输穴 / 原穴', location: '足背第 1、2 跖骨间，跖骨底结合部前方凹陷', indications: '肝阳上亢头痛眩晕高血压、抑郁易怒、目赤痛、月经不调', note: '疏肝平肝第一要穴，配合谷称“开四关”' },
    { name: '涌泉 (KI1)', meridian: '足少阴肾经', special: '井穴（急救与引火归元）', location: '足底前 1/3 凹陷处（蜷足时足前部凹陷中心）', indications: '昏厥急救、失眠多梦、高血压眩晕、阴虚咽痛、小儿惊风', note: '常用吴茱萸研末醋调贴敷涌泉引火归元降虚火' }
  ],

  ziwuClock: [
    { branch: '子时', hours: [23, 0], timeStr: '23:00–01:00', meridian: '足少阳胆经', tip: '一阳初生，务必入睡养胆气，忌熬夜宵夜。' },
    { branch: '丑时', hours: [1, 2], timeStr: '01:00–03:00', meridian: '足厥阴肝经', tip: '人卧则血归于肝，深度睡眠利于藏血代谢与情绪修复。' },
    { branch: '寅时', hours: [3, 4], timeStr: '03:00–05:00', meridian: '手太阴肺经', tip: '气血始注肺经朝百脉，肺虚或痰热者易此时早醒咳嗽。' },
    { branch: '卯时', hours: [5, 6], timeStr: '05:00–07:00', meridian: '手阳明大肠经', tip: '起床饮温水，最宜排便清浊气。' },
    { branch: '辰时', hours: [7, 8], timeStr: '07:00–09:00', meridian: '足阳明胃经', tip: '胃经当令，务必进食温热营养早餐，忌空腹冷饮。' },
    { branch: '巳时', hours: [9, 10], timeStr: '09:00–11:00', meridian: '足太阴脾经', tip: '脾主运化气血最盛，是一天脑力学习与工作黄金高峰。' },
    { branch: '午时', hours: [11, 12], timeStr: '11:00–13:00', meridian: '手少阴心经', tip: '心火最旺阴阳交接，宜小憩 15–30 分钟养心神。' },
    { branch: '未时', hours: [13, 14], timeStr: '13:00–15:00', meridian: '手太阳小肠经', tip: '泌别清浊吸收精华，午餐宜在 13 点前完成。' },
    { branch: '申时', hours: [15, 16], timeStr: '15:00–17:00', meridian: '足太阳膀胱经', tip: '气血上注于脑，记性好、宜多饮温水排浊并适度伸展脊背。' },
    { branch: '酉时', hours: [17, 18], timeStr: '17:00–19:00', meridian: '足少阴肾经', tip: '肾藏精封藏之始，宜温和运动、清淡晚餐，忌过劳。' },
    { branch: '戌时', hours: [19, 20], timeStr: '19:00–21:00', meridian: '手厥阴心包经', tip: '宜放松散步、远离高压争执，护心包愉悦情志。' },
    { branch: '亥时', hours: [21, 22], timeStr: '21:00–23:00', meridian: '手少阳三焦经', tip: '三焦通百脉，宜温水泡脚、减少蓝光，准备入眠。' }
  ],

  // 5. 西医临床检验指标与危急值大表（20项全科覆盖）
  labValues: [
    { group: '血常规', item: '白细胞计数（WBC）', ref: '3.5 – 9.5 × 10⁹/L', critical: '< 2.0 或 > 30 × 10⁹/L', meaning: '中性粒细胞↑提示细菌感染/组织坏死；淋巴细胞↑提示病毒感染；嗜酸性粒细胞↑见于过敏/寄生虫' },
    { group: '血常规', item: '血红蛋白（Hb）与 MCV', ref: '男 130–175 / 女 115–150 g/L；MCV 80–100 fL', critical: 'Hb < 60 g/L（重度贫血）', meaning: 'MCV<80 小细胞（缺铁/地贫）；MCV>100 大细胞（缺叶酸/B₁₂巨幼贫）；正细胞见于急性失血/再障/肾性贫血' },
    { group: '血常规', item: '血小板（PLT）', ref: '125 – 350 × 10⁹/L', critical: '< 30 × 10⁹/L（高出血风险）', meaning: '过低警惕自发性内脏/颅内出血（ITP/DIC/再障）；过高警惕血栓风险' },
    { group: '炎症感染', item: 'C反应蛋白（CRP）/ 降钙素原（PCT）', ref: 'CRP < 10 mg/L；PCT < 0.05 ng/mL', critical: 'PCT > 2.0（高度提示脓毒症）', meaning: 'PCT 对严重细菌感染与脓毒症特异性极高，可指导抗菌药启用与停用' },
    { group: '电解质', item: '血钾（K⁺）', ref: '3.5 – 5.5 mmol/L', critical: '< 2.8 或 > 6.2 mmol/L', meaning: '高钾致心室停搏/高尖T波（急救：葡萄糖酸钙稳膜+胰岛素糖+排钾）；低钾致肌无力/U波/恶性心律失常' },
    { group: '电解质', item: '血钠（Na⁺）', ref: '137 – 147 mmol/L', critical: '< 120 或 > 160 mmol/L', meaning: '严重低钠致脑水肿抽搐；纠正慢性低钠严禁过快（24h ≤ 8 mmol/L，防脑桥中央髓鞘溶解症！）' },
    { group: '电解质', item: '血钙（Ca²⁺）', ref: '2.11 – 2.52 mmol/L（结合白蛋白校正）', critical: '< 1.6 或 > 3.5 mmol/L', meaning: '低钙致手足搐搦（Chvostek/Trousseau征）；高钙警惕甲旁亢与恶性肿瘤骨转移' },
    { group: '糖代谢', item: '空腹血糖 / 糖化血红蛋白（HbA1c）', ref: 'FBG 3.9–6.1 mmol/L；HbA1c 4%–6%', critical: '< 2.8（低血糖昏迷）或 > 22.2 mmol/L', meaning: 'HbA1c 反映近 2–3 个月平均血糖，≥6.5% 为糖尿病诊断标准之一' },
    { group: '血脂代谢', item: '低密度脂蛋白（LDL-C）/ 甘油三酯（TG）', ref: 'LDL-C < 3.4（极高危<1.4）；TG < 1.7 mmol/L', critical: 'TG > 5.6（急性胰腺炎高危！）', meaning: 'LDL-C 是动脉粥样硬化斑块首要元凶，按心血管危险分层严格控低；极高TG须贝特类防胰腺炎' },
    { group: '肝功能', item: '谷丙/谷草转氨酶（ALT / AST）', ref: '0 – 40 U/L', critical: '> 500 U/L（急性肝细胞坏死）', meaning: 'ALT 对肝细胞膜损伤最特异；酒精性肝病或肝硬化常呈 AST/ALT > 2' },
    { group: '肝功能', item: '总胆红素（TBIL）/ 直接胆红素（DBIL）', ref: 'TBIL 3.4–20.5；DBIL 0–6.8 μmol/L', critical: 'TBIL > 342（重度黄疸/肝衰）', meaning: '以间接胆红素为主→溶血性黄疸；以直接胆红素为主+ALP/GGT↑→梗阻性胆汁淤积' },
    { group: '肝功能', item: '血清白蛋白（ALB）与血氨', ref: 'ALB 40–55 g/L；血氨 18–72 μmol/L', critical: '血氨显著↑伴神志改变（肝性脑病）', meaning: '白蛋白反映肝脏合成储备与营养状况（<30g/L易致水肿腹水）' },
    { group: '肾功能', item: '血肌酐（Cr）与估算滤过率（eGFR）', ref: 'Cr 男57–111/女41–81 μmol/L；eGFR ≥ 90', critical: '急性倍增（AKI）或 Cr > 707', meaning: 'eGFR < 60 持续 3 个月以上确诊慢性肾脏病（CKD 3期起），是调整经肾排泄药剂量的核心依据' },
    { group: '嘌呤代谢', item: '血尿酸（UA）', ref: '男 < 420 / 女 < 360 μmol/L', critical: '> 540（痛风及尿酸性肾病高危）', meaning: '痛风急性发作期血尿酸可因应激暂时“假正常”，不可据此排除痛风' },
    { group: '心肌标志物', item: '高敏肌钙蛋白（hs-cTnI/T）', ref: '低于第99百分位上限', critical: '动态显著升高（心肌坏死）', meaning: '诊断急性心肌梗死最敏感、最特异的“金标准”血清学指标（须结合ECG与症状）' },
    { group: '心衰指标', item: 'BNP / NT-proBNP', ref: 'BNP < 100 pg/mL；NT-proBNP < 300', critical: '显著升高（急性失代偿心衰）', meaning: '对排除急性心源性呼吸困难具有极高阴性预测价值，肾功能不全时数值可偏高' },
    { group: '凝血功能', item: 'PT/INR、APTT 与 D-二聚体', ref: 'INR 0.8–1.2（华法林目标2–3）；D-二聚体 < 0.5', critical: 'INR > 4.5（大出血高危）；D-二聚体骤升', meaning: 'PT测外源凝血，APTT测内源凝血（肝素监测）；D-二聚体阴性可高效排除肺栓塞 PE / DVT' },
    { group: '甲状腺功能', item: 'TSH / FT3 / FT4', ref: 'TSH 0.35–4.94 mIU/L', critical: 'TSH测不出+FT4爆表伴高热心动过速（甲亢危象）', meaning: '原发甲亢 TSH↓FT4↑；原发甲减 TSH↑FT4↓（详见内分泌三轴图）' },
    { group: '动脉血气', item: 'pH / PaO₂ / PaCO₂ / 乳酸（Lac）', ref: 'pH 7.35–7.45；PaO₂ 80–100；PaCO₂ 35–45；Lac < 2', critical: 'pH<7.20或>7.60；PaO₂<50；Lac>4.0', meaning: 'PaO₂<60为呼衰（伴PaCO₂>50为Ⅱ型呼衰）；乳酸↑直接提示组织低灌注休克' },
    { group: '尿常规', item: '尿蛋白 / 尿红细胞 / 尿酮体 / 尿白细胞', ref: '均阴性（-）', critical: '尿酮体 +++ 伴高血糖酸中毒（DKA）', meaning: '尿蛋白持续阳性查24h尿蛋白/UACR；尿白细胞+亚硝酸盐阳性提示尿路感染' }
  ],

  // 6. 骨科肌骨与周围神经快速评估特殊试验（16项全身系统覆盖）
  orthoTests: [
    { region: '颈椎神经根', test: 'Spurling 椎间孔挤压试验', method: '患者头颈向患侧侧屈微后伸，检查者自头顶向下垂直轻压', positive: '诱发向同侧上肢放射痛或麻木 → 提示神经根型颈椎病' },
    { region: '颈椎神经根', test: 'Eaton 臂丛神经牵拉试验', method: '一手推患者头向健侧侧屈，另一手握患肢腕部向相反方向轻拉', positive: '患侧上肢出现放射性痛麻 → 神经根/臂丛受压牵拉征阳性' },
    { region: '颈脊髓压迫', test: 'Hoffmann（霍夫曼）征', method: '托住患者放松的中指近节，用拇指轻弹刮其中指指甲尖', positive: '其余四指及拇指出现屈曲内收反应 → 提示颈脊髓上运动神经元（锥体束）受压！' },
    { region: '肩峰撞击', test: 'Neer & Hawkins-Kennedy 撞击试验', method: '固定肩胛被动前屈上举过头（Neer）；肩前屈90°屈肘90°被动内旋（Hawkins）', positive: '肩前外侧锐痛 → 提示肩峰下撞击综合征 / 冈上肌腱炎' },
    { region: '肩袖肌群', test: 'Jobe 空罐试验 & 落臂试验（Drop Arm）', method: '肩胛平面外展90°拇指向下抗阻（Jobe）；被动外展90°后嘱患者缓慢放下（落臂）', positive: '疼痛无力或手臂突然坠落无法控制 → 提示冈上肌腱部分或全层撕裂' },
    { region: '肘关节', test: 'Mills 试验（网球肘）& 抗阻屈腕（高尔夫球肘）', method: '伸肘、前臂旋前、被动极度屈腕（Mills）；屈腕抗阻测内上髁', positive: '肱骨外上髁剧痛为网球肘（桡侧腕短伸肌起点）；内上髁痛为高尔夫球肘' },
    { region: '腕与手', test: 'Phalen 屈腕试验 & Tinel 叩击征', method: '双腕极度掌屈手背相抵保持 60 秒；轻叩腕掌侧腕横韧带处', positive: '拇、食、中及环指桡侧半麻木刺痛 → 腕管综合征（正中神经卡压）' },
    { region: '腕与手', test: 'Finkelstein 握拳尺偏试验', method: '拇指内收握于四指掌心内，腕关节向尺侧（小指侧）屈曲', positive: '桡骨茎突处剧烈牵拉痛 → 桡骨茎突狭窄性腱鞘炎（妈妈手）' },
    { region: '腰椎与坐骨神经', test: '直腿抬高试验（SLR）及 Bragard 加强试验', method: '仰卧伸膝被动抬高下肢；疼痛角度稍降5°后被动背屈踝关节', positive: '30°–70° 沿坐骨神经放射痛麻且背屈踝加重 → L4-5/L5-S1 椎间盘突出压迫神经根' },
    { region: '髋与骶髂', test: '“4”字试验（FABER）& 骨盆挤压分离试验', method: '仰卧一足踝放对侧膝上轻压膝外侧；双手向内挤压或向外掰开两侧髂前上棘', positive: 'FABER 腹股沟痛示髋关节病变，后方痛示骶髂关节；挤压分离痛示骶髂关节炎或骨盆骨折' },
    { region: '髋与体态', test: 'Thomas 试验 & Trendelenburg 征', method: '仰卧紧抱健膝贴胸观察患腿是否翘离床面（Thomas）；患腿单腿站立观察健侧骨盆是否下沉', positive: '患腿翘起→髂腰肌/股直肌短缩；健侧骨盆下沉→患侧臀中肌无力（摇摆步态）' },
    { region: '膝交叉韧带', test: 'Lachman 试验 & 前后抽屉试验', method: '屈膝 20°–30° 稳股骨向前轻拉胫骨（Lachman，敏感度最高）；屈膝90°前后推拉胫骨', positive: '胫骨异常前移且无硬性终止感 → 前交叉韧带（ACL）断裂；后移塌陷→PCL断裂' },
    { region: '膝半月板', test: 'McMurray 麦氏试验 & Apley 研磨试验', method: '仰卧极度屈膝内外旋小腿同时伸膝（McMurray）；俯卧屈膝90°向下加压旋转小腿', positive: '关节隙弹响伴剧烈疼痛 → 内侧或外侧半月板撕裂' },
    { region: '膝关节积液', test: '浮髌试验 & 髌骨研磨试验', method: '挤空髌上囊积液后垂直轻按髌骨（浮髌）；紧压髌骨上下滑动同时嘱股四头肌收缩', positive: '髌骨撞击股骨有漂浮感→中等量以上关节积液；研磨痛→髌股关节软骨软化症' },
    { region: '踝与跟腱', test: '踝前抽屉试验 & Thompson 挤压试验', method: '固定胫骨向前拉跟骨（测距腓前韧带）；俯卧捏挤小腿三头肌观察足跖屈', positive: '跟骨异常前移→外侧距腓前韧带撕裂；挤压无足跖屈→**急性跟腱断裂！**' },
    { region: '腰骶定位速记', test: 'L4 / L5 / S1 神经根皮节·肌节·反射三联定位', method: '依次查肌力、皮肤感觉区与膝/跟腱反射', positive: 'L4：胫前肌背屈/膝腱反射↓/小腿内侧麻；L5：伸拇肌力↓/足背麻；S1：跖屈↓/跟腱反射↓/足外侧麻' }
  ]
};
