// 岐黄 · 协和 医学全科图文典藏 — 52 门顶尖高校双核教材与经典殿堂 × 逐科深挖攻坚 × 交互临床工具引擎
(function () {
  const DATA = window.MED_DATA || {};
  const STORAGE_KEY = 'qihuang_xiehe_med_progress_v3';

  // 合并全部六阶段深度教材卷（西医 26 门 + 中医 26 门 = 52 门全科与经典专馆）
  const mergedWest = [
    ...(DATA.westStage1 || []),
    ...(DATA.westStage2 || []),
    ...(DATA.westStage3 || []),
    ...(DATA.westStage4 || []),
    ...(DATA.westStage5A || []),
    ...(DATA.westStage5B || []),
    ...(DATA.westStage6A || []),
    ...(DATA.westStage6B || [])
  ];
  const mergedTcm = [
    ...(DATA.tcmStage1 || []),
    ...(DATA.tcmStage2 || []),
    ...(DATA.tcmStage3 || []),
    ...(DATA.tcmStage4 || []),
    ...(DATA.tcmStage5A || []),
    ...(DATA.tcmStage5B || []),
    ...(DATA.tcmStage6Renji || []),
    ...(DATA.tcmStage6Acu || []),
    ...(DATA.tcmStage6Shanghan || []),
    ...(DATA.tcmStage6Neijing || []),
    ...(DATA.tcmStage6Jingui || []),
    ...(DATA.tcmStage6Bencao || []),
    ...(DATA.tcmStage6Schools || []),
    ...(DATA.tcmStage6Diag || [])
  ];

  // 字段归一化 + 无损合并多卷扩展大词典（160 味中药 / 90 首名方 / 138 经络与董氏奇穴）
  function normalizeHerb(h) {
    return {
      name: h.name || '',
      category: h.category || '临床要药',
      nature: h.nature || '',
      meridian: h.meridian || '',
      effects: h.effects || h.effect || '',
      indications: h.indications || h.usage || '',
      caution: h.caution || '请在执业中医师辨证指导下使用。'
    };
  }
  function normalizeFormula(f) {
    const roles = Array.isArray(f.roles) && f.roles.length ? f.roles : [
      ...(f.composition ? [{ role: '组成', herbs: f.composition, desc: '' }] : []),
      ...(f.logic ? [{ role: '配伍', herbs: '组方精义', desc: f.logic }] : [])
    ];
    return {
      name: f.name || '',
      source: f.source || '经典名方',
      category: f.category || '经方名方',
      song: f.song || f.composition || '',
      roles,
      indications: f.indications || f.indication || '',
      note: f.note || f.caution || ''
    };
  }
  function normalizeAcupoint(a) {
    return {
      name: a.name || '',
      meridian: a.meridian || '奇穴',
      special: a.special || (a.meridian === '董氏奇穴' ? '董氏特效奇穴' : '临床高频要穴'),
      location: a.location || '',
      indications: a.indications || a.function || '',
      note: a.note || a.method || ''
    };
  }

  if (DATA.tools) {
    const extras = [DATA.toolsExtra, DATA.toolsExtra2].filter(Boolean);
    const normMap = { herbs: normalizeHerb, formulas: normalizeFormula, acupoints: normalizeAcupoint };
    ['herbs', 'formulas', 'acupoints'].forEach((k) => {
      if (!Array.isArray(DATA.tools[k])) DATA.tools[k] = [];
      const seen = new Set(DATA.tools[k].map((item) => item.name));
      extras.forEach((ext) => {
        if (Array.isArray(ext[k])) {
          ext[k].forEach((raw) => {
            if (raw && raw.name && !seen.has(raw.name)) {
              seen.add(raw.name);
              DATA.tools[k].push(normMap[k](raw));
            }
          });
        }
      });
    });
  }

  const WEST_COURSES = mergedWest.length >= 14 ? mergedWest : (DATA.westernCourses || []);
  const TCM_COURSES = mergedTcm.length >= 12 ? mergedTcm : (DATA.tcmCourses || []);
  const DEEP_DIVES = DATA.deepDives || {};
  DATA.westernCourses = WEST_COURSES;
  DATA.tcmCourses = TCM_COURSES;

  // 应用状态
  const state = {
    view: 'home', // 'home' | 'western' | 'tcm' | 'tools' | 'ima'
    activeWestId: WEST_COURSES[0]?.id || 'west-anatomy',
    activeTcmId: TCM_COURSES[0]?.id || 'tcm-basic',
    courseTab: 'textbook', // 'textbook' | 'deepdive'
    imaFilterSystem: 'all',
    imaKeyword: '',
    activeToolTab: 'crossref',
    herbCategory: '全部',
    herbKeyword: '',
    formulaKeyword: '',
    acupointMeridian: '全部',
    acupointKeyword: '',
    labKeyword: '',
    orthoKeyword: '',
    searchScope: 'all',
    mobileSidebarOpen: false,
    quizAnswers: {}, // { `${courseId}::${qIdx}`: optIdx }
    selectedSymptoms: ['chill', 'sweat_no', 'neck_stiff'],
    calc: {
      abgPh: 7.28, abgPaco2: 28, abgHco3: 13, abgNa: 140, abgCl: 102, abgAlb: 40,
      egfrSex: 'male', egfrAge: 52, egfrScr: 115,
      chaFlags: { chf: false, htn: true, age75: false, dm: true, stroke: false, vasc: false, age65: false, female: false },
      bmiH: 172, bmiW: 74, sbp: 136, dbp: 84, caVal: 2.05, caAlb: 30
    },
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { mastered: {}, bookmarks: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) {}
  }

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

  function calcStats() {
    const all = [...WEST_COURSES, ...TCM_COURSES];
    let chapters = 0;
    let tables = 0;
    let cases = 0;
    let classics = 0;
    let deepTopics = 0;
    let quizzes = 0;
    all.forEach((c) => {
      (c.sections || []).forEach((s) => {
        chapters++;
        if (s.table) tables++;
        if (s.extraTables) tables += s.extraTables.length;
        if (s.caseStudy) cases++;
        if (Array.isArray(s.caseStudies)) cases += s.caseStudies.length;
        if (Array.isArray(s.classics)) classics += s.classics.length;
      });
      const dd = DEEP_DIVES[c.id];
      if (dd) {
        deepTopics += (dd.coreTopics || []).length;
        quizzes += (dd.quizzes || []).length;
        if (dd.diffMatrix) tables++;
      }
    });
    const str = JSON.stringify(all) + JSON.stringify(DEEP_DIVES) + JSON.stringify(DATA.tools || {});
    const matches = str.match(/[\u4e00-\u9fff]/g);
    const totalHan = matches ? matches.length : 0;
    return {
      westCount: WEST_COURSES.length,
      tcmCount: TCM_COURSES.length,
      totalCourses: all.length,
      chapters,
      tables,
      cases,
      classics,
      deepTopics,
      quizzes,
      wanChars: (totalHan / 10000).toFixed(1),
      totalSvg: Object.keys(DATA.svgDiagrams || {}).length,
      totalDict: (DATA.tools.herbs.length + DATA.tools.formulas.length + DATA.tools.acupoints.length + DATA.tools.crossReference.length + DATA.tools.labValues.length + DATA.tools.orthoTests.length)
    };
  }

  const SITE_STATS = calcStats();

  function setTheme(view) {
    document.body.classList.remove('theme-home', 'theme-western', 'theme-tcm');
    if (view === 'western') document.body.classList.add('theme-western');
    else if (view === 'tcm') document.body.classList.add('theme-tcm');
    else document.body.classList.add('theme-home');
  }

  function updateNavHighlight() {
    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });
  }

  function scrollToElementById(elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 86);
    window.scrollTo(0, top);
    document.documentElement.scrollTop = top;
    document.body.scrollTop = top;
  }

  function navigate(view, options = {}) {
    state.view = view;
    if (view === 'western' && options.courseId) state.activeWestId = options.courseId;
    if (view === 'tcm' && options.courseId) state.activeTcmId = options.courseId;
    if (options.courseTab) state.courseTab = options.courseTab;
    else if (options.courseId) state.courseTab = 'textbook';
    if (view === 'tools' && options.toolTab) state.activeToolTab = options.toolTab;
    if (view === 'ima' && options.filter) state.imaFilterSystem = options.filter;
    state.mobileSidebarOpen = false;
    setTheme(view);
    updateNavHighlight();
    render();
    if (options.anchorId) {
      scrollToElementById(options.anchorId);
      setTimeout(() => scrollToElementById(options.anchorId), 120);
      setTimeout(() => scrollToElementById(options.anchorId), 360);
    } else {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }

  // ===================== 1. 门户总览视图 =====================
  function renderHome() {
    const S = SITE_STATS;
    const featuredAtlases = [
      { src: 'assets/images/west-anatomy-musculoskeletal.jpg', title: '系统解剖·全身深浅肌群图谱', sys: 'western', tag: '西医 · 解剖', courseId: 'west-anatomy' },
      { src: 'assets/images/west-cardio-heart.jpg', title: '心脏四腔与冠脉体肺循环图', sys: 'western', tag: '西医 · 循环', courseId: 'west-internal' },
      { src: 'assets/images/west-respiratory-alveoli.jpg', title: '支气管树与肺泡气体交换图', sys: 'western', tag: '西医 · 呼吸', courseId: 'west-internal' },
      { src: 'assets/images/west-digestive-gi.jpg', title: '消化系统胃肠肝胆胰全览图', sys: 'western', tag: '西医 · 消化', courseId: 'west-internal' },
      { src: 'assets/images/west-renal-nephron.jpg', title: '肾脏剖面与肾单位滤过图谱', sys: 'western', tag: '西医 · 泌尿', courseId: 'west-internal' },
      { src: 'assets/images/west-endocrine-axes.jpg', title: '内分泌全身腺体与激素轴图', sys: 'western', tag: '西医 · 内分泌', courseId: 'west-internal' },
      { src: 'assets/images/west-neuro-brain.jpg', title: '大脑功能分区与脑干定位图', sys: 'western', tag: '西医 · 神经', courseId: 'west-neuro-em' },
      { src: 'assets/images/west-rehab-spine-fascia.jpg', title: '脊柱曲度·椎间盘与筋膜链图', sys: 'western', tag: '西医 · 康复', courseId: 'west-rehab' },
      { src: 'assets/images/west-immune-cell.jpg', title: '固有与适应性免疫微视图谱', sys: 'western', tag: '西医 · 免疫', courseId: 'west-immune' },
      { src: 'assets/images/west-eye-ent.jpg', title: '眼球矢状与内耳前庭解剖图', sys: 'western', tag: '西医 · 眼耳', courseId: 'west-ophthalmology' },
      { src: 'assets/images/west-skin-layers.jpg', title: '皮肤表皮真皮与附属器微视', sys: 'western', tag: '西医 · 皮肤', courseId: 'west-dermatology' },
      { src: 'assets/images/west-dental-anatomy.jpg', title: '牙齿牙髓与牙周解剖剖面图', sys: 'western', tag: '西医 · 口腔', courseId: 'west-stomatology' },
      { src: 'assets/images/west-ecg-conduction.jpg', title: '心脏电传导与12导联心电图', sys: 'western', tag: '西医 · 心电', courseId: 'west-ecg-imaging' },
      { src: 'assets/images/west-chest-ct-lung.jpg', title: '肺段支气管树与胸CT纵隔图', sys: 'western', tag: '西医 · 读片', courseId: 'west-ecg-imaging' },
      { src: 'assets/images/west-icu-monitoring.jpg', title: 'ICU呼吸机与循环血流监测图', sys: 'western', tag: '西医 · 重症', courseId: 'west-icu-abg' },
      { src: 'assets/images/west-thyroid-breast-screen.jpg', title: '甲状腺与乳腺结节影像分级图', sys: 'western', tag: '西医 · 体检', courseId: 'west-ebm-preventive' },
      { src: 'assets/images/tcm-zangxiang-wuxing.jpg', title: '中医藏象学说与五行谐振图', sys: 'tcm', tag: '中医 · 藏象', courseId: 'tcm-basic' },
      { src: 'assets/images/tcm-tongue-atlas.jpg', title: '中医舌诊九宫格经典图谱', sys: 'tcm', tag: '中医 · 舌诊', courseId: 'tcm-diag' },
      { src: 'assets/images/tcm-herbs-formula.jpg', title: '道地本草博物与炮制图鉴', sys: 'tcm', tag: '中医 · 本草', courseId: 'tcm-herb' },
      { src: 'assets/images/tcm-four-classics-scroll.jpg', title: '中医四大经典医道传承长卷', sys: 'tcm', tag: '中医 · 经典', courseId: 'tcm-neijing' },
      { src: 'assets/images/tcm-meridians-acupoints.jpg', title: '十四正经循行与要穴定位图', sys: 'tcm', tag: '中医 · 经络', courseId: 'tcm-acupuncture' },
      { src: 'assets/images/tcm-cupping-moxa.jpg', title: '中医艾灸拔罐刮痧外治图谱', sys: 'tcm', tag: '中医 · 外治', courseId: 'tcm-acupuncture' },
      { src: 'assets/images/tcm-tuina-pediatric.jpg', title: '成人理筋捏脊与小儿推拿图', sys: 'tcm', tag: '中医 · 推拿', courseId: 'tcm-tuina-yangsheng' },
      { src: 'assets/images/tcm-five-wheels-eye.jpg', title: '中医眼科五轮学说工笔图谱', sys: 'tcm', tag: '中医 · 五轮', courseId: 'tcm-ent-eye' },
      { src: 'assets/images/tcm-ni-renji-system.jpg', title: '倪海厦《人纪》五书气化长卷', sys: 'tcm', tag: '中医 · 人纪', courseId: 'tcm-renji-mastery' },
      { src: 'assets/images/tcm-eight-extra-meridians.jpg', title: '奇经八脉与经络汇通工笔图', sys: 'tcm', tag: '中医 · 奇经', courseId: 'tcm-acupuncture-deep' },
      { src: 'assets/images/tcm-shanghan-lineage.jpg', title: '伤寒六经与经方群配伍长卷', sys: 'tcm', tag: '中医 · 伤寒', courseId: 'tcm-shanghan-deep' },
      { src: 'assets/images/tcm-neijing-cosmos.jpg', title: '黄帝内经天人相应圆运动图', sys: 'tcm', tag: '中医 · 内经', courseId: 'tcm-neijing-deep' },
      { src: 'assets/images/tcm-jingui-scroll.jpg', title: '金匮要略25篇杂病经方长卷', sys: 'tcm', tag: '中医 · 金匮', courseId: 'tcm-jingui-deep' },
      { src: 'assets/images/tcm-shennong-herbs.jpg', title: '神农本草经三品与炮制长卷', sys: 'tcm', tag: '中医 · 本经', courseId: 'tcm-bencao-deep' },
      { src: 'assets/images/tcm-wenbing-huoshen.jpg', title: '温病清凉养阴与火神扶阳双壁', sys: 'tcm', tag: '中医 · 流派', courseId: 'tcm-wenbing-huoshen' },
      { src: 'assets/images/tcm-abdominal-pulse.jpg', title: '三部脉诊与经方八大腹诊图', sys: 'tcm', tag: '中医 · 四诊', courseId: 'tcm-pulse-tongue-diag' }
    ];

    return `
      <section class="home-hero">
        <div class="hero-content">
          <div class="hero-badge">协和 / 北医临床全科（${S.westCount}科） × 北中医与经典人纪全传（${S.tcmCount}科） · 百万字级交互图文全书</div>
          <h1>中西医分治共生 · ${S.totalCourses} 科教材精讲与临床实战殿堂</h1>
          <p>
            西医涵盖八年制全科与<strong>心电影像读片、ICU血气呼吸机、抗菌谱用药、体检RADS急救</strong>；中医纵深打通<strong>倪海厦《人纪》、针灸董氏奇穴、《伤寒论》113方、《金匮要略》25篇、《黄帝内经》全本、《神农本草经》40药对、温病火神与28脉舌腹诊</strong>；每科双模式精读自测，内置临床计算器与中医辨证选方引擎！
          </p>
          <div class="hero-stats">
            <div class="stat-box">
              <div class="stat-num">${S.totalCourses} 门 · ${S.chapters} 章</div>
              <div class="stat-label">全学科覆盖（西医 ${S.westCount} 门 + 中医 ${S.tcmCount} 门）</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">${featuredAtlases.length} + ${S.totalSvg} 幅</div>
              <div class="stat-label">高清医学/本草彩图 + 精准中文矢量原理图</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">${S.deepTopics} 专题 · ${S.quizzes} 题</div>
              <div class="stat-label">${S.totalCourses}科逐科深挖难点攻坚 + 交互判分自测题库</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">${S.wanChars} 万字</div>
              <div class="stat-label">纯汉字教材正文、${S.tables}详表、${S.classics}经典与${S.cases}医案</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 双殿堂独立主入口 -->
      <section class="dual-portals">
        <div class="portal-card portal-west">
          <div>
            <div class="portal-kicker">MODERN MEDICINE · 协和 / 北医全科与高阶实战 ${S.westCount} 门</div>
            <h2>现代医学全书（西医殿堂）</h2>
            <p class="portal-desc">
              六大阶段全覆盖：基础医学 → 桥梁学科 → 临床大科 → 康复营养 → 临床专科 → <strong>心电/CT影像读片、ICU血气呼吸机、抗菌谱与处方用药、体检RADS分级与家庭急救</strong>！
            </p>
            <div class="portal-stages">
              <div class="mini-stage"><strong>基础 & 桥梁 (8门)</strong><span>解剖·组胚·生理·生化·免疫·病理·药理·诊断</span></div>
              <div class="mini-stage"><strong>临床 & 康养 (6门)</strong><span>大内科·外骨科·妇儿·神经重症·筋膜康复·营养</span></div>
              <div class="mini-stage"><strong>临床专科 (8门)</strong><span>眼科·耳鼻喉·口腔·皮肤·精神·感染·肿瘤·麻醉影像</span></div>
              <div class="mini-stage"><strong>高阶实战专馆 (4门)</strong><span>心电读片·ICU血气呼吸机·临床用药·体检RADS急救</span></div>
            </div>
            <div class="portal-preview-strip">
              <img src="assets/images/west-anatomy-musculoskeletal.jpg" alt="西医解剖图谱" data-lightbox-img="assets/images/west-anatomy-musculoskeletal.jpg" data-lightbox-title="人体运动系统深浅肌群解剖图谱" />
              <img src="assets/images/west-ecg-conduction.jpg" alt="心电传导图谱" data-lightbox-img="assets/images/west-ecg-conduction.jpg" data-lightbox-title="心脏电传导系统与12导联空间解剖图谱" />
              <img src="assets/images/west-chest-ct-lung.jpg" alt="胸部CT与肺段解剖图" data-lightbox-img="assets/images/west-chest-ct-lung.jpg" data-lightbox-title="肺段支气管树与胸部高清 CT 纵隔解剖彩图" />
            </div>
          </div>
          <button class="btn-primary btn-west" data-go-view="western">进入现代医学全书（${S.westCount}门精读 + 逐科深挖） →</button>
        </div>

        <div class="portal-card portal-tcm">
          <div>
            <div class="portal-kicker">TRADITIONAL CHINESE MEDICINE · 北中医 + 八大经典大家专馆 ${S.tcmCount} 门</div>
            <h2>传统医学全书（中医殿堂）</h2>
            <p class="portal-desc">
              六大阶段纵深打通：四大基石 → 四大经典 → 全科临床 → 针推外治 → 五官皮肛男科流派 → <strong>倪海厦人纪、针灸董氏奇穴、伤寒113方、金匮25篇、内经全本、本经40药对、温病火神、28脉舌腹诊</strong>！
            </p>
            <div class="portal-stages">
              <div class="mini-stage"><strong>基石 & 经典 (8门)</strong><span>中基·舌脉·本草·方剂·内经伤寒金匮温病</span></div>
              <div class="mini-stage"><strong>临床 & 针推 (4门)</strong><span>中医内科24病·外妇儿骨伤·十四经·推拿</span></div>
              <div class="mini-stage"><strong>专科与炮制 (6门)</strong><span>五官·皮肛·男科·各家流派·炮制·疑难医案</span></div>
              <div class="mini-stage"><strong>八大殿堂专馆 (8门)</strong><span>人纪·奇穴·伤寒·金匮·内经·本经·火神·腹诊</span></div>
            </div>
            <div class="portal-preview-strip">
              <img src="assets/images/tcm-ni-renji-system.jpg" alt="倪海厦人纪长卷" data-lightbox-img="assets/images/tcm-ni-renji-system.jpg" data-lightbox-title="倪海厦《人纪》五书气化传承长卷" />
              <img src="assets/images/tcm-jingui-scroll.jpg" alt="金匮要略杂病长卷" data-lightbox-img="assets/images/tcm-jingui-scroll.jpg" data-lightbox-title="《金匮要略》脏腑经络杂病论治全谱长卷" />
              <img src="assets/images/tcm-abdominal-pulse.jpg" alt="脉诊腹诊工笔图" data-lightbox-img="assets/images/tcm-abdominal-pulse.jpg" data-lightbox-title="中医寸关尺三部脉诊与经方八大腹诊工笔图" />
            </div>
          </div>
          <button class="btn-primary btn-tcm" data-go-view="tcm">进入传统医学全书（${S.tcmCount}门精读 + 逐科深挖） →</button>
        </div>
      </section>

      <!-- 全站高清医学教学图谱长廊 -->
      <section class="section-block">
        <div class="section-header-row">
          <div>
            <h3>全站 ${featuredAtlases.length} 幅高清医学与本草教学图谱长廊（点击直达对应图文精讲）</h3>
            <p>配合站内 ${S.totalSvg} 幅精准中文矢量机制图，全屏灯箱可放大细看每一个解剖与辨证细节</p>
          </div>
          <button class="btn-outline" data-go-view="tools">进入全科中药/方剂/穴位/检验大词典（${S.totalDict}词条） →</button>
        </div>
        <div class="atlas-gallery">
          ${featuredAtlases.map(item => `
            <div class="atlas-thumb" data-jump-system="${item.sys}" data-jump-course="${item.courseId}">
              <img src="${item.src}" alt="${escHtml(item.title)}" loading="lazy" onerror="this.closest('.atlas-thumb').style.display='none'" />
              <div class="atlas-thumb-meta">
                <span class="tag ${item.sys === 'western' ? 'tag-west' : 'tag-tcm'}">${item.tag}</span>
                <div class="atlas-thumb-title">${escHtml(item.title)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 六大高频速查大词典入口 -->
      <section class="section-block">
        <div class="section-header-row">
          <div>
            <h3>全科医学大词典与临床速查库（共 ${S.totalDict} 词条）</h3>
            <p>常用中药、经方名方、经络要穴、中西医对照、检验危急值与肌骨特殊试验均已完整写入站内</p>
          </div>
        </div>
        <div class="cards-grid-3">
          <div class="info-card">
            <h4>🧮 西医临床公式与血气计算器 <span class="badge">实时交互</span></h4>
            <p style="font-size:13.5px;color:var(--text-muted);margin:6px 0 12px;">输入数值秒算动脉血气 ABG 酸碱失衡与 AG 间隙、CKD-EPI 肾功能 eGFR、房颤 CHA₂DS₂-VASc 抗凝评分、BMI/潮气量/MAP/校正血钙。</p>
            <button class="btn-outline" data-go-tool="calc">打开临床计算器 →</button>
          </div>
          <div class="info-card">
            <h4>🧭 中医辨证速筛与选方选穴向导 <span class="badge">智能匹配</span></h4>
            <p style="font-size:13.5px;color:var(--text-muted);margin:6px 0 12px;">自由勾选 24 项四诊症状或一键选 8 大高频主诉，实时匹配核心证候、仲景经方/名方与正经/董氏奇穴配穴方案。</p>
            <button class="btn-outline" data-go-tool="tcmguide">打开辨证向导 →</button>
          </div>
          <div class="info-card">
            <h4>🌿 本草 · 经方 · 腧穴 · 检验大词典 <span class="badge">${S.totalDict}词条</span></h4>
            <p style="font-size:13.5px;color:var(--text-muted);margin:6px 0 12px;">覆盖 ${DATA.tools.herbs.length} 味中药、${DATA.tools.formulas.length} 首经方名方、${DATA.tools.acupoints.length} 大经络与董氏奇穴、子午流注实时时钟、危急值与肌骨试验。</p>
            <button class="btn-outline" data-go-tool="herbs">浏览全科词典 →</button>
          </div>
        </div>
      </section>
    `;
  }

  // ===================== 2. 西医 / 中医双体系教材精读 + 逐科深挖视图 =====================
  function renderDeepDivePanel(course) {
    const dd = DEEP_DIVES[course.id];
    if (!dd) {
      return `<div class="deepdive-banner"><h2>🔬 本科深挖模块加载中</h2><p>请刷新页面或切换其他学科查阅。</p></div>`;
    }
    return `
      <div class="deepdive-banner">
        <h2>🔬 ${escHtml(course.title)} · 深度攻坚与临床思维精研</h2>
        <p style="margin:0;font-size:14.5px;color:var(--text-muted);">${fmtRich(dd.overview)}</p>
      </div>

      <section class="content-section">
        <h2>一、本科核心难点深度剖析与防坑实战（${(dd.coreTopics || []).length} 大硬核专题）</h2>
        <div class="deepdive-grid">
          ${(dd.coreTopics || []).map((tp, idx) => `
            <div class="deep-topic-card">
              <h3>专题 ${idx + 1}：${escHtml(tp.title)}</h3>
              <div class="deep-topic-row"><strong>【底层机制深拆】</strong>${fmtRich(tp.mechanism)}</div>
              <div class="deep-topic-row" style="color:#9a3412;"><strong>【临床高频误区】</strong>${fmtRich(tp.pitfalls)}</div>
              <div class="deep-topic-row" style="color:#14532d;background:var(--surface-soft);padding:8px 12px;border-radius:8px;margin-top:6px;">
                <strong>【一线实战抓手】</strong>${fmtRich(tp.clinicalTip)}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      ${dd.diffMatrix ? `
        <section class="content-section">
          <h2>二、高阶鉴别诊断与决策矩阵：${escHtml(dd.diffMatrix.title || '')}</h2>
          <div class="table-scroll">
            <table class="med-table">
              <thead>
                <tr>${(dd.diffMatrix.headers || []).map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${(dd.diffMatrix.rows || []).map((row) => `
                  <tr>${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ''}

      ${dd.redFlags && dd.redFlags.length ? `
        <div class="redflag-box">
          <h3>🚨 本科临床生死红线与高危误治预警</h3>
          <ul class="redflag-list">
            ${dd.redFlags.map((rf) => `<li>${fmtRich(rf)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${dd.quizzes && dd.quizzes.length ? `
        <section class="content-section">
          <h2>三、本科精选临床思维自测题（点选立即判分与展开详尽解析）</h2>
          <div class="quiz-stack">
            ${dd.quizzes.map((qz, qIdx) => {
              const qKey = `${course.id}::${qIdx}`;
              const chosen = state.quizAnswers[qKey];
              const answered = chosen !== undefined;
              return `
                <div class="quiz-card">
                  <div class="quiz-q">第 ${qIdx + 1} 题：${fmtRich(qz.q)}</div>
                  <div class="quiz-options">
                    ${(qz.options || []).map((opt, oIdx) => {
                      let cls = '';
                      if (answered) {
                        if (oIdx === qz.answer) cls = 'opt-correct';
                        else if (oIdx === chosen) cls = 'opt-wrong';
                      }
                      return `<button class="quiz-opt-btn ${cls}" data-quiz-key="${qKey}" data-quiz-opt="${oIdx}">${fmtRich(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${answered ? `
                    <div class="quiz-explain">
                      <strong>${chosen === qz.answer ? '✅ 回答正确！' : `❌ 正确答案是第 ${['A', 'B', 'C', 'D'][qz.answer] || ''} 项。`}</strong>
                      <div style="margin-top:4px;">${fmtRich(qz.explanation)}</div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  function renderCurriculum(system) {
    const isWest = system === 'western';
    const stages = isWest ? DATA.westernStages : DATA.tcmStages;
    const courses = isWest ? WEST_COURSES : TCM_COURSES;
    const activeId = isWest ? state.activeWestId : state.activeTcmId;
    const courseIdx = Math.max(0, courses.findIndex((c) => c.id === activeId));
    const course = courses[courseIdx];

    const masteredCount = courses.filter((c) => state.progress.mastered[c.id]).length;
    const pct = Math.round((masteredCount / courses.length) * 100);
    const isMastered = !!state.progress.mastered[course.id];
    const isBookmarked = !!state.progress.bookmarks[course.id];
    const hasDeepDive = !!DEEP_DIVES[course.id];

    const prevCourse = courseIdx > 0 ? courses[courseIdx - 1] : null;
    const nextCourse = courseIdx < courses.length - 1 ? courses[courseIdx + 1] : null;
    const sections = course.sections || [];

    return `
      <div class="curriculum-shell">
        <!-- 左侧顶尖高校课程大纲树 -->
        <aside class="sidebar ${state.mobileSidebarOpen ? 'mobile-open' : ''}">
          <div class="sidebar-head">
            <h2>${isWest ? '现代医学 · 协和/北医体系' : '传统医学 · 北中医体系'}</h2>
            <p>六阶段全覆盖（共 ${courses.length} 门学科）</p>
            <div class="progress-bar-wrap">
              <div class="progress-label">
                <span>学习掌握进度</span>
                <strong>${masteredCount} / ${courses.length} (${pct}%)</strong>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>

          ${stages.map((st) => {
            const items = courses.filter((c) => c.stage === st.id);
            if (!items.length) return '';
            return `
              <div class="stage-group">
                <div class="stage-title">${escHtml(st.name)}（${items.length}）</div>
                ${items.map((c) => {
                  const active = c.id === course.id ? 'active' : '';
                  const mark = state.progress.mastered[c.id] ? '✓' : (state.progress.bookmarks[c.id] ? '★' : '');
                  return `
                    <button class="course-nav-item ${active}" data-select-course="${c.id}" data-system="${system}">
                      <span>${escHtml(c.title)}</span>
                      <span class="nav-status">${mark}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            `;
          }).join('')}
        </aside>

        <!-- 右侧教材级详尽精读 / 逐科深挖双模式区 -->
        <article class="course-article">
          <div class="article-header">
            <div class="article-badges">
              <span class="badge">${isWest ? '现代医学（西医全书）' : '传统医学（中医全书）'}</span>
              <span class="badge">${escHtml(stages.find((s) => s.id === course.stage)?.name || '')}</span>
              <span class="badge">${escHtml(course.hours)}</span>
              <span class="badge">共 ${sections.length} 章精讲</span>
              ${hasDeepDive ? `<span class="badge" style="background:#fef3c7;color:#92400e;border-color:#fcd34d;">🔬 含深挖专题 + 自测题库</span>` : ''}
            </div>
            <div class="article-title-row">
              <div>
                <h1>${escHtml(course.title)}</h1>
                <p class="article-subtitle">${escHtml(course.subtitle)}</p>
              </div>
              <div class="article-actions">
                <button class="btn-outline ${isBookmarked ? 'active-mark' : ''}" data-toggle-bookmark="${course.id}">
                  ${isBookmarked ? '★ 已收藏' : '☆ 收藏重点'}
                </button>
                <button class="btn-outline ${isMastered ? 'active-mark' : ''}" data-toggle-mastered="${course.id}">
                  ${isMastered ? '✓ 已掌握' : '○ 标记已学'}
                </button>
              </div>
            </div>
            <div class="article-textbook"><strong>对标高校权威教材与经典专著：</strong>${escHtml(course.textbook)}</div>
            <div class="article-summary-box">${fmtRich(course.summary)}</div>

            <!-- 📘 教材精讲 vs 🔬 本科深挖攻坚 切换条 -->
            ${hasDeepDive ? `
              <div class="course-mode-tabs">
                <button class="mode-tab-btn ${state.courseTab === 'textbook' ? 'active' : ''}" data-course-tab="textbook">
                  📘 教材精讲与图谱（${sections.length}章）
                </button>
                <button class="mode-tab-btn ${state.courseTab === 'deepdive' ? 'active' : ''}" data-course-tab="deepdive">
                  🔬 本科深挖攻坚 & 临床自测（${(DEEP_DIVES[course.id].coreTopics || []).length}专题 · ${(DEEP_DIVES[course.id].quizzes || []).length}题）
                </button>
              </div>
            ` : ''}

            ${state.courseTab === 'textbook' && sections.length > 1 ? `
              <div class="toc-bar">
                <div class="toc-bar-title">
                  <span>📑 本学科章节导航（点击直达精读章节）</span>
                </div>
                <div class="toc-links">
                  ${sections.map((sec, idx) => `
                    <button class="toc-link" data-scroll-anchor="sec-${course.id}-${idx}">${escHtml(sec.heading)}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          ${state.courseTab === 'deepdive' && hasDeepDive ? renderDeepDivePanel(course) : `
            <!-- 高清教学图谱 & 精准中文矢量图解 -->
            ${(course.visuals || []).map((v) => {
              if (v.type === 'image') {
                return `
                  <figure class="visual-card">
                    <div class="visual-head">
                      <h3>【高清教学图谱】${escHtml(v.title)}</h3>
                      <button class="zoom-btn" data-lightbox-img="${v.src}" data-lightbox-title="${escHtml(v.title)}" data-lightbox-caption="${escHtml(v.caption)}">🔍 放大细看</button>
                    </div>
                    <div class="visual-media" data-lightbox-img="${v.src}" data-lightbox-title="${escHtml(v.title)}" data-lightbox-caption="${escHtml(v.caption)}">
                      <img src="${v.src}" alt="${escHtml(v.title)}" onerror="this.closest('figure').style.display='none'" />
                    </div>
                    <figcaption class="visual-caption">
                      <div>${fmtRich(v.caption)}</div>
                      ${v.hotspots && v.hotspots.length ? `
                        <ul class="hotspot-list">
                          ${v.hotspots.map((h) => `<li>${fmtRich(h)}</li>`).join('')}
                        </ul>
                      ` : ''}
                    </figcaption>
                  </figure>
                `;
              }
              if (v.type === 'svg' && DATA.svgDiagrams[v.diagramId]) {
                const diag = DATA.svgDiagrams[v.diagramId];
                return `
                  <figure class="visual-card">
                    <div class="visual-head">
                      <h3>【高清机制图解】${escHtml(diag.title)}</h3>
                      <button class="zoom-btn" data-lightbox-svg="${v.diagramId}">🔍 全屏缩放</button>
                    </div>
                    <div class="visual-media" data-lightbox-svg="${v.diagramId}">
                      ${diag.svg}
                    </div>
                    <figcaption class="visual-caption">${escHtml(diag.caption)}</figcaption>
                  </figure>
                `;
              }
              return '';
            }).join('')}

            <!-- 深度教材级多章节正文 -->
            ${sections.map((sec, sIdx) => `
              <section class="content-section section-anchor" id="sec-${course.id}-${sIdx}">
                <h2>${escHtml(sec.heading)}</h2>
                ${sec.lead ? `<p class="section-lead">${fmtRich(sec.lead)}</p>` : ''}

                ${sec.paragraphs && sec.paragraphs.length ? `
                  <div class="textbook-prose">
                    ${sec.paragraphs.map((p) => `<p>${fmtRich(p)}</p>`).join('')}
                  </div>
                ` : ''}

                ${sec.classics && sec.classics.length ? `
                  <div class="classics-stack">
                    ${sec.classics.map((cl) => `
                      <div class="classic-card">
                        <div class="classic-source">📜 ${escHtml(cl.source || '经典条文')}</div>
                        <div class="classic-original">${fmtRich(cl.original || cl.quote || '')}</div>
                        ${cl.translation ? `<div class="classic-trans"><strong>【白话精译】</strong>${fmtRich(cl.translation)}</div>` : ''}
                        ${cl.note ? `<div class="classic-trans"><strong>【经义精解】</strong>${fmtRich(cl.note)}</div>` : ''}
                        ${cl.clinical ? `<div class="classic-clinical"><strong>【临证心法】</strong>${fmtRich(cl.clinical)}</div>` : ''}
                      </div>
                    `).join('')}
                  </div>
                ` : ''}

                ${sec.steps && sec.steps.length ? `
                  <ol class="steps-list">
                    ${sec.steps.map((st, i) => `
                      <li><span class="step-num">${i + 1}</span><span>${fmtRich(st)}</span></li>
                    `).join('')}
                  </ol>
                ` : ''}

                ${sec.table ? `
                  ${sec.table.title ? `<div class="extra-table-title">▸ ${escHtml(sec.table.title)}</div>` : ''}
                  <div class="table-scroll">
                    <table class="med-table">
                      <thead>
                        <tr>${sec.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr>
                      </thead>
                      <tbody>
                        ${sec.table.rows.map((row) => `
                          <tr>${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                ` : ''}

                ${sec.extraTables && sec.extraTables.length ? sec.extraTables.map((et) => `
                  ${et.title ? `<div class="extra-table-title">▸ ${escHtml(et.title)}</div>` : ''}
                  <div class="table-scroll">
                    <table class="med-table">
                      <thead>
                        <tr>${et.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr>
                      </thead>
                      <tbody>
                        ${et.rows.map((row) => `
                          <tr>${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                `).join('') : ''}

                ${sec.bullets && sec.bullets.length ? `
                  <ul class="bullet-list">
                    ${sec.bullets.map((b) => `<li>${fmtRich(b)}</li>`).join('')}
                  </ul>
                ` : ''}

                ${(() => {
                  const cases = [
                    ...(sec.caseStudy ? [sec.caseStudy] : []),
                    ...(Array.isArray(sec.caseStudies) ? sec.caseStudies : [])
                  ];
                  return cases.map((cs) => `
                    <div class="case-card">
                      <div class="case-card-title">🩺 典型临床病例 / 经方医案剖析：${escHtml(cs.title || '')}</div>
                      <div class="case-grid">
                        ${cs.patient ? `<div class="case-row"><strong>【患者主诉与病史】</strong>${fmtRich(cs.patient)}</div>` : ''}
                        ${cs.scenario ? `<div class="case-row"><strong>【临床情境与检查】</strong>${fmtRich(cs.scenario)}</div>` : ''}
                        ${cs.presentation ? `<div class="case-row"><strong>【病史与四诊/检查】</strong>${fmtRich(cs.presentation)}</div>` : ''}
                        ${cs.exam ? `<div class="case-row"><strong>【体格检查 / 四诊舌脉】</strong>${fmtRich(cs.exam)}</div>` : ''}
                        ${cs.diagnosis ? `<div class="case-row"><strong>【临床诊断与辨证】</strong>${fmtRich(cs.diagnosis)}</div>` : ''}
                        ${cs.analysis ? `<div class="case-row"><strong>【鉴别与病机推理】</strong>${fmtRich(cs.analysis)}</div>` : ''}
                        ${cs.treatment ? `<div class="case-row"><strong>【治法与处方方案】</strong>${fmtRich(cs.treatment)}</div>` : ''}
                        ${cs.management ? `<div class="case-row"><strong>【规范处置与转归】</strong>${fmtRich(cs.management)}</div>` : ''}
                        ${cs.plan ? `<div class="case-row"><strong>【诊疗方案与转归】</strong>${fmtRich(cs.plan)}</div>` : ''}
                        ${cs.outcome ? `<div class="case-row"><strong>【复诊效验与转归】</strong>${fmtRich(cs.outcome)}</div>` : ''}
                        ${cs.takeaway ? `<div class="case-row"><strong>【核心临床启示】</strong>${fmtRich(cs.takeaway)}</div>` : ''}
                      </div>
                    </div>
                  `).join('');
                })()}

                ${sec.pearl ? `
                  <div class="pearl-box"><strong>💡 临床与学习心法提示：</strong>${fmtRich(sec.pearl)}</div>
                ` : ''}
              </section>
            `).join('')}

            ${hasDeepDive ? `
              <div style="margin:26px 0 12px;padding:18px 20px;border-radius:14px;background:var(--accent-soft);border:1.5px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
                <div>
                  <strong style="color:var(--accent);font-size:15.5px;">学完教材正文，立刻进入「🔬 本科深挖攻坚 & 临床自测」？</strong>
                  <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">含难点机制深拆、高阶鉴别矩阵、生死红线预警与交互式案例自测题。</div>
                </div>
                <button class="btn-primary ${isWest ? 'btn-west' : 'btn-tcm'}" data-course-tab="deepdive" style="padding:10px 18px;font-size:13.5px;">进入本科深挖攻坚 →</button>
              </div>
            ` : ''}
          `}

          <!-- 中西医双向互参入口 -->
          ${course.crossRefs && course.crossRefs.length ? `
            <div class="crossref-bar">
              ${course.crossRefs.map((cr) => {
                const tSys = cr.targetSystem || (String(cr.targetCourse || '').startsWith('west-') ? 'western' : 'tcm');
                const tLabel = cr.label || (cr.title ? `${cr.title}${cr.reason ? `：${cr.reason}` : ''}` : cr.targetCourse);
                return `
                  <button class="crossref-btn" data-jump-system="${tSys}" data-jump-course="${cr.targetCourse}">
                    ⇄ ${escHtml(tLabel)}
                  </button>
                `;
              }).join('')}
            </div>
          ` : ''}

          <!-- 上一门 / 下一门课程切换 -->
          <div class="course-pager">
            <div>
              ${prevCourse ? `<button class="btn-outline" data-select-course="${prevCourse.id}" data-system="${system}">← 上一门：${escHtml(prevCourse.title)}</button>` : ''}
            </div>
            <div>
              ${nextCourse ? `<button class="btn-outline" data-select-course="${nextCourse.id}" data-system="${system}">下一门：${escHtml(nextCourse.title)} →</button>` : ''}
            </div>
          </div>
        </article>
      </div>
    `;
  }

  // 实时临床计算器 HTML 计算助手
  function buildCalcResultsHtml() {
    const c = state.calc;
    // 1. ABG 动脉血气 + AG 判读
    const ph = Number(c.abgPh) || 7.4;
    const paco2 = Number(c.abgPaco2) || 40;
    const hco3 = Number(c.abgHco3) || 24;
    const na = Number(c.abgNa) || 140;
    const cl = Number(c.abgCl) || 104;
    const alb = Number(c.abgAlb) || 40;
    const ag = na - (cl + hco3);
    const agCorr = ag + 0.25 * (40 - alb);
    const potHco3 = hco3 + Math.max(0, agCorr - 12);
    const winterMin = (1.5 * hco3 + 6).toFixed(1);
    const winterMax = (1.5 * hco3 + 10).toFixed(1);
    const abgFindings = [];
    let abgLevel = 'level-ok';
    if (ph < 7.35) {
      abgLevel = ph < 7.2 ? 'level-danger' : 'level-warn';
      if (paco2 > 45 && hco3 < 22) abgFindings.push('混合性酸中毒（呼吸性酸中毒 ＋ 代谢性酸中毒）');
      else if (paco2 > 45) abgFindings.push('原发性呼吸性酸中毒');
      else if (hco3 < 22) {
        abgFindings.push('原发性代谢性酸中毒');
        if (paco2 < Number(winterMin)) abgFindings.push('合并呼吸性碱中毒（实际 PaCO₂ 低于 Winter 预期）');
        else if (paco2 > Number(winterMax)) abgFindings.push('合并呼吸性酸中毒（实际 PaCO₂ 高于 Winter 预期）');
        else abgFindings.push('呼吸代偿充分（PaCO₂ 位于 Winter 预期范围）');
      } else abgFindings.push('酸血症，建议核对检验数值一致性');
    } else if (ph > 7.45) {
      abgLevel = ph > 7.55 ? 'level-danger' : 'level-warn';
      if (paco2 < 35 && hco3 > 26) abgFindings.push('混合性碱中毒（呼吸性碱中毒 ＋ 代谢性碱中毒）');
      else if (paco2 < 35) abgFindings.push('原发性呼吸性碱中毒');
      else if (hco3 > 26) abgFindings.push('原发性代谢性碱中毒');
      else abgFindings.push('碱血症，建议核对检验数值');
    } else {
      abgFindings.push('pH 处于 7.35–7.45 正常或完全代偿区间');
    }
    if (agCorr > 16) {
      abgLevel = abgLevel === 'level-danger' ? 'level-danger' : 'level-warn';
      abgFindings.push(`存在高 AG 代谢性酸中毒（校正 AG = ${agCorr.toFixed(1)} mmol/L > 16），需排查乳酸/酮症/尿毒症/中毒`);
      if (potHco3 > 26) abgFindings.push(`潜在 HCO₃⁻ = ${potHco3.toFixed(1)} > 26 → 提示隐藏合并代谢性碱中毒`);
      else if (potHco3 < 22) abgFindings.push(`潜在 HCO₃⁻ = ${potHco3.toFixed(1)} < 22 → 提示同时合并高氯性代谢性酸中毒`);
    }
    const abgHtml = `
      <div class="calc-result-box ${abgLevel}">
        <div><strong>实测 AG：</strong>${ag.toFixed(1)} mmol/L ｜ <strong>白蛋白校正 AG：</strong>${agCorr.toFixed(1)} mmol/L ｜ <strong>潜在 HCO₃⁻：</strong>${potHco3.toFixed(1)} mmol/L</div>
        <div style="margin-top:4px;"><strong>代酸 Winter 预期 PaCO₂：</strong>${winterMin} – ${winterMax} mmHg</div>
        <div style="margin-top:6px;"><strong>自动判读：</strong>${abgFindings.map((x) => `• ${escHtml(x)}`).join('<br/>')}</div>
      </div>
    `;

    // 2. CKD-EPI 2021 无种族 eGFR
    const scrMg = (Number(c.egfrScr) || 88) / 88.4;
    const age = Math.max(18, Number(c.egfrAge) || 40);
    const isFemale = c.egfrSex === 'female';
    const kappa = isFemale ? 0.7 : 0.9;
    const alpha = isFemale ? -0.241 : -0.302;
    const egfr = 142 * Math.pow(Math.min(scrMg / kappa, 1), alpha) * Math.pow(Math.max(scrMg / kappa, 1), -1.2) * Math.pow(0.9938, age) * (isFemale ? 1.012 : 1);
    let ckdStage = 'G1（肾功能正常或升高）', ckdTip = '常规监测尿蛋白与血压即可。', ckdLevel = 'level-ok';
    if (egfr < 15) { ckdStage = 'G5（肾衰竭/终末期）'; ckdTip = '严禁二甲双胍、含造影剂检查及肾毒性药，需肾内科评估肾脏替代治疗。'; ckdLevel = 'level-danger'; }
    else if (egfr < 30) { ckdStage = 'G4（重度下降）'; ckdTip = '禁用二甲双胍、NSAIDs，大部分抗菌药与抗凝药必须严格减量！'; ckdLevel = 'level-danger'; }
    else if (egfr < 45) { ckdStage = 'G3b（中重度下降）'; ckdTip = '二甲双胍减量慎用（eGFR<30禁用），积极护肾（ACEI/ARB、SGLT2i 专科评估）。'; ckdLevel = 'level-warn'; }
    else if (egfr < 60) { ckdStage = 'G3a（轻中度下降）'; ckdTip = '关注抗菌药与 NOAC 抗凝剂量调整，严格控压控糖避免 NSAIDs 伤肾。'; ckdLevel = 'level-warn'; }
    else if (egfr < 90) { ckdStage = 'G2（轻度下降）'; ckdTip = '结合尿白蛋白/肌酐比值（UACR）综合评估，控制三高危险因素。'; ckdLevel = 'level-ok'; }
    const egfrHtml = `
      <div class="calc-result-box ${ckdLevel}">
        <div><strong>估算 eGFR（CKD-EPI 2021）：</strong><span style="font-size:18px;font-weight:900;">${egfr.toFixed(1)}</span> mL/min/1.73m²</div>
        <div style="margin-top:4px;"><strong>KDIGO 分期：</strong>${ckdStage}</div>
        <div style="margin-top:4px;"><strong>临床与用药提示：</strong>${ckdTip}</div>
      </div>
    `;

    // 3. CHA2DS2-VASc 房颤卒中评分
    const f = c.chaFlags;
    const chaScore = (f.chf ? 1 : 0) + (f.htn ? 1 : 0) + (f.age75 ? 2 : 0) + (f.dm ? 1 : 0) + (f.stroke ? 2 : 0) + (f.vasc ? 1 : 0) + (f.age65 ? 1 : 0) + (f.female ? 1 : 0);
    const maleThresh = f.female ? 3 : 2;
    const borderThresh = f.female ? 2 : 1;
    let chaAdvice = '低危：通常无需抗凝治疗（可定期复评）。', chaLevel = 'level-ok';
    if (chaScore >= maleThresh) {
      chaAdvice = '高危（Ⅰ类推荐）：强烈建议规范口服抗凝（优先 NOAC 如利伐沙班/阿哌沙班/达比加群，瓣膜性房颤选华法林），并评估 HAS-BLED 出血风险！';
      chaLevel = 'level-danger';
    } else if (chaScore >= borderThresh) {
      chaAdvice = '中危（Ⅱa类推荐）：应结合个体出血风险与患者意愿考虑口服抗凝治疗。';
      chaLevel = 'level-warn';
    }
    const chaHtml = `
      <div class="calc-result-box ${chaLevel}">
        <div><strong>CHA₂DS₂-VASc 总分：</strong><span style="font-size:18px;font-weight:900;">${chaScore}</span> 分</div>
        <div style="margin-top:4px;"><strong>非瓣膜性房颤抗凝决策参考：</strong>${chaAdvice}</div>
      </div>
    `;

    // 4. BMI / IBW 潮气量 / MAP / 校正血钙
    const hCm = Math.max(100, Number(c.bmiH) || 170);
    const wKg = Math.max(20, Number(c.bmiW) || 65);
    const bmi = wKg / Math.pow(hCm / 100, 2);
    let bmiLabel = '正常体重';
    if (bmi < 18.5) bmiLabel = '偏瘦';
    else if (bmi >= 28) bmiLabel = '肥胖（中国标准≥28）';
    else if (bmi >= 24) bmiLabel = '超重（中国标准24–27.9）';
    const ibwMale = 50 + 0.91 * (hCm - 152.4);
    const tvLow = Math.round(ibwMale * 6);
    const tvHigh = Math.round(ibwMale * 8);
    const sbp = Number(c.sbp) || 120;
    const dbp = Number(c.dbp) || 80;
    const mapVal = (sbp + 2 * dbp) / 3;
    const caCorr = (Number(c.caVal) || 2.2) + 0.02 * (40 - (Number(c.caAlb) || 40));
    const genLevel = (mapVal < 65 || caCorr > 2.75 || caCorr < 2.0) ? 'level-warn' : 'level-ok';
    const genHtml = `
      <div class="calc-result-box ${genLevel}">
        <div><strong>中国标准 BMI：</strong>${bmi.toFixed(1)} kg/m²（${bmiLabel}）｜ <strong>理想体重参考：</strong>${ibwMale.toFixed(1)} kg</div>
        <div style="margin-top:4px;"><strong>呼吸机小潮气量（6–8 mL/kg IBW）：</strong>${tvLow} – ${tvHigh} mL</div>
        <div style="margin-top:4px;"><strong>平均动脉压 MAP：</strong>${mapVal.toFixed(1)} mmHg（${mapVal < 65 ? '⚠ <65 器官灌注不足预警' : '灌注达标 ≥65'}）</div>
        <div style="margin-top:4px;"><strong>白蛋白校正血钙：</strong>${caCorr.toFixed(2)} mmol/L（正常 2.11–2.52 mmol/L）</div>
      </div>
    `;
    return { abgHtml, egfrHtml, chaHtml, genHtml };
  }

  // ===================== 3. 全科词典与临床速查库 =====================
  function renderTools() {
    const t = DATA.tools;
    const tab = state.activeToolTab;
    const nowHour = new Date().getHours();
    let bodyHtml = '';

    if (tab === 'calc') {
      const c = state.calc;
      const res = buildCalcResultsHtml();
      const chaItems = [
        ['chf', 'C 心力衰竭/LVEF≤40% (+1)'],
        ['htn', 'H 高血压 (+1)'],
        ['age75', 'A₂ 年龄 ≥75岁 (+2)'],
        ['dm', 'D 糖尿病 (+1)'],
        ['stroke', 'S₂ 卒中/TIA/血栓史 (+2)'],
        ['vasc', 'V 血管病变/心梗/PAD (+1)'],
        ['age65', 'A 年龄 65–74岁 (+1)'],
        ['female', 'Sc 女性 (+1)']
      ];
      bodyHtml = `
        <div class="calc-grid">
          <div class="calc-card">
            <div class="calc-card-head">
              <h3>① 动脉血气（ABG）与阴离子间隙（AG）判读器</h3>
              <span class="badge">ICU / 急诊</span>
            </div>
            <div class="calc-form-grid">
              <div class="calc-field"><label>动脉 pH（正常 7.35–7.45）</label><input class="calc-input" type="number" step="0.01" data-calc-key="abgPh" value="${c.abgPh}" /></div>
              <div class="calc-field"><label>PaCO₂ (mmHg, 35–45)</label><input class="calc-input" type="number" step="1" data-calc-key="abgPaco2" value="${c.abgPaco2}" /></div>
              <div class="calc-field"><label>HCO₃⁻ (mmol/L, 22–26)</label><input class="calc-input" type="number" step="0.5" data-calc-key="abgHco3" value="${c.abgHco3}" /></div>
              <div class="calc-field"><label>血钠 Na⁺ (mmol/L)</label><input class="calc-input" type="number" step="1" data-calc-key="abgNa" value="${c.abgNa}" /></div>
              <div class="calc-field"><label>血氯 Cl⁻ (mmol/L)</label><input class="calc-input" type="number" step="1" data-calc-key="abgCl" value="${c.abgCl}" /></div>
              <div class="calc-field"><label>血白蛋白 Alb (g/L)</label><input class="calc-input" type="number" step="1" data-calc-key="abgAlb" value="${c.abgAlb}" /></div>
            </div>
            <div id="calcResAbg">${res.abgHtml}</div>
          </div>

          <div class="calc-card">
            <div class="calc-card-head">
              <h3>② 肾小球滤过率 eGFR（CKD-EPI 2021）分期</h3>
              <span class="badge">肾内 / 用药调量</span>
            </div>
            <div class="calc-form-grid">
              <div class="calc-field">
                <label>性别</label>
                <select class="calc-select" data-calc-key="egfrSex">
                  <option value="male" ${c.egfrSex === 'male' ? 'selected' : ''}>男性</option>
                  <option value="female" ${c.egfrSex === 'female' ? 'selected' : ''}>女性</option>
                </select>
              </div>
              <div class="calc-field"><label>年龄（岁）</label><input class="calc-input" type="number" step="1" data-calc-key="egfrAge" value="${c.egfrAge}" /></div>
              <div class="calc-field" style="grid-column:1 / -1;"><label>血肌酐 Scr（μmol/L，成人常约 50–106）</label><input class="calc-input" type="number" step="1" data-calc-key="egfrScr" value="${c.egfrScr}" /></div>
            </div>
            <div id="calcResEgfr">${res.egfrHtml}</div>
          </div>

          <div class="calc-card">
            <div class="calc-card-head">
              <h3>③ 房颤卒中风险 CHA₂DS₂-VASc 交互评分</h3>
              <span class="badge">心内 / 抗凝决策</span>
            </div>
            <div class="cha-check-grid">
              ${chaItems.map(([k, label]) => `
                <button class="cha-chip ${c.chaFlags[k] ? 'active' : ''}" data-cha-flag="${k}">${c.chaFlags[k] ? '✓ ' : ''}${label}</button>
              `).join('')}
            </div>
            <div id="calcResCha">${res.chaHtml}</div>
          </div>

          <div class="calc-card">
            <div class="calc-card-head">
              <h3>④ BMI / 潮气量（IBW）/ MAP / 校正血钙速算</h3>
              <span class="badge">全科通用</span>
            </div>
            <div class="calc-form-grid">
              <div class="calc-field"><label>身高 (cm)</label><input class="calc-input" type="number" step="1" data-calc-key="bmiH" value="${c.bmiH}" /></div>
              <div class="calc-field"><label>体重 (kg)</label><input class="calc-input" type="number" step="0.5" data-calc-key="bmiW" value="${c.bmiW}" /></div>
              <div class="calc-field"><label>收缩压 SBP (mmHg)</label><input class="calc-input" type="number" step="1" data-calc-key="sbp" value="${c.sbp}" /></div>
              <div class="calc-field"><label>舒张压 DBP (mmHg)</label><input class="calc-input" type="number" step="1" data-calc-key="dbp" value="${c.dbp}" /></div>
              <div class="calc-field"><label>实测血钙 Ca (mmol/L)</label><input class="calc-input" type="number" step="0.05" data-calc-key="caVal" value="${c.caVal}" /></div>
              <div class="calc-field"><label>白蛋白 Alb (g/L)</label><input class="calc-input" type="number" step="1" data-calc-key="caAlb" value="${c.caAlb}" /></div>
            </div>
            <div id="calcResGen">${res.genHtml}</div>
          </div>
        </div>
        <div class="pearl-box" style="margin-top:16px;">
          <strong>临床声明：</strong>以上公式仅供医学生学习与临床速算辅助参考，最终诊断与处方剂量请结合患者完整病史、体征及专科医师医嘱综合决定。
        </div>
      `;
    } else if (tab === 'tcmguide') {
      const guide = DATA.interactiveTools || { symptoms: [], presets: [], patterns: [] };
      const sel = new Set(state.selectedSymptoms || []);
      const ranked = guide.patterns.map((p) => {
        let score = 0;
        let hitTags = [];
        p.tags.forEach((tg) => {
          if (sel.has(tg)) {
            score += (p.coreTags && p.coreTags.includes(tg)) ? 3 : 1.5;
            hitTags.push(tg);
          }
        });
        const maxScore = p.tags.reduce((acc, tg) => acc + ((p.coreTags && p.coreTags.includes(tg)) ? 3 : 1.5), 0);
        const pct = maxScore > 0 ? Math.min(99, Math.round((score / maxScore) * 100)) : 0;
        return { ...p, score, pct, hitCount: hitTags.length };
      }).filter((p) => p.hitCount > 0).sort((a, b) => b.score - a.score || b.pct - a.pct).slice(0, 4);

      bodyHtml = `
        <div class="tcm-guide-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <h3 style="margin:0;color:#1b4332;font-size:18px;">🧭 中医四诊辨证速筛 × 仲景经方 / 针灸董氏奇穴匹配向导</h3>
              <div style="font-size:13px;color:#57534e;margin-top:4px;">点选下方高频主诉一键模拟，或自由勾选任意四诊症状（已选 <strong>${sel.size}</strong> 项），系统即刻推演最贴合的中医证候、经方与针灸选穴思路：</div>
            </div>
            <button class="btn-outline" data-tcm-clear="1">清空重选</button>
          </div>
          <div class="preset-row">
            ${guide.presets.map((pr, idx) => `<button class="preset-btn" data-tcm-preset="${idx}">${escHtml(pr.name)}</button>`).join('')}
          </div>
          <div class="symptom-chip-grid">
            ${guide.symptoms.map((sy) => `
              <button class="symptom-chip ${sel.has(sy.id) ? 'active' : ''}" data-tcm-symptom="${sy.id}">
                ${sel.has(sy.id) ? '✓ ' : '+ '}${escHtml(sy.label)}
              </button>
            `).join('')}
          </div>
        </div>

        ${ranked.length ? ranked.map((m, idx) => `
          <div class="match-pattern-card">
            <div class="match-pattern-head">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <h4 style="margin:0;font-size:16.5px;color:#14532d;">${idx + 1}. ${escHtml(m.name)}</h4>
                <span class="match-score-pill">四诊契合度 ${m.pct}%（命中 ${m.hitCount} 项特征）</span>
              </div>
              <button class="btn-outline" data-jump-system="tcm" data-jump-course="${m.courseId}">📖 ${escHtml(m.courseName)} →</button>
            </div>
            <div class="match-line"><strong>核心病机：</strong>${escHtml(m.mechanism)}</div>
            <div class="match-line" style="color:#78350f;"><strong>方药思路：</strong>${escHtml(m.formulas)}</div>
            <div class="match-line" style="color:#1b4332;"><strong>针灸与董氏奇穴参考：</strong>${escHtml(m.acupoints)}</div>
          </div>
        `).join('') : `
          <div class="info-card" style="text-align:center;padding:30px;color:var(--text-muted);">
            请至少勾选上方 1 个症状标签，或点击任意“一键预设场景”，立即查看经方与针灸配穴辨证推演！
          </div>
        `}
        <div class="pearl-box" style="margin-top:12px;">
          <strong>安全提示：</strong>中医辨证讲究望闻问切四诊合参（须结合舌质苔色与寸关尺脉象），本向导仅用于经典经方与针灸学习推演，实际处方用药（尤其含麻黄、附子、细辛等药味）与针刺操作须由执业中医师面诊把关。
        </div>
      `;
    } else if (tab === 'crossref') {
      bodyHtml = `
        <div class="table-scroll">
          <table class="med-table">
            <thead>
              <tr>
                <th style="width:16%">西医疾病名称</th>
                <th style="width:34%">现代医学诊断与治疗基石</th>
                <th style="width:16%">中医对应病证</th>
                <th style="width:34%">传统医学病机辨证与方药思路</th>
              </tr>
            </thead>
            <tbody>
              ${t.crossReference.map((row) => `
                <tr>
                  <td>
                    <strong>${escHtml(row.westernName)}</strong><br/>
                    <button class="btn-outline" style="margin-top:6px;padding:3px 8px;font-size:11.5px;" data-jump-system="western" data-jump-course="${row.westernCourse}">看西医精讲 →</button>
                  </td>
                  <td>${escHtml(row.westernCore)}</td>
                  <td>
                    <strong style="color:#1b4332;">${escHtml(row.tcmName)}</strong><br/>
                    <button class="btn-outline" style="margin-top:6px;padding:3px 8px;font-size:11.5px;" data-jump-system="tcm" data-jump-course="${row.tcmCourse}">看中医精讲 →</button>
                  </td>
                  <td>${escHtml(row.tcmCore)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === 'herbs') {
      const cats = ['全部', ...Array.from(new Set(t.herbs.map((h) => h.category)))];
      const kw = state.herbKeyword.trim().toLowerCase();
      const list = t.herbs.filter((h) => {
        if (state.herbCategory !== '全部' && h.category !== state.herbCategory) return false;
        if (!kw) return true;
        return (h.name + h.category + h.nature + h.meridian + h.effects + h.indications + h.caution).toLowerCase().includes(kw);
      });
      bodyHtml = `
        <div class="filter-toolbar">
          <div class="chip-group">
            ${cats.map((c) => `<button class="chip ${state.herbCategory === c ? 'active' : ''}" data-herb-cat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
          </div>
          <input id="herbSearchInput" class="inline-input" type="text" value="${escHtml(state.herbKeyword)}" placeholder="搜药名/归经/功效：如 麻黄、补气、活血、痛经..." />
        </div>
        <div class="cards-grid-3">
          ${list.map((h) => `
            <div class="info-card">
              <h4>${escHtml(h.name)} <span class="badge">${escHtml(h.category)}</span></h4>
              <div style="font-size:12.5px;color:#92400e;font-weight:700;margin-bottom:6px;">性味：${escHtml(h.nature)} ｜ 归经：${escHtml(h.meridian)}</div>
              <div style="font-size:13.5px;margin-bottom:5px;"><strong>功效：</strong>${escHtml(h.effects)}</div>
              <div style="font-size:13px;color:var(--text-muted);margin-bottom:6px;"><strong>主治：</strong>${escHtml(h.indications)}</div>
              <div style="font-size:12.5px;color:#991b1b;background:#fef2f2;padding:6px 9px;border-radius:7px;"><strong>⚠ 炮制与禁忌：</strong>${fmtRich(h.caution)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'formulas') {
      const kw = state.formulaKeyword.trim().toLowerCase();
      const list = t.formulas.filter((f) => {
        if (!kw) return true;
        const text = f.name + f.source + f.category + f.song + f.indications + f.note + f.roles.map((r) => r.herbs + r.desc).join('');
        return text.toLowerCase().includes(kw);
      });
      bodyHtml = `
        <div class="filter-toolbar">
          <div style="font-size:13.5px;color:var(--text-muted);">共收录 <strong>${t.formulas.length}</strong> 首《伤寒论》《金匮要略》《温病条辨》及经典名方完整君臣佐使拆解</div>
          <input id="formulaSearchInput" class="inline-input" type="text" value="${escHtml(state.formulaKeyword)}" placeholder="搜方名/主治/药味：如 柴胡、失眠、黄芪、水肿..." />
        </div>
        <div class="cards-grid-3">
          ${list.map((f) => `
            <div class="info-card">
              <h4>${escHtml(f.name)} <span class="badge">${escHtml(f.category)}</span></h4>
              <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">出处：${escHtml(f.source)}</div>
              <div style="font-size:12.8px;background:#faf7f0;border-left:3px solid #b45309;padding:7px 10px;border-radius:0 7px 7px 0;margin-bottom:10px;font-family:var(--font-serif);">
                <strong>方歌：</strong>${escHtml(f.song)}
              </div>
              <div class="formula-role-list">
                ${f.roles.map((r) => {
                  const cls = r.role === '君' ? 'role-jun' : (r.role === '臣' ? 'role-chen' : (r.role.includes('佐') ? 'role-zuo' : 'role-shi'));
                  return `<div class="role-row"><span class="role-pill ${cls}">${escHtml(r.role)}</span><span><strong>${escHtml(r.herbs)}</strong> — ${escHtml(r.desc)}</span></div>`;
                }).join('')}
              </div>
              <div style="font-size:13px;margin-top:8px;"><strong>主治：</strong>${fmtRich(f.indications)}</div>
              <div style="font-size:12px;color:#78350f;margin-top:6px;"><strong>临证要点：</strong>${escHtml(f.note)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'acupoints') {
      const currentSlot = t.ziwuClock.find((z) => z.hours.includes(nowHour)) || t.ziwuClock[0];
      const meridians = ['全部', ...Array.from(new Set(t.acupoints.map((a) => a.meridian)))];
      const kw = state.acupointKeyword.trim().toLowerCase();
      const list = t.acupoints.filter((a) => {
        if (state.acupointMeridian !== '全部' && a.meridian !== state.acupointMeridian) return false;
        if (!kw) return true;
        return (a.name + a.meridian + a.special + a.location + a.indications + a.note).toLowerCase().includes(kw);
      });
      bodyHtml = `
        <div class="ziwu-banner">
          <div>
            <div style="font-size:12px;opacity:0.85;">实时子午流注经络时钟（当前系统时间 ${String(nowHour).padStart(2, '0')}:00 时段）</div>
            <div style="font-size:20px;font-weight:800;margin-top:3px;">当前当令：${escHtml(currentSlot.branch)}（${escHtml(currentSlot.timeStr)}）· ${escHtml(currentSlot.meridian)}</div>
          </div>
          <div style="max-width:460px;font-size:13.5px;background:rgba(255,255,255,0.14);padding:10px 14px;border-radius:10px;">
            养生提示：${escHtml(currentSlot.tip)}
          </div>
        </div>

        <div class="ziwu-grid">
          ${t.ziwuClock.map((z) => `
            <div class="ziwu-cell ${z.branch === currentSlot.branch ? 'now' : ''}">
              <strong>${escHtml(z.branch)} · ${escHtml(z.timeStr)}</strong>
              <div style="color:#1b4332;font-weight:700;margin:3px 0;">${escHtml(z.meridian)}</div>
              <div style="color:var(--text-muted);font-size:11.5px;">${escHtml(z.tip)}</div>
            </div>
          `).join('')}
        </div>

        <div class="filter-toolbar">
          <div class="chip-group">
            ${meridians.map((m) => `<button class="chip ${state.acupointMeridian === m ? 'active' : ''}" data-acu-meridian="${escHtml(m)}">${escHtml(m)}</button>`).join('')}
          </div>
          <input id="acupointSearchInput" class="inline-input" type="text" value="${escHtml(state.acupointKeyword)}" placeholder="搜穴位/董氏奇穴/主治：如 灵骨、失眠、腰痛、胃经..." />
        </div>
        <div class="cards-grid-3">
          ${list.map((a) => `
            <div class="info-card">
              <h4>${escHtml(a.name)} <span class="badge">${escHtml(a.meridian)}</span></h4>
              <div style="font-size:12px;color:#b45309;font-weight:700;margin-bottom:6px;">特定穴：${escHtml(a.special)}</div>
              <div style="font-size:13px;margin-bottom:5px;"><strong>定位：</strong>${escHtml(a.location)}</div>
              <div style="font-size:13px;color:var(--text-muted);margin-bottom:6px;"><strong>主治：</strong>${escHtml(a.indications)}</div>
              <div style="font-size:12.5px;color:#1b4332;background:#ecfdf5;padding:6px 9px;border-radius:7px;"><strong>要点：</strong>${fmtRich(a.note)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'labs') {
      const kw = state.labKeyword.trim().toLowerCase();
      const list = t.labValues.filter((l) => !kw || (l.group + l.item + l.ref + l.critical + l.meaning).toLowerCase().includes(kw));
      bodyHtml = `
        <div class="filter-toolbar">
          <div style="font-size:13.5px;color:var(--text-muted);">临床全科 ${t.labValues.length} 项高频检验参考范围与危急值红线</div>
          <input id="labSearchInput" class="inline-input" type="text" value="${escHtml(state.labKeyword)}" placeholder="搜指标：如 血钾、肌钙蛋白、D-二聚体、TSH、血糖..." />
        </div>
        <div class="table-scroll">
          <table class="med-table">
            <thead>
              <tr><th>检验组别</th><th>项目名称</th><th>成人常规参考范围</th><th>危急值红线</th><th>临床判读精要</th></tr>
            </thead>
            <tbody>
              ${list.map((l) => `
                <tr>
                  <td><span class="badge">${escHtml(l.group)}</span></td>
                  <td><strong>${escHtml(l.item)}</strong></td>
                  <td>${escHtml(l.ref)}</td>
                  <td><span class="crit-badge">${escHtml(l.critical)}</span></td>
                  <td>${escHtml(l.meaning)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === 'ortho') {
      const kw = state.orthoKeyword.trim().toLowerCase();
      const list = t.orthoTests.filter((o) => !kw || (o.region + o.test + o.method + o.positive).toLowerCase().includes(kw));
      bodyHtml = `
        <div class="filter-toolbar">
          <div style="font-size:13.5px;color:var(--text-muted);">全身 ${t.orthoTests.length} 项核心骨科肌骨与周围神经体格检查特殊试验</div>
          <input id="orthoSearchInput" class="inline-input" type="text" value="${escHtml(state.orthoKeyword)}" placeholder="搜部位或试验：如 颈椎、肩袖、膝、ACL、半月板..." />
        </div>
        <div class="table-scroll">
          <table class="med-table">
            <thead>
              <tr><th style="width:15%">评估部位</th><th style="width:23%">经典特殊试验</th><th style="width:31%">标准操作方法</th><th style="width:31%">阳性表现与临床诊断指向</th></tr>
            </thead>
            <tbody>
              ${list.map((o) => `
                <tr>
                  <td><span class="badge">${escHtml(o.region)}</span></td>
                  <td><strong>${escHtml(o.test)}</strong></td>
                  <td>${escHtml(o.method)}</td>
                  <td>${fmtRich(o.positive)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="section-header-row" style="margin-bottom:18px;">
        <div>
          <h1 style="margin:0;font-size:26px;color:var(--accent);">全科医学词典、临床计算器与中医辨证速查库</h1>
          <p>覆盖 ${t.crossReference.length} 大中西医互参、${t.herbs.length} 味中药、${t.formulas.length} 首经方名方、${t.acupoints.length} 大要穴与董氏奇穴、${t.labValues.length} 项危急值、${t.orthoTests.length} 项肌骨试验及中西医交互实战工具</p>
        </div>
      </div>

      <div class="tools-tabs">
        <button class="tool-tab ${tab === 'calc' ? 'active' : ''}" data-tool-tab="calc">🧮 西医临床计算器 (4)</button>
        <button class="tool-tab ${tab === 'tcmguide' ? 'active' : ''}" data-tool-tab="tcmguide">🧭 中医辨证选方选穴</button>
        <button class="tool-tab ${tab === 'crossref' ? 'active' : ''}" data-tool-tab="crossref">⇄ 中西医互参 (${t.crossReference.length})</button>
        <button class="tool-tab ${tab === 'herbs' ? 'active' : ''}" data-tool-tab="herbs">🌿 高频中药词典 (${t.herbs.length})</button>
        <button class="tool-tab ${tab === 'formulas' ? 'active' : ''}" data-tool-tab="formulas">📜 经方与名方库 (${t.formulas.length})</button>
        <button class="tool-tab ${tab === 'acupoints' ? 'active' : ''}" data-tool-tab="acupoints">📍 腧穴与子午流注 (${t.acupoints.length})</button>
        <button class="tool-tab ${tab === 'labs' ? 'active' : ''}" data-tool-tab="labs">🧪 检验危急值 (${t.labValues.length})</button>
        <button class="tool-tab ${tab === 'ortho' ? 'active' : ''}" data-tool-tab="ortho">🦴 肌骨检查 (${t.orthoTests.length})</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ===================== 4. 延伸参考书目视图 =====================
  function renderImaCatalog() {
    const { knowledgeBases } = DATA.imaCatalog;
    const kw = state.imaKeyword.trim().toLowerCase();

    const filtered = knowledgeBases.filter((kb) => {
      if (state.imaFilterSystem === 'western' && kb.system !== 'western' && kb.system !== 'both') return false;
      if (state.imaFilterSystem === 'tcm' && kb.system !== 'tcm' && kb.system !== 'both') return false;
      if (!kw) return true;
      const haystack = [
        kb.name, kb.creator, kb.description, ...(kb.tags || []),
        ...(kb.folders || []).flatMap((f) => [f.name, ...(f.books || [])])
      ].join(' ').toLowerCase();
      return haystack.includes(kw);
    });

    return `
      <section class="ima-banner">
        <h1>📖 延伸参考书目与医学典籍索引</h1>
        <p>
          本站 ${S.totalCourses} 门核心、专科与中医经典大家专馆医学知识已全部编写为站内详尽图文正文与逐科深挖模块。此处额外归档了权威教材、古籍与临床指南延伸书单，便于按需查阅原著。
        </p>
      </section>

      <div class="filter-toolbar">
        <div class="chip-group">
          <button class="chip ${state.imaFilterSystem === 'all' ? 'active' : ''}" data-ima-filter="all">全部参考库 (${knowledgeBases.length})</button>
          <button class="chip ${state.imaFilterSystem === 'tcm' ? 'active' : ''}" data-ima-filter="tcm">中医 / 经方 / 推拿书目</button>
          <button class="chip ${state.imaFilterSystem === 'western' ? 'active' : ''}" data-ima-filter="western">西医 / 康复 / 营养书目</button>
        </div>
        <input id="imaSearchInput" class="inline-input" type="text" value="${escHtml(state.imaKeyword)}" placeholder="筛选参考书名：如 人卫、解剖列车、伤寒论..." />
      </div>

      <div class="kb-cards-grid">
        ${filtered.length ? filtered.map((kb) => `
          <div class="kb-card">
            <div class="kb-card-header">
              <div>
                <h3>${escHtml(kb.name)}</h3>
                <div class="kb-meta">${escHtml(kb.creator)} · <strong>${kb.totalItems.toLocaleString()} 项</strong></div>
              </div>
              <span class="tag ${kb.system === 'tcm' ? 'tag-tcm' : (kb.system === 'both' ? 'tag-both' : 'tag-west')}">
                ${kb.system === 'tcm' ? '中医典籍' : (kb.system === 'both' ? '中西医融合' : '西医教材/指南')}
              </span>
            </div>
            <div style="font-size:13.5px;color:var(--text-muted);">${escHtml(kb.description)}</div>
            <div>
              ${(kb.folders || []).map((f, idx) => `
                <details class="kb-folder" ${idx === 0 || kw ? 'open' : ''}>
                  <summary>${escHtml(f.name)}（${f.count} 项）</summary>
                  <ul class="kb-book-list">
                    ${(f.books || []).map((b) => `<li>${escHtml(b)}</li>`).join('')}
                  </ul>
                </details>
              `).join('')}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);margin-top:auto;">
              ${kb.relatedCourses && kb.relatedCourses.length ? `
                <button class="btn-primary ${kb.system === 'tcm' ? 'btn-tcm' : 'btn-west'}" style="padding:8px 14px;font-size:13px;" data-jump-system="${kb.relatedCourses[0].startsWith('tcm') ? 'tcm' : 'western'}" data-jump-course="${kb.relatedCourses[0]}">
                  阅读站内精编正文 →
                </button>
              ` : ''}
              <a href="${kb.url}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="font-size:12.5px;">ima 源库 ↗</a>
            </div>
          </div>
        `).join('') : '<div class="info-card">未找到匹配的参考书目。</div>'}
      </div>
    `;
  }

  // ===================== 5. 全站全文检索（含全部 44 科正文章节 + 深挖攻坚 + 词典） =====================
  function buildSearchIndex() {
    const items = [];

    function indexCourses(list, scope, label) {
      list.forEach((c) => {
        items.push({
          scope,
          badge: label,
          title: c.title,
          desc: c.subtitle,
          text: (c.title + ' ' + c.subtitle + ' ' + c.textbook + ' ' + c.summary).toLowerCase(),
          action: () => navigate(scope, { courseId: c.id, courseTab: 'textbook' })
        });
        (c.sections || []).forEach((s, idx) => {
          const secText = [
            c.title, s.heading, s.lead || '',
            (s.paragraphs || []).join(' '),
            (s.steps || []).join(' '),
            (s.bullets || []).join(' '),
            s.pearl || '',
            s.table ? s.table.headers.join(' ') + ' ' + s.table.rows.flat().join(' ') : '',
            (s.extraTables || []).map((et) => (et.title || '') + ' ' + et.rows.flat().join(' ')).join(' '),
            (s.classics || []).map((cl) => (cl.source || '') + ' ' + (cl.original || cl.quote || '') + ' ' + (cl.translation || '') + ' ' + (cl.note || '') + ' ' + (cl.clinical || '')).join(' '),
            s.caseStudy ? Object.values(s.caseStudy).filter((v) => typeof v === 'string').join(' ') : '',
            (s.caseStudies || []).map((cs) => Object.values(cs).filter((v) => typeof v === 'string').join(' ')).join(' ')
          ].join(' ');
          items.push({
            scope,
            badge: `${c.title.slice(0, 6)} · 章节`,
            title: s.heading,
            desc: `${c.title} — ${(s.lead || (s.paragraphs && s.paragraphs[0]) || '').replace(/\*\*/g, '').slice(0, 80)}...`,
            text: secText.toLowerCase(),
            action: () => navigate(scope, { courseId: c.id, courseTab: 'textbook', anchorId: `sec-${c.id}-${idx}` })
          });
        });

        // 索引深挖模块
        const dd = DEEP_DIVES[c.id];
        if (dd) {
          const ddText = [
            c.title, dd.overview || '',
            (dd.coreTopics || []).map((tp) => tp.title + ' ' + tp.mechanism + ' ' + tp.pitfalls + ' ' + tp.clinicalTip).join(' '),
            dd.diffMatrix ? (dd.diffMatrix.title || '') + ' ' + (dd.diffMatrix.rows || []).flat().join(' ') : '',
            (dd.redFlags || []).join(' '),
            (dd.quizzes || []).map((q) => q.q + ' ' + q.explanation).join(' ')
          ].join(' ');
          items.push({
            scope,
            badge: `🔬 ${c.title.slice(0, 6)} · 深挖`,
            title: `${c.title} — 深挖攻坚、鉴别红线与临床自测`,
            desc: (dd.overview || '').replace(/\*\*/g, '').slice(0, 90),
            text: ddText.toLowerCase(),
            action: () => navigate(scope, { courseId: c.id, courseTab: 'deepdive' })
          });
        }
      });
    }

    indexCourses(WEST_COURSES, 'western', '西医全书');
    indexCourses(TCM_COURSES, 'tcm', '中医全书');

    DATA.tools.crossReference.forEach((cr) => {
      items.push({
        scope: 'tools',
        badge: '中西医互参',
        title: `${cr.westernName} ⇄ ${cr.tcmName}`,
        desc: `${cr.westernCore.slice(0, 60)}...`,
        text: (cr.westernName + cr.westernCore + cr.tcmName + cr.tcmCore).toLowerCase(),
        action: () => navigate('tools', { toolTab: 'crossref' })
      });
    });

    DATA.tools.herbs.forEach((h) => {
      items.push({
        scope: 'tools',
        badge: '中药词典',
        title: `${h.name} · ${h.category}`,
        desc: `${h.nature}｜${h.effects}`,
        text: (h.name + h.category + h.nature + h.meridian + h.effects + h.indications).toLowerCase(),
        action: () => { state.herbCategory = '全部'; state.herbKeyword = h.name; navigate('tools', { toolTab: 'herbs' }); }
      });
    });

    DATA.tools.formulas.forEach((f) => {
      items.push({
        scope: 'tools',
        badge: '经方/名方',
        title: `${f.name} · ${f.source}`,
        desc: f.indications.replace(/\*\*/g, ''),
        text: (f.name + f.source + f.category + f.song + f.indications + f.roles.map((r) => r.herbs + r.desc).join('')).toLowerCase(),
        action: () => { state.formulaKeyword = f.name; navigate('tools', { toolTab: 'formulas' }); }
      });
    });

    DATA.tools.acupoints.forEach((a) => {
      items.push({
        scope: 'tools',
        badge: '经络腧穴',
        title: `${a.name} · ${a.meridian}`,
        desc: `${a.location}｜${a.indications}`,
        text: (a.name + a.meridian + a.special + a.location + a.indications).toLowerCase(),
        action: () => { state.acupointMeridian = '全部'; state.acupointKeyword = a.name.split(' ')[0]; navigate('tools', { toolTab: 'acupoints' }); }
      });
    });

    DATA.tools.labValues.forEach((l) => {
      items.push({
        scope: 'tools',
        badge: '临床检验',
        title: `${l.item}（${l.ref}）`,
        desc: `危急值：${l.critical}｜${l.meaning}`,
        text: (l.group + l.item + l.ref + l.critical + l.meaning).toLowerCase(),
        action: () => { state.labKeyword = l.item.split('（')[0]; navigate('tools', { toolTab: 'labs' }); }
      });
    });

    DATA.tools.orthoTests.forEach((o) => {
      items.push({
        scope: 'tools',
        badge: '肌骨试验',
        title: `${o.test}（${o.region}）`,
        desc: o.positive.replace(/\*\*/g, ''),
        text: (o.region + o.test + o.method + o.positive).toLowerCase(),
        action: () => { state.orthoKeyword = o.region; navigate('tools', { toolTab: 'ortho' }); }
      });
    });

    (DATA.imaCatalog?.knowledgeBases || []).forEach((kb) => {
      const booksText = (kb.folders || []).flatMap((f) => [f.name, ...(f.books || [])]).join(' ');
      items.push({
        scope: 'ima',
        badge: '参考书目',
        title: kb.name,
        desc: kb.description,
        text: (kb.name + ' ' + kb.description + ' ' + booksText).toLowerCase(),
        action: () => { state.imaFilterSystem = 'all'; state.imaKeyword = kb.name; navigate('ima'); }
      });
    });

    return items;
  }

  const searchIndex = buildSearchIndex();
  let currentSearchMatches = [];

  function renderSearchResults() {
    const input = document.getElementById('globalSearchInput');
    const container = document.getElementById('searchResults');
    const kw = (input.value || '').trim().toLowerCase();

    const list = searchIndex.filter((item) => {
      if (state.searchScope !== 'all' && item.scope !== state.searchScope) return false;
      if (!kw) return true;
      return kw.split(/\s+/).every((part) => item.text.includes(part));
    }).slice(0, 40);

    currentSearchMatches = list;

    if (!list.length) {
      container.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);">未找到与 “${escHtml(input.value)}” 相关的医学条目</div>`;
      return;
    }

    container.innerHTML = list.map((item, idx) => `
      <button class="search-item" data-search-idx="${idx}">
        <div class="search-item-title">
          <span class="badge">${escHtml(item.badge)}</span>
          <span>${escHtml(item.title)}</span>
        </div>
        <div class="search-item-desc">${escHtml(item.desc)}</div>
      </button>
    `).join('');
  }

  function openLightbox({ title, caption, imgSrc, svgHtml }) {
    document.getElementById('lightboxTitle').textContent = title || '医学图谱高清查看';
    document.getElementById('lightboxCaption').textContent = caption || '';
    const body = document.getElementById('lightboxBody');
    if (imgSrc) body.innerHTML = `<img src="${imgSrc}" alt="${escHtml(title)}" />`;
    else if (svgHtml) body.innerHTML = svgHtml;
    document.getElementById('lightboxModal').classList.remove('hidden');
  }

  function closeLightbox() {
    document.getElementById('lightboxModal').classList.add('hidden');
  }

  function openSearch() {
    document.getElementById('searchModal').classList.remove('hidden');
    const input = document.getElementById('globalSearchInput');
    renderSearchResults();
    requestAnimationFrame(() => {
      input.focus();
      input.select();
    });
  }

  function closeSearch() {
    document.getElementById('searchModal').classList.add('hidden');
  }

  function render() {
    const root = document.getElementById('appRoot');
    if (state.view === 'home') root.innerHTML = renderHome();
    else if (state.view === 'western') root.innerHTML = renderCurriculum('western');
    else if (state.view === 'tcm') root.innerHTML = renderCurriculum('tcm');
    else if (state.view === 'tools') root.innerHTML = renderTools();
    else if (state.view === 'ima') root.innerHTML = renderImaCatalog();
    bindDynamicInputs();
  }

  function bindDynamicInputs() {
    const map = [
      ['imaSearchInput', 'imaKeyword'],
      ['herbSearchInput', 'herbKeyword'],
      ['formulaSearchInput', 'formulaKeyword'],
      ['acupointSearchInput', 'acupointKeyword'],
      ['labSearchInput', 'labKeyword'],
      ['orthoSearchInput', 'orthoKeyword']
    ];
    map.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', (e) => {
          state[key] = e.target.value;
          const pos = e.target.selectionStart;
          render();
          const refreshed = document.getElementById(id);
          if (refreshed) { refreshed.focus(); refreshed.setSelectionRange(pos, pos); }
        });
      }
    });

    document.querySelectorAll('[data-calc-key]').forEach((el) => {
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, (e) => {
        const k = el.dataset.calcKey;
        state.calc[k] = el.tagName === 'SELECT' ? e.target.value : (e.target.value === '' ? '' : Number(e.target.value));
        const res = buildCalcResultsHtml();
        const m = [['calcResAbg', res.abgHtml], ['calcResEgfr', res.egfrHtml], ['calcResCha', res.chaHtml], ['calcResGen', res.genHtml]];
        m.forEach(([rid, html]) => { const box = document.getElementById(rid); if (box) box.innerHTML = html; });
      });
    });
  }

  document.addEventListener('click', (e) => {
    const target = e.target;

    const navPill = target.closest('.nav-pill');
    if (navPill) { navigate(navPill.dataset.view); return; }

    if (target.closest('#brandBtn')) { navigate('home'); return; }

    if (target.closest('#mobileSidebarBtn')) {
      if (state.view !== 'western' && state.view !== 'tcm') navigate('western');
      else { state.mobileSidebarOpen = !state.mobileSidebarOpen; render(); }
      return;
    }

    const modeBtn = target.closest('[data-course-tab]');
    if (modeBtn) {
      state.courseTab = modeBtn.dataset.courseTab;
      render();
      window.scrollTo(0, 0);
      return;
    }

    const quizBtn = target.closest('[data-quiz-key]');
    if (quizBtn) {
      const key = quizBtn.dataset.quizKey;
      state.quizAnswers[key] = Number(quizBtn.dataset.quizOpt);
      render();
      return;
    }

    const scrollAnchor = target.closest('[data-scroll-anchor]');
    if (scrollAnchor) {
      scrollToElementById(scrollAnchor.dataset.scrollAnchor);
      return;
    }

    const goView = target.closest('[data-go-view]');
    if (goView) { navigate(goView.dataset.goView); return; }

    const goTool = target.closest('[data-go-tool]');
    if (goTool) { navigate('tools', { toolTab: goTool.dataset.goTool }); return; }

    const jumpCourse = target.closest('[data-jump-course]');
    if (jumpCourse && !target.closest('[data-lightbox-img]')) {
      navigate(jumpCourse.dataset.jumpSystem, { courseId: jumpCourse.dataset.jumpCourse, courseTab: 'textbook' });
      return;
    }

    const selCourse = target.closest('[data-select-course]');
    if (selCourse) {
      navigate(selCourse.dataset.system, { courseId: selCourse.dataset.selectCourse, courseTab: 'textbook' });
      return;
    }

    const bmBtn = target.closest('[data-toggle-bookmark]');
    if (bmBtn) {
      const id = bmBtn.dataset.toggleBookmark;
      state.progress.bookmarks[id] = !state.progress.bookmarks[id];
      saveProgress();
      render();
      return;
    }

    const masterBtn = target.closest('[data-toggle-mastered]');
    if (masterBtn) {
      const id = masterBtn.dataset.toggleMastered;
      state.progress.mastered[id] = !state.progress.mastered[id];
      saveProgress();
      render();
      return;
    }

    const imaFilter = target.closest('[data-ima-filter]');
    if (imaFilter) { state.imaFilterSystem = imaFilter.dataset.imaFilter; render(); return; }

    const toolTab = target.closest('[data-tool-tab]');
    if (toolTab) { state.activeToolTab = toolTab.dataset.toolTab; render(); return; }

    const herbCat = target.closest('[data-herb-cat]');
    if (herbCat) { state.herbCategory = herbCat.dataset.herbCat; render(); return; }

    const acuMeridian = target.closest('[data-acu-meridian]');
    if (acuMeridian) { state.acupointMeridian = acuMeridian.dataset.acuMeridian; render(); return; }

    const chaBtn = target.closest('[data-cha-flag]');
    if (chaBtn) {
      const k = chaBtn.dataset.chaFlag;
      state.calc.chaFlags[k] = !state.calc.chaFlags[k];
      render();
      return;
    }

    const symBtn = target.closest('[data-tcm-symptom]');
    if (symBtn) {
      const sid = symBtn.dataset.tcmSymptom;
      const arr = state.selectedSymptoms || [];
      state.selectedSymptoms = arr.includes(sid) ? arr.filter((x) => x !== sid) : [...arr, sid];
      render();
      return;
    }

    const preBtn = target.closest('[data-tcm-preset]');
    if (preBtn) {
      const pr = DATA.interactiveTools?.presets?.[Number(preBtn.dataset.tcmPreset)];
      if (pr) { state.selectedSymptoms = [...pr.symptoms]; render(); }
      return;
    }

    if (target.closest('[data-tcm-clear]')) {
      state.selectedSymptoms = [];
      render();
      return;
    }

    const lbImg = target.closest('[data-lightbox-img]');
    if (lbImg) {
      openLightbox({
        imgSrc: lbImg.dataset.lightboxImg,
        title: lbImg.dataset.lightboxTitle || '高清医学教学图谱',
        caption: lbImg.dataset.lightboxCaption || ''
      });
      return;
    }

    const lbSvg = target.closest('[data-lightbox-svg]');
    if (lbSvg) {
      const diag = DATA.svgDiagrams[lbSvg.dataset.lightboxSvg];
      if (diag) openLightbox({ svgHtml: diag.svg, title: diag.title, caption: diag.caption });
      return;
    }

    const sItem = target.closest('[data-search-idx]');
    if (sItem) {
      const entry = currentSearchMatches[Number(sItem.dataset.searchIdx)];
      document.getElementById('globalSearchInput').value = '';
      closeSearch();
      if (entry && entry.action) entry.action();
      return;
    }

    const sScope = target.closest('#searchFilters .chip');
    if (sScope) {
      state.searchScope = sScope.dataset.scope;
      document.querySelectorAll('#searchFilters .chip').forEach((c) => c.classList.toggle('active', c === sScope));
      renderSearchResults();
      return;
    }

    if (target.closest('#openSearchBtn')) { openSearch(); return; }
    if (target.closest('#closeSearchBtn') || target === document.getElementById('searchModal')) { closeSearch(); return; }
    if (target.closest('#closeLightboxBtn') || target === document.getElementById('lightboxModal')) { closeLightbox(); return; }
  });

  document.getElementById('globalSearchInput').addEventListener('input', renderSearchResults);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
      closeLightbox();
    }
  });

  setTheme(state.view);
  render();
})();
