// 岐黄 · 协和 医学全科图文典藏 — 🕹️ 可拖动「关节动作 × 206骨骼力线 × 实时肌肉牵动」生物力学交互实验室
// 支持：鼠标/手指在人形画布直接拖拽 ＋ 丝滑滑块控制 ＋ 一键自动循环演示
// 实时高亮：🔴 主动发力肌（随角度强度变化）｜ 🟡 协同稳定肌 ｜ 🔵 被拉长/离心拮抗肌 ｜ 🟢 重力铅垂力线与实时生物力学指标
(function () {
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

  // ===================== 二、8 大全身经典动作实时模拟器定义 =====================
  const SCENES = [
    {
      id: 'shoulder_abd',
      icon: '🙋',
      name: '抬臂上举（肩肱节律）',
      short: '抬臂上举',
      min: 0,
      max: 180,
      defaultVal: 115,
      unit: '°',
      dragHint: '拖动下方滑块或直接上下拖拽画面中的右手腕，观察 0°→180° 抬臂时肌肉与肩胛骨联动！',
      compute(val) {
        const a = clamp(val, 0, 180);
        // 肩肱节律 2:1：前 30° 以盂肱关节为主，30° 后每抬 3° 中盂肱占 2°、肩胛骨上回旋占 1°
        const scapRot = a <= 30 ? a * 0.1 : Math.min(60, 3 + (a - 30) * 0.38);
        const ghAngle = a - scapRot;
        const inPainArc = a >= 60 && a <= 120;

        // 坐标计算（正面躯干整体微右移留足左上 HUD 空间，肩关节枢纽 216,104）
        const sx = 216, sy = 104;
        const rad = deg2rad(90 - a); // 0° 向下(+90°), 90° 水平向右(0°), 180° 向上(-90°)
        const ex = sx + Math.cos(rad) * 76;
        const ey = sy + Math.sin(rad) * 76;
        const wx = ex + Math.cos(rad - 0.08) * 68;
        const wy = ey + Math.sin(rad - 0.08) * 68;

        const supraspinatusLoad = a <= 45 ? 95 : Math.max(45, 95 - (a - 45) * 0.35);
        const deltoidLoad = clamp(a * 1.1, 15, 100);
        const serratusLoad = a < 30 ? 20 : clamp(20 + (a - 30) * 0.65, 20, 100);
        const stretchLoad = clamp((a / 180) * 100, 5, 100);

        const phase = a < 20
          ? '启动期（0°–20°）：冈上肌率先启动外展，并将肱骨头向内下拉稳定在肩盂中心'
          : (a <= 90
            ? '中段主力期（20°–90°）：三角肌中束爆发主力，肩袖下压防撞击，肩胛开始上回旋'
            : (a <= 140
              ? '高举疼痛弧过渡（90°–140°）：前锯肌 ＋ 上/下斜方肌形成黄金力偶驱动肩胛骨大幅上旋'
              : '完全过顶终末期（140°–180°）：需胸椎微伸展配合，背阔肌与胸大肌被拉至最长！'));

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="y" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <!-- 角度参照弧线 -->
            <path d="M ${sx} ${sy + 72} A 72 72 0 0 0 ${sx} ${sy - 72}" fill="none" class="sim-guide-arc"/>
            <!-- 疼痛弧 60°-120° 淡橙警告扇形 -->
            <path d="M ${sx} ${sy} L ${sx + 62} ${sy + 36} A 72 72 0 0 0 ${sx + 62} ${sy - 36} Z" fill="${inPainArc ? 'rgba(245,158,11,0.22)' : 'rgba(245,158,11,0.07)'}"/>
            <text x="${sx + 76}" y="${sy + 26}" class="sim-mini-txt" fill="#d97706">60°–120° 敏感弧</text>

            <!-- 正面人体骨骼轮廓（固定中轴 x=158） -->
            <circle cx="158" cy="50" r="22" class="sim-bone-fill"/>
            <line x1="158" y1="72" x2="158" y2="256" class="sim-bone-line"/>
            <path d="M116 94 Q158 84 214 98" fill="none" class="sim-bone-thick"/>
            <path d="M120 104 L196 104 L188 208 L128 208 Z" class="sim-torso-fill"/>
            <path d="M124 208 C138 226 178 226 192 208 L188 254 L128 254 Z" class="sim-bone-fill"/>
            <!-- 左臂自然垂落参照 -->
            <line x1="112" y1="104" x2="100" y2="228" class="sim-bone-thick"/>

            <!-- 动态旋转肩胛骨（展示真实肩肱 2:1 上回旋！） -->
            <g transform="rotate(${-scapRot.toFixed(1)}, 186, 118)">
              <path d="M176 102 L210 106 L184 158 Z" class="sim-scapula"/>
            </g>

            <!-- 🔵 被拉长拮抗肌：背阔肌 & 胸大肌（随抬臂角度拉伸变长发光） -->
            <path d="M170 196 Q200 158 ${(sx + ex * 0.45) / 1.45} ${(sy + ey * 0.45) / 1.45}" fill="none" stroke="#38bdf8" stroke-width="${(2.5 + stretchLoad * 0.04).toFixed(1)}" stroke-dasharray="5 3" opacity="${(0.35 + stretchLoad * 0.006).toFixed(2)}"/>
            <path d="M164 118 Q192 112 ${(sx + ex * 0.4) / 1.4} ${(sy + ey * 0.4) / 1.4}" fill="none" stroke="#0284c7" stroke-width="${(2 + stretchLoad * 0.035).toFixed(1)}" stroke-dasharray="4 3" opacity="${(0.3 + stretchLoad * 0.006).toFixed(2)}"/>

            <!-- 🟡 协同稳定肌：前锯肌 & 上下斜方肌力偶 -->
            <path d="M160 76 L204 98" fill="none" stroke="#eab308" stroke-width="${(2.2 + serratusLoad * 0.035).toFixed(1)}" stroke-linecap="round" opacity="${(0.3 + serratusLoad * 0.007).toFixed(2)}"/>
            <path d="M186 148 Q206 144 210 124" fill="none" stroke="#f59e0b" stroke-width="${(2.5 + serratusLoad * 0.04).toFixed(1)}" stroke-linecap="round" opacity="${(0.35 + serratusLoad * 0.0065).toFixed(2)}"/>

            <!-- 动态右臂骨骼（肱骨 + 尺桡骨） -->
            <line x1="${sx}" y1="${sy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" class="sim-bone-active"/>
            <line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${wx.toFixed(1)}" y2="${wy.toFixed(1)}" class="sim-bone-active"/>

            <!-- 🔴 主动发力肌：冈上肌 + 三角肌中束（实时发光加粗！） -->
            <path d="M180 100 Q202 92 ${(sx + ex * 0.25) / 1.25} ${(sy + ey * 0.25) / 1.25}" fill="none" stroke="#ef4444" stroke-width="${(2.8 + supraspinatusLoad * 0.035).toFixed(1)}" stroke-linecap="round"/>
            <path d="M${sx - 4} ${sy - 8} Q${((sx + ex) / 2 + 6).toFixed(1)} ${((sy + ey) / 2 - 10).toFixed(1)} ${(sx + (ex - sx) * 0.56).toFixed(1)} ${(sy + (ey - sy) * 0.56).toFixed(1)}" fill="none" stroke="#f97316" stroke-width="${(3 + deltoidLoad * 0.055).toFixed(1)}" stroke-linecap="round"/>

            <!-- 关节枢纽 & 可拖拽手腕手柄 -->
            <circle cx="${sx}" cy="${sy}" r="6.5" class="sim-joint"/>
            <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="5" class="sim-joint"/>
            <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="10" class="sim-drag-handle"/>
            <text x="${wx.toFixed(1)}" y="${(wy + 3.5).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>

            <!-- 实时数据 HUD（清爽左侧独立区，零压人头） -->
            <text x="16" y="28" class="sim-hud-title">总外展：${a}°</text>
            <text x="16" y="46" class="sim-hud-sub">盂肱关节 ${Math.round(ghAngle)}°</text>
            <text x="16" y="62" class="sim-hud-sub">肩胛上旋 ${Math.round(scapRot)}°</text>
            ${inPainArc ? `<rect x="14" y="266" width="124" height="22" rx="11" fill="#fef3c7" stroke="#f59e0b"/><text x="76" y="280.5" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">⚠ 肩峰撞击敏感弧</text>` : ''}
          </svg>
        `;

        return {
          svg,
          phase,
          metrics: [
            { label: '当前抬臂角度', value: `${a}°`, tone: inPainArc ? 'warn' : 'ok' },
            { label: '肩胛骨上回旋', value: `${Math.round(scapRot)}°`, tone: 'info' },
            { label: '三角肌发力比', value: `${Math.round(deltoidLoad)}%`, tone: 'hot' },
            { label: '背阔/胸肌拉伸度', value: `${Math.round(stretchLoad)}%`, tone: 'cool' }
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
      name: '低头刷手机（颈椎力线）',
      short: '低头颈椎',
      min: 0,
      max: 60,
      defaultVal: 45,
      unit: '°',
      dragHint: '拖动滑块看头颅从 0° 中立低头至 60° 时，重力铅垂线偏移与颈后肌承受负荷暴增至 27 kg！',
      compute(val) {
        const a = clamp(val, 0, 60);
        // 经典 Hansraj 生物力学模型：0°=5kg, 15°=12kg, 30°=18kg, 45°=22kg, 60°=27kg
        const loadKg = (5 + a * 0.37).toFixed(1);
        const rad = deg2rad(a);
        const cx = 195, cy = 164; // C7-T1 颈胸交界枢纽
        const neckLen = 58;
        const hx = cx + Math.sin(rad) * neckLen;
        const hy = cy - Math.cos(rad) * neckLen;
        const headCx = hx + Math.sin(rad + 0.15) * 28;
        const headCy = hy - Math.cos(rad + 0.15) * 28;
        const danger = a >= 30;
        const strainPct = Math.round((a / 60) * 100);

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="x" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <!-- 理想侧面重力铅垂线（耳屏→肩峰垂直参考线） -->
            <line x1="${cx}" y1="26" x2="${cx}" y2="274" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5 4"/>
            <text x="${cx + 8}" y="38" text-anchor="start" fill="#10b981" font-size="10.5" font-weight="700">理想重力铅垂线</text>

            <!-- 固定侧面胸廓与胸椎 -->
            <path d="M160 166 C188 156 226 168 234 218 L230 278 L158 278 Z" class="sim-torso-fill"/>
            <path d="M188 164 Q176 218 184 274" fill="none" class="sim-bone-thick"/>
            <circle cx="${cx}" cy="${cy}" r="7" fill="${danger ? '#ef4444' : '#0f766e'}"/>
            <text x="${cx - 14}" y="${cy + 18}" text-anchor="end" class="sim-mini-txt">C7 富贵包受力点</text>

            <!-- 实际头颅重心铅垂线 & 偏移力臂（置顶于胸廓之上，确保标注完整清晰） -->
            <line x1="${headCx.toFixed(1)}" y1="${headCy.toFixed(1)}" x2="${headCx.toFixed(1)}" y2="262" stroke="${danger ? '#ef4444' : '#f59e0b'}" stroke-width="1.6" stroke-dasharray="3 3"/>
            ${a > 4 ? `
              <line x1="${cx}" y1="246" x2="${headCx.toFixed(1)}" y2="246" stroke="#ef4444" stroke-width="2.4"/>
              <text x="${(headCx + 6).toFixed(1)}" y="250" text-anchor="start" fill="#dc2626" font-size="10.5" font-weight="800">偏移 +${Math.round(a * 0.18)} cm</text>
            ` : ''}

            <!-- 颈椎动态前倾弧 -->
            <path d="M${cx} ${cy} Q${((cx + hx) / 2 + a * 0.14).toFixed(1)} ${((cy + hy) / 2).toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" class="sim-bone-active"/>

            <!-- 🔴 颈后拉长过载肌群（上斜方肌/头夹肌/肩胛提肌/枕下肌群拼命死拉防掉头！） -->
            <path d="M174 224 Q174 178 ${(hx - 14).toFixed(1)} ${(hy + 4).toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="${(2.6 + strainPct * 0.055).toFixed(1)}" stroke-linecap="round"/>

            <!-- 🔵 颈前缩短紧张肌（胸锁乳突肌 + 胸小肌） -->
            <path d="M216 176 L${(hx + 8).toFixed(1)} ${(hy + 6).toFixed(1)}" fill="none" stroke="#38bdf8" stroke-width="${(2 + strainPct * 0.03).toFixed(1)}" stroke-dasharray="4 3"/>

            <!-- 动态前倾头颅 -->
            <g transform="translate(${headCx.toFixed(1)}, ${headCy.toFixed(1)}) rotate(${a})">
              <ellipse cx="0" cy="0" rx="28" ry="33" class="sim-bone-fill"/>
              <path d="M24 -6 L33 4 L26 12" fill="none" class="sim-bone-line"/>
              <circle cx="14" cy="-6" r="3" fill="#64748b"/>
              <circle cx="-4" cy="4" r="4" fill="#0f766e"/>
            </g>

            <!-- 手机示意（低头大于 15° 出现） -->
            ${a >= 15 ? `
              <rect x="296" y="196" width="12" height="32" rx="3" transform="rotate(-24 302 212)" fill="#334155"/>
              <line x1="${(headCx + 24).toFixed(1)}" y1="${(headCy + 6).toFixed(1)}" x2="296" y2="204" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
            ` : ''}

            <!-- 实时负荷警示 HUD -->
            <text x="18" y="28" class="sim-hud-title">低头角度：${a}°</text>
            <text x="18" y="48" fill="${danger ? '#dc2626' : '#0f766e'}" font-size="15" font-weight="900">颈椎实时负重：${loadKg} kg</text>
            <text x="18" y="66" class="sim-hud-sub">${a < 15 ? '✅ 理想力线，肌群能耗最低' : (a < 35 ? '🟡 颈后肌开始离心加班酸僵' : '🚨 相当于脖子上挂 4–5 颗保龄球！')}</text>
          </svg>
        `;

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
      name: '深蹲下肢动力链',
      short: '深蹲力链',
      min: 0,
      max: 110,
      defaultVal: 75,
      unit: '°',
      dragHint: '拖动屈膝深度（0° 直立 → 110° 深蹲），观察重心铅垂线始终锚定足中，股四头、臀大肌与核心协同！',
      compute(val) {
        const depth = clamp(val, 0, 110);
        const t = depth / 110;
        // 侧面右向深蹲动力学模型（脚踝锚定 215, 252）
        const ax = 218, ay = 252;
        const shinAng = deg2rad(88 - t * 24); // 胫骨前倾（踝背屈）
        const kx = ax + Math.cos(shinAng) * 76;
        const ky = ay - Math.sin(shinAng) * 76;
        const thighAng = deg2rad(92 + t * 92); // 大腿向后下方折叠
        const hx = kx + Math.cos(thighAng) * 78;
        const hy = ky - Math.sin(thighAng) * 78;
        const trunkAng = deg2rad(88 - t * 34); // 躯干挺直前倾与胫骨平行！
        const sx = hx + Math.cos(trunkAng) * 84;
        const sy = hy - Math.sin(trunkAng) * 84;
        const quadLoad = Math.round(15 + t * 85);
        const gluteLoad = Math.round(10 + Math.pow(t, 1.15) * 90);
        const ankleDorsi = Math.round(t * 26);

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="y" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <!-- 地面线 & 足中重心铅垂线（深蹲核心力线！） -->
            <line x1="80" y1="264" x2="350" y2="264" class="sim-bone-line"/>
            <line x1="${ax + 12}" y1="24" x2="${ax + 12}" y2="266" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5 4"/>
            <text x="${ax + 18}" y="38" fill="#10b981" font-size="10.5" font-weight="700">重心铅垂线（锚定足中）</text>

            <!-- 足底骨架 -->
            <path d="M${ax - 12} 262 L${ax + 44} 262 L${ax + 34} 250 L${ax} 250 Z" class="sim-bone-fill"/>

            <!-- 🔵 被拉长离心控制肌：臀大肌后弧 + 比目鱼肌/跟腱 -->
            <path d="M${(hx - 14).toFixed(1)} ${(hy - 4).toFixed(1)} Q${((hx + kx) / 2 - 14).toFixed(1)} ${((hy + ky) / 2 + 10).toFixed(1)} ${kx.toFixed(1)} ${ky.toFixed(1)}" fill="none" stroke="#38bdf8" stroke-width="${(2.5 + t * 3.5).toFixed(1)}" stroke-dasharray="5 3"/>
            <path d="M${(kx - 8).toFixed(1)} ${(ky + 8).toFixed(1)} L${ax - 6} ${ay}" fill="none" stroke="#0284c7" stroke-width="${(2 + t * 3).toFixed(1)}" stroke-dasharray="4 3"/>

            <!-- 🟡 稳定核心筒（腹横肌/多裂肌锁稳腰椎不塌不弓） -->
            <line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#eab308" stroke-width="11" stroke-linecap="round" opacity="0.28"/>

            <!-- 动态下肢与脊柱骨骼 -->
            <line x1="${ax}" y1="${ay}" x2="${kx.toFixed(1)}" y2="${ky.toFixed(1)}" class="sim-bone-active"/>
            <line x1="${kx.toFixed(1)}" y1="${ky.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" class="sim-bone-active"/>
            <line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" class="sim-bone-active"/>
            <circle cx="${(sx + Math.cos(trunkAng) * 20).toFixed(1)}" cy="${(sy - Math.sin(trunkAng) * 20).toFixed(1)}" r="15" class="sim-bone-fill"/>
            <!-- 前伸平衡手臂 -->
            <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + 56).toFixed(1)}" y2="${(sy + 8).toFixed(1)}" class="sim-bone-thick"/>

            <!-- 🔴 主动发力肌：股四头肌前侧 + 臀大肌伸髋引擎 -->
            <path d="M${(hx + 6).toFixed(1)} ${(hy - 4).toFixed(1)} Q${((hx + kx) / 2 + 12).toFixed(1)} ${((hy + ky) / 2 - 12).toFixed(1)} ${(kx + 4).toFixed(1)} ${(ky - 4).toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="${(3 + quadLoad * 0.05).toFixed(1)}" stroke-linecap="round"/>
            <path d="M${(hx - 10).toFixed(1)} ${(hy - 12).toFixed(1)} Q${(hx - 18).toFixed(1)} ${(hy + 8).toFixed(1)} ${((hx + kx) / 2 - 4).toFixed(1)} ${((hy + ky) / 2 + 6).toFixed(1)}" fill="none" stroke="#f97316" stroke-width="${(3 + gluteLoad * 0.05).toFixed(1)}" stroke-linecap="round"/>

            <!-- 关节枢纽 & 髋部拖拽点 -->
            <circle cx="${ax}" cy="${ay}" r="5.5" class="sim-joint"/>
            <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="6" class="sim-joint"/>
            <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="9.5" class="sim-drag-handle"/>
            <text x="${hx.toFixed(1)}" y="${(hy + 3.5).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>

            <text x="18" y="28" class="sim-hud-title">屈膝深度：${depth}°</text>
            <text x="18" y="46" class="sim-hud-sub">踝背屈 ${ankleDorsi}° · 躯干与小腿平行</text>
          </svg>
        `;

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
      name: '弯腰护脊（髋铰链力学）',
      short: '弯腰护脊',
      min: 0,
      max: 85,
      defaultVal: 55,
      unit: '°',
      dragHint: '拖动躯干前屈角（0°→85°），实时对比髋铰链直背发力如何让臀腿扛起负荷、保护 L4/L5 椎间盘！',
      compute(val) {
        const a = clamp(val, 0, 85);
        const t = a / 85;
        const ax = 200, ay = 252;
        const kx = ax + 8;
        const ky = ay - 76;
        const hx = kx - 12 - t * 34; // 屁股主动向后推！
        const hy = ky - 74 + t * 14;
        const rad = deg2rad(90 - a);
        const sx = hx + Math.cos(rad) * 86;
        const sy = hy - Math.sin(rad) * 86;
        const discGood = Math.round(100 + t * 55); // 髋铰链直背可控内压
        const discBad = Math.round(100 + t * 165); // 对比：弓腰直腿弯腰飙至 265%！
        const hamStretch = Math.round(15 + t * 85);

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="y" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <line x1="70" y1="264" x2="350" y2="264" class="sim-bone-line"/>
            <!-- 髋部后推方向绿色引导箭 -->
            <line x1="${(hx - 14).toFixed(1)}" y1="${hy.toFixed(1)}" x2="${(hx - 48).toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#10b981" stroke-width="2.2" stroke-dasharray="3 3"/>
            <text x="${(hx - 52).toFixed(1)}" y="${(hy + 4).toFixed(1)}" text-anchor="end" fill="#10b981" font-size="10.5" font-weight="800">← 屈髋向后推臀</text>

            <!-- 🔵 腘绳肌 & 臀大肌离心拉长蓄能（后表链！） -->
            <path d="M${(hx - 6).toFixed(1)} ${(hy + 8).toFixed(1)} L${(kx - 10).toFixed(1)} ${ky}" fill="none" stroke="#38bdf8" stroke-width="${(3 + t * 4.5).toFixed(1)}" stroke-dasharray="5 3"/>

            <!-- 🟡 脊柱中立木棍参照线（头-胸-骶三点一线！） -->
            <line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${(sx + Math.cos(rad) * 26).toFixed(1)}" y2="${(sy - Math.sin(rad) * 26).toFixed(1)}" stroke="#10b981" stroke-width="2" stroke-dasharray="4 3"/>

            <!-- 动态骨骼 -->
            <line x1="${ax}" y1="${ay}" x2="${kx}" y2="${ky}" class="sim-bone-active"/>
            <line x1="${kx}" y1="${ky}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" class="sim-bone-active"/>
            <line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" class="sim-bone-active"/>
            <circle cx="${(sx + Math.cos(rad) * 20).toFixed(1)}" cy="${(sy - Math.sin(rad) * 20).toFixed(1)}" r="15" class="sim-bone-fill"/>
            <!-- 下垂搬物手臂紧贴大腿前侧 -->
            <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + 6).toFixed(1)}" y2="${Math.min(242, sy + 92).toFixed(1)}" class="sim-bone-thick"/>
            <rect x="${(sx - 6).toFixed(1)}" y="${Math.min(238, sy + 88).toFixed(1)}" width="24" height="20" rx="4" fill="#0284c7" opacity="0.85"/>

            <!-- 🔴 主动发力：竖脊肌等长保护 + 臀大肌后链推起 -->
            <path d="M${(hx - 4).toFixed(1)} ${(hy - 8).toFixed(1)} L${(sx - 4).toFixed(1)} ${(sy - 8).toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="${(3 + t * 4).toFixed(1)}" stroke-linecap="round"/>

            <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="6.5" class="sim-joint"/>
            <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="9.5" class="sim-drag-handle"/>
            <text x="${sx.toFixed(1)}" y="${(sy + 3.5).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>

            <text x="18" y="28" class="sim-hud-title">髋铰链前倾：${a}°</text>
            <text x="18" y="46" fill="#059669" font-size="12.5" font-weight="800">✅ 直背髋铰链腰压：${discGood}%</text>
            <text x="18" y="64" fill="#dc2626" font-size="11.5" font-weight="700">❌ 若直腿弓腰弯背：飙升至 ${discBad}%！</text>
          </svg>
        `;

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
      name: '正常步态周期（8 时相）',
      short: '动态步态',
      min: 0,
      max: 100,
      defaultVal: 18,
      unit: '%',
      dragHint: '拖动 0%→100% 步态周期滑块（或点自动播放），看每走一步到底是哪几块肌肉接力工作！',
      compute(val) {
        const p = clamp(val, 0, 100);
        const rad = (p / 100) * Math.PI * 2;
        const hx = 210, hy = 136;
        // 右腿（实色主观测腿）与左腿（浅色对侧参考腿）正弦步态运动学近似
        const rHip = Math.sin(rad + 0.9) * 26;
        const rKnee = Math.max(0, -Math.cos(rad - 0.5) * 52 + 12);
        const lHip = Math.sin(rad + 0.9 + Math.PI) * 26;
        const lKnee = Math.max(0, -Math.cos(rad - 0.5 + Math.PI) * 52 + 12);

        const rkx = hx + Math.sin(deg2rad(rHip)) * 66;
        const rky = hy + Math.cos(deg2rad(rHip)) * 66;
        const rax = rkx + Math.sin(deg2rad(rHip - rKnee)) * 64;
        const ray = rky + Math.cos(deg2rad(rHip - rKnee)) * 64;

        const lkx = hx + Math.sin(deg2rad(lHip)) * 66;
        const lky = hy + Math.cos(deg2rad(lHip)) * 66;
        const lax = lkx + Math.sin(deg2rad(lHip - lKnee)) * 64;
        const lay = lky + Math.cos(deg2rad(lHip - lKnee)) * 64;

        let phaseName = '', phaseDesc = '', activePrime = [], activeStab = [], activeStretch = [];
        if (p < 12) {
          phaseName = '① 初次触地 & 承重反应（0–12%）';
          phaseDesc = '右脚跟刚落地刹那：胫骨前肌离心防拍脚，股四头肌微屈缓震，臀中肌强力启动锁骨盆！';
          activePrime = [{ id: 'tibialis-anterior', name: '胫骨前肌（离心防拍脚）' }, { id: 'rectus-femoris', name: '股四头肌（微屈吸震）' }];
          activeStab = [{ id: 'gluteus-medius', name: '臀中肌（锁住对侧骨盆不下坠）' }, { id: 'gluteus-maximus', name: '臀大肌（防躯干前冲）' }];
          activeStretch = [{ id: 'gastrocnemius', name: '小腿三头肌（准备承重拉长）' }];
        } else if (p < 35) {
          phaseName = '② 支撑中期（12–35%）';
          phaseDesc = '单腿承重黄金期：臀中肌达全周期发力峰值稳住骨盆，比目鱼肌控制胫骨前移速度！';
          activePrime = [{ id: 'gluteus-medius', name: '臀中肌（单腿稳盆总司令）' }, { id: 'soleus', name: '比目鱼肌（控胫骨前倾）' }];
          activeStab = [{ id: 'tibialis-posterior', name: '胫骨后肌（托稳足弓不塌）' }, { id: 'transversus-abdominis', name: '腹横肌（躯干中立）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（随伸髋开始拉长）' }];
        } else if (p < 62) {
          phaseName = '③ 支撑末期 & 蹬离推进（35–62%）';
          phaseDesc = '脚跟离地蹬地加速：腓肠肌与比目鱼肌爆发推进，足底绞盘机制锁紧足弓，髂腰肌拉满蓄势！';
          activePrime = [{ id: 'gastrocnemius', name: '腓肠肌（爆发蹬离地面）' }, { id: 'soleus', name: '比目鱼肌（强力跖屈推进）' }];
          activeStab = [{ id: 'plantar-intrinsics-fascia', name: '足底筋膜（大脚趾背伸锁足弓）' }, { id: 'gluteus-maximus', name: '臀大肌（完成髋伸展）' }];
          activeStretch = [{ id: 'iliopsoas', name: '髂腰肌（伸髋拉满准备弹回）' }];
        } else if (p < 85) {
          phaseName = '④ 摆动初/中期（62–85%）';
          phaseDesc = '右腿离地向前摆动：髂腰肌屈髋提腿、胫骨前肌背屈勾脚防脚尖扫地拖行！';
          activePrime = [{ id: 'iliopsoas', name: '髂腰肌（核心屈髋提腿）' }, { id: 'tibialis-anterior', name: '胫骨前肌（勾脚尖防垂足拖地）' }];
          activeStab = [{ id: 'rectus-abdominis', name: '腹肌群（锚定骨盆防前倾）' }];
          activeStretch = [{ id: 'gluteus-maximus', name: '臀大肌（摆动前屈拉长）' }];
        } else {
          phaseName = '⑤ 摆动末期减速（85–100%）';
          phaseDesc = '脚跟即将再次着地：腘绳肌强力离心刹车减速防膝过伸，股四头肌准备伸膝触地！';
          activePrime = [{ id: 'biceps-femoris', name: '腘绳肌（离心急刹车防拉伤）' }, { id: 'tibialis-anterior', name: '胫骨前肌（保持足跟先落地）' }];
          activeStab = [{ id: 'gluteus-maximus', name: '臀大肌（预激活准备承重）' }];
          activeStretch = [{ id: 'biceps-femoris', name: '腘绳肌（全步态最大拉伸位！）' }];
        }

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="x" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <line x1="60" y1="268" x2="360" y2="268" class="sim-bone-line"/>
            <!-- 躯干与头颅 -->
            <circle cx="${hx + 2}" cy="46" r="16" class="sim-bone-fill"/>
            <line x1="${hx}" y1="62" x2="${hx}" y2="${hy}" class="sim-bone-thick"/>
            <!-- 对侧左腿（浅色参照） -->
            <line x1="${hx}" y1="${hy}" x2="${lkx.toFixed(1)}" y2="${lky.toFixed(1)}" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" opacity="0.45"/>
            <line x1="${lkx.toFixed(1)}" y1="${lky.toFixed(1)}" x2="${lax.toFixed(1)}" y2="${lay.toFixed(1)}" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round" opacity="0.45"/>
            <!-- 对侧摆臂 -->
            <line x1="${hx}" y1="74" x2="${(hx - Math.sin(deg2rad(rHip)) * 46).toFixed(1)}" y2="${(74 + 54).toFixed(1)}" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
            <!-- 主观测右腿骨骼 -->
            <line x1="${hx}" y1="${hy}" x2="${rkx.toFixed(1)}" y2="${rky.toFixed(1)}" class="sim-bone-active"/>
            <line x1="${rkx.toFixed(1)}" y1="${rky.toFixed(1)}" x2="${rax.toFixed(1)}" y2="${ray.toFixed(1)}" class="sim-bone-active"/>
            <line x1="${rax.toFixed(1)}" y1="${ray.toFixed(1)}" x2="${(rax + 22).toFixed(1)}" y2="${(ray + 4).toFixed(1)}" class="sim-bone-active"/>
            <!-- 高亮当前相主力肌 -->
            <path d="M${hx} ${hy} L${rkx.toFixed(1)} ${rky.toFixed(1)}" stroke="${p < 35 || p >= 85 ? '#ef4444' : '#f97316'}" stroke-width="9" stroke-linecap="round" opacity="0.32"/>
            <path d="M${rkx.toFixed(1)} ${rky.toFixed(1)} L${rax.toFixed(1)} ${ray.toFixed(1)}" stroke="${p >= 35 && p < 62 ? '#ef4444' : '#38bdf8'}" stroke-width="8" stroke-linecap="round" opacity="0.32"/>

            <circle cx="${hx}" cy="${hy}" r="6.5" class="sim-joint"/>
            <circle cx="${rkx.toFixed(1)}" cy="${rky.toFixed(1)}" r="5.5" class="sim-joint"/>
            <circle cx="${rax.toFixed(1)}" cy="${ray.toFixed(1)}" r="9" class="sim-drag-handle"/>
            <text x="${rax.toFixed(1)}" y="${(ray + 3.5).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇄</text>

            <text x="18" y="28" class="sim-hud-title">步态进度：${p}%</text>
            <text x="18" y="46" class="sim-hud-sub">${p < 62 ? '支撑相（占 60%）' : '摆动相（占 40%）'}</text>
          </svg>
        `;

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
      name: '屈肘弯举（主动 vs 拮抗）',
      short: '屈肘拮抗',
      min: 0,
      max: 135,
      defaultVal: 90,
      unit: '°',
      dragHint: '拖动屈肘角度（0° 伸直 → 135° 屈肘），直观观察神经“交互抑制”：肱二头缩短鼓起时，肱三头同步拉长放松！',
      compute(val) {
        const a = clamp(val, 0, 135);
        const t = a / 135;
        const sx = 180, sy = 64;
        const ex = 180, ey = 176;
        const rad = deg2rad(90 - a);
        const wx = ex + Math.cos(rad) * 102;
        const wy = ey + Math.sin(rad) * 102;
        // 90° 时前臂水平，重力力臂达到最大 100%！
        const torquePct = Math.round(Math.sin(deg2rad(a)) * 100);
        const bulge = 12 + t * 14;

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="y" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <!-- 固定肱骨 -->
            <circle cx="${sx}" cy="${sy}" r="14" class="sim-bone-fill"/>
            <line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" class="sim-bone-active"/>
            <!-- 动态尺桡骨 -->
            <line x1="${ex}" y1="${ey}" x2="${wx.toFixed(1)}" y2="${wy.toFixed(1)}" class="sim-bone-active"/>
            <!-- 哑铃负重与向下重力矢量箭 -->
            <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="12" fill="#334155"/>
            <line x1="${wx.toFixed(1)}" y1="${(wy + 12).toFixed(1)}" x2="${wx.toFixed(1)}" y2="${(wy + 54).toFixed(1)}" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="4 3"/>

            <!-- 🔴 主动肌：肱二头肌（随屈肘缩短变鼓变亮！） -->
            <path d="M${sx + 8} ${sy + 14} Q${sx + 10 + bulge} ${(sy + ey) / 2} ${(ex + (wx - ex) * 0.24).toFixed(1)} ${(ey + (wy - ey) * 0.24).toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="${(6 + t * 8).toFixed(1)}" stroke-linecap="round"/>

            <!-- 🔵 拮抗肌：肱三头肌（神经交互抑制同步拉长变细！） -->
            <path d="M${sx - 10} ${sy + 14} Q${sx - 18 + t * 5} ${(sy + ey) / 2} ${ex - 8} ${ey + 6}" fill="none" stroke="#38bdf8" stroke-width="${(8 - t * 4).toFixed(1)}" stroke-dasharray="5 3" stroke-linecap="round"/>

            <circle cx="${ex}" cy="${ey}" r="7" class="sim-joint"/>
            <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="9.5" class="sim-drag-handle"/>
            <text x="${wx.toFixed(1)}" y="${(wy + 3.5).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>

            <text x="18" y="28" class="sim-hud-title">屈肘角度：${a}°</text>
            <text x="18" y="46" class="sim-hud-sub">重力阻力矩：${torquePct}%（90°最大）</text>
          </svg>
        `;

        return {
          svg,
          phase: a < 30 ? '低角伸直位：肱二头肌处于拉长位、重力力臂最小；肱肌与肱桡肌协助启动屈肘。' : (a >= 75 && a <= 105 ? '90° 峰值力矩区：前臂水平与重力线垂直，肱二头肌承受 100% 最大机械张力！' : '顶峰收缩位：肱二头肌缩短鼓起至极限，脊髓同步向拮抗肌肱三头肌发送抑制信号使其放松！'),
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
      name: '躯干旋转（螺旋筋膜链）',
      short: '螺旋旋转',
      min: -45,
      max: 45,
      defaultVal: 32,
      unit: '°',
      dragHint: '左右拖动旋转角度（-45° 左转 ↔ +45° 右转），直观看到《解剖列车》螺旋线跨过腹白线对角发力！',
      compute(val) {
        const a = clamp(val, -45, 45);
        const absA = Math.abs(a);
        const dirRight = a >= 0;
        const shift = (a / 45) * 34;
        const diagPct = Math.round((absA / 45) * 100);

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="x" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <!-- 骨盆相对稳固底座 -->
            <path d="M158 214 C176 202 244 202 262 214 L256 260 L164 260 Z" class="sim-bone-fill"/>
            <!-- 脊柱中轴 -->
            <line x1="210" y1="54" x2="210" y2="250" class="sim-bone-line"/>
            <!-- 动态旋转胸廓与肩带 -->
            <path d="M${(148 + shift * 0.5).toFixed(1)} 94 L${(272 + shift * 0.5).toFixed(1)} 94 L${(252 + shift * 0.15).toFixed(1)} 206 L${(168 + shift * 0.15).toFixed(1)} 206 Z" class="sim-torso-fill"/>
            <line x1="${(132 + shift).toFixed(1)}" y1="94" x2="${(288 + shift).toFixed(1)}" y2="94" class="sim-bone-active"/>
            <circle cx="${(210 + shift * 0.45).toFixed(1)}" cy="54" r="20" class="sim-bone-fill"/>

            <!-- 🔴 对角螺旋主动肌：向左转=右腹外斜+左腹内斜；向右转=左腹外斜+右腹内斜！ -->
            ${dirRight ? `
              <path d="M${(166 + shift * 0.35).toFixed(1)} 130 L210 176 L248 218" fill="none" stroke="#ef4444" stroke-width="${(3 + diagPct * 0.05).toFixed(1)}" stroke-linecap="round"/>
              <path d="M${(254 + shift * 0.35).toFixed(1)} 130 L210 176 L172 218" fill="none" stroke="#38bdf8" stroke-width="${(2.2 + diagPct * 0.03).toFixed(1)}" stroke-dasharray="5 3"/>
            ` : `
              <path d="M${(254 + shift * 0.35).toFixed(1)} 130 L210 176 L172 218" fill="none" stroke="#ef4444" stroke-width="${(3 + diagPct * 0.05).toFixed(1)}" stroke-linecap="round"/>
              <path d="M${(166 + shift * 0.35).toFixed(1)} 130 L210 176 L248 218" fill="none" stroke="#38bdf8" stroke-width="${(2.2 + diagPct * 0.03).toFixed(1)}" stroke-dasharray="5 3"/>
            `}

            <circle cx="${(288 + shift).toFixed(1)}" cy="94" r="9.5" class="sim-drag-handle"/>
            <text x="${(288 + shift).toFixed(1)}" y="97.5" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇄</text>

            <text x="16" y="28" class="sim-hud-title">${a === 0 ? '躯干中立：0°' : (dirRight ? `躯干右旋：+${a}°` : `躯干左旋：${a}°`)}</text>
            <text x="16" y="46" class="sim-hud-sub">胸椎贡献 ~80% 旋转</text>
            <text x="16" y="61" class="sim-hud-sub">腰椎仅宜 ~10–15° 抗旋</text>
          </svg>
        `;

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
      name: '勾脚踮脚（足弓绞盘）',
      short: '足踝足弓',
      min: -20,
      max: 45,
      defaultVal: 28,
      unit: '°',
      dragHint: '拖动脚踝从 -20° 勾脚背屈到 +45° 踮脚跖屈，看小腿三头肌/胫前肌切换与足弓绞盘拱起！',
      compute(val) {
        const a = clamp(val, -20, 45);
        const isPlantar = a >= 0;
        const pct = isPlantar ? Math.round((a / 45) * 100) : Math.round((Math.abs(a) / 20) * 100);
        const ax = 185, ay = 192;
        const rad = deg2rad(a);
        const toeX = ax + Math.cos(rad) * 96;
        const toeY = ay + Math.sin(rad) * 96 + 22;
        const heelX = ax - Math.cos(rad) * 34;
        const heelY = ay - Math.sin(rad) * 34 + 22;

        const svg = `
          <svg class="sim-svg" viewBox="0 0 420 300" data-sim-drag="y" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="416" height="296" rx="16" class="sim-bg"/>
            <!-- 固定小腿胫腓骨 -->
            <line x1="${ax}" y1="34" x2="${ax}" y2="${ay}" class="sim-bone-active"/>
            <line x1="${ax - 14}" y1="46" x2="${ax - 14}" y2="${ay + 4}" class="sim-bone-line"/>

            <!-- 🔴/🔵 后侧：腓肠肌/比目鱼肌 + 跟腱 -->
            <path d="M${ax - 22} 54 Q${ax - 44} 112 ${heelX.toFixed(1)} ${heelY.toFixed(1)}" fill="none" stroke="${isPlantar ? '#ef4444' : '#38bdf8'}" stroke-width="${(isPlantar ? 4 + pct * 0.05 : 3 + pct * 0.03).toFixed(1)}" stroke-dasharray="${isPlantar ? '' : '5 3'}" stroke-linecap="round"/>

            <!-- 🔴/🔵 前侧：胫骨前肌 -->
            <path d="M${ax + 12} 62 L${(ax + 16).toFixed(1)} ${(ay - 12).toFixed(1)} L${((ax + toeX) / 2).toFixed(1)} ${((ay + toeY) / 2).toFixed(1)}" fill="none" stroke="${!isPlantar ? '#ef4444' : '#38bdf8'}" stroke-width="${(!isPlantar ? 4 + pct * 0.05 : 2.5 + pct * 0.025).toFixed(1)}" stroke-dasharray="${!isPlantar ? '' : '5 3'}" stroke-linecap="round"/>

            <!-- 动态足骨架与内侧纵弓曲线 -->
            <path d="M${heelX.toFixed(1)} ${heelY.toFixed(1)} Q${((heelX + toeX) / 2 + 6).toFixed(1)} ${((heelY + toeY) / 2 - 14 - (isPlantar ? pct * 0.08 : 0)).toFixed(1)} ${toeX.toFixed(1)} ${toeY.toFixed(1)}" fill="none" class="sim-bone-active"/>
            <!-- 🟡 足底筋膜绞盘弓弦 -->
            <line x1="${heelX.toFixed(1)}" y1="${(heelY + 4).toFixed(1)}" x2="${toeX.toFixed(1)}" y2="${(toeY + 4).toFixed(1)}" stroke="#eab308" stroke-width="${(2.5 + (isPlantar ? pct * 0.03 : 0)).toFixed(1)}"/>

            <circle cx="${ax}" cy="${ay}" r="7" class="sim-joint"/>
            <circle cx="${toeX.toFixed(1)}" cy="${toeY.toFixed(1)}" r="9.5" class="sim-drag-handle"/>
            <text x="${toeX.toFixed(1)}" y="${(toeY + 3.5).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">⇅</text>

            <text x="16" y="28" class="sim-hud-title">${isPlantar ? `踮脚跖屈：+${a}°` : `勾脚背屈：${a}°`}</text>
            <text x="16" y="46" class="sim-hud-sub">${isPlantar ? '距骨前滑 · 拉起足弓' : '距骨后滑（凹凸定律）'}</text>
            <text x="16" y="284" class="sim-hud-sub">${isPlantar ? '小腿三头肌 ＋ 胫后肌收紧推起足底绞盘' : '胫骨前肌主动拉起足背 · 温和牵伸跟腱'}</text>
          </svg>
        `;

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

  // ===================== 三、自动播放定时器与画布拖拽绑定 =====================
  let _playTimer = null;
  let _playDir = 1;

  function stopAutoPlay() {
    if (_playTimer) {
      clearInterval(_playTimer);
      _playTimer = null;
    }
  }

  function renderSimulatorTab(ctx) {
    const { state } = ctx;
    const sub = state.simSubTab || 'sim'; // 'sim' | 'skeleton'
    const sceneId = state.simSceneId || 'shoulder_abd';
    const scene = SCENES.find((s) => s.id === sceneId) || SCENES[0];
    const curVal = state.simVal !== undefined && state.simVal !== null ? Number(state.simVal) : scene.defaultVal;
    const res = scene.compute(curVal);
    const isPlaying = !!state.simPlaying;

    return `
      <div class="subblock-nav-bar" style="margin-bottom:16px;">
        <button class="chip ${sub === 'sim' ? 'active' : ''}" data-sim-sub="sim">🕹️ 可拖动动作 × 肌肉牵动实时模拟（8大动作）</button>
        <button class="chip ${sub === 'skeleton' ? 'active' : ''}" data-sim-sub="skeleton">🦴 全身 206 块骨骼 × 639 块肌肉 × 人体三维力线全景</button>
      </div>

      ${sub === 'sim' ? `
        <!-- 8 大动作快速选择胶囊（4×2 网格） -->
        <div class="sim-scene-bar">
          ${SCENES.map((sc) => `
            <button class="sim-scene-pill ${sc.id === scene.id ? 'active' : ''}" data-sim-scene="${escHtml(sc.id)}">
              <span>${sc.icon}</span>
              <strong>${escHtml(sc.short)}</strong>
            </button>
          `).join('')}
        </div>

        <!-- 模拟实验室主体：左实时拖拽动态骨骼人形 × 右实时肌肉牵动面板 -->
        <section class="sim-stage-grid">
          <div class="sim-canvas-panel">
            <div class="sim-canvas-head">
              <div>
                <strong>${scene.icon} ${escHtml(scene.name)}</strong>
                <span>${escHtml(scene.dragHint)}</span>
              </div>
              <button class="btn-outline ${isPlaying ? 'active-mark' : ''}" style="padding:5px 12px;font-size:12.5px;" data-sim-play="1">
                ${isPlaying ? '⏸ 暂停演示' : '▶ 自动循环演示'}
              </button>
            </div>

            <div class="sim-svg-stage" id="simSvgStage" data-min="${scene.min}" data-max="${scene.max}">
              ${res.svg}
            </div>

            <!-- 丝滑触控滑块控制栏 -->
            <div class="sim-slider-bar">
              <span class="sim-slider-end">${scene.min}${scene.unit}</span>
              <input id="simAngleSlider" class="sim-range-input" type="range" min="${scene.min}" max="${scene.max}" step="1" value="${curVal}" />
              <span class="sim-slider-end">${scene.max}${scene.unit}</span>
              <strong class="sim-val-badge" id="simValBadge">${curVal}${scene.unit}</strong>
            </div>

            <div class="sim-legend-row">
              <span><i style="background:#ef4444"></i> 🔴 主动收缩发力肌</span>
              <span><i style="background:#eab308"></i> 🟡 协同稳定核心肌</span>
              <span><i style="background:#38bdf8"></i> 🔵 离心 / 被拉长拮抗肌</span>
              <span><i style="background:#10b981"></i> 🟢 重力铅垂力线</span>
            </div>
          </div>

          <!-- 右侧：实时牵动肌肉反馈面板（点任意肌名直达 60 肌图解！） -->
          <div class="sim-info-panel" id="simInfoPanel">
            ${renderSimInfoInner(res)}
          </div>
        </section>
      ` : `
        <!-- 全身 206 块骨骼 × 639 块骨骼肌 × 人体三维力线完整答疑总览 -->
        <section class="meridian-article-card" style="margin-bottom:18px;">
          <h2 style="margin:0 0 6px;font-size:20px;color:var(--accent);">🦴 成人全身共有 206 块骨骼 ＋ 约 639 块骨骼肌（为何康复聚焦 60 块核心肌？）</h2>
          <p style="margin:0 0 14px;font-size:13.6px;color:var(--text-muted);line-height:1.7;">
            正常成年人全身拥有 <strong>206 块骨骼</strong>（搭建刚性杠杆与保护腔）与 <strong>约 639 块骨骼肌</strong>（约占体重 35%–45%，连同深层微小手足耳鼻表情肌）。临床运动康复提炼出决定 95% 体态、关节稳定与常见痛症的 <strong>60 组核心功能大肌群</strong> 作为实战主线（每一块均已在“60 肌图解”配好精准人形高亮定位图）！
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

        <!-- 人体三维重力力线 ＋ 关节逐层交替总图 -->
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
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-sim-jump="neck_phone">模拟低头力线 →</button></td>
                </tr>
                <tr>
                  <td><strong>2. 正/背面水平对称线</strong></td>
                  <td>双耳垂、双肩峰、双肩胛下角、双髂嵴、双髌骨水平齐平；髌骨朝正前；跟腱笔直无内塌</td>
                  <td>高低肩、功能长短腿、动态膝内扣（X 腿）、扁平足外翻</td>
                  <td><button class="btn-outline" style="padding:3px 9px;font-size:12px;" data-rehab-tab="muscles">查 60 肌人形定位 →</button></td>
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
          <div class="sim-mg-head">🔴 主动收缩发力肌（点肌名看详细图解）</div>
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

  // ===================== 四、高频 60fps 丝滑局部 DOM 更新（拖动不闪屏、零卡顿！） =====================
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

  function bindInteractiveEvents(state) {
    const slider = document.getElementById('simAngleSlider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        stopAutoPlay();
        state.simPlaying = false;
        updateLive(state, e.target.value);
      });
    }
    const stage = document.getElementById('simSvgStage');
    if (stage) {
      let dragging = false;
      let startX = 0, startY = 0, startVal = 0;
      const getScene = () => SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];

      const onDown = (clientX, clientY) => {
        dragging = true;
        stopAutoPlay();
        state.simPlaying = false;
        const sc = getScene();
        startX = clientX;
        startY = clientY;
        startVal = state.simVal !== undefined ? Number(state.simVal) : sc.defaultVal;
        stage.classList.add('is-dragging');
      };
      const onMove = (clientX, clientY) => {
        if (!dragging) return;
        const sc = getScene();
        const svgEl = stage.querySelector('svg');
        const axis = (svgEl && svgEl.dataset.simDrag) || 'y';
        const span = sc.max - sc.min;
        const deltaPx = axis === 'x' ? (clientX - startX) : (startY - clientY);
        // 抬臂/屈肘向上拖增角度，深蹲/弯腰向下拖增角度
        const sign = (sc.id === 'squat_chain' || sc.id === 'hip_hinge') ? -1 : 1;
        const next = startVal + (deltaPx * sign / 160) * span;
        updateLive(state, next);
      };
      const onUp = () => {
        dragging = false;
        stage.classList.remove('is-dragging');
      };

      stage.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (stage.setPointerCapture) try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        onDown(e.clientX, e.clientY);
      });
      stage.addEventListener('pointermove', (e) => {
        if (dragging) {
          e.preventDefault();
          onMove(e.clientX, e.clientY);
        }
      });
      stage.addEventListener('pointerup', onUp);
      stage.addEventListener('pointercancel', onUp);
    }
  }

  function toggleAutoPlay(state, onStopRender) {
    if (_playTimer) {
      stopAutoPlay();
      state.simPlaying = false;
      if (onStopRender) onStopRender();
      return;
    }
    const sc = SCENES.find((s) => s.id === (state.simSceneId || 'shoulder_abd')) || SCENES[0];
    state.simPlaying = true;
    if (onStopRender) onStopRender();
    const step = Math.max(1, Math.round((sc.max - sc.min) / 48));
    _playTimer = setInterval(() => {
      const stage = document.getElementById('simSvgStage');
      if (!stage) { stopAutoPlay(); state.simPlaying = false; return; }
      let cur = state.simVal !== undefined ? Number(state.simVal) : sc.defaultVal;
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
