// 岐黄 · 协和 医学全科图文典藏 — 👅 中医舌诊全图谱总馆引擎 (v4.00 极简马卡龙轻读卡片 × 必要实拍对照 × 零删字完整保留)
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
    if (Array.isArray(str)) return str.map((s) => fmtRich(s)).join('<br/>');
    return String(str || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function shortSentence(str, prefix, maxLen = 40) {
    const clean = String(str || '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const first = clean.split(/[。！？；]/)[0] || clean;
    const clipped = first.length > maxLen ? first.slice(0, maxLen - 1) + '…' : first;
    return prefix ? `<strong>${escHtml(prefix)}：</strong>${escHtml(clipped)}` : escHtml(clipped);
  }

  function renderVisualThumb(visualId, title, caption) {
    const tv = window.TONGUE_VISUALS;
    const media = tv ? tv.renderTongueVisualSvg(visualId, { caption: title }) : '';
    return `
      <div class="tg-card-visual tg-visual-clean" data-tg-zoom="${escHtml(visualId)}" data-tg-zoom-title="${escHtml(title)}" data-tg-zoom-cap="${escHtml(caption || '')}" title="点击放大实拍图">
        ${media}
      </div>
    `;
  }

  // 核心轻读卡片：柔色马卡龙顶栏 + 3~4 条短句要点 + 干净实拍缩略（必要时）+ 零删字完整解析抽屉
  function renderStandardTongueCard(item, visualIdOverride, idx = 0) {
    const vid = visualIdOverride || item.visualId || item.id;
    const theme = PASTEL[idx % PASTEL.length];
    const bullets = [];
    if (item.eyeCue) bullets.push(shortSentence(item.eyeCue, '看点', 42));
    if (item.mechanism) bullets.push(shortSentence(item.mechanism, '病机', 42));
    if (item.diff || item.pitfall) bullets.push(shortSentence(item.diff || item.pitfall, '鉴别', 42));
    if (item.remedy || item.action) bullets.push(shortSentence(item.remedy || item.action, '调理', 42));
    if (item.redFlag && bullets.length < 4) bullets.push(shortSentence(item.redFlag, '就医提示', 40));

    const badgeText = item.severity === 'danger' ? '重点警示' : (item.group || item.family || item.category || '');
    const rawHtml = `
      <div class="p-raw-detail-list">
        ${item.eyeCue ? `<div><strong>👁️ 肉眼抓手：</strong>${fmtRich(item.eyeCue)}</div>` : ''}
        ${item.mechanism ? `<div><strong>🧬 核心病机：</strong>${fmtRich(item.mechanism)}</div>` : ''}
        ${(item.diff || item.pitfall) ? `<div><strong>🔍 易混鉴别 / 避坑：</strong>${fmtRich(item.diff || item.pitfall)}</div>` : ''}
        ${(item.remedy || item.action) ? `<div><strong>🍵 调理与方药参考：</strong>${fmtRich(item.remedy || item.action)}</div>` : ''}
        ${item.symptoms ? `<div><strong>📋 典型伴随症状：</strong>${fmtRich(item.symptoms)}</div>` : ''}
        ${item.redFlag ? `<div style="color:#991b1b;"><strong>🏥 现代医学排查边界：</strong>${fmtRich(item.redFlag)}</div>` : ''}
      </div>
    `;

    return `
      <article class="p-card p-theme-${theme}">
        <div class="p-card-head">
          <div class="p-card-title-row">
            ${item.swatch ? `<span class="tg-swatch" style="background:${escHtml(item.swatch)};"></span>` : `<span class="p-card-icon">👅</span>`}
            <strong>${escHtml(item.name)}</strong>
          </div>
          ${badgeText ? `<span class="p-card-badge">${escHtml(badgeText)}</span>` : ''}
        </div>
        <div class="p-card-body">
          <div class="p-card-media-row">
            ${renderVisualThumb(vid, item.name, item.eyeCue)}
            <div class="p-card-media-main">
              <ul class="p-bullets">
                ${bullets.map((b) => `<li>${b}</li>`).join('')}
              </ul>
            </div>
          </div>
          <details class="p-raw-drawer">
            <summary>展开完整病机、鉴别与调理边界 ▾</summary>
            <div class="p-raw-body">${rawHtml}</div>
          </details>
        </div>
      </article>
    `;
  }

  // ===================== 子馆 1：总纲 · 交互式九宫 · 排雷 =====================
  function renderOverviewTab(core, state) {
    const sysId = state.tongueZoneSys || 'zangfu';
    const zoneId = state.tongueActiveZone || 'tip';
    const activeSys = (core.zoneSystems || []).find((s) => s.id === sysId) || core.zoneSystems[0];
    const activeZone = (activeSys.zones || []).find((z) => z.id === zoneId) || activeSys.zones[0];
    const tv = window.TONGUE_VISUALS;

    return `
      <!-- 1. 必要的总图与交互九宫分候 -->
      <section class="p-grid-2" style="margin-bottom:18px;">
        <article class="p-card p-theme-peach">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">📷</span><strong>九大核心舌象 · 真实实拍对照总图</strong></div>
            <span class="p-card-badge">点击可放大</span>
          </div>
          <div class="p-card-body">
            <div class="tg-clean-atlas-box" data-lightbox-img="assets/images/tongue-real-master-atlas.jpg" data-lightbox-title="中医舌诊九大核心原型真实实拍总图" data-lightbox-caption="上排：淡红薄白 / 淡白齿痕 / 红绛光莹｜中排：青紫暗紫 / 纵横深裂 / 白厚腻｜下排：黄厚腻 / 花剥地图 / 灰黑水滑。">
              <img src="assets/images/tongue-real-master-atlas.jpg" alt="九大核心舌象真实临床实拍总图" />
            </div>
            <ul class="p-bullets" style="margin-top:10px;">
              <li><strong>同光横评：</strong>对比淡红、淡白、红绛、青紫与黄白灰黑苔色差</li>
              <li><strong>看懂顺序：</strong>先看舌质气血，再看舌苔润燥厚腻，最后翻看舌下络脉</li>
            </ul>
          </div>
        </article>

        <article class="p-card p-theme-mint">
          <div class="p-card-head">
            <div class="p-card-title-row"><span class="p-card-icon">🗺️</span><strong>交互式舌面脏腑 / 三焦 / 胃经分候</strong></div>
            <div class="chip-group">
              ${core.zoneSystems.map((sys) => `
                <button class="chip ${sys.id === activeSys.id ? 'active' : ''}" style="padding:3px 9px;font-size:11.5px;" data-tg-zsys="${escHtml(sys.id)}">${escHtml(sys.name.split('（')[0])}</button>
              `).join('')}
            </div>
          </div>
          <div class="p-card-body">
            <div class="tg-zonemap-compact">
              <div class="tg-zonemap-canvas">
                ${tv ? tv.renderInteractiveZoneMapSvg(activeSys, activeZone.id) : ''}
              </div>
              <div class="tg-zone-card" style="margin-top:10px;">
                <strong style="color:#15803d;font-size:14.5px;">📍 ${escHtml(activeZone.label)}（${escHtml(activeZone.organs)}）</strong>
                <ul class="p-bullets" style="margin-top:6px;">
                  <li><strong>循行经络：</strong>${fmtRich(activeZone.meridians)}</li>
                  <li><strong>常见舌象：</strong>${fmtRich(activeZone.signs)}</li>
                  <li><strong>代表方参考：</strong>${fmtRich(activeZone.formulas)}</li>
                </ul>
              </div>
            </div>
          </div>
        </article>
      </section>

      <!-- 2. 标准望舌 6 步（3列马卡龙轻卡片） -->
      <h3 class="p-sec-heading">🧭 专业望舌六步法</h3>
      <div class="p-grid-3" style="margin-bottom:20px;">
        ${core.principles.workflowSteps.map((s, i) => `
          <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
            <div class="p-card-head">
              <div class="p-card-title-row"><span class="p-card-icon">${escHtml(s.step.slice(0, 2))}</span><strong>${escHtml(s.title)}</strong></div>
            </div>
            <div class="p-card-body">
              <ul class="p-bullets">
                ${(window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.distillBullets(s.desc, 3) : [s.desc]).map((b) => `<li>${fmtRich(b)}</li>`).join('')}
              </ul>
              <details class="p-raw-drawer">
                <summary>查看详细要领 ▾</summary>
                <div class="p-raw-body">${fmtRich(s.desc)}</div>
              </details>
            </div>
          </article>
        `).join('')}
      </div>

      <!-- 3. 8 大望舌排雷（2列马卡龙轻卡片） -->
      <h3 class="p-sec-heading">🛡️ 望舌入门必看「八大排雷」（防假象误判）</h3>
      <div class="p-grid-2" style="margin-bottom:18px;">
        ${core.pitfalls.map((p, i) => `
          <article class="p-card p-theme-${p.level === 'danger' ? 'rose' : PASTEL[(i + 1) % PASTEL.length]}">
            <div class="p-card-head">
              <div class="p-card-title-row"><span class="p-card-icon">${p.level === 'danger' ? '⚠' : '•'}</span><strong>${escHtml(p.title)}</strong></div>
              <span class="p-card-badge">${escHtml(p.tag)}</span>
            </div>
            <div class="p-card-body">
              <ul class="p-bullets">
                ${(window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.distillBullets(p.detail, 3) : [p.detail]).map((b) => `<li>${fmtRich(b)}</li>`).join('')}
              </ul>
              <details class="p-raw-drawer">
                <summary>查看完整排雷说明 ▾</summary>
                <div class="p-raw-body">${fmtRich(p.detail)}</div>
              </details>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ===================== 子馆 2：舌质全谱（32项 · 2列清爽马卡龙卡 + 按需实拍） =====================
  function renderBodyTab(core, state) {
    const sub = state.tongueBodySub || 'all';
    const kw = (state.tongueKw || '').trim().toLowerCase();

    const sections = [
      { id: 'spirit', label: `舌神 (${core.tongueSpirits.length})`, items: core.tongueSpirits.map((x) => ({ ...x, group: '舌神', visualId: x.id })) },
      { id: 'color', label: `12 舌色 (${core.tongueColors.length})`, items: core.tongueColors.map((x) => ({ ...x, visualId: x.id })) },
      { id: 'shape', label: `9 舌形 (${core.tongueShapes.length})`, items: core.tongueShapes.map((x) => ({ ...x, group: '舌形', visualId: x.id })) },
      { id: 'state', label: `8 舌态 (${core.tongueStates.length})`, items: core.tongueStates.map((x) => ({ ...x, group: '舌态', visualId: x.id })) }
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
      <div class="tg-toolbar">
        <div class="chip-group">
          <button class="chip ${sub === 'all' && !kw ? 'active' : ''}" data-tg-bodysub="all">全部 (${sections.reduce((a, b) => a + b.items.length, 0)})</button>
          ${sections.map((s) => `
            <button class="chip ${sub === s.id && !kw ? 'active' : ''}" data-tg-bodysub="${escHtml(s.id)}">${escHtml(s.label)}</button>
          `).join('')}
        </div>
        <input id="tongueSearchInput" class="inline-input" style="min-width:220px;" type="text" value="${escHtml(state.tongueKw || '')}" placeholder="搜舌质：齿痕、裂纹、歪斜、瘀斑..." />
      </div>
      <div class="p-grid-2">
        ${list.length ? list.map((item, idx) => renderStandardTongueCard(item, item.visualId, idx)).join('') : `<div class="info-card">未找到匹配「${escHtml(state.tongueKw)}」的条目。</div>`}
      </div>
    `;
  }

  // ===================== 子馆 3：舌苔 × 舌下络脉 × 质苔矛盾 =====================
  function renderCoatingTab(coat, state) {
    const sub = state.tongueCoatSub || 'textures';
    const tv = window.TONGUE_VISUALS;

    let inner = '';
    if (sub === 'textures') {
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 地上生草原理（章虚谷）：</div>
          <ul class="p-conclusion-list">
            <li>${fmtRich(coat.corePrinciple.summary)}</li>
          </ul>
        </div>
        <div class="p-grid-2">
          ${coat.coatTextures.map((t, i) => renderStandardTongueCard(t, t.visualId, i)).join('')}
        </div>
      `;
    } else if (sub === 'colors') {
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 苔色三大反直觉要点：</div>
          <ul class="p-conclusion-list">
            <li><strong>白苔不全是寒：</strong>积粉苔主瘟疫热毒，白燥裂主暴热伤津</li>
            <li><strong>黄苔不全是热：</strong>淡黄水滑配淡胖齿痕实为阳虚寒湿陷阱</li>
            <li><strong>灰黑分寒热：</strong>焦黑燥裂红绛＝极热；灰黑水滑淡胖＝极寒</li>
          </ul>
        </div>
        <div class="p-grid-2">
          ${coat.coatColors.map((c, i) => renderStandardTongueCard(c, c.visualId, i)).join('')}
        </div>
      `;
    } else if (sub === 'sublingual') {
      const sg = coat.sublingualGuide;
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 舌下络脉自检要点（红蓝铅笔芯法）：</div>
          <ul class="p-conclusion-list">
            <li><strong>正常标尺：</strong>管径 <strong>＜2.7 mm（细于红蓝铅笔芯）</strong>，长度不超舌尖至肉阜 <strong>3/5</strong>，淡紫顺直</li>
            <li><strong>早筛价值：</strong>常早于舌面发紫率先报警血瘀；<strong>女重看舌面瘀点，男重看舌下静脉</strong>（孕妇属生理禁化瘀）</li>
          </ul>
        </div>
        <div class="p-grid-2">
          ${sg.grades.map((g, i) => `
            <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">🩸</span><strong>${escHtml(g.grade)}</strong></div>
                <span class="p-card-badge">${escHtml(g.badge)}</span>
              </div>
              <div class="p-card-body">
                <div class="p-card-media-row">
                  ${renderVisualThumb(g.visualId, `舌下络脉 ${g.grade}`, g.clinical)}
                  <div class="p-card-media-main">
                    <ul class="p-bullets">
                      <li><strong>长度/粗细：</strong>${fmtRich(g.length)}；${fmtRich(g.diameter)}</li>
                      <li><strong>颜色/形态：</strong>${fmtRich(g.color)}；${fmtRich(g.shape)}</li>
                      <li><strong>结节提示：</strong>${fmtRich(g.nodules)}</li>
                      <li><strong>早筛意义：</strong>${fmtRich(g.clinical)}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 质苔矛盾判断总律：</div>
          <ul class="p-conclusion-list">
            <li>${fmtRich(coat.contradictionRules.goldenRule)}</li>
          </ul>
        </div>
        <div class="p-grid-2" style="margin-bottom:18px;">
          ${coat.contradictionRules.pairs.map((p, i) => `
            <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">⚖️</span><strong>${escHtml(p.combo)}</strong></div>
              </div>
              <div class="p-card-body">
                <div class="p-card-media-row">
                  ${renderVisualThumb(p.visualId, p.combo, p.essence)}
                  <div class="p-card-media-main">
                    <ul class="p-bullets">
                      <li><strong>本质：</strong>${fmtRich(p.essence)}</li>
                      <li><strong>拆解：</strong>${shortSentence(p.analysis, '', 42)}</li>
                      <li><strong>治则：</strong>${shortSentence(p.strategy, '', 42)}</li>
                    </ul>
                  </div>
                </div>
                <details class="p-raw-drawer">
                  <summary>展开完整病机拆解与调治方向 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>矛盾拆解：</strong>${fmtRich(p.analysis)}</div>
                    <div style="margin-top:6px;"><strong>标本缓急治则：</strong>${fmtRich(p.strategy)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>

        <h3 class="p-sec-heading">📈 调理动态追踪表（看出越调越好还是吃反了）</h3>
        <div class="table-wrap">
          <table class="med-table">
            <thead><tr><th>动态变化</th><th>转归定性</th><th>临床解析</th></tr></thead>
            <tbody>
              ${coat.dynamicTracking.map((row) => `
                <tr>
                  <td><strong>${fmtRich(row.change)}</strong></td>
                  <td><strong>${escHtml(row.meaning)}</strong></td>
                  <td>${fmtRich(row.detail)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="chip-group" style="margin-bottom:14px;">
        <button class="chip ${sub === 'textures' ? 'active' : ''}" data-tg-coatsub="textures">🌫️ 苔质全谱</button>
        <button class="chip ${sub === 'colors' ? 'active' : ''}" data-tg-coatsub="colors">🎨 苔色全谱</button>
        <button class="chip ${sub === 'sublingual' ? 'active' : ''}" data-tg-coatsub="sublingual">🩸 舌下络脉 0–Ⅲ 度</button>
        <button class="chip ${sub === 'contradiction' ? 'active' : ''}" data-tg-coatsub="contradiction">⚖️ 8大矛盾 × 追踪</button>
      </div>
      ${inner}
    `;
  }

  // ===================== 子馆 4：10 组同屏真图 PK · 8 大口腔黏膜病 · 稀缺补遗 =====================
  function renderCompareAndOralTab(comp, state) {
    if (!comp) return `<div class="info-card">鉴别图谱加载中…</div>`;
    const sub = state.tongueCompSub || 'pk';

    let inner = '';
    if (sub === 'pk') {
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 1 对 1 同屏对比核心：</div>
          <ul class="p-conclusion-list">
            <li>把最容易看反的 <strong>10 组临床真实舌象</strong> 左右摆开，点图可灯箱放大对照细节</li>
          </ul>
        </div>
        <div class="p-grid-1" style="display:grid;gap:14px;">
          ${(comp.comparePairs || []).map((pk, i) => `
            <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">⚔️</span><strong>${escHtml(pk.title)}</strong></div>
                <span class="p-card-badge">${escHtml(pk.tag)}</span>
              </div>
              <div class="p-card-body">
                <div class="tg-pk-grid">
                  <div class="tg-pk-side">
                    ${renderVisualThumb(pk.left.visualId, pk.left.name, pk.left.cue)}
                    <div class="tg-pk-text">
                      <strong style="color:#1b4332;font-size:13.8px;">◀ ${escHtml(pk.left.name)}</strong>
                      <p>${fmtRich(pk.left.cue)}</p>
                    </div>
                  </div>
                  <div class="tg-pk-vs">VS</div>
                  <div class="tg-pk-side">
                    ${renderVisualThumb(pk.right.visualId, pk.right.name, pk.right.cue)}
                    <div class="tg-pk-text">
                      <strong style="color:#9f1239;font-size:13.8px;">▶ ${escHtml(pk.right.name)}</strong>
                      <p>${fmtRich(pk.right.cue)}</p>
                    </div>
                  </div>
                </div>
                <div class="p-conclusion-box" style="margin:10px 0 0;padding:8px 12px;">
                  <div style="font-size:13px;">${fmtRich(pk.keyDiff)}</div>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else if (sub === 'oral') {
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 口腔黏膜病鉴别要点：</div>
          <ul class="p-conclusion-list">
            <li>舌根人字形大颗粒＝<strong>正常轮廓乳头</strong>（别自己吓自己）；<strong>固定溃疡超 2 周不愈 / 擦不掉的白斑</strong>务必及时口腔科检查</li>
          </ul>
        </div>
        <div class="p-grid-2">
          ${(comp.oralDifferentials || []).map((od, i) => renderStandardTongueCard({
            name: od.name,
            group: '口腔黏膜鉴别',
            severity: od.severity,
            eyeCue: od.look,
            mechanism: od.truth,
            diff: od.tcmView,
            remedy: od.whenToSeeDoctor
          }, od.visualId, i)).join('')}
        </div>
      `;
    } else {
      inner = `
        <div class="p-grid-2">
          ${(comp.rarePatterns || []).map((r, i) => renderStandardTongueCard({
            name: r.name,
            group: '稀缺与康复真图',
            severity: r.severity,
            eyeCue: r.detail,
            mechanism: r.detail
          }, r.visualId, i)).join('')}
        </div>
      `;
    }

    return `
      <div class="chip-group" style="margin-bottom:14px;">
        <button class="chip ${sub === 'pk' ? 'active' : ''}" data-tg-compsub="pk">⚔️ 10 组易混 1对1 真图 PK</button>
        <button class="chip ${sub === 'oral' ? 'active' : ''}" data-tg-compsub="oral">🦷 8 大口腔黏膜病鉴别</button>
        <button class="chip ${sub === 'rare' ? 'active' : ''}" data-tg-compsub="rare">💎 稀缺舌象 & 康复真图</button>
      </div>
      ${inner}
    `;
  }

  // ===================== 子馆 5：18 复合实战 × 罗/杨心法 × 30 方速查 =====================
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
          <input id="tongueClinSearchInput" class="inline-input" style="min-width:220px;" type="text" value="${escHtml(state.tongueClinKw || '')}" placeholder="搜模型：尖尖舌、唾液线、湿裹瘀..." />
        </div>
        <div class="p-grid-2">
          ${filtered.length ? filtered.map((m, i) => renderStandardTongueCard(m, m.visualId, i)).join('') : `<div class="info-card">未找到匹配的复合模型。</div>`}
        </div>
      `;
    } else if (sub === 'masters') {
      const luo = clin.masterSchools.luoDalun;
      const yang = clin.masterSchools.yangChunhu;
      inner = `
        <div class="p-grid-2">
          ${luo.highlights.map((h, i) => `
            <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">📘</span><strong>罗大伦：${escHtml(h.title)}</strong></div>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  ${(window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.distillBullets(h.content, 3) : [h.content]).map((b) => `<li>${fmtRich(b)}</li>`).join('')}
                </ul>
                <details class="p-raw-drawer"><summary>展开完整经验详情 ▾</summary><div class="p-raw-body">${fmtRich(h.content)}</div></details>
              </div>
            </article>
          `).join('')}
          ${yang.highlights.map((h, i) => `
            <article class="p-card p-theme-${PASTEL[(i + 2) % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">🎯</span><strong>杨春虎：${escHtml(h.title)}</strong></div>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  ${(window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.distillBullets(h.content, 3) : [h.content]).map((b) => `<li>${fmtRich(b)}</li>`).join('')}
                </ul>
                <details class="p-raw-drawer"><summary>展开完整经验详情 ▾</summary><div class="p-raw-body">${fmtRich(h.content)}</div></details>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      const fList = clin.formulaMappings.filter((f) => {
        if (!kw) return true;
        return [f.formula, f.cat, f.tongue, f.keyCue, f.caution].join(' ').toLowerCase().includes(kw);
      });
      inner = `
        <div class="tg-toolbar">
          <div style="font-size:13px;color:var(--text-muted);">30 首经典方剂「舌象—方证」速查（学术参考，遵医嘱使用）</div>
          <input id="tongueClinSearchInput" class="inline-input" style="min-width:220px;" type="text" value="${escHtml(state.tongueClinKw || '')}" placeholder="搜方名/舌象..." />
        </div>
        <div class="table-wrap">
          <table class="med-table">
            <thead><tr><th>经典方剂</th><th>分类</th><th>对应舌象</th><th>伴随抓手</th><th>禁忌避坑</th></tr></thead>
            <tbody>
              ${fList.map((f) => `
                <tr>
                  <td><strong>${escHtml(f.formula)}</strong></td>
                  <td><span class="p-card-badge">${escHtml(f.cat)}</span></td>
                  <td><strong>${fmtRich(f.tongue)}</strong></td>
                  <td>${fmtRich(f.keyCue)}</td>
                  <td style="color:#991b1b;">${fmtRich(f.caution)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="chip-group" style="margin-bottom:14px;">
        <button class="chip ${sub === 'models' ? 'active' : ''}" data-tg-clinsub="models">🎯 18 复合模型</button>
        <button class="chip ${sub === 'masters' ? 'active' : ''}" data-tg-clinsub="masters">🏅 罗大伦 × 杨春虎心法</button>
        <button class="chip ${sub === 'formulas' ? 'active' : ''}" data-tg-clinsub="formulas">📜 30 方舌象速查</button>
      </div>
      ${inner}
    `;
  }

  // ===================== 子馆 6：全人群（小儿/女性/中老年）× 10 大慢病雷达 =====================
  function renderSpecialTab(clin, comp, state) {
    const ped = clin.pediatricGuide;
    const sub = state.tongueSpecSub || 'pediatric';

    let inner = '';
    if (sub === 'pediatric') {
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 小儿看舌先分生理基准：</div>
          <ul class="p-conclusion-list"><li>${fmtRich(ped.baseline)}</li></ul>
        </div>
        <div class="p-grid-2" style="margin-bottom:14px;">
          ${ped.cards.map((c, i) => renderStandardTongueCard({
            ...c,
            mechanism: c.symptoms,
            diff: c.action,
            remedy: '小儿调理重在清淡饮食与推拿助运，急症高热速就医'
          }, c.visualId, i)).join('')}
        </div>
      `;
    } else if (sub === 'women' && comp && comp.womenGuide) {
      inner = `
        <div class="p-grid-2">
          ${comp.womenGuide.stages.map((s, i) => `
            <article class="p-card p-theme-${s.stage.includes('妊娠') ? 'rose' : PASTEL[i % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">👩</span><strong>${escHtml(s.stage)}</strong></div>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>常见舌象：</strong>${fmtRich(s.pattern)}</li>
                  <li><strong>机理辨识：</strong>${shortSentence(s.meaning, '', 46)}</li>
                  <li><strong>实操避坑：</strong>${shortSentence(s.tip, '', 46)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>查看完整指导 ▾</summary>
                  <div class="p-raw-body"><div>${fmtRich(s.meaning)}</div><div style="margin-top:6px;"><strong>建议：</strong>${fmtRich(s.tip)}</div></div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else if (sub === 'elderly' && comp && comp.elderlyChecklist) {
      inner = `
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 中老年居家每月自查：</div>
          <ul class="p-conclusion-list"><li>${fmtRich(comp.elderlyChecklist.subtitle)}</li></ul>
        </div>
        <div class="p-grid-2">
          ${comp.elderlyChecklist.steps.map((st, i) => `
            <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">${escHtml(st.no.slice(0, 2))}</span><strong>${escHtml(st.no)}</strong></div>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>查什么：</strong>${fmtRich(st.watch)}</li>
                  <li><strong>警惕信号：</strong>${fmtRich(st.redFlag)}</li>
                </ul>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      inner = `
        <div class="table-wrap">
          <table class="med-table">
            <thead><tr><th>慢病/风险</th><th>特征舌象线索</th><th>中西医关联</th><th>现代规范排查</th></tr></thead>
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
      <div class="chip-group" style="margin-bottom:14px;">
        <button class="chip ${sub === 'pediatric' ? 'active' : ''}" data-tg-specsub="pediatric">👶 小儿专篇</button>
        <button class="chip ${sub === 'women' ? 'active' : ''}" data-tg-specsub="women">👩 女性经带胎产</button>
        <button class="chip ${sub === 'elderly' ? 'active' : ''}" data-tg-specsub="elderly">👴 中老年5步自查</button>
        <button class="chip ${sub === 'chronic' ? 'active' : ''}" data-tg-specsub="chronic">🏥 10 大慢病雷达</button>
      </div>
      ${inner}
    `;
  }

  // ===================== 子馆 7：7 部传世古籍 × 危候 × 歌诀 =====================
  function renderClassicsTab(clin) {
    return `
      <h3 class="p-sec-heading">📜 七部传世舌诊原典精要</h3>
      <div class="p-grid-2" style="margin-bottom:18px;">
        ${clin.ancientClassics.map((b, i) => `
          <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
            <div class="p-card-head">
              <div class="p-card-title-row"><span class="p-card-icon">📜</span><strong>${escHtml(b.book)}</strong></div>
              <span class="p-card-badge">${escHtml(b.author)}</span>
            </div>
            <div class="p-card-body">
              <ul class="p-bullets">
                <li><strong>核心贡献：</strong>${shortSentence(b.coreMethod, '', 44)}</li>
                <li><strong>传世金句：</strong>「${escHtml(b.quote.slice(0, 44))}${b.quote.length > 44 ? '…' : ''}」</li>
                <li><strong>现代价值：</strong>${fmtRich(b.modernValue)}</li>
              </ul>
              <details class="p-raw-drawer">
                <summary>查看原文金句与详注 ▾</summary>
                <div class="p-raw-body">
                  <div><strong>核心心法：</strong>${fmtRich(b.coreMethod)}</div>
                  <div style="margin-top:6px;"><strong>原文：</strong>「${escHtml(b.quote)}」</div>
                </div>
              </details>
            </div>
          </article>
        `).join('')}
      </div>

      <h3 class="p-sec-heading">🔄 伤寒与温病外感四阶传变</h3>
      <div class="p-grid-2" style="margin-bottom:18px;">
        ${clin.diseaseProgression.map((st, i) => `
          <article class="p-card p-theme-${PASTEL[(i + 1) % PASTEL.length]}">
            <div class="p-card-head">
              <div class="p-card-title-row"><span class="p-card-icon">${i + 1}</span><strong>${escHtml(st.stage)}</strong></div>
              <span class="p-card-badge">${escHtml(st.badge)}</span>
            </div>
            <div class="p-card-body">
              <ul class="p-bullets">
                <li><strong>伤寒（黄白分表里）：</strong>${fmtRich(st.shanghan)}</li>
                <li><strong>温病（绛白分营卫）：</strong>${fmtRich(st.wenbing)}</li>
              </ul>
            </div>
          </article>
        `).join('')}
      </div>

      <h3 class="p-sec-heading">🎵 六首传世必背望舌歌诀 & 11 种古籍危候表</h3>
      <div class="p-grid-2" style="margin-bottom:18px;">
        ${clin.classicVerses.map((v, i) => `
          <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
            <div class="p-card-head">
              <div class="p-card-title-row"><span class="p-card-icon">🎵</span><strong>${escHtml(v.title)}</strong></div>
            </div>
            <div class="p-card-body">
              <div class="tg-verse-text">${escHtml(v.text)}</div>
              <div style="font-size:12.5px;color:var(--text-muted);margin-top:6px;">💡 ${fmtRich(v.note)}</div>
            </div>
          </article>
        `).join('')}
      </div>

      <div class="table-wrap">
        <table class="med-table">
          <thead><tr><th>古籍危舌名</th><th>肉眼特征</th><th>古籍判语</th><th>现代临床意义</th></tr></thead>
          <tbody>
            ${clin.criticalAncientSigns.map((s) => `
              <tr>
                <td><strong>${escHtml(s.name)}</strong></td>
                <td>${escHtml(s.look)}</td>
                <td>${escHtml(s.ancientJudge)}</td>
                <td>${fmtRich(s.modernNote)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ===================== 子馆 8：四维实拍匹配模拟器 × 12 题真图练眼 × 28脉 =====================
  function renderLabAndQuizTab(ctx, clin) {
    const { DATA, state } = ctx;
    const lab = DATA.tonguePulseLab;
    const tv = window.TONGUE_VISUALS;
    const sub = state.tongueLabSub || 'sim';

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
            </div>
          </div>
          <div>
            <div class="tongue-picker-group">
              <div class="tongue-picker-title">1. 舌质颜色</div>
              <div class="chip-group">
                ${(lab.tongueColors || []).map((x) => `<button class="chip ${cObj && x.id === cObj.id ? 'active' : ''}" data-tongue-color="${escHtml(x.id)}"><span class="swatch-dot" style="background:${escHtml(x.hex)};"></span>${escHtml(x.name)}</button>`).join('')}
              </div>
            </div>
            <div class="tongue-picker-group">
              <div class="tongue-picker-title">2. 舌形特征</div>
              <div class="chip-group">
                ${(lab.tongueShapes || []).map((x) => `<button class="chip ${sObj && x.id === sObj.id ? 'active' : ''}" data-tongue-shape="${escHtml(x.id)}">${escHtml(x.name)}</button>`).join('')}
              </div>
            </div>
            <div class="tongue-picker-group">
              <div class="tongue-picker-title">3. 舌苔颜色</div>
              <div class="chip-group">
                ${(lab.coatColors || []).map((x) => `<button class="chip ${ccObj && x.id === ccObj.id ? 'active' : ''}" data-coat-color="${escHtml(x.id)}"><span class="swatch-dot" style="background:${escHtml(x.hex)};"></span>${escHtml(x.name)}</button>`).join('')}
              </div>
            </div>
            <div class="tongue-picker-group" style="margin-bottom:0;">
              <div class="tongue-picker-title">4. 舌苔质地</div>
              <div class="chip-group">
                ${(lab.coatTextures || []).map((x) => `<button class="chip ${ctObj && x.id === ctObj.id ? 'active' : ''}" data-coat-tex="${escHtml(x.id)}">${escHtml(x.name)}</button>`).join('')}
              </div>
            </div>
          </div>
        </section>

        <div class="p-grid-2" style="margin-top:14px;">
          ${topMatches.map((pf, idx) => `
            <article class="p-card p-theme-${idx === 0 ? 'mint' : 'blue'}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">${idx === 0 ? '★' : '•'}</span><strong>${escHtml(pf.name)}</strong></div>
                <span class="p-card-badge">${idx === 0 ? '主推匹配' : '次选参考'}</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>病机：</strong>${shortSentence(pf.mechanism, '', 42)}</li>
                  <li><strong>伴随：</strong>${shortSentence(pf.commonSymptoms, '', 42)}</li>
                  <li><strong>调养：</strong>${shortSentence(pf.dietAdvice, '', 42)}</li>
                  <li><strong>提醒：</strong>${shortSentence(pf.redFlag, '', 42)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开完整方案与方药穴位 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>【病机剖析】</strong>${fmtRich(pf.mechanism)}</div>
                    <div style="margin-top:5px;"><strong>【饮食起居】</strong>${fmtRich(pf.dietAdvice)}</div>
                    <div style="margin-top:5px;"><strong>【方药方向】</strong>${fmtRich(pf.suggestedFormulas)}</div>
                    <div style="margin-top:5px;"><strong>【保健穴位】</strong>${fmtRich(pf.suggestedPoints)}</div>
                    <div style="margin-top:5px;color:#991b1b;"><strong>【现代红灯】</strong>${fmtRich(pf.redFlag)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else if (sub === 'quiz') {
      const qs = clin.visualQuiz || [];
      const ansMap = state.tongueQuizAns || {};
      const answeredCount = Object.keys(ansMap).length;
      const rightCount = qs.filter((q) => ansMap[q.id] === q.answer).length;

      inner = `
        <div class="p-conclusion-box" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <strong>🎓 看图辨舌实战练眼（共 ${qs.length} 题）</strong>
            <span style="margin-left:10px;font-size:13px;color:var(--text-muted);">已答 ${answeredCount}/${qs.length} · 答对 <strong style="color:#15803d;">${rightCount}</strong> 题</span>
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
                  <div style="width:165px;flex-shrink:0;">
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
        <div class="chip-group" style="margin-bottom:14px;">
          ${pulseCats.map((pc) => `<button class="chip ${(state.pulseCat || '全部') === pc ? 'active' : ''}" data-pulse-cat="${escHtml(pc)}">${escHtml(pc)}</button>`).join('')}
        </div>
        <div class="p-grid-2">
          ${filteredPulses.map((p, i) => `
            <article class="p-card p-theme-${PASTEL[i % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">🩺</span><strong>${escHtml(p.pairTitle)}</strong></div>
                <span class="p-card-badge">${escHtml(p.category)}</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>${escHtml(p.left?.name)}：</strong>${fmtRich(p.left?.fingerFeel)}（${fmtRich(p.left?.mainDisease)}）</li>
                  <li><strong>${escHtml(p.right?.name)}：</strong>${fmtRich(p.right?.fingerFeel)}（${fmtRich(p.right?.mainDisease)}）</li>
                  <li><strong>一秒区分：</strong>${fmtRich(p.keyDiff)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>查看现代循环参考 ▾</summary>
                  <div class="p-raw-body">${fmtRich(p.modernLink)}</div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="chip-group" style="margin-bottom:14px;">
        <button class="chip ${sub === 'sim' ? 'active' : ''}" data-tg-labsub="sim">🧪 四维实拍舌象匹配</button>
        <button class="chip ${sub === 'quiz' ? 'active' : ''}" data-tg-labsub="quiz">🎓 12 题真图练眼考场</button>
        <button class="chip ${sub === 'pulse' ? 'active' : ''}" data-tg-labsub="pulse">🩺 28 脉成对指感</button>
      </div>
      ${inner}
    `;
  }

  // ===================== 主渲染入口（清爽白净页头 + 核心结论灰条 + 卡片精读） =====================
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
      { id: 'compare', label: '⚔️ 10组PK · 8大口腔病' },
      { id: 'clinical', label: '🎯 18复合实战 & 30方' },
      { id: 'special', label: '👨‍👩‍👧 全人群 & 慢病' },
      { id: 'classics', label: '📜 古籍 · 危候 · 歌诀' },
      { id: 'lab', label: '🧪 实拍匹配 & 考场' }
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
      <header class="p-page-header">
        <h1>中医舌诊全图谱总馆</h1>
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 核心结论：</div>
          <ul class="p-conclusion-list">
            <li>望舌遵循 <strong>「先舌质后舌苔、再看舌下络脉」</strong>；<strong>舌形慢变</strong>看长期体质，<strong>舌苔快变</strong>看当下邪气</li>
            <li>本馆收录 <strong>41 幅真实医院临床实拍舌象</strong>，完整涵盖 32 项舌质、全谱舌苔、10 组真图 PK 与 8 大口腔黏膜病鉴别</li>
            <li>望舌务必在自然日光下进行，谨防 <strong>饮食药物染苔、孕妇生理瘀象误诊</strong>；固定位置舌溃疡超 2 周须口腔科排雷</li>
          </ul>
        </div>
      </header>

      <nav class="tg-subnav" aria-label="舌诊总馆分馆导航">
        ${tabs.map((t) => `
          <button class="tg-subnav-btn ${tab === t.id ? 'active' : ''}" data-tg-tab="${escHtml(t.id)}">${escHtml(t.label)}</button>
        `).join('')}
      </nav>

      <div class="tg-view-body">
        ${contentHtml}
      </div>

      <div class="tg-disclaimer-foot">
        <strong>⚕️ 安全声明：</strong>${escHtml(core.meta.disclaimer)}
      </div>
    `;
  }

  window.TONGUE_ENGINE = {
    renderTongueView
  };
})();
