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

  // ===================== 一、为全身 60 块核心肌肉动态生成高精中文解剖 × 神经 × 力线 × 康复 SVG 图解 =====================
  function buildMuscleSvg(m) {
    const h = m.svgHints || {};
    const orig = escHtml(trimText(m.origin, 22));
    const ins = escHtml(trimText(m.insertion, 22));
    const nerve = escHtml(trimText(m.nerve, 19));
    const chain = escHtml(trimText(m.fasciaChain, 19));
    const fiber = escHtml(trimText(h.fiberDir || m.biomechanics, 20));
    const tp = escHtml(trimText(h.tpZone || m.triggerPoint, 20));
    const stretch = escHtml(trimText(h.stretchCue || m.releaseStretch, 24));
    const train = escHtml(trimText(h.trainCue || m.strengthen, 24));
    const shortMuscleName = escHtml(trimText(m.name, 11));

    const isTight = /易紧张|短缩|作恶者|代偿/.test(m.roleType || '');
    const bellyStart = isTight ? '#dc2626' : '#0284c7';
    const bellyEnd = isTight ? '#f97316' : '#0d9488';
    const roleLabel = isTight ? '易紧缩过劳肌 · 先松后稳' : '易失活薄弱肌 · 精准唤醒';

    return `
      <svg class="muscle-mini-svg" viewBox="0 0 760 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escHtml(m.name)}功能解剖与康复力线图解">
        <defs>
          <linearGradient id="mBelly_${escHtml(m.id)}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${bellyStart}" stop-opacity="0.92"/>
            <stop offset="50%" stop-color="${bellyEnd}" stop-opacity="0.96"/>
            <stop offset="100%" stop-color="${bellyStart}" stop-opacity="0.92"/>
          </linearGradient>
        </defs>

        <!-- 画板底框 -->
        <rect x="2" y="2" width="756" height="244" rx="14" class="msvg-bg"/>

        <!-- 顶部：神经支配输入通路（电信号弧线） -->
        <rect x="16" y="12" width="356" height="28" rx="14" class="msvg-nerve-pill"/>
        <text x="30" y="30" class="msvg-nerve-txt">⚡ 支配神经：${nerve}</text>

        <rect x="386" y="12" width="358" height="28" rx="14" class="msvg-chain-pill"/>
        <text x="400" y="30" class="msvg-chain-txt">🔗 筋膜链：${chain}</text>

        <!-- 神经运动终板连接虚线指向肌腹 -->
        <path d="M 194 40 C 194 64, 340 58, 380 86" fill="none" stroke="#eab308" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="380" cy="86" r="4.5" fill="#eab308"/>

        <!-- 左骨性起点节点 -->
        <rect x="18" y="66" width="188" height="72" rx="11" class="msvg-bone-box"/>
        <text x="30" y="86" class="msvg-kicker">🦴 起点 (Origin)</text>
        <text x="30" y="106" class="msvg-body-bold">${orig.slice(0, 12)}</text>
        <text x="30" y="124" class="msvg-body-sub">${orig.slice(12) || '固定近端骨性锚点'}</text>

        <!-- 中央梭形肌腹 ＋ 肌腱附着 ＋ 激痛点红星 -->
        <path d="M 206 102 L 246 102" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
        <path d="M 514 102 L 554 102" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
        <path d="M 244 102 Q 380 48 516 102 Q 380 156 244 102 Z" fill="url(#mBelly_${escHtml(m.id)})"/>
        <!-- 肌纤维斜纹示意 -->
        <path d="M 282 94 Q 380 68 478 94" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.4"/>
        <path d="M 272 102 Q 380 82 488 102" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.5"/>
        <path d="M 282 110 Q 380 132 478 110" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.4"/>
        <!-- 肌腹核心文字 -->
        <text x="380" y="99" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">${shortMuscleName}</text>
        <text x="380" y="117" text-anchor="middle" fill="rgba(255,255,255,0.92)" font-size="10.5" font-weight="600">${roleLabel}</text>

        <!-- 激痛点标识点（置于肌腹右侧安全位，永不遮挡肌名） -->
        <circle cx="496" cy="102" r="7" fill="#fef08a" stroke="#991b1b" stroke-width="2"/>
        <text x="496" y="105.5" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="900">✕</text>

        <!-- 右骨性止点节点 -->
        <rect x="554" y="66" width="188" height="72" rx="11" class="msvg-bone-box"/>
        <text x="566" y="86" class="msvg-kicker">🎯 止点 (Insertion)</text>
        <text x="566" y="106" class="msvg-body-bold">${ins.slice(0, 12)}</text>
        <text x="566" y="124" class="msvg-body-sub">${ins.slice(12) || '牵动远端关节发力'}</text>

        <!-- 肌纤维走向与牵涉痛中栏徽章 -->
        <rect x="18" y="148" width="354" height="28" rx="8" class="msvg-mid-box"/>
        <text x="29" y="166" class="msvg-mid-txt">🧭 纤维走形：${fiber}</text>

        <rect x="384" y="148" width="358" height="28" rx="8" class="msvg-tp-box"/>
        <text x="395" y="166" class="msvg-tp-txt">🔥 激痛点牵涉区：${tp}</text>

        <!-- 底部双栏：左松解拉伸 vs 右激活强化 -->
        <rect x="18" y="186" width="354" height="46" rx="10" class="msvg-stretch-box"/>
        <text x="30" y="204" class="msvg-act-title-b">🔵 松解 / 拉伸方向</text>
        <text x="30" y="222" class="msvg-act-txt">${stretch}</text>

        <rect x="384" y="186" width="358" height="46" rx="10" class="msvg-train-box"/>
        <text x="396" y="204" class="msvg-act-title-g">🟢 激活 / 强化方向</text>
        <text x="396" y="222" class="msvg-act-txt">${train}</text>
      </svg>
    `;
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
      const regId = state.rehabMuscleRegion || 'head-neck';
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
        <!-- 6 大身体区域选择器 + 全身 60 肌秒搜 -->
        <div class="rehab-region-bar">
          ${regions.map((r) => `
            <button class="rehab-region-pill ${regId === r.id && !kw ? 'active' : ''}" data-rehab-mreg="${escHtml(r.id)}">
              <strong>${escHtml(r.shortName)}</strong>
              <span>${escHtml(r.countLabel)}</span>
            </button>
          `).join('')}
          <button class="rehab-region-pill ${regId === 'all' && !kw ? 'active' : ''}" data-rehab-mreg="all">
            <strong>全身总览</strong>
            <span>全部 ${muscles.length} 肌</span>
          </button>
        </div>

        <div class="filter-toolbar" style="margin-bottom:14px;">
          <div style="font-size:13.2px;color:var(--text-muted);">
            ${kw
              ? `跨全身 60 块肌肉匹配 <strong>${filtered.length}</strong> 块（关键词：“${escHtml(state.rehabMuscleKw)}”）`
              : (regId === 'all'
                ? `当前浏览全身全部 <strong>${muscles.length}</strong> 块核心骨骼肌（本页展示 <strong>${shownMuscles.length}</strong> 块，每块均配专属中文解剖力线图解）`
                : `<strong>${escHtml(activeRegion.name)}</strong>：${escHtml(activeRegion.summary)}`)}
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <input id="rehabMuscleSearchInput" class="inline-input" style="min-width:250px;" type="text" value="${escHtml(state.rehabMuscleKw || '')}" placeholder="搜肌肉/痛点/神经：如 梨状肌、肩袖、坐骨、手麻、足弓..." />
            ${kw ? `<button class="btn-outline" data-rehab-clear-mkw="1">✕ 清空</button>` : ''}
          </div>
        </div>

        <!-- 顶部双屏互动区：左本区高清 Netter/Sobotta 肌肉解剖彩图 × 右本区核心肌群速点卡片墙 -->
        ${!kw && regId !== 'all' ? `
          <section class="meridian-overview-card" style="margin-bottom:18px;">
            <div class="meridian-overview-head">
              <div>
                <h2 style="color:var(--accent);">${escHtml(activeRegion.name)}（共 ${regionMuscles.length} 块核心肌）</h2>
                <div style="font-size:13.2px;color:var(--text-muted);margin-top:4px;">${escHtml(activeRegion.imageCaption)}</div>
              </div>
              <span class="badge">点右墙任意肌名，下方瞬间置顶展开专属图解</span>
            </div>

            <div class="meridian-dual-visual">
              <div class="meridian-real-photo-card" data-lightbox-img="${escHtml(activeRegion.image)}" data-lightbox-title="${escHtml(activeRegion.imageTitle)}" data-lightbox-caption="${escHtml(activeRegion.imageCaption)}">
                <img src="${escHtml(activeRegion.image)}" alt="${escHtml(activeRegion.imageTitle)}" loading="lazy" />
                <div class="meridian-svg-hint">
                  <span>🎨 Netter/Sobotta 级分层彩色肌肉解剖图（无乱字）</span>
                  <span>🔍 点击全屏放大</span>
                </div>
              </div>

              <div class="meridian-keypts-panel">
                <div class="meridian-keypts-head">
                  <div>
                    <strong>⚡ 本区 ${regionMuscles.length} 块核心肌肉速选定位墙</strong>
                    <span>点击任意肌肉立刻置顶展开其起止点、神经支配与拉伸强化图解</span>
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

        <!-- 一肌一图解深度交互卡片列（每页 6 块，清晰舒展绝不拖长） -->
        <div class="rehab-muscle-cards">
          ${shownMuscles.length ? shownMuscles.map((m) => {
            const isTight = /易紧张|短缩|作恶者/.test(m.roleType || '');
            const isFocused = focusId === m.id;
            return `
              <article class="rehab-muscle-card ${isFocused ? 'is-focused' : ''}" id="muscle-card-${escHtml(m.id)}">
                <div class="rmc-head">
                  <div>
                    <div class="rmc-title-row">
                      <h3>${escHtml(m.name)}</h3>
                      <span class="rmc-en">${escHtml(m.enName)}</span>
                    </div>
                    <div class="rmc-tags">
                      <span class="rmc-role-pill ${isTight ? 'tight' : 'weak'}">${fmtRich(escHtml(m.roleType))}</span>
                      <span class="badge">${fmtRich(escHtml(m.shortTag))}</span>
                    </div>
                  </div>
                  <button class="btn-outline" style="padding:5px 11px;font-size:12px;" data-rehab-svg-zoom="${escHtml(m.id)}">🔍 放大专属图解</button>
                </div>

                <!-- 专属中文解剖 × 神经 × 激痛 × 双向力线 SVG 图解 -->
                <div class="rmc-svg-wrap" data-rehab-svg-zoom="${escHtml(m.id)}" title="点击全屏放大细看">
                  ${buildMuscleSvg(m)}
                </div>

                <!-- 精准四格知识拆解 -->
                <div class="rmc-info-grid">
                  <div class="rmc-info-box">
                    <strong>🦴 起止点与神经筋膜</strong>
                    <div>• <b>起点：</b>${fmtRich(m.origin)}</div>
                    <div>• <b>止点：</b>${fmtRich(m.insertion)}</div>
                    <div>• <b>神经：</b>${fmtRich(m.nerve)}</div>
                    <div>• <b>筋膜：</b>${fmtRich(m.fasciaChain)}</div>
                  </div>
                  <div class="rmc-info-box">
                    <strong>⚙️ 生物力学功能与 30 秒自测</strong>
                    <div>• <b>主要功能：</b>${fmtRich(m.biomechanics)}</div>
                    <div>• <b>居家自测：</b>${fmtRich(m.selfTest)}</div>
                  </div>
                  <div class="rmc-info-box rmc-tp-panel">
                    <strong>🔥 激痛点（Trigger Point）与远端牵涉痛</strong>
                    <div>${fmtRich(m.triggerPoint)}</div>
                  </div>
                  <div class="rmc-info-box rmc-rx-panel">
                    <strong>🔵 精准松解拉伸 × 🟢 靶向强化</strong>
                    <div>• <b>松解拉伸：</b>${fmtRich(m.releaseStretch)}</div>
                    <div style="margin-top:5px;">• <b>激活强化：</b>${fmtRich(m.strengthen)}</div>
                  </div>
                </div>

                <div class="acu-method-box has-danger" style="margin-top:10px;">
                  <strong>🚨 安全边界与禁忌红线：</strong>${fmtRich(m.redFlag)}
                </div>
              </article>
            `;
          }).join('') : '<div class="info-card">未找到匹配的肌肉，请更换关键词（如“斜方肌”“肩袖”“腰方肌”“梨状肌”“足底”）。</div>'}
        </div>

        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(filtered.length, mPage, mPageSize, 'rehabMuscles', mShowAll) : ''}
      `;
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

        <div class="cw-moves-grid">
          ${shownEx.length ? shownEx.map((ex, idx) => `
            <div class="cw-move-card rehab-ex-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
                <h3 style="margin:0;font-size:16.8px;color:var(--accent);">${(exPage - 1) * exPageSize + idx + 1}. ${escHtml(ex.name)}</h3>
                <div style="display:flex;gap:5px;flex-wrap:wrap;">
                  <span class="badge">${escHtml(ex.regionLabel)}</span>
                  <span class="acu-special-tag">${escHtml(ex.categoryLabel)}</span>
                </div>
              </div>
              <div class="acu-row"><strong>🎯 目标肌群/结构：</strong>${fmtRich(ex.targets)}</div>
              <div class="acu-row"><strong>🩺 核心适用痛症：</strong>${fmtRich(ex.indications)}</div>
              <div>
                <strong style="font-size:13px;color:var(--text);">📋 分步标准动作要领：</strong>
                <ol class="cw-move-steps">
                  ${(ex.steps || []).map((st) => `<li>${fmtRich(st)}</li>`).join('')}
                </ol>
              </div>
              <div class="acu-pair-row"><strong>⏱ 组次与呼吸节律：</strong>${fmtRich(ex.dosage)}</div>
              <div class="acu-method-box"><strong>🪜 降阶与进阶阶梯：</strong>${fmtRich(ex.progression)}</div>
              <div class="acu-method-box has-danger"><strong>⚠ 高频错误代偿 & 红绿灯：</strong>${fmtRich(ex.compensation)} ｜ ${fmtRich(ex.painRule)}</div>
            </div>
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

      bodyHtml = `
        <!-- 顶部三幅神经系统高清彩图与神经松动真人图 -->
        <div class="rehab-real-trio" style="margin-bottom:18px;">
          <div class="meridian-real-photo-card" data-lightbox-img="${escHtml(nv.cnsImg)}" data-lightbox-title="${escHtml(nv.cnsTitle)}" data-lightbox-caption="${escHtml(nv.cnsCaption)}">
            <img src="${escHtml(nv.cnsImg)}" alt="${escHtml(nv.cnsTitle)}" loading="lazy" />
            <div class="meridian-svg-hint"><span>🧠 中枢传导通路 × 31对脊神经皮节图</span><span>🔍 放大</span></div>
          </div>
          <div class="meridian-real-photo-card" data-lightbox-img="${escHtml(nv.pnsImg)}" data-lightbox-title="${escHtml(nv.pnsTitle)}" data-lightbox-caption="${escHtml(nv.pnsCaption)}">
            <img src="${escHtml(nv.pnsImg)}" alt="${escHtml(nv.pnsTitle)}" loading="lazy" />
            <div class="meridian-svg-hint"><span>⚡ 全身周围神经走形与六大卡压点图</span><span>🔍 放大</span></div>
          </div>
          <div class="meridian-real-photo-card" data-lightbox-img="${escHtml(nv.flossImg)}" data-lightbox-title="${escHtml(nv.flossTitle)}" data-lightbox-caption="${escHtml(nv.flossCaption)}">
            <img src="${escHtml(nv.flossImg)}" alt="${escHtml(nv.flossTitle)}" loading="lazy" />
            <div class="meridian-svg-hint"><span>🧍 四大周围神经滑行术真人四联示范</span><span>🔍 放大</span></div>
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
            <p style="margin:0 0 14px;font-size:13.2px;color:var(--text-muted);">结合 ima《3分钟骨骼肌肉和周围神经检查》与《体节·皮节·肌节》，点击下方任意麻木或无力表现，即刻锁定受压神经根、关键肌群、腱反射与周围神经双卡鉴别：</p>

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
                <div class="rmc-info-grid">
                  <div class="rmc-info-box">
                    <strong>🗺️ 体表感觉皮节（Dermatome）</strong>
                    <div>${fmtRich(activeRoot.dermatome)}</div>
                  </div>
                  <div class="rmc-info-box">
                    <strong>💪 支配关键肌节（Myotome）</strong>
                    <div>${fmtRich(activeRoot.myotome)}</div>
                  </div>
                  <div class="rmc-info-box">
                    <strong>🔨 对应深腱反射 & 诱发测试</strong>
                    <div>• <b>腱反射：</b>${fmtRich(activeRoot.reflex)}</div>
                    <div>• <b>查体：</b>${fmtRich(activeRoot.specialTest)}</div>
                  </div>
                  <div class="rmc-info-box">
                    <strong>🔍 双卡鉴别（极易混淆的周围神经）</strong>
                    <div>${fmtRich(activeRoot.differential)}</div>
                  </div>
                </div>
                <div class="acu-method-box has-danger" style="margin-top:10px;">
                  <strong>🚨 急诊与骨科转诊红旗：</strong>${fmtRich(activeRoot.redFlag)}
                </div>
              </div>
            ` : ''}
          </section>
        ` : ''}

        ${nSub === 'flossing' ? `
          <div class="safety-alert-card lvl-warn" style="margin-bottom:14px;">
            <strong>💡 神经动力学铁律（滑动 Slider vs 张力 Tensioner）：</strong>急性发炎高敏感期务必首选 <strong>「滑动术 Slider（一端轻拉、另一端同步卸载）」</strong>，神经位移大而内部张力最小；仅在慢性稳定低敏感期酌情进阶 <strong>「张力术 Tensioner（两端同拉）」</strong>。操作时诱发微牵拉感应在卸荷数秒内立刻消退，绝不追求越痛越狠！
          </div>
          <div class="cw-moves-grid">
            ${(neuro.peripheralNerves || []).map((pn) => `
              <div class="cw-move-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <h3 style="margin:0;font-size:17.5px;color:var(--accent);">⚡ ${escHtml(pn.name)}</h3>
                  <span class="badge">来源：${escHtml(pn.roots)}</span>
                </div>
                <div class="acu-row"><strong>🚧 多点易卡压解剖隘口（双卡排查）：</strong>${fmtInline(pn.entrapmentSites, ' → ')}</div>
                <div class="acu-row"><strong>🖐️ 典型麻痛与肌无力特征：</strong>${fmtRich(pn.symptoms)}</div>
                <div class="acu-pair-row"><strong>🔎 神经动力学张力测试：</strong>${fmtRich(pn.tensionTest)}</div>
                <div class="acu-method-box"><strong>🟢 急性/高敏期首选 · 滑动术（Slider）：</strong>${fmtStepsHtml(pn.sliderSteps)}</div>
                <div class="acu-method-box" style="border-left-color:#0284c7;"><strong>🔵 慢性/低敏期进阶 · 张力术（Tensioner）：</strong>${fmtStepsHtml(pn.tensionerSteps)}</div>
                <div class="acu-row" style="font-size:12.6px;"><strong>⏱ 安全剂量：</strong>${fmtRich(pn.dosage)}</div>
                <div class="acu-method-box has-danger"><strong>🚨 禁忌与立停红线：</strong>${fmtRich(pn.contraindications)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${nSub === 'cranial' ? `
          <section class="meridian-article-card">
            <h2 style="margin:0 0 8px;font-size:19.5px;color:var(--accent);">🧭 十二对脑神经（Ⅰ–Ⅻ）解剖功能、床旁快检与临床警示全表</h2>
            <p style="margin:0 0 12px;font-size:13.2px;color:var(--text-muted);">涵盖嗅视动眼滑车三叉外展面听舌咽迷走副舌下 12 对脑神经，附中枢 vs 周围面瘫鉴别与迷走/前庭临床意义：</p>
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

            <div class="sec-subblock-title">⚡ 核心神经康复原则与机制</div>
            <div class="prose-cards-stack">
              ${(activeMod.keyPrinciples || []).map((kp, ki) => `
                <div class="prose-card">
                  <div class="prose-card-tag"><span class="prose-idx">0${ki + 1}</span><strong>核心要义 ${ki + 1}</strong></div>
                  <p class="prose-card-text">${fmtRich(kp)}</p>
                </div>
              `).join('')}
            </div>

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

        <!-- 迷走神经与自主神经系统 5 步疗愈实操 -->
        ${vg ? `
          <section class="meridian-article-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
              <h2 style="margin:0;font-size:19.5px;color:#1b4332;">🌿 ${escHtml(vg.title)}</h2>
              <button class="btn-outline" data-go-classics="external">🎵 联动体验：五音古琴泛音 & 4-7-8 助眠呼吸光环 →</button>
            </div>
            <div class="meridian-flow-box">${fmtRich(vg.coreDistinction)}</div>
            <div class="guide-stepper" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
              ${(vg.steps || []).map((st) => `
                <div class="guide-step-card">
                  <div class="guide-step-badge">STEP 0${st.stepNum} · ${escHtml(st.duration)}</div>
                  <h4>${escHtml(st.title)}</h4>
                  <p>${fmtRich(st.method)}</p>
                  <div style="font-size:12px;color:var(--accent);margin-top:auto;padding-top:6px;border-top:1px dashed var(--border);"><strong>神经机制：</strong>${fmtRich(st.neuroMechanism)}</div>
                </div>
              `).join('')}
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
          <button class="chip ${sSub === 'books' ? 'active' : ''}" data-rehab-ssub="books">📚 您的 ima 6 大康复书库藏书总目 (${books.length}部)</button>
        </div>

        ${sSub === 'nine' ? `
          <div class="cw-moves-grid">
            ${schools.map((sc, idx) => `
              <div class="cw-move-card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
                  <h3 style="margin:0;font-size:17px;color:var(--accent);">${idx + 1}. ${escHtml(sc.name)}</h3>
                  <span class="badge">${escHtml(sc.founder)}</span>
                </div>
                <div class="acu-row"><strong>💡 底层核心思想：</strong>${fmtRich(sc.coreIdea)}</div>
                <div class="acu-pair-row"><strong>🔎 招牌评估与定位法：</strong>${fmtRich(sc.assessment)}</div>
                <div class="acu-method-box"><strong>🛠️ 代表手法与训练动作：</strong>${fmtRich(sc.signatureMoves)}</div>
                <div class="acu-row" style="font-size:12.4px;color:var(--text-muted);"><strong>🔬 循证与理性边界：</strong>${fmtRich(sc.evidenceNote)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${sSub === 'fms' ? `
          <section class="meridian-article-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
              <div>
                <h2 style="margin:0;font-size:19.5px;color:var(--accent);">📐 FMS（功能性动作筛查）7 项 21 分实时自评工具</h2>
                <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">逐项测试并点选 0–3 分（左右双侧测试取**较低一侧得分**），系统自动按“先 0 分疼痛 → 再 1 分/不对称 → 总分评估”给出纠正优先级：</div>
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

            <div class="cw-moves-grid">
              ${fmsEntries.map((it, idx) => `
                <div class="cw-move-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <h3 style="margin:0;font-size:16px;color:var(--text);">${idx + 1}. ${escHtml(it.name)} ${it.bilateral ? '<span class="badge">左右取低分</span>' : ''}</h3>
                    <strong style="color:var(--accent);font-size:15px;">${it.val} 分</strong>
                  </div>
                  <div style="font-size:12.6px;color:var(--text-muted);"><strong>测试动作：</strong>${escHtml(it.testHow)}</div>
                  <div class="chip-group" style="margin:4px 0;">
                    <button class="chip ${it.val === 3 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="3">3分·标准完美</button>
                    <button class="chip ${it.val === 2 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="2">2分·有代偿完成</button>
                    <button class="chip ${it.val === 1 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="1">1分·无法完成</button>
                    <button class="chip ${it.val === 0 ? 'active' : ''}" data-fms-id="${escHtml(it.id)}" data-fms-val="0">0分·动作疼痛</button>
                  </div>
                  <div style="font-size:12.2px;color:var(--text-muted);line-height:1.55;">
                    <div>• <b>3 分标准：</b>${escHtml(it.score3)}</div>
                    <div>• <b>2 分代偿：</b>${escHtml(it.score2)}</div>
                    <div>• <b>优先纠偏：</b>${fmtRich(it.fixTip)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${sSub === 'books' ? `
          <section class="meridian-article-card">
            <h2 style="margin:0 0 6px;font-size:19.5px;color:var(--accent);">📚 源自您腾讯 ima 6 大康复书库的经典专业藏书目录（${books.length} 部代表作）</h2>
            <p style="margin:0 0 12px;font-size:13.2px;color:var(--text-muted);">真实采自您已订阅的《运动康复治疗技术》(405项)、《骨科康复》(398+项)、《康复训练方案库》(936项)、《康复/运动/推拿》、《DeepSeek运动损伤康复师》与《运动康复》，全部核心体系已熔炼为本专馆交互图谱：</p>
            <div class="filter-toolbar" style="margin-bottom:14px;">
              <div class="chip-group">
                ${bookCats.map((c) => `<button class="chip ${bCat === c ? 'active' : ''}" data-rehab-bcat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
              </div>
              <input id="rehabBookSearchInput" class="inline-input" style="min-width:230px;" type="text" value="${escHtml(state.rehabBookKw || '')}" placeholder="搜书名/作者/流派：如 解剖列车、DNS、PNF、迷走..." />
            </div>
            <div class="ancient-books-grid">
              ${filteredBooks.map((bk) => `
                <div class="ancient-book-card in-ima">
                  <div class="ancient-book-head">
                    <h3 class="ancient-book-title" style="color:var(--accent);font-size:15.8px;">${escHtml(bk.title)}</h3>
                    <span class="ima-pill-badge">📚 ima 在库</span>
                  </div>
                  <div class="ancient-book-meta">分类：${escHtml(bk.category)} ｜ 来源库：《${escHtml(bk.kbName)}》</div>
                  <div style="font-size:13px;line-height:1.6;">${fmtRich(bk.focus)}</div>
                  <div style="margin-top:auto;padding-top:6px;">
                    <button class="btn-outline" style="padding:4px 10px;font-size:12px;" data-rehab-tab="${escHtml(bk.targetView || 'muscles')}">去对应交互模块实操 →</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      `;
    }

    return `
      <section class="rehab-hero">
        <div class="meridian-hero-badge">🏃 独立王牌总馆 · 深度融合您 ima 6 大康复书库（1,800+ 份专业典籍与指南）</div>
        <h1>全身肌肉解剖图解 · 运动康复 · 神经系统调控总馆</h1>
        <p>
          从头到足全景拆解 <strong>${muscles.length} 块核心骨骼肌（一肌一专属中文解剖力线图解 ＋ 6 大区域 Netter 级分层彩图）</strong>、<strong>${(neuro.exercises || []).length} 个全身康复处方动作（配 3 组真人四联示范）</strong>、<strong>31 对脊神经皮节肌节反查 × 12 脑神经 × 六大周围神经滑行松动术</strong>、<strong>脑卒中/脊髓/面瘫/迷走神经调控</strong>及 <strong>国际九大康复流派与 FMS 21 分评估</strong>！
        </p>
        <div class="meridian-hero-stats">
          <div class="meridian-stat"><strong>${muscles.length} 块全身肌</strong><span>6区彩图 ＋ 一肌一中文图解</span></div>
          <div class="meridian-stat"><strong>${(neuro.exercises || []).length} 康复处方</strong><span>3组真人四联示范 · 分级进阶</span></div>
          <div class="meridian-stat"><strong>31 脊神经 + 12 脑</strong><span>手麻腿麻秒查根 · 神经松动</span></div>
          <div class="meridian-stat"><strong>9 大流派 + FMS</strong><span>解剖列车/DNS/PNF/施罗特/迷走</span></div>
        </div>
      </section>

      <div class="meridian-subtabs" role="tablist">
        <button class="meridian-subtab ${tab === 'muscles' ? 'active' : ''}" data-rehab-tab="muscles">💪 全身 ${muscles.length} 肌图解（一肌一图）</button>
        <button class="meridian-subtab ${tab === 'exercises' ? 'active' : ''}" data-rehab-tab="exercises">🏃 全身康复动作库 (${(neuro.exercises || []).length}招)</button>
        <button class="meridian-subtab ${tab === 'neuro' ? 'active' : ''}" data-rehab-tab="neuro">🧠 神经系统图解 & 神经松动</button>
        <button class="meridian-subtab ${tab === 'central' ? 'active' : ''}" data-rehab-tab="central">🧬 中枢康复 & 迷走神经调控</button>
        <button class="meridian-subtab ${tab === 'schools' ? 'active' : ''}" data-rehab-tab="schools">🏛️ 九大流派 · FMS · ima书库</button>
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
