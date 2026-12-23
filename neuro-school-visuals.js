// 岐黄 · 协和 医学全科图文典藏 — 🧠 神经系统 × 🧬 中枢迷走 × 🏛️ 九大流派与 FMS Netter 写实解剖图解标注引擎（v3.30）
// 100% 基于高清 Netter 解剖彩绘与真人实拍图，叠加精准水平中文引线与半透明聚焦高亮，彻底消灭纯文字墙
(function () {
  const W = 1000;
  const H = 562.5;

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 通用：高清底图 + 水平中文细引线标注渲染器
  function buildAnnotatedPlate(imgSrc, pins, extra = '', bg = '#fcfbf7') {
    const markup = (pins || []).map((p) => {
      const tx = (p.px / 100) * W;
      const ty = (p.py / 100) * H;
      const ly = (p.ly / 100) * H;
      const lx = (p.lx / 100) * W;
      const col = p.col || '#0f766e';
      const boxW = Math.min(220, Math.max(88, p.label.length * 12.2 + 20));
      const goLeft = lx < tx;
      const boxX = goLeft ? Math.max(8, lx - boxW) : Math.min(W - boxW - 8, lx);
      const lineEndX = goLeft ? boxX + boxW : boxX;
      const midX = tx + (lineEndX - tx) * 0.45;
      return `
        <g>
          ${p.r ? `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${p.r}" fill="${col}" opacity="0.22"/>` : ''}
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${midX.toFixed(1)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="3.2" opacity="0.9"/>
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${midX.toFixed(1)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.35"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.2" fill="${col}" stroke="#ffffff" stroke-width="1.6"/>
          <rect x="${boxX.toFixed(1)}" y="${(ly - 12).toFixed(1)}" width="${boxW.toFixed(1)}" height="24" rx="12" fill="rgba(255,255,255,0.94)" stroke="${col}" stroke-width="1.2"/>
          <text x="${(boxX + boxW / 2).toFixed(1)}" y="${(ly + 4.2).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="11.8" font-weight="800">${escHtml(p.label)}</text>
        </g>
      `;
    }).join('');

    return `
      <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="${W}" height="${H}" fill="${bg}"/>
        <image href="${imgSrc}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
        ${extra}
        ${markup}
      </svg>
    `;
  }

  // 通用：局部高倍高清裁切特写窗（配焦晕 + 水平中文标签）
  function buildZoomCard(cfg) {
    const { imgSrc, crop = [0, 0, 50, 100], px = 25, py = 50, col = '#dc2626', topBadge = '', tagLabel = '', footTip = '🔍 点击高清放大', aspect = '4 / 5', zoomKey = '', noDot = false } = cfg;
    const [cx, cy, cw, ch] = crop;
    const vx = (cx / 100) * W;
    const vy = (cy / 100) * H;
    const vw = (cw / 100) * W;
    const vh = (ch / 100) * H;
    const mx = (px / 100) * W;
    const my = (py / 100) * H;
    const uid = `nv_${Math.abs(Math.round(vx * 7 + vy * 13 + px * 19))}_${(zoomKey || 'x').replace(/[^a-z0-9]/gi, '')}`;

    let pinSvg = '';
    if (!noDot && tagLabel) {
      // 按容器真实宽高比精确计算 preserveAspectRatio="xMidYMid slice" 后的可见区域，数学杜绝边缘切字
      const ap = String(aspect || '4 / 5').split('/').map((n) => parseFloat(n));
      const boxAr = (ap.length === 2 && ap[0] > 0 && ap[1] > 0) ? (ap[0] / ap[1]) : 0.8;
      const vbAr = vw / vh;
      const visW = vbAr > boxAr ? (vh * boxAr) : vw;
      const visH = vbAr > boxAr ? vh : (vw / boxAr);
      const visX = vx + (vw - visW) * 0.5;
      const visY = vy + (vh - visH) * 0.5;

      const putRight = (mx - visX) < visW * 0.50;
      const fSizeNum = visW * 0.052;
      const tagW = Math.min(visW * 0.62, Math.max(visW * 0.34, tagLabel.length * (fSizeNum * 1.08) + visW * 0.1));
      const tagH = visW * 0.135;
      const padSide = visW * 0.045;
      const tagX = putRight ? (visX + visW - tagW - padSide) : (visX + padSide);
      const tagY = Math.max(visY + visH * 0.28, Math.min(visY + visH - tagH - visH * 0.08, my - tagH * 0.5));
      const lineEndX = putRight ? tagX : (tagX + tagW);
      const lineEndY = tagY + tagH * 0.5;
      pinSvg = `
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(visW * 0.22).toFixed(1)}" fill="url(#${uid})"/>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(visW * 0.11).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(visW * 0.01).toFixed(1)}" stroke-dasharray="${(visW * 0.024).toFixed(1)} ${(visW * 0.016).toFixed(1)}"/>
        <polyline points="${mx.toFixed(1)},${my.toFixed(1)} ${(mx + (lineEndX - mx) * 0.45).toFixed(1)},${lineEndY.toFixed(1)} ${lineEndX.toFixed(1)},${lineEndY.toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="${(visW * 0.018).toFixed(1)}" opacity="0.9"/>
        <polyline points="${mx.toFixed(1)},${my.toFixed(1)} ${(mx + (lineEndX - mx) * 0.45).toFixed(1)},${lineEndY.toFixed(1)} ${lineEndX.toFixed(1)},${lineEndY.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(visW * 0.01).toFixed(1)}"/>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(visW * 0.022).toFixed(1)}" fill="${col}" stroke="#ffffff" stroke-width="${(visW * 0.008).toFixed(1)}"/>
        <rect x="${tagX.toFixed(1)}" y="${tagY.toFixed(1)}" width="${tagW.toFixed(1)}" height="${tagH.toFixed(1)}" rx="${(tagH * 0.5).toFixed(1)}" fill="${col}" stroke="#ffffff" stroke-width="${(visW * 0.007).toFixed(1)}"/>
        <text x="${(tagX + tagW / 2).toFixed(1)}" y="${(tagY + tagH * 0.67).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="${fSizeNum.toFixed(1)}" font-weight="900">${escHtml(tagLabel)}</text>
      `;
    }

    return `
      <div class="netter-ex-figure" ${zoomKey ? `data-nsv-zoom="${escHtml(zoomKey)}" style="cursor:zoom-in;"` : ''}>
        ${topBadge ? `<div class="netter-ex-badge" style="background:${col};">${escHtml(topBadge)}</div>` : ''}
        <svg class="netter-ex-svg" style="aspect-ratio:${aspect};" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${col}" stop-opacity="0.46"/>
              <stop offset="70%" stop-color="${col}" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="${col}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#fcfbf7"/>
          <image href="${imgSrc}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
          ${pinSvg}
        </svg>
        <div class="netter-ex-foot">${escHtml(footTip)}</div>
      </div>
    `;
  }

  // ===================== 一、神经总馆顶部 2 幅带水平中文引线的全景解剖大图 =====================
  function renderNeuroCnsAtlas() {
    return buildAnnotatedPlate('./assets/images/rehab-neuro-cns-dermatomes.jpg', [
      { label: '大脑运动皮层(下行蓝)', px: 20.0, py: 18.0, lx: 11, ly: 12, col: '#0284c7' },
      { label: '感觉皮层(上行红)', px: 30.0, py: 18.0, lx: 38, ly: 12, col: '#dc2626' },
      { label: '延髓锥体交叉(左管右)', px: 24.8, py: 44.5, lx: 38, ly: 43, col: '#7c3aed', r: 16 },
      { label: '脊髓灰质前/后角', px: 25.0, py: 69.0, lx: 38, ly: 70, col: '#0f766e' },
      { label: '颈神经皮节 C2–C8', px: 57.5, py: 28.0, lx: 49, ly: 25, col: '#0284c7' },
      { label: '胸神经皮节 T1–T12', px: 62.5, py: 36.0, lx: 73, ly: 34, col: '#0f766e' },
      { label: '腰神经皮节 L1–L5', px: 60.5, py: 62.0, lx: 49, ly: 64, col: '#d97706' },
      { label: '骶神经皮节 S1–S4', px: 85.0, py: 54.0, lx: 76, ly: 56, col: '#be185d' }
    ]);
  }

  function renderNeuroPnsAtlas() {
    return buildAnnotatedPlate('./assets/images/rehab-neuro-peripheral-entrapment.jpg', [
      { label: '斜角肌·胸廓出口', px: 60.5, py: 25.0, lx: 73, ly: 19, col: '#dc2626', r: 15 },
      { label: '肘管·尺神经卡压', px: 76.2, py: 38.0, lx: 76, ly: 29, col: '#ea580c', r: 15 },
      { label: '腕管·正中神经卡压', px: 87.5, py: 38.5, lx: 82, ly: 19, col: '#dc2626', r: 15 },
      { label: '梨状肌·坐骨神经卡压', px: 62.5, py: 75.5, lx: 71, ly: 64, col: '#dc2626', r: 16 },
      { label: '腓骨头·腓总神经卡压', px: 86.2, py: 74.0, lx: 71, ly: 82, col: '#ea580c', r: 15 },
      { label: '全身臂丛与腰骶丛总图', px: 15.0, py: 30.0, lx: 22, ly: 16, col: '#0f766e' }
    ]);
  }

  function renderBrainCranialAtlas() {
    return buildAnnotatedPlate('./assets/images/west-neuro-brain.jpg', [
      { label: '额叶·运动/执行', px: 18.0, py: 36.0, lx: 12, ly: 12, col: '#2563eb' },
      { label: '顶叶·体感/空间', px: 34.0, py: 32.0, lx: 35, ly: 12, col: '#0f766e' },
      { label: '颞叶·听觉/理解', px: 28.0, py: 53.0, lx: 11, ly: 80, col: '#d97706' },
      { label: '枕叶·视觉中枢', px: 43.0, py: 48.0, lx: 46, ly: 66, col: '#dc2626' },
      { label: '小脑·平衡协调', px: 36.0, py: 67.0, lx: 34, ly: 88, col: '#059669' },
      { label: '胼胝体与边缘系统', px: 71.0, py: 40.0, lx: 78, ly: 12, col: '#7c3aed' },
      { label: '脑桥/延髓·脑神经核', px: 74.5, py: 66.0, lx: 60, ly: 88, col: '#dc2626', r: 15 },
      { label: '迷走神经(X)中枢', px: 77.5, py: 75.0, lx: 85, ly: 88, col: '#0f766e', r: 14 }
    ], '', '#ffffff');
  }

  // ===================== 二、10 组脊神经根（C5–S4）精准体表皮节局部特写图 =====================
  const ROOT_ZOOM_MAP = {
    'C5': { crop: [49, 14, 24, 44], px: 57.0, py: 26.0, col: '#0284c7', label: 'C5 肩外侧/上臂外' },
    'C6': { crop: [49, 20, 24, 44], px: 54.0, py: 48.0, col: '#0284c7', label: 'C6 拇指与食指侧' },
    'C7': { crop: [49, 22, 24, 44], px: 53.5, py: 52.5, col: '#dc2626', label: 'C7 中指区(最高发)' },
    'C8': { crop: [49, 22, 24, 44], px: 55.2, py: 52.0, col: '#7c3aed', label: 'C8 无名指与小指' },
    'T1': { crop: [49, 18, 24, 44], px: 57.5, py: 38.0, col: '#0f766e', label: 'T1 上臂/前臂内侧' },
    'L2-L3': { crop: [52, 42, 22, 46], px: 60.5, py: 58.0, col: '#d97706', label: 'L2-L3 大腿前内侧' },
    'L4': { crop: [52, 50, 22, 46], px: 61.2, py: 78.0, col: '#d97706', label: 'L4 小腿内侧至内踝' },
    'L5': { crop: [52, 52, 22, 46], px: 59.0, py: 82.0, col: '#dc2626', label: 'L5 小腿外侧/足背大趾' },
    'S1': { crop: [74, 46, 22, 50], px: 82.0, py: 81.0, col: '#be185d', label: 'S1 腿后外侧/足底小趾' },
    'S2-S4': { crop: [74, 38, 22, 42], px: 84.5, py: 52.0, col: '#dc2626', label: 'S2-S4 会阴马鞍区(急诊!)' }
  };

  function renderSpinalRootZoom(rootObj) {
    const cfg = ROOT_ZOOM_MAP[rootObj && rootObj.root] || ROOT_ZOOM_MAP['C7'];
    return buildZoomCard({
      imgSrc: './assets/images/rehab-neuro-cns-dermatomes.jpg',
      crop: cfg.crop,
      px: cfg.px,
      py: cfg.py,
      col: cfg.col,
      topBadge: `${rootObj.root} 体表皮节定位`,
      tagLabel: cfg.label,
      footTip: '🎨 精准体表麻木皮节高亮 · 点图放大',
      aspect: '5 / 6',
      zoomKey: `root:${rootObj.root}`
    });
  }

  // ===================== 三、六大周围神经：左卡压解剖特写 × 右真人神经滑行实拍示范 =====================
  const PNS_VISUAL_MAP = {
    'pns-median': {
      anat: { imgSrc: './assets/images/rehab-neuro-peripheral-entrapment.jpg', crop: [68, 12, 29, 36], px: 87.5, py: 38.5, col: '#dc2626', topBadge: '腕管/旋前圆肌卡压点', tagLabel: '正中神经卡压', aspect: '16 / 10' },
      real: { imgSrc: './assets/images/rehab-real-nerve-flossing.jpg', crop: [50, 0, 50, 49], px: 72, py: 20, col: '#0f766e', topBadge: '真人示范 · 正中神经滑行', tagLabel: '', noDot: true, aspect: '16 / 10' }
    },
    'pns-ulnar': {
      anat: { imgSrc: './assets/images/rehab-neuro-peripheral-entrapment.jpg', crop: [64, 14, 30, 35], px: 76.2, py: 38.0, col: '#ea580c', topBadge: '肘管 / 腕尺管卡压点', tagLabel: '尺神经肘管', aspect: '16 / 10' },
      real: { imgSrc: './assets/images/rehab-real-nerve-flossing.jpg', crop: [0, 50, 49, 50], px: 25, py: 72, col: '#0f766e', topBadge: '真人示范 · 尺神经“眼镜式”', tagLabel: '', noDot: true, aspect: '16 / 10' }
    },
    'pns-radial': {
      anat: { imgSrc: './assets/images/rehab-muscles-arm-forearm.jpg', crop: [64, 6, 30, 56], px: 78.5, py: 35.0, col: '#7c3aed', topBadge: '桡神经沟 / 旋后肌管', tagLabel: '桡神经通道', aspect: '16 / 10' },
      real: { imgSrc: './assets/images/rehab-real-nerve-flossing.jpg', crop: [50, 50, 50, 50], px: 75, py: 74, col: '#0f766e', topBadge: '真人示范 · 桡神经肩内旋滑行', tagLabel: '', noDot: true, aspect: '16 / 10' }
    },
    'pns-brachial-tos': {
      anat: { imgSrc: './assets/images/rehab-neuro-peripheral-entrapment.jpg', crop: [51, 6, 30, 42], px: 60.5, py: 25.0, col: '#dc2626', topBadge: '斜角肌/肋锁/胸小肌三隘口', tagLabel: '臂丛胸廓出口', aspect: '16 / 10' },
      real: { imgSrc: './assets/images/rehab-real-upper-posture.jpg', crop: [0, 0, 50, 50], px: 25, py: 25, col: '#0f766e', topBadge: '真人示范 · 胸小肌开胸减压', tagLabel: '', noDot: true, aspect: '16 / 10' }
    },
    'pns-sciatic': {
      anat: { imgSrc: './assets/images/rehab-neuro-peripheral-entrapment.jpg', crop: [52, 51, 24, 44], px: 62.5, py: 75.5, col: '#dc2626', topBadge: '梨状肌下孔 · 坐骨神经', tagLabel: '坐骨神经卡压', aspect: '16 / 10' },
      real: { imgSrc: './assets/images/rehab-real-nerve-flossing.jpg', crop: [0, 0, 49, 49], px: 25, py: 25, col: '#0f766e', topBadge: '真人示范 · 坐姿坐骨神经滑行', tagLabel: '', noDot: true, aspect: '16 / 10' }
    },
    'pns-femoral-peroneal': {
      anat: { imgSrc: './assets/images/rehab-neuro-peripheral-entrapment.jpg', crop: [75, 51, 23, 44], px: 86.2, py: 74.0, col: '#ea580c', topBadge: '腓骨头外侧 · 腓总神经', tagLabel: '腓总神经卡压', aspect: '16 / 10' },
      real: { imgSrc: './assets/images/rehab-muscles-leg-foot.jpg', crop: [6, 6, 30, 62], px: 14.5, py: 28.0, col: '#0284c7', topBadge: '解剖对照 · 腓总绕腓骨颈', tagLabel: '防垂足保护区', aspect: '16 / 10' }
    }
  };

  function renderPeripheralNerveDual(pn) {
    const cfg = PNS_VISUAL_MAP[pn && pn.id] || PNS_VISUAL_MAP['pns-median'];
    return `
      <div class="nsv-pns-dual">
        ${buildZoomCard({ ...cfg.anat, footTip: '⚡ 卡压隘口解剖定位', zoomKey: `pns-a:${pn.id}` })}
        ${buildZoomCard({ ...cfg.real, footTip: '🧍 神经滑行动作对照', zoomKey: `pns-r:${pn.id}` })}
      </div>
    `;
  }

  // ===================== 四、中枢神经康复 4 大专篇 & 迷走神经 5 步专属高清标注图 =====================
  function renderCentralModuleVisual(modId) {
    if (modId === 'cns-stroke') {
      return `
        <div class="netter-skel-two" style="margin-bottom:16px;">
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar"><strong>🧠 大脑运动皮层 × 语言/感觉区功能定位图</strong><span>左脑受损常致右侧偏瘫与失语</span></div>
            ${renderBrainCranialAtlas()}
          </div>
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar"><strong>⚡ 锥体束延髓交叉 × 神经重塑传导通路</strong><span>高重复任务导向训练驱动皮层重建</span></div>
            ${renderNeuroCnsAtlas()}
          </div>
        </div>
      `;
    }
    if (modId === 'cns-sci') {
      return `
        <div class="netter-atlas-frame" style="margin-bottom:16px;">
          <div class="netter-frame-bar"><strong>🦴 脊髓节段水平（颈/胸/腰/骶）× 神经根压迫与 ASIA 分级解剖对照</strong><span>损伤平面越高，影响功能范围越广</span></div>
          ${buildAnnotatedPlate('./assets/images/west-rehab-spine-fascia.jpg', [
            { label: 'C1–C7 颈髓(四肢/膈肌)', px: 19.0, py: 13.0, lx: 8, ly: 13, col: '#2563eb' },
            { label: 'T1–T12 胸髓(躯干/呼吸)', px: 21.0, py: 36.0, lx: 8, ly: 36, col: '#0f766e' },
            { label: 'L1–L5 腰髓(下肢站走)', px: 20.0, py: 64.0, lx: 8, ly: 64, col: '#d97706' },
            { label: 'S1–S5 骶髓(二便鞍区)', px: 22.0, py: 82.0, lx: 8, ly: 84, col: '#7c3aed' },
            { label: '正常完整椎管与神经根', px: 50.0, py: 26.0, lx: 64, ly: 18, col: '#059669' },
            { label: '严重受压/髓核压迫脊髓', px: 54.0, py: 70.0, lx: 65, ly: 76, col: '#dc2626', r: 16 }
          ], '', '#ffffff')}
        </div>
      `;
    }
    if (modId === 'cns-parkinson-facial-vestibular') {
      return `
        <div class="netter-skel-two" style="margin-bottom:16px;">
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar"><strong>🧠 基底节黑质 × 小脑平衡 × 脑桥前庭/面神经核</strong><span>帕金森 LSVT BIG 与前庭耳石症核心中枢</span></div>
            ${buildAnnotatedPlate('./assets/images/west-neuro-brain.jpg', [
              { label: '基底节/黑质(帕金森核心)', px: 72.0, py: 47.0, lx: 58, ly: 16, col: '#7c3aed', r: 16 },
              { label: '小脑(步态共济平衡)', px: 83.0, py: 63.0, lx: 84, ly: 20, col: '#059669', r: 16 },
              { label: '脑桥·面神经(VII)与前庭核(VIII)', px: 74.5, py: 63.0, lx: 58, ly: 82, col: '#dc2626', r: 15 },
              { label: '额叶运动启动区(大幅度发令)', px: 19.0, py: 32.0, lx: 12, ly: 16, col: '#2563eb' }
            ], '', '#ffffff')}
          </div>
          <div class="netter-atlas-frame">
            <div class="netter-frame-bar"><strong>🙂 周围性面瘫（贝尔面瘫）面部表情肌解剖对照</strong><span>额纹消失+闭眼露白 = 周围性；仅口角歪 = 急查卒中</span></div>
            ${buildAnnotatedPlate('./assets/images/rehab-muscles-head-neck.jpg', [
              { label: '额肌(周围面瘫额纹消失)', px: 34.5, py: 18.0, lx: 46, ly: 14, col: '#dc2626' },
              { label: '眼轮匝肌(闭眼不全)', px: 37.5, py: 32.0, lx: 48, ly: 30, col: '#ea580c' },
              { label: '口轮匝肌/颊肌(口角歪斜)', px: 38.0, py: 48.0, lx: 48, ly: 48, col: '#0284c7' },
              { label: '面神经出茎乳孔(耳后防受凉)', px: 25.5, py: 41.0, lx: 11, ly: 34, col: '#7c3aed', r: 15 }
            ])}
          </div>
        </div>
      `;
    }
    // cns-motor-control-pain
    return `
      <div class="netter-atlas-frame" style="margin-bottom:16px;">
        <div class="netter-frame-bar"><strong>🔥 慢性痛中枢敏化（PNE）× 脊髓“痛觉闸门”与大脑下行抑制通路图解</strong><span>理解“疼痛不等于组织继续受损”，用分级暴露把警报阈值降回正常</span></div>
        ${buildAnnotatedPlate('./assets/images/rehab-neuro-cns-dermatomes.jpg', [
          { label: '大脑前额叶/岛叶(下行镇痛总阀)', px: 25.0, py: 18.0, lx: 38, ly: 14, col: '#0f766e', r: 18 },
          { label: '脑干 PAG 下行抑制通路(释放内啡肽)', px: 25.0, py: 40.0, lx: 38, ly: 40, col: '#0284c7', r: 15 },
          { label: '脊髓背角痛觉放大器(中枢敏化点)', px: 25.0, py: 68.0, lx: 38, ly: 68, col: '#dc2626', r: 16 },
          { label: '全身痛觉警报过度泛化区', px: 62.5, py: 42.0, lx: 76, ly: 38, col: '#ea580c', r: 22 }
        ])}
      </div>
    `;
  }

  function renderVagusVisual() {
    return `
      <div class="netter-skel-two" style="margin-bottom:14px;">
        <div class="netter-atlas-frame">
          <div class="netter-frame-bar"><strong>🌿 迷走神经（第 X 脑神经）脑干延髓起源与腹侧安全核团</strong><span>耳屏迷走耳支 / 咽喉哼鸣 / 眼动减压直连延髓</span></div>
          ${buildAnnotatedPlate('./assets/images/west-neuro-brain.jpg', [
            { label: '前额叶(安全认知评估)', px: 16.0, py: 42.0, lx: 10, ly: 18, col: '#0284c7' },
            { label: '边缘系统/杏仁核(战逃警报)', px: 71.0, py: 48.0, lx: 58, ly: 18, col: '#ea580c', r: 15 },
            { label: '延髓迷走神经核(腹侧安全总开关)', px: 77.0, py: 74.0, lx: 60, ly: 82, col: '#0f766e', r: 18 }
          ], '', '#ffffff')}
        </div>
        <div class="netter-atlas-frame">
          <div class="netter-frame-bar"><strong>🫁 迷走神经下行支配心肺与膈肌（慢呼气降心率解剖底座）</strong><span>吸 4 秒、呼 6–8 秒拉动膈肌机械激活迷走刹车</span></div>
          ${buildAnnotatedPlate('./assets/images/rehab-muscles-core-spine.jpg', [
            { label: '膈肌穹顶(迷走核心机械感应器)', px: 30.5, py: 29.0, lx: 46, ly: 20, col: '#0f766e', r: 20 },
            { label: '腹横肌 360° 慢呼气收拢', px: 36.5, py: 44.0, lx: 46, ly: 44, col: '#0284c7', r: 18 },
            { label: '胸腰交感链区(放松背部降紧张)', px: 76.0, py: 46.0, lx: 82, ly: 46, col: '#7c3aed', r: 16 }
          ])}
        </div>
      </div>
    `;
  }

  // ===================== 五、国际九大康复流派专属写实解剖特写卡图 =====================
  const SCHOOL_VISUAL_MAP = {
    'school-anatomy-trains': { imgSrc: './assets/images/west-rehab-spine-fascia.jpg', crop: [66, 2, 32, 96], px: 81.5, py: 46.0, col: '#0284c7', topBadge: '12条肌筋膜链', tagLabel: '全身后表筋膜链' },
    'school-stecco-fm': { imgSrc: './assets/images/west-anatomy-musculoskeletal.jpg', crop: [18, 16, 28, 76], px: 30.0, py: 42.0, col: '#7c3aed', topBadge: '深筋膜协调中心 CC', tagLabel: '透明质酸致密点' },
    'school-janda': { imgSrc: './assets/images/rehab-muscles-shoulder-back.jpg', crop: [4, 16, 44, 72], px: 16.5, py: 48.0, col: '#dc2626', topBadge: '上下交叉失衡模型', tagLabel: '胸小肌短缩' },
    'school-dns': { imgSrc: './assets/images/rehab-muscles-core-spine.jpg', crop: [6, 12, 42, 74], px: 30.5, py: 32.0, col: '#0f766e', topBadge: '360° 腹内压圆柱', tagLabel: '膈肌与腹横肌' },
    'school-pnf-met': { imgSrc: './assets/images/rehab-muscles-arm-forearm.jpg', crop: [9, 8, 34, 78], px: 24.0, py: 34.0, col: '#ea580c', topBadge: '螺旋对角 × 交互抑制', tagLabel: '神经肌肉促通' },
    'school-mulligan': { imgSrc: './assets/images/west-sports-joint-rehab.jpg', crop: [36, 16, 38, 70], px: 50.0, py: 42.0, col: '#0284c7', topBadge: 'MWM 无痛关节滑动', tagLabel: '纠正骨对位' },
    'school-mckenzie': { imgSrc: './assets/images/west-rehab-spine-fascia.jpg', crop: [34, 48, 32, 48], px: 53.0, py: 70.0, col: '#dc2626', topBadge: 'MDT 髓核向心化', tagLabel: '减压神经根' },
    'school-schroth': { imgSrc: './assets/images/west-rehab-spine-fascia.jpg', crop: [6, 4, 26, 92], px: 20.0, py: 40.0, col: '#0f766e', topBadge: 'PSSE 三维脊柱矫正', tagLabel: '去旋转定向呼吸' },
    'school-pri': { imgSrc: './assets/images/rehab-muscles-core-spine.jpg', crop: [16, 8, 32, 62], px: 32.0, py: 29.0, col: '#7c3aed', topBadge: '还原 ZOA 肋骨对合区', tagLabel: '左/右膈肌不对称' }
  };

  function renderSchoolCardVisual(schoolId) {
    const cfg = SCHOOL_VISUAL_MAP[schoolId] || SCHOOL_VISUAL_MAP['school-anatomy-trains'];
    return buildZoomCard({
      ...cfg,
      footTip: '🏛️ 核心解剖定位 · 点图放大',
      aspect: '4 / 5',
      zoomKey: `school:${schoolId}`
    });
  }

  // ===================== 六、FMS 7 项评估专属真人实拍 / 解剖力线特写卡图 =====================
  const FMS_VISUAL_MAP = {
    'fms-deep-squat': { imgSrc: './assets/images/rehab-real-lower-limb.jpg', crop: [50, 0, 50, 49], px: 78, py: 25, col: '#0f766e', topBadge: '下肢屈膝与胸椎链', noDot: true },
    'fms-hurdle-step': { imgSrc: './assets/images/rehab-muscles-hip-thigh.jpg', crop: [55, 2, 40, 62], px: 84.0, py: 17.5, col: '#0284c7', topBadge: '单腿稳盆臀中肌', tagLabel: '防骨盆下坠' },
    'fms-inline-lunge': { imgSrc: './assets/images/rehab-muscles-hip-thigh.jpg', crop: [7, 4, 40, 74], px: 19.5, py: 22.0, col: '#ea580c', topBadge: '剪刀步髋屈伸稳定', tagLabel: '髂腰肌与股四头' },
    'fms-shoulder-mobility': { imgSrc: './assets/images/rehab-muscles-shoulder-back.jpg', crop: [50, 12, 46, 74], px: 83.2, py: 42.0, col: '#dc2626', topBadge: '双肩内外旋+胸椎', tagLabel: '肩袖灵活度' },
    'fms-aslr': { imgSrc: './assets/images/rehab-real-nerve-flossing.jpg', crop: [0, 0, 49, 49], px: 25, py: 25, col: '#7c3aed', topBadge: '主动直腿抬高链', noDot: true },
    'fms-trunk-pushup': { imgSrc: './assets/images/rehab-real-core-lumbar.jpg', crop: [50, 0, 50, 49], px: 75, py: 25, col: '#0f766e', topBadge: '核心抗伸展刚性', noDot: true },
    'fms-rotary-stability': { imgSrc: './assets/images/rehab-real-core-lumbar.jpg', crop: [0, 50, 49, 50], px: 25, py: 75, col: '#0284c7', topBadge: '对角抗旋鸟狗链', noDot: true }
  };

  function renderFmsCardVisual(fmsId) {
    const cfg = FMS_VISUAL_MAP[fmsId] || FMS_VISUAL_MAP['fms-deep-squat'];
    return buildZoomCard({
      ...cfg,
      footTip: '📐 动作力线对照 · 点图放大',
      aspect: '16 / 10',
      zoomKey: `fms:${fmsId}`
    });
  }

  // 供灯箱点击放大任意特写/标注图
  function renderLightboxByKey(key) {
    if (!key) return null;
    if (key === 'plate:cns') return { title: '中枢神经传导通路 × 31 对脊神经皮节中文引线图', svgHtml: renderNeuroCnsAtlas() };
    if (key === 'plate:pns') return { title: '全身周围神经走形 × 六大卡压隘口中文引线图', svgHtml: renderNeuroPnsAtlas() };
    if (key === 'plate:brain') return { title: '大脑四大叶功能区 × 脑干 12 对脑神经起源图', svgHtml: renderBrainCranialAtlas() };
    if (key.startsWith('root:')) {
      const r = key.slice(5);
      return { title: `${r} 脊神经根体表皮节精准高亮定位`, svgHtml: renderSpinalRootZoom({ root: r }) };
    }
    if (key.startsWith('pns-a:') || key.startsWith('pns-r:')) {
      const id = key.slice(6);
      const cfg = PNS_VISUAL_MAP[id];
      if (!cfg) return null;
      const part = key.startsWith('pns-a:') ? cfg.anat : cfg.real;
      return { title: part.topBadge || '周围神经松动解剖与真人示范', svgHtml: buildZoomCard({ ...part, footTip: '高精医学图谱全屏预览' }) };
    }
    if (key.startsWith('school:')) {
      const id = key.slice(7);
      return { title: '国际康复流派核心解剖图解', svgHtml: renderSchoolCardVisual(id) };
    }
    if (key.startsWith('fms:')) {
      const id = key.slice(4);
      return { title: 'FMS 动作筛查力线图解', svgHtml: renderFmsCardVisual(id) };
    }
    return null;
  }

  window.NEURO_SCHOOL_VISUALS = {
    renderNeuroCnsAtlas,
    renderNeuroPnsAtlas,
    renderBrainCranialAtlas,
    renderSpinalRootZoom,
    renderPeripheralNerveDual,
    renderCentralModuleVisual,
    renderVagusVisual,
    renderSchoolCardVisual,
    renderFmsCardVisual,
    renderLightboxByKey
  };
})();
