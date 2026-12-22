// 岐黄 · 协和 终极扩展交互引擎：五运六气实时排盘 · 仲景112首经方演化与汉制换算 · 十八反十九畏及中西药冲突扫描 · 六大外治 · 家庭急症分诊 · 个人书房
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

        bodyHtml = `
          <div class="cw-hero-grid">
            <div class="cw-hero-img" data-lightbox-img="${escHtml(wl.heroImage)}" data-lightbox-title="${escHtml(wl.title)}" data-lightbox-caption="${escHtml(wl.heroCaption)}">
              <img src="${escHtml(wl.heroImage)}" alt="五运六气天人圆运动工笔图" />
            </div>
            <div>
              <span class="home-meridian-kicker">☯ 《素问》七篇大论 × 龙砂开阖枢 × 陈无择十六首三因司天方</span>
              <h2 style="margin:0 0 8px;font-size:22px;font-family:var(--font-serif);color:#312e81;">${escHtml(wl.title)}</h2>
              <div style="font-size:13.2px;color:var(--text-muted);margin-bottom:10px;">${escHtml(wl.subtitle)}</div>
              <p style="margin:0;font-size:13.8px;line-height:1.72;">${fmtRich(wl.heroCaption)}</p>
            </div>
          </div>

          <!-- 实时交互：任意年份/出生年份五运六气干支排盘计算器 -->
          <section class="wylq-calc-box">
            <h2 style="margin:0 0 6px;font-size:20px;color:#7c2d12;">🧭 任意公历年份 / 出生年份 · 五运六气实时排盘引擎</h2>
            <p style="margin:0 0 12px;font-size:13.3px;color:var(--text-muted);">输入任意年份（1900–2100），秒算岁运太过不及、司天在泉、六步客主加临顺逆、先天体质禀赋与匹配三因司天双主方：</p>
            <div class="wylq-controls">
              <label style="font-size:13.5px;font-weight:700;">查询公历年份：</label>
              <input id="wuyunYearInput" class="wylq-year-input" type="number" min="1900" max="2100" value="${escHtml(state.wuyunYear)}" />
              <div class="chip-group">
                ${[2025, 2026, 2027, 2028, 1990, 1985, 1978, 2000].map((yr) => `
                  <button class="chip ${Number(state.wuyunYear) === yr ? 'active' : ''}" data-wuyun-year="${yr}">${yr}${yr === 2026 ? '(今年·丙午)' : (yr === 2027 ? '(明年·丁未)' : '')}</button>
                `).join('')}
              </div>
            </div>

            ${res ? `
              <div class="wylq-result-header">
                <div class="wylq-seal">
                  <strong>${escHtml(res.ganzhi)}</strong>
                  <span>${res.year} 年</span>
                </div>
                <div>
                  <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:8px;">
                    <span class="acu-code-badge" style="background:#b45309;">岁运：${escHtml(res.stemObj.yunName)}（${escHtml(res.stemObj.element)}运${escHtml(res.stemObj.excess)}）</span>
                    <span class="acu-code-badge" style="background:#dc2626;">司天：${escHtml(res.branchObj.sitian)}</span>
                    <span class="acu-code-badge" style="background:#1d4ed8;">在泉：${escHtml(res.branchObj.zaiquan)}</span>
                    ${res.badges.map((b) => `<span class="m-meta-tag" style="background:${b.color}18;color:${b.color};border-color:${b.color}55;">★ ${escHtml(b.text)}</span>`).join('')}
                  </div>
                  <div style="font-size:13.2px;color:var(--text);margin-bottom:4px;"><strong>【气候与病机总纲】</strong>${fmtRich(res.stemObj.climate)} ${fmtRich(res.stemObj.pathology)}</div>
                  <div style="font-size:13px;color:#1b4332;margin-bottom:4px;"><strong>【上半年司天 vs 下半年在泉】</strong>上半年（大寒–大暑）：${fmtRich(res.branchObj.firstHalf)} ｜ 下半年（大暑–大寒）：${fmtRich(res.branchObj.secondHalf)}</div>
                  <div style="font-size:12.8px;color:#4c1d95;"><strong>【先天出生禀赋参考】</strong>若出生于 ${res.year} 年：${fmtRich(res.stemObj.birthTrait)} ${fmtRich(res.branchObj.birthTrait)}（${escHtml(res.zhengType)}）</div>
                  <div style="font-size:12.8px;color:#78350f;margin-top:4px;"><strong>【当年顺时养生建议】</strong>${fmtRich(res.stemObj.regimen)}</div>
                </div>
              </div>

              <div style="font-size:13.5px;font-weight:800;color:#7c2d12;margin-bottom:6px;">📅 ${res.year} ${escHtml(res.ganzhi)}年 · 六步客主加临全周期时间表（每步约 60 日）：</div>
              <div class="wylq-six-grid">
                ${res.steps.map((st) => `
                  <div class="wylq-step-card ${st.isSitian ? 'is-sitian' : (st.isZaiquan ? 'is-zaiquan' : '')}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
                      <strong style="color:#1c1917;">${escHtml(st.name)} · ${escHtml(st.solarRange)}</strong>
                      <span class="badge">${escHtml(st.role)}</span>
                    </div>
                    <div style="margin-bottom:3px;"><strong>主气：</strong>${escHtml(st.qi)} ｜ <strong style="color:#8c2f1b;">客气：${escHtml(st.keQi)}</strong></div>
                    <div style="font-size:11.8px;font-weight:700;color:${st.rel.cls === 'lvl-danger' ? '#b91c1c' : (st.rel.cls === 'lvl-warn' ? '#b45309' : '#15803d')};margin-bottom:3px;">加临判读：${escHtml(st.rel.tag)}</div>
                    <div style="font-size:11.8px;color:var(--text-muted);">${escHtml(st.rel.desc)}</div>
                  </div>
                `).join('')}
              </div>

              ${(res.yunFormula || res.qiFormula) ? `
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:14px;">
                  ${[res.yunFormula, res.qiFormula].filter(Boolean).map((f) => `
                    <div class="info-card" style="border:1.5px solid #d97706;background:#fffdf7;">
                      <h4 style="color:#7c2d12;">📜 ${res.year} 年对应三因司天方：${escHtml(f.name)} <span class="badge">${escHtml(f.eraTitle)}</span></h4>
                      <div style="font-size:13px;margin-bottom:5px;"><strong>组成：</strong>${fmtRich(f.composition)}</div>
                      <div style="font-size:12.8px;color:var(--text-muted);margin-bottom:5px;"><strong>主治与法象：</strong>${fmtRich(f.indications)}</div>
                      <div style="font-size:12.2px;color:#991b1b;background:#fef2f2;padding:6px 9px;border-radius:7px;"><strong>⚠ 安全边界：</strong>${fmtRich(f.caution)}</div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            ` : ''}
          </section>

          <div class="cw-vectors-2col">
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

          <!-- 近年重点年份 2024–2030 速览 -->
          ${(wl.focusYears || []).length ? `
            <section class="meridian-article-card">
              <h2 style="margin:0 0 10px;font-size:19px;color:#312e81;">📆 2024–2030 重点年份五运六气特征速查（点击一键载入上方排盘）</h2>
              <div class="cards-grid-3">
                ${wl.focusYears.map((fy) => `
                  <div class="info-card" style="cursor:pointer;border-color:${Number(state.wuyunYear) === Number(fy.year) ? '#4c1d95' : 'var(--border)'};" data-wuyun-year="${fy.year}">
                    <h4>${fy.year} · ${escHtml(fy.ganzhi)}年 <span class="badge">点此排盘 ↗</span></h4>
                    <div style="font-size:12.8px;font-weight:700;color:#8c2f1b;margin-bottom:5px;">${fmtRich(escHtml(fy.highlight))}</div>
                    <div style="font-size:12.8px;color:var(--text-muted);margin-bottom:6px;">${fmtRich(escHtml(fy.summary))}</div>
                    <div style="font-size:12.3px;color:#14532d;background:#ecfdf5;padding:6px 8px;border-radius:7px;"><strong>调养要点：</strong>${fmtRich(escHtml(fy.advice))}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- 全部 16 首陈无择《三因极一病证方论》三因司天方全库 -->
          <section class="meridian-article-card">
            <h2 style="margin:0 0 6px;font-size:20px;color:#7c2d12;">📜 宋·陈无择《三因极一病证方论》十六首三因司天方全谱</h2>
            <p style="margin:0 0 12px;font-size:13.3px;color:var(--text-muted);">十干岁运方（10首）应对五运太过不及之胜复病机，六气司天方（6首）应对司天在泉六步气候偏颇，临证严守“用热远热、用寒远寒”四畏法则。</p>
            <div class="filter-toolbar">
              <div class="chip-group">
                <button class="chip ${fType === 'all' ? 'active' : ''}" data-sanyin-filter="all">全部 16 首</button>
                <button class="chip ${fType === 'yun' ? 'active' : ''}" data-sanyin-filter="yun">十干岁运方 (10)</button>
                <button class="chip ${fType === 'qi' ? 'active' : ''}" data-sanyin-filter="qi">六气司天方 (6)</button>
              </div>
              <input id="sanyinSearchInput" class="inline-input" type="text" value="${escHtml(state.sanyinKeyword || '')}" placeholder="搜方名/干支/药味/主治：如 正阳汤、丙、湿土..." />
            </div>
            <div class="acu-361-grid">
              ${fList.map((f) => `
                <div class="acu-361-card is-special">
                  <div class="acu-card-head">
                    <div class="acu-card-title">
                      <span class="acu-code-badge" style="background:${f.type === 'yun' ? '#b45309' : '#4c1d95'};">${escHtml(f.matchKey)}</span>
                      <span class="acu-name-zh">${escHtml(f.name)}</span>
                    </div>
                    <span class="acu-region-pill">${escHtml(f.eraTitle)}</span>
                  </div>
                  <div class="acu-row"><strong>【经典组成】</strong>${fmtRich(f.composition)}</div>
                  <div class="acu-row"><strong>【配伍法象】</strong>${fmtRich(f.mechanism)}</div>
                  <div class="acu-row"><strong>【主治证候】</strong>${fmtRich(f.indications)}</div>
                  <div class="acu-pair-row"><strong>🔄 加减心法：</strong>${fmtRich(f.modifications)}</div>
                  <div class="acu-method-box has-danger"><strong>⚠ 安全边界：</strong>${fmtRich(f.caution)}</div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- 6 大深度精讲章与 3 份临证医案 -->
          ${(wl.sections || []).map((sec) => renderRichSectionCard(sec)).join('')}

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
      const limit = state.jfShowAll || kw || state.jfFamily !== '全部' ? filteredJf.length : 30;
      const shownJf = filteredJf.slice(0, limit);

      bodyHtml = `
        <div class="cw-hero-grid">
          <div class="cw-hero-img" data-lightbox-img="${escHtml(jfMeta.heroImage || 'assets/images/tcm-jingfang-herb-scroll.jpg')}" data-lightbox-title="${escHtml(jfMeta.title || '仲景经方总馆')}" data-lightbox-caption="${escHtml(jfMeta.heroCaption || '')}">
            <img src="${escHtml(jfMeta.heroImage || 'assets/images/tcm-jingfang-herb-scroll.jpg')}" alt="仲景经方煎药与九味本草工笔图" />
          </div>
          <div>
            <span class="home-meridian-kicker">📜 《伤寒论》×《金匮要略》· 胡希恕六经八纲 × 黄煌十大类方 × 汉制换算</span>
            <h2 style="margin:0 0 8px;font-size:22px;font-family:var(--font-serif);color:#7c2d12;">${escHtml(jfMeta.title || '仲景经方交互实战总馆')}</h2>
            <div style="font-size:13.2px;color:var(--text-muted);margin-bottom:10px;">${escHtml(jfMeta.subtitle || '')}</div>
            <p style="margin:0;font-size:13.8px;line-height:1.72;">${fmtRich(jfMeta.heroCaption || '')}</p>
          </div>
        </div>

        <!-- 四幅仲景经方加减演化谱系中文矢量树（可折叠+灯箱放大） -->
        <details class="kb-folder" open style="margin-bottom:18px;background:var(--surface);border:1.5px solid var(--border);padding:14px 16px;border-radius:15px;">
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

        <div class="acu-361-grid">
          ${shownJf.length ? shownJf.map((f) => `
            <div class="acu-361-card is-special">
              <div class="acu-card-head">
                <div class="acu-card-title">
                  <span class="acu-code-badge" style="background:#7c2d12;">${escHtml(f.family)}</span>
                  <span class="acu-name-zh">${escHtml(f.name)}</span>
                </div>
                <span class="acu-region-pill">${escHtml(f.source)}</span>
              </div>
              <div style="font-size:12.2px;font-weight:700;color:#4c1d95;">【六经八纲】${escHtml(f.sixMeridian)}</div>
              <div class="jf-herb-chips">
                ${(f.ingredients || []).map((ing) => `
                  <span class="jf-herb-chip">${escHtml(ing.herb)}${ing.prep ? `(${escHtml(ing.prep)})` : ''} ${ing.amount}${escHtml(ing.unit)}<em>≈${escHtml(convertHanIngredient(ing, activeSchool.gramPerLiang))}</em></span>
                `).join('')}
              </div>
              <div class="acu-row"><strong>【抓独症 / 方证】</strong>${fmtRich(f.keySymptoms)}</div>
              <div class="acu-row"><strong>【经方腹诊】</strong>${fmtRich(f.abdominalSign)}</div>
              <div class="acu-row"><strong>【黄煌方人体质】</strong>${fmtRich(f.huangType)}</div>
              <div class="acu-pair-row"><strong>💡 临证心法与演化：</strong>${fmtRich(f.niPearl)} ｜ ${fmtRich(f.evolution)}</div>
              <div class="acu-method-box"><strong>🔥 仲景煎服法：</strong>${fmtRich(f.decoction)}</div>
              <div class="acu-method-box has-danger"><strong>⚠ 安全红线：</strong>${fmtRich(f.safety)}</div>
            </div>
          `).join('') : '<div class="info-card">未找到匹配的仲景经方，请更换关键词或重置类方筛选。</div>'}
        </div>

        ${filteredJf.length > shownJf.length ? `
          <div style="text-align:center;margin:20px 0;">
            <button class="btn-meridian" data-jf-expand="1">展开查看全部 ${filteredJf.length} 首经方（剩余 ${filteredJf.length - shownJf.length} 首）</button>
          </div>
        ` : ''}

        <!-- 4 大经方专题理论精讲 -->
        <div style="margin-top:24px;">
          ${(jfMeta.guides || []).map((g) => renderRichSectionCard(g)).join('')}
        </div>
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

        bodyHtml = `
          <div class="cw-hero-grid">
            <div class="cw-hero-img" data-lightbox-img="${escHtml(ext.externalHero?.image)}" data-lightbox-title="${escHtml(ext.externalHero?.title)}" data-lightbox-caption="${escHtml(ext.externalHero?.caption)}">
              <img src="${escHtml(ext.externalHero?.image)}" alt="中医古琴五音与艾灸刮痧拔罐工笔图" />
            </div>
            <div>
              <span class="home-meridian-kicker">🔥 艾灸 · 刮痧 · 拔罐 · 刺络放血 · 五音情志 · 节气茶饮贴敷</span>
              <h2 style="margin:0 0 8px;font-size:22px;font-family:var(--font-serif);color:#1b4332;">${escHtml(ext.externalHero?.title)}</h2>
              <div style="font-size:13.2px;color:var(--text-muted);margin-bottom:10px;">${escHtml(ext.externalHero?.subtitle)}</div>
              <p style="margin:0;font-size:13.8px;line-height:1.72;">${fmtRich(ext.externalHero?.caption)}</p>
            </div>
          </div>

          ${vecs2.TCM_EXTERNAL_SIX ? `
            <div class="meridian-svg-wrap" style="margin-bottom:20px;" data-lightbox-cvec="TCM_EXTERNAL_SIX" data-lightbox-title="中医六大经典外治法辨证择优总图">
              ${vecs2.TCM_EXTERNAL_SIX}
              <div class="meridian-svg-hint"><span>📐 中医六大经典外治法辨证择优总图</span><span>🔍 点击放大</span></div>
            </div>
          ` : ''}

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
              <div class="acu-row" style="margin-bottom:10px;"><strong>🧰 器械与介质准备：</strong>${fmtRich(activeTh.tools)}</div>
              <div style="margin-bottom:14px;">
                <strong style="font-size:14px;color:#44403c;">✋ 主流操作手法与规范参数：</strong>
                <ul class="bullet-list" style="margin-top:6px;">
                  ${(activeTh.methods || []).map((m) => `<li>${fmtRich(m)}</li>`).join('')}
                </ul>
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
              <div class="acu-method-box has-danger" style="margin-top:14px;"><strong>🚨 绝对禁忌与安全红线：</strong>${fmtRich(activeTh.contraindications)}</div>
              <div class="acu-pair-row" style="margin-top:10px;"><strong>🌿 术后护理要点：</strong>${fmtRich(activeTh.aftercare)}</div>
            </section>
          ` : ''}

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

    return `
      <section class="classics-hero">
        <div class="meridian-hero-badge">☯ 独立经典与实操总馆 · 五运六气排盘 × 112首仲景经方 × 六大外治 × 个人书房</div>
        <h1>五运六气实时排盘 × 仲景经方总馆 × 经典外治与医学书房</h1>
        <p>
          整合《黄帝内经》五运六气干支实时排盘与陈无择十六首三因司天方、张仲景《伤寒》《金匮》112 首核心经方演化树与汉制四派剂量实时换算、中医六大经典外治实操规范，以及可跨设备导出备份的个人医学书房！
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-outline" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" data-go-tool="drugsafety">🛡️ 中西药冲突扫雷仪 →</button>
          <button class="btn-outline" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" data-go-tool="firstaid">🏥 家庭急症3分钟分诊 →</button>
          <button class="btn-outline" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" data-go-view="ima">📚 延伸参考书目 →</button>
        </div>
      </section>

      <div class="meridian-subtabs" role="tablist">
        <button class="meridian-subtab ${tab === 'wuyun' ? 'active' : ''}" data-classics-tab="wuyun">☯ 五运六气排盘 & 三因司天方</button>
        <button class="meridian-subtab ${tab === 'jingfang' ? 'active' : ''}" data-classics-tab="jingfang">📜 仲景经方 (${jfAll.length}首) & 汉制换算</button>
        <button class="meridian-subtab ${tab === 'external' ? 'active' : ''}" data-classics-tab="external">🔥 中医六大外治实操馆</button>
        <button class="meridian-subtab ${tab === 'study' ? 'active' : ''}" data-classics-tab="study">📓 我的医学书房与备份</button>
      </div>

      ${bodyHtml}
    `;
  }

  function renderRichSectionCard(sec) {
    return `
      <section class="meridian-article-card">
        <h2 style="margin:0 0 8px;font-size:20px;color:#7c2d12;">${escHtml(sec.heading)}</h2>
        ${sec.lead ? `<div class="meridian-flow-box" style="margin-bottom:14px;">${fmtRich(sec.lead)}</div>` : ''}
        <div class="textbook-prose">
          ${(sec.paragraphs || []).map((p) => `<p>${fmtRich(p)}</p>`).join('')}
        </div>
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
        ${(sec.caseStudies || []).map((cs) => `
          <div class="case-card" style="margin-top:14px;">
            <div class="case-card-title">🩺 临床医案与辨证启示：${escHtml(cs.title || '')}</div>
            <div class="case-grid">
              ${cs.patient ? `<div class="case-row"><strong>【对象与背景】</strong>${fmtRich(cs.patient)}</div>` : ''}
              ${cs.presentation ? `<div class="case-row"><strong>【主诉与气候/证候】</strong>${fmtRich(cs.presentation)}</div>` : ''}
              ${cs.scenario ? `<div class="case-row"><strong>【临床情境】</strong>${fmtRich(cs.scenario)}</div>` : ''}
              ${cs.diagnosis ? `<div class="case-row"><strong>【辨证与运气判断】</strong>${fmtRich(cs.diagnosis)}</div>` : ''}
              ${cs.analysis ? `<div class="case-row"><strong>【病机分析】</strong>${fmtRich(cs.analysis)}</div>` : ''}
              ${cs.treatment ? `<div class="case-row"><strong>【处方与调治】</strong>${fmtRich(cs.treatment)}</div>` : ''}
              ${cs.plan ? `<div class="case-row"><strong>【方案与处置】</strong>${fmtRich(cs.plan)}</div>` : ''}
              ${cs.outcome ? `<div class="case-row"><strong>【转归随访】</strong>${fmtRich(cs.outcome)}</div>` : ''}
              ${cs.takeaway ? `<div class="case-row"><strong>【核心启示】</strong>${fmtRich(cs.takeaway)}</div>` : ''}
            </div>
          </div>
        `).join('')}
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

      <!-- 四大特殊人群合理用药红线专题 -->
      ${(ds.specialPopulations || []).map((sp) => `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 6px;font-size:19px;color:#1e3a8a;">${escHtml(sp.title)}</h2>
          <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-muted);">${fmtRich(sp.summary)}</p>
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
        </section>
      `).join('')}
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
      <div class="cw-hero-grid">
        <div class="cw-hero-img" data-lightbox-img="${escHtml(ext.firstAidHero?.image)}" data-lightbox-title="${escHtml(ext.firstAidHero?.title)}" data-lightbox-caption="${escHtml(ext.firstAidHero?.caption)}">
          <img src="${escHtml(ext.firstAidHero?.image)}" alt="现代家庭急救三联医学插画" />
        </div>
        <div>
          <span class="home-meridian-kicker" style="background:#fee2e2;color:#991b1b;border-color:#fecaca;">🚨 黄金四分钟 · CPR / AED / 海姆立克 / 卒中 BE-FAST / 12大场景交互分诊</span>
          <h2 style="margin:0 0 8px;font-size:22px;color:#991b1b;">${escHtml(ext.firstAidHero?.title)}</h2>
          <div style="font-size:13.2px;color:var(--text-muted);margin-bottom:10px;">${escHtml(ext.firstAidHero?.subtitle)}</div>
          <p style="margin:0;font-size:13.8px;line-height:1.72;">${fmtRich(ext.firstAidHero?.caption)}</p>
        </div>
      </div>

      ${vecs2.FIRSTAID_FAST_CPR ? `
        <div class="meridian-svg-wrap" style="margin-bottom:20px;" data-lightbox-cvec="FIRSTAID_FAST_CPR" data-lightbox-title="家庭救命黄金四分钟流程总图">
          ${vecs2.FIRSTAID_FAST_CPR}
          <div class="meridian-svg-hint"><span>📐 CPR + AED + 海姆立克 + 卒中 FAST 总图</span><span>🔍 点击放大</span></div>
        </div>
      ` : ''}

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

          <div class="safety-picker-grid">
            <div class="safety-panel" style="border-color:#86efac;background:#f7fef9;">
              <h3 style="margin:0 0 8px;font-size:15.5px;color:#14532d;">✅ 第二步：等待 120 期间的黄金救命步骤 SOP</h3>
              <ol class="cw-move-steps">
                ${(activeTree.steps || []).map((st) => `<li>${fmtRich(st)}</li>`).join('')}
              </ol>
            </div>
            <div class="safety-panel" style="border-color:#fca5a5;background:#fef2f2;">
              <h3 style="margin:0 0 8px;font-size:15.5px;color:#991b1b;">⛔ 第三步：绝对禁止的致命错误做法！</h3>
              <ul class="redflag-list">
                ${(activeTree.donts || []).map((dt) => `<li>${fmtRich(dt)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </section>
      ` : ''}

      <!-- 家庭常备应急药箱 24 项清单 -->
      ${(ext.homeKit || []).length ? `
        <section class="meridian-article-card">
          <h2 style="margin:0 0 10px;font-size:19px;color:#1e3a8a;">🧰 家庭常备应急药箱与耗材标准清单（${ext.homeKit.length} 项）</h2>
          <div class="table-scroll">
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
        </section>
      ` : ''}
    `;
  }

  window.CLASSICS_ENGINE = {
    computeWuyun,
    convertHanIngredient,
    renderClassicsView,
    renderDrugSafetyTool,
    renderFirstAidTool
  };
})();
