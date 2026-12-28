// 岐黄 · 协和 医学全科图文典藏 — 64 门顶尖高校双核教材与经典殿堂 × 按需懒加载极速引擎 × 移动端原生App适配 × 全科交互与家庭健康档案
(function () {
  const DATA = window.MED_DATA || (window.MED_DATA = {});
  const STORAGE_KEY = 'qihuang_xiehe_med_progress_v3';
  const BASE_WEST_COURSES = Array.isArray(DATA.westernCourses) ? [...DATA.westernCourses] : [];
  const BASE_TCM_COURSES = Array.isArray(DATA.tcmCourses) ? [...DATA.tcmCourses] : [];

  let WEST_COURSES = [];
  let TCM_COURSES = [];
  let DEEP_DIVES = {};
  let MERIDIAN_GROUPS = [];
  let MERIDIAN_VECTORS = {};
  let CHEN_WU = null;
  let ALL_385_POINTS = [];
  let DONGSHI_50 = [];
  let ALL_435_POINTS = [];
  let _cachedSearchIndex = null;

  // 字段归一化 + 无损幂等合并多卷扩展大词典（支持分馆懒加载后反复安全合并）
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

  function refreshMergedData() {
    const mergedWest = [
      ...(DATA.westStage1 || []),
      ...(DATA.westStage2 || []),
      ...(DATA.westStage3 || []),
      ...(DATA.westStage4 || []),
      ...(DATA.westStage5A || []),
      ...(DATA.westStage5B || []),
      ...(DATA.westStage6A || []),
      ...(DATA.westStage6B || []),
      ...(DATA.westStage7ChronicA || []),
      ...(DATA.westStage7ChronicB || []),
      ...(DATA.westStage7MaternalPeds || []),
      ...(DATA.westStage7SportsPosture || []),
      ...(DATA.westStage7GeriatricsSleep || []),
      ...(DATA.westStage7Genetics || [])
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
      ...(DATA.tcmStage6Diag || []),
      ...(DATA.tcmStage7Nanjing || []),
      ...(DATA.tcmStage7ShanghanHefang || []),
      ...(DATA.tcmStage7Cases || []),
      ...(DATA.tcmStage7Constitution || []),
      ...(DATA.tcmStage7Bonesetting || []),
      ...(DATA.tcmStage7NiChronic || [])
    ];

    if (DATA.tools) {
      const extras = [DATA.toolsExtra, DATA.toolsExtra2, DATA.toolsExtra3].filter(Boolean);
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

    WEST_COURSES = mergedWest.length >= 14 ? mergedWest : BASE_WEST_COURSES;
    TCM_COURSES = mergedTcm.length >= 12 ? mergedTcm : BASE_TCM_COURSES;
    DEEP_DIVES = DATA.deepDives || {};
    DATA.westernCourses = WEST_COURSES;
    DATA.tcmCourses = TCM_COURSES;

    MERIDIAN_GROUPS = [
      ...(DATA.meridians361Part1 || []),
      ...(DATA.meridians361Part2 || []),
      ...(DATA.meridians361Part3 || []),
      ...(DATA.meridians361Part4 || [])
    ];
    MERIDIAN_VECTORS = DATA.meridianVectors || {};
    CHEN_WU = DATA.meridianChenWu || null;

    ALL_385_POINTS = [];
    MERIDIAN_GROUPS.forEach((m) => {
      (m.points || []).forEach((pt) => {
        ALL_385_POINTS.push({
          ...pt,
          meridianId: m.id,
          meridianName: m.name,
          meridianShort: m.short || m.name,
          element: m.element || '',
          time: m.time || '',
          groupType: m.id === 'EX' ? 'ex24' : 'std361'
        });
      });
    });

    DONGSHI_50 = ((DATA.tools && DATA.tools.acupoints) || [])
      .filter((a) => a.meridian === '董氏奇穴')
      .map((a, idx) => ({
        code: `DS${String(idx + 1).padStart(2, '0')}`,
        name: a.name,
        pinyin: '董氏奇穴',
        region: /头|眉|耳|鼻|口|眼|面|项|颈/.test(a.location) ? '头面' : (/背|腰|脊|肩胛/.test(a.location) ? '腰背' : (/胸|腹|脐/.test(a.location) ? '胸腹' : (/足|膝|腿|踝|胫|股|腓|跟|趾/.test(a.location) ? '下肢' : '上肢'))),
        special: [a.special || '董氏特效奇穴'],
        location: a.location || '',
        indications: a.indications || '',
        method: a.note || '按董氏奇穴倒马针法或牵引针法施术，初学者宜改为拇指点按指压。',
        pair: '可配合倒马配穴与健侧取穴动气针法增效',
        meridianId: 'DS',
        meridianName: '董氏奇穴专库',
        meridianShort: '董氏奇穴',
        element: '奇效',
        time: '随症动气取穴',
        groupType: 'dongshi50'
      }));

    ALL_435_POINTS = [...ALL_385_POINTS, ...DONGSHI_50];
    _cachedSearchIndex = null;
  }

  refreshMergedData();

  // 应用状态
  const state = {
    view: 'home', // 'home' | 'western' | 'tcm' | 'meridians' | 'tools' | 'ima'
    activeWestId: WEST_COURSES[0]?.id || 'west-anatomy',
    activeTcmId: TCM_COURSES[0]?.id || 'tcm-basic',
    courseTab: 'textbook', // 'textbook' | 'deepdive'
    activeSectionIdx: 0, // 0..N-1 为单章翻书模式；'visuals' 为图谱画廊；'all' 为全章展开打印模式
    courseReadMode: 'cards', // 'cards' (默认马卡龙短句卡片+原文抽屉) | 'full' (展开全部完整原文)
    mindmapCollapsed: true,
    homeAtlasCat: 'real', // 'real' | 'western' | 'tcm' | 'tools'
    homeAtlasShowAll: false,
    homeGalleryOpen: false,
    guideTab: 'map', // 'map' | 'routes' | 'tips' | 'faq'
    guideRole: 'family', // 'family' | 'tcm' | 'west' | 'urgent'
    rehabTab: 'muscles', // 'muscles' | 'exercises' | 'neuro' | 'central' | 'schools'
    rehabMuscleRegion: 'all',
    rehabAllStyle: 'poster',
    rehabMuscleKw: '',
    rehabFocusMuscleId: '',
    rehabExRegion: 'all',
    rehabExCat: 'all',
    rehabExKw: '',
    rehabNeuroSub: 'roots', // 'roots' | 'flossing' | 'cranial'
    rehabActiveRoot: 'C6',
    rehabCentralId: 'stroke',
    rehabSchoolSub: 'nine', // 'nine' | 'fms' | 'books'
    rehabFmsScores: {},
    rehabBookCat: '全部',
    rehabBookKw: '',
    tongueTab: 'overview', // 'overview' | 'body' | 'coating' | 'clinical' | 'special' | 'classics' | 'lab'
    tongueZoneSys: 'zangfu',
    tongueActiveZone: 'tip',
    tongueBodySub: 'all',
    tongueCoatSub: 'textures',
    tongueCompSub: 'pk',
    tongueSpecSub: 'pediatric',
    tongueClinSub: 'models',
    tongueClinCat: '全部',
    tongueLabSub: 'sim',
    tongueKw: '',
    tongueClinKw: '',
    tongueQuizAns: {},
    simSubTab: 'sim',
    simSceneId: 'shoulder_abd',
    simVal: null,
    simPlaying: false,
    cwSubTab: 'moves', // 'moves' | 'matrix' | 'articles' | 'qa'
    wuyunSubTab: 'calc', // 'calc' | 'sanyin' | 'articles'
    extSubTab: 'therapies', // 'therapies' | 'baduanjin' | 'protocols'
    pages: { ancient: 1, otc: 1, jingfang: 1, imaging: 1 },
    showAll: { ancient: false, otc: false, jingfang: false, imaging: false },
    meridianTab: 'atlas361', // 'atlas361' | 'chenwu' | 'dongshi' | 'ziwu' | 'all435'
    activeMeridianId: 'LU',
    meridianRegion: '全部',
    meridianSpecialOnly: false,
    meridianKeyword: '',
    cwBloodLevel: 3,
    cwSymCategory: '全部',
    cwSymKeyword: '',
    dongshiKeyword: '',
    specialFilter: '原穴',
    all435Type: 'all', // 'all' | 'std361' | 'ex24' | 'dongshi50'
    all435Region: '全部',
    all435Keyword: '',
    all435ShowAll: false,
    classicsTab: 'wuyun', // 'wuyun' | 'jingfang' | 'external' | 'study'
    wuyunYear: 2026,
    sanyinFilter: 'all',
    sanyinKeyword: '',
    jfFamily: '全部',
    jfDosageSchool: 'textbook3',
    jfKeyword: '',
    jfShowAll: false,
    extTherapyId: 'moxa',
    extProtoKeyword: '',
    safetyHerbs: ['附子', '半夏'],
    safetyWests: [],
    safetyPregnant: false,
    firstAidId: 'cpr',
    firstAidFlags: {},
    otcCategory: '全部',
    otcKeyword: '',
    tongueColor: 'pink',
    tongueShape: 'teeth',
    coatColor: 'white_thick',
    coatTexture: 'greasy',
    pulseCat: '全部',
    dailySeed: 0,
    pedRegion: '全部',
    holoCategory: '全部',
    cbc: { wbc: 14.2, neutPct: 82, lymphPct: 12, eosPct: 1.5, hb: 135, plt: 230, crp: 48 },
    hbvFlags: [false, true, false, false, false],
    ldlRisk: 'high',
    ldlVal: 2.4,
    triageRegion: 'head',
    triageKeyword: '',
    imagingSubTab: 'terms',
    imagingCat: 'all',
    imagingLvl: 'all',
    imagingKeyword: '',
    visitDraft: { chief: '', timeline: '', meds: '', questions: '' },
    dualCat: 'all',
    dualKeyword: '',
    dualActiveId: 'hypertension',
    dietGroup: '全部',
    dietKeyword: '',
    dietActiveId: 'hypertension-dash',
    ancientSubTab: 'catalog',
    ancientEra: '全部',
    ancientCat: '全部',
    ancientImaOnly: false,
    ancientKeyword: '',
    fhMetric: 'bp',
    offlinePct: 0,
    offlineStatusMsg: '',
    isLoadingGroup: false,
    loadingGroupLabel: '',
    prefs: loadPrefs(),
    imaFilterSystem: 'all',
    imaKeyword: '',
    activeToolTab: 'imaging',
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
    constitutionAnswers: {}, // { q1: 1..5 }
    checkupGroup: '全部',
    checkupKeyword: '',
    examPoolMode: 'all', // 'all' | 'western' | 'tcm' | 'wrong'
    examQuestions: [],
    examAnswers: {},
    examSubmitted: false,
    qbank: {
      mode: 'practice', // 'practice' | 'recite' | 'highyield' | 'wrong' | 'fav' | 'mock'
      cat: 'all',
      kw: '',
      stage: 0,
      stagesOpen: false,
      stagePage: -1,
      onlyUnanswered: false,
      idx: 0,
      sheetOpen: false,
      sheetFilter: 'all',
      sheetPage: -1,
      mock: { started: false, scope: 'all', count: 20, list: [], answers: {}, submitted: false }
    },
    calc: {
      abgPh: 7.28, abgPaco2: 28, abgHco3: 13, abgNa: 140, abgCl: 102, abgAlb: 40,
      egfrSex: 'male', egfrAge: 52, egfrScr: 115,
      chaFlags: { chf: false, htn: true, age75: false, dm: true, stroke: false, vasc: false, age65: false, female: false },
      bmiH: 172, bmiW: 74, sbp: 136, dbp: 84, caVal: 2.05, caAlb: 30
    },
    progress: loadProgress()
  };

  function defaultFamilyHealth() {
    return {
      activeId: 'self',
      members: [
        { id: 'self', name: '本人', birthYear: 1990, height: 170, conditions: '', westIds: [], herbs: [], records: [] }
      ]
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mastered: parsed.mastered || {},
          bookmarks: parsed.bookmarks || {},
          wrongBook: parsed.wrongBook || {},
          qbank: parsed.qbank && typeof parsed.qbank === 'object' ? { done: parsed.qbank.done || {}, favs: parsed.qbank.favs || {} } : { done: {}, favs: {} },
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
          lastVisited: parsed.lastVisited || null,
          familyHealth: parsed.familyHealth && Array.isArray(parsed.familyHealth.members) && parsed.familyHealth.members.length ? parsed.familyHealth : defaultFamilyHealth()
        };
      }
    } catch (e) {}
    return { mastered: {}, bookmarks: {}, wrongBook: {}, qbank: { done: {}, favs: {} }, notes: [], lastVisited: null, familyHealth: defaultFamilyHealth() };
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem('qihuang_xiehe_prefs_v1');
      if (raw) {
        const p = JSON.parse(raw);
        return { darkMode: !!p.darkMode, fontSize: p.fontSize || 'normal' };
      }
    } catch (e) {}
    return { darkMode: false, fontSize: 'normal' };
  }

  function savePrefs() {
    try { localStorage.setItem('qihuang_xiehe_prefs_v1', JSON.stringify(state.prefs)); } catch (e) {}
  }

  function applyPrefs() {
    const p = state.prefs || { darkMode: false, fontSize: 'normal' };
    document.body.classList.toggle('dark-mode', !!p.darkMode);
    document.documentElement.classList.remove('font-lg', 'font-xl');
    if (p.fontSize === 'lg') document.documentElement.classList.add('font-lg');
    else if (p.fontSize === 'xl') document.documentElement.classList.add('font-xl');
    document.querySelectorAll('[data-set-dark]').forEach((b) => {
      b.classList.toggle('active', (b.dataset.setDark === '1') === !!p.darkMode);
    });
    document.querySelectorAll('[data-set-font]').forEach((b) => {
      b.classList.toggle('active', b.dataset.setFont === p.fontSize);
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', p.darkMode ? '#0f141d' : '#0f2942');
  }

  let _toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('appToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (_toastTimer) clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function buildHashFromState() {
    if (state.view === 'western') return `#western/${encodeURIComponent(state.activeWestId)}/${state.courseTab}`;
    if (state.view === 'tcm') return `#tcm/${encodeURIComponent(state.activeTcmId)}/${state.courseTab}`;
    if (state.view === 'meridians') return `#meridians/${state.meridianTab}${state.meridianTab === 'atlas361' ? '/' + encodeURIComponent(state.activeMeridianId) : ''}`;
    if (state.view === 'rehab') return `#rehab/${state.rehabTab || 'muscles'}`;
    if (state.view === 'tongue') return `#tongue/${state.tongueTab || 'overview'}`;
    if (state.view === 'classics') return `#classics/${state.classicsTab}${state.classicsTab === 'wuyun' ? '/' + state.wuyunYear : ''}`;
    if (state.view === 'tools') return `#tools/${state.activeToolTab}`;
    if (state.view === 'guide') return `#guide/${state.guideTab || 'map'}`;
    if (state.view === 'qbank') return `#qbank/${state.qbank?.mode || 'practice'}`;
    if (state.view === 'ima') return '#ima';
    return '#home';
  }

  let _suppressHashSync = false;
  function syncUrlHash() {
    if (_suppressHashSync) return;
    const targetHash = buildHashFromState();
    if (window.location.hash !== targetHash) {
      try { window.history.pushState(null, '', targetHash); } catch (e) { window.location.hash = targetHash; }
    }
  }

  function applyHashRoute(rawHash) {
    const h = String(rawHash || '').replace(/^#/, '').trim();
    if (!h) return false;
    const parts = h.split('/').map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
    const v = parts[0];
    if (!['home', 'western', 'tcm', 'meridians', 'rehab', 'tongue', 'classics', 'tools', 'guide', 'qbank', 'ima'].includes(v)) return false;
    _suppressHashSync = true;
    state.view = v;
    const pendingCourseId = (v === 'western' || v === 'tcm') ? parts[1] : null;
    if (v === 'guide') {
      if (['map', 'routes', 'tips', 'faq'].includes(parts[1])) state.guideTab = parts[1];
    } else if (v === 'qbank') {
      if (['practice', 'recite', 'highyield', 'wrong', 'fav', 'mock'].includes(parts[1])) state.qbank.mode = parts[1];
    } else if (v === 'rehab') {
      if (['muscles', 'sim', 'exercises', 'neuro', 'central', 'schools'].includes(parts[1])) state.rehabTab = parts[1];
    } else if (v === 'tongue') {
      if (['overview', 'body', 'coating', 'compare', 'clinical', 'special', 'classics', 'lab'].includes(parts[1])) state.tongueTab = parts[1];
    } else if (v === 'western') {
      if (parts[1]) state.activeWestId = parts[1];
      if (parts[2] === 'deepdive' || parts[2] === 'textbook') state.courseTab = parts[2];
    } else if (v === 'tcm') {
      if (parts[1]) state.activeTcmId = parts[1];
      if (parts[2] === 'deepdive' || parts[2] === 'textbook') state.courseTab = parts[2];
    } else if (v === 'meridians') {
      if (['atlas361', 'chenwu', 'dongshi', 'ziwu', 'all435', 'pedholo'].includes(parts[1])) state.meridianTab = parts[1];
      if (parts[2]) state.activeMeridianId = parts[2];
    } else if (v === 'classics') {
      if (['wuyun', 'jingfang', 'ancient', 'external', 'study'].includes(parts[1])) state.classicsTab = parts[1];
      if (parts[1] === 'wuyun' && parts[2]) {
        const yr = parseInt(parts[2], 10);
        if (yr >= 1900 && yr <= 2100) state.wuyunYear = yr;
      }
    } else if (v === 'tools') {
      if (parts[1]) state.activeToolTab = parts[1];
    }
    state.mobileSidebarOpen = false;
    setTheme(state.view);
    updateNavHighlight();
    const needGroup = (v === 'tools' && state.activeToolTab === 'exam') ? 'exam' : v;
    ensureGroupThenRender(needGroup, {
      afterLoad: () => {
        if (v === 'western' && pendingCourseId && !WEST_COURSES.some((c) => c.id === pendingCourseId)) state.activeWestId = WEST_COURSES[0]?.id || 'west-anatomy';
        if (v === 'tcm' && pendingCourseId && !TCM_COURSES.some((c) => c.id === pendingCourseId)) state.activeTcmId = TCM_COURSES[0]?.id || 'tcm-basic';
        if (v === 'meridians' && !MERIDIAN_GROUPS.some((m) => m.id === state.activeMeridianId)) state.activeMeridianId = 'LU';
      }
    });
    _suppressHashSync = false;
    return true;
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

  // 经全站自动化核验的准确体量基线（避免首屏懒加载模式下耗时扫描 270 万字阻塞首帧）
  const SITE_STATS = {
    westCount: 32,
    tcmCount: 32,
    totalCourses: 64,
    chapters: 319,
    tables: 721,
    cases: 127,
    classics: 502,
    deepTopics: 252,
    quizzes: 3002,
    wanChars: '285.6',
    totalSvg: 86,
    totalImages: 94,
    std361Count: 361,
    ex24Count: 24,
    dongshiCount: 50,
    totalAcupoints: 435,
    jingfangCount: 112,
    ancientBookCount: 169,
    totalDict: 960
  };

  const GROUP_LABEL_MAP = {
    western: '现代医学全书（协和/北医 32 门教材与逐科深挖）',
    tcm: '传统医学全书（北中医 32 门经典、百案与逐科深挖）',
    meridians: '中医经络总馆（十四正经 361 穴 · 陈玉琴/吴清忠 · 董氏奇穴 · 小儿推拿）',
    rehab: '运动肌肉康复 × 神经系统调控总馆（60 肌一肌一图 · 36 处方 · 31 脊神经 · 九大流派）',
    tongue: '中医舌诊全图谱总馆（真实临床实拍 · 舌下络脉 · 18复合实战 · 30方证 · 7部古籍）',
    classics: '经方运气总馆（112 经方 · 历代古籍藏经阁与四大补遗 · 外治与家庭书房）',
    tools: '工具避坑实验室（报告白话翻译 · 24慢病对照 · 16慢病饮食 · 冲突扫雷 · 中成药）',
    qbank: '医学高频考点刷题库（3,002 题 · 重点提炼 · 实拍舌象 · 错题收藏）',
    exam: '全站 3,002 题高频医学题库',
    ima: '历代古籍书目与延伸参考书库',
    all: '全站 72 卷医学全书与古籍名录全文索引'
  };

  let _loadTicket = 0;
  function ensureGroupThenRender(groupName, opts = {}) {
    const loader = window.MED_LOADER;
    if (!loader || !groupName || groupName === 'home' || groupName === 'guide' || loader.isGroupLoaded(groupName)) {
      if (opts.afterLoad) opts.afterLoad();
      render();
      if (opts.onDone) opts.onDone();
      return;
    }
    const ticket = ++_loadTicket;
    state.isLoadingGroup = true;
    state.loadingGroupLabel = GROUP_LABEL_MAP[groupName] || '医学典籍分馆数据';
    render();
    loader.ensureGroup(groupName).then(() => {
      if (ticket !== _loadTicket) return;
      refreshMergedData();
      state.isLoadingGroup = false;
      if (opts.afterLoad) opts.afterLoad();
      render();
      if (opts.onDone) opts.onDone();
    });
  }

  function setTheme(view) {
    document.body.classList.remove('theme-home', 'theme-western', 'theme-tcm', 'theme-meridians', 'theme-rehab', 'theme-tongue', 'theme-classics');
    if (view === 'western') document.body.classList.add('theme-western');
    else if (view === 'tcm') document.body.classList.add('theme-tcm');
    else if (view === 'meridians') document.body.classList.add('theme-meridians');
    else if (view === 'rehab') document.body.classList.add('theme-rehab');
    else if (view === 'tongue') document.body.classList.add('theme-tongue');
    else if (view === 'classics') document.body.classList.add('theme-classics');
    else document.body.classList.add('theme-home');
  }

  function updateNavHighlight() {
    document.querySelectorAll('.nav-pill, .mb-nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });
    const guideBtn = document.getElementById('openGuideBtn');
    if (guideBtn) guideBtn.classList.toggle('active', state.view === 'guide');
    const qbankBtn = document.getElementById('openQbankBtn');
    if (qbankBtn) qbankBtn.classList.toggle('active', state.view === 'qbank');
    const fabToc = document.getElementById('fabOpenDrawer');
    if (fabToc) fabToc.classList.toggle('hidden', state.view !== 'western' && state.view !== 'tcm');
    const mobToc = document.getElementById('mobileSidebarBtn');
    if (mobToc) mobToc.classList.toggle('hidden-mobile-toc', state.view !== 'western' && state.view !== 'tcm');
    const backdrop = document.getElementById('mobileDrawerBackdrop');
    if (backdrop) backdrop.classList.toggle('open', !!state.mobileSidebarOpen);
  }

  function syncMobileDrawer() {
    const backdrop = document.getElementById('mobileDrawerBackdrop');
    if (backdrop) backdrop.classList.toggle('open', !!state.mobileSidebarOpen);
    document.body.style.overflow = state.mobileSidebarOpen ? 'hidden' : '';
  }

  function scrollToElementById(elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 86);
    window.scrollTo(0, top);
    document.documentElement.scrollTop = top;
    document.body.scrollTop = top;
  }

  function recordLastVisited() {
    if (state.view === 'home') return;
    let label = '';
    if (state.view === 'western') {
      const c = WEST_COURSES.find((x) => x.id === state.activeWestId);
      label = c ? `西医全书 · ${c.title}` : '西医全书';
    } else if (state.view === 'tcm') {
      const c = TCM_COURSES.find((x) => x.id === state.activeTcmId);
      label = c ? `中医全书 · ${c.title}` : '中医全书';
    } else if (state.view === 'meridians') {
      const mp = { atlas361: '十四正经361穴', chenwu: '陈玉琴×吴清忠循经指压', dongshi: '50大董氏奇穴', ziwu: '子午流注与特定穴', all435: '435穴全库总搜', pedholo: '小儿推拿与全息止痛' };
      label = `经络总馆 · ${mp[state.meridianTab] || '总馆'}`;
    } else if (state.view === 'rehab') {
      const rp = { muscles: '全身60块核心肌肉人形图解', sim: '可拖动动作肌肉模拟与206骨力线', exercises: '全身康复动作路线处方库', neuro: '神经系统图解与神经松动', central: '中枢康复与迷走神经调控', schools: '九大流派与FMS评估' };
      label = `运动神经总馆 · ${rp[state.rehabTab] || '总馆'}`;
    } else if (state.view === 'tongue') {
      const tgp = { overview: '总纲九宫排雷', body: '舌质全谱32项', coating: '舌苔与舌下络脉', clinical: '18复合实战与30方', special: '小儿与10大慢病', classics: '7部古籍危候歌诀', lab: '四维模拟与12题考场' };
      label = `舌诊全图谱总馆 · ${tgp[state.tongueTab] || '总馆'}`;
    } else if (state.view === 'classics') {
      const cp = { wuyun: `五运六气(${state.wuyunYear}年)`, jingfang: '仲景经方112首', ancient: '历代古籍藏经阁与四大补遗', external: '中医六大外治', study: '家庭健康档案与医学书房' };
      label = `经方运气 · ${cp[state.classicsTab] || '总馆'}`;
    } else if (state.view === 'tools') {
      const tp = { imaging: '检查报告白话翻译与防筛', dualtrack: '24慢病中西同屏对照', diet: '16慢病红黄绿灯饮食', drugsafety: '中西药冲突避坑', firstaid: '家庭急症分诊', otc: '80种中成药避坑', tongue: '舌诊自检与28脉', labcalc: '化验单交互判读', triage: '医院智能导诊', calc: '西医临床计算器', checkup: '体检异常速查', constitution: '九种体质测评', tcmguide: '辨证选方选穴', exam: '全站模拟考场' };
      label = `工具实验室 · ${tp[state.activeToolTab] || '全科词典'}`;
    } else if (state.view === 'qbank') {
      label = '医学高频考点刷题库 (3002题)';
    } else return;
    state.progress.lastVisited = { label, hash: buildHashFromState() };
    saveProgress();
  }

  function navigate(view, options = {}) {
    if (window.AUDIO_WELLNESS) window.AUDIO_WELLNESS.stopAllAudio();
    if (window.BIOMECH_SIM) { window.BIOMECH_SIM.stopAutoPlay(); state.simPlaying = false; }
    state.view = view;
    if (view === 'western' && options.courseId) {
      if (state.activeWestId !== options.courseId) state.activeSectionIdx = 0;
      state.activeWestId = options.courseId;
    }
    if (view === 'tcm' && options.courseId) {
      if (state.activeTcmId !== options.courseId) state.activeSectionIdx = 0;
      state.activeTcmId = options.courseId;
    }
    if (options.anchorId && /^sec-.+-(\d+)$/.test(options.anchorId)) {
      state.activeSectionIdx = Number(options.anchorId.match(/-(\d+)$/)[1]);
    }
    if (options.courseTab) state.courseTab = options.courseTab;
    else if (options.courseId) state.courseTab = 'textbook';
    if (view === 'tools' && options.toolTab) state.activeToolTab = options.toolTab;
    if (view === 'meridians') {
      if (options.meridianTab) state.meridianTab = options.meridianTab;
      if (options.meridianId) state.activeMeridianId = options.meridianId;
    }
    if (view === 'rehab' && options.rehabTab) state.rehabTab = options.rehabTab;
    if (view === 'tongue' && options.tongueTab) state.tongueTab = options.tongueTab;
    if (view === 'classics' && options.classicsTab) state.classicsTab = options.classicsTab;
    if (view === 'qbank' && options.mode) state.qbank.mode = options.mode;
    if (view === 'qbank' && options.cat) state.qbank.cat = options.cat;
    if (view === 'ima' && options.filter) state.imaFilterSystem = options.filter;
    state.mobileSidebarOpen = false;
    setTheme(view);
    updateNavHighlight();
    syncUrlHash();
    const needGroup = (view === 'tools' && state.activeToolTab === 'exam') ? 'exam' : view;
    ensureGroupThenRender(needGroup, {
      onDone: () => {
        recordLastVisited();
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
    });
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
      { src: 'assets/images/west-maternal-fetal.jpg', title: '孕期胎儿发育与产后盆底修复', sys: 'western', tag: '西医 · 妇幼', courseId: 'west-maternal-peds' },
      { src: 'assets/images/west-sports-joint-rehab.jpg', title: '运动医学关节韧带与体态力线', sys: 'western', tag: '西医 · 运动', courseId: 'west-sports-posture' },
      { src: 'assets/images/west-sleep-brain-aging.jpg', title: '睡眠脑电节律与老年认知保护', sys: 'western', tag: '西医 · 睡眠', courseId: 'west-geriatrics-sleep' },
      { src: 'assets/images/west-precision-genetics.jpg', title: '精准基因测序与CAR-T免疫图', sys: 'western', tag: '西医 · 精准', courseId: 'west-genetics-precision' },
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
      { src: 'assets/images/tcm-abdominal-pulse.jpg', title: '三部脉诊与经方八大腹诊图', sys: 'tcm', tag: '中医 · 四诊', courseId: 'tcm-pulse-tongue-diag' },
      { src: 'assets/images/tcm-nanjing-pulse.jpg', title: '难经81难与针灸歌赋绝学长卷', sys: 'tcm', tag: '中医 · 难经', courseId: 'tcm-nanjing-acuges' },
      { src: 'assets/images/tcm-solar-terms-wheel.jpg', title: '二十四节气九体质食养导引图', sys: 'tcm', tag: '中医 · 节气', courseId: 'tcm-constitution-solar' },
      { src: 'assets/images/tcm-bonesetting-spine.jpg', title: '中医正骨理筋与脊柱对齐图谱', sys: 'tcm', tag: '中医 · 正骨', courseId: 'tcm-bonesetting-fascia' },
      { src: 'assets/images/tcm-baidamingyi-scroll.jpg', title: '古今百大名医诊室药案传承卷', sys: 'tcm', tag: '中医 · 百案', courseId: 'tcm-hundred-cases' },
      { src: 'assets/images/tcm-meridian-361-atlas.jpg', title: '十四正经361穴三视图铜人长卷', sys: 'meridians', tag: '经络 · 361穴', meridianTab: 'atlas361' },
      { src: 'assets/images/tcm-chen-wu-acupuressure.jpg', title: '敲胆经与压心包经循经指压图', sys: 'meridians', tag: '指压 · 一式三招', meridianTab: 'chenwu' },
      { src: 'assets/images/tcm-wuyun-liuqi-cosmos.jpg', title: '五运六气天人圆运动星官长卷', sys: 'classics', tag: '运气 · 排盘', classicsTab: 'wuyun' },
      { src: 'assets/images/tcm-jingfang-herb-scroll.jpg', title: '仲景经方药秤陶罐与九味本草', sys: 'classics', tag: '经方 · 112方', classicsTab: 'jingfang' },
      { src: 'assets/images/tcm-five-tones-moxa.jpg', title: '古琴五音情志与艾灸刮痧拔罐', sys: 'classics', tag: '外治 · 五音', classicsTab: 'external' },
      { src: 'assets/images/west-firstaid-cpr-home.jpg', title: '家庭急救CPR·药箱·海姆立克图', sys: 'firstaid', tag: '急救 · 分诊' },
      { src: 'assets/images/tcm-otc-medicine-cabinet.jpg', title: '家庭常备80种经典OTC中成药匣', sys: 'otc', tag: '中成药 · 避坑' },
      { src: 'assets/images/tcm-tongue-pulse-craft.jpg', title: '中医望舌四维自检与三指切脉图', sys: 'tongue', tag: '四诊 · 舌脉' },
      { src: 'assets/images/west-lab-triage-guide.jpg', title: '常见化验单判读与医院智能导诊', sys: 'labcalc', tag: '检验 · 导诊' },
      { src: 'assets/images/meridian-real-lr.jpg', title: '足厥阴肝经·写实真人循行图', sys: 'meridians', tag: '真人 · 肝经', meridianTab: 'atlas361', meridianId: 'LR' },
      { src: 'assets/images/meridian-real-gb.jpg', title: '足少阳胆经·写实真人敲胆经图', sys: 'meridians', tag: '真人 · 胆经', meridianTab: 'atlas361', meridianId: 'GB' },
      { src: 'assets/images/meridian-real-bl.jpg', title: '足太阳膀胱经·写实真人双背俞图', sys: 'meridians', tag: '真人 · 膀胱经', meridianTab: 'atlas361', meridianId: 'BL' },
      { src: 'assets/images/meridian-real-st.jpg', title: '足阳明胃经·写实真人正面循行图', sys: 'meridians', tag: '真人 · 胃经', meridianTab: 'atlas361', meridianId: 'ST' },
      { src: 'assets/images/meridian-real-lu.jpg', title: '手太阴肺经·写实真人手臂循行图', sys: 'meridians', tag: '真人 · 肺经', meridianTab: 'atlas361', meridianId: 'LU' },
      { src: 'assets/images/meridian-real-gv.jpg', title: '督脉脊柱中线·写实真人循行图', sys: 'meridians', tag: '真人 · 督脉', meridianTab: 'atlas361', meridianId: 'GV' },
      { src: 'assets/images/real-pediatric-tuina-hand.jpg', title: '小儿推拿真人手掌与手背特写图', sys: 'meridians', tag: '真人 · 儿推', meridianTab: 'pedholo' },
      { src: 'assets/images/real-abdomen-nine-zones.jpg', title: '仲景经方十腹证真人九区触诊图', sys: 'classics', tag: '真人 · 腹诊', classicsTab: 'ancient' },
      { src: 'assets/images/real-zhuyu-body-circulation.jpg', title: '《医林改错》全身五区活血真人图', sys: 'classics', tag: '真人 · 逐瘀', classicsTab: 'ancient' },
      { src: 'assets/images/real-tcm-ancient-library.jpg', title: '中华历代中医古籍藏经阁(169部)', sys: 'classics', tag: '古籍 · 169部', classicsTab: 'ancient' },
      { src: 'assets/images/real-decoction-pot-herbs.jpg', title: '传统砂锅煎药与60味特殊煎法图', sys: 'classics', tag: '实拍 · 煎药', classicsTab: 'ancient' },
      { src: 'assets/images/real-imaging-report-clinic.jpg', title: 'CT/B超/胃肠镜吓人术语白话翻译', sys: 'imaging', tag: '报告 · 防筛' },
      { src: 'assets/images/real-dual-track-clinic.jpg', title: '24大慢病中西医同病同屏对照卡', sys: 'dualtrack', tag: '中西 · 同屏' },
      { src: 'assets/images/real-disease-diet-plate.jpg', title: '16大慢病每日三餐红黄绿灯膳食', sys: 'diet', tag: '膳食 · 三灯' },
      { src: 'assets/images/real-baduanjin-1-4.jpg', title: '八段锦全套八式·真人示范跟练', sys: 'classics', tag: '真人 · 八段锦', classicsTab: 'external' },
      { src: 'assets/images/real-firstaid-cpr.jpg', title: '成人胸外按压CPR·真人救命体位', sys: 'firstaid', tag: '真人 · CPR' },
      { src: 'assets/images/real-firstaid-heimlich-adult.jpg', title: '海姆立克气道异物·真人急救图', sys: 'firstaid', tag: '真人 · 急救' },
      { src: 'assets/images/real-chenwu-gallbladder.jpg', title: '陈玉琴坐姿敲胆经·真人动作示范', sys: 'meridians', tag: '真人 · 敲胆经', meridianTab: 'chenwu' }
    ];

    const lv = state.progress && state.progress.lastVisited;
    const coreAtlases = [
      { src: 'assets/images/west-anatomy-musculoskeletal.jpg', title: '系统解剖 · 全身深浅肌群', sys: 'western', tag: '西医 · 解剖', courseId: 'west-anatomy' },
      { src: 'assets/images/meridian-real-gb.jpg', title: '足少阳胆经 · 真人循行图', sys: 'meridians', tag: '经络 · 实拍', meridianTab: 'atlas361', meridianId: 'GB' },
      { src: 'assets/images/tongue-real-master-atlas.jpg', title: '九大核心舌象 · 真实实拍', sys: 'tongue', tag: '舌诊 · 实拍' },
      { src: 'assets/images/rehab-muscles-shoulder-back.jpg', title: '肩胸与上背肌群分层解剖', sys: 'rehab', tag: '康复 · 解剖', rehabTab: 'muscles' }
    ];

    return `
      ${lv && lv.hash ? `
        <div class="resume-read-bar">
          <div>📖 <strong>继续上次阅读：</strong>${escHtml(lv.label)}</div>
          <button class="btn-outline" style="padding:5px 12px;font-size:12.5px;" data-resume-hash="${escHtml(lv.hash)}">继续精读 →</button>
        </div>
      ` : ''}

      <header class="p-page-header" style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <h1 style="margin:0;">岐黄 · 协和 医学全科图文典藏</h1>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-outline" data-go-view="guide">📖 30秒使用指南</button>
            <button class="btn-outline" data-open-search="1">🔍 全站秒搜</button>
          </div>
        </div>
      </header>

      <!-- 一、六大医学核心殿堂（3 列柔和马卡龙卡片） -->
      <h2 class="p-sec-heading">医学核心体系与专馆导航</h2>
      <section class="p-grid-3" style="margin-bottom:22px;">
        <article class="p-card p-theme-blue">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">🩺</span><strong>现代医学全书（${S.westCount}科）</strong></div>
            <span class="p-card-badge">协和/北医体系</span>
          </div>
          <div class="p-card-body">
            <ul class="p-bullets">
              <li><strong>基础到临床：</strong>解剖、生理、病理、药理直通内外妇儿与专科</li>
              <li><strong>实用技能：</strong>心电/CT 读片、ICU 血气与临床抗菌谱用药</li>
              <li><strong>慢病与前沿：</strong>高血压/糖尿病路径、妇幼儿科、睡眠与基因</li>
            </ul>
            <div class="p-card-footer">
              <button class="btn-outline" data-go-view="western">进入西医全书 →</button>
            </div>
          </div>
        </article>

        <article class="p-card p-theme-mint">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">🌿</span><strong>传统医学全书（${S.tcmCount}科）</strong></div>
            <span class="p-card-badge">北中医×经典</span>
          </div>
          <div class="p-card-body">
            <ul class="p-bullets">
              <li><strong>四大基石：</strong>中基、中诊、中药、方剂系统打牢辨证底盘</li>
              <li><strong>经典原典：</strong>内经、伤寒 398 条、金匮、温病与《人纪》精注</li>
              <li><strong>实战专修：</strong>50 经典合方、百大名医医案、九体质与正骨</li>
            </ul>
            <div class="p-card-footer">
              <button class="btn-outline" data-go-view="tcm">进入中医全书 →</button>
            </div>
          </div>
        </article>

        <article class="p-card p-theme-peach">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">🧭</span><strong>经络腧穴总馆（${S.totalAcupoints}穴）</strong></div>
            <span class="p-card-badge">15经真人实拍</span>
          </div>
          <div class="p-card-body">
            <ul class="p-bullets">
              <li><strong>国标全穴：</strong>十四正经 ${S.std361Count} 穴配 15 经真人循行与奇穴</li>
              <li><strong>循经指压：</strong>陈玉琴×吴清忠敲胆经、早睡与压心包经拆解</li>
              <li><strong>特色针推：</strong>50 大董氏奇穴、实时子午流注与小儿推拿</li>
            </ul>
            <div class="p-card-footer">
              <button class="btn-outline" data-go-meridian="atlas361">进入经络总馆 →</button>
              <button class="btn-outline" data-go-meridian="chenwu">循经指压</button>
            </div>
          </div>
        </article>

        <article class="p-card p-theme-sky">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">🏃</span><strong>运动肌肉与神经（60肌）</strong></div>
            <span class="p-card-badge">可拖拽模拟</span>
          </div>
          <div class="p-card-body">
            <ul class="p-bullets">
              <li><strong>60 块核心肌：</strong>骨骼人形高亮定位＋起止点、激痛点与拉伸</li>
              <li><strong>8 大拖拽模拟：</strong>拖动关节实时显示主动发力与拮抗拉长肌</li>
              <li><strong>神经定位：</strong>手麻腿麻 31 脊神经反查、周围神经滑行与 FMS</li>
            </ul>
            <div class="p-card-footer">
              <button class="btn-outline" data-go-rehab="muscles">进入运动神经 →</button>
              <button class="btn-outline" data-go-rehab="sim">拖拽模拟</button>
            </div>
          </div>
        </article>

        <article class="p-card p-theme-rose">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">👅</span><strong>中医舌诊全图谱（41实拍）</strong></div>
            <span class="p-card-badge">真实临床照</span>
          </div>
          <div class="p-card-body">
            <ul class="p-bullets">
              <li><strong>真图对照：</strong>41 幅真实医院实拍涵盖舌质 32 项、苔色与舌下络脉</li>
              <li><strong>10 组同屏 PK：</strong>血虚vs阳虚、腐苔vs鹅口疮、8 大口腔病鉴别</li>
              <li><strong>全周期实战：</strong>18 复合模型、30 方速查、小儿/女性/中老年自查</li>
            </ul>
            <div class="p-card-footer">
              <button class="btn-outline" data-go-tongue="overview">进入舌诊图谱 →</button>
              <button class="btn-outline" data-go-tongue="compare">10组真图PK</button>
            </div>
          </div>
        </article>

        <article class="p-card p-theme-lav">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">☯</span><strong>经方运气 · 古籍 · 书房</strong></div>
            <span class="p-card-badge">112方×169典籍</span>
          </div>
          <div class="p-card-body">
            <ul class="p-bullets">
              <li><strong>五运六气：</strong>1900–2100 年实时排盘与陈无择 16 首三因司天方</li>
              <li><strong>仲景经方：</strong>112 首经方演化树、汉制四派剂量实时克数换算</li>
              <li><strong>藏经阁与档案：</strong>169 部历代古籍精读与本地家庭健康档案</li>
            </ul>
            <div class="p-card-footer">
              <button class="btn-outline" data-go-classics="wuyun">五运六气</button>
              <button class="btn-outline" data-go-classics="jingfang">112 经方</button>
              <button class="btn-outline" data-go-classics="study">健康档案</button>
            </div>
          </div>
        </article>
      </section>

      <!-- 二、今日天时养生 × 居家实用工具（2 列柔和卡片） -->
      <h2 class="p-sec-heading">今日养生仪表盘 × 日常高频实用工具</h2>
      <section class="p-grid-2" style="margin-bottom:22px;">
        <div>
          ${window.CLASSICS_ENGINE && window.CLASSICS_ENGINE.renderTodayWellnessWidget ? window.CLASSICS_ENGINE.renderTodayWellnessWidget({ DATA, state, ALL_385_POINTS }) : ''}
        </div>
        <article class="p-card p-theme-blue">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">🧰</span><strong>看病 · 吃药 · 饮食避坑工具箱（${S.totalDict}词条）</strong></div>
            <button class="btn-outline" style="padding:3px 10px;font-size:12px;" data-go-view="tools">全部工具 →</button>
          </div>
          <div class="p-card-body">
            <div class="home-tools-clean-grid">
              <button class="home-tool-chip" data-go-tool="imaging"><strong>🩻 报告白话翻译</strong><span>58 项 CT/B超术语红绿灯</span></button>
              <button class="home-tool-chip" data-go-tool="dualtrack"><strong>⚖️ 24 慢病中西对照</strong><span>左西医规范 × 右中医调理</span></button>
              <button class="home-tool-chip" data-go-tool="diet"><strong>🥗 16 慢病饮食三灯</strong><span>绿/黄/红灯与一日食单</span></button>
              <button class="home-tool-chip" data-go-tool="drugsafety"><strong>🛡️ 用药冲突扫雷</strong><span>十八反 × 36组中西药禁忌</span></button>
              <button class="home-tool-chip" data-go-tool="firstaid"><strong>🏥 家庭急症分诊</strong><span>12危急场景 + CPR节拍器</span></button>
              <button class="home-tool-chip" data-go-tool="otc"><strong>💊 80 种中成药避坑</strong><span>查经方源头与隐形西药</span></button>
              <button class="home-tool-chip" data-go-tool="labcalc"><strong>🧪 化验单与智能导诊</strong><span>血常规/两对半与挂号准备</span></button>
              <button class="home-tool-chip" data-go-view="qbank"><strong>📝 高频考点刷题库 (${S.quizzes}题)</strong><span>顺刷/背题/重点/错题本</span></button>
            </div>
          </div>
        </article>
      </section>

      <!-- 三、必要核心图谱精选（仅展示 4 张最必要代表图；其余全站图谱按需展开） -->
      <section class="p-card p-theme-mint">
        <div class="p-card-head">
          <div class="p-card-title-row"><span class="p-card-icon">🖼️</span><strong>精选必要医学图谱（点击直达对应专馆或放大细看）</strong></div>
          <button class="btn-outline" style="padding:3px 11px;font-size:12px;" data-toggle-home-gallery="1">
            ${state.homeGalleryOpen ? '收起全站图谱目录 ▴' : `按类浏览全部 ${featuredAtlases.length} 幅图谱 ▾`}
          </button>
        </div>
        <div class="p-card-body">
          <div class="atlas-gallery" style="margin-bottom:${state.homeGalleryOpen ? '16px' : '0'};">
            ${coreAtlases.map((item) => `
              <div class="atlas-thumb" ${item.meridianId ? `data-jump-meridian="${item.meridianId}"` : (item.sys === 'tongue' ? `data-go-tongue="overview"` : (item.sys === 'rehab' ? `data-go-rehab="${item.rehabTab}"` : `data-jump-system="${item.sys}" data-jump-course="${item.courseId}"`))}>
                <img src="${item.src}" alt="${escHtml(item.title)}" loading="lazy" />
                <div class="atlas-thumb-meta">
                  <div class="atlas-thumb-title">${escHtml(item.title)}</div>
                </div>
              </div>
            `).join('')}
          </div>

          ${state.homeGalleryOpen ? (() => {
            const atlasGroups = [
              { id: 'real', label: '真人经络 & 动作实拍', filter: (it) => /真人|实拍/.test(it.tag) || it.src.includes('meridian-real') || it.src.includes('real-') },
              { id: 'western', label: '西医解剖与影像', filter: (it) => it.sys === 'western' },
              { id: 'tcm', label: '中医工笔与本草', filter: (it) => it.sys === 'tcm' },
              { id: 'tools', label: '专题与膳食急救', filter: (it) => !['western', 'tcm'].includes(it.sys) && !it.src.includes('meridian-real') && !it.src.includes('real-') }
            ];
            const curCat = atlasGroups.find((g) => g.id === state.homeAtlasCat) || atlasGroups[0];
            const matchedAtlases = featuredAtlases.filter(curCat.filter);
            const shownAtlases = state.homeAtlasShowAll ? matchedAtlases : matchedAtlases.slice(0, 8);
            return `
              <div style="border-top:1px solid var(--border);padding-top:14px;">
                <div class="chip-group" style="margin-bottom:12px;">
                  ${atlasGroups.map((g) => `<button class="chip ${curCat.id === g.id ? 'active' : ''}" data-home-atlas-cat="${g.id}">${g.label} (${featuredAtlases.filter(g.filter).length})</button>`).join('')}
                </div>
                <div class="atlas-gallery">
                  ${shownAtlases.map(item => `
                    <div class="atlas-thumb" ${item.meridianId ? `data-jump-meridian="${item.meridianId}"` : (item.sys === 'meridians' ? `data-go-meridian="${item.meridianTab}"` : (item.sys === 'classics' ? `data-go-classics="${item.classicsTab}"` : (['firstaid', 'otc', 'tongue', 'labcalc', 'triage', 'imaging', 'dualtrack', 'diet'].includes(item.sys) ? `data-go-tool="${item.sys}"` : `data-jump-system="${item.sys}" data-jump-course="${item.courseId}"`)))}>
                      <img src="${item.src}" alt="${escHtml(item.title)}" loading="lazy" onerror="this.closest('.atlas-thumb').style.display='none'" />
                      <div class="atlas-thumb-meta">
                        <div class="atlas-thumb-title">${escHtml(item.title)}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
                ${matchedAtlases.length > 8 ? `
                  <div style="text-align:center;margin-top:12px;">
                    <button class="btn-outline" data-home-atlas-more="1">${state.homeAtlasShowAll ? '收起至 8 幅 ▴' : `展开其余 ${matchedAtlases.length - 8} 幅 ▾`}</button>
                  </div>
                ` : ''}
              </div>
            `;
          })() : ''}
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
        <div class="p-grid-2">
          ${(dd.coreTopics || []).map((tp, idx) => {
            const pThemes = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];
            const shortT = (s) => {
              const c = String(s || '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
              const f = c.split(/[。！？；]/)[0] || c;
              return escHtml(f.length > 42 ? f.slice(0, 41) + '…' : f);
            };
            return `
              <article class="p-card p-theme-${pThemes[idx % pThemes.length]}">
                <div class="p-card-head">
                  <div class="p-card-title-row"><span class="p-card-icon">🔬</span><strong>专题 ${idx + 1}：${escHtml(tp.title)}</strong></div>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>机制：</strong>${shortT(tp.mechanism)}</li>
                    <li><strong>误区：</strong>${shortT(tp.pitfalls)}</li>
                    <li><strong>抓手：</strong>${shortT(tp.clinicalTip)}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开完整机制深拆、误区与实战抓手 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>【底层机制深拆】</strong>${fmtRich(tp.mechanism)}</div>
                      <div style="margin-top:6px;color:#9a3412;"><strong>【临床高频误区】</strong>${fmtRich(tp.pitfalls)}</div>
                      <div style="margin-top:6px;color:#14532d;"><strong>【一线实战抓手】</strong>${fmtRich(tp.clinicalTip)}</div>
                    </div>
                  </details>
                </div>
              </article>
            `;
          }).join('')}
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
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h2>${isWest ? '现代医学 · 协和/北医体系' : '传统医学 · 北中医体系'}</h2>
              <button class="sidebar-close-mobile" id="closeMobileDrawerBtn" aria-label="关闭学科目录">✕</button>
            </div>
            <p>七阶段全覆盖（共 ${courses.length} 门学科）</p>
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
              ${hasDeepDive ? `<span class="badge badge-deepdive">🔬 含深挖专题 + 自测题库</span>` : ''}
            </div>
            <div class="article-title-row">
              <div>
                <h1>${escHtml(course.title)}</h1>
                <p class="article-subtitle">${escHtml(course.subtitle)}</p>
              </div>
              <div class="article-actions">
                <button class="btn-outline" data-speak-article="${escHtml(course.title)}" title="使用中文语音朗读本页正文">🔊 听书</button>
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

            ${state.courseTab === 'textbook' && sections.length > 0 ? `
              <!-- 🗺️ 本科全景交互式思维导图（点击分支直接翻章！） -->
              ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderCourseMindmap(course, state.activeSectionIdx, isWest, state.mindmapCollapsed) : ''}

              <!-- 📑 一章一页翻书切换栏 × 零删字阅读模式切换 -->
              <div class="chapter-control-bar">
                <div class="chapter-tabs-scroll">
                  ${sections.map((sec, idx) => {
                    const shortT = window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.shortHeading(sec.heading) : sec.heading;
                    return `
                      <button class="chapter-tab-pill ${state.activeSectionIdx === idx ? 'active' : ''}" data-select-section="${idx}" title="${escHtml(sec.heading)}">
                        <span class="ct-num">${idx + 1}</span>
                        <span>${escHtml(shortT.slice(0, 12))}${shortT.length > 12 ? '…' : ''}</span>
                      </button>
                    `;
                  }).join('')}
                  ${(course.visuals || []).length ? `
                    <button class="chapter-tab-pill ${state.activeSectionIdx === 'visuals' ? 'active' : ''}" data-select-section="visuals">
                      🖼️ 本科图谱 (${(course.visuals || []).length})
                    </button>
                  ` : ''}
                  <button class="chapter-tab-pill ${state.activeSectionIdx === 'all' ? 'active' : ''}" data-select-section="all" title="一次性展开全部章节（适合打印PDF或通篇对照）">
                    📑 全章展开
                  </button>
                </div>
                <div class="read-mode-switch" role="group" aria-label="正文阅读密度切换">
                  <button class="rm-btn ${state.courseReadMode !== 'full' ? 'active' : ''}" data-read-mode="cards" title="精炼卡片模式，点下方可展开完整原文">✨ 精炼卡片版</button>
                  <button class="rm-btn ${state.courseReadMode === 'full' ? 'active' : ''}" data-read-mode="full" title="一次性展开全部完整原文正文">📖 展开完整原文</button>
                </div>
              </div>
            ` : ''}
          </div>

          ${state.courseTab === 'deepdive' && hasDeepDive ? renderDeepDivePanel(course) : (() => {
            const visualsList = course.visuals || [];
            const secMode = state.activeSectionIdx;
            const isValidNum = typeof secMode === 'number' && secMode >= 0 && secMode < sections.length;
            const activeIdx = secMode === 'visuals' || secMode === 'all' ? secMode : (isValidNum ? secMode : 0);

            const renderVisualItem = (v) => {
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
            };

            const renderOneSection = (sec, sIdx) => {
              const cases = [
                ...(sec.caseStudy ? [sec.caseStudy] : []),
                ...(Array.isArray(sec.caseStudies) ? sec.caseStudies : [])
              ];
              return `
                <section class="content-section section-anchor" id="sec-${course.id}-${sIdx}">
                  <div class="sec-title-banner">
                    <span class="sec-num-badge">第 ${sIdx + 1} / ${sections.length} 章</span>
                    <h2>${escHtml(sec.heading)}</h2>
                  </div>
                  ${sec.lead ? `<p class="section-lead">${fmtRich(sec.lead)}</p>` : ''}

                  <!-- ⚡ 章首 10 秒看懂逻辑流程图 ＋ 骨架总结整理卡 -->
                  ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderChapterSummaryCard(sec, sIdx, isWest) : ''}

                  ${sec.paragraphs && sec.paragraphs.length ? (
                    window.MINDMAP_ENGINE
                      ? window.MINDMAP_ENGINE.renderEnhancedProse(sec.paragraphs, state.courseReadMode, `${course.id}-${sIdx}`)
                      : `<div class="textbook-prose">${sec.paragraphs.map((p) => `<p>${fmtRich(p)}</p>`).join('')}</div>`
                  ) : ''}

                  ${sec.classics && sec.classics.length ? `
                    <div class="sec-subblock-title">📜 经典原典精译与临证心法（${sec.classics.length} 条）</div>
                    <div class="p-grid-2">
                      ${sec.classics.map((cl, ci) => {
                        const pThemes = ['peach', 'mint', 'blue', 'lav', 'sky', 'rose'];
                        const origTxt = String(cl.original || cl.quote || '');
                        const isFullMode = state.courseReadMode === 'full';
                        const shortO = origTxt.replace(/\*\*/g, '').slice(0, 44) + (origTxt.replace(/\*\*/g, '').length > 44 ? '…' : '');
                        const shortTr = String(cl.translation || cl.clinical || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 42);
                        return `
                          <article class="p-card p-theme-${pThemes[ci % pThemes.length]}">
                            <div class="p-card-head">
                              <div class="p-card-title-row"><span class="p-card-icon">📜</span><strong>${escHtml(cl.source || '经典条文')}</strong></div>
                            </div>
                            <div class="p-card-body">
                              ${!isFullMode ? `
                                <ul class="p-bullets">
                                  <li><strong>原文：</strong>${escHtml(shortO)}</li>
                                  ${shortTr ? `<li><strong>要义：</strong>${escHtml(shortTr)}</li>` : ''}
                                </ul>
                              ` : ''}
                              <details class="p-raw-drawer" ${isFullMode ? 'open' : ''}>
                                <summary>${isFullMode ? '原典全文与临证心法' : '展开原文、白话精译与临证心法 ▾'}</summary>
                                <div class="p-raw-body">
                                  <div class="classic-original">${fmtRich(origTxt)}</div>
                                  ${cl.translation ? `<div style="margin-top:5px;"><strong>【白话精译】</strong>${fmtRich(cl.translation)}</div>` : ''}
                                  ${cl.note ? `<div style="margin-top:5px;"><strong>【经义精解】</strong>${fmtRich(cl.note)}</div>` : ''}
                                  ${cl.clinical ? `<div style="margin-top:5px;color:#14532d;"><strong>【临证心法】</strong>${fmtRich(cl.clinical)}</div>` : ''}
                                </div>
                              </details>
                            </div>
                          </article>
                        `;
                      }).join('')}
                    </div>
                  ` : ''}

                  ${sec.steps && sec.steps.length ? `
                    <div class="sec-subblock-title">🧭 标准化临床操作 / 思维步骤</div>
                    <ol class="steps-list">
                      ${sec.steps.map((st, i) => `
                        <li><span class="step-num">${i + 1}</span><span>${fmtRich(st)}</span></li>
                      `).join('')}
                    </ol>
                  ` : ''}

                  ${sec.table ? `
                    ${sec.table.title ? `<div class="extra-table-title">📊 ${escHtml(sec.table.title)}</div>` : ''}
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
                    ${et.title ? `<div class="extra-table-title">📊 ${escHtml(et.title)}</div>` : ''}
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

                  ${cases.length ? `
                    <div class="sec-subblock-title">🩺 典型临床病例 / 经方医案剖析（${cases.length} 宗）</div>
                    <div class="p-grid-2">
                      ${cases.map((cs, csi) => {
                        const pThemes = ['mint', 'blue', 'sky', 'peach', 'lav', 'rose'];
                        const isFullMode = state.courseReadMode === 'full';
                        const sumA = String(cs.patient || cs.scenario || cs.presentation || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 42);
                        const sumB = String(cs.diagnosis || cs.treatment || cs.takeaway || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 42);
                        return `
                          <article class="p-card p-theme-${pThemes[csi % pThemes.length]}">
                            <div class="p-card-head">
                              <div class="p-card-title-row"><span class="p-card-icon">🩺</span><strong>${escHtml(cs.title || '临床案例')}</strong></div>
                            </div>
                            <div class="p-card-body">
                              ${!isFullMode ? `
                                <ul class="p-bullets">
                                  ${sumA ? `<li><strong>病史情境：</strong>${escHtml(sumA)}</li>` : ''}
                                  ${sumB ? `<li><strong>辨治启示：</strong>${escHtml(sumB)}</li>` : ''}
                                </ul>
                              ` : ''}
                              <details class="p-raw-drawer" ${isFullMode ? 'open' : ''}>
                                <summary>${isFullMode ? '完整病案与推理细节' : '展开完整病史、四诊与处方全案 ▾'}</summary>
                                <div class="p-raw-body">
                                  ${cs.patient ? `<div><strong>【患者主诉与病史】</strong>${fmtRich(cs.patient)}</div>` : ''}
                                  ${cs.scenario ? `<div style="margin-top:4px;"><strong>【临床情境与检查】</strong>${fmtRich(cs.scenario)}</div>` : ''}
                                  ${cs.presentation ? `<div style="margin-top:4px;"><strong>【病史与四诊/检查】</strong>${fmtRich(cs.presentation)}</div>` : ''}
                                  ${cs.exam ? `<div style="margin-top:4px;"><strong>【体格检查 / 四诊舌脉】</strong>${fmtRich(cs.exam)}</div>` : ''}
                                  ${cs.diagnosis ? `<div style="margin-top:4px;"><strong>【临床诊断与辨证】</strong>${fmtRich(cs.diagnosis)}</div>` : ''}
                                  ${cs.analysis ? `<div style="margin-top:4px;"><strong>【鉴别与病机推理】</strong>${fmtRich(cs.analysis)}</div>` : ''}
                                  ${cs.treatment ? `<div style="margin-top:4px;"><strong>【治法与处方方案】</strong>${fmtRich(cs.treatment)}</div>` : ''}
                                  ${cs.management ? `<div style="margin-top:4px;"><strong>【规范处置与转归】</strong>${fmtRich(cs.management)}</div>` : ''}
                                  ${cs.plan ? `<div style="margin-top:4px;"><strong>【诊疗方案与转归】</strong>${fmtRich(cs.plan)}</div>` : ''}
                                  ${cs.outcome ? `<div style="margin-top:4px;"><strong>【复诊效验与转归】</strong>${fmtRich(cs.outcome)}</div>` : ''}
                                  ${cs.takeaway ? `<div style="margin-top:4px;color:#14532d;"><strong>【核心临床启示】</strong>${fmtRich(cs.takeaway)}</div>` : ''}
                                </div>
                              </details>
                            </div>
                          </article>
                        `;
                      }).join('')}
                    </div>
                  ` : ''}

                  ${sec.pearl ? `
                    <div class="pearl-box"><strong>💡 本章核心心法复盘：</strong>${fmtRich(sec.pearl)}</div>
                  ` : ''}
                </section>
              `;
            };

            let mainContentHtml = '';
            if (activeIdx === 'visuals') {
              mainContentHtml = visualsList.length ? visualsList.map(renderVisualItem).join('') : '<div class="info-card">本学科暂无独立图谱，请切回章节精读。</div>';
            } else if (activeIdx === 'all') {
              mainContentHtml = visualsList.map(renderVisualItem).join('') + sections.map((sec, idx) => renderOneSection(sec, idx)).join('');
            } else {
              // 默认单章清爽翻书模式：首章配一张精巧首图预览条（支持放大或切至全部图谱），避免满屏拖长
              const firstVisual = (activeIdx === 0 && visualsList.length) ? visualsList[0] : null;
              const compactVisualBanner = firstVisual && firstVisual.type === 'image' ? `
                <div class="compact-visual-strip">
                  <img src="${firstVisual.src}" alt="${escHtml(firstVisual.title)}" data-lightbox-img="${firstVisual.src}" data-lightbox-title="${escHtml(firstVisual.title)}" data-lightbox-caption="${escHtml(firstVisual.caption)}" />
                  <div class="compact-visual-info">
                    <span class="badge">🖼️ 本科专属高清教学图谱${visualsList.length > 1 ? `（共 ${visualsList.length} 幅）` : ''}</span>
                    <h3>${escHtml(firstVisual.title)}</h3>
                    <p>${fmtRich(String(firstVisual.caption || '').slice(0, 120))}${String(firstVisual.caption || '').length > 120 ? '…' : ''}</p>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                      <button class="btn-outline" style="padding:5px 12px;font-size:12.5px;" data-lightbox-img="${firstVisual.src}" data-lightbox-title="${escHtml(firstVisual.title)}" data-lightbox-caption="${escHtml(firstVisual.caption)}">🔍 全屏灯箱细看</button>
                      ${visualsList.length > 1 ? `<button class="btn-outline" style="padding:5px 12px;font-size:12.5px;" data-select-section="visuals">🖼️ 查看全部 ${visualsList.length} 幅图谱与矢量图 →</button>` : ''}
                    </div>
                  </div>
                </div>
              ` : '';
              const secObj = sections[activeIdx];
              const chapterPager = sections.length > 1 ? `
                <div class="chapter-flip-bar">
                  <div>
                    ${activeIdx > 0 ? `<button class="btn-outline" data-select-section="${activeIdx - 1}">← 上一章：第 ${activeIdx} 章</button>` : `<span style="font-size:12.5px;color:var(--text-muted);">已是本章首篇</span>`}
                  </div>
                  <div class="chapter-flip-indicator">第 <strong>${activeIdx + 1}</strong> / ${sections.length} 章 · 翻书精读模式</div>
                  <div>
                    ${activeIdx < sections.length - 1
                      ? `<button class="btn-primary ${isWest ? 'btn-west' : 'btn-tcm'}" style="padding:8px 18px;font-size:13.5px;" data-select-section="${activeIdx + 1}">下一章：第 ${activeIdx + 2} 章 →</button>`
                      : (hasDeepDive ? `<button class="btn-primary ${isWest ? 'btn-west' : 'btn-tcm'}" style="padding:8px 18px;font-size:13.5px;" data-course-tab="deepdive">进入本科深挖攻坚 & 自测 →</button>` : '')}
                  </div>
                </div>
              ` : '';
              mainContentHtml = compactVisualBanner + (secObj ? renderOneSection(secObj, activeIdx) : '') + chapterPager;
            }

            return mainContentHtml + (hasDeepDive && activeIdx === 'all' ? `
              <div style="margin:26px 0 12px;padding:18px 20px;border-radius:14px;background:var(--accent-soft);border:1.5px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
                <div>
                  <strong style="color:var(--accent);font-size:15.5px;">学完教材正文，立刻进入「🔬 本科深挖攻坚 & 临床自测」？</strong>
                  <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">含难点机制深拆、高阶鉴别矩阵、生死红线预警与交互式案例自测题。</div>
                </div>
                <button class="btn-primary ${isWest ? 'btn-west' : 'btn-tcm'}" data-course-tab="deepdive" style="padding:10px 18px;font-size:13.5px;">进入本科深挖攻坚 →</button>
              </div>
            ` : '');
          })()}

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

  // 模拟考场随机抽题助手
  function buildExamPool(mode) {
    let allQ = [];
    if (window.QBANK_ENGINE && window.QBANK_ENGINE.getAllQuestions) {
      const full = window.QBANK_ENGINE.getAllQuestions(DATA);
      allQ = full.filter((x) => {
        if (mode === 'western') return x.system === 'western';
        if (mode === 'tcm') return x.system === 'tcm';
        return true;
      });
    } else {
      const addFrom = (courses, sys) => {
        courses.forEach((c) => {
          const dd = DEEP_DIVES[c.id];
          if (!dd || !Array.isArray(dd.quizzes)) return;
          dd.quizzes.forEach((qz, qIdx) => {
            allQ.push({
              uid: `${c.id}::${qIdx}`,
              courseId: c.id,
              courseTitle: c.title,
              system: sys,
              ...qz
            });
          });
        });
      };
      if (mode === 'western') addFrom(WEST_COURSES, 'western');
      else if (mode === 'tcm') addFrom(TCM_COURSES, 'tcm');
      else { addFrom(WEST_COURSES, 'western'); addFrom(TCM_COURSES, 'tcm'); }
    }
    if (mode === 'wrong') {
      const wb = state.progress.wrongBook || {};
      return allQ.filter((x) => wb[x.uid]);
    }
    const copy = [...allQ];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 10);
  }

  // ===================== 3. 全科词典与临床速查库 =====================
  function renderTools() {
    const t = DATA.tools;
    const v2 = DATA.interactiveToolsV2 || { constitutionQuestions: [], constitutionProfiles: {}, checkupItems: [] };
    const tab = state.activeToolTab;
    const nowHour = new Date().getHours();
    let bodyHtml = '';

    if (tab === 'constitution') {
      const qs = v2.constitutionQuestions || [];
      const profs = v2.constitutionProfiles || {};
      const ans = state.constitutionAnswers || {};
      const answeredCount = Object.keys(ans).length;
      const scaleLabels = ['没有(1)', '很少(2)', '有时(3)', '经常(4)', '总是(5)'];
      const scores = {};
      Object.keys(profs).forEach((k) => { scores[k] = { raw: 0, cnt: 0, pct: 0 }; });
      qs.forEach((q) => {
        if (ans[q.id]) {
          scores[q.type].raw += Number(ans[q.id]);
          scores[q.type].cnt += 1;
        }
      });
      Object.keys(scores).forEach((k) => {
        if (scores[k].cnt > 0) {
          scores[k].pct = Math.round(((scores[k].raw - scores[k].cnt) / (scores[k].cnt * 4)) * 100);
        }
      });
      const biased = Object.entries(scores)
        .filter(([k, v]) => k !== 'pinghe' && v.cnt > 0)
        .sort((a, b) => b[1].pct - a[1].pct);
      const topBiased = biased[0];
      let mainKey = 'pinghe';
      if (topBiased && topBiased[1].pct >= 40) mainKey = topBiased[0];
      else if (scores.pinghe && scores.pinghe.cnt > 0 && scores.pinghe.pct < 50 && topBiased) mainKey = topBiased[0];
      const mainProf = profs[mainKey];
      const secondBiased = biased.filter(([k, v]) => k !== mainKey && v.pct >= 45).slice(0, 2);

      bodyHtml = `
        <div class="tcm-guide-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <div>
              <h3 style="margin:0;color:#1b4332;font-size:18px;">🌿 中医九种体质交互测评系统（已完成 ${answeredCount} / ${qs.length} 题）</h3>
              <div style="font-size:13px;color:#57534e;margin-top:4px;">按近一年身体感受点击 1–5 分，每点一题下方实时刷新九维体质得分与专属调养方案：</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="preset-btn" data-const-demo="yangxu">模拟：阳虚痰湿型</button>
              <button class="preset-btn" data-const-demo="qiyu">模拟：气郁阴虚型</button>
              <button class="btn-outline" data-const-reset="1">重置测评</button>
            </div>
          </div>

          <div class="const-quiz-list">
            ${qs.map((q, idx) => `
              <div class="const-q-card">
                <div class="const-q-text">${idx + 1}. ${escHtml(q.text)}</div>
                <div class="const-scale">
                  ${[1, 2, 3, 4, 5].map((v) => `
                    <button class="scale-btn ${ans[q.id] === v ? 'active' : ''}" data-const-q="${q.id}" data-const-val="${v}">${scaleLabels[v - 1]}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          ${answeredCount >= 3 && mainProf ? `
            <div class="match-pattern-card" style="border-left-color:${mainProf.color};">
              <div class="match-pattern-head">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                  <h4 style="margin:0;font-size:17.5px;color:${mainProf.color};">主导体质倾向：${escHtml(mainProf.name)}</h4>
                  <span class="match-score-pill">${escHtml(mainProf.badge)}</span>
                  ${secondBiased.length ? `<span class="badge">兼夹倾向：${secondBiased.map(([k, v]) => `${profs[k].name.split('（')[0]} ${v.pct}%`).join('、')}</span>` : ''}
                </div>
                <button class="btn-outline" data-jump-system="tcm" data-jump-course="${mainProf.courseId}">📖 精读专属调养专馆 →</button>
              </div>
              <div class="const-bar-grid">
                ${Object.entries(profs).map(([k, p]) => `
                  <div class="const-bar-item">
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">
                      <span>${escHtml(p.name.split('（')[0])}</span>
                      <span style="color:${p.color};">${scores[k].pct}%</span>
                    </div>
                    <div class="const-bar-track"><div class="const-bar-fill" style="width:${scores[k].pct}%;background:${p.color};"></div></div>
                  </div>
                `).join('')}
              </div>
              <div class="match-line"><strong>体质核心画像：</strong>${escHtml(mainProf.summary)}</div>
              <div class="match-line" style="color:#15803d;"><strong>饮食与茶饮方案：</strong>${escHtml(mainProf.diet)}</div>
              <div class="match-line" style="color:#78350f;"><strong>经典经方参考：</strong>${escHtml(mainProf.formula)}</div>
              <div class="match-line" style="color:#1b4332;"><strong>经络艾灸与导引：</strong>${escHtml(mainProf.acupoints)}</div>
            </div>
          ` : `
            <div class="info-card" style="text-align:center;color:var(--text-muted);">
              请至少作答 3 道题（或点击上方“模拟体质”按钮）立即生成九维体质柱状图与定制调养处方！
            </div>
          `}
        </div>
      `;
    } else if (tab === 'checkup') {
      const items = v2.checkupItems || [];
      const groups = ['全部', ...Array.from(new Set(items.map((x) => x.group)))];
      const kw = (state.checkupKeyword || '').trim().toLowerCase();
      const filtered = items.filter((x) => {
        if (state.checkupGroup !== '全部' && x.group !== state.checkupGroup) return false;
        if (!kw) return true;
        return (x.name + x.group + x.dept + x.summary + x.action).toLowerCase().includes(kw);
      });
      const badgeMap = { ok: '🟢 多为良性/常规随访', warn: '🟠 建议专科规范评估', danger: '🔴 高度警惕/尽快就诊' };
      bodyHtml = `
        <div class="filter-toolbar">
          <div class="chip-group">
            ${groups.map((g) => `<button class="chip ${state.checkupGroup === g ? 'active' : ''}" data-checkup-group="${escHtml(g)}">${escHtml(g)}</button>`).join('')}
          </div>
          <input id="checkupSearchInput" class="inline-input" type="text" value="${escHtml(state.checkupKeyword)}" placeholder="搜体检异常词：如 结节、脂肪肝、HPV、CEA、尿酸、幽门..." />
        </div>
        <div class="p-grid-2">
          ${filtered.map((x, xi) => {
            const pThemes = ['blue', 'mint', 'peach', 'sky', 'lav', 'rose'];
            const theme = x.level === 'danger' ? 'rose' : (x.level === 'ok' ? 'mint' : pThemes[xi % pThemes.length]);
            const sX = (str) => escHtml(String(str || '').split(/[。！？；]/)[0].slice(0, 42));
            return `
              <article class="p-card p-theme-${theme}">
                <div class="p-card-head">
                  <div class="p-card-title-row"><span class="p-card-icon">🩺</span><strong>${escHtml(x.name)}</strong></div>
                  <span class="p-card-badge">${badgeMap[x.level] || ''}</span>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>推荐挂号：</strong>${escHtml(x.dept)}</li>
                    <li><strong>真相解读：</strong>${sX(x.summary)}</li>
                    <li><strong>行动路线：</strong>${sX(x.action)}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开完整解读与指南 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>真相解读：</strong>${escHtml(x.summary)}</div>
                      <div style="margin-top:5px;color:#0f766e;"><strong>行动路线：</strong>${escHtml(x.action)}</div>
                    </div>
                  </details>
                  <div class="p-card-footer">
                    <button class="btn-outline" data-jump-system="western" data-jump-course="${x.courseId}">📖 看详尽指南 →</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (tab === 'exam') {
      const wbCount = Object.keys(state.progress.wrongBook || {}).length;
      if (!state.examQuestions.length) {
        state.examQuestions = buildExamPool(state.examPoolMode);
      }
      const eqs = state.examQuestions;
      const doneCnt = Object.keys(state.examAnswers).length;
      let correctCnt = 0;
      if (state.examSubmitted) {
        eqs.forEach((q) => { if (state.examAnswers[q.uid] === q.answer) correctCnt++; });
      }
      const scorePct = eqs.length ? Math.round((correctCnt / eqs.length) * 100) : 0;
      bodyHtml = `
        <div class="exam-toolbar">
          <div>
            <h3 style="margin:0;font-size:18px;">🎓 执业医师 / 经方临床随机模拟考场（全站总题库 ${SITE_STATS.quizzes} 题）</h3>
            <div style="font-size:13px;opacity:0.88;margin-top:4px;">自由选择抽卷范围，交卷自动判分并把做错的临床病例题收入个人错题本（当前错题本：${wbCount} 题）</div>
            <div style="margin-top:8px;">
              <button class="btn-outline" style="background:#fff;color:#1d4ed8;border-color:#93c5fd;font-size:12.5px;padding:5px 12px;" data-go-view="qbank">📝 打开完整 3,002 题刷题库中心（分科刷题 / 背题 / 重点 / 答题卡） →</button>
            </div>
          </div>
          <div class="exam-mode-btns">
            <button class="exam-btn ${state.examPoolMode === 'all' ? 'active' : ''}" data-exam-start="all">🎲 全科混考10题</button>
            <button class="exam-btn ${state.examPoolMode === 'western' ? 'active' : ''}" data-exam-start="western">🩺 西医执业10题</button>
            <button class="exam-btn ${state.examPoolMode === 'tcm' ? 'active' : ''}" data-exam-start="tcm">🌿 中医经方10题</button>
            <button class="exam-btn ${state.examPoolMode === 'wrong' ? 'active' : ''}" data-exam-start="wrong">📕 错题本复盘 (${wbCount})</button>
          </div>
        </div>

        ${state.examSubmitted && eqs.length ? `
          <div class="calc-result-box ${scorePct >= 80 ? 'level-ok' : (scorePct >= 60 ? 'level-warn' : 'level-danger')}" style="margin-bottom:16px;">
            <div style="font-size:17px;font-weight:900;">本次模拟考成绩：${scorePct} 分（答对 ${correctCnt} / ${eqs.length} 题）${scorePct >= 80 ? ' · 🏆 主治/经方高手水准！' : (scorePct >= 60 ? ' · 👍 基础扎实，建议复盘错题！' : ' · 💡 错题已自动收录错题本，建议对应专馆深读！')}</div>
          </div>
        ` : ''}

        ${eqs.length ? `
          <div class="quiz-stack">
            ${eqs.map((qz, idx) => {
              const chosen = state.examAnswers[qz.uid];
              const showRes = state.examSubmitted;
              return `
                <div class="quiz-card">
                  <div class="quiz-q">
                    <span class="badge" style="margin-right:6px;">${qz.system === 'western' ? '西医' : '中医'} · ${escHtml(qz.courseTitle.slice(0, 10))}</span>
                    <span>第 ${idx + 1} 题：${fmtRich(qz.q)}</span>
                  </div>
                  <div class="quiz-options">
                    ${qz.options.map((opt, oIdx) => {
                      let cls = '';
                      if (showRes) {
                        if (oIdx === qz.answer) cls = 'opt-correct';
                        else if (oIdx === chosen) cls = 'opt-wrong';
                      } else if (chosen === oIdx) {
                        cls = 'active-mark';
                      }
                      return `<button class="quiz-opt-btn ${cls}" style="${!showRes && chosen === oIdx ? 'border-color:var(--accent);background:var(--accent-soft);font-weight:700;' : ''}" data-exam-uid="${escHtml(qz.uid)}" data-exam-opt="${oIdx}">${fmtRich(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${showRes ? `
                    <div class="quiz-explain">
                      <strong>${chosen === qz.answer ? '✅ 回答正确！' : `❌ 正确答案是第 ${['A', 'B', 'C', 'D'][qz.answer] || ''} 项（已加入错题本）。`}</strong>
                      <div style="margin-top:4px;">${fmtRich(qz.explanation)}</div>
                      <button class="btn-outline" style="margin-top:8px;padding:4px 10px;font-size:12px;" data-jump-system="${qz.system}" data-jump-course="${qz.courseId}">跳转精读本科教材 →</button>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
          <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap;align-items:center;">
            ${!state.examSubmitted ? `<button class="btn-primary btn-west" style="width:auto;padding:12px 26px;" data-exam-submit="1">📝 一键交卷并自动判分（已答 ${doneCnt}/${eqs.length}）</button>` : `<button class="btn-primary btn-tcm" style="width:auto;padding:12px 26px;" data-exam-start="${state.examPoolMode}">🔄 再抽一套新卷</button>`}
            ${wbCount > 0 ? `<button class="btn-outline" data-exam-clear-wrong="1">清空错题本</button>` : ''}
          </div>
        ` : `
          <div class="info-card" style="text-align:center;padding:32px;color:var(--text-muted);">
            错题本目前空空如也！点击上方「全科混考10题」开启一场模拟考核吧。
          </div>
        `}
      `;
    } else if (tab === 'calc') {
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

        ${ranked.length ? `<div class="p-grid-2" style="margin-top:14px;">${ranked.map((m, idx) => {
          const pThemes = ['mint', 'blue', 'peach', 'sky'];
          const sM = (s) => escHtml(String(s || '').split(/[。！？；]/)[0].slice(0, 42));
          return `
            <article class="p-card p-theme-${pThemes[idx % pThemes.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">0${idx + 1}</span><strong>${escHtml(m.name)}</strong></div>
                <span class="p-card-badge">契合 ${m.pct}%（${m.hitCount}项）</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>病机：</strong>${sM(m.mechanism)}</li>
                  <li><strong>方药：</strong>${sM(m.formulas)}</li>
                  <li><strong>配穴：</strong>${sM(m.acupoints)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开完整病机、方药加减与针灸配穴 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>核心病机：</strong>${escHtml(m.mechanism)}</div>
                    <div style="margin-top:4px;color:#78350f;"><strong>方药思路：</strong>${escHtml(m.formulas)}</div>
                    <div style="margin-top:4px;color:#14532d;"><strong>针灸与董氏奇穴参考：</strong>${escHtml(m.acupoints)}</div>
                  </div>
                </details>
                <div class="p-card-footer">
                  <button class="btn-outline" data-jump-system="tcm" data-jump-course="${m.courseId}">📖 ${escHtml(m.courseName)} →</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}</div>` : `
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
      const hPageSize = 18;
      const hShowAll = !!(state.showAll && state.showAll.herbs);
      const hTotalPages = Math.max(1, Math.ceil(list.length / hPageSize));
      const hPage = Math.min(hTotalPages, Math.max(1, (state.pages && state.pages.herbs) || 1));
      const shownHerbs = hShowAll ? list : list.slice((hPage - 1) * hPageSize, hPage * hPageSize);
      bodyHtml = `
        <div class="filter-toolbar">
          <div class="chip-group">
            ${cats.map((c) => `<button class="chip ${state.herbCategory === c ? 'active' : ''}" data-herb-cat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
          </div>
          <input id="herbSearchInput" class="inline-input" type="text" value="${escHtml(state.herbKeyword)}" placeholder="搜药名/归经/功效：如 麻黄、补气、活血、痛经..." />
        </div>
        <div class="p-grid-3">
          ${shownHerbs.map((h, hi) => {
            const pThemes = ['mint', 'blue', 'peach', 'sky', 'lav', 'rose'];
            const sH = (s) => escHtml(String(s || '').split(/[。！？；]/)[0].slice(0, 34));
            return `
              <article class="p-card p-theme-${pThemes[hi % pThemes.length]}">
                <div class="p-card-head">
                  <div class="p-card-title-row"><span class="p-card-icon">🪴</span><strong>${escHtml(h.name)}</strong></div>
                  <span class="p-card-badge">${escHtml(h.category)}</span>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>性味归经：</strong>${escHtml(h.nature)} ｜ ${escHtml(h.meridian)}</li>
                    <li><strong>核心功效：</strong>${sH(h.effects)}</li>
                    <li><strong>主治与忌：</strong>${sH(h.indications)}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开完整主治、炮制与禁忌 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>功效：</strong>${escHtml(h.effects)}</div>
                      <div style="margin-top:4px;"><strong>主治：</strong>${escHtml(h.indications)}</div>
                      <div style="margin-top:4px;color:#991b1b;"><strong>⚠ 炮制与禁忌：</strong>${fmtRich(h.caution)}</div>
                    </div>
                  </details>
                </div>
              </article>
            `;
          }).join('')}
        </div>
        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(list.length, hPage, hPageSize, 'herbs', hShowAll) : ''}
      `;
    } else if (tab === 'formulas') {
      const kw = state.formulaKeyword.trim().toLowerCase();
      const list = t.formulas.filter((f) => {
        if (!kw) return true;
        const text = f.name + f.source + f.category + f.song + f.indications + f.note + f.roles.map((r) => r.herbs + r.desc).join('');
        return text.toLowerCase().includes(kw);
      });
      const fPageSize = 18;
      const fShowAll = !!(state.showAll && state.showAll.formulas);
      const fTotalPages = Math.max(1, Math.ceil(list.length / fPageSize));
      const fPage = Math.min(fTotalPages, Math.max(1, (state.pages && state.pages.formulas) || 1));
      const shownFormulas = fShowAll ? list : list.slice((fPage - 1) * fPageSize, fPage * fPageSize);
      bodyHtml = `
        <div class="filter-toolbar">
          <div style="font-size:13.5px;color:var(--text-muted);">共收录 <strong>${t.formulas.length}</strong> 首《伤寒论》《金匮要略》《温病条辨》及经典名方完整君臣佐使拆解（本页展示 <strong>${shownFormulas.length}</strong> 首）</div>
          <input id="formulaSearchInput" class="inline-input" type="text" value="${escHtml(state.formulaKeyword)}" placeholder="搜方名/主治/药味：如 柴胡、失眠、黄芪、水肿..." />
        </div>
        <div class="p-grid-2">
          ${shownFormulas.map((f, fi) => {
            const pThemes = ['peach', 'blue', 'mint', 'sky', 'lav', 'rose'];
            const sF = (s) => escHtml(String(s || '').replace(/\*\*/g, '').split(/[。！？；]/)[0].slice(0, 42));
            return `
              <article class="p-card p-theme-${pThemes[fi % pThemes.length]}">
                <div class="p-card-head">
                  <div class="p-card-title-row"><span class="p-card-icon">📜</span><strong>${escHtml(f.name)}</strong></div>
                  <span class="p-card-badge">${escHtml(f.category)} · ${escHtml(f.source)}</span>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>方歌：</strong>${sF(f.song)}</li>
                    <li><strong>主治：</strong>${sF(f.indications)}</li>
                    <li><strong>要点：</strong>${sF(f.note)}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开君臣佐使拆解、方歌与完整主治 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>方歌：</strong>${escHtml(f.song)}</div>
                      <div class="formula-role-list" style="margin:8px 0;">
                        ${f.roles.map((r) => {
                          const cls = r.role === '君' ? 'role-jun' : (r.role === '臣' ? 'role-chen' : (r.role.includes('佐') ? 'role-zuo' : 'role-shi'));
                          return `<div class="role-row"><span class="role-pill ${cls}">${escHtml(r.role)}</span><span><strong>${escHtml(r.herbs)}</strong> — ${escHtml(r.desc)}</span></div>`;
                        }).join('')}
                      </div>
                      <div><strong>主治：</strong>${fmtRich(f.indications)}</div>
                      <div style="margin-top:4px;color:#78350f;"><strong>临证要点：</strong>${escHtml(f.note)}</div>
                    </div>
                  </details>
                </div>
              </article>
            `;
          }).join('')}
        </div>
        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(list.length, fPage, fPageSize, 'formulas', fShowAll) : ''}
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
        <div style="margin-bottom:14px;padding:13px 16px;border-radius:12px;background:#fdf2ec;border:1.5px solid #e5b89b;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="font-size:13.5px;color:#7c2d12;">
            <strong>🧭 经络腧穴已升级为独立顶级大模块！</strong>完整收录 <strong>十四正经 361 穴 ＋ 24 国标奇穴 ＋ 50 董氏奇穴（共 ${SITE_STATS.totalAcupoints} 穴）</strong>及 <strong>陈玉琴×吴清忠循经指压全体系</strong>。
          </div>
          <button class="btn-meridian" style="padding:8px 14px;font-size:13px;" data-go-meridian="atlas361">立即进入独立经络总馆 →</button>
        </div>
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
        <div class="p-grid-3">
          ${list.map((a, ai) => {
            const pThemes = ['mint', 'peach', 'blue', 'sky', 'lav', 'rose'];
            return `
              <article class="p-card p-theme-${pThemes[ai % pThemes.length]}">
                <div class="p-card-head">
                  <div class="p-card-title-row"><span class="p-card-icon">📍</span><strong>${escHtml(a.name)}</strong></div>
                  <span class="p-card-badge">${escHtml(a.meridian)}</span>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>定位：</strong>${escHtml(String(a.location || '').split(/[。；]/)[0].slice(0, 36))}</li>
                    <li><strong>主治：</strong>${escHtml(String(a.indications || '').split(/[。；]/)[0].slice(0, 36))}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开特定穴、指压要点 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>特定穴：</strong>${escHtml(a.special)}</div>
                      <div style="margin-top:4px;"><strong>定位：</strong>${escHtml(a.location)}</div>
                      <div style="margin-top:4px;"><strong>主治：</strong>${escHtml(a.indications)}</div>
                      <div style="margin-top:4px;color:#14532d;"><strong>要点：</strong>${fmtRich(a.note)}</div>
                    </div>
                  </details>
                </div>
              </article>
            `;
          }).join('')}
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
    } else if (tab === 'imaging') {
      bodyHtml = window.EXTENSIONS_ENGINE ? window.EXTENSIONS_ENGINE.renderImagingPreventTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'dualtrack') {
      bodyHtml = window.EXTENSIONS_ENGINE ? window.EXTENSIONS_ENGINE.renderDualTrackTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'diet') {
      bodyHtml = window.EXTENSIONS_ENGINE ? window.EXTENSIONS_ENGINE.renderDiseaseDietTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'drugsafety') {
      bodyHtml = window.CLASSICS_ENGINE ? window.CLASSICS_ENGINE.renderDrugSafetyTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'firstaid') {
      bodyHtml = window.CLASSICS_ENGINE ? window.CLASSICS_ENGINE.renderFirstAidTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'otc') {
      bodyHtml = window.CLASSICS_ENGINE ? window.CLASSICS_ENGINE.renderOtcTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'tongue') {
      bodyHtml = window.CLASSICS_ENGINE ? window.CLASSICS_ENGINE.renderTongueLabTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'labcalc') {
      bodyHtml = window.CLASSICS_ENGINE ? window.CLASSICS_ENGINE.renderLabInterpreterTool({ DATA, state, SITE_STATS }) : '';
    } else if (tab === 'triage') {
      bodyHtml = window.CLASSICS_ENGINE ? window.CLASSICS_ENGINE.renderSmartTriageTool({ DATA, state, SITE_STATS }) : '';
    }

    return `
      <header class="p-page-header" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <h1 style="margin:0;">全科医学词典、报告翻译、中西对照与避坑实验室</h1>
            <p class="p-page-sub" style="margin:4px 0 0;">集成报告翻译、24慢病对照、16慢病饮食、冲突扫雷、急救分诊、中成药避坑与 ${SITE_STATS.totalDict} 词条大词典</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-outline" data-go-classics="study">👨‍👩‍👧 家庭健康档案</button>
            <button class="btn-outline" data-go-classics="ancient">📚 古籍藏经阁</button>
            <button class="btn-outline" data-go-view="ima">📖 延伸参考书目 (${(DATA.imaCatalog?.knowledgeBases || []).length || 12}库)</button>
          </div>
        </div>
      </header>

      <div class="tools-tabs">
        <button class="tool-tab ${tab === 'imaging' ? 'active' : ''}" data-tool-tab="imaging">🩻 报告白话翻译 & 防筛</button>
        <button class="tool-tab ${tab === 'dualtrack' ? 'active' : ''}" data-tool-tab="dualtrack">⚖️ 24慢病中西对照</button>
        <button class="tool-tab ${tab === 'diet' ? 'active' : ''}" data-tool-tab="diet">🥗 16慢病红黄绿灯饮食</button>
        <button class="tool-tab ${tab === 'drugsafety' ? 'active' : ''}" data-tool-tab="drugsafety">🛡️ 中西药冲突避坑</button>
        <button class="tool-tab ${tab === 'firstaid' ? 'active' : ''}" data-tool-tab="firstaid">🏥 家庭急症分诊 (12)</button>
        <button class="tool-tab ${tab === 'otc' ? 'active' : ''}" data-tool-tab="otc">💊 80种中成药避坑</button>
        <button class="tool-tab ${tab === 'tongue' ? 'active' : ''}" data-tool-tab="tongue">👅 舌诊自检 & 28脉</button>
        <button class="tool-tab ${tab === 'labcalc' ? 'active' : ''}" data-tool-tab="labcalc">🧪 化验单判读</button>
        <button class="tool-tab ${tab === 'triage' ? 'active' : ''}" data-tool-tab="triage">🧭 医院智能导诊</button>
        <button class="tool-tab ${tab === 'calc' ? 'active' : ''}" data-tool-tab="calc">🧮 西医计算器 (4)</button>
        <button class="tool-tab ${tab === 'checkup' ? 'active' : ''}" data-tool-tab="checkup">🩺 体检异常速查 (${(v2.checkupItems || []).length || 24})</button>
        <button class="tool-tab ${tab === 'constitution' ? 'active' : ''}" data-tool-tab="constitution">🌿 九种体质测评</button>
        <button class="tool-tab ${tab === 'tcmguide' ? 'active' : ''}" data-tool-tab="tcmguide">🧭 辨证选方选穴</button>
        <button class="tool-tab ${tab === 'exam' ? 'active' : ''}" data-tool-tab="exam">🎓 模拟考场 (${SITE_STATS.quizzes}题)</button>
        <button class="tool-tab ${tab === 'crossref' ? 'active' : ''}" data-tool-tab="crossref">⇄ 中西互参 (${t.crossReference.length})</button>
        <button class="tool-tab ${tab === 'herbs' ? 'active' : ''}" data-tool-tab="herbs">🪴 中药词典 (${t.herbs.length})</button>
        <button class="tool-tab ${tab === 'formulas' ? 'active' : ''}" data-tool-tab="formulas">📜 经方名方 (${t.formulas.length})</button>
        <button class="tool-tab ${tab === 'acupoints' ? 'active' : ''}" data-tool-tab="acupoints">📍 腧穴流注 (${t.acupoints.length})</button>
        <button class="tool-tab ${tab === 'labs' ? 'active' : ''}" data-tool-tab="labs">🧪 检验危急值 (${t.labValues.length})</button>
        <button class="tool-tab ${tab === 'ortho' ? 'active' : ''}" data-tool-tab="ortho">🦴 肌骨试验 (${t.orthoTests.length})</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ===================== 3.5 独立顶级【经络腧穴交互总馆（435穴）× 陈玉琴/吴清忠循经指压】 =====================
  function renderAcupointCard(pt, showMeridianBadge) {
    const specials = Array.isArray(pt.special) ? pt.special : (pt.special ? [pt.special] : []);
    const isDanger = /严禁|禁针|禁刺|高危|气胸|延髓|动脉|孕妇|禁深刺|脊髓/.test(pt.method || '');
    const theme = isDanger ? 'rose' : (specials.length ? 'peach' : 'mint');
    const sPt = (s) => escHtml(String(s || '').replace(/\*\*/g, '').split(/[。！？；]/)[0].slice(0, 38));
    return `
      <article class="p-card p-theme-${theme}">
        <div class="p-card-head">
          <div class="p-card-title-row">
            <span class="p-card-icon">${escHtml(pt.code)}</span>
            <strong>${escHtml(pt.name)}</strong>
          </div>
          <span class="p-card-badge">${showMeridianBadge && pt.meridianShort ? `${escHtml(pt.meridianShort)} · ` : ''}${escHtml(pt.region || '')}</span>
        </div>
        <div class="p-card-body">
          <ul class="p-bullets">
            <li><strong>定位：</strong>${sPt(pt.location)}</li>
            <li><strong>主治：</strong>${sPt(pt.indications)}</li>
            <li><strong>${isDanger ? '安全操作：' : '指压手法：'}</strong>${sPt(pt.method)}</li>
          </ul>
          <details class="p-raw-drawer">
            <summary>展开完整定位、特定穴、指压与经典配穴 ▾</summary>
            <div class="p-raw-body">
              ${specials.length ? `<div><strong>★ 特定穴：</strong>${specials.map((sp) => escHtml(sp)).join('、')}</div>` : ''}
              <div style="margin-top:4px;"><strong>【精准定位】</strong>${fmtRich(pt.location)}</div>
              <div style="margin-top:4px;"><strong>【核心主治】</strong>${fmtRich(pt.indications)}</div>
              <div style="margin-top:4px;color:${isDanger ? '#991b1b' : '#14532d'};"><strong>${isDanger ? '⚠ 操作与安全红线：' : '🖐 操作与指压：'}</strong>${fmtRich(pt.method)}</div>
              ${pt.pair ? `<div style="margin-top:4px;"><strong>🔗 经典配穴：</strong>${fmtRich(pt.pair)}</div>` : ''}
            </div>
          </details>
        </div>
      </article>
    `;
  }

  function renderMeridians() {
    const S = SITE_STATS;
    const tab = state.meridianTab || 'atlas361';
    const cw = CHEN_WU;
    const regions = ['全部', '头面', '颈项', '胸腹', '腰背', '上肢', '下肢'];
    let bodyHtml = '';

    if (tab === 'atlas361') {
      const activeGroup = MERIDIAN_GROUPS.find((m) => m.id === state.activeMeridianId) || MERIDIAN_GROUPS[0];
      const kw = (state.meridianKeyword || '').trim().toLowerCase();
      const filteredPoints = (activeGroup ? activeGroup.points || [] : []).filter((pt) => {
        if (state.meridianRegion !== '全部' && pt.region !== state.meridianRegion) return false;
        if (state.meridianSpecialOnly && (!Array.isArray(pt.special) || !pt.special.length)) return false;
        if (!kw) return true;
        const txt = [pt.code, pt.name, pt.pinyin, pt.region, ...(pt.special || []), pt.location, pt.indications, pt.method, pt.pair].join(' ').toLowerCase();
        return txt.includes(kw);
      });
      const vecSvg = activeGroup && MERIDIAN_VECTORS[activeGroup.id];

      bodyHtml = `
        <details class="kb-folder" style="margin-bottom:16px;background:var(--surface);border:1px solid var(--border);padding:12px 16px;border-radius:14px;">
          <summary style="color:#7c2d12;font-size:14.5px;">🖼️ 展开查看：十四正经 361 穴铜人正面 / 侧面 / 背面三视图工笔长卷（支持点击放大灯箱）</summary>
          <div style="margin-top:12px;">
            <img src="assets/images/tcm-meridian-361-atlas.jpg" alt="十四正经361穴铜人三视图全景" style="width:100%;border-radius:12px;cursor:zoom-in;border:1px solid var(--border);" data-lightbox-img="assets/images/tcm-meridian-361-atlas.jpg" data-lightbox-title="十四正经 361 穴正面·侧面·背面工笔铜人长卷" data-lightbox-caption="对标国家标准 GB/T 12346 十四正经循行路线，完整展示人体前、侧、背三面经络脉线与要穴分布。" />
          </div>
        </details>

        <div class="meridian-selector-grid">
          ${MERIDIAN_GROUPS.map((m) => `
            <button class="meridian-pill-btn ${m.id === activeGroup.id ? 'active' : ''}" data-meridian-id="${escHtml(m.id)}">
              <div class="meridian-pill-top">
                <span class="meridian-pill-code">${escHtml(m.code)}</span>
                <span class="meridian-pill-cnt">${(m.points || []).length} 穴</span>
              </div>
              <div class="meridian-pill-name">${escHtml(m.short || m.name)}</div>
              <div class="meridian-pill-meta">${escHtml(m.element)} · ${escHtml((m.time || '').split('（')[0])}</div>
            </button>
          `).join('')}
        </div>

        ${activeGroup ? `
          <div class="meridian-overview-card">
            <div class="meridian-overview-head">
              <div>
                <h2>${escHtml(activeGroup.name)}（${escHtml(activeGroup.code)} · 共 ${(activeGroup.points || []).length} 穴）</h2>
                <div style="font-size:13.5px;color:var(--text-muted);margin-top:5px;">${fmtRich(activeGroup.summary)}</div>
              </div>
              <div class="meridian-tags-row">
                <span class="m-meta-tag">五行：${escHtml(activeGroup.element)}</span>
                <span class="m-meta-tag">脏腑：${escHtml(activeGroup.organ)}</span>
                <span class="m-meta-tag">流注：${escHtml(activeGroup.time)}</span>
              </div>
            </div>
            <div class="meridian-flow-box">
              <strong>🧭 经脉循行主线：</strong>${escHtml(activeGroup.flow)}
            </div>
            ${(() => {
              const realPhotoMap = {
                LU: 'assets/images/meridian-real-lu.jpg', LI: 'assets/images/meridian-real-li.jpg',
                ST: 'assets/images/meridian-real-st.jpg', SP: 'assets/images/meridian-real-sp.jpg',
                HT: 'assets/images/meridian-real-ht.jpg', SI: 'assets/images/meridian-real-si.jpg',
                BL: 'assets/images/meridian-real-bl.jpg', KI: 'assets/images/meridian-real-ki.jpg',
                PC: 'assets/images/meridian-real-pc.jpg', TE: 'assets/images/meridian-real-te.jpg',
                GB: 'assets/images/meridian-real-gb.jpg', LR: 'assets/images/meridian-real-lr.jpg',
                GV: 'assets/images/meridian-real-gv.jpg', CV: 'assets/images/meridian-real-cv.jpg',
                EX: 'assets/images/meridian-real-ex.jpg'
              };
              const realImg = realPhotoMap[activeGroup.id];
              const ptsAll = activeGroup.points || [];
              const specialPts = ptsAll.filter((p) => Array.isArray(p.special) && p.special.length);
              const keyPts = (specialPts.length >= 6 ? specialPts : [...specialPts, ...ptsAll.filter((p) => !specialPts.includes(p))]).slice(0, 8);
              return `
                <div class="meridian-dual-visual">
                  ${realImg ? `
                    <div class="meridian-real-photo-card" data-lightbox-img="${escHtml(realImg)}" data-lightbox-title="${escHtml(activeGroup.name)} · 写实真人人体循行图谱" data-lightbox-caption="${escHtml(activeGroup.flow)}（提示：真人体表发光路径直观呈现经脉所经解剖区域，精细毫厘取穴请结合下方国标 GB/T 12346 骨度分寸定位。）">
                      <img src="${escHtml(realImg)}" alt="${escHtml(activeGroup.name)}写实真人人体经络循行图" />
                      <div class="meridian-svg-hint">
                        <span>🧍 写实真人人体经脉循行图（直观对照自身找部位）</span>
                        <span>🔍 点击全屏放大</span>
                      </div>
                    </div>
                  ` : ''}
                  <div class="meridian-keypts-panel">
                    <div class="meridian-keypts-head">
                      <div>
                        <strong>★ 本经高频核心要穴速览（点选一键定位下方详卡）</strong>
                        <span>优先精选原/络/郄/合/俞/募等核心特定穴 · 共 ${ptsAll.length} 穴</span>
                      </div>
                      ${vecSvg ? `<button class="btn-outline" style="padding:4px 10px;font-size:11.8px;" data-lightbox-mvec="${escHtml(activeGroup.id)}" data-lightbox-title="${escHtml(activeGroup.name)}循行顺序速记图">📐 查看循行简图</button>` : ''}
                    </div>
                    <div class="meridian-keypts-grid">
                      ${keyPts.map((kp, ki) => {
                        const spTag = (kp.special && kp.special[0]) ? kp.special[0] : (kp.region || '要穴');
                        const shortInd = String(kp.indications || '').replace(/\*\*/g, '').split(/[。；]/)[0].slice(0, 22);
                        return `
                          <button class="meridian-keypt-btn" data-quick-point="${escHtml(kp.name)}" title="点击在下方精准筛选 ${escHtml(kp.name)}">
                            <div class="mkp-top">
                              <span class="mkp-idx">${ki + 1}</span>
                              <strong class="mkp-name">${escHtml(kp.name)}</strong>
                              <span class="mkp-code">${escHtml(kp.code)}</span>
                            </div>
                            <div class="mkp-tag">${escHtml(spTag)}</div>
                            <div class="mkp-desc">${escHtml(shortInd)}</div>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>
              `;
            })()}
          </div>
        ` : ''}

        <div class="filter-toolbar">
          <div class="chip-group">
            ${regions.map((rg) => `<button class="chip ${state.meridianRegion === rg ? 'active' : ''}" data-m-region="${escHtml(rg)}">${escHtml(rg)}</button>`).join('')}
            <button class="chip ${state.meridianSpecialOnly ? 'active' : ''}" data-m-special-toggle="1">★ 仅看特定穴</button>
          </div>
          <input id="meridianPointSearchInput" class="inline-input" type="text" value="${escHtml(state.meridianKeyword)}" placeholder="在本经中筛选：穴名、代号、特定穴或主治..." />
        </div>

        <div style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">
          当前展示 <strong>${escHtml(activeGroup.name)}</strong> 中符合条件的 <strong>${filteredPoints.length}</strong> / ${(activeGroup.points || []).length} 个国标穴位
        </div>

        <div class="acu-361-grid">
          ${filteredPoints.length ? filteredPoints.map((pt) => renderAcupointCard(pt, false)).join('') : '<div class="info-card">本经中未找到符合筛选条件的穴位，可清空筛选或前往「435穴全库总搜」跨经检索。</div>'}
        </div>
      `;
    } else if (tab === 'chenwu') {
      if (!cw) {
        bodyHtml = `<div class="info-card"><h3>👐 陈玉琴 × 吴清忠经络养生实战体系数据加载中</h3><p>请确认 data/meridian-chen-wu.js 已成功加载后刷新页面。</p></div>`;
      } else {
        const levels = cw.bloodLevels || [];
        const activeLvl = levels.find((x) => Number(x.level) === Number(state.cwBloodLevel)) || levels[0];
        const moves = cw.threeMoves || [];
        const matrix = cw.symptomMatrix || [];
        const symCats = ['全部', ...Array.from(new Set(matrix.map((x) => x.category).filter(Boolean)))];
        const skw = (state.cwSymKeyword || '').trim().toLowerCase();
        const filteredMatrix = matrix.filter((row) => {
          if (state.cwSymCategory !== '全部' && row.category !== state.cwSymCategory) return false;
          if (!skw) return true;
          return [row.symptom, row.category, row.meridians, row.keyPoints, row.technique, row.safetyNote].join(' ').toLowerCase().includes(skw);
        });

        const cwSub = state.cwSubTab || 'moves';
        bodyHtml = `
          <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
            <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
              <div class="p-conclusion-label">💡 循经指压边界：</div>
              <ul class="p-conclusion-list">
                <li><strong>核心一式三招：</strong>敲胆经、早睡造血、压心包经（配不生气、护脾胃），用于日常作息与亚健康调养</li>
                <li><strong>急危红线：</strong>若遇胸痛胸闷、偏瘫言謇、高热咯血或血压骤升，<strong>立刻医院急诊，绝不以“排病反应”拖延</strong></li>
              </ul>
            </div>
            <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(cw.heroImage || 'assets/images/tcm-chen-wu-acupuressure.jpg')}" data-lightbox-title="${escHtml(cw.title)}" data-lightbox-caption="${escHtml(cw.heroCaption || '')}">🖼️ 查看循经指压图</button>
          </div>

          <!-- 清爽四大分块切换（告别十几屏超长页面） -->
          <div class="subblock-nav-bar">
            <button class="chip ${cwSub === 'moves' ? 'active' : ''}" data-cw-sub="moves">⚡ 血气5级 & 一式三招真人示范</button>
            <button class="chip ${cwSub === 'matrix' ? 'active' : ''}" data-cw-sub="matrix">📋 24症随症寻经矩阵</button>
            <button class="chip ${cwSub === 'articles' ? 'active' : ''}" data-cw-sub="articles">📖 六大深度精讲与案例 (${(cw.sections || []).length}章)</button>
            <button class="chip ${cwSub === 'qa' ? 'active' : ''}" data-cw-sub="qa">❓ 12高频实战答疑</button>
          </div>

          ${cwSub === 'moves' ? `
            <div class="cw-vectors-2col">
              ${MERIDIAN_VECTORS.CHEN_WU_THREE ? `
                <div class="meridian-svg-wrap" data-lightbox-mvec="CHEN_WU_THREE" data-lightbox-title="陈玉琴×吴清忠“一式三招”全链路协同图">
                  ${MERIDIAN_VECTORS.CHEN_WU_THREE}
                  <div class="meridian-svg-hint"><span>📐 一式三招协同图</span><span>🔍 点击放大</span></div>
                </div>
              ` : ''}
              ${MERIDIAN_VECTORS.WU_BLOOD_LEVELS ? `
                <div class="meridian-svg-wrap" data-lightbox-mvec="WU_BLOOD_LEVELS" data-lightbox-title="吴清忠《人体使用手册》人体血气能量五级演化阶梯图">
                  ${MERIDIAN_VECTORS.WU_BLOOD_LEVELS}
                  <div class="meridian-svg-hint"><span>📐 血气能量五级阶梯图</span><span>🔍 点击放大</span></div>
                </div>
              ` : ''}
            </div>

            ${levels.length ? `
              <section class="meridian-article-card">
                <h2 style="margin:0 0 6px;font-size:20px;color:#7c2d12;">一、吴清忠「人体血气能量五级模型」交互自查（点击各级查看对应策略）</h2>
                <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">理解为何“阳虚常感冒反而是有抵抗力”而“阴虚越晚越精神却是透支库存”，避免盲目乱敲乱补。</p>
                <div class="cw-level-tabs">
                  ${levels.map((lv) => {
                    const isAct = activeLvl && Number(lv.level) === Number(activeLvl.level);
                    const col = lv.color || '#8c2f1b';
                    return `
                      <button class="cw-level-btn ${isAct ? 'active' : ''}" data-cw-level="${lv.level}" style="${isAct ? `background:${col};border-color:${col};` : `border-top:4px solid ${col};`}">
                        <strong>${lv.level} 级 · ${escHtml(lv.name)}</strong>
                        <span>${escHtml((lv.status || '').slice(0, 14))}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${activeLvl ? `
                  <article class="p-card p-theme-peach" style="margin-top:10px;">
                    <div class="p-card-head">
                      <div class="p-card-title-row"><span class="p-card-icon">第${activeLvl.level}级</span><strong>${escHtml(activeLvl.name)}</strong></div>
                      <span class="p-card-badge">${escHtml(String(activeLvl.status || '').split(/[，。]/)[0].slice(0, 18))}</span>
                    </div>
                    <div class="p-card-body">
                      <ul class="p-bullets">
                        <li><strong>典型体征：</strong>${escHtml(String((activeLvl.signals || [])[0] || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 42))}</li>
                        <li><strong>常见误区：</strong>${escHtml(String(activeLvl.illusion || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 42))}</li>
                        <li><strong>调养策略：</strong>${escHtml(String(activeLvl.strategy || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 42))}</li>
                      </ul>
                      <details class="p-raw-drawer">
                        <summary>展开完整体征列表、误区剖析与调养忌讳 ▾</summary>
                        <div class="p-raw-body">
                          <div><strong>🔍 日常典型体征信号：</strong>
                            <ul class="bullet-list" style="margin:4px 0 8px;">${(activeLvl.signals || []).map((sg) => `<li>${fmtRich(sg)}</li>`).join('')}</ul>
                          </div>
                          <div style="color:#9a3412;"><strong>⚠ 最常见认知误区：</strong>${fmtRich(activeLvl.illusion)}</div>
                          <div style="margin-top:5px;color:#14532d;"><strong>🧭 本级调养策略与忌讳：</strong>${fmtRich(activeLvl.strategy)}</div>
                        </div>
                      </details>
                    </div>
                  </article>
                ` : ''}
              </section>
            ` : ''}

            ${moves.length ? `
              <section style="margin-bottom:24px;">
                <h2 style="margin:0 0 12px;font-size:21px;color:#7c2d12;">二、陈玉琴 × 吴清忠核心「一式三招 ＋ 二不」真人示范与实操全拆解（共 ${moves.length} 大支柱）</h2>
                <div class="cw-vectors-2col" style="margin-bottom:16px;">
                  <div class="meridian-real-photo-card" data-lightbox-img="assets/images/real-chenwu-gallbladder.jpg" data-lightbox-title="陈玉琴「坐姿敲胆经」大腿外侧四点真人动作示范" data-lightbox-caption="坐姿平放或脚踏矮凳，虚拳沿大腿外侧正中线自环跳 → 风市 → 中渎 → 膝阳关由上而下轻敲，每日左右各 50 组（每组 4 拍），经期/孕期/23点后停敲。">
                    <img src="assets/images/real-chenwu-gallbladder.jpg" alt="坐姿敲胆经大腿外侧四点真人示范图" loading="lazy" />
                    <div class="meridian-svg-hint"><span>🧍 真人动作示范：坐姿敲胆经（环跳→风市→中渎→膝阳关）</span><span>🔍 点击放大</span></div>
                  </div>
                  <div class="meridian-real-photo-card" data-lightbox-img="assets/images/real-chenwu-pericardium.jpg" data-lightbox-title="陈玉琴「按压膻中 × 循经压心包经」真人动作双景示范" data-lightbox-caption="左：端坐或仰卧掌根轻揉两乳间正中膻中；右：拇指顺前臂掌侧正中线（两筋间内关至大陵/劳宫）由近端向掌心缓慢深按，倾听腹部水声流动感。">
                    <img src="assets/images/real-chenwu-pericardium.jpg" alt="按压膻中与循经按压心包经真人示范图" loading="lazy" />
                    <div class="meridian-svg-hint"><span>🧍 真人动作示范：轻揉膻中 × 拇指循压心包经</span><span>🔍 点击放大</span></div>
                  </div>
                </div>
                <div class="p-grid-2">
                  ${moves.map((mv, idx) => {
                    const pThemes = ['peach', 'mint', 'sky', 'blue', 'lav'];
                    const shortMv = (s) => {
                      const c = String(s || '')
                        .replace(/\*\*(.+?)\*\*/g, '$1')
                        .replace(/^\s*(?:【[^】]{1,26}】|[①②③④⑤])\s*[：:\s—\-]*/g, '')
                        .replace(/\s+/g, ' ')
                        .trim();
                      const f = c.split(/[。！？；]/)[0] || c;
                      return escHtml(f.length > 42 ? f.slice(0, 41) + '…' : f);
                    };
                    return `
                      <article class="p-card p-theme-${pThemes[idx % pThemes.length]}">
                        <div class="p-card-head">
                          <div class="p-card-title-row"><span class="p-card-icon">👐</span><strong>${idx + 1}. ${escHtml(mv.title)}</strong></div>
                          <span class="p-card-badge">一式三招</span>
                        </div>
                        <div class="p-card-body">
                          <ul class="p-bullets">
                            <li><strong>心法：</strong>${shortMv(mv.tagline)}</li>
                            <li><strong>机理：</strong>${shortMv(mv.goal)}</li>
                            <li><strong>时段：</strong>${shortMv(mv.timing)}</li>
                            <li><strong>禁忌：</strong>${shortMv(mv.contraindications)}</li>
                          </ul>
                          <details class="p-raw-drawer">
                            <summary>展开完整 ${(mv.steps || []).length} 步实操动作、体感判据与禁忌详情 ▾</summary>
                            <div class="p-raw-body">
                              <div><strong>【核心机理】</strong>${fmtRich(mv.goal)}</div>
                              <div style="margin-top:8px;">
                                <strong>【分步实操动作】</strong>
                                <ol class="cw-move-steps" style="margin-top:4px;">
                                  ${(mv.steps || []).map((st) => `<li>${fmtRich(st)}</li>`).join('')}
                                </ol>
                              </div>
                              <div style="margin-top:6px;"><strong>⏱ 黄金时段与频次：</strong>${fmtRich(mv.timing)}</div>
                              <div style="margin-top:6px;color:#14532d;"><strong>✨ 有效体感判据：</strong>${fmtRich(mv.feedback)}</div>
                              <div style="margin-top:6px;color:#991b1b;"><strong>🚨 禁忌与现代边界：</strong>${fmtRich(mv.contraindications)}</div>
                            </div>
                          </details>
                        </div>
                      </article>
                    `;
                  }).join('')}
                </div>
              </section>
            ` : ''}
          ` : ''}

          ${cwSub === 'matrix' && matrix.length ? `
            <section class="meridian-article-card">
              <h2 style="margin:0 0 6px;font-size:20px;color:#7c2d12;">「随症寻经」高频日常症状指压配穴矩阵（共 ${matrix.length} 项）</h2>
              <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">结合“重经不重穴、顺经找痛点”心法与国标穴位代码，每项均附现代西医器质性病变排查红灯。</p>
              <div class="filter-toolbar">
                <div class="chip-group">
                  ${symCats.map((cat) => `<button class="chip ${state.cwSymCategory === cat ? 'active' : ''}" data-cw-symcat="${escHtml(cat)}">${escHtml(cat)}</button>`).join('')}
                </div>
                <input id="cwSymSearchInput" class="inline-input" type="text" value="${escHtml(state.cwSymKeyword)}" placeholder="搜症状/穴位/经脉：如 失眠、胸闷、胆经、大腿..." />
              </div>
              <div class="table-scroll">
                <table class="med-table">
                  <thead>
                    <tr>
                      <th style="width:15%">症状表现</th>
                      <th style="width:14%">主调经脉</th>
                      <th style="width:21%">核心指压穴位组合</th>
                      <th style="width:27%">顺经按压顺序与手法</th>
                      <th style="width:23%">⚠ 西医排查红灯</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filteredMatrix.map((row) => `
                      <tr>
                        <td><strong>${escHtml(row.symptom)}</strong><br/><span class="badge" style="margin-top:4px;display:inline-block;">${escHtml(row.category)}</span></td>
                        <td>${escHtml(row.meridians)}</td>
                        <td><strong style="color:#8c2f1b;">${escHtml(row.keyPoints)}</strong></td>
                        <td>${fmtRich(row.technique)}</td>
                        <td style="color:#991b1b;">${fmtRich(row.safetyNote)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : ''}

          ${cwSub === 'articles' ? (cw.sections || []).map((sec, sIdx) => `
            <section class="meridian-article-card">
              <h2 style="margin:0 0 8px;font-size:20px;color:#18181b;">${escHtml(sec.heading)}</h2>
              ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderChapterSummaryCard(sec, sIdx, false) : ''}
              ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderEnhancedProse(sec.paragraphs || [], state.courseReadMode || 'cards', `cw-${sIdx}`) : `<div class="textbook-prose">${(sec.paragraphs || []).map((p) => `<p>${fmtRich(p)}</p>`).join('')}</div>`}
              ${sec.table && sec.table.headers ? `
                ${sec.table.title ? `<div class="extra-table-title">▸ ${escHtml(sec.table.title)}</div>` : ''}
                <div class="table-scroll">
                  <table class="med-table">
                    <thead><tr>${sec.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                    <tbody>
                      ${(sec.table.rows || []).map((row) => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              ` : ''}
              ${(sec.extraTables || []).map((et) => `
                ${et.title ? `<div class="extra-table-title">▸ ${escHtml(et.title)}</div>` : ''}
                <div class="table-scroll">
                  <table class="med-table">
                    <thead><tr>${(et.headers || []).map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                    <tbody>
                      ${(et.rows || []).map((row) => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              `).join('')}
              ${(sec.caseStudies || []).length ? `
                <div class="p-grid-2" style="margin-top:14px;">
                  ${sec.caseStudies.map((cs, csi) => {
                    const pThemes = ['mint', 'blue', 'peach', 'sky', 'lav', 'rose'];
                    const sum1 = String(cs.patient || cs.background || cs.scenario || cs.presentation || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 40);
                    const sum2 = String(cs.diagnosis || cs.takeaway || cs.plan || '').replace(/\*\*/g, '').split(/[。！？]/)[0].slice(0, 40);
                    return `
                      <article class="p-card p-theme-${pThemes[csi % pThemes.length]}">
                        <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">🩺</span><strong>${escHtml(cs.title || '临床医案')}</strong></div></div>
                        <div class="p-card-body">
                          <ul class="p-bullets">
                            ${sum1 ? `<li><strong>背景情境：</strong>${escHtml(sum1)}</li>` : ''}
                            ${sum2 ? `<li><strong>辨治启示：</strong>${escHtml(sum2)}</li>` : ''}
                          </ul>
                          <details class="p-raw-drawer">
                            <summary>展开完整实录、辨析与转归 ▾</summary>
                            <div class="p-raw-body">
                              ${cs.patient ? `<div><strong>【对象背景】</strong>${fmtRich(cs.patient)}</div>` : ''}
                              ${cs.background ? `<div style="margin-top:4px;"><strong>【对象背景】</strong>${fmtRich(cs.background)}</div>` : ''}
                              ${cs.scenario ? `<div style="margin-top:4px;"><strong>【表现情境】</strong>${fmtRich(cs.scenario)}</div>` : ''}
                              ${cs.presentation ? `<div style="margin-top:4px;"><strong>【主要表现】</strong>${fmtRich(cs.presentation)}</div>` : ''}
                              ${cs.exam ? `<div style="margin-top:4px;"><strong>【评估观察】</strong>${fmtRich(cs.exam)}</div>` : ''}
                              ${cs.diagnosis ? `<div style="margin-top:4px;"><strong>【辨析判断】</strong>${fmtRich(cs.diagnosis)}</div>` : ''}
                              ${cs.analysis ? `<div style="margin-top:4px;"><strong>【机理剖析】</strong>${fmtRich(cs.analysis)}</div>` : ''}
                              ${cs.plan ? `<div style="margin-top:4px;"><strong>【调养/处置方案】</strong>${fmtRich(cs.plan)}</div>` : ''}
                              ${cs.treatment ? `<div style="margin-top:4px;"><strong>【调养/处置方案】</strong>${fmtRich(cs.treatment)}</div>` : ''}
                              ${cs.management ? `<div style="margin-top:4px;"><strong>【调养/处置方案】</strong>${fmtRich(cs.management)}</div>` : ''}
                              ${cs.outcome ? `<div style="margin-top:4px;"><strong>【跟踪转归】</strong>${fmtRich(cs.outcome)}</div>` : ''}
                              ${cs.takeaway ? `<div style="margin-top:4px;color:#14532d;"><strong>【核心启示】</strong>${fmtRich(cs.takeaway)}</div>` : ''}
                            </div>
                          </details>
                        </div>
                      </article>
                    `;
                  }).join('')}
                </div>
              ` : ''}
              ${sec.pearl ? `<div class="pearl-box"><strong>💡 核心心法与理性边界：</strong>${fmtRich(sec.pearl)}</div>` : ''}
            </section>
          `).join('') : ''}

          ${cwSub === 'qa' && (cw.qaList || []).length ? `
            <section class="meridian-article-card">
              <h2 style="margin:0 0 6px;font-size:20px;color:#7c2d12;">循经指压最高频实战答疑（${cw.qaList.length} 问实解）</h2>
              <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-muted);">点击任意问题展开完整解析，覆盖敲胆经淤青/失眠/切胆、压心包水声、经期孕期禁忌等核心疑惑。</p>
              <div class="cw-qa-list">
                ${cw.qaList.map((qa, qIdx) => `
                  <details class="cw-qa-item" ${qIdx < 2 ? 'open' : ''}>
                    <summary>Q${qIdx + 1}：${escHtml(String(qa.q || '').replace(/^\d+[\.、．]\s*/, ''))}</summary>
                    <div class="cw-qa-ans">${fmtRich(qa.a)}</div>
                  </details>
                `).join('')}
              </div>
            </section>
          ` : ''}
        `;
      }
    } else if (tab === 'dongshi') {
      const dkw = (state.dongshiKeyword || '').trim().toLowerCase();
      const dlist = DONGSHI_50.filter((pt) => !dkw || [pt.code, pt.name, pt.region, pt.location, pt.indications, pt.method].join(' ').toLowerCase().includes(dkw));
      bodyHtml = `
        <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
            <div class="p-conclusion-label">⚡ 董氏奇穴 (${DONGSHI_50.length}穴)：</div>
            <ul class="p-conclusion-list">
              <li>源自董景昌先生嫡传奇穴体系，讲究<strong>全息对应、倒马针法（二至三穴并列）、牵引针法与健侧动气取穴</strong></li>
              <li>在急慢性痛症、中风后遗、妇科与内脏杂病中常具速效；点击下方穴卡展开完整定位与配穴</li>
            </ul>
          </div>
          <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-jump-system="tcm" data-jump-course="tcm-acupuncture-deep">精读《针灸大成与董氏奇穴》 →</button>
        </div>
        <div class="filter-toolbar">
          <div style="font-size:13.5px;color:var(--text-muted);">命中 <strong>${dlist.length}</strong> / ${DONGSHI_50.length} 个董氏奇穴</div>
          <input id="dongshiSearchInput" class="inline-input" type="text" value="${escHtml(state.dongshiKeyword)}" placeholder="搜董氏奇穴名或病症：如 灵骨、大白、三重、驷马、腰痛、妇科..." />
        </div>
        <div class="acu-361-grid">
          ${dlist.map((pt) => renderAcupointCard(pt, false)).join('')}
        </div>
      `;
    } else if (tab === 'ziwu') {
      const nowHour = new Date().getHours();
      const ziwuClock = (DATA.tools && DATA.tools.ziwuClock) || [];
      const currentSlot = ziwuClock.find((z) => z.hours.includes(nowHour)) || ziwuClock[0];
      const slotMap = { '肺经': 'LU', '大肠经': 'LI', '胃经': 'ST', '脾经': 'SP', '心经': 'HT', '小肠经': 'SI', '膀胱经': 'BL', '肾经': 'KI', '心包经': 'PC', '三焦经': 'TE', '胆经': 'GB', '肝经': 'LR' };
      const specialDefs = [
        { key: '原穴', label: '十二原穴', rx: /原穴/ },
        { key: '络穴', label: '十五络穴', rx: /络穴|大络/ },
        { key: '郄穴', label: '十六郄穴', rx: /郄穴/ },
        { key: '背俞', label: '十二背俞穴', rx: /背俞|俞穴/ },
        { key: '募穴', label: '十二腹募穴', rx: /募穴/ },
        { key: '五输', label: '五输穴(井荥输经合)', rx: /井穴|荥穴|输穴|经穴|合穴/ },
        { key: '八会', label: '八会穴', rx: /八会/ },
        { key: '八脉交会', label: '八脉交会八穴', rx: /八脉交会/ },
        { key: '下合', label: '六腑下合穴', rx: /下合/ },
        { key: '四总穴', label: '四总穴与回阳要穴', rx: /四总穴|强壮|回阳|鬼穴/ }
      ];
      const activeSpDef = specialDefs.find((d) => d.key === state.specialFilter) || specialDefs[0];
      const matchedSp = ALL_385_POINTS.filter((pt) => (pt.special || []).some((sp) => activeSpDef.rx.test(sp)));

      bodyHtml = `
        ${currentSlot ? `
          <div class="ziwu-banner">
            <div>
              <div style="font-size:12px;opacity:0.88;">实时子午流注经络时钟（当前系统时间 ${String(nowHour).padStart(2, '0')}:00 时段 · 点击下方任意时辰卡片直达该经全穴！）</div>
              <div style="font-size:20px;font-weight:800;margin-top:4px;">此刻当令：${escHtml(currentSlot.branch)}（${escHtml(currentSlot.timeStr)}）· ${escHtml(currentSlot.meridian)}</div>
            </div>
            <div style="max-width:460px;font-size:13.5px;background:rgba(255,255,255,0.16);padding:10px 14px;border-radius:10px;">
              当令调养建议：${escHtml(currentSlot.tip)}
            </div>
          </div>
          <div class="ziwu-grid">
            ${ziwuClock.map((z) => {
              const targetId = Object.keys(slotMap).find((k) => z.meridian.includes(k));
              const mid = targetId ? slotMap[targetId] : 'LU';
              return `
                <div class="ziwu-cell ${z.branch === currentSlot.branch ? 'now' : ''}" style="cursor:pointer;" data-jump-meridian="${mid}" title="点击查看${escHtml(z.meridian)}全部国标穴位">
                  <strong>${escHtml(z.branch)} · ${escHtml(z.timeStr)}</strong>
                  <div style="color:#1b4332;font-weight:800;margin:3px 0;">${escHtml(z.meridian)} ↗</div>
                  <div style="color:var(--text-muted);font-size:11.5px;">${escHtml(z.tip)}</div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        <div class="p-conclusion-box" style="margin-bottom:14px;display:block;">
          <div style="font-weight:800;font-size:15px;color:#18181b;margin-bottom:8px;">★ 十大经典特定穴一键聚合总览（从 361 正经穴中自动提取）</div>
          <div class="chip-group" style="margin-bottom:8px;">
            ${specialDefs.map((d) => `<button class="chip ${state.specialFilter === d.key ? 'active' : ''}" data-special-filter="${escHtml(d.key)}">${escHtml(d.label)}</button>`).join('')}
          </div>
          <div style="font-size:13px;color:var(--text-muted);">已从十四正经中精准聚合 <strong>${escHtml(activeSpDef.label)}</strong> 共 <strong>${matchedSp.length}</strong> 个国标特定穴：</div>
        </div>

        <div class="acu-361-grid">
          ${matchedSp.map((pt) => renderAcupointCard(pt, true)).join('')}
        </div>
      `;
    } else if (tab === 'all435') {
      const akw = (state.all435Keyword || '').trim().toLowerCase();
      const matched = ALL_435_POINTS.filter((pt) => {
        if (state.all435Type !== 'all' && pt.groupType !== state.all435Type) return false;
        if (state.all435Region !== '全部' && pt.region !== state.all435Region) return false;
        if (!akw) return true;
        const txt = [pt.code, pt.name, pt.pinyin, pt.meridianName, pt.meridianShort, pt.region, ...(pt.special || []), pt.location, pt.indications, pt.method, pt.pair].join(' ').toLowerCase();
        return akw.split(/\s+/).every((part) => txt.includes(part));
      });
      const limit = state.all435ShowAll || akw ? matched.length : 60;
      const shown = matched.slice(0, limit);

      bodyHtml = `
        <div class="filter-toolbar" style="flex-direction:column;align-items:stretch;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div class="chip-group">
              <button class="chip ${state.all435Type === 'all' ? 'active' : ''}" data-all435-type="all">全部 (${S.totalAcupoints}穴)</button>
              <button class="chip ${state.all435Type === 'std361' ? 'active' : ''}" data-all435-type="std361">十四正经 (${S.std361Count}穴)</button>
              <button class="chip ${state.all435Type === 'ex24' ? 'active' : ''}" data-all435-type="ex24">国标经外奇穴 (${S.ex24Count}穴)</button>
              <button class="chip ${state.all435Type === 'dongshi50' ? 'active' : ''}" data-all435-type="dongshi50">董氏奇穴 (${S.dongshiCount}穴)</button>
            </div>
            <input id="all435SearchInput" class="inline-input" style="min-width:280px;" type="text" value="${escHtml(state.all435Keyword)}" placeholder="跨435穴秒搜：穴名/拼音/GB代号/症状(如 GB30、失眠、头痛、原穴)..." />
          </div>
          <div class="chip-group">
            ${regions.map((rg) => `<button class="chip ${state.all435Region === rg ? 'active' : ''}" data-all435-region="${escHtml(rg)}">部位：${escHtml(rg)}</button>`).join('')}
          </div>
        </div>

        <div style="font-size:13.5px;color:var(--text-muted);margin-bottom:12px;">
          共检索到 <strong>${matched.length}</strong> 个匹配腧穴（当前显示前 <strong>${shown.length}</strong> 穴）
        </div>

        <div class="acu-361-grid">
          ${shown.length ? shown.map((pt) => renderAcupointCard(pt, true)).join('') : '<div class="info-card">未找到匹配的腧穴，请尝试换用更简短的关键词（如“失眠”、“腰痛”、“ST36”、“胆经”）。</div>'}
        </div>

        ${matched.length > shown.length ? `
          <div style="text-align:center;margin-top:20px;">
            <button class="btn-meridian" data-all435-expand="1">展开显示全部 ${matched.length} 个匹配腧穴（剩余 ${matched.length - shown.length} 穴）</button>
          </div>
        ` : ''}
      `;
    } else if (tab === 'pedholo') {
      bodyHtml = window.CLASSICS_ENGINE && window.CLASSICS_ENGINE.renderPediatricHologramTab ? window.CLASSICS_ENGINE.renderPediatricHologramTab({ DATA, state, SITE_STATS }) : '';
    }

    return `
      <header class="p-page-header">
        <h1>中医经络腧穴总馆（${S.totalAcupoints} 穴）× 陈玉琴 / 吴清忠循经指压</h1>
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 核心结论：</div>
          <ul class="p-conclusion-list">
            <li>完整收录国家标准 <strong>十四正经 ${S.std361Count} 穴</strong> ＋ <strong>${S.ex24Count} 经外奇穴</strong> ＋ <strong>${S.dongshiCount} 董氏奇穴</strong>，配 <strong>15 经真人循行实拍图</strong></li>
            <li>深度融合 <strong>陈玉琴×吴清忠「一式三招」</strong>（敲胆经/早睡/压心包经）、24 症随症寻经矩阵与实时子午流注</li>
            <li>每穴标注精准定位、安全禁针红线与常用配穴，点图即可高清放大对照</li>
          </ul>
        </div>
      </header>

      <div class="meridian-subtabs" role="tablist">
        <button class="meridian-subtab ${tab === 'atlas361' ? 'active' : ''}" data-meridian-tab="atlas361">📍 十四正经 361 穴全景</button>
        <button class="meridian-subtab ${tab === 'chenwu' ? 'active' : ''}" data-meridian-tab="chenwu">👐 陈玉琴 × 吴清忠循经指压</button>
        <button class="meridian-subtab ${tab === 'dongshi' ? 'active' : ''}" data-meridian-tab="dongshi">⚡ 50 大董氏奇穴</button>
        <button class="meridian-subtab ${tab === 'ziwu' ? 'active' : ''}" data-meridian-tab="ziwu">🕰️ 子午流注 & 十大特定穴</button>
        <button class="meridian-subtab ${tab === 'pedholo' ? 'active' : ''}" data-meridian-tab="pedholo">👶 小儿推拿 & 全息止痛</button>
        <button class="meridian-subtab ${tab === 'all435' ? 'active' : ''}" data-meridian-tab="all435">🔍 435 穴跨经全库总搜</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ===================== 4. 延伸参考书目视图 =====================
  function renderImaCatalog() {
    const knowledgeBases = (DATA.imaCatalog && DATA.imaCatalog.knowledgeBases) || [];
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
      <header class="p-page-header" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <h1 style="margin:0;">延伸参考书目与医学典籍索引</h1>
            <p class="p-page-sub" style="margin:4px 0 0;">归档权威高校教材、历代古籍与临床诊疗指南书单（共 ${knowledgeBases.length} 大专题参考库），点击卡片即可展开详目或跳转站内正文</p>
          </div>
          <button class="btn-outline" data-go-classics="ancient">📚 进入中华历代古籍藏经阁（169 部） →</button>
        </div>
      </header>

      <div class="filter-toolbar">
        <div class="chip-group">
          <button class="chip ${state.imaFilterSystem === 'all' ? 'active' : ''}" data-ima-filter="all">全部参考库 (${knowledgeBases.length})</button>
          <button class="chip ${state.imaFilterSystem === 'tcm' ? 'active' : ''}" data-ima-filter="tcm">中医 / 经方 / 推拿书目</button>
          <button class="chip ${state.imaFilterSystem === 'western' ? 'active' : ''}" data-ima-filter="western">西医 / 康复 / 营养书目</button>
        </div>
        <input id="imaSearchInput" class="inline-input" type="text" value="${escHtml(state.imaKeyword)}" placeholder="筛选参考书名：如 人卫、解剖列车、伤寒论..." />
      </div>

      <div class="p-grid-2">
        ${filtered.length ? filtered.map((kb, ki) => {
          const pThemes = ['blue', 'mint', 'peach', 'sky', 'lav', 'rose'];
          const sysLbl = kb.system === 'tcm' ? '中医典籍' : (kb.system === 'both' ? '中西医融合' : '西医教材/指南');
          const cleanDesc = String(kb.description || '').replace(/（?85\s*项）?/g, '').replace(/ima\s*客户端/g, '原著书目');
          const descRaw = cleanDesc.split(/[。！？；]/)[0].replace(/[：:\s+、]+$/, '');
          const descShort = descRaw.length > 40 ? descRaw.slice(0, 39) + '…' : descRaw;
          const firstBooks = (kb.folders || []).flatMap((f) => f.books || []).slice(0, 3).join('、');
          const booksShort = firstBooks.length > 40 ? firstBooks.slice(0, 39) + '…' : firstBooks;
          return `
            <article class="p-card p-theme-${pThemes[ki % pThemes.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">📖</span><strong>${escHtml(kb.name)}</strong></div>
                <span class="p-card-badge">${sysLbl}</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>核心内容：</strong>${escHtml(descShort)}</li>
                  ${booksShort ? `<li><strong>代表书目：</strong>${escHtml(booksShort)}</li>` : ''}
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开全部 ${(kb.folders || []).length} 个分类目录与书单 ▾</summary>
                  <div class="p-raw-body">
                    <div>${escHtml(cleanDesc)}</div>
                    ${(kb.folders || []).map((f) => `
                      <div style="margin-top:8px;">
                        <strong>▸ ${escHtml(f.name)}（${f.count} 项）</strong>
                        <ul class="kb-book-list" style="margin:4px 0 0;">
                          ${(f.books || []).map((b) => `<li>${escHtml(b)}</li>`).join('')}
                        </ul>
                      </div>
                    `).join('')}
                  </div>
                </details>
                ${kb.relatedCourses && kb.relatedCourses.length ? `
                  <div class="p-card-footer">
                    <button class="btn-outline" data-jump-system="${kb.relatedCourses[0].startsWith('tcm') ? 'tcm' : 'western'}" data-jump-course="${kb.relatedCourses[0]}">
                      阅读站内精编正文 →
                    </button>
                  </div>
                ` : ''}
              </div>
            </article>
          `;
        }).join('') : '<div class="info-card">未找到匹配的参考书目。</div>'}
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

    (DATA.interactiveToolsV2?.checkupItems || []).forEach((ck) => {
      items.push({
        scope: 'tools',
        badge: '体检速查',
        title: `${ck.name}（${ck.dept}）`,
        desc: ck.summary,
        text: (ck.name + ' ' + ck.group + ' ' + ck.dept + ' ' + ck.summary + ' ' + ck.action).toLowerCase(),
        action: () => { state.checkupGroup = '全部'; state.checkupKeyword = ck.name.split('（')[0].split('/')[0].trim(); navigate('tools', { toolTab: 'checkup' }); }
      });
    });

    // 索引独立经络总馆全部 385 个国标经穴/奇穴
    ALL_385_POINTS.forEach((pt) => {
      items.push({
        scope: 'meridians',
        badge: `经络 · ${pt.code}`,
        title: `${pt.name}（${pt.code} · ${pt.meridianShort}）`,
        desc: `${pt.location}｜主治：${pt.indications}`.slice(0, 96),
        text: [pt.code, pt.name, pt.pinyin, pt.meridianName, pt.meridianShort, pt.region, ...(pt.special || []), pt.location, pt.indications, pt.method, pt.pair].join(' ').toLowerCase(),
        action: () => {
          state.activeMeridianId = pt.meridianId;
          state.meridianRegion = '全部';
          state.meridianSpecialOnly = false;
          state.meridianKeyword = pt.name;
          navigate('meridians', { meridianTab: 'atlas361', meridianId: pt.meridianId });
        }
      });
    });

    // 索引陈玉琴 × 吴清忠循经指压实战体系
    if (CHEN_WU) {
      (CHEN_WU.threeMoves || []).forEach((mv) => {
        items.push({
          scope: 'meridians',
          badge: '陈玉琴×吴清忠',
          title: `${mv.title}（${mv.tagline}）`,
          desc: (mv.goal || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['陈玉琴', '吴清忠', '人体使用手册', '循经指压', '一式三招', mv.title, mv.tagline, mv.goal, ...(mv.steps || []), mv.timing, mv.feedback, mv.contraindications].join(' ').toLowerCase(),
          action: () => navigate('meridians', { meridianTab: 'chenwu' })
        });
      });
      (CHEN_WU.symptomMatrix || []).forEach((row) => {
        items.push({
          scope: 'meridians',
          badge: '随症寻经指压',
          title: `${row.symptom} — ${row.keyPoints}`,
          desc: `${row.meridians}｜${row.technique}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['陈玉琴', '吴清忠', '循经指压', '随症寻经', row.symptom, row.category, row.meridians, row.keyPoints, row.technique, row.safetyNote].join(' ').toLowerCase(),
          action: () => { state.cwSymCategory = '全部'; state.cwSymKeyword = row.symptom.split('、')[0].split('/')[0]; navigate('meridians', { meridianTab: 'chenwu' }); }
        });
      });
      (CHEN_WU.sections || []).forEach((sec) => {
        items.push({
          scope: 'meridians',
          badge: '循经指压精讲',
          title: sec.heading,
          desc: (sec.lead || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['陈玉琴', '吴清忠', '人体使用手册', '循经指压', sec.heading, sec.lead || '', ...(sec.paragraphs || []), sec.pearl || ''].join(' ').toLowerCase(),
          action: () => navigate('meridians', { meridianTab: 'chenwu' })
        });
      });
    }

    // 索引五运六气、16首三因司天方、112首仲景经方、六大外治与家庭急症
    if (DATA.wuyunLiuqi) {
      (DATA.wuyunLiuqi.sanyinFormulas || []).forEach((f) => {
        items.push({
          scope: 'classics',
          badge: `三因司天方 · ${f.matchKey}`,
          title: `${f.name}（${f.eraTitle}）`,
          desc: `${f.composition}｜${f.indications}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['五运六气', '三因司天方', '陈无择', f.name, f.eraTitle, f.matchKey, f.composition, f.indications, f.mechanism].join(' ').toLowerCase(),
          action: () => { state.sanyinFilter = 'all'; state.sanyinKeyword = f.name; navigate('classics', { classicsTab: 'wuyun' }); }
        });
      });
      (DATA.wuyunLiuqi.focusYears || []).forEach((fy) => {
        items.push({
          scope: 'classics',
          badge: `五运六气 · ${fy.year}`,
          title: `${fy.year} ${fy.ganzhi}年五运六气排盘`,
          desc: `${fy.highlight}｜${fy.summary}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['五运六气', '排盘', String(fy.year), fy.ganzhi, fy.highlight, fy.summary, fy.advice].join(' ').toLowerCase(),
          action: () => { state.wuyunYear = fy.year; navigate('classics', { classicsTab: 'wuyun' }); }
        });
      });
    }
    [...(DATA.jingfangPart1 || []), ...(DATA.jingfangPart2 || [])].forEach((f) => {
      items.push({
        scope: 'classics',
        badge: `仲景经方 · ${f.family}`,
        title: `${f.name}（${f.source}）`,
        desc: `${f.keySymptoms}｜${f.huangType}`.replace(/\*\*/g, '').slice(0, 94),
        text: ['仲景经方', '伤寒论', '金匮要略', '胡希恕', '黄煌', '倪海厦', f.name, f.family, f.sixMeridian, f.source, f.keySymptoms, f.abdominalSign, f.huangType, f.evolution, ...(f.tags || []), ...(f.ingredients || []).map((i) => i.herb)].join(' ').toLowerCase(),
        action: () => { state.jfFamily = '全部'; state.jfKeyword = f.name; navigate('classics', { classicsTab: 'jingfang' }); }
      });
    });
    if (DATA.externalFirstAid) {
      (DATA.externalFirstAid.externalTherapies || []).forEach((th) => {
        items.push({
          scope: 'classics',
          badge: '中医外治实操',
          title: `${th.name}（${th.tagline}）`,
          desc: (th.principle || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['中医外治', '艾灸', '刮痧', '拔罐', '放血', '五音', th.name, th.tagline, th.principle, ...(th.methods || [])].join(' ').toLowerCase(),
          action: () => { state.extTherapyId = th.id; navigate('classics', { classicsTab: 'external' }); }
        });
      });
      (DATA.externalFirstAid.firstAidTrees || []).forEach((tr) => {
        items.push({
          scope: 'tools',
          badge: '家庭急救分诊',
          title: `${tr.icon || '🚨'} ${tr.title}（${tr.goldenTime}）`,
          desc: (tr.summary || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['家庭急救', '急救', '120', 'CPR', '海姆立克', tr.title, tr.summary, ...(tr.redFlags || []), ...(tr.steps || [])].join(' ').toLowerCase(),
          action: () => { state.firstAidId = tr.id; navigate('tools', { toolTab: 'firstaid' }); }
        });
      });
    }
    if (DATA.drugSafety) {
      (DATA.drugSafety.herbWestConflicts || []).forEach((cf) => {
        items.push({
          scope: 'tools',
          badge: '中西药冲突避坑',
          title: `${cf.title}（${(cf.herbs || []).slice(0, 3).join('/')}）`,
          desc: `${cf.mechanism}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['十八反', '十九畏', '用药禁忌', '中西药联用', cf.title, ...(cf.herbs || []), cf.mechanism, cf.recommendation].join(' ').toLowerCase(),
          action: () => navigate('tools', { toolTab: 'drugsafety' })
        });
      });
    }
    if (DATA.otcPatentMeds) {
      (DATA.otcPatentMeds.medicines || []).forEach((m) => {
        items.push({
          scope: 'tools',
          badge: `中成药 · ${m.category}`,
          title: `${m.name}（${m.source}）`,
          desc: `${m.targetPattern}｜避坑：${m.wrongBuyPitfall}`.replace(/\*\*/g, '').slice(0, 94),
          text: ['中成药', 'OTC', '药店', m.name, m.category, m.source, m.composition, m.targetPattern, m.tonguePulse, m.wrongBuyPitfall, m.westDrugAlert, ...(m.tags || [])].join(' ').toLowerCase(),
          action: () => { state.otcCategory = '全部'; state.otcKeyword = m.name; navigate('tools', { toolTab: 'otc' }); }
        });
      });
    }
    if (DATA.tonguePulseLab) {
      (DATA.tonguePulseLab.diagnosisProfiles || []).forEach((pf) => {
        items.push({
          scope: 'tools',
          badge: '舌诊自检',
          title: `${pf.name}（${pf.badge}）`,
          desc: (pf.mechanism || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['舌诊', '看舌', '舌苔', pf.name, pf.badge, pf.mechanism, pf.commonSymptoms, pf.suggestedFormulas].join(' ').toLowerCase(),
          action: () => navigate('tools', { toolTab: 'tongue' })
        });
      });
      (DATA.tonguePulseLab.pulsePairs || []).forEach((p) => {
        items.push({
          scope: 'tools',
          badge: '28脉指感',
          title: p.pairTitle,
          desc: `${p.left?.name} vs ${p.right?.name}｜${p.keyDiff}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['脉诊', '切脉', '28脉', p.pairTitle, p.category, p.left?.name, p.left?.fingerFeel, p.right?.name, p.right?.fingerFeel, p.keyDiff].join(' ').toLowerCase(),
          action: () => { state.pulseCat = p.category || '全部'; navigate('tools', { toolTab: 'tongue' }); }
        });
      });
    }

    if (DATA.pediatricHologram) {
      (DATA.pediatricHologram.pediatricPoints || []).forEach((pt) => {
        items.push({
          scope: 'meridians',
          badge: `小儿推拿 · ${pt.region}`,
          title: `${pt.name}（${pt.direction}）`,
          desc: `${pt.location}｜${pt.indications}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['小儿推拿', '儿科', pt.name, pt.region, pt.location, pt.direction, pt.indications].join(' ').toLowerCase(),
          action: () => navigate('meridians', { meridianTab: 'pedholo' })
        });
      });
      (DATA.pediatricHologram.hologramPairs || []).forEach((hp) => {
        items.push({
          scope: 'meridians',
          badge: '全息对称止痛',
          title: `${hp.painSite} → ${hp.targetPoints}`,
          desc: `${hp.principle}｜${hp.method}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['全息', '腕踝针', '左病右治', '上病下治', hp.painSite, hp.category, hp.targetPoints, hp.principle, hp.method].join(' ').toLowerCase(),
          action: () => navigate('meridians', { meridianTab: 'pedholo' })
        });
      });
    }
    if (DATA.labTriageGuide) {
      (DATA.labTriageGuide.triageRegions || []).forEach((reg) => {
        (reg.symptoms || []).forEach((s) => {
          items.push({
            scope: 'tools',
            badge: `智能导诊 · ${s.primaryDept}`,
            title: `${s.title}（首选：${s.primaryDept}）`,
            desc: `准备：${s.prep}｜备选：${s.backupDept}`.replace(/\*\*/g, '').slice(0, 92),
            text: ['挂号', '导诊', '看什么科', reg.name, s.title, s.primaryDept, s.backupDept, s.prep].join(' ').toLowerCase(),
            action: () => { state.triageRegion = reg.id; state.triageKeyword = s.title.slice(0, 4); navigate('tools', { toolTab: 'triage' }); }
          });
        });
      });
    }

    if (window.IMAGING_PREVENT_DATA) {
      (window.IMAGING_PREVENT_DATA.terms || []).forEach((t) => {
        items.push({
          scope: 'tools',
          badge: '报告术语白话',
          title: `${t.term}（${t.level === 'red' ? '🔴高危' : (t.level === 'yellow' ? '🟡随访' : '🟢良性')}）`,
          desc: (t.plainTruth || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['检查报告', 'B超', 'CT', 'MRI', '胃镜', '肠镜', t.term, ...(t.aliases || []), t.plainTruth, t.sizeOrGradeRule, t.followUpPlan].join(' ').toLowerCase(),
          action: () => { state.imagingSubTab = 'terms'; state.imagingCat = 'all'; state.imagingLvl = 'all'; state.imagingKeyword = t.term.split('（')[0]; navigate('tools', { toolTab: 'imaging' }); }
        });
      });
    }
    if (window.DUAL_TRACK_DISEASES) {
      (window.DUAL_TRACK_DISEASES.diseases || []).forEach((d) => {
        items.push({
          scope: 'tools',
          badge: '中西同屏对照',
          title: d.name,
          desc: (d.summary || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['中西医结合', '慢病对照', d.name, ...(d.tags || []), d.summary, d.tcm?.corePathogenesis, ...(d.tcm?.patterns || []).map((p) => p.type + ' ' + p.jingfangOrFormula)].join(' ').toLowerCase(),
          action: () => { state.dualCat = 'all'; state.dualKeyword = ''; state.dualActiveId = d.id; navigate('tools', { toolTab: 'dualtrack' }); }
        });
      });
    }
    if (window.DISEASE_DIET_DATA) {
      (window.DISEASE_DIET_DATA.diets || []).forEach((d) => {
        items.push({
          scope: 'tools',
          badge: '慢病红黄绿灯饮食',
          title: `${d.icon || '🥗'} ${d.name}`,
          desc: (d.coreTarget || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['饮食', '忌口', '食谱', d.name, d.group, d.coreTarget, ...(d.redList || []).map((x) => x.food), ...(d.mythBusters || []).map((x) => x.myth)].join(' ').toLowerCase(),
          action: () => { state.dietGroup = '全部'; state.dietKeyword = ''; state.dietActiveId = d.id; navigate('tools', { toolTab: 'diet' }); }
        });
      });
    }
    if (window.TCM_CLASSICS_SUPPLEMENT) {
      (window.TCM_CLASSICS_SUPPLEMENT.ancientBooks || []).forEach((b) => {
        items.push({
          scope: 'classics',
          badge: `古籍 · ${b.eraGroup}`,
          title: `《${b.title.replace(/^《|》$/g, '')}》（${b.author}）`,
          desc: `${b.era}｜${(b.coreSummary || '').replace(/\*\*/g, '').slice(0, 82)}`,
          text: ['古籍', '古书', '中医藏书', b.title, b.alias || '', b.era, b.eraGroup, b.author, b.category, b.coreSummary, b.classicQuote, b.keyFormulas].join(' ').toLowerCase(),
          action: () => { state.ancientSubTab = 'catalog'; state.ancientEra = '全部'; state.ancientCat = '全部'; state.ancientImaOnly = false; state.ancientKeyword = b.title.replace(/^《|》$/g, ''); navigate('classics', { classicsTab: 'ancient' }); }
        });
      });
      const fsup = window.TCM_CLASSICS_SUPPLEMENT.fourSupplements || {};
      Object.entries(fsup).forEach(([k, mod]) => {
        items.push({
          scope: 'classics',
          badge: '中医实战补遗',
          title: mod.title,
          desc: (mod.overview || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['古籍补遗', '圆运动', '医林改错', '逐瘀汤', '腹诊', '煎药', mod.title, mod.subtitle, mod.overview].join(' ').toLowerCase(),
          action: () => { state.ancientSubTab = k; navigate('classics', { classicsTab: 'ancient' }); }
        });
      });
    }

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

    // 全身 60 块肌肉、36 招运动康复处方、神经系统与九大流派纳入全站秒搜
    const allRehabMuscles = [
      ...((window.REHAB_MUSCLES_A && window.REHAB_MUSCLES_A.muscles) || []),
      ...((window.REHAB_MUSCLES_B && window.REHAB_MUSCLES_B.muscles) || [])
    ];
    allRehabMuscles.forEach((m) => {
      items.push({
        scope: 'rehab',
        badge: `肌肉图解 · ${m.shortTag || '骨骼肌'}`,
        title: `${m.name}（${m.enName || ''}）`,
        desc: `神经：${String(m.nerve || '').replace(/\*\*/g, '')}｜激痛牵涉：${String(m.triggerPoint || '').replace(/\*\*/g, '').slice(0, 62)}`,
        text: ['肌肉', '解剖', '激痛点', '拉伸', '运动康复', m.name, m.enName, m.shortTag, m.origin, m.insertion, m.nerve, m.fasciaChain, m.biomechanics, m.triggerPoint, m.releaseStretch, m.strengthen].join(' ').toLowerCase(),
        action: () => {
          state.rehabTab = 'muscles';
          state.rehabMuscleRegion = m.region;
          state.rehabMuscleKw = '';
          state.rehabFocusMuscleId = m.id;
          state.pages = { ...(state.pages || {}), rehabMuscles: 1 };
          navigate('rehab', { rehabTab: 'muscles' });
        }
      });
    });
    if (window.REHAB_NEURO_DATA) {
      (window.REHAB_NEURO_DATA.exercises || []).forEach((ex) => {
        items.push({
          scope: 'rehab',
          badge: `康复动作 · ${ex.regionLabel}`,
          title: ex.name,
          desc: `目标：${ex.targets}｜适用：${(ex.indications || '').replace(/\*\*/g, '').slice(0, 56)}`,
          text: ['运动康复', '康复动作', '拉伸', '强化', ex.name, ex.regionLabel, ex.categoryLabel, ex.targets, ex.indications, ...(ex.steps || [])].join(' ').toLowerCase(),
          action: () => {
            state.rehabExRegion = 'all';
            state.rehabExCat = 'all';
            state.rehabExKw = ex.name;
            navigate('rehab', { rehabTab: 'exercises' });
          }
        });
      });
      (window.REHAB_NEURO_DATA.spinalRoots || []).forEach((r) => {
        items.push({
          scope: 'rehab',
          badge: `脊神经根 · ${r.root}`,
          title: `${r.root} 神经根定位（${r.symptomTag}）`,
          desc: `皮节：${r.dermatome}｜肌节：${r.myotome}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['神经根', '皮节', '肌节', '手麻', '腿麻', '无力', r.root, r.symptomTag, r.dermatome, r.myotome, r.differential].join(' ').toLowerCase(),
          action: () => {
            state.rehabNeuroSub = 'roots';
            state.rehabActiveRoot = r.root;
            navigate('rehab', { rehabTab: 'neuro' });
          }
        });
      });
      (window.REHAB_NEURO_DATA.peripheralNerves || []).forEach((pn) => {
        const sitesStr = Array.isArray(pn.entrapmentSites) ? pn.entrapmentSites.join(' / ') : String(pn.entrapmentSites || '');
        items.push({
          scope: 'rehab',
          badge: '周围神经松动术',
          title: `${pn.name}卡压定位与滑行松动术`,
          desc: `卡压点：${sitesStr}`.replace(/\*\*/g, '').slice(0, 92),
          text: ['周围神经', '神经松动', '滑行', '卡压', pn.name, pn.roots, sitesStr, pn.symptoms].join(' ').toLowerCase(),
          action: () => {
            state.rehabNeuroSub = 'flossing';
            navigate('rehab', { rehabTab: 'neuro' });
          }
        });
      });
      (window.REHAB_NEURO_DATA.rehabSchools || []).forEach((sc) => {
        items.push({
          scope: 'rehab',
          badge: '国际康复流派',
          title: `${sc.name}（${sc.founder}）`,
          desc: (sc.coreIdea || '').replace(/\*\*/g, '').slice(0, 92),
          text: ['康复流派', sc.name, sc.founder, sc.coreIdea, sc.assessment, sc.signatureMoves].join(' ').toLowerCase(),
          action: () => {
            state.rehabSchoolSub = 'nine';
            navigate('rehab', { rehabTab: 'schools' });
          }
        });
      });
    }

    // 舌诊全图谱总馆全文索引（舌质/舌苔/舌下络脉/18复合实战/30方证/小儿慢病/7部古籍）
    if (window.TONGUE_ATLAS_CORE) {
      const core = window.TONGUE_ATLAS_CORE;
      [...(core.tongueSpirits || []), ...(core.tongueColors || []), ...(core.tongueShapes || []), ...(core.tongueStates || [])].forEach((t) => {
        items.push({
          scope: 'tongue',
          badge: `舌诊 · ${t.group || '舌质'}`,
          title: t.name,
          desc: (t.eyeCue || '').replace(/\*\*/g, '').slice(0, 96),
          text: ['舌诊', '舌象', t.name, t.group, t.eyeCue, t.mechanism, t.diff, t.remedy, t.redFlag].join(' ').toLowerCase(),
          action: () => {
            state.tongueBodySub = 'all';
            state.tongueKw = t.name.split('（')[0];
            navigate('tongue', { tongueTab: 'body' });
          }
        });
      });
    }
    if (window.TONGUE_ATLAS_COATING) {
      const coat = window.TONGUE_ATLAS_COATING;
      [...(coat.coatTextures || []), ...(coat.coatColors || [])].forEach((c) => {
        items.push({
          scope: 'tongue',
          badge: `舌诊 · ${c.family || c.group || '舌苔'}`,
          title: c.name,
          desc: (c.eyeCue || '').replace(/\*\*/g, '').slice(0, 96),
          text: ['舌诊', '舌苔', c.name, c.family, c.group, c.eyeCue, c.mechanism, c.diff, c.remedy].join(' ').toLowerCase(),
          action: () => {
            state.tongueCoatSub = c.family ? 'colors' : 'textures';
            navigate('tongue', { tongueTab: 'coating' });
          }
        });
      });
    }
    if (window.TONGUE_ATLAS_CLINICAL) {
      const clin = window.TONGUE_ATLAS_CLINICAL;
      (clin.clinicalModels || []).forEach((m) => {
        items.push({
          scope: 'tongue',
          badge: `舌诊实战 · ${m.category}`,
          title: m.name,
          desc: (m.eyeCue || '').replace(/\*\*/g, '').slice(0, 96),
          text: ['舌诊', '复合舌象', m.name, m.category, m.eyeCue, m.symptoms, m.mechanism, m.remedy, m.pitfall].join(' ').toLowerCase(),
          action: () => {
            state.tongueClinSub = 'models';
            state.tongueClinCat = '全部';
            state.tongueClinKw = m.name.replace(/^\d+\s*·\s*/, '').split('（')[0];
            navigate('tongue', { tongueTab: 'clinical' });
          }
        });
      });
      (clin.formulaMappings || []).forEach((f) => {
        items.push({
          scope: 'tongue',
          badge: '舌象方证',
          title: `${f.formula}（${f.tongue}）`,
          desc: `${f.keyCue}｜忌：${f.caution}`.slice(0, 96),
          text: ['舌诊方证', f.formula, f.cat, f.tongue, f.keyCue, f.caution].join(' ').toLowerCase(),
          action: () => {
            state.tongueClinSub = 'formulas';
            state.tongueClinKw = f.formula.split('/')[0].trim();
            navigate('tongue', { tongueTab: 'clinical' });
          }
        });
      });
    }
    if (window.TONGUE_ATLAS_COMPLETE) {
      const comp = window.TONGUE_ATLAS_COMPLETE;
      (comp.oralDifferentials || []).forEach((od) => {
        items.push({
          scope: 'tongue',
          badge: '口腔黏膜鉴别',
          title: od.name,
          desc: (od.truth || '').replace(/\*\*/g, '').slice(0, 96),
          text: ['舌诊', '口腔病', od.name, od.look, od.truth, od.tcmView, od.whenToSeeDoctor].join(' ').toLowerCase(),
          action: () => {
            state.tongueCompSub = 'oral';
            navigate('tongue', { tongueTab: 'compare' });
          }
        });
      });
    }

    return items;
  }

  // 延迟懒加载全文索引：首屏 0 阻塞秒开，首次点击搜索时并发加载全库并构建索引
  function getSearchIndex() {
    if (!_cachedSearchIndex) _cachedSearchIndex = buildSearchIndex();
    return _cachedSearchIndex;
  }
  let currentSearchMatches = [];

  function renderSearchResults() {
    const input = document.getElementById('globalSearchInput');
    const container = document.getElementById('searchResults');
    const kw = (input.value || '').trim().toLowerCase();

    if (window.MED_LOADER && !window.MED_LOADER.isGroupLoaded('all')) {
      container.innerHTML = `<div style="padding:28px;text-align:center;color:var(--text-muted);"><div class="lazy-spinner"></div><div>正在极速索引全站 72 卷医学全书、169 部历代古籍与全部词典…</div></div>`;
      window.MED_LOADER.ensureGroup('all').then(() => {
        refreshMergedData();
        renderSearchResults();
      });
      return;
    }

    const list = getSearchIndex().filter((item) => {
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
    if (state.isLoadingGroup) {
      root.innerHTML = `
        <div class="lazy-loading-panel">
          <div class="lazy-spinner"></div>
          <h3 style="margin:0 0 6px;color:var(--accent);">正在按需载入分馆典籍…</h3>
          <div style="font-size:13.5px;color:var(--text-muted);">${escHtml(state.loadingGroupLabel || '医学全科数据库')}</div>
        </div>
      `;
      syncMobileDrawer();
      return;
    }
    if (state.view === 'home') root.innerHTML = renderHome();
    else if (state.view === 'western') root.innerHTML = renderCurriculum('western');
    else if (state.view === 'tcm') root.innerHTML = renderCurriculum('tcm');
    else if (state.view === 'meridians') root.innerHTML = renderMeridians();
    else if (state.view === 'rehab') root.innerHTML = window.REHAB_ENGINE ? window.REHAB_ENGINE.renderRehabView({ DATA, state, SITE_STATS }) : '';
    else if (state.view === 'tongue') root.innerHTML = window.TONGUE_ENGINE ? window.TONGUE_ENGINE.renderTongueView({ DATA, state, SITE_STATS }) : '';
    else if (state.view === 'classics') root.innerHTML = window.CLASSICS_ENGINE ? window.CLASSICS_ENGINE.renderClassicsView({ DATA, state, SITE_STATS }) : '';
    else if (state.view === 'tools') root.innerHTML = renderTools();
    else if (state.view === 'guide') root.innerHTML = window.GUIDE_ENGINE ? window.GUIDE_ENGINE.renderGuideView({ state, SITE_STATS }) : '';
    else if (state.view === 'qbank') root.innerHTML = window.QBANK_ENGINE ? window.QBANK_ENGINE.renderQbankView({ DATA, state }) : '';
    else if (state.view === 'ima') root.innerHTML = renderImaCatalog();
    syncMobileDrawer();
    bindDynamicInputs();
  }

  function bindDynamicInputs() {
    const map = [
      ['imaSearchInput', 'imaKeyword'],
      ['herbSearchInput', 'herbKeyword'],
      ['formulaSearchInput', 'formulaKeyword'],
      ['acupointSearchInput', 'acupointKeyword'],
      ['labSearchInput', 'labKeyword'],
      ['orthoSearchInput', 'orthoKeyword'],
      ['checkupSearchInput', 'checkupKeyword'],
      ['meridianPointSearchInput', 'meridianKeyword'],
      ['cwSymSearchInput', 'cwSymKeyword'],
      ['dongshiSearchInput', 'dongshiKeyword'],
      ['all435SearchInput', 'all435Keyword'],
      ['sanyinSearchInput', 'sanyinKeyword'],
      ['jfSearchInput', 'jfKeyword'],
      ['extProtoSearchInput', 'extProtoKeyword'],
      ['otcSearchInput', 'otcKeyword'],
      ['triageSearchInput', 'triageKeyword'],
      ['imagingSearchInput', 'imagingKeyword'],
      ['dualSearchInput', 'dualKeyword'],
      ['dietSearchInput', 'dietKeyword'],
      ['ancientSearchInput', 'ancientKeyword'],
      ['rehabMuscleSearchInput', 'rehabMuscleKw'],
      ['rehabExSearchInput', 'rehabExKw'],
      ['rehabBookSearchInput', 'rehabBookKw'],
      ['tongueSearchInput', 'tongueKw'],
      ['tongueClinSearchInput', 'tongueClinKw']
    ];
    if (window.BIOMECH_SIM && state.view === 'rehab' && state.rehabTab === 'sim') {
      window.BIOMECH_SIM.bindInteractiveEvents(state);
    }
    document.querySelectorAll('[data-visit-field]').forEach((el) => {
      el.addEventListener('input', (e) => {
        state.visitDraft = state.visitDraft || { chief: '', timeline: '', meds: '', questions: '' };
        state.visitDraft[el.dataset.visitField] = e.target.value;
      });
    });
    document.querySelectorAll('[data-cbc-key]').forEach((el) => {
      el.addEventListener('change', (e) => {
        const k = el.dataset.cbcKey;
        state.cbc[k] = Number(e.target.value) || 0;
        render();
      });
    });
    const ldlInput = document.querySelector('[data-ldl-val]');
    if (ldlInput) {
      ldlInput.addEventListener('change', (e) => {
        state.ldlVal = Number(e.target.value) || 0;
        render();
      });
    }
    const wyInput = document.getElementById('wuyunYearInput');
    if (wyInput) {
      wyInput.addEventListener('change', (e) => {
        const y = parseInt(e.target.value, 10);
        if (y >= 1900 && y <= 2100) { state.wuyunYear = y; render(); }
      });
    }
    const impInput = document.getElementById('importProgressFile');
    if (impInput) {
      impInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            state.progress = {
              mastered: parsed.mastered || {},
              bookmarks: parsed.bookmarks || {},
              wrongBook: parsed.wrongBook || {},
              qbank: parsed.qbank && typeof parsed.qbank === 'object' ? { done: parsed.qbank.done || {}, favs: parsed.qbank.favs || {} } : { done: {}, favs: {} },
              notes: Array.isArray(parsed.notes) ? parsed.notes : [],
              lastVisited: parsed.lastVisited || null,
              familyHealth: parsed.familyHealth && Array.isArray(parsed.familyHealth.members) && parsed.familyHealth.members.length ? parsed.familyHealth : defaultFamilyHealth()
            };
            saveProgress();
            alert('备份恢复成功！已同步你的学习进度、收藏、错题本、个人笔记与家庭健康档案。');
            render();
          } catch (err) {
            alert('备份文件格式无效，请选择本站导出的 .json 备份文件。');
          }
        };
        reader.readAsText(file);
      });
    }
    const qbImp = document.getElementById('qbImportInput');
    if (qbImp) {
      qbImp.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            const srcQb = parsed.qbank || (parsed.done ? parsed : null);
            const srcWrong = parsed.wrongBook || (parsed.qbank && parsed.qbank.wrong) || null;
            if (!srcQb) { showToast('文件内未找到有效的题库进度数据'); return; }
            state.progress.qbank = {
              done: { ...(state.progress.qbank?.done || {}), ...(srcQb.done || {}) },
              favs: { ...(state.progress.qbank?.favs || {}), ...(srcQb.favs || {}) }
            };
            if (srcWrong) {
              state.progress.wrongBook = { ...(state.progress.wrongBook || {}), ...srcWrong };
            }
            saveProgress();
            showToast('📂 刷题记录、收藏与错题本已合并恢复！');
            render();
          } catch (err) {
            showToast('备份文件格式无效，请选择导出的 JSON 文件');
          }
        };
        reader.readAsText(file);
      });
    }
    const qbKwInput = document.getElementById('qbSearchInput');
    if (qbKwInput) {
      qbKwInput.addEventListener('input', (e) => {
        state.qbank.kw = e.target.value;
        state.qbank.stage = 0;
        state.qbank.stagesOpen = false;
        state.qbank.stagePage = -1;
        state.qbank.idx = 0;
        state.qbank.sheetPage = -1;
        const pos = e.target.selectionStart;
        render();
        const refreshed = document.getElementById('qbSearchInput');
        if (refreshed) { refreshed.focus(); refreshed.setSelectionRange(pos, pos); }
      });
    }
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
    const rawTarget = e.target;
    const target = rawTarget && rawTarget.nodeType === 1 ? rawTarget : (rawTarget && rawTarget.parentElement);
    if (!target) return;

    const navPill = target.closest('.nav-pill, .mb-nav-item');
    if (navPill) { navigate(navPill.dataset.view); return; }

    if (target.closest('#brandBtn')) { navigate('home'); return; }

    if (target.closest('#mobileSidebarBtn') || target.closest('#fabOpenDrawer')) {
      if (state.view !== 'western' && state.view !== 'tcm') {
        state.mobileSidebarOpen = true;
        navigate('western');
        state.mobileSidebarOpen = true;
        render();
      } else {
        state.mobileSidebarOpen = !state.mobileSidebarOpen;
        render();
      }
      return;
    }

    if (target.closest('#closeMobileDrawerBtn') || target.id === 'mobileDrawerBackdrop') {
      state.mobileSidebarOpen = false;
      render();
      return;
    }

    if (target.closest('#fabScrollTop')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const modeBtn = target.closest('[data-course-tab]');
    if (modeBtn) {
      state.courseTab = modeBtn.dataset.courseTab;
      syncUrlHash();
      render();
      window.scrollTo(0, 0);
      return;
    }

    // 思维导图折叠 / 64科一章一页翻书 / 完整精读与导图速览切换 / 首页图谱分类 / 长专题子块 / 通用分页
    if (target.closest('[data-toggle-mindmap]')) {
      state.mindmapCollapsed = !state.mindmapCollapsed;
      render();
      return;
    }

    const selSecBtn = target.closest('[data-select-section]');
    if (selSecBtn) {
      const raw = selSecBtn.dataset.selectSection;
      state.activeSectionIdx = (raw === 'visuals' || raw === 'all') ? raw : Number(raw);
      render();
      const bar = document.querySelector('.chapter-control-bar');
      if (bar) {
        const y = Math.max(0, bar.getBoundingClientRect().top + (window.pageYOffset || 0) - 82);
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      return;
    }

    const rmBtn = target.closest('[data-read-mode]');
    if (rmBtn) {
      state.courseReadMode = rmBtn.dataset.readMode;
      render();
      showToast(state.courseReadMode === 'full' ? '📖 已切换至完整原文展开模式' : '✨ 已切换至精炼卡片模式（点击卡片下方可展开原文）');
      return;
    }

    if (target.closest('[data-toggle-home-gallery]')) {
      state.homeGalleryOpen = !state.homeGalleryOpen;
      render();
      return;
    }

    const hAtlasCat = target.closest('[data-home-atlas-cat]');
    if (hAtlasCat) {
      state.homeAtlasCat = hAtlasCat.dataset.homeAtlasCat;
      state.homeAtlasShowAll = false;
      render();
      return;
    }

    if (target.closest('[data-home-atlas-more]')) {
      state.homeAtlasShowAll = !state.homeAtlasShowAll;
      render();
      return;
    }

    const cwSubBtn = target.closest('[data-cw-sub]');
    if (cwSubBtn) { state.cwSubTab = cwSubBtn.dataset.cwSub; render(); return; }

    const wySubBtn = target.closest('[data-wuyun-sub]');
    if (wySubBtn) { state.wuyunSubTab = wySubBtn.dataset.wuyunSub; render(); return; }

    const extSubBtn = target.closest('[data-ext-sub]');
    if (extSubBtn) { state.extSubTab = extSubBtn.dataset.extSub; render(); return; }

    const pgBtn = target.closest('[data-pg-key]');
    if (pgBtn && !pgBtn.disabled) {
      const k = pgBtn.dataset.pgKey;
      state.pages = state.pages || {};
      state.pages[k] = Math.max(1, Number(pgBtn.dataset.pgTo) || 1);
      render();
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }

    const pgAllBtn = target.closest('[data-pg-toggle-all]');
    if (pgAllBtn) {
      const k = pgAllBtn.dataset.pgToggleAll;
      state.showAll = state.showAll || {};
      state.showAll[k] = !state.showAll[k];
      render();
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
    if (goView) {
      const pop = document.getElementById('prefsPopover');
      if (pop) pop.classList.add('hidden');
      navigate(goView.dataset.goView);
      return;
    }

    const guideJump = target.closest('[data-guide-jump]');
    if (guideJump) {
      state.guideTab = guideJump.dataset.guideJump || 'map';
      navigate('guide');
      return;
    }

    const guideTabBtn = target.closest('[data-guide-tab]');
    if (guideTabBtn) {
      state.guideTab = guideTabBtn.dataset.guideTab;
      syncUrlHash();
      render();
      return;
    }

    const guideRoleBtn = target.closest('[data-guide-role]');
    if (guideRoleBtn) {
      state.guideRole = guideRoleBtn.dataset.guideRole;
      render();
      return;
    }

    if (target.closest('[data-open-search]')) {
      openSearch();
      return;
    }

    if (target.closest('[data-open-prefs]')) {
      const pop = document.getElementById('prefsPopover');
      if (pop) pop.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const goTool = target.closest('[data-go-tool]');
    if (goTool) { navigate('tools', { toolTab: goTool.dataset.goTool }); return; }

    const goMeridian = target.closest('[data-go-meridian]');
    if (goMeridian) { navigate('meridians', { meridianTab: goMeridian.dataset.goMeridian }); return; }

    const goRehab = target.closest('[data-go-rehab]');
    if (goRehab) { navigate('rehab', { rehabTab: goRehab.dataset.goRehab }); return; }

    const goTongue = target.closest('[data-go-tongue]');
    if (goTongue) { navigate('tongue', { tongueTab: goTongue.dataset.goTongue }); return; }

    const tgTab = target.closest('[data-tg-tab]');
    if (tgTab) {
      state.tongueTab = tgTab.dataset.tgTab;
      if (tgTab.dataset.tgCoatsub) state.tongueCoatSub = tgTab.dataset.tgCoatsub;
      syncUrlHash();
      render();
      window.scrollTo(0, 0);
      return;
    }

    const tgZsys = target.closest('[data-tg-zsys]');
    if (tgZsys) { state.tongueZoneSys = tgZsys.dataset.tgZsys; render(); return; }

    const tgZone = target.closest('[data-tongue-zone]');
    if (tgZone) { state.tongueActiveZone = tgZone.dataset.tongueZone; render(); return; }

    const tgBsub = target.closest('[data-tg-bodysub]');
    if (tgBsub) { state.tongueBodySub = tgBsub.dataset.tgBodysub; state.tongueKw = ''; render(); return; }

    const tgCsub = target.closest('[data-tg-coatsub]');
    if (tgCsub) { state.tongueCoatSub = tgCsub.dataset.tgCoatsub; render(); return; }

    const tgCompsub = target.closest('[data-tg-compsub]');
    if (tgCompsub) { state.tongueCompSub = tgCompsub.dataset.tgCompsub; render(); return; }

    const tgSpecsub = target.closest('[data-tg-specsub]');
    if (tgSpecsub) { state.tongueSpecSub = tgSpecsub.dataset.tgSpecsub; render(); return; }

    const tgClinsub = target.closest('[data-tg-clinsub]');
    if (tgClinsub) { state.tongueClinSub = tgClinsub.dataset.tgClinsub; render(); return; }

    const tgClincat = target.closest('[data-tg-clincat]');
    if (tgClincat) { state.tongueClinCat = tgClincat.dataset.tgClincat; render(); return; }

    const tgLabsub = target.closest('[data-tg-labsub]');
    if (tgLabsub) { state.tongueLabSub = tgLabsub.dataset.tgLabsub; render(); return; }

    const tgQuizOpt = target.closest('[data-tg-quiz-q]');
    if (tgQuizOpt) {
      state.tongueQuizAns = { ...(state.tongueQuizAns || {}), [tgQuizOpt.dataset.tgQuizQ]: Number(tgQuizOpt.dataset.tgQuizOpt) };
      render();
      return;
    }

    if (target.closest('[data-tg-quiz-reset]')) {
      state.tongueQuizAns = {};
      render();
      return;
    }

    const tgZoom = target.closest('[data-tg-zoom]');
    if (tgZoom && window.TONGUE_VISUALS) {
      const vid = tgZoom.dataset.tgZoom;
      const ttl = tgZoom.dataset.tgZoomTitle || '真实临床舌象高清预览';
      const cap = tgZoom.dataset.tgZoomCap || '';
      const photo = window.TONGUE_VISUALS.getRealPhoto(vid);
      openLightbox({
        imgSrc: photo.src,
        title: `${ttl}（${photo.tag}）`,
        caption: String(cap).replace(/\*\*/g, '')
      });
      return;
    }

    const rTab = target.closest('[data-rehab-tab]');
    if (rTab) {
      if (window.BIOMECH_SIM) { window.BIOMECH_SIM.stopAutoPlay(); state.simPlaying = false; }
      state.rehabTab = rTab.dataset.rehabTab;
      syncUrlHash();
      render();
      window.scrollTo(0, 0);
      return;
    }

    if (target.closest('[data-rehab-sim-skel]')) {
      if (window.BIOMECH_SIM) { window.BIOMECH_SIM.stopAutoPlay(); state.simPlaying = false; }
      state.rehabTab = 'sim';
      state.simSubTab = 'skeleton';
      syncUrlHash();
      render();
      window.scrollTo(0, 0);
      return;
    }

    const simSub = target.closest('[data-sim-sub]');
    if (simSub) {
      if (window.BIOMECH_SIM) { window.BIOMECH_SIM.stopAutoPlay(); state.simPlaying = false; }
      state.simSubTab = simSub.dataset.simSub;
      render();
      return;
    }

    const simScene = target.closest('[data-sim-scene]');
    if (simScene && window.BIOMECH_SIM) {
      window.BIOMECH_SIM.stopAutoPlay();
      state.simSceneId = simScene.dataset.simScene;
      const scObj = window.BIOMECH_SIM.SCENES.find((x) => x.id === state.simSceneId);
      state.simVal = scObj ? scObj.defaultVal : 0;
      state.simUserPaused = false;
      state.simPlaying = true;
      state.simAutoInited = state.simSceneId;
      render();
      return;
    }

    const rAllStyle = target.closest('[data-rehab-allstyle]');
    if (rAllStyle) {
      state.rehabAllStyle = rAllStyle.dataset.rehabAllstyle;
      render();
      return;
    }

    const simJump = target.closest('[data-sim-jump]');
    if (simJump && window.BIOMECH_SIM) {
      window.BIOMECH_SIM.stopAutoPlay();
      state.simPlaying = false;
      state.simSubTab = 'sim';
      state.simSceneId = simJump.dataset.simJump;
      const scObj = window.BIOMECH_SIM.SCENES.find((x) => x.id === state.simSceneId);
      state.simVal = scObj ? scObj.defaultVal : 0;
      render();
      return;
    }

    if (target.closest('[data-sim-play]') && window.BIOMECH_SIM) {
      window.BIOMECH_SIM.toggleAutoPlay(state, () => render());
      return;
    }

    const simJumpM = target.closest('[data-sim-jump-muscle]');
    if (simJumpM && window.REHAB_ENGINE) {
      if (window.BIOMECH_SIM) { window.BIOMECH_SIM.stopAutoPlay(); state.simPlaying = false; }
      const mid = simJumpM.dataset.simJumpMuscle;
      const mObj = (window.REHAB_ENGINE.getAllMuscles() || []).find((x) => x.id === mid);
      if (mObj) {
        state.rehabTab = 'muscles';
        state.rehabMuscleRegion = mObj.region;
        state.rehabMuscleKw = '';
        state.rehabFocusMuscleId = mObj.id;
        state.pages = { ...(state.pages || {}), rehabMuscles: 1 };
        syncUrlHash();
        render();
        setTimeout(() => scrollToElementById(`muscle-card-${mObj.id}`), 80);
      }
      return;
    }

    const exRouteZoom = target.closest('[data-ex-route-zoom]');
    if (exRouteZoom && window.MUSCLE_BODYMAP && window.REHAB_NEURO_DATA) {
      const exObj = (window.REHAB_NEURO_DATA.exercises || []).find((x) => x.id === exRouteZoom.dataset.exRouteZoom);
      if (exObj) {
        openLightbox({
          svgHtml: window.MUSCLE_BODYMAP.renderExerciseRouteSvg(exObj),
          title: `${exObj.name} · 人形肌肉发力路线图解`,
          caption: `靶肌：${String(exObj.targets || '').replace(/\*\*/g, '')} ｜ 剂量：${String(exObj.dosage || '').replace(/\*\*/g, '')}`
        });
      }
      return;
    }

    const rMreg = target.closest('[data-rehab-mreg]');
    if (rMreg) {
      state.rehabMuscleRegion = rMreg.dataset.rehabMreg;
      state.rehabMuscleKw = '';
      state.rehabFocusMuscleId = '';
      state.pages = { ...(state.pages || {}), rehabMuscles: 1 };
      render();
      return;
    }

    if (target.closest('[data-rehab-clear-mkw]')) {
      state.rehabMuscleKw = '';
      state.pages = { ...(state.pages || {}), rehabMuscles: 1 };
      render();
      return;
    }

    const rFocus = target.closest('[data-rehab-focus]');
    if (rFocus) {
      state.rehabFocusMuscleId = rFocus.dataset.rehabFocus;
      state.pages = { ...(state.pages || {}), rehabMuscles: 1 };
      render();
      setTimeout(() => scrollToElementById(`muscle-card-${state.rehabFocusMuscleId}`), 60);
      return;
    }

    const nsvZoom = target.closest('[data-nsv-zoom]');
    if (nsvZoom && window.NEURO_SCHOOL_VISUALS) {
      const payload = window.NEURO_SCHOOL_VISUALS.renderLightboxByKey(nsvZoom.dataset.nsvZoom);
      if (payload) openLightbox({ svgHtml: payload.svgHtml, title: payload.title, caption: 'Netter 写实解剖彩绘与真人示范高清放大' });
      return;
    }

    const rAtlasZoom = target.closest('[data-rehab-atlas-zoom]');
    if (rAtlasZoom && window.MUSCLE_BODYMAP && window.REHAB_ENGINE) {
      const aid = rAtlasZoom.dataset.rehabAtlasZoom;
      if (aid === 'fullbody') {
        openLightbox({
          svgHtml: window.MUSCLE_BODYMAP.renderFullBodyInteractiveAtlas(state.rehabFocusMuscleId || ''),
          title: '全身正面 · 背面写实肌肉与 206 块骨骼双全图',
          caption: '纯白底高清 Netter 级解剖彩绘 ＋ 20 条彩色水平中文引线标注'
        });
      } else {
        const regs = window.REHAB_ENGINE.getAllRegions() || [];
        const rObj = regs.find((x) => x.id === aid);
        const rMus = (window.REHAB_ENGINE.getAllMuscles() || []).filter((x) => x.region === aid);
        openLightbox({
          svgHtml: window.MUSCLE_BODYMAP.renderRegionAnnotatedAtlas(aid, rMus, state.rehabFocusMuscleId || ''),
          title: `${rObj ? rObj.name : '局部肌肉解剖'} · Netter 高清中文引线标注图`,
          caption: rObj ? rObj.imageCaption : ''
        });
      }
      return;
    }

    const rSvgZoom = target.closest('[data-rehab-svg-zoom]');
    if (rSvgZoom && window.REHAB_ENGINE) {
      const m = (window.REHAB_ENGINE.getAllMuscles() || []).find((x) => x.id === rSvgZoom.dataset.rehabSvgZoom);
      if (m) {
        openLightbox({
          svgHtml: window.REHAB_ENGINE.buildMuscleSvg(m),
          title: `${m.name}（${m.enName}）· 专属解剖 × 神经 × 激痛 × 康复力线图解`,
          caption: `起点：${String(m.origin || '').replace(/\*\*/g, '')} ｜ 止点：${String(m.insertion || '').replace(/\*\*/g, '')} ｜ 支配神经：${String(m.nerve || '').replace(/\*\*/g, '')}`
        });
      }
      return;
    }

    const rExReg = target.closest('[data-rehab-exreg]');
    if (rExReg) { state.rehabExRegion = rExReg.dataset.rehabExreg; state.pages = { ...(state.pages || {}), rehabEx: 1 }; render(); return; }

    const rExCat = target.closest('[data-rehab-excat]');
    if (rExCat) { state.rehabExCat = rExCat.dataset.rehabExcat; state.pages = { ...(state.pages || {}), rehabEx: 1 }; render(); return; }

    const rNsub = target.closest('[data-rehab-nsub]');
    if (rNsub) { state.rehabNeuroSub = rNsub.dataset.rehabNsub; render(); return; }

    const rRoot = target.closest('[data-rehab-root]');
    if (rRoot) { state.rehabActiveRoot = rRoot.dataset.rehabRoot; render(); return; }

    const rCen = target.closest('[data-rehab-central]');
    if (rCen) { state.rehabCentralId = rCen.dataset.rehabCentral; render(); return; }

    const rSsub = target.closest('[data-rehab-ssub]');
    if (rSsub) { state.rehabSchoolSub = rSsub.dataset.rehabSsub; render(); return; }

    const fmsBtn = target.closest('[data-fms-id]');
    if (fmsBtn) {
      state.rehabFmsScores = { ...(state.rehabFmsScores || {}), [fmsBtn.dataset.fmsId]: Number(fmsBtn.dataset.fmsVal) };
      render();
      return;
    }

    const rBcat = target.closest('[data-rehab-bcat]');
    if (rBcat) { state.rehabBookCat = rBcat.dataset.rehabBcat; render(); return; }

    const goClassics = target.closest('[data-go-classics]');
    if (goClassics) { navigate('classics', { classicsTab: goClassics.dataset.goClassics }); return; }

    const cTab = target.closest('[data-classics-tab]');
    if (cTab) { state.classicsTab = cTab.dataset.classicsTab; syncUrlHash(); render(); window.scrollTo(0, 0); return; }

    const wyBtn = target.closest('[data-wuyun-year]');
    if (wyBtn) {
      const yr = Number(wyBtn.dataset.wuyunYear) || 2026;
      const shouldScroll = !!wyBtn.dataset.wuyunScroll;
      state.wuyunYear = yr;
      syncUrlHash();
      render();
      if (shouldScroll) {
        setTimeout(() => scrollToElementById('wuyunCalcAnchor'), 40);
      }
      showToast(`✅ 已载入 ${yr} 年五运六气实时排盘`);
      return;
    }

    const syFilter = target.closest('[data-sanyin-filter]');
    if (syFilter) { state.sanyinFilter = syFilter.dataset.sanyinFilter; render(); return; }

    const jfSch = target.closest('[data-jf-school]');
    if (jfSch) { state.jfDosageSchool = jfSch.dataset.jfSchool; render(); return; }

    const jfFam = target.closest('[data-jf-family]');
    if (jfFam) { state.jfFamily = jfFam.dataset.jfFamily; state.jfShowAll = false; render(); return; }

    const jfTag = target.closest('[data-jf-quicktag]');
    if (jfTag) { state.jfKeyword = jfTag.dataset.jfQuicktag; render(); return; }

    if (target.closest('[data-jf-expand]')) { state.jfShowAll = true; render(); return; }

    const extTh = target.closest('[data-ext-therapy]');
    if (extTh) { state.extTherapyId = extTh.dataset.extTherapy; render(); return; }

    const sHerb = target.closest('[data-safety-herb]');
    if (sHerb) {
      const h = sHerb.dataset.safetyHerb;
      state.safetyHerbs = state.safetyHerbs.includes(h) ? state.safetyHerbs.filter((x) => x !== h) : [...state.safetyHerbs, h];
      render();
      return;
    }

    const sWest = target.closest('[data-safety-west]');
    if (sWest) {
      const w = sWest.dataset.safetyWest;
      state.safetyWests = state.safetyWests.includes(w) ? state.safetyWests.filter((x) => x !== w) : [...state.safetyWests, w];
      render();
      return;
    }

    if (target.closest('[data-safety-preg]')) { state.safetyPregnant = !state.safetyPregnant; render(); return; }

    const sDemo = target.closest('[data-safety-demo]');
    if (sDemo) {
      const dm = sDemo.dataset.safetyDemo;
      if (dm === 'fan18') { state.safetyHerbs = ['附子', '半夏', '甘草', '甘遂']; state.safetyWests = []; }
      else if (dm === 'warfarin') { state.safetyHerbs = ['丹参', '当归', '三七']; state.safetyWests = ['warfarin']; }
      else if (dm === 'bp') { state.safetyHerbs = ['麻黄', '甘草']; state.safetyWests = ['antihypertensive', 'diuretic']; }
      render();
      return;
    }

    if (target.closest('[data-safety-clear]')) { state.safetyHerbs = []; state.safetyWests = []; state.safetyPregnant = false; render(); return; }

    const faSc = target.closest('[data-fa-scene]');
    if (faSc) { state.firstAidId = faSc.dataset.faScene; render(); return; }

    const faFlag = target.closest('[data-fa-flag]');
    if (faFlag) {
      const idx = Number(faFlag.dataset.faFlag);
      const sid = state.firstAidId;
      const cur = state.firstAidFlags[sid] || [];
      state.firstAidFlags[sid] = cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx];
      render();
      return;
    }

    if (target.closest('[data-save-study-note]')) {
      const tEl = document.getElementById('studyNoteTitle');
      const gEl = document.getElementById('studyNoteTag');
      const bEl = document.getElementById('studyNoteBody');
      const title = (tEl && tEl.value || '').trim();
      const body = (bEl && bEl.value || '').trim();
      if (!title && !body) { alert('请填写笔记标题或内容后再保存。'); return; }
      state.progress.notes = Array.isArray(state.progress.notes) ? state.progress.notes : [];
      state.progress.notes.unshift({
        id: 'n_' + Date.now(),
        title: title || '医学学习随记',
        tag: (gEl && gEl.value) || '经方心得',
        body,
        time: new Date().toLocaleString('zh-CN', { hour12: false })
      });
      saveProgress();
      render();
      return;
    }

    const delNote = target.closest('[data-del-study-note]');
    if (delNote) {
      const nid = delNote.dataset.delStudyNote;
      state.progress.notes = (state.progress.notes || []).filter((n) => n.id !== nid);
      saveProgress();
      render();
      return;
    }

    if (target.closest('[data-export-progress]')) {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `qihuang-xiehe-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return;
    }

    const mTab = target.closest('[data-meridian-tab]');
    if (mTab) { state.meridianTab = mTab.dataset.meridianTab; syncUrlHash(); render(); window.scrollTo(0, 0); return; }

    const mIdBtn = target.closest('[data-meridian-id]');
    if (mIdBtn) {
      state.activeMeridianId = mIdBtn.dataset.meridianId;
      state.meridianRegion = '全部';
      state.meridianSpecialOnly = false;
      state.meridianKeyword = '';
      render();
      return;
    }

    const jumpM = target.closest('[data-jump-meridian]');
    if (jumpM) {
      state.activeMeridianId = jumpM.dataset.jumpMeridian;
      state.meridianRegion = '全部';
      state.meridianSpecialOnly = false;
      state.meridianKeyword = '';
      navigate('meridians', { meridianTab: 'atlas361', meridianId: jumpM.dataset.jumpMeridian });
      return;
    }

    const mReg = target.closest('[data-m-region]');
    if (mReg) { state.meridianRegion = mReg.dataset.mRegion; render(); return; }

    const quickPt = target.closest('[data-quick-point]');
    if (quickPt) {
      state.meridianRegion = '全部';
      state.meridianSpecialOnly = false;
      state.meridianKeyword = quickPt.dataset.quickPoint;
      render();
      const gridEl = document.querySelector('.acu-361-grid');
      if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (target.closest('[data-m-special-toggle]')) { state.meridianSpecialOnly = !state.meridianSpecialOnly; render(); return; }

    const cwLvl = target.closest('[data-cw-level]');
    if (cwLvl) { state.cwBloodLevel = Number(cwLvl.dataset.cwLevel); render(); return; }

    const cwCat = target.closest('[data-cw-symcat]');
    if (cwCat) { state.cwSymCategory = cwCat.dataset.cwSymcat; render(); return; }

    const spFilter = target.closest('[data-special-filter]');
    if (spFilter) { state.specialFilter = spFilter.dataset.specialFilter; render(); return; }

    const a435Type = target.closest('[data-all435-type]');
    if (a435Type) { state.all435Type = a435Type.dataset.all435Type; state.all435ShowAll = false; render(); return; }

    const a435Reg = target.closest('[data-all435-region]');
    if (a435Reg) { state.all435Region = a435Reg.dataset.all435Region; state.all435ShowAll = false; render(); return; }

    if (target.closest('[data-all435-expand]')) { state.all435ShowAll = true; render(); return; }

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
    if (toolTab) {
      state.activeToolTab = toolTab.dataset.toolTab;
      syncUrlHash();
      if (state.activeToolTab === 'exam') {
        ensureGroupThenRender('exam');
      } else {
        render();
      }
      return;
    }

    // 检查报告翻译 & 防筛 / 24慢病中西对照 / 16慢病红黄绿灯饮食 / 古籍藏经阁交互
    const imgSub = target.closest('[data-img-sub]');
    if (imgSub) { state.imagingSubTab = imgSub.dataset.imgSub; render(); return; }
    const imgCat = target.closest('[data-img-cat]');
    if (imgCat) { state.imagingCat = imgCat.dataset.imgCat; render(); return; }
    const imgLvl = target.closest('[data-img-lvl]');
    if (imgLvl) { state.imagingLvl = imgLvl.dataset.imgLvl; render(); return; }
    if (target.closest('[data-copy-visit-sheet]')) {
      const dv = state.visitDraft || {};
      const txt = `【三甲门诊 3 分钟病情汇报一页纸】\n① 核心主诉与持续时间：${dv.chief || '（待补充）'}\n② 伴随症状与已做检查：${dv.timeline || '（待补充）'}\n③ 既往慢病/过敏史/在服药物：${dv.meds || '（待补充）'}\n④ 本次最想问医生的问题：${dv.questions || '（待补充）'}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('📋 已复制看病一页纸汇报稿，可直接粘贴发给家人或微信备忘！')).catch(() => showToast('📋 请手动复制填写内容'));
      } else {
        showToast('📋 已整理好病情汇报内容');
      }
      return;
    }

    const dualCat = target.closest('[data-dual-cat]');
    if (dualCat) { state.dualCat = dualCat.dataset.dualCat; render(); return; }
    const dualId = target.closest('[data-dual-id]');
    if (dualId) { state.dualActiveId = dualId.dataset.dualId; render(); return; }

    const dietGrp = target.closest('[data-diet-group]');
    if (dietGrp) { state.dietGroup = dietGrp.dataset.dietGroup; render(); return; }
    const dietId = target.closest('[data-diet-id]');
    if (dietId) { state.dietActiveId = dietId.dataset.dietId; render(); return; }

    const ancSub = target.closest('[data-anc-sub]');
    if (ancSub) { state.ancientSubTab = ancSub.dataset.ancSub; render(); return; }
    const ancEra = target.closest('[data-anc-era]');
    if (ancEra) { state.ancientEra = ancEra.dataset.ancEra; render(); return; }
    const ancCat = target.closest('[data-anc-cat]');
    if (ancCat) { state.ancientCat = ancCat.dataset.ancCat; render(); return; }
    if (target.closest('[data-anc-ima]')) { state.ancientImaOnly = !state.ancientImaOnly; render(); return; }
    if (target.closest('[data-anc-excerpt]')) { state.ancientExcerptOnly = !state.ancientExcerptOnly; render(); return; }

    const spkEx = target.closest('[data-speak-excerpt]');
    if (spkEx && window.AUDIO_WELLNESS) {
      const bid = spkEx.dataset.speakExcerpt;
      const ex = window.ANCIENT_BOOK_EXCERPTS && window.ANCIENT_BOOK_EXCERPTS[bid];
      if (ex) {
        const txt = (ex.passages || []).map((p) => `${p.title}。${p.original}。白话精译：${p.translation}。临证落地：${p.clinicalUse}`).join('。') + (ex.readingPath ? `。读法建议：${ex.readingPath}` : '');
        const r = window.AUDIO_WELLNESS.speakText(txt.replace(/\*\*/g, ''), ex.badge || '镇馆古籍精华');
        showToast(r.msg);
      }
      return;
    }

    const fhBrief = target.closest('[data-fh-doctor-brief]');
    if (fhBrief && window.EXTENSIONS_ENGINE && window.EXTENSIONS_ENGINE.buildDoctorBriefReport) {
      const mid = fhBrief.dataset.fhDoctorBrief;
      const m = (state.progress.familyHealth.members || []).find((x) => x.id === mid);
      if (m) {
        const rep = window.EXTENSIONS_ENGINE.buildDoctorBriefReport(m, DATA);
        state._lastDoctorBriefText = rep.plainText;
        openLightbox({ svgHtml: rep.html, title: `📄 ${m.name} · 三甲医院门诊复诊健康摘要单`, caption: '支持点击上方「复制纯文本发微信」或「打印 / 存 A4 PDF」带去门诊直接递给医生阅读。' });
      }
      return;
    }

    if (target.closest('[data-copy-doctor-brief]')) {
      const txt = state._lastDoctorBriefText || '';
      if (txt && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('📋 医生版复诊摘要单已复制，可直接微信发给家人或医生！')).catch(() => showToast('📋 请手动复制摘要单内容'));
      } else {
        showToast('📋 已生成复诊摘要单');
      }
      return;
    }

    // 家庭健康档案管理与一键联动扫雷 / 出生年五运六气
    const fhSel = target.closest('[data-fh-select]');
    if (fhSel) {
      state.progress.familyHealth.activeId = fhSel.dataset.fhSelect;
      saveProgress();
      render();
      return;
    }
    if (target.closest('[data-fh-add-member]')) {
      const nEl = document.getElementById('fhNewMemberName');
      const bEl = document.getElementById('fhNewMemberBirth');
      const nm = (nEl && nEl.value || '').trim();
      if (!nm) { showToast('请先输入家庭成员称呼（如：爸爸、妈妈）'); return; }
      const id = 'm_' + Date.now();
      state.progress.familyHealth.members.push({
        id,
        name: nm,
        birthYear: parseInt(bEl && bEl.value, 10) || '',
        height: 168,
        conditions: '',
        westIds: [],
        herbs: [],
        records: []
      });
      state.progress.familyHealth.activeId = id;
      saveProgress();
      showToast(`👨‍👩‍👧 已添加家庭成员：${nm}`);
      render();
      return;
    }
    const fhDelMem = target.closest('[data-fh-del-member]');
    if (fhDelMem) {
      const mid = fhDelMem.dataset.fhDelMember;
      const list = state.progress.familyHealth.members || [];
      if (list.length <= 1) return;
      state.progress.familyHealth.members = list.filter((m) => m.id !== mid);
      state.progress.familyHealth.activeId = state.progress.familyHealth.members[0].id;
      saveProgress();
      showToast('已移除该家庭成员档案');
      render();
      return;
    }
    const fhSaveProf = target.closest('[data-fh-save-profile]');
    if (fhSaveProf) {
      const mid = fhSaveProf.dataset.fhSaveProfile;
      const m = (state.progress.familyHealth.members || []).find((x) => x.id === mid);
      if (m) {
        m.birthYear = parseInt(document.getElementById('fhEditBirth')?.value, 10) || '';
        m.height = parseFloat(document.getElementById('fhEditHeight')?.value) || '';
        m.conditions = (document.getElementById('fhEditTags')?.value || '').trim();
        const rawHerbs = (document.getElementById('fhEditHerbs')?.value || '').trim();
        m.herbs = rawHerbs ? rawHerbs.split(/[,，、;\s]+/).map((s) => s.trim()).filter(Boolean) : [];
        saveProgress();
        showToast(`💾 已保存 ${m.name} 的本地健康档案`);
        render();
      }
      return;
    }
    const fhTogWest = target.closest('[data-fh-toggle-west]');
    if (fhTogWest) {
      const wid = fhTogWest.dataset.fhToggleWest;
      const fh = state.progress.familyHealth;
      const m = (fh.members || []).find((x) => x.id === fh.activeId) || fh.members[0];
      if (m) {
        m.westIds = Array.isArray(m.westIds) ? m.westIds : [];
        m.westIds = m.westIds.includes(wid) ? m.westIds.filter((x) => x !== wid) : [...m.westIds, wid];
        saveProgress();
        render();
      }
      return;
    }
    const fhMet = target.closest('[data-fh-metric]');
    if (fhMet) { state.fhMetric = fhMet.dataset.fhMetric; render(); return; }
    const fhAddRec = target.closest('[data-fh-add-rec]');
    if (fhAddRec) {
      const mid = fhAddRec.dataset.fhAddRec;
      const m = (state.progress.familyHealth.members || []).find((x) => x.id === mid);
      if (m) {
        const rec = {
          id: 'r_' + Date.now(),
          date: document.getElementById('fhRecDate')?.value || new Date().toISOString().slice(0, 10),
          sbp: document.getElementById('fhRecSbp')?.value || '',
          dbp: document.getElementById('fhRecDbp')?.value || '',
          hr: document.getElementById('fhRecHr')?.value || '',
          fbg: document.getElementById('fhRecFbg')?.value || '',
          pbg: document.getElementById('fhRecPbg')?.value || '',
          ua: document.getElementById('fhRecUa')?.value || '',
          weight: document.getElementById('fhRecWeight')?.value || '',
          note: (document.getElementById('fhRecNote')?.value || '').trim()
        };
        if (!rec.sbp && !rec.fbg && !rec.pbg && !rec.ua && !rec.weight) {
          showToast('请至少填写血压、血糖、尿酸或体重中的一项数值');
          return;
        }
        m.records = Array.isArray(m.records) ? m.records : [];
        m.records.push(rec);
        saveProgress();
        showToast('✅ 已保存每日体征并更新趋势折线图！');
        render();
      }
      return;
    }
    const fhDelRec = target.closest('[data-fh-del-rec]');
    if (fhDelRec) {
      const rid = fhDelRec.dataset.fhDelRec;
      const fh = state.progress.familyHealth;
      const m = (fh.members || []).find((x) => x.id === fh.activeId) || fh.members[0];
      if (m) {
        m.records = (m.records || []).filter((r) => r.id !== rid);
        saveProgress();
        render();
      }
      return;
    }
    const fhScan = target.closest('[data-fh-scan-drugs]');
    if (fhScan) {
      const mid = fhScan.dataset.fhScanDrugs;
      const m = (state.progress.familyHealth.members || []).find((x) => x.id === mid);
      if (m) {
        state.safetyWests = [...(m.westIds || [])];
        state.safetyHerbs = [...(m.herbs || [])];
        showToast(`🛡️ 已载入 ${m.name} 的在服西药与中药，正在进行冲突扫雷…`);
        navigate('tools', { toolTab: 'drugsafety' });
      }
      return;
    }
    const fhWuyun = target.closest('[data-fh-wuyun]');
    if (fhWuyun) {
      const yr = parseInt(fhWuyun.dataset.fhWuyun, 10);
      if (yr >= 1900 && yr <= 2100) {
        state.wuyunYear = yr;
        showToast(`☯ 已切换至 ${yr} 年先天五运六气排盘`);
        navigate('classics', { classicsTab: 'wuyun' });
      }
      return;
    }

    // PWA 一键全站离线包下载 & 清理重建
    if (target.closest('[data-download-offline]') && window.MED_LOADER) {
      const pop = document.getElementById('prefsPopover');
      if (pop) pop.classList.add('hidden');
      showToast('📥 开始下载全站离线包，请保持页面开启数秒…');
      window.MED_LOADER.downloadFullOfflinePack((p) => {
        state.offlinePct = p.pct || 0;
        state.offlineStatusMsg = p.msg || `正在离线缓存 (${p.done}/${p.total} · ${p.pct}%)：${p.current || ''}`;
        const fill = document.getElementById('offlineBarFill');
        const txt = document.getElementById('offlineStatusText');
        const hint = document.getElementById('pwaInstallHint');
        if (fill) {
          fill.style.transition = 'width 0.12s linear';
          fill.style.width = (p.status === 'done' || p.status === 'local') ? '100%' : `${state.offlinePct}%`;
        }
        if (txt) txt.textContent = state.offlineStatusMsg;
        if (hint && (p.status === 'done' || p.status === 'local')) hint.textContent = state.offlineStatusMsg;
        if (p.status === 'done' || p.status === 'local' || p.status === 'partial') showToast(state.offlineStatusMsg);
      });
      return;
    }
    if (target.closest('[data-clear-offline]') && window.MED_LOADER) {
      window.MED_LOADER.clearOfflineCache().then(() => {
        state.offlinePct = 0;
        state.offlineStatusMsg = '🗑️ 离线缓存已清空，点击「一键缓存全站离线包」可重新拉取最新版本。';
        showToast('🗑️ 已重置离线缓存');
        render();
      });
      return;
    }

    const otcCat = target.closest('[data-otc-cat]');
    if (otcCat) { state.otcCategory = otcCat.dataset.otcCat; render(); return; }

    const tCol = target.closest('[data-tongue-color]');
    if (tCol) { state.tongueColor = tCol.dataset.tongueColor; render(); return; }

    const tShp = target.closest('[data-tongue-shape]');
    if (tShp) { state.tongueShape = tShp.dataset.tongueShape; render(); return; }

    const cCol = target.closest('[data-coat-color]');
    if (cCol) { state.coatColor = cCol.dataset.coatColor; render(); return; }

    const cTex = target.closest('[data-coat-tex]');
    if (cTex) { state.coatTexture = cTex.dataset.coatTex; render(); return; }

    const pCat = target.closest('[data-pulse-cat]');
    if (pCat) { state.pulseCat = pCat.dataset.pulseCat; render(); return; }

    // 今日天时养生 / 继续上次阅读 / 语音听书 / CPR节拍器 / 五音泛音 / 呼吸光环 / 小儿推拿 / 化验导诊
    const resumeBtn = target.closest('[data-resume-hash]');
    if (resumeBtn) { applyHashRoute(resumeBtn.dataset.resumeHash); window.scrollTo(0, 0); return; }

    if (target.closest('[data-shuffle-daily]')) { state.dailySeed = (state.dailySeed || 0) + 1; render(); return; }

    const dJf = target.closest('[data-daily-jf]');
    if (dJf) { state.jfFamily = '全部'; state.jfKeyword = dJf.dataset.dailyJf; navigate('classics', { classicsTab: 'jingfang' }); return; }

    const dHerb = target.closest('[data-daily-herb]');
    if (dHerb) { state.herbCategory = '全部'; state.herbKeyword = dHerb.dataset.dailyHerb; navigate('tools', { toolTab: 'herbs' }); return; }

    const spkBtn = target.closest('[data-speak-article]');
    if (spkBtn && window.AUDIO_WELLNESS) {
      const art = document.querySelector('.course-article') || document.getElementById('appRoot');
      const rawTxt = art ? art.innerText : '';
      const r = window.AUDIO_WELLNESS.speakText(rawTxt, spkBtn.dataset.speakArticle);
      showToast(r.msg);
      return;
    }

    const ttsRateBtn = target.closest('[data-tts-rate]');
    if (ttsRateBtn && window.AUDIO_WELLNESS) {
      window.AUDIO_WELLNESS.setTtsRate(ttsRateBtn.dataset.ttsRate);
      showToast(`🔊 听书倍速已设为 ${ttsRateBtn.dataset.ttsRate}x（下次朗读生效）`);
      return;
    }
    if (target.closest('#ttsPauseBtn') && window.AUDIO_WELLNESS) { window.AUDIO_WELLNESS.togglePauseTts(); return; }
    if (target.closest('#ttsStopBtn') && window.AUDIO_WELLNESS) { window.AUDIO_WELLNESS.stopTts(); return; }

    if (target.closest('[data-toggle-cpr]') && window.AUDIO_WELLNESS) {
      const on = window.AUDIO_WELLNESS.toggleCprMetronome();
      showToast(on ? '❤️ 已开启 110 次/分 CPR 按压声光节拍' : '⏹ 已停止 CPR 节拍器');
      return;
    }

    const playToneBtn = target.closest('[data-play-tone]');
    if (playToneBtn && window.AUDIO_WELLNESS) { window.AUDIO_WELLNESS.playFiveTone(playToneBtn.dataset.playTone); return; }
    if (target.closest('[data-stop-tone]') && window.AUDIO_WELLNESS) { window.AUDIO_WELLNESS.stopFiveTone(); return; }
    if (target.closest('[data-toggle-breath]') && window.AUDIO_WELLNESS) { window.AUDIO_WELLNESS.toggleBreathCoach(); return; }

    const pedReg = target.closest('[data-ped-region]');
    if (pedReg) { state.pedRegion = pedReg.dataset.pedRegion; render(); return; }

    const holoCat = target.closest('[data-holo-cat]');
    if (holoCat) { state.holoCategory = holoCat.dataset.holoCategory || holoCat.dataset.holoCat; render(); return; }

    const cbcPre = target.closest('[data-cbc-preset]');
    if (cbcPre) {
      const hit = (DATA.labTriageGuide?.cbcPresets || []).find((p) => p.id === cbcPre.dataset.cbcPreset);
      if (hit) { state.cbc = { wbc: hit.wbc, neutPct: hit.neutPct, lymphPct: hit.lymphPct, eosPct: hit.eosPct, hb: hit.hb, plt: hit.plt, crp: hit.crp }; render(); }
      return;
    }

    const hbvTog = target.closest('[data-hbv-toggle]');
    if (hbvTog) {
      const i = Number(hbvTog.dataset.hbvToggle);
      state.hbvFlags = [...(state.hbvFlags || [false, true, false, false, false])];
      state.hbvFlags[i] = !state.hbvFlags[i];
      render();
      return;
    }

    const hbvPre = target.closest('[data-hbv-preset]');
    if (hbvPre) {
      state.hbvFlags = hbvPre.dataset.hbvPreset.split('').map((ch) => ch === '+');
      render();
      return;
    }

    const ldlR = target.closest('[data-ldl-risk]');
    if (ldlR) { state.ldlRisk = ldlR.dataset.ldlRisk; render(); return; }

    const triReg = target.closest('[data-triage-region]');
    if (triReg) { state.triageRegion = triReg.dataset.triageRegion; render(); return; }

    // 阅读外观设置浮层 / 护眼夜间模式 / 字号 / 一键复制直达链接 / 打印PDF
    if (target.closest('#openPrefsBtn')) {
      const pop = document.getElementById('prefsPopover');
      if (pop) pop.classList.toggle('hidden');
      return;
    }
    if (target.closest('#closePrefsBtn')) {
      const pop = document.getElementById('prefsPopover');
      if (pop) pop.classList.add('hidden');
      return;
    }
    const popEl = document.getElementById('prefsPopover');
    if (popEl && !popEl.classList.contains('hidden') && !target.closest('#prefsPopover') && !target.closest('#openPrefsBtn')) {
      popEl.classList.add('hidden');
    }
    const setDark = target.closest('[data-set-dark]');
    if (setDark) {
      state.prefs.darkMode = setDark.dataset.setDark === '1';
      savePrefs();
      applyPrefs();
      showToast(state.prefs.darkMode ? '🌙 已开启护眼暗黑模式' : '☀️ 已切回宣纸明亮模式');
      return;
    }
    const setFont = target.closest('[data-set-font]');
    if (setFont) {
      state.prefs.fontSize = setFont.dataset.setFont;
      savePrefs();
      applyPrefs();
      const mapLbl = { normal: '标准字号', lg: '舒适大字模式', xl: '长辈特大字号模式' };
      showToast('🔤 已切换：' + (mapLbl[state.prefs.fontSize] || '标准字号'));
      return;
    }
    if (target.closest('#shareCurrentLinkBtn')) {
      syncUrlHash();
      const shareUrl = window.location.href;
      const pop = document.getElementById('prefsPopover');
      if (pop) pop.classList.add('hidden');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(() => showToast('🔗 本页直达链接已复制，可直接发给家人！')).catch(() => showToast('🔗 当前网址：' + shareUrl));
      } else {
        showToast('🔗 可直接复制浏览器地址栏分享本页');
      }
      return;
    }
    if (target.closest('#printCurrentPageBtn')) {
      const pop = document.getElementById('prefsPopover');
      if (pop) pop.classList.add('hidden');
      setTimeout(() => window.print(), 120);
      return;
    }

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

    const constBtn = target.closest('[data-const-q]');
    if (constBtn) {
      state.constitutionAnswers[constBtn.dataset.constQ] = Number(constBtn.dataset.constVal);
      render();
      return;
    }

    const constDemo = target.closest('[data-const-demo]');
    if (constDemo) {
      const m = constDemo.dataset.constDemo;
      if (m === 'yangxu') {
        state.constitutionAnswers = { q1: 2, q2: 2, q3: 3, q4: 3, q5: 5, q6: 4, q7: 1, q8: 1, q9: 4, q10: 4, q11: 1, q12: 2, q13: 2, q14: 2, q15: 2, q16: 1, q17: 2, q18: 1 };
      } else {
        state.constitutionAnswers = { q1: 2, q2: 2, q3: 2, q4: 2, q5: 2, q6: 1, q7: 4, q8: 4, q9: 2, q10: 2, q11: 2, q12: 2, q13: 3, q14: 3, q15: 5, q16: 5, q17: 2, q18: 1 };
      }
      render();
      return;
    }

    if (target.closest('[data-const-reset]')) {
      state.constitutionAnswers = {};
      render();
      return;
    }

    const ckGroup = target.closest('[data-checkup-group]');
    if (ckGroup) {
      state.checkupGroup = ckGroup.dataset.checkupGroup;
      render();
      return;
    }

    const exStart = target.closest('[data-exam-start]');
    if (exStart) {
      state.examPoolMode = exStart.dataset.examStart;
      state.examQuestions = buildExamPool(state.examPoolMode);
      state.examAnswers = {};
      state.examSubmitted = false;
      render();
      return;
    }

    const exOpt = target.closest('[data-exam-uid]');
    if (exOpt && !state.examSubmitted) {
      state.examAnswers[exOpt.dataset.examUid] = Number(exOpt.dataset.examOpt);
      render();
      return;
    }

    if (target.closest('[data-exam-submit]')) {
      state.examSubmitted = true;
      state.progress.wrongBook = state.progress.wrongBook || {};
      state.examQuestions.forEach((qz) => {
        if (state.examAnswers[qz.uid] !== qz.answer) state.progress.wrongBook[qz.uid] = true;
        else if (state.examPoolMode === 'wrong') delete state.progress.wrongBook[qz.uid];
      });
      saveProgress();
      render();
      return;
    }

    if (target.closest('[data-exam-clear-wrong]')) {
      state.progress.wrongBook = {};
      saveProgress();
      if (state.examPoolMode === 'wrong') state.examQuestions = [];
      render();
      return;
    }

    // ===================== 医学刷题库中心交互事件 =====================
    const qbMode = target.closest('[data-qb-mode]');
    if (qbMode) {
      state.qbank.mode = qbMode.dataset.qbMode;
      state.qbank.stage = 0;
      state.qbank.stagesOpen = false;
      state.qbank.stagePage = -1;
      state.qbank.idx = 0;
      state.qbank.sheetOpen = false;
      state.qbank.sheetPage = -1;
      syncUrlHash();
      render();
      return;
    }
    const qbCat = target.closest('[data-qb-cat]');
    if (qbCat) {
      state.qbank.cat = qbCat.dataset.qbCat;
      state.qbank.stage = 0;
      state.qbank.stagesOpen = false;
      state.qbank.stagePage = -1;
      state.qbank.idx = 0;
      state.qbank.sheetPage = -1;
      render();
      return;
    }
    if (target.closest('[data-qb-togglestages]')) {
      state.qbank.stagesOpen = !state.qbank.stagesOpen;
      state.qbank.stagePage = -1;
      render();
      return;
    }
    const qbStPage = target.closest('[data-qb-stagepage]');
    if (qbStPage) {
      state.qbank.stagePage = Number(qbStPage.dataset.qbStagepage) || 0;
      render();
      return;
    }
    const qbStageBtn = target.closest('[data-qb-stage]');
    if (qbStageBtn) {
      state.qbank.stage = Number(qbStageBtn.dataset.qbStage) || 0;
      state.qbank.stagesOpen = false;
      state.qbank.idx = 0;
      state.qbank.sheetPage = -1;
      render();
      return;
    }
    if (target.closest('[data-qb-unanswered]')) {
      state.qbank.onlyUnanswered = !state.qbank.onlyUnanswered;
      state.qbank.stage = 0;
      state.qbank.stagesOpen = false;
      state.qbank.stagePage = -1;
      state.qbank.idx = 0;
      state.qbank.sheetPage = -1;
      render();
      return;
    }
    if (target.closest('[data-qb-resetfilter]')) {
      state.qbank.mode = 'practice';
      state.qbank.cat = 'all';
      state.qbank.kw = '';
      state.qbank.stage = 0;
      state.qbank.stagesOpen = false;
      state.qbank.stagePage = -1;
      state.qbank.onlyUnanswered = false;
      state.qbank.idx = 0;
      state.qbank.sheetPage = -1;
      render();
      return;
    }
    const qbPick = target.closest('[data-qb-pick]');
    if (qbPick && window.QBANK_ENGINE) {
      if (state.qbank.mode === 'recite') return;
      const uid = qbPick.dataset.qbPick;
      const existing = state.progress.qbank && state.progress.qbank.done && state.progress.qbank.done[uid];
      if (existing) return;
      const optIdx = Number(qbPick.dataset.qbOpt);
      const allQ = window.QBANK_ENGINE.getAllQuestions(DATA);
      const qObj = allQ.find((x) => x.uid === uid);
      if (qObj) {
        state.progress.qbank = state.progress.qbank || { done: {}, favs: {} };
        state.progress.qbank.done = state.progress.qbank.done || {};
        state.progress.wrongBook = state.progress.wrongBook || {};
        const isCorrect = optIdx === qObj.answer;
        state.progress.qbank.done[uid] = { picked: optIdx, correct: isCorrect, ts: Date.now() };
        if (!isCorrect) {
          state.progress.wrongBook[uid] = true;
        }
        saveProgress();
        render();
      }
      return;
    }
    const qbRedo = target.closest('[data-qb-redo]');
    if (qbRedo) {
      const uid = qbRedo.dataset.qbRedo;
      if (state.progress.qbank && state.progress.qbank.done) {
        delete state.progress.qbank.done[uid];
        saveProgress();
        render();
      }
      return;
    }
    const qbFav = target.closest('[data-qb-fav]');
    if (qbFav) {
      const uid = qbFav.dataset.qbFav;
      state.progress.qbank = state.progress.qbank || { done: {}, favs: {} };
      state.progress.qbank.favs = state.progress.qbank.favs || {};
      if (state.progress.qbank.favs[uid]) {
        delete state.progress.qbank.favs[uid];
        showToast('已取消收藏');
      } else {
        state.progress.qbank.favs[uid] = true;
        showToast('⭐ 已加入重点收藏夹');
      }
      saveProgress();
      render();
      return;
    }
    const qbDropWrong = target.closest('[data-qb-dropwrong]');
    if (qbDropWrong) {
      const uid = qbDropWrong.dataset.qbDropwrong;
      if (state.progress.wrongBook) delete state.progress.wrongBook[uid];
      saveProgress();
      showToast('✅ 已将该题移出错题本');
      render();
      return;
    }
    if (target.closest('[data-qb-prev]')) {
      state.qbank.idx = Math.max(0, (Number(state.qbank.idx) || 0) - 1);
      render();
      setTimeout(() => scrollToElementById('qbCardTop'), 30);
      return;
    }
    if (target.closest('[data-qb-next]')) {
      if (window.QBANK_ENGINE) {
        const allQ = window.QBANK_ENGINE.getAllQuestions(DATA);
        const pool = window.QBANK_ENGINE.getFilteredPool(allQ, state);
        state.qbank.idx = Math.min(Math.max(0, pool.length - 1), (Number(state.qbank.idx) || 0) + 1);
      } else {
        state.qbank.idx = (Number(state.qbank.idx) || 0) + 1;
      }
      render();
      setTimeout(() => scrollToElementById('qbCardTop'), 30);
      return;
    }
    if (target.closest('[data-qb-togglesheet]')) {
      state.qbank.sheetOpen = !state.qbank.sheetOpen;
      state.qbank.sheetPage = -1;
      render();
      return;
    }
    const qbSp = target.closest('[data-qb-sheetpage]');
    if (qbSp) {
      state.qbank.sheetPage = Number(qbSp.dataset.qbSheetpage) || 0;
      render();
      return;
    }
    const qbSf = target.closest('[data-qb-sheetfilter]');
    if (qbSf) {
      state.qbank.sheetFilter = qbSf.dataset.qbSheetfilter;
      state.qbank.sheetPage = -1;
      render();
      return;
    }
    const qbJump = target.closest('[data-qb-jumpidx]');
    if (qbJump) {
      state.qbank.idx = Number(qbJump.dataset.qbJumpidx) || 0;
      state.qbank.sheetOpen = false;
      render();
      setTimeout(() => scrollToElementById('qbCardTop'), 30);
      return;
    }
    const qbMockScope = target.closest('[data-qb-mockscope]');
    if (qbMockScope) { state.qbank.mock.scope = qbMockScope.dataset.qbMockscope; render(); return; }
    const qbMockCnt = target.closest('[data-qb-mockcnt]');
    if (qbMockCnt) { state.qbank.mock.count = Number(qbMockCnt.dataset.qbMockcnt) || 20; render(); return; }
    if (target.closest('[data-qb-mockstart]') && window.QBANK_ENGINE) {
      const allQ = window.QBANK_ENGINE.getAllQuestions(DATA);
      const sc = state.qbank.mock.scope || 'all';
      const pool = allQ.filter((x) => {
        if (sc === 'western') return x.system === 'western' && x.cat !== 'rehab_neuro' && x.cat !== 'lab_emergency';
        if (sc === 'tcm') return x.system === 'tcm';
        if (sc === 'practical') return x.cat === 'rehab_neuro' || x.cat === 'lab_emergency' || x.cat === 'tongue_photo';
        return true;
      });
      const copy = [...pool];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      state.qbank.mock.list = copy.slice(0, state.qbank.mock.count || 20);
      state.qbank.mock.answers = {};
      state.qbank.mock.submitted = false;
      state.qbank.mock.started = true;
      render();
      window.scrollTo(0, 0);
      return;
    }
    const qbMockPick = target.closest('[data-qb-mockpick]');
    if (qbMockPick && !state.qbank.mock.submitted) {
      state.qbank.mock.answers[qbMockPick.dataset.qbMockpick] = Number(qbMockPick.dataset.qbOpt);
      render();
      return;
    }
    if (target.closest('[data-qb-mocksubmit]')) {
      state.qbank.mock.submitted = true;
      state.progress.qbank = state.progress.qbank || { done: {}, favs: {} };
      state.progress.qbank.done = state.progress.qbank.done || {};
      state.progress.wrongBook = state.progress.wrongBook || {};
      (state.qbank.mock.list || []).forEach((qz) => {
        const picked = state.qbank.mock.answers[qz.uid];
        const ok = picked === qz.answer;
        if (picked !== undefined) {
          state.progress.qbank.done[qz.uid] = { picked, correct: ok, ts: Date.now() };
        }
        if (!ok) state.progress.wrongBook[qz.uid] = true;
      });
      saveProgress();
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (target.closest('[data-qb-mockreset]')) {
      state.qbank.mock.started = false;
      state.qbank.mock.list = [];
      state.qbank.mock.answers = {};
      state.qbank.mock.submitted = false;
      render();
      return;
    }
    if (target.closest('[data-qb-export]')) {
      const payload = {
        exportedAt: new Date().toISOString(),
        qbank: state.progress.qbank || { done: {}, favs: {} },
        wrongBook: state.progress.wrongBook || {}
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `qihuang-qbank-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('💾 已导出刷题记录与错题本备份');
      return;
    }
    if (target.closest('[data-qb-import]')) {
      const inp = document.getElementById('qbImportInput');
      if (inp) inp.click();
      return;
    }
    if (target.closest('[data-qb-cleardone]')) {
      if (confirm('确定要重置当前所有已刷题统计记录吗？（收藏夹与错题本也会一并重置）')) {
        state.progress.qbank = { done: {}, favs: {} };
        state.progress.wrongBook = {};
        state.qbank.idx = 0;
        saveProgress();
        showToast('🧹 已重置刷题记录');
        render();
      }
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

    const lbMvec = target.closest('[data-lightbox-mvec]');
    if (lbMvec) {
      const svg = MERIDIAN_VECTORS[lbMvec.dataset.lightboxMvec];
      if (svg) openLightbox({ svgHtml: svg, title: lbMvec.dataset.lightboxTitle || '经络循行中文矢量图', caption: '独立经络腧穴交互总馆高清矢量图谱' });
      return;
    }

    const lbCvec = target.closest('[data-lightbox-cvec]');
    if (lbCvec) {
      const svg = (DATA.classicVectors2 || {})[lbCvec.dataset.lightboxCvec];
      if (svg) openLightbox({ svgHtml: svg, title: lbCvec.dataset.lightboxTitle || '中文医学原理与演化图谱', caption: '全站原创高清中文矢量图谱' });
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
    } else if (state.view === 'qbank' && state.qbank.mode !== 'mock') {
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      const modalOpen = !document.getElementById('searchModal').classList.contains('hidden') || !document.getElementById('lightboxModal').classList.contains('hidden');
      if (modalOpen || tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowLeft') {
        const btn = document.querySelector('[data-qb-prev]');
        if (btn && !btn.disabled) btn.click();
      } else if (e.key === 'ArrowRight') {
        const btn = document.querySelector('[data-qb-next]');
        if (btn && !btn.disabled) btn.click();
      } else if (/^[1-4]$/.test(e.key)) {
        const optBtn = document.querySelector(`.qb-opt-btn[data-qb-opt="${Number(e.key) - 1}"]`);
        if (optBtn) optBtn.click();
      } else if (/^[a-d]$/i.test(e.key)) {
        const idx = e.key.toUpperCase().charCodeAt(0) - 65;
        const optBtn = document.querySelector(`.qb-opt-btn[data-qb-opt="${idx}"]`);
        if (optBtn) optBtn.click();
      }
    }
  });

  // 顶部纤细阅读进度条实时响应滚动
  window.addEventListener('scroll', () => {
    const bar = document.getElementById('readProgressBar');
    if (!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 40 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    bar.style.width = pct.toFixed(1) + '%';
  }, { passive: true });

  // 浏览器与手机手势前进 / 后退 Hash 路由监听
  window.addEventListener('hashchange', () => {
    applyHashRoute(window.location.hash);
  });

  // PWA Service Worker 静默离线注册 & 安装引导（仅 HTTP/HTTPS 启用，兼容本地双击 file://）
  let _deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    _deferredInstallPrompt = e;
    const btn = document.getElementById('installPwaBtn');
    if (btn) btn.classList.remove('hidden');
  });
  const installBtn = document.getElementById('installPwaBtn');
  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!_deferredInstallPrompt) return;
      _deferredInstallPrompt.prompt();
      try { await _deferredInstallPrompt.userChoice; } catch (e) {}
      _deferredInstallPrompt = null;
      installBtn.classList.add('hidden');
      showToast('📲 已发起安装离线医学 App！');
    });
  }
  if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register('./sw.js?v=350').then((reg) => {
        if (reg && reg.update) reg.update().catch(() => {});
      }).catch(() => {});
      // 检测到新版 Service Worker 接管（彻底淘汰旧缓存版本）时自动刷新一次页面，保证用户秒见最新 Netter 写实图谱
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController) return;
        try {
          if (sessionStorage.getItem('qh_sw_reloaded_v350')) return;
          sessionStorage.setItem('qh_sw_reloaded_v350', '1');
        } catch (err) {}
        window.location.reload();
      });
    });
  }

  applyPrefs();
  if (!applyHashRoute(window.location.hash)) {
    setTheme(state.view);
    updateNavHighlight();
    render();
  }
  // 首帧渲染完成后优雅淡出启动层
  requestAnimationFrame(() => {
    const sp = document.getElementById('bootSplash');
    if (sp) sp.classList.add('done');
  });
})();
