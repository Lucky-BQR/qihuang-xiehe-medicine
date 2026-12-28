// 岐黄 · 协和 医学全科图文典藏 — 全站极简马卡龙精炼卡片 × 核心结论 × 零删字原文抽屉引擎 (v4.00)
(function () {
  const PASTEL_THEMES = ['blue', 'sky', 'mint', 'peach', 'lav', 'rose'];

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

  function stripMd(str) {
    return String(str || '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
  }

  function shortHeading(heading) {
    return String(heading || '')
      .replace(/^第[一二三四五六七八九十\d]+[章讲节篇][：:、.\s]*/u, '')
      .replace(/^[一二三四五六七八九十\d]+[、.\s]+/u, '')
      .trim() || String(heading || '');
  }

  function cleanLabel(str) {
    return String(str || '')
      .replace(/^[一二三四五六七八九十\d]+[、.．\s]+/u, '')
      .replace(/^[：:、，。；\s—\-·]+|[：:、，。；\s—\-·]+$/g, '')
      .replace(/^["“‘]+|["”’]+$/g, '')
      .trim();
  }

  function analyzeParagraph(rawPara, idx) {
    const raw = String(rawPara || '').trim();
    const plain = stripMd(raw);
    let label = '';

    const leadBold = raw.match(/^(?:[一二三四五六七八九十\d]+[、.．\s]+)?\*\*([^*]{2,28})\*\*/u);
    if (leadBold) label = cleanLabel(leadBold[1]);

    if (!label || label.length < 2) {
      const colonHead = plain.match(/^([^。！？；\n]{2,26})[：:]/);
      if (colonHead) {
        const cand = cleanLabel(colonHead[1]);
        if (cand.length >= 2 && cand.length <= 22) label = cand;
      }
    }

    if (!label || label.length < 2) {
      const boldIter = raw.matchAll(/\*\*([^*]{2,20})\*\*/g);
      for (const m of boldIter) {
        const rawInner = m[1].trim();
        if (/^[：:，。；、]/.test(rawInner)) continue;
        const cand = cleanLabel(rawInner);
        if (cand.length >= 2 && cand.length <= 18) {
          label = cand;
          break;
        }
      }
    }

    if (!label || label.length < 2) {
      const firstSentClean = cleanLabel(plain.split(/[。！？；]/)[0] || plain);
      const subjMatch = firstSentClean.match(/^([^，。；：:（(]{2,14}?)(?:包括|由|是指|分为|位于|主要|具有|呈现|属于|称为|简称|是)/);
      if (subjMatch && cleanLabel(subjMatch[1]).length >= 2) {
        label = cleanLabel(subjMatch[1]);
      } else {
        const firstClause = cleanLabel(firstSentClean.split(/[，、]/)[0] || firstSentClean);
        label = firstClause.length > 15 ? firstClause.slice(0, 14) + '…' : (firstClause || `核心要点 ${idx + 1}`);
      }
    }

    if (label.length > 20) label = label.slice(0, 19) + '…';

    const firstSent = plain.split(/[。！？；]/)[0] || plain;
    const summary = firstSent.length > 52 ? firstSent.slice(0, 50) + '…' : firstSent;
    const charCount = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
    return { label, summary, charCount };
  }

  // 把任意长段落智能提炼为 3–4 条清清爽爽的短句要点（保留关键加粗，控制每条 16–38 字，不堆砌长文）
  function distillBullets(rawText, maxBullets = 4) {
    let txt = String(rawText || '').trim();
    if (!txt) return [];

    // 剥掉最前面重复的小标题（例如 **一、xxx**：）
    txt = txt
      .replace(/^(?:[一二三四五六七八九十\d]+[、.．\s]+)?\*\*[^*]{2,28}\*\*[：:\s]*/u, '')
      .trim();

    // 按句号/分号/序号断点拆句
    let parts = txt
      .split(/(?<=[。！？；])\s*|(?=(?:①|②|③|④|⑤|⑥|其一|其二|其三|其四|第一|第二|第三))/)
      .map((s) => s.trim())
      .filter((s) => stripMd(s).length >= 6);

    if (parts.length <= 1) {
      parts = txt.split(/[，,](?![^（(]*[）)])/).map((s) => s.trim()).filter((s) => stripMd(s).length >= 6);
    }

    const bullets = [];
    for (let i = 0; i < parts.length && bullets.length < maxBullets; i++) {
      let s = parts[i].replace(/^[；;，,。.\s]+/, '').trim();
      const plain = stripMd(s);
      if (plain.length < 6) continue;
      if (plain.length > 44) {
        const clauses = s.split(/[，；]/);
        let acc = '';
        for (const c of clauses) {
          const next = acc ? `${acc}，${c}` : c;
          if (stripMd(next).length > 42 && acc) break;
          acc = next;
        }
        s = acc.replace(/[，；、]+$/, '');
        if (stripMd(s).length > 48) {
          s = stripMd(s).slice(0, 44) + '…';
        }
      }
      // 清除未闭合的左括号，避免截断在半截括号里
      const openP = (s.match(/[（(]/g) || []).length;
      const closeP = (s.match(/[）)]/g) || []).length;
      if (openP > closeP) {
        s = s.replace(/[（(][^）)]*$/, '').replace(/[，；、…]+$/, '');
      }
      const starPairs = (s.match(/\*\*/g) || []).length;
      if (starPairs % 2 === 1) s = s.replace(/\*\*/g, '');
      const cleanedBullet = s.replace(/[。；，、]+$/, '').trim();
      if (stripMd(cleanedBullet).length >= 5) bullets.push(cleanedBullet);
    }

    if (!bullets.length && txt) {
      const p = stripMd(txt);
      bullets.push(p.length > 44 ? p.slice(0, 42) + '…' : p);
    }
    return bullets;
  }

  // 通用柔和马卡龙卡片（贴合附图极简风格）
  function renderPastelCard({ theme = 'blue', icon = '•', title = '', badge = '', bullets = [], rawHtml = '', drawerLabel = '展开完整原文详解', mediaHtml = '', footerHtml = '', openRaw = false }) {
    const t = PASTEL_THEMES.includes(theme) ? theme : 'blue';
    return `
      <article class="p-card p-theme-${t}">
        <div class="p-card-head">
          <div class="p-card-title-row">
            <span class="p-card-icon">${icon}</span>
            <strong>${escHtml(title)}</strong>
          </div>
          ${badge ? `<span class="p-card-badge">${escHtml(badge)}</span>` : ''}
        </div>
        <div class="p-card-body">
          ${mediaHtml ? `<div class="p-card-media-row">${mediaHtml}<div class="p-card-media-main">` : ''}
          ${bullets.length ? `
            <ul class="p-bullets">
              ${bullets.map((b) => `<li>${fmtRich(b)}</li>`).join('')}
            </ul>
          ` : ''}
          ${mediaHtml ? `</div></div>` : ''}
          ${rawHtml ? `
            <details class="p-raw-drawer" ${openRaw ? 'open' : ''}>
              <summary>${escHtml(drawerLabel)}</summary>
              <div class="p-raw-body">${rawHtml}</div>
            </details>
          ` : ''}
          ${footerHtml ? `<div class="p-card-footer">${footerHtml}</div>` : ''}
        </div>
      </article>
    `;
  }

  function extractSectionLeaves(sec) {
    const leaves = [];
    const paras = sec.paragraphs || [];
    for (let i = 0; i < paras.length && leaves.length < 3; i++) {
      const info = analyzeParagraph(paras[i], i);
      const lf = cleanLabel(info.label).slice(0, 14);
      if (lf && !/^(核心|精讲)要点/.test(lf) && !leaves.includes(lf)) {
        leaves.push(lf);
      }
    }
    if (leaves.length < 2 && sec.table && sec.table.title) {
      leaves.push(shortHeading(sec.table.title).slice(0, 16));
    }
    if (!leaves.length && sec.lead) {
      leaves.push(stripMd(sec.lead).slice(0, 16) + '…');
    }
    return leaves.slice(0, 3);
  }

  // ===================== 一、全科交互式全景思维导图（清爽柔和折叠条） =====================
  function renderCourseMindmap(course, activeSecIdx, isWest, collapsed) {
    const sections = course.sections || [];
    if (!sections.length) return '';
    const themeCls = isWest ? 'mm-west' : 'mm-tcm';

    return `
      <section class="mm-shell ${themeCls} ${collapsed ? 'is-collapsed' : ''}">
        <div class="mm-topbar">
          <div class="mm-topbar-left">
            <span class="mm-kicker">🗺️ 章节导览</span>
            <span class="mm-meta">共 ${sections.length} 章 · 点击章节卡片直接切换</span>
          </div>
          <button class="mm-toggle-btn" data-toggle-mindmap="1">
            ${collapsed ? '展开章节导图 ▾' : '收起导图 ▴'}
          </button>
        </div>

        ${collapsed ? '' : `
          <div class="mm-branches-clean">
            ${sections.map((sec, idx) => {
              const isAct = activeSecIdx === idx;
              const leaves = extractSectionLeaves(sec);
              return `
                <button class="mm-branch-card ${isAct ? 'active' : ''}" data-select-section="${idx}" title="点击切换至：${escHtml(sec.heading)}">
                  <div class="mm-branch-head">
                    <span class="mm-branch-num">${String(idx + 1).padStart(2, '0')}</span>
                    <span class="mm-branch-title">${escHtml(shortHeading(sec.heading))}</span>
                  </div>
                  ${leaves.length ? `
                    <div class="mm-leaf-row">
                      ${leaves.map((lf) => `<span class="mm-leaf-pill">${escHtml(lf)}</span>`).join('')}
                    </div>
                  ` : ''}
                </button>
              `;
            }).join('')}
          </div>
        `}
      </section>
    `;
  }

  // ===================== 二、章首「💡 核心结论」柔和灰条 + 逻辑骨架卡 =====================
  function renderChapterSummaryCard(sec, sIdx, isWest) {
    const paras = sec.paragraphs || [];
    const bullets = [];
    if (sec.lead) {
      const leadFirst = stripMd(sec.lead).split(/[。！？]/)[0];
      if (leadFirst) bullets.push(leadFirst.length > 52 ? leadFirst.slice(0, 50) + '…' : leadFirst);
    }
    paras.slice(0, 2).forEach((p, pi) => {
      if (bullets.length < 3) {
        const info = analyzeParagraph(p, pi);
        let sumText = info.summary || '';
        const lblClean = cleanLabel(info.label);
        if (lblClean && sumText.startsWith(lblClean)) {
          sumText = sumText.slice(lblClean.length).replace(/^[：:、，\s]+/, '');
        }
        if (!sumText) sumText = info.summary;
        bullets.push(`<strong>${escHtml(info.label)}：</strong>${escHtml(sumText)}`);
      }
    });
    if (sec.pearl && bullets.length < 3) {
      const pl = stripMd(sec.pearl).split(/[。！？]/)[0];
      if (pl) bullets.push(pl.length > 52 ? pl.slice(0, 50) + '…' : pl);
    }
    if (!bullets.length) return '';

    return `
      <div class="p-conclusion-box">
        <div class="p-conclusion-label">💡 核心结论：</div>
        <ul class="p-conclusion-list">
          ${bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // ===================== 三、零删字「马卡龙短句卡片网格」×「全文展开」（一字不删） =====================
  function renderEnhancedProse(paragraphs, readMode, secKey) {
    if (!Array.isArray(paragraphs) || !paragraphs.length) return '';
    const isFull = readMode === 'full';

    return `
      <div class="p-grid-2">
        ${paragraphs.map((p, i) => {
          const info = analyzeParagraph(p, i);
          const bullets = distillBullets(p, 4);
          const theme = PASTEL_THEMES[i % PASTEL_THEMES.length];
          return renderPastelCard({
            theme,
            icon: String(i + 1).padStart(2, '0'),
            title: info.label,
            badge: `${info.charCount}字`,
            bullets: isFull ? [] : bullets,
            rawHtml: `<p class="p-raw-para">${fmtRich(p)}</p>`,
            drawerLabel: isFull ? `完整正文（${info.charCount} 字）` : `展开完整原文详解（约 ${info.charCount} 字） ▾`,
            openRaw: isFull
          });
        }).join('')}
      </div>
    `;
  }

  // ===================== 四、全站通用精致分页条 =====================
  function renderPaginationBar(totalItems, curPage, pageSize, keyName, showAll) {
    if (totalItems <= pageSize) return '';
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(totalPages, Math.max(1, curPage || 1));
    const startIdx = (safePage - 1) * pageSize + 1;
    const endIdx = Math.min(totalItems, safePage * pageSize);

    if (showAll) {
      return `
        <div class="page-nav-bar">
          <span class="page-nav-info">当前已展开全部 <strong>${totalItems}</strong> 条</span>
          <button class="btn-outline" data-pg-toggle-all="${escHtml(keyName)}">📑 切回每页 ${pageSize} 条</button>
        </div>
      `;
    }

    return `
      <div class="page-nav-bar">
        <div class="page-nav-info">
          第 <strong>${startIdx}–${endIdx}</strong> 条 / 共 <strong>${totalItems}</strong> 条（第 ${safePage} / ${totalPages} 页）
        </div>
        <div class="page-nav-btns">
          <button class="btn-outline" data-pg-key="${escHtml(keyName)}" data-pg-to="${safePage - 1}" ${safePage <= 1 ? 'disabled' : ''}>← 上一页</button>
          <button class="btn-outline" data-pg-key="${escHtml(keyName)}" data-pg-to="${safePage + 1}" ${safePage >= totalPages ? 'disabled' : ''}>下一页 →</button>
          <button class="btn-outline" data-pg-toggle-all="${escHtml(keyName)}">展开全部 (${totalItems})</button>
        </div>
      </div>
    `;
  }

  window.MINDMAP_ENGINE = {
    PASTEL_THEMES,
    renderCourseMindmap,
    renderChapterSummaryCard,
    renderEnhancedProse,
    renderPaginationBar,
    renderPastelCard,
    distillBullets,
    analyzeParagraph,
    shortHeading
  };
})();
