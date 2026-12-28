// 岐黄 · 协和 医学全科图文典藏 — 新手 3 分钟全通「阅读与使用指南」交互引擎
(function () {
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtRich(str) {
    return String(str || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  // 一、六大频道地图（一卡一句大白话 + 一键直达）
  const CHANNEL_MAPS = [
    {
      icon: '🏛️',
      name: '门户首页',
      tag: '每日打卡起点',
      color: 'blue',
      what: '看**今日节气 × 五运六气当步 × 此刻子午流注**实时看板，每天推送一穴、一方、一药，还可按 4 大类浏览 82 幅高清真人与医学图谱。',
      when: '每天打开顺手瞄一眼，或从「继续上次阅读」秒回昨天没看完的地方。',
      btnText: '去门户首页 →',
      attr: 'data-go-view="home"'
    },
    {
      icon: '🩺',
      name: '西医全书（32 科）',
      tag: '协和 / 北医七阶段',
      color: 'blue',
      what: '从解剖生理病理药理，一路打通到内外妇儿、心电影像读片、ICU 血气、单病种指南剂量滴定、妇幼儿科、运动康复、睡眠与精准基因。',
      when: '想系统打好现代医学底子、查某病规范治疗方案、或刷临床自测题时点这里。',
      btnText: '进入西医 32 科 →',
      attr: 'data-go-view="western"'
    },
    {
      icon: '🌿',
      name: '中医全书（32 科）',
      tag: '北中医 × 经典大家',
      color: 'green',
      what: '四大基石（中基/中诊/中药/方剂）＋ 四大经典 ＋ 倪海厦《人纪》五书 ＋《伤寒论》398 条与 50 合方 ＋ 古今百大名医医案 ＋ 正骨食养。',
      when: '想从零系统学中医、逐条读伤寒内经原文白话精注、或学名医辨证思路时点这里。',
      btnText: '进入中医 32 科 →',
      attr: 'data-go-view="tcm"'
    },
    {
      icon: '🧭',
      name: '经络总馆（435 穴）',
      tag: '真人循行 × 循经指压',
      color: 'amber',
      what: '十四正经 361 国标穴 ＋ 24 奇穴（配 **15 经真人实拍图 × 要穴卡片墙**）、**陈玉琴/吴清忠敲胆经压心包经**、50 大董氏奇穴、子午流注与小儿推拿。',
      when: '身上酸痛想找穴位按压、学敲胆经压心包经、或查小儿推拿方向手法时点这里。',
      btnText: '进入经络总馆 →',
      attr: 'data-go-meridian="atlas361"'
    },
    {
      icon: '🏃',
      name: '运动神经总馆（60 肌人形 × 拖拽模拟）',
      tag: '骨骼人形 · 8大拖拽模拟 · 路线图',
      color: 'green',
      what: '源自您的 **ima 6 大康复书库**：**206 块全身骨骼与 639 块肌分区 × 60 块核心肌紧凑骨骼人形高亮定位图**、**8 大动作实时拖拽肌肉牵动模拟器**、**40 招带人形发力路线图的康复处方**、31 脊神经皮节反查、周围神经滑行、迷走调控与 FMS。',
      when: '想看具体哪块肌肉在人体哪儿、动手拖动关节看牵动哪些肌肉、按路线图跟练康复动作、或手麻腿麻查神经根时点这里！',
      btnText: '进入运动神经总馆 →',
      attr: 'data-go-rehab="muscles"'
    },
    {
      icon: '☯',
      name: '经方运气 & 书房',
      tag: '排盘 · 古籍 · 家庭档案',
      color: 'purple',
      what: '五运六气万年排盘、**112 首仲景经方（四派汉制克数实时换算）**、**169 部古籍藏经阁（含 24 部原文歌诀精读）**、六大外治与八段锦真人跟练、家庭慢病档案。',
      when: '查出生年/今年运气、查经方换算与古书原文、跟练八段锦或记录家人血压血糖时点这里。',
      btnText: '进入经方与书房 →',
      attr: 'data-go-classics="wuyun"'
    },
    {
      icon: '🧰',
      name: '工具避坑实验室',
      tag: '看报告 · 吃对饭 · 查冲突',
      color: 'rose',
      what: '**58 项检查报告白话翻译**、**24 慢病中西同屏对照**、**16 慢病红黄绿灯饮食**、十八反与中西药冲突扫雷、80 种中成药避坑、急救/舌诊/化验/导诊/考场。',
      when: '拿到体检单发慌、买中成药怕买错、同时吃中药西药怕冲突、或不知道挂什么科时点这里！',
      btnText: '进入工具避坑 →',
      attr: 'data-go-tool="imaging"'
    }
  ];

  // 二、四类读者专属阶梯路线（选身份，直接照着走）
  const ROLE_ROUTES = {
    family: {
      icon: '🏠',
      name: '日常居家保健 & 照护慢病长辈',
      tagline: '不用背厚重教材，4 步搞定看懂报告、吃对三餐、安全吃药与居家调理',
      steps: [
        {
          title: '拿到体检 / CT / B超单先翻白话',
          desc: '看不懂“磨玻璃结节、TI-RADS 3类、颈动脉斑块、萎缩性胃炎”？直接输进报告白话翻译机，红黄绿三色灯秒懂要不要紧、多久复查。',
          btn: '🩻 打开检查报告白话翻译 →',
          attr: 'data-go-tool="imaging"'
        },
        {
          title: '慢病一屏看透「西医规范 ＋ 中医调理 ＋ 每日怎么吃」',
          desc: '家里有高血压、糖尿病、痛风、失眠、脂肪肝或结节？先看「24 慢病中西同屏对照卡」，再对照「16 慢病红黄绿灯饮食库」安排一日三餐。',
          btn: '⚖️ 看 24 慢病中西同屏对照 →',
          attr: 'data-go-tool="dualtrack"',
          btn2: '🥗 查三餐红黄绿灯饮食',
          attr2: 'data-go-tool="diet"'
        },
        {
          title: '测出全家体质，每天 10 分钟居家温和调养',
          desc: '花 2 分钟做完「18 题九种体质测评」，对照真人示范图练**陈玉琴敲胆经 / 压心包经**或**八段锦全套八式**，睡前还能开五音古琴泛音与 4-7-8 助眠呼吸。',
          btn: '🌿 去测九种中医体质 →',
          attr: 'data-go-tool="constitution"',
          btn2: '🧘 跟练八段锦真人示范',
          attr2: 'data-go-classics="external"'
        },
        {
          title: '建一个纯本地家庭健康档案，吃药前必扫一次雷',
          desc: '在书房登记爸妈的血压/血糖/尿酸自动画趋势折线图；吃中药西药前点一下「一键联动冲突扫雷」，并可随时生成「医生版复诊摘要一页纸」带去医院！',
          btn: '👨‍👩‍👧 打开本地家庭健康档案 →',
          attr: 'data-go-classics="study"',
          btn2: '🛡️ 中西药冲突扫雷仪',
          attr2: 'data-go-tool="drugsafety"'
        }
      ]
    },
    tcm: {
      icon: '🌿',
      name: '零基础系统学中医 & 钻研经方古籍',
      tagline: '告别碎片化碎片视频，按北中医院校体系 ＋ 经典大家真传循序渐进',
      steps: [
        {
          title: '第一步：用思维导图轻松吃透「中医四大基石」',
          desc: '进入中医全书第一阶段（中基 → 中诊 → 中药 → 方剂）。每门课顶部都有**全景思维导图**，每章开头有**10 秒核心逻辑卡**，先看骨架再读正文，完全不枯燥。',
          btn: '🌿 从《中医基础理论》开始 →',
          attr: 'data-jump-system="tcm" data-jump-course="tcm-basic"'
        },
        {
          title: '第二步：对照 15 经真人图认穴，再练望舌切脉',
          desc: '去经络总馆点选十四正经，左侧看**真人循行实拍图**、右侧点选本经 8 大核心要穴，再配合「四维互动仿真舌诊仪」和 28 脉对比卡把望闻问切落到实处。',
          btn: '🧭 看 15 经真人循行图谱 →',
          attr: 'data-go-meridian="atlas361"',
          btn2: '👅 体验四维互动舌诊',
          attr2: 'data-go-tool="tongue"'
        },
        {
          title: '第三步：攻克四大经典与倪海厦《人纪》真传',
          desc: '系统精读《黄帝内经》《伤寒论》《金匮要略》《温病学》，再进第六、七阶段深挖倪海厦《人纪》、伤寒 398 条与 50 合方、古今百大名医医案。',
          btn: '📜 进入《伤寒论》精注深挖 →',
          attr: 'data-jump-system="tcm" data-jump-course="tcm-shanghan-deep"',
          btn2: '📖 进入倪海厦《人纪》专馆',
          attr2: 'data-jump-system="tcm" data-jump-course="tcm-renji-mastery"'
        },
        {
          title: '第四步：活用 112 经方演化树、169 部古籍与五运六气',
          desc: '在「经方运气」里用四派汉制换算器对比古今剂量、展开 24 部镇馆古籍原文歌诀抽屉（还能听书！）、体验 1900–2100 年五运六气万年排盘。',
          btn: '⚖️ 112 首仲景经方 & 换算 →',
          attr: 'data-go-classics="jingfang"',
          btn2: '📚 169 部古籍藏经阁',
          attr2: 'data-go-classics="ancient"'
        }
      ]
    },
    west: {
      icon: '🩺',
      name: '现代西医系统精研 & 临床实战',
      tagline: '对标协和 / 北医八年制七阶段体系，从基础桥梁一路打通到读片、ICU 与指南',
      steps: [
        {
          title: '第一步：筑牢基础与桥梁（8 门核心底座）',
          desc: '依次攻克系统解剖、组胚、生理、生化、免疫，再进病理、药理、诊断学。每章搭配高清解剖彩图与机制矢量图，点击大图可全屏灯箱细看。',
          btn: '🩺 从《系统解剖学》起步 →',
          attr: 'data-jump-system="western" data-jump-course="west-anatomy"'
        },
        {
          title: '第二步：打通临床大科与读片 / ICU 硬核技能',
          desc: '进入大内外妇儿、神经与急危重症，重点研读第六阶段《心电图与胸 CT/MRI 读片》《急诊 ICU 血气呼吸机》与《抗菌药物谱》，并结合临床 4 合 1 计算器实操。',
          btn: '🫀 进入《心电与影像读片》 →',
          attr: 'data-jump-system="western" data-jump-course="west-ecg-imaging"',
          btn2: '🧮 西医 4 合 1 临床计算器',
          attr2: 'data-go-tool="calc"'
        },
        {
          title: '第三步：精研单病种指南剂量滴定与前沿医学',
          desc: '第七阶段直接对标权威诊疗指南，涵盖心脑代谢全周期剂量滴定、妇幼产检与疫苗、运动损伤 0–12 周康复处方、失眠 CBT-I 与基因精准治疗。',
          btn: '📋 单病种临床路径精讲 →',
          attr: 'data-jump-system="western" data-jump-course="west-chronic-cvd"'
        },
        {
          title: '第四步：切到每科「🔬 本科深挖攻坚」并刷 192 题模拟考场',
          desc: '64 门课每一门都有独立的「🔬 本科深挖攻坚 & 临床自测」页签，直击底层机制、高危误区与生死红线；做错的题会自动收进「错题本」反复巩固！',
          btn: '🎓 进入 192 题模拟考场 →',
          attr: 'data-go-tool="exam"'
        }
      ]
    },
    urgent: {
      icon: '🚨',
      name: '临时急用 · 买药前 · 去医院前 3 分钟速查',
      tagline: '不用翻目录，遇到突发状况、药店选药或挂号问诊，直奔这 4 个神器',
      steps: [
        {
          title: '突发急症：先判红黄灯 ＋ 跟做真人救命动作',
          desc: '遇到胸痛、卒中口歪、异物卡喉、心跳呼吸骤停、高热惊厥或烧烫伤：打开「家庭急症 3 分钟分诊树」，看成人/儿童海姆立克与 CPR 真人示范，还能一键开启 **110 次/分 CPR 声光节拍器**！',
          btn: '🚨 打开家庭急救分诊 & 节拍器 →',
          attr: 'data-go-tool="firstaid"'
        },
        {
          title: '药店买中成药前：1 分钟查清对不对证、有没有隐形西药',
          desc: '感冒/咳嗽/上火/失眠去买药？在「80 种经典 OTC 中成药」搜药名，立刻看清它的经方源头、适用舌脉、6 组姐妹药区别，以及是否含对乙酰氨基酚/麻黄/酒精等红线。',
          btn: '💊 查 80 种 OTC 中成药避坑 →',
          attr: 'data-go-tool="otc"'
        },
        {
          title: '同时吃中药和西药：毫秒级冲突扫雷',
          desc: '勾选正在吃的降压药/降糖药/华法林/他汀/抗血小板药，再勾选想吃的中药，立刻报警十八反、十九畏、孕期禁忌与中西药高危相互作用！',
          btn: '🛡️ 启动用药冲突扫雷仪 →',
          attr: 'data-go-tool="drugsafety"'
        },
        {
          title: '去三甲医院前：先查挂哪个科 ＋ 填好「3 分钟看病一页纸」',
          desc: '不知道挂什么科？点「智能导诊」查 42 项主症首选科室与空腹/憋尿准备；再去「三甲 3 分钟高效看病卡」填好 4 行病情，一键复制发微信或当场给医生看，沟通效率翻倍！',
          btn: '🧭 智能导诊查挂号科室 →',
          attr: 'data-go-tool="triage"',
          btn2: '📋 填写 3 分钟看病一页纸',
          attr2: 'data-go-tool="imaging"'
        }
      ]
    }
  };

  // 三、必会的 8 大高效使用技巧
  const PRO_TIPS = [
    {
      num: '01',
      icon: '🗺️',
      title: '用「全景思维导图 ＋ 10 秒骨架卡」告别文字墙',
      desc: '点进任意一门西医/中医课，顶部会自动生成**交互式思维导图**，点任意分支直接跳到该章；每章开头都有「⚡ 10 秒看懂本章骨架」流程图，先扫一眼逻辑再读正文，效率提高 3 倍。'
    },
    {
      num: '02',
      icon: '⚡',
      title: '一章一页翻书 ＋ 「完整精读 / 导图速览」秒切',
      desc: '课程默认「一章一页」清爽翻书（不再无限往下拖）；点击控制栏右侧 **「⚡ 导图速览」**，长段落立刻收成可逐段点开的手风琴卡（**一字不删**）；想整科打印 PDF 时点 **「📑 全章展开」** 即可。'
    },
    {
      num: '03',
      icon: '🔍',
      title: '找不到在哪？随时按 Ctrl + K（或点右上角检索）',
      desc: '无论你想查一个病名、检查异常词、穴位、经方、古书、中成药还是西药冲突，直接点顶栏 **🔍 检索** 输入关键词（支持按频道过滤），秒搜全站 272 万字并一键直达正文！',
      actionText: '🔍 现在试一下全站检索',
      actionAttr: 'data-open-search="1"'
    },
    {
      num: '04',
      icon: '🌙',
      title: '护眼暗黑模式 · 三档大字 · 中文语音听书',
      desc: '点右上角 **⚙️** 可一键切 **🌙 护眼暗黑模式**（久看不刺眼），并支持「标准 / 舒适大字 / 长辈特大」三档字号；每门课和古籍抽屉顶部都有 **🔊 听书** 按钮，支持 0.85x / 1.0x / 1.25x 倍速解放双眼。',
      actionText: '⚙️ 打开外观与字号面板',
      actionAttr: 'data-open-prefs="1"'
    },
    {
      num: '05',
      icon: '📱',
      title: '手机单手操作技巧：底栏切馆 ＋ 右下角拉目录',
      desc: '手机端底部固定 6 大频道栏，大拇指轻松切换；阅读 64 门课时，点右下角悬浮 **📑** 按钮随时滑出 32 科目录抽屉；站内所有 **82 幅真人图/解剖图与 86 幅矢量图** 点一下都能全屏灯箱放大细看！'
    },
    {
      num: '06',
      icon: '📥',
      title: '一键缓存全站离线包，断网/飞机/高铁照样秒开',
      desc: '点右上角 **⚙️ →「📥 一键缓存全站离线包」**，只需几秒把全部 167 项文本与瘦身高清图存进本机（仅约 19.5 MB），以后没网也能完整翻阅；手机浏览器点「添加到主屏幕」还能像原生 App 一样使用！',
      actionText: '📥 立即缓存全站离线包',
      actionAttr: 'data-download-offline="1"'
    },
    {
      num: '07',
      icon: '🔗',
      title: '一键发直达链接给家人 · 干净排版导出 PDF',
      desc: '看到对家人有用的页面？点右上角 **⚙️ →「🔗 复制本页直达链接」** 发微信，对方点开直接落到同一科同一页！需要纸质笔记或打印给长辈，点 **「🖨️ 干净排版打印 / 另存为 PDF」** 自动去掉菜单栏清爽输出。'
    },
    {
      num: '08',
      icon: '💾',
      title: '纯本地隐私零上传 · 跨设备 .json 一键备份',
      desc: '你的学习打卡、收藏学科、错题本、读书笔记和家庭成员血压/血糖记录 **100% 只保存在你自己的设备本地**。换手机或电脑时，去「书房」点 **「⬇ 导出 .json」** 再到新设备导入即可无损迁移。',
      actionText: '📓 前往书房备份与档案',
      actionAttr: 'data-go-classics="study"'
    }
  ];

  // 四、常见疑问 FAQ
  const FAQ_LIST = [
    {
      q: '网站内容有 272 万字和 82 张高清图，打开会不会很慢、很费手机流量？',
      a: '完全不会！本站采用**极速轻壳 ＋ 分馆按需懒加载引擎**，首次打开仅加载约 1.1 MB 核心壳，点击哪个馆才毫秒级加载哪个馆的数据；全部 82 幅高清彩图也经过无损画质瘦身，合计仅 **7.94 MB**。如果你缓存了全站离线包，以后二次打开更是 0 流量、0.1 秒瞬开。'
    },
    {
      q: '同一毛病站里既有西医讲法、又有中医讲法，平时该怎么结合看？',
      a: '推荐记住黄金分工：**急性危重症、明确器质性病变、手术与规范指标控制优先看协和西医规范；亚健康调理、慢病减毒增效、体质养护与功能性不适善用中医辨证与经络外治**。拿不准时直接看工具页里的 **「⚖️ 24 慢病中西同屏对照决策卡」**，一页同时写清“何时必须西医主导、何时适合中医介入、两者怎么协同”。'
    },
    {
      q: '网站更新了新版本，但我浏览器打开还是旧页面怎么办？',
      a: '因为站点内置了离线加速缓存，浏览器有时会优先读旧缓存。电脑端按一下 **`Ctrl + F5`**（Mac 按 `Cmd + Shift + R`）强制刷新即可；手机端连续下拉刷新两次，或者到「经方运气 → 书房」里点一下 **「清空离线缓存」** 再重新点一次离线缓存即可切到最新版。'
    },
    {
      q: '怎么快速查找某部中医古籍的原文，或者把仲景经方的汉代“两/升”换算成现代克数？',
      a: '进入 **「☯ 经方运气 → 📚 古籍藏经阁」** 可按朝代/门类检索 169 部传世古籍，其中 24 部镇馆核心经典自带**原文歌诀白话精读抽屉与一键听书**；进入 **「📜 仲景经方 (112首)」** 点击顶部四大学派（1 两 = 3g / 5g / 6.96g / 15.625g），下方全部 112 首方剂的现代克数会瞬间同步重算。'
    },
    {
      q: '看到站里的中药方子、经方克数或穴位，可以直接照着抓药或自己扎针吗？',
      a: '**严禁自行照方抓药（尤其含附子、川乌、细辛、半夏、麻黄、大黄、水蛭等有毒或峻烈药味）及自行深刺高危部位针灸！** 本站定位为系统医学学习、科普与就诊前知识储备，居家可安全实操温和的指压、八段锦、食养与常规护理，具体用药处方与侵入性治疗务必由执业医师/中医师面诊把关。'
    },
    {
      q: '可以把网站下载到电脑里，没有网络的时候直接本地打开吗？',
      a: '可以！除了在线点击「一键缓存全站离线包」外，也可以从 GitHub 或 Gitee 下载整个仓库压缩包解压后，**直接双击 `index.html`** 在浏览器里打开，无需安装任何软件或建站环境，272 万字全书和全部交互工具 100% 本地丝滑运行。'
    }
  ];

  function renderGuideView(ctx) {
    const { state, SITE_STATS } = ctx;
    const S = SITE_STATS || {};
    const tab = state.guideTab || 'map';
    const roleKey = state.guideRole || 'family';
    const activeRole = ROLE_ROUTES[roleKey] || ROLE_ROUTES.family;

    let bodyHtml = '';

    if (tab === 'map') {
      bodyHtml = `
        <section class="guide-section">
          <div class="guide-sec-head">
            <h2>🗺️ 30 秒看懂全站 7 大频道（想查什么，点哪一个一目了然）</h2>
            <p>顶部导航栏（手机端为底部 7 图标）按「西医 / 中医 / 经络 / 运动神经 / 经方古籍 / 实用工具」清晰分馆，点击下方任意按钮立刻直达：</p>
          </div>
          <div class="p-grid-3">
            ${CHANNEL_MAPS.map((ch, chi) => {
              const pThemes = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];
              return `
                <article class="p-card p-theme-${pThemes[chi % pThemes.length]}">
                  <div class="p-card-head">
                    <div class="p-card-title-row"><span class="p-card-icon">${ch.icon}</span><strong>${escHtml(ch.name)}</strong></div>
                    <span class="p-card-badge">${escHtml(ch.tag)}</span>
                  </div>
                  <div class="p-card-body">
                    <ul class="p-bullets">
                      <li><strong>能查什么：</strong>${fmtRich(ch.what)}</li>
                      <li><strong>何时点：</strong>${escHtml(ch.when)}</li>
                    </ul>
                    <div class="p-card-footer">
                      <button class="btn-outline" ${ch.attr}>${escHtml(ch.btnText)}</button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>

          <div class="guide-shortcut-banner">
            <div>
              <strong>💡 懒得记频道？记住这一个万能入口就够了：</strong>
              <span>随时点右上角 <strong>🔍 检索</strong>（电脑快捷键 <code>Ctrl + K</code>），输入任意病名、症状、穴位、古书或药名，直接带你跳到对应页面！</span>
            </div>
            <button class="btn-primary btn-west" style="white-space:nowrap;" data-open-search="1">🔍 立即体验全站秒搜</button>
          </div>
        </section>
      `;
    } else if (tab === 'routes') {
      bodyHtml = `
        <section class="guide-section">
          <div class="guide-sec-head">
            <h2>🎯 按你的需求选一条路线，跟着 4 步走绝不迷路</h2>
            <p>点选最贴近你当前需求的身份标签，马上展开专属实操步骤（每一步均可直接点击进入）：</p>
          </div>

          <div class="guide-role-bar">
            ${Object.entries(ROLE_ROUTES).map(([k, r]) => `
              <button class="guide-role-pill ${k === roleKey ? 'active' : ''}" data-guide-role="${k}">
                <span class="grp-ico">${r.icon}</span>
                <span>${escHtml(r.name)}</span>
              </button>
            `).join('')}
          </div>

          <div class="guide-route-panel">
            <div class="guide-route-intro">
              <span class="guide-route-ico">${activeRole.icon}</span>
              <div>
                <h3>${escHtml(activeRole.name)}</h3>
                <p>${escHtml(activeRole.tagline)}</p>
              </div>
            </div>

            <div class="p-grid-2">
              ${activeRole.steps.map((st, idx) => {
                const pThemes = ['blue', 'mint', 'peach', 'sky'];
                return `
                  <article class="p-card p-theme-${pThemes[idx % pThemes.length]}">
                    <div class="p-card-head">
                      <div class="p-card-title-row"><span class="p-card-icon">0${idx + 1}</span><strong>${escHtml(st.title)}</strong></div>
                    </div>
                    <div class="p-card-body">
                      <ul class="p-bullets"><li>${fmtRich(st.desc)}</li></ul>
                      <div class="p-card-footer">
                        <button class="btn-outline" ${st.attr}>${escHtml(st.btn)}</button>
                        ${st.btn2 ? `<button class="btn-outline" ${st.attr2}>${escHtml(st.btn2)}</button>` : ''}
                      </div>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </div>
        </section>
      `;
    } else if (tab === 'tips') {
      bodyHtml = `
        <section class="guide-section">
          <div class="guide-sec-head">
            <h2>⚡ 必须会的 8 个超实用操作技巧（把网站用出“私人医学 App”的手感）</h2>
            <p>这些隐藏技巧能帮你大幅提升阅读舒适度、省时省力，建议花 1 分钟扫一遍：</p>
          </div>

          <div class="p-grid-2">
            ${PRO_TIPS.map((tp, idx) => {
              const pThemes = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];
              return `
                <article class="p-card p-theme-${pThemes[idx % pThemes.length]}">
                  <div class="p-card-head">
                    <div class="p-card-title-row"><span class="p-card-icon">${tp.icon}</span><strong>${escHtml(tp.title)}</strong></div>
                    <span class="p-card-badge">${tp.num}</span>
                  </div>
                  <div class="p-card-body">
                    <ul class="p-bullets"><li>${fmtRich(tp.desc)}</li></ul>
                    ${tp.actionText ? `<div class="p-card-footer"><button class="btn-outline" ${tp.actionAttr}>${escHtml(tp.actionText)} →</button></div>` : ''}
                  </div>
                </article>
              `;
            }).join('')}
          </div>

          <div class="guide-treasure-box">
            <h3>🎁 站内 4 个隐藏互动宝藏（很多人不知道，点开就能玩！）</h3>
            <div class="guide-treasure-grid">
              <button class="guide-treasure-btn" data-go-tool="firstaid">
                <strong>❤️ CPR 110次/分 声光节拍器</strong>
                <span>危急抢救跟着“嘀嘀”声按压不乱节奏</span>
              </button>
              <button class="guide-treasure-btn" data-go-classics="external">
                <strong>🎵 五音古琴泛音 & 4-7-8 助眠光环</strong>
                <span>离线合成角徵宫商羽泛音配呼吸放松</span>
              </button>
              <button class="guide-treasure-btn" data-go-tool="tongue">
                <strong>👅 四维仿真舌诊模拟器</strong>
                <span>勾选舌色/齿痕/苔色苔质实时推导证型</span>
              </button>
              <button class="guide-treasure-btn" data-go-classics="study">
                <strong>📄 医生版复诊摘要一页纸</strong>
                <span>把家人血压/用药冲突一键排版打印带给医生</span>
              </button>
            </div>
          </div>
        </section>
      `;
    } else {
      bodyHtml = `
        <section class="guide-section">
          <div class="guide-sec-head">
            <h2>❓ 新手最高频疑问解答（FAQ）与理性就医红线</h2>
            <p>点击任意问题展开详细解答：</p>
          </div>

          <div class="cw-qa-list" style="margin-bottom:20px;">
            ${FAQ_LIST.map((item, idx) => `
              <details class="cw-qa-item" ${idx < 2 ? 'open' : ''}>
                <summary>Q${idx + 1}：${escHtml(item.q)}</summary>
                <div class="cw-qa-ans">${fmtRich(item.a)}</div>
              </details>
            `).join('')}
          </div>

          <div class="redflag-box">
            <h3>🚨 理性阅读与医疗安全底线须知（必读）</h3>
            <ul class="redflag-list">
              <li><strong>学术学习与科普定位</strong>：本站内容用于系统医学学习、科普答疑与就诊前知识准备，<strong>绝不能替代执业医师面对面问诊、体格检查与正规医院检验</strong>。</li>
              <li><strong>急危重症先打 120</strong>：凡突发剧烈胸痛/压榨感、单侧肢体无力/口角歪斜/言语不清、呼吸困难、意识丧失、大出血、剧烈腹痛或高热抽搐，请<strong>第一时间拨打 120 或直奔三甲急诊</strong>，切勿在家按压或自行服药延误黄金抢救窗。</li>
              <li><strong>处方药与有毒中药严遵医嘱</strong>：西医降压/降糖/抗凝/激素类药物切忌擅自停药换药；中医经方与含附子、川乌、细辛、半夏、麻黄、大黄、水蛭等药味必须经执业中医师辨证处方与规范炮制煎煮。</li>
            </ul>
          </div>
        </section>
      `;
    }

    return `
      <header class="p-page-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <h1>网站阅读与使用指南（30 秒上手）</h1>
            <p class="p-page-sub">全站 ${S.totalCourses || 64} 门学科（${S.wanChars || '285.6'} 万字）· ${S.totalAcupoints || 435} 穴 · 41 实拍舌象 · 十余款日常实用工具</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-outline" data-open-search="1">🔍 Ctrl+K 秒搜</button>
            <button class="btn-outline" data-go-view="home">🏛️ 返回首页</button>
          </div>
        </div>
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 核心结论：</div>
          <ul class="p-conclusion-list">
            <li>不知道看哪里时，直接点右上角 <strong>🔍 检索</strong> 搜任意病名、症状、穴位、中成药或化验指标即可直达</li>
            <li>全站正文已自动转为 <strong>「马卡龙短句要点卡」</strong>，想看完整学术原文随时点卡片下方展开，一字未删</li>
            <li>点击右上角 <strong>⚙️</strong> 可开启护眼暗黑、三档大字、缓存全站离线包或干净打印 PDF</li>
          </ul>
        </div>
      </header>

      <div class="subblock-nav-bar guide-tabs-bar" role="tablist">
        <button class="chip ${tab === 'map' ? 'active' : ''}" data-guide-tab="map">🗺️ 第一站：30秒看懂7大频道</button>
        <button class="chip ${tab === 'routes' ? 'active' : ''}" data-guide-tab="routes">🎯 第二站：4类人专属阅读路线</button>
        <button class="chip ${tab === 'tips' ? 'active' : ''}" data-guide-tab="tips">⚡ 第三站：8个必会高效技巧</button>
        <button class="chip ${tab === 'faq' ? 'active' : ''}" data-guide-tab="faq">❓ 第四站：常见疑问 & 安全红线</button>
      </div>

      ${bodyHtml}
    `;
  }

  window.GUIDE_ENGINE = {
    renderGuideView
  };
})();
