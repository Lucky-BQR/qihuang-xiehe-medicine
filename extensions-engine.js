// 岐黄 · 协和 终极扩展内容与家庭健康交互引擎
// 覆盖：检查报告白话翻译与全龄防筛 · 24大慢病中西同屏对照 · 16大慢病红黄绿灯饮食 · 历代古籍藏经阁与四大补遗 · 本地家庭健康档案与SVG趋势折线图 · PWA一键全站离线下载
(function () {
  const PASTEL = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];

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

  function shortCue(str, maxLen = 40) {
    const clean = String(str || '')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/^\s*(?:【[^】]{1,24}】|\([^)]{1,20}\)|[①②③④⑤])\s*[：:\s—\-]*/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return '';
    const first = clean.split(/[。！？；]/)[0] || clean;
    return escHtml(first.length > maxLen ? first.slice(0, maxLen - 1) + '…' : first);
  }

  // ===================== 一、检查报告“吓人术语”白话翻译机 × 全龄防筛 × 疫苗 × 3分钟看病卡 =====================
  function renderImagingPreventTool(ctx) {
    const { state } = ctx;
    const ip = window.IMAGING_PREVENT_DATA;
    if (!ip) return `<div class="info-card">🩻 检查报告白话翻译与防筛数据加载中，请稍候…</div>`;

    const sub = state.imagingSubTab || 'terms';
    const cat = state.imagingCat || 'all';
    const lvl = state.imagingLvl || 'all';
    const kw = (state.imagingKeyword || '').trim().toLowerCase();

    let bodyHtml = '';
    if (sub === 'terms') {
      const terms = (ip.terms || []).filter((t) => {
        if (cat !== 'all' && t.category !== cat) return false;
        if (lvl !== 'all' && t.level !== lvl) return false;
        if (!kw) return true;
        return [t.term, ...(t.aliases || []), t.levelLabel, t.plainTruth, t.sizeOrGradeRule, t.followUpPlan, t.redFlags, t.tcmSynergy]
          .join(' ').toLowerCase().includes(kw);
      });
      const catMap = {};
      (ip.categories || []).forEach((c) => { catMap[c.id] = c; });

      const imgPageSize = 12;
      const imgShowAll = !!(state.showAll && state.showAll.imaging);
      const imgTotalPages = Math.max(1, Math.ceil(terms.length / imgPageSize));
      const imgPage = Math.min(imgTotalPages, Math.max(1, (state.pages && state.pages.imaging) || 1));
      const shownTerms = imgShowAll ? terms : terms.slice((imgPage - 1) * imgPageSize, imgPage * imgPageSize);

      bodyHtml = `
        <div class="filter-toolbar" style="margin-bottom:12px;">
          <div class="chip-group">
            <button class="chip ${cat === 'all' ? 'active' : ''}" data-img-cat="all">全部部位 (${(ip.terms || []).length})</button>
            ${(ip.categories || []).map((c) => `<button class="chip ${cat === c.id ? 'active' : ''}" data-img-cat="${escHtml(c.id)}">${escHtml(c.icon || '')} ${escHtml(c.name)}</button>`).join('')}
          </div>
          <input id="imagingSearchInput" class="inline-input" style="min-width:250px;" type="text" value="${escHtml(state.imagingKeyword || '')}" placeholder="搜报告词：磨玻璃结节、TI-RADS、斑块、萎缩性胃炎、囊肿..." />
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div class="chip-group">
            <button class="chip ${lvl === 'all' ? 'active' : ''}" data-img-lvl="all">全部风险灯</button>
            <button class="chip ${lvl === 'green' ? 'active' : ''}" data-img-lvl="green">🟢 多为良性/勿过度焦虑</button>
            <button class="chip ${lvl === 'yellow' ? 'active' : ''}" data-img-lvl="yellow">🟡 须规律定期复查</button>
            <button class="chip ${lvl === 'red' ? 'active' : ''}" data-img-lvl="red">🔴 高危/须尽快专科评估</button>
          </div>
          <span style="font-size:13px;color:var(--text-muted);">匹配 <strong>${terms.length}</strong> / ${(ip.terms || []).length} 条（本页展示 <strong>${shownTerms.length}</strong> 条）</span>
        </div>

        <div class="p-grid-2">
          ${shownTerms.length ? shownTerms.map((t, ti) => {
            const cObj = catMap[t.category] || { icon: '🩻', name: '检查报告' };
            const theme = t.level === 'red' ? 'rose' : (t.level === 'green' ? 'mint' : PASTEL[ti % PASTEL.length]);
            return `
              <article class="p-card p-theme-${theme}">
                <div class="p-card-head">
                  <div class="p-card-title-row">
                    <span class="p-card-icon">${escHtml(cObj.icon)}</span>
                    <strong>${escHtml(t.term)}</strong>
                  </div>
                  <span class="p-card-badge">${escHtml(cObj.name)}</span>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>风险灯：</strong>${escHtml(t.levelLabel)}</li>
                    <li><strong>白话真相：</strong>${shortCue(t.plainTruth, 44)}</li>
                    <li><strong>复查周期：</strong>${shortCue(t.followUpPlan, 42)}</li>
                    <li><strong>急诊红线：</strong>${shortCue(t.redFlags, 42)}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开完整解读、大小分级标尺与中医调养 ▾</summary>
                    <div class="p-raw-body">
                      ${(t.aliases && t.aliases.length) ? `<div><strong>常见别名：</strong>${t.aliases.map((a) => escHtml(a)).join(' / ')}</div>` : ''}
                      <div style="margin-top:5px;"><strong>💬 大白话真相：</strong>${fmtRich(t.plainTruth)}</div>
                      <div style="margin-top:5px;"><strong>📏 大小 / 分级标尺：</strong>${fmtRich(t.sizeOrGradeRule)}</div>
                      <div style="margin-top:5px;"><strong>📅 权威复查周期：</strong>${fmtRich(t.followUpPlan)}</div>
                      <div style="margin-top:5px;color:#991b1b;"><strong>🚨 专科干预红线：</strong>${fmtRich(t.redFlags)}</div>
                      <div style="margin-top:5px;"><strong>🌿 中医协同养护：</strong>${fmtRich(t.tcmSynergy)}</div>
                    </div>
                  </details>
                </div>
              </article>
            `;
          }).join('') : '<div class="info-card">未找到匹配的报告术语，请尝试更简短的关键词（如“结节”“息肉”“斑块”“积液”）。</div>'}
        </div>
        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(terms.length, imgPage, imgPageSize, 'imaging', imgShowAll) : ''}
      `;
    } else if (sub === 'screening') {
      const ages = ip.ageScreening || [];
      bodyHtml = `
        <div class="p-grid-2">
          ${ages.map((ag, ai) => `
            <article class="p-card p-theme-${PASTEL[ai % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">🛡️</span><strong>${escHtml(ag.ageGroup)}</strong></div>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>核心目标：</strong>${shortCue(ag.coreGoal, 42)}</li>
                  <li><strong>必做重点：</strong>${shortCue((ag.mustDo || [])[0] || '', 42)}</li>
                  <li><strong>避坑提醒：</strong>${shortCue((ag.avoidTraps || [])[0] || '', 42)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开全部必做项目与智商税避坑清单 ▾</summary>
                  <div class="p-raw-body">
                    <div style="margin-bottom:6px;"><strong>🎯 核心目标：</strong>${fmtRich(ag.coreGoal)}</div>
                    <div style="color:#14532d;font-weight:700;">🟢 循证必做项目：</div>
                    <ul class="bullet-list" style="margin:4px 0 8px;">${(ag.mustDo || []).map((m) => `<li>${fmtRich(m)}</li>`).join('')}</ul>
                    <div style="color:#991b1b;font-weight:700;">🔴 常见智商税避坑：</div>
                    <ul class="bullet-list" style="margin:4px 0 0;">${(ag.avoidTraps || []).map((tr) => `<li>${fmtRich(tr)}</li>`).join('')}</ul>
                  </div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else if (sub === 'vaccines') {
      const stages = ip.vaccineGuide || [];
      bodyHtml = stages.map((st) => `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 10px;font-size:19px;color:#1e3a8a;">💉 ${escHtml(st.stage)}</h2>
          <div class="table-scroll">
            <table class="med-table">
              <thead>
                <tr><th style="width:20%">疫苗名称</th><th style="width:20%">预防疾病</th><th style="width:24%">推荐年龄与剂次</th><th style="width:36%">核心注意事项与避坑红线</th></tr>
              </thead>
              <tbody>
                ${(st.vaccines || []).map((v) => `
                  <tr>
                    <td><strong>${escHtml(v.name)}</strong></td>
                    <td>${fmtRich(v.target)}</td>
                    <td>${fmtRich(v.schedule)}</td>
                    <td>${fmtRich(v.keyNote)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `).join('');
    } else if (sub === 'visit') {
      const tk = ip.doctorVisitToolkit || {};
      const dv = state.visitDraft || { chief: '', timeline: '', meds: '', questions: '' };
      bodyHtml = `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 6px;font-size:19.5px;color:#1e3a8a;">📋 三甲门诊 3 分钟高效病情汇报模板（六步结构法）</h2>
          <p style="margin:0 0 12px;font-size:13.5px;color:var(--text-muted);">${fmtRich(tk.intro)}</p>
          <div class="table-scroll">
            <table class="med-table">
              <thead><tr><th style="width:24%">汇报步骤</th><th style="width:42%">医生最爱听的高效示范写法</th><th style="width:34%">⚠ 门诊最容易踩的坑</th></tr></thead>
              <tbody>
                ${(tk.reportTemplate || []).map((r) => `
                  <tr>
                    <td><strong>${escHtml(r.step)}</strong></td>
                    <td>${fmtRich(r.example)}</td>
                    <td style="color:#991b1b;">${fmtRich(r.pitfall)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <!-- 可互动填写的随身就诊一页纸 -->
        <section class="meridian-article-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h2 style="margin:0;font-size:19px;color:#14532d;">✍️ 现场生成我的「看病一页纸」（自动本地暂存 · 一键复制发微信或打印）</h2>
            <button class="btn-meridian" data-copy-visit-sheet="1">📋 一键复制完整看病汇报稿</button>
          </div>
          <div class="calc-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
            <label class="calc-field"><span>① 最难受核心症状＋持续多久</span><input class="calc-input" data-visit-field="chief" value="${escHtml(dv.chief)}" placeholder="例：右上腹隐痛伴反酸2周，饭后加重" /></label>
            <label class="calc-field"><span>② 伴随症状 / 做过哪些检查</span><input class="calc-input" data-visit-field="timeline" value="${escHtml(dv.timeline)}" placeholder="例：无发热黑便，上周B超提示胆囊息肉4mm" /></label>
            <label class="calc-field"><span>③ 既往慢病 / 过敏史 / 在服药物</span><input class="calc-input" data-visit-field="meds" value="${escHtml(dv.meds)}" placeholder="例：高血压5年服氨氯地平5mg，青霉素过敏" /></label>
            <label class="calc-field"><span>④ 本次最想问医生的 2 个问题</span><input class="calc-input" data-visit-field="questions" value="${escHtml(dv.questions)}" placeholder="例：需要做胃镜吗？和降压药有冲突吗？" /></label>
          </div>
        </section>

        <section class="meridian-article-card">
          <h2 style="margin:0 0 10px;font-size:19px;color:#7c2d12;">💬 进诊室必问医生的 6 个高价值问题</h2>
          <div class="cw-moves-grid">
            ${(tk.sixMustAsk || []).map((q, idx) => `
              <div class="info-card">
                <h4 style="color:#1e3a8a;">${idx + 1}. ${escHtml(q.q)}</h4>
                <div style="font-size:13.3px;line-height:1.68;">${fmtRich(q.why)}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <div class="cards-grid-2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;">
          ${(tk.hospitalChecklist || []).map((grp) => `
            <div class="meridian-article-card" style="margin-bottom:0;">
              <h3 style="margin:0 0 10px;font-size:17.5px;color:#14532d;">✅ ${escHtml(grp.group)}</h3>
              <ul class="bullet-list">
                ${(grp.items || []).map((it) => `<li>${fmtRich(it)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
          <div class="p-conclusion-label">🩻 报告翻译：</div>
          <ul class="p-conclusion-list">
            <li>覆盖 <strong>CT / MRI / B超 / 胃肠镜 ${(ip.terms || []).length} 项高频吓人术语</strong>，红黄绿灯一秒看清要不要紧</li>
            <li>内含 <strong>20–80 岁防癌必做清单</strong>、全龄疫苗表与可填写一键复制的 <strong>3 分钟看病一页纸</strong></li>
          </ul>
        </div>
        <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="assets/images/real-imaging-report-clinic.jpg" data-lightbox-title="检查报告白话翻译与全龄防癌体检" data-lightbox-caption="覆盖 CT / MRI / B 超 / 胃肠镜 / 心电图 / 病理 58 项高频术语红黄绿灯白话解惑。">🖼️ 查看影像科实景图</button>
      </div>

      <div class="meridian-subtabs" style="margin-bottom:16px;">
        <button class="meridian-subtab ${sub === 'terms' ? 'active' : ''}" data-img-sub="terms">🩻 报告吓人术语白话翻译 (${(ip.terms || []).length}项)</button>
        <button class="meridian-subtab ${sub === 'screening' ? 'active' : ''}" data-img-sub="screening">🛡️ 全龄防癌体检避坑 (20–80岁)</button>
        <button class="meridian-subtab ${sub === 'vaccines' ? 'active' : ''}" data-img-sub="vaccines">💉 全生命周期疫苗地图</button>
        <button class="meridian-subtab ${sub === 'visit' ? 'active' : ''}" data-img-sub="visit">📋 三甲3分钟高效看病卡</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ===================== 二、24 大高频慢病「中西医同病同屏对照决策卡」 =====================
  function renderDualTrackTool(ctx) {
    const { state } = ctx;
    const dt = window.DUAL_TRACK_DISEASES;
    if (!dt) return `<div class="info-card">⚖️ 24 大高频慢病中西同屏对照库加载中，请稍候…</div>`;

    const cat = state.dualCat || 'all';
    const kw = (state.dualKeyword || '').trim().toLowerCase();
    const list = (dt.diseases || []).filter((d) => {
      if (cat !== 'all' && d.category !== cat) return false;
      if (!kw) return true;
      const hay = [
        d.name, ...(d.tags || []), d.summary,
        ...(d.western?.coreExams || []), ...(d.western?.firstLineDrugs || []), d.western?.neverStopRedLine,
        d.tcm?.corePathogenesis, ...(d.tcm?.patterns || []).map((p) => p.type + ' ' + p.signs + ' ' + p.jingfangOrFormula + ' ' + p.otcRef),
        d.tcm?.acupointsAndExternal, d.synergy?.westLeadWhen, d.synergy?.tcmBestWhen
      ].join(' ').toLowerCase();
      return hay.includes(kw);
    });

    const active = list.find((d) => d.id === state.dualActiveId) || list[0];

    return `
      <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
          <div class="p-conclusion-label">⚖️ 中西对照：</div>
          <ul class="p-conclusion-list">
            <li>点选下方 <strong>24 大慢病</strong>，同屏看清「左栏西医必查与规范用药 × 右栏经方奇穴指压 × 底栏协同黄金时机」</li>
            <li>原则：急重与结构评估<strong>西医主导不延误</strong>，功能调理与减毒增效<strong>中医切入</strong></li>
          </ul>
        </div>
        <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="assets/images/real-dual-track-clinic.jpg" data-lightbox-title="24 大高频慢病中西医同病同屏对照决策卡" data-lightbox-caption="左栏协和西医循证检查用药规范 × 右栏岐黄经方奇穴与陈玉琴指压 × 底栏中西协同黄金时机。">🖼️ 查看中西合参图</button>
      </div>

      <div class="filter-toolbar" style="margin-bottom:12px;">
        <div class="chip-group">
          <button class="chip ${cat === 'all' ? 'active' : ''}" data-dual-cat="all">全部 24 病</button>
          ${(dt.categories || []).map((c) => `<button class="chip ${cat === c.id ? 'active' : ''}" data-dual-cat="${escHtml(c.id)}">${escHtml(c.icon || '')} ${escHtml(c.name)}</button>`).join('')}
        </div>
        <input id="dualSearchInput" class="inline-input" style="min-width:250px;" type="text" value="${escHtml(state.dualKeyword || '')}" placeholder="搜病名/方剂/症状：失眠、高血压、痛风、结节、鼻炎..." />
      </div>

      <!-- 24 病快速点选切换矩阵 -->
      <div class="dual-picker-grid">
        ${list.length ? list.map((d) => `
          <button class="fa-scene-btn ${active && d.id === active.id ? 'active' : ''}" data-dual-id="${escHtml(d.id)}">
            <div style="font-size:13.6px;font-weight:800;">${escHtml(d.name.split('（')[0])}</div>
            <div style="font-size:11.3px;color:var(--text-muted);margin-top:2px;">${(d.tags || []).slice(0, 2).join(' · ')}</div>
          </button>
        `).join('') : '<div class="info-card">未找到匹配慢病，请更换搜索词。</div>'}
      </div>

      ${active ? `
        <section class="meridian-article-card" style="margin-top:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h2 style="margin:0;font-size:21px;color:var(--accent);">${escHtml(active.name)}</h2>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${(active.tags || []).map((tg) => `<span class="badge">${escHtml(tg)}</span>`).join('')}
            </div>
          </div>
          <div class="meridian-flow-box" style="margin-bottom:16px;">${fmtRich(active.summary)}</div>

          <!-- 左右双栏同屏对照决策视图 -->
          <div class="dual-split-grid">
            <!-- 左栏：协和西医循证路径 -->
            <div class="dual-col dual-col-west">
              <div class="dual-col-head west">🩺 左栏 · 协和循证西医诊疗路径</div>
              <div class="dual-col-body">
                <div class="dual-block">
                  <h4>🔬 确诊与靶器官评估必查项目</h4>
                  <ul class="bullet-list">${(active.western?.coreExams || []).map((e) => `<li>${fmtRich(e)}</li>`).join('')}</ul>
                </div>
                <div class="dual-block">
                  <h4>💊 一线规范药物与控制靶标</h4>
                  <ul class="bullet-list">${(active.western?.firstLineDrugs || []).map((dr) => `<li>${fmtRich(dr)}</li>`).join('')}</ul>
                </div>
                <div class="dual-block">
                  <h4>🏃 循证生活方式量化处方</h4>
                  <p style="margin:0;font-size:13.4px;line-height:1.68;">${fmtRich(active.western?.lifestyleRule)}</p>
                </div>
                <div class="acu-method-box has-danger">
                  <strong>🚨 西医绝对不可擅停与急诊 120 红线：</strong>${fmtRich(active.western?.neverStopRedLine)}
                </div>
              </div>
            </div>

            <!-- 右栏：岐黄中医立体辨治 -->
            <div class="dual-col dual-col-tcm">
              <div class="dual-col-head tcm">🌿 右栏 · 岐黄中医经方奇穴与指压辨治</div>
              <div class="dual-col-body">
                <div class="dual-block">
                  <h4>☯ 中医核心病机总览</h4>
                  <p style="margin:0;font-size:13.4px;line-height:1.68;">${fmtRich(active.tcm?.corePathogenesis)}</p>
                </div>
                <div class="dual-block">
                  <h4>📜 核心分型与经方 / 中成药参考</h4>
                  <div style="display:grid;gap:9px;">
                    ${(active.tcm?.patterns || []).map((p, idx) => `
                      <div class="dual-pattern-box">
                        <div style="font-weight:800;color:#7c2d12;margin-bottom:3px;">${idx + 1}. ${escHtml(p.type)}</div>
                        <div style="font-size:12.8px;margin-bottom:3px;"><strong>四诊特征：</strong>${fmtRich(p.signs)}</div>
                        <div style="font-size:12.8px;color:#14532d;margin-bottom:3px;"><strong>核心经方/时方：</strong>${fmtRich(p.jingfangOrFormula)}</div>
                        <div style="font-size:12.4px;color:var(--text-muted);"><strong>OTC中成药参考：</strong>${fmtRich(p.otcRef)}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
                <div class="dual-block">
                  <h4>🧭 经络奇穴 × 陈玉琴指压 × 外治实操</h4>
                  <p style="margin:0;font-size:13.3px;line-height:1.68;">${fmtRich(active.tcm?.acupointsAndExternal)}</p>
                </div>
                <div class="acu-pair-row">
                  <strong>🍵 日常食养代茶饮：</strong>${fmtRich(active.tcm?.dietaryTip)}
                </div>
              </div>
            </div>
          </div>

          <!-- 底栏：中西最优协同策略 -->
          <div class="dual-synergy-box">
            <h3 style="margin:0 0 10px;font-size:17px;color:#18181b;">🤝 中西医配合黄金路线</h3>
            <div class="p-grid-3">
              <article class="p-card p-theme-blue">
                <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">🏥</span><strong>何时西医为主导</strong></div></div>
                <div class="p-card-body">
                  <ul class="p-bullets"><li>${shortCue(active.synergy?.westLeadWhen, 44)}</li></ul>
                  <details class="p-raw-drawer"><summary>完整说明 ▾</summary><div class="p-raw-body">${fmtRich(active.synergy?.westLeadWhen)}</div></details>
                </div>
              </article>
              <article class="p-card p-theme-mint">
                <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">☯</span><strong>何时中医切入最划算</strong></div></div>
                <div class="p-card-body">
                  <ul class="p-bullets"><li>${shortCue(active.synergy?.tcmBestWhen, 44)}</li></ul>
                  <details class="p-raw-drawer"><summary>完整说明 ▾</summary><div class="p-raw-body">${fmtRich(active.synergy?.tcmBestWhen)}</div></details>
                </div>
              </article>
              <article class="p-card p-theme-rose">
                <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">⚠</span><strong>中西结合避坑</strong></div></div>
                <div class="p-card-body">
                  <ul class="p-bullets"><li>${shortCue(active.synergy?.avoidPitfalls, 44)}</li></ul>
                  <details class="p-raw-drawer"><summary>完整说明 ▾</summary><div class="p-raw-body">${fmtRich(active.synergy?.avoidPitfalls)}</div></details>
                </div>
              </article>
            </div>
          </div>
        </section>
      ` : ''}
    `;
  }

  // ===================== 三、16 大慢病与特殊人群「每日三餐红黄绿灯饮食库」 =====================
  function renderDiseaseDietTool(ctx) {
    const { state } = ctx;
    const dd = window.DISEASE_DIET_DATA;
    if (!dd) return `<div class="info-card">🥗 16 大慢病红黄绿灯饮食库加载中，请稍候…</div>`;

    const diets = dd.diets || [];
    const groups = ['全部', ...Array.from(new Set(diets.map((d) => d.group).filter(Boolean)))];
    const grp = state.dietGroup || '全部';
    const kw = (state.dietKeyword || '').trim().toLowerCase();

    const filtered = diets.filter((d) => {
      if (grp !== '全部' && d.group !== grp) return false;
      if (!kw) return true;
      return [
        d.name, d.group, d.coreTarget, d.cookingTip,
        ...(d.greenList || []).map((x) => x.food + x.reason),
        ...(d.yellowList || []).map((x) => x.food + x.reason),
        ...(d.redList || []).map((x) => x.food + x.reason),
        ...(d.mythBusters || []).map((x) => x.myth + x.truth)
      ].join(' ').toLowerCase().includes(kw);
    });

    const active = filtered.find((d) => d.id === state.dietActiveId) || filtered[0];

    return `
      <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
          <div class="p-conclusion-label">🥗 三餐红绿灯：</div>
          <ul class="p-conclusion-list">
            <li>点选 <strong>16 大慢病与特殊人群</strong>，一秒看清绿灯放心吃、黄灯限量吃、红灯踩雷禁区与精确克数一日食单</li>
            <li>含 48 条家庭常见饮食谣言循证辟谣；合并肾病或严格限钾限碘者以主治营养医嘱为准</li>
          </ul>
        </div>
        <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="assets/images/real-disease-diet-plate.jpg" data-lightbox-title="16 大慢病与特殊人群每日三餐红黄绿灯饮食库" data-lightbox-caption="全谷杂粮、优质鱼蛋白、深绿叶菜、控盐勺与适体茶饮示范。">🖼️ 查看控盐膳食实拍</button>
      </div>

      <div class="filter-toolbar" style="margin-bottom:12px;">
        <div class="chip-group">
          ${groups.map((g) => `<button class="chip ${grp === g ? 'active' : ''}" data-diet-group="${escHtml(g)}">${escHtml(g)}</button>`).join('')}
        </div>
        <input id="dietSearchInput" class="inline-input" style="min-width:250px;" type="text" value="${escHtml(state.dietKeyword || '')}" placeholder="搜疾病或食材：痛风、豆浆、华法林、加碘盐、肾病、血糖..." />
      </div>

      <div class="dual-picker-grid">
        ${filtered.length ? filtered.map((d) => `
          <button class="fa-scene-btn ${active && d.id === active.id ? 'active' : ''}" data-diet-id="${escHtml(d.id)}">
            <div style="font-size:13.6px;font-weight:800;">${escHtml(d.icon || '🥗')} ${escHtml(d.name.split('：')[0])}</div>
            <div style="font-size:11.3px;color:var(--text-muted);margin-top:2px;">${escHtml(d.group)}</div>
          </button>
        `).join('') : '<div class="info-card">未找到匹配的饮食场景，请更换关键词。</div>'}
      </div>

      ${active ? `
        <section class="meridian-article-card" style="margin-top:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h2 style="margin:0;font-size:21px;color:#14532d;">${escHtml(active.icon || '🥗')} ${escHtml(active.name)}</h2>
            <span class="badge">${escHtml(active.group)}</span>
          </div>
          <div class="meridian-flow-box" style="margin-bottom:16px;"><strong>🎯 核心量化靶标：</strong>${fmtRich(active.coreTarget)}</div>

          <!-- 绿/黄/红三灯食材卡片 -->
          <div class="cards-grid-3" style="margin-bottom:18px;">
            <div class="diet-light-card light-green">
              <h3>🟢 绿灯 · 放心推荐吃</h3>
              <ul>
                ${(active.greenList || []).map((x) => `<li><strong>${escHtml(x.food)}：</strong>${fmtRich(x.reason)}</li>`).join('')}
              </ul>
            </div>
            <div class="diet-light-card light-yellow">
              <h3>🟡 黄灯 · 限量讲究做法</h3>
              <ul>
                ${(active.yellowList || []).map((x) => `<li><strong>${escHtml(x.food)}：</strong>${fmtRich(x.reason)}</li>`).join('')}
              </ul>
            </div>
            <div class="diet-light-card light-red">
              <h3>🔴 红灯 · 严防踩雷禁区</h3>
              <ul>
                ${(active.redList || []).map((x) => `<li><strong>${escHtml(x.food)}：</strong>${fmtRich(x.reason)}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- 常见谣言辟谣 -->
          <div style="margin-bottom:18px;">
            <h3 style="margin:0 0 10px;font-size:17px;color:#18181b;">🔍 家庭高频饮食误区 / 谣言辟谣</h3>
            <div class="p-grid-2">
              ${(active.mythBusters || []).map((m, mi) => `
                <article class="p-card p-theme-${PASTEL[mi % PASTEL.length]}">
                  <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">❌</span><strong>${escHtml(m.myth)}</strong></div></div>
                  <div class="p-card-body">
                    <ul class="p-bullets"><li><strong>真相：</strong>${shortCue(m.truth, 44)}</li></ul>
                    <details class="p-raw-drawer"><summary>展开完整科普辟谣 ▾</summary><div class="p-raw-body">${fmtRich(m.truth)}</div></details>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>

          <!-- 一日标准示范食单 -->
          ${active.sampleDayPlan ? `
            <div style="margin-bottom:14px;">
              <h3 style="margin:0 0 10px;font-size:17.5px;color:#1e3a8a;">🍱 一日三餐精确克数示范食单</h3>
              <div class="table-scroll">
                <table class="med-table">
                  <thead><tr><th style="width:18%">餐次</th><th>推荐搭配、精确克数与烹饪建议</th></tr></thead>
                  <tbody>
                    <tr><td><strong>🌅 早餐</strong></td><td>${fmtRich(active.sampleDayPlan.breakfast)}</td></tr>
                    <tr><td><strong>☀️ 午餐</strong></td><td>${fmtRich(active.sampleDayPlan.lunch)}</td></tr>
                    <tr><td><strong>🌙 晚餐</strong></td><td>${fmtRich(active.sampleDayPlan.dinner)}</td></tr>
                    <tr><td><strong>🍵 加餐与饮品</strong></td><td>${fmtRich(active.sampleDayPlan.snackAndDrink)}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          ` : ''}

          <div class="pearl-box"><strong>🍳 买菜烹饪实战口诀与安全提醒：</strong>${fmtRich(active.cookingTip)}</div>
        </section>
      ` : ''}
    `;
  }

  // ===================== 四、历代中医古籍书目藏经阁（含 ima 真实古书名称）× 中医实战四大补遗 =====================
  function renderAncientClassicsTab(ctx) {
    const { DATA, state } = ctx;
    const sup = window.TCM_CLASSICS_SUPPLEMENT;
    const vecs2 = DATA.classicVectors2 || {};
    if (!sup) return `<div class="info-card">📚 历代中医古籍藏经阁与实战四大补遗数据加载中，请稍候…</div>`;

    const sub = state.ancientSubTab || 'catalog';
    const era = state.ancientEra || '全部';
    const cat = state.ancientCat || '全部';
    const imaOnly = !!state.ancientImaOnly;
    const excerptOnly = !!state.ancientExcerptOnly;
    const kw = (state.ancientKeyword || '').trim().toLowerCase();
    const excerptsMap = window.ANCIENT_BOOK_EXCERPTS || {};

    const books = sup.ancientBooks || [];
    const imaCount = books.filter((b) => b.inIma).length;
    const excerptCount = books.filter((b) => !!excerptsMap[b.id]).length;
    const eras = ['全部', '先秦两汉', '魏晋隋唐', '宋金元', '明代', '清代', '近代民国'];
    const cats = ['全部', ...Array.from(new Set(books.map((b) => b.category).filter(Boolean)))];

    let bodyHtml = '';
    if (sub === 'catalog') {
      const list = books.filter((b) => {
        if (era !== '全部' && b.eraGroup !== era) return false;
        if (cat !== '全部' && b.category !== cat) return false;
        if (imaOnly && !b.inIma) return false;
        if (excerptOnly && !excerptsMap[b.id]) return false;
        if (!kw) return true;
        const ex = excerptsMap[b.id];
        const exTxt = ex ? [ex.badge, ex.readingPath, ...(ex.passages || []).map((p) => p.title + p.original + p.translation)].join(' ') : '';
        return [b.title, b.alias || '', b.era, b.eraGroup, b.author, b.category, b.coreSummary, b.classicQuote, b.keyFormulas, exTxt]
          .join(' ').toLowerCase().includes(kw);
      });

      const ancPageSize = 12;
      const ancShowAll = !!(state.showAll && state.showAll.ancient);
      const ancTotalPages = Math.max(1, Math.ceil(list.length / ancPageSize));
      const ancPage = Math.min(ancTotalPages, Math.max(1, (state.pages && state.pages.ancient) || 1));
      const shownBooks = ancShowAll ? list : list.slice((ancPage - 1) * ancPageSize, ancPage * ancPageSize);

      bodyHtml = `
        <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
            <div class="p-conclusion-label">📚 古籍名录：</div>
            <ul class="p-conclusion-list">
              <li>全录先秦两汉至民国 <strong>${books.length} 部传世医籍</strong>，可按朝代、门类、关键词筛选或直达站内精讲</li>
              <li>其中 <strong>${excerptCount} 部重点典籍</strong>支持直接展开原文、歌诀与白话心法（并支持中文语音朗读）</li>
            </ul>
          </div>
          <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="assets/images/real-tcm-ancient-library.jpg" data-lightbox-title="中华历代中医古籍藏经阁名录（169部）" data-lightbox-caption="横跨先秦两汉至清末民国两千五百年传世医籍。">🖼️ 查看藏经阁书房图</button>
        </div>

        <div class="filter-toolbar" style="margin-bottom:10px;">
          <div class="chip-group">
            ${eras.map((er) => `<button class="chip ${era === er ? 'active' : ''}" data-anc-era="${escHtml(er)}">${escHtml(er)}</button>`).join('')}
          </div>
          <input id="ancientSearchInput" class="inline-input" style="min-width:250px;" type="text" value="${escHtml(state.ancientKeyword || '')}" placeholder="搜古书名/作者/名方：内经、千金、景岳、医宗金鉴、傅青主..." />
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div class="chip-group">
            ${cats.map((c) => `<button class="chip ${cat === c ? 'active' : ''}" data-anc-cat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
            <button class="chip ${imaOnly ? 'active' : ''}" style="${imaOnly ? 'background:#1b4332;border-color:#1b4332;' : ''}" data-anc-ima="1">🏷️ 仅看精选镇馆藏书 (${imaCount})</button>
            ${excerptCount ? `<button class="chip ${excerptOnly ? 'active' : ''}" style="${excerptOnly ? 'background:#7c2d12;border-color:#7c2d12;' : ''}" data-anc-excerpt="1">📜 仅看镇馆原文/歌诀精读 (${excerptCount}部)</button>` : ''}
          </div>
          <span style="font-size:13px;color:var(--text-muted);">共命中 <strong>${list.length}</strong> / ${books.length} 部（本页展示 <strong>${shownBooks.length}</strong> 部）</span>
        </div>

        <div class="p-grid-2">
          ${shownBooks.length ? shownBooks.map((b, bi) => {
            const ex = excerptsMap[b.id];
            return `
            <article class="p-card p-theme-${PASTEL[bi % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row">
                  <span class="p-card-icon">📚</span>
                  <strong>《${escHtml(b.title.replace(/^《|》$/g, ''))}》</strong>
                </div>
                <span class="p-card-badge">${escHtml(b.eraGroup)} · ${escHtml(b.category)}</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>作者朝代：</strong>${escHtml(b.author)}（${escHtml(b.era)}）</li>
                  <li><strong>核心价值：</strong>${shortCue(b.coreSummary, 44)}</li>
                  ${b.keyFormulas ? `<li><strong>代表绝学：</strong>${shortCue(b.keyFormulas, 42)}</li>` : ''}
                  ${b.classicQuote ? `<li><strong>名言：</strong>“${shortCue(b.classicQuote, 38)}”</li>` : ''}
                </ul>
                ${ex ? `
                  <details class="p-raw-drawer">
                    <summary>📜 展开原文 / 歌诀精读与完整介绍（${escHtml(ex.badge || `${(ex.passages || []).length} 则`)}） ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>完整价值：</strong>${fmtRich(b.coreSummary)}</div>
                      ${(ex.passages || []).map((p, pi) => `
                        <div class="ancient-passage-item" style="margin-top:8px;">
                          <div class="ancient-passage-title">${pi + 1}. ${escHtml(p.title)}</div>
                          <div class="ancient-passage-orig">${fmtRich(p.original)}</div>
                          <div class="ancient-passage-row"><strong>【白话精译】</strong>${fmtRich(p.translation)}</div>
                          <div class="ancient-passage-row" style="color:#14532d;"><strong>【临证落地】</strong>${fmtRich(p.clinicalUse)}</div>
                        </div>
                      `).join('')}
                      ${ex.readingPath ? `<div class="ancient-reading-path"><strong>🗺️ 读法：</strong>${fmtRich(ex.readingPath)}</div>` : ''}
                    </div>
                  </details>
                ` : `
                  <details class="p-raw-drawer">
                    <summary>查看完整书目提要 ▾</summary>
                    <div class="p-raw-body">
                      <div>${fmtRich(b.coreSummary)}</div>
                      ${b.classicQuote ? `<div style="margin-top:6px;"><strong>名言：</strong>“${escHtml(b.classicQuote)}”</div>` : ''}
                      ${b.keyFormulas ? `<div style="margin-top:6px;"><strong>代表方药：</strong>${fmtRich(b.keyFormulas)}</div>` : ''}
                    </div>
                  </details>
                `}
                ${b.relatedCourseId ? `
                  <div class="p-card-footer">
                    ${ex ? `<button class="btn-outline" style="font-size:12px;padding:4px 10px;" data-speak-excerpt="${escHtml(b.id)}">🔊 朗读</button>` : ''}
                    <button class="btn-outline" style="font-size:12px;padding:4px 10px;" data-jump-system="tcm" data-jump-course="${escHtml(b.relatedCourseId)}">直达站内精讲：${escHtml(b.relatedCourseName || '课程')} →</button>
                  </div>
                ` : ''}
              </div>
            </article>
          `;
          }).join('') : '<div class="info-card">未检索到匹配的古书名目，请清空筛选条件后重试。</div>'}
        </div>
        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(list.length, ancPage, ancPageSize, 'ancient', ancShowAll) : ''}
      `;
    } else {
      const fsup = sup.fourSupplements || {};
      const mod = fsup[sub];
      const vecKeyMap = {
        yuanyundong: { key: 'YUAN_YUNDONG_CIRCLE', photo: 'assets/images/tcm-neijing-cosmos.jpg', photoCap: '中气旋转 · 天人升降圆运动意象图谱', title: '彭子益《圆运动的古中医学》中气旋转四象圆运动示意图' },
        yilingaicuo: { key: 'ZHUYU_BODY_MAP', photo: 'assets/images/real-zhuyu-body-circulation.jpg', photoCap: '写实真人全身五区活血化瘀分布实景图（头面 → 胸中血府 → 膈下肝脾 → 少腹盆腔 → 四肢经络）', title: '王清任《医林改错》五大逐瘀汤与补阳还五汤全身分部位活血地图' },
        abdomenDiag: { key: 'ABDOMEN_DIAG_MAP', photo: 'assets/images/real-abdomen-nine-zones.jpg', photoCap: '写实真人平卧屈膝腹部九区三指切按示范图（直观对应右胁下胸胁苦满、心下痞、脐周与小腹急结）', title: '仲景经方腹诊触压十证九区定位与急腹症红线图' },
        decoctionRules: { key: null, photo: 'assets/images/real-decoction-pot-herbs.jpg', photoCap: '传统砂锅煎药与特殊炮制实拍图（纱布包煎、贝壳先煎、薄荷后下、阿胶烊化、药粉冲服全览）', title: '中药传统砂锅煎药与六大特殊煎煮实拍图' }
      };
      const vk = vecKeyMap[sub];
      if (!mod) {
        bodyHtml = `<div class="info-card">该补遗专题加载中…</div>`;
      } else {
        bodyHtml = `
          <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
            <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
              <div class="p-conclusion-label">💡 专题概要：</div>
              <ul class="p-conclusion-list">
                <li><strong>${escHtml(mod.title)}</strong> — ${shortCue(mod.subtitle, 44)}</li>
                <li>${shortCue(mod.overview, 52)}</li>
              </ul>
            </div>
            ${vk && vk.photo && !vk.key ? `<button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(vk.photo)}" data-lightbox-title="${escHtml(vk.title)}" data-lightbox-caption="${escHtml(vk.photoCap)}">🖼️ 查看实拍图</button>` : ''}
          </div>

          ${vk && vk.key && vecs2[vk.key] ? `
            <div class="meridian-dual-visual" style="margin-bottom:18px;">
              ${vk.photo ? `
                <div class="meridian-real-photo-card" data-lightbox-img="${escHtml(vk.photo)}" data-lightbox-title="${escHtml(mod.title)}" data-lightbox-caption="${escHtml(vk.photoCap)}">
                  <img src="${escHtml(vk.photo)}" alt="${escHtml(vk.photoCap)}" />
                  <div class="meridian-svg-hint"><span>🧍 ${escHtml(vk.photoCap.slice(0, 26))}…</span><span>🔍 点击放大</span></div>
                </div>
              ` : ''}
              <div class="meridian-svg-wrap" style="margin:0;" data-lightbox-cvec="${vk.key}" data-lightbox-title="${escHtml(vk.title)}">
                ${vecs2[vk.key]}
                <div class="meridian-svg-hint"><span>📐 中文原理与方证速记图</span><span>🔍 点击放大</span></div>
              </div>
            </div>
          ` : ''}

          ${(mod.sections || []).map((sec, sIdx) => `
            <section class="meridian-article-card">
              <h2 style="margin:0 0 8px;font-size:19.5px;color:#18181b;">${escHtml(sec.heading)}</h2>
              ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderChapterSummaryCard(sec, sIdx, false) : ''}
              ${sec.lead ? `<details class="p-raw-drawer" style="margin-bottom:10px;"><summary>展开本章导言 ▾</summary><div class="p-raw-body">${fmtRich(sec.lead)}</div></details>` : ''}
              ${(sec.paragraphs || []).length ? (
                window.MINDMAP_ENGINE
                  ? window.MINDMAP_ENGINE.renderEnhancedProse(sec.paragraphs, state.courseReadMode || 'cards', `sup-${sub}-${sIdx}`)
                  : `<div class="textbook-prose">${sec.paragraphs.map((p) => `<p>${fmtRich(p)}</p>`).join('')}</div>`
              ) : ''}
              ${sec.table && sec.table.headers ? `
                ${sec.table.title ? `<div class="extra-table-title">▸ ${escHtml(sec.table.title)}</div>` : ''}
                <div class="table-scroll">
                  <table class="med-table">
                    <thead><tr>${sec.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                    <tbody>${(sec.table.rows || []).map((row) => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>
              ` : ''}
              ${(sec.extraTables || []).map((et) => `
                ${et.title ? `<div class="extra-table-title">▸ ${escHtml(et.title)}</div>` : ''}
                <div class="table-scroll">
                  <table class="med-table">
                    <thead><tr>${(et.headers || []).map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                    <tbody>${(et.rows || []).map((row) => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>
              `).join('')}
              ${sec.pearl ? `<div class="pearl-box"><strong>💡 临床核心心法与安全边界：</strong>${fmtRich(sec.pearl)}</div>` : ''}
            </section>
          `).join('')}
        `;
      }
    }

    return `
      <div class="chip-group" style="margin-bottom:16px;">
        <button class="chip ${sub === 'catalog' ? 'active' : ''}" data-anc-sub="catalog">📚 历代古籍藏经阁名录 (${books.length}部)</button>
        <button class="chip ${sub === 'yuanyundong' ? 'active' : ''}" data-anc-sub="yuanyundong">🌀 彭子益《圆运动的古中医学》</button>
        <button class="chip ${sub === 'yilingaicuo' ? 'active' : ''}" data-anc-sub="yilingaicuo">🩸 王清任《医林改错》五大逐瘀汤</button>
        <button class="chip ${sub === 'abdomenDiag' ? 'active' : ''}" data-anc-sub="abdomenDiag">🖐 经方「十腹证」触压实操图解</button>
        <button class="chip ${sub === 'decoctionRules' ? 'active' : ''}" data-anc-sub="decoctionRules">🍲 中药煎药服法与忌口终极规范</button>
      </div>
      ${bodyHtml}
    `;
  }

  // ===================== 五、本地隐私【家庭健康档案 × 慢病 SVG 趋势折线图 × 一键联动用药冲突扫雷】 =====================
  function buildHealthTrendSvg(records, metric) {
    const sorted = [...(records || [])].sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(-14);
    const W = 760, H = 228, padL = 52, padR = 26, padT = 28, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const cfg = {
      bp: { title: '血压变化趋势（收缩压 / 舒张压 mmHg）', min: 50, max: 190, warn: 140, warn2: 90, unit: 'mmHg', color1: '#dc2626', color2: '#2563eb' },
      glucose: { title: '血糖变化趋势（空腹 / 餐后2h mmol/L）', min: 3, max: 16, warn: 7.0, warn2: 10.0, unit: 'mmol/L', color1: '#d97706', color2: '#7c3aed' },
      ua: { title: '血尿酸变化趋势（μmol/L · 警戒线 420）', min: 180, max: 620, warn: 420, unit: 'μmol/L', color1: '#0f766e' },
      weight: { title: '体重变化趋势（kg）', min: 40, max: 110, warn: null, unit: 'kg', color1: '#15803d' }
    }[metric] || { title: '血压变化趋势', min: 50, max: 190, warn: 140, unit: 'mmHg', color1: '#dc2626' };

    const pts = sorted.filter((r) => {
      if (metric === 'bp') return Number(r.sbp) > 0;
      if (metric === 'glucose') return Number(r.fbg) > 0 || Number(r.pbg) > 0;
      if (metric === 'ua') return Number(r.ua) > 0;
      return Number(r.weight) > 0;
    });

    if (!pts.length) {
      return `<div class="info-card" style="text-align:center;padding:24px;color:var(--text-muted);">暂无该项指标的打卡记录，在下方录入 1–2 条数据后即可自动绘出中文趋势折线图与警戒红线！</div>`;
    }

    let yMin = cfg.min, yMax = cfg.max;
    if (metric === 'weight') {
      const vals = pts.map((p) => Number(p.weight));
      yMin = Math.max(20, Math.floor(Math.min(...vals) - 5));
      yMax = Math.ceil(Math.max(...vals) + 5);
    }
    const mapX = (idx) => pts.length === 1 ? padL + plotW / 2 : padL + (idx / (pts.length - 1)) * plotW;
    const mapY = (v) => padT + plotH - ((Math.min(yMax, Math.max(yMin, v)) - yMin) / Math.max(1, yMax - yMin)) * plotH;

    let linesHtml = '';
    if (metric === 'bp') {
      const p1 = pts.map((r, i) => `${mapX(i).toFixed(1)},${mapY(Number(r.sbp)).toFixed(1)}`).join(' ');
      const p2 = pts.filter((r) => Number(r.dbp) > 0).map((r) => {
        const i = pts.indexOf(r);
        return `${mapX(i).toFixed(1)},${mapY(Number(r.dbp)).toFixed(1)}`;
      }).join(' ');
      linesHtml += `<polyline fill="none" stroke="${cfg.color1}" stroke-width="2.6" points="${p1}"/>`;
      if (p2) linesHtml += `<polyline fill="none" stroke="${cfg.color2}" stroke-width="2.4" points="${p2}"/>`;
      pts.forEach((r, i) => {
        const x = mapX(i);
        const y1 = mapY(Number(r.sbp));
        linesHtml += `<circle cx="${x.toFixed(1)}" cy="${y1.toFixed(1)}" r="4.2" fill="${cfg.color1}" stroke="#fff" stroke-width="1.5"/>`;
        linesHtml += `<text x="${x.toFixed(1)}" y="${(y1 - 8).toFixed(1)}" text-anchor="middle" fill="${cfg.color1}" font-size="10.5" font-weight="800">${r.sbp}</text>`;
        if (Number(r.dbp) > 0) {
          const y2 = mapY(Number(r.dbp));
          linesHtml += `<circle cx="${x.toFixed(1)}" cy="${y2.toFixed(1)}" r="4" fill="${cfg.color2}" stroke="#fff" stroke-width="1.5"/>`;
          linesHtml += `<text x="${x.toFixed(1)}" y="${(y2 + 14).toFixed(1)}" text-anchor="middle" fill="${cfg.color2}" font-size="10.2" font-weight="700">${r.dbp}</text>`;
        }
      });
    } else if (metric === 'glucose') {
      const fPts = pts.filter((r) => Number(r.fbg) > 0);
      const pPts = pts.filter((r) => Number(r.pbg) > 0);
      if (fPts.length) {
        linesHtml += `<polyline fill="none" stroke="${cfg.color1}" stroke-width="2.5" points="${fPts.map((r) => `${mapX(pts.indexOf(r)).toFixed(1)},${mapY(Number(r.fbg)).toFixed(1)}`).join(' ')}"/>`;
        fPts.forEach((r) => {
          const x = mapX(pts.indexOf(r)), y = mapY(Number(r.fbg));
          linesHtml += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${cfg.color1}" stroke="#fff" stroke-width="1.4"/><text x="${x.toFixed(1)}" y="${(y - 8).toFixed(1)}" text-anchor="middle" fill="${cfg.color1}" font-size="10.2" font-weight="800">空${r.fbg}</text>`;
        });
      }
      if (pPts.length) {
        linesHtml += `<polyline fill="none" stroke="${cfg.color2}" stroke-width="2.3" stroke-dasharray="5 3" points="${pPts.map((r) => `${mapX(pts.indexOf(r)).toFixed(1)},${mapY(Number(r.pbg)).toFixed(1)}`).join(' ')}"/>`;
        pPts.forEach((r) => {
          const x = mapX(pts.indexOf(r)), y = mapY(Number(r.pbg));
          linesHtml += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${cfg.color2}" stroke="#fff" stroke-width="1.4"/><text x="${x.toFixed(1)}" y="${(y + 14).toFixed(1)}" text-anchor="middle" fill="${cfg.color2}" font-size="10.2" font-weight="700">餐${r.pbg}</text>`;
        });
      }
    } else {
      const key = metric === 'ua' ? 'ua' : 'weight';
      const p1 = pts.map((r, i) => `${mapX(i).toFixed(1)},${mapY(Number(r[key])).toFixed(1)}`).join(' ');
      linesHtml += `<polyline fill="none" stroke="${cfg.color1}" stroke-width="2.6" points="${p1}"/>`;
      pts.forEach((r, i) => {
        const x = mapX(i), y = mapY(Number(r[key]));
        linesHtml += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="${cfg.color1}" stroke="#fff" stroke-width="1.5"/>`;
        linesHtml += `<text x="${x.toFixed(1)}" y="${(y - 8).toFixed(1)}" text-anchor="middle" fill="${cfg.color1}" font-size="10.5" font-weight="800">${r[key]}</text>`;
      });
    }

    const ticks = [yMin, yMin + (yMax - yMin) * 0.33, yMin + (yMax - yMin) * 0.66, yMax];
    return `
      <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="med-svg" style="background:var(--surface-soft);border-radius:12px;border:1px solid var(--border);">
        <g font-family="system-ui, sans-serif">
          <text x="${padL}" y="18" fill="#1e293b" font-size="12.5" font-weight="800">${escHtml(cfg.title)}</text>
          ${ticks.map((tv) => {
            const y = mapY(tv);
            return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="10">${Math.round(tv)}</text>`;
          }).join('')}
          ${cfg.warn ? `<line x1="${padL}" y1="${mapY(cfg.warn).toFixed(1)}" x2="${W - padR}" y2="${mapY(cfg.warn).toFixed(1)}" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="6 4"/><text x="${W - padR}" y="${(mapY(cfg.warn) - 4).toFixed(1)}" text-anchor="end" fill="#dc2626" font-size="10" font-weight="700">警戒线 ${cfg.warn}</text>` : ''}
          ${cfg.warn2 ? `<line x1="${padL}" y1="${mapY(cfg.warn2).toFixed(1)}" x2="${W - padR}" y2="${mapY(cfg.warn2).toFixed(1)}" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="4 4"/>` : ''}
          ${linesHtml}
          ${pts.map((r, i) => `<text x="${mapX(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#64748b" font-size="10">${escHtml(String(r.date).slice(5))}</text>`).join('')}
        </g>
      </svg>
    `;
  }

  function renderFamilyHealthWidget(ctx) {
    const { DATA, state } = ctx;
    const fh = state.progress.familyHealth || { activeId: 'self', members: [] };
    const members = Array.isArray(fh.members) && fh.members.length ? fh.members : [];
    const active = members.find((m) => m.id === fh.activeId) || members[0];
    const metric = state.fhMetric || 'bp';
    const ds = DATA.drugSafety || {};
    const westClasses = ds.westDrugClasses || [];
    const todayStr = new Date().toISOString().slice(0, 10);

    const latestRec = active && active.records && active.records.length
      ? [...active.records].sort((a, b) => String(b.date).localeCompare(String(a.date)))[0]
      : null;

    let bmiText = '—';
    if (active && Number(active.height) > 100 && latestRec && Number(latestRec.weight) > 20) {
      const h = Number(active.height) / 100;
      const bmi = (Number(latestRec.weight) / (h * h)).toFixed(1);
      bmiText = `${bmi} (${bmi >= 28 ? '肥胖' : (bmi >= 24 ? '超重' : (bmi < 18.5 ? '偏瘦' : '正常'))})`;
    }

    return `
      <!-- 本地隐私【家庭慢病健康档案 × SVG折线图 × 一键联动用药冲突扫雷】 -->
      <section class="meridian-article-card" id="familyHealthSection">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;font-size:20px;color:#14532d;">👨‍👩‍👧 家庭健康档案与慢病趋势本（100% 纯本地隐私保存 · 永不上传云端）</h2>
            <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">记录全家人的血压/血糖/尿酸/体重与在服药物，自动绘出趋势曲线并可一键联动「用药冲突扫雷仪」与「出生年五运六气排盘」！</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${active ? `<button class="btn-classics" style="padding:7px 13px;font-size:12.8px;" data-fh-doctor-brief="${escHtml(active.id)}">📄 生成医生版复诊一页纸</button>` : ''}
            ${active ? `<button class="btn-meridian" style="padding:7px 13px;font-size:12.8px;" data-fh-scan-drugs="${escHtml(active.id)}">🛡️ 一键联动用药冲突扫雷</button>` : ''}
            ${active && active.birthYear ? `<button class="btn-outline" style="padding:7px 12px;font-size:12.8px;" data-fh-wuyun="${escHtml(active.birthYear)}">☯ 排 ${escHtml(active.birthYear)} 年先天五运六气</button>` : ''}
          </div>
        </div>

        <!-- 家庭成员切换与新增条 -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div class="chip-group">
            ${members.map((m) => `
              <button class="chip ${active && m.id === active.id ? 'active' : ''}" data-fh-select="${escHtml(m.id)}">
                👤 ${escHtml(m.name)}${m.birthYear ? ` (${m.birthYear})` : ''}
              </button>
            `).join('')}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <input id="fhNewMemberName" class="inline-input" style="width:130px;padding:6px 10px;" type="text" placeholder="新成员(如爸爸)" />
            <input id="fhNewMemberBirth" class="inline-input" style="width:96px;padding:6px 10px;" type="number" min="1920" max="2026" placeholder="出生年" />
            <button class="btn-outline" style="padding:6px 12px;font-size:12.5px;" data-fh-add-member="1">＋ 添加家人</button>
            ${active && members.length > 1 ? `<button class="btn-outline" style="padding:6px 10px;font-size:12px;color:#b91c1c;" data-fh-del-member="${escHtml(active.id)}">删此成员</button>` : ''}
          </div>
        </div>

        ${active ? `
          <!-- 当前成员概览与在服药物绑定 -->
          <div class="fh-profile-grid">
            <div class="info-card">
              <h4 style="color:#1e3a8a;margin-bottom:8px;">📋 ${escHtml(active.name)} · 基本健康档案</h4>
              <div class="calc-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));margin-bottom:8px;">
                <label class="calc-field"><span>出生年份</span><input class="calc-input" type="number" id="fhEditBirth" value="${escHtml(active.birthYear || '')}" placeholder="如1965" /></label>
                <label class="calc-field"><span>身高 (cm)</span><input class="calc-input" type="number" id="fhEditHeight" value="${escHtml(active.height || '')}" placeholder="如168" /></label>
                <label class="calc-field" style="grid-column:1 / -1;"><span>常服中药/中成药（逗号分隔，联动扫雷）</span><input class="calc-input" type="text" id="fhEditHerbs" value="${escHtml((active.herbs || []).join('、'))}" placeholder="如 丹参、甘草、附子、黄芪" /></label>
                <label class="calc-field" style="grid-column:1 / -1;"><span>慢病/过敏备注</span><input class="calc-input" type="text" id="fhEditTags" value="${escHtml(active.conditions || '')}" placeholder="如 高血压、痛风、青霉素过敏" /></label>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12.5px;color:var(--text-muted);">当前 BMI：<strong>${escHtml(bmiText)}</strong></span>
                <button class="btn-outline" style="padding:5px 12px;font-size:12.5px;" data-fh-save-profile="${escHtml(active.id)}">💾 保存成员档案</button>
              </div>
            </div>

            <div class="info-card">
              <h4 style="color:#991b1b;margin-bottom:6px;">💊 绑定在服西药大类（点选后支持一键冲突扫雷）</h4>
              <div class="safety-chip-pool">
                ${westClasses.length ? westClasses.map((w) => `
                  <button class="s-chip ${(active.westIds || []).includes(w.id) ? 'selected-west' : ''}" data-fh-toggle-west="${escHtml(w.id)}" title="${escHtml(w.examples)}">${escHtml(w.name)}</button>
                `).join('') : '<span style="font-size:12.5px;color:var(--text-muted);">西药分类清单载入中…</span>'}
              </div>
            </div>
          </div>

          <!-- 趋势折线图 -->
          <div style="margin:14px 0;">
            <div class="chip-group" style="margin-bottom:10px;">
              <button class="chip ${metric === 'bp' ? 'active' : ''}" data-fh-metric="bp">❤️ 血压曲线 (高压/低压)</button>
              <button class="chip ${metric === 'glucose' ? 'active' : ''}" data-fh-metric="glucose">🩸 血糖曲线 (空腹/餐后)</button>
              <button class="chip ${metric === 'ua' ? 'active' : ''}" data-fh-metric="ua">🧪 血尿酸曲线</button>
              <button class="chip ${metric === 'weight' ? 'active' : ''}" data-fh-metric="weight">⚖️ 体重曲线</button>
            </div>
            ${buildHealthTrendSvg(active.records || [], metric)}
          </div>

          <!-- 新增体征打卡表单 -->
          <div class="study-note-form" style="margin-top:12px;">
            <div style="font-weight:800;font-size:14.5px;color:#14532d;">➕ 新增一条每日体征记录（按需填任意几项即可）</div>
            <div class="calc-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(122px,1fr));">
              <label class="calc-field"><span>测量日期</span><input class="calc-input" type="date" id="fhRecDate" value="${todayStr}" /></label>
              <label class="calc-field"><span>收缩压 (高压)</span><input class="calc-input" type="number" id="fhRecSbp" placeholder="如 128" /></label>
              <label class="calc-field"><span>舒张压 (低压)</span><input class="calc-input" type="number" id="fhRecDbp" placeholder="如 82" /></label>
              <label class="calc-field"><span>心率 (次/分)</span><input class="calc-input" type="number" id="fhRecHr" placeholder="如 72" /></label>
              <label class="calc-field"><span>空腹血糖</span><input class="calc-input" type="number" step="0.1" id="fhRecFbg" placeholder="如 5.6" /></label>
              <label class="calc-field"><span>餐后2h血糖</span><input class="calc-input" type="number" step="0.1" id="fhRecPbg" placeholder="如 7.4" /></label>
              <label class="calc-field"><span>血尿酸</span><input class="calc-input" type="number" id="fhRecUa" placeholder="如 380" /></label>
              <label class="calc-field"><span>体重 (kg)</span><input class="calc-input" type="number" step="0.1" id="fhRecWeight" placeholder="如 66.5" /></label>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <input id="fhRecNote" class="inline-input" style="flex:1;min-width:200px;" type="text" placeholder="体征备注（如：晨起空腹静坐5分钟 / 昨夜失眠）" />
              <button class="btn-meridian" data-fh-add-rec="${escHtml(active.id)}">＋ 记录并刷新曲线</button>
            </div>
          </div>

          <!-- 最近打卡流水 -->
          ${(active.records && active.records.length) ? `
            <div class="table-scroll" style="margin-top:12px;">
              <table class="med-table">
                <thead><tr><th>日期</th><th>血压 / 心率</th><th>空腹 / 餐后血糖</th><th>血尿酸</th><th>体重</th><th>备注</th><th>操作</th></tr></thead>
                <tbody>
                  ${[...active.records].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 12).map((r) => `
                    <tr>
                      <td><strong>${escHtml(r.date)}</strong></td>
                      <td>${r.sbp ? `<strong style="${Number(r.sbp) >= 140 || Number(r.dbp) >= 90 ? 'color:#dc2626;' : 'color:#15803d;'}">${escHtml(r.sbp)}/${escHtml(r.dbp || '-')}</strong>` : '—'}${r.hr ? ` (${escHtml(r.hr)}次)` : ''}</td>
                      <td>${r.fbg || '—'} / ${r.pbg || '—'}</td>
                      <td>${r.ua ? `<span style="${Number(r.ua) >= 420 ? 'color:#dc2626;font-weight:700;' : ''}">${escHtml(r.ua)}</span>` : '—'}</td>
                      <td>${r.weight ? `${escHtml(r.weight)} kg` : '—'}</td>
                      <td>${escHtml(r.note || '')}</td>
                      <td><button class="btn-outline" style="padding:3px 8px;font-size:11.5px;color:#b91c1c;" data-fh-del-rec="${escHtml(r.id)}">删</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}
        ` : ''}
      </section>

      <!-- PWA 一键全站离线包缓存下载面板 -->
      <section class="meridian-article-card" id="offlinePackSection">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
          <div>
            <h2 style="margin:0;font-size:19.5px;color:#1e3a8a;">📥 一键全站离线包下载（82幅真人与医学瘦身彩图 ＋ 73卷 272 万字全库）</h2>
            <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">82 幅高清医学与写实真人经络/动作示范图谱已视觉无损瘦身 80%+（合计仅 7.94 MB），整站离线总计仅 ~19.5 MB；点一次存满本机后，坐飞机、高铁或无网山区 100% 秒开！</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-classics" data-download-offline="1" id="offlineStartBtn">📥 一键缓存全站离线包</button>
            <button class="btn-outline" data-clear-offline="1" style="font-size:12.5px;">🗑️ 重置缓存</button>
          </div>
        </div>
        <div class="offline-progress-wrap">
          <div class="progress-track" style="height:10px;"><div class="progress-fill" id="offlineBarFill" style="width:${Number(state.offlinePct || 0)}%;background:linear-gradient(90deg,#15803d,#0284c7);"></div></div>
          <div id="offlineStatusText" style="font-size:12.8px;color:var(--text-muted);margin-top:6px;">
            ${escHtml(state.offlineStatusMsg || '💡 点击右侧按钮即可将全站所有教材、古籍名录、交互工具与 49 幅图谱一次性预存到本机浏览器离线缓存中。')}
          </div>
        </div>
      </section>
    `;
  }

  // ===================== 六、家庭健康档案「医生版复诊摘要一页纸」生成器 =====================
  function buildDoctorBriefReport(member, DATA) {
    if (!member) return { html: '', plainText: '' };
    const ds = DATA.drugSafety || {};
    const westClasses = ds.westDrugClasses || [];
    const westObjs = (member.westIds || []).map((wid) => westClasses.find((w) => w.id === wid)).filter(Boolean);
    const herbs = Array.isArray(member.herbs) ? member.herbs : [];
    const recs = [...(member.records || [])].sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(-14);
    const nowYear = new Date().getFullYear();
    const ageStr = member.birthYear ? `${Math.max(0, nowYear - Number(member.birthYear))} 岁（${member.birthYear}年生）` : '未填写';
    const latestW = [...recs].reverse().find((r) => Number(r.weight) > 0);
    let bmiStr = '未计算';
    if (Number(member.height) > 100 && latestW) {
      const h = Number(member.height) / 100;
      const b = (Number(latestW.weight) / (h * h)).toFixed(1);
      bmiStr = `${b} kg/m²（身高 ${member.height}cm · 最新体重 ${latestW.weight}kg）`;
    } else if (member.height) {
      bmiStr = `身高 ${member.height}cm（暂无体重记录）`;
    }

    // 统计均值与极值
    const statOf = (key, fixed = 0) => {
      const vals = recs.map((r) => Number(r[key])).filter((v) => v > 0);
      if (!vals.length) return null;
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      return { n: vals.length, avg: avg.toFixed(fixed), min: Math.min(...vals), max: Math.max(...vals), latest: vals[vals.length - 1] };
    };
    const sbpSt = statOf('sbp', 0), dbpSt = statOf('dbp', 0), hrSt = statOf('hr', 0);
    const fbgSt = statOf('fbg', 1), pbgSt = statOf('pbg', 1), uaSt = statOf('ua', 0), wtSt = statOf('weight', 1);

    // 冲突初筛
    const conflicts = [];
    const matchH = (sel, list) => (list || []).some((t) => sel === t || sel.includes(t) || t.includes(sel));
    (ds.herbWestConflicts || []).forEach((rule) => {
      if (!(member.westIds || []).includes(rule.westId)) return;
      const hitH = herbs.filter((h) => matchH(h, rule.herbs));
      if (hitH.length) {
        const wObj = westClasses.find((w) => w.id === rule.westId);
        conflicts.push(`【高危联用】${wObj ? wObj.name : rule.westId} ＋ ${hitH.join('、')}：${rule.title}（${rule.recommendation}）`);
      }
    });

    const todayLabel = new Date().toLocaleDateString('zh-CN');
    const bpChartSvg = sbpSt ? buildHealthTrendSvg(recs, 'bp') : '';
    const gluChartSvg = (fbgSt || pbgSt) ? buildHealthTrendSvg(recs, 'glucose') : '';

    const html = `
      <div class="doctor-brief-sheet" id="doctorBriefPrintable">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #1e3a8a;padding-bottom:10px;margin-bottom:12px;gap:12px;flex-wrap:wrap;">
          <div>
            <h2 style="margin:0;font-size:20px;color:#1e3a8a;">三甲医院门诊复诊 · 居家慢病健康摘要单</h2>
            <div style="font-size:12px;color:#64748b;margin-top:3px;">整理自「岐黄 · 协和 医学全科图文典藏」纯本地家庭健康档案 ｜ 生成日期：${escHtml(todayLabel)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button class="btn-meridian" style="padding:6px 12px;font-size:12.5px;" data-copy-doctor-brief="1">📋 复制纯文本发微信</button>
            <button class="btn-classics" style="padding:6px 12px;font-size:12.5px;" onclick="window.print()">🖨️ 打印 / 存 A4 PDF</button>
          </div>
        </div>

        <table class="med-table" style="margin-bottom:12px;">
          <tbody>
            <tr>
              <td style="width:18%;"><strong>患者称呼</strong></td><td style="width:32%;">${escHtml(member.name)}</td>
              <td style="width:18%;"><strong>年龄 / 出生年</strong></td><td style="width:32%;">${escHtml(ageStr)}</td>
            </tr>
            <tr>
              <td><strong>体格 / BMI</strong></td><td>${escHtml(bmiStr)}</td>
              <td><strong>既往慢病 / 过敏史</strong></td><td>${escHtml(member.conditions || '未填写')}</td>
            </tr>
            <tr>
              <td><strong>长期在服西药大类</strong></td>
              <td colspan="3">${westObjs.length ? westObjs.map((w) => `<strong>${escHtml(w.name)}</strong>（${escHtml(w.examples)}）`).join('；') : '未勾选在服西药'}</td>
            </tr>
            <tr>
              <td><strong>常服中药 / 中成药</strong></td>
              <td colspan="3">${herbs.length ? escHtml(herbs.join('、')) : '未填写'}</td>
            </tr>
          </tbody>
        </table>

        ${conflicts.length ? `
          <div class="safety-alert-card lvl-danger" style="margin-bottom:12px;">
            <strong>🚨 请接诊医师/药师重点核查以下中西药联用风险：</strong>
            ${conflicts.map((c) => `<div style="margin-top:4px;">• ${fmtRich(escHtml(c))}</div>`).join('')}
          </div>
        ` : ''}

        <h3 style="margin:0 0 8px;font-size:15.5px;color:#14532d;">近 ${recs.length} 次居家体征监测统计摘要</h3>
        <div class="table-scroll" style="margin-bottom:12px;">
          <table class="med-table">
            <thead><tr><th>监测指标</th><th>有效次数</th><th>最新实测</th><th>期间均值</th><th>最低 – 最高区间</th><th>临床警戒参考</th></tr></thead>
            <tbody>
              <tr><td><strong>血压 (SBP/DBP)</strong></td><td>${sbpSt ? sbpSt.n : 0} 次</td><td>${sbpSt ? `${sbpSt.latest}/${dbpSt ? dbpSt.latest : '-'} mmHg` : '—'}</td><td>${sbpSt ? `${sbpSt.avg}/${dbpSt ? dbpSt.avg : '-'} mmHg` : '—'}</td><td>${sbpSt ? `${sbpSt.min}–${sbpSt.max} / ${dbpSt ? `${dbpSt.min}–${dbpSt.max}` : '-'}` : '—'}</td><td>家庭自测达标常 &lt;135/85</td></tr>
              <tr><td><strong>静息心率</strong></td><td>${hrSt ? hrSt.n : 0} 次</td><td>${hrSt ? `${hrSt.latest} 次/分` : '—'}</td><td>${hrSt ? `${hrSt.avg} 次/分` : '—'}</td><td>${hrSt ? `${hrSt.min}–${hrSt.max}` : '—'}</td><td>正常成人 60–100 次/分</td></tr>
              <tr><td><strong>空腹 / 餐后2h血糖</strong></td><td>${(fbgSt?.n || 0) + (pbgSt?.n || 0)} 条</td><td>${fbgSt ? `空${fbgSt.latest}` : '—'} / ${pbgSt ? `餐${pbgSt.latest}` : '—'}</td><td>${fbgSt ? `空${fbgSt.avg}` : '—'} / ${pbgSt ? `餐${pbgSt.avg}` : '—'}</td><td>${fbgSt ? `空${fbgSt.min}–${fbgSt.max}` : '—'}；${pbgSt ? `餐${pbgSt.min}–${pbgSt.max}` : '—'}</td><td>一般控糖空腹 &lt;7.0、餐后 &lt;10.0</td></tr>
              <tr><td><strong>血尿酸 (UA)</strong></td><td>${uaSt ? uaSt.n : 0} 次</td><td>${uaSt ? `${uaSt.latest} μmol/L` : '—'}</td><td>${uaSt ? `${uaSt.avg} μmol/L` : '—'}</td><td>${uaSt ? `${uaSt.min}–${uaSt.max}` : '—'}</td><td>高尿酸红线 &gt;420（痛风达标 &lt;360）</td></tr>
              <tr><td><strong>体重变化</strong></td><td>${wtSt ? wtSt.n : 0} 次</td><td>${wtSt ? `${wtSt.latest} kg` : '—'}</td><td>${wtSt ? `${wtSt.avg} kg` : '—'}</td><td>${wtSt ? `${wtSt.min}–${wtSt.max} kg` : '—'}</td><td>关注短期骤增/骤减</td></tr>
            </tbody>
          </table>
        </div>

        ${(bpChartSvg || gluChartSvg) ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:12px;margin-bottom:12px;">
            ${bpChartSvg ? `<div>${bpChartSvg}</div>` : ''}
            ${gluChartSvg ? `<div>${gluChartSvg}</div>` : ''}
          </div>
        ` : ''}

        ${recs.length ? `
          <h3 style="margin:0 0 6px;font-size:14.5px;color:#334155;">最近明细流水（供医师核对波动诱因）</h3>
          <div class="table-scroll">
            <table class="med-table">
              <thead><tr><th>日期</th><th>血压/心率</th><th>空腹/餐后血糖</th><th>血尿酸</th><th>体重</th><th>自我备注</th></tr></thead>
              <tbody>
                ${[...recs].reverse().slice(0, 8).map((r) => `
                  <tr>
                    <td>${escHtml(r.date)}</td>
                    <td>${r.sbp ? `${escHtml(r.sbp)}/${escHtml(r.dbp || '-')}` : '—'}${r.hr ? ` (${escHtml(r.hr)})` : ''}</td>
                    <td>${r.fbg || '—'} / ${r.pbg || '—'}</td>
                    <td>${r.ua || '—'}</td>
                    <td>${r.weight ? `${escHtml(r.weight)}kg` : '—'}</td>
                    <td>${escHtml(r.note || '')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>
    `;

    const plainLines = [
      `【三甲门诊复诊 · 居家慢病健康摘要单】（${todayLabel}）`,
      `• 患者：${member.name}｜年龄：${ageStr}｜体格：${bmiStr}`,
      `• 既往慢病/过敏史：${member.conditions || '未填写'}`,
      `• 在服西药大类：${westObjs.length ? westObjs.map((w) => w.name).join('、') : '无'}`,
      `• 常服中药/中成药：${herbs.length ? herbs.join('、') : '无'}`,
      sbpSt ? `• 血压（近${sbpSt.n}次）：最新 ${sbpSt.latest}/${dbpSt?.latest || '-'}，均值 ${sbpSt.avg}/${dbpSt?.avg || '-'}，区间 ${sbpSt.min}-${sbpSt.max}/${dbpSt?.min || '-'}-${dbpSt?.max || '-'} mmHg` : null,
      fbgSt || pbgSt ? `• 血糖：空腹均值 ${fbgSt?.avg || '—'}（最新 ${fbgSt?.latest || '—'}），餐后2h均值 ${pbgSt?.avg || '—'}（最新 ${pbgSt?.latest || '—'}）mmol/L` : null,
      uaSt ? `• 血尿酸（近${uaSt.n}次）：最新 ${uaSt.latest}，均值 ${uaSt.avg} μmol/L` : null,
      conflicts.length ? `• ⚠️ 自动初筛中西药联用风险：\n  - ${conflicts.map((c) => c.replace(/\*\*/g, '')).join('\n  - ')}` : null
    ].filter(Boolean);

    return { html, plainText: plainLines.join('\n') };
  }

  window.EXTENSIONS_ENGINE = {
    renderImagingPreventTool,
    renderDualTrackTool,
    renderDiseaseDietTool,
    renderAncientClassicsTab,
    renderFamilyHealthWidget,
    buildDoctorBriefReport
  };
})();
