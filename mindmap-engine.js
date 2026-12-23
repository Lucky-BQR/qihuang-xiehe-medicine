// 岐黄 · 协和 医学全科图文典藏 — 思维导图 × 章首10秒逻辑总结卡 × 零删字呼吸排版 × 精致分页引擎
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

  function stripMd(str) {
    return String(str || '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
  }

  // 智能从章节标题提取干净的短标题（去掉冗余前缀如“第一章：”）
  function shortHeading(heading) {
    return String(heading || '')
      .replace(/^第[一二三四五六七八九十\d]+[章讲节篇][：:、.\s]*/u, '')
      .replace(/^[一二三四五六七八九十\d]+[、.\s]+/u, '')
      .trim() || String(heading || '');
  }

  // 彻底清洗小标题中的前导序号与多余标点，杜绝出现 ": xxx" 或残缺引号
  function cleanLabel(str) {
    return String(str || '')
      .replace(/^[一二三四五六七八九十\d]+[、.．\s]+/u, '')
      .replace(/^[：:、，。；\s—\-·]+|[：:、，。；\s—\-·]+$/g, '')
      .replace(/^["“‘]+|["”’]+$/g, '')
      .trim();
  }

  // 智能从单个长段落中提取“核心小标题”与“一句速览提要”（绝不修改/删减原段落正文！）
  function analyzeParagraph(rawPara, idx) {
    const raw = String(rawPara || '').trim();
    const plain = stripMd(raw);
    let label = '';

    // 1. 优先识别段首（允许前置“一、/1.”）直接紧跟的加粗标题
    const leadBold = raw.match(/^(?:[一二三四五六七八九十\d]+[、.．\s]+)?\*\*([^*]{2,28})\*\*/u);
    if (leadBold) {
      label = cleanLabel(leadBold[1]);
    }

    // 2. 其次识别段首冒号前的干净主标题（避免跨句错抓）
    if (!label || label.length < 2) {
      const colonHead = plain.match(/^([^。！？；\n]{2,26})[：:]/);
      if (colonHead) {
        const cand = cleanLabel(colonHead[1]);
        if (cand.length >= 2 && cand.length <= 22) label = cand;
      }
    }

    // 3. 再次尝试段内首个有效的加粗术语（严格跳过以标点开头的跨段误匹配）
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

    // 4. 若段落纯叙述无加粗无冒号，智能抓取首句核心医学概念主语（如“骨的构造”“骨骼肌构成”），告别呆板的“核心要点 1”
    if (!label || label.length < 2) {
      const firstSentClean = cleanLabel(plain.split(/[。！？；]/)[0] || plain);
      const subjMatch = firstSentClean.match(/^([^，。；：:（(]{2,14}?)(?:包括|由|是指|分为|位于|主要|具有|呈现|属于|称为|简称|是)/);
      if (subjMatch && cleanLabel(subjMatch[1]).length >= 2) {
        label = cleanLabel(subjMatch[1]);
      } else {
        const firstClause = cleanLabel(firstSentClean.split(/[，、]/)[0] || firstSentClean);
        label = firstClause.length > 15 ? firstClause.slice(0, 14) + '…' : (firstClause || `精讲要点 ${idx + 1}`);
      }
    }

    // 限制展示长度保持卡片高颜值对齐
    if (label.length > 20) label = label.slice(0, 19) + '…';

    // 提炼首句作为速览摘要（最多 54 字）
    const firstSent = plain.split(/[。！？；]/)[0] || plain;
    const summary = firstSent.length > 56 ? firstSent.slice(0, 54) + '…' : firstSent;
    const charCount = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
    return { label, summary, charCount };
  }

  // 从章节的段落、表格、步骤、经典中自动提炼 2–3 个思维导图子叶标签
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
    const tblCnt = (sec.table ? 1 : 0) + ((sec.extraTables || []).length);
    const caseCnt = (sec.caseStudy ? 1 : 0) + ((sec.caseStudies || []).length);
    const clsCnt = (sec.classics || []).length;
    if (tblCnt > 0 && leaves.length < 3) leaves.push(`📊 ${tblCnt} 张速查表`);
    if (clsCnt > 0 && leaves.length < 3) leaves.push(`📜 ${clsCnt} 条经典`);
    if (caseCnt > 0 && leaves.length < 3) leaves.push(`🩺 ${caseCnt} 宗医案`);
    if (!leaves.length && sec.lead) {
      leaves.push(stripMd(sec.lead).slice(0, 16) + '…');
    }
    return leaves.slice(0, 3);
  }

  // ===================== 一、全科交互式全景思维导图（点击分支直接翻章！） =====================
  function renderCourseMindmap(course, activeSecIdx, isWest, collapsed) {
    const sections = course.sections || [];
    if (!sections.length) return '';
    const themeCls = isWest ? 'mm-west' : 'mm-tcm';
    const totalTables = sections.reduce((acc, s) => acc + (s.table ? 1 : 0) + ((s.extraTables || []).length), 0);
    const totalCases = sections.reduce((acc, s) => acc + (s.caseStudy ? 1 : 0) + ((s.caseStudies || []).length), 0);
    const totalClassics = sections.reduce((acc, s) => acc + ((s.classics || []).length), 0);

    return `
      <section class="mm-shell ${themeCls} ${collapsed ? 'is-collapsed' : ''}">
        <div class="mm-topbar">
          <div class="mm-topbar-left">
            <span class="mm-kicker">🗺️ 本科全景知识思维导图</span>
            <span class="mm-meta">点击任意章节分支直接切换精读 · ${sections.length} 章 · ${totalTables} 张表${totalClassics ? ` · ${totalClassics} 经典` : ''}${totalCases ? ` · ${totalCases} 医案` : ''}</span>
          </div>
          <button class="mm-toggle-btn" data-toggle-mindmap="1">
            ${collapsed ? '展开导图 ▾' : '收起导图 ▴'}
          </button>
        </div>

        ${collapsed ? '' : `
          <div class="mm-canvas">
            <div class="mm-root-col">
              <div class="mm-root-node">
                <div class="mm-root-eyebrow">${isWest ? 'MODERN MEDICINE' : 'TCM CLASSICS'}</div>
                <div class="mm-root-title">${escHtml(course.title)}</div>
                <div class="mm-root-stats">
                  <span>📑 ${sections.length} 章</span>
                  <span>📊 ${totalTables} 表</span>
                  ${totalCases ? `<span>🩺 ${totalCases} 案</span>` : ''}
                </div>
              </div>
            </div>

            <div class="mm-branches-col">
              ${sections.map((sec, idx) => {
                const isAct = activeSecIdx === idx;
                const leaves = extractSectionLeaves(sec);
                return `
                  <button class="mm-branch-card ${isAct ? 'active' : ''}" data-select-section="${idx}" title="点击切换至：${escHtml(sec.heading)}">
                    <div class="mm-branch-head">
                      <span class="mm-branch-num">${String(idx + 1).padStart(2, '0')}</span>
                      <span class="mm-branch-title">${escHtml(shortHeading(sec.heading))}</span>
                      <span class="mm-branch-arrow">${isAct ? '当前阅读' : '进入 →'}</span>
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
          </div>
        `}
      </section>
    `;
  }

  // ===================== 二、章首「⚡ 10秒看懂本章」逻辑流程图 ＋ 要点总结整理卡 =====================
  function renderChapterSummaryCard(sec, sIdx, isWest) {
    const paras = sec.paragraphs || [];
    const steps = sec.steps || [];
    const bullets = sec.bullets || [];
    const tblCnt = (sec.table ? 1 : 0) + ((sec.extraTables || []).length);
    const caseCnt = (sec.caseStudy ? 1 : 0) + ((sec.caseStudies || []).length);
    const clsCnt = (sec.classics || []).length;

    // 提炼 3–5 个视觉流程节点（从段落、步骤或要点提炼，绝不丢失逻辑主干）
    const flowNodes = [];
    paras.forEach((p, pi) => {
      if (flowNodes.length < 4) {
        const info = analyzeParagraph(p, pi);
        flowNodes.push({ num: flowNodes.length + 1, title: info.label, brief: info.summary });
      }
    });
    if (flowNodes.length < 3 && steps.length) {
      steps.slice(0, 4 - flowNodes.length).forEach((st) => {
        const plain = stripMd(st);
        flowNodes.push({ num: flowNodes.length + 1, title: plain.split(/[：:，。]/)[0].slice(0, 14), brief: plain.slice(0, 46) });
      });
    }
    if (flowNodes.length < 2 && bullets.length) {
      bullets.slice(0, 4 - flowNodes.length).forEach((b) => {
        const plain = stripMd(b);
        flowNodes.push({ num: flowNodes.length + 1, title: plain.split(/[：:，。]/)[0].slice(0, 14), brief: plain.slice(0, 46) });
      });
    }

    const themeCls = isWest ? 'sum-west' : 'sum-tcm';
    return `
      <div class="sec-summary-card ${themeCls}">
        <div class="sec-sum-head">
          <div class="sec-sum-title">
            <span class="sec-sum-badge">⚡ 10 秒看懂本章骨架</span>
            <strong>第 ${sIdx + 1} 章核心逻辑图解与要点整理</strong>
          </div>
          <div class="sec-sum-pills">
            ${paras.length ? `<span class="sec-asset-pill">📝 ${paras.length} 段精讲</span>` : ''}
            ${tblCnt ? `<span class="sec-asset-pill">📊 ${tblCnt} 张速查表</span>` : ''}
            ${clsCnt ? `<span class="sec-asset-pill">📜 ${clsCnt} 经典原典</span>` : ''}
            ${caseCnt ? `<span class="sec-asset-pill">🩺 ${caseCnt} 宗实战医案</span>` : ''}
          </div>
        </div>

        ${flowNodes.length ? `
          <div class="sec-flow-grid">
            ${flowNodes.map((nd, ni) => `
              <div class="sec-flow-node">
                <div class="sec-flow-top">
                  <span class="sec-flow-idx">0${nd.num}</span>
                  <strong class="sec-flow-label">${escHtml(nd.title)}</strong>
                  ${ni < flowNodes.length - 1 ? `<span class="sec-flow-next">→</span>` : ''}
                </div>
                <div class="sec-flow-brief">${escHtml(nd.brief)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${sec.pearl ? `
          <div class="sec-sum-takeaway">
            <strong>💡 一句话金玉抓手：</strong>${fmtRich(sec.pearl)}
          </div>
        ` : ''}
      </div>
    `;
  }

  // ===================== 三、零删字正文「呼吸感卡片重构」（支持完整精读 / 导图速览无损切换） =====================
  function renderEnhancedProse(paragraphs, readMode, secKey) {
    if (!Array.isArray(paragraphs) || !paragraphs.length) return '';
    const isSkim = readMode === 'skim';

    if (isSkim) {
      return `
        <div class="prose-skim-stack">
          ${paragraphs.map((p, i) => {
            const info = analyzeParagraph(p, i);
            return `
              <details class="prose-skim-card" ${i === 0 ? 'open' : ''}>
                <summary>
                  <span class="prose-idx">${String(i + 1).padStart(2, '0')}</span>
                  <span class="prose-skim-main">
                    <strong>${escHtml(info.label)}</strong>
                    <em>${escHtml(info.summary)}</em>
                  </span>
                  <span class="prose-char-pill">展开全文 (${info.charCount}字) ▾</span>
                </summary>
                <div class="prose-skim-body">${fmtRich(p)}</div>
              </details>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="prose-cards-stack">
        ${paragraphs.map((p, i) => {
          const info = analyzeParagraph(p, i);
          return `
            <div class="prose-card">
              <div class="prose-card-tag">
                <span class="prose-idx">${String(i + 1).padStart(2, '0')}</span>
                <strong>${escHtml(info.label)}</strong>
                <span class="prose-card-len">约 ${info.charCount} 字</span>
              </div>
              <p class="prose-card-text">${fmtRich(p)}</p>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ===================== 四、全站通用精致分页条（彻底终结超长瀑布流） =====================
  function renderPaginationBar(totalItems, curPage, pageSize, keyName, showAll) {
    if (totalItems <= pageSize) return '';
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(totalPages, Math.max(1, curPage || 1));
    const startIdx = (safePage - 1) * pageSize + 1;
    const endIdx = Math.min(totalItems, safePage * pageSize);

    if (showAll) {
      return `
        <div class="page-nav-bar">
          <span class="page-nav-info">当前已全部展开 <strong>${totalItems}</strong> 条（页面较长，推荐切回分页模式轻松浏览）</span>
          <button class="btn-outline" data-pg-toggle-all="${escHtml(keyName)}">📑 切回每页 ${pageSize} 条清爽分页</button>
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
    renderCourseMindmap,
    renderChapterSummaryCard,
    renderEnhancedProse,
    renderPaginationBar,
    shortHeading
  };
})();
