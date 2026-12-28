// 岐黄 · 协和 医学全科图文典藏 — 🏃 全身肌肉图解 × 运动康复处方 × 神经系统调控交互总馆引擎
(function () {
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtRich(str) {
    if (Array.isArray(str)) return str.map((s) => fmtRich(s)).join('<br/>');
    return String(str || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function fmtInline(val, sep = ' ｜ ') {
    if (Array.isArray(val)) return val.map((s) => fmtRich(s)).join(sep);
    return fmtRich(val);
  }

  function fmtStepsHtml(val) {
    if (Array.isArray(val)) {
      return `<ol class="cw-move-steps" style="margin:4px 0 0;">${val.map((s) => `<li>${fmtRich(s)}</li>`).join('')}</ol>`;
    }
    return fmtRich(val);
  }

  function trimText(str, maxLen) {
    const s = String(str || '').replace(/\*\*/g, '').trim();
    return s.length > maxLen ? s.slice(0, maxLen - 1) + '…' : s;
  }

  // ===================== 一、肌肉人形精准高亮定位 SVG 图解（调用 60 肌专属骨骼人形引擎） =====================
  function buildMuscleSvg(m) {
    if (window.MUSCLE_BODYMAP && window.MUSCLE_BODYMAP.renderBodyMapSvg) {
      return window.MUSCLE_BODYMAP.renderBodyMapSvg(m);
    }
    return '';
  }

  // ===================== 二、汇总数据帮助函数 =====================
  function getAllRegions() {
    const a = (window.REHAB_MUSCLES_A && window.REHAB_MUSCLES_A.regions) || [];
    const b = (window.REHAB_MUSCLES_B && window.REHAB_MUSCLES_B.regions) || [];
    return [...a, ...b];
  }

  function getAllMuscles() {
    const a = (window.REHAB_MUSCLES_A && window.REHAB_MUSCLES_A.muscles) || [];
    const b = (window.REHAB_MUSCLES_B && window.REHAB_MUSCLES_B.muscles) || [];
    return [...a, ...b];
  }

  // ===================== 三、主视图渲染入口（5 大清爽子页签） =====================
  function renderRehabView(ctx) {
    const { state } = ctx;
    const regions = getAllRegions();
    const muscles = getAllMuscles();
    const neuro = window.REHAB_NEURO_DATA || null;

    if (!regions.length || !muscles.length || !neuro) {
      return `<div class="info-card">🏃 运动肌肉康复与神经调控数据库正在按需载入，请稍候…</div>`;
    }

    const tab = state.rehabTab || 'muscles';
    let bodyHtml = '';

    // ---------- 子页签 1：全身 60 块核心肌肉图解（区域解剖彩图 × 右侧速选墙 × 一肌一专属中文 SVG 图解） ----------
    if (tab === 'muscles') {
      const regId = state.rehabMuscleRegion || 'all';
      const kw = (state.rehabMuscleKw || '').trim().toLowerCase();
      const focusId = state.rehabFocusMuscleId || '';
      const activeRegion = regions.find((r) => r.id === regId) || regions[0];

      const regionMuscles = muscles.filter((m) => m.region === activeRegion.id);
      let filtered = kw
        ? muscles.filter((m) => [
            m.name, m.enName, m.shortTag, m.origin, m.insertion, m.nerve,
            m.fasciaChain, m.roleType, m.biomechanics, m.triggerPoint,
            m.releaseStretch, m.strengthen
          ].join(' ').toLowerCase().includes(kw))
        : (regId === 'all' ? muscles : regionMuscles);

      if (focusId && !kw) {
        const hit = filtered.find((m) => m.id === focusId);
        if (hit) filtered = [hit, ...filtered.filter((m) => m.id !== focusId)];
      }

      const mPageSize = 6;
      const mShowAll = !!(state.showAll && state.showAll.rehabMuscles);
      const mTotalPages = Math.max(1, Math.ceil(filtered.length / mPageSize));
      const mPage = Math.min(mTotalPages, Math.max(1, (state.pages && state.pages.rehabMuscles) || 1));
      const shownMuscles = mShowAll ? filtered : filtered.slice((mPage - 1) * mPageSize, mPage * mPageSize);

      bodyHtml = `
        <!-- 紧凑科普直通条：206骨骼 × 639全身肌说明 + 一键进拖拽模拟 -->
        <div class="rehab-anatomy-note">
          <div>
            <strong>🦴 全身共有 206 块骨骼 ＋ 约 639 块骨骼肌（Netter 高清写实解剖 × 水平中文引线标注）</strong>
            <span>下方精选决定 95% 体态与临床痛症的 <strong>60 组核心功能肌</strong>，支持全身正背面图鉴与 6 大部位局部高清解剖引线点选；点击「拖动模拟」可实时看动作牵动哪些肌肉！</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0;">
            <button class="btn-primary btn-west" style="padding:7px 13px;font-size:12.6px;" data-rehab-tab="sim">🕹️ 拖动模拟肌肉牵动 →</button>
            <button class="btn-outline" style="padding:7px 12px;font-size:12.6px;" data-rehab-sim-skel="1">🦴 206骨骼 & 力线图谱</button>
          </div>
        </div>

        <!-- 6 大身体区域选择器 + 全身正背面肌肉双全图 -->
        <div class="rehab-region-bar">
          <button class="rehab-region-pill ${regId === 'all' && !kw ? 'active' : ''}" data-rehab-mreg="all">
            <strong>🧍 全身正背总图</strong>
            <span>全部 ${muscles.length} 肌</span>
          </button>
          ${regions.map((r) => `
            <button class="rehab-region-pill ${regId === r.id && !kw ? 'active' : ''}" data-rehab-mreg="${escHtml(r.id)}">
              <strong>${escHtml(r.shortName)}</strong>
              <span>${escHtml(r.countLabel)}</span>
            </button>
          `).join('')}
        </div>

        <div class="filter-toolbar" style="margin-bottom:14px;">
          <div style="font-size:13.2px;color:var(--text-muted);">
            ${kw
              ? `跨全身 60 块肌肉匹配 <strong>${filtered.length}</strong> 块（关键词：“${escHtml(state.rehabMuscleKw)}”）`
              : (regId === 'all'
                ? `当前浏览 <strong>全身正背面写实肌肉 × 骨骼双全图</strong>（点击图上任意中文引线标签直达该肌详情，下方展示全部 <strong>${muscles.length}</strong> 块核心骨骼肌）`
                : `<strong>${escHtml(activeRegion.name)}</strong>：${escHtml(activeRegion.summary)}`)}
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <input id="rehabMuscleSearchInput" class="inline-input" style="min-width:250px;" type="text" value="${escHtml(state.rehabMuscleKw || '')}" placeholder="搜肌肉/痛点/神经：如 梨状肌、肩袖、坐骨、手麻、足弓..." />
            ${kw ? `<button class="btn-outline" data-rehab-clear-mkw="1">✕ 清空</button>` : ''}
          </div>
        </div>

        <!-- 全身总览顶区：默认呈现 1:1 深黑 18 肌群局部染色速览海报墙，可一键切换「全身正背写实双全图（20条中文引线）」 -->
        ${!kw && regId === 'all' && window.MUSCLE_BODYMAP ? `
          ${(state.rehabAllStyle || 'poster') === 'poster' && window.MUSCLE_BODYMAP.renderSelectivePosterWall ? `
            <div class="subblock-nav-bar" style="margin-bottom:12px;">
              <button class="chip active" data-rehab-allstyle="poster">🖤 18 肌群局部染色分解海报墙（灰雕 × 高饱和分色）</button>
              <button class="chip" data-rehab-allstyle="atlas">🧍 全身正背写实双全图（20 条水平中文引线）</button>
            </div>
            ${window.MUSCLE_BODYMAP.renderSelectivePosterWall(focusId)}
          ` : `
            <div class="subblock-nav-bar" style="margin-bottom:12px;">
              <button class="chip" data-rehab-allstyle="poster">🖤 18 肌群局部染色分解海报墙（灰雕 × 高饱和分色）</button>
              <button class="chip active" data-rehab-allstyle="atlas">🧍 全身正背写实双全图（20 条水平中文引线）</button>
            </div>
            <section class="meridian-overview-card" style="margin-bottom:18px;">
              <div class="meridian-overview-head">
                <div>
                  <h2 style="color:var(--accent);">🧍 全身正面 · 背面写实肌肉与骨骼双全图（点击中文标签直达详解）</h2>
                  <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">左侧呈现浅层骨骼肌群，右侧对照 206 块骨骼与深层架构；点击两侧任意中文引线标签即刻定位到对应肌肉卡片！</div>
                </div>
                <button class="btn-outline" style="padding:5px 12px;font-size:12.2px;" data-rehab-atlas-zoom="fullbody">🔍 全屏放大总图</button>
              </div>
              <div class="netter-atlas-frame" style="margin-top:10px;">
                ${window.MUSCLE_BODYMAP.renderFullBodyInteractiveAtlas(focusId)}
              </div>
            </section>
          `}
        ` : ''}

        <!-- 顶部双屏互动区：左本区 Netter 高清写实解剖图（配图 1 同款水平中文引线可点选！）× 右本区核心肌群速点墙 -->
        ${!kw && regId !== 'all' ? `
          <section class="meridian-overview-card" style="margin-bottom:18px;">
            <div class="meridian-overview-head">
              <div>
                <h2 style="color:var(--accent);">${escHtml(activeRegion.name)}（共 ${regionMuscles.length} 块核心肌）</h2>
                <div style="font-size:13.2px;color:var(--text-muted);margin-top:4px;">${escHtml(activeRegion.imageCaption)}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <button class="btn-outline" style="padding:5px 11px;font-size:12px;" data-rehab-mreg="all">🧍 看全身正背双全图</button>
                <button class="btn-outline" style="padding:5px 11px;font-size:12px;" data-rehab-atlas-zoom="${escHtml(activeRegion.id)}">🔍 放大引线大图</button>
              </div>
            </div>

            <div class="meridian-dual-visual netter-region-dual">
              <div class="netter-atlas-frame">
                ${window.MUSCLE_BODYMAP && window.MUSCLE_BODYMAP.renderRegionAnnotatedAtlas
                  ? window.MUSCLE_BODYMAP.renderRegionAnnotatedAtlas(activeRegion.id, regionMuscles, focusId)
                  : `<img src="${escHtml(activeRegion.image)}" alt="${escHtml(activeRegion.imageTitle)}" loading="lazy" />`}
                <div class="meridian-svg-hint">
                  <span>🎨 Netter 级写实解剖彩绘 ＋ 水平中文精准引线（直接点图上肌名定位）</span>
                  <span style="cursor:pointer;" data-rehab-atlas-zoom="${escHtml(activeRegion.id)}">🔍 全屏放大</span>
                </div>
              </div>

              <div class="meridian-keypts-panel">
                <div class="meridian-keypts-head">
                  <div>
                    <strong>⚡ 本区 ${regionMuscles.length} 块核心肌肉速选定位墙</strong>
                    <span>点图上引线或点下方肌名，立刻置顶展开局部高清解剖特写与康复方案</span>
                  </div>
                </div>
                <div class="rehab-muscle-wall">
                  ${regionMuscles.map((m, idx) => {
                    const isFocused = focusId === m.id;
                    const isTight = /易紧张|短缩|作恶者/.test(m.roleType || '');
                    return `
                      <button class="rehab-mwall-btn ${isFocused ? 'active' : ''}" data-rehab-focus="${escHtml(m.id)}">
                        <div class="rmw-top">
                          <span class="rmw-idx">${String(idx + 1).padStart(2, '0')}</span>
                          <strong class="rmw-name">${escHtml(m.name)}</strong>
                          <span class="rmw-dot ${isTight ? 'is-tight' : 'is-weak'}" title="${escHtml(m.roleType)}"></span>
                        </div>
                        <div class="rmw-meta">${escHtml(trimText(m.shortTag, 16))}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </section>
        ` : ''}

        <div class="rehab-muscle-cards">
          ${shownMuscles.length ? shownMuscles.map((m, mi) => {
            const pThemes = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];
            const isFocused = focusId === m.id;
            const sM = (str) => escHtml(trimText(String(str || '').split(/[。！？；]/)[0], 38));
            return `
              <article class="p-card p-theme-${pThemes[mi % pThemes.length]} ${isFocused ? 'is-focused' : ''}" id="muscle-card-${escHtml(m.id)}">
                <div class="p-card-head">
                  <div class="p-card-title-row">
                    <span class="p-card-icon">💪</span>
                    <strong>${escHtml(m.name)}（${escHtml(m.enName)}）</strong>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="p-card-badge">${escHtml(trimText(m.shortTag, 14))}</span>
                    <button class="btn-outline" style="padding:2px 8px;font-size:11.5px;background:#fff;" data-rehab-svg-zoom="${escHtml(m.id)}">🔍 放大定位</button>
                  </div>
                </div>
                <div class="p-card-body">
                  <div class="rmc-body-layout">
                    <div class="rmc-human-col">
                      <div class="rmc-human-card" data-rehab-svg-zoom="${escHtml(m.id)}" title="点击放大定位图">
                        ${buildMuscleSvg(m)}
                      </div>
                    </div>
                    <div class="rmc-detail-col">
                      <ul class="p-bullets">
                        <li><strong>角色/神经：</strong>${fmtRich(m.roleType)} ｜ ${sM(m.nerve)}</li>
                        <li><strong>起止功能：</strong>${sM(m.biomechanics)}</li>
                        <li><strong>激痛牵涉：</strong>${sM(m.triggerPoint)}</li>
                        <li><strong>松解/强化：</strong>${sM(m.releaseStretch)}；${sM(m.strengthen)}</li>
                      </ul>
                      <details class="p-raw-drawer">
                        <summary>展开起止点、自测、拉伸强化与安全红线 ▾</summary>
                        <div class="p-raw-body">
                          <div><strong>🦴 起点：</strong>${fmtRich(m.origin)}</div>
                          <div style="margin-top:4px;"><strong>🦴 止点：</strong>${fmtRich(m.insertion)}</div>
                          <div style="margin-top:4px;"><strong>⚙️ 功能：</strong>${fmtRich(m.biomechanics)}</div>
                          <div style="margin-top:4px;"><strong>🔥 激痛牵涉：</strong>${fmtRich(m.triggerPoint)}</div>
                          <div style="margin-top:4px;"><strong>🧪 30秒自测：</strong>${fmtRich(m.selfTest)}</div>
                          <div style="margin-top:4px;"><strong>🔵 拉伸松解：</strong>${fmtRich(m.releaseStretch)}</div>
                          <div style="margin-top:4px;"><strong>🟢 激活强化：</strong>${fmtRich(m.strengthen)}</div>
                          <div style="margin-top:4px;color:#991b1b;"><strong>🚨 安全红线：</strong>${fmtRich(m.redFlag)}</div>
                        </div>
                      </details>
                    </div>
                  </div>
                </div>
              </article>
            `;
          }).join('') : '<div class="info-card">未找到匹配的肌肉，请更换关键词（如“斜方肌”“肩袖”“腰方肌”“梨状肌”“足底”）。</div>'}
        </div>

        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(filtered.length, mPage, mPageSize, 'rehabMuscles', mShowAll) : ''}
      `;
    }

    // ---------- 子页签 1.5：🕹️ 可拖动动作 × 肌肉牵动实时模拟 & 206骨骼三维力线 ----------
    else if (tab === 'sim') {
      bodyHtml = window.BIOMECH_SIM ? window.BIOMECH_SIM.renderSimulatorTab(ctx) : '<div class="info-card">生物力学模拟器加载中…</div>';
    }

    // ---------- 子页签 2：全身运动康复动作处方库（36 动作 × 3 幅高清真人四联示范图） ----------
    else if (tab === 'exercises') {
      const exReg = state.rehabExRegion || 'all';
      const exCat = state.rehabExCat || 'all';
      const exKw = (state.rehabExKw || '').trim().toLowerCase();
      const allEx = neuro.exercises || [];

      const filteredEx = allEx.filter((ex) => {
        if (exReg !== 'all' && ex.region !== exReg) return false;
        if (exCat !== 'all' && ex.category !== exCat) return false;
        if (!exKw) return true;
        return [ex.name, ex.regionLabel, ex.categoryLabel, ex.targets, ex.indications, ...(ex.steps || []), ex.compensation].join(' ').toLowerCase().includes(exKw);
      });

      const exPageSize = 12;
      const exShowAll = !!(state.showAll && state.showAll.rehabEx);
      const exTotalPages = Math.max(1, Math.ceil(filteredEx.length / exPageSize));
      const exPage = Math.min(exTotalPages, Math.max(1, (state.pages && state.pages.rehabEx) || 1));
      const shownEx = exShowAll ? filteredEx : filteredEx.slice((exPage - 1) * exPageSize, exPage * exPageSize);

      const catDefs = [
        { id: 'all', label: '全部目的' },
        { id: 'stretch', label: '🔵 松解拉伸' },
        { id: 'activate', label: '⚡ 核心激活' },
        { id: 'strength', label: '🟢 力量强化' },
        { id: 'neuro', label: '🧠 神经松动与平衡' }
      ];

      bodyHtml = `
        <!-- 顶部 3 幅高清真人四联康复动作实拍示范画廊 -->
        <section class="meridian-article-card" style="margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <div>
              <h2 style="margin:0;font-size:19.5px;color:var(--accent);">🧍 全身核心康复动作真人四联示范图谱（点击任意大图全屏跟练）</h2>
              <div style="font-size:12.8px;color:var(--text-muted);margin-top:3px;">涵盖上交叉肩颈、McGill 护腰核心与 DNS 呼吸、下肢髋膝踝足弓稳定 12 个黄金动作真人示范</div>
            </div>
            <span class="badge">NPRS 疼痛监控：绿灯 0–3 分 · 红灯 ≥6 分立停</span>
          </div>
          <div class="rehab-real-trio">
            ${(neuro.actionHeroGallery || []).map((g) => `
              <div class="meridian-real-photo-card" data-lightbox-img="${escHtml(g.src)}" data-lightbox-title="${escHtml(g.title)}" data-lightbox-caption="${escHtml(g.caption)}">
                <img src="${escHtml(g.src)}" alt="${escHtml(g.title)}" loading="lazy" />
                <div class="meridian-svg-hint"><span>🧍 ${escHtml(g.title)}</span><span>🔍 放大</span></div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 双维筛选栏 -->
        <div class="filter-toolbar" style="flex-direction:column;align-items:stretch;gap:10px;margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="chip-group">
              <button class="chip ${exReg === 'all' ? 'active' : ''}" data-rehab-exreg="all">全部部位 (${allEx.length})</button>
              ${regions.map((r) => `<button class="chip ${exReg === r.id ? 'active' : ''}" data-rehab-exreg="${escHtml(r.id)}">${escHtml(r.shortName)}</button>`).join('')}
            </div>
            <input id="rehabExSearchInput" class="inline-input" style="min-width:240px;" type="text" value="${escHtml(state.rehabExKw || '')}" placeholder="搜动作/症状：如 死虫、收下巴、腰突、网球肘、扁平足..." />
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="chip-group">
              ${catDefs.map((c) => `<button class="chip ${exCat === c.id ? 'active' : ''}" data-rehab-excat="${c.id}">${c.label}</button>`).join('')}
            </div>
            <span style="font-size:12.8px;color:var(--text-muted);">命中 <strong>${filteredEx.length}</strong> 个康复动作（本页 <strong>${shownEx.length}</strong> 个）</span>
          </div>
        </div>

        <div class="rehab-ex-cards-list">
          ${shownEx.length ? shownEx.map((ex, idx) => `
            <article class="rehab-ex-visual-card">
              <div class="rev-route-col">
                <div class="rev-route-box" data-ex-route-zoom="${escHtml(ex.id)}" title="点击放大查看本动作肌肉发力路线图">
                  ${window.MUSCLE_BODYMAP && window.MUSCLE_BODYMAP.renderExerciseRouteSvg ? window.MUSCLE_BODYMAP.renderExerciseRouteSvg(ex) : ''}
                </div>
              </div>
              <div class="rev-main-col">
                <div class="rev-head">
                  <h3>${(exPage - 1) * exPageSize + idx + 1}. ${escHtml(ex.name)}</h3>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
                    <span class="badge">${escHtml(ex.regionLabel)}</span>
                    <span class="acu-special-tag">${escHtml(ex.categoryLabel)}</span>
                  </div>
                </div>
                <div class="rev-quick-strip">
                  <span class="rev-qpill">🎯 <strong>靶肌：</strong>${fmtRich(ex.targets)}</span>
                  <span class="rev-qpill">⏱ <strong>剂量：</strong>${fmtRich(ex.dosage)}</span>
                </div>
                <div class="rev-steps-compact">
                  ${(ex.steps || []).map((st, si) => `
                    <div class="rev-step-row">
                      <span class="rev-step-num">${si + 1}</span>
                      <span>${fmtRich(st)}</span>
                    </div>
                  `).join('')}
                </div>
                <details class="rev-more-drawer">
                  <summary>📋 展开详注：适用痛症 · 降阶进阶 · 代偿与红绿灯 ▾</summary>
                  <div class="rev-more-body">
                    <div><strong>🩺 适用痛症：</strong>${fmtRich(ex.indications)}</div>
                    <div><strong>🪜 降阶与进阶：</strong>${fmtRich(ex.progression)}</div>
                    <div style="color:#b91c1c;"><strong>⚠ 错误代偿 & 红绿灯：</strong>${fmtRich(ex.compensation)} ｜ ${fmtRich(ex.painRule)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('') : '<div class="info-card">未找到匹配的康复动作，请放宽筛选条件。</div>'}
        </div>

        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(filteredEx.length, exPage, exPageSize, 'rehabEx', exShowAll) : ''}
      `;
    }

    // ---------- 子页签 3：神经系统图解 × 皮节肌节一秒反查 × 六大周围神经滑行松动术 ----------
    else if (tab === 'neuro') {
      const nSub = state.rehabNeuroSub || 'roots';
      const nv = neuro.neuroVisuals || {};
      const roots = neuro.spinalRoots || [];
      const activeRoot = roots.find((r) => r.root === state.rehabActiveRoot) || roots[0];
      const NSV = window.NEURO_SCHOOL_VISUALS || null;

      bodyHtml = `
        <!-- 顶部双幅带水平中文引线的 Netter 神经全景标注大图 ＋ 四联真人滑行示范入口 -->
        <div class="netter-skel-two" style="margin-bottom:18px;">
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar">
              <strong>🧠 中枢神经传导通路 × 31 对脊神经皮节中文引线图</strong>
              <span style="cursor:pointer;color:var(--accent);font-weight:700;" data-nsv-zoom="plate:cns">🔍 放大全图</span>
            </div>
            ${NSV ? NSV.renderNeuroCnsAtlas() : `<img src="${escHtml(nv.cnsImg)}" alt="${escHtml(nv.cnsTitle)}" loading="lazy" />`}
          </div>
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar">
              <strong>⚡ 全身周围神经走形 × 六大卡压隘口中文引线图</strong>
              <span style="cursor:pointer;color:var(--accent);font-weight:700;" data-nsv-zoom="plate:pns">🔍 放大全图</span>
            </div>
            ${NSV ? NSV.renderNeuroPnsAtlas() : `<img src="${escHtml(nv.pnsImg)}" alt="${escHtml(nv.pnsTitle)}" loading="lazy" />`}
          </div>
        </div>

        <div class="subblock-nav-bar">
          <button class="chip ${nSub === 'roots' ? 'active' : ''}" data-rehab-nsub="roots">⚡ 手麻/腿麻「脊神经皮节×肌节」一秒定位反查</button>
          <button class="chip ${nSub === 'flossing' ? 'active' : ''}" data-rehab-nsub="flossing">🪢 六大周围神经卡压 & 神经松动术 (Slider/Tensioner)</button>
          <button class="chip ${nSub === 'cranial' ? 'active' : ''}" data-rehab-nsub="cranial">🧭 12 对脑神经功能与床旁查体全表</button>
        </div>

        ${nSub === 'roots' ? `
          <section class="meridian-article-card">
            <h2 style="margin:0 0 6px;font-size:19.5px;color:var(--accent);">⚡ 手指麻 / 脚背勾不起 / 腿后窜痛？点选症状一秒反查对应脊神经根（C5–S4）</h2>
            <p style="margin:0 0 14px;font-size:13.2px;color:var(--text-muted);">结合《3分钟骨骼肌肉和周围神经检查》与《体节·皮节·肌节》，点击下方任意麻木或无力表现，左侧立即高亮呈现体表麻木皮节特写，右侧锁定关键肌群、腱反射与双卡鉴别：</p>

            <div class="rehab-root-pills">
              ${roots.map((r) => `
                <button class="rehab-root-btn ${activeRoot && activeRoot.root === r.root ? 'active' : ''} ${r.root.includes('S2') ? 'is-emergency' : ''}" data-rehab-root="${escHtml(r.root)}">
                  <span class="rrb-code">${escHtml(r.root)}</span>
                  <span class="rrb-sym">${escHtml(r.symptomTag)}</span>
                </button>
              `).join('')}
            </div>

            ${activeRoot ? `
              <div class="rehab-root-detail">
                <div class="rrd-head">
                  <span class="sec-num-badge">${escHtml(activeRoot.root)} 神经根精准定位</span>
                  <h3>核心主诉：${escHtml(activeRoot.symptomTag)}</h3>
                </div>
                <div class="nsv-root-layout">
                  <div class="nsv-root-fig">
                    ${NSV ? NSV.renderSpinalRootZoom(activeRoot) : ''}
                  </div>
                  <div style="min-width:0;display:grid;gap:12px;">
                    <article class="p-card p-theme-blue">
                      <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">🗺️</span><strong>皮节 · 肌节 · 反射定位</strong></div></div>
                      <div class="p-card-body">
                        <ul class="p-bullets">
                          <li><strong>感觉皮节：</strong>${escHtml(trimText(activeRoot.dermatome, 44))}</li>
                          <li><strong>关键肌节：</strong>${escHtml(trimText(activeRoot.myotome, 44))}</li>
                          <li><strong>反射查体：</strong>${escHtml(trimText(activeRoot.reflex, 24))} ｜ ${escHtml(trimText(activeRoot.specialTest, 28))}</li>
                        </ul>
                        <details class="p-raw-drawer">
                          <summary>展开完整皮节、肌节、反射与诱发查体 ▾</summary>
                          <div class="p-raw-body">
                            <div><strong>🗺️ 体表感觉皮节：</strong>${fmtRich(activeRoot.dermatome)}</div>
                            <div style="margin-top:5px;"><strong>💪 支配关键肌节：</strong>${fmtRich(activeRoot.myotome)}</div>
                            <div style="margin-top:5px;"><strong>🔨 深腱反射：</strong>${fmtRich(activeRoot.reflex)}</div>
                            <div style="margin-top:5px;"><strong>🧪 诱发测试：</strong>${fmtRich(activeRoot.specialTest)}</div>
                          </div>
                        </details>
                      </div>
                    </article>
                    <article class="p-card p-theme-rose">
                      <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">🔍</span><strong>双卡鉴别 & 急诊红旗</strong></div></div>
                      <div class="p-card-body">
                        <ul class="p-bullets">
                          <li><strong>双卡鉴别：</strong>${escHtml(trimText(activeRoot.differential, 44))}</li>
                          <li><strong>转诊红旗：</strong>${escHtml(trimText(activeRoot.redFlag, 44))}</li>
                        </ul>
                        <details class="p-raw-drawer">
                          <summary>展开完整周围神经鉴别与骨科急诊红旗 ▾</summary>
                          <div class="p-raw-body">
                            <div><strong>🔍 双卡鉴别：</strong>${fmtRich(activeRoot.differential)}</div>
                            <div style="margin-top:5px;color:#991b1b;"><strong>🚨 急诊与骨科转诊红旗：</strong>${fmtRich(activeRoot.redFlag)}</div>
                          </div>
                        </details>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            ` : ''}
          </section>
        ` : ''}

        ${nSub === 'flossing' ? `
          <div class="safety-alert-card lvl-warn" style="margin-bottom:14px;">
            <strong>💡 神经动力学铁律（滑动 Slider vs 张力 Tensioner）：</strong>急性发炎高敏感期务必首选 <strong>「滑动术 Slider（一端轻拉、另一端同步卸载）」</strong>，神经位移大而内部张力最小；仅在慢性稳定低敏感期酌情进阶 <strong>「张力术 Tensioner（两端同拉）」</strong>。操作时诱发微牵拉感应在卸荷数秒内立刻消退，绝不追求越痛越狠！
          </div>
          <div class="p-grid-2">
            ${(neuro.peripheralNerves || []).map((pn, pni) => {
              const pThemes = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];
              const sC = (str) => {
                const c = String(str || '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
                const f = c.split(/[。！？；]/)[0] || c;
                return escHtml(f.length > 40 ? f.slice(0, 39) + '…' : f);
              };
              return `
                <article class="p-card p-theme-${pThemes[pni % pThemes.length]}">
                  <div class="p-card-head">
                    <div class="p-card-title-row"><span class="p-card-icon">⚡</span><strong>${escHtml(pn.name)}</strong></div>
                    <span class="p-card-badge">${escHtml(pn.roots)}</span>
                  </div>
                  <div class="p-card-body">
                    ${NSV ? NSV.renderPeripheralNerveDual(pn) : ''}
                    <ul class="p-bullets" style="margin-top:8px;">
                      <li><strong>卡压隘口：</strong>${escHtml(trimText((pn.entrapmentSites || []).join(' → '), 36))}</li>
                      <li><strong>麻痛特征：</strong>${sC(pn.symptoms)}</li>
                      <li><strong>张力测试：</strong>${sC(pn.tensionTest)}</li>
                      <li><strong>剂量红线：</strong>${sC(pn.dosage)}</li>
                    </ul>
                    <details class="p-raw-drawer">
                      <summary>展开卡压点、Slider/Tensioner 完整步骤与禁忌 ▾</summary>
                      <div class="p-raw-body">
                        <div><strong>🚧 多点易卡压解剖隘口：</strong>${fmtInline(pn.entrapmentSites, ' → ')}</div>
                        <div style="margin-top:6px;"><strong>🖐️ 麻痛与肌无力：</strong>${fmtRich(pn.symptoms)}</div>
                        <div style="margin-top:6px;"><strong>🟢 急性期 · 滑动术（Slider）：</strong>${fmtStepsHtml(pn.sliderSteps)}</div>
                        <div style="margin-top:6px;"><strong>🔵 慢性期 · 张力术（Tensioner）：</strong>${fmtStepsHtml(pn.tensionerSteps)}</div>
                        <div style="margin-top:6px;"><strong>⏱ 安全剂量：</strong>${fmtRich(pn.dosage)}</div>
                        <div style="margin-top:6px;color:#991b1b;"><strong>🚨 禁忌红线：</strong>${fmtRich(pn.contraindications)}</div>
                      </div>
                    </details>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        ` : ''}

        ${nSub === 'cranial' ? `
          <section class="meridian-article-card">
            <h2 style="margin:0 0 8px;font-size:19.5px;color:var(--accent);">🧭 十二对脑神经（Ⅰ–Ⅻ）大脑功能区图解 × 床旁快检全表</h2>
            <p style="margin:0 0 12px;font-size:13.2px;color:var(--text-muted);">先看大脑四大叶与脑桥/延髓核团起源高清引线图，再查嗅视动眼滑车三叉外展面听舌咽迷走副舌下 12 对脑神经 10 秒快检：</p>
            ${NSV ? `
              <div class="netter-atlas-frame" style="margin-bottom:16px;">
                <div class="netter-frame-bar">
                  <strong>🧠 大脑皮层功能区 × 脑桥延髓 Ⅲ–Ⅻ 脑神经核团与迷走中枢图解</strong>
                  <span style="cursor:pointer;color:var(--accent);font-weight:700;" data-nsv-zoom="plate:brain">🔍 放大全图</span>
                </div>
                ${NSV.renderBrainCranialAtlas()}
              </div>
            ` : ''}
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr>
                    <th style="width:14%">编号与名称</th>
                    <th style="width:9%">性质</th>
                    <th style="width:27%">核心感觉 / 运动 / 副交感功能</th>
                    <th style="width:25%">床旁 10 秒快检方法</th>
                    <th style="width:25%">⚠ 受损信号与康复关联</th>
                  </tr>
                </thead>
                <tbody>
                  ${(neuro.cranialNerves || []).map((cn) => `
                    <tr>
                      <td><strong>${escHtml(cn.num)} · ${escHtml(cn.name)}</strong></td>
                      <td><span class="badge">${escHtml(cn.type)}</span></td>
                      <td>${fmtRich(cn.coreFunction)}</td>
                      <td>${fmtRich(cn.bedsideCheck)}</td>
                      <td style="color:#991b1b;">${fmtRich(cn.clinicalAlert)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        ` : ''}
      `;
    }

    // ---------- 子页签 4：中枢神经系统康复全周期 × 迷走神经深度调控 ----------
    else if (tab === 'central') {
      const mods = neuro.centralRehabModules || [];
      const activeMod = mods.find((m) => m.id === state.rehabCentralId) || mods[0];
      const vg = neuro.vagusGuide || null;
      const NSV = window.NEURO_SCHOOL_VISUALS || null;

      bodyHtml = `
        <div class="subblock-nav-bar">
          ${mods.map((m) => `
            <button class="chip ${activeMod && activeMod.id === m.id ? 'active' : ''}" data-rehab-central="${escHtml(m.id)}">${escHtml(m.shortTitle || m.title.slice(0, 14))}</button>
          `).join('')}
        </div>

        ${activeMod ? `
          <section class="meridian-article-card" style="margin-bottom:18px;">
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
              ${(activeMod.badges || []).map((b) => `<span class="badge">${escHtml(b)}</span>`).join('')}
            </div>
            <h2 style="margin:0 0 6px;font-size:21px;color:var(--accent);">${escHtml(activeMod.title)}</h2>
            <p style="margin:0 0 14px;font-size:13.6px;color:var(--text-muted);line-height:1.68;">${fmtRich(activeMod.subtitle)}</p>

            <!-- 专属中枢神经解剖写实引线大图（脑卒中/脊髓/帕金森面瘫/中枢敏化各有对应高清图解！） -->
            ${NSV ? NSV.renderCentralModuleVisual(activeMod.id) : ''}

            <div class="sec-subblock-title">⚡ 核心神经康复原则与机制</div>
            ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderEnhancedProse(activeMod.keyPrinciples || [], state.courseReadMode || 'cards', `cen-${activeMod.id}`) : `
              <div class="prose-cards-stack">
                ${(activeMod.keyPrinciples || []).map((kp, ki) => `
                  <div class="prose-card">
                    <div class="prose-card-tag"><span class="prose-idx">0${ki + 1}</span><strong>核心要义 ${ki + 1}</strong></div>
                    <p class="prose-card-text">${fmtRich(kp)}</p>
                  </div>
                `).join('')}
              </div>
            `}

            ${activeMod.stagesTable && activeMod.stagesTable.headers ? `
              <div class="sec-subblock-title">📊 分期功能特征与精准康复干预对照表</div>
              <div class="table-scroll">
                <table class="med-table">
                  <thead><tr>${activeMod.stagesTable.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                  <tbody>
                    ${(activeMod.stagesTable.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(c)}</strong>` : fmtRich(c)}</td>`).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>
            ` : ''}

            ${(activeMod.dailyPractice || []).length ? `
              <div class="sec-subblock-title">🧭 居家 / 病房分步实操重点</div>
              <ol class="steps-list">
                ${activeMod.dailyPractice.map((dp, i) => `<li><span class="step-num">${i + 1}</span><span>${fmtRich(dp)}</span></li>`).join('')}
              </ol>
            ` : ''}

            ${(activeMod.redFlags || []).length ? `
              <div class="redflag-box" style="margin-top:16px;">
                <h3>🚨 中枢神经康复安全预警与急诊红线</h3>
                <ul class="redflag-list">
                  ${activeMod.redFlags.map((rf) => `<li>${fmtRich(rf)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </section>
        ` : ''}

        <!-- 迷走神经与自主神经系统 5 步疗愈实操（配脑干延髓×膈肌下行高清图解！） -->
        ${vg ? `
          <section class="meridian-article-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
              <h2 style="margin:0;font-size:19.5px;color:#1b4332;">🌿 ${escHtml(vg.title)}</h2>
              <button class="btn-outline" data-go-classics="external">🎵 联动体验：五音古琴泛音 & 4-7-8 助眠呼吸光环 →</button>
            </div>
            ${NSV ? NSV.renderVagusVisual() : ''}
            <div class="meridian-flow-box">${fmtRich(vg.coreDistinction)}</div>
            <div class="p-grid-2" style="margin-top:12px;">
              ${(vg.steps || []).map((st, si) => {
                const pThemes = ['mint', 'sky', 'blue', 'peach', 'lav'];
                return `
                  <article class="p-card p-theme-${pThemes[si % pThemes.length]}">
                    <div class="p-card-head">
                      <div class="p-card-title-row"><span class="p-card-icon">0${st.stepNum}</span><strong>${escHtml(st.title)}</strong></div>
                      <span class="p-card-badge">${escHtml(st.duration)}</span>
                    </div>
                    <div class="p-card-body">
                      <ul class="p-bullets">
                        <li><strong>实操：</strong>${escHtml(trimText(st.method, 44))}</li>
                        <li><strong>机制：</strong>${escHtml(trimText(st.neuroMechanism, 40))}</li>
                      </ul>
                      <details class="p-raw-drawer">
                        <summary>展开完整动作与神经机理 ▾</summary>
                        <div class="p-raw-body">
                          <div>${fmtRich(st.method)}</div>
                          <div style="margin-top:5px;"><strong>神经机制：</strong>${fmtRich(st.neuroMechanism)}</div>
                        </div>
                      </details>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </section>
        ` : ''}
      `;
    }

    // ---------- 子页签 5：国际九大康复流派 × FMS 21 分实时自评 × ima 6 大康复书库 ----------
    else if (tab === 'schools') {
      const sSub = state.rehabSchoolSub || 'nine';
      const schools = neuro.rehabSchools || [];
      const fmsList = neuro.fmsItems || [];
      const fmsScores = state.rehabFmsScores || {};
      const books = neuro.imaRehabBooks || [];
      const bCat = state.rehabBookCat || '全部';
      const bKw = (state.rehabBookKw || '').trim().toLowerCase();
      const NSV = window.NEURO_SCHOOL_VISUALS || null;

      const fmsEntries = fmsList.map((it) => ({ ...it, val: fmsScores[it.id] !== undefined ? Number(fmsScores[it.id]) : 2 }));
      const totalFms = fmsEntries.reduce((acc, x) => acc + x.val, 0);
      const zeroPainItems = fmsEntries.filter((x) => x.val === 0);
      const lowItems = fmsEntries.filter((x) => x.val === 1);

      const bookCats = ['全部', ...Array.from(new Set(books.map((b) => b.category)))];
      const filteredBooks = books.filter((b) => {
        if (bCat !== '全部' && b.category !== bCat) return false;
        if (!bKw) return true;
        return [b.title, b.category, b.kbName, b.focus].join(' ').toLowerCase().includes(bKw);
      });

      bodyHtml = `
        <div class="subblock-nav-bar">
          <button class="chip ${sSub === 'nine' ? 'active' : ''}" data-rehab-ssub="nine">🏛️ 国际九大康复核心流派速通 (${schools.length}派)</button>
          <button class="chip ${sSub === 'fms' ? 'active' : ''}" data-rehab-ssub="fms">📐 FMS 7项 21分动作筛查交互打分器</button>
          <button class="chip ${sSub === 'books' ? 'active' : ''}" data-rehab-ssub="books">📚 现代康复专业藏书总目 (${books.length}部)</button>
        </div>

        ${sSub === 'nine' ? `
          <div class="p-grid-2">
            ${schools.map((sc, idx) => {
              const pThemes = ['blue', 'mint', 'peach', 'sky', 'lav', 'rose'];
              return `
                <article class="p-card p-theme-${pThemes[idx % pThemes.length]}">
                  <div class="p-card-head">
                    <div class="p-card-title-row"><span class="p-card-icon">🏛️</span><strong>${idx + 1}. ${escHtml(sc.name)}</strong></div>
                    <span class="p-card-badge">${escHtml(sc.founder)}</span>
                  </div>
                  <div class="p-card-body">
                    ${NSV ? `<div style="margin-bottom:8px;">${NSV.renderSchoolCardVisual(sc.id)}</div>` : ''}
                    <ul class="p-bullets">
                      <li><strong>核心思想：</strong>${escHtml(trimText(sc.coreIdea, 42))}</li>
                      <li><strong>招牌评估：</strong>${escHtml(trimText(sc.assessment, 42))}</li>
                      <li><strong>代表手法：</strong>${escHtml(trimText(sc.signatureMoves, 42))}</li>
                    </ul>
                    <details class="p-raw-drawer">
                      <summary>展开完整流派精讲、评估手法与循证边界 ▾</summary>
                      <div class="p-raw-body">
                        <div><strong>💡 底层核心思想：</strong>${fmtRich(sc.coreIdea)}</div>
                        <div style="margin-top:5px;"><strong>🔎 招牌评估与定位：</strong>${fmtRich(sc.assessment)}</div>
                        <div style="margin-top:5px;"><strong>🛠️ 代表手法与动作：</strong>${fmtRich(sc.signatureMoves)}</div>
                        <div style="margin-top:5px;color:var(--text-muted);"><strong>🔬 循证与边界：</strong>${fmtRich(sc.evidenceNote)}</div>
                      </div>
                    </details>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        ` : ''}

        ${sSub === 'fms' ? `
          <section class="meridian-article-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
              <div>
                <h2 style="margin:0;font-size:19.5px;color:var(--accent);">📐 FMS（功能性动作筛查）7 项 21 分实时自评工具</h2>
                <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">逐项对照动作力线图测试并点选 0–3 分（左右双侧测试取<strong>较低一侧得分</strong>），系统自动按“先 0 分疼痛 → 再 1 分/不对称 → 总分评估”给出纠正优先级：</div>
              </div>
              <div class="rehab-fms-scorebox">
                <span>当前总分</span>
                <strong>${totalFms} / 21</strong>
              </div>
            </div>

            <div class="safety-alert-card ${zeroPainItems.length ? 'lvl-danger' : (totalFms <= 14 ? 'lvl-warn' : 'lvl-ok')}" style="margin-bottom:14px;">
              ${zeroPainItems.length
                ? `<strong>🚨 优先红灯：你在【${zeroPainItems.map((x) => x.name).join('、')}】出现动作疼痛（0 分）！</strong>请暂停高强度负荷训练，先由康复医师或物理治疗师排查明确疼痛病因后再进阶。`
                : (totalFms <= 14
                  ? `<strong>🟡 风险提示（总分 ${totalFms} ≤ 14 分）：</strong>基础动作稳定性/灵活性存在短板${lowItems.length ? `（重点优先纠正 1 分项：${lowItems.map((x) => x.name).join('、')}）` : ''}，建议先用上方“动作处方库”打牢灵活性与核心控制再加大力量负荷。`
                  : `<strong>🟢 基础动作质量良好（总分 ${totalFms} / 21 分）：</strong>${lowItems.length ? `仍建议针对性补强 1 分薄弱项（${lowItems.map((x) => x.name).join('、')}），` : ''}可稳步推进抗阻与专项训练（注：FMS 用于筛查基础动作短板，不直接等同专项运动能力）。`)}
            </div>

            <div class="p-grid-2">
              ${fmsEntries.map((it, idx) => {
                const pThemes = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];
                return `
                  <article class="p-card p-theme-${pThemes[idx % pThemes.length]}">
                    <div class="p-card-head">
                      <div class="p-card-title-row"><span class="p-card-icon">0${idx + 1}</span><strong>${escHtml(it.name)}</strong></div>
                      <span class="p-card-badge">${it.val} 分${it.bilateral ? ' · 左右取低' : ''}</span>
                    </div>
                    <div class="p-card-body">
                      ${NSV ? `<div class="nsv-fms-fig" style="margin-bottom:8px;">${NSV.renderFmsCardVisual(it.id)}</div>` : ''}
                      <div class="chip-group" style="margin:6px 0 8px;">
                        <button class="chip ${it.val === 3 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="3">3分·完美</button>
                        <button class="chip ${it.val === 2 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="2">2分·代偿</button>
                        <button class="chip ${it.val === 1 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="1">1分·不能</button>
                        <button class="chip ${it.val === 0 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="0">0分·疼痛</button>
                      </div>
                      <ul class="p-bullets">
                        <li><strong>动作要求：</strong>${escHtml(trimText(it.testHow, 40))}</li>
                        <li><strong>优先纠偏：</strong>${escHtml(trimText(it.fixTip, 42))}</li>
                      </ul>
                      <details class="p-raw-drawer">
                        <summary>展开 0–3 分评分细则与完整纠偏方案 ▾</summary>
                        <div class="p-raw-body">
                          <div><strong>测试动作：</strong>${fmtRich(escHtml(it.testHow))}</div>
                          <div style="margin-top:4px;"><strong>3 分标准：</strong>${fmtRich(escHtml(it.score3))}</div>
                          <div style="margin-top:4px;"><strong>2 分代偿：</strong>${fmtRich(escHtml(it.score2))}</div>
                          ${it.score1 ? `<div style="margin-top:4px;"><strong>1 分表现：</strong>${fmtRich(escHtml(it.score1))}</div>` : ''}
                          ${it.score0 ? `<div style="margin-top:4px;color:#991b1b;"><strong>0 分疼痛：</strong>${fmtRich(escHtml(it.score0))}</div>` : ''}
                          <div style="margin-top:4px;color:#14532d;"><strong>优先纠偏：</strong>${fmtRich(it.fixTip)}</div>
                        </div>
                      </details>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </section>
        ` : ''}

        ${sSub === 'books' ? `
          <section class="meridian-article-card">
            <h2 style="margin:0 0 6px;font-size:19.5px;color:#18181b;">📚 现代运动康复经典专业藏书目录（${books.length} 部代表作）</h2>
            <p style="margin:0 0 12px;font-size:13.2px;color:var(--text-muted);">涵盖解剖肌动触诊、骨科术后分级、运动康复训练方案、物理治疗推拿、神经调控与解剖图谱核心书系：</p>
            <div class="filter-toolbar" style="margin-bottom:14px;">
              <div class="chip-group">
                ${bookCats.map((c) => `<button class="chip ${bCat === c ? 'active' : ''}" data-rehab-bcat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
              </div>
              <input id="rehabBookSearchInput" class="inline-input" style="min-width:230px;" type="text" value="${escHtml(state.rehabBookKw || '')}" placeholder="搜书名/作者/流派：如 解剖列车、DNS、PNF、迷走..." />
            </div>
            <div class="p-grid-2">
              ${filteredBooks.map((bk, bki) => {
                const pThemes = ['mint', 'blue', 'sky', 'peach', 'lav', 'rose'];
                return `
                  <article class="p-card p-theme-${pThemes[bki % pThemes.length]}">
                    <div class="p-card-head">
                      <div class="p-card-title-row"><span class="p-card-icon">📘</span><strong>${escHtml(bk.title)}</strong></div>
                      <span class="p-card-badge">${escHtml(bk.category)}</span>
                    </div>
                    <div class="p-card-body">
                      <ul class="p-bullets">
                        <li><strong>专题归属：</strong>${escHtml(bk.kbName)}</li>
                        <li><strong>核心特色：</strong>${escHtml(trimText(bk.focus, 46))}</li>
                      </ul>
                      ${String(bk.focus || '').length > 48 ? `
                        <details class="p-raw-drawer">
                          <summary>展开完整提要 ▾</summary>
                          <div class="p-raw-body">${fmtRich(bk.focus)}</div>
                        </details>
                      ` : ''}
                      <div class="p-card-footer">
                        <button class="btn-outline" style="padding:4px 10px;font-size:12px;" data-rehab-tab="${escHtml(bk.targetView || 'muscles')}">去对应交互模块实操 →</button>
                      </div>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </section>
        ` : ''}
      `;
    }

    return `
      <header class="p-page-header">
        <h1>全身肌肉解剖 · 运动康复 · 神经系统调控总馆</h1>
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 核心结论：</div>
          <ul class="p-conclusion-list">
            <li>覆盖 <strong>206 块骨骼 × ${muscles.length} 块临床核心肌</strong>（每块配骨骼高亮定位图、起止点、激痛点与拉伸强化）</li>
            <li>支持 <strong>8 大动作实时拖拽关节模拟</strong>（动态标出主动发力、协同稳定与离心拉长肌）与 <strong>${(neuro.exercises || []).length} 招动作路线图</strong></li>
            <li>内置 <strong>手麻腿麻 31 对脊神经皮节一秒反查</strong>、六大周围神经滑行、中枢/迷走神经调控与 FMS 21 分评估</li>
          </ul>
        </div>
      </header>

      <div class="meridian-subtabs" role="tablist">
        <button class="meridian-subtab ${tab === 'muscles' ? 'active' : ''}" data-rehab-tab="muscles">💪 全身 ${muscles.length} 肌人形图解</button>
        <button class="meridian-subtab ${tab === 'sim' ? 'active' : ''}" data-rehab-tab="sim">🕹️ 拖拽动作模拟 & 206骨力线</button>
        <button class="meridian-subtab ${tab === 'exercises' ? 'active' : ''}" data-rehab-tab="exercises">🏃 全身康复动作库 (${(neuro.exercises || []).length}招)</button>
        <button class="meridian-subtab ${tab === 'neuro' ? 'active' : ''}" data-rehab-tab="neuro">🧠 神经图解 & 神经松动</button>
        <button class="meridian-subtab ${tab === 'central' ? 'active' : ''}" data-rehab-tab="central">🧬 中枢康复 & 迷走调控</button>
        <button class="meridian-subtab ${tab === 'schools' ? 'active' : ''}" data-rehab-tab="schools">🏛️ 九大流派 · FMS · 书库</button>
      </div>

      ${bodyHtml}
    `;
  }

  window.REHAB_ENGINE = {
    renderRehabView,
    buildMuscleSvg,
    getAllMuscles,
    getAllRegions
  };
})();
