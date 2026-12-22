// 中医九种体质交互测评问卷 ＋ 西医体检报告 24 项高频异常交互速查库
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.interactiveToolsV2 = {
  // 一、中医九种体质 18 题标准精简自评（每体质 2 道核心判别题，1–5 分制）
  constitutionQuestions: [
    { id: 'q1', type: 'pinghe', text: '您平时精力充沛、睡眠饮食正常、面色润泽且能较快适应四季寒热变化吗？' },
    { id: 'q2', type: 'pinghe', text: '您平时情绪总体平稳、不易疲劳、大便成型且很少无故感冒吗？' },
    { id: 'q3', type: 'qixu', text: '您是否容易感到气短乏力、说话声音偏低，稍微活动就比常人更容易出虚汗？' },
    { id: 'q4', type: 'qixu', text: '您是否经常容易感冒、恢复较慢，或照镜子可见舌头偏淡胖、边缘有齿痕？' },
    { id: 'q5', type: 'yangxu', text: '您是否手脚常年冰凉、特别怕冷怕吹空调，吃凉食或喝冷饮就容易腹痛腹泻？' },
    { id: 'q6', type: 'yangxu', text: '您是否夜间起夜小便频多色清、腰膝冷痛，且平时口不渴或喜喝热水？' },
    { id: 'q7', type: 'yinxu', text: '您是否经常觉得手心脚心发热、口干咽燥总想喝凉水，眼睛干涩或皮肤偏干？' },
    { id: 'q8', type: 'yinxu', text: '您是否容易大便干结、入睡困难伴潮热盗汗，且舌色偏红、舌苔少或有裂纹？' },
    { id: 'q9', type: 'tanshi', text: '您是否腹部肥满松软、头身困重易犯困（尤其午饭后或阴雨天）？' },
    { id: 'q10', type: 'tanshi', text: '您是否常感嘴里发黏、喉咙痰多、额头油脂分泌旺盛，舌苔偏白厚腻？' },
    { id: 'q11', type: 'shire', text: '您是否面部或背部容易长痘/出油、口苦口臭、小便偏黄或灼热感？' },
    { id: 'q12', type: 'shire', text: '您是否大便黏滞不爽（易粘马桶）、阴囊/带下易潮湿发黄，且舌苔偏黄腻？' },
    { id: 'q13', type: 'xueyu', text: '您是否肤色偏晦暗、容易出现黑眼圈/色斑，或皮肤不知不觉出现青紫瘀斑？' },
    { id: 'q14', type: 'xueyu', text: '您是否常有固定部位刺痛/痛经夹紫暗血块，或舌质暗紫、舌下脉络青紫怒张？' },
    { id: 'q15', type: 'qiyu', text: '您是否容易情绪低落、焦虑敏感、胸胁胀满、无意识地经常长叹气？' },
    { id: 'q16', type: 'qiyu', text: '您是否常觉咽喉有异物感（吐不出咽不下）、乳房胀痛或一遇压力就失眠胃痛？' },
    { id: 'q17', type: 'tebing', text: '您是否没感冒也会在晨起或换季时狂打喷嚏、流清涕、鼻痒或眼痒？' },
    { id: 'q18', type: 'tebing', text: '您是否对花粉、尘螨、海鲜或某些药物过敏，容易起荨麻疹、湿疹或过敏性哮喘？' }
  ],

  constitutionProfiles: {
    pinghe: {
      name: '平和质（阴阳气血平衡）',
      badge: '理想体质',
      color: '#15803d',
      summary: '先天禀赋良好、后天调养得当，脏腑功能协调、抗病力与适应力均强。',
      diet: '饮食五谷杂粮蔬果均衡，顺应二十四节气不偏嗜，切忌盲目大补或熬夜透支。',
      formula: '无需药物纠偏，日常可按节气饮用应季清茶与温和谷物粥。',
      acupoints: '保健按揉足三里、合谷、涌泉，坚持每日 12 分钟八段锦保持平衡。',
      courseId: 'tcm-constitution-solar'
    },
    qixu: {
      name: '气虚质（元气不足 · 易累易感）',
      badge: '重在益气健脾',
      color: '#b45309',
      summary: '肺脾元气偏弱，卫外不固、推动无力，表现为易疲乏、语低自汗、易感冒与舌淡齿痕。',
      diet: '宜食黄芪山药粥、小米南瓜、鸡肉大枣、五指毛桃炖汤；少食空心菜、生萝卜及冰冷饮品。',
      formula: '经典参考：玉屏风散（防风/黄芪/白术固表）、补中益气汤、四君子汤（请医师辨证加减）。',
      acupoints: '温和艾灸或按揉足三里、气海、脾俞、太渊；运动选八段锦、太极拳，忌大汗耗气。',
      courseId: 'tcm-wenbing-huoshen'
    },
    yangxu: {
      name: '阳虚质（火力不足 · 畏寒怕冷）',
      badge: '重在温补肾脾阳',
      color: '#1d4ed8',
      summary: '先天命门火衰或过食寒凉伤阳，温煦气化失职，表现为手脚冰凉、怕空调冷饮、夜尿频与便溏。',
      diet: '宜食当归生姜羊肉汤、核桃肉桂、韭菜胡椒、红糖姜枣茶；严忌冰奶茶、冷沙拉与苦寒凉茶。',
      formula: '经典参考：金匮肾气丸、理中丸、真武汤（含炮附子方务必由执业中医师开具并严格先煎！）。',
      acupoints: '重用艾灸关元、神阙（隔姜/隔盐灸）、命门、肾俞、涌泉；三伏灸与冬至灸效果极佳。',
      courseId: 'tcm-renji-mastery'
    },
    yinxu: {
      name: '阴虚质（津液亏虚 · 干瘦虚火）',
      badge: '重在滋阴润燥',
      color: '#b91c1c',
      summary: '体内精血津液不足，虚火内生，表现为手足心热、口干咽燥、熬夜失眠、大便偏干与舌红少苔。',
      diet: '宜食银耳百合雪梨羹、沙参麦冬鸭汤、黑芝麻桑椹、石斛玉竹；少吃烧烤、火锅、辣椒与浓咖啡。',
      formula: '经典参考：六味地黄丸、沙参麦冬汤、增液汤、黄连阿胶汤（心烦失眠）。',
      acupoints: '按揉滋阴王牌三穴：太溪、照海、三阴交；晚间 23 点前卧床养阴，忌桑拿暴汗。',
      courseId: 'tcm-wenbing-huoshen'
    },
    tanshi: {
      name: '痰湿质（水湿停聚 · 腹肥困重）',
      badge: '重在健脾化痰祛湿',
      color: '#0f766e',
      summary: '脾失健运、水湿代谢迟缓凝结成痰湿，表现为腹型肥胖、午后犯困、口黏油面、苔白厚腻，是三高脂肪肝高发体质。',
      diet: '宜食陈皮茯苓薏米水、四神汤、冬瓜赤小豆、白萝卜鲫鱼；严格戒掉含糖奶茶、肥甘厚味与宵夜！',
      formula: '经典参考：苓桂术甘汤、二陈汤、平胃散、防己黄芪汤。',
      acupoints: '重点敲打按揉丰隆（化痰第一穴）、阴陵泉、足三里、水分；坚持每日快走/慢跑 30 分钟微微出汗。',
      courseId: 'tcm-jingui-deep'
    },
    shire: {
      name: '湿热质（湿热郁蒸 · 痘油口苦）',
      badge: '重在清热利湿',
      color: '#c2410c',
      summary: '湿浊与内热交蒸胶结，表现为油面痤疮、口苦口臭、便黏尿黄、易发痛风/脂肪肝/湿疹。',
      diet: '宜食绿豆薏米汤、苦瓜冬瓜、淡竹叶荷叶茶、芹菜荸荠；严忌烟酒、油炸烧烤与辛辣甜腻。',
      formula: '经典参考：甘露消毒丹、三仁汤、龙胆泻肝汤（短期中病即止）、四妙丸（下焦湿热痛风）。',
      acupoints: '按揉泄热祛湿要穴：曲池、内庭、阴陵泉、支沟；可适度规律有氧运动排浊。',
      courseId: 'tcm-wenbing-huoshen'
    },
    xueyu: {
      name: '血瘀质（血行不畅 · 晦暗痛经）',
      badge: '重在活血通络',
      color: '#be185d',
      summary: '气血运行迟滞、脉络瘀阻，表现为面色晦暗色斑、固定刺痛、痛经夹暗血块与舌下络脉怒张。',
      diet: '宜食山楂玫瑰陈皮茶、黑木耳、洋葱、适量三七粉（经期/服抗凝药期间停用！）；忌寒凉凝血食物。',
      formula: '经典参考：桂枝茯苓丸、血府逐瘀汤、当归芍药散、温经汤（虚寒夹瘀）。',
      acupoints: '常按血海、三阴交、膈俞（血会）、太冲；董氏奇穴妇科/还巢/灵骨；防久坐，多温通伸展。',
      courseId: 'tcm-pulse-tongue-diag'
    },
    qiyu: {
      name: '气郁质（肝气郁结 · 敏感叹气）',
      badge: '重在疏肝理气解郁',
      color: '#6d28d9',
      summary: '情志压抑导致肝失疏泄、气机郁滞，表现为胸胁胀闷、咽喉梅核气、失眠多虑与乳腺甲状腺易结节。',
      diet: '宜食玫瑰佛手陈皮代茶饮、金橘、茉莉花茶、茼蒿萝卜；少饮浓茶冷饮，睡前避免刷焦虑信息。',
      formula: '经典参考：逍遥散/加味逍遥散、四逆散、半夏厚朴汤、柴胡加龙骨牡蛎汤。',
      acupoints: '每日推揉太冲（消气大穴）、膻中（气会）、期门、内关；多练八段锦“攒拳怒目”与六字诀“嘘”字诀。',
      courseId: 'tcm-shanghan-398-hefang'
    },
    tebing: {
      name: '特禀质（先天敏感 · 易过敏）',
      badge: '重在益气固表抗敏',
      color: '#475569',
      summary: '免疫防御偏敏，遇花粉/尘螨/冷风易发过敏性鼻炎、荨麻疹、湿疹或季节性哮喘。',
      diet: '饮食宜清淡温平，常服玉屏风食疗与山药莲子；记录并避开明确致敏食物（海鲜/芒果/坚果/发物）。',
      formula: '经典参考：玉屏风散合苍耳子散、小青龙汤（寒饮清涕）、消风散（风热痒疹）。',
      acupoints: '迎香、印堂、风池、合谷、血海、足三里；换季前提前调理肺脾，室内勤除螨防尘。',
      courseId: 'tcm-derm-anorectal'
    }
  },

  // 二、西医体检报告 24 项高频异常指标交互速查库
  checkupItems: [
    { id: 'lung_ggn', group: '影像结节', name: '肺结节 / 磨玻璃影（GGN）', level: 'warn', dept: '胸外科 / 呼吸科', summary: '90% 以上体检偶发小结节为良性炎性或陈旧灶，切忌直接等同肺癌！关键看大小、实性成分比例及有无分叶毛刺。', action: '<6mm 纯磨玻璃通常年度薄层 CT 复查即可；≥8mm 混杂实性结节或复查增大/实性增加，须携带薄层 DICOM 影像至三甲胸外科评估。', courseId: 'west-ebm-preventive' },
    { id: 'thyroid_nodule', group: '影像结节', name: '甲状腺结节（TI-RADS 2–4类）', level: 'ok', dept: '内分泌科 / 甲乳外科', summary: '成人超声检出率高达 50%+，TI-RADS 1–3 类恶性率 <2%，几乎全是良性胶质或腺瘤。', action: '1–3 类每 6–12 个月复查超声即可；4A 及以上达直径阈值（如 ≥1–1.5cm）或有纵横比>1/微钙化/淋巴结异常，行细针穿刺（FNA）明确病理。', courseId: 'west-ebm-preventive' },
    { id: 'breast_nodule', group: '影像结节', name: '乳腺结节 / 增生（BI-RADS）', level: 'ok', dept: '乳腺外科', summary: 'BI-RADS 1–2 类为明确良性，3 类良性可能 >98%（多为纤维腺瘤或囊肿），绝非“癌症三期”！', action: '3 类每 6 个月超声复查，40 岁以上女性加做钼靶；4A 及以上（恶性风险 2%–95%）须尽快穿刺活检定性。', courseId: 'west-ebm-preventive' },
    { id: 'fatty_liver', group: '肝胆消化', name: '脂肪肝（轻/中/重度）', level: 'warn', dept: '消化科 / 肝病科', summary: '代谢综合征在肝脏的预警灯，长期放任可进展为脂肪性肝炎、肝纤维化甚至肝硬化与心梗高风险。', action: '加查肝酶 ALT/AST、血脂、空腹血糖及计算 FIB-4 评分；坚持半年科学减重 7%–10%（戒含糖饮料+211控糖餐盘+每周150分有氧）可完全逆转！', courseId: 'west-chronic-pathways-b' },
    { id: 'alt_high', group: '肝胆消化', name: '转氨酶升高（ALT / AST ↑）', level: 'warn', dept: '消化科 / 感染肝病科', summary: '提示肝细胞急性或慢性受损，常见于脂肪肝、熬夜饮酒、药物/保健品伤肝（DILI）、病毒性肝炎或剧烈运动后。', action: '轻度升高（<2倍）先停酒停非必要保健品 2–4 周复查；持续升高或 >3 倍须查乙肝五项、丙肝抗体及肝脏超声，切勿盲目吃护肝偏方。', courseId: 'west-ebm-preventive' },
    { id: 'bilirubin_high', group: '肝胆消化', name: '总胆红素 / 间接胆红素轻度偏高', level: 'ok', dept: '消化科', summary: '若转氨酶、超声、血常规全正常，仅间接胆红素轻度波动（20–45 μmol/L），极常见于良性 Gilbert 综合征（疲劳饥饿时升高）。', action: '排除溶血性贫血与胆道梗阻后无需特殊治疗；若以直接胆红素升高为主伴皮肤眼白发黄或陶土色大便，立即肝胆外科排查梗阻！', courseId: 'west-ebm-preventive' },
    { id: 'gb_polyp', group: '肝胆消化', name: '胆囊息肉 / 胆囊结石', level: 'ok', dept: '肝胆外科', summary: '90% 以上 <10mm 的多发小息肉为良性胆固醇结晶息肉，癌变率极低。', action: '单发、宽基底、直径 ≥10mm 或短期增长 >2mm，或合并结石/胆囊壁增厚者需评估腹腔镜手术；其余每 6–12 个月复查腹部超声即可。', courseId: 'west-ebm-preventive' },
    { id: 'hp_pos', group: '肝胆消化', name: '幽门螺杆菌（C13/C14 呼气阳性）', level: 'warn', dept: '消化内科', summary: 'WHO 明确 I 类胃癌致病因素，与慢性胃炎、消化性溃疡及胃黏膜肠化生高度相关。', action: '成年阳性者无禁忌均推荐规范 14 天铋剂四联方案根除（严禁漏服！），停药至少 4 周后复查呼气确认转阴；家庭推行公筷分餐。', courseId: 'west-chronic-pathways-b' },
    { id: 'ua_high', group: '代谢三高', name: '血尿酸升高（>420 μmol/L）', level: 'warn', dept: '风湿免疫 / 内分泌科', summary: '高尿酸不仅是痛风扳机，也是独立肾损伤与心血管危险因素。', action: '戒啤酒/烈酒/果糖饮料/动物内脏浓汤，日饮水 >2000mL；痛风反复发作者目标降到 <360（痛风石 <300），无症状但 ≥540 亦应启药干预。', courseId: 'west-chronic-pathways-b' },
    { id: 'fpg_high', group: '代谢三高', name: '空腹血糖偏高（6.1–6.9）或 ≥7.0', level: 'warn', dept: '内分泌科', summary: '6.1–6.9 属糖尿病前期（空腹血糖受损），是最后可无药逆转的黄金窗口；≥7.0 须核实是否已达糖尿病诊断标准。', action: '立即加测糖化血红蛋白（HbA1c）与餐后 2 小时血糖（OGTT），切忌只看空腹漏诊餐后高血糖；落实“蔬菜→蛋白→主食”顺序进餐+餐后快走。', courseId: 'west-chronic-pathways-b' },
    { id: 'ldl_high', group: '代谢三高', name: '低密度脂蛋白胆固醇（LDL-C）升高', level: 'warn', dept: '心血管内科', summary: '俗称“坏胆固醇”，直接钻入动脉内膜形成斑块导致心梗脑梗；体检单箭头只给健康人看，三高/斑块人群标准严得多！', action: '无合并症一般目标 <3.4；合并糖尿病/高血压/颈动脉斑块目标 <2.6 或 <1.8；已放支架/心梗脑梗超高危须压至 <1.4 mmol/L！', courseId: 'west-chronic-pathways-a' },
    { id: 'tg_high', group: '代谢三高', name: '甘油三酯（TG）显著升高', level: 'warn', dept: '内分泌 / 心内科', summary: '受前一晚夜宵/饮酒/甜食影响极大；但若 TG ≥5.6 mmol/L，极易诱发致命性高脂血症急性胰腺炎！', action: '严格空腹 12 小时复测；轻中度升高重在控精制碳水与戒酒；≥5.6 立即启动贝特类/高纯度鱼油 EPA 降脂护胰。', courseId: 'west-chronic-pathways-a' },
    { id: 'bp_high', group: '心脑血管', name: '体检血压偏高（≥140/90 mmHg）', level: 'warn', dept: '心血管内科', summary: '单次体检紧张可能为“白大衣效应”，但非同日 3 次 ≥140/90 或家庭自测 ≥135/85 即确诊高血压。', action: '买上臂式电子血压计连续 7 天早晚静坐测压记录带给医生；确诊后平稳控压至 <130/80，绝不可凭感觉没头晕就自行停药！', courseId: 'west-chronic-pathways-a' },
    { id: 'carotid_plaque', group: '心脑血管', name: '颈动脉斑块 / 内中膜增厚（IMT↑）', level: 'warn', dept: '神经内科 / 心内科', summary: '颈动脉是全身血管的窗口，发现斑块说明全身动脉已出现粥样硬化，重点看是否狭窄 ≥50% 及是否为低回声“不稳定软斑块”。', action: '把 LDL-C 压低至 <1.8 mmol/L（稳定甚至缩小斑块！）、严格戒烟控压控糖；严禁暴力按摩颈部防斑块脱落诱发脑梗！', courseId: 'west-chronic-pathways-a' },
    { id: 'sinus_brady', group: '心脑血管', name: '心电图：窦性心动过缓 / 不齐 / 早搏', level: 'ok', dept: '心血管内科', summary: '经常运动者心率 50–59 次/分多属生理健康表现；偶发房性/室性早搏在熬夜浓茶咖啡期极其常见。', action: '若伴头晕黑矇晕厥或心率 <45 次/分、频发早搏，须做 24 小时动态心电图（Holter）与心脏超声排除病窦或结构性心脏病。', courseId: 'west-ecg-imaging' },
    { id: 'scr_high', group: '肾脏泌尿', name: '血肌酐偏高 / eGFR < 60', level: 'danger', dept: '肾脏内科', summary: '肌酐是个“迟钝指标”，一旦超出参考上限，肾功能往往已损失近半（肌肉男健身补肌酸除外）。', action: '立即查胱抑素 C、尿常规及尿白蛋白/肌酐比值（UACR）和双肾超声；绝对停用非甾体止痛药（布洛芬等）及不明成分偏方！', courseId: 'west-chronic-pathways-b' },
    { id: 'urine_rbc', group: '肾脏泌尿', name: '尿隐血（+）/ 尿蛋白（+）', level: 'warn', dept: '肾脏内科 / 泌尿外科', summary: '试纸法隐血易受经期、剧烈运动、维 C 干扰；真正重要的是尿沉渣镜检红细胞计数与红细胞形态！', action: '避开经期晨起留中段尿复查；若持续镜下血尿查红细胞位相（变形→肾炎，均一→结石/肿瘤）；持续蛋白尿必查 24h 尿蛋白定量或 UACR。', courseId: 'west-ebm-preventive' },
    { id: 'hcy_high', group: '心脑血管', name: '同型半胱氨酸（Hcy > 15 μmol/L）', level: 'warn', dept: '心内科 / 神经内科', summary: '合并高血压称为“H 型高血压”，脑卒中风险成倍升高，常与叶酸/B12 缺乏或 MTHFR 基因多态性有关。', action: '多食深绿色叶菜，遵医嘱补充叶酸（0.4–0.8 mg/日）与维生素 B6/B12，2–3 个月复查即可显著回落。', courseId: 'west-ebm-preventive' },
    { id: 'cea_high', group: '肿瘤标志物', name: 'CEA / CA19-9 / CA125 轻度升高', level: 'warn', dept: '对应专科 / 肿瘤筛查', summary: '单项轻度升高（<2倍）最常见于良性原因：老烟民/结肠炎致 CEA↑、经期/子宫内膜异位致 CA125↑、胆囊炎胰腺炎致 CA19-9↑！', action: '切勿恐慌，但也绝不放任：避开经期/炎症 1–2 个月复查趋势；若持续倍增上升或超上限 3–5 倍，立刻做对应胃肠镜/胸腹盆增强 CT！', courseId: 'west-ebm-preventive' },
    { id: 'afp_high', group: '肿瘤标志物', name: '甲胎蛋白（AFP）升高', level: 'danger', dept: '肝病科 / 肝胆外科', summary: '除妊娠期生理升高或活动性肝炎肝细胞再生外，AFP 是原发性肝癌最核心的警示标志物。', action: '乙肝/肝硬化高危人群 AFP 升高（尤其 >200–400 ng/mL 或持续攀升）必须立即做肝脏增强 MRI/CT 明确排查！', courseId: 'west-ebm-preventive' },
    { id: 'psa_high', group: '肿瘤标志物', name: '男性前列腺特异抗原（tPSA > 4）', level: 'warn', dept: '泌尿外科', summary: 'PSA 是前列腺器官特异而非癌症特异，前列腺增生、前列腺炎、骑行/导尿/直肠指检后 48h 内均可假性飙升！', action: '避开急性炎症与排精/骑行 1 周复查 tPSA + fPSA/tPSA 比值；若持续 >4 或 >10 ng/mL，行前列腺多参数 MRI 评估是否需穿刺。', courseId: 'west-ebm-preventive' },
    { id: 'hpv_pos', group: '妇科筛查', name: '宫颈 HPV 阳性（16/18 或其他高危）', level: 'warn', dept: '妇科', summary: '80% 有性生活女性一生中曾一过性感染 HPV，绝大多数可在 1–2 年内被自身免疫清除，感染 ≠ 宫颈癌！', action: 'HPV 16/18 阳性无论 TCT 结果均直接行阴道镜检查；其他高危型结合 TCT，TCT 正常者 1 年后复查，切忌被夸大宣传过度花钱治疗“转阴神药”。', courseId: 'west-ebm-preventive' },
    { id: 'cbc_anemia', group: '血液常规', name: '血红蛋白偏低（贫血）或 MCV 偏小', level: 'warn', dept: '血液科 / 消化科', summary: '育龄女性小细胞低色素贫血多为缺铁（月经过多），南方人群需鉴别地中海贫血；中老年男性突发缺铁贫血必须警惕消化道隐匿出血！', action: '加查血清铁蛋白与大便潜血；明确缺铁规范口服铁剂 3–6 个月补足铁仓，中老年男性缺铁务必完善胃肠镜！', courseId: 'west-ebm-preventive' },
    { id: 'tpoab_high', group: '内分泌免疫', name: '甲状腺抗体（TPOAb / TgAb）飙高', level: 'ok', dept: '内分泌科', summary: '提示自身免疫性“桥本甲状腺炎”，抗体高本身不会直接导致症状，目前也无特效药把抗体彻底降零。', action: '只要游离 T3/T4 与 TSH 正常就无需吃药！保持适碘饮食（不长期狂吃紫菜海带也无需绝对无碘）、每半年至一年查一次甲功，出现甲减再补 L-T4 即可。', courseId: 'west-chronic-pathways-b' }
  ]
};
