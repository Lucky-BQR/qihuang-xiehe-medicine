// 岐黄 · 协和 终极扩展交互引擎：五运六气实时排盘 · 仲景112首经方演化与汉制换算 · 十八反十九畏及中西药冲突扫描 · 六大外治 · 家庭急症分诊 · 个人书房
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

  // ===================== 一、五运六气零依赖精准排盘核心算法 =====================
  const BRANCH_ELEMENT = {
    '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火',
    '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水'
  };
  const QI_ELEMENT = {
    '厥阴风木': '木', '少阴君火': '火', '少阳相火': '火',
    '太阴湿土': '土', '阳明燥金': '金', '太阳寒水': '水'
  };
  const GEN_MAP = { '木': '火', '火': '土', '土': '金', '金': '水', '水': '木' };
  const OVERCOME_MAP = { '木': '土', '土': '水', '水': '火', '火': '金', '金': '木' };

  function relationLabel(keQi, zhuQi) {
    const kEl = QI_ELEMENT[keQi] || '';
    const zEl = QI_ELEMENT[zhuQi] || '';
    if (kEl === zEl) return { tag: '同气相合（顺）', cls: 'lvl-ok', desc: '客主同气，气候偏盛而平和相得，唯防本气过亢。' };
    if (keQi === '少阴君火' && zhuQi === '少阳相火') return { tag: '君临臣位（顺）', cls: 'lvl-ok', desc: '君火加临相火之上，顺而不逆。' };
    if (keQi === '少阳相火' && zhuQi === '少阴君火') return { tag: '臣临君位（逆）', cls: 'lvl-danger', desc: '相火加临君火之上，易生热郁火毒突病。' };
    if (GEN_MAP[kEl] === zEl) return { tag: '客生主（相得·顺）', cls: 'lvl-ok', desc: '客气生助主气，气机调顺，病多轻浅易解。' };
    if (GEN_MAP[zEl] === kEl) return { tag: '主生客（小顺）', cls: 'lvl-ok', desc: '主气生客气，虽有消耗而大体平和。' };
    if (OVERCOME_MAP[kEl] === zEl) return { tag: '客克主（不相得·逆）', cls: 'lvl-danger', desc: '客气克制主气，气候反常突剧，易发时行异病。' };
    if (OVERCOME_MAP[zEl] === kEl) return { tag: '主克客（反克·偏逆）', cls: 'lvl-warn', desc: '主气反克客气，气机郁阻，宜防郁而化火。' };
    return { tag: '平稳', cls: 'lvl-ok', desc: '客主气机平和交互。' };
  }

  function computeWuyun(yearNum, wlData) {
    const y = Math.max(1900, Math.min(2100, parseInt(yearNum, 10) || 2026));
    const stemIdx = ((y - 4) % 10 + 10) % 10;
    const branchIdx = ((y - 4) % 12 + 12) % 12;
    const stemObj = (wlData.stems || [])[stemIdx];
    const branchObj = (wlData.branches || [])[branchIdx];
    if (!stemObj || !branchObj) return null;

    const ganzhi = stemObj.stem + branchObj.branch;
    const yunEl = stemObj.element;
    const sitianEl = QI_ELEMENT[branchObj.sitian] || '';
    const zaiquanEl = QI_ELEMENT[branchObj.zaiquan] || '';
    const branchEl = BRANCH_ELEMENT[branchObj.branch] || '';

    const isTianfu = sitianEl === yunEl;
    const isSuihui = branchEl === yunEl;
    const isTaiyi = isTianfu && isSuihui;
    const isTongTianfu = stemObj.yinYang === '阳' && zaiquanEl === yunEl;
    const isTongSuihui = stemObj.yinYang === '阴' && zaiquanEl === yunEl;

    const badges = [];
    if (isTaiyi) badges.push({ text: '太乙天符（贵人 · 气候偏胜最剧）', color: '#991b1b' });
    else {
      if (isTianfu) badges.push({ text: '天符之年（执法 · 司天同运病速）', color: '#b91c1c' });
      if (isSuihui) badges.push({ text: '岁会之年（行令 · 支同中运病徐）', color: '#b45309' });
    }
    if (isTongTianfu) badges.push({ text: '同天符（阳年运同在泉）', color: '#1e3a8a' });
    if (isTongSuihui) badges.push({ text: '同岁会（阴年运同在泉）', color: '#0369a1' });
    if (!badges.length) badges.push({ text: '平气/常规岁气格局', color: '#15803d' });

    const zhengType = (stemObj.stem === '甲' || stemObj.stem === '己')
      ? '南政之年（土运主政 · 寸口脉沉细不应主在尺/寸依司天在泉定）'
      : '北政之年（木火金水四运 · 尺脉不应规律与南政相反）';

    const steps = (wlData.mainSixSteps || []).map((ms, idx) => {
      const keQi = (branchObj.stepOrder || [])[idx] || ms.qi;
      const role = idx === 2 ? '司天（主上半年）' : (idx === 5 ? '在泉（主下半年）' : (idx === 1 ? '司天右间' : (idx === 3 ? '司天左间' : (idx === 0 ? '在泉左间' : '在泉右间'))));
      const rel = relationLabel(keQi, ms.qi);
      return { ...ms, keQi, role, rel, isSitian: idx === 2, isZaiquan: idx === 5 };
    });

    const formulas = wlData.sanyinFormulas || [];
    const yunFormula = formulas.find((f) => f.id === stemObj.sanyinId || f.matchKey === stemObj.stem);
    const qiFormula = formulas.find((f) => f.id === branchObj.sanyinId || (f.matchKey && f.matchKey.includes(branchObj.branch)));

    return { year: y, ganzhi, stemObj, branchObj, badges, zhengType, steps, yunFormula, qiFormula };
  }

  // ===================== 二、汉制古今经方剂量实时换算器 =====================
  function convertHanIngredient(ing, gramPerLiang) {
    const amt = Number(ing.amount) || 0;
    const u = ing.unit || '两';
    const herb = ing.herb || '';
    if (u === '两') {
      const g = (amt * gramPerLiang);
      return `${Number.isInteger(g) ? g : g.toFixed(1)}g`;
    }
    if (u === '斤') {
      const g = amt * 16 * gramPerLiang;
      return `${Math.round(g)}g`;
    }
    if (u === '铢') {
      const g = (amt / 24) * gramPerLiang;
      return `${g.toFixed(1)}g`;
    }
    if (u === '升') {
      if (/半夏/.test(herb)) return `约${Math.round(amt * (gramPerLiang >= 10 ? 120 : gramPerLiang * 9))}g`;
      if (/麦冬|麦门冬|杏仁|五味子|麻仁|粳米|石膏|薏苡|吴茱萸|赤小豆/.test(herb)) return `约${Math.round(amt * (gramPerLiang >= 10 ? 90 : gramPerLiang * 8))}g`;
      return `${amt}升(约${Math.round(amt * 200)}mL)`;
    }
    if (u === '合') return `${amt}合(约${Math.round(amt * 20)}mL)`;
    if (u === '枚') {
      if (/附子/.test(herb)) return `${amt}枚(约${Math.round(amt * (gramPerLiang >= 10 ? 15 : Math.max(6, gramPerLiang * 2)))}g·须先煎)`;
      if (/大枣/.test(herb)) return `${amt}枚`;
      return `${amt}枚`;
    }
    if (u === '方寸匕') return `${amt}方寸匕(散剂约${(amt * 2.5).toFixed(1)}g)`;
    if (u === '钱匕') return `${amt}钱匕(约${(amt * 1.5).toFixed(1)}g)`;
    return `${amt}${u}`;
  }

  // ===================== 三、独立顶级视图【☯ 经方运气与书房总馆】 =====================
  function renderClassicsView(ctx) {
    const { DATA, state, SITE_STATS } = ctx;
    const tab = state.classicsTab || 'wuyun';
    const vecs2 = DATA.classicVectors2 || {};
    const wl = DATA.wuyunLiuqi;
    const jfAll = [...(DATA.jingfangPart1 || []), ...(DATA.jingfangPart2 || [])];
    const jfMeta = DATA.jingfangMeta || {};
    const ext = DATA.externalFirstAid;
    let bodyHtml = '';

    // ---------- 子页签 1：五运六气实时排盘 & 三因司天十六方 ----------
    if (tab === 'wuyun') {
      if (!wl) {
        bodyHtml = `<div class="info-card">五运六气数据加载中，请刷新页面。</div>`;
      } else {
        const res = computeWuyun(state.wuyunYear, wl);
        const fType = state.sanyinFilter || 'all';
        const fKw = (state.sanyinKeyword || '').trim().toLowerCase();
        const fList = (wl.sanyinFormulas || []).filter((f) => {
          if (fType !== 'all' && f.type !== fType) return false;
          if (!fKw) return true;
          return [f.name, f.eraTitle, f.matchKey, f.composition, f.indications, f.mechanism].join(' ').toLowerCase().includes(fKw);
        });

        const wySub = state.wuyunSubTab || 'calc';
        bodyHtml = `
          <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
            <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
              <div class="p-conclusion-label">💡 运气核心：</div>
              <ul class="p-conclusion-list">
                <li><strong>先岁气、次司天在泉、再六步客主加临</strong>；天符/岁会/太乙天符之年气候偏胜尤剧</li>
                <li>点击「2024–2030 重点年份」或输入任意 1900–2100 年份，秒出当年<strong>气候病机与陈无择三因司天方</strong></li>
              </ul>
            </div>
            <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(wl.heroImage)}" data-lightbox-title="${escHtml(wl.title)}" data-lightbox-caption="${escHtml(wl.heroCaption)}">🖼️ 查看五运六气工笔图</button>
          </div>

          <div class="subblock-nav-bar">
            <button class="chip ${wySub === 'calc' ? 'active' : ''}" data-wuyun-sub="calc">🧭 万年干支实时排盘 & 2024–2030</button>
            <button class="chip ${wySub === 'sanyin' ? 'active' : ''}" data-wuyun-sub="sanyin">📜 十六首三因司天方全谱</button>
            <button class="chip ${wySub === 'articles' ? 'active' : ''}" data-wuyun-sub="articles">📖 六大运气精讲、医案与12问</button>
          </div>

          ${wySub === 'calc' ? `
          <!-- 实时交互：任意年份/出生年份五运六气干支排盘计算器 -->
          <section class="wylq-calc-box" id="wuyunCalcAnchor">
            <h2 style="margin:0 0 6px;font-size:19px;color:#18181b;">🧭 万年干支实时排盘（1900–2100）</h2>
            <p style="margin:0 0 10px;font-size:13px;color:var(--text-muted);">输入公历年份或点选快捷年份，实时排定岁运、司天在泉、六步加临与匹配司天双主方：</p>
            <div class="wylq-controls">
              <label style="font-size:13.5px;font-weight:700;">查询年份：</label>
              <input id="wuyunYearInput" class="wylq-year-input" type="number" min="1900" max="2100" value="${escHtml(state.wuyunYear)}" />
              <div class="chip-group">
                ${[2025, 2026, 2027, 2028, 1990, 1985, 1978, 2000].map((yr) => `
                  <button class="chip ${Number(state.wuyunYear) === yr ? 'active' : ''}" data-wuyun-year="${yr}">${yr}${yr === 2026 ? '(今年·丙午)' : (yr === 2027 ? '(明年·丁未)' : '')}</button>
                `).join('')}
              </div>
            </div>

            ${res ? `
              <article class="p-card p-theme-lav" style="margin-bottom:14px;">
                <div class="p-card-head">
                  <div class="p-card-title-row">
                    <span class="p-card-icon">☯</span>
                    <strong>${res.year} ${escHtml(res.ganzhi)}年 · ${escHtml(res.stemObj.yunName)}（${escHtml(res.stemObj.element)}运${escHtml(res.stemObj.excess)}）</strong>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="p-card-badge">司天：${escHtml(res.branchObj.sitian)}</span>
                    <span class="p-card-badge">在泉：${escHtml(res.branchObj.zaiquan)}</span>
                  </div>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>气候病机：</strong>${shortCue(res.stemObj.climate, 42)}；${shortCue(res.stemObj.pathology, 38)}</li>
                    <li><strong>上下半年：</strong>大寒–大暑 ${shortCue(res.branchObj.firstHalf, 30)}；大暑–大寒 ${shortCue(res.branchObj.secondHalf, 30)}</li>
                    <li><strong>顺时调养：</strong>${shortCue(res.stemObj.regimen, 44)}</li>
                    <li><strong>格局特征：</strong>${res.badges.map((b) => escHtml(b.text)).join(' · ')}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开完整气候病机、出生禀赋与南北政详情 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>【气候与病机总纲】</strong>${fmtRich(res.stemObj.climate)} ${fmtRich(res.stemObj.pathology)}</div>
                      <div style="margin-top:6px;"><strong>【上半年司天 vs 下半年在泉】</strong>上半年（大寒–大暑）：${fmtRich(res.branchObj.firstHalf)} ｜ 下半年（大暑–大寒）：${fmtRich(res.branchObj.secondHalf)}</div>
                      <div style="margin-top:6px;"><strong>【先天出生禀赋】</strong>若出生于 ${res.year} 年：${fmtRich(res.stemObj.birthTrait)} ${fmtRich(res.branchObj.birthTrait)}（${escHtml(res.zhengType)}）</div>
                      <div style="margin-top:6px;"><strong>【当年顺时养生】</strong>${fmtRich(res.stemObj.regimen)}</div>
                    </div>
                  </details>
                </div>
              </article>

              <div style="font-size:13.5px;font-weight:800;color:#18181b;margin-bottom:6px;">📅 ${res.year} ${escHtml(res.ganzhi)}年 · 六步客主加临时间表（每步约 60 日）：</div>
              <div class="wylq-six-grid">
                ${res.steps.map((st) => `
                  <div class="wylq-step-card ${st.isSitian ? 'is-sitian' : (st.isZaiquan ? 'is-zaiquan' : '')}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                      <strong style="color:#18181b;">${escHtml(st.name)} · ${escHtml(st.solarRange)}</strong>
                      <span class="badge">${escHtml(st.role)}</span>
                    </div>
                    <div style="margin-bottom:3px;font-size:12.5px;">主${escHtml(st.qi)} ＋ <strong>客${escHtml(st.keQi)}</strong></div>
                    <div style="font-size:12px;font-weight:700;color:${st.rel.cls === 'lvl-danger' ? '#b91c1c' : (st.rel.cls === 'lvl-warn' ? '#b45309' : '#15803d')};">${escHtml(st.rel.tag)}</div>
                  </div>
                `).join('')}
              </div>

              ${(res.yunFormula || res.qiFormula) ? `
                <div class="p-grid-2" style="margin-top:14px;">
                  ${[res.yunFormula, res.qiFormula].filter(Boolean).map((f, fi) => `
                    <article class="p-card p-theme-${fi === 0 ? 'peach' : 'blue'}">
                      <div class="p-card-head">
                        <div class="p-card-title-row"><span class="p-card-icon">📜</span><strong>${res.year}年对应三因方：${escHtml(f.name)}</strong></div>
                        <span class="p-card-badge">${escHtml(f.eraTitle)}</span>
                      </div>
                      <div class="p-card-body">
                        <ul class="p-bullets">
                          <li><strong>组成：</strong>${shortCue(f.composition, 42)}</li>
                          <li><strong>主治：</strong>${shortCue(f.indications, 42)}</li>
                          <li><strong>边界：</strong>${shortCue(f.caution, 42)}</li>
                        </ul>
                        <details class="p-raw-drawer">
                          <summary>展开完整方药与安全说明 ▾</summary>
                          <div class="p-raw-body">
                            <div><strong>组成：</strong>${fmtRich(f.composition)}</div>
                            <div style="margin-top:5px;"><strong>主治与法象：</strong>${fmtRich(f.indications)}</div>
                            <div style="margin-top:5px;color:#991b1b;"><strong>⚠ 安全边界：</strong>${fmtRich(f.caution)}</div>
                          </div>
                        </details>
                      </div>
                    </article>
                  `).join('')}
                </div>
              ` : ''}
            ` : ''}
          </section>

          <details class="p-raw-drawer" style="margin-bottom:16px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:12px 16px;">
            <summary style="font-size:14px;color:#18181b;">📐 展开查看：五运六气天干地支总图 & 龙砂开阖枢圆图（2 幅核心示意图） ▾</summary>
            <div class="cw-vectors-2col" style="margin-top:12px;margin-bottom:0;">
              ${vecs2.WYLQ_GANZHI_WHEEL ? `
                <div class="meridian-svg-wrap" data-lightbox-cvec="WYLQ_GANZHI_WHEEL" data-lightbox-title="《素问》五运六气天干地支核心算法总图">
                  ${vecs2.WYLQ_GANZHI_WHEEL}
                  <div class="meridian-svg-hint"><span>📐 五运六气天干地支总图</span><span>🔍 点击放大</span></div>
                </div>
              ` : ''}
              ${vecs2.WYLQ_KAIHESHU ? `
                <div class="meridian-svg-wrap" data-lightbox-cvec="WYLQ_KAIHESHU" data-lightbox-title="顾植山龙砂医学三阴三阳开阖枢圆运动图">
                  ${vecs2.WYLQ_KAIHESHU}
                  <div class="meridian-svg-hint"><span>📐 龙砂三阴三阳开阖枢圆图</span><span>🔍 点击放大</span></div>
                </div>
              ` : ''}
            </div>
          </details>

          <!-- 近年重点年份 2024–2030 速览（柔色精炼短句卡 + 点此排盘自动跳转顶部排盘器 + 完整全文抽屉） -->
          ${(wl.focusYears || []).length ? `
            <h3 class="p-sec-heading">📆 2024–2030 重点年份五运六气特征速查（点右上角「点此排盘 ↗」立刻跳到上方排盘）</h3>
            <div class="p-grid-3">
              ${wl.focusYears.map((fy, yi) => {
                const isActYr = Number(state.wuyunYear) === Number(fy.year);
                return `
                  <article class="p-card p-theme-${PASTEL[yi % PASTEL.length]}" style="${isActYr ? 'outline:2px solid #4f46e5;' : ''}">
                    <div class="p-card-head">
                      <div class="p-card-title-row">
                        <span class="p-card-icon">${isActYr ? '✓' : '📆'}</span>
                        <strong>${fy.year} · ${escHtml(fy.ganzhi)}年</strong>
                      </div>
                      <button class="btn-outline" style="padding:2px 9px;font-size:11.5px;background:#fff;" data-wuyun-year="${fy.year}" data-wuyun-scroll="1">点此排盘 ↗</button>
                    </div>
                    <div class="p-card-body">
                      <ul class="p-bullets">
                        <li><strong>格局：</strong>${shortCue(fy.summary, 42)}</li>
                        <li><strong>焦点：</strong>${shortCue(fy.highlight, 42)}</li>
                        <li><strong>调养：</strong>${shortCue(fy.advice, 42)}</li>
                      </ul>
                      <details class="p-raw-drawer">
                        <summary>展开 ${fy.year} 年详细推演与调养全文 ▾</summary>
                        <div class="p-raw-body">
                          <div><strong>核心推演：</strong>${fmtRich(fy.highlight)}</div>
                          <div style="margin-top:6px;"><strong>全年气象：</strong>${fmtRich(fy.summary)}</div>
                          <div style="margin-top:6px;"><strong>调养指南：</strong>${fmtRich(fy.advice)}</div>
                        </div>
                      </details>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          ` : ''}
          ` : ''}

          ${wySub === 'sanyin' ? `
          <!-- 全部 16 首陈无择《三因极一病证方论》三因司天方全库 -->
          <div class="p-conclusion-box" style="margin-bottom:14px;">
            <div class="p-conclusion-label">💡 三因司天方：</div>
            <ul class="p-conclusion-list">
              <li>十干岁运方（10首）应对五运太过不及，六气司天方（6首）应对司天在泉，严守「用热远热、用寒远寒」</li>
            </ul>
          </div>
          <div class="filter-toolbar">
            <div class="chip-group">
              <button class="chip ${fType === 'all' ? 'active' : ''}" data-sanyin-filter="all">全部 16 首</button>
              <button class="chip ${fType === 'yun' ? 'active' : ''}" data-sanyin-filter="yun">十干岁运方 (10)</button>
              <button class="chip ${fType === 'qi' ? 'active' : ''}" data-sanyin-filter="qi">六气司天方 (6)</button>
            </div>
            <input id="sanyinSearchInput" class="inline-input" type="text" value="${escHtml(state.sanyinKeyword || '')}" placeholder="搜方名/干支/药味..." />
          </div>
          <div class="p-grid-2">
            ${fList.map((f, fi) => `
              <article class="p-card p-theme-${PASTEL[fi % PASTEL.length]}">
                <div class="p-card-head">
                  <div class="p-card-title-row">
                    <span class="p-card-icon">${escHtml(f.matchKey)}</span>
                    <strong>${escHtml(f.name)}</strong>
                  </div>
                  <span class="p-card-badge">${escHtml(f.eraTitle)}</span>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>组成：</strong>${shortCue(f.composition, 42)}</li>
                    <li><strong>主治：</strong>${shortCue(f.indications, 42)}</li>
                    <li><strong>边界：</strong>${shortCue(f.caution, 42)}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开完整组成、配伍法象与加减心法 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>【经典组成】</strong>${fmtRich(f.composition)}</div>
                      <div style="margin-top:5px;"><strong>【配伍法象】</strong>${fmtRich(f.mechanism)}</div>
                      <div style="margin-top:5px;"><strong>【主治证候】</strong>${fmtRich(f.indications)}</div>
                      <div style="margin-top:5px;"><strong>【加减心法】</strong>${fmtRich(f.modifications)}</div>
                      <div style="margin-top:5px;color:#991b1b;"><strong>⚠ 安全边界：</strong>${fmtRich(f.caution)}</div>
                    </div>
                  </details>
                </div>
              </article>
            `).join('')}
          </div>
          ` : ''}

          ${wySub === 'articles' ? `
          <!-- 6 大深度精讲章与 3 份临证医案 -->
          ${(wl.sections || []).map((sec, idx) => renderRichSectionCard(sec, idx)).join('')}

          <!-- 12 条 Q&A -->
          ${(wl.qaList || []).length ? `
            <section class="meridian-article-card">
              <h2 style="margin:0 0 10px;font-size:20px;color:#312e81;">💬 五运六气最高频实战答疑（${wl.qaList.length} 问）</h2>
              <div class="cw-qa-list">
                ${wl.qaList.map((qa, idx) => `
                  <details class="cw-qa-item" ${idx < 2 ? 'open' : ''}>
                    <summary>Q${idx + 1}：${escHtml(String(qa.q || '').replace(/^\d+[\.、．]\s*/, ''))}</summary>
                    <div class="cw-qa-ans">${fmtRich(qa.a)}</div>
                  </details>
                `).join('')}
              </div>
            </section>
          ` : ''}
          ` : ''}
        `;
      }
    }

    // ---------- 子页签 2：仲景经方 112 首实战总馆 × 十大类方演化树 × 汉制换算 ----------
    else if (tab === 'jingfang') {
      const families = ['全部', '桂枝汤类', '麻黄与葛根类', '柴胡汤类', '泻心与黄连类', '白虎与承气类', '理中与四逆类', '苓桂与水饮类', '活血逐瘀类', '厥阴寒热错杂类', '金匮杂病与妇人类'];
      const schools = jfMeta.dosageSchools || [{ id: 'textbook3', name: '教材通行派（1两=3g）', gramPerLiang: 3, desc: '' }];
      const activeSchool = schools.find((s) => s.id === state.jfDosageSchool) || schools[0];
      const kw = (state.jfKeyword || '').trim().toLowerCase();
      const filteredJf = jfAll.filter((f) => {
        if (state.jfFamily !== '全部' && f.family !== state.jfFamily) return false;
        if (!kw) return true;
        const txt = [
          f.name, f.family, f.sixMeridian, f.source, f.keySymptoms, f.abdominalSign,
          f.huangType, f.niPearl, f.evolution, ...(f.tags || []),
          ...(f.ingredients || []).map((i) => i.herb)
        ].join(' ').toLowerCase();
        return kw.split(/\s+/).every((part) => txt.includes(part));
      });
      const jfPageSize = 12;
      const jfShowAll = !!(state.showAll && state.showAll.jingfang) || !!state.jfShowAll;
      const jfTotalPages = Math.max(1, Math.ceil(filteredJf.length / jfPageSize));
      const jfPage = Math.min(jfTotalPages, Math.max(1, (state.pages && state.pages.jingfang) || 1));
      const shownJf = jfShowAll ? filteredJf : filteredJf.slice((jfPage - 1) * jfPageSize, jfPage * jfPageSize);

      bodyHtml = `
        <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
            <div class="p-conclusion-label">💡 经方总纲：</div>
            <ul class="p-conclusion-list">
              <li>收录 <strong>${jfAll.length} 首仲景经方</strong>，支持汉制四派剂量实时换算与 18 项抓独症一键筛方</li>
              <li>每张卡片显示药味折算、抓独方证与禁忌，完整六经腹诊与煎服法点击卡片下方展开</li>
            </ul>
          </div>
          <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(jfMeta.heroImage || 'assets/images/tcm-jingfang-herb-scroll.jpg')}" data-lightbox-title="${escHtml(jfMeta.title || '仲景经方总馆')}" data-lightbox-caption="${escHtml(jfMeta.heroCaption || '')}">🖼️ 查看经方本草工笔图</button>
        </div>

        <!-- 四幅仲景经方加减演化谱系中文矢量树（默认清爽收合，按需展开不拖长页面） -->
        <details class="kb-folder" style="margin-bottom:18px;background:var(--surface);border:1.5px solid var(--border);padding:14px 16px;border-radius:15px;">
          <summary style="color:#7c2d12;font-size:15px;">🌳 仲景十大类方加减演化谱系树（4 幅全景中文矢量图 · 点击任意图全屏放大）</summary>
          <div class="cw-vectors-2col" style="margin-top:12px;margin-bottom:0;">
            ${[
              ['JF_GUIZHI_TREE', '桂枝汤类方加减演化全图'],
              ['JF_MAHUANG_CHAIHU_TREE', '麻黄类 × 柴胡类双轴演化图'],
              ['JF_XIEXIN_SINI_TREE', '泻心类 × 理中四逆扶阳双壁图'],
              ['JF_WATER_BLOOD_TREE', '阳明白虎承气 × 水饮 × 瘀血类图']
            ].map(([vid, vtitle]) => vecs2[vid] ? `
              <div class="meridian-svg-wrap" data-lightbox-cvec="${vid}" data-lightbox-title="${vtitle}">
                ${vecs2[vid]}
                <div class="meridian-svg-hint"><span>📐 ${vtitle}</span><span>🔍 放大</span></div>
              </div>
            ` : '').join('')}
          </div>
        </details>

        <!-- 汉代古今经方剂量实时换算切换条 -->
        <section class="meridian-overview-card">
          <h2 style="margin:0 0 6px;font-size:18px;color:#7c2d12;">⚖️ 汉代古今经方剂量实时换算器（切换学派，下方全部 ${jfAll.length} 首经方克数瞬间同步重算！）</h2>
          <div style="font-size:12.8px;color:#991b1b;margin-bottom:10px;">⚠ 学术换算仅供学习考证与执业医师参考；凡含附子、川乌、细辛、半夏、麻黄、大黄、水蛭等药味，临床处方严守《中国药典》安全限量与先煎规程，严禁自行按文物极量煎服！</div>
          <div class="jf-school-bar">
            ${schools.map((sc) => `
              <button class="jf-school-btn ${sc.id === activeSchool.id ? 'active' : ''}" data-jf-school="${escHtml(sc.id)}">
                <strong>${escHtml(sc.name)}</strong>
                <span>${escHtml((sc.desc || '').slice(0, 38))}…</span>
              </button>
            `).join('')}
          </div>
          <div style="font-size:12.8px;color:#57534e;background:var(--surface-soft);padding:8px 12px;border-radius:9px;">
            <strong>当前折算标准：</strong>${escHtml(activeSchool.name)} — ${escHtml(activeSchool.desc)}
          </div>
        </section>

        <!-- 十大类方筛选 + 18项抓独症/腹诊一键秒筛 -->
        <div class="filter-toolbar" style="flex-direction:column;align-items:stretch;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div class="chip-group">
              ${families.map((fm) => {
                const cnt = fm === '全部' ? jfAll.length : jfAll.filter((x) => x.family === fm).length;
                return `<button class="chip ${state.jfFamily === fm ? 'active' : ''}" data-jf-family="${escHtml(fm)}">${escHtml(fm)} (${cnt})</button>`;
              }).join('')}
            </div>
            <input id="jfSearchInput" class="inline-input" style="min-width:260px;" type="text" value="${escHtml(state.jfKeyword || '')}" placeholder="搜方名/主症/腹诊/药味/体质：如 胸胁苦满、桂枝、半夏..." />
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <span style="font-size:12px;font-weight:700;color:#7c2d12;">🎯 抓独症一键筛方：</span>
            ${(jfMeta.quickTags || []).map((tg) => `
              <button class="s-chip ${state.jfKeyword === tg ? 'selected-herb' : ''}" data-jf-quicktag="${escHtml(tg)}">${escHtml(tg)}</button>
            `).join('')}
            ${state.jfKeyword ? `<button class="s-chip" data-jf-quicktag="">✕ 清空关键词</button>` : ''}
          </div>
        </div>

        <div style="font-size:13.2px;color:var(--text-muted);margin-bottom:12px;">
          命中 <strong>${filteredJf.length}</strong> 首仲景经方（当前展示 <strong>${shownJf.length}</strong> 首 · 已按 <strong>1 两 = ${activeSchool.gramPerLiang}g</strong> 实时折算）
        </div>

        <div class="p-grid-2">
          ${shownJf.length ? shownJf.map((f, ji) => `
            <article class="p-card p-theme-${PASTEL[ji % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row">
                  <span class="p-card-icon">📜</span>
                  <strong>${escHtml(f.name)}</strong>
                </div>
                <span class="p-card-badge">${escHtml(f.family)} · ${escHtml(f.source)}</span>
              </div>
              <div class="p-card-body">
                <div class="jf-herb-chips" style="margin-bottom:8px;">
                  ${(f.ingredients || []).map((ing) => `
                    <span class="jf-herb-chip">${escHtml(ing.herb)}${ing.prep ? `(${escHtml(ing.prep)})` : ''} ${ing.amount}${escHtml(ing.unit)}<em>≈${escHtml(convertHanIngredient(ing, activeSchool.gramPerLiang))}</em></span>
                  `).join('')}
                </div>
                <ul class="p-bullets">
                  <li><strong>抓独方证：</strong>${shortCue(f.keySymptoms, 42)}</li>
                  <li><strong>腹诊体质：</strong>${shortCue(f.abdominalSign, 24)}；${shortCue(f.huangType, 22)}</li>
                  <li><strong>煎服与禁忌：</strong>${shortCue(f.safety, 42)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开完整六经、腹诊、药人、煎服与安全红线 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>【六经八纲】</strong>${escHtml(f.sixMeridian)}</div>
                    <div style="margin-top:5px;"><strong>【抓独症 / 方证】</strong>${fmtRich(f.keySymptoms)}</div>
                    <div style="margin-top:5px;"><strong>【经方腹诊】</strong>${fmtRich(f.abdominalSign)}</div>
                    <div style="margin-top:5px;"><strong>【黄煌方人体质】</strong>${fmtRich(f.huangType)}</div>
                    <div style="margin-top:5px;"><strong>【临证心法与演化】</strong>${fmtRich(f.niPearl)} ｜ ${fmtRich(f.evolution)}</div>
                    <div style="margin-top:5px;"><strong>【仲景煎服法】</strong>${fmtRich(f.decoction)}</div>
                    <div style="margin-top:5px;color:#991b1b;"><strong>⚠ 安全红线：</strong>${fmtRich(f.safety)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('') : '<div class="info-card">未找到匹配的仲景经方，请更换关键词或重置类方筛选。</div>'}
        </div>

        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(filteredJf.length, jfPage, jfPageSize, 'jingfang', jfShowAll) : ''}

        <!-- 4 大经方专题理论精讲（清爽收合，随时展开深读） -->
        ${(jfMeta.guides || []).length ? `
          <details class="kb-folder" style="margin-top:18px;background:var(--surface);border:1.5px solid var(--border);padding:14px 16px;border-radius:15px;">
            <summary style="color:#7c2d12;font-size:15px;">📖 展开查看：四大经方专题理论精讲（${(jfMeta.guides || []).length} 篇深度长文）</summary>
            <div style="margin-top:14px;">
              ${(jfMeta.guides || []).map((g, gi) => renderRichSectionCard(g, gi)).join('')}
            </div>
          </details>
        ` : ''}
      `;
    }

    // ---------- 子页签 3：中医六大经典外治实操馆 ----------
    else if (tab === 'external') {
      if (!ext) {
        bodyHtml = `<div class="info-card">外治实操数据加载中。</div>`;
      } else {
        const therapies = ext.externalTherapies || [];
        const activeTh = therapies.find((x) => x.id === state.extTherapyId) || therapies[0];
        const pKw = (state.extProtoKeyword || '').trim().toLowerCase();
        const protos = (ext.externalProtocols || []).filter((p) => !pKw || [p.condition, p.category, p.therapy, p.points, p.duration, p.redFlag].join(' ').toLowerCase().includes(pKw));
        const extSub = state.extSubTab || 'therapies';

        bodyHtml = `
          <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
            <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
              <div class="p-conclusion-label">💡 外治核心：</div>
              <ul class="p-conclusion-list">
                <li>涵盖 <strong>艾灸、刮痧、拔罐、刺络放血、五音疗愈、穴位贴敷</strong> 及 <strong>八段锦真人八式</strong></li>
                <li>含真实真人操作图（点击放大）与 20 症联合速查表，逐项列出操作参数与禁忌红线</li>
              </ul>
            </div>
            <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(ext.externalHero?.image)}" data-lightbox-title="${escHtml(ext.externalHero?.title)}" data-lightbox-caption="${escHtml(ext.externalHero?.caption)}">🖼️ 查看五音外治工笔图</button>
          </div>

          <div class="subblock-nav-bar">
            <button class="chip ${extSub === 'therapies' ? 'active' : ''}" data-ext-sub="therapies">🔥 六大外治规范（含真人动作与五音合成）</button>
            <button class="chip ${extSub === 'baduanjin' ? 'active' : ''}" data-ext-sub="baduanjin">🧘 八段锦全套八式真人跟练</button>
            <button class="chip ${extSub === 'protocols' ? 'active' : ''}" data-ext-sub="protocols">📋 20症居家外治联合速查表</button>
          </div>

          ${extSub === 'therapies' ? `
          <div class="chip-group" style="margin-bottom:16px;">
            ${therapies.map((th) => `
              <button class="chip ${activeTh && activeTh.id === th.id ? 'active' : ''}" data-ext-therapy="${escHtml(th.id)}">${escHtml(th.name)}</button>
            `).join('')}
          </div>

          ${activeTh ? `
            <section class="meridian-article-card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <h2 style="margin:0;font-size:21px;color:#1b4332;">${escHtml(activeTh.name)}</h2>
                <span class="acu-special-tag">${escHtml(activeTh.tagline)}</span>
              </div>
              <div class="meridian-flow-box"><strong>核心机理：</strong>${fmtRich(activeTh.principle)}</div>
              ${(() => {
                const extPhotoMap = {
                  moxa: { src: 'assets/images/real-ext-moxa.jpg', title: '安全温和悬灸（足三里）真人规范操作示范', cap: '艾条燃端距皮肤约 2.5–3 cm 温和悬灸，施术者另一手食中指轻放穴旁实时感受皮温，严防糖尿病神经病变者或长辈低温烫伤。' },
                  guasha: { src: 'assets/images/real-ext-guasha.jpg', title: '背部膀胱经 45° 单向刮痧真人规范示范', cap: '涂足量刮痧油后以 45° 倾角沿脊柱两侧膀胱经由上向下单向轻柔刮拭，切忌来回暴力干刮与直接硬磕棘突骨面，出痧即止。' },
                  cupping: { src: 'assets/images/real-ext-cupping.jpg', title: '背部玻璃火罐安全留罐分布真人示范', cap: '沿脊柱双侧肩胛间与腰背肌丰厚区对称留罐（严密避开脊柱骨突、皮肤破损与颈前大血管），每次留罐 5–10 分钟防起水疱。' }
                };
                const ep = extPhotoMap[activeTh.id];
                if (!ep) return '';
                return `
                  <div class="meridian-real-photo-card" style="margin:12px 0 14px;max-width:740px;" data-lightbox-img="${ep.src}" data-lightbox-title="${escHtml(ep.title)}" data-lightbox-caption="${escHtml(ep.cap)}">
                    <img src="${ep.src}" alt="${escHtml(ep.title)}" loading="lazy" />
                    <div class="meridian-svg-hint"><span>🧍 真人规范示范：${escHtml(ep.title)}</span><span>🔍 点击放大</span></div>
                  </div>
                `;
              })()}
              ${activeTh.id === 'fivetones' ? `
                <div class="fivetone-studio">
                  <div>
                    <h3 style="margin:0 0 6px;font-size:16.5px;color:#1b4332;">🎵 《黄帝内经》五音古琴泛音在线合成体验（零依赖离线可响）</h3>
                    <div style="font-size:12.6px;color:var(--text-muted);margin-bottom:10px;">点选任意一音，实时生成舒缓古琴纯泛音共振和声（再点可平滑淡出停止）：</div>
                    <div class="chip-group">
                      <button class="chip" data-play-tone="jue">🎵 角音 Mi（木·疏肝）</button>
                      <button class="chip" data-play-tone="zhi">🎵 徵音 Sol（火·养心）</button>
                      <button class="chip" data-play-tone="gong">🎵 宫音 Do（土·健脾）</button>
                      <button class="chip" data-play-tone="shang">🎵 商音 Re（金·润肺）</button>
                      <button class="chip" data-play-tone="yu">🎵 羽音 La（水·安肾）</button>
                      <button class="chip" data-stop-tone="1">⏹ 静音</button>
                    </div>
                    <div id="fiveToneStatus" style="font-size:12.5px;color:#1b4332;font-weight:700;margin-top:9px;">点击上方任意一音，聆听柔和泛音和声（建议调低音量配合深呼吸放松）</div>
                  </div>
                  <div class="breath-orb-wrap">
                    <div id="breathOrb" class="breath-orb">准备静心</div>
                    <button id="breathCoachBtn" class="btn-outline" style="font-size:12.5px;padding:7px 12px;" data-toggle-breath="1">🌬️ 启动 4-7-8 助眠减压呼吸光环</button>
                  </div>
                </div>
              ` : ''}
              <div class="p-grid-2" style="margin-bottom:12px;">
                <article class="p-card p-theme-mint">
                  <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">✋</span><strong>操作要点与器械</strong></div></div>
                  <div class="p-card-body">
                    <ul class="p-bullets">
                      <li><strong>器械准备：</strong>${shortCue(activeTh.tools, 42)}</li>
                      ${(activeTh.methods || []).slice(0, 3).map((m) => `<li>${shortCue(m, 42)}</li>`).join('')}
                    </ul>
                    <details class="p-raw-drawer">
                      <summary>展开完整 ${(activeTh.methods || []).length} 项操作规范与参数 ▾</summary>
                      <div class="p-raw-body">
                        <div><strong>🧰 器械与介质：</strong>${fmtRich(activeTh.tools)}</div>
                        <ul class="bullet-list" style="margin-top:6px;">
                          ${(activeTh.methods || []).map((m) => `<li>${fmtRich(m)}</li>`).join('')}
                        </ul>
                      </div>
                    </details>
                  </div>
                </article>
                <article class="p-card p-theme-rose">
                  <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">🚨</span><strong>绝对禁忌与术后护理</strong></div></div>
                  <div class="p-card-body">
                    <ul class="p-bullets">
                      <li><strong>核心禁忌：</strong>${shortCue(activeTh.contraindications, 44)}</li>
                      <li><strong>术后护理：</strong>${shortCue(activeTh.aftercare, 44)}</li>
                    </ul>
                    <details class="p-raw-drawer">
                      <summary>展开完整禁忌红线与护理细节 ▾</summary>
                      <div class="p-raw-body">
                        <div style="color:#991b1b;"><strong>🚨 绝对禁忌：</strong>${fmtRich(activeTh.contraindications)}</div>
                        <div style="margin-top:6px;"><strong>🌿 术后护理：</strong>${fmtRich(activeTh.aftercare)}</div>
                      </div>
                    </details>
                  </div>
                </article>
              </div>
              ${activeTh.diagnostics && activeTh.diagnostics.headers ? `
                <div class="extra-table-title">▸ ${escHtml(activeTh.diagnostics.title || '辨象与操作对照表')}</div>
                <div class="table-scroll">
                  <table class="med-table">
                    <thead><tr>${activeTh.diagnostics.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                    <tbody>${(activeTh.diagnostics.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(c)}</strong>` : fmtRich(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>
              ` : ''}
            </section>
          ` : ''}
          ` : ''}

          ${extSub === 'baduanjin' ? `
          <section class="meridian-article-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div>
                <h2 style="margin:0;font-size:20px;color:#14532d;">🧘 传统导引 · 健身气功八段锦全套八式真人示范跟练</h2>
                <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">点击任一四联高清大图全屏放大，全家人每日早晚各练 10 分钟（调三焦、疏肝胆、强脾胃、固肾腰）！</div>
              </div>
              <button class="btn-outline" data-jump-system="tcm" data-jump-course="tcm-constitution-solar">📖 查看八段锦呼吸与细节全表 →</button>
            </div>
            <div class="cw-vectors-2col">
              <div class="meridian-real-photo-card" data-lightbox-img="assets/images/real-baduanjin-1-4.jpg" data-lightbox-title="健身气功·八段锦第 1–4 式真人示范分解" data-lightbox-caption="左上① 双手托天理三焦｜右上② 左右开弓似射雕｜左下③ 调理脾胃须单举｜右下④ 五劳七伤往后瞧。动作柔和连贯，呼吸自然深长不憋气。">
                <img src="assets/images/real-baduanjin-1-4.jpg" alt="八段锦第1至4式真人示范分解图" loading="lazy" />
                <div class="meridian-svg-hint"><span>①托天理三焦 · ②左右开弓 · ③调理脾胃 · ④往后瞧</span><span>🔍 点击放大</span></div>
              </div>
              <div class="meridian-real-photo-card" data-lightbox-img="assets/images/real-baduanjin-5-8.jpg" data-lightbox-title="健身气功·八段锦第 5–8 式真人示范分解" data-lightbox-caption="左上⑤ 摇头摆尾去心火｜右上⑥ 两手攀足固肾腰｜左下⑦ 攒拳怒目增气力｜右下⑧ 背后七颠百病消。腰椎间盘急性突出及严重高血压者慎做深弯腰。">
                <img src="assets/images/real-baduanjin-5-8.jpg" alt="八段锦第5至8式真人示范分解图" loading="lazy" />
                <div class="meridian-svg-hint"><span>⑤摇头摆尾 · ⑥两手攀足 · ⑦攒拳怒目 · ⑧背后七颠</span><span>🔍 点击放大</span></div>
              </div>
            </div>
          </section>
          ` : ''}

          ${extSub === 'protocols' ? `
          <section class="meridian-article-card">
            <h2 style="margin:0 0 8px;font-size:20px;color:#7c2d12;">📋 20 种居家常见病症外治联合速查处方表</h2>
            <div class="filter-toolbar">
              <div style="font-size:13px;color:var(--text-muted);">共匹配 <strong>${protos.length}</strong> / ${(ext.externalProtocols || []).length} 项</div>
              <input id="extProtoSearchInput" class="inline-input" type="text" value="${escHtml(state.extProtoKeyword || '')}" placeholder="搜病症或外治法：如 落枕、痛经、感冒、艾灸、刮痧..." />
            </div>
            <div class="table-scroll">
              <table class="med-table">
                <thead><tr><th>常见病症</th><th>首选外治组合</th><th>核心靶区 / 穴位</th><th>操作时长与频次</th><th>⚠ 就医排查红灯</th></tr></thead>
                <tbody>
                  ${protos.map((p) => `
                    <tr>
                      <td><strong>${escHtml(p.condition)}</strong><br/><span class="badge">${escHtml(p.category)}</span></td>
                      <td>${fmtRich(p.therapy)}</td>
                      <td><strong style="color:#1b4332;">${escHtml(p.points)}</strong></td>
                      <td>${fmtRich(p.duration)}</td>
                      <td style="color:#991b1b;">${fmtRich(p.redFlag)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
          ` : ''}
        `;
      }
    }

    // ---------- 子页签 4：我的医学书房、笔记、跨设备备份与三级学习路线 ----------
    else if (tab === 'study') {
      const prog = state.progress || { mastered: {}, bookmarks: {}, wrongBook: {}, notes: [] };
      const masteredCount = Object.values(prog.mastered || {}).filter(Boolean).length;
      const bookmarkIds = Object.keys(prog.bookmarks || {}).filter((k) => prog.bookmarks[k]);
      const wrongCount = Object.keys(prog.wrongBook || {}).filter((k) => prog.wrongBook[k]).length;
      const notes = Array.isArray(prog.notes) ? prog.notes : [];
      const allCoursesMap = {};
      [...(DATA.westernCourses || []), ...(DATA.tcmCourses || [])].forEach((c) => { allCoursesMap[c.id] = c; });

      bodyHtml = `
        <div class="meridian-hero-stats" style="margin-bottom:20px;">
          <div class="info-card" style="text-align:center;"><div style="font-size:26px;font-weight:900;color:#15803d;">${masteredCount} / ${SITE_STATS.totalCourses}</div><div style="font-size:12.5px;color:var(--text-muted);">已打卡掌握学科</div></div>
          <div class="info-card" style="text-align:center;"><div style="font-size:26px;font-weight:900;color:#b45309;">${bookmarkIds.length}</div><div style="font-size:12.5px;color:var(--text-muted);">星标收藏学科</div></div>
          <div class="info-card" style="text-align:center;"><div style="font-size:26px;font-weight:900;color:#dc2626;">${wrongCount}</div><div style="font-size:12.5px;color:var(--text-muted);">考场待攻克错题</div></div>
          <div class="info-card" style="text-align:center;"><div style="font-size:26px;font-weight:900;color:#4c1d95;">${notes.length}</div><div style="font-size:12.5px;color:var(--text-muted);">个人医学学习笔记</div></div>
        </div>

        ${vecs2.STUDY_ROADMAP ? `
          <div class="meridian-svg-wrap" style="margin-bottom:20px;" data-lightbox-cvec="STUDY_ROADMAP" data-lightbox-title="岐黄·协和 三阶系统医学学习路线图">
            ${vecs2.STUDY_ROADMAP}
            <div class="meridian-svg-hint"><span>📐 零基础 → 高校深挖 → 临床精通 三级路线图</span><span>🔍 点击放大</span></div>
          </div>
        ` : ''}

        <!-- 快捷三级直通卡 -->
        <div class="cards-grid-3" style="margin-bottom:20px;">
          <div class="info-card">
            <h4>🌱 第一阶 · 零基础居家守护</h4>
            <p style="font-size:13px;color:var(--text-muted);">先做九体质测评 → 练陈玉琴/吴清忠一式三招 → 学会体检速查、用药避坑与家庭急救。</p>
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              <button class="btn-outline" data-go-tool="constitution">九体质测评</button>
              <button class="btn-outline" data-go-meridian="chenwu">循经指压</button>
              <button class="btn-outline" data-go-tool="drugsafety">用药避坑</button>
            </div>
          </div>
          <div class="info-card">
            <h4>📚 第二阶 · 院校体系打底</h4>
            <p style="font-size:13px;color:var(--text-muted);">西医攻通解剖生理病理药理诊断，中医打牢中基中诊本草方剂与 361 国标正经全穴。</p>
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              <button class="btn-outline" data-go-view="western">西医32科</button>
              <button class="btn-outline" data-go-view="tcm">中医32科</button>
              <button class="btn-outline" data-go-meridian="atlas361">361正经全穴</button>
            </div>
          </div>
          <div class="info-card">
            <h4>🏆 第三阶 · 临床与经典殿堂</h4>
            <p style="font-size:13px;color:var(--text-muted);">贯通西医单病种滴定与读片 ICU，研习 112 首仲景经方演化树、五运六气与 192 题模拟考场。</p>
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              <button class="btn-outline" data-classics-tab="jingfang">112首经方</button>
              <button class="btn-outline" data-classics-tab="wuyun">五运六气</button>
              <button class="btn-outline" data-go-tool="exam">192题考场</button>
            </div>
          </div>
        </div>

        <!-- 个人医学笔记本 -->
        <section class="meridian-article-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <h2 style="margin:0;font-size:20px;color:#4c1d95;">📓 我的医学读书与临证笔记（本地持久保存 · 支持跨设备导出备份）</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn-classics" data-export-progress="1">⬇ 一键导出全部进度与笔记 (.json)</button>
              <label class="btn-outline" style="cursor:pointer;display:inline-flex;align-items:center;">
                ⬆ 导入恢复备份
                <input type="file" id="importProgressFile" accept="application/json" style="display:none;" />
              </label>
            </div>
          </div>

          <div class="study-note-form">
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <input id="studyNoteTitle" class="inline-input" style="flex:1;min-width:200px;" type="text" placeholder="笔记标题（如：2026丙午年养生体会 / 小柴胡汤合方心得 / 血压记录）" />
              <select id="studyNoteTag" class="calc-select" style="width:150px;">
                <option value="经方心得">📜 经方心得</option>
                <option value="经络穴位">🧭 经络穴位</option>
                <option value="五运六气">☯ 五运六气</option>
                <option value="西医临床">🩺 西医临床</option>
                <option value="家庭备忘">🏠 家庭备忘</option>
              </select>
            </div>
            <textarea id="studyNoteBody" class="study-textarea" placeholder="在此记录你的读医感悟、临床随记、家人用药或体质调养日记……"></textarea>
            <div>
              <button class="btn-meridian" data-save-study-note="1">＋ 保存到我的书房</button>
            </div>
          </div>

          ${notes.length ? `
            <div class="cards-grid-3">
              ${notes.map((n) => `
                <div class="info-card">
                  <h4>${escHtml(n.title)} <span class="badge">${escHtml(n.tag)}</span></h4>
                  <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:6px;">记录于 ${escHtml(n.time)}</div>
                  <div style="font-size:13.3px;white-space:pre-wrap;line-height:1.65;margin-bottom:10px;">${escHtml(n.body)}</div>
                  <button class="btn-outline" style="font-size:12px;padding:4px 10px;color:#b91c1c;" data-del-study-note="${escHtml(n.id)}">删除</button>
                </div>
              `).join('')}
            </div>
          ` : '<div style="font-size:13.5px;color:var(--text-muted);padding:12px 0;">暂无个人笔记，在上方写下你的第一条医学读书随记吧！</div>'}
        </section>

        ${window.EXTENSIONS_ENGINE ? window.EXTENSIONS_ENGINE.renderFamilyHealthWidget(ctx) : ''}

        ${bookmarkIds.length ? `
          <section class="meridian-article-card">
            <h2 style="margin:0 0 10px;font-size:18px;color:#7c2d12;">⭐ 我收藏的学科（${bookmarkIds.length} 门）</h2>
            <div class="chip-group">
              ${bookmarkIds.map((cid) => {
                const c = allCoursesMap[cid];
                if (!c) return '';
                return `<button class="chip" data-jump-system="${c.system}" data-jump-course="${c.id}">★ ${escHtml(c.title)} →</button>`;
              }).join('')}
            </div>
          </section>
        ` : ''}
      `;
    }

    // ---------- 子页签 5：历代中医古籍藏经阁（含 ima 藏书名录）× 中医实战四大补遗 ----------
    else if (tab === 'ancient') {
      bodyHtml = window.EXTENSIONS_ENGINE ? window.EXTENSIONS_ENGINE.renderAncientClassicsTab(ctx) : '<div class="info-card">古籍藏经阁引擎加载中…</div>';
    }

    return `
      <header class="p-page-header">
        <h1>五运六气 · 仲景经方 · 古籍藏经阁 · 家庭健康书房</h1>
        <div class="p-conclusion-box">
          <div class="p-conclusion-label">💡 核心结论：</div>
          <ul class="p-conclusion-list">
            <li>支持 <strong>1900–2100 年五运六气排盘</strong>，一键推算岁运、司天在泉与 16 首陈无择三因司天方</li>
            <li>收录 <strong>${jfAll.length || 112} 首仲景经方</strong>（含四派汉制克数实时换算与 4 幅类方演化树）及 <strong>169 部历代古籍与四大补遗</strong></li>
            <li>含艾灸/刮痧/拔罐/五音等六大外治与八段锦真人示范，以及纯本地家庭慢病趋势档案与复诊一页纸</li>
          </ul>
        </div>
      </header>

      <div class="meridian-subtabs" role="tablist">
        <button class="meridian-subtab ${tab === 'wuyun' ? 'active' : ''}" data-classics-tab="wuyun">☯ 五运六气排盘 & 三因司天方</button>
        <button class="meridian-subtab ${tab === 'jingfang' ? 'active' : ''}" data-classics-tab="jingfang">📜 仲景经方 (${jfAll.length || 112}首) & 汉制换算</button>
        <button class="meridian-subtab ${tab === 'ancient' ? 'active' : ''}" data-classics-tab="ancient">📚 古籍藏经阁 & 四大补遗</button>
        <button class="meridian-subtab ${tab === 'external' ? 'active' : ''}" data-classics-tab="external">🔥 中医六大外治实操馆</button>
        <button class="meridian-subtab ${tab === 'study' ? 'active' : ''}" data-classics-tab="study">👨‍👩‍👧 家庭健康档案 & 书房备份</button>
      </div>

      ${bodyHtml}
    `;
  }

  function renderRichSectionCard(sec, sIdx = 0) {
    return `
      <section class="meridian-article-card">
        <h2 style="margin:0 0 8px;font-size:20px;color:#18181b;">${escHtml(sec.heading)}</h2>
        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderChapterSummaryCard(sec, sIdx, false) : ''}
        ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderEnhancedProse(sec.paragraphs || [], 'cards', `rich-${sIdx}`) : `<div class="textbook-prose">${(sec.paragraphs || []).map((p) => `<p>${fmtRich(p)}</p>`).join('')}</div>`}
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
        ${(sec.caseStudies || []).length ? `
          <div class="p-grid-2" style="margin-top:14px;">
            ${sec.caseStudies.map((cs, csi) => `
              <article class="p-card p-theme-${PASTEL[csi % PASTEL.length]}">
                <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">🩺</span><strong>${escHtml(cs.title || '临床医案')}</strong></div></div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    ${cs.patient || cs.presentation || cs.scenario ? `<li><strong>病史情境：</strong>${shortCue(cs.patient || cs.presentation || cs.scenario, 42)}</li>` : ''}
                    ${cs.diagnosis || cs.takeaway || cs.plan ? `<li><strong>辨治启示：</strong>${shortCue(cs.diagnosis || cs.takeaway || cs.plan, 42)}</li>` : ''}
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开完整医案与转归启示 ▾</summary>
                    <div class="p-raw-body">
                      ${cs.patient ? `<div><strong>【对象与背景】</strong>${fmtRich(cs.patient)}</div>` : ''}
                      ${cs.presentation ? `<div style="margin-top:4px;"><strong>【主诉与气候/证候】</strong>${fmtRich(cs.presentation)}</div>` : ''}
                      ${cs.scenario ? `<div style="margin-top:4px;"><strong>【临床情境】</strong>${fmtRich(cs.scenario)}</div>` : ''}
                      ${cs.diagnosis ? `<div style="margin-top:4px;"><strong>【辨证与运气判断】</strong>${fmtRich(cs.diagnosis)}</div>` : ''}
                      ${cs.analysis ? `<div style="margin-top:4px;"><strong>【病机分析】</strong>${fmtRich(cs.analysis)}</div>` : ''}
                      ${cs.treatment ? `<div style="margin-top:4px;"><strong>【处方与调治】</strong>${fmtRich(cs.treatment)}</div>` : ''}
                      ${cs.plan ? `<div style="margin-top:4px;"><strong>【方案与处置】</strong>${fmtRich(cs.plan)}</div>` : ''}
                      ${cs.outcome ? `<div style="margin-top:4px;"><strong>【转归随访】</strong>${fmtRich(cs.outcome)}</div>` : ''}
                      ${cs.takeaway ? `<div style="margin-top:4px;color:#14532d;"><strong>【核心启示】</strong>${fmtRich(cs.takeaway)}</div>` : ''}
                    </div>
                  </details>
                </div>
              </article>
            `).join('')}
          </div>
        ` : ''}
        ${sec.pearl ? `<div class="pearl-box"><strong>💡 核心心法与理性边界：</strong>${fmtRich(sec.pearl)}</div>` : ''}
      </section>
    `;
  }

  // ===================== 四、工具页新增①：中药十八反十九畏 × 中西药冲突实时扫雷仪 =====================
  function matchNameInList(selectedName, targetList) {
    const s = String(selectedName || '').trim();
    return (targetList || []).some((t) => s === t || s.includes(t) || t.includes(s));
  }

  function renderDrugSafetyTool(ctx) {
    const { DATA, state } = ctx;
    const ds = DATA.drugSafety;
    const vecs2 = DATA.classicVectors2 || {};
    if (!ds) return `<div class="info-card">用药安全规则库加载中。</div>`;

    const selHerbs = state.safetyHerbs || [];
    const selWests = state.safetyWests || [];
    const pregMode = !!state.safetyPregnant;
    const alerts = [];

    // 1. 十八反扫描
    (ds.shibafan || []).forEach((rule) => {
      const hitA = selHerbs.filter((h) => matchNameInList(h, rule.groupA));
      const hitB = selHerbs.filter((h) => matchNameInList(h, rule.groupB));
      if (hitA.length && hitB.length) {
        alerts.push({
          lvl: 'danger',
          title: `🚨 触发【十八反】配伍红线：${hitA.join('、')} ✕ ${hitB.join('、')}`,
          body: `${rule.song ? `（${rule.song}）` : ''}${rule.risk} ｜ <strong>规范建议：</strong>${rule.advice}`
        });
      }
    });

    // 2. 十九畏扫描
    (ds.shijiuwei || []).forEach((rule) => {
      const hitA = selHerbs.filter((h) => matchNameInList(h, rule.groupA));
      const hitB = selHerbs.filter((h) => matchNameInList(h, rule.groupB));
      if (hitA.length && hitB.length) {
        alerts.push({
          lvl: 'danger',
          title: `⛔ 触发【十九畏】配伍禁忌：${hitA.join('、')} ✕ ${hitB.join('、')}`,
          body: `${rule.song ? `（${rule.song}）` : ''}${rule.risk} ｜ <strong>规范建议：</strong>${rule.advice}`
        });
      }
    });

    // 3. 中西药联用冲突扫描
    (ds.herbWestConflicts || []).forEach((rule) => {
      if (!selWests.includes(rule.westId)) return;
      const hitH = selHerbs.filter((h) => matchNameInList(h, rule.herbs));
      if (hitH.length) {
        const wObj = (ds.westDrugClasses || []).find((w) => w.id === rule.westId);
        alerts.push({
          lvl: rule.severity === 'danger' ? 'danger' : 'warn',
          title: `${rule.severity === 'danger' ? '🚨' : '⚠'} 中西药高危相互作用：${wObj ? wObj.name : rule.westId} ＋ ${hitH.join('、')}（${rule.title}）`,
          body: `<strong>机制：</strong>${rule.mechanism} ｜ <strong>处置建议：</strong>${rule.recommendation}`
        });
      }
    });

    // 4. 妊娠禁忌扫描
    if (pregMode) {
      (ds.pregnancyRules || []).forEach((pr) => {
        const hit = selHerbs.find((h) => matchNameInList(h, [pr.herb, ...(pr.aliases || [])]));
        if (hit) {
          alerts.push({
            lvl: pr.level === '绝对禁用' ? 'danger' : 'warn',
            title: `🤰 孕期用药${pr.level}预警：${hit}`,
            body: pr.reason
          });
        }
      });
    }

    // 5. 毒药与特殊先煎提醒
    (ds.toxicHerbs || []).forEach((tx) => {
      const hit = selHerbs.find((h) => matchNameInList(h, [tx.herb, ...(tx.aliases || [])]));
      if (hit) {
        alerts.push({
          lvl: tx.toxLevel && tx.toxLevel.includes('剧毒') ? 'danger' : 'warn',
          title: `⚗ 毒性/特殊煎煮红线提醒：${hit}（${tx.toxLevel}）`,
          body: `<strong>炮制：</strong>${tx.processing} ｜ <strong>限量与煎法：</strong>${tx.decoctionRule} ｜ <strong>中毒信号：</strong>${tx.symptoms}`
        });
      }
    });

    return `
      ${vecs2.DRUG_CONFLICT_MAP ? `
        <div class="meridian-svg-wrap" style="margin-bottom:18px;" data-lightbox-cvec="DRUG_CONFLICT_MAP" data-lightbox-title="临床用药安全四重防线速览图">
          ${vecs2.DRUG_CONFLICT_MAP}
          <div class="meridian-svg-hint"><span>📐 十八反十九畏与中西药联用四重防线图</span><span>🔍 点击放大</span></div>
        </div>
      ` : ''}

      <div class="meridian-article-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h2 style="margin:0;font-size:20px;color:#991b1b;">🛡️ ${escHtml(ds.title)}</h2>
            <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">点击勾选待配中药与正在服用的西药，下方毫秒级自动扫雷！</div>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="preset-btn" data-safety-demo="fan18">演示：附子+半夏+甘草+甘遂</button>
            <button class="preset-btn" data-safety-demo="warfarin">演示：华法林+丹参+当归</button>
            <button class="preset-btn" data-safety-demo="bp">演示：降压利尿+麻黄+甘草</button>
            <button class="btn-outline" data-safety-clear="1">清空重选</button>
          </div>
        </div>

        <div style="margin-bottom:14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <button class="chip ${pregMode ? 'active' : ''}" style="${pregMode ? 'background:#be185d;border-color:#be185d;' : ''}" data-safety-preg="1">
            🤰 ${pregMode ? '已开启：孕期/备孕安全严查模式' : '点击开启：孕期/备孕用药禁忌筛查'}
          </button>
          <span style="font-size:12.8px;color:var(--text-muted);">已选 <strong>${selHerbs.length}</strong> 味中药 ＋ <strong>${selWests.length}</strong> 类在服西药</span>
        </div>

        <!-- 实时扫雷结果区 -->
        <div style="margin-bottom:18px;">
          ${alerts.length ? alerts.map((al) => `
            <div class="safety-alert-card lvl-${al.lvl}">
              <div style="font-weight:800;margin-bottom:3px;">${escHtml(al.title)}</div>
              <div>${fmtRich(al.body)}</div>
            </div>
          `).join('') : `
            <div class="safety-alert-card lvl-ok">
              <strong>✅ 当前组合未触发已知的十八反、十九畏及高危中西药冲突。</strong>（提示：本检测仪覆盖临床高频红线，实际处方与联用仍须由执业医师/药师结合肝肾功能及剂量最终审核，中西药常规建议间隔 1–2 小时服用。）
            </div>
          `}
        </div>

        <div class="safety-picker-grid">
          <div class="safety-panel">
            <h3 style="margin:0 0 4px;font-size:15.5px;color:#1b4332;">🌿 第一步：勾选待配中药（共 ${(ds.quickHerbs || []).length} 味高频药）</h3>
            <div class="safety-chip-pool">
              ${(ds.quickHerbs || []).map((hb) => `
                <button class="s-chip ${selHerbs.includes(hb) ? 'selected-herb' : ''}" data-safety-herb="${escHtml(hb)}">${escHtml(hb)}</button>
              `).join('')}
            </div>
          </div>
          <div class="safety-panel">
            <h3 style="margin:0 0 4px;font-size:15.5px;color:#1e3a8a;">💊 第二步：勾选正在服用的西药大类（共 ${(ds.westDrugClasses || []).length} 类）</h3>
            <div class="safety-chip-pool">
              ${(ds.westDrugClasses || []).map((w) => `
                <button class="s-chip ${selWests.includes(w.id) ? 'selected-west' : ''}" data-safety-west="${escHtml(w.id)}" title="${escHtml(w.examples)}">${escHtml(w.name)}</button>
              `).join('')}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:10px;">
              常见代表药：${(ds.westDrugClasses || []).filter((w) => selWests.includes(w.id)).map((w) => `${w.name}(${w.examples})`).join('；') || '点击上方药类即可勾选并查看冲突'}
            </div>
          </div>
        </div>
      </div>

      <!-- 32味高危毒药炮制与先煎速查表 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 10px;font-size:19px;color:#991b1b;">⚗ 高危毒性 / 特殊煎煮中药炮制减毒红线库（${(ds.toxicHerbs || []).length} 味）</h2>
        <div class="table-scroll">
          <table class="med-table">
            <thead><tr><th>药名</th><th>毒性等级</th><th>规范炮制减毒法</th><th>限量与特殊煎法</th><th>中毒预警与应急</th></tr></thead>
            <tbody>
              ${(ds.toxicHerbs || []).map((tx) => `
                <tr>
                  <td><strong>${escHtml(tx.herb)}</strong></td>
                  <td><span class="crit-badge">${escHtml(tx.toxLevel)}</span></td>
                  <td>${fmtRich(tx.processing)}</td>
                  <td><strong style="color:#9a3412;">${fmtRich(tx.decoctionRule)}</strong></td>
                  <td>${fmtRich(tx.symptoms)}；${fmtRich(tx.emergency)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 四大特殊人群合理用药红线专题（柔色精炼卡片 + 完整细则抽屉） -->
      <div class="p-grid-2" style="margin-top:16px;">
        ${(ds.specialPopulations || []).map((sp, spi) => `
          <article class="p-card p-theme-${PASTEL[spi % PASTEL.length]}">
            <div class="p-card-head">
              <div class="p-card-title-row"><span class="p-card-icon">🛡️</span><strong>${escHtml(sp.title)}</strong></div>
            </div>
            <div class="p-card-body">
              <ul class="p-bullets">
                <li><strong>核心原则：</strong>${shortCue(sp.summary, 42)}</li>
                ${(sp.rules || []).slice(0, 3).map((r) => `<li>${shortCue(r, 42)}</li>`).join('')}
              </ul>
              <details class="p-raw-drawer">
                <summary>展开全部 ${(sp.rules || []).length} 条细则与对照表 ▾</summary>
                <div class="p-raw-body">
                  <div style="margin-bottom:6px;">${fmtRich(sp.summary)}</div>
                  <ul class="bullet-list">
                    ${(sp.rules || []).map((r) => `<li>${fmtRich(r)}</li>`).join('')}
                  </ul>
                  ${sp.table && sp.table.headers ? `
                    <div class="table-scroll" style="margin-top:10px;">
                      <table class="med-table">
                        <thead><tr>${sp.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                        <tbody>${(sp.table.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(c)}</strong>` : fmtRich(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                      </table>
                    </div>
                  ` : ''}
                </div>
              </details>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ===================== 五、工具页新增②：西医家庭急症 3 分钟交互分诊决策树 =====================
  function renderFirstAidTool(ctx) {
    const { DATA, state } = ctx;
    const ext = DATA.externalFirstAid;
    const vecs2 = DATA.classicVectors2 || {};
    if (!ext) return `<div class="info-card">家庭急症数据加载中。</div>`;

    const trees = ext.firstAidTrees || [];
    const activeTree = trees.find((t) => t.id === state.firstAidId) || trees[0];
    const checkedFlags = (state.firstAidFlags && activeTree && state.firstAidFlags[activeTree.id]) || [];
    const hasRed = checkedFlags.length > 0 || (activeTree && activeTree.urgencyBase === 'critical');

    return `
      <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
          <div class="p-conclusion-label">🚨 急救核心：</div>
          <ul class="p-conclusion-list">
            <li>点选下方 <strong>12 大家庭危急场景</strong>，勾选红旗立刻判别红黄灯并启动 <strong>110 次/分 CPR 节拍器</strong></li>
            <li>含 <strong>成人 CPR / 成人与婴幼儿海姆立克真人实拍示范</strong>，危急时刻点击即可全屏放大对照</li>
          </ul>
        </div>
        <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(ext.firstAidHero?.image)}" data-lightbox-title="${escHtml(ext.firstAidHero?.title)}" data-lightbox-caption="${escHtml(ext.firstAidHero?.caption)}">🖼️ 查看急救总图</button>
      </div>

      ${vecs2.FIRSTAID_FAST_CPR ? `
        <div class="meridian-svg-wrap" style="margin-bottom:20px;" data-lightbox-cvec="FIRSTAID_FAST_CPR" data-lightbox-title="家庭救命黄金四分钟流程总图">
          ${vecs2.FIRSTAID_FAST_CPR}
          <div class="meridian-svg-hint"><span>📐 CPR + AED + 海姆立克 + 卒中 FAST 总图</span><span>🔍 点击放大</span></div>
        </div>
      ` : ''}

      <!-- 家庭黄金三大救命动作真人实拍速览（危急时刻看图比看字快十倍） -->
      <section class="meridian-article-card" style="margin-bottom:18px;">
        <h3 style="margin:0 0 10px;font-size:17px;color:#991b1b;">🚨 家庭黄金三大救命动作真人实拍示范（点击任一图即刻全屏放大）</h3>
        <div class="cards-grid-3">
          <div class="meridian-real-photo-card" data-lightbox-img="assets/images/real-firstaid-cpr.jpg" data-lightbox-title="成人心肺复苏 CPR 胸外按压标准体位真人示范" data-lightbox-caption="双掌根交叠置于两乳头连线中点（胸骨下半段），双臂完全伸直垂直地面，用力快速按压（深度 5–6 cm、频率 100–120 次/分）并让胸廓完全回弹。">
            <img src="assets/images/real-firstaid-cpr.jpg" alt="成人CPR胸外按压垂直发力真人示范图" loading="lazy" />
            <div class="meridian-svg-hint"><span>① 成人 CPR 垂直按压体位</span><span>🔍 放大</span></div>
          </div>
          <div class="meridian-real-photo-card" data-lightbox-img="assets/images/real-firstaid-heimlich-adult.jpg" data-lightbox-title="成人海姆立克“剪刀石头布”腹部冲击真人示范" data-lightbox-caption="背后弓步站稳环抱患者，一手握拳拇指侧顶于肚脐上方两横指（远离剑突），另一手包拳快速向内上方（J 形）连续冲击直至异物排出。">
            <img src="assets/images/real-firstaid-heimlich-adult.jpg" alt="成人海姆立克腹部冲击真人示范图" loading="lazy" />
            <div class="meridian-svg-hint"><span>② 成人海姆立克站姿冲击</span><span>🔍 放大</span></div>
          </div>
          <div class="meridian-real-photo-card" data-lightbox-img="assets/images/real-firstaid-heimlich-child.jpg" data-lightbox-title="婴幼儿拍背 × 儿童海姆立克急救双视真人示范" data-lightbox-caption="左（1岁以下婴儿）：头低脚高俯卧于前臂托住下颌，掌根叩击两肩胛骨间 5 次；右（1岁以上大童）：施救者单膝跪地齐平腰部行脐上向内上方冲击。">
            <img src="assets/images/real-firstaid-heimlich-child.jpg" alt="婴儿拍背与儿童海姆立克双视真人示范图" loading="lazy" />
            <div class="meridian-svg-hint"><span>③ 婴幼儿与儿童气道异物急救</span><span>🔍 放大</span></div>
          </div>
        </div>
      </section>

      <div class="fa-scene-grid">
        ${trees.map((tr) => `
          <button class="fa-scene-btn ${activeTree && tr.id === activeTree.id ? 'active' : ''}" data-fa-scene="${escHtml(tr.id)}">
            <div style="font-size:14px;font-weight:800;color:#1e293b;">${escHtml(tr.icon || '🚨')} ${escHtml(tr.title)}</div>
            <div style="font-size:11.5px;color:#b91c1c;margin-top:3px;">⏱ ${fmtRich(escHtml(tr.goldenTime))}</div>
          </button>
        `).join('')}
      </div>

      ${activeTree ? `
        <section class="meridian-article-card" style="border:2px solid ${hasRed ? '#dc2626' : '#0284c7'};">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h2 style="margin:0;font-size:21px;color:#991b1b;">${escHtml(activeTree.icon || '🚨')} ${escHtml(activeTree.title)}</h2>
            <span class="crit-badge">⏱ 黄金窗口：${fmtRich(escHtml(activeTree.goldenTime))}</span>
          </div>
          <p style="margin:0 0 14px;font-size:14px;color:var(--text-muted);">${fmtRich(activeTree.summary)}</p>

          ${activeTree.id === 'cpr' ? `
            <div class="cpr-metro-box">
              <div style="display:flex;align-items:center;gap:14px;">
                <div id="cprPulseOrb" class="cpr-pulse-orb">♥</div>
                <div>
                  <div style="font-size:15.5px;font-weight:900;color:#991b1b;">国际标准 110 次/分钟 CPR 胸外按压声光节拍器</div>
                  <div id="cprBeatCounter" style="font-size:13px;color:#7f1d1d;margin-top:3px;">点击右侧启动：每声滴答用力垂直下压 5–6 cm 并让胸廓完全回弹！</div>
                </div>
              </div>
              <button id="cprMetroBtn" class="btn-meridian" style="background:#dc2626;" data-toggle-cpr="1">❤️ 启动 110 次/分 CPR 按压声光节拍器</button>
            </div>
          ` : ''}

          <!-- 动态分诊警示横幅 -->
          <div class="safety-alert-card ${hasRed ? 'lvl-danger' : 'lvl-warn'}" style="margin-bottom:16px;">
            ${hasRed
              ? `<strong>🚨 最高级别红灯警报：请立即拨打 120 急救电话（或急送最近有抢救能力的医院急诊），切勿自行观察等待！</strong><div style="margin-top:4px;">📞 拨打 120 速报要素：${fmtRich(activeTree.call120Tip)}</div>`
              : `<strong>🟡 黄灯评估状态：请逐项核对下方高危红旗征象！</strong>一旦符合任何一条，立即升级为红灯并拨打 120；若全无红旗仍持续加重，亦应尽快前往医院急诊检查。`
            }
          </div>

          <h3 style="margin:0 0 8px;font-size:15.5px;color:#991b1b;">第一步：勾选现场观察到的危险红旗征象（命中任一条立刻拨 120！）</h3>
          <div style="margin-bottom:16px;">
            ${(activeTree.redFlags || []).map((rf, idx) => {
              const isCk = checkedFlags.includes(idx);
              return `
                <div class="fa-flag-item ${isCk ? 'checked' : ''}" data-fa-flag="${idx}">
                  <span>${isCk ? '☑' : '☐'}</span>
                  <span>${fmtRich(rf)}</span>
                </div>
              `;
            }).join('')}
          </div>

          <div class="p-grid-2" style="margin-top:12px;">
            <article class="p-card p-theme-mint">
              <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">✅</span><strong>第二步：等待 120 期间救命步骤 SOP</strong></div></div>
              <div class="p-card-body">
                <ol class="cw-move-steps">
                  ${(activeTree.steps || []).map((st) => `<li>${fmtRich(st)}</li>`).join('')}
                </ol>
              </div>
            </article>
            <article class="p-card p-theme-rose">
              <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">⛔</span><strong>第三步：绝对禁止的错误做法</strong></div></div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  ${(activeTree.donts || []).map((dt) => `<li>${fmtRich(dt)}</li>`).join('')}
                </ul>
              </div>
            </article>
          </div>
        </section>
      ` : ''}

      <!-- 家庭常备应急药箱 24 项清单（清爽收合，随时展开） -->
      ${(ext.homeKit || []).length ? `
        <details class="kb-folder" style="margin-top:16px;background:var(--surface);border:1.5px solid var(--border);padding:14px 16px;border-radius:15px;">
          <summary style="color:#1e3a8a;font-size:15.5px;">🧰 展开查看：家庭常备应急药箱与耗材标准清单（${ext.homeKit.length} 项）</summary>
          <div class="table-scroll" style="margin-top:12px;">
            <table class="med-table">
              <thead><tr><th>分类</th><th>物品 / 药品名称</th><th>核心用途</th><th>⚠ 特殊人群与储存红线</th></tr></thead>
              <tbody>
                ${ext.homeKit.map((hk) => `
                  <tr>
                    <td><span class="badge">${escHtml(hk.group)}</span></td>
                    <td><strong>${escHtml(hk.item)}</strong></td>
                    <td>${fmtRich(hk.purpose)}</td>
                    <td style="color:#991b1b;">${fmtRich(hk.caution)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </details>
      ` : ''}
    `;
  }

  // ===================== 六、工具页新增③：家庭常备 80 种 OTC 中成药避坑总库 =====================
  function renderOtcTool(ctx) {
    const { DATA, state } = ctx;
    const otc = DATA.otcPatentMeds;
    if (!otc) return `<div class="info-card">家庭 OTC 中成药数据库加载中。</div>`;

    const meds = otc.medicines || [];
    const cats = ['全部', ...Array.from(new Set(meds.map((m) => m.category)))];
    const kw = (state.otcKeyword || '').trim().toLowerCase();
    const list = meds.filter((m) => {
      if (state.otcCategory !== '全部' && m.category !== state.otcCategory) return false;
      if (!kw) return true;
      return [m.name, m.category, m.source, m.composition, m.targetPattern, m.tonguePulse, m.wrongBuyPitfall, m.westDrugAlert, ...(m.tags || [])].join(' ').toLowerCase().includes(kw);
    });

    return `
      <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
          <div class="p-conclusion-label">💊 买药必查：</div>
          <ul class="p-conclusion-list">
            <li>覆盖 <strong>80 种国民常备 OTC 中成药</strong>：对证舌脉、经方源头、最易买错踩坑与含隐形西药红线</li>
            <li>不确定选哪款时，先点下方展开 <strong>「6 组最易买混姐妹药一表速辨」</strong></li>
          </ul>
        </div>
        <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(otc.heroImage)}" data-lightbox-title="${escHtml(otc.title)}" data-lightbox-caption="${escHtml(otc.heroCaption)}">🖼️ 查看中成药匣图</button>
      </div>

      <!-- 6 组极易混淆买错的姐妹中成药速辨矩阵（清爽折叠，点开速辨） -->
      ${(otc.compareGuides || []).length ? `
        <details class="kb-folder" style="margin-bottom:18px;background:var(--surface);border:1.5px solid var(--border);padding:14px 16px;border-radius:15px;">
          <summary style="color:#991b1b;font-size:15px;">🔥 药店最容易买混的 6 组“姐妹中成药”一表速辨（点击展开）</summary>
          <div style="margin-top:12px;display:grid;gap:14px;">
            ${otc.compareGuides.map((cg) => `
              <div style="border:1px solid var(--border);border-radius:12px;padding:13px 15px;background:var(--surface-soft);">
                <div style="font-weight:800;font-size:15px;color:#7c2d12;margin-bottom:4px;">${escHtml(cg.title)}</div>
                <div style="font-size:12.8px;color:var(--text-muted);margin-bottom:8px;">${fmtRich(cg.summary)}</div>
                ${cg.table && cg.table.headers ? `
                  <div class="table-scroll">
                    <table class="med-table">
                      <thead><tr>${cg.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                      <tbody>${(cg.table.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(c)}</strong>` : fmtRich(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                    </table>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </details>
      ` : ''}

      <div class="filter-toolbar" style="flex-direction:column;align-items:stretch;gap:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div class="chip-group">
            ${cats.map((c) => {
              const cnt = c === '全部' ? meds.length : meds.filter((x) => x.category === c).length;
              return `<button class="chip ${state.otcCategory === c ? 'active' : ''}" data-otc-cat="${escHtml(c)}">${escHtml(c)} (${cnt})</button>`;
            }).join('')}
          </div>
          <input id="otcSearchInput" class="inline-input" style="min-width:260px;" type="text" value="${escHtml(state.otcKeyword || '')}" placeholder="搜药名/症状/舌象：如 逍遥丸、六味、藿香、胃寒、失眠..." />
        </div>
      </div>

      ${(() => {
        const otcPageSize = 12;
        const otcShowAll = !!(state.showAll && state.showAll.otc);
        const otcTotalPages = Math.max(1, Math.ceil(list.length / otcPageSize));
        const otcPage = Math.min(otcTotalPages, Math.max(1, (state.pages && state.pages.otc) || 1));
        const shownOtc = otcShowAll ? list : list.slice((otcPage - 1) * otcPageSize, otcPage * otcPageSize);
        return `
          <div style="font-size:13.2px;color:var(--text-muted);margin-bottom:12px;">
            共命中 <strong>${list.length}</strong> / ${meds.length} 种家庭常见 OTC 中成药（当前展示 <strong>${shownOtc.length}</strong> 种）
          </div>

          <div class="p-grid-2">
            ${shownOtc.length ? shownOtc.map((m, oi) => `
              <article class="p-card p-theme-${PASTEL[oi % PASTEL.length]}">
                <div class="p-card-head">
                  <div class="p-card-title-row">
                    <span class="p-card-icon">💊</span>
                    <strong>${escHtml(m.name)}</strong>
                  </div>
                  <span class="p-card-badge">${escHtml(m.category)} · ${escHtml(m.source)}</span>
                </div>
                <div class="p-card-body">
                  <ul class="p-bullets">
                    <li><strong>对证舌脉：</strong>${shortCue(m.targetPattern, 26)}；${shortCue(m.tonguePulse, 20)}</li>
                    <li><strong>买错踩坑：</strong>${shortCue(m.wrongBuyPitfall, 42)}</li>
                    <li><strong>联用警示：</strong>${shortCue(m.westDrugAlert, 42)}</li>
                  </ul>
                  <details class="p-raw-drawer">
                    <summary>展开组成、经方溯源、完整禁忌与服法 ▾</summary>
                    <div class="p-raw-body">
                      <div><strong>【核心组成】</strong>${fmtRich(m.composition)}</div>
                      <div style="margin-top:5px;"><strong>【精准对证】</strong>${fmtRich(m.targetPattern)}</div>
                      <div style="margin-top:5px;"><strong>【对应舌脉】</strong>${fmtRich(m.tonguePulse)}</div>
                      <div style="margin-top:5px;color:#991b1b;"><strong>🔥 最易买错踩坑：</strong>${fmtRich(m.wrongBuyPitfall)}</div>
                      <div style="margin-top:5px;"><strong>⚠ 西药联用警示：</strong>${fmtRich(m.westDrugAlert)}</div>
                      <div style="margin-top:5px;"><strong>🍵 服法药引：</strong>${fmtRich(m.dosageTip)}</div>
                    </div>
                  </details>
                </div>
              </article>
            `).join('') : '<div class="info-card">未找到匹配的中成药，请换一个关键词或切换分类。</div>'}
          </div>
          ${window.MINDMAP_ENGINE ? window.MINDMAP_ENGINE.renderPaginationBar(list.length, otcPage, otcPageSize, 'otc', otcShowAll) : ''}
        `;
      })()}
    `;
  }

  // ===================== 七、工具页新增④：交互式中医舌诊四维自检实验室 × 28脉手感精辨 =====================
  function buildLiveTongueSvg(colorObj, shapeId, coatColorObj, coatTexId) {
    const bodyFill = (colorObj && colorObj.hex) || '#e87d8f';
    const isThin = shapeId === 'thin';
    const isFat = shapeId === 'teeth';
    const isRedTip = colorObj && colorObj.id === 'red_tip';
    const coatHex = (coatColorObj && coatColorObj.hex) || '#f8f7f2';
    const coatOpacity = coatTexId === 'peeled' ? 0.18 : (coatTexId === 'greasy' || coatTexId === 'curdy' ? 0.82 : (coatTexId === 'dry' ? 0.65 : 0.44));

    const pathD = isThin
      ? 'M 102 36 C 68 38 66 118 76 172 C 84 218 112 248 140 248 C 168 248 196 218 204 172 C 214 118 212 38 178 36 Z'
      : (isFat
        ? 'M 72 34 C 42 46 38 128 54 184 C 70 232 104 252 140 252 C 176 252 210 232 226 184 C 242 128 238 46 208 34 Z'
        : 'M 86 34 C 52 44 50 124 64 178 C 78 228 108 250 140 250 C 172 250 202 228 216 178 C 230 124 228 44 194 34 Z');

    return `<svg viewBox="0 0 280 278" width="230" height="228" xmlns="http://www.w3.org/2000/svg" aria-label="实时互动舌象示意图">
      <defs>
        <radialGradient id="tGrad" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="${bodyFill}"/>
          <stop offset="100%" stop-color="${bodyFill}" stop-opacity="0.88"/>
        </radialGradient>
      </defs>
      <!-- 口腔底衬 -->
      <ellipse cx="140" cy="140" rx="126" ry="126" fill="#3a1920" opacity="0.1"/>
      <!-- 舌体主轮廓 -->
      <path d="${pathD}" fill="url(#tGrad)" stroke="#7f1d1d" stroke-opacity="0.35" stroke-width="2.5"/>
      <!-- 边尖偏红高亮 -->
      ${isRedTip ? `<path d="M 80 184 C 98 236 182 236 200 184" fill="none" stroke="#dc2626" stroke-width="11" stroke-linecap="round" opacity="0.52"/>` : ''}
      <!-- 中线浅沟 -->
      <path d="M 140 50 L 140 226" stroke="#7f1d1d" stroke-opacity="0.18" stroke-width="2"/>
      <!-- 齿痕波浪 -->
      ${isFat ? `
        <path d="M 48 118 Q 58 126 50 136 Q 60 146 53 158 Q 64 168 58 180" fill="none" stroke="#7f1d1d" stroke-opacity="0.48" stroke-width="2.6"/>
        <path d="M 232 118 Q 222 126 230 136 Q 220 146 227 158 Q 216 168 222 180" fill="none" stroke="#7f1d1d" stroke-opacity="0.48" stroke-width="2.6"/>
      ` : ''}
      <!-- 舌苔层 -->
      ${coatTexId === 'peeled' ? `
        <ellipse cx="122" cy="112" rx="28" ry="32" fill="${coatHex}" opacity="0.58"/>
        <ellipse cx="164" cy="164" rx="22" ry="26" fill="${coatHex}" opacity="0.5"/>
      ` : `
        <ellipse cx="140" cy="136" rx="${isThin ? 40 : 54}" ry="74" fill="${coatHex}" opacity="${coatOpacity}"/>
      `}
      <!-- 裂纹 -->
      ${shapeId === 'cracked' ? `
        <path d="M 140 72 L 136 122 L 145 162 L 138 205 M 112 108 L 136 122 M 168 134 L 145 162" fill="none" stroke="#6b1020" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
      ` : ''}
      <!-- 红点芒刺 -->
      ${shapeId === 'prickly' ? `
        <g fill="#b91c1c" opacity="0.88">
          <circle cx="124" cy="212" r="3"/><circle cx="140" cy="222" r="3.2"/><circle cx="156" cy="212" r="3"/>
          <circle cx="114" cy="196" r="2.6"/><circle cx="166" cy="196" r="2.6"/><circle cx="132" cy="204" r="2.5"/><circle cx="149" cy="203" r="2.5"/>
        </g>
      ` : ''}
      <!-- 瘀斑瘀点 -->
      ${shapeId === 'ecchymosis' ? `
        <g fill="#4c1d4b" opacity="0.72">
          <ellipse cx="96" cy="166" rx="8" ry="5"/><ellipse cx="182" cy="154" rx="7" ry="4.5"/><circle cx="106" cy="198" r="4"/>
        </g>
      ` : ''}
      <!-- 舌下青筋提示 -->
      ${shapeId === 'sublingual' ? `
        <path d="M 124 224 Q 116 174 126 126 M 156 224 Q 164 174 154 126" fill="none" stroke="#312e81" stroke-width="4.5" stroke-dasharray="6 3" opacity="0.68"/>
      ` : ''}
      <!-- 水滑反光点 -->
      ${coatTexId === 'slippery' ? `
        <ellipse cx="116" cy="120" rx="6" ry="18" fill="#ffffff" opacity="0.5"/>
        <ellipse cx="164" cy="148" rx="5" ry="14" fill="#ffffff" opacity="0.45"/>
      ` : ''}
      <text x="140" y="270" text-anchor="middle" fill="#57534e" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">
        ${escHtml((colorObj && colorObj.name) || '')} · ${escHtml((coatColorObj && coatColorObj.name) || '')}
      </text>
    </svg>`;
  }

  function renderTongueLabTool(ctx) {
    const { DATA, state } = ctx;
    const lab = DATA.tonguePulseLab;
    if (!lab) return `<div class="info-card">舌脉交互实验室数据加载中。</div>`;

    const cObj = (lab.tongueColors || []).find((x) => x.id === state.tongueColor) || (lab.tongueColors || [])[1];
    const sObj = (lab.tongueShapes || []).find((x) => x.id === state.tongueShape) || (lab.tongueShapes || [])[0];
    const ccObj = (lab.coatColors || []).find((x) => x.id === state.coatColor) || (lab.coatColors || [])[0];
    const ctObj = (lab.coatTextures || []).find((x) => x.id === state.coatTexture) || (lab.coatTextures || [])[0];

    // 四维加权匹配最佳复合舌象证候（前 2 名）
    const scored = (lab.diagnosisProfiles || []).map((pf) => {
      let sc = 0;
      if ((pf.matchColors || []).includes(cObj && cObj.id)) sc += 3;
      if ((pf.matchShapes || []).includes(sObj && sObj.id)) sc += 3;
      if ((pf.matchCoatColors || []).includes(ccObj && ccObj.id)) sc += 2.5;
      if ((pf.matchCoatTextures || []).includes(ctObj && ctObj.id)) sc += 2.5;
      return { ...pf, score: sc };
    }).sort((a, b) => b.score - a.score);
    const topMatches = scored.slice(0, 2);

    const pulseCats = ['全部', ...Array.from(new Set((lab.pulsePairs || []).map((p) => p.category)))];
    const filteredPulses = (lab.pulsePairs || []).filter((p) => state.pulseCat === '全部' || p.category === state.pulseCat);

    return `
      <div class="rehab-anatomy-note" style="background:linear-gradient(135deg,#fff7ed 0%,#fef2f2 100%);border-color:#fed7aa;">
        <div>
          <strong style="color:#7c2d12;">👅 全新升级：独立顶级专馆《中医舌诊全图谱总馆》（41幅真实医院临床实拍 × 10组真图PK × 8大口腔病 × 七部古籍）已上线！</strong>
          <span>含 52+ 写实舌象一舌一图、交互式脏腑/三焦/胃经九宫分候、舌下络脉 0–Ⅲ 度早筛、8大质苔矛盾、18大复合模型、30方舌象速查、小儿/10大慢病雷达与 12 题看图练眼考场。</span>
        </div>
        <button class="btn-primary btn-tcm" style="padding:8px 14px;font-size:13px;" data-go-tongue="overview">进入舌诊全图谱总馆 →</button>
      </div>

      <div class="cw-hero-grid">
        <div class="cw-hero-img" data-lightbox-img="${escHtml(lab.heroImage)}" data-lightbox-title="${escHtml(lab.title)}" data-lightbox-caption="${escHtml(lab.heroCaption)}">
          <img src="${escHtml(lab.heroImage)}" alt="中医望舌与三指切脉工笔图" />
        </div>
        <div>
          <span class="home-meridian-kicker">👅 四维互动望舌模拟器 × 14 组 28 脉成对指感精辨</span>
          <h2 style="margin:0 0 8px;font-size:22px;font-family:var(--font-serif);color:#1b4332;">${escHtml(lab.title)}</h2>
          <div style="font-size:13.2px;color:var(--text-muted);margin-bottom:10px;">${escHtml(lab.subtitle)}</div>
          <p style="margin:0;font-size:13.8px;line-height:1.72;">${fmtRich(lab.heroCaption)}</p>
        </div>
      </div>

      <!-- 实时交互：可视化四维舌诊模拟器 -->
      <section class="tongue-lab-stage">
        <div class="tongue-canvas-box">
          ${window.TONGUE_VISUALS ? window.TONGUE_VISUALS.renderLive4DNetterSvg(cObj?.id, sObj?.id, ccObj?.id, ctObj?.id, `${cObj?.name || ''} · ${ccObj?.name || ''}`) : buildLiveTongueSvg(cObj, sObj && sObj.id, ccObj, ctObj && ctObj.id)}
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:8px;line-height:1.6;">
            <div><strong>当前组合：</strong>${escHtml(cObj?.name)} ＋ ${escHtml(sObj?.name)} ＋ ${escHtml(ccObj?.name)} ＋ ${escHtml(ctObj?.name)}</div>
            <div style="margin-top:4px;font-size:11.8px;">💡 建议在自然日光下、进食饮咖啡前对着镜子观察，本工具仅供中医望诊学习参考，不作临床诊断。</div>
          </div>
        </div>
        <div>
          <div class="tongue-picker-group">
            <div class="tongue-picker-title">1. 点选舌质颜色（看气血寒热）</div>
            <div class="chip-group">
              ${(lab.tongueColors || []).map((x) => `
                <button class="chip ${cObj && x.id === cObj.id ? 'active' : ''}" data-tongue-color="${escHtml(x.id)}">
                  <span class="swatch-dot" style="background:${escHtml(x.hex)};"></span>${escHtml(x.name)}
                </button>
              `).join('')}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(escHtml(cObj?.desc))} — <strong>${fmtRich(escHtml(cObj?.meaning))}</strong></div>
          </div>

          <div class="tongue-picker-group">
            <div class="tongue-picker-title">2. 点选舌形特征（看虚实水湿瘀血）</div>
            <div class="chip-group">
              ${(lab.tongueShapes || []).map((x) => `
                <button class="chip ${sObj && x.id === sObj.id ? 'active' : ''}" data-tongue-shape="${escHtml(x.id)}">${escHtml(x.name)}</button>
              `).join('')}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(escHtml(sObj?.desc))} — <strong>${fmtRich(escHtml(sObj?.meaning))}</strong></div>
          </div>

          <div class="tongue-picker-group">
            <div class="tongue-picker-title">3. 点选舌苔颜色（看邪气性质与化热程度）</div>
            <div class="chip-group">
              ${(lab.coatColors || []).map((x) => `
                <button class="chip ${ccObj && x.id === ccObj.id ? 'active' : ''}" data-coat-color="${escHtml(x.id)}">
                  <span class="swatch-dot" style="background:${escHtml(x.hex)};"></span>${escHtml(x.name)}
                </button>
              `).join('')}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(escHtml(ccObj?.desc))} — <strong>${fmtRich(escHtml(ccObj?.meaning))}</strong></div>
          </div>

          <div class="tongue-picker-group" style="margin-bottom:0;">
            <div class="tongue-picker-title">4. 点选舌苔质地（看津液盛衰与胃气湿浊）</div>
            <div class="chip-group">
              ${(lab.coatTextures || []).map((x) => `
                <button class="chip ${ctObj && x.id === ctObj.id ? 'active' : ''}" data-coat-tex="${escHtml(x.id)}">${escHtml(x.name)}</button>
              `).join('')}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${fmtRich(escHtml(ctObj?.desc))} — <strong>${fmtRich(escHtml(ctObj?.meaning))}</strong></div>
          </div>
        </div>
      </section>

      <!-- 实时智能辨析推演结果 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 12px;font-size:20px;color:#1b4332;">🔍 实时四维舌象智能辨析结果（最匹配前 2 种复合倾向）</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;">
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
              <div class="acu-pair-row"><strong>🍵 饮食起居调养：</strong>${fmtRich(pf.dietAdvice)}</div>
              <div class="acu-row"><strong>📜 关联经方/中成药方向：</strong>${fmtRich(pf.suggestedFormulas)}</div>
              <div class="acu-row"><strong>🧭 关联保健指压穴位：</strong>${fmtRich(pf.suggestedPoints)}</div>
              <div class="acu-method-box has-danger"><strong>⚠ 现代医学排查红灯：</strong>${fmtRich(pf.redFlag)}</div>
              ${pf.courseId ? `<button class="btn-outline" style="margin-top:6px;font-size:12.5px;" data-jump-system="tcm" data-jump-course="${escHtml(pf.courseId)}">前往对应中医精讲深入学习 →</button>` : ''}
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 14 组 28 脉成对指感精辨卡片 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 8px;font-size:20px;color:#7c2d12;">🩺 28 脉成对指感精辨实验室（共 ${(lab.pulsePairs || []).length} 组易混脉象对照）</h2>
        <div class="chip-group" style="margin-bottom:14px;">
          ${pulseCats.map((pc) => `<button class="chip ${state.pulseCat === pc ? 'active' : ''}" data-pulse-cat="${escHtml(pc)}">${escHtml(pc)}</button>`).join('')}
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
              ${p.third ? `
                <div class="pulse-side" style="margin-bottom:8px;">
                  <strong style="color:#9a3412;font-size:13.5px;">${escHtml(p.third.name)}</strong> — <strong>指感：</strong>${fmtRich(p.third.fingerFeel)} ｜ <strong>主病：</strong>${fmtRich(p.third.mainDisease)}
                </div>
              ` : ''}
              <div class="acu-pair-row" style="margin-bottom:6px;"><strong>👆 一秒区分手法：</strong>${fmtRich(p.keyDiff)}</div>
              <div style="font-size:12.2px;color:#991b1b;"><strong>💓 现代循环参考：</strong>${fmtRich(p.modernLink)}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 3 大深度精讲章 -->
      ${(lab.deepSections || []).map((sec) => renderRichSectionCard(sec)).join('')}
    `;
  }

  // ===================== 八、首页实时【今日天时养生仪表盘 × 每日精进三连签】 =====================
  function renderTodayWellnessWidget(ctx) {
    const { DATA, state, ALL_385_POINTS } = ctx;
    const now = new Date();
    const yr = now.getFullYear();
    const mo = now.getMonth() + 1;
    const dy = now.getDate();
    const hr = now.getHours();
    const mdKey = mo * 100 + dy;

    const ltg = DATA.labTriageGuide || {};
    const terms = ltg.solarTerms || [];
    let curTerm = terms[0] || { name: '冬至', season: '冬', stepIdx: 5, climate: '阴极阳生、封藏护阳', diet: '温补脾肾、避生冷', acupoint: '关元(CV4) / 足三里(ST36)', daoyin: '早睡晚起、温水泡脚' };
    if (terms.length) {
      const sorted = [...terms].sort((a, b) => (a.month * 100 + a.day) - (b.month * 100 + b.day));
      curTerm = sorted[sorted.length - 1];
      for (let i = 0; i < sorted.length; i++) {
        if (sorted[i].month * 100 + sorted[i].day <= mdKey) curTerm = sorted[i];
      }
    }

    const wl = DATA.wuyunLiuqi;
    const wyRes = wl ? computeWuyun(yr, wl) : null;
    const curStep = wyRes && wyRes.steps ? wyRes.steps[curTerm.stepIdx ?? 0] : null;
    const ziwuClock = (DATA.tools && DATA.tools.ziwuClock) || [];
    const curSlot = ziwuClock.find((z) => z.hours.includes(hr)) || ziwuClock[0];

    // 每日精进三连签（默认按公历年月日确定，点「换一组」刷新 seed）
    const seed = (yr * 10000 + mo * 100 + dy) + (Number(state.dailySeed) || 0) * 17;
    const pts = ALL_385_POINTS || [];
    const jfs = [...(DATA.jingfangPart1 || []), ...(DATA.jingfangPart2 || [])];
    const herbs = (DATA.tools && DATA.tools.herbs) || [];
    const pickPt = pts.length ? pts[seed % pts.length] : null;
    const pickJf = jfs.length ? jfs[(seed * 3 + 5) % jfs.length] : null;
    const pickHerb = herbs.length ? herbs[(seed * 7 + 11) % herbs.length] : null;

    return `
      <article class="p-card p-theme-mint">
        <div class="p-card-head">
          <div class="p-card-title-row"><span class="p-card-icon">🌿</span><strong>今日天时养生 · ${yr}年${mo}月${dy}日（${wyRes ? escHtml(wyRes.ganzhi) : ''}年）</strong></div>
          <div style="display:flex;gap:6px;">
            <button class="btn-outline" style="padding:3px 9px;font-size:11.8px;" data-shuffle-daily="1">🎲 换一组</button>
            <button class="btn-outline" style="padding:3px 9px;font-size:11.8px;" data-go-classics="wuyun">排盘 →</button>
          </div>
        </div>
        <div class="p-card-body">
          <ul class="p-bullets">
            <li><strong>当令节气（${escHtml(curTerm.name)}）：</strong>${shortCue(curTerm.diet, 38)}；要穴 <strong>${shortCue(curTerm.acupoint, 24)}</strong></li>
            <li><strong>此刻子午流注：</strong>${curSlot ? `<strong>${escHtml(curSlot.branch)} · ${escHtml(curSlot.meridian)}</strong> — ${shortCue(curSlot.tip, 28)}` : '顺应作息'}</li>
            <li><strong>当步运气（${curStep ? escHtml(curStep.name) : ''}）：</strong>${curStep ? `客${escHtml(curStep.keQi)} → <strong>${escHtml(curStep.rel.tag)}</strong>` : ''}</li>
          </ul>
          <details class="p-raw-drawer">
            <summary>展开今日饮食、导引与岁气完整建议 ▾</summary>
            <div class="p-raw-body">
              <div><strong>当令食养（${escHtml(curTerm.name)}）：</strong>${fmtRich(escHtml(curTerm.diet))}</div>
              <div style="margin-top:4px;"><strong>节气要穴与导引：</strong>${fmtRich(escHtml(curTerm.acupoint))} ｜ ${fmtRich(escHtml(curTerm.daoyin))}</div>
              ${wyRes ? `<div style="margin-top:4px;"><strong>岁气调养：</strong>${fmtRich(escHtml(wyRes.stemObj.regimen))}</div>` : ''}
            </div>
          </details>
          <div class="daily-trio-grid" style="margin-top:10px;">
            ${pickPt ? `
              <button class="daily-pick-btn" data-jump-meridian="${escHtml(pickPt.meridianId)}">
                <div style="font-size:11px;color:#0369a1;font-weight:700;">📍 每日一穴 · ${escHtml(pickPt.code)}</div>
                <strong style="font-size:13.8px;color:var(--text);">${escHtml(pickPt.name)}</strong>
              </button>
            ` : ''}
            ${pickJf ? `
              <button class="daily-pick-btn" data-daily-jf="${escHtml(pickJf.name)}">
                <div style="font-size:11px;color:#6d28d9;font-weight:700;">📜 每日一经方</div>
                <strong style="font-size:13.8px;color:var(--text);">${escHtml(pickJf.name)}</strong>
              </button>
            ` : ''}
            ${pickHerb ? `
              <button class="daily-pick-btn" data-daily-herb="${escHtml(pickHerb.name)}">
                <div style="font-size:11px;color:#15803d;font-weight:700;">🪴 每日一本草</div>
                <strong style="font-size:13.8px;color:var(--text);">${escHtml(pickHerb.name)}</strong>
              </button>
            ` : ''}
          </div>
        </div>
      </article>
    `;
  }

  // ===================== 九、经络总馆第 6 子页签：小儿推拿 20 穴 × 远端全息对称止痛与腕踝针 =====================
  function renderPediatricHologramTab(ctx) {
    const { DATA, state } = ctx;
    const ph = DATA.pediatricHologram;
    const vecs2 = DATA.classicVectors2 || {};
    if (!ph) return `<div class="info-card">小儿推拿与远端全息止痛数据加载中。</div>`;

    const pedRegions = ['全部', '头面', '掌指', '前臂', '腹背'];
    const pedList = (ph.pediatricPoints || []).filter((p) => state.pedRegion === '全部' || p.region === state.pedRegion);
    const holoCats = ['全部', ...Array.from(new Set((ph.hologramPairs || []).map((x) => x.category)))];
    const holoList = (ph.hologramPairs || []).filter((x) => state.holoCategory === '全部' || x.category === state.holoCategory);

    return `
      <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
          <div class="p-conclusion-label">👶 儿推与全息：</div>
          <ul class="p-conclusion-list">
            <li>完整收录 <strong>小儿推拿 20 大特定穴补泻方向</strong>（配手掌实拍图与方向总图）及 <strong>5 大儿科组合</strong></li>
            <li>附 <strong>16 组上病下治/左病右治全息止痛</strong>、第二掌骨侧 11 穴与腕踝针 6 纵区定位</li>
          </ul>
        </div>
        <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(ph.heroImage)}" data-lightbox-title="${escHtml(ph.title)}" data-lightbox-caption="${escHtml(ph.heroCaption)}">🖼️ 查看儿推真人特写图</button>
      </div>

      <details class="p-raw-drawer" style="margin-bottom:16px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:12px 16px;">
        <summary style="font-size:14px;color:#18181b;">📐 展开查看：小儿推拿 20 穴方向总图 & 人体远端全息对称止痛总图（2 幅） ▾</summary>
        <div class="cw-vectors-2col" style="margin-top:12px;margin-bottom:0;">
          ${vecs2.PEDIATRIC_TUINA_MAP ? `
            <div class="meridian-svg-wrap" data-lightbox-cvec="PEDIATRIC_TUINA_MAP" data-lightbox-title="小儿推拿核心特定穴方向补泻总图">
              ${vecs2.PEDIATRIC_TUINA_MAP}
              <div class="meridian-svg-hint"><span>📐 小儿推拿 20 穴补泻方向总图</span><span>🔍 放大</span></div>
            </div>
          ` : ''}
          ${vecs2.HOLOGRAM_PAIN_MAP ? `
            <div class="meridian-svg-wrap" data-lightbox-cvec="HOLOGRAM_PAIN_MAP" data-lightbox-title="人体远端全息对称止痛对应总图">
              ${vecs2.HOLOGRAM_PAIN_MAP}
              <div class="meridian-svg-hint"><span>📐 上病下治 · 左病右治全息对应总图</span><span>🔍 放大</span></div>
            </div>
          ` : ''}
        </div>
      </details>

      <!-- 一、小儿推拿 20 大特定穴方向全谱（清爽马卡龙短句卡片 + 零删减抽屉） -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 8px;font-size:19px;color:#18181b;">一、小儿推拿 20 大经典特定穴定位与精准补泻方向</h2>
        <div class="chip-group" style="margin-bottom:14px;">
          ${pedRegions.map((rg) => `<button class="chip ${state.pedRegion === rg ? 'active' : ''}" data-ped-region="${escHtml(rg)}">${escHtml(rg)}</button>`).join('')}
        </div>
        <div class="p-grid-2">
          ${pedList.map((pt, idx) => `
            <article class="p-card p-theme-${PASTEL[idx % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row">
                  <span class="p-card-icon">${idx + 1}</span>
                  <strong>${escHtml(pt.name)}</strong>
                </div>
                <span class="p-card-badge">${escHtml(pt.region)} · ${shortCue(pt.count, 10)}</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>定位：</strong>${shortCue(pt.location, 42)}</li>
                  <li><strong>方向补泻：</strong>${shortCue(pt.direction, 42)}</li>
                  <li><strong>主治：</strong>${shortCue(pt.indications, 42)}</li>
                  <li><strong>频次注意：</strong>${shortCue(pt.count, 20)}；${shortCue(pt.caution, 24)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开完整定位、补泻手法与红线注意 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>⏱ 常用频次：</strong>${fmtRich(pt.count)}</div>
                    <div style="margin-top:5px;"><strong>【定位】</strong>${fmtRich(pt.location)}</div>
                    <div style="margin-top:5px;"><strong>🧭 方向与补泻：</strong>${fmtRich(pt.direction)}</div>
                    <div style="margin-top:5px;"><strong>【主治】</strong>${fmtRich(pt.indications)}</div>
                    <div style="margin-top:5px;color:#991b1b;"><strong>⚠ 注意：</strong>${fmtRich(pt.caution)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- 二、五大儿科高频推拿方案 ＋ 8条儿科急诊红线 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 10px;font-size:19px;color:#18181b;">二、小儿五大高频证候居家推拿组合与 8 条急诊红线</h2>
        <details class="p-raw-drawer" style="margin-top:0;margin-bottom:14px;border-top:none;padding:10px 14px;background:#fef2f2;border:1px solid #fecaca;border-radius:12px;">
          <summary style="color:#991b1b;font-size:13.5px;">🚨 婴幼儿必须立即去儿科急诊的 ${(ph.pediatricRedFlags || []).length} 条绝对红线（点击展开） ▾</summary>
          <ul style="margin:8px 0 0;padding-left:18px;display:grid;gap:4px;font-size:13px;color:#7f1d1d;">
            ${(ph.pediatricRedFlags || []).map((rf) => `<li>${fmtRich(rf)}</li>`).join('')}
          </ul>
        </details>
        <div class="p-grid-2">
          ${(ph.pediatricProtocols || []).map((pr, pri) => `
            <article class="p-card p-theme-${PASTEL[pri % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">👶</span><strong>${escHtml(pr.name)}</strong></div>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>主方：</strong>${shortCue(pr.baseFormula, 42)}</li>
                  <li><strong>护理：</strong>${shortCue(pr.homeCare, 42)}</li>
                  <li><strong>红灯：</strong>${shortCue(pr.redFlag, 42)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开完整推拿加减、护理与急诊红灯 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>基础推拿主方：</strong>${fmtRich(pr.baseFormula)}</div>
                    <ul class="bullet-list" style="margin:6px 0;">
                      ${(pr.variants || []).map((v) => `<li>${fmtRich(v)}</li>`).join('')}
                    </ul>
                    <div><strong>🏠 居家护理：</strong>${fmtRich(pr.homeCare)}</div>
                    <div style="margin-top:5px;color:#991b1b;"><strong>🚨 急诊红灯：</strong>${fmtRich(pr.redFlag)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- 三、16 组远端全息对称止痛速查卡 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 8px;font-size:20px;color:#8c2f1b;">三、远端全息对称止痛速查库（16 组上病下治 / 左病右治动气指压）</h2>
        <div class="chip-group" style="margin-bottom:14px;">
          ${holoCats.map((c) => `<button class="chip ${state.holoCategory === c ? 'active' : ''}" data-holo-cat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
        </div>
        <div class="p-grid-2">
          ${holoList.map((hp, hi) => `
            <article class="p-card p-theme-${PASTEL[hi % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">🦴</span><strong>${escHtml(hp.painSite)}</strong></div>
                <span class="p-card-badge">${escHtml(hp.category)}</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>远端靶点：</strong>${fmtRich(hp.targetPoints)}</li>
                  <li><strong>动气指压：</strong>${shortCue(hp.method, 42)}</li>
                  <li><strong>排查红灯：</strong>${shortCue(hp.redFlag, 42)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开全息机理、完整手法与禁忌 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>【全息/同名经机理】</strong>${fmtRich(hp.principle)}</div>
                    <div style="margin-top:5px;"><strong>【健侧按压+患侧微动】</strong>${fmtRich(hp.method)}</div>
                    <div style="margin-top:5px;color:#991b1b;"><strong>⚠ 禁按排查红灯：</strong>${fmtRich(hp.redFlag)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- 四、第二掌骨侧全息 11 穴 ＋ 张心曙腕踝针六纵区 ＋ 缪刺巨刺 -->
      ${ph.secondMetacarpal ? `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 10px;font-size:19px;color:#18181b;">四、第二掌骨侧全息 11 穴“折半定位法”全图解</h2>
          <article class="p-card p-theme-mint" style="margin-bottom:14px;">
            <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">✋</span><strong>全息折半定位法与安全注意</strong></div></div>
            <div class="p-card-body">
              <ul class="p-bullets">
                <li><strong>定位原理：</strong>食指指根远端为「头穴」，近腕基底部为「腿足穴」，中点为「胃穴(1/2)」逐级折半</li>
                <li><strong>手法禁忌：</strong>拇指贴紧第二掌骨桡侧骨缘轻压揉拨配患处慢动，妊娠期禁用且忌暴力伤骨膜</li>
              </ul>
              <details class="p-raw-drawer">
                <summary>展开完整原理说明、探痛点四步手法与安全禁忌 ▾</summary>
                <div class="p-raw-body">
                  <div>${fmtRich(ph.secondMetacarpal.intro)}</div>
                  <div style="margin-top:6px;"><strong>🖐 操作手法：</strong>${fmtRich(ph.secondMetacarpal.method)}</div>
                  <div style="margin-top:6px;color:#991b1b;"><strong>⚠ 安全边界：</strong>${fmtRich(ph.secondMetacarpal.caution)}</div>
                </div>
              </details>
            </div>
          </article>
          <div class="table-scroll">
            <table class="med-table">
              <thead><tr><th>序位（远→近）</th><th>全息穴名</th><th>折半精准定位规律</th><th>对应调理病症</th></tr></thead>
              <tbody>${(ph.secondMetacarpal.points || []).map((p) => `<tr><td><strong>${escHtml(p.order)}</strong></td><td><strong>${escHtml(p.name)}</strong></td><td>${fmtRich(p.positionRule)}</td><td>${fmtRich(p.indications)}</td></tr>`).join('')}</tbody>
            </table>
          </div>
        </section>
      ` : ''}

      ${ph.wristAnkle ? `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 10px;font-size:19px;color:#18181b;">五、张心曙《实用腕踝针疗法》六纵区与 30° 皮下浅刺规范</h2>
          <article class="p-card p-theme-lav" style="margin-bottom:14px;">
            <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">📐</span><strong>六纵区分区规律与居家无创替代边界</strong></div></div>
            <div class="p-card-body">
              <ul class="p-bullets">
                <li><strong>分区铁律：</strong>以横膈为界「上病取腕(腕上2寸)、下病取踝(踝上3寸)」，分左右对称 6 纵区</li>
                <li><strong>操作红线：</strong>针刺仅限执业医师皮下平刺（严禁酸麻胀重），居家仅用拇指顺推或贴敷</li>
              </ul>
              <details class="p-raw-drawer">
                <summary>展开完整体系介绍、6 条浅刺铁律与禁忌提醒 ▾</summary>
                <div class="p-raw-body">
                  <div>${fmtRich(ph.wristAnkle.intro)}</div>
                  <div style="margin-top:6px;">
                    <strong>⚠ 腕踝针 30° 皮下浅刺核心铁律：</strong>
                    ${Array.isArray(ph.wristAnkle.needleRules)
                      ? `<ul class="bullet-list" style="margin:4px 0;">${ph.wristAnkle.needleRules.map((nr) => `<li>${fmtRich(nr)}</li>`).join('')}</ul>`
                      : fmtRich(ph.wristAnkle.needleRules)}
                  </div>
                  <div style="margin-top:6px;color:#991b1b;"><strong>禁忌提醒：</strong>${fmtRich(ph.wristAnkle.caution)}</div>
                </div>
              </details>
            </div>
          </article>
          ${ph.wristAnkle.zonesTable && ph.wristAnkle.zonesTable.headers ? `
            <div class="table-scroll">
              <table class="med-table">
                <thead><tr>${ph.wristAnkle.zonesTable.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                <tbody>${(ph.wristAnkle.zonesTable.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(c)}</strong>` : fmtRich(c)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          ` : ''}
        </section>
      ` : ''}

      ${ph.miaoCiGuide ? `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 10px;font-size:19px;color:#18181b;">六、《素问·缪刺论》缪刺 vs 巨刺与居家健侧动气指压转化</h2>
          <article class="p-card p-theme-peach" style="margin-bottom:14px;">
            <div class="p-card-head"><div class="p-card-title-row"><span class="p-card-icon">⚖️</span><strong>左病右治、右病左治核心机理</strong></div></div>
            <div class="p-card-body">
              <ul class="p-bullets">
                <li><strong>缪刺 vs 巨刺：</strong>缪刺治浅表大络（四末井穴/浮络），巨刺治深层正经（同名经合原输穴）</li>
                <li><strong>居家转化：</strong>按压健侧镜像扳机点配合患处慢动（动气法），零二次损伤触发中枢下行镇痛</li>
              </ul>
              <details class="p-raw-drawer">
                <summary>展开完整《内经》缪刺/巨刺原理解析与心法 ▾</summary>
                <div class="p-raw-body">
                  <div>${fmtRich(ph.miaoCiGuide.summary)}</div>
                  ${ph.miaoCiGuide.pearl ? `<div style="margin-top:6px;color:#14532d;"><strong>💡 心法精要：</strong>${fmtRich(ph.miaoCiGuide.pearl)}</div>` : ''}
                </div>
              </details>
            </div>
          </article>
          ${ph.miaoCiGuide.table && ph.miaoCiGuide.table.headers ? `
            <div class="table-scroll">
              <table class="med-table">
                <thead><tr>${ph.miaoCiGuide.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                <tbody>${(ph.miaoCiGuide.table.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(c)}</strong>` : fmtRich(c)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          ` : ''}
        </section>
      ` : ''}
    `;
  }

  // ===================== 十、工具页新增⑤：常见化验单交互组合判读器（血常规+CRP / 乙肝两对半 / LDL-C） =====================
  function renderLabInterpreterTool(ctx) {
    const { DATA, state } = ctx;
    const ltg = DATA.labTriageGuide;
    if (!ltg) return `<div class="info-card">化验单交互判读数据加载中。</div>`;

    // 1. 血常规 + CRP 自动推演
    const cb = state.cbc || { wbc: 14.2, neutPct: 82, lymphPct: 12, eosPct: 1.5, hb: 135, plt: 230, crp: 48 };
    const cbcFindings = [];
    let cbcLvl = 'ok';
    if (cb.wbc > 10 && cb.neutPct >= 75 && cb.crp >= 20) {
      cbcLvl = 'warn';
      cbcFindings.push('白细胞显著升高 ＋ 中性粒细胞比例 ≥75% ＋ CRP 明显升高 → **高度倾向急性细菌感染**（如化脓性扁桃体炎、细菌性肺炎/阑尾炎等），建议由医生结合症状评估是否需规范使用抗菌药物。');
    } else if (cb.wbc <= 9.5 && cb.lymphPct >= 42 && cb.crp < 15) {
      cbcFindings.push('白细胞正常或偏低 ＋ 淋巴细胞比例偏高 ＋ CRP 正常或轻升 → **更倾向病毒性感染**（如普通感冒、流感、幼儿急疹等），通常**不需要盲目吃抗生素**，重点对症退热补液。');
    } else if (cb.crp >= 50) {
      cbcLvl = 'warn';
      cbcFindings.push(`CRP 达 **${cb.crp} mg/L**，提示体内存在明显急性炎症或组织损伤，须由医生排查细菌感染、肺炎或风湿免疫活动。`);
    } else {
      cbcFindings.push('白细胞与 CRP 处于常规或轻度波动区间，需结合临床体温、咳嗽、咽痛等症状综合判断，切忌孤立盯单项小箭头。');
    }
    if (cb.eosPct > 5) {
      cbcFindings.push(`嗜酸性粒细胞比例 **${cb.eosPct}% (>5%)** → 提示**过敏性疾病**（过敏性鼻炎/哮喘/湿疹/药物过敏）或寄生虫感染可能。`);
    }
    if (cb.hb < 110) {
      cbcLvl = cb.hb < 80 ? 'danger' : 'warn';
      cbcFindings.push(`血红蛋白 **${cb.hb} g/L** → 存在${cb.hb < 90 ? '中重度' : '轻中度'}贫血！下一步必看化验单 **MCV**（偏小查铁蛋白/地贫，偏大查叶酸/VitB12）。`);
    }
    if (cb.plt < 80) {
      cbcLvl = 'danger';
      cbcFindings.push(`🚨 血小板 **${cb.plt}×10⁹/L (<80)** → 显著降低有出血风险（<30 有自发颅内/消化道出血危象），**请立即血液科/急诊复查排查！**`);
    } else if (cb.plt > 450) {
      cbcFindings.push(`血小板 **${cb.plt}×10⁹/L (>450)** → 明显升高，需排查缺铁/炎症反应性增多或原发性血小板增多症。`);
    }

    // 2. 乙肝两对半 5 项阴阳组合自动匹配
    const hbvLabels = ['1. HBsAg\n(表面抗原)', '2. 抗-HBs\n(表面抗体)', '3. HBeAg\n(e抗原)', '4. 抗-HBe\n(e抗体)', '5. 抗-HBc\n(核心抗体)'];
    const hbvArr = state.hbvFlags || [false, true, false, false, false];
    const hbvCode = hbvArr.map((v) => (v ? '+' : '-')).join('');
    const hbvHit = (ltg.hbvPatterns || []).find((p) => p.code === hbvCode);

    // 3. 血脂 LDL-C 分层红线
    const strata = ltg.ldlStrata || [];
    const curStrata = strata.find((s) => s.id === state.ldlRisk) || strata[0];
    const ldlVal = Number(state.ldlVal) || 2.8;
    const ldlPass = curStrata ? ldlVal < curStrata.targetVal : true;

    return `
      <div class="p-conclusion-box" style="margin-bottom:14px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:240px;">
          <div class="p-conclusion-label">🧪 化验判读：</div>
          <ul class="p-conclusion-list">
            <li>支持 <strong>血常规+CRP 细菌病毒推演</strong>、<strong>乙肝两对半 5 项秒解</strong> 与 <strong>血脂 LDL-C 分层达标计算</strong></li>
            <li>底部附 6 大常用化验单看图识数全表，填数或点选预设一键出结论</li>
          </ul>
        </div>
        <button class="btn-outline" style="padding:5px 11px;font-size:12px;flex-shrink:0;" data-lightbox-img="${escHtml(ltg.hero?.image)}" data-lightbox-title="${escHtml(ltg.hero?.title)}" data-lightbox-caption="${escHtml(ltg.hero?.caption)}">🖼️ 查看检验导诊图</button>
      </div>

      <!-- 交互工具 1：血常规 + CRP 细菌/病毒/贫血/血小板实时判读 -->
      <section class="meridian-article-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h2 style="margin:0;font-size:19.5px;color:#1e3a8a;">一、血常规 ＋ CRP 七维交互趋势判读器</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${(ltg.cbcPresets || []).map((pr) => `<button class="preset-btn" data-cbc-preset="${escHtml(pr.id)}">模拟：${escHtml(pr.name)}</button>`).join('')}
          </div>
        </div>
        <div class="calc-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));margin-bottom:12px;">
          <label class="calc-field"><span>白细胞 WBC (×10⁹/L)</span><input class="calc-input" type="number" step="0.1" data-cbc-key="wbc" value="${cb.wbc}" /></label>
          <label class="calc-field"><span>中性粒比例 (%)</span><input class="calc-input" type="number" step="1" data-cbc-key="neutPct" value="${cb.neutPct}" /></label>
          <label class="calc-field"><span>淋巴细胞比例 (%)</span><input class="calc-input" type="number" step="1" data-cbc-key="lymphPct" value="${cb.lymphPct}" /></label>
          <label class="calc-field"><span>嗜酸粒比例 (%)</span><input class="calc-input" type="number" step="0.5" data-cbc-key="eosPct" value="${cb.eosPct}" /></label>
          <label class="calc-field"><span>血红蛋白 Hb (g/L)</span><input class="calc-input" type="number" step="1" data-cbc-key="hb" value="${cb.hb}" /></label>
          <label class="calc-field"><span>血小板 PLT (×10⁹/L)</span><input class="calc-input" type="number" step="5" data-cbc-key="plt" value="${cb.plt}" /></label>
          <label class="calc-field"><span>C反应蛋白 CRP (mg/L)</span><input class="calc-input" type="number" step="1" data-cbc-key="crp" value="${cb.crp}" /></label>
        </div>
        <div class="safety-alert-card lvl-${cbcLvl}">
          ${cbcFindings.map((f) => `<div style="margin-bottom:4px;">• ${fmtRich(f)}</div>`).join('')}
        </div>
      </section>

      <!-- 交互工具 2：乙肝两对半 5 项阴阳组合勾选秒判读 -->
      <section class="meridian-article-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 style="margin:0;font-size:19.5px;color:#1e3a8a;">二、乙肝两对半 5 项阴阳组合勾选秒判读（当前模式：${hbvCode}）</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="preset-btn" data-hbv-preset="+-+-+">模拟：大三阳</button>
            <button class="preset-btn" data-hbv-preset="+--++">模拟：小三阳</button>
            <button class="preset-btn" data-hbv-preset="-+---">模拟：疫苗抗体</button>
            <button class="preset-btn" data-hbv-preset="-----">模拟：全阴需接种</button>
          </div>
        </div>
        <div class="hbv-toggle-grid">
          ${hbvLabels.map((lbl, idx) => `
            <button class="hbv-cell-btn ${hbvArr[idx] ? 'pos' : 'neg'}" data-hbv-toggle="${idx}">
              <div style="font-size:12px;font-weight:700;white-space:pre-line;">${escHtml(lbl)}</div>
              <span class="hbv-sign">${hbvArr[idx] ? '＋ 阳性' : '－ 阴性'}</span>
            </button>
          `).join('')}
        </div>
        ${hbvHit ? `
          <div class="safety-alert-card lvl-${hbvHit.level}">
            <div style="font-weight:800;font-size:15px;margin-bottom:4px;">判读结论：${escHtml(hbvHit.name)}（${escHtml(hbvHit.code)}）</div>
            <div><strong>临床含义：</strong>${fmtRich(hbvHit.summary)}</div>
            <div style="margin-top:4px;"><strong>传染性：</strong>${fmtRich(hbvHit.infectivity)}</div>
            <div style="margin-top:4px;"><strong>下一步规范行动：</strong>${fmtRich(hbvHit.nextStep)}</div>
          </div>
        ` : `
          <div class="safety-alert-card lvl-warn">
            <strong>非常见少见组合（${hbvCode}）：</strong>可能涉及病毒变异、检验误差或血清学转换过渡期，强烈建议前往感染科/肝病科复查定量乙肝五项并加查高敏 **HBV-DNA** 明确病毒载量！
          </div>
        `}
      </section>

      <!-- 交互工具 3：血脂 LDL-C 分层红线自测 -->
      <section class="meridian-article-card">
        <h2 style="margin:0 0 8px;font-size:19.5px;color:#1e3a8a;">三、血脂“坏胆固醇（LDL-C）”风险分层达标判定（别只看化验单默认箭头！）</h2>
        <div class="chip-group" style="margin-bottom:12px;">
          ${strata.map((st) => `<button class="chip ${curStrata && st.id === curStrata.id ? 'active' : ''}" data-ldl-risk="${escHtml(st.id)}">${escHtml(st.label)}</button>`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <label style="font-size:13.5px;font-weight:700;">你的 LDL-C 实测值 (mmol/L)：</label>
          <input class="wylq-year-input" style="width:108px;" type="number" step="0.1" data-ldl-val="1" value="${ldlVal}" />
          ${curStrata ? `<span class="m-meta-tag">本类人群严控目标：<strong>${escHtml(curStrata.targetText)}</strong></span>` : ''}
        </div>
        ${curStrata ? `
          <div class="safety-alert-card ${ldlPass ? 'lvl-ok' : 'lvl-danger'}">
            <div><strong>${ldlPass ? '✅ 当前 LDL-C 已达本层目标红线！' : `🚨 未达标（实测 ${ldlVal} ≥ 目标 ${curStrata.targetVal} mmol/L）！`}</strong></div>
            <div style="margin-top:4px;"><strong>适用人群：</strong>${fmtRich(curStrata.criteria)}</div>
            <div style="margin-top:4px;"><strong>控脂管理建议：</strong>${fmtRich(curStrata.advice)}</div>
          </div>
        ` : ''}
      </section>

      <!-- 6 大最常见化验单详表 -->
      ${(ltg.labSheets || []).map((sh) => `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 6px;font-size:19px;color:#1e3a8a;">${escHtml(sh.title)}</h2>
          <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-muted);">${fmtRich(sh.summary)}</p>
          ${sh.table && sh.table.headers ? `
            <div class="table-scroll">
              <table class="med-table">
                <thead><tr>${sh.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                <tbody>${(sh.table.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(c)}</strong>` : fmtRich(c)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          ` : ''}
          ${sh.pearl ? `<div class="pearl-box"><strong>💡 临床读单心法：</strong>${fmtRich(sh.pearl)}</div>` : ''}
        </section>
      `).join('')}
    `;
  }

  // ===================== 十一、工具页新增⑥：三甲医院“不挂错号”智能导诊助手 =====================
  function renderSmartTriageTool(ctx) {
    const { DATA, state } = ctx;
    const ltg = DATA.labTriageGuide;
    if (!ltg) return `<div class="info-card">医院导诊数据加载中。</div>`;

    const regions = ltg.triageRegions || [];
    const kw = (state.triageKeyword || '').trim().toLowerCase();
    const activeReg = regions.find((r) => r.id === state.triageRegion) || regions[0];
    const items = kw
      ? regions.flatMap((r) => (r.symptoms || []).map((s) => ({ ...s, regName: r.name }))).filter((s) => [s.title, s.primaryDept, s.backupDept, s.prep, ...(s.fiveQuestions || []), s.emergencyRedFlag].join(' ').toLowerCase().includes(kw))
      : (activeReg ? (activeReg.symptoms || []).map((s) => ({ ...s, regName: activeReg.name })) : []);

    return `
      <div class="meridian-article-card">
        <h2 style="margin:0 0 6px;font-size:21px;color:#1e3a8a;">🧭 三甲医院“不挂错号”智能导诊助手（9 大部位 × 42 项高频主症）</h2>
        <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">点选不适部位或直接输入症状关键词，立刻明确首选挂号科室、空腹/憋尿检查准备、进诊室必跟医生说清的 5 句话与直接走急诊的危急信号。</p>
        <div class="filter-toolbar" style="margin-bottom:14px;">
          <div style="font-size:13px;color:var(--text-muted);">共命中 <strong>${items.length}</strong> 项就诊指引</div>
          <input id="triageSearchInput" class="inline-input" style="min-width:260px;" type="text" value="${escHtml(state.triageKeyword || '')}" placeholder="直接搜症状：如 头晕、胸闷、甲状腺结节、便血、痛经..." />
        </div>
        ${!kw ? `
          <div class="triage-region-grid">
            ${regions.map((r) => `
              <button class="fa-scene-btn ${activeReg && r.id === activeReg.id ? 'active' : ''}" style="${activeReg && r.id === activeReg.id ? 'background:#eff6ff;border-color:#1e3a8a;' : ''}" data-triage-region="${escHtml(r.id)}">
                <div style="font-size:14px;font-weight:800;">${escHtml(r.icon || '🏥')} ${escHtml(r.name)}</div>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${(r.symptoms || []).length} 项高频主症</div>
              </button>
            `).join('')}
          </div>
        ` : ''}

        <div class="p-grid-2">
          ${items.length ? items.map((s, si) => `
            <article class="p-card p-theme-${PASTEL[si % PASTEL.length]}">
              <div class="p-card-head">
                <div class="p-card-title-row"><span class="p-card-icon">🧭</span><strong>${escHtml(s.title)}</strong></div>
                <span class="p-card-badge">${escHtml(s.regName)}</span>
              </div>
              <div class="p-card-body">
                <ul class="p-bullets">
                  <li><strong>首选科室：</strong>${escHtml(s.primaryDept)}（备选：${escHtml(s.backupDept)}）</li>
                  <li><strong>检查准备：</strong>${shortCue(s.prep, 42)}</li>
                  <li><strong>急诊红线：</strong>${shortCue(s.emergencyRedFlag, 42)}</li>
                </ul>
                <details class="p-raw-drawer">
                  <summary>展开进诊室必问 5 句话、检查准备与急诊红线 ▾</summary>
                  <div class="p-raw-body">
                    <div><strong>📋 检查前准备：</strong>${fmtRich(s.prep)}</div>
                    <div style="margin-top:6px;">
                      <strong>💬 进诊室必跟医生说清的 5 句话：</strong>
                      <ol class="cw-move-steps" style="margin-top:4px;">
                        ${(s.fiveQuestions || []).map((q) => `<li>${fmtRich(q)}</li>`).join('')}
                      </ol>
                    </div>
                    <div style="margin-top:6px;color:#991b1b;"><strong>🚨 何时直接冲急诊：</strong>${fmtRich(s.emergencyRedFlag)}</div>
                  </div>
                </details>
              </div>
            </article>
          `).join('') : '<div class="info-card">未找到匹配症状，请换用更简短的关键词。</div>'}
        </div>
      </div>
    `;
  }

  window.CLASSICS_ENGINE = {
    computeWuyun,
    convertHanIngredient,
    renderClassicsView,
    renderDrugSafetyTool,
    renderFirstAidTool,
    renderOtcTool,
    renderTongueLabTool,
    renderTodayWellnessWidget,
    renderPediatricHologramTab,
    renderLabInterpreterTool,
    renderSmartTriageTool
  };
})();
