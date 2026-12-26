// 岐黄 · 协和 医学全科图文典藏 — 👅 中医舌诊全图谱总馆交互引擎（v3.60）
// 7 大殿堂级子馆：总纲九宫排雷 · 舌质全谱(32项) · 舌苔与舌下络脉/质苔矛盾 · 18复合实战与30方证 · 小儿与10大慢病雷达 · 7部古籍危候歌诀 · 四维写实模拟×12题看图考场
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

  function levelBadge(level) {
    if (level === 'danger') return `<span class="tg-badge tg-badge-danger">🚨 危急/红灯</span>`;
    if (level === 'warn') return `<span class="tg-badge tg-badge-warn">⚠ 重点辨识</span>`;
    if (level === 'safe') return `<span class="tg-badge tg-badge-safe">✅ 平和/佳兆</span>`;
    return `<span class="tg-badge tg-badge-info">💡 临床要点</span>`;
  }

  function renderVisualThumb(visualId, title, caption) {
    const tv = window.TONGUE_VISUALS;
    const svg = tv ? tv.renderTongueVisualSvg(visualId, { caption: title }) : '';
    return `
      <div class="tg-card-visual" data-tg-zoom="${escHtml(visualId)}" data-tg-zoom-title="${escHtml(title)}" data-tg-zoom-cap="${escHtml(caption || '')}" title="点击灯箱高清放大细看">
        ${svg}
        <span class="tg-zoom-hint">🔍 放大细看</span>
      </div>
    `;
  }

  function renderStandardTongueCard(item, visualIdOverride) {
    const vid = visualIdOverride || item.visualId || item.id;
    return `
      <article class="tg-dual-card ${item.severity === 'danger' ? 'is-danger' : ''}">
        ${renderVisualThumb(vid, item.name, item.eyeCue)}
        <div class="tg-card-body">
          <div class="tg-card-head">
            <div class="tg-card-title-wrap">
              ${item.swatch ? `<span class="tg-swatch" style="background:${escHtml(item.swatch)};"></span>` : ''}
              <h3>${escHtml(item.name)}</h3>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              ${item.group || item.family || item.category ? `<span class="tg-cat-pill">${escHtml(item.group || item.family || item.category)}</span>` : ''}
              ${levelBadge(item.severity || item.level)}
            </div>
          </div>
          <div class="tg-four-grid">
            <div class="tg-mini-cell">
              <div class="tg-mini-k">👁️ 肉眼抓手</div>
              <div class="tg-mini-v">${fmtRich(item.eyeCue)}</div>
            </div>
            <div class="tg-mini-cell">
              <div class="tg-mini-k">🧬 核心病机</div>
              <div class="tg-mini-v">${fmtRich(item.mechanism)}</div>
            </div>
            <div class="tg-mini-cell">
              <div class="tg-mini-k">🔍 易混一秒辨 / 避坑</div>
              <div class="tg-mini-v">${fmtRich(item.diff || item.pitfall || '')}</div>
            </div>
            <div class="tg-mini-cell">
              <div class="tg-mini-k">🍵 调理 / 代表方方向</div>
              <div class="tg-mini-v">${fmtRich(item.remedy || item.action || '')}</div>
            </div>
          </div>
          ${item.symptoms ? `<div class="tg-symp-line"><strong>📋 典型伴随症状：</strong>${fmtRich(item.symptoms)}</div>` : ''}
          ${item.redFlag ? `<div class="tg-redflag-bar"><strong>🏥 现代医学排查边界：</strong>${fmtRich(item.redFlag)}</div>` : ''}
        </div>
      </article>
    `;
  }

  // ===================== 子馆 1：望舌总纲 · 交互式九宫分候 · 8大排雷 =====================
  function renderOverviewTab(core, state) {
    const sysId = state.tongueZoneSys || 'zangfu';
    const zoneId = state.tongueActiveZone || 'tip';
    const activeSys = (core.zoneSystems || []).find((s) => s.id === sysId) || core.zoneSystems[0];
    const activeZone = (activeSys.zones || []).find((z) => z.id === zoneId) || activeSys.zones[0];
    const tv = window.TONGUE_VISUALS;

    return `
      <!-- 全览九宫真实临床实拍总图横幅 -->
      <section class="meridian-article-card">
        <div class="cw-hero-grid">
          <div class="cw-hero-img" data-lightbox-img="assets/images/tongue-real-master-atlas.jpg" data-lightbox-title="中医舌诊九大核心原型 · 100% 真实医院临床实拍总图" data-lightbox-caption="精选 9 幅真实临床医院实拍舌象九宫横评：上排（淡红薄白润 / 淡白胖大齿痕 / 红绛光莹少苔）｜中排（青紫暗紫舌 / 纵横深裂纹舌 / 满布白厚腻苔）｜下排（黄厚腻苔 / 花剥地图舌 / 灰黑水滑苔）。点击全屏高清对照！">
            <img src="assets/images/tongue-real-master-atlas.jpg" alt="中医舌诊九大核心原型真实临床实拍总图" />
          </div>
          <div>
            <span class="home-meridian-kicker">📷 100% 真实临床实拍照片（零手绘模仿）· 汇通古今权威舌诊图谱与七部传世原典</span>
            <h2 style="margin:0 0 8px;font-size:21px;font-family:var(--font-serif);color:#7c2d12;">为什么要直接对照「真实医院临床实拍舌象」学舌诊？</h2>
            <p style="margin:0 0 10px;font-size:13.6px;line-height:1.72;color:var(--text);">
              望舌最吃<strong>真实黏膜血色、水滑反光、齿痕压印、裂纹深浅与腐腻颗粒感</strong>，手绘卡通图极易失真。本专馆全部采用 <strong>41 幅经逐帧核验的真实医院临床舌象实拍照片</strong>（覆盖淡红/淡白/红绛/青紫/瘀斑/齿痕/深裂/尖尖舌/白腻/黄腻/腐苔/花剥地图/镜面无苔/灰黑苔/黑毛舌/菱形舌炎/口腔白斑/扁平苔藓/中风歪斜25°/猩红热草莓舌/鹅口疮/溃疡及 0–Ⅲ 度舌下络脉），并系统融汇《中国舌诊大全》、许家佗、吴中朝、冀敦福、戴豪良、曹炳章、罗大伦、杨春虎及七部传世舌诊原典心法！
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn-primary btn-tcm" data-tg-tab="body">👅 浏览舌质全谱 (32项)</button>
              <button class="btn-outline" data-tg-tab="coating">🌫️ 舌苔 × 舌下络脉</button>
              <button class="btn-outline" data-tg-tab="clinical">🎯 18大复合实战 & 30方</button>
              <button class="btn-outline" data-tg-tab="lab">🧪 互动模拟 & 12题练眼</button>
            </div>
          </div>
        </div>
      </section>

      <!-- 交互式舌面脏腑 / 三焦 / 胃经分候图 -->
      <section class="meridian-article-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h2 style="margin:0 0 4px;font-size:20px;color:#1b4332;">🗺️ 交互式舌面分候全景图（点击舌面任意区域秒查脏腑与方药）</h2>
            <div style="font-size:13px;color:var(--text-muted);">${fmtRich(activeSys.desc)}</div>
          </div>
          <div class="chip-group">
            ${core.zoneSystems.map((sys) => `
              <button class="chip ${sys.id === activeSys.id ? 'active' : ''}" data-tg-zsys="${escHtml(sys.id)}">${escHtml(sys.name.split('（')[0])}</button>
            `).join('')}
          </div>
        </div>

        <div class="tg-zonemap-grid">
          <div class="tg-zonemap-canvas">
            ${tv ? tv.renderInteractiveZoneMapSvg(activeSys, activeZone.id) : ''}
          </div>
          <div class="tg-zonemap-detail">
            <div class="chip-group" style="margin-bottom:12px;">
              ${activeSys.zones.map((z) => `
                <button class="chip ${z.id === activeZone.id ? 'active' : ''}" data-tongue-zone="${escHtml(z.id)}">${escHtml(z.label)}</button>
              `).join('')}
            </div>
            <div class="tg-zone-card">
              <h3 style="margin:0 0 10px;font-size:18px;color:#7c2d12;">📍 ${escHtml(activeZone.label)}</h3>
              <div class="tg-zone-row"><strong>对应脏腑：</strong>${fmtRich(activeZone.organs)}</div>
              <div class="tg-zone-row"><strong>循行经络：</strong>${fmtRich(activeZone.meridians)}</div>
              <div class="tg-zone-row"><strong>常见临床舌象与病机：</strong>${fmtRich(activeZone.signs)}</div>
              <div class="tg-zone-row" style="background:rgba(27,67,50,0.06);padding:8px 10px;border-radius:8px;"><strong>📜 经典选方参考方向：</strong>${fmtRich(activeZone.formulas)}</div>
              ${activeZone.id === 'sublingual' ? `
                <div style="margin-top:10px;">
                  <button class="btn-primary btn-tcm" style="font-size:12.5px;padding:7px 14px;" data-tg-tab="coating" data-tg-coatsub="sublingual">查看舌下络脉 0–Ⅲ 度四级写实分级图 →</button>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </section>

      <!-- 标准望舌六步流程 + 经络原理 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 12px;font-size:20px;color:#7c2d12;">🧭 专业中医「标准望舌六步法」（做对顺序才不看走眼）</h2>
        <div class="tg-step-grid">
          ${core.principles.workflowSteps.map((s) => `
            <div class="tg-step-card">
              <div class="tg-step-num">${escHtml(s.step)}</div>
              <h4>${escHtml(s.title)}</h4>
              <p>${fmtRich(s.desc)}</p>
            </div>
          `).join('')}
        </div>

        <h3 style="margin:18px 0 10px;font-size:16.5px;color:#1b4332;">🔗 舌为什么能「照见五脏六腑」？（经络直通与名言原典）</h3>
        <div class="tg-meridian-grid">
          ${core.principles.meridianLinks.map((m) => `
            <div class="tg-meridian-item">
              <strong>${escHtml(m.organ)}</strong>
              <div class="tg-meridian-path">${escHtml(m.path)}</div>
              <div>${fmtRich(m.role)}</div>
            </div>
          `).join('')}
        </div>
        <div class="tg-quotes-strip">
          ${core.principles.quotes.map((q) => `
            <blockquote><strong>${escHtml(q.source)}：</strong>「${escHtml(q.text)}」</blockquote>
          `).join('')}
        </div>
      </section>

      <!-- 8 大望舌排雷与生理变异 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 10px;font-size:20px;color:#991b1b;">🛡️ 望舌入门必看「八大排雷清单」（染苔 · 光线 · 孕妇 · 先天变异）</h2>
        <div class="tg-pitfall-grid">
          ${core.pitfalls.map((p) => `
            <div class="tg-pitfall-card is-${escHtml(p.level)}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                <strong>${escHtml(p.title)}</strong>
                <span class="tg-cat-pill">${escHtml(p.tag)}</span>
              </div>
              <div style="font-size:13px;line-height:1.68;">${fmtRich(p.detail)}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  // ===================== 子馆 2：舌质全谱（舌神 · 12舌色 · 9舌形 · 8舌态） =====================
  function renderBodyTab(core, state) {
    const sub = state.tongueBodySub || 'all';
    const kw = (state.tongueKw || '').trim().toLowerCase();

    const sections = [
      { id: 'spirit', label: `✨ 舌神荣枯 (${core.tongueSpirits.length})`, items: core.tongueSpirits.map((x) => ({ ...x, group: '舌神判生死', visualId: x.id })) },
      { id: 'color', label: `🎨 12 大舌色 (${core.tongueColors.length})`, items: core.tongueColors.map((x) => ({ ...x, visualId: x.id })) },
      { id: 'shape', label: `📐 9 大舌形 (${core.tongueShapes.length})`, items: core.tongueShapes.map((x) => ({ ...x, group: '舌形辨虚实', visualId: x.id })) },
      { id: 'state', label: `⚡ 8 大舌态与急症 (${core.tongueStates.length})`, items: core.tongueStates.map((x) => ({ ...x, group: '舌态动风危候', visualId: x.id })) }
    ];

    let list = sub === 'all'
      ? sections.flatMap((s) => s.items)
      : (sections.find((s) => s.id === sub)?.items || []);

    if (kw) {
      list = sections.flatMap((s) => s.items).filter((x) =>
        [x.name, x.group, x.eyeCue, x.mechanism, x.diff, x.remedy, x.action, x.redFlag].join(' ').toLowerCase().includes(kw)
      );
    }

    return `
      <section class="meridian-article-card">
        <div class="tg-toolbar">
          <div class="chip-group">
            <button class="chip ${sub === 'all' && !kw ? 'active' : ''}" data-tg-bodysub="all">全部舌质 (${sections.reduce((a, b) => a + b.items.length, 0)})</button>
            ${sections.map((s) => `
              <button class="chip ${sub === s.id && !kw ? 'active' : ''}" data-tg-bodysub="${escHtml(s.id)}">${escHtml(s.label)}</button>
            `).join('')}
          </div>
          <input id="tongueSearchInput" class="inline-input" style="min-width:240px;" type="text" value="${escHtml(state.tongueKw || '')}" placeholder="搜舌质：齿痕、裂纹、歪斜、绛舌、瘀斑、芒刺..." />
        </div>
        <div style="font-size:12.6px;color:var(--text-muted);margin-bottom:14px;">
          💡 <strong>总纲记住两句话</strong>：《医门棒喝》「观舌本（舌质），可验其阴阳虚实」；《辨舌指南》「舌质坚敛苍老主实，浮胖娇嫩主虚；红活有神则生，枯暗无神则凶」。点击任意左侧写实图可全屏灯箱放大！
        </div>
        <div class="tg-card-stack">
          ${list.length ? list.map((item) => renderStandardTongueCard(item)).join('') : `<div class="info-card">未找到匹配「${escHtml(state.tongueKw)}」的舌质条目，请换个关键词试试。</div>`}
        </div>
      </section>
    `;
  }

  // ===================== 子馆 3：舌苔全谱 × 舌下络脉 0–Ⅲ 度 × 质苔矛盾与疗效追踪 =====================
  function renderCoatingTab(coat, state) {
    const sub = state.tongueCoatSub || 'textures';
    const tv = window.TONGUE_VISUALS;

    let inner = '';
    if (sub === 'textures') {
      inner = `
        <div class="tg-callout-box">
          <strong>🌱 ${escHtml(coat.corePrinciple.title)}</strong>
          <p style="margin:6px 0 10px;font-size:13.3px;line-height:1.7;">${fmtRich(coat.corePrinciple.summary)}</p>
          <div class="tg-keydiv-grid">
            ${coat.corePrinciple.keyDivisions.map((d) => `
              <div class="tg-keydiv-item"><strong>${escHtml(d.dim)}</strong><span>${escHtml(d.tests)}</span></div>
            `).join('')}
          </div>
        </div>
        <div class="tg-card-stack">
          ${coat.coatTextures.map((t) => renderStandardTongueCard(t, t.visualId)).join('')}
        </div>
      `;
    } else if (sub === 'colors') {
      inner = `
        <div class="tg-callout-box">
          <strong>🎨 苔色三大生死反直觉警句</strong>：
          ① <strong>白苔不全是寒</strong>（积粉苔主瘟疫热毒、白燥裂主暴热伤津）；
          ② <strong>黄苔不全是热</strong>（淡黄水滑配淡胖齿痕＝阳虚寒湿陷阱！）；
          ③ <strong>灰黑苔分冰火两极</strong>（焦黑燥裂＋红绛＝热极津枯；灰黑水滑＋淡胖＝阳虚寒盛，严禁清下！）。
        </div>
        <div class="tg-card-stack">
          ${coat.coatColors.map((c) => renderStandardTongueCard(c, c.visualId)).join('')}
        </div>
      `;
    } else if (sub === 'sublingual') {
      const sg = coat.sublingualGuide;
      inner = `
        <div class="tg-callout-box">
          <div><strong>🔎 舌下络脉检查解剖与「红蓝铅笔芯」自测法</strong></div>
          <div style="margin-top:6px;font-size:13.2px;line-height:1.7;">${fmtRich(sg.anatomyNote)}</div>
          <div style="margin-top:6px;font-size:13.2px;line-height:1.7;">${fmtRich(sg.measureTip)}</div>
          <div style="margin-top:6px;font-size:13.2px;line-height:1.7;">${fmtRich(sg.earlyScreenNote)}</div>
        </div>
        <div class="tg-sublingual-grid">
          ${sg.grades.map((g) => `
            <article class="tg-subl-card is-${escHtml(g.level)}">
              <div class="tg-card-visual" style="width:100%;" data-tg-zoom="${escHtml(g.visualId)}" data-tg-zoom-title="舌下络脉 ${escHtml(g.grade)}" data-tg-zoom-cap="${escHtml(g.clinical)}">
                ${tv ? tv.renderTongueVisualSvg(g.visualId) : ''}
                <span class="tg-zoom-hint">🔍 放大细看</span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin:8px 0 6px;">
                <strong style="font-size:15.5px;color:#581c87;">${escHtml(g.grade)}</strong>
                ${levelBadge(g.level)}
              </div>
              <ul class="tg-subl-list">
                <li><strong>长度：</strong>${fmtRich(g.length)}</li>
                <li><strong>粗细：</strong>${fmtRich(g.diameter)}</li>
                <li><strong>颜色：</strong>${fmtRich(g.color)}</li>
                <li><strong>形态：</strong>${fmtRich(g.shape)}</li>
                <li><strong>结节/细络：</strong>${fmtRich(g.nodules)}</li>
              </ul>
              <div class="tg-symp-line" style="margin-top:8px;"><strong>临床早筛提示：</strong>${fmtRich(g.clinical)}</div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      inner = `
        <div class="tg-callout-box">
          <strong>⚖️ 质苔反向矛盾总律</strong>：${fmtRich(coat.contradictionRules.goldenRule)}
        </div>
        <div class="tg-card-stack" style="margin-bottom:20px;">
          ${coat.contradictionRules.pairs.map((p) => `
            <article class="tg-dual-card">
              ${renderVisualThumb(p.visualId, p.combo, p.essence)}
              <div class="tg-card-body">
                <div class="tg-card-head">
                  <h3 style="margin:0;font-size:16.5px;color:#7c2d12;">${escHtml(p.combo)}</h3>
                  <span class="tg-badge tg-badge-warn">反向矛盾必辨</span>
                </div>
                <div class="tg-symp-line" style="margin-top:0;margin-bottom:8px;"><strong>🎯 本质诊断：</strong>${fmtRich(p.essence)}</div>
                <div class="tg-four-grid" style="grid-template-columns:1fr 1fr;">
                  <div class="tg-mini-cell">
                    <div class="tg-mini-k">🧬 矛盾拆解（正气 vs 病邪）</div>
                    <div class="tg-mini-v">${fmtRich(p.analysis)}</div>
                  </div>
                  <div class="tg-mini-cell">
                    <div class="tg-mini-k">🧭 标本缓急治则</div>
                    <div class="tg-mini-v">${fmtRich(p.strategy)}</div>
                  </div>
                </div>
              </div>
            </article>
          `).join('')}
        </div>

        <h3 style="margin:0 0 10px;font-size:18px;color:#1b4332;">📈 服药调理「舌象动态追踪表」（一眼看出调对了还是吃反了）</h3>
        <div class="table-wrap">
          <table class="med-table">
            <thead><tr><th>舌象动态变化</th><th>转归定性</th><th>临床解析与下一步对策</th></tr></thead>
            <tbody>
              ${coat.dynamicTracking.map((row) => `
                <tr>
                  <td><strong>${fmtRich(row.change)}</strong></td>
                  <td>${levelBadge(row.level)}<div style="font-weight:700;margin-top:4px;font-size:12.5px;">${escHtml(row.meaning)}</div></td>
                  <td>${fmtRich(row.detail)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <section class="meridian-article-card">
        <div class="chip-group" style="margin-bottom:14px;">
          <button class="chip ${sub === 'textures' ? 'active' : ''}" data-tg-coatsub="textures">🌫️ 苔质全谱（厚薄/润燥/腻腐/剥落/真假）</button>
          <button class="chip ${sub === 'colors' ? 'active' : ''}" data-tg-coatsub="colors">🎨 苔色全谱（白7 · 黄7 · 灰黑4）</button>
          <button class="chip ${sub === 'sublingual' ? 'active' : ''}" data-tg-coatsub="sublingual">🩸 舌下络脉 0–Ⅲ 度早筛</button>
          <button class="chip ${sub === 'contradiction' ? 'active' : ''}" data-tg-coatsub="contradiction">⚖️ 8大质苔矛盾 × 疗效追踪</button>
        </div>
        ${inner}
      </section>
    `;
  }

  // ===================== 子馆 4：18 大复合实战 × 罗大伦/杨春虎心法 × 30 方舌象方证速查 =====================
  function renderClinicalTab(clin, state) {
    const sub = state.tongueClinSub || 'models';
    const cat = state.tongueClinCat || '全部';
    const kw = (state.tongueClinKw || '').trim().toLowerCase();

    let inner = '';
    if (sub === 'models') {
      const cats = ['全部', ...Array.from(new Set(clin.clinicalModels.map((m) => m.category)))];
      const filtered = clin.clinicalModels.filter((m) => {
        if (cat !== '全部' && m.category !== cat) return false;
        if (kw && ![m.name, m.category, m.eyeCue, m.symptoms, m.mechanism, m.remedy, m.pitfall, m.redFlag].join(' ').toLowerCase().includes(kw)) return false;
        return true;
      });
      inner = `
        <div class="tg-toolbar">
          <div class="chip-group">
            ${cats.map((c) => `<button class="chip ${cat === c ? 'active' : ''}" data-tg-clincat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
          </div>
          <input id="tongueClinSearchInput" class="inline-input" style="min-width:240px;" type="text" value="${escHtml(state.tongueClinKw || '')}" placeholder="搜复合舌象：尖尖舌、唾液线、湿裹瘀、上热下寒..." />
        </div>
        <div class="tg-card-stack">
          ${filtered.length ? filtered.map((m) => renderStandardTongueCard(m, m.visualId)).join('') : `<div class="info-card">未找到匹配的复合舌象模型。</div>`}
        </div>
      `;
    } else if (sub === 'masters') {
      const luo = clin.masterSchools.luoDalun;
      const yang = clin.masterSchools.yangChunhu;
      inner = `
        <div class="tg-masters-grid">
          <div class="tg-master-col">
            <span class="home-meridian-kicker">📘 体质 × 状态双层读舌派</span>
            <h3 style="margin:4px 0 8px;color:#1b4332;">${escHtml(luo.title)}</h3>
            <p style="font-size:13.3px;line-height:1.7;margin:0 0 12px;">${fmtRich(luo.corePhilosophy)}</p>
            ${luo.highlights.map((h) => `
              <div class="tg-master-item">
                <strong>${escHtml(h.title)}</strong>
                <div>${fmtRich(h.content)}</div>
              </div>
            `).join('')}
          </div>
          <div class="tg-master-col">
            <span class="home-meridian-kicker">🎯 区域微征象 × 经方映射派</span>
            <h3 style="margin:4px 0 8px;color:#7c2d12;">${escHtml(yang.title)}</h3>
            <p style="font-size:13.3px;line-height:1.7;margin:0 0 12px;">${fmtRich(yang.corePhilosophy)}</p>
            ${yang.highlights.map((h) => `
              <div class="tg-master-item">
                <strong>${escHtml(h.title)}</strong>
                <div>${fmtRich(h.content)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      const fList = clin.formulaMappings.filter((f) => {
        if (!kw) return true;
        return [f.formula, f.cat, f.tongue, f.keyCue, f.caution].join(' ').toLowerCase().includes(kw);
      });
      inner = `
        <div class="tg-toolbar">
          <div style="font-size:13px;color:var(--text-muted);">📜 精选 <strong>30 首仲景经方与经典时方</strong>「见此舌象→对应方证」速查（仅供学术辨证学习，抓药请遵执业中医师）。</div>
          <input id="tongueClinSearchInput" class="inline-input" style="min-width:240px;" type="text" value="${escHtml(state.tongueClinKw || '')}" placeholder="搜方名/舌象：半夏泻心、三仁汤、血府、齿痕、黄腻..." />
        </div>
        <div class="table-wrap">
          <table class="med-table">
            <thead><tr><th>经典方剂</th><th>治法分类</th><th>核心对应舌象</th><th>典型伴随抓手</th><th>禁忌与避坑</th></tr></thead>
            <tbody>
              ${fList.map((f) => `
                <tr>
                  <td><strong style="color:#7c2d12;">${escHtml(f.formula)}</strong></td>
                  <td><span class="tg-cat-pill">${escHtml(f.cat)}</span></td>
                  <td><strong>${fmtRich(f.tongue)}</strong></td>
                  <td>${fmtRich(f.keyCue)}</td>
                  <td style="color:#991b1b;">${fmtRich(f.caution)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div style="margin-top:12px;">
          <button class="btn-outline" data-go-classics="jingfang">📜 前往仲景 112 首经方实战总馆深度查阅剂量与原条文 →</button>
        </div>
      `;
    }

    return `
      <section class="meridian-article-card">
        <div class="chip-group" style="margin-bottom:14px;">
          <button class="chip ${sub === 'models' ? 'active' : ''}" data-tg-clinsub="models">🎯 18 大高频复合舌象模型</button>
          <button class="chip ${sub === 'masters' ? 'active' : ''}" data-tg-clinsub="masters">🏅 罗大伦 × 杨春虎独门心法对照</button>
          <button class="chip ${sub === 'formulas' ? 'active' : ''}" data-tg-clinsub="formulas">📜 30 首经典方剂「舌象—方证」速查表</button>
        </div>
        ${inner}
      </section>
    `;
  }

  // ===================== 新增子馆：10 组同屏真图 PK · 8 大口腔黏膜病 · 稀缺舌象补遗 =====================
  function renderCompareAndOralTab(comp, state) {
    if (!comp) return `<div class="info-card">终极鉴别图谱数据加载中…</div>`;
    const sub = state.tongueCompSub || 'pk';

    let inner = '';
    if (sub === 'pk') {
      inner = `
        <div class="tg-callout-box">
          <strong>⚔️ 为什么「左右同屏真图 PK」学舌诊快 3 倍？</strong> 临床最容易把血虚与阳虚、实热与阴虚、腐苔与鹅口疮、黄腻湿热与黄滑寒湿、黑毛舌与病态黑苔、扁平苔藓与口腔白斑看反！下方 <strong>10 组真实医院临床实拍 1 对 1 同屏摆开</strong>，一眼练出老中医眼力（点任意真图可灯箱放大）。
        </div>
        <div class="tg-card-stack">
          ${(comp.comparePairs || []).map((pk) => `
            <article class="tg-pk-card">
              <div class="tg-card-head" style="margin-bottom:10px;">
                <h3 style="margin:0;font-size:16px;color:#7c2d12;">${escHtml(pk.title)}</h3>
                <span class="tg-badge tg-badge-warn">${escHtml(pk.tag)}</span>
              </div>
              <div class="tg-pk-grid">
                <div class="tg-pk-side">
                  ${renderVisualThumb(pk.left.visualId, pk.left.name, pk.left.cue)}
                  <div class="tg-pk-text">
                    <strong style="color:#1b4332;font-size:14.2px;">◀ ${escHtml(pk.left.name)}</strong>
                    <p>${fmtRich(pk.left.cue)}</p>
                  </div>
                </div>
                <div class="tg-pk-vs">VS</div>
                <div class="tg-pk-side">
                  ${renderVisualThumb(pk.right.visualId, pk.right.name, pk.right.cue)}
                  <div class="tg-pk-text">
                    <strong style="color:#9f1239;font-size:14.2px;">▶ ${escHtml(pk.right.name)}</strong>
                    <p>${fmtRich(pk.right.cue)}</p>
                  </div>
                </div>
              </div>
              <div class="tg-symp-line" style="margin-top:10px;">${fmtRich(pk.keyDiff)}</div>
            </article>
          `).join('')}
        </div>
      `;
    } else if (sub === 'oral') {
      inner = `
        <div class="tg-callout-box">
          <strong>🦷 中西医打通必看：很多照镜子吓坏人的「舌头异物/白斑/灼痛」，其实是现代口腔黏膜常见情况！</strong>（包含最常见的「舌根人字形正常轮廓乳头」定心丸，以及口腔白斑、扁平苔藓、正中菱形舌炎、灼口综合征、三类舌溃疡与良性黑毛舌一秒辨）。
        </div>
        <div class="tg-card-stack">
          ${(comp.oralDifferentials || []).map((od) => renderStandardTongueCard({
            name: od.name,
            group: '口腔黏膜鉴别',
            severity: od.severity,
            eyeCue: od.look,
            mechanism: od.truth,
            diff: od.tcmView,
            remedy: od.whenToSeeDoctor
          }, od.visualId)).join('')}
        </div>
      `;
    } else {
      inner = `
        <div class="tg-callout-box">
          <strong>💎 稀缺特殊舌象与康复真图补遗</strong>：补齐《中国舌诊大全》与古籍单列的「蓝舌」「白镜面舌」「黄瘀舌」以及「剥苔复生薄白新苔」临床真实康复对照图。
        </div>
        <div class="tg-card-stack">
          ${(comp.rarePatterns || []).map((r) => `
            <article class="tg-dual-card ${r.severity === 'danger' ? 'is-danger' : ''}">
              ${renderVisualThumb(r.visualId, r.name, r.detail)}
              <div class="tg-card-body">
                <div class="tg-card-head">
                  <h3>${escHtml(r.name)}</h3>
                  ${levelBadge(r.severity)}
                </div>
                <div style="font-size:13.4px;line-height:1.72;color:var(--text);">${fmtRich(r.detail)}</div>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    }

    return `
      <section class="meridian-article-card">
        <div class="chip-group" style="margin-bottom:14px;">
          <button class="chip ${sub === 'pk' ? 'active' : ''}" data-tg-compsub="pk">⚔️ 10 组最易混淆舌象 1对1 真图 PK</button>
          <button class="chip ${sub === 'oral' ? 'active' : ''}" data-tg-compsub="oral">🦷 8 大口腔黏膜病中西医鉴别（含轮廓乳头/白斑/灼口）</button>
          <button class="chip ${sub === 'rare' ? 'active' : ''}" data-tg-compsub="rare">💎 稀缺舌象补遗（蓝舌/白镜面/剥苔再生）</button>
        </div>
        ${inner}
      </section>
    `;
  }

  // ===================== 子馆 5：全人群（小儿 × 女性经带胎产 × 中老年5步防意外）× 10 大慢病雷达 =====================
  function renderSpecialTab(clin, comp, state) {
    const ped = clin.pediatricGuide;
    const sub = state.tongueSpecSub || 'pediatric'; // 'pediatric' | 'women' | 'elderly' | 'chronic'

    let inner = '';
    if (sub === 'pediatric') {
      inner = `
        <span class="home-meridian-kicker">👶 儿科望舌专篇 · 切忌拿成人标准套娃！</span>
        <h2 style="margin:4px 0 10px;font-size:20px;color:#1b4332;">小儿舌诊核心基准与四大高频舌象精辨</h2>
        <div class="tg-callout-box">${fmtRich(ped.baseline)}</div>
        <div class="tg-card-stack" style="margin-bottom:14px;">
          ${ped.cards.map((c) => renderStandardTongueCard({
            ...c,
            mechanism: c.symptoms,
            diff: c.action,
            remedy: '小儿脏腑娇嫩、传变迅速，调理重在饮食节制、推拿助运与及时识别急症红旗！'
          }, c.visualId)).join('')}
        </div>
        <div class="tg-extra-tips">
          <strong>📌 小儿舌诊三条极易忽略的专属心法：</strong>
          <ul>
            ${ped.extraTips.map((t) => `<li>${fmtRich(t)}</li>`).join('')}
          </ul>
        </div>
      `;
    } else if (sub === 'women' && comp && comp.womenGuide) {
      const wg = comp.womenGuide;
      inner = `
        <span class="home-meridian-kicker">👩 女性全生命周期望舌专篇 · 生理波动 vs 病理瘀热 · 孕期铁禁红线</span>
        <h2 style="margin:4px 0 12px;font-size:20px;color:#9f1239;">${escHtml(wg.title)}</h2>
        <div class="tg-lifecycle-grid">
          ${wg.stages.map((s) => `
            <article class="tg-lifecycle-card ${s.stage.includes('妊娠') ? 'is-danger' : ''}">
              <h3 style="margin:0 0 8px;font-size:16px;color:${s.stage.includes('妊娠') ? '#991b1b' : '#7c2d12'};">${escHtml(s.stage)}</h3>
              <div class="tg-zone-row"><strong>👁️ 常见舌象特征：</strong>${fmtRich(s.pattern)}</div>
              <div class="tg-zone-row"><strong>🧬 核心机理与辨识：</strong>${fmtRich(s.meaning)}</div>
              <div class="tg-symp-line" style="margin-top:6px;"><strong>💡 实操与避坑：</strong>${fmtRich(s.tip)}</div>
            </article>
          `).join('')}
        </div>
      `;
    } else if (sub === 'elderly' && comp && comp.elderlyChecklist) {
      const ec = comp.elderlyChecklist;
      inner = `
        <span class="home-meridian-kicker">👴 中老年居家健康守门员 · 1 分钟拍照留档早筛脑卒中/冠心病/贫血/口腔癌</span>
        <h2 style="margin:4px 0 8px;font-size:20px;color:#1e3a8a;">${escHtml(ec.title)}</h2>
        <div class="tg-callout-box">${fmtRich(ec.subtitle)}</div>
        <div class="tg-card-stack">
          ${ec.steps.map((st) => `
            <div class="tg-elderly-step">
              <div class="tg-step-num" style="font-size:13px;">${escHtml(st.no)}</div>
              <div style="font-size:14px;font-weight:700;margin-bottom:5px;color:var(--text);">🔍 查什么：${fmtRich(st.watch)}</div>
              <div class="tg-redflag-bar" style="margin-top:4px;">${fmtRich(st.redFlag)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      inner = `
        <span class="home-meridian-kicker">🏥 中西医协同边界 · 舌象是预警雷达，绝不替代现代影像与病理确诊</span>
        <h2 style="margin:4px 0 12px;font-size:20px;color:#1e3a8a;">10 大常见慢病与口腔病变舌象雷达表（源自临床观察汇总）</h2>
        <div class="table-wrap">
          <table class="med-table">
            <thead><tr><th>常见疾病 / 风险类别</th><th>高频特征舌象线索</th><th>中西医机制关联</th><th>现代医学规范排查建议</th></tr></thead>
            <tbody>
              ${clin.chronicRadar.map((r) => `
                <tr>
                  <td><strong>${escHtml(r.disease)}</strong></td>
                  <td>${fmtRich(r.tonguePattern)}</td>
                  <td>${fmtRich(r.modernLink)}</td>
                  <td style="color:#1e3a8a;">${fmtRich(r.checkup)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <section class="meridian-article-card">
        <div class="chip-group" style="margin-bottom:14px;">
          <button class="chip ${sub === 'pediatric' ? 'active' : ''}" data-tg-specsub="pediatric">👶 小儿舌诊专篇</button>
          <button class="chip ${sub === 'women' ? 'active' : ''}" data-tg-specsub="women">👩 女性经带胎产专篇</button>
          <button class="chip ${sub === 'elderly' ? 'active' : ''}" data-tg-specsub="elderly">👴 中老年防心脑5步自查</button>
          <button class="chip ${sub === 'chronic' ? 'active' : ''}" data-tg-specsub="chronic">🏥 10 大慢病与癌前雷达</button>
        </div>
        ${inner}
      </section>
    `;
  }

  // ===================== 子馆 6：历代 7 部古籍精华 × 11 大危候 × 歌诀 × 伤寒温病传变 =====================
  function renderClassicsTab(clin) {
    return `
      <section class="meridian-article-card">
        <span class="home-meridian-kicker">📚 汇通清代至民国七部传世舌诊原典 · 经方与温病望舌心法总览</span>
        <h2 style="margin:4px 0 12px;font-size:20px;color:#7c2d12;">历代七部传世舌诊原典心法与原文金句</h2>
        <div class="tg-classics-grid">
          ${clin.ancientClassics.map((b) => `
            <article class="ancient-book-card in-ima">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
                <div>
                  <strong style="font-size:16px;color:#7c2d12;">${escHtml(b.book)}</strong>
                  <div style="font-size:12px;color:var(--text-muted);">${escHtml(b.author)}</div>
                </div>
                <span class="ima-pill-badge">📜 传世原典</span>
              </div>
              <div style="font-size:13px;line-height:1.68;margin-bottom:6px;"><strong>核心贡献：</strong>${fmtRich(b.coreMethod)}</div>
              <blockquote class="tg-classic-quote">「${escHtml(b.quote)}」</blockquote>
              <div style="font-size:12.5px;color:#1b4332;margin-top:6px;"><strong>现代临床价值：</strong>${fmtRich(b.modernValue)}</div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="meridian-article-card">
        <h2 style="margin:0 0 10px;font-size:20px;color:#1b4332;">🔄 伤寒六经 × 温病卫气营血：外感病舌象四阶动态传变轴</h2>
        <div class="tg-timeline-grid">
          ${clin.diseaseProgression.map((st) => `
            <div class="tg-timeline-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                <strong style="color:#7c2d12;">${escHtml(st.stage)}</strong>
                <span class="tg-cat-pill">${escHtml(st.badge)}</span>
              </div>
              <div style="font-size:12.8px;line-height:1.65;margin-bottom:5px;"><strong>❄️ 伤寒（黄白分表里）：</strong>${fmtRich(st.shanghan)}</div>
              <div style="font-size:12.8px;line-height:1.65;"><strong>🔥 温病（绛白分营卫）：</strong>${fmtRich(st.wenbing)}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="meridian-article-card">
        <h2 style="margin:0 0 8px;font-size:20px;color:#991b1b;">🚨 历代古籍 11 种生死危重舌象铁律（附现代医学可治性解读）</h2>
        <p style="font-size:13px;color:var(--text-muted);margin:0 0 12px;">注：古籍所称「不治/死证」受限于古代无输液、抗生素与 ICU 条件；今天见此危舌意味着<strong>极高临床危重度，必须立刻送医抢救</strong>，《临症验舌法》亦言「即有百不一活之症，当作万有一生之想」。</p>
        <div class="table-wrap">
          <table class="med-table">
            <thead><tr><th>古籍危舌名</th><th>典型肉眼特征</th><th>古籍判语</th><th>现代临床含义与急救对策</th></tr></thead>
            <tbody>
              ${clin.criticalAncientSigns.map((s) => `
                <tr>
                  <td><strong style="color:#991b1b;">${escHtml(s.name)}</strong></td>
                  <td>${escHtml(s.look)}</td>
                  <td>${escHtml(s.ancientJudge)}</td>
                  <td>${fmtRich(s.modernNote)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="meridian-article-card">
        <h2 style="margin:0 0 12px;font-size:20px;color:#7c2d12;">🎵 六首传世必背望舌经典歌诀</h2>
        <div class="tg-verses-grid">
          ${clin.classicVerses.map((v) => `
            <div class="tg-verse-card">
              <strong style="color:#7c2d12;font-size:14.5px;">${escHtml(v.title)}</strong>
              <div class="tg-verse-text">${escHtml(v.text)}</div>
              <div style="font-size:12.5px;color:var(--text-muted);margin-top:6px;">💡 ${fmtRich(v.note)}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  // ===================== 子馆 7：四维写实互动模拟 × 12 题看图辨舌练眼考场 × 28脉直连 =====================
  function renderLabAndQuizTab(ctx, clin) {
    const { DATA, state } = ctx;
    const lab = DATA.tonguePulseLab;
    const tv = window.TONGUE_VISUALS;
    const sub = state.tongueLabSub || 'sim'; // 'sim' | 'quiz' | 'pulse'

    let inner = '';
    if (sub === 'sim' && lab) {
      const cObj = (lab.tongueColors || []).find((x) => x.id === state.tongueColor) || (lab.tongueColors || [])[1];
      const sObj = (lab.tongueShapes || []).find((x) => x.id === state.tongueShape) || (lab.tongueShapes || [])[0];
      const ccObj = (lab.coatColors || []).find((x) => x.id === state.coatColor) || (lab.coatColors || [])[0];
      const ctObj = (lab.coatTextures || []).find((x) => x.id === state.coatTexture) || (lab.coatTextures || [])[0];

      const scored = (lab.diagnosisProfiles || []).map((pf) => {
        let sc = 0;
        if ((pf.matchColors || []).includes(cObj && cObj.id)) sc += 3;
        if ((pf.matchShapes || []).includes(sObj && sObj.id)) sc += 3;
        if ((pf.matchCoatColors || []).includes(ccObj && ccObj.id)) sc += 2.5;
        if ((pf.matchCoatTextures || []).includes(ctObj && ctObj.id)) sc += 2.5;
        return { ...pf, score: sc };
      }).sort((a, b) => b.score - a.score);
      const topMatches = scored.slice(0, 2);

      const cap = `${cObj?.name || ''} · ${sObj?.name || ''} · ${ccObj?.name || ''}`;
      inner = `
        <section class="tongue-lab-stage">
          <div class="tongue-canvas-box">
            ${tv ? tv.renderLive4DNetterSvg(cObj?.id, sObj?.id, ccObj?.id, ctObj?.id, cap) : ''}
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:8px;line-height:1.6;">
              <div><strong>当前组合：</strong>${escHtml(cObj?.name)} ＋ ${escHtml(sObj?.name)} ＋ ${escHtml(ccObj?.name)} ＋ ${escHtml(ctObj?.name)}</div>
              <div style="margin-top:4px;font-size:11.8px;">📷 已全面升级为 <strong>真实临床医院实拍舌象实时匹配</strong>（零手绘模仿）！自然日光餐前对照最准。</div>
            </div>
          </div>
          <div>
            <div class="tongue-picker-group">
              <div class="tongue-picker-title">1. 点选舌质颜色（气血寒热）</div>
              <div class="chip-group">
                ${(lab.tongueColors || []).map((x) => `<button class="chip ${cObj && x.id === cObj.id ? 'active' : ''}" data-tongue-color="${escHtml(x.id)}"><span class="swatch-dot" style="background:${escHtml(x.hex)};"></span>${escHtml(x.name)}</button>`).join('')}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(cObj?.meaning)}</div>
            </div>
            <div class="tongue-picker-group">
              <div class="tongue-picker-title">2. 点选舌形特征（虚实水湿瘀血）</div>
              <div class="chip-group">
                ${(lab.tongueShapes || []).map((x) => `<button class="chip ${sObj && x.id === sObj.id ? 'active' : ''}" data-tongue-shape="${escHtml(x.id)}">${escHtml(x.name)}</button>`).join('')}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(sObj?.meaning)}</div>
            </div>
            <div class="tongue-picker-group">
              <div class="tongue-picker-title">3. 点选舌苔颜色（邪气性质与化热）</div>
              <div class="chip-group">
                ${(lab.coatColors || []).map((x) => `<button class="chip ${ccObj && x.id === ccObj.id ? 'active' : ''}" data-coat-color="${escHtml(x.id)}"><span class="swatch-dot" style="background:${escHtml(x.hex)};"></span>${escHtml(x.name)}</button>`).join('')}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(ccObj?.meaning)}</div>
            </div>
            <div class="tongue-picker-group" style="margin-bottom:0;">
              <div class="tongue-picker-title">4. 点选舌苔质地（津液胃气湿浊）</div>
              <div class="chip-group">
                ${(lab.coatTextures || []).map((x) => `<button class="chip ${ctObj && x.id === ctObj.id ? 'active' : ''}" data-coat-tex="${escHtml(x.id)}">${escHtml(x.name)}</button>`).join('')}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(ctObj?.meaning)}</div>
            </div>
          </div>
        </section>

        <h3 style="margin:16px 0 10px;font-size:18px;color:#1b4332;">🔍 实时四维舌象智能辨析结果（最匹配前 2 种复合倾向）</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:16px;">
          ${topMatches.map((pf, idx) => `
            <div class="acu-361-card ${idx === 0 ? 'is-special' : ''}">
              <div class="acu-card-head">
                <div class="acu-card-title">
                  <span class="acu-code-badge" style="background:${idx === 0 ? '#1b4332' : '#64748b'};">${idx === 0 ? '主推匹配' : '次选参考'}</span>
                  <span class="acu-name-zh">${escHtml(pf.name)}</span>
                </div>
                <span class="acu-region-pill">${escHtml(pf.badge)}</span>
              </div>
              <div class="acu-row"><strong>【病机剖析】</strong>${fmtRich(pf.mechanism)}</div>
              <div class="acu-row"><strong>【常见伴随】</strong>${fmtRich(pf.commonSymptoms)}</div>
              <div class="acu-pair-row"><strong>🍵 饮食起居：</strong>${fmtRich(pf.dietAdvice)}</div>
              <div class="acu-row"><strong>📜 关联方药：</strong>${fmtRich(pf.suggestedFormulas)}</div>
              <div class="acu-row"><strong>🧭 关联穴位：</strong>${fmtRich(pf.suggestedPoints)}</div>
              <div class="acu-method-box has-danger"><strong>⚠ 现代医学红灯：</strong>${fmtRich(pf.redFlag)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (sub === 'quiz') {
      const qs = clin.visualQuiz || [];
      const ansMap = state.tongueQuizAns || {};
      const answeredCount = Object.keys(ansMap).length;
      const rightCount = qs.filter((q) => ansMap[q.id] === q.answer).length;

      inner = `
        <div class="tg-quiz-banner">
          <div>
            <strong style="font-size:16px;color:#7c2d12;">🎓 看图辨舌实战练眼考场（共 ${qs.length} 题 · 专考临床最容易看走眼的坑！）</strong>
            <div style="font-size:12.8px;color:var(--text-muted);margin-top:3px;">当前进度：已答 <strong>${answeredCount}/${qs.length}</strong> 题 ｜ 答对 <strong style="color:#15803d;">${rightCount}</strong> 题</div>
          </div>
          <button class="btn-outline" style="font-size:12.5px;" data-tg-quiz-reset="1">🔄 清空重测</button>
        </div>
        <div class="tg-quiz-grid">
          ${qs.map((q, idx) => {
            const picked = ansMap[q.id];
            const hasPicked = typeof picked === 'number';
            return `
              <article class="tg-quiz-card">
                <div class="tg-quiz-top">
                  <div style="width:170px;flex-shrink:0;">
                    ${renderVisualThumb(q.visualId, `第 ${idx + 1} 题舌象`, '点击放大仔细辨识')}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div class="tg-quiz-qtitle"><strong>第 ${idx + 1} 题：</strong>${escHtml(q.prompt)}</div>
                    <div class="tg-quiz-opts">
                      ${q.options.map((opt, oi) => {
                        let cls = '';
                        if (hasPicked) {
                          if (oi === q.answer) cls = 'is-correct';
                          else if (oi === picked) cls = 'is-wrong';
                        }
                        return `<button class="tg-quiz-opt ${cls}" data-tg-quiz-q="${escHtml(q.id)}" data-tg-quiz-opt="${oi}">${String.fromCharCode(65 + oi)}. ${escHtml(opt)}</button>`;
                      }).join('')}
                    </div>
                  </div>
                </div>
                ${hasPicked ? `
                  <div class="tg-quiz-explain ${picked === q.answer ? 'is-ok' : 'is-err'}">
                    <strong>${picked === q.answer ? '✅ 辨识精准！' : `❌ 正确答案选 ${String.fromCharCode(65 + q.answer)}：`}</strong>
                    ${fmtRich(q.explain)}
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (lab) {
      const pulseCats = ['全部', ...Array.from(new Set((lab.pulsePairs || []).map((p) => p.category)))];
      const filteredPulses = (lab.pulsePairs || []).filter((p) => (state.pulseCat || '全部') === '全部' || p.category === state.pulseCat);
      inner = `
        <h3 style="margin:0 0 8px;font-size:18px;color:#7c2d12;">🩺 舌脉合参：28 脉成对指感精辨（共 ${(lab.pulsePairs || []).length} 组易混脉象）</h3>
        <div class="chip-group" style="margin-bottom:14px;">
          ${pulseCats.map((pc) => `<button class="chip ${(state.pulseCat || '全部') === pc ? 'active' : ''}" data-pulse-cat="${escHtml(pc)}">${escHtml(pc)}</button>`).join('')}
        </div>
        <div class="pulse-pair-grid">
          ${filteredPulses.map((p) => `
            <div class="pulse-pair-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="font-size:15px;color:#7c2d12;">${escHtml(p.pairTitle)}</strong>
                <span class="badge">${escHtml(p.category)}</span>
              </div>
              <div class="pulse-vs-cols">
                <div class="pulse-side">
                  <strong style="color:#1b4332;font-size:13.5px;">${escHtml(p.left?.name)}</strong>
                  <div style="margin-top:4px;"><strong>指感：</strong>${fmtRich(p.left?.fingerFeel)}</div>
                  <div style="margin-top:3px;color:var(--text-muted);"><strong>主病：</strong>${fmtRich(p.left?.mainDisease)}</div>
                </div>
                <div class="pulse-side">
                  <strong style="color:#1e3a8a;font-size:13.5px;">${escHtml(p.right?.name)}</strong>
                  <div style="margin-top:4px;"><strong>指感：</strong>${fmtRich(p.right?.fingerFeel)}</div>
                  <div style="margin-top:3px;color:var(--text-muted);"><strong>主病：</strong>${fmtRich(p.right?.mainDisease)}</div>
                </div>
              </div>
              ${p.third ? `<div class="pulse-side" style="margin-bottom:8px;"><strong style="color:#9a3412;">${escHtml(p.third.name)}</strong> — ${fmtRich(p.third.fingerFeel)} ｜ ${fmtRich(p.third.mainDisease)}</div>` : ''}
              <div class="acu-pair-row" style="margin-bottom:6px;"><strong>👆 一秒区分：</strong>${fmtRich(p.keyDiff)}</div>
              <div style="font-size:12.2px;color:#991b1b;"><strong>💓 现代循环参考：</strong>${fmtRich(p.modernLink)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <section class="meridian-article-card">
        <div class="chip-group" style="margin-bottom:14px;">
          <button class="chip ${sub === 'sim' ? 'active' : ''}" data-tg-labsub="sim">🧪 四维写实舌象模拟器</button>
          <button class="chip ${sub === 'quiz' ? 'active' : ''}" data-tg-labsub="quiz">🎓 看图辨舌 12 题练眼考场</button>
          <button class="chip ${sub === 'pulse' ? 'active' : ''}" data-tg-labsub="pulse">🩺 舌脉合参 · 28 脉成对指感</button>
        </div>
        ${inner}
      </section>
    `;
  }

  // ===================== 主渲染入口 =====================
  function renderTongueView(ctx) {
    const core = window.TONGUE_ATLAS_CORE;
    const coat = window.TONGUE_ATLAS_COATING;
    const clin = window.TONGUE_ATLAS_CLINICAL;
    const comp = window.TONGUE_ATLAS_COMPLETE;
    if (!core || !coat || !clin) {
      return `<div class="info-card">👅 中医舌诊全图谱总馆数据库正在按需载入，请稍候…</div>`;
    }

    const { state } = ctx;
    const tab = state.tongueTab || 'overview';

    const tabs = [
      { id: 'overview', label: '🗺️ 总纲 · 九宫 · 排雷' },
      { id: 'body', label: '👅 舌质全谱 (32)' },
      { id: 'coating', label: '🌫️ 舌苔 × 舌下络脉' },
      { id: 'compare', label: '⚔️ 10组真图PK · 8大口腔病' },
      { id: 'clinical', label: '🎯 18复合实战 & 30方' },
      { id: 'special', label: '👨‍👩‍👧 小儿/女性/中老年/慢病' },
      { id: 'classics', label: '📜 7部古籍 · 危候 · 歌诀' },
      { id: 'lab', label: '🧪 互动模拟 & 12题考场' }
    ];

    let contentHtml = '';
    if (tab === 'overview') contentHtml = renderOverviewTab(core, state);
    else if (tab === 'body') contentHtml = renderBodyTab(core, state);
    else if (tab === 'coating') contentHtml = renderCoatingTab(coat, state);
    else if (tab === 'compare') contentHtml = renderCompareAndOralTab(comp, state);
    else if (tab === 'clinical') contentHtml = renderClinicalTab(clin, state);
    else if (tab === 'special') contentHtml = renderSpecialTab(clin, comp, state);
    else if (tab === 'classics') contentHtml = renderClassicsTab(clin);
    else contentHtml = renderLabAndQuizTab(ctx, clin);

    return `
      <section class="tg-hero-banner">
        <div class="tg-hero-inner">
          <div class="tg-hero-kicker">👅 独立王牌专馆 · 真实医院临床实拍舌象 × 历代传世舌诊原典全景集成</div>
          <h1>${escHtml(core.meta.title)}</h1>
          <p>${escHtml(core.meta.subtitle)}</p>
          <div class="tg-hero-stats">
            <span>📷 41幅真实临床实拍（零模仿）</span>
            <span>⚔️ 10组易混同屏真图PK</span>
            <span>🦷 8大口腔黏膜病鉴别</span>
            <span>🩸 真实舌下络脉 0–Ⅲ 度早筛</span>
            <span>👨‍👩‍👧 小儿/女性/中老年全周期</span>
            <span>🎯 18复合模型 × 30方证</span>
            <span>🎓 12题真图练眼考场</span>
          </div>
        </div>
      </section>

      <nav class="tg-subnav" aria-label="舌诊总馆分馆导航">
        ${tabs.map((t) => `
          <button class="tg-subnav-btn ${tab === t.id ? 'active' : ''}" data-tg-tab="${escHtml(t.id)}">${escHtml(t.label)}</button>
        `).join('')}
      </nav>

      <div class="tg-view-body">
        ${contentHtml}
      </div>

      <div class="tg-disclaimer-foot">
        <strong>⚕️ 临床安全边界声明：</strong>${escHtml(core.meta.disclaimer)}
      </div>
    `;
  }

  window.TONGUE_ENGINE = {
    renderTongueView
  };
})();
