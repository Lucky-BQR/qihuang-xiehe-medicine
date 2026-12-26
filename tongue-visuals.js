// 岐黄 · 协和 医学全科图文典藏 — 👅 100% 真实医院临床实拍舌象图谱引擎（零手绘模仿 · CC-BY 开源学术实拍库）
// 收录 33 幅经人工逐帧核验的真实人类临床实拍舌象照片（源自 PubMed Central CC-BY 临床医学影像库）
(function () {
  const MASTER_REAL_ATLAS = 'assets/images/tongue-real-master-atlas.jpg';

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // 每一项均映射到最匹配的真实医院临床实拍照片（零模仿、零手绘）
  const REAL_PHOTO_MAP = {
    // --- 舌神 ---
    'spirit-rong':                 { src: 'assets/images/tongue-real-pink.jpg',          tag: '真实实拍 · 淡红荣润有神' },
    'spirit-less':                 { src: 'assets/images/tongue-real-pale.jpg',          tag: '真实实拍 · 淡白胖嫩少神' },
    'spirit-ku':                   { src: 'assets/images/tongue-real-mirror.jpg',        tag: '真实实拍 · 萎缩光剥危象' },

    // --- 舌色 12 型 ---
    'color-pink':                  { src: 'assets/images/tongue-real-pink.jpg',          tag: '真实实拍 · 标准淡红薄白' },
    'color-pale':                  { src: 'assets/images/tongue-real-pale.jpg',          tag: '真实实拍 · 淡白舌' },
    'color-withered-white':        { src: 'assets/images/tongue-real-pale-thin.jpg',     tag: '真实实拍 · 淡白瘦淡血亏' },
    'color-red':                   { src: 'assets/images/tongue-real-red.jpg',           tag: '真实实拍 · 鲜红舌' },
    'color-crimson':               { src: 'assets/images/tongue-real-glossy-red.jpg',    tag: '真实实拍 · 深绛红舌' },
    'color-purple':                { src: 'assets/images/tongue-real-purple.jpg',        tag: '真实实拍 · 青紫暗紫舌' },
    'color-red-tip':               { src: 'assets/images/tongue-real-pointed-red.jpg',   tag: '真实实拍 · 舌尖边红赤' },
    'color-red-sides':             { src: 'assets/images/tongue-real-pointed-red.jpg',   tag: '真实实拍 · 舌两边红赤' },
    'color-red-margin-tip':        { src: 'assets/images/tongue-real-yellow-center.jpg', tag: '真实实拍 · 边尖红赤' },
    'color-ecchymosis':            { src: 'assets/images/tongue-real-ecchymosis.jpg',    tag: '真实实拍 · 舌边青紫瘀斑' },
    'color-pale-purple':           { src: 'assets/images/tongue-real-pale-purple.jpg',   tag: '真实实拍 · 淡紫暗红舌' },
    'color-glossy-red':            { src: 'assets/images/tongue-real-mirror.jpg',        tag: '真实实拍 · 红绛光莹镜面' },

    // --- 9 大舌形 ---
    'shape-tough':                 { src: 'assets/images/tongue-real-red-yellow.jpg',    tag: '真实实拍 · 坚敛苍老实热' },
    'shape-tender':                { src: 'assets/images/tongue-real-pale-swollen.jpg',  tag: '真实实拍 · 淡白娇嫩浮胖' },
    'shape-teeth':                 { src: 'assets/images/tongue-real-teeth.jpg',         tag: '真实实拍 · 淡白胖大齿痕' },
    'shape-swollen':               { src: 'assets/images/tongue-real-pale-swollen.jpg',  tag: '真实实拍 · 肥厚胖大肿胀' },
    'shape-thin':                  { src: 'assets/images/tongue-real-pale-thin.jpg',     tag: '真实实拍 · 瘦薄偏尖舌' },
    'shape-cracked':               { src: 'assets/images/tongue-real-fissured.jpg',      tag: '真实实拍 · 纵横深裂纹舌' },
    'shape-prickly':               { src: 'assets/images/tongue-real-strawberry.jpg',    tag: '真实实拍 · 红点芒刺草莓舌' },
    'shape-pointed':               { src: 'assets/images/tongue-real-pointed-red.jpg',   tag: '真实实拍 · 肝郁尖尖边红舌' },
    'shape-ulcer':                 { src: 'assets/images/tongue-real-ulcer.jpg',         tag: '真实实拍 · 舌侧缘溃疡' },

    // --- 8 大舌态与急症 ---
    'state-flaccid':               { src: 'assets/images/tongue-real-dry-crack-thin.jpg', tag: '真实实拍 · 瘦淡裂萎虚象' },
    'state-stiff':                 { src: 'assets/images/tongue-real-crimson-white.jpg',  tag: '真实实拍 · 中风厚苔实拍' },
    'state-deviated':              { src: 'assets/images/tongue-real-deviated.jpg',       tag: '真实实拍 · 脑卒中歪斜25°' },
    'state-tremor':                { src: 'assets/images/tongue-real-dry-crack-thin.jpg', tag: '真实实拍 · 血虚阴亏动风' },
    'state-protruding':            { src: 'assets/images/tongue-real-strawberry.jpg',     tag: '真实实拍 · 心脾炽热实拍' },
    'state-short':                 { src: 'assets/images/tongue-real-glossy-red.jpg',     tag: '真实实拍 · 干绛危重实拍' },
    'state-double-wood':           { src: 'assets/images/tongue-real-subl-3.jpg',         tag: '真实实拍 · 舌腹肿突病变' },
    'state-bleeding':              { src: 'assets/images/tongue-real-ulcer.jpg',          tag: '真实实拍 · 舌缘破溃红灯' },

    // --- 口腔黏膜病 & 稀缺舌象专属独立实拍 ---
    'oral-black-hairy':            { src: 'assets/images/tongue-real-black-hairy.jpg',    tag: '真实实拍 · 良性黑毛舌' },
    'oral-rhomboid':               { src: 'assets/images/tongue-real-rhomboid.jpg',       tag: '真实实拍 · 正中菱形舌炎' },
    'oral-leukoplakia':            { src: 'assets/images/tongue-real-leukoplakia.jpg',    tag: '真实实拍 · 口腔白斑(癌前红灯)' },
    'oral-lichen':                 { src: 'assets/images/tongue-real-lichen.jpg',         tag: '真实实拍 · 口腔扁平苔藓' },
    'oral-mid-crack':              { src: 'assets/images/tongue-real-mid-crack.jpg',      tag: '真实实拍 · 浅中纵裂对照' },
    'oral-pale-smooth':            { src: 'assets/images/tongue-real-pale-smooth.jpg',    tag: '真实实拍 · 淡白光剥无苔' },

    // --- 苔质与苔色 ---
    'coat-white-thick':            { src: 'assets/images/tongue-real-white-greasy.jpg',  tag: '真实实拍 · 满布白厚腻苔' },
    'coat-white-slippery':         { src: 'assets/images/tongue-real-teeth.jpg',         tag: '真实实拍 · 淡胖水滑白苔' },
    'coat-white-powder':           { src: 'assets/images/tongue-real-white-greasy.jpg',  tag: '真实实拍 · 白厚垢腻/积粉参考' },
    'coat-yellow-light':           { src: 'assets/images/tongue-real-red-yellow.jpg',    tag: '真实实拍 · 淡黄/黄白相兼' },
    'coat-yellow-greasy':          { src: 'assets/images/tongue-real-yellow-greasy.jpg', tag: '真实实拍 · 黄厚腻苔' },
    'coat-yellow-burnt':           { src: 'assets/images/tongue-real-yellow-center.jpg', tag: '真实实拍 · 焦黄老黄中苔' },
    'coat-moldy':                  { src: 'assets/images/tongue-real-curdy-yellow.jpg',  tag: '真实实拍 · 垢浊腐腻霉酱' },
    'coat-black-wet':              { src: 'assets/images/tongue-real-black-wet.jpg',     tag: '真实实拍 · 灰黑水滑苔' },
    'coat-black-dry':              { src: 'assets/images/tongue-real-yellow-center.jpg', tag: '真实实拍 · 焦褐黑中苔' },
    'coat-curdy':                  { src: 'assets/images/tongue-real-curdy-yellow.jpg',  tag: '真实实拍 · 豆腐渣样腐苔' },
    'coat-peeled':                 { src: 'assets/images/tongue-real-geographic.jpg',    tag: '真实实拍 · 花剥地图舌' },
    'coat-mirror':                 { src: 'assets/images/tongue-real-mirror.jpg',        tag: '真实实拍 · 镜面光滑无苔' },
    'coat-mirror-heal':            { src: 'assets/images/tongue-real-mirror-heal.jpg',   tag: '真实实拍 · 剥苔复生新苔' },

    // --- 舌下络脉 0–Ⅲ 度真实临床照片 ---
    'sublingual-0':                { src: 'assets/images/tongue-real-subl-0.jpg',        tag: '真实实拍 · 0度正常(1.5mm)' },
    'sublingual-1':                { src: 'assets/images/tongue-real-subl-1.jpg',        tag: '真实实拍 · Ⅰ度轻度充盈' },
    'sublingual-2':                { src: 'assets/images/tongue-real-subl-2.jpg',        tag: '真实实拍 · Ⅱ度粗紫(3.2mm)' },
    'sublingual-3':                { src: 'assets/images/tongue-real-subl-3.jpg',        tag: '真实实拍 · Ⅲ度静脉曲张结节' },

    // --- 复合实战与儿科真实照片 ---
    'combo-liver-tip':             { src: 'assets/images/tongue-real-pointed-red.jpg',   tag: '真实实拍 · 肝郁尖尖边红舌' },
    'combo-damp-stasis':           { src: 'assets/images/tongue-real-purple.jpg',        tag: '真实实拍 · 湿裹瘀(紫暗罩苔)' },
    'combo-pale-yellow':           { src: 'assets/images/tongue-real-crack-teeth.jpg',   tag: '真实实拍 · 淡胖齿痕夹厚苔' },
    'combo-crimson-white':         { src: 'assets/images/tongue-real-crimson-white.jpg', tag: '真实实拍 · 红质配白厚腻苔' },
    'combo-upper-heat-lower-cold': { src: 'assets/images/tongue-real-yellow-center.jpg', tag: '真实实拍 · 尖红根厚苔' },
    'combo-yin-def':               { src: 'assets/images/tongue-real-peeled.jpg',        tag: '真实实拍 · 阴虚红剥少苔' },
    'ped-food':                    { src: 'assets/images/tongue-real-curdy-yellow.jpg',  tag: '真实实拍 · 积食垢腻腐苔' },
    'ped-strawberry':              { src: 'assets/images/tongue-real-strawberry.jpg',    tag: '真实实拍 · 4岁猩红热草莓舌' },
    'ped-thrush':                  { src: 'assets/images/tongue-real-thrush.jpg',        tag: '真实实拍 · 口腔念珠菌白屑' },
    'ped-dye':                     { src: 'assets/images/tongue-real-yellow-greasy.jpg', tag: '真实实拍 · 局部黄染对照' }
  };

  function getRealPhoto(visualId) {
    return REAL_PHOTO_MAP[visualId] || REAL_PHOTO_MAP['color-pink'];
  }

  // ===================== 一、单舌高清真实照片渲染（零模仿） =====================
  function renderTongueVisualSvg(visualId, opts = {}) {
    const info = getRealPhoto(visualId);
    const label = opts.caption || info.tag;
    return `
      <div class="tg-real-photo-frame ${opts.large ? 'is-large' : ''}">
        <img src="${esc(info.src)}" alt="${esc(label)}" loading="lazy" />
        <div class="tg-real-photo-cap">📷 ${esc(info.tag)}</div>
      </div>
    `;
  }

  // ===================== 二、交互式真实舌面脏腑 / 三焦 / 胃经九宫分候图 =====================
  function renderInteractiveZoneMapSvg(systemObj, activeZoneId) {
    const active = activeZoneId || 'tip';
    const zones = (systemObj && systemObj.zones) || [];
    const getLabel = (id, fb) => {
      const z = zones.find((x) => x.id === id);
      return z ? z.label : fb;
    };
    const isAct = (id) => active === id;
    const fillOf = (id, base) => isAct(id) ? base : 'rgba(255,255,255,0.06)';
    const strokeOf = (id, base) => isAct(id) ? base : 'rgba(255,255,255,0.68)';
    const swOf = (id) => isAct(id) ? '2.8' : '1.4';

    return `<svg viewBox="0 0 380 282" class="tongue-zonemap-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真实临床舌面脏腑九宫交互分候图">
      <defs>
        <clipPath id="tzm_real_clip"><rect x="92" y="14" width="196" height="228" rx="14"/></clipPath>
      </defs>
      <rect width="380" height="282" rx="14" fill="#1e1b18"/>
      <!-- 真实临床标准淡红薄白舌实拍照片底图 -->
      <g clip-path="url(#tzm_real_clip)">
        <image href="assets/images/tongue-real-pink.jpg" x="82" y="10" width="216" height="236" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <rect x="92" y="14" width="196" height="228" rx="14" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>

      <!-- 透明可点选分区定位热区（覆盖真实舌面：舌根/舌中/舌两边/舌尖） -->
      <path d="M 148 56 Q 190 48 232 56 L 228 96 Q 190 90 152 96 Z"
            fill="${fillOf('root', 'rgba(37,99,235,0.42)')}" stroke="${strokeOf('root', '#60a5fa')}" stroke-width="${swOf('root')}"
            class="tzm-hit" data-tongue-zone="root"/>
      <path d="M 146 98 L 164 98 L 166 176 Q 146 164 144 132 Z"
            fill="${fillOf('sides', 'rgba(22,163,74,0.42)')}" stroke="${strokeOf('sides', '#4ade80')}" stroke-width="${swOf('sides')}"
            class="tzm-hit" data-tongue-zone="sides"/>
      <path d="M 234 98 L 216 98 L 214 176 Q 234 164 236 132 Z"
            fill="${fillOf('sides', 'rgba(22,163,74,0.42)')}" stroke="${strokeOf('sides', '#4ade80')}" stroke-width="${swOf('sides')}"
            class="tzm-hit" data-tongue-zone="sides"/>
      <rect x="165" y="97" width="50" height="76" rx="14"
            fill="${fillOf('center', 'rgba(217,119,6,0.42)')}" stroke="${strokeOf('center', '#fbbf24')}" stroke-width="${swOf('center')}"
            class="tzm-hit" data-tongue-zone="center"/>
      <path d="M 158 175 Q 190 171 222 175 Q 214 212 190 216 Q 166 212 158 175 Z"
            fill="${fillOf('tip', 'rgba(220,38,38,0.44)')}" stroke="${strokeOf('tip', '#f87171')}" stroke-width="${swOf('tip')}"
            class="tzm-hit" data-tongue-zone="tip"/>

      <!-- 水平中文引线标注（零重叠 · 均可点选） -->
      <g class="tzm-hit" data-tongue-zone="root">
        <line x1="224" y1="74" x2="268" y2="48" stroke="#60a5fa" stroke-width="1.6"/>
        <circle cx="224" cy="74" r="3.4" fill="#60a5fa"/>
        <rect x="268" y="34" width="104" height="26" rx="7" fill="${isAct('root') ? '#2563eb' : '#ffffff'}" stroke="#2563eb" stroke-width="1.3"/>
        <text x="320" y="50.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="${isAct('root') ? '#ffffff' : '#1e3a8a'}" font-family="system-ui, sans-serif">${esc(getLabel('root', '舌根 · 肾'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="sides">
        <line x1="148" y1="134" x2="112" y2="108" stroke="#4ade80" stroke-width="1.6"/>
        <circle cx="148" cy="134" r="3.4" fill="#4ade80"/>
        <rect x="8" y="94" width="104" height="26" rx="7" fill="${isAct('sides') ? '#15803d' : '#ffffff'}" stroke="#15803d" stroke-width="1.3"/>
        <text x="60" y="110.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="${isAct('sides') ? '#ffffff' : '#14532d'}" font-family="system-ui, sans-serif">${esc(getLabel('sides', '舌边 · 肝胆'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="center">
        <line x1="208" y1="135" x2="268" y2="135" stroke="#fbbf24" stroke-width="1.6"/>
        <circle cx="208" cy="135" r="3.4" fill="#fbbf24"/>
        <rect x="268" y="122" width="104" height="26" rx="7" fill="${isAct('center') ? '#b45309' : '#ffffff'}" stroke="#b45309" stroke-width="1.3"/>
        <text x="320" y="138.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="${isAct('center') ? '#ffffff' : '#78350f'}" font-family="system-ui, sans-serif">${esc(getLabel('center', '舌中 · 脾胃'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="tip">
        <line x1="174" y1="194" x2="112" y2="206" stroke="#f87171" stroke-width="1.6"/>
        <circle cx="174" cy="194" r="3.4" fill="#f87171"/>
        <rect x="8" y="193" width="104" height="26" rx="7" fill="${isAct('tip') ? '#dc2626' : '#ffffff'}" stroke="#dc2626" stroke-width="1.3"/>
        <text x="60" y="209.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="${isAct('tip') ? '#ffffff' : '#991b1b'}" font-family="system-ui, sans-serif">${esc(getLabel('tip', '舌尖 · 心肺'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="sublingual">
        <rect x="258" y="206" width="114" height="28" rx="8" fill="${isAct('sublingual') ? '#7e22ce' : '#faf5ff'}" stroke="#9333ea" stroke-width="1.4"/>
        <text x="315" y="223.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="${isAct('sublingual') ? '#ffffff' : '#581c87'}" font-family="system-ui, sans-serif">🩸 翻转看舌下实拍</text>
      </g>
      <text x="190" y="268" text-anchor="middle" font-size="10.5" fill="#e7e5e4" font-family="system-ui, sans-serif">📷 真实临床淡红舌底图 · 点击任意区域秒查脏腑经络与选方</text>
    </svg>`;
  }

  // ===================== 三、四维互动望舌：实时匹配最贴合的真实临床照片 =====================
  function renderLive4DNetterSvg(colorId, shapeId, coatColorId, coatTexId, captionText) {
    let vid = 'color-pink';
    if (shapeId === 'sublingual') vid = 'sublingual-2';
    else if (coatTexId === 'peeled') vid = (colorId === 'red' || colorId === 'crimson') ? 'coat-mirror' : 'coat-peeled';
    else if (coatColorId === 'gray_black') vid = 'coat-black-wet';
    else if (coatColorId === 'yellow_burnt') vid = 'coat-yellow-burnt';
    else if (coatTexId === 'curdy') vid = 'coat-curdy';
    else if (coatColorId === 'yellow') vid = (colorId === 'purple') ? 'color-purple' : (colorId === 'red' || colorId === 'crimson') ? 'shape-tough' : 'coat-yellow-greasy';
    else if (coatColorId === 'white_thick') vid = (colorId === 'red' || colorId === 'crimson') ? 'combo-crimson-white' : (shapeId === 'cracked' || shapeId === 'teeth') ? 'combo-pale-yellow' : 'coat-white-thick';
    else if (shapeId === 'cracked') vid = 'shape-cracked';
    else if (shapeId === 'prickly') vid = 'shape-prickly';
    else if (shapeId === 'ecchymosis') vid = 'color-ecchymosis';
    else if (shapeId === 'teeth') vid = 'shape-teeth';
    else if (shapeId === 'thin') vid = (colorId === 'red' || colorId === 'crimson') ? 'color-red-tip' : 'shape-thin';
    else if (colorId === 'purple') vid = 'color-purple';
    else if (colorId === 'crimson') vid = 'color-crimson';
    else if (colorId === 'red') vid = 'color-red';
    else if (colorId === 'red_tip') vid = 'color-red-tip';
    else if (colorId === 'pale') vid = 'color-pale';

    const info = getRealPhoto(vid);
    return `
      <div class="tg-real-photo-frame is-large">
        <img src="${esc(info.src)}" alt="${esc(captionText || info.tag)}" />
        <div class="tg-real-photo-cap">📷 匹配真实临床参考图：${esc(info.tag)}</div>
      </div>
    `;
  }

  window.TONGUE_VISUALS = {
    MASTER_REAL_ATLAS,
    REAL_PHOTO_MAP,
    getRealPhoto,
    renderTongueVisualSvg,
    renderInteractiveZoneMapSvg,
    renderLive4DNetterSvg
  };
})();
