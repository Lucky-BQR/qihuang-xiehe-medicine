// 岐黄 · 协和 医学全科图文典藏 — 全身 60 块核心肌肉「精准人体骨骼轮廓人形高亮定位图」SVG 引擎
// 每块肌肉自动匹配最直观的解剖视角（正面 / 背面 / 侧面 / 上肢 / 足底足弓），
// 在带细腻骨骼参考线的人形轮廓上精准高亮该肌肉真实解剖形态、肌纤维走向、起止骨标点、激痛红心与牵涉痛热区！
(function () {
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ===================== 一、九套高精解剖局部人形 ＋ 骨骼参考线底图（统一 240×280 竖版紧凑坐标） =====================
  const BASE_SILHOUETTES = {
    head_front: {
      viewLabel: '正面 · 头颈肩观',
      svg: `
        <!-- 人体外轮廓（正面头颈肩胸） -->
        <path class="bm-skin" d="M120 22 C146 22 162 44 160 76 C159 94 154 110 144 121 C136 130 128 134 120 134 C112 134 104 130 96 121 C86 110 81 94 80 76 C78 44 94 22 120 22 Z"/>
        <path class="bm-skin" d="M98 124 C98 148 96 168 88 178 C66 184 36 190 22 208 L18 268 L222 268 L218 208 C204 190 174 184 152 178 C144 168 142 148 142 124 Z"/>
        <!-- 耳廓 -->
        <path class="bm-skin" d="M80 76 C73 78 73 98 81 102"/>
        <path class="bm-skin" d="M160 76 C167 78 167 98 159 102"/>
        <!-- 淡色骨骼与面部解剖参考线 -->
        <ellipse class="bm-bone-line" cx="103" cy="76" rx="10" ry="6"/>
        <ellipse class="bm-bone-line" cx="137" cy="76" rx="10" ry="6"/>
        <path class="bm-bone-line" d="M120 68 L120 94 M110 112 Q120 116 130 112"/>
        <path class="bm-bone-line" d="M92 104 Q120 132 148 104"/>
        <!-- 颈椎中轴、舌骨、锁骨与胸骨柄 -->
        <line class="bm-bone-dash" x1="120" y1="134" x2="120" y2="254"/>
        <path class="bm-bone-line" d="M111 148 Q120 152 129 148"/>
        <path class="bm-bone-fill" d="M113 186 L127 186 L125 236 L115 236 Z"/>
        <path class="bm-bone-line" d="M114 188 C94 180 68 184 42 192"/>
        <path class="bm-bone-line" d="M126 188 C146 180 172 184 198 192"/>
        <path class="bm-bone-dash" d="M80 218 Q120 226 160 218 M74 242 Q120 250 166 242"/>
      `
    },
    head_back: {
      viewLabel: '背面 · 头枕颈背观',
      svg: `
        <!-- 背面头枕颈肩背轮廓 -->
        <path class="bm-skin" d="M120 22 C148 22 162 46 160 78 C159 98 151 114 142 124 L144 166 C168 176 202 184 218 206 L222 268 L18 268 L22 206 C38 184 72 176 96 166 L98 124 C89 114 81 98 80 78 C78 46 92 22 120 22 Z"/>
        <!-- 枕骨下项线、颈胸椎棘突与左右肩胛骨 -->
        <path class="bm-bone-line" d="M90 112 Q120 120 150 112"/>
        <line class="bm-bone-line" x1="120" y1="114" x2="120" y2="262"/>
        <g class="bm-bone-dots">
          <circle cx="120" cy="126" r="2.2"/><circle cx="120" cy="140" r="2.2"/><circle cx="120" cy="154" r="2.2"/>
          <circle cx="120" cy="168" r="2.4"/><circle cx="120" cy="184" r="2.8"/><circle cx="120" cy="202" r="2.5"/>
          <circle cx="120" cy="222" r="2.5"/><circle cx="120" cy="242" r="2.5"/>
        </g>
        <!-- 左/右肩胛骨轮廓 -->
        <path class="bm-bone-fill" d="M84 186 L46 196 L82 254 Z"/>
        <path class="bm-bone-line" d="M83 204 L46 196"/>
        <path class="bm-bone-fill" d="M156 186 L194 196 L158 254 Z"/>
        <path class="bm-bone-line" d="M157 204 L194 196"/>
      `
    },
    head_side: {
      viewLabel: '侧面 · 头颌颈观',
      svg: `
        <!-- 右侧面头颌颈轮廓（面向右） -->
        <path class="bm-skin" d="M106 24 C144 24 166 48 168 78 L174 96 L167 104 L170 118 L164 134 C162 146 148 152 138 152 L140 202 C164 210 182 224 186 268 L48 268 L52 214 C62 198 76 192 84 186 L86 138 C68 122 60 98 62 72 C64 42 82 24 106 24 Z"/>
        <!-- 侧颅眼眶、颧弓、下颌骨、耳廓、颈椎参考 -->
        <ellipse class="bm-bone-line" cx="152" cy="82" rx="7" ry="5"/>
        <path class="bm-bone-line" d="M114 96 L152 94"/>
        <path class="bm-bone-fill" d="M116 102 L124 138 L162 142 L156 128 L132 126 L126 100 Z"/>
        <path class="bm-bone-line" d="M104 88 C98 92 98 110 106 112"/>
        <path class="bm-bone-dash" d="M98 128 Q104 164 98 204 L94 260"/>
        <path class="bm-bone-line" d="M118 210 L156 206"/>
      `
    },
    torso_front: {
      viewLabel: '正面 · 胸肩核心观',
      svg: `
        <!-- 正面头底+躯干+上臂+骨盆 -->
        <path class="bm-skin" d="M104 12 L136 12 L138 38 C164 42 194 48 204 68 L214 196 L190 198 L178 96 L174 148 C172 174 176 198 180 226 L176 268 L128 268 L120 244 L112 268 L64 268 L60 226 C64 198 68 174 66 148 L62 96 L50 198 L26 196 L36 68 C46 48 76 42 102 38 Z"/>
        <!-- 锁骨、胸骨、肋弓、腹白线、骨盆与髋 -->
        <path class="bm-bone-line" d="M120 44 C96 38 72 42 48 52 M120 44 C144 38 168 42 192 52"/>
        <path class="bm-bone-fill" d="M115 44 L125 44 L123 114 L117 114 Z"/>
        <path class="bm-bone-dash" d="M76 68 Q120 74 164 68 M72 88 Q120 96 168 88 M72 110 Q120 122 168 110 M78 134 Q100 144 120 120 Q140 144 162 134"/>
        <line class="bm-bone-dash" x1="120" y1="116" x2="120" y2="238"/>
        <circle class="bm-bone-line" cx="120" cy="176" r="3"/>
        <path class="bm-bone-fill" d="M68 202 C78 190 100 198 112 224 L128 224 C140 198 162 190 172 202 C176 222 164 242 142 246 L98 246 C76 242 64 222 68 202 Z"/>
      `
    },
    torso_back: {
      viewLabel: '背面 · 肩背腰脊观',
      svg: `
        <!-- 背面颈肩背腰臀轮廓 -->
        <path class="bm-skin" d="M104 12 L136 12 L138 38 C164 42 194 48 204 68 L214 196 L190 198 L178 96 L172 152 C170 176 176 202 180 232 L176 268 L126 268 L120 250 L114 268 L64 268 L60 232 C64 202 70 176 68 152 L62 96 L50 198 L26 196 L36 68 C46 48 76 42 102 38 Z"/>
        <!-- 脊柱纵线 + 椎体点 -->
        <line class="bm-bone-line" x1="120" y1="18" x2="120" y2="246"/>
        <g class="bm-bone-dots">
          <circle cx="120" cy="40" r="2.2"/><circle cx="120" cy="60" r="2.2"/><circle cx="120" cy="80" r="2.2"/>
          <circle cx="120" cy="100" r="2.2"/><circle cx="120" cy="120" r="2.2"/><circle cx="120" cy="142" r="2.4"/>
          <circle cx="120" cy="164" r="2.6"/><circle cx="120" cy="186" r="2.8"/><circle cx="120" cy="206" r="2.8"/>
        </g>
        <!-- 左右肩胛骨 -->
        <path class="bm-bone-fill" d="M88 54 L48 64 L86 122 Z"/>
        <path class="bm-bone-line" d="M87 72 L48 64"/>
        <path class="bm-bone-fill" d="M152 54 L192 64 L154 122 Z"/>
        <path class="bm-bone-line" d="M153 72 L192 64"/>
        <!-- 下肋弓、髂嵴与骶骨倒三角 -->
        <path class="bm-bone-dash" d="M74 134 Q120 144 166 134"/>
        <path class="bm-bone-line" d="M68 206 Q92 194 114 210 M172 206 Q148 194 126 210"/>
        <path class="bm-bone-fill" d="M108 210 L132 210 L120 246 Z"/>
      `
    },
    torso_side: {
      viewLabel: '侧面 · 胸肋腋侧观',
      svg: `
        <!-- 侧面躯干（上举手臂以完整暴露腋下与肋壁） -->
        <path class="bm-skin" d="M100 12 L134 12 L136 44 C156 54 168 84 166 128 C164 158 156 184 160 218 L158 268 L84 268 L80 214 C82 182 76 154 76 116 C76 76 86 52 100 44 Z"/>
        <!-- 上举侧臂参考虚轮廓 -->
        <path class="bm-bone-dash" d="M114 56 L138 14 M134 62 L156 20"/>
        <!-- 侧肩胛骨、1-10 肋骨侧弧、腰椎与骨盆侧大转子 -->
        <path class="bm-bone-fill" d="M84 62 L106 66 L90 126 Z"/>
        <path class="bm-bone-dash" d="M90 74 Q130 78 158 70 M88 92 Q130 98 160 88 M88 110 Q130 116 158 106 M90 128 Q128 134 156 124 M92 146 Q126 152 152 142"/>
        <path class="bm-bone-fill" d="M88 210 C110 194 146 200 152 224 C154 244 132 256 106 254 C88 250 82 228 88 210 Z"/>
        <circle class="bm-bone-line" cx="118" cy="240" r="8"/>
      `
    },
    arm_front: {
      viewLabel: '正面 · 右上肢掌前观',
      svg: `
        <!-- 右上肢正面（掌心朝前，外侧/拇指在画面左，内侧/小指在画面右） -->
        <path class="bm-skin" d="M92 20 C118 14 148 22 158 46 L146 130 C148 156 144 188 136 218 L146 236 L146 266 L138 266 L134 242 L130 270 L122 270 L122 242 L116 272 L108 272 L110 242 L102 266 L94 264 L100 236 L82 248 L76 240 L94 220 C88 188 86 154 94 128 L86 52 C86 36 88 24 92 20 Z"/>
        <!-- 锁骨外端、肱骨、尺桡骨、腕骨与掌骨参考 -->
        <path class="bm-bone-line" d="M126 24 L172 28"/>
        <circle class="bm-bone-fill" cx="118" cy="44" r="11"/>
        <line class="bm-bone-line" x1="118" y1="54" x2="118" y2="132"/>
        <path class="bm-bone-line" d="M104 132 L134 132"/>
        <line class="bm-bone-dash" x1="108" y1="134" x2="104" y2="218"/>
        <line class="bm-bone-dash" x1="128" y1="134" x2="128" y2="218"/>
        <rect class="bm-bone-fill" x="102" y="216" width="28" height="8" rx="3"/>
      `
    },
    arm_back: {
      viewLabel: '背面 · 右上肢手背观',
      svg: `
        <!-- 右上肢背面（手背朝外，外侧/拇指在画面右，内侧/尺侧在画面左） -->
        <path class="bm-skin" d="M84 46 C94 22 124 14 150 20 C154 24 156 36 156 52 L148 128 C156 154 154 188 148 220 L166 240 L160 248 L142 236 L148 264 L140 266 L132 242 L134 272 L126 272 L120 242 L120 270 L112 270 L108 242 L104 266 L96 266 L96 236 L106 218 C98 188 94 156 96 130 Z"/>
        <!-- 肩胛骨外缘、肱骨、鹰嘴、尺桡骨、伸肌支持带 -->
        <path class="bm-bone-fill" d="M62 28 L104 34 L76 86 Z"/>
        <circle class="bm-bone-fill" cx="122" cy="44" r="11"/>
        <line class="bm-bone-line" x1="122" y1="54" x2="122" y2="132"/>
        <circle class="bm-bone-fill" cx="122" cy="134" r="6"/>
        <line class="bm-bone-dash" x1="114" y1="136" x2="112" y2="218"/>
        <line class="bm-bone-dash" x1="132" y1="136" x2="138" y2="218"/>
        <rect class="bm-bone-fill" x="108" y="216" width="30" height="8" rx="3"/>
      `
    },
    hip_front: {
      viewLabel: '正面 · 腰盆髋股观',
      svg: `
        <!-- 正面腰盆髋大腿膝 -->
        <path class="bm-skin" d="M74 12 L166 12 C172 42 184 74 186 108 L178 240 L174 268 L134 268 L130 240 L124 126 L116 126 L110 240 L106 268 L66 268 L62 240 L54 108 C56 74 68 42 74 12 Z"/>
        <!-- 腰椎、骨盆、股骨、髌骨 -->
        <line class="bm-bone-line" x1="120" y1="14" x2="120" y2="86"/>
        <path class="bm-bone-fill" d="M64 62 C78 44 102 52 112 88 L128 88 C138 52 162 44 176 62 C182 88 168 112 142 116 L98 116 C72 112 58 88 64 62 Z"/>
        <circle class="bm-bone-fill" cx="82" cy="108" r="8"/>
        <circle class="bm-bone-fill" cx="158" cy="108" r="8"/>
        <line class="bm-bone-line" x1="82" y1="116" x2="86" y2="244"/>
        <line class="bm-bone-line" x1="158" y1="116" x2="154" y2="244"/>
        <ellipse class="bm-bone-fill" cx="86" cy="244" rx="9" ry="11"/>
        <ellipse class="bm-bone-fill" cx="154" cy="244" rx="9" ry="11"/>
      `
    },
    hip_back: {
      viewLabel: '背面 · 臀髋大腿后观',
      svg: `
        <!-- 背面腰臀大腿腘窝 -->
        <path class="bm-skin" d="M74 12 L166 12 C172 42 184 74 186 112 C186 132 182 144 178 152 L176 240 L174 268 L134 268 L132 240 L124 134 L116 134 L108 240 L106 268 L66 268 L64 240 L62 152 C58 144 54 132 54 112 C56 74 68 42 74 12 Z"/>
        <!-- 脊柱、骶骨、髂嵴、大转子、坐骨结节与坐骨神经参考虚线 -->
        <line class="bm-bone-line" x1="120" y1="14" x2="120" y2="112"/>
        <path class="bm-bone-fill" d="M106 66 L134 66 L120 112 Z"/>
        <path class="bm-bone-line" d="M64 64 Q90 48 110 66 M176 64 Q150 48 130 66"/>
        <circle class="bm-bone-fill" cx="62" cy="112" r="7"/>
        <circle class="bm-bone-fill" cx="178" cy="112" r="7"/>
        <path class="bm-bone-dash" d="M62 118 L86 248 M178 118 L154 248"/>
        <!-- 坐骨神经参考线（柔和金色虚线） -->
        <path d="M132 94 C146 104 156 122 154 156 L154 252" fill="none" stroke="#eab308" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.72"/>
      `
    },
    leg_front: {
      viewLabel: '正面 · 膝小腿足背观',
      svg: `
        <!-- 双侧膝至足正面观 -->
        <path class="bm-skin" d="M62 14 L108 14 L106 64 C112 96 106 154 98 220 L104 258 L64 264 L64 244 L72 220 C64 154 58 96 64 64 Z"/>
        <path class="bm-skin" d="M132 14 L178 14 L176 64 C182 96 176 154 168 220 L176 244 L176 264 L136 258 L142 220 C134 154 128 96 134 64 Z"/>
        <!-- 髌骨、胫骨前嵴与腓骨 -->
        <ellipse class="bm-bone-fill" cx="85" cy="36" rx="9" ry="11"/>
        <ellipse class="bm-bone-fill" cx="155" cy="36" rx="9" ry="11"/>
        <line class="bm-bone-line" x1="88" y1="52" x2="90" y2="222"/>
        <line class="bm-bone-dash" x1="72" y1="62" x2="74" y2="224"/>
        <line class="bm-bone-line" x1="152" y1="52" x2="150" y2="222"/>
        <line class="bm-bone-dash" x1="168" y1="62" x2="166" y2="224"/>
      `
    },
    leg_back: {
      viewLabel: '背面 · 腘窝小腿跟腱观',
      svg: `
        <!-- 双侧膝后至跟骨背面观 -->
        <path class="bm-skin" d="M62 14 L108 14 L106 64 C114 96 108 154 98 224 L102 256 C94 264 76 264 70 256 L74 224 C64 154 58 96 64 64 Z"/>
        <path class="bm-skin" d="M132 14 L178 14 L176 64 C182 96 176 154 166 224 L170 256 C164 264 146 264 138 256 L142 224 C132 154 126 96 134 64 Z"/>
        <!-- 腘窝折线、胫腓骨与跟骨跟腱 -->
        <path class="bm-bone-dash" d="M66 42 Q85 48 104 42 M136 42 Q155 48 174 42"/>
        <line class="bm-bone-dash" x1="85" y1="50" x2="85" y2="242"/>
        <line class="bm-bone-dash" x1="155" y1="50" x2="155" y2="242"/>
        <ellipse class="bm-bone-fill" cx="85" cy="248" rx="9" ry="10"/>
        <ellipse class="bm-bone-fill" cx="155" cy="248" rx="9" ry="10"/>
      `
    },
    foot_plantar: {
      viewLabel: '局部 · 足弓与足底观',
      svg: `
        <!-- 左半：足内侧纵弓侧视图 -->
        <path class="bm-skin" d="M44 36 L74 36 L74 130 C76 146 92 172 118 192 C126 198 124 212 110 214 L34 214 C24 212 22 198 28 182 C36 164 42 146 44 130 Z"/>
        <path class="bm-bone-fill" d="M40 184 C52 174 68 176 84 186 L108 198 L104 206 C82 196 62 192 40 202 Z"/>
        <!-- 右半：足底仰视图 -->
        <path class="bm-skin" d="M178 46 C198 46 212 68 210 102 C208 134 198 164 198 194 C198 222 192 242 176 244 C160 244 154 224 154 196 C154 166 146 134 148 98 C150 66 160 46 178 46 Z"/>
        <g class="bm-bone-fill">
          <ellipse cx="160" cy="54" rx="7" ry="10"/><ellipse cx="173" cy="50" rx="4.5" ry="8"/>
          <ellipse cx="183" cy="53" rx="4" ry="7.5"/><ellipse cx="192" cy="59" rx="3.8" ry="7"/><ellipse cx="201" cy="68" rx="3.5" ry="6"/>
        </g>
        <ellipse class="bm-bone-dash" cx="176" cy="222" rx="14" ry="16"/>
      `
    }
  };

  // ===================== 二、全部 60 块核心肌肉精准解剖人形高亮坐标配置 =====================
  // view: 使用哪套底图；shapes: 肌肉高亮路径数组；fibers: 肌纤维走向细线；
  // tp: [x,y] 激痛点精准红心；refer: 牵涉痛半透明热区（[cx,cy,rx,ry] 数组）；anchor: [ox,oy,ix,iy] 起止骨标微点
  const MUSCLE_MAPS = {
    // -------- 1. 头颈与颞下颌（9 块） --------
    'scm': {
      view: 'head_front',
      shapes: [
        'M116 188 C108 162 96 130 82 96 C88 92 94 94 98 102 C108 134 114 160 121 186 Z',
        'M100 185 C96 158 92 128 84 96 C90 96 95 102 98 112 C104 142 106 164 108 184 Z'
      ],
      fibers: ['M114 182 L88 100', 'M105 182 L90 108'],
      tp: [101, 144],
      refer: [[102, 74, 16, 11], [116, 48, 22, 12], [82, 92, 10, 12]]
    },
    'scalenes': {
      view: 'head_front',
      shapes: [
        'M140 134 L158 176 L146 180 L134 138 Z',
        'M142 142 L168 178 L158 182 L138 148 Z'
      ],
      fibers: ['M138 138 L154 176', 'M142 146 L163 178'],
      tp: [148, 160],
      refer: [[176, 198, 20, 14], [198, 232, 16, 22]]
    },
    'suboccipitals': {
      view: 'head_back',
      shapes: [
        'M100 112 L118 114 L118 134 L104 128 Z',
        'M140 112 L122 114 L122 134 L136 128 Z'
      ],
      fibers: ['M104 115 L116 128', 'M136 115 L124 128'],
      tp: [109, 120],
      refer: [[120, 86, 36, 16], [96, 62, 18, 14]]
    },
    'deep-neck-flexors': {
      view: 'head_front',
      shapes: [
        'M114 122 L126 122 L128 186 L112 186 Z'
      ],
      fibers: ['M117 126 L117 182', 'M123 126 L123 182'],
      tp: [120, 152],
      refer: [[120, 154, 14, 24]]
    },
    'splenius': {
      view: 'head_back',
      shapes: [
        'M120 184 L118 146 L94 112 L106 110 L122 142 L124 184 Z',
        'M120 184 L122 146 L146 112 L134 110 L118 142 L116 184 Z'
      ],
      fibers: ['M120 176 L101 114', 'M120 176 L139 114'],
      tp: [108, 138],
      refer: [[120, 42, 22, 16], [100, 126, 14, 16]]
    },
    'levator-scapulae': {
      view: 'head_back',
      shapes: [
        'M128 128 C142 146 154 166 160 188 L148 190 C142 168 134 150 124 132 Z'
      ],
      fibers: ['M127 132 L154 186', 'M131 134 L158 184'],
      tp: [148, 174],
      refer: [[154, 194, 18, 16], [156, 224, 12, 20]]
    },
    'masseter': {
      view: 'head_side',
      shapes: [
        'M124 96 L148 96 L142 136 L120 138 Z'
      ],
      fibers: ['M128 98 L124 136', 'M136 98 L132 135', 'M144 98 L140 134'],
      tp: [134, 118],
      refer: [[152, 84, 14, 12], [154, 126, 14, 12], [108, 102, 10, 12]]
    },
    'temporalis': {
      view: 'head_side',
      shapes: [
        'M92 66 C108 42 140 44 150 74 C146 88 138 98 134 108 L122 104 C118 90 100 84 92 66 Z'
      ],
      fibers: ['M102 64 L126 102', 'M120 52 L129 102', 'M140 60 L132 102'],
      tp: [126, 74],
      refer: [[148, 68, 18, 14], [148, 108, 14, 10]]
    },
    'supra-infrahyoids': {
      view: 'head_front',
      shapes: [
        'M104 124 L136 124 L128 150 L112 150 Z',
        'M112 150 L128 150 L126 186 L114 186 Z'
      ],
      fibers: ['M114 128 L118 148', 'M126 128 L122 148', 'M120 152 L120 184'],
      tp: [120, 140],
      refer: [[120, 136, 18, 14], [102, 118, 10, 10]]
    },

    // -------- 2. 肩胸、肩袖与上背（12 块） --------
    'upper-trapezius': {
      view: 'head_back',
      shapes: [
        'M120 112 L106 116 C92 146 72 174 42 192 L50 202 C78 190 104 186 120 184 Z',
        'M120 112 L134 116 C148 146 168 174 198 192 L190 202 C162 190 136 186 120 184 Z'
      ],
      fibers: ['M114 124 L54 192', 'M126 124 L186 192'],
      tp: [82, 174],
      refer: [[86, 98, 16, 22], [96, 62, 18, 14]]
    },
    'mid-lower-trapezius': {
      view: 'torso_back',
      shapes: [
        'M120 56 L186 64 L156 84 L120 148 L84 84 L54 64 Z'
      ],
      fibers: ['M120 64 L178 66', 'M120 136 L158 76', 'M120 136 L82 76'],
      tp: [142, 92],
      refer: [[148, 86, 20, 18], [120, 44, 16, 14]]
    },
    'rhomboids': {
      view: 'torso_back',
      shapes: [
        'M120 46 L152 62 L154 118 L120 96 Z',
        'M120 46 L88 62 L86 118 L120 96 Z'
      ],
      fibers: ['M122 54 L150 70', 'M122 72 L152 92', 'M122 88 L152 110'],
      tp: [138, 84],
      refer: [[142, 88, 16, 28]]
    },
    'serratus-anterior': {
      view: 'torso_side',
      shapes: [
        'M92 78 L142 74 L132 84 L148 92 L134 102 L150 112 L134 122 L146 134 L126 140 L90 124 Z'
      ],
      fibers: ['M94 84 L138 78', 'M94 98 L144 96', 'M94 114 L144 114', 'M94 126 L140 132'],
      tp: [122, 108],
      refer: [[136, 118, 22, 22], [96, 118, 14, 18]]
    },
    'pectoralis-major': {
      view: 'torso_front',
      shapes: [
        'M122 48 C142 46 166 50 184 68 C176 82 174 96 170 110 C152 116 132 114 122 108 Z',
        'M118 48 C98 46 74 50 56 68 C64 82 66 96 70 110 C88 116 108 114 118 108 Z'
      ],
      fibers: ['M126 56 L178 68', 'M126 78 L178 72', 'M126 102 L176 76'],
      tp: [152, 82],
      refer: [[148, 88, 24, 20], [190, 114, 12, 24]]
    },
    'pectoralis-minor': {
      view: 'torso_front',
      shapes: [
        'M172 56 L144 94 L154 116 L166 118 L180 62 Z'
      ],
      fibers: ['M175 60 L148 94', 'M177 62 L158 112'],
      tp: [164, 84],
      refer: [[182, 72, 18, 16], [194, 126, 12, 34]]
    },
    'latissimus-dorsi': {
      view: 'torso_back',
      shapes: [
        'M120 112 C142 104 166 94 186 76 L190 88 C176 116 168 152 162 198 L120 218 Z',
        'M120 112 C98 104 74 94 54 76 L50 88 C64 116 72 152 78 198 L120 218 Z'
      ],
      fibers: ['M126 124 L184 82', 'M126 160 L178 92', 'M132 198 L170 108'],
      tp: [164, 118],
      refer: [[164, 114, 18, 24], [198, 136, 12, 32]]
    },
    'deltoid': {
      view: 'torso_front',
      shapes: [
        'M176 48 C196 50 208 66 206 96 L192 108 L180 86 Z',
        'M64 48 C44 50 32 66 34 96 L48 108 L60 86 Z'
      ],
      fibers: ['M184 54 L194 102', 'M198 62 L195 102'],
      tp: [194, 78],
      refer: [[196, 86, 16, 26]]
    },
    'supraspinatus': {
      view: 'torso_back',
      shapes: [
        'M154 56 L192 60 L190 70 L154 68 Z'
      ],
      fibers: ['M156 62 L188 64'],
      tp: [170, 62],
      refer: [[194, 82, 16, 22], [198, 138, 12, 16]]
    },
    'infraspinatus': {
      view: 'torso_back',
      shapes: [
        'M156 74 L192 70 L194 82 L156 118 Z'
      ],
      fibers: ['M158 84 L190 74', 'M158 102 L190 78'],
      tp: [172, 90],
      refer: [[196, 76, 16, 20], [202, 122, 12, 26]]
    },
    'teres-minor-major': {
      view: 'torso_back',
      shapes: [
        'M162 110 L196 82 L198 92 L166 122 Z',
        'M156 116 L194 94 L194 106 L158 126 Z'
      ],
      fibers: ['M164 114 L194 88', 'M160 120 L192 100'],
      tp: [178, 102],
      refer: [[198, 90, 14, 18]]
    },
    'subscapularis': {
      view: 'torso_front',
      shapes: [
        'M156 66 L186 64 L184 108 L158 102 Z'
      ],
      fibers: ['M160 74 L184 70', 'M160 90 L182 78'],
      tp: [174, 84],
      refer: [[186, 86, 16, 18], [200, 186, 12, 14]]
    },

    // -------- 3. 上臂、前臂与手腕（9 块） --------
    'biceps-brachii': {
      view: 'arm_front',
      shapes: [
        'M108 50 C122 46 132 54 134 78 C134 106 128 124 118 134 C106 124 100 104 102 78 C102 60 104 52 108 50 Z'
      ],
      fibers: ['M114 56 L114 128', 'M124 56 L122 128'],
      tp: [118, 92],
      refer: [[118, 48, 16, 14], [116, 134, 14, 12]]
    },
    'brachialis-coracobrachialis': {
      view: 'arm_front',
      shapes: [
        'M104 94 L132 94 L128 140 L106 140 Z',
        'M126 44 L142 52 L134 92 L124 90 Z'
      ],
      fibers: ['M112 98 L112 136', 'M122 98 L122 136'],
      tp: [118, 118],
      refer: [[88, 236, 14, 14], [118, 132, 16, 12]]
    },
    'triceps-brachii': {
      view: 'arm_back',
      shapes: [
        'M106 54 C122 46 140 54 142 84 C140 110 132 128 122 136 C110 128 102 108 102 82 Z'
      ],
      fibers: ['M114 58 L120 130', 'M130 58 L124 130'],
      tp: [122, 92],
      refer: [[122, 136, 16, 14], [108, 198, 12, 24]]
    },
    'brachioradialis': {
      view: 'arm_front',
      shapes: [
        'M96 112 C90 136 88 166 96 214 L106 214 C104 170 106 142 106 116 Z'
      ],
      fibers: ['M100 120 L98 208'],
      tp: [98, 150],
      refer: [[96, 134, 12, 12], [90, 230, 14, 14]]
    },
    'pronator-teres': {
      view: 'arm_front',
      shapes: [
        'M134 132 L138 144 L102 174 L98 162 Z'
      ],
      fibers: ['M134 138 L102 168'],
      tp: [118, 154],
      refer: [[102, 214, 16, 16]]
    },
    'wrist-extensors': {
      view: 'arm_back',
      shapes: [
        'M136 132 C148 152 148 184 140 218 L124 218 C126 184 124 156 126 134 Z'
      ],
      fibers: ['M134 138 L134 214', 'M140 146 L138 214'],
      tp: [136, 156],
      refer: [[142, 134, 14, 14], [130, 238, 18, 16]]
    },
    'wrist-flexors': {
      view: 'arm_front',
      shapes: [
        'M134 132 C142 154 140 186 132 218 L114 218 C114 184 118 154 124 134 Z'
      ],
      fibers: ['M130 138 L126 214', 'M124 142 L120 214'],
      tp: [128, 162],
      refer: [[134, 134, 14, 14], [124, 224, 16, 14]]
    },
    'apl-epb': {
      view: 'arm_back',
      shapes: [
        'M128 176 L146 214 L158 238 L148 242 L134 216 L122 182 Z'
      ],
      fibers: ['M128 182 L152 236'],
      tp: [142, 214],
      refer: [[154, 234, 16, 16]]
    },
    'hand-intrinsics': {
      view: 'arm_front',
      shapes: [
        'M94 222 C104 220 112 228 110 242 C102 246 92 242 90 232 Z',
        'M112 226 L134 226 L134 244 L112 244 Z'
      ],
      fibers: ['M98 226 L104 238', 'M118 228 L118 242', 'M128 228 L128 242'],
      tp: [100, 234],
      refer: [[88, 240, 14, 14], [120, 258, 18, 12]]
    },

    // -------- 4. 核心腹壁、膈肌与脊柱深层（9 块） --------
    'diaphragm': {
      view: 'torso_front',
      shapes: [
        'M72 128 C88 104 110 108 120 116 C130 108 152 104 168 128 C150 120 132 124 120 130 C108 124 90 120 72 128 Z'
      ],
      fibers: ['M84 122 Q104 110 120 122', 'M120 122 Q136 110 156 122'],
      tp: [100, 118],
      refer: [[120, 130, 38, 12], [66, 52, 14, 12]]
    },
    'transversus-abdominis': {
      view: 'torso_front',
      shapes: [
        'M72 138 L168 138 L166 204 L74 204 Z'
      ],
      fibers: ['M76 150 L164 150', 'M76 166 L164 166', 'M76 182 L164 182', 'M76 196 L164 196'],
      tp: [96, 174],
      refer: [[120, 174, 44, 24]]
    },
    'rectus-abdominis': {
      view: 'torso_front',
      shapes: [
        'M100 124 L117 124 L117 236 L104 236 Z',
        'M123 124 L140 124 L136 236 L123 236 Z'
      ],
      fibers: ['M102 146 L116 146', 'M103 170 L116 170', 'M104 194 L116 194', 'M124 146 L138 146', 'M124 170 L137 170', 'M124 194 L136 194'],
      tp: [110, 188],
      refer: [[120, 134, 28, 14], [120, 224, 26, 14]]
    },
    'external-oblique': {
      view: 'torso_front',
      shapes: [
        'M70 122 L98 138 L100 208 L74 194 Z',
        'M170 122 L142 138 L140 208 L166 194 Z'
      ],
      fibers: ['M74 134 L96 154', 'M74 158 L96 178', 'M166 134 L144 154', 'M166 158 L144 178'],
      tp: [154, 158],
      refer: [[148, 214, 18, 16], [154, 138, 18, 14]]
    },
    'internal-oblique': {
      view: 'torso_front',
      shapes: [
        'M74 198 L100 144 L102 214 L78 212 Z',
        'M166 198 L140 144 L138 214 L162 212 Z'
      ],
      fibers: ['M78 198 L98 164', 'M82 208 L100 184', 'M162 198 L142 164', 'M158 208 L140 184'],
      tp: [150, 192],
      refer: [[138, 224, 20, 14]]
    },
    'quadratus-lumborum': {
      view: 'torso_back',
      shapes: [
        'M126 142 L156 142 L162 204 L126 204 Z'
      ],
      fibers: ['M134 146 L136 200', 'M148 146 L154 200', 'M130 156 L156 196'],
      tp: [144, 174],
      refer: [[142, 222, 20, 18], [168, 232, 14, 16]]
    },
    'erector-spinae': {
      view: 'torso_back',
      shapes: [
        'M100 54 L116 54 L116 218 L94 218 Z',
        'M124 54 L140 54 L146 218 L124 218 Z'
      ],
      fibers: ['M106 60 L104 212', 'M134 60 L136 212'],
      tp: [134, 168],
      refer: [[136, 228, 22, 18], [134, 136, 18, 22]]
    },
    'lumbar-multifidus': {
      view: 'torso_back',
      shapes: [
        'M110 146 L119 146 L119 234 L106 234 Z',
        'M121 146 L130 146 L134 234 L121 234 Z'
      ],
      fibers: ['M118 154 L110 170', 'M118 176 L110 194', 'M122 154 L130 170', 'M122 176 L130 194'],
      tp: [126, 196],
      refer: [[120, 214, 18, 22]]
    },
    'pelvic-floor': {
      view: 'torso_front',
      shapes: [
        'M92 232 C106 248 134 248 148 232 C136 240 104 240 92 232 Z'
      ],
      fibers: ['M98 236 Q120 245 142 236'],
      tp: [120, 240],
      refer: [[120, 242, 24, 12]]
    },

    // -------- 5. 骨盆、髋臀与大腿（12 块） --------
    'iliopsoas': {
      view: 'hip_front',
      shapes: [
        'M124 20 L138 22 L152 104 L144 128 L134 126 L136 96 L124 44 Z',
        'M142 64 C156 60 168 68 170 86 L152 114 L140 94 Z'
      ],
      fibers: ['M130 28 L142 122', 'M158 72 L148 112'],
      tp: [146, 92],
      refer: [[148, 126, 16, 18], [120, 44, 16, 26]]
    },
    'gluteus-maximus': {
      view: 'hip_back',
      shapes: [
        'M122 72 C148 68 174 82 182 112 C180 134 168 148 146 150 C130 148 122 134 122 112 Z',
        'M118 72 C92 68 66 82 58 112 C60 134 72 148 94 150 C110 148 118 134 118 112 Z'
      ],
      fibers: ['M126 84 L174 116', 'M126 108 L170 134', 'M114 84 L66 116'],
      tp: [150, 114],
      refer: [[150, 124, 24, 22]]
    },
    'gluteus-medius': {
      view: 'hip_back',
      shapes: [
        'M134 62 C156 58 174 68 182 92 L176 112 L154 96 Z'
      ],
      fibers: ['M144 66 L176 106', 'M162 68 L176 106'],
      tp: [160, 82],
      refer: [[154, 102, 24, 24], [126, 78, 18, 16]]
    },
    'gluteus-minimus': {
      view: 'hip_back',
      shapes: [
        'M146 78 C162 76 174 84 178 104 L172 112 L154 98 Z'
      ],
      fibers: ['M152 84 L174 106'],
      tp: [164, 92],
      refer: [[166, 148, 16, 44], [164, 218, 14, 34]]
    },
    'piriformis-deep-rotators': {
      view: 'hip_back',
      shapes: [
        'M126 88 L176 104 L174 114 L126 104 Z'
      ],
      fibers: ['M130 94 L172 108', 'M130 100 L172 110'],
      tp: [152, 101],
      refer: [[156, 122, 20, 18], [156, 184, 16, 48]]
    },
    'tfl-itb': {
      view: 'hip_front',
      shapes: [
        'M168 68 L182 76 L186 124 L174 128 Z',
        'M176 124 L184 124 L174 244 L166 244 Z'
      ],
      fibers: ['M176 76 L180 122', 'M180 128 L170 240'],
      tp: [178, 98],
      refer: [[176, 168, 12, 46], [170, 242, 12, 12]]
    },
    'rectus-femoris': {
      view: 'hip_front',
      shapes: [
        'M154 92 C164 118 166 176 160 232 L148 232 C142 176 144 118 154 92 Z'
      ],
      fibers: ['M154 104 L154 226', 'M154 134 L161 154', 'M154 134 L147 154'],
      tp: [154, 142],
      refer: [[154, 244, 16, 16]]
    },
    'vastus-medialis-obliquus': {
      view: 'hip_front',
      shapes: [
        'M138 166 C146 184 148 214 148 238 C136 236 128 220 130 194 Z'
      ],
      fibers: ['M134 190 L146 216', 'M133 210 L146 232'],
      tp: [138, 214],
      refer: [[142, 244, 14, 14]]
    },
    'vastus-lateralis-intermedius': {
      view: 'hip_front',
      shapes: [
        'M166 116 C178 140 178 194 170 238 L158 236 C162 192 162 146 160 118 Z'
      ],
      fibers: ['M168 128 L166 230', 'M173 148 L168 230'],
      tp: [168, 182],
      refer: [[170, 206, 14, 38]]
    },
    'biceps-femoris': {
      view: 'hip_back',
      shapes: [
        'M142 126 C158 144 172 184 170 242 L158 242 C154 192 146 156 136 132 Z'
      ],
      fibers: ['M142 136 L164 236', 'M152 152 L166 236'],
      tp: [158, 186],
      refer: [[158, 244, 16, 14], [156, 198, 14, 34]]
    },
    'semitendinosus-semimembranosus': {
      view: 'hip_back',
      shapes: [
        'M138 126 C146 154 148 198 144 242 L132 242 C130 196 130 154 132 128 Z'
      ],
      fibers: ['M136 136 L138 236', 'M142 144 L142 236'],
      tp: [138, 184],
      refer: [[138, 144, 16, 18], [138, 244, 14, 14]]
    },
    'hip-adductors': {
      view: 'hip_front',
      shapes: [
        'M124 114 L144 128 L142 222 L130 222 L124 146 Z'
      ],
      fibers: ['M126 122 L140 162', 'M126 134 L138 214'],
      tp: [134, 162],
      refer: [[132, 122, 16, 16], [138, 236, 14, 14]]
    },

    // -------- 6. 小腿与足踝足底内在肌（9 块） --------
    'gastrocnemius': {
      view: 'leg_back',
      shapes: [
        'M138 56 C148 54 154 74 154 114 L148 164 L136 126 C132 96 132 66 138 56 Z',
        'M172 56 C162 54 156 74 156 114 L162 164 L174 126 C178 96 178 66 172 56 Z',
        'M150 156 L160 156 L159 242 L151 242 Z'
      ],
      fibers: ['M144 68 L150 144', 'M166 68 L160 144', 'M155 162 L155 238'],
      tp: [144, 96],
      refer: [[154, 246, 16, 14], [154, 118, 20, 32]]
    },
    'soleus': {
      view: 'leg_back',
      shapes: [
        'M136 86 C148 76 162 76 174 86 C176 126 170 168 160 206 L150 206 C140 168 134 126 136 86 Z',
        'M151 200 L159 200 L159 244 L151 244 Z'
      ],
      fibers: ['M144 96 L153 196', 'M166 96 L157 196'],
      tp: [155, 168],
      refer: [[155, 248, 16, 16]]
    },
    'tibialis-anterior': {
      view: 'leg_front',
      shapes: [
        'M156 64 C166 78 168 132 160 190 L146 238 L142 234 L152 184 C152 134 152 84 156 64 Z'
      ],
      fibers: ['M160 76 L156 184'],
      tp: [160, 108],
      refer: [[148, 228, 14, 14], [142, 256, 12, 10]]
    },
    'tibialis-posterior': {
      view: 'leg_back',
      shapes: [
        'M146 78 L162 78 L156 186 L142 232 L136 228 L146 182 Z'
      ],
      fibers: ['M154 84 L150 184', 'M148 186 L140 226'],
      tp: [152, 134],
      refer: [[140, 234, 14, 14], [154, 252, 16, 12]]
    },
    'fibularis-longus-brevis': {
      view: 'leg_front',
      shapes: [
        'M168 68 C176 94 176 152 170 220 L162 224 L164 154 C164 108 164 82 168 68 Z'
      ],
      fibers: ['M170 78 L168 216'],
      tp: [170, 108],
      refer: [[168, 224, 14, 16]]
    },
    'popliteus': {
      view: 'leg_back',
      shapes: [
        'M168 38 L172 48 L144 68 L140 56 Z'
      ],
      fibers: ['M168 44 L144 60'],
      tp: [156, 54],
      refer: [[155, 48, 18, 14]]
    },
    'flexor-digitorum-hallucis-longus': {
      view: 'leg_back',
      shapes: [
        'M140 112 L152 112 L148 202 L140 236 L136 232 L140 198 Z',
        'M158 120 L168 120 L162 206 L144 238 L140 234 L154 202 Z'
      ],
      fibers: ['M146 118 L144 200', 'M162 126 L156 202'],
      tp: [154, 166],
      refer: [[154, 254, 18, 12]]
    },
    'extensor-digitorum-hallucis-longus': {
      view: 'leg_front',
      shapes: [
        'M162 78 L170 82 L166 198 L168 254 L144 256 L156 198 Z'
      ],
      fibers: ['M165 88 L162 198', 'M160 202 L150 250', 'M164 202 L164 250'],
      tp: [164, 134],
      refer: [[156, 246, 18, 14]]
    },
    'plantar-intrinsics-fascia': {
      view: 'foot_plantar',
      shapes: [
        'M36 206 C62 196 86 196 112 208 L108 214 C84 206 60 206 36 213 Z',
        'M176 214 L156 96 L168 92 L182 96 L196 102 L184 214 Z'
      ],
      fibers: ['M42 208 Q74 202 106 210', 'M176 210 L162 98', 'M178 210 L176 96', 'M180 210 L190 104'],
      tp: [176, 168],
      refer: [[72, 206, 24, 10], [176, 214, 18, 18], [176, 118, 22, 20]]
    }
  };

  function renderBodyMapSvg(m) {
    const cfg = MUSCLE_MAPS[m.id] || MUSCLE_MAPS['scm'];
    const base = BASE_SILHOUETTES[cfg.view] || BASE_SILHOUETTES.torso_front;
    const isTight = /易紧张|短缩|作恶者|代偿/.test(m.roleType || '');
    const gradId = `bmGrad_${escHtml(m.id)}`;
    const c1 = isTight ? '#ef4444' : '#0284c7';
    const c2 = isTight ? '#f97316' : '#14b8a6';
    const referFill = isTight ? '#ef4444' : '#0ea5e9';
    const tp = cfg.tp || [120, 120];

    return `
      <svg class="muscle-bodymap-svg" viewBox="0 0 240 296" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escHtml(m.name)}人体解剖位置高亮定位图">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c1}" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="${c2}" stop-opacity="0.88"/>
          </linearGradient>
          <filter id="bmBlur_${escHtml(m.id)}" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4"/>
          </filter>
        </defs>

        <!-- 画板柔和底框 -->
        <rect x="2" y="2" width="236" height="292" rx="14" class="bm-bg"/>

        <!-- 顶部极简视角徽章 -->
        <rect x="10" y="10" width="114" height="20" rx="10" class="bm-view-pill"/>
        <text x="67" y="23.5" text-anchor="middle" class="bm-view-txt">${escHtml(base.viewLabel)}</text>

        <rect x="172" y="10" width="58" height="20" rx="10" class="bm-tag-pill ${isTight ? 'is-tight' : 'is-weak'}"/>
        <text x="201" y="23.5" text-anchor="middle" class="bm-tag-txt ${isTight ? 'is-tight' : 'is-weak'}">${isTight ? '易紧缩' : '易薄弱'}</text>

        <!-- 人体骨骼轮廓底图（垂直微偏留出顶/底图例） -->
        <g transform="translate(0, 12)">
          ${base.svg}

          <!-- 牵涉痛扩散热区（柔和半透明脉冲区） -->
          ${(cfg.refer || []).map(([cx, cy, rx, ry]) => `
            <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${referFill}" opacity="0.22" filter="url(#bmBlur_${escHtml(m.id)})"/>
            <ellipse cx="${cx}" cy="${cy}" rx="${Math.max(4, rx * 0.52)}" ry="${Math.max(4, ry * 0.52)}" fill="none" stroke="${referFill}" stroke-width="1" stroke-dasharray="2.5 2.5" opacity="0.55"/>
          `).join('')}

          <!-- 真实解剖形态高亮肌肉 -->
          ${(cfg.shapes || []).map((d) => `
            <path d="${d}" fill="url(#${gradId})" stroke="${isTight ? '#991b1b' : '#0369a1'}" stroke-width="1.3" stroke-linejoin="round"/>
          `).join('')}

          <!-- 肌肉纤维走向纹理 -->
          ${(cfg.fibers || []).map((d) => `
            <path d="${d}" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="1.1" stroke-linecap="round"/>
          `).join('')}

          <!-- 激痛点精准靶心红标 -->
          <circle cx="${tp[0]}" cy="${tp[1]}" r="8.5" fill="${c1}" opacity="0.24"/>
          <circle cx="${tp[0]}" cy="${tp[1]}" r="5" fill="#fef08a" stroke="#991b1b" stroke-width="1.8"/>
          <text x="${tp[0]}" y="${tp[1] + 2.8}" text-anchor="middle" fill="#991b1b" font-size="7.8" font-weight="900">✕</text>
        </g>

        <!-- 底部极简图例条（绝不重复大段文字） -->
        <line x1="14" y1="274" x2="226" y2="274" class="bm-divider"/>
        <circle cx="24" cy="284" r="4" fill="${c1}"/>
        <text x="32" y="287.5" class="bm-legend-txt">高亮肌束位置</text>
        <circle cx="116" cy="284" r="4" fill="#fef08a" stroke="#991b1b" stroke-width="1.3"/>
        <text x="124" y="287.5" class="bm-legend-txt">激痛点/牵涉热区</text>
      </svg>
    `;
  }

  // ===================== 三、为全身 40 招康复动作生成「人形肌肉发力路线图解」 =====================
  // 智能匹配动作对应的骨骼人形视角、目标发力肌群高亮路径与清晰力学箭头（红=向心发力 / 蓝=双向拉伸 / 金=神经双向滑动）
  function resolveExerciseMuscles(ex) {
    const txt = [ex.name, ex.targets, ex.indications].join(' ');
    const ids = [];
    const rules = [
      [/深层颈屈|收下巴|CCFT/, 'deep-neck-flexors'],
      [/胸锁乳突/, 'scm'],
      [/斜角肌/, 'scalenes'],
      [/枕下/, 'suboccipitals'],
      [/肩胛提肌/, 'levator-scapulae'],
      [/上斜方/, 'upper-trapezius'],
      [/中下斜方|YTW|墙面天使|靠墙天使|胸椎翻书|穿针/, 'mid-lower-trapezius'],
      [/菱形/, 'rhomboids'],
      [/前锯|墙滑|俯卧撑/, 'serratus-anterior'],
      [/胸小肌/, 'pectoralis-minor'],
      [/胸大肌|门框开胸/, 'pectoralis-major'],
      [/冈上/, 'supraspinatus'],
      [/冈下|小圆|外旋|肩袖/, 'infraspinatus'],
      [/肩胛下/, 'subscapularis'],
      [/背阔/, 'latissimus-dorsi'],
      [/三角肌/, 'deltoid'],
      [/肱二头/, 'biceps-brachii'],
      [/肱三头/, 'triceps-brachii'],
      [/旋前圆/, 'pronator-teres'],
      [/网球肘|伸腕|Tyler|前臂伸/, 'wrist-extensors'],
      [/高尔夫|屈腕|前臂屈/, 'wrist-flexors'],
      [/妈妈手|拇/, 'apl-epb'],
      [/手内在|握力/, 'hand-intrinsics'],
      [/膈肌|DNS|吹气球|PRI|呼吸/, 'diaphragm'],
      [/腹横|死虫|鸟狗|平板|卷腹|McGill|核心/, 'transversus-abdominis'],
      [/腹外斜|腹斜|侧桥|帕洛夫/, 'external-oblique'],
      [/腰方/, 'quadratus-lumborum'],
      [/竖脊|麦肯基|眼镜蛇|猫牛/, 'erector-spinae'],
      [/多裂/, 'lumbar-multifidus'],
      [/盆底/, 'pelvic-floor'],
      [/髂腰|托马斯|弓步/, 'iliopsoas'],
      [/臀大|臀桥|硬拉/, 'gluteus-maximus'],
      [/臀中|蚌式|螃蟹|骨盆提降|侧卧外展/, 'gluteus-medius'],
      [/梨状|4字|穿针/, 'piriformis-deep-rotators'],
      [/髂胫束|阔筋膜/, 'tfl-itb'],
      [/VMO|股内侧|终末伸膝|TKE/, 'vastus-medialis-obliquus'],
      [/股四头|靠墙静蹲|股直肌/, 'rectus-femoris'],
      [/腘绳|北欧|股二头/, 'biceps-femoris'],
      [/内收|哥本哈根/, 'hip-adductors'],
      [/腓肠|提踵/, 'gastrocnemius'],
      [/比目鱼/, 'soleus'],
      [/胫骨前|勾脚/, 'tibialis-anterior'],
      [/胫骨后|夹球/, 'tibialis-posterior'],
      [/腓骨|外翻|平衡/, 'fibularis-longus-brevis'],
      [/短足|足底|足趾|抓毛巾/, 'plantar-intrinsics-fascia']
    ];
    for (const [rx, mid] of rules) {
      if (rx.test(txt) && !ids.includes(mid)) ids.push(mid);
      if (ids.length >= 2) break;
    }
    if (!ids.length) {
      const regFallback = {
        'head-neck': 'deep-neck-flexors',
        'shoulder-back': 'mid-lower-trapezius',
        'arm-forearm': 'wrist-extensors',
        'core-spine': 'transversus-abdominis',
        'hip-thigh': 'gluteus-medius',
        'leg-foot': 'plantar-intrinsics-fascia'
      };
      ids.push(regFallback[ex.region] || 'transversus-abdominis');
    }
    return ids;
  }

  function renderExerciseRouteSvg(ex) {
    const mIds = resolveExerciseMuscles(ex);
    const primaryCfg = MUSCLE_MAPS[mIds[0]] || MUSCLE_MAPS['transversus-abdominis'];
    const base = BASE_SILHOUETTES[primaryCfg.view] || BASE_SILHOUETTES.torso_front;
    const isStretch = ex.category === 'stretch';
    const isNeuro = ex.category === 'neuro';
    const mainColor = isStretch ? '#0284c7' : (isNeuro ? '#d97706' : '#0f766e');
    const secColor = isStretch ? '#38bdf8' : (isNeuro ? '#f59e0b' : '#14b8a6');
    const arrowLabel = isStretch ? '双向牵伸路线' : (isNeuro ? '神经滑动路线' : '收缩发力路线');
    const uid = escHtml(ex.id || 'ex');

    // 取主肌激痛点/中心作为力学箭头起止基准
    const tp = primaryCfg.tp || [120, 130];
    const ax1 = Math.max(24, tp[0] - 28);
    const ax2 = Math.min(216, tp[0] + 28);
    const ay1 = Math.max(36, tp[1] - 22);
    const ay2 = Math.min(248, tp[1] + 22);

    // 筛选同视角下的多块高亮肌群
    const sameViewCfgs = mIds.map((id) => MUSCLE_MAPS[id]).filter((c) => c && c.view === primaryCfg.view);

    return `
      <svg class="ex-route-svg" viewBox="0 0 240 278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escHtml(ex.name)}肌肉发力路线图解">
        <defs>
          <linearGradient id="exGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${mainColor}" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="${secColor}" stop-opacity="0.82"/>
          </linearGradient>
          <marker id="exArr_${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${isStretch ? '#0284c7' : (isNeuro ? '#d97706' : '#ef4444')}"/>
          </marker>
        </defs>

        <rect x="2" y="2" width="236" height="274" rx="13" class="bm-bg"/>
        <rect x="10" y="9" width="114" height="19" rx="9.5" class="bm-view-pill"/>
        <text x="67" y="22" text-anchor="middle" class="bm-view-txt">${escHtml(base.viewLabel)}</text>

        <rect x="130" y="9" width="100" height="19" rx="9.5" fill="${mainColor}" opacity="0.16"/>
        <text x="180" y="22" text-anchor="middle" fill="${mainColor}" font-size="9.5" font-weight="800">${arrowLabel}</text>

        <g transform="translate(0, 6)">
          ${base.svg}

          <!-- 高亮目标靶肌群 -->
          ${sameViewCfgs.map((c) => (c.shapes || []).map((d) => `
            <path d="${d}" fill="url(#exGrad_${uid})" stroke="${mainColor}" stroke-width="1.3" stroke-linejoin="round"/>
          `).join('') + (c.fibers || []).map((d) => `
            <path d="${d}" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="1.1" stroke-linecap="round"/>
          `).join('')).join('')}

          <!-- 清晰的肌肉力学发力 / 牵伸 / 神经滑行路线箭头 -->
          ${isStretch ? `
            <line x1="${ax1}" y1="${ay1}" x2="${ax2}" y2="${ay2}" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="4 2.5" marker-start="url(#exArr_${uid})" marker-end="url(#exArr_${uid})"/>
          ` : (isNeuro ? `
            <path d="M${ax1} ${ay1} Q${tp[0] + 16} ${tp[1]} ${ax2} ${ay2}" fill="none" stroke="#d97706" stroke-width="2.8" stroke-dasharray="5 2.5" marker-start="url(#exArr_${uid})" marker-end="url(#exArr_${uid})"/>
          ` : `
            <line x1="${ax1}" y1="${ay1}" x2="${tp[0] - 4}" y2="${tp[1] - 3}" stroke="#ef4444" stroke-width="2.5" marker-end="url(#exArr_${uid})"/>
            <line x1="${ax2}" y1="${ay2}" x2="${tp[0] + 4}" y2="${tp[1] + 3}" stroke="#ef4444" stroke-width="2.5" marker-end="url(#exArr_${uid})"/>
            <circle cx="${tp[0]}" cy="${tp[1]}" r="5.5" fill="#fef08a" stroke="#dc2626" stroke-width="1.8"/>
          `)}
        </g>

        <line x1="14" y1="256" x2="226" y2="256" class="bm-divider"/>
        <circle cx="24" cy="266" r="4" fill="${mainColor}"/>
        <text x="32" y="269.5" class="bm-legend-txt">主练靶肌群</text>
        <line x1="112" y1="266" x2="128" y2="266" stroke="${isStretch ? '#0284c7' : (isNeuro ? '#d97706' : '#ef4444')}" stroke-width="2.4"/>
        <text x="134" y="269.5" class="bm-legend-txt">${isStretch ? '拉开方向' : (isNeuro ? '滑行方向' : '发力汇聚')}</text>
      </svg>
    `;
  }

  window.MUSCLE_BODYMAP = {
    renderBodyMapSvg,
    renderExerciseRouteSvg,
    MUSCLE_MAPS
  };
})();
