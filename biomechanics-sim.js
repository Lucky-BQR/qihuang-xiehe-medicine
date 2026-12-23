// 岐黄 · 协和 医学全科图文典藏 — 🎬 暗黑 3D 立体肌肉人体实时动力学动画 × Netter 局部解剖同步透彩实验室（v3.40）
// 左侧：暗黑科技展台 3D 雕塑质感解剖人体（真实肌肉体段渐变 + 活体膨胀/拉长肌束 + 动态流动发力光纹 + 60fps 真实动作动画）
// 右侧：对应部位高清 Netter 真实肌纤维银灰雕塑（随左图动作实时充血透彩变红/琥珀/蓝）
(function () {
  const NW = 1000;
  const NH = 562.5;

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(v, mn, mx) {
    return Math.max(mn, Math.min(mx, v));
  }

  function deg2rad(d) {
    return (d * Math.PI) / 180;
  }

  // ===================== 3D 立体解剖人体体段与活体肌肉绘制原语（绝非火柴棍！） =====================
  // 1. 绘制真实解剖立体肢体段（带饱满肌肉弧度轮廓 + 金属银灰 3D 体积渐变 + 内部隐约骨骼高光）
  function drawLimbSegment(x1, y1, x2, y2, w1, w2, bulge = 1.15) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const wm = ((w1 + w2) * 0.5) * bulge;

    const p1x = x1 + nx * w1, p1y = y1 + ny * w1;
    const p2x = x2 + nx * w2, p2y = y2 + ny * w2;
    const p3x = x2 - nx * w2, p3y = y2 - ny * w2;
    const p4x = x1 - nx * w1, p4y = y1 - ny * w1;
    const c1x = mx + nx * wm, c1y = my + ny * wm;
    const c2x = mx - nx * wm, c2y = my - ny * wm;

    return `
      <g class="anim-limb-seg">
        <!-- 饱满 3D 雕塑肌肉外轮廓 -->
        <path d="M${p1x.toFixed(1)},${p1y.toFixed(1)} Q${c1x.toFixed(1)},${c1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}
                 A${w2.toFixed(1)},${w2.toFixed(1)} 0 0 1 ${p3x.toFixed(1)},${p3y.toFixed(1)}
                 Q${c2x.toFixed(1)},${c2y.toFixed(1)} ${p4x.toFixed(1)},${p4y.toFixed(1)}
                 A${w1.toFixed(1)},${w1.toFixed(1)} 0 0 1 ${p1x.toFixed(1)},${p1y.toFixed(1)} Z"
              fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.2"/>
        <!-- 内部半透明骨骼透视轴线 -->
        <line x1="${(x1 + ux * 5).toFixed(1)}" y1="${(y1 + uy * 5).toFixed(1)}" x2="${(x2 - ux * 5).toFixed(1)}" y2="${(y2 - uy * 5).toFixed(1)}"
              stroke="rgba(226,232,240,0.34)" stroke-width="${Math.max(3, (w1 + w2) * 0.24).toFixed(1)}" stroke-linecap="round"/>
      </g>
    `;
  }

  // 2. 绘制活体动力学肌肉束（带白色起止肌腱、真实膨胀/拉长形变、肌纤维条纹与流动发力光流！）
  // role: 'prime' (红充血收缩鼓起) | 'stab' (琥珀稳定) | 'stretch' (蓝拉长虚线)
  function drawLivingMuscle(x1, y1, x2, y2, opts = {}) {
    const { role = 'prime', intensity = 0.8, bulgeSide = 1, bellyW = 14, label = '' } = opts;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy * bulgeSide;
    const ny = ux * bulgeSide;
    const inten = clamp(intensity, 0.15, 1);

    // 主动肌发力越强，肌腹越饱满鼓起；拉伸肌则更修长紧绷
    const dynW = role === 'prime'
      ? bellyW * (0.8 + inten * 0.55)
      : (role === 'stretch' ? bellyW * (0.95 - inten * 0.25) : bellyW * (0.85 + inten * 0.25));

    // 起止白色肌腱占两端各 16%
    const t1x = x1 + dx * 0.14, t1y = y1 + dy * 0.14;
    const t2x = x2 - dx * 0.14, t2y = y2 - dy * 0.14;
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const outerCx = mx + nx * dynW * 1.45;
    const outerCy = my + ny * dynW * 1.45;
    const innerCx = mx - nx * dynW * 0.55;
    const innerCy = my - ny * dynW * 0.55;
    const midCx = mx + nx * dynW * 0.45;
    const midCy = my + ny * dynW * 0.45;

    const gradId = role === 'prime' ? 'mPrimeGrad' : (role === 'stab' ? 'mStabGrad' : 'mStretchGrad');
    const glowCol = role === 'prime' ? '#ff3b5c' : (role === 'stab' ? '#fbbf24' : '#38bdf8');
    const flowCls = role === 'stretch' ? 'anim-flow-stretch' : 'anim-flow-contract';

    return `
      <g class="living-muscle role-${role}">
        <!-- 柔光充血外晕 -->
        <path d="M${t1x.toFixed(1)},${t1y.toFixed(1)} Q${outerCx.toFixed(1)},${outerCy.toFixed(1)} ${t2x.toFixed(1)},${t2y.toFixed(1)} Q${innerCx.toFixed(1)},${innerCy.toFixed(1)} ${t1x.toFixed(1)},${t1y.toFixed(1)} Z"
              fill="${glowCol}" opacity="${(0.16 + inten * 0.34).toFixed(2)}" filter="url(#animGlow)"/>
        <!-- 白色起止肌腱膜 -->
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${t1x.toFixed(1)}" y2="${t1y.toFixed(1)}" stroke="#e2e8f0" stroke-width="3.6" stroke-linecap="round" opacity="0.9"/>
        <line x1="${x2.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${t2x.toFixed(1)}" y2="${t2y.toFixed(1)}" stroke="#e2e8f0" stroke-width="3.6" stroke-linecap="round" opacity="0.9"/>
        <!-- 立体肌肉肌腹主体 -->
        <path d="M${t1x.toFixed(1)},${t1y.toFixed(1)} Q${outerCx.toFixed(1)},${outerCy.toFixed(1)} ${t2x.toFixed(1)},${t2y.toFixed(1)} Q${innerCx.toFixed(1)},${innerCy.toFixed(1)} ${t1x.toFixed(1)},${t1y.toFixed(1)} Z"
              fill="url(#${gradId})" stroke="${glowCol}" stroke-width="1.2" opacity="${(0.58 + inten * 0.42).toFixed(2)}"/>
        <!-- 肌纤维动态发力流光条纹 -->
        <path d="M${t1x.toFixed(1)},${t1y.toFixed(1)} Q${midCx.toFixed(1)},${midCy.toFixed(1)} ${t2x.toFixed(1)},${t2y.toFixed(1)}"
              fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="1.8" stroke-dasharray="6 7" class="${flowCls}"/>
        <path d="M${t1x.toFixed(1)},${t1y.toFixed(1)} Q${(mx + nx * dynW * 0.92).toFixed(1)},${(my + ny * dynW * 0.92).toFixed(1)} ${t2x.toFixed(1)},${t2y.toFixed(1)}"
              fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.1" stroke-dasharray="4 6" class="${flowCls}"/>
        ${label ? `
          <text x="${(midCx + nx * (dynW + 14)).toFixed(1)}" y="${(midCy + ny * (dynW + 14)).toFixed(1)}" text-anchor="${Math.abs(nx) > 0.35 ? (nx > 0 ? 'start' : 'end') : 'middle'}" fill="#ffffff" font-size="10.2" font-weight="800" style="text-shadow:0 1px 4px #000;">${escHtml(label)}</text>
        ` : ''}
      </g>
    `;
  }

  // 3. 绘制真实解剖质感头颅侧影或正影（非简陋圆圈！）
  function drawSculptHead(cx, cy, r = 20, sideView = true, rotDeg = 0) {
    if (!sideView) {
      return `
        <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rotDeg.toFixed(1)})">
          <path d="M0,${-r} C${r * 0.85},${-r} ${r * 0.92},${-r * 0.15} ${r * 0.78},${r * 0.45} C${r * 0.62},${r * 0.95} ${r * 0.25},${r * 1.15} 0,${r * 1.15} C${-r * 0.25},${r * 1.15} ${-r * 0.62},${r * 0.95} ${-r * 0.78},${r * 0.45} C${-r * 0.92},${-r * 0.15} ${-r * 0.85},${-r} 0,${-r} Z"
                fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.2"/>
          <path d="M${-r * 0.45},${-r * 0.1} Q0,${r * 0.05} ${r * 0.45},${-r * 0.1}" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
        </g>
      `;
    }
    return `
      <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rotDeg.toFixed(1)})">
        <!-- 真实人体侧面颅颌轮廓（额头/鼻梁/下颌/后枕） -->
        <path d="M${-r * 0.15},${-r * 1.05}
                 C${r * 0.72},${-r * 1.05} ${r * 0.95},${-r * 0.45} ${r * 0.88},${-r * 0.12}
                 L${r * 1.12},${r * 0.16} L${r * 0.9},${r * 0.34}
                 L${r * 0.84},${r * 0.82} C${r * 0.65},${r * 1.06} ${r * 0.15},${r * 1.04} ${-r * 0.12},${r * 0.82}
                 C${-r * 0.82},${r * 0.72} ${-r * 1.08},${r * 0.15} ${-r * 0.96},${-r * 0.45}
                 C${-r * 0.85},${-r * 0.88} ${-r * 0.55},${-r * 1.05} ${-r * 0.15},${-r * 1.05} Z"
              fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.2"/>
        <!-- 耳屏骨性定位锚点 -->
        <circle cx="${(-r * 0.15).toFixed(1)}" cy="${(r * 0.12).toFixed(1)}" r="3.4" fill="#2dd4bf" stroke="#0f172a" stroke-width="1.2"/>
      </g>
    `;
  }

  // 4. 绘制高级联合舞台：左 56% 暗黑 3D 肌肉实时动作动画 × 右 44% 对应 Netter 高清局剖同步充血透彩对照！
  function renderSplitAnimAndNetterStage(cfg) {
    const { animBodySvg, hudTitle, hudSub, hudWarn, netterImg, netterCrop = [0, 0, 50, 100], netterSpots = [], dragAxis = 'x' } = cfg;

    const [cx, cy, cw, ch] = netterCrop;
    const vx = (cx / 100) * NW;
    const vy = (cy / 100) * NH;
    const vw = (cw / 100) * NW;
    const vh = (ch / 100) * NH;
    const ROLE_COL = { prime: '#ff3b5c', stab: '#fbbf24', stretch: '#38bdf8' };

    const netterMasks = netterSpots.map((sp, i) => {
      const mx = (sp.px / 100) * NW;
      const my = (sp.py / 100) * NH;
      const inten = clamp(sp.intensity ?? 0.8, 0.15, 1);
      const rx = (sp.rx || 34) * (0.85 + inten * 0.4);
      const ry = (sp.ry || 44) * (0.85 + inten * 0.4);
      return `
        <mask id="nsm_${i}">
          <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#000"/>
          <g filter="url(#netterBlur)" transform="translate(${mx.toFixed(1)},${my.toFixed(1)}) rotate(${sp.rot || 0})">
            <ellipse cx="0" cy="0" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#fff"/>
          </g>
        </mask>
      `;
    }).join('');

    const netterColors = netterSpots.map((sp, i) => {
      const col = ROLE_COL[sp.role] || '#ff3b5c';
      const inten = clamp(sp.intensity ?? 0.8, 0.15, 1);
      const mx = (sp.px / 100) * NW;
      const my = (sp.py / 100) * NH;
      return `
        <g mask="url(#nsm_${i})" opacity="${(0.45 + inten * 0.55).toFixed(2)}">
          <image href="${netterImg}" x="0" y="0" width="${NW}" height="${NH}" preserveAspectRatio="xMidYMid meet"/>
          <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="${col}" opacity="${(0.35 + inten * 0.35).toFixed(2)}" style="mix-blend-mode:color;"/>
        </g>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(vw * 0.025).toFixed(1)}" fill="${col}" stroke="#fff" stroke-width="${(vw * 0.008).toFixed(1)}"/>
      `;
    }).join('');

    return `
      <div class="sim-split-stage">
        <!-- 左侧主画布：暗黑 3D 立体肌肉人体 60fps 真实动作动力学动画 -->
        <div class="sim-anim-box">
          <svg class="sim-svg sim-anim-svg" viewBox="0 0 460 360" data-sim-drag="${dragAxis}" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="stageBgGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0f1722"/>
                <stop offset="100%" stop-color="#182332"/>
              </linearGradient>
              <linearGradient id="sculptBodyGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#94a3b8"/>
                <stop offset="45%" stop-color="#64748b"/>
                <stop offset="100%" stop-color="#334155"/>
              </linearGradient>
              <linearGradient id="mPrimeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ff6b7a"/>
                <stop offset="52%" stop-color="#ef4444"/>
                <stop offset="100%" stop-color="#991b1b"/>
              </linearGradient>
              <linearGradient id="mStabGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fde047"/>
                <stop offset="55%" stop-color="#f59e0b"/>
                <stop offset="100%" stop-color="#92400e"/>
              </linearGradient>
              <linearGradient id="mStretchGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#7dd3fc"/>
                <stop offset="55%" stop-color="#0ea5e9"/>
                <stop offset="100%" stop-color="#0369a1"/>
              </linearGradient>
              <filter id="animGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="5.5"/>
              </filter>
              <pattern id="techGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
              </pattern>
            </defs>
            <!-- 深炭科技暗房舞台 + 细腻实验室网格 + 底部反光地平线 -->
            <rect x="0" y="0" width="460" height="360" rx="14" fill="url(#stageBgGrad)"/>
            <rect x="0" y="0" width="460" height="360" rx="14" fill="url(#techGrid)"/>
            <ellipse cx="230" cy="326" rx="148" ry="12" fill="rgba(56,189,248,0.12)"/>
            <line x1="36" y1="326" x2="424" y2="326" stroke="rgba(148,163,184,0.28)" stroke-width="1.2"/>

            ${animBodySvg}

            <!-- 顶部透明深色数据 HUD -->
            <rect x="14" y="12" width="248" height="${hudWarn ? 64 : 46}" rx="10" fill="rgba(15,23,34,0.82)" stroke="rgba(148,163,184,0.28)"/>
            <text x="24" y="31" fill="#f8fafc" font-size="14.5" font-weight="900">${escHtml(hudTitle)}</text>
            <text x="24" y="48" fill="#94a3b8" font-size="11" font-weight="700">${escHtml(hudSub)}</text>
            ${hudWarn ? `<text x="24" y="66" fill="#fbbf24" font-size="10.8" font-weight="800">${escHtml(hudWarn)}</text>` : ''}
            <rect x="338" y="12" width="108" height="22" rx="11" fill="rgba(15,118,110,0.28)" stroke="#2dd4bf" stroke-width="1"/>
            <text x="392" y="26.5" text-anchor="middle" fill="#5eead4" font-size="10.2" font-weight="800">🎬 实时联动动画</text>
          </svg>
        </div>

        <!-- 右侧同步解剖窗：高清 Netter 真实肌纤维随左侧动作实时局部透彩充血！ -->
        <div class="sim-netter-mini">
          <div class="snm-head">🔬 真实解剖同步充血</div>
          <svg class="snm-svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="netterGray">
                <feColorMatrix type="saturate" values="0"/>
                <feComponentTransfer>
                  <feFuncR type="linear" slope="1.2" intercept="-0.12"/>
                  <feFuncG type="linear" slope="1.2" intercept="-0.12"/>
                  <feFuncB type="linear" slope="1.22" intercept="-0.1"/>
                </feComponentTransfer>
              </filter>
              <filter id="netterBlur" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="${(vw * 0.045).toFixed(1)}"/>
              </filter>
              ${netterMasks}
            </defs>
            <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#161d26"/>
            <image href="${netterImg}" x="0" y="0" width="${NW}" height="${NH}" preserveAspectRatio="xMidYMid meet" filter="url(#netterGray)"/>
            ${netterColors}
          </svg>
          <div class="snm-foot">红=主动充血 · 蓝=拉长</div>
        </div>
      </div>
    `;
  }

  // ===================== 一、206 块全身骨骼 × 639 块全身骨骼肌权威解剖构成总览 =====================
  const SKELETON_206 = {
    totalBones: 206,
    totalMuscles: 639,
    groups: [
      {
        part: '中轴骨（80 块）',
        color: '#0284c7',
        items: [
          { name: '颅骨（29 块）', detail: '脑颅 8 块（额/顶2/颞2/枕/蝶/筛）＋ 面颅 15 块（上颌2/颧2/鼻2/下颌1等）＋ 听小骨 6 块 ＋ 舌骨 1 块' },
          { name: '脊柱骨（26 块）', detail: '颈椎 7（C1–C7）＋ 胸椎 12（T1–T12）＋ 腰椎 5（L1–L5）＋ 骶骨 1（5块融合）＋ 尾骨 1（3–5块融合）' },
          { name: '胸廓骨（25 块）', detail: '胸骨 1 块（柄/体/剑突）＋ 肋骨 24 块（1–7 真肋、8–10 假肋、11–12 浮肋）' }
        ]
      },
      {
        part: '附肢骨（126 块）',
        color: '#0f766e',
        items: [
          { name: '上肢骨（64 块）', detail: '肩带 4 块（锁骨 2 + 肩胛骨 2）＋ 自由上肢 60 块（肱骨2、尺骨2、桡骨2、腕骨16、掌骨10、指骨28）' },
          { name: '下肢骨（62 块）', detail: '骨盆带 2 块（左右髋骨，由髂/坐/耻骨融合）＋ 自由下肢 60 块（股骨2、髌骨2、胫骨2、腓骨2、跗骨14、跖骨10、趾骨28）' }
        ]
      }
    ],
    muscleBreakdown: [
      { area: '头面与颈部肌群', total: '约 110+ 块', note: '含表情肌、咀嚼肌、舌骨上下肌、斜角肌、胸锁乳突肌与枕下肌群（本站精选 9 组临床核心肌）' },
      { area: '躯干、背脊与核心肌群', total: '约 200+ 块', note: '含胸背大肌、肩袖、竖脊肌、多裂肌、肋间肌、膈肌、腹壁四层与盆底肌（本站精选 21 组核心肌）' },
      { area: '上肢与手部精细肌群', total: '约 120+ 块', note: '含三角肌、肱二/三头肌、前臂屈伸旋前旋后肌及手掌鱼际骨间肌（本站精选 9 组核心肌）' },
      { area: '下肢、髋臀与足底肌群', total: '约 200+ 块', note: '含髂腰肌、臀大中小与深层六外旋肌、股四头/腘绳/内收肌、小腿与足底四层内在肌（本站精选 21 组核心肌）' }
    ]
  };

  // ===================== 二、8 大全身经典动作实时动力学 3D 肌肉动画 =====================
  const SCENES = [
    {
      id: 'shoulder_abd',
      icon: '🙋',
      name: '抬臂上举（肩肱 2:1 节律动画）',
      short: '抬臂上举',
      min: 0,
      max: 180,
      defaultVal: 115,
      unit: '°',
      dragHint: '观察右侧手臂 0°→180° 实时抬起、肩胛骨同步旋转，拖动滑块或点“暂停”定格看每块肌肉充血状态！',
      compute(val) {
        const a = clamp(val, 0, 180);
        const scapRot = a <= 30 ? a * 0.1 : Math.min(60, 3 + (a - 30) * 0.38);
        const ghAngle = a - scapRot;
        const inPainArc = a >= 60 && a <= 120;
        const supraLoad = Math.round(a <= 45 ? 95 : Math.max(45, 95 - (a - 45) * 0.35));
        const deltLoad = Math.round(clamp(a * 1.05, 15, 100));
        const serrLoad = Math.round(a < 30 ? 20 : clamp(20 + (a - 30) * 0.65, 20, 100));
        const stretchLoad = Math.round(clamp((a / 180) * 100, 5, 100));

        const sx = 248, sy = 148;
        const rad = deg2rad(90 - a);
        const ex = sx + Math.cos(rad) * 74;
        const ey = sy + Math.sin(rad) * 74;
        const wx = ex + Math.cos(rad - 0.12) * 66;
        const wy = ey + Math.sin(rad - 0.12) * 66;

        const animBodySvg = `
          <!-- 角度刻度弧与 60°–120° 肩峰撞击敏感弧扇形 -->
          <path d="M ${sx} ${sy + 76} A 76 76 0 0 0 ${sx} ${sy - 76}" fill="none" stroke="rgba(148,163,184,0.3)" stroke-dasharray="4 4"/>
          <path d="M ${sx} ${sy} L ${sx + 66} ${sy + 38} A 76 76 0 0 0 ${sx + 66} ${sy - 38} Z" fill="${inPainArc ? 'rgba(245,158,11,0.28)' : 'rgba(245,158,11,0.08)'}"/>

          <!-- 立体雕塑正面躯干与左臂 -->
          ${drawSculptHead(190, 90, 21, false)}
          ${drawLimbSegment(190, 114, 190, 144, 12, 16, 1.05)}
          <!-- 倒梯形肌肉胸廓与腹腰 -->
          <path d="M138,144 Q190,132 246,144 L234,250 Q190,264 146,250 Z" fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.3"/>
          <path d="M148,250 L232,250 L226,312 L154,312 Z" fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.2"/>
          ${drawLimbSegment(140, 150, 128, 224, 13, 10, 1.15)}
          ${drawLimbSegment(128, 224, 120, 286, 9, 6, 1.1)}

          <!-- 透视动态旋转肩胛骨（展示真实 2:1 上回旋！） -->
          <g transform="rotate(${-scapRot.toFixed(1)}, 218, 164)">
            <path d="M206,148 L244,152 L214,206 Z" fill="rgba(226,232,240,0.24)" stroke="#94a3b8" stroke-width="1.4"/>
          </g>

          <!-- 动态右臂立体肌骨段 -->
          ${drawLimbSegment(sx, sy, ex, ey, 14, 10, 1.16)}
          ${drawLimbSegment(ex, ey, wx, wy, 9.5, 6.5, 1.1)}

          <!-- 🔵 被拉长拮抗肌：背阔肌 & 胸大肌 -->
          ${drawLivingMuscle(204, 232, sx + (ex - sx) * 0.36, sy + (ey - sy) * 0.36, { role: 'stretch', intensity: stretchLoad / 100, bulgeSide: -1, bellyW: 11, label: '背阔肌' })}
          ${drawLivingMuscle(192, 162, sx + (ex - sx) * 0.32, sy + (ey - sy) * 0.32, { role: 'stretch', intensity: stretchLoad / 100, bulgeSide: 1, bellyW: 10 })}

          <!-- 🟡 协同稳定肌：上斜方肌 & 前锯肌力偶 -->
          ${drawLivingMuscle(196, 120, 238, 144, { role: 'stab', intensity: serrLoad / 100, bulgeSide: -1, bellyW: 8 })}
          ${drawLivingMuscle(218, 200, 238, 174, { role: 'stab', intensity: serrLoad / 100, bulgeSide: 1, bellyW: 8, label: '前锯肌' })}

          <!-- 🔴 主动收缩充血肌：冈上肌 + 三角肌中束 -->
          ${drawLivingMuscle(214, 144, sx + (ex - sx) * 0.24, sy + (ey - sy) * 0.24, { role: 'prime', intensity: supraLoad / 100, bulgeSide: -1, bellyW: 8 })}
          ${drawLivingMuscle(sx - 2, sy - 6, sx + (ex - sx) * 0.56, sy + (ey - sy) * 0.56, { role: 'prime', intensity: deltLoad / 100, bulgeSide: -1, bellyW: 13, label: '三角肌' })}

          <!-- 关节锚点与拖拽手柄 -->
          <circle cx="${sx}" cy="${sy}" r="5.5" fill="#2dd4bf" stroke="#fff" stroke-width="1.8"/>
          <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="4.5" fill="#2dd4bf" stroke="#fff" stroke-width="1.5"/>
          <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="9" fill="#0ea5e9" stroke="#fff" stroke-width="2.2"/>
          <text x="${wx.toFixed(1)}" y="${(wy + 3.2).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: `抬臂外展：${a}°`,
          hudSub: `盂肱关节 ${Math.round(ghAngle)}° ＋ 肩胛骨上旋 ${Math.round(scapRot)}°`,
          hudWarn: inPainArc ? '⚠ 处于 60°–120° 肩峰撞击敏感弧！' : '',
          netterImg: './assets/images/rehab-muscles-shoulder-back.jpg',
          netterCrop: [50, 16, 46, 72],
          netterSpots: [
            { px: 83.2, py: 38.5, rx: 38, ry: 22, rot: -10, role: 'prime', intensity: supraLoad / 100 },
            { px: 68.5, py: 30.0, rx: 36, ry: 24, rot: -18, role: 'stab', intensity: serrLoad / 100 },
            { px: 64.5, py: 70.0, rx: 46, ry: 56, rot: -18, role: 'stretch', intensity: stretchLoad / 100 }
          ],
          dragAxis: 'y'
        });

        const phase = a < 20
          ? '启动期（0°–20°）：冈上肌率先启动外展，并将肱骨头向内下拉稳定在肩盂中心'
          : (a <= 90
            ? '中段主力期（20°–90°）：三角肌中束爆发主力，肩袖下压防撞击，肩胛开始上回旋'
            : (a <= 140
              ? '高举疼痛弧过渡（90°–140°）：前锯肌 ＋ 上/下斜方肌形成黄金力偶驱动肩胛骨大幅上旋'
              : '完全过顶终末期（140°–180°）：需胸椎微伸展配合，背阔肌与胸大肌被拉至最长！'));

        return {
          svg,
          phase,
          metrics: [
            { label: '当前抬臂角度', value: `${a}°`, tone: inPainArc ? 'warn' : 'ok' },
            { label: '肩胛骨上回旋', value: `${Math.round(scapRot)}°`, tone: 'info' },
            { label: '三角肌发力比', value: `${deltLoad}%`, tone: 'hot' },
            { label: '背阔/胸肌拉伸度', value: `${stretchLoad}%`, tone: 'cool' }
          ],
          prime: [
            { id: 'supraspinatus', name: '冈上肌（0–30°启动核心）' },
            { id: 'deltoid', name: '三角肌中束（主力外展）' },
            { id: 'serratus-anterior', name: '前锯肌（驱动肩胛上旋）' }
          ],
          stabilizers: [
            { id: 'infraspinatus', name: '冈下肌/小圆肌（下压防撞击）' },
            { id: 'mid-lower-trapezius', name: '中下斜方肌（锚定沉肩）' },
            { id: 'upper-trapezius', name: '上斜方肌（协同上旋）' }
          ],
          stretched: [
            { id: 'latissimus-dorsi', name: '背阔肌（高举被大幅拉长）' },
            { id: 'pectoralis-major', name: '胸大肌（外展拉长）' },
            { id: 'pectoralis-minor', name: '胸小肌（短缩会卡死肩胛！）' }
          ],
          biomechTip: '凹凸定律黄金法则：抬臂时肱骨头在肩盂上**向上滚动**，同时必须由肩袖肌群将其**向下滑动**！若胸小肌过紧或前锯肌无力导致肩胛骨不跟着上旋，抬到 60°–120° 必然夹痛冈上肌腱！'
        };
      }
    },

    {
      id: 'neck_phone',
      icon: '📱',
      name: '低头刷手机（颈椎 5→27kg 动画）',
      short: '低头颈椎',
      min: 0,
      max: 60,
      defaultVal: 45,
      unit: '°',
      dragHint: '观察头颅实时前倾低下，颈后肌群如何充血过载死拉、重力铅垂线偏移暴增至 27.2 kg！',
      compute(val) {
        const a = clamp(val, 0, 60);
        const loadKg = (5 + a * 0.37).toFixed(1);
        const danger = a >= 30;
        const strainPct = Math.round((a / 60) * 100);
        const inten = clamp(0.2 + (a / 60) * 0.8, 0.2, 1);

        const rad = deg2rad(a);
        const c7x = 200, c7y = 200;
        const hx = c7x + Math.sin(rad) * 58;
        const hy = c7y - Math.cos(rad) * 58;
        const headCx = hx + Math.sin(rad + 0.14) * 32;
        const headCy = hy - Math.cos(rad + 0.14) * 32;

        const animBodySvg = `
          <!-- 理想耳肩重力铅垂线（青色激光线） -->
          <line x1="${c7x}" y1="54" x2="${c7x}" y2="322" stroke="#2dd4bf" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.78"/>
          <text x="${c7x + 6}" y="68" fill="#2dd4bf" font-size="10.2" font-weight="800">理想铅垂线</text>

          <!-- 实际头颅重心偏移铅垂线 -->
          <line x1="${headCx.toFixed(1)}" y1="${headCy.toFixed(1)}" x2="${headCx.toFixed(1)}" y2="305" stroke="${danger ? '#ff3b5c' : '#fbbf24'}" stroke-width="1.5" stroke-dasharray="3 3"/>
          ${a > 5 ? `
            <line x1="${c7x}" y1="296" x2="${headCx.toFixed(1)}" y2="296" stroke="#ff3b5c" stroke-width="2.5"/>
            <text x="${(headCx + 6).toFixed(1)}" y="300" fill="#fca5a5" font-size="10.5" font-weight="800">偏移 +${Math.round(a * 0.18)} cm</text>
          ` : ''}

          <!-- 侧面饱满立体雕塑胸背躯干 -->
          <path d="M156,204 C188,192 238,204 252,254 L244,324 L152,324 Z" fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.3"/>
          <!-- 动态前倾颈部段 + 实时前倾头颅 -->
          ${drawLimbSegment(c7x, c7y, hx, hy, 18, 15, 1.04)}
          ${drawSculptHead(headCx, headCy, 27, true, a)}

          <!-- 🔴 颈后过劳死拉肌群：上斜方肌/肩胛提肌/枕下肌群 -->
          ${drawLivingMuscle(166, 268, hx - 14, hy - 2, { role: 'prime', intensity: inten, bulgeSide: -1, bellyW: 13, label: '颈后过载' })}
          ${drawLivingMuscle(182, 206, headCx - 16, headCy + 14, { role: 'prime', intensity: inten, bulgeSide: -1, bellyW: 9 })}

          <!-- 🔵 前侧短缩紧绷肌：胸锁乳突肌 -->
          ${drawLivingMuscle(222, 214, hx + 6, hy + 4, { role: 'stretch', intensity: inten, bulgeSide: 1, bellyW: 9, label: 'SCM短缩' })}

          <!-- 手机与低头视线 -->
          <rect x="336" y="232" width="12" height="36" rx="3" transform="rotate(-24 342 250)" fill="#38bdf8" stroke="#fff" stroke-width="1.2"/>
          <line x1="${(headCx + 22).toFixed(1)}" y1="${(headCy + 4).toFixed(1)}" x2="334" y2="244" stroke="rgba(148,163,184,0.45)" stroke-dasharray="4 4"/>
          <circle cx="${c7x}" cy="${c7y}" r="6" fill="${danger ? '#ff3b5c' : '#2dd4bf'}" stroke="#fff" stroke-width="1.8"/>
          <text x="${c7x - 14}" y="${c7y + 4}" text-anchor="end" fill="#cbd5e1" font-size="10" font-weight="700">C7 受力点</text>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: `低头角度：${a}° · 负重 ${loadKg} kg`,
          hudSub: a < 15 ? '✅ 理想耳肩力线，颈肌能耗最低' : `颈后肌离心过劳度 ${strainPct}%`,
          hudWarn: danger ? '🚨 相当于脖子挂 4–5 颗保龄球，易生富贵包！' : '',
          netterImg: './assets/images/rehab-muscles-head-neck.jpg',
          netterCrop: [52, 16, 44, 72],
          netterSpots: [
            { px: 75.5, py: 36.0, rx: 34, ry: 22, rot: -16, role: 'prime', intensity: inten },
            { px: 78.6, py: 51.5, rx: 24, ry: 52, rot: -12, role: 'prime', intensity: inten },
            { px: 64.5, py: 61.0, rx: 40, ry: 36, rot: -24, role: 'prime', intensity: inten }
          ],
          dragAxis: 'x'
        });

        return {
          svg,
          phase: a < 15 ? '中立黄金力线：耳屏与肩峰垂直对齐，头颅重量经骨性椎体自然下传，颈肌几乎省力。' : (a < 40 ? '前引代偿期：重力力臂迅速拉长，枕下肌与上斜方肌被迫持续离心死拉防头下坠，易生紧张性头痛。' : '极度过载预警：C7–T1 交界处承受 >22 kg 惊人剪切力，机体被迫增生脂肪纤维垫形成“富贵包”！'),
          metrics: [
            { label: '颈椎实时负重', value: `${loadKg} kg`, tone: danger ? 'hot' : 'ok' },
            { label: '低头前倾角', value: `${a}°`, tone: danger ? 'warn' : 'info' },
            { label: '颈后肌过劳度', value: `${strainPct}%`, tone: 'hot' },
            { label: '深颈屈肌状态', value: a > 20 ? '失活休眠' : '良好托举', tone: a > 20 ? 'warn' : 'ok' }
          ],
          prime: [
            { id: 'upper-trapezius', name: '上斜方肌（持续离心死拉过劳！）' },
            { id: 'levator-scapulae', name: '肩胛提肌（颈肩转角酸痛）' },
            { id: 'suboccipitals', name: '枕下肌群（代偿仰头看屏）' }
          ],
          stabilizers: [
            { id: 'deep-neck-flexors', name: '深层颈屈肌（亟需收下巴唤醒）' },
            { id: 'mid-lower-trapezius', name: '中下斜方肌（需对抗圆肩）' }
          ],
          stretched: [
            { id: 'scm', name: '胸锁乳突肌（前侧短缩紧张）' },
            { id: 'pectoralis-minor', name: '胸小肌（含胸短缩拉歪肩胛）' },
            { id: 'splenius', name: '头夹肌与颈夹肌（拉长僵硬）' }
          ],
          biomechTip: '把手机举高 15 cm、电脑屏幕垫高与眼平齐，单这一个习惯就能把颈椎负荷从 27 kg 瞬间砍回 5–8 kg！配合「靠墙收下巴 + 球压胸小肌」治本。'
        };
      }
    },

    {
      id: 'squat_chain',
      icon: '🦵',
      name: '深蹲下肢动力链（实时下蹲动画）',
      short: '深蹲力链',
      min: 0,
      max: 110,
      defaultVal: 75,
      unit: '°',
      dragHint: '观察 3D 肌肉人体实时屈膝下蹲与站起，股四头肌与臀大肌随下蹲深度同步充血膨胀发力！',
      compute(val) {
        const depth = clamp(val, 0, 110);
        const t = depth / 110;
        const ax = 228, ay = 310;
        const shinAng = deg2rad(88 - t * 25);
        const kx = ax + Math.cos(shinAng) * 86;
        const ky = ay - Math.sin(shinAng) * 86;
        const thighAng = deg2rad(92 + t * 92);
        const hx = kx + Math.cos(thighAng) * 90;
        const hy = ky - Math.sin(thighAng) * 90;
        const trunkAng = deg2rad(88 - t * 34);
        const sx = hx + Math.cos(trunkAng) * 92;
        const sy = hy - Math.sin(trunkAng) * 92;
        const quadLoad = Math.round(15 + t * 85);
        const gluteLoad = Math.round(10 + Math.pow(t, 1.15) * 90);
        const ankleDorsi = Math.round(t * 26);

        const animBodySvg = `
          <!-- 足中重力铅垂线（标签放于中上部留白，绝不与左上 HUD 重叠） -->
          <line x1="${ax + 14}" y1="42" x2="${ax + 14}" y2="326" stroke="#2dd4bf" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.78"/>
          <text x="${ax + 22}" y="102" fill="#2dd4bf" font-size="10.2" font-weight="800">足中重力铅垂线</text>

          <!-- 脚掌 -->
          <path d="M${ax - 16},324 L${ax + 48},324 C${ax + 46},312 ${ax + 22},308 ${ax + 4},306 L${ax - 12},308 Z" fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.2"/>

          <!-- 立体 3D 雕塑人体实时下蹲体段：小腿 → 大腿 → 躯干 → 头颅 → 前伸平衡手臂 -->
          ${drawLimbSegment(ax, ay, kx, ky, 10, 14, 1.18)}
          ${drawLimbSegment(kx, ky, hx, hy, 15, 22, 1.2)}
          ${drawLimbSegment(hx, hy, sx, sy, 20, 22, 1.12)}
          ${drawSculptHead(sx + Math.cos(trunkAng) * 26, sy - Math.sin(trunkAng) * 26, 18, true, t * 24)}
          ${drawLimbSegment(sx, sy, sx + 66, sy + 8, 10, 7, 1.1)}

          <!-- 🔵 离心拉伸肌：小腿比目鱼肌/跟腱 + 腘绳肌 -->
          ${drawLivingMuscle(kx - 8, ky + 6, ax - 8, ay, { role: 'stretch', intensity: t, bulgeSide: -1, bellyW: 9, label: '比目鱼肌' })}
          <!-- 🟡 核心稳定圆柱：腹横肌与竖脊肌锁定中立脊柱 -->
          ${drawLivingMuscle(hx, hy, sx, sy, { role: 'stab', intensity: 0.4 + t * 0.6, bulgeSide: 1, bellyW: 11, label: '核心稳定' })}
          <!-- 🔴 主动充血发力肌：股四头肌前侧 + 臀大肌后侧伸髋引擎 -->
          ${drawLivingMuscle(hx + 6, hy - 4, kx + 4, ky - 4, { role: 'prime', intensity: quadLoad / 100, bulgeSide: -1, bellyW: 15, label: '股四头肌' })}
          ${drawLivingMuscle(hx - 14, hy - 14, (hx + kx) * 0.5 - 6, (hy + ky) * 0.5 + 8, { role: 'prime', intensity: gluteLoad / 100, bulgeSide: 1, bellyW: 16, label: '臀大肌' })}

          <!-- 关节枢纽 & 髋部拖拽点 -->
          <circle cx="${ax}" cy="${ay}" r="4.5" fill="#2dd4bf" stroke="#fff" stroke-width="1.4"/>
          <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="5" fill="#2dd4bf" stroke="#fff" stroke-width="1.6"/>
          <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="8.5" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
          <text x="${hx.toFixed(1)}" y="${(hy + 3.2).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: `深蹲屈膝深度：${depth}°`,
          hudSub: `股四头 ${quadLoad}% · 臀大肌 ${gluteLoad}% · 踝背屈 ${ankleDorsi}°`,
          hudWarn: ankleDorsi > 20 ? '💡 踝背屈需 ≥20°，否则易脚跟翘起或圆背！' : '',
          netterImg: './assets/images/rehab-muscles-hip-thigh.jpg',
          netterCrop: [7, 10, 40, 78],
          netterSpots: [
            { px: 15.5, py: 56.0, rx: 32, ry: 76, rot: 4, role: 'prime', intensity: quadLoad / 100 },
            { px: 20.5, py: 71.0, rx: 24, ry: 34, rot: 14, role: 'prime', intensity: quadLoad / 100 },
            { px: 21.5, py: 47.0, rx: 28, ry: 56, rot: -12, role: 'stab', intensity: 0.4 + t * 0.5 }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: depth < 25 ? '站立预备：足底三点稳踩（大趾球/小趾球/跟骨），呼气激活 360° 腹内压锁定中立脊柱。' : (depth < 75 ? '半蹲离心期：股四头肌与臀大肌协同离心减速，臀中肌外旋锁膝严防膝内扣！' : '平行深蹲底位：臀大肌拉长蓄力至顶峰，须有充足踝背屈（≥20°）否则必然脚跟翘起或腰椎“眨眼”圆背！'),
          metrics: [
            { label: '股四头肌募集', value: `${quadLoad}%`, tone: 'hot' },
            { label: '臀大肌伸髋力', value: `${gluteLoad}%`, tone: 'hot' },
            { label: '所需踝背屈角', value: `${ankleDorsi}°`, tone: ankleDorsi > 20 ? 'warn' : 'info' },
            { label: '重心力线位置', value: '足中稳固', tone: 'ok' }
          ],
          prime: [
            { id: 'rectus-femoris', name: '股四头肌（伸膝控降核心）' },
            { id: 'gluteus-maximus', name: '臀大肌（深度伸髋总引擎）' },
            { id: 'vastus-medialis-obliquus', name: '股内侧斜肌 VMO（稳髌骨）' }
          ],
          stabilizers: [
            { id: 'gluteus-medius', name: '臀中肌（锁股骨防动态膝内扣）' },
            { id: 'transversus-abdominis', name: '腹横肌 ＋ 多裂肌（核心防圆背）' },
            { id: 'plantar-intrinsics-fascia', name: '足底内在肌（三点抓地托足弓）' }
          ],
          stretched: [
            { id: 'soleus', name: '比目鱼肌（受限会卡死踝背屈）' },
            { id: 'hip-adductors', name: '髋内收肌群（深蹲底位协同伸髋）' }
          ],
          biomechTip: '深蹲膝盖能不能超过脚尖？现代生物力学早已辟谣：**只要脚跟稳贴地面、膝盖方向精准对准第 2–3 脚趾不内扣、且膝前无痛，正常腿长人群深蹲时膝盖自然微过脚尖反而能大幅卸载腰椎剪切力！**'
        };
      }
    },

    {
      id: 'hip_hinge',
      icon: '🙇',
      name: '弯腰护脊（髋铰链推臀动画）',
      short: '弯腰护脊',
      min: 0,
      max: 85,
      defaultVal: 55,
      unit: '°',
      dragHint: '观察躯干保持三点一线直背、屁股主动向后推起髋铰链，腘绳肌拉长蓄能、臀大肌扛起负荷！',
      compute(val) {
        const a = clamp(val, 0, 85);
        const t = a / 85;
        const ax = 216, ay = 310;
        const kx = ax + 10;
        const ky = ay - 86;
        const hx = kx - 14 - t * 44;
        const hy = ky - 84 + t * 18;
        const rad = deg2rad(90 - a);
        const sx = hx + Math.cos(rad) * 96;
        const sy = hy - Math.sin(rad) * 96;
        const discGood = Math.round(100 + t * 55);
        const discBad = Math.round(100 + t * 165);
        const hamStretch = Math.round(15 + t * 85);

        const animBodySvg = `
          <!-- 推臀方向青色引导线 + 头-胸-骶三点一线绿线 -->
          <line x1="${(hx - 18).toFixed(1)}" y1="${hy.toFixed(1)}" x2="${(hx - 62).toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="${(hx - 66).toFixed(1)}" y="${(hy + 4).toFixed(1)}" text-anchor="end" fill="#2dd4bf" font-size="10.2" font-weight="800">← 屈髋推臀</text>
          <line x1="${(hx - Math.cos(rad) * 14).toFixed(1)}" y1="${(hy + Math.sin(rad) * 14).toFixed(1)}" x2="${(sx + Math.cos(rad) * 38).toFixed(1)}" y2="${(sy - Math.sin(rad) * 38).toFixed(1)}" stroke="#22c55e" stroke-width="1.8" stroke-dasharray="5 3"/>

          <!-- 立体 3D 雕塑人体 -->
          <path d="M${ax - 16},324 L${ax + 44},324 L${ax + 24},308 L${ax - 12},308 Z" fill="url(#sculptBodyGrad)" stroke="#64748b"/>
          ${drawLimbSegment(ax, ay, kx, ky, 10, 14, 1.15)}
          ${drawLimbSegment(kx, ky, hx, hy, 15, 22, 1.18)}
          ${drawLimbSegment(hx, hy, sx, sy, 20, 22, 1.1)}
          ${drawSculptHead(sx + Math.cos(rad) * 26, sy - Math.sin(rad) * 26, 18, true, a)}
          <!-- 紧贴大腿下垂搬物手臂 + 负重箱 -->
          ${drawLimbSegment(sx, sy, sx + 8, Math.min(284, sy + 96), 10, 7, 1.08)}
          <rect x="${(sx - 6).toFixed(1)}" y="${Math.min(280, sy + 92).toFixed(1)}" width="28" height="24" rx="5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.5"/>

          <!-- 🔵 腘绳肌后链充分离心拉长 -->
          ${drawLivingMuscle(hx - 10, hy + 8, kx - 12, ky, { role: 'stretch', intensity: t, bulgeSide: -1, bellyW: 12, label: '腘绳肌拉长' })}
          <!-- 🟡 竖脊肌与多裂肌等长保护直背 -->
          ${drawLivingMuscle(hx - 4, hy - 12, sx - 4, sy - 12, { role: 'stab', intensity: 0.35 + t * 0.65, bulgeSide: -1, bellyW: 10, label: '竖脊护盘' })}
          <!-- 🔴 臀大肌伸髋主力引擎 -->
          ${drawLivingMuscle(hx - 12, hy - 10, (hx + kx) * 0.5 - 8, (hy + ky) * 0.5 - 6, { role: 'prime', intensity: 0.25 + t * 0.75, bulgeSide: -1, bellyW: 15, label: '臀大肌' })}

          <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="6" fill="#2dd4bf" stroke="#fff" stroke-width="1.6"/>
          <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="8.5" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
          <text x="${sx.toFixed(1)}" y="${(sy + 3.2).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: `髋铰链前倾：${a}°`,
          hudSub: `✅ 直背腰压 ${discGood}%  vs  ❌ 弓腰飙至 ${discBad}%`,
          hudWarn: t > 0.5 ? '🛡 头胸骶三点一线，重物紧贴大腿！' : '',
          netterImg: './assets/images/rehab-muscles-core-spine.jpg',
          netterCrop: [53, 14, 42, 74],
          netterSpots: [
            { px: 79.8, py: 31.5, rx: 28, ry: 74, rot: -4, role: 'stab', intensity: 0.35 + t * 0.65 },
            { px: 76.0, py: 50.0, rx: 24, ry: 56, rot: 0, role: 'stab', intensity: 0.4 + t * 0.6 },
            { px: 64.5, py: 72.0, rx: 56, ry: 56, rot: -12, role: 'prime', intensity: 0.25 + t * 0.75 }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: '正确搬物铁律：以髋关节为折页向后推屁股、重物紧贴大腿前侧，让强壮的臀大肌与腘绳肌扛起负荷，腰椎仅做中立等长承托！',
          metrics: [
            { label: '直背髋铰链腰压', value: `${discGood}%`, tone: 'ok' },
            { label: '对比弓腰危险压', value: `${discBad}%`, tone: 'hot' },
            { label: '腘绳肌蓄能拉长', value: `${hamStretch}%`, tone: 'cool' },
            { label: '腰椎曲度状态', value: '三点一线中立', tone: 'info' }
          ],
          prime: [
            { id: 'gluteus-maximus', name: '臀大肌（发力挺起核心引擎）' },
            { id: 'biceps-femoris', name: '股二头肌（离心控倾+伸髋）' },
            { id: 'semitendinosus-semimembranosus', name: '半腱/半膜肌（协同伸髋）' }
          ],
          stabilizers: [
            { id: 'erector-spinae', name: '竖脊肌（等长拉直抗圆背）' },
            { id: 'lumbar-multifidus', name: '腰部多裂肌（逐节锁稳椎体）' },
            { id: 'latissimus-dorsi', name: '背阔肌（把重物夹紧身体）' }
          ],
          stretched: [
            { id: 'biceps-femoris', name: '腘绳肌后链（充分离心拉长）' },
            { id: 'gluteus-maximus', name: '臀大肌（折叠蓄能）' }
          ],
          biomechTip: '搬重物伤腰的头号元凶不是“重”，而是**“弯腰＋扭腰＋重物离身体太远”**！坚持头-胸-骶三点一线髋铰链，可将 L4/5、L5/S1 纤维环后侧剪切力直接腰斩！'
        };
      }
    },

    {
      id: 'gait_cycle',
      icon: '🚶',
      name: '正常步态周期（全身行走动态动画）',
      short: '动态步态',
      min: 0,
      max: 100,
      defaultVal: 18,
      unit: '%',
      dragHint: '实时循环迈步行走动画！观察双腿交替摆动落地时，胫前肌、股四头、臀中肌、小腿三头与腘绳肌如何接力亮起！',
      compute(val) {
        const p = clamp(val, 0, 100);
        const rad = (p / 100) * Math.PI * 2;
        const hx = 232, hy = 176;
        const bob = Math.abs(Math.sin(rad)) * 6;
        const rHip = Math.sin(rad + 0.9) * 28;
        const rKnee = Math.max(0, -Math.cos(rad - 0.5) * 54 + 10);
        const lHip = Math.sin(rad + 0.9 + Math.PI) * 28;
        const lKnee = Math.max(0, -Math.cos(rad - 0.5 + Math.PI) * 54 + 10);

        const rkx = hx + Math.sin(deg2rad(rHip)) * 74;
        const rky = hy - bob + Math.cos(deg2rad(rHip)) * 74;
        const rax = rkx + Math.sin(deg2rad(rHip - rKnee)) * 72;
        const ray = rky + Math.cos(deg2rad(rHip - rKnee)) * 72;

        const lkx = hx + Math.sin(deg2rad(lHip)) * 74;
        const lky = hy - bob + Math.cos(deg2rad(lHip)) * 74;
        const lax = lkx + Math.sin(deg2rad(lHip - lKnee)) * 72;
        const lay = lky + Math.cos(deg2rad(lHip - lKnee)) * 72;

        const armSw = -rHip * 0.85;
        const aex = hx + Math.sin(deg2rad(armSw)) * 56;
        const aey = 104 - bob + Math.cos(deg2rad(armSw)) * 56;

        let phaseName = '', phaseDesc = '', activePrime = [], activeStab = [], activeStretch = [], liveMuscles = '', spots = [];
        if (p < 12) {
          phaseName = '① 初次触地 & 承重反应（0–12%）';
          phaseDesc = '右脚跟刚落地刹那：胫骨前肌离心防拍脚，股四头肌微屈缓震，臀中肌强力启动锁骨盆！';
          activePrime = [{ id: 'tibialis-anterior', name: '胫骨前肌（离心防拍脚）' }, { id: 'rectus-femoris', name: '股四头肌（微屈吸震）' }];
          activeStab = [{ id: 'gluteus-medius', name: '臀中肌（锁住对侧骨盆不下坠）' }, { id: 'gluteus-maximus', name: '臀大肌（防躯干前冲）' }];
          activeStretch = [{ id: 'gastrocnemius', name: '小腿三头肌（准备承重拉长）' }];
          liveMuscles = drawLivingMuscle(hx + 6, hy - bob, rkx + 6, rky, { role: 'prime', intensity: 0.95, bulgeSide: -1, bellyW: 12, label: '股四头' }) +
            drawLivingMuscle(rkx + 4, rky, rax + 4, ray, { role: 'prime', intensity: 1, bulgeSide: -1, bellyW: 9, label: '胫前肌' });
          spots = [{ px: 29.6, py: 58.0, rx: 24, ry: 52, role: 'prime', intensity: 0.95 }, { px: 29.3, py: 78.5, rx: 18, ry: 44, role: 'prime', intensity: 1 }];
        } else if (p < 35) {
          phaseName = '② 支撑中期（12–35%）';
          phaseDesc = '单腿承重黄金期：臀中肌达全周期发力峰值稳住骨盆，比目鱼肌控制胫骨前移速度！';
          activePrime = [{ id: 'gluteus-medius', name: '臀中肌（单腿稳盆总司令）' }, { id: 'soleus', name: '比目鱼肌（控胫骨前倾）' }];
          activeStab = [{ id: 'tibialis-posterior', name: '胫骨后肌（托稳足弓不塌）' }, { id: 'transversus-abdominis', name: '腹横肌（躯干中立）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（随伸髋开始拉长）' }];
          liveMuscles = drawLivingMuscle(hx - 10, hy - bob - 18, hx - 6, hy - bob + 16, { role: 'prime', intensity: 1, bulgeSide: -1, bellyW: 13, label: '臀中肌' }) +
            drawLivingMuscle(rkx - 6, rky, rax - 6, ray, { role: 'prime', intensity: 0.9, bulgeSide: 1, bellyW: 10, label: '比目鱼' });
          spots = [{ px: 64.5, py: 47.0, rx: 32, ry: 34, role: 'prime', intensity: 1 }, { px: 63.8, py: 78.0, rx: 22, ry: 42, role: 'prime', intensity: 0.9 }];
        } else if (p < 62) {
          phaseName = '③ 支撑末期 & 蹬离推进（35–62%）';
          phaseDesc = '脚跟离地蹬地加速：腓肠肌与比目鱼肌爆发推进，足底绞盘机制锁紧足弓，髂腰肌拉满蓄势！';
          activePrime = [{ id: 'gastrocnemius', name: '腓肠肌（爆发蹬离地面）' }, { id: 'soleus', name: '比目鱼肌（强力跖屈推进）' }];
          activeStab = [{ id: 'plantar-intrinsics-fascia', name: '足底筋膜（大脚趾背伸锁足弓）' }, { id: 'gluteus-maximus', name: '臀大肌（完成髋伸展）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（伸髋拉满准备弹回）' }];
          liveMuscles = drawLivingMuscle(rkx - 6, rky, rax - 6, ray, { role: 'prime', intensity: 1, bulgeSide: 1, bellyW: 13, label: '腓肠肌蹬地' }) +
            drawLivingMuscle(hx + 8, hy - bob - 14, rkx + 4, rky - 16, { role: 'stretch', intensity: 0.9, bulgeSide: -1, bellyW: 9, label: '髂腰拉长' });
          spots = [{ px: 63.8, py: 76.5, rx: 26, ry: 46, role: 'prime', intensity: 1 }, { px: 31.2, py: 49.0, rx: 24, ry: 34, role: 'stretch', intensity: 0.9 }];
        } else if (p < 85) {
          phaseName = '④ 摆动初/中期（62–85%）';
          phaseDesc = '右腿离地向前摆动：髂腰肌屈髋提腿、胫骨前肌背屈勾脚防脚尖扫地拖行！';
          activePrime = [{ id: 'iliopsoas', name: '髂腰肌（核心屈髋提腿）' }, { id: 'tibialis-anterior', name: '胫骨前肌（勾脚尖防垂足拖地）' }];
          activeStab = [{ id: 'rectus-abdominis', name: '腹肌群（锚定骨盆防前倾）' }];
          activeStretch = [{ id: 'gluteus-maximus', name: '臀大肌（摆动前屈拉长）' }];
          liveMuscles = drawLivingMuscle(hx + 6, hy - bob - 18, (hx + rkx) * 0.5 + 8, (hy - bob + rky) * 0.5, { role: 'prime', intensity: 1, bulgeSide: -1, bellyW: 12, label: '髂腰提腿' }) +
            drawLivingMuscle(rkx + 5, rky, rax + 5, ray, { role: 'prime', intensity: 0.9, bulgeSide: -1, bellyW: 9, label: '勾脚防拖' });
          spots = [{ px: 31.2, py: 49.0, rx: 24, ry: 36, role: 'prime', intensity: 1 }, { px: 29.3, py: 78.5, rx: 18, ry: 44, role: 'prime', intensity: 0.9 }];
        } else {
          phaseName = '⑤ 摆动末期减速（85–100%）';
          phaseDesc = '脚跟即将再次着地：腘绳肌强力离心刹车减速防膝过伸，股四头肌准备伸膝触地！';
          activePrime = [{ id: 'biceps-femoris', name: '腘绳肌（离心急刹车防拉伤）' }, { id: 'tibialis-anterior', name: '胫骨前肌（保持足跟先落地）' }];
          activeStab = [{ id: 'gluteus-maximus', name: '臀大肌（预激活准备承重）' }];
          activeStretch = [{ id: 'biceps-femoris', name: '腘绳肌（全步态最大拉伸位！）' }];
          liveMuscles = drawLivingMuscle(hx - 8, hy - bob + 4, rkx - 8, rky, { role: 'prime', intensity: 1, bulgeSide: 1, bellyW: 13, label: '腘绳刹车' });
          spots = [{ px: 64.4, py: 62.5, rx: 26, ry: 56, role: 'prime', intensity: 1 }];
        }

        const animBodySvg = `
          <!-- 对侧参考腿（较暗半透明纵深层次） -->
          <g opacity="0.42">
            ${drawLimbSegment(hx, hy - bob, lkx, lky, 18, 13, 1.15)}
            ${drawLimbSegment(lkx, lky, lax, lay, 12, 8, 1.12)}
          </g>
          <!-- 立体躯干、头颅与摆臂 -->
          ${drawLimbSegment(hx, hy - bob, hx + 4, 96 - bob, 19, 20, 1.1)}
          ${drawSculptHead(hx + 6, 68 - bob, 18, true, 4)}
          ${drawLimbSegment(hx + 2, 104 - bob, aex, aey, 9, 6.5, 1.1)}
          <!-- 主观测右腿立体肌骨 -->
          ${drawLimbSegment(hx, hy - bob, rkx, rky, 19, 13, 1.18)}
          ${drawLimbSegment(rkx, rky, rax, ray, 12, 8, 1.14)}
          <path d="M${(rax - 8).toFixed(1)},${(ray + 4).toFixed(1)} L${(rax + 28).toFixed(1)},${(ray + 6).toFixed(1)} L${(rax + 18).toFixed(1)},${(ray - 4).toFixed(1)} Z" fill="url(#sculptBodyGrad)" stroke="#64748b"/>
          <!-- 当前步态时相活体肌肉接力亮起！ -->
          ${liveMuscles}
          <circle cx="${hx}" cy="${(hy - bob).toFixed(1)}" r="5" fill="#2dd4bf" stroke="#fff" stroke-width="1.5"/>
          <circle cx="${rkx.toFixed(1)}" cy="${rky.toFixed(1)}" r="4.5" fill="#2dd4bf" stroke="#fff" stroke-width="1.4"/>
          <circle cx="${rax.toFixed(1)}" cy="${ray.toFixed(1)}" r="8" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
          <text x="${rax.toFixed(1)}" y="${(ray + 3).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="900">⇄</text>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: `步态进度：${p}%（${p < 62 ? '支撑相' : '摆动相'}）`,
          hudSub: phaseName,
          netterImg: './assets/images/west-anatomy-musculoskeletal.jpg',
          netterCrop: [18, 42, 62, 54],
          netterSpots: spots,
          dragAxis: 'x'
        });

        return {
          svg,
          phase: `${phaseName}：${phaseDesc}`,
          metrics: [
            { label: '当前周期进度', value: `${p}%`, tone: 'info' },
            { label: '所处大时相', value: p < 62 ? '支撑承重相' : '离地摆动相', tone: p < 62 ? 'ok' : 'warn' },
            { label: '右髋屈伸角', value: `${Math.round(rHip)}°`, tone: 'hot' },
            { label: '右膝屈曲角', value: `${Math.round(rKnee)}°`, tone: 'cool' }
          ],
          prime: activePrime,
          stabilizers: activeStab,
          stretched: activeStretch,
          biomechTip: '走路看病一眼定因：单腿支撑期对侧骨盆下坠 = **臀中肌无力（摆臀步态）**；摆动期脚尖拖地被迫高抬膝 = **胫前肌/腓总神经受损（跨阈垂足步态）**！'
        };
      }
    },

    {
      id: 'elbow_curl',
      icon: '💪',
      name: '屈肘弯举（肱二鼓起 × 肱三拉长）',
      short: '屈肘拮抗',
      min: 0,
      max: 135,
      defaultVal: 90,
      unit: '°',
      dragHint: '观察前臂举起哑铃时，肱二头肌如何实时缩短膨胀鼓起，背面肱三头肌同步拉长放松（交互抑制）！',
      compute(val) {
        const a = clamp(val, 0, 135);
        const t = a / 135;
        const sx = 196, sy = 96;
        const ex = 196, ey = 224;
        const rad = deg2rad(90 - a);
        const wx = ex + Math.cos(rad) * 116;
        const wy = ey + Math.sin(rad) * 116;
        const torquePct = Math.round(Math.sin(deg2rad(a)) * 100);
        const isPeak = a >= 75 && a <= 105;

        const animBodySvg = `
          <!-- 上臂与动态前臂立体肌骨段 -->
          ${drawLimbSegment(sx, sy, ex, ey, 22, 16, 1.15)}
          ${drawLimbSegment(ex, ey, wx, wy, 15, 10, 1.14)}

          <!-- 哑铃负重与向下黄色重力矢量 -->
          <line x1="${wx.toFixed(1)}" y1="${(wy + 14).toFixed(1)}" x2="${wx.toFixed(1)}" y2="${(wy + 58).toFixed(1)}" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="4 3"/>
          <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="15" fill="#334155" stroke="#94a3b8" stroke-width="2.4"/>
          <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="6" fill="#0ea5e9" stroke="#fff" stroke-width="1.6"/>

          <!-- 🔵 拮抗肌：肱三头肌（随屈肘同步拉长变细！） -->
          ${drawLivingMuscle(sx - 12, sy + 10, ex - 12, ey + 6, { role: 'stretch', intensity: t, bulgeSide: -1, bellyW: 13, label: '肱三头拉长' })}
          <!-- 🟡 协同肌：肱桡肌 -->
          ${drawLivingMuscle(ex + 6, ey - 14, ex + (wx - ex) * 0.62, ey + (wy - ey) * 0.62, { role: 'stab', intensity: 0.45 + t * 0.45, bulgeSide: -1, bellyW: 9 })}
          <!-- 🔴 主动肌：肱二头肌（随屈肘肉眼可见缩短鼓起充血！） -->
          ${drawLivingMuscle(sx + 10, sy + 12, ex + (wx - ex) * 0.25, ey + (wy - ey) * 0.25, { role: 'prime', intensity: clamp(0.25 + torquePct / 120, 0.25, 1), bulgeSide: 1, bellyW: 16 + t * 8, label: '肱二头鼓起' })}

          <circle cx="${ex}" cy="${ey}" r="6" fill="#2dd4bf" stroke="#fff" stroke-width="1.8"/>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: `屈肘角度：${a}° · 力矩 ${torquePct}%`,
          hudSub: isPeak ? '🔥 90° 峰值力矩区：前臂水平张力最大！' : '神经交互抑制：二头收缩时三头自动放松',
          netterImg: './assets/images/rehab-muscles-arm-forearm.jpg',
          netterCrop: [9, 10, 52, 62],
          netterSpots: [
            { px: 24.0, py: 32.0, rx: 24, ry: 56, rot: 10, role: 'prime', intensity: clamp(0.25 + torquePct / 120, 0.25, 1) },
            { px: 48.6, py: 31.0, rx: 26, ry: 60, rot: -4, role: 'stretch', intensity: 0.25 + t * 0.75 }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: a < 30 ? '低角伸直位：肱二头肌处于拉长位、重力力臂最小；肱肌与肱桡肌协助启动屈肘。' : (isPeak ? '90° 峰值力矩区：前臂水平与重力线垂直，肱二头肌承受 100% 最大机械张力！' : '顶峰收缩位：肱二头肌缩短鼓起至极限，脊髓同步向拮抗肌肱三头肌发送抑制信号使其放松！'),
          metrics: [
            { label: '屈肘角度', value: `${a}°`, tone: 'info' },
            { label: '实时阻力力矩', value: `${torquePct}%`, tone: torquePct >= 85 ? 'hot' : 'ok' },
            { label: '肱二头肌状态', value: a > 60 ? '向心缩短鼓起' : '拉长蓄力', tone: 'hot' },
            { label: '肱三头肌状态', value: '交互抑制拉长', tone: 'cool' }
          ],
          prime: [
            { id: 'biceps-brachii', name: '肱二头肌（掌心朝上主力屈肘+旋后）' },
            { id: 'brachialis-coracobrachialis', name: '肱肌（纯屈肘无视前臂旋转）' }
          ],
          stabilizers: [
            { id: 'brachioradialis', name: '肱桡肌（中立握法主力协同）' },
            { id: 'wrist-flexors', name: '前臂屈腕肌群（锁稳手腕不折腕）' },
            { id: 'deltoid', name: '三角肌前束 & 肩袖（稳住肩头不借力）' }
          ],
          stretched: [
            { id: 'triceps-brachii', name: '肱三头肌（经典拮抗肌同步拉长）' }
          ],
          biomechTip: '神经系统「交互抑制（Reciprocal Inhibition）」的经典范本：中枢命令肱二头肌收缩时，会经脊髓抑制性中间神经元自动关低肱三头肌张力——这也是 MET 手法用来松解顽固紧缩肌的底层原理！'
        };
      }
    },

    {
      id: 'trunk_rot',
      icon: '🔄',
      name: '躯干螺旋旋转（对角筋膜链动画）',
      short: '螺旋旋转',
      min: -45,
      max: 45,
      defaultVal: 32,
      unit: '°',
      dragHint: '观察胸廓相对骨盆实时左右扭转，对角腹外斜肌与腹内斜肌沿《解剖列车》螺旋链交叉充血拉动！',
      compute(val) {
        const a = clamp(val, -45, 45);
        const absA = Math.abs(a);
        const dirRight = a >= 0;
        const shift = (a / 45) * 38;
        const diagPct = Math.round((absA / 45) * 100);
        const inten = clamp(0.2 + (absA / 45) * 0.8, 0.2, 1);

        const lShX = 160 + shift * 0.72, rShX = 300 + shift * 0.72;
        const shY = 136;

        const animBodySvg = `
          <!-- 稳固骨盆底座与大腿上段 -->
          <path d="M174,250 Q230,238 286,250 L282,318 L178,318 Z" fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.3"/>
          <!-- 动态旋转胸廓与立体肩带 -->
          <path d="M${lShX.toFixed(1)},${shY} Q${(230 + shift * 0.55).toFixed(1)},${shY - 12} ${rShX.toFixed(1)},${shY} L${(274 + shift * 0.22).toFixed(1)},248 Q230,258 ${(186 + shift * 0.22).toFixed(1)},248 Z"
                fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.3"/>
          ${drawLimbSegment(lShX, shY, lShX - 18, 224, 13, 9, 1.12)}
          ${drawLimbSegment(rShX, shY, rShX + 18, 224, 13, 9, 1.12)}
          ${drawSculptHead(230 + shift * 0.5, 86, 21, false, shift * 0.15)}

          <!-- 红蓝交叉螺旋链活体肌肉 -->
          ${dirRight ? `
            ${drawLivingMuscle(lShX + 20, shY + 34, 268, 260, { role: 'prime', intensity: inten, bulgeSide: -1, bellyW: 14, label: '左腹外斜+右腹内斜' })}
            ${drawLivingMuscle(rShX - 20, shY + 34, 192, 260, { role: 'stretch', intensity: inten, bulgeSide: 1, bellyW: 10 })}
          ` : `
            ${drawLivingMuscle(rShX - 20, shY + 34, 192, 260, { role: 'prime', intensity: inten, bulgeSide: 1, bellyW: 14, label: '右腹外斜+左腹内斜' })}
            ${drawLivingMuscle(lShX + 20, shY + 34, 268, 260, { role: 'stretch', intensity: inten, bulgeSide: -1, bellyW: 10 })}
          `}
          <!-- 🟡 腹横肌深层束腰护腰 -->
          ${drawLivingMuscle(186, 218, 274, 218, { role: 'stab', intensity: 0.72, bulgeSide: 1, bellyW: 9, label: '腹横肌抗旋' })}

          <circle cx="${rShX.toFixed(1)}" cy="${shY}" r="9" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
          <text x="${rShX.toFixed(1)}" y="${(shY + 3.2).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇄</text>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: a === 0 ? '躯干中立：0°' : (dirRight ? `躯干右旋：+${a}°` : `躯干左旋：${a}°`),
          hudSub: `螺旋链发力 ${diagPct}% · 胸椎供 ~80% 旋转`,
          netterImg: './assets/images/rehab-muscles-core-spine.jpg',
          netterCrop: [6, 12, 42, 74],
          netterSpots: [
            { px: 14.5, py: 44.0, rx: 32, ry: 62, rot: 16, role: 'prime', intensity: inten },
            { px: 36.5, py: 44.0, rx: 36, ry: 46, rot: 0, role: 'stab', intensity: 0.78 }
          ],
          dragAxis: 'x'
        });

        return {
          svg,
          phase: a === 0 ? '中立静止位：左右腹斜肌与螺旋链张力对称。' : (dirRight ? `向右旋转（+${a}°）：左侧腹外斜肌 ＋ 右侧腹内斜肌沿斜向拉索协同收紧，把髋臀爆发力传至上身！` : `向左旋转（${a}°）：右侧腹外斜肌 ＋ 左侧腹内斜肌交叉收紧，对侧螺旋链离心制动防扭伤！`),
          metrics: [
            { label: '当前旋转方向', value: a === 0 ? '中立' : (dirRight ? `右旋 +${a}°` : `左旋 ${a}°`), tone: 'info' },
            { label: '螺旋链发力比', value: `${diagPct}%`, tone: 'hot' },
            { label: '旋转核心枢纽', value: '胸椎 T1–T12', tone: 'ok' },
            { label: '腰椎防扭原则', value: '抗旋保护', tone: 'warn' }
          ],
          prime: [
            { id: 'external-oblique', name: `${dirRight ? '左侧' : '右侧'}腹外斜肌（对侧拉旋主力）` },
            { id: 'internal-oblique', name: `${dirRight ? '右侧' : '左侧'}腹内斜肌（同侧协同旋转）` },
            { id: 'gluteus-maximus', name: '臀大肌（经胸腰筋膜驱动旋转力量）' }
          ],
          stabilizers: [
            { id: 'transversus-abdominis', name: '腹横肌（束腰护腰椎防剪切）' },
            { id: 'lumbar-multifidus', name: '腰部多裂肌（稳住腰椎小关节）' }
          ],
          stretched: [
            { id: 'quadratus-lumborum', name: '对侧腰方肌与反向腹斜肌（离心制动）' },
            { id: 'latissimus-dorsi', name: '胸腰筋膜后功能链（弹性蓄能）' }
          ],
          biomechTip: '高尔夫、羽毛球、网球为何极易拧伤腰？因为**腰椎小关节面解剖决定它天生几乎不能大幅旋转（全腰仅约 13°）**！把胸椎灵活度打开（胸椎翻书），腰才不会被强行扭断！'
        };
      }
    },

    {
      id: 'ankle_arch',
      icon: '🦶',
      name: '勾脚踮脚（足弓绞盘实时动画）',
      short: '足踝足弓',
      min: -20,
      max: 45,
      defaultVal: 28,
      unit: '°',
      dragHint: '观察脚踝真实勾起与踮起，小腿后侧腓肠/比目鱼肌与前侧胫骨前肌瞬间红蓝互换充血！',
      compute(val) {
        const a = clamp(val, -20, 45);
        const isPlantar = a >= 0;
        const pct = isPlantar ? Math.round((a / 45) * 100) : Math.round((Math.abs(a) / 20) * 100);
        const inten = clamp(0.25 + (pct / 100) * 0.75, 0.25, 1);

        const ax = 200, ay = 236;
        const rad = deg2rad(a);
        const toeX = ax + Math.cos(rad) * 114;
        const toeY = ay + Math.sin(rad) * 114 + 24;
        const heelX = ax - Math.cos(rad) * 38;
        const heelY = ay - Math.sin(rad) * 38 + 24;
        const archLift = isPlantar ? 18 + pct * 0.14 : 10;

        const animBodySvg = `
          <!-- 立体小腿段 -->
          ${drawLimbSegment(ax, 66, ax, ay, 24, 14, 1.24)}

          <!-- 动态足部轮廓与拱起足弓 -->
          <path d="M${heelX.toFixed(1)},${heelY.toFixed(1)}
                   Q${((heelX + toeX) * 0.5 + 8).toFixed(1)},${((heelY + toeY) * 0.5 - archLift).toFixed(1)} ${toeX.toFixed(1)},${toeY.toFixed(1)}
                   Q${((heelX + toeX) * 0.5).toFixed(1)},${((heelY + toeY) * 0.5 - archLift * 0.35 + 16).toFixed(1)} ${heelX.toFixed(1)},${(heelY + 14).toFixed(1)} Z"
                fill="url(#sculptBodyGrad)" stroke="#64748b" stroke-width="1.3"/>

          <!-- 后侧：小腿三头肌（踮脚红充血膨胀 / 勾脚蓝拉伸！） -->
          ${drawLivingMuscle(ax - 18, 86, heelX, heelY, { role: isPlantar ? 'prime' : 'stretch', intensity: inten, bulgeSide: -1, bellyW: 16, label: '小腿三头肌' })}
          <!-- 前侧：胫骨前肌（勾脚红充血 / 踮脚蓝放松！） -->
          ${drawLivingMuscle(ax + 12, 92, (ax + toeX) * 0.5, (ay + toeY) * 0.5 - 6, { role: !isPlantar ? 'prime' : 'stretch', intensity: inten, bulgeSide: 1, bellyW: 11, label: '胫骨前肌' })}
          <!-- 🟡 足底筋膜绞盘 -->
          ${drawLivingMuscle(heelX + 4, heelY + 8, toeX - 6, toeY + 6, { role: 'stab', intensity: isPlantar ? inten : 0.4, bulgeSide: 1, bellyW: 7, label: '足底筋膜' })}

          <circle cx="${ax}" cy="${ay}" r="6" fill="#2dd4bf" stroke="#fff" stroke-width="1.6"/>
          <circle cx="${toeX.toFixed(1)}" cy="${toeY.toFixed(1)}" r="8.5" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
          <text x="${toeX.toFixed(1)}" y="${(toeY + 3.2).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>
        `;

        const svg = renderSplitAnimAndNetterStage({
          animBodySvg,
          hudTitle: isPlantar ? `踮脚跖屈：+${a}°` : `勾脚背屈：${a}°`,
          hudSub: isPlantar ? '距骨前滑 · 小腿三头+足底绞盘拱起' : '距骨后滑(凹凸定律) · 胫前肌拉起足背',
          netterImg: './assets/images/rehab-muscles-leg-foot.jpg',
          netterCrop: [36, 12, 28, 78],
          netterSpots: [
            { px: 47.5, py: 38.0, rx: 28, ry: 58, rot: 4, role: isPlantar ? 'prime' : 'stretch', intensity: inten },
            { px: 52.6, py: 47.0, rx: 24, ry: 54, rot: -4, role: isPlantar ? 'prime' : 'stretch', intensity: inten }
          ],
          dragAxis: 'y'
        });

        return {
          svg,
          phase: isPlantar ? `踮脚推进（+${a}°）：腓肠肌、比目鱼肌与胫骨后肌强力收缩，跟骨内翻锁紧跗中关节、足弓变高变刚硬！` : `勾脚背屈（${a}°）：胫骨前肌与趾长伸肌主动发力，同时拉长跟腱与比目鱼肌；距骨向后滑动腾出踝穴空间！`,
          metrics: [
            { label: '当前踝关节角', value: `${a > 0 ? '+' : ''}${a}°`, tone: 'info' },
            { label: '主力发力肌', value: isPlantar ? '小腿三头/胫后' : '胫骨前肌', tone: 'hot' },
            { label: '距骨微观滑动', value: isPlantar ? '向前滑动' : '向后滑动', tone: 'ok' },
            { label: '足底筋膜张力', value: isPlantar ? '绞盘锁紧拱起' : '温和牵伸', tone: 'warn' }
          ],
          prime: isPlantar
            ? [{ id: 'gastrocnemius', name: '腓肠肌（直膝提踵主力）' }, { id: 'soleus', name: '比目鱼肌（屈膝提踵耐力核心）' }, { id: 'tibialis-posterior', name: '胫骨后肌（悬吊拉高内侧足弓）' }]
            : [{ id: 'tibialis-anterior', name: '胫骨前肌（背屈内翻主力）' }, { id: 'extensor-digitorum-hallucis-longus', name: '趾长/拇长伸肌（协同勾脚）' }],
          stabilizers: [
            { id: 'fibularis-longus-brevis', name: '腓骨长短肌（外侧拉索防内翻崴脚）' },
            { id: 'plantar-intrinsics-fascia', name: '足底内在肌（短足拱桥微调）' }
          ],
          stretched: isPlantar
            ? [{ id: 'tibialis-anterior', name: '胫骨前肌（被拉长放松）' }]
            : [{ id: 'soleus', name: '比目鱼肌与跟腱（深度牵伸）' }, { id: 'gastrocnemius', name: '腓肠肌（直膝背屈拉满）' }],
          biomechTip: '崴脚后为何深蹲脚踝总像“前面顶死卡住”？因为距骨背屈时须按凹凸定律**向后滑动**，韧带伤后滑不动就会在踝前撞击！先做弹力带后拉距骨松动 + 台阶离心提踵即可彻底解锁。'
        };
      }
    }
  ];

  // ===================== 三、206 块骨骼 × 侧面重力铅垂线 × 脊柱椎间盘高清写实标注图 =====================
  function renderSkeleton206VisualHtml() {
    const W = NW, H = NH;
    const bonePins = [
      { label: '颅骨（29块）', px: 34.5, py: 9.0, side: 'L', ly: 9.5, col: '#0284c7' },
      { label: '锁骨与肩带（4块）', px: 38.0, py: 21.5, side: 'L', ly: 21.5, col: '#0f766e' },
      { label: '胸廓：胸骨1+肋骨24', px: 36.2, py: 29.0, side: 'L', ly: 32.5, col: '#0284c7' },
      { label: '上肢自由骨（60块）', px: 40.5, py: 36.5, side: 'L', ly: 43.5, col: '#0f766e' },
      { label: '骨盆髋骨（2块）', px: 37.5, py: 49.0, side: 'L', ly: 55.5, col: '#0f766e' },
      { label: '股骨与髌骨', px: 37.0, py: 61.5, side: 'L', ly: 67.5, col: '#0f766e' },
      { label: '胫腓骨与足骨（56块）', px: 36.2, py: 77.5, side: 'L', ly: 80.5, col: '#0f766e' },
      { label: '颈椎 C1–C7（7块）', px: 67.5, py: 17.5, side: 'R', ly: 13.5, col: '#0284c7' },
      { label: '肩胛骨（2块）', px: 71.5, py: 25.0, side: 'R', ly: 25.5, col: '#0f766e' },
      { label: '胸椎 T1–T12（12块）', px: 67.5, py: 29.5, side: 'R', ly: 37.5, col: '#0284c7' },
      { label: '腰椎 L1–L5（5块）', px: 67.8, py: 40.5, side: 'R', ly: 49.5, col: '#d97706' },
      { label: '骶骨1 ＋ 尾骨1', px: 68.0, py: 49.5, side: 'R', ly: 61.5, col: '#7c3aed' },
      { label: '全身约 639 块骨骼肌', px: 64.2, py: 62.0, side: 'R', ly: 75.5, col: '#dc2626' }
    ];

    const boneSvgPins = bonePins.map((p) => {
      const tx = (p.px / 100) * W;
      const ty = (p.py / 100) * H;
      const ly = (p.ly / 100) * H;
      const isLeft = p.side === 'L';
      const boxW = Math.max(122, p.label.length * 12.2 + 18);
      const boxX = isLeft ? 10 : (W - boxW - 10);
      const lineEndX = isLeft ? boxX + boxW : boxX;
      return `
        <g>
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${(isLeft ? 204 : 796)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="3.2" opacity="0.9"/>
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${(isLeft ? 204 : 796)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="${p.col}" stroke-width="1.35"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.2" fill="${p.col}" stroke="#ffffff" stroke-width="1.6"/>
          <rect x="${boxX.toFixed(1)}" y="${(ly - 12).toFixed(1)}" width="${boxW.toFixed(1)}" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="${p.col}" stroke-width="1.2"/>
          <text x="${(boxX + boxW / 2).toFixed(1)}" y="${(ly + 4.2).toFixed(1)}" text-anchor="middle" fill="${p.col}" font-size="12" font-weight="800">${escHtml(p.label)}</text>
        </g>
      `;
    }).join('');

    const plumbPins = [
      { label: '① 耳屏中心', px: 85.2, py: 14.5, ly: 14.5 },
      { label: '② 肩峰中点', px: 85.2, py: 25.0, ly: 27.0 },
      { label: '③ 股骨大转子', px: 85.2, py: 50.5, ly: 50.5 },
      { label: '④ 膝关节轴略前', px: 85.2, py: 70.0, ly: 70.0 },
      { label: '⑤ 外踝前 2–3cm', px: 85.2, py: 89.0, ly: 88.0 }
    ];
    const plumbSvgPins = plumbPins.map((p) => {
      const tx = (p.px / 100) * W;
      const ty = (p.py / 100) * H;
      const ly = (p.ly / 100) * H;
      return `
        <g>
          <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="778" y2="${ly.toFixed(1)}" stroke="#0f766e" stroke-width="1.5"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.8" fill="#06b6d4" stroke="#ffffff" stroke-width="1.8"/>
          <rect x="650" y="${(ly - 12).toFixed(1)}" width="128" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#0f766e" stroke-width="1.2"/>
          <text x="714" y="${(ly + 4).toFixed(1)}" text-anchor="middle" fill="#0f766e" font-size="11.8" font-weight="800">${p.label}</text>
        </g>
      `;
    }).join('');

    return `
      <div class="netter-skel-gallery">
        <div class="netter-atlas-frame">
          <div class="netter-frame-bar">
            <strong>🦴 全身 206 块骨骼 × 约 639 块骨骼肌双视图图谱（中轴骨 80 ＋ 附肢骨 126）</strong>
            <span>纯白写实解剖彩绘 · 水平引线精准定位</span>
          </div>
          <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
            <image href="./assets/images/west-anatomy-musculoskeletal.jpg" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
            ${boneSvgPins}
          </svg>
        </div>

        <div class="netter-skel-two">
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar">
              <strong>📏 人体标准侧面重力铅垂线 × 膝/肩大关节图</strong>
              <span>耳屏 → 肩峰 → 大转子 → 膝轴 → 外踝前</span>
            </div>
            <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="${W}" height="${H}" fill="#f7f9fa"/>
              <image href="./assets/images/west-sports-joint-rehab.jpg" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
              <text x="200" y="546" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">膝关节半月板与十字韧带</text>
              <text x="545" y="546" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">肩关节肩袖（肩胛下肌）</text>
              ${plumbSvgPins}
            </svg>
          </div>

          <div class="netter-atlas-frame">
            <div class="netter-frame-bar">
              <strong>🧬 脊柱 26 骨生理曲度 × 椎间盘突出 × 后表筋膜链</strong>
              <span>颈7 · 胸12 · 腰5 · 骶尾 · 筋膜力线</span>
            </div>
            <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
              <image href="./assets/images/west-rehab-spine-fascia.jpg" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
              <rect x="14" y="52" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#4f46e5"/><text x="69" y="68" text-anchor="middle" fill="#3730a3" font-size="11.8" font-weight="800">颈椎 C1–C7</text>
              <line x1="124" y1="64" x2="178" y2="80" stroke="#4f46e5" stroke-width="1.3"/>
              <rect x="14" y="180" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#0f766e"/><text x="69" y="196" text-anchor="middle" fill="#0f766e" font-size="11.8" font-weight="800">胸椎 T1–T12</text>
              <line x1="124" y1="192" x2="200" y2="210" stroke="#0f766e" stroke-width="1.3"/>
              <rect x="14" y="346" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#d97706"/><text x="69" y="362" text-anchor="middle" fill="#b45309" font-size="11.8" font-weight="800">腰椎 L1–L5</text>
              <line x1="124" y1="358" x2="195" y2="370" stroke="#d97706" stroke-width="1.3"/>
              <rect x="14" y="454" width="110" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="#7c3aed"/><text x="69" y="470" text-anchor="middle" fill="#6d28d9" font-size="11.8" font-weight="800">骶骨 ＋ 尾骨</text>
              <line x1="124" y1="466" x2="210" y2="466" stroke="#7c3aed" stroke-width="1.3"/>
              <text x="502" y="280" text-anchor="middle" fill="#059669" font-size="12.5" font-weight="800">✅ 正常健康椎间盘</text>
              <text x="502" y="544" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="800">🚨 髓核突出压迫神经根</text>
              <text x="802" y="544" text-anchor="middle" fill="#0284c7" font-size="12.5" font-weight="800">全身后表筋膜力线链</text>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  // ===================== 四、流畅循环动画定时器与拖拽绑定（支持自动开播，拖动即接管） =====================
  let _playTimer = null;
  let _playDir = 1;

  function stopAutoPlay() {
    if (_playTimer) {
      clearInterval(_playTimer);
      _playTimer = null;
    }
  }

  function startAutoPlayLoop(state) {
    stopAutoPlay();
    const sc = SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];
    const step = Math.max(1, Math.round((sc.max - sc.min) / 54));
    _playTimer = setInterval(() => {
      const stage = document.getElementById('simSvgStage');
      if (!stage) { stopAutoPlay(); state.simPlaying = false; return; }
      let cur = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : sc.defaultVal;
      if (sc.id === 'gait_cycle') {
        cur = (cur + 2) % 101;
      } else {
        cur += step * _playDir;
        if (cur >= sc.max) { cur = sc.max; _playDir = -1; }
        else if (cur <= sc.min) { cur = sc.min; _playDir = 1; }
      }
      updateLive(state, cur);
    }, 55);
  }

  function renderSimulatorTab(ctx) {
    const { state } = ctx;
    const sub = state.simSubTab || 'sim';
    const sceneId = state.simSceneId || 'shoulder_abd';
    const scene = SCENES.find((s) => s.id === sceneId) || SCENES[0];
    const curVal = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : scene.defaultVal;
    const res = scene.compute(curVal);
    // 初次进入模拟器默认开启丝滑动画，用户拖动滑块或点暂停即停在当前帧！
    if (sub === 'sim' && state.simAutoInited !== sceneId && state.simUserPaused !== true) {
      state.simPlaying = true;
      state.simAutoInited = sceneId;
    }
    const isPlaying = !!state.simPlaying;

    return `
      <div class="subblock-nav-bar" style="margin-bottom:16px;">
        <button class="chip ${sub === 'sim' ? 'active' : ''}" data-sim-sub="sim">🎬 3D 肌肉动态动画 × 实时牵动模拟（8大动作）</button>
        <button class="chip ${sub === 'skeleton' ? 'active' : ''}" data-sim-sub="skeleton">🦴 全身 206 块骨骼 × 639 块肌肉 × 人体三维力线全景</button>
      </div>

      ${sub === 'sim' ? `
        <div class="sim-scene-bar">
          ${SCENES.map((sc) => `
            <button class="sim-scene-pill ${sc.id === scene.id ? 'active' : ''}" data-sim-scene="${escHtml(sc.id)}">
              <span>${sc.icon}</span>
              <strong>${escHtml(sc.short)}</strong>
            </button>
          `).join('')}
        </div>

        <section class="sim-stage-grid">
          <div class="sim-canvas-panel">
            <div class="sim-canvas-head">
              <div>
                <strong>${scene.icon} ${escHtml(scene.name)}</strong>
                <span>${escHtml(scene.dragHint)}</span>
              </div>
              <button id="simPlayToggleBtn" class="btn-primary btn-west" style="padding:6px 14px;font-size:12.5px;" data-sim-play="1">
                ${isPlaying ? '⏸ 暂停动画定格' : '▶ 自动循环播放'}
              </button>
            </div>

            <div class="sim-svg-stage" id="simSvgStage" data-min="${scene.min}" data-max="${scene.max}">
              ${res.svg}
            </div>

            <div class="sim-slider-bar">
              <span class="sim-slider-end">${scene.min}${scene.unit}</span>
              <input id="simAngleSlider" class="sim-range-input" type="range" min="${scene.min}" max="${scene.max}" step="1" value="${curVal}" />
              <span class="sim-slider-end">${scene.max}${scene.unit}</span>
              <strong class="sim-val-badge" id="simValBadge">${curVal}${scene.unit}</strong>
            </div>

            <div class="sim-legend-row">
              <span><i style="background:#ef4444"></i> 🔴 主动收缩充血肌（实时鼓起）</span>
              <span><i style="background:#f59e0b"></i> 🟡 协同稳定核心肌</span>
              <span><i style="background:#38bdf8"></i> 🔵 离心 / 被拉长拮抗肌</span>
              <span><i style="background:#2dd4bf"></i> 🟢 重力铅垂力线</span>
            </div>
          </div>

          <div class="sim-info-panel" id="simInfoPanel">
            ${renderSimInfoInner(res)}
          </div>
        </section>
      ` : `
        ${renderSkeleton206VisualHtml()}

        <section class="meridian-article-card" style="margin-bottom:18px;">
          <h2 style="margin:0 0 6px;font-size:20px;color:var(--accent);">🦴 成人全身共有 206 块骨骼 ＋ 约 639 块骨骼肌（为何康复聚焦 60 块核心肌？）</h2>
          <p style="margin:0 0 14px;font-size:13.6px;color:var(--text-muted);line-height:1.7;">
            正常成年人全身拥有 <strong>206 块骨骼</strong>（搭建刚性杠杆与保护腔）与 <strong>约 639 块骨骼肌</strong>（约占体重 35%–45%，连同深层微小手足耳鼻表情肌）。临床运动康复提炼出决定 95% 体态、关节稳定与常见痛症的 <strong>60 组核心功能大肌群</strong> 作为实战主线（每一块均已在“60 肌图解”配齐灰雕局部透彩特写与水平引线标注）！
          </p>

          <div class="rmc-info-grid" style="margin-bottom:16px;">
            ${SKELETON_206.groups.map((g) => `
              <div class="rmc-info-box" style="border-top:3.5px solid ${g.color};">
                <strong style="font-size:15px;">🦴 ${escHtml(g.part)}</strong>
                ${g.items.map((it) => `<div style="margin-top:6px;">• <b>${escHtml(it.name)}：</b>${escHtml(it.detail)}</div>`).join('')}
              </div>
            `).join('')}
          </div>

          <div class="sec-subblock-title">💪 全身约 639 块骨骼肌分区分布（与本站 60 块临床核心肌映射）</div>
          <div class="rmc-info-grid">
            ${SKELETON_206.muscleBreakdown.map((mb) => `
              <div class="rmc-info-box">
                <strong>${escHtml(mb.area)} · <span style="color:#dc2626;">${escHtml(mb.total)}</span></strong>
                <div>${escHtml(mb.note)}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="meridian-article-card">
          <h2 style="margin:0 0 8px;font-size:19.5px;color:var(--accent);">📏 人体标准生物力学三重力线自测标准（头到脚一眼查偏歪）</h2>
          <div class="table-scroll">
            <table class="med-table">
              <thead>
                <tr>
                  <th style="width:18%">力线维度</th>
                  <th style="width:34%">理想骨性坐标对位标准</th>
                  <th style="width:24%">常见偏歪后果</th>
                  <th style="width:24%">对应康复切入</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. 侧面重力铅垂线</strong></td>
                  <td>耳屏中心 → 肩峰中点 → 胸腰重心轴 → <strong>股骨大转子</strong> → 膝轴略前 → <strong>外踝前 2–3 cm</strong></td>
                  <td>耳前移 = 上交叉富贵包；腰塌盆翻 = 下交叉腰痛；膝后顶 = 膝过伸</td>
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-sim-jump="neck_phone">看低头动画 →</button></td>
                </tr>
                <tr>
                  <td><strong>2. 正/背面水平对称线</strong></td>
                  <td>双耳垂、双肩峰、双肩胛下角、双髂嵴、双髌骨水平齐平；髌骨朝正前；跟腱笔直无内塌</td>
                  <td>高低肩、功能长短腿、动态膝内扣（X 腿）、扁平足外翻</td>
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-rehab-tab="muscles">查 60 肌解剖定位 →</button></td>
                </tr>
                <tr>
                  <td><strong>3. 关节逐层交替力链</strong></td>
                  <td>足底(稳)→踝(活)→膝(稳)→髋(活)→腰(稳)→胸椎(活)→肩胛(稳)→盂肱(活)→下颈(稳)→上颈(活)</td>
                  <td>胸椎僵硬毁颈肩；髋僵硬毁腰膝；踝背屈卡死毁足弓与髌骨</td>
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-rehab-tab="exercises">练 40 招针对动作 →</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      `}
    `;
  }

  function renderSimInfoInner(res) {
    return `
      <div class="sim-metrics-grid">
        ${(res.metrics || []).map((mt) => `
          <div class="sim-metric-box tone-${mt.tone || 'info'}">
            <span>${escHtml(mt.label)}</span>
            <strong>${escHtml(mt.value)}</strong>
          </div>
        `).join('')}
      </div>

      <div class="sim-phase-box">
        <strong>📌 当前动作生物力学解读：</strong>${escHtml(res.phase)}
      </div>

      <div class="sim-muscle-groups">
        <div class="sim-mg-card mg-prime">
          <div class="sim-mg-head">🔴 主动收缩充血肌（点肌名看高清解剖详情）</div>
          <div class="sim-mg-chips">
            ${(res.prime || []).map((m) => `<button class="sim-mchip" data-sim-jump-muscle="${escHtml(m.id)}">${escHtml(m.name)} →</button>`).join('')}
          </div>
        </div>
        <div class="sim-mg-card mg-stab">
          <div class="sim-mg-head">🟡 协同稳定核心肌</div>
          <div class="sim-mg-chips">
            ${(res.stabilizers || []).map((m) => `<button class="sim-mchip" data-sim-jump-muscle="${escHtml(m.id)}">${escHtml(m.name)} →</button>`).join('')}
          </div>
        </div>
        <div class="sim-mg-card mg-stretch">
          <div class="sim-mg-head">🔵 离心控制 / 被拉长拮抗肌</div>
          <div class="sim-mg-chips">
            ${(res.stretched || []).map((m) => `<button class="sim-mchip" data-sim-jump-muscle="${escHtml(m.id)}">${escHtml(m.name)} →</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="pearl-box" style="margin-top:10px;padding:10px 12px;font-size:12.8px;">
        <strong>💡 临床防伤要点：</strong>${String(res.biomechTip || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}
      </div>
    `;
  }

  function updateLive(state, nextVal) {
    const scene = SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];
    const v = Math.round(clamp(Number(nextVal), scene.min, scene.max));
    state.simVal = v;
    const res = scene.compute(v);
    const stage = document.getElementById('simSvgStage');
    const info = document.getElementById('simInfoPanel');
    const slider = document.getElementById('simAngleSlider');
    const badge = document.getElementById('simValBadge');
    if (stage) stage.innerHTML = res.svg;
    if (info) info.innerHTML = renderSimInfoInner(res);
    if (slider && Number(slider.value) !== v) slider.value = v;
    if (badge) badge.textContent = `${v}${scene.unit}`;
  }

  function syncPlayBtnUi(playing) {
    const btn = document.getElementById('simPlayToggleBtn');
    if (btn) btn.textContent = playing ? '⏸ 暂停动画定格' : '▶ 自动循环播放';
  }

  function bindInteractiveEvents(state) {
    const slider = document.getElementById('simAngleSlider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        stopAutoPlay();
        state.simPlaying = false;
        state.simUserPaused = true;
        syncPlayBtnUi(false);
        updateLive(state, e.target.value);
      });
    }
    const stage = document.getElementById('simSvgStage');
    if (stage) {
      let dragging = false;
      let startX = 0, startY = 0, startVal = 0;
      const getScene = () => SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];

      stage.addEventListener('pointerdown', (e) => {
        dragging = true;
        stopAutoPlay();
        state.simPlaying = false;
        state.simUserPaused = true;
        syncPlayBtnUi(false);
        const sc = getScene();
        startX = e.clientX;
        startY = e.clientY;
        startVal = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : sc.defaultVal;
        if (stage.setPointerCapture) try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        stage.classList.add('is-dragging');
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const sc = getScene();
        const svgEl = stage.querySelector('svg[data-sim-drag]');
        const axis = (svgEl && svgEl.dataset.simDrag) || 'y';
        const span = sc.max - sc.min;
        const deltaPx = axis === 'x' ? (e.clientX - startX) : (startY - e.clientY);
        const sign = (sc.id === 'squat_chain' || sc.id === 'hip_hinge') ? -1 : 1;
        const next = startVal + ((deltaPx * sign) / 160) * span;
        updateLive(state, next);
      });
      const onUp = () => {
        dragging = false;
        stage.classList.remove('is-dragging');
      };
      stage.addEventListener('pointerup', onUp);
      stage.addEventListener('pointercancel', onUp);

      // 若处于播放态，立即启动 60fps 流畅动作动画！
      if (state.simPlaying && !_playTimer) {
        startAutoPlayLoop(state);
      }
    }
  }

  function toggleAutoPlay(state, onStopRender) {
    if (_playTimer || state.simPlaying) {
      stopAutoPlay();
      state.simPlaying = false;
      state.simUserPaused = true;
      if (onStopRender) onStopRender();
      return;
    }
    state.simPlaying = true;
    state.simUserPaused = false;
    if (onStopRender) onStopRender();
    startAutoPlayLoop(state);
  }

  window.BIOMECH_SIM = {
    SCENES,
    SKELETON_206,
    renderSimulatorTab,
    bindInteractiveEvents,
    toggleAutoPlay,
    stopAutoPlay,
    updateLive
  };
})();
