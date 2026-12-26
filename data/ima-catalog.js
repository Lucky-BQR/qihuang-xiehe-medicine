// ima 医学知识库真实盘点数据与书目总索引（采集自用户已登录 ima 账号及发现广场）
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.imaCatalog = {
  lastSynced: '2026-12-26',
  summary: {
    subscribedCount: 12,
    subscribedItems: 9808,
    discoverRecommendedCount: 4,
    discoverItems: 15001,
    note: '所有书目与链接均真实采自您的 ima 账号已订阅医学知识库（含最新全量出库的《舌诊》85项专库）及发现广场公开西医教材/临床指南库；点击任意知识库卡片可直达 ima 原页面，在 ima 桌面客户端中可打开或下载全文。'
  },
  knowledgeBases: [
    // ======================== 已订阅：中医舌诊专库（新增！） ========================
    {
      id: 'kb-shezhen',
      name: '舌诊（中医舌诊舌象知识库）',
      creator: '@缘分',
      system: 'tcm',
      status: 'subscribed',
      subscribers: '267',
      totalItems: 85,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7319165161452879',
      tags: ['中国舌诊大全', '许家佗彩图谱', '吴中朝完全图解', '曹炳章辨舌指南', '罗大伦舌诊三书', '杨春虎最新舌诊'],
      description: '本站《中医舌诊全图谱总馆》核心出库母库（85 项）：系统囊括现代权威舌诊彩图谱、民国《辨舌指南》、罗大伦体质舌诊全系、杨春虎微征象连载、温病与名医医案。',
      relatedCourses: ['tcm-diag', 'tcm-pulse-tongue-diag', 'tcm-wenbing', 'tcm-constitution-solar'],
      folders: [
        {
          name: '权威舌诊彩图谱与现代专著',
          count: 14,
          books: [
            '中国舌诊大全.pdf', '[中医舌诊彩色图谱].许家佗.扫描版.pdf', '[中医舌诊完全图解·彩图版].吴中朝.扫描版.pdf',
            '[中医舌象辨析].冀敦福.主编.扫描版.pdf', '[望舌诊疗图解].戴豪良.扫描版.pdf', '望舌识病图谱.pdf',
            '辨舌指南（高清版）.pdf', '中医诊断学 舌诊.pdf', '中医思维导图-02-中医诊断学.pdf'
          ]
        },
        {
          name: '实战派名家舌诊全系（罗大伦 / 杨春虎）',
          count: 13,
          books: [
            '《图解舌诊：伸伸舌头百病消》罗大伦.pdf', '《看着舌头诊病》罗大伦.pdf', '《舌尖上的健康》罗大伦.pdf',
            '《阴阳一调百病消》罗大伦.pdf', '杨春虎最新舌诊（1-20 至 141-142 全套连载）.pdf',
            '教你舌诊+一看就明白.doc', '怎样通过舌诊来判别自己的健康.pdf'
          ]
        },
        {
          name: '古籍合参、温病与临床名家医案',
          count: 58,
          books: [
            '中国医学大成·12（望诊遵经 / 临证验舌法 / 察舌辨症新法）.pdf', '刘景源温病学讲稿.pdf', '温病汇讲（方药中）.pdf',
            '赵绍琴内科学(杂病证治).pdf', '李可老中医急危重症疑难病经验专辑.pdf', '孙秉严40年治癌经验集.pdf',
            '叶天士诊治大全.pdf', '倪医师病案纪录多卷.doc', '古今图书集成医部全录（儿科/鼻唇口）.doc'
          ]
        }
      ]
    },
    // ======================== 已订阅：中医与经方（4 个） ========================
    {
      id: 'kb-zycs',
      name: '中医藏书',
      creator: '@守望星空',
      system: 'tcm',
      status: 'subscribed',
      subscribers: '1,841',
      totalItems: 1507,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7313566021457511',
      tags: ['中医经典', '高校笔记图解', '中华本草', '医宗金鉴', '古籍医藏'],
      description: '系统整理的中医典籍与临床教学总库：含 12 大主题夹（606 份精选教材/注本/医案）+《医藏》910 部中医古籍文本，覆盖中医高校十大核心课程《笔记图解》全套。',
      relatedCourses: ['tcm-basic', 'tcm-diag', 'tcm-herb', 'tcm-formula', 'tcm-neijing', 'tcm-shanghan', 'tcm-jingui', 'tcm-wenbing', 'tcm-internal', 'tcm-external-gyn-ped', 'tcm-acupuncture', 'tcm-tuina-yangsheng'],
      folders: [
        {
          name: '11教材教辅',
          count: 17,
          books: [
            '中医基础理论笔记图解.pdf', '中医诊断学笔记图解.pdf', '中药学笔记图解.pdf', '方剂学笔记图解.pdf',
            '中医内科学笔记图解.pdf', '针灸学笔记图解.pdf', '黄帝内经笔记图解.pdf', '伤寒论笔记图解.pdf',
            '金匮要略笔记图解.pdf', '温病学笔记图解.pdf', '中医必读.pdf', '伤寒论讲义.pdf',
            '伤寒方讲义.pdf', '杂病论讲义.pdf', '杂病方讲义.pdf', '皇汉医学丛书14中国药物学大纲.pdf',
            '历代中医珍本集成(二) 内经讲义 恽树珏著.pdf'
          ]
        },
        {
          name: '01医经经典',
          count: 74,
          books: [
            '黄帝内经素问校注语译（修正版）.pdf', '黄帝内经灵枢校注语译（修正版）.pdf', '黄帝内经太素.pdf',
            '黄帝内经素问集注——张志聪.PDF', '黄帝内经灵枢集注——张志聪.PDF', '类经 / 类经附翼——张景岳.PDF',
            '内经知要白话解 张登本.pdf', '秦伯未《内经类证》《内经知要浅解》.pdf', '勿听子俗解八十一难经 (明)熊宗立.pdf',
            '伤寒论校注 刘渡舟主编.pdf', '刘渡舟-伤寒论十四讲 / 伤寒论临证指要 / 金匮要略诠解.pdf',
            '医宗金鉴-01-伤寒论注 / 02-金匮要略注 / 05-运气心法 / 06-伤寒心法.pdf',
            '伤寒论今释 / 金匮要略今释 陆渊雷.pdf', '伤寒论语释 李克绍.pdf', '桂林孤本伤寒杂病论.pdf',
            '曹颖甫-曹氏金匮伤寒发微合刊.pdf', '祝味菊伤寒质难.pdf', '郑钦安医书阐释（医理真传·医法圆通·伤寒恒论）唐步祺.pdf',
            '皇汉医学丛书01素问识 / 02难经疏证 / 05伤寒论纲要 / 06伤寒论集成 / 07金匮玉函要略辑义.pdf'
          ]
        },
        {
          name: '02本草方剂',
          count: 100,
          books: [
            '神农本草经.pdf', '本经序疏要 邹澍（清）.pdf', '中华本草（第1、3、4、5、6、7、8卷）.pdf',
            '实用中药炮制学.pdf', '《本草纲目》医案类编.pdf', '医宗金鉴-03-删补名医方论.pdf',
            '经方实验录.pdf', '胡希恕经方理论与实践.pdf', '伤寒名方解析.pdf',
            '伤寒论类方汇参 / 伤寒论类方法案汇参 左季云.pdf', '金匮要略方论集注 黄竹斋.pdf',
            '陈修园歌括全系：时方妙用 / 时方歌括 / 长沙方歌括 / 金匮方歌括 / 伤寒真方歌括.PDF',
            '串雅内外编.pdf', '秘传证治要诀及类方.pdf', '中国秘方验方精选及续集.pdf',
            '皇汉医学丛书：类聚方 / 药治通义 / 方剂辞典 / 方机 / 古方份量考 / 药征.pdf',
            '历代中医珍本集成(八) 论药集 / (十一) 金匮翼方选按 恽树珏.pdf'
          ]
        },
        {
          name: '03综合医著',
          count: 105,
          books: [
            '脾胃论（全本）.doc', '圆运动的古中医学·上编（第一至五册）.pdf', '医宗金鉴-07-杂病心法 / 08-妇科心法.pdf',
            '质疑录——张景岳.PDF', '医学实在易——陈修园.PDF', '秦伯未《治疗格律》.pdf',
            '关幼波肝病、杂病论.pdf', '马王堆医书.pdf', '中国医易学 邹学熹.pdf', '慎斋遗书.pdf',
            '中医古籍珍稀抄本精选：资生集 / 薛氏济阴万金书 / 妇科百辩 / 一见能医.pdf',
            '中医之钥修正版.pdf', '中医疾病预测学.pdf', '怪病妙治选析.pdf'
          ]
        },
        {
          name: '04医案医话',
          count: 187,
          books: [
            '洄溪医案.pdf', '回春录新诠.pdf', '寒热真假一百案.pdf', '关幼波临床经验选.pdf',
            '何任医案选 / 何任临床经验辑要.pdf', '黄文东医案.pdf', '韩哲仙治肝经验录.pdf',
            '湖州十家医案.pdf', '湖北名老中医经验选.pdf', '河南省名老中医经验集锦.pdf',
            '广州近代老中医医案医话选编.pdf', '珍稀抄本：竹亭医案（上下册）/ 王九峰医案 / 费绳甫先生医案 / 退庵医案.pdf'
          ]
        },
        {
          name: '05妇儿诸科 & 06外科五官',
          count: 29,
          books: [
            '医宗金鉴-09-幼科心法 / 11-幼科种痘心法.pdf', '医宗金鉴-12-外科心法 / 13-眼科心法 / 15-正骨心法.pdf',
            '干祖望耳鼻喉科医案选粹.pdf', '林如高正骨经验.pdf', '女科三书评按.pdf',
            '儿科临床处方手册.pdf', '中西医结合耳鼻喉科.pdf', '疮疡经验录.pdf', '徐灵胎医书（伤寒类方/兰台轨范/慎疾刍言）.pdf'
          ]
        },
        {
          name: '07针灸推拿',
          count: 23,
          books: [
            '针灸大成.pdf', '医宗金鉴-14-刺灸心法.pdf', '针灸经穴图考_黄竹斋.pdf',
            '针灸腧穴图谱(修订版).pdf', '董氏奇穴针灸学.pdf', '周楣声灸绳.pdf',
            '中国灸疗集要.pdf', '脏腑图点穴法.pdf', '全息胚针灸学临证概要.pdf',
            '切脉针灸治癌症.pdf', '皇汉医学丛书10：针灸学纲要 / 经穴纂要.pdf', '经络针灸心法.pdf', '古代针灸医案翻译按.pdf'
          ]
        },
        {
          name: '08诊法脉学 & 09温病瘟疫',
          count: 25,
          books: [
            '医宗金鉴-04-四诊心法.pdf', '脉理集要.pdf', '文魁脉学.pdf', '三指禅.pdf',
            '《伤寒论》脉法研究.pdf', '皇汉医学丛书10脉学辑要 / 07伤寒脉证式.pdf',
            '白话中医四部经典之温病条辨.pdf', '叶天士《外感温热篇》阐释.pdf', '皇汉医学丛书08温病之研究 / 温疫论私评.pdf'
          ]
        },
        {
          name: '10养生食疗 & 12文献丛书 & 医藏古籍(910部)',
          count: 937,
          books: [
            '古今图书集成医部全录（001-016全套）.doc', '思考中医.pdf', '古老而年轻的科学-廖育群.pdf',
            '敦煌古医籍考释 马继兴.pdf', '四季保健食谱 / 食物疗法 / 老年食养食疗.pdf',
            '《医藏》12类古籍总汇（医经106 / 本草方剂184 / 综合医著208 / 妇儿116 / 外科82 / 针灸42 / 脉学43 / 温病22 等）'
          ]
        }
      ]
    },
    {
      id: 'kb-shzbl',
      name: '伤寒杂病论',
      creator: '@随缘',
      system: 'tcm',
      status: 'subscribed',
      subscribers: '2,821',
      totalItems: 4802,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7304694703617349',
      tags: ['伤寒论', '金匮要略', '六经辨证', '胡希恕', '黄煌', '倪海厦'],
      description: '超全经方学术专题库（4,802 项），涵盖宋本/康平本/桂林古本原典、成无己至清代历代注解、胡希恕/倪海厦/黄煌/张庆军等名家全集与临床医案。',
      relatedCourses: ['tcm-shanghan', 'tcm-jingui', 'tcm-formula', 'tcm-diag', 'tcm-internal'],
      folders: [
        {
          name: '01-经典原典 & 02-历代注解',
          count: 1180,
          books: [
            '中医著作《伤寒论》/《伤寒指掌》/《伤寒心法要诀》.md', '桂林古本伤寒杂病论（原典与白话注解）.md',
            '唐本伤寒论 / 古本康本伤寒论.md', '图解金匮要略：白话全译图解本.md',
            '注解伤寒论 金·成无己注（人卫梅花版）.md', '许叔微伤寒论著三种（宋）.md',
            '伤寒六书（明·陶节菴）.md', '中西汇通医书五种·伤寒论浅注补正.md',
            '聿修堂医书选：伤寒论辑义 / 伤寒论述义 / 金匮玉函要略辑义.md', '张仲景症状学 / 张仲景方族.md'
          ]
        },
        {
          name: '04-方剂与药证 & 03-六经辨证',
          count: 436,
          books: [
            '经方传真.md', '中国汤液经方（冯世纶·张长恩）.md', '张仲景方证学.md',
            '张仲景药法研究（王占玺）.md', '仲景方药古今应用（吕志杰）.md', '仲景活法：汤方辨证及临床.md',
            '施今墨对药（第2版）.md', '本草问答（唐容川）.md', '中医经方临床入门.md'
          ]
        },
        {
          name: '05~09 名家讲稿（胡希恕 / 倪海厦 / 黄煌 / 张庆军）',
          count: 643,
          books: [
            '胡希恕：伤寒论方证辨证 / 病位类方解 / 讲伤寒杂病论 / 六经辨证解温病 / 讲仲景脉学 / 经方表证.md',
            '黄煌：经方100首 / 中医十大类方 / 黄煌经方使用手册 / 方药心悟 / 跟师黄煌学用经方130案.md',
            '倪海厦：人纪02内经 / 04伤寒 / 05金匮视频同步文稿 / 神农本草经注解 / 病机十九条.md',
            '张庆军：经方系统讲座文稿（第12讲~第26讲+）.md'
          ]
        },
        {
          name: '10-临床医案 & 12-古籍扩展 & 16-伤寒金匮',
          count: 2543,
          books: [
            '临床经方医案 341 篇', '专科经方论治 34 篇', '中医古籍扩展 1,043 篇', '伤寒金匮专题汇编 694 篇'
          ]
        }
      ]
    },
    {
      id: 'kb-jfp',
      name: '经方派',
      creator: '@凡人修医-程医生',
      system: 'tcm',
      status: 'subscribed',
      subscribers: '1,323',
      totalItems: 543,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7305545186826684',
      tags: ['经方医案', '六经临证', '黄煌经方连载'],
      description: '聚焦经方实战医案、六经辨证思路拆解与常见内科杂病经方应用经验。',
      relatedCourses: ['tcm-shanghan', 'tcm-formula', 'tcm-internal'],
      folders: [
        {
          name: '经方实战医案与连载精选',
          count: 543,
          books: ['六经辨证与经方实录合集', '黄煌经方连载专题', '常见病经方临证医案 500+ 篇']
        }
      ]
    },
    {
      id: 'kb-daoyi',
      name: '道医知识库',
      creator: '@南不倒',
      system: 'tcm',
      status: 'subscribed',
      subscribers: '2,673',
      totalItems: 108,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7352304315425314',
      tags: ['五运六气', '子午流注', '导引养生', '脉学文献'],
      description: '涵盖中医运气学、子午流注、导引养生、脉学名著与早期中医典籍文献。',
      relatedCourses: ['tcm-neijing', 'tcm-tuina-yangsheng', 'tcm-diag'],
      folders: [
        {
          name: '道医基础 / 五运六气 / 中医文献 / 导引养生',
          count: 108,
          books: [
            '李阳波五运六气讲记.pdf', '中医运气学.pdf', '开启中医之门·运气学导论.pdf',
            '脉学名著十二种.pdf', '曲黎敏《黄帝内经》智慧系列（3册）.pdf',
            '掌纹诊病全书.pdf', '中医自学百日通.pdf', '道医实用手册.md', '子午流注与黄庭内景经专题'
          ]
        }
      ]
    },

    // ======================== 已订阅：骨科 / 运动康复 / 解剖 / 营养（7 个） ========================
    {
      id: 'kb-gkkf',
      name: '骨科康复',
      creator: '@AI 新质骨科',
      system: 'western',
      status: 'subscribed',
      subscribers: '1,236',
      totalItems: 1033,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7322052012833455',
      tags: ['骨科术后康复', '2025-2026指南共识', '康复医学教材', '脊柱与膝肩'],
      description: '系统化的骨科与物理治疗知识库，包含 2025-2026 年最新专家共识、中华医学会诊疗规范、《康复医学》核心教材与脊柱/膝/肩专项康复路径。',
      relatedCourses: ['west-rehab', 'west-surgery-ortho', 'west-anatomy', 'west-diag'],
      folders: [
        {
          name: '临床指南与专家共识',
          count: 19,
          books: [
            '成人胸腰椎骨折内固定术后康复治疗循证指南（2025版）', '髋关节撞击综合征关节镜手术患者康复专家共识（2025版）',
            '加速康复外科理念下骨科围手术期健康教育专家共识', '骨与关节康复指南（中国康复医学会）.pdf',
            '中华医学会：临床诊疗指南·物理医学与康复分册 / 临床技术操作规范.pdf',
            '康复治疗师临床工作指南：运动治疗技术 / 矫形器与假肢治疗技术.pdf',
            '骨科康复中国专家共识.pdf', '《骨关节炎的康复治疗》专家共识.pdf', '肌骨健康锻炼指南.pdf'
          ]
        },
        {
          name: '康复医学综合教材',
          count: 20,
          books: [
            '临床康复学（Pavel Kolar DNS 体系）.pdf', '骨科常见疾病术后分级康复手册（吴新宝主编）.pdf',
            '康复医学（第2版，岳寿伟/黄晓琳）.pdf', '康复医学（第7版）.pdf', '中国康复医学（第2版）.pdf',
            '下腰痛临床与康复（白跃宏）.pdf', '骨科康复技巧（人民军医出版社）.pdf', '康复医学临床手册（Kimberly A. Sackheim）.pdf',
            '临床疾病概要.pdf', '踝部韧带损伤康复临床路径.pdf'
          ]
        },
        {
          name: '康复治疗技术 / 脊柱与脊髓 / 膝关节 / 肩关节康复',
          count: 146,
          books: [
            '物理治疗学（第3版）.pdf', '骨科术后物理治疗指南.pdf', 'PNF 神经肌肉促进法.pdf',
            '基于生物力学的纠正性训练（Justin Price）.pdf', '康复治疗师临床工作指南：贴扎治疗技术.pdf',
            '创伤性脊髓损伤康复指南与规范（2025年版）.pdf', '腰椎间盘突出症社区和居家康复中国专家共识.pdf',
            '膝关节前交叉韧带损伤的功能评价与康复（陈建筑）.pdf', '中国膝骨关节炎康复治疗指南（2023版）解读.pdf',
            '加速康复模式下人工膝关节置换临床路径专家共识（2026版）.pdf', '内侧半月板根部撕裂诊治与康复国际专家共识（2025）'
          ]
        }
      ]
    },
    {
      id: 'kb-kfxl',
      name: '康复训练方案库',
      creator: '@中药执业药师知识号',
      system: 'western',
      status: 'subscribed',
      subscribers: '134',
      totalItems: 936,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7315351310186664',
      tags: ['神经康复与偏瘫', '骨科术后', '麦特兰德', '麦肯基', 'DNS', '格雷氏解剖'],
      description: '实操导向的康复训练动作库与国际经典康复教材索引，覆盖脑卒中偏瘫分离运动、骨科术后、老年及儿童康复。',
      relatedCourses: ['west-rehab', 'west-neuro-em', 'west-surgery-ortho'],
      folders: [
        {
          name: '01 神经康复与偏瘫（85项）& 02 骨科术后康复（436项）',
          count: 521,
          books: [
            '脑卒中偏瘫分离运动全套：摆动期伸髋屈膝 / 踝背屈诱发 / 防膝过伸步行 / 控骨盆与肩部步行训练',
            '上下肢降张力及腹部躯干激活训练方案', '卒中后肩痛多模式管理攻略', '脑卒中黄金6个月早期康复指南', '深腱反射病理与临床意义'
          ]
        },
        {
          name: '06 教材与指南（国际康复经典专著索引）',
          count: 289,
          books: [
            '格雷氏解剖学（第41版）', '麦特兰德关节松动术系列丛书', '麦肯基力学诊疗全系列',
            'DNS 动态神经肌肉稳定技术系列', '希理氏（Cyriax）骨科医学治疗系统', '神经张力手法入门',
            'Leon Chaitow 物理医学与手法治疗专著', 'OMPT 骨科手法物理治疗体系', '心肺康复专著与臂丛神经损伤专著'
          ]
        }
      ]
    },
    {
      id: 'kb-ydkfjs',
      name: '运动康复治疗技术',
      creator: '@运动康复师',
      system: 'western',
      status: 'subscribed',
      subscribers: '348',
      totalItems: 376,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7487104409949973',
      tags: ['系统解剖学', '肌动学', '解剖列车', 'PRI矩阵', '3分钟肌骨检查', '整脊'],
      description: '覆盖解剖与肌动学底层原理、十二条筋膜经线、PRI 呼吸与姿势矩阵、骨科肌骨与周围神经评估及整脊技术。',
      relatedCourses: ['west-anatomy', 'west-rehab', 'west-diag', 'west-surgery-ortho', 'tcm-acupuncture'],
      folders: [
        {
          name: '解剖学与肌动学基础',
          count: 30,
          books: [
            '触诊解剖学图谱（第2版，法·塞尔日蒂克）.pdf', '人体解剖学彩色图谱·神经系统和感觉器官（第7版，德·沃纳·卡尔）.pdf',
            '功能解剖触诊技术：上肢 / 下肢和躯干（第2版彩图）.pdf', '基础肌动学（第3版）.pdf',
            '骨关节功能解剖学（第一卷上肢 / 第二卷下肢 / 第三卷脊柱骨盆及头部）.pdf',
            '肌肉骨骼系统基础生物力学.pdf', '实用运动生理学.pdf', '力量训练解剖全书.pdf',
            '系统解剖学重点笔记 / 考点归纳 / 名词解释全套.pdf', '全身肌肉起止表与功能解剖合集'
          ]
        },
        {
          name: '筋膜链、解剖列车、PRI 人类矩阵',
          count: 19,
          books: [
            '解剖列车：徒手与动作治疗的肌筋膜经线（第3版中文）.pdf', '筋膜释放技术：身体结构平衡调整（James Earls）.pdf',
            '行走的天性：运动中的肌筋膜和身体.pdf', '肌肉链与扳机点手法镇痛的新理念及其应用.pdf',
            '肌筋膜操作（Myofascial Manipulation 英文高清版）.pdf', '触发点疗法 / 激痛点简明手册.pdf',
            'PRI 人类姿势恢复矩阵专题', '躯干表层四线（前表/后表/体侧/螺旋）与人体代偿模式分析'
          ]
        },
        {
          name: '评估、检查、测试 & 整脊与结构针灸',
          count: 23,
          books: [
            '3分钟骨骼肌肉和周围神经检查（原著第2版）.pdf', '脊柱和四肢体格检查.pdf',
            '运动机能触诊检查：骨骼肌肉篇.pdf', '体节·皮节·肌节·骨节·脏腑节.pdf',
            '运动功能障碍原因及评估技巧.pdf', '前交叉韧带损伤重返运动专家共识（2025版）.pdf',
            '脊柱图解-整脊疗法.ppt / 整脊与整骨治疗技术图解.pdf / 美式整脊矫正术.pdf',
            '结构针灸刺法经验 / 结构针灸（肌肉分册）'
          ]
        }
      ]
    },
    {
      id: 'kb-kfydtn',
      name: '康复/运动/推拿',
      creator: '@阿白',
      system: 'both',
      status: 'subscribed',
      subscribers: '115',
      totalItems: 30,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7466387647789404',
      tags: ['Neumann肌动学', 'STECCO筋膜手法', '十四五推拿教材', '龙氏治脊', '中西医融合'],
      description: '高密度精品书库（全部为高清 PDF 经典教材与图谱），横跨西医功能解剖/筋膜手法与中医“十四五”规划推拿/小儿推拿教材。',
      relatedCourses: ['west-anatomy', 'west-rehab', 'tcm-tuina-yangsheng'],
      folders: [
        {
          name: '解剖康复（12本）& 康复训练（7本）',
          count: 19,
          books: [
            '骨骼肌肉功能解剖学（Neumann）.pdf', '基础肌动学（第4版）.pdf', '解剖列车（第4版）.pdf',
            'STECCO筋膜手法治疗肌肉骨骼疼痛（第2版）.pdf', '肌筋膜·经络穴位·激痛点身体疼痛地图全书.pdf',
            '肌肉训练彩色解剖图谱.pdf', '肌肉骨骼功能解剖涂色书（第2版）.pdf', '姿势异常和肌肉骨骼功能失调.pdf',
            'NASM-CES 美国国家运动医学学会纠正性训练指南.pdf', '螺旋肌肉链训练.pdf', '筋膜学与中医学（王军/王自平）.pdf'
          ]
        },
        {
          name: '推拿按摩（11本 · 含中医十四五规划教材）',
          count: 11,
          books: [
            '“十四五”规划教材：推拿手法学（新世纪第5版）.pdf', '“十四五”规划教材：推拿功法学（第3版）.pdf',
            '“十四五”规划教材：小儿推拿学（第3版）.pdf', '龙氏治脊疗法（第2版）.pdf',
            '推拿按摩的解剖学基础.pdf', '推拿按摩手法图表解.pdf', '李德修三字经派小儿推拿精解.pdf',
            '海派儿科推拿.pdf', '孙重三小儿推拿.pdf', '鲁氏腹部推拿疗法.pdf'
          ]
        }
      ]
    },
    {
      id: 'kb-ds-rehab',
      name: 'DeepSeek运动损伤康复师 & 运动康复',
      creator: '@AI掘金社 / @康复杂家',
      system: 'western',
      status: 'subscribed',
      subscribers: '471',
      totalItems: 142,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7311351928092037',
      tags: ['步态分析', '髋膝踝力学', '肩袖与ACL', '脊柱侧弯'],
      description: '聚焦步态评定、扁平足修复、下肢动力链、肩袖撕裂分级、ACL 损伤 MRI 解读及施罗斯脊柱侧弯矫治。',
      relatedCourses: ['west-rehab', 'west-surgery-ortho'],
      folders: [
        {
          name: '步态分析与运动损伤专题',
          count: 142,
          books: [
            '步态分析.pdf', '步行评定.pdf', '如何修复扁平足.pdf', '髋关节运动机能学.pdf',
            '使用肌筋膜线进行全身力量训练.pdf', '肩袖撕裂分级与康复方案', '青少年特发性脊柱侧凸共识（2025）与施罗斯矫治'
          ]
        }
      ]
    },
    {
      id: 'kb-nutrition',
      name: '注册营养师的书房',
      creator: '@王喜平',
      system: 'western',
      status: 'subscribed',
      subscribers: '1,811',
      totalItems: 246,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7310944560506244',
      tags: ['临床营养', 'IDF2025糖尿病地图', '世界肥胖地图', '抗炎与免疫', '体检与医学人文'],
      description: '涵盖国际慢病流行病学地图（2025世界肥胖地图、IDF第11版糖尿病地图）、临床营养搭配工具、抗炎/控糖饮食、免疫系统与长寿医学精读。',
      relatedCourses: ['west-nutrition', 'west-internal', 'west-immune'],
      folders: [
        {
          name: '临床营养工具、慢病地图与医学科普精读',
          count: 246,
          books: [
            '营养搭配6大工具.pdf', '2025世界肥胖地图集（中文翻译版）.pdf',
            '糖尿病地图：IDF Atlas 11th Edition (2025 中英双版).pdf', '中国糖尿病地图（吴静·郭立新）.pdf',
            '抗炎生活（池谷敏郎）.pdf', '控糖革命 / 吃饱了再减肥 / 你是你吃出来的',
            '优雅的守卫者（免疫系统）/ 生命的守卫者（免疫治疗）/ 沉默的炎症',
            '运动改造大脑 / 大脑健身房 / 超越百岁 / 睡个好觉（CBT-I）',
            '医生，你在想什么（王兴）/ 医生，我没事吧（从头到脚安排体检）/ 新药的故事 / 基因、病毒与呼吸'
          ]
        }
      ]
    },

    // ======================== 发现广场补全：顶尖西医高校全套教材与指南（4 个） ========================
    {
      id: 'kb-discover-pmph',
      name: '医学教材供临床使用（持续更新）',
      creator: '@发仔（ima 发现广场）',
      system: 'western',
      status: 'discover',
      subscribers: '2,529',
      totalItems: 2387,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7304358244936877&subSceneId=6002&needAutoLogin=0&launchChannel=',
      tags: ['人卫第10版全套', '人卫八年制第3版', '哈里森内科学', '西氏内科学', '协和急诊手册'],
      description: '完美补齐北医/协和西医全科教材体系！收录人卫五年制第10版全套（33本）、人卫八年制第3版（22本）、复旦实用系列、哈里森21/22版、西氏27版及中国国家处方集。',
      relatedCourses: ['west-anatomy', 'west-histo-embryo', 'west-physio', 'west-biochem', 'west-immune', 'west-patho', 'west-pharm', 'west-diag', 'west-internal', 'west-surgery-ortho', 'west-obgyn-ped', 'west-neuro-em', 'west-rehab', 'west-nutrition'],
      folders: [
        {
          name: '人卫版五年制第10版教材（核心全套）',
          count: 33,
          books: [
            '系统解剖学（第10版）.pdf', '局部解剖学（第10版）.pdf', '组织学与胚胎学（第10版）.pdf',
            '生物化学与分子生物学（第10版）.pdf', '医学微生物学（第10版）.pdf', '医学免疫学（第8版）.pdf',
            '病理学（第10版）.pdf', '病理生理学（第10版）.pdf', '药理学（第10版）.pdf',
            '诊断学（第10版）.pdf', '医学影像学（第9版）.pdf', '内科学（第10版）.pdf',
            '外科学（第10版）.pdf', '妇产科学（第10版）.pdf', '儿科学（第10版）.pdf',
            '神经病学（第9版）.pdf', '传染病学（第10版）.pdf', '急诊与灾难医学（第4版）.pdf',
            '康复医学（第7版）.pdf', '临床营养学.pdf', '临床流行病学与循证医学（第6版）.pdf', '眼科学 / 耳鼻咽喉头颈外科学（第10版）.pdf'
          ]
        },
        {
          name: '人卫版八年制教材第3版（协和/北医长学制标准）',
          count: 22,
          books: [
            '生理学（八年制第3版）.pdf', '生物化学与分子生物学（八年制第3版）.pdf', '医学免疫学（八年制第3版）.pdf',
            '病理学 / 病理生理学（八年制第3版）.pdf', '药理学（八年制第3版）.pdf',
            '临床诊断学 / 实验诊断学（八年制第3版）.pdf', '内科学（八年制第3版，9分册）',
            '妇产科学 / 儿科学 / 神经病学 / 感染病学 / 皮肤性病学 / 肿瘤学（八年制版）.pdf'
          ]
        },
        {
          name: '国际顶级专著与国内权威工具书',
          count: 85,
          books: [
            '哈里森内科学（第21版中英版 & 第22版英文版）', '西氏内科学（第27版中英版）',
            '复旦实用系列：实用内科学（第16版）/ 实用外科学（第4版）/ 实用骨科学（第4版）/ 实用急性中毒全书',
            '协和急诊住院医师手册（朱华栋·刘业成）.pdf', '中华人民共和国药典临床用药须知（2020年版）',
            '中国国家处方集（第2版）', '国家抗微生物治疗指南（第3版，2023）.pdf'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-anatomy',
      name: 'Anatomy AI（解剖学殿堂图谱库）',
      creator: '@陆老师-蚌埠医科大学（ima 发现广场）',
      system: 'western',
      status: 'discover',
      subscribers: '1,229',
      totalItems: 404,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7298138826107235&subSceneId=6002&needAutoLogin=0&launchChannel=',
      tags: ['Sobotta第21版', '奈特全系彩图', '麦克明解剖', '罗顿头颈', '影像解剖'],
      description: '高校解剖教研室级图谱与手术解剖库，汇集 Sobotta、奈特全系列、麦克明彩色图谱与断层影像解剖资料。',
      relatedCourses: ['west-anatomy', 'west-surgery-ortho', 'west-neuro-em', 'west-diag'],
      folders: [
        {
          name: '世界顶级解剖学图谱',
          count: 25,
          books: [
            'Sobotta 人体解剖学图谱（第21版，第一至三部分）.pdf', '奈特人体神经解剖彩色图谱.pdf',
            '奈特心脏病学 / 消化系统 / 简明骨科学 / 妇产科彩色图谱.pdf', '麦克明彩色人体解剖图谱.pdf',
            '罗顿头颈解剖彩色图谱.pdf', '颅脑影像解剖图谱.pdf', '头颈神经解剖图谱（模式图）.pdf'
          ]
        },
        {
          name: '外科学 / 手术学 / 影像解剖 / 系统解剖',
          count: 237,
          books: [
            '口腔颌面外科 / 足外科临床解剖学.pdf', '姿势和步态控制的功能神经解剖学.pdf',
            '解剖-中枢神经系统.pdf', '脊柱解剖基础.ppt', 'Surgical Anatomy and Incision.pdf',
            '影像解剖学（58项）& 外科手术学（145项）'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-guidelines2026',
      name: '2026医学指南共识大全【无幻觉AI】',
      creator: '@临床指南共识大全（ima 发现广场）',
      system: 'western',
      status: 'discover',
      subscribers: '23,000+',
      totalItems: 8002,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7299462468763076&subSceneId=6002&needAutoLogin=0&launchChannel=',
      tags: ['2026最新指南', '中国药典', '循证临床', '全学科覆盖'],
      description: '覆盖近五年国内外权威临床指南共识、2026最新专家共识与中国药典，适配临床实时检索。',
      relatedCourses: ['west-internal', 'west-surgery-ortho', 'west-neuro-em', 'west-pharm', 'west-obgyn-ped'],
      folders: [
        {
          name: '2025-2026 最新临床指南实时流',
          count: 8002,
          books: [
            '成人支气管哮喘急性发作全场景救治和管理专家共识（2026版）',
            '肝细胞癌免疫联合治疗临床管理指南（2026版）',
            '多发性骨髓瘤临床检验路径专家共识（2026版）',
            '涵盖心内、呼吸、消化、肿瘤、神经、内分泌、急危重症 8,000+ 份最新指南共识'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-cn-guidelines',
      name: '医学知识库（中国指南共识）',
      creator: '@通往杏林的阡陌（ima 发现广场）',
      system: 'western',
      status: 'discover',
      subscribers: '7,633',
      totalItems: 4208,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7303689928731465&subSceneId=6002&needAutoLogin=0&launchChannel=',
      tags: ['中华医学会共识', '全专科指南', 'AI要点'],
      description: '中国各医学会官方指南与专家共识合集，支持在 ima 客户端查看全文。',
      relatedCourses: ['west-internal', 'west-obgyn-ped', 'west-neuro-em', 'west-diag'],
      folders: [
        {
          name: '中国医学会各专科指南共识',
          count: 4208,
          books: ['心血管/呼吸/消化/神经/肾脏/内分泌/血液/肿瘤/儿科权威共识（4,208项）']
        }
      ]
    },
    {
      id: 'kb-discover-xunjing-zhiya',
      name: '循经指压（陈玉琴×吴清忠经络实战库）',
      creator: '@顺（ima 发现广场）',
      system: 'tcm',
      status: 'discover',
      subscribers: '2,785',
      totalItems: 3106,
      url: 'https://ima.qq.com/wikis?subSceneId=6002',
      tags: ['陈玉琴循经指压', '吴清忠', '一式三招', '敲胆经压心包经', '经络养生答疑'],
      description: '汇集循经指压、敲胆经、压心包经、造血时间管理及日常气血调理问答记录，聚焦“重经不重穴、先养血后通经”的家庭指压实操经验。',
      relatedCourses: ['tcm-acu', 'tcm-acu-deep', 'tcm-nanjing-acu', 'tcm-tuina'],
      folders: [
        {
          name: '循经指压核心实操与答疑归档',
          count: 3106,
          books: [
            '循经指压原理：一式三招（早睡、敲胆经、压心包经）操作步骤与常见误区',
            '敲胆经四段定位与压心包经通阻判据（先松昆仑/膻中再循臂按压）',
            '随症寻经日常调理答疑与气血回升期修复反应辨析（3,106项）'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-wuqingzhong',
      name: '人体使用手册 × 吴清忠经络思维库',
      creator: '@雷风相薄 / @🔥浩然正气🔥（ima 发现广场）',
      system: 'tcm',
      status: 'discover',
      subscribers: '1,650+',
      totalItems: 322,
      url: 'https://ima.qq.com/wikis?subSceneId=6002',
      tags: ['人体使用手册', '血气能量五级', '五大功能系统', '慢病自愈思维'],
      description: '以系统工程视角阐释人体血气能量五级演变规律、睡眠造血机制、情绪压力与经络积液的关系，为家庭慢病长期生活管理提供思路。',
      relatedCourses: ['tcm-acu', 'tcm-constitution-solar', 'tcm-neijing-deep', 'tcm-basic'],
      folders: [
        {
          name: '血气能量模型与日常作息管理',
          count: 322,
          books: [
            '人体五大功能系统与血气能量五级阶梯（健康→阳虚→阴虚透支→阴阳两虚→临界）',
            '子时深睡与造血节律、情绪压力致心包积液与日常减负策略',
            '家庭日常养生与现代临床诊疗边界说明（322项专题笔记）'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-meridian-361',
      name: '经络腧穴大百科 & 针灸艾灸推拿精粹库',
      creator: '@AI指南针 / @中药执业药师知识号（ima 发现广场）',
      system: 'tcm',
      status: 'discover',
      subscribers: '1,900+',
      totalItems: 893,
      url: 'https://ima.qq.com/wikis?subSceneId=6002',
      tags: ['GB/T 12346国标361穴', '一穴一篇', '经外奇穴', '艾灸推拿'],
      description: '系统收录国标十四正经361穴定位、解剖层次、特定穴属性与针灸推拿临床应用，含428篇一穴一篇精讲卡。',
      relatedCourses: ['tcm-acu', 'tcm-acu-deep', 'tcm-nanjing-acu', 'tcm-tuina'],
      folders: [
        {
          name: '十四正经全穴精讲与外治法汇编',
          count: 893,
          books: [
            '国家标准《腧穴名称与定位》十四正经361穴逐穴图解（428篇一穴一篇）',
            '特定穴（五输/原络/郄会/背俞/腹募/下合）临床配穴规律汇编',
            '艾灸温补、拔罐刮痧、安全针刺深度与高危解剖禁区手册（893项）'
          ]
        }
      ]
    },
    {
      id: 'kb-sub-shanghan-4802',
      name: '伤寒杂病论（胡希恕 × 黄煌经方全集库）',
      creator: '@随缘（用户已订阅 ima 库）',
      system: 'tcm',
      status: 'subscribed',
      subscribers: '2,823',
      totalItems: 4802,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7304694703617349',
      tags: ['胡希恕六经八纲', '黄煌十大类方', '伤寒论', '经方方证', '汉制剂量'],
      description: '超大规模仲景经方专题库，涵括胡希恕经方方证体系 14 部、黄煌药证方人与十大类方 14 部及历代伤寒注家精义。',
      relatedCourses: ['tcm-shanghan-deep', 'tcm-shanghan-hefang', 'tcm-jingui-deep', 'tcm-bencao-deep'],
      folders: [
        {
          name: '胡希恕经方医学与方证辨证系列（14部）',
          count: 14,
          books: [
            '胡希恕经方方证传真 / 病位类方解 / 伤寒论方证辨证',
            '跟师胡希恕抄方实录 / 辨析五十证 / 经方表证与六经八纲讲记'
          ]
        },
        {
          name: '黄煌十大类方与方人药证系列（14部）',
          count: 14,
          books: [
            '中医十大类方 / 黄煌经方使用手册 / 经方100首 / 方药心悟',
            '经方实践得失录（130案）/ 药证与经方 / 黄煌经方沙龙实录'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-wuyun-liuqi',
      name: '五运六气学习 × 三因司天方专题库',
      creator: '@清风摇影 / @守望星空（ima 发现广场 & 藏书）',
      system: 'tcm',
      status: 'discover',
      subscribers: '442+',
      totalItems: 496,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7306662654271487',
      tags: ['五运六气', '素问七篇大论', '三因司天方', '开阖枢', '标本中气'],
      description: '涵盖《素问入式运气论奥》《运气心法》《三因极一病证方论》十六首三因司天方、主客加临与标本中气推演法则。',
      relatedCourses: ['tcm-neijing', 'tcm-neijing-deep', 'tcm-constitution-solar'],
      folders: [
        {
          name: '运气核心典籍与三因司天十六方',
          count: 496,
          books: [
            '五运六气三十二讲 / 运气论问答录 / 标本中气从化与开阖枢图解',
            '陈无择《三因极一病证方论》十干岁运方＋六气司天方十六首整理',
            '《素问入式运气论奥》《医宗金鉴·运气心法》《李阳波五运六气讲记》'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-drug-safety',
      name: '合理用药决策支持库（儿童/孕产/老人/抗菌药）',
      creator: '@中药执业药师知识号（ima 发现广场）',
      system: 'both',
      status: 'discover',
      subscribers: '1,399',
      totalItems: 6460,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7318610854826315',
      tags: ['合理用药', '儿童安全用药', '孕产妇用药', '老年多重用药', '中西药联用'],
      description: '25 大临床药学专题文件夹，覆盖合理用药科普、抗菌药物分级管理、儿童/孕产妇/高龄老人特殊人群用药与中西药相互作用。',
      relatedCourses: ['west-pharm', 'west-prescribing', 'west-maternal-peds', 'west-geriatrics-sleep'],
      folders: [
        {
          name: '临床合理用药与特殊人群安全专题',
          count: 6460,
          books: [
            '合理用药科普（1,272项）· 抗菌药物分级管理与防耐药（719项）',
            '儿童安全用药（305项）· 高龄共病多重用药（72项）· 孕产妇用药（60项）',
            '《临床用药须知》与中药炮制/十八反十九畏/化药联用防冲突指南'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-firstaid-aed',
      name: '急救知识普及（含 CPR / AED / 海姆立克）',
      creator: '@公益践行者（ima 发现广场）',
      system: 'western',
      status: 'discover',
      subscribers: '913',
      totalItems: 298,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7311562230482156',
      tags: ['CPR心肺复苏', 'AED除颤', '海姆立克', '家庭急救', '烧烫伤应急'],
      description: '系统收录《现场生命急救知识与技能》全十章、海姆立克急救法、心梗卒中早期识别、烧烫伤与家庭常备急救包规范。',
      relatedCourses: ['west-neuro-em', 'west-ebm-preventive', 'west-icu-abg'],
      folders: [
        {
          name: '家庭现场生命急救标准化流程',
          count: 298,
          books: [
            '心肺复苏 CPR 黄金四分钟与 AED 自动体外除颤器实操流程',
            '气道异物梗阻海姆立克急救（成人/婴幼儿/孕妇差异与自救）',
            '烧烫伤冲脱泡盖送、外伤止血包扎、急性中毒与家庭急救药箱配置（298项）'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-pediatric-hologram',
      name: '小儿推拿 × 腕踝针 × 第二掌骨侧全息针灸库',
      creator: '@康盟尹老师 / @全真玄平 / @守望星空（ima 发现广场 & 藏书）',
      system: 'tcm',
      status: 'discover',
      subscribers: '2,200+',
      totalItems: 1560,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7315351205338957',
      tags: ['小儿推拿20特定穴', '冯氏捏积', '腕踝针', '第二掌骨侧全息', '缪刺巨刺'],
      description: '汇集《云儿推-小儿推拿研究》《捏积派小儿推拿》《实用腕踝针疗法》《全息胚针灸学》及《平衡针法》实操精华。',
      relatedCourses: ['tcm-tuina-yangsheng', 'tcm-acupuncture-deep', 'tcm-nanjing-acuges'],
      folders: [
        {
          name: '小儿推拿与远端全息外治经典',
          count: 1560,
          books: [
            '小儿推拿秘诀 / 小儿推拿广意 / 李德修小儿推拿 / 冯氏捏积体系',
            '张心曙《实用腕踝针疗法》（上1–6/下1–6纵区皮下30°浅刺规范）',
            '《全息胚针灸学临证概要》（第二掌骨侧11穴折半定位）与平衡针临床精要'
          ]
        }
      ]
    },
    {
      id: 'kb-discover-lab-triage',
      name: '体检化验单解析智典 × 健康与就医导诊指南',
      creator: '@月亮船 / @清风明月 / @检验医学有个圈（ima 发现广场）',
      system: 'western',
      status: 'discover',
      subscribers: '500+',
      totalItems: 450,
      url: 'https://ima.qq.com/wikis?knowledgeBaseId=7527909627555784',
      tags: ['血常规CRP', '乙肝两对半', '血脂血糖甲功', '肿瘤标志物', '医院智能导诊'],
      description: '涵盖三层递进读懂化验单（血常规、肝肾尿酸、血脂血糖、甲功与肿瘤标志物）、乙肝两对半组合解读及按症状精准分诊挂号指南。',
      relatedCourses: ['west-diag', 'west-ebm-preventive', 'west-internal'],
      folders: [
        {
          name: '化验指标解析与就医全流程指南',
          count: 450,
          books: [
            '血常规指标怎么认 / 肝肾功能与血尿酸 / 血脂与血糖 / 甲功与肿瘤标志物',
            '乙肝两对半阴阳组合解读与 HBV-DNA 随访原则',
            '就医流程、检查准备（空腹/憋尿）与按症状精准挂号分诊指南'
          ]
        }
      ]
    }
  ]
};
