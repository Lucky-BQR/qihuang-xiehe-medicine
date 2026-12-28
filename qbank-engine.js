// 岐黄 · 协和 医学题库刷题中心引擎（584 题 · 重点考点高亮 · 顺刷/背题/错题/收藏/模拟考 · 移动端单手友好）
(function () {
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtRich(str) {
    return escHtml(String(str || '')).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  const CAT_DEFS = [
    { id: 'all', label: '全部题库' },
    { id: 'west_basic', label: '西医基础' },
    { id: 'west_clinic', label: '西医临床' },
    { id: 'tcm_basic', label: '中医基础与四诊' },
    { id: 'tcm_herb_formula', label: '中药方剂与中成药' },
    { id: 'tcm_classics', label: '伤寒金匮温病' },
    { id: 'meridian_acu', label: '经络穴位与推拿' },
    { id: 'rehab_neuro', label: '运动肌肉与神经' },
    { id: 'tongue_photo', label: '实拍舌象辨证' },
    { id: 'lab_emergency', label: '报告化验与急救' }
  ];

  const WEST_BASIC_IDS = new Set([
    'west-anatomy', 'west-histo-embryo', 'west-physio', 'west-biochem',
    'west-immune', 'west-patho', 'west-pharm', 'west-diag',
    'west-genetics-precision', 'west-clinical-pharm'
  ]);
  const REHAB_IDS = new Set(['west-rehab', 'west-sports-posture']);
  const LAB_EM_IDS = new Set(['west-ecg-imaging', 'west-ebm-preventive', 'west-nutrition', 'west-anesthesia-imaging']);
  const TCM_BASIC_IDS = new Set(['tcm-basic', 'tcm-diag', 'tcm-pulse-tongue-diag', 'tcm-constitution-solar', 'tcm-cases-diagnostics']);
  const TCM_HERB_IDS = new Set(['tcm-herb', 'tcm-formula', 'tcm-bencao-deep', 'tcm-processing-diet']);
  const MERIDIAN_IDS = new Set(['tcm-acupuncture', 'tcm-acupuncture-deep', 'tcm-tuina-yangsheng', 'tcm-nanjing-acuges', 'tcm-bonesetting-fascia']);

  function resolveCourseCat(courseId) {
    if (WEST_BASIC_IDS.has(courseId)) return 'west_basic';
    if (REHAB_IDS.has(courseId)) return 'rehab_neuro';
    if (LAB_EM_IDS.has(courseId)) return 'lab_emergency';
    if (courseId.startsWith('west')) return 'west_clinic';
    if (TCM_BASIC_IDS.has(courseId)) return 'tcm_basic';
    if (TCM_HERB_IDS.has(courseId)) return 'tcm_herb_formula';
    if (MERIDIAN_IDS.has(courseId)) return 'meridian_acu';
    return 'tcm_classics';
  }

  function extractKeyPoint(rawExplain) {
    const clean = String(rawExplain || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
    const cleaned = clean.replace(/^正确答案为\s*[A-D][。．.]?\s*/, '');
    const parts = cleaned.split(/[。！？]/).filter((s) => s.trim().length > 6);
    const pick = parts.slice(0, 2).join('。');
    if (!pick) return cleaned.slice(0, 68);
    return pick.length > 78 ? pick.slice(0, 76) + '…' : pick + '。';
  }

  function normalizeOpts(opts) {
    const letters = ['A', 'B', 'C', 'D'];
    return (opts || []).map((o, i) => {
      const s = String(o || '').trim();
      if (/^[A-D][\.、．\s]/i.test(s)) return s;
      return `${letters[i] || ''}. ${s}`;
    });
  }

  const COURSE_TITLE_MAP = {
    'west-anatomy': '系统解剖学与局部解剖学',
    'west-histo-embryo': '组织学与胚胎学',
    'west-physio': '生理学',
    'west-biochem': '生物化学与分子生物学',
    'west-immune': '医学免疫学与病原生物学',
    'west-patho': '病理学与病理生理学',
    'west-pharm': '药理学',
    'west-diag': '诊断学、实验诊断与医学影像基础',
    'west-internal': '内科学',
    'west-surgery-ortho': '外科学、骨科学与运动医学',
    'west-obgyn-ped': '妇产科学与儿科学',
    'west-neuro-em': '神经病学与急危重症医学',
    'west-rehab': '康复医学与运动治疗学',
    'west-nutrition': '临床营养学与慢病医学',
    'west-ophthalmology': '眼科学',
    'west-ent': '耳鼻咽喉头颈外科学',
    'west-stomatology': '口腔科学',
    'west-dermatology': '皮肤性病学',
    'west-psychiatry': '精神医学与临床心理学',
    'west-infectious': '感染病学与传染病学',
    'west-oncology': '临床肿瘤学总论',
    'west-anesthesia-imaging': '麻醉疼痛与医学影像',
    'west-ecg-imaging': '心电图与胸CT/MRI读片',
    'west-icu-abg': '急诊ICU血气与呼吸机',
    'west-clinical-pharm': '临床抗菌谱与用药相互作用',
    'west-ebm-preventive': '体检异常报告与急救自救',
    'west-chronic-pathways-a': '单病种路径(上)：心脑血管',
    'west-chronic-pathways-b': '单病种路径(下)：糖甲肝肺',
    'west-maternal-peds': '妇幼全周期医学与儿科护理',
    'west-sports-posture': '运动体态矫正与关节康复',
    'west-geriatrics-sleep': '老年抗衰与失眠CBT-I',
    'west-genetics-precision': '医学遗传与精准靶向免疫',
    'tcm-basic': '中医基础理论',
    'tcm-diag': '中医诊断学',
    'tcm-herb': '中药学（本草精要）',
    'tcm-formula': '方剂学',
    'tcm-neijing': '《黄帝内经》精解',
    'tcm-shanghan': '《伤寒论》六经经方',
    'tcm-jingui': '《金匮要略》杂病精解',
    'tcm-wenbing': '《温病学》精解',
    'tcm-internal': '中医内科学',
    'tcm-external-gyn-ped': '中医外妇儿与骨伤科',
    'tcm-acupuncture': '经络腧穴与针灸学',
    'tcm-tuina-yangsheng': '推拿学与导引养生',
    'tcm-ent-eye': '中医眼科与耳鼻喉科',
    'tcm-derm-anorectal': '中医皮肤科与肛肠专论',
    'tcm-andrology': '中医男科学与生殖助孕',
    'tcm-schools': '中医各家学说与流派',
    'tcm-processing-diet': '中药炮制与药食同源',
    'tcm-cases-diagnostics': '舌脉腹诊与疑难医案',
    'tcm-renji-mastery': '倪海厦《人纪》五书',
    'tcm-acupuncture-deep': '十四正经·奇经·董氏奇穴',
    'tcm-shanghan-deep': '《伤寒论》百条与113方',
    'tcm-neijing-deep': '《内经》素问灵枢深读',
    'tcm-jingui-deep': '《金匮要略》25篇百方',
    'tcm-bencao-deep': '《神农本草经》与药对',
    'tcm-wenbing-huoshen': '温病四大家 × 火神扶阳',
    'tcm-pulse-tongue-diag': '四诊合参（28脉·舌·腹诊）',
    'tcm-nanjing-acuges': '《难经》81难与子午流注',
    'tcm-shanghan-398-hefang': '伤寒398条与50经方合方',
    'tcm-hundred-cases': '古今名医疑难重病医案库',
    'tcm-constitution-solar': '九种体质与24节气养生',
    'tcm-bonesetting-fascia': '中医正骨理筋与龙氏治脊',
    'tcm-ni-chronic-cancer': '经方疑难慢病与肿瘤协同'
  };

  function getAllQuestions(DATA) {
    const all = [];
    const dd = (DATA && DATA.deepDives) || {};
    const courses = [...((DATA && DATA.westernCourses) || []), ...((DATA && DATA.tcmCourses) || [])];
    const courseMap = {};
    courses.forEach((c) => { courseMap[c.id] = c.title; });

    Object.entries(dd).forEach(([cid, entry]) => {
      const cTitle = courseMap[cid] || COURSE_TITLE_MAP[cid] || cid;
      const sys = cid.startsWith('west') ? 'western' : 'tcm';
      const cat = resolveCourseCat(cid);
      (entry.quizzes || []).forEach((qz, qIdx) => {
        all.push({
          uid: `${cid}::${qIdx}`,
          system: sys,
          cat,
          courseId: cid,
          courseTitle: cTitle,
          tag: '临床病例',
          highYield: true,
          q: qz.q,
          options: normalizeOpts(qz.options),
          answer: Number(qz.answer) || 0,
          keyPoint: qz.keyPoint || extractKeyPoint(qz.explanation),
          explanation: qz.explanation || ''
        });
      });
    });

    const tgClin = window.TONGUE_ATLAS_CLINICAL;
    if (tgClin && Array.isArray(tgClin.visualQuiz)) {
      tgClin.visualQuiz.forEach((tq) => {
        all.push({
          uid: `tg::${tq.id}`,
          system: 'tcm',
          cat: 'tongue_photo',
          courseId: 'tcm-diag',
          courseTitle: '中医舌诊全图谱',
          tag: '实拍辨舌',
          highYield: true,
          visualId: tq.visualId,
          q: tq.prompt,
          options: normalizeOpts(tq.options),
          answer: Number(tq.answer) || 0,
          keyPoint: extractKeyPoint(tq.explain),
          explanation: tq.explain || ''
        });
      });
    }

    const extraPools = [
      ...(window.QBANK_EXTRA_WEST || []),
      ...(window.QBANK_EXTRA_WEST_2 || []),
      ...(window.QBANK_EXTRA_WEST_3 || []),
      ...(window.QBANK_EXTRA_TCM_A || []),
      ...(window.QBANK_EXTRA_TCM_B || []),
      ...(window.QBANK_EXTRA_PRACTICAL || []),
      ...(window.QBANK_GEN_TCM_HERBS || []),
      ...(window.QBANK_GEN_FORMULAS_CLASSICS || []),
      ...(window.QBANK_GEN_MERIDIANS || []),
      ...(window.QBANK_GEN_WEST_REHAB || [])
    ];
    extraPools.forEach((item) => {
      all.push({
        ...item,
        options: normalizeOpts(item.options)
      });
    });

    return all;
  }

  function getFilteredPool(all, state, ignoreStage = false) {
    const qb = state.qbank || {};
    const mode = qb.mode || 'practice';
    const cat = qb.cat || 'all';
    const kw = (qb.kw || '').trim().toLowerCase();
    const onlyUnanswered = !!qb.onlyUnanswered;
    const progress = state.progress || {};
    const doneMap = (progress.qbank && progress.qbank.done) || {};
    const favMap = (progress.qbank && progress.qbank.favs) || {};
    const wrongMap = progress.wrongBook || {};

    const base = all.filter((item) => {
      if (mode === 'highyield' && !item.highYield) return false;
      if (mode === 'wrong' && !wrongMap[item.uid]) return false;
      if (mode === 'fav' && !favMap[item.uid]) return false;
      if (cat !== 'all' && item.cat !== cat) return false;
      if (onlyUnanswered && doneMap[item.uid]) return false;
      if (kw) {
        const hay = `${item.q} ${item.courseTitle} ${item.keyPoint} ${item.explanation} ${item.tag} ${(item.options || []).join(' ')}`.toLowerCase();
        if (!kw.split(/\s+/).every((part) => hay.includes(part))) return false;
      }
      return true;
    });
    if (ignoreStage) return base;
    const st = Number(qb.stage) || 0;
    if (st > 0 && base.length > 35) {
      const start = (st - 1) * 30;
      const sliced = base.slice(start, start + 30);
      if (sliced.length) return sliced;
    }
    return base;
  }

  function buildJumpBtnHtml(item) {
    if (item.cat === 'tongue_photo') {
      return `<button class="btn-outline qb-jump-btn" data-go-tongue="lab">👅 去舌诊图谱复看实拍 →</button>`;
    }
    if (item.cat === 'rehab_neuro') {
      return `<button class="btn-outline qb-jump-btn" data-go-rehab="muscles">🏃 去运动神经总馆对照 →</button>`;
    }
    if (item.cat === 'meridian_acu') {
      return `<button class="btn-outline qb-jump-btn" data-go-meridian="atlas361">🧭 去经络 435 穴定位 →</button>`;
    }
    if (item.cat === 'lab_emergency') {
      return `<button class="btn-outline qb-jump-btn" data-go-tool="imaging">🩻 去报告化验急救馆 →</button>`;
    }
    if (item.courseId) {
      return `<button class="btn-outline qb-jump-btn" data-jump-system="${escHtml(item.system === 'western' ? 'western' : 'tcm')}" data-jump-course="${escHtml(item.courseId)}">📖 精读《${escHtml(item.courseTitle)}》原文 →</button>`;
    }
    return '';
  }

  function renderVisualForItem(item) {
    if (!item.visualId || !window.TONGUE_VISUALS) return '';
    const photo = window.TONGUE_VISUALS.getRealPhoto(item.visualId);
    if (!photo || !photo.src) return '';
    return `
      <div class="qb-visual-wrap">
        <div class="meridian-real-photo-card qb-photo-card" data-tg-zoom="${escHtml(item.visualId)}" data-tg-zoom-title="题库临床实拍舌象" data-tg-zoom-cap="请结合舌质、舌形与舌苔特征辨证作答（点击放大细看）">
          <img src="${escHtml(photo.src)}" alt="临床舌象实拍图" loading="lazy" />
          <div class="meridian-svg-hint"><span>📸 临床实拍舌象</span><span>🔍 点击放大</span></div>
        </div>
      </div>
    `;
  }

  function renderMockView(all, state) {
    const qb = state.qbank || {};
    const mock = qb.mock || { started: false, scope: 'all', count: 20, list: [], answers: {}, submitted: false, startTime: 0, elapsedSec: 0 };
    const wrongMap = (state.progress && state.progress.wrongBook) || {};

    if (!mock.started || !mock.list.length) {
      return `
        <section class="qb-mock-setup">
          <h2 style="margin:0 0 6px;font-size:19px;color:#18181b;">⏱ 医学全科限时模拟考场</h2>
          <p style="margin:0 0 16px;font-size:13.5px;color:var(--text-muted);">自由选择出题范围与题量，模拟真实考试节奏；交卷立刻出分并自动归集错题到「错题本」。</p>

          <div class="qb-setup-group">
            <div class="qb-setup-label">1. 选择考试范围：</div>
            <div class="chip-group">
              <button class="chip ${mock.scope === 'all' ? 'active' : ''}" data-qb-mockscope="all">🌐 全站综合 (${all.length}题)</button>
              <button class="chip ${mock.scope === 'western' ? 'active' : ''}" data-qb-mockscope="western">🩺 西医专场</button>
              <button class="chip ${mock.scope === 'tcm' ? 'active' : ''}" data-qb-mockscope="tcm">🌿 中医经方专场</button>
              <button class="chip ${mock.scope === 'practical' ? 'active' : ''}" data-qb-mockscope="practical">🩻 康复/报告/急救</button>
            </div>
          </div>

          <div class="qb-setup-group">
            <div class="qb-setup-label">2. 选择抽题数量：</div>
            <div class="chip-group">
              <button class="chip ${mock.count === 10 ? 'active' : ''}" data-qb-mockcnt="10">10 题（5分钟小测）</button>
              <button class="chip ${mock.count === 20 ? 'active' : ''}" data-qb-mockcnt="20">20 题（标准练习卷）</button>
              <button class="chip ${mock.count === 50 ? 'active' : ''}" data-qb-mockcnt="50">50 题（高强度模考）</button>
            </div>
          </div>

          <div style="margin-top:18px;">
            <button class="btn-primary btn-west" style="width:auto;padding:12px 28px;font-size:15px;" data-qb-mockstart="1">🚀 立即抽卷开始模拟考试</button>
          </div>
        </section>
      `;
    }

    const list = mock.list;
    const ans = mock.answers || {};
    const doneCnt = Object.keys(ans).length;
    let rightCnt = 0;
    const weakCats = {};
    if (mock.submitted) {
      list.forEach((it) => {
        if (ans[it.uid] === it.answer) rightCnt++;
        else {
          weakCats[it.courseTitle] = (weakCats[it.courseTitle] || 0) + 1;
        }
      });
    }
    const score = list.length ? Math.round((rightCnt / list.length) * 100) : 0;
    const weakEntries = Object.entries(weakCats).sort((a, b) => b[1] - a[1]).slice(0, 4);

    return `
      <div class="qb-mock-bar">
        <div>
          <strong>⏱ 模拟试卷（共 ${list.length} 题）</strong>
          <span style="margin-left:8px;font-size:13px;color:var(--text-muted);">已答 ${doneCnt} / ${list.length}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${!mock.submitted ? `<button class="btn-primary btn-west" style="width:auto;padding:7px 16px;font-size:13px;" data-qb-mocksubmit="1">📝 交卷判分</button>` : `<button class="btn-outline" data-qb-mockreset="1">🔄 重新组卷</button>`}
          <button class="btn-outline" data-qb-mockreset="1">返回选卷设置</button>
        </div>
      </div>

      ${mock.submitted ? `
        <div class="p-card ${score >= 80 ? 'p-theme-mint' : (score >= 60 ? 'p-theme-peach' : 'p-theme-rose')}" style="margin-bottom:16px;">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">📊</span><strong>模拟考成绩单：${score} 分（答对 ${rightCnt} / ${list.length} 题）</strong></div>
            <span class="p-card-badge">${score >= 80 ? '优秀高手' : (score >= 60 ? '基础稳健' : '建议复盘错题')}</span>
          </div>
          <div class="p-card-body">
            <ul class="p-bullets">
              <li><strong>错题归档：</strong>本次答错的 ${list.length - rightCnt} 题已全部自动收入「📕 错题本」，可随时切换过去逐道攻坚</li>
              ${weakEntries.length ? `<li><strong>薄弱模块提示：</strong>${weakEntries.map(([k, v]) => `${escHtml(k)}(${v}错)`).join('、')}</li>` : '<li><strong>完美表现：</strong>本卷全部题目均已答对！</li>'}
            </ul>
          </div>
        </div>
      ` : ''}

      <div class="qb-mock-stack">
        ${list.map((item, idx) => {
          const picked = ans[item.uid];
          const showRes = !!mock.submitted;
          return `
            <article class="qb-question-card">
              <div class="qb-q-meta">
                <div class="qb-q-tags">
                  <span class="qb-num-pill">第 ${idx + 1} 题</span>
                  <span class="badge">${escHtml(item.courseTitle)}</span>
                  ${item.highYield ? `<span class="qb-hy-pill">🔥 重点</span>` : ''}
                </div>
                <span style="font-size:12px;color:var(--text-muted);">${wrongMap[item.uid] ? '📕 错题本中' : ''}</span>
              </div>
              ${renderVisualForItem(item)}
              <div class="qb-stem">${fmtRich(item.q)}</div>
              <div class="qb-options">
                ${(item.options || []).map((opt, oi) => {
                  let cls = '';
                  if (showRes) {
                    if (oi === item.answer) cls = 'is-correct';
                    else if (oi === picked) cls = 'is-wrong';
                  } else if (picked === oi) {
                    cls = 'is-selected';
                  }
                  return `<button class="qb-opt-btn ${cls}" data-qb-mockpick="${escHtml(item.uid)}" data-qb-opt="${oi}">${fmtRich(opt)}</button>`;
                }).join('')}
              </div>
              ${showRes ? `
                <div class="qb-keypoint-box">
                  <strong>🎯 核心考点：</strong>${fmtRich(item.keyPoint)}
                </div>
                <div class="qb-explain-box ${picked === item.answer ? 'is-ok' : 'is-err'}">
                  <div class="qb-explain-head">${picked === item.answer ? '✅ 回答正确！' : `❌ 正确答案选 ${['A', 'B', 'C', 'D'][item.answer] || ''}`}</div>
                  <div class="qb-explain-body">${fmtRich(item.explanation)}</div>
                  <div style="margin-top:8px;">${buildJumpBtnHtml(item)}</div>
                </div>
              ` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderQbankView(ctx) {
    const { DATA, state } = ctx;
    const all = getAllQuestions(DATA);
    const qb = state.qbank || {};
    const mode = qb.mode || 'practice';
    const cat = qb.cat || 'all';
    const progress = state.progress || {};
    const qbProg = progress.qbank || { done: {}, favs: {} };
    const doneMap = qbProg.done || {};
    const favMap = qbProg.favs || {};
    const wrongMap = progress.wrongBook || {};

    const totalAll = all.length;
    const doneEntries = Object.values(doneMap);
    const doneCount = doneEntries.length;
    const rightCount = doneEntries.filter((d) => d && d.correct).length;
    const accuracy = doneCount ? Math.round((rightCount / doneCount) * 100) : 0;
    const progressPct = totalAll ? Math.round((doneCount / totalAll) * 100) : 0;
    const wrongCount = all.filter((x) => wrongMap[x.uid]).length;
    const favCount = all.filter((x) => favMap[x.uid]).length;
    const hyCount = all.filter((x) => x.highYield).length;

    const basePool = mode === 'mock' ? [] : getFilteredPool(all, state, true);
    const totalStages = basePool.length > 35 ? Math.ceil(basePool.length / 30) : 0;
    const activeStage = (totalStages > 0 && Number(qb.stage) > 0 && Number(qb.stage) <= totalStages) ? Number(qb.stage) : 0;
    const pool = activeStage > 0 ? basePool.slice((activeStage - 1) * 30, activeStage * 30) : basePool;
    const curIdx = pool.length ? Math.max(0, Math.min(pool.length - 1, Number(qb.idx) || 0)) : 0;
    const item = pool[curIdx] || null;
    const isRecite = mode === 'recite';

    const catCounts = {};
    all.forEach((x) => { catCounts[x.cat] = (catCounts[x.cat] || 0) + 1; });

    let mainBody = '';
    if (mode === 'mock') {
      mainBody = renderMockView(all, state);
    } else if (!pool.length) {
      mainBody = `
        <div class="qb-empty-card">
          <div style="font-size:34px;margin-bottom:8px;">${mode === 'wrong' ? '🎉' : (mode === 'fav' ? '⭐' : '🔍')}</div>
          <h3>${mode === 'wrong' ? '太棒了！当前筛选下错题本是空的' : (mode === 'fav' ? '还没有收藏题目' : '没有匹配到符合条件的题目')}</h3>
          <p>${mode === 'wrong' ? '答错的题目会自动进入这里供你集中消灭。' : (mode === 'fav' ? '做题时点右上角「☆ 收藏」，好题重点会收录在此反复巩固。' : '试试切换学科分类或清空搜索关键词与“仅看未做”筛选。')}</p>
          <button class="btn-outline" data-qb-resetfilter="1">重置筛选回到顺序刷题 →</button>
        </div>
      `;
    } else if (item) {
      const doneRec = doneMap[item.uid];
      const hasAnswered = isRecite || !!doneRec;
      const picked = doneRec ? doneRec.picked : undefined;
      const isFav = !!favMap[item.uid];
      const isWrong = !!wrongMap[item.uid];
      const sheetOpen = !!qb.sheetOpen;
      const sheetFilter = qb.sheetFilter || 'all';

      mainBody = `
        <!-- 一屏一题刷题主卡 -->
        <article class="qb-question-card" id="qbCardTop">
          <div class="qb-q-meta">
            <div class="qb-q-tags">
              <span class="qb-num-pill">${curIdx + 1} / ${pool.length}</span>
              <span class="badge">${escHtml(item.courseTitle)}</span>
              ${item.highYield ? `<span class="qb-hy-pill">🔥 ${escHtml(item.tag || '高频必考')}</span>` : `<span class="badge">${escHtml(item.tag || '基础')}</span>`}
              ${isWrong ? `<span class="qb-wrong-pill">📕 错题</span>` : ''}
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              ${mode === 'wrong' && doneRec && doneRec.correct ? `
                <button class="btn-outline qb-mini-btn" style="color:#15803d;border-color:#86efac;" data-qb-dropwrong="${escHtml(item.uid)}">✅ 已掌握移出</button>
              ` : ''}
              <button class="btn-outline qb-mini-btn ${isFav ? 'is-fav' : ''}" data-qb-fav="${escHtml(item.uid)}">${isFav ? '★ 已收藏' : '☆ 收藏'}</button>
            </div>
          </div>

          <div class="qb-progress-mini">
            <div class="qb-progress-mini-fill" style="width:${Math.round(((curIdx + 1) / pool.length) * 100)}%;"></div>
          </div>

          ${renderVisualForItem(item)}

          <div class="qb-stem">${fmtRich(item.q)}</div>

          <div class="qb-options">
            ${(item.options || []).map((opt, oi) => {
              let cls = '';
              if (hasAnswered) {
                if (oi === item.answer) cls = 'is-correct';
                else if (picked === oi) cls = 'is-wrong';
              }
              return `
                <button class="qb-opt-btn ${cls}" data-qb-pick="${escHtml(item.uid)}" data-qb-opt="${oi}">
                  ${fmtRich(opt)}
                </button>
              `;
            }).join('')}
          </div>

          ${hasAnswered ? `
            <div class="qb-keypoint-box">
              <strong>🎯 核心考点提炼：</strong>${fmtRich(item.keyPoint)}
            </div>
            <div class="qb-explain-box ${isRecite || (doneRec && doneRec.correct) ? 'is-ok' : 'is-err'}">
              <div class="qb-explain-head">
                ${isRecite
                  ? `📖 正确答案：<strong>${['A', 'B', 'C', 'D'][item.answer] || ''}</strong>（背题重点直览）`
                  : (doneRec && doneRec.correct
                    ? '✅ 回答正确！掌握得很扎实'
                    : `❌ 答错了，正确答案是 <strong>${['A', 'B', 'C', 'D'][item.answer] || ''}</strong>（已自动加入错题本）`)}
              </div>
              <div class="qb-explain-body">${fmtRich(item.explanation)}</div>
              <div class="qb-explain-foot">
                ${buildJumpBtnHtml(item)}
                ${doneRec ? `<button class="btn-outline qb-mini-btn" data-qb-redo="${escHtml(item.uid)}">🔄 重做此题</button>` : ''}
              </div>
            </div>
          ` : `
            <div class="qb-hint-tip">💡 点选选项立即出答案、<strong>核心考点提炼</strong>与完整解析（桌面端支持按键盘 1–4 答题、←/→ 切题）</div>
          `}
        </article>

        <!-- 可折叠答题卡方阵（超100题自动分百题页渲染，零卡顿） -->
        ${sheetOpen ? (() => {
          const sheetPageSize = 100;
          const sheetPages = Math.max(1, Math.ceil(pool.length / sheetPageSize));
          const curSheetPage = (typeof qb.sheetPage === 'number' && qb.sheetPage >= 0 && qb.sheetPage < sheetPages)
            ? qb.sheetPage
            : Math.floor(curIdx / sheetPageSize);
          const sStart = curSheetPage * sheetPageSize;
          const sEnd = Math.min(pool.length, sStart + sheetPageSize);
          return `
          <section class="qb-sheet-panel">
            <div class="qb-sheet-head">
              <strong>📋 答题卡导航（共 ${pool.length} 题）</strong>
              <div class="chip-group">
                <button class="chip ${sheetFilter === 'all' ? 'active' : ''}" data-qb-sheetfilter="all">全部 (${pool.length})</button>
                <button class="chip ${sheetFilter === 'todo' ? 'active' : ''}" data-qb-sheetfilter="todo">未做</button>
                <button class="chip ${sheetFilter === 'err' ? 'active' : ''}" data-qb-sheetfilter="err">做错</button>
                <button class="btn-outline qb-mini-btn" data-qb-togglesheet="1">收起 ✕</button>
              </div>
            </div>
            ${sheetPages > 1 && sheetFilter === 'all' ? `
              <div class="chip-group" style="margin-bottom:10px;">
                ${Array.from({ length: sheetPages }, (_, pi) => {
                  const pFrom = pi * sheetPageSize + 1;
                  const pTo = Math.min(pool.length, (pi + 1) * sheetPageSize);
                  return `<button class="chip ${pi === curSheetPage ? 'active' : ''}" style="padding:4px 10px;font-size:12px;" data-qb-sheetpage="${pi}">${pFrom}–${pTo}</button>`;
                }).join('')}
              </div>
            ` : ''}
            <div class="qb-sheet-grid">
              ${pool.map((pItem, pIdx) => {
                if (sheetFilter === 'all' && sheetPages > 1 && (pIdx < sStart || pIdx >= sEnd)) return '';
                const rec = doneMap[pItem.uid];
                if (sheetFilter === 'todo' && rec) return '';
                if (sheetFilter === 'err' && (!rec || rec.correct)) return '';
                const stateCls = pIdx === curIdx ? 'is-cur' : (rec ? (rec.correct ? 'is-ok' : 'is-err') : '');
                return `<button class="qb-sheet-dot ${stateCls}" data-qb-jumpidx="${pIdx}">${pIdx + 1}</button>`;
              }).join('')}
            </div>
          </section>
          `;
        })() : ''}

        <!-- 底部单手操作栏（适配电脑与手机端底部Tab之上） -->
        <div class="qb-bottom-bar">
          <button class="qb-nav-btn" data-qb-prev="1" ${curIdx <= 0 ? 'disabled' : ''}>← 上一题</button>
          <button class="qb-nav-btn is-sheet" data-qb-togglesheet="1">📋 答题卡 (${curIdx + 1}/${pool.length})</button>
          <button class="qb-nav-btn is-next" data-qb-next="1" ${curIdx >= pool.length - 1 ? 'disabled' : ''}>下一题 →</button>
        </div>
      `;
    }

    return `
      <header class="p-page-header" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <h1 style="margin:0;">医学高频考点刷题库</h1>
            <p class="p-page-sub" style="margin:4px 0 0;">共 ${totalAll} 题（重点考点 ${hyCount} 题 · 含实拍舌象与病例解析）</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-outline qb-mini-btn" data-qb-export="1" title="导出做题记录与错题本备份">💾 备份进度</button>
            <button class="btn-outline qb-mini-btn" data-qb-import="1" title="导入先前备份的做题记录">📂 恢复进度</button>
            <input type="file" id="qbImportInput" accept=".json,application/json" style="display:none;" />
            ${doneCount > 0 ? `<button class="btn-outline qb-mini-btn" data-qb-cleardone="1">🧹 重置做题</button>` : ''}
          </div>
        </div>

        <!-- 4 格极简学习统计 -->
        <div class="qb-stats-row">
          <div class="qb-stat-box">
            <span class="qb-stat-lbl">已刷进度</span>
            <strong class="qb-stat-val">${doneCount} / ${totalAll}</strong>
            <div class="qb-stat-bar"><div style="width:${progressPct}%;"></div></div>
          </div>
          <div class="qb-stat-box">
            <span class="qb-stat-lbl">累计正确率</span>
            <strong class="qb-stat-val" style="color:${accuracy >= 75 ? '#15803d' : (doneCount ? '#b45309' : 'var(--text)')};">${doneCount ? `${accuracy}%` : '--'}</strong>
          </div>
          <div class="qb-stat-box" style="cursor:pointer;" data-qb-mode="wrong" title="点击进入错题本">
            <span class="qb-stat-lbl">📕 错题本</span>
            <strong class="qb-stat-val" style="color:#b91c1c;">${wrongCount} 题</strong>
          </div>
          <div class="qb-stat-box" style="cursor:pointer;" data-qb-mode="fav" title="点击查看收藏好题">
            <span class="qb-stat-lbl">⭐ 重点收藏</span>
            <strong class="qb-stat-val" style="color:#b45309;">${favCount} 题</strong>
          </div>
        </div>
      </header>

      <!-- 学习模式切换 -->
      <div class="qb-mode-tabs" role="tablist">
        <button class="qb-mode-btn ${mode === 'practice' ? 'active' : ''}" data-qb-mode="practice">✏️ 顺序刷题</button>
        <button class="qb-mode-btn ${mode === 'recite' ? 'active' : ''}" data-qb-mode="recite">📖 背题模式</button>
        <button class="qb-mode-btn ${mode === 'highyield' ? 'active' : ''}" data-qb-mode="highyield">🔥 高频重点 (${hyCount})</button>
        <button class="qb-mode-btn ${mode === 'wrong' ? 'active' : ''}" data-qb-mode="wrong">📕 错题本 (${wrongCount})</button>
        <button class="qb-mode-btn ${mode === 'fav' ? 'active' : ''}" data-qb-mode="fav">⭐ 收藏 (${favCount})</button>
        <button class="qb-mode-btn ${mode === 'mock' ? 'active' : ''}" data-qb-mode="mock">⏱ 模拟考</button>
      </div>

      ${mode !== 'mock' ? `
        <div class="qb-filter-bar">
          <div class="qb-cat-scroll">
            ${CAT_DEFS.map((c) => {
              const cnt = c.id === 'all' ? totalAll : (catCounts[c.id] || 0);
              return `<button class="chip ${cat === c.id ? 'active' : ''}" data-qb-cat="${escHtml(c.id)}">${escHtml(c.label)} (${cnt})</button>`;
            }).join('')}
          </div>
          <div class="qb-search-row">
            <input id="qbSearchInput" class="inline-input" style="flex:1;min-width:170px;" type="text" value="${escHtml(qb.kw || '')}" placeholder="搜题目/考点/病名：如 心梗、半夏、肺结节、L5、桂枝汤..." />
            ${totalStages > 1 ? `
              <button class="chip ${activeStage > 0 || qb.stagesOpen ? 'active' : ''}" data-qb-togglestages="1">
                🎯 ${activeStage > 0 ? `第 ${activeStage} 关 (${(activeStage - 1) * 30 + 1}–${Math.min(basePool.length, activeStage * 30)})` : `选关闯关 (${totalStages}关)`} ${qb.stagesOpen ? '▴' : '▾'}
              </button>
            ` : ''}
            <button class="chip ${qb.onlyUnanswered ? 'active' : ''}" data-qb-unanswered="1">只看未做</button>
          </div>
          ${totalStages > 1 && qb.stagesOpen ? (() => {
            const groupSize = 26;
            const totalGroups = Math.max(1, Math.ceil(totalStages / groupSize));
            const curGroup = (typeof qb.stagePage === 'number' && qb.stagePage >= 0 && qb.stagePage < totalGroups)
              ? qb.stagePage
              : (activeStage > 0 ? Math.floor((activeStage - 1) / groupSize) : 0);
            const gStart = curGroup * groupSize;
            const gEnd = Math.min(totalStages, gStart + groupSize);
            return `
              <div class="qb-stage-drawer">
                <div class="qb-stage-top">
                  <div class="chip-group">
                    <button class="chip ${activeStage === 0 ? 'active' : ''}" data-qb-stage="0">🌐 全部连刷 (${basePool.length}题)</button>
                    ${totalGroups > 1 ? Array.from({ length: totalGroups }, (_, gi) => {
                      const f = gi * groupSize + 1;
                      const t = Math.min(totalStages, (gi + 1) * groupSize);
                      return `<button class="chip ${gi === curGroup ? 'active' : ''}" style="padding:4px 10px;font-size:12px;" data-qb-stagepage="${gi}">${f}–${t}关</button>`;
                    }).join('') : ''}
                  </div>
                  <button class="btn-outline qb-mini-btn" data-qb-togglestages="1">收起 ✕</button>
                </div>
                <div class="qb-stage-grid">
                  ${Array.from({ length: gEnd - gStart }, (_, offset) => {
                    const si = gStart + offset;
                    const stNum = si + 1;
                    const fIdx = si * 30 + 1;
                    const tIdx = Math.min(basePool.length, stNum * 30);
                    const totalInSt = tIdx - fIdx + 1;
                    const stDone = basePool.slice(si * 30, tIdx).filter((x) => doneMap[x.uid]).length;
                    const pct = totalInSt ? Math.round((stDone / totalInSt) * 100) : 0;
                    const isClear = stDone >= totalInSt;
                    const isActive = activeStage === stNum;
                    return `
                      <button class="qb-stage-tile ${isActive ? 'is-active' : ''} ${isClear ? 'is-clear' : (stDone > 0 ? 'is-doing' : '')}" data-qb-stage="${stNum}">
                        <div class="qb-stage-tile-top">
                          <strong>第 ${stNum} 关</strong>
                          <span>${isClear ? '✓ 已通关' : `${stDone}/${totalInSt}`}</span>
                        </div>
                        <div class="qb-stage-tile-range">${fIdx}–${tIdx} 题</div>
                        <div class="qb-stage-prog"><div style="width:${pct}%;"></div></div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          })() : ''}
        </div>
      ` : ''}

      ${mainBody}
    `;
  }

  window.QBANK_ENGINE = {
    renderQbankView,
    getAllQuestions,
    getFilteredPool
  };
})();
