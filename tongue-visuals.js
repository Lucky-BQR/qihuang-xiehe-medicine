// 岐黄 · 协和 医学全科图文典藏 — 👅 真实医院临床实拍舌象引擎（清爽白净轻画框 · 零手绘模仿）
(function () {
  const MASTER_REAL_ATLAS = 'assets/images/tongue-real-master-atlas.jpg';

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const REAL_PHOTO_MAP = {
    'spirit-rong':                 { src: 'assets/images/tongue-real-pink.jpg',          tag: '淡红荣润有神' },
    'spirit-less':                 { src: 'assets/images/tongue-real-pale.jpg',          tag: '淡白胖嫩少神' },
    'spirit-ku':                   { src: 'assets/images/tongue-real-mirror.jpg',        tag: '萎缩光剥危象' },

    'color-pink':                  { src: 'assets/images/tongue-real-pink.jpg',          tag: '标准淡红薄白' },
    'color-pale':                  { src: 'assets/images/tongue-real-pale.jpg',          tag: '淡白舌' },
    'color-withered-white':        { src: 'assets/images/tongue-real-pale-thin.jpg',     tag: '淡白瘦淡血亏' },
    'color-red':                   { src: 'assets/images/tongue-real-red.jpg',           tag: '鲜红舌' },
    'color-crimson':               { src: 'assets/images/tongue-real-glossy-red.jpg',    tag: '深绛红舌' },
    'color-purple':                { src: 'assets/images/tongue-real-purple.jpg',        tag: '青紫暗紫舌' },
    'color-red-tip':               { src: 'assets/images/tongue-real-pointed-red.jpg',   tag: '舌尖边红赤' },
    'color-red-sides':             { src: 'assets/images/tongue-real-pointed-red.jpg',   tag: '舌两边红赤' },
    'color-red-margin-tip':        { src: 'assets/images/tongue-real-yellow-center.jpg', tag: '边尖红赤' },
    'color-ecchymosis':            { src: 'assets/images/tongue-real-ecchymosis.jpg',    tag: '舌边青紫瘀斑' },
    'color-pale-purple':           { src: 'assets/images/tongue-real-pale-purple.jpg',   tag: '淡紫暗红舌' },
    'color-glossy-red':            { src: 'assets/images/tongue-real-mirror.jpg',        tag: '红绛光莹镜面' },

    'shape-tough':                 { src: 'assets/images/tongue-real-red-yellow.jpg',    tag: '坚敛苍老实热' },
    'shape-tender':                { src: 'assets/images/tongue-real-pale-swollen.jpg',  tag: '淡白娇嫩浮胖' },
    'shape-teeth':                 { src: 'assets/images/tongue-real-teeth.jpg',         tag: '淡白胖大齿痕' },
    'shape-swollen':               { src: 'assets/images/tongue-real-pale-swollen.jpg',  tag: '肥厚胖大肿胀' },
    'shape-thin':                  { src: 'assets/images/tongue-real-pale-thin.jpg',     tag: '瘦薄偏尖舌' },
    'shape-cracked':               { src: 'assets/images/tongue-real-fissured.jpg',      tag: '纵横深裂纹舌' },
    'shape-prickly':               { src: 'assets/images/tongue-real-strawberry.jpg',    tag: '红点芒刺草莓舌' },
    'shape-pointed':               { src: 'assets/images/tongue-real-pointed-red.jpg',   tag: '肝郁尖尖边红舌' },
    'shape-ulcer':                 { src: 'assets/images/tongue-real-ulcer.jpg',         tag: '舌侧缘溃疡' },

    'state-flaccid':               { src: 'assets/images/tongue-real-dry-crack-thin.jpg', tag: '瘦淡裂萎虚象' },
    'state-stiff':                 { src: 'assets/images/tongue-real-crimson-white.jpg',  tag: '中风厚苔实拍' },
    'state-deviated':              { src: 'assets/images/tongue-real-deviated.jpg',       tag: '脑卒中歪斜25°' },
    'state-tremor':                { src: 'assets/images/tongue-real-dry-crack-thin.jpg', tag: '血虚阴亏动风' },
    'state-protruding':            { src: 'assets/images/tongue-real-strawberry.jpg',     tag: '心脾炽热实拍' },
    'state-short':                 { src: 'assets/images/tongue-real-glossy-red.jpg',     tag: '干绛危重实拍' },
    'state-double-wood':           { src: 'assets/images/tongue-real-subl-3.jpg',         tag: '舌腹肿突病变' },
    'state-bleeding':              { src: 'assets/images/tongue-real-ulcer.jpg',          tag: '舌缘破溃红灯' },

    'oral-black-hairy':            { src: 'assets/images/tongue-real-black-hairy.jpg',    tag: '良性黑毛舌' },
    'oral-rhomboid':               { src: 'assets/images/tongue-real-rhomboid.jpg',       tag: '正中菱形舌炎' },
    'oral-leukoplakia':            { src: 'assets/images/tongue-real-leukoplakia.jpg',    tag: '口腔白斑(癌前红灯)' },
    'oral-lichen':                 { src: 'assets/images/tongue-real-lichen.jpg',         tag: '口腔扁平苔藓' },
    'oral-mid-crack':              { src: 'assets/images/tongue-real-mid-crack.jpg',      tag: '浅中纵裂对照' },
    'oral-pale-smooth':            { src: 'assets/images/tongue-real-pale-smooth.jpg',    tag: '淡白光剥无苔' },

    'coat-white-thick':            { src: 'assets/images/tongue-real-white-greasy.jpg',   tag: '满布白厚腻苔' },
    'coat-white-slippery':         { src: 'assets/images/tongue-real-teeth.jpg',          tag: '淡胖水滑白苔' },
    'coat-white-powder':           { src: 'assets/images/tongue-real-white-greasy.jpg',   tag: '白厚垢腻/积粉' },
    'coat-yellow-light':           { src: 'assets/images/tongue-real-red-yellow.jpg',     tag: '淡黄/黄白相兼' },
    'coat-yellow-greasy':          { src: 'assets/images/tongue-real-yellow-greasy.jpg',  tag: '黄厚腻苔' },
    'coat-yellow-burnt':           { src: 'assets/images/tongue-real-yellow-center.jpg',  tag: '焦黄老黄中苔' },
    'coat-moldy':                  { src: 'assets/images/tongue-real-curdy-yellow.jpg',   tag: '垢浊腐腻霉酱' },
    'coat-black-wet':              { src: 'assets/images/tongue-real-black-wet.jpg',      tag: '灰黑水滑苔' },
    'coat-black-dry':              { src: 'assets/images/tongue-real-yellow-center.jpg',  tag: '焦褐黑中苔' },
    'coat-curdy':                  { src: 'assets/images/tongue-real-curdy-yellow.jpg',   tag: '豆腐渣样腐苔' },
    'coat-peeled':                 { src: 'assets/images/tongue-real-geographic.jpg',     tag: '花剥地图舌' },
    'coat-mirror':                 { src: 'assets/images/tongue-real-mirror.jpg',         tag: '镜面光滑无苔' },
    'coat-mirror-heal':            { src: 'assets/images/tongue-real-mirror-heal.jpg',    tag: '剥苔复生新苔' },

    'sublingual-0':                { src: 'assets/images/tongue-real-subl-0.jpg',         tag: '0度正常(1.5mm)' },
    'sublingual-1':                { src: 'assets/images/tongue-real-subl-1.jpg',         tag: 'Ⅰ度轻度充盈' },
    'sublingual-2':                { src: 'assets/images/tongue-real-subl-2.jpg',         tag: 'Ⅱ度粗紫(3.2mm)' },
    'sublingual-3':                { src: 'assets/images/tongue-real-subl-3.jpg',         tag: 'Ⅲ度静脉曲张结节' },

    'combo-liver-tip':             { src: 'assets/images/tongue-real-pointed-red.jpg',    tag: '肝郁尖尖边红舌' },
    'combo-damp-stasis':           { src: 'assets/images/tongue-real-purple.jpg',         tag: '湿裹瘀(紫暗罩苔)' },
    'combo-pale-yellow':           { src: 'assets/images/tongue-real-crack-teeth.jpg',    tag: '淡胖齿痕夹厚苔' },
    'combo-crimson-white':         { src: 'assets/images/tongue-real-crimson-white.jpg',  tag: '红质配白厚腻苔' },
    'combo-upper-heat-lower-cold': { src: 'assets/images/tongue-real-yellow-center.jpg',  tag: '尖红根厚苔' },
    'combo-yin-def':               { src: 'assets/images/tongue-real-peeled.jpg',         tag: '阴虚红剥少苔' },
    'ped-food':                    { src: 'assets/images/tongue-real-curdy-yellow.jpg',   tag: '积食垢腻腐苔' },
    'ped-strawberry':              { src: 'assets/images/tongue-real-strawberry.jpg',     tag: '4岁猩红热草莓舌' },
    'ped-thrush':                  { src: 'assets/images/tongue-real-thrush.jpg',         tag: '口腔念珠菌白屑' },
    'ped-dye':                     { src: 'assets/images/tongue-real-yellow-greasy.jpg',  tag: '局部黄染对照' }
  };

  function getRealPhoto(visualId) {
    return REAL_PHOTO_MAP[visualId] || REAL_PHOTO_MAP['color-pink'];
  }

  function renderTongueVisualSvg(visualId, opts = {}) {
    const info = getRealPhoto(visualId);
    const label = opts.caption || info.tag;
    return `
      <div class="tg-real-photo-frame ${opts.large ? 'is-large' : ''}">
        <img src="${esc(info.src)}" alt="${esc(label)}" loading="lazy" />
        <div class="tg-real-photo-cap">${esc(info.tag)}</div>
      </div>
    `;
  }

  function renderInteractiveZoneMapSvg(systemObj, activeZoneId) {
    const active = activeZoneId || 'tip';
    const zones = (systemObj && systemObj.zones) || [];
    const getLabel = (id, fb) => {
      const z = zones.find((x) => x.id === id);
      return z ? z.label : fb;
    };
    const isAct = (id) => active === id;
    const fillOf = (id, base) => isAct(id) ? base : 'rgba(255,255,255,0.08)';
    const strokeOf = (id, base) => isAct(id) ? base : 'rgba(255,255,255,0.75)';
    const swOf = (id) => isAct(id) ? '2.6' : '1.4';

    return `<svg viewBox="0 0 380 282" class="tongue-zonemap-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真实临床舌面脏腑九宫交互分候图">
      <defs>
        <clipPath id="tzm_real_clip"><rect x="92" y="14" width="196" height="228" rx="14"/></clipPath>
      </defs>
      <rect width="380" height="282" rx="14" fill="#f8fafc"/>
      <g clip-path="url(#tzm_real_clip)">
        <image href="assets/images/tongue-real-pink.jpg" x="82" y="10" width="216" height="236" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <rect x="92" y="14" width="196" height="228" rx="14" fill="none" stroke="#e2e8f0" stroke-width="1.4"/>

      <path d="M 148 56 Q 190 48 232 56 L 228 96 Q 190 90 152 96 Z"
            fill="${fillOf('root', 'rgba(37,99,235,0.38)')}" stroke="${strokeOf('root', '#2563eb')}" stroke-width="${swOf('root')}"
            class="tzm-hit" data-tongue-zone="root"/>
      <path d="M 146 98 L 164 98 L 166 176 Q 146 164 144 132 Z"
            fill="${fillOf('sides', 'rgba(22,163,74,0.38)')}" stroke="${strokeOf('sides', '#16a34a')}" stroke-width="${swOf('sides')}"
            class="tzm-hit" data-tongue-zone="sides"/>
      <path d="M 234 98 L 216 98 L 214 176 Q 234 164 236 132 Z"
            fill="${fillOf('sides', 'rgba(22,163,74,0.38)')}" stroke="${strokeOf('sides', '#16a34a')}" stroke-width="${swOf('sides')}"
            class="tzm-hit" data-tongue-zone="sides"/>
      <rect x="165" y="97" width="50" height="76" rx="14"
            fill="${fillOf('center', 'rgba(217,119,6,0.38)')}" stroke="${strokeOf('center', '#d97706')}" stroke-width="${swOf('center')}"
            class="tzm-hit" data-tongue-zone="center"/>
      <path d="M 158 175 Q 190 171 222 175 Q 214 212 190 216 Q 166 212 158 175 Z"
            fill="${fillOf('tip', 'rgba(220,38,38,0.4)')}" stroke="${strokeOf('tip', '#dc2626')}" stroke-width="${swOf('tip')}"
            class="tzm-hit" data-tongue-zone="tip"/>

      <g class="tzm-hit" data-tongue-zone="root">
        <line x1="224" y1="74" x2="268" y2="48" stroke="#2563eb" stroke-width="1.5"/>
        <circle cx="224" cy="74" r="3.2" fill="#2563eb"/>
        <rect x="268" y="34" width="104" height="26" rx="7" fill="${isAct('root') ? '#2563eb' : '#ffffff'}" stroke="#93c5fd" stroke-width="1.2"/>
        <text x="320" y="50.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="${isAct('root') ? '#ffffff' : '#1e3a8a'}" font-family="system-ui, sans-serif">${esc(getLabel('root', '舌根 · 肾'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="sides">
        <line x1="148" y1="134" x2="112" y2="108" stroke="#16a34a" stroke-width="1.5"/>
        <circle cx="148" cy="134" r="3.2" fill="#16a34a"/>
        <rect x="8" y="94" width="104" height="26" rx="7" fill="${isAct('sides') ? '#15803d' : '#ffffff'}" stroke="#86efac" stroke-width="1.2"/>
        <text x="60" y="110.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="${isAct('sides') ? '#ffffff' : '#14532d'}" font-family="system-ui, sans-serif">${esc(getLabel('sides', '舌边 · 肝胆'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="center">
        <line x1="208" y1="135" x2="268" y2="135" stroke="#d97706" stroke-width="1.5"/>
        <circle cx="208" cy="135" r="3.2" fill="#d97706"/>
        <rect x="268" y="122" width="104" height="26" rx="7" fill="${isAct('center') ? '#b45309' : '#ffffff'}" stroke="#fcd34d" stroke-width="1.2"/>
        <text x="320" y="138.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="${isAct('center') ? '#ffffff' : '#78350f'}" font-family="system-ui, sans-serif">${esc(getLabel('center', '舌中 · 脾胃'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="tip">
        <line x1="174" y1="194" x2="112" y2="206" stroke="#dc2626" stroke-width="1.5"/>
        <circle cx="174" cy="194" r="3.2" fill="#dc2626"/>
        <rect x="8" y="193" width="104" height="26" rx="7" fill="${isAct('tip') ? '#dc2626' : '#ffffff'}" stroke="#fca5a5" stroke-width="1.2"/>
        <text x="60" y="209.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="${isAct('tip') ? '#ffffff' : '#991b1b'}" font-family="system-ui, sans-serif">${esc(getLabel('tip', '舌尖 · 心肺'))}</text>
      </g>
      <g class="tzm-hit" data-tongue-zone="sublingual">
        <rect x="258" y="206" width="114" height="26" rx="8" fill="${isAct('sublingual') ? '#7e22ce' : '#f5f3ff'}" stroke="#c4b5fd" stroke-width="1.2"/>
        <text x="315" y="222.5" text-anchor="middle" font-size="10" font-weight="700" fill="${isAct('sublingual') ? '#ffffff' : '#581c87'}" font-family="system-ui, sans-serif">翻转看舌下实拍</text>
      </g>
      <text x="190" y="268" text-anchor="middle" font-size="10.5" fill="#64748b" font-family="system-ui, sans-serif">点击舌面任意区域或标签，秒查对应脏腑经络与选方</text>
    </svg>`;
  }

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
        <div class="tg-real-photo-cap">匹配参考实拍：${esc(info.tag)}</div>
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
