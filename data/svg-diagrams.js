// 全站高精度中文医学矢量图解库（无损缩放、零错别字、支持灯箱放大）
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.svgDiagrams = {
  // 1. 西医：心脏心动周期与心电图 ECG 同步波形图
  'west-ecg-cycle': {
    title: '正常心电图（ECG）波形解析与心动周期对应机制图',
    caption: 'P波代表心房去极化，PR间期（0.12–0.20s）反映房室传导，QRS波群（<0.12s）代表心室去极化，ST段与T波反映心室复极；ST段弓背抬高为急性透壁心肌梗死核心警报。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <defs>
        <pattern id="ecgGridSmall" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#fecdd3" stroke-width="0.6"/>
        </pattern>
        <pattern id="ecgGridBig" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="url(#ecgGridSmall)"/>
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#fda4af" stroke-width="1.2"/>
        </pattern>
      </defs>
      <rect width="860" height="320" rx="12" fill="#fffafa"/>
      <rect x="24" y="24" width="812" height="200" rx="6" fill="url(#ecgGridBig)" stroke="#fb7185" stroke-width="1.4"/>
      <!-- 基线 -->
      <line x1="24" y1="152" x2="836" y2="152" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1"/>
      <!-- 完整ECG轨迹 -->
      <path d="M 30 152 L 120 152 Q 145 122 170 152 L 228 152 L 244 170 L 266 46 L 288 184 L 306 152 L 385 152 Q 430 98 478 152 L 525 152 Q 542 140 558 152 L 620 152 Q 645 122 670 152 L 728 152 L 744 170 L 766 46 L 788 184 L 806 152 L 832 152"
            fill="none" stroke="#be123c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 关键波标注 -->
      <g font-family="system-ui, -apple-system, sans-serif" font-weight="700" text-anchor="middle">
        <circle cx="145" cy="136" r="4.5" fill="#1d4ed8"/>
        <text x="145" y="114" fill="#1d4ed8" font-size="14">P波</text>
        <text x="145" y="96" fill="#475569" font-size="11" font-weight="500">心房除极</text>

        <text x="240" y="192" fill="#0f172a" font-size="13">Q</text>
        <circle cx="266" cy="46" r="5" fill="#be123c"/>
        <text x="266" y="38" fill="#be123c" font-size="14">R峰</text>
        <text x="292" y="200" fill="#0f172a" font-size="13">S</text>

        <line x1="312" y1="152" x2="380" y2="152" stroke="#0284c7" stroke-width="4.5" opacity="0.5"/>
        <text x="348" y="136" fill="#0369a1" font-size="13">ST段</text>
        <text x="348" y="120" fill="#475569" font-size="11" font-weight="500">心室平台期</text>

        <circle cx="430" cy="124" r="4.5" fill="#0f766e"/>
        <text x="430" y="102" fill="#0f766e" font-size="14">T波</text>
        <text x="430" y="84" fill="#475569" font-size="11" font-weight="500">心室快速复极</text>

        <text x="542" y="135" fill="#64748b" font-size="12">U波</text>
      </g>
      <!-- 间期尺标 -->
      <g stroke="#1e3a8a" stroke-width="1.6" font-family="system-ui, sans-serif">
        <!-- PR 间期 -->
        <line x1="120" y1="242" x2="236" y2="242"/>
        <line x1="120" y1="234" x2="120" y2="250"/>
        <line x1="236" y1="234" x2="236" y2="250"/>
        <text x="178" y="262" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" stroke="none">PR 间期</text>
        <text x="178" y="279" text-anchor="middle" fill="#475569" font-size="11" stroke="none">0.12–0.20 秒</text>
        <!-- QRS 时限 -->
        <line x1="238" y1="242" x2="306" y2="242" stroke="#be123c"/>
        <line x1="238" y1="234" x2="238" y2="250" stroke="#be123c"/>
        <line x1="306" y1="234" x2="306" y2="250" stroke="#be123c"/>
        <text x="272" y="262" text-anchor="middle" fill="#be123c" font-size="12" font-weight="700" stroke="none">QRS 波群</text>
        <text x="272" y="279" text-anchor="middle" fill="#475569" font-size="11" stroke="none">0.06–0.10 秒</text>
        <!-- QT 间期 -->
        <line x1="238" y1="296" x2="478" y2="296" stroke="#0f766e"/>
        <line x1="238" y1="288" x2="238" y2="304" stroke="#0f766e"/>
        <line x1="478" y1="288" x2="478" y2="304" stroke="#0f766e"/>
        <text x="358" y="313" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700" stroke="none">QT 间期（0.32–0.44 秒 · 心室电收缩全过程）</text>
        <!-- RR 间期 -->
        <line x1="266" y1="64" x2="766" y2="64" stroke="#7c3aed" stroke-dasharray="6 4"/>
        <text x="516" y="56" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="700" stroke="none">R-R 间期（心率 = 60 ÷ RR秒数 = 300 ÷ 大格数）</text>
      </g>
      <!-- 临床警报卡片 -->
      <rect x="510" y="236" width="324" height="68" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="526" y="258" fill="#991b1b" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">临床速判要点：</text>
      <text x="526" y="277" fill="#7f1d1d" font-size="11.5" font-family="system-ui, sans-serif">• ST弓背向上抬高 + 病理Q波 → 急性STEMI心肌梗死</text>
      <text x="526" y="294" fill="#7f1d1d" font-size="11.5" font-family="system-ui, sans-serif">• P波消失代以f波 + RR绝对不等 → 心房颤动（房颤）</text>
    </svg>`
  },

  // 2. 西医：三大营养物质代谢中枢（糖酵解 → 三羧酸循环 → 氧化磷酸化）
  'west-biochem-metabolism': {
    title: '细胞能量代谢核心网络：糖酵解 · 三羧酸循环（TCA）· 氧化磷酸化',
    caption: '乙酰辅酶A是糖、脂、氨基酸三大营养物质彻底氧化的共同枢纽；1分子葡萄糖经有氧氧化可净生成 30–32 分子 ATP（无氧酵解仅 2 分子 ATP）。',
    svg: `<svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <defs>
        <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
        <marker id="arrowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
        </marker>
      </defs>
      <rect width="860" height="360" rx="12" fill="#f8fafc"/>
      <!-- 细胞质区域 -->
      <rect x="20" y="20" width="260" height="320" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
      <text x="150" y="46" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="700">细胞质（胞液）· 糖酵解</text>
      <!-- 线粒体区域 -->
      <rect x="300" y="20" width="540" height="320" rx="18" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.8"/>
      <text x="570" y="46" text-anchor="middle" fill="#115e59" font-size="14" font-weight="700">线粒体基质与内膜 · 有氧彻底氧化</text>

      <!-- 糖酵解框 -->
      <g font-family="system-ui, sans-serif" text-anchor="middle">
        <rect x="65" y="68" width="170" height="40" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="150" y="93" fill="#1e40af" font-size="13.5" font-weight="700">葡萄糖（6C）</text>

        <line x1="150" y1="108" x2="150" y2="146" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrowBlue)"/>
        <text x="218" y="130" fill="#dc2626" font-size="10.5" font-weight="600">关键酶：己糖激酶 / PFK-1</text>

        <rect x="55" y="150" width="190" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <text x="150" y="170" fill="#1e3a8a" font-size="13" font-weight="700">2 × 丙酮酸（3C）</text>
        <text x="150" y="186" fill="#1d4ed8" font-size="11">净产 2 ATP + 2 NADH</text>

        <!-- 无氧去路 -->
        <line x1="150" y1="194" x2="150" y2="250" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrowBlue)"/>
        <text x="195" y="226" fill="#b91c1c" font-size="11">缺氧（剧烈运动）</text>
        <rect x="65" y="256" width="170" height="44" rx="8" fill="#fef2f2" stroke="#f87171"/>
        <text x="150" y="276" fill="#991b1b" font-size="13" font-weight="700">乳酸（乳酸循环）</text>
        <text x="150" y="292" fill="#b91c1c" font-size="10.5">总净产仅 2 ATP</text>

        <!-- 进入线粒体 -->
        <line x1="245" y1="172" x2="342" y2="172" stroke="#0f766e" stroke-width="2.4" marker-end="url(#arrowTeal)"/>
        <text x="292" y="160" fill="#0f766e" font-size="10.5" font-weight="700">丙酮酸脱氢酶</text>

        <!-- 脂肪酸 & 氨基酸汇入 -->
        <rect x="330" y="68" width="160" height="36" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
        <text x="410" y="90" fill="#92400e" font-size="12" font-weight="700">脂肪酸 β-氧化 / 生酮氨基酸</text>
        <line x1="410" y1="104" x2="410" y2="146" stroke="#d97706" stroke-width="1.8" marker-end="url(#arrowTeal)"/>

        <!-- 乙酰CoA 枢纽 -->
        <rect x="348" y="150" width="144" height="44" rx="10" fill="#0f766e"/>
        <text x="420" y="170" fill="#ffffff" font-size="13.5" font-weight="700">乙酰 CoA（2C）</text>
        <text x="420" y="186" fill="#ccfbf1" font-size="10.5">三大代谢总枢纽</text>

        <!-- TCA 循环圆环 -->
        <line x1="420" y1="194" x2="420" y2="218" stroke="#0f766e" stroke-width="2" marker-end="url(#arrowTeal)"/>
        <circle cx="420" cy="272" r="50" fill="#ffffff" stroke="#0d9488" stroke-width="3.2"/>
        <text x="420" y="264" fill="#0f766e" font-size="13.5" font-weight="800">三羧酸循环</text>
        <text x="420" y="282" fill="#0d9488" font-size="11.5" font-weight="600">(Krebs / TCA)</text>
        <text x="420" y="298" fill="#475569" font-size="10">产 CO₂ + 3NADH + 1FADH₂ + GTP</text>

        <!-- 电子传递链 -->
        <line x1="472" y1="272" x2="565" y2="210" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arrowBlue)"/>
        <text x="530" y="262" fill="#0369a1" font-size="11" font-weight="700">递氢 / 电子传递</text>

        <rect x="572" y="110" width="244" height="196" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="694" y="138" fill="#0369a1" font-size="14" font-weight="800">线粒体内膜 · 呼吸链</text>
        <text x="694" y="158" fill="#475569" font-size="11.5">复合体 I → CoQ → III → Cyt c → IV</text>
        <rect x="594" y="172" width="200" height="36" rx="6" fill="#e0f2fe"/>
        <text x="694" y="194" fill="#0c4a6e" font-size="12" font-weight="700">质子电化学梯度（ΔpH）驱动</text>
        <rect x="594" y="220" width="200" height="40" rx="6" fill="#0284c7"/>
        <text x="694" y="239" fill="#ffffff" font-size="13" font-weight="800">ATP 合酶（氧化磷酸化）</text>
        <text x="694" y="254" fill="#e0f2fe" font-size="10.5">1 葡萄糖净产 30–32 ATP + H₂O</text>
        <text x="694" y="288" fill="#b91c1c" font-size="10.5" font-weight="600">临床关联：氰化物阻断复合体IV致猝死</text>
      </g>
    </svg>`
  },

  // 3. 西医：神经动作电位与离子通道动态机制
  'west-action-potential': {
    title: '神经细胞动作电位（Action Potential）膜电位与离子通道时相图',
    caption: '静息电位（-70mV，K⁺外流平衡）→ 阈刺激达阈电位（-55mV）→ Na⁺通道爆发开放去极化至 +30mV → Na⁺失活、K⁺通道开放复极化 → 超极化后经 Na⁺-K⁺ 泵恢复。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="320" rx="12" fill="#f8fafc"/>
      <!-- 坐标轴 -->
      <line x1="90" y1="36" x2="90" y2="274" stroke="#334155" stroke-width="2"/>
      <line x1="90" y1="274" x2="810" y2="274" stroke="#334155" stroke-width="2"/>
      <!-- 电位参考虚线 -->
      <line x1="90" y1="68" x2="800" y2="68" stroke="#cbd5e1" stroke-dasharray="4 4"/>
      <line x1="90" y1="126" x2="800" y2="126" stroke="#94a3b8" stroke-dasharray="5 5"/>
      <line x1="90" y1="200" x2="800" y2="200" stroke="#f59e0b" stroke-dasharray="6 4" stroke-width="1.4"/>
      <line x1="90" y1="230" x2="800" y2="230" stroke="#94a3b8" stroke-dasharray="4 4"/>
      <g font-family="system-ui, sans-serif" font-size="12" fill="#334155" text-anchor="end">
        <text x="80" y="72">+30 mV</text>
        <text x="80" y="130">0 mV</text>
        <text x="80" y="204" fill="#b45309" font-weight="700">-55 mV</text>
        <text x="80" y="234">-70 mV</text>
        <text x="80" y="264">-90 mV</text>
      </g>
      <!-- 绝对不应期阴影 -->
      <rect x="242" y="42" width="150" height="230" fill="#dbeafe" opacity="0.45"/>
      <text x="317" y="56" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">绝对不应期</text>
      <!-- 动作电位曲线 -->
      <path d="M 96 230 L 200 230 Q 225 225 242 200 C 266 155 278 68 296 68 C 318 68 358 175 405 248 C 430 268 468 258 520 232 L 790 230"
            fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>
      <!-- 标注点与文字 -->
      <g font-family="system-ui, sans-serif">
        <text x="148" y="220" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">① 静息电位</text>
        <text x="148" y="248" text-anchor="middle" fill="#64748b" font-size="11">K⁺渗漏外流主导</text>

        <circle cx="242" cy="200" r="5" fill="#d97706"/>
        <text x="200" y="184" fill="#b45309" font-size="12" font-weight="700">② 阈电位（全或无定律）</text>

        <text x="278" y="148" text-anchor="end" fill="#dc2626" font-size="12.5" font-weight="700">③ 去极化上升支</text>
        <text x="274" y="164" text-anchor="end" fill="#dc2626" font-size="11">电压门控 Na⁺ 通道开放</text>

        <circle cx="296" cy="68" r="5" fill="#dc2626"/>
        <text x="312" y="84" fill="#991b1b" font-size="12" font-weight="700">峰电位（+30mV，Na⁺失活）</text>

        <text x="392" y="152" fill="#0f766e" font-size="12.5" font-weight="700">④ 复极化下降支</text>
        <text x="392" y="168" fill="#0f766e" font-size="11">电压门控 K⁺ 通道开放外流</text>

        <text x="458" y="294" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="700">⑤ 后超极化（相对不应期）</text>
        <rect x="556" y="76" width="246" height="114" rx="10" fill="#ffffff" stroke="#93c5fd"/>
        <text x="572" y="100" fill="#1e3a8a" font-size="13" font-weight="700">药理与临床直接靶点：</text>
        <text x="572" y="122" fill="#334155" font-size="11.5">• 利多卡因 / 普鲁卡因：阻断 Na⁺ 通道</text>
        <text x="572" y="140" fill="#334155" font-size="11.5">  → 阻断痛觉神经冲动传导（局麻）</text>
        <text x="572" y="160" fill="#334155" font-size="11.5">• 高钾血症：静息电位绝对值减小</text>
        <text x="572" y="178" fill="#b91c1c" font-size="11.5">  → 心肌传导阻滞、甚至心室停搏</text>
      </g>
    </svg>`
  },

  // 4. 西医：酸碱平衡紊乱与动脉血气四步判读流程
  'west-abg-tree': {
    title: '病理生理学核心：动脉血气分析（ABG）四步法判读决策树',
    caption: '正常参考值：pH 7.35–7.45，PaCO₂ 35–45 mmHg，HCO₃⁻ 22–27 mmol/L，AG（阴离子间隙）8–16 mmol/L。口诀：“同向代谢，反向呼吸”。',
    svg: `<svg viewBox="0 0 860 340" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="340" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- Step 1 -->
        <rect x="24" y="24" width="180" height="292" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
        <text x="114" y="52" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">第一步：看 pH</text>
        <rect x="38" y="72" width="152" height="58" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="114" y="96" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="700">pH &lt; 7.35</text>
        <text x="114" y="116" text-anchor="middle" fill="#b91c1c" font-size="11.5">失代偿性酸中毒</text>
        <rect x="38" y="144" width="152" height="58" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
        <text x="114" y="168" text-anchor="middle" fill="#065f46" font-size="13" font-weight="700">pH 7.35–7.45</text>
        <text x="114" y="188" text-anchor="middle" fill="#047857" font-size="11">正常 / 完全代偿 / 混合</text>
        <rect x="38" y="216" width="152" height="58" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
        <text x="114" y="240" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="700">pH &gt; 7.45</text>
        <text x="114" y="260" text-anchor="middle" fill="#1e40af" font-size="11.5">失代偿性碱中毒</text>

        <!-- Step 2 -->
        <rect x="226" y="24" width="204" height="292" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="328" y="52" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">第二步：定呼吸还是代谢</text>
        <rect x="240" y="72" width="176" height="50" rx="8" fill="#fee2e2"/>
        <text x="328" y="93" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="700">呼吸性酸中毒</text>
        <text x="328" y="112" text-anchor="middle" fill="#7f1d1d" font-size="11">pH↓ · PaCO₂↑（COPD/气道梗阻）</text>
        <rect x="240" y="132" width="176" height="50" rx="8" fill="#ffedd5"/>
        <text x="328" y="153" text-anchor="middle" fill="#9a3412" font-size="12.5" font-weight="700">代谢性酸中毒</text>
        <text x="328" y="172" text-anchor="middle" fill="#7c2d12" font-size="11">pH↓ · HCO₃⁻↓（DKA/休克/肾衰）</text>
        <rect x="240" y="192" width="176" height="50" rx="8" fill="#e0f2fe"/>
        <text x="328" y="213" text-anchor="middle" fill="#075985" font-size="12.5" font-weight="700">呼吸性碱中毒</text>
        <text x="328" y="232" text-anchor="middle" fill="#0c4a6e" font-size="11">pH↑ · PaCO₂↓（过度通气/焦虑）</text>
        <rect x="240" y="252" width="176" height="50" rx="8" fill="#ede9fe"/>
        <text x="328" y="273" text-anchor="middle" fill="#5b21b6" font-size="12.5" font-weight="700">代谢性碱中毒</text>
        <text x="328" y="292" text-anchor="middle" fill="#4c1d95" font-size="11">pH↑ · HCO₃⁻↑（剧烈呕吐/利尿）</text>

        <!-- Step 3 -->
        <rect x="452" y="24" width="190" height="292" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.5"/>
        <text x="547" y="52" text-anchor="middle" fill="#115e59" font-size="14" font-weight="800">第三步：算代偿公式</text>
        <text x="466" y="88" fill="#0f766e" font-size="12" font-weight="700">代谢性酸中毒（Winter公式）</text>
        <text x="466" y="108" fill="#334155" font-size="11">预计 PaCO₂ = 1.5×HCO₃⁻ + 8 ± 2</text>
        <line x1="466" y1="126" x2="628" y2="126" stroke="#99f6e4"/>
        <text x="466" y="148" fill="#0f766e" font-size="12" font-weight="700">急性呼吸性酸中毒</text>
        <text x="466" y="168" fill="#334155" font-size="11">PaCO₂每↑10 → HCO₃⁻↑1</text>
        <line x1="466" y1="186" x2="628" y2="186" stroke="#99f6e4"/>
        <text x="466" y="208" fill="#0f766e" font-size="12" font-weight="700">慢性呼吸性酸中毒</text>
        <text x="466" y="228" fill="#334155" font-size="11">PaCO₂每↑10 → HCO₃⁻↑3.5</text>
        <rect x="466" y="248" width="162" height="54" rx="8" fill="#ccfbf1"/>
        <text x="547" y="270" text-anchor="middle" fill="#134e4a" font-size="11.5" font-weight="700">实测值落于预计范围外</text>
        <text x="547" y="288" text-anchor="middle" fill="#115e59" font-size="11">→ 提示合并二重/三重紊乱</text>

        <!-- Step 4 -->
        <rect x="662" y="24" width="174" height="292" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
        <text x="749" y="52" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">第四步：算 AG 值</text>
        <text x="749" y="82" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">AG = Na⁺ - (Cl⁻ + HCO₃⁻)</text>
        <text x="749" y="102" text-anchor="middle" fill="#b45309" font-size="11">正常值：8 – 16 mmol/L</text>
        <rect x="676" y="122" width="146" height="84" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
        <text x="749" y="144" text-anchor="middle" fill="#92400e" font-size="12" font-weight="700">高 AG 代谢性酸中毒</text>
        <text x="749" y="164" text-anchor="middle" fill="#78350f" font-size="11">乳酸中毒 · 酮症酸中毒</text>
        <text x="749" y="182" text-anchor="middle" fill="#78350f" font-size="11">尿毒症 · 水杨酸/甲醇</text>
        <rect x="676" y="220" width="146" height="80" rx="8" fill="#ffffff" stroke="#fcd34d"/>
        <text x="749" y="242" text-anchor="middle" fill="#92400e" font-size="12" font-weight="700">正常 AG（高氯性）</text>
        <text x="749" y="262" text-anchor="middle" fill="#78350f" font-size="11">严重腹泻丢碱</text>
        <text x="749" y="280" text-anchor="middle" fill="#78350f" font-size="11">肾小管性酸中毒（RTA）</text>
      </g>
    </svg>`
  },

  // 5. 西医：抗菌药物作用靶点全景图
  'west-antibiotics-targets': {
    title: '药理学核心：五大类抗菌药物杀菌机制与细菌作用靶点全景图',
    caption: '明确细胞壁（繁殖期杀菌）、细胞膜、核糖体 30S/50S（抑菌或静止期杀菌）、核酸复制与叶酸代谢五大靶点，是合理联用与避免耐药的基础。',
    svg: `<svg viewBox="0 0 860 330" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="330" rx="12" fill="#f8fafc"/>
      <!-- 中央细菌剖面 -->
      <rect x="260" y="74" width="340" height="186" rx="93" fill="#dbeafe" stroke="#1d4ed8" stroke-width="5"/>
      <rect x="274" y="88" width="312" height="158" rx="79" fill="#eff6ff" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6 3"/>
      <!-- DNA 双环 -->
      <ellipse cx="400" cy="168" rx="68" ry="38" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
      <ellipse cx="400" cy="168" rx="48" ry="22" fill="none" stroke="#a855f7" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="400" y="172" text-anchor="middle" fill="#5b21b6" font-size="12.5" font-weight="800">细菌 DNA / RNA</text>
      <!-- 核糖体 -->
      <circle cx="515" cy="152" r="16" fill="#0d9488"/>
      <circle cx="515" cy="176" r="12" fill="#14b8a6"/>
      <text x="515" y="156" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">50S</text>
      <text x="515" y="180" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">30S</text>

      <!-- 五大靶点卡片 -->
      <g font-family="system-ui, sans-serif">
        <!-- 1. 细胞壁 -->
        <rect x="18" y="20" width="218" height="84" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
        <text x="30" y="42" fill="#1d4ed8" font-size="13" font-weight="800">① 抑制细胞壁合成（杀菌）</text>
        <text x="30" y="62" fill="#334155" font-size="11.5">• β-内酰胺类：青霉素 / 头孢 / 碳青霉烯</text>
        <text x="30" y="80" fill="#334155" font-size="11.5">• 糖肽类：万古霉素（抗 MRSA）</text>
        <line x1="236" y1="74" x2="292" y2="100" stroke="#2563eb" stroke-width="2"/>

        <!-- 2. 细胞膜 -->
        <rect x="18" y="220" width="218" height="84" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="30" y="242" fill="#0369a1" font-size="13" font-weight="800">② 破坏细胞膜通透性</text>
        <text x="30" y="262" fill="#334155" font-size="11.5">• 多黏菌素 B/E（革兰阴性耐药菌）</text>
        <text x="30" y="280" fill="#334155" font-size="11.5">• 达托霉素 · 抗真菌多烯/唑类</text>
        <line x1="236" y1="248" x2="294" y2="216" stroke="#0284c7" stroke-width="2"/>

        <!-- 3. DNA/RNA -->
        <rect x="294" y="268" width="272" height="50" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="430" y="288" text-anchor="middle" fill="#5b21b6" font-size="12.5" font-weight="800">③ 抑制核酸复制与转录</text>
        <text x="430" y="306" text-anchor="middle" fill="#4c1d95" font-size="11">喹诺酮类（左氧氟沙星）· 利福平 · 甲硝唑</text>
        <line x1="400" y1="206" x2="400" y2="268" stroke="#7c3aed" stroke-width="2"/>

        <!-- 4. 蛋白合成 -->
        <rect x="624" y="20" width="218" height="106" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
        <text x="636" y="42" fill="#0f766e" font-size="13" font-weight="800">④ 抑制蛋白质合成</text>
        <text x="636" y="62" fill="#334155" font-size="11.5">• 30S：氨基糖苷类（杀菌）、四环素</text>
        <text x="636" y="80" fill="#334155" font-size="11.5">• 50S：大环内酯类（阿奇霉素）</text>
        <text x="636" y="98" fill="#334155" font-size="11.5">• 林可酰胺类 · 利奈唑胺</text>
        <line x1="624" y1="90" x2="531" y2="152" stroke="#0d9488" stroke-width="2"/>

        <!-- 5. 叶酸代谢 -->
        <rect x="624" y="210" width="218" height="94" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="636" y="232" fill="#92400e" font-size="13" font-weight="800">⑤ 阻断叶酸代谢通路</text>
        <text x="636" y="252" fill="#78350f" font-size="11.5">• 磺胺类（抑制二氢叶酸合成酶）</text>
        <text x="636" y="270" fill="#78350f" font-size="11.5">• 甲氧苄啶 TMP（抑制还原酶）</text>
        <text x="636" y="288" fill="#b45309" font-size="11" font-weight="700">两者合用（复方新诺明）双重阻断！</text>
        <line x1="624" y1="248" x2="546" y2="210" stroke="#d97706" stroke-width="2"/>
      </g>
    </svg>`
  },

  // 6. 西医：急危重症 CPR 心肺复苏与脑卒中 FAST 识别链
  'west-cpr-stroke': {
    title: '急诊与神经核心：高质量心肺复苏（CPR）参数与脑卒中 BE-FAST 黄金识别链',
    caption: '心脏骤停黄金 4 分钟：按压频率 100–120 次/分，深度 5–6 cm，30:2 比例，尽早 AED 除颤；缺血性脑卒中静脉溶栓黄金时间窗 4.5 小时内。',
    svg: `<svg viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="310" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 上半部：CPR -->
        <rect x="20" y="18" width="820" height="130" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
        <text x="40" y="44" fill="#991b1b" font-size="14.5" font-weight="800">心脏骤停生存链与高质量 CPR（C-A-B 顺序）</text>
        <g transform="translate(36, 58)">
          <rect x="0" y="0" width="142" height="72" rx="8" fill="#ffffff" stroke="#ef4444"/>
          <text x="71" y="26" text-anchor="middle" fill="#b91c1c" font-size="13" font-weight="800">1. 识别与呼救</text>
          <text x="71" y="46" text-anchor="middle" fill="#475569" font-size="11">无意识+无呼吸/叹气</text>
          <text x="71" y="62" text-anchor="middle" fill="#475569" font-size="11">拨打120 + 取AED</text>

          <rect x="160" y="0" width="152" height="72" rx="8" fill="#ffffff" stroke="#ef4444"/>
          <text x="236" y="26" text-anchor="middle" fill="#b91c1c" font-size="13" font-weight="800">2. C 胸外按压</text>
          <text x="236" y="46" text-anchor="middle" fill="#475569" font-size="11">频率 100–120 次/分</text>
          <text x="236" y="62" text-anchor="middle" fill="#475569" font-size="11">深度 5–6 cm 充分回弹</text>

          <rect x="330" y="0" width="142" height="72" rx="8" fill="#ffffff" stroke="#ef4444"/>
          <text x="401" y="26" text-anchor="middle" fill="#b91c1c" font-size="13" font-weight="800">3. A/B 气道通气</text>
          <text x="401" y="46" text-anchor="middle" fill="#475569" font-size="11">仰头提颏开放气道</text>
          <text x="401" y="62" text-anchor="middle" fill="#475569" font-size="11">按压:通气 = 30 : 2</text>

          <rect x="490" y="0" width="142" height="72" rx="8" fill="#ffffff" stroke="#ef4444"/>
          <text x="561" y="26" text-anchor="middle" fill="#b91c1c" font-size="13" font-weight="800">4. 尽早 AED 除颤</text>
          <text x="561" y="46" text-anchor="middle" fill="#475569" font-size="11">室颤/无脉室速电击</text>
          <text x="561" y="62" text-anchor="middle" fill="#475569" font-size="11">中断按压 &lt; 10 秒</text>

          <rect x="650" y="0" width="138" height="72" rx="8" fill="#dc2626"/>
          <text x="719" y="26" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">5. 高级生命支持</text>
          <text x="719" y="46" text-anchor="middle" fill="#fee2e2" font-size="11">肾上腺素 1mg/3-5min</text>
          <text x="719" y="62" text-anchor="middle" fill="#fee2e2" font-size="11">排查 5H5T 病因</text>
        </g>

        <!-- 下半部：脑卒中 BE-FAST -->
        <rect x="20" y="164" width="820" height="128" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
        <text x="40" y="190" fill="#1e3a8a" font-size="14.5" font-weight="800">急性脑卒中 BE-FAST 识别与绿色通道（时间就是大脑）</text>
        <g transform="translate(36, 204)">
          <rect x="0" y="0" width="118" height="72" rx="8" fill="#ffffff" stroke="#3b82f6"/>
          <text x="59" y="24" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">B 平衡</text>
          <text x="59" y="44" text-anchor="middle" fill="#475569" font-size="11">突发头晕步态不稳</text>
          <text x="59" y="60" text-anchor="middle" fill="#475569" font-size="10.5">（后循环/小脑）</text>

          <rect x="132" y="0" width="118" height="72" rx="8" fill="#ffffff" stroke="#3b82f6"/>
          <text x="191" y="24" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">E 眼睛</text>
          <text x="191" y="44" text-anchor="middle" fill="#475569" font-size="11">视物成双/单眼黑矇</text>
          <text x="191" y="60" text-anchor="middle" fill="#475569" font-size="10.5">视野缺损</text>

          <rect x="264" y="0" width="118" height="72" rx="8" fill="#ffffff" stroke="#3b82f6"/>
          <text x="323" y="24" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">F 面部</text>
          <text x="323" y="44" text-anchor="middle" fill="#475569" font-size="11">微笑时口角歪斜</text>
          <text x="323" y="60" text-anchor="middle" fill="#475569" font-size="10.5">鼻唇沟不对称</text>

          <rect x="396" y="0" width="118" height="72" rx="8" fill="#ffffff" stroke="#3b82f6"/>
          <text x="455" y="24" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">A 手臂</text>
          <text x="455" y="44" text-anchor="middle" fill="#475569" font-size="11">双臂平举一侧下垂</text>
          <text x="455" y="60" text-anchor="middle" fill="#475569" font-size="10.5">单侧麻木无力</text>

          <rect x="528" y="0" width="118" height="72" rx="8" fill="#ffffff" stroke="#3b82f6"/>
          <text x="587" y="24" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">S 言语</text>
          <text x="587" y="44" text-anchor="middle" fill="#475569" font-size="11">言语含糊/听不懂</text>
          <text x="587" y="60" text-anchor="middle" fill="#475569" font-size="10.5">运动或感觉性失语</text>

          <rect x="660" y="0" width="128" height="72" rx="8" fill="#1e3a8a"/>
          <text x="724" y="24" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">T 黄金时间</text>
          <text x="724" y="44" text-anchor="middle" fill="#dbeafe" font-size="11">先做头颅CT排出血</text>
          <text x="724" y="60" text-anchor="middle" fill="#bfdbfe" font-size="10.5">≤4.5h溶栓 / ≤24h取栓</text>
        </g>
      </g>
    </svg>`
  },

  // 7. 西医康复：骨科术后四阶段分级康复与筋膜链力线
  'west-rehab-phases': {
    title: '骨科与运动康复核心：术后四阶段分级康复路径 & 脑卒中 Brunnstrom 分期',
    caption: '依据《骨科常见疾病术后分级康复手册》与《神经康复》指南构建：遵循“组织愈合生物学周期”循序渐进，兼顾活动度（ROM）、肌力、本体感觉与重返运动。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="320" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <text x="32" y="38" fill="#0f172a" font-size="15" font-weight="800">一、骨科术后四阶段循证康复路径（以 ACL 重建 / 关节术后为例）</text>
        <g transform="translate(24, 52)">
          <rect x="0" y="0" width="192" height="114" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <text x="96" y="24" text-anchor="middle" fill="#075985" font-size="13" font-weight="800">Ⅰ 保护与消肿期 (0–2周)</text>
          <text x="12" y="46" fill="#0c4a6e" font-size="11.2">• PEACE &amp; LOVE 控肿镇痛</text>
          <text x="12" y="64" fill="#0c4a6e" font-size="11.2">• 踝泵防深静脉血栓（DVT）</text>
          <text x="12" y="82" fill="#0c4a6e" font-size="11.2">• 股四头肌等长收缩唤醒</text>
          <text x="12" y="100" fill="#0c4a6e" font-size="11.2">• 尽早恢复 0° 完全伸直</text>

          <rect x="206" y="0" width="192" height="114" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="302" y="24" text-anchor="middle" fill="#166534" font-size="13" font-weight="800">Ⅱ 活动度与步态期 (3–6周)</text>
          <text x="218" y="46" fill="#14532d" font-size="11.2">• 屈曲角度渐进达 120°+</text>
          <text x="218" y="64" fill="#14532d" font-size="11.2">• 闭链微蹲与核心骨盆稳定</text>
          <text x="218" y="82" fill="#14532d" font-size="11.2">• 脱拐恢复对称无跛行步态</text>
          <text x="218" y="100" fill="#14532d" font-size="11.2">• 筋膜松解与髌骨松动</text>

          <rect x="412" y="0" width="192" height="114" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
          <text x="508" y="24" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">Ⅲ 肌力与本体期 (7–16周)</text>
          <text x="424" y="46" fill="#78350f" font-size="11.2">• 渐进抗阻（离心+向心）</text>
          <text x="424" y="64" fill="#78350f" font-size="11.2">• 单腿平衡/神经肌肉控制</text>
          <text x="424" y="82" fill="#78350f" font-size="11.2">• 纠正膝内扣与代偿力线</text>
          <text x="424" y="100" fill="#78350f" font-size="11.2">• 慢跑评估（肌力对称≥80%）</text>

          <rect x="618" y="0" width="194" height="114" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="715" y="24" text-anchor="middle" fill="#5b21b6" font-size="13" font-weight="800">Ⅳ 重返运动期 (6–9月+)</text>
          <text x="630" y="46" fill="#4c1d95" font-size="11.2">• 爆发力、变向与急停跳</text>
          <text x="630" y="64" fill="#4c1d95" font-size="11.2">• 患健侧等速肌力比 ≥90%</text>
          <text x="630" y="82" fill="#4c1d95" font-size="11.2">• 单腿跳跃测试 LSI ≥90%</text>
          <text x="630" y="100" fill="#4c1d95" font-size="11.2">• 心理恐惧评分通过后重返</text>
        </g>

        <text x="32" y="196" fill="#0f172a" font-size="15" font-weight="800">二、脑卒中偏瘫 Brunnstrom 运动功能恢复六阶段（神经康复主线）</text>
        <g transform="translate(24, 210)">
          <rect x="0" y="0" width="128" height="84" rx="8" fill="#ffffff" stroke="#94a3b8"/>
          <text x="64" y="24" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">Ⅰ 弛缓期</text>
          <text x="64" y="44" text-anchor="middle" fill="#64748b" font-size="11">无随意运动</text>
          <text x="64" y="64" text-anchor="middle" fill="#0284c7" font-size="10.5">良肢位摆放为主</text>

          <rect x="137" y="0" width="128" height="84" rx="8" fill="#ffffff" stroke="#60a5fa"/>
          <text x="201" y="24" text-anchor="middle" fill="#1d4ed8" font-size="12.5" font-weight="800">Ⅱ 联合反应</text>
          <text x="201" y="44" text-anchor="middle" fill="#64748b" font-size="11">肌张力轻度增高</text>
          <text x="201" y="64" text-anchor="middle" fill="#0284c7" font-size="10.5">诱发共同运动</text>

          <rect x="274" y="0" width="128" height="84" rx="8" fill="#fff7ed" stroke="#f97316"/>
          <text x="338" y="24" text-anchor="middle" fill="#c2410c" font-size="12.5" font-weight="800">Ⅲ 共同运动</text>
          <text x="338" y="44" text-anchor="middle" fill="#64748b" font-size="11">痉挛达最高峰</text>
          <text x="338" y="64" text-anchor="middle" fill="#c2410c" font-size="10.5">重点抗痉挛模式</text>

          <rect x="411" y="0" width="128" height="84" rx="8" fill="#ecfdf5" stroke="#10b981"/>
          <text x="475" y="24" text-anchor="middle" fill="#047857" font-size="12.5" font-weight="800">Ⅳ 部分分离</text>
          <text x="475" y="44" text-anchor="middle" fill="#64748b" font-size="11">痉挛开始减轻</text>
          <text x="475" y="64" text-anchor="middle" fill="#047857" font-size="10.5">脱离共同运动</text>

          <rect x="548" y="0" width="128" height="84" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="612" y="24" text-anchor="middle" fill="#15803d" font-size="12.5" font-weight="800">Ⅴ 充分分离</text>
          <text x="612" y="44" text-anchor="middle" fill="#64748b" font-size="11">独立关节控制</text>
          <text x="612" y="64" text-anchor="middle" fill="#15803d" font-size="10.5">伸髋屈膝/踝背屈</text>

          <rect x="685" y="0" width="127" height="84" rx="8" fill="#15803d"/>
          <text x="748" y="24" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Ⅵ 接近正常</text>
          <text x="748" y="44" text-anchor="middle" fill="#dcfce7" font-size="11">速度与协调恢复</text>
          <text x="748" y="64" text-anchor="middle" fill="#bbf7d0" font-size="10.5">精细功能与步态</text>
        </g>
      </g>
    </svg>`
  },

  // 8. 中医：五行生克制化与五脏配属精准关系图
  'tcm-wuxing-diagram': {
    title: '中医基础理论核心：五行生克制化与五脏六腑·五官·五志系统配属图',
    caption: '外圈顺时针为「相生」（木→火→土→金→水→木，母子关系），内圈五角星为「相克」（木克土、土克水、水克火、火克金、金克木）；临床指导“虚则补其母，实则泻其子”及“见肝之病，知肝传脾，当先实脾”。',
    svg: `<svg viewBox="0 0 860 390" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <defs>
        <marker id="genArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b4332"/>
        </marker>
        <marker id="ctrlArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
        </marker>
      </defs>
      <rect width="860" height="390" rx="12" fill="#faf7f0"/>
      <!-- 相生外圈弧线 -->
      <g fill="none" stroke="#1b4332" stroke-width="2.4" marker-end="url(#genArrow)">
        <path d="M 310 132 Q 345 86 390 76"/> <!-- 木→火 -->
        <path d="M 498 76 Q 560 88 594 122"/> <!-- 火→土 -->
        <path d="M 612 232 Q 602 276 584 294"/> <!-- 土→金 -->
        <path d="M 480 326 Q 434 336 388 326"/> <!-- 金→水 -->
        <path d="M 294 274 Q 266 250 264 232"/> <!-- 水→木 -->
      </g>
      <!-- 相克内五角星虚线 -->
      <g fill="none" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.82" marker-end="url(#ctrlArrow)">
        <line x1="328" y1="176" x2="548" y2="176"/> <!-- 木克土 -->
        <line x1="556" y1="202" x2="384" y2="294"/> <!-- 土克水 -->
        <line x1="358" y1="270" x2="424" y2="126"/> <!-- 水克火 -->
        <line x1="466" y1="126" x2="518" y2="266"/> <!-- 火克金 -->
        <line x1="488" y1="294" x2="322" y2="206"/> <!-- 金克木 -->
      </g>

      <!-- 五行节点 -->
      <g font-family="system-ui, sans-serif" text-anchor="middle">
        <!-- 火 心 (顶) -->
        <circle cx="445" cy="74" r="52" fill="#fef2f2" stroke="#b91c1c" stroke-width="2.6"/>
        <text x="445" y="61" fill="#991b1b" font-size="15" font-weight="800">火 · 心</text>
        <text x="445" y="80" fill="#7f1d1d" font-size="10.2">小肠 / 舌 / 脉</text>
        <text x="445" y="96" fill="#991b1b" font-size="10">主血脉·藏神·喜</text>

        <!-- 土 脾 (右) -->
        <circle cx="606" cy="176" r="54" fill="#fefce8" stroke="#b45309" stroke-width="2.6"/>
        <text x="606" y="163" fill="#92400e" font-size="15" font-weight="800">土 · 脾</text>
        <text x="606" y="182" fill="#78350f" font-size="10.2">胃 / 口 / 肌肉</text>
        <text x="606" y="198" fill="#92400e" font-size="10">主运化·统血·思</text>

        <!-- 金 肺 (右下) -->
        <circle cx="536" cy="316" r="52" fill="#f8fafc" stroke="#475569" stroke-width="2.6"/>
        <text x="536" y="303" fill="#1e293b" font-size="15" font-weight="800">金 · 肺</text>
        <text x="536" y="322" fill="#334155" font-size="10.2">大肠 / 鼻 / 皮毛</text>
        <text x="536" y="338" fill="#475569" font-size="10">主气·宣降·悲</text>

        <!-- 水 肾 (左下) -->
        <circle cx="332" cy="316" r="52" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.6"/>
        <text x="332" y="303" fill="#1e3a8a" font-size="15" font-weight="800">水 · 肾</text>
        <text x="332" y="322" fill="#1e40af" font-size="10.2">膀胱 / 耳 / 骨髓</text>
        <text x="332" y="338" fill="#1e3a8a" font-size="10">藏精·主水·恐</text>

        <!-- 木 肝 (左) -->
        <circle cx="272" cy="176" r="54" fill="#ecfdf5" stroke="#15803d" stroke-width="2.6"/>
        <text x="272" y="163" fill="#14532d" font-size="15" font-weight="800">木 · 肝</text>
        <text x="272" y="182" fill="#166534" font-size="10.2">胆 / 目 / 筋爪</text>
        <text x="272" y="198" fill="#14532d" font-size="10">主疏泄·藏血·怒</text>
      </g>

      <!-- 左侧图例与治法要点 -->
      <rect x="16" y="20" width="188" height="350" rx="10" fill="#ffffff" stroke="#d6cfc2"/>
      <g font-family="system-ui, sans-serif">
        <text x="30" y="46" fill="#1b4332" font-size="13.5" font-weight="800">五行治法总纲</text>
        <line x1="30" y1="62" x2="66" y2="62" stroke="#1b4332" stroke-width="2.5"/>
        <text x="72" y="66" fill="#1b4332" font-size="11.2" font-weight="700">实线：相生（滋养）</text>
        <line x1="30" y1="84" x2="66" y2="84" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="72" y="88" fill="#b91c1c" font-size="11.2" font-weight="700">虚线：相克（制约）</text>
        <line x1="28" y1="106" x2="192" y2="106" stroke="#e7e2d5"/>
        <text x="30" y="128" fill="#1b4332" font-size="12" font-weight="700">相生治法（补母泻子）</text>
        <text x="30" y="148" fill="#44403c" font-size="11">• 滋水涵木：滋肾养肝</text>
        <text x="30" y="166" fill="#44403c" font-size="11">• 培土生金：健脾益肺</text>
        <text x="30" y="184" fill="#44403c" font-size="11">• 金水相生：养肺滋肾</text>
        <text x="30" y="202" fill="#44403c" font-size="11">• 益火补土：温肾暖脾</text>
        <line x1="28" y1="218" x2="192" y2="218" stroke="#e7e2d5"/>
        <text x="30" y="240" fill="#b91c1c" font-size="12" font-weight="700">相克治法（抑强扶弱）</text>
        <text x="30" y="260" fill="#44403c" font-size="11">• 抑木扶土：疏肝健脾</text>
        <text x="30" y="278" fill="#44403c" font-size="11">• 培土制水：健脾利水</text>
        <text x="30" y="296" fill="#44403c" font-size="11">• 佐金平木：清肺抑肝</text>
        <text x="30" y="314" fill="#44403c" font-size="11">• 泻南补北：泻心火滋肾阴</text>
        <text x="30" y="346" fill="#92400e" font-size="10.2" font-weight="700">来源：《素问》&amp;《中基笔记图解》</text>
      </g>

      <!-- 右侧病理传变 -->
      <rect x="688" y="24" width="152" height="342" rx="10" fill="#ffffff" stroke="#d6cfc2"/>
      <g font-family="system-ui, sans-serif">
        <text x="702" y="52" fill="#92400e" font-size="13.5" font-weight="800">五行病理传变</text>
        <text x="702" y="82" fill="#1b4332" font-size="12" font-weight="700">1. 母病及子</text>
        <text x="702" y="100" fill="#57534e" font-size="11">肾水亏虚 → 肝木失养</text>
        <text x="702" y="116" fill="#57534e" font-size="11">（水不涵木）</text>
        <text x="702" y="148" fill="#1b4332" font-size="12" font-weight="700">2. 子病犯母</text>
        <text x="702" y="166" fill="#57534e" font-size="11">心火亢盛 → 引动肝火</text>
        <text x="702" y="182" fill="#57534e" font-size="11">（心肝火旺）</text>
        <text x="702" y="214" fill="#b91c1c" font-size="12" font-weight="700">3. 相乘（过克）</text>
        <text x="702" y="232" fill="#57534e" font-size="11">肝气郁结 → 横逆犯脾</text>
        <text x="702" y="248" fill="#57534e" font-size="11">（木旺乘土）</text>
        <text x="702" y="280" fill="#b91c1c" font-size="12" font-weight="700">4. 相侮（反克）</text>
        <text x="702" y="298" fill="#57534e" font-size="11">肝火过旺 → 反侮肺金</text>
        <text x="702" y="314" fill="#57534e" font-size="11">（木火刑金致咳血）</text>
      </g>
    </svg>`
  },

  // 9. 中医：二十八脉典型脉象波形图解（寸关尺定位 + 8大纲领脉波形）
  'tcm-pulse-waves': {
    title: '中医诊断学核心：寸关尺候脏腑定位 & 经典纲领脉象波形对比图',
    caption: '参考《医宗金鉴·四诊心法》《三指禅》《脉理集要》整理：左手寸关尺候心、肝、肾（阴）；右手寸关尺候肺、脾、命门（肾阳）。临床重在掌握浮沉（病位）、迟数（寒热）、虚实（正邪）六大纲领脉。',
    svg: `<svg viewBox="0 0 860 350" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="350" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 顶部寸关尺对照栏 -->
        <rect x="20" y="18" width="820" height="72" rx="10" fill="#ffffff" stroke="#d6cfc2"/>
        <text x="38" y="42" fill="#1b4332" font-size="13.5" font-weight="800">寸口诊法脏腑分候：</text>
        <rect x="200" y="28" width="296" height="50" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
        <text x="348" y="48" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="800">左手：寸（心） · 关（肝胆） · 尺（肾阴）</text>
        <text x="348" y="68" text-anchor="middle" fill="#166534" font-size="11">主血 · 阳中有阴</text>
        <rect x="514" y="28" width="310" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
        <text x="669" y="48" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">右手：寸（肺） · 关（脾胃） · 尺（肾阳/命门）</text>
        <text x="669" y="68" text-anchor="middle" fill="#78350f" font-size="11">主气 · 阴中有阳</text>

        <!-- 8大脉象波形网格 4x2 -->
        <!-- 1 浮脉 -->
        <g transform="translate(20, 106)">
          <rect width="194" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#1b4332" font-size="13" font-weight="800">浮脉（主表证）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">轻取即得，重按稍减不空</text>
          <line x1="12" y1="62" x2="182" y2="62" stroke="#e7e5e4" stroke-dasharray="3 3"/>
          <path d="M 14 66 Q 34 42 54 66 Q 74 42 94 66 Q 114 42 134 66 Q 154 42 174 66" fill="none" stroke="#15803d" stroke-width="2.5"/>
          <text x="12" y="96" fill="#166534" font-size="10.5">浮紧风寒 · 浮数风热 · 浮大虚</text>
        </g>
        <!-- 2 沉脉 -->
        <g transform="translate(228, 106)">
          <rect width="194" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#1e3a8a" font-size="13" font-weight="800">沉脉（主里证）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">轻取不应，重按始得</text>
          <line x1="12" y1="62" x2="182" y2="62" stroke="#e7e5e4" stroke-dasharray="3 3"/>
          <path d="M 14 82 Q 34 66 54 82 Q 74 66 94 82 Q 114 66 134 82 Q 154 66 174 82" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
          <text x="12" y="96" fill="#1e40af" font-size="10.5">有力为里实 · 无力为里虚</text>
        </g>
        <!-- 3 迟脉 -->
        <g transform="translate(436, 106)">
          <rect width="194" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#0369a1" font-size="13" font-weight="800">迟脉（主寒证）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">一息不足四至（&lt;60次/分）</text>
          <path d="M 14 74 L 38 74 Q 54 48 70 74 L 118 74 Q 134 48 150 74 L 180 74" fill="none" stroke="#0284c7" stroke-width="2.5"/>
          <text x="12" y="96" fill="#075985" font-size="10.5">有力冷积 · 无力阳虚（亦可热结）</text>
        </g>
        <!-- 4 数脉 -->
        <g transform="translate(644, 106)">
          <rect width="196" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#b91c1c" font-size="13" font-weight="800">数脉（主热证）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">一息五至以上（&gt;90次/分）</text>
          <path d="M 14 74 Q 24 48 34 74 Q 44 48 54 74 Q 64 48 74 74 Q 84 48 94 74 Q 104 48 114 74 Q 124 48 134 74 Q 144 48 154 74 Q 164 48 174 74" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <text x="12" y="96" fill="#991b1b" font-size="10.5">有力实热 · 细数阴虚内热</text>
        </g>

        <!-- 第二行：滑、涩、弦、细 -->
        <!-- 5 滑脉 -->
        <g transform="translate(20, 226)">
          <rect width="194" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#0f766e" font-size="13" font-weight="800">滑脉（痰饮/食滞/实热）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">往来流利，如盘走珠</text>
          <path d="M 14 74 C 24 44, 46 44, 56 74 C 66 44, 88 44, 98 74 C 108 44, 130 44, 140 74 C 150 44, 172 44, 182 74" fill="none" stroke="#0d9488" stroke-width="2.8"/>
          <text x="12" y="96" fill="#115e59" font-size="10.5">青壮年平脉 / 妊娠亦见滑脉</text>
        </g>
        <!-- 6 涩脉 -->
        <g transform="translate(228, 226)">
          <rect width="194" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#7c2d12" font-size="13" font-weight="800">涩脉（精伤/血少/血瘀）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">艰涩不畅，如轻刀刮竹</text>
          <path d="M 14 74 L 26 68 L 32 72 L 42 58 L 52 70 L 66 74 L 84 64 L 94 72 L 106 58 L 118 74 L 140 62 L 152 72 L 166 60 L 180 74" fill="none" stroke="#9a3412" stroke-width="2.2"/>
          <text x="12" y="96" fill="#7c2d12" font-size="10.5">有力气滞血瘀 · 无力伤精血虚</text>
        </g>
        <!-- 7 弦脉 -->
        <g transform="translate(436, 226)">
          <rect width="194" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#14532d" font-size="13" font-weight="800">弦脉（肝胆/痛证/痰饮）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">端直以长，如按琴弦</text>
          <path d="M 14 74 L 26 48 L 56 48 L 68 74 L 86 74 L 98 48 L 128 48 L 140 74 L 154 74 L 166 48 L 182 48" fill="none" stroke="#166534" stroke-width="2.6"/>
          <text x="12" y="96" fill="#14532d" font-size="10.5">少阳病主脉 · 高血压亦多弦硬</text>
        </g>
        <!-- 8 细脉 -->
        <g transform="translate(644, 226)">
          <rect width="196" height="106" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="12" y="22" fill="#6d28d9" font-size="13" font-weight="800">细脉（气血两虚/湿病）</text>
          <text x="12" y="38" fill="#78716c" font-size="10.5">脉细如线，应指明显</text>
          <path d="M 14 72 Q 30 62 46 72 Q 62 62 78 72 Q 94 62 110 72 Q 126 62 142 72 Q 158 62 174 72" fill="none" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="12" y="96" fill="#5b21b6" font-size="10.5">细弱气血亏 · 细数阴虚内热</text>
        </g>
      </g>
    </svg>`
  },

  // 10. 中医：《伤寒论》六经辨证与经方核心体系图谱
  'tcm-shanghan-liujing': {
    title: '《伤寒论》六经辨证传变全景与核心经方体系图（融合胡希恕/刘渡舟/黄煌脉络）',
    caption: '三阳病为实热抗邪（太阳主表、阳明主里、少阳主半表半里），三阴病为虚寒正衰（太阴脾虚寒、少阴心肾阳微或阴虚、厥阴寒热错杂）；抓主证、识方证，则经方如指掌。',
    svg: `<svg viewBox="0 0 860 370" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="370" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 三阳区 -->
        <rect x="20" y="18" width="820" height="162" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="1.6"/>
        <text x="36" y="42" fill="#9a3412" font-size="14" font-weight="800">三阳病（正盛邪实 · 阳热实证 · 攻邪祛病为主）</text>

        <g transform="translate(34, 54)">
          <rect x="0" y="0" width="252" height="114" rx="10" fill="#ffffff" stroke="#ea580c" stroke-width="1.8"/>
          <text x="126" y="22" text-anchor="middle" fill="#c2410c" font-size="13.5" font-weight="800">太阳病（表实热证）</text>
          <text x="12" y="42" fill="#44403c" font-size="11">提纲：脉浮，头项强痛而恶寒</text>
          <text x="12" y="60" fill="#7c2d12" font-size="11" font-weight="700">• 表虚中风（汗出）：桂枝汤类</text>
          <text x="12" y="78" fill="#7c2d12" font-size="11" font-weight="700">• 表实伤寒（无汗）：麻黄汤/葛根汤</text>
          <text x="12" y="96" fill="#57534e" font-size="10.5">• 蓄水：五苓散 · 蓄血：桃核承气汤</text>

          <rect x="270" y="0" width="252" height="114" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
          <text x="396" y="22" text-anchor="middle" fill="#b45309" font-size="13.5" font-weight="800">少阳病（半表半里阳证）</text>
          <text x="282" y="42" fill="#44403c" font-size="11">提纲：口苦，咽干，目眩，往来寒热</text>
          <text x="282" y="60" fill="#92400e" font-size="11" font-weight="700">• 枢机不利和解主方：小柴胡汤</text>
          <text x="282" y="78" fill="#92400e" font-size="11" font-weight="700">• 兼阳明里实：大柴胡汤</text>
          <text x="282" y="96" fill="#57534e" font-size="10.5">• 柴胡桂枝汤 · 柴胡加龙骨牡蛎汤</text>

          <rect x="540" y="0" width="252" height="114" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
          <text x="666" y="22" text-anchor="middle" fill="#b91c1c" font-size="13.5" font-weight="800">阳明病（里实热证）</text>
          <text x="552" y="42" fill="#44403c" font-size="11">提纲：胃家实（大热大汗大渴脉洪大）</text>
          <text x="552" y="60" fill="#991b1b" font-size="11" font-weight="700">• 经证（无形大热）：白虎汤/白虎加人参汤</text>
          <text x="552" y="78" fill="#991b1b" font-size="11" font-weight="700">• 腑证（痞满燥实）：大/小/调胃承气汤</text>
          <text x="552" y="96" fill="#57534e" font-size="10.5">• 湿热发黄：茵陈蒿汤</text>
        </g>

        <!-- 三阴区 -->
        <rect x="20" y="194" width="820" height="158" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>
        <text x="36" y="218" fill="#14532d" font-size="14" font-weight="800">三阴病（正虚邪陷 · 阴寒虚证 · 温补扶正为主）</text>

        <g transform="translate(34, 230)">
          <rect x="0" y="0" width="252" height="110" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.8"/>
          <text x="126" y="22" text-anchor="middle" fill="#0f766e" font-size="13.5" font-weight="800">太阴病（里虚寒证 · 脾胃）</text>
          <text x="12" y="42" fill="#44403c" font-size="11">提纲：腹满而吐，食不下，自利益甚</text>
          <text x="12" y="60" fill="#115e59" font-size="11" font-weight="700">• 温中祛寒主方：理中丸（汤）</text>
          <text x="12" y="78" fill="#115e59" font-size="11" font-weight="700">• 虚劳腹痛：小建中汤 · 桂枝加芍药汤</text>
          <text x="12" y="96" fill="#57534e" font-size="10.5">• 附子理中丸 · 吴茱萸汤（胃寒干呕）</text>

          <rect x="270" y="0" width="252" height="110" rx="10" fill="#ffffff" stroke="#1e40af" stroke-width="1.8"/>
          <text x="396" y="22" text-anchor="middle" fill="#1e3a8a" font-size="13.5" font-weight="800">少阴病（表/里虚寒 · 心肾）</text>
          <text x="282" y="42" fill="#44403c" font-size="11">提纲：脉微细，但欲寐也</text>
          <text x="282" y="60" fill="#1e40af" font-size="11" font-weight="700">• 寒化回阳：四逆汤 · 真武汤（阳虚水泛）</text>
          <text x="282" y="78" fill="#1e40af" font-size="11" font-weight="700">• 表阴兼寒：麻黄细辛附子汤</text>
          <text x="282" y="96" fill="#57534e" font-size="10.5">• 热化阴虚：黄连阿胶汤 · 猪苓汤</text>

          <rect x="540" y="0" width="252" height="110" rx="10" fill="#ffffff" stroke="#6d28d9" stroke-width="1.8"/>
          <text x="666" y="22" text-anchor="middle" fill="#5b21b6" font-size="13.5" font-weight="800">厥阴病（半表半里阴 · 寒热错杂）</text>
          <text x="552" y="42" fill="#44403c" font-size="11">提纲：消渴，气上撞心，饥而不欲食</text>
          <text x="552" y="60" fill="#5b21b6" font-size="11" font-weight="700">• 上热下寒主方：乌梅丸</text>
          <text x="552" y="78" fill="#5b21b6" font-size="11" font-weight="700">• 血虚寒厥：当归四逆汤</text>
          <text x="552" y="96" fill="#57534e" font-size="10.5">• 肝胃虚寒：吴茱萸汤 · 热利：白头翁汤</text>
        </g>
      </g>
    </svg>`
  },

  // 11. 中医：温病学「卫气营血」与「三焦辨证」纵横传变图
  'tcm-wenbing-layers': {
    title: '《温病学》核心：叶天士卫气营血（由浅入深）× 吴鞠通三焦（自上而下）双轴图解',
    caption: '叶天士《温热论》确立“在卫汗之可也，到气才可清气，入营犹可透热转气，入血直须凉血散血”十六字心法；与吴鞠通《温病条辨》三焦体系经纬交织。',
    svg: `<svg viewBox="0 0 860 330" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="330" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <text x="30" y="34" fill="#1b4332" font-size="14.5" font-weight="800">横向浅深：卫 → 气 → 营 → 血（叶天士《温热论》）</text>
        <g transform="translate(24, 48)">
          <rect x="0" y="0" width="194" height="148" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
          <text x="97" y="24" text-anchor="middle" fill="#065f46" font-size="14" font-weight="800">① 卫分证（最浅）</text>
          <text x="12" y="46" fill="#334155" font-size="11">病位：肺卫皮毛</text>
          <text x="12" y="64" fill="#334155" font-size="11">证候：发热微恶风寒、咽痛</text>
          <text x="12" y="82" fill="#334155" font-size="11">舌脉：舌边尖红、脉浮数</text>
          <rect x="10" y="96" width="174" height="42" rx="6" fill="#ffffff"/>
          <text x="97" y="114" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="700">治法：辛凉解表（汗之）</text>
          <text x="97" y="131" text-anchor="middle" fill="#065f46" font-size="11">方药：银翘散 / 桑菊饮</text>

          <rect x="206" y="0" width="194" height="148" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="303" y="24" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">② 气分证（里热盛）</text>
          <text x="218" y="46" fill="#334155" font-size="11">病位：肺胃肠胆（无形/有形）</text>
          <text x="218" y="64" fill="#334155" font-size="11">证候：壮热不恶寒、口大渴</text>
          <text x="218" y="82" fill="#334155" font-size="11">舌脉：舌红苔黄燥、脉洪数</text>
          <rect x="216" y="96" width="174" height="42" rx="6" fill="#ffffff"/>
          <text x="303" y="114" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">治法：辛寒清气 / 苦寒通下</text>
          <text x="303" y="131" text-anchor="middle" fill="#92400e" font-size="11">方药：白虎汤 / 麻杏石甘汤</text>

          <rect x="412" y="0" width="194" height="148" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.8"/>
          <text x="509" y="24" text-anchor="middle" fill="#9f1239" font-size="14" font-weight="800">③ 营分证（劫阴扰神）</text>
          <text x="424" y="46" fill="#334155" font-size="11">病位：心包与营阴</text>
          <text x="424" y="64" fill="#334155" font-size="11">证候：身热夜甚、心烦谵语</text>
          <text x="424" y="82" fill="#334155" font-size="11">舌脉：舌红绛无苔、脉细数</text>
          <rect x="422" y="96" width="174" height="42" rx="6" fill="#ffffff"/>
          <text x="509" y="114" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="700">治法：清营透热转气</text>
          <text x="509" y="131" text-anchor="middle" fill="#9f1239" font-size="11">方药：清营汤 / 安宫牛黄丸</text>

          <rect x="618" y="0" width="194" height="148" rx="10" fill="#fef2f2" stroke="#991b1b" stroke-width="2"/>
          <text x="715" y="24" text-anchor="middle" fill="#7f1d1d" font-size="14" font-weight="800">④ 血分证（最深危重）</text>
          <text x="630" y="46" fill="#334155" font-size="11">病位：心肝肾血络</text>
          <text x="630" y="64" fill="#334155" font-size="11">证候：斑疹密布、吐衄、动风</text>
          <text x="630" y="82" fill="#334155" font-size="11">舌脉：舌深绛紫暗、脉弦数</text>
          <rect x="628" y="96" width="174" height="42" rx="6" fill="#ffffff"/>
          <text x="715" y="114" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700">治法：凉血散血、滋阴熄风</text>
          <text x="715" y="131" text-anchor="middle" fill="#7f1d1d" font-size="11">方药：犀角地黄汤 / 大定风珠</text>
        </g>

        <!-- 下半部：三焦纵轴 -->
        <text x="30" y="222" fill="#92400e" font-size="14.5" font-weight="800">纵向三焦：上焦 → 中焦 → 下焦（吴鞠通《温病条辨》治三焦名言）</text>
        <g transform="translate(24, 234)">
          <rect x="0" y="0" width="260" height="78" rx="8" fill="#ffffff" stroke="#10b981"/>
          <text x="14" y="24" fill="#065f46" font-size="13" font-weight="800">上焦如羽（非轻不举）</text>
          <text x="14" y="44" fill="#44403c" font-size="11">脏腑：手太阴肺、手厥阴心包</text>
          <text x="14" y="62" fill="#047857" font-size="11">顺传阳明中焦；逆传心包致昏谵</text>

          <rect x="276" y="0" width="260" height="78" rx="8" fill="#ffffff" stroke="#d97706"/>
          <text x="290" y="24" fill="#92400e" font-size="13" font-weight="800">中焦如衡（非平不安）</text>
          <text x="290" y="44" fill="#44403c" font-size="11">脏腑：足阳明胃、足太阴脾</text>
          <text x="290" y="62" fill="#b45309" font-size="11">燥热（白虎/承气）vs 湿温（三仁汤/甘露消毒丹）</text>

          <rect x="552" y="0" width="260" height="78" rx="8" fill="#ffffff" stroke="#991b1b"/>
          <text x="566" y="24" fill="#7f1d1d" font-size="13" font-weight="800">下焦如权（非重不沉）</text>
          <text x="566" y="44" fill="#44403c" font-size="11">脏腑：足少阴肾、足厥阴肝</text>
          <text x="566" y="62" fill="#991b1b" font-size="11">真阴耗竭、虚风内动（加减复脉汤/三甲复脉汤）</text>
        </g>
      </g>
    </svg>`
  },

  // 12. 中医：方剂学“君臣佐使”配伍金字塔与八法体系
  'tcm-formula-hierarchy': {
    title: '中医方剂学核心：君臣佐使配伍结构图（以麻黄汤 & 补中益气汤为例）',
    caption: '“主病之谓君，佐君之谓臣，应臣之谓使”（《素问·至真要大论》）。严密的君臣佐使配伍与炮制剂量比例，决定了方剂的功用与方向。',
    svg: `<svg viewBox="0 0 860 330" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="330" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左侧金字塔 -->
        <polygon points="210,34 150,96 270,96" fill="#991b1b"/>
        <text x="210" y="80" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">君药</text>

        <polygon points="145,104 275,104 318,168 102,168" fill="#b45309"/>
        <text x="210" y="142" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">臣药</text>

        <polygon points="97,176 323,176 364,240 56,240" fill="#1b4332"/>
        <text x="210" y="214" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">佐药（佐助/佐制/反佐）</text>

        <polygon points="51,248 369,248 400,304 20,304" fill="#475569"/>
        <text x="210" y="282" text-anchor="middle" fill="#ffffff" font-size="14.5" font-weight="800">使药（引经药 / 调和诸药）</text>

        <!-- 右侧拆解示例 -->
        <rect x="424" y="24" width="416" height="136" rx="10" fill="#ffffff" stroke="#d6cfc2"/>
        <text x="440" y="50" fill="#991b1b" font-size="14" font-weight="800">范例一：麻黄汤（辛温发汗 · 经方典范）</text>
        <text x="440" y="74" fill="#991b1b" font-size="12" font-weight="700">【君】麻黄（9g）</text><text x="560" y="74" fill="#44403c" font-size="11.5">发汗解表，宣肺平喘</text>
        <text x="440" y="96" fill="#b45309" font-size="12" font-weight="700">【臣】桂枝（6g）</text><text x="560" y="96" fill="#44403c" font-size="11.5">温经散寒，助麻黄解表发汗</text>
        <text x="440" y="118" fill="#1b4332" font-size="12" font-weight="700">【佐】苦杏仁（9g）</text><text x="560" y="118" fill="#44403c" font-size="11.5">降利肺气，与麻黄一宣一降</text>
        <text x="440" y="140" fill="#475569" font-size="12" font-weight="700">【使】炙甘草（3g）</text><text x="560" y="140" fill="#44403c" font-size="11.5">调和诸药，缓麻桂发汗峻烈</text>

        <rect x="424" y="176" width="416" height="132" rx="10" fill="#ffffff" stroke="#d6cfc2"/>
        <text x="440" y="202" fill="#1b4332" font-size="14" font-weight="800">范例二：补中益气汤（甘温除热 · 补脾升阳）</text>
        <text x="440" y="226" fill="#991b1b" font-size="12" font-weight="700">【君】炙黄芪（重用）</text><text x="576" y="226" fill="#44403c" font-size="11.5">大补脾肺之气，升阳固表</text>
        <text x="440" y="248" fill="#b45309" font-size="12" font-weight="700">【臣】人参·白术·炙甘草</text><text x="576" y="248" fill="#44403c" font-size="11.5">健脾益气，培补中焦</text>
        <text x="440" y="270" fill="#1b4332" font-size="12" font-weight="700">【佐】当归·陈皮</text><text x="576" y="270" fill="#44403c" font-size="11.5">养血和营、理气补而不滞</text>
        <text x="440" y="292" fill="#475569" font-size="12" font-weight="700">【佐使】升麻·柴胡</text><text x="576" y="292" fill="#44403c" font-size="11.5">少量轻清，引清阳上升举陷</text>
      </g>
    </svg>`
  },

  // 13. 中医：十二正经气血流注次序与子午流注时辰钟
  'tcm-meridian-flow': {
    title: '经络腧穴学核心：十二正经气血流注全环路 & 子午流注十二时辰当令表',
    caption: '《灵枢》“肺大胃脾心小肠，膀肾包焦胆肝详”，气血从手太阴肺经（寅时 3–5 点）始，如环无端周流全身十二正经，末归足厥阴肝经（丑时 1–3 点）再复注于肺。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="320" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <text x="430" y="34" text-anchor="middle" fill="#1b4332" font-size="15" font-weight="800">十二经脉流注三大循环（胸 → 手 → 头 → 足 → 胸）</text>
        <!-- 第一循环 -->
        <rect x="20" y="52" width="820" height="74" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
        <text x="36" y="74" fill="#065f46" font-size="12" font-weight="800">第一循环</text>
        <g transform="translate(110, 62)" text-anchor="middle">
          <rect x="0" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#15803d"/><text x="77" y="22" fill="#14532d" font-size="12.5" font-weight="800">① 手太阴肺经</text><text x="77" y="40" fill="#57534e" font-size="10.5">寅时 03–05点（胸→手）</text>
          <text x="172" y="30" fill="#15803d" font-size="16" font-weight="800">→</text>
          <rect x="190" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#15803d"/><text x="267" y="22" fill="#14532d" font-size="12.5" font-weight="800">② 手阳明大肠经</text><text x="267" y="40" fill="#57534e" font-size="10.5">卯时 05–07点（手→头）</text>
          <text x="362" y="30" fill="#15803d" font-size="16" font-weight="800">→</text>
          <rect x="380" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#b45309"/><text x="457" y="22" fill="#92400e" font-size="12.5" font-weight="800">③ 足阳明胃经</text><text x="457" y="40" fill="#57534e" font-size="10.5">辰时 07–09点（头→足）</text>
          <text x="552" y="30" fill="#b45309" font-size="16" font-weight="800">→</text>
          <rect x="570" y="0" width="150" height="52" rx="8" fill="#ffffff" stroke="#b45309"/><text x="645" y="22" fill="#92400e" font-size="12.5" font-weight="800">④ 足太阴脾经</text><text x="645" y="40" fill="#57534e" font-size="10.5">巳时 09–11点（足→胸）</text>
        </g>

        <!-- 第二循环 -->
        <rect x="20" y="138" width="820" height="74" rx="10" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="36" y="160" fill="#991b1b" font-size="12" font-weight="800">第二循环</text>
        <g transform="translate(110, 148)" text-anchor="middle">
          <rect x="0" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#b91c1c"/><text x="77" y="22" fill="#991b1b" font-size="12.5" font-weight="800">⑤ 手少阴心经</text><text x="77" y="40" fill="#57534e" font-size="10.5">午时 11–13点（胸→手）</text>
          <text x="172" y="30" fill="#b91c1c" font-size="16" font-weight="800">→</text>
          <rect x="190" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#b91c1c"/><text x="267" y="22" fill="#991b1b" font-size="12.5" font-weight="800">⑥ 手太阳小肠经</text><text x="267" y="40" fill="#57534e" font-size="10.5">未时 13–15点（手→头）</text>
          <text x="362" y="30" fill="#1d4ed8" font-size="16" font-weight="800">→</text>
          <rect x="380" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#1e40af"/><text x="457" y="22" fill="#1e3a8a" font-size="12.5" font-weight="800">⑦ 足太阳膀胱经</text><text x="457" y="40" fill="#57534e" font-size="10.5">申时 15–17点（头→足）</text>
          <text x="552" y="30" fill="#1d4ed8" font-size="16" font-weight="800">→</text>
          <rect x="570" y="0" width="150" height="52" rx="8" fill="#ffffff" stroke="#1e40af"/><text x="645" y="22" fill="#1e3a8a" font-size="12.5" font-weight="800">⑧ 足少阴肾经</text><text x="645" y="40" fill="#57534e" font-size="10.5">酉时 17–19点（足→胸）</text>
        </g>

        <!-- 第三循环 -->
        <rect x="20" y="224" width="820" height="74" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
        <text x="36" y="246" fill="#92400e" font-size="12" font-weight="800">第三循环</text>
        <g transform="translate(110, 234)" text-anchor="middle">
          <rect x="0" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#d97706"/><text x="77" y="22" fill="#92400e" font-size="12.5" font-weight="800">⑨ 手厥阴心包经</text><text x="77" y="40" fill="#57534e" font-size="10.5">戌时 19–21点（胸→手）</text>
          <text x="172" y="30" fill="#d97706" font-size="16" font-weight="800">→</text>
          <rect x="190" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#d97706"/><text x="267" y="22" fill="#92400e" font-size="12.5" font-weight="800">⑩ 手少阳三焦经</text><text x="267" y="40" fill="#57534e" font-size="10.5">亥时 21–23点（手→头）</text>
          <text x="362" y="30" fill="#15803d" font-size="16" font-weight="800">→</text>
          <rect x="380" y="0" width="154" height="52" rx="8" fill="#ffffff" stroke="#166534"/><text x="457" y="22" fill="#14532d" font-size="12.5" font-weight="800">⑪ 足少阳胆经</text><text x="457" y="40" fill="#57534e" font-size="10.5">子时 23–01点（头→足）</text>
          <text x="552" y="30" fill="#15803d" font-size="16" font-weight="800">→</text>
          <rect x="570" y="0" width="150" height="52" rx="8" fill="#14532d"/><text x="645" y="22" fill="#ffffff" font-size="12.5" font-weight="800">⑫ 足厥阴肝经</text><text x="645" y="40" fill="#bbf7d0" font-size="10.5">丑时 01–03点（回注肺）</text>
        </g>
      </g>
    </svg>`
  },

  // 14. 西医：常见休克四型血流动力学机制对比图
  'west-shock-types': {
    title: '危重症与病理生理核心：休克四大分类与血流动力学参数对照',
    caption: '休克本质是有效循环血量锐减、组织微循环灌注不足导致细胞缺氧代谢障碍。快速区分 CO（心排血量）、CVP（前负荷）、SVR（外周阻力）是抢救核心。',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 20)">
          <rect x="0" y="0" width="194" height="240" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="1.8"/>
          <rect x="0" y="0" width="194" height="44" rx="10" fill="#fef2f2"/>
          <text x="97" y="27" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="800">① 低血容量性休克</text>
          <text x="14" y="68" fill="#334155" font-size="11.5" font-weight="700">病因：大出血/烧伤/严重脱水</text>
          <text x="14" y="96" fill="#dc2626" font-size="12" font-weight="700">• CVP（前负荷）：↓↓</text>
          <text x="14" y="118" fill="#dc2626" font-size="12" font-weight="700">• CO（心排量）：↓↓</text>
          <text x="14" y="140" fill="#1d4ed8" font-size="12" font-weight="700">• SVR（外周阻力）：↑↑</text>
          <line x1="14" y1="158" x2="180" y2="158" stroke="#e2e8f0"/>
          <text x="14" y="180" fill="#0f766e" font-size="11.5" font-weight="700">核心抢救：</text>
          <text x="14" y="198" fill="#475569" font-size="11">迅速建立双静脉通路补液</text>
          <text x="14" y="216" fill="#475569" font-size="11">晶体+输血 + 积极止血</text>
        </g>

        <g transform="translate(228, 20)">
          <rect x="0" y="0" width="194" height="240" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
          <rect x="0" y="0" width="194" height="44" rx="10" fill="#fffbeb"/>
          <text x="97" y="27" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">② 心源性休克</text>
          <text x="14" y="68" fill="#334155" font-size="11.5" font-weight="700">病因：大面积心梗/暴发心肌炎</text>
          <text x="14" y="96" fill="#1d4ed8" font-size="12" font-weight="700">• CVP/PCWP：↑↑（肺淤血）</text>
          <text x="14" y="118" fill="#dc2626" font-size="12" font-weight="700">• CO（泵衰竭）：↓↓</text>
          <text x="14" y="140" fill="#1d4ed8" font-size="12" font-weight="700">• SVR（外周阻力）：↑↑</text>
          <line x1="14" y1="158" x2="180" y2="158" stroke="#e2e8f0"/>
          <text x="14" y="180" fill="#0f766e" font-size="11.5" font-weight="700">核心抢救：</text>
          <text x="14" y="198" fill="#475569" font-size="11">急诊 PCI 血运重建 + 正性肌力</text>
          <text x="14" y="216" fill="#475569" font-size="11">IABP / ECMO 循环支持</text>
        </g>

        <g transform="translate(436, 20)">
          <rect x="0" y="0" width="194" height="240" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>
          <rect x="0" y="0" width="194" height="44" rx="10" fill="#f5f3ff"/>
          <text x="97" y="27" text-anchor="middle" fill="#5b21b6" font-size="14" font-weight="800">③ 分布性休克</text>
          <text x="14" y="68" fill="#334155" font-size="11.5" font-weight="700">病因：脓毒症 / 过敏 / 神经源</text>
          <text x="14" y="96" fill="#dc2626" font-size="12" font-weight="700">• CVP：↓或正常</text>
          <text x="14" y="118" fill="#1d4ed8" font-size="12" font-weight="700">• CO（早期暖休克）：↑或正常</text>
          <text x="14" y="140" fill="#dc2626" font-size="12" font-weight="700">• SVR（血管扩张）：↓↓</text>
          <line x1="14" y1="158" x2="180" y2="158" stroke="#e2e8f0"/>
          <text x="14" y="180" fill="#0f766e" font-size="11.5" font-weight="700">核心抢救：</text>
          <text x="14" y="198" fill="#475569" font-size="11">1h集束化抗菌 + 去甲肾上腺素</text>
          <text x="14" y="216" fill="#475569" font-size="11">过敏性首推肌注肾上腺素！</text>
        </g>

        <g transform="translate(644, 20)">
          <rect x="0" y="0" width="196" height="240" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
          <rect x="0" y="0" width="196" height="44" rx="10" fill="#e0f2fe"/>
          <text x="98" y="27" text-anchor="middle" fill="#075985" font-size="14" font-weight="800">④ 梗阻性休克</text>
          <text x="14" y="68" fill="#334155" font-size="11.5" font-weight="700">病因：肺栓塞/心包填塞/张力气胸</text>
          <text x="14" y="96" fill="#1d4ed8" font-size="12" font-weight="700">• CVP：↑↑（颈静脉怒张）</text>
          <text x="14" y="118" fill="#dc2626" font-size="12" font-weight="700">• CO（回流受阻）：↓↓</text>
          <text x="14" y="140" fill="#1d4ed8" font-size="12" font-weight="700">• SVR：↑↑</text>
          <line x1="14" y1="158" x2="182" y2="158" stroke="#e2e8f0"/>
          <text x="14" y="180" fill="#0f766e" font-size="11.5" font-weight="700">核心抢救：</text>
          <text x="14" y="198" fill="#475569" font-size="11">立即解除机械梗阻！</text>
          <text x="14" y="216" fill="#475569" font-size="11">穿刺抽气/心包穿刺/溶栓</text>
        </g>
      </g>
    </svg>`
  },

  // 15. 中医：八纲辨证总决策模型
  'tcm-bagang-matrix': {
    title: '中医诊断学总纲：八纲辨证（阴阳总领 · 表里定病位 · 寒热定病性 · 虚实定邪正）',
    caption: '八纲是中医辨证论治的总纲领，上承四诊合参所得信息，下启脏腑、六经、卫气营血辨证及临床立法处方。',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 顶层阴阳 -->
        <rect x="290" y="16" width="280" height="52" rx="26" fill="#1b4332"/>
        <text x="430" y="40" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="800">总纲：阴 证  ⇄  阳 证</text>
        <text x="430" y="58" text-anchor="middle" fill="#bbf7d0" font-size="11">阳证（表·热·实） · 阴证（里·寒·虚）</text>

        <!-- 三分支连线 -->
        <path d="M 430 68 L 430 88 M 156 88 L 704 88 M 156 88 L 156 106 M 430 88 L 430 106 M 704 88 L 704 106" stroke="#78716c" stroke-width="1.8" fill="none"/>

        <!-- 表里 -->
        <rect x="24" y="106" width="264" height="154" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>
        <text x="156" y="132" text-anchor="middle" fill="#14532d" font-size="14.5" font-weight="800">表 里 辨 证（辨病位浅深）</text>
        <text x="38" y="158" fill="#166534" font-size="12" font-weight="700">表证：皮毛肌腠 · 新起病浅</text>
        <text x="38" y="176" fill="#44403c" font-size="11">恶寒发热并见、苔薄、脉浮 → 解表</text>
        <line x1="38" y1="190" x2="274" y2="190" stroke="#e7e5e4"/>
        <text x="38" y="212" fill="#1e3a8a" font-size="12" font-weight="700">里证：脏腑气血骨髓 · 病位深</text>
        <text x="38" y="230" fill="#44403c" font-size="11">但热不寒或但寒不热、脉沉 → 调理脏腑</text>
        <text x="38" y="248" fill="#b45309" font-size="10.5" font-weight="700">半表半里：寒热往来、胸胁苦满 → 和解</text>

        <!-- 寒热 -->
        <rect x="298" y="106" width="264" height="154" rx="10" fill="#ffffff" stroke="#b91c1c" stroke-width="1.8"/>
        <text x="430" y="132" text-anchor="middle" fill="#991b1b" font-size="14.5" font-weight="800">寒 热 辨 证（辨疾病性质）</text>
        <text x="312" y="158" fill="#0369a1" font-size="12" font-weight="700">寒证：恶寒喜暖、口淡不渴</text>
        <text x="312" y="176" fill="#44403c" font-size="11">舌淡苔白润、脉迟或紧 → 寒者热之</text>
        <line x1="312" y1="190" x2="548" y2="190" stroke="#e7e5e4"/>
        <text x="312" y="212" fill="#b91c1c" font-size="12" font-weight="700">热证：发热喜凉、口渴饮冷</text>
        <text x="312" y="230" fill="#44403c" font-size="11">舌红苔黄燥、脉数 → 热者寒之</text>
        <text x="312" y="248" fill="#92400e" font-size="10.5" font-weight="700">注意真寒假热 / 真热假寒（看舌质与里证）</text>

        <!-- 虚实 -->
        <rect x="572" y="106" width="264" height="154" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
        <text x="704" y="132" text-anchor="middle" fill="#92400e" font-size="14.5" font-weight="800">虚 实 辨 证（辨邪正盛衰）</text>
        <text x="586" y="158" fill="#6d28d9" font-size="12" font-weight="700">虚证：正气不足（气血阴阳亏）</text>
        <text x="586" y="176" fill="#44403c" font-size="11">神疲乏力、痛喜按、脉虚无力 → 补益</text>
        <line x1="586" y1="190" x2="822" y2="190" stroke="#e7e5e4"/>
        <text x="586" y="212" fill="#b45309" font-size="12" font-weight="700">实证：邪气亢盛（痰瘀食积毒）</text>
        <text x="586" y="230" fill="#44403c" font-size="11">声高气粗、痛拒按、脉实有力 → 祛邪</text>
        <text x="586" y="248" fill="#1b4332" font-size="10.5" font-weight="700">真实假虚（大实有羸状）须防误补留寇</text>
      </g>
    </svg>`
  },

  // 16. 西医临床营养：平衡膳食与控糖抗炎饮食结构图
  'west-nutrition-plate': {
    title: '临床营养学核心：慢病控糖抗炎餐盘（2-1-1 法则）与进食顺序血糖曲线',
    caption: '结合《营养搭配6大工具》《控糖革命》《抗炎生活》与《IDF糖尿病地图2025》要点：按“蔬菜膳食纤维 → 优质蛋白与健康脂肪 → 低GI复合主食”顺序进餐，可显著平缓餐后血糖峰值。',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左侧 211 餐盘 -->
        <circle cx="170" cy="142" r="106" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
        <!-- 左半 50% 蔬菜 -->
        <path d="M 170 42 A 100 100 0 0 0 170 242 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <!-- 右上 25% 蛋白 -->
        <path d="M 170 42 A 100 100 0 0 1 270 142 L 170 142 Z" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <!-- 右下 25% 复合碳水 -->
        <path d="M 270 142 A 100 100 0 0 1 170 242 L 170 142 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="120" y="134" text-anchor="middle" fill="#14532d" font-size="14" font-weight="800">50% 蔬菜</text>
        <text x="120" y="154" text-anchor="middle" fill="#166534" font-size="11">深色叶菜·菌菇</text>
        <text x="120" y="170" text-anchor="middle" fill="#166534" font-size="10.5">先吃垫底铺纤</text>
        <text x="218" y="96" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="800">25% 蛋白</text>
        <text x="218" y="114" text-anchor="middle" fill="#b91c1c" font-size="10.5">鱼虾豆蛋瘦肉</text>
        <text x="218" y="182" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">25% 全谷</text>
        <text x="218" y="200" text-anchor="middle" fill="#78350f" font-size="10.5">糙米燕麦薯类</text>

        <!-- 右侧血糖对比曲线 -->
        <rect x="314" y="24" width="522" height="232" rx="12" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="336" y="52" fill="#0f172a" font-size="14" font-weight="800">进餐顺序对餐后 2 小时血糖波动（Glucose Spike）的影响</text>
        <!-- 坐标轴 -->
        <line x1="354" y1="214" x2="806" y2="214" stroke="#64748b" stroke-width="1.6"/>
        <line x1="354" y1="74" x2="354" y2="214" stroke="#64748b" stroke-width="1.6"/>
        <text x="348" y="84" text-anchor="end" fill="#64748b" font-size="10.5">高</text>
        <text x="348" y="212" text-anchor="end" fill="#64748b" font-size="10.5">低</text>
        <text x="450" y="232" text-anchor="middle" fill="#64748b" font-size="11">30 min</text>
        <text x="580" y="232" text-anchor="middle" fill="#64748b" font-size="11">60 min</text>
        <text x="720" y="232" text-anchor="middle" fill="#64748b" font-size="11">120 min</text>
        <!-- 红线：空腹精制碳水 -->
        <path d="M 358 190 C 410 185, 450 76, 505 84 C 556 92, 600 206, 675 204 C 730 202, 770 192, 800 190"
              fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>
        <text x="520" y="84" fill="#b91c1c" font-size="11.5" font-weight="700">先吃精制碳水：血糖骤升骤降（促炎+犯困）</text>
        <!-- 绿线：菜→肉→主食 -->
        <path d="M 358 190 C 430 186, 500 144, 576 146 C 655 148, 725 180, 800 186"
              fill="none" stroke="#15803d" stroke-width="3.4"/>
        <text x="580" y="136" fill="#15803d" font-size="11.5" font-weight="800">顺序进餐（菜→蛋白→全谷）+ 餐后散步 15 min</text>
        <text x="580" y="168" fill="#166534" font-size="11">峰值降幅可达 30%–50%，显著减轻胰岛 β 细胞负荷</text>
      </g>
    </svg>`
  },

  // 17. 西医：肾单位尿液生成三步机制图（滤过 → 重吸收 → 分泌浓缩）
  'west-renal-nephron': {
    title: '泌尿生理核心：肾单位尿液生成三步法（滤过 · 分段重吸收 · 逆流倍增浓缩）',
    caption: '每日双肾滤过原尿约 180 L，经近端小管、髓袢、远端小管与集合管精密重吸收 99% 水分及全部葡萄糖，最终形成终尿 1–2 L。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="320" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <rect x="20" y="24" width="186" height="272" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.6"/>
        <text x="113" y="50" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="800">① 肾小球滤过</text>
        <circle cx="113" cy="112" r="38" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
        <text x="113" y="108" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">滤过屏障</text>
        <text x="113" y="125" text-anchor="middle" fill="#b91c1c" font-size="10.5">GFR ≈ 125 mL/min</text>
        <text x="32" y="176" fill="#334155" font-size="11.5">• 有效滤过压驱动生成原尿</text>
        <text x="32" y="198" fill="#334155" font-size="11.5">• 机械+负电荷屏障阻挡</text>
        <text x="32" y="216" fill="#334155" font-size="11.5">  血细胞与大分子白蛋白</text>
        <text x="32" y="246" fill="#b91c1c" font-size="11" font-weight="700">损伤 → 蛋白尿/血尿（肾炎）</text>

        <rect x="224" y="24" width="198" height="272" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
        <text x="323" y="50" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">② 近端小管重吸收</text>
        <rect x="242" y="70" width="162" height="58" rx="8" fill="#ffffff" stroke="#3b82f6"/>
        <text x="323" y="94" text-anchor="middle" fill="#1d4ed8" font-size="12.5" font-weight="800">主力重吸收段</text>
        <text x="323" y="114" text-anchor="middle" fill="#475569" font-size="11">100% 葡萄糖 &amp; 氨基酸</text>
        <text x="236" y="156" fill="#334155" font-size="11.5">• 重吸收 65–70% Na⁺ 与水</text>
        <text x="236" y="178" fill="#334155" font-size="11.5">• 重吸收 85% HCO₃⁻ 稳酸碱</text>
        <text x="236" y="200" fill="#334155" font-size="11.5">• 肾糖阈 ≈ 10 mmol/L</text>
        <text x="236" y="232" fill="#0369a1" font-size="11" font-weight="700">药理靶点：SGLT2i（列净类）</text>
        <text x="236" y="250" fill="#0369a1" font-size="11">阻断糖重吸收，排糖降压护肾</text>

        <rect x="440" y="24" width="194" height="272" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>
        <text x="537" y="50" text-anchor="middle" fill="#065f46" font-size="14" font-weight="800">③ 髓袢逆流倍增</text>
        <path d="M 500 84 L 500 144 Q 537 166 574 144 L 574 84" fill="none" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
        <text x="537" y="112" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="700">降支透水 / 升支泵盐</text>
        <text x="452" y="182" fill="#334155" font-size="11.5">• 升支粗段 Na⁺-K⁺-2Cl⁻ 同向</text>
        <text x="452" y="200" fill="#334155" font-size="11.5">  转运建立髓质高渗梯度</text>
        <text x="452" y="232" fill="#065f46" font-size="11" font-weight="700">药理靶点：呋塞米（襻利尿剂）</text>
        <text x="452" y="250" fill="#065f46" font-size="11">强效排钠利尿消肺/心衰水肿</text>

        <rect x="652" y="24" width="188" height="272" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
        <text x="746" y="50" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">④ 远端小管与集合管</text>
        <rect x="668" y="70" width="156" height="58" rx="8" fill="#ffffff" stroke="#d97706"/>
        <text x="746" y="94" text-anchor="middle" fill="#b45309" font-size="12.5" font-weight="800">精细激素调控段</text>
        <text x="746" y="114" text-anchor="middle" fill="#475569" font-size="11">终尿 1.0–2.0 L / 日</text>
        <text x="664" y="156" fill="#334155" font-size="11.5">• 醛固酮：保钠排钾</text>
        <text x="664" y="178" fill="#334155" font-size="11.5">• ADH（抗利尿激素）：开水</text>
        <text x="664" y="196" fill="#334155" font-size="11.5">  通道重吸收水浓缩尿液</text>
        <text x="664" y="228" fill="#92400e" font-size="11" font-weight="700">靶点：氢氯噻嗪 / 螺内酯</text>
        <text x="664" y="246" fill="#b91c1c" font-size="11">缺乏 ADH → 尿崩症多尿</text>
      </g>
    </svg>`
  },

  // 18. 西医：下丘脑-垂体-靶腺三大负反馈内分泌轴
  'west-endocrine-axes': {
    title: '内分泌核心：下丘脑 — 腺垂体 — 靶腺三大经典负反馈调节轴（HPT / HPA / HPG）',
    caption: '内分泌系统以“分级放大 + 负反馈制动”维持激素稳态；读懂三轴即可秒判原发性（靶腺病变）与继发性（垂体/下丘脑病变）内分泌疾病。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="320" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif" text-anchor="middle">
        <!-- 下丘脑 -->
        <rect x="270" y="18" width="320" height="46" rx="12" fill="#1e3a8a"/>
        <text x="430" y="40" fill="#ffffff" font-size="14.5" font-weight="800">最高司令部：下丘脑（分泌释放激素）</text>
        <text x="430" y="56" fill="#bfdbfe" font-size="11">TRH · CRH · GnRH</text>

        <!-- 腺垂体 -->
        <rect x="270" y="96" width="320" height="46" rx="12" fill="#0284c7"/>
        <text x="430" y="118" fill="#ffffff" font-size="14.5" font-weight="800">中枢枢纽：腺垂体（分泌促激素）</text>
        <text x="430" y="134" fill="#e0f2fe" font-size="11">TSH · ACTH · FSH / LH（及 GH / PRL）</text>

        <line x1="430" y1="64" x2="430" y2="96" stroke="#1e3a8a" stroke-width="2.5"/>

        <!-- 三大靶腺 -->
        <path d="M 430 142 L 430 162 M 150 162 L 710 162 M 150 162 L 150 182 M 430 162 L 430 182 M 710 162 L 710 182" stroke="#0284c7" stroke-width="2" fill="none"/>

        <rect x="28" y="182" width="244" height="116" rx="12" fill="#ffffff" stroke="#0d9488" stroke-width="1.8"/>
        <text x="150" y="208" fill="#0f766e" font-size="14" font-weight="800">HPT 轴 · 甲状腺</text>
        <text x="150" y="228" fill="#334155" font-size="11.5">TRH → TSH → 甲状腺素 T₃ / T₄</text>
        <text x="150" y="250" fill="#047857" font-size="11">调控基础代谢率、产热与神经发育</text>
        <text x="150" y="272" fill="#b91c1c" font-size="11" font-weight="700">原发甲亢：FT₃/FT₄↑ + TSH↓↓</text>
        <text x="150" y="288" fill="#1d4ed8" font-size="11" font-weight="700">原发甲减：FT₃/FT₄↓ + TSH↑↑</text>

        <rect x="308" y="182" width="244" height="116" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
        <text x="430" y="208" fill="#92400e" font-size="14" font-weight="800">HPA 轴 · 肾上腺皮质</text>
        <text x="430" y="228" fill="#334155" font-size="11.5">CRH → ACTH → 皮质醇（昼高夜低）</text>
        <text x="430" y="250" fill="#78350f" font-size="11">应激抗炎、升血糖、维系血压</text>
        <text x="430" y="272" fill="#b91c1c" font-size="11" font-weight="700">亢进：库欣综合征（满月脸水牛背）</text>
        <text x="430" y="288" fill="#1d4ed8" font-size="11" font-weight="700">减退：艾迪生病（皮肤色素沉着）</text>

        <rect x="588" y="182" width="244" height="116" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="710" y="208" fill="#5b21b6" font-size="14" font-weight="800">HPG 轴 · 性腺（卵巢/睾丸）</text>
        <text x="710" y="228" fill="#334155" font-size="11.5">GnRH → FSH/LH → 雌孕激素 / 睾酮</text>
        <text x="710" y="250" fill="#4c1d95" font-size="11">主导生殖周期、第二性征与骨密度</text>
        <text x="710" y="272" fill="#6d28d9" font-size="11" font-weight="700">排卵前高雌激素呈特殊“正反馈”</text>
        <text x="710" y="288" fill="#6d28d9" font-size="11">诱发 LH 峰触发卵泡排卵</text>

        <!-- 负反馈曲线示意 -->
        <path d="M 28 236 Q 8 120 264 42" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/>
        <text x="112" y="84" fill="#dc2626" font-size="11.5" font-weight="800">负反馈抑制（－）</text>
        <text x="112" y="100" fill="#991b1b" font-size="10.5">靶激素升高 → 抑制上级分泌</text>
      </g>
    </svg>`
  },

  // 19. 西医：肿瘤 TNM 分期与三大转移途径
  'west-tumor-tnm': {
    title: '病理与肿瘤学核心：国际 TNM 分期逻辑与恶性肿瘤三大转移途径',
    caption: '转移是恶性肿瘤区别于良性肿瘤的绝对标志；临床按 T（原发灶）、N（淋巴结）、M（远处转移）综合评定 Ⅰ–Ⅳ 期，直接决定手术、放化疗或靶向免疫方案。',
    svg: `<svg viewBox="0 0 860 270" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="270" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <rect x="20" y="20" width="260" height="230" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
        <text x="150" y="48" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">T · 原发肿瘤（Tumor）</text>
        <text x="36" y="80" fill="#334155" font-size="12">• Tis：原位癌（未突破基底膜，治愈率近100%）</text>
        <text x="36" y="106" fill="#334155" font-size="12">• T1 → T4：肿块体积渐大或浸润</text>
        <text x="36" y="124" fill="#334155" font-size="12">  层次渐深（黏膜→肌层→浆膜外）</text>
        <rect x="36" y="148" width="228" height="84" rx="8" fill="#ffffff" stroke="#93c5fd"/>
        <text x="150" y="172" text-anchor="middle" fill="#1d4ed8" font-size="12.5" font-weight="700">直接蔓延（局部浸润）</text>
        <text x="150" y="194" text-anchor="middle" fill="#475569" font-size="11.2">沿组织间隙、神经束衣连续破坏</text>
        <text x="150" y="214" text-anchor="middle" fill="#475569" font-size="11.2">突破基底膜即为浸润性癌起点</text>

        <rect x="300" y="20" width="260" height="230" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
        <text x="430" y="48" text-anchor="middle" fill="#92400e" font-size="16" font-weight="800">N · 区域淋巴结（Nodes）</text>
        <text x="316" y="80" fill="#334155" font-size="12">• N0：无区域淋巴结转移</text>
        <text x="316" y="106" fill="#334155" font-size="12">• N1 → N3：转移淋巴结数量增多</text>
        <text x="316" y="124" fill="#334155" font-size="12">  或站别向更远端延伸</text>
        <rect x="316" y="148" width="228" height="84" rx="8" fill="#ffffff" stroke="#fcd34d"/>
        <text x="430" y="172" text-anchor="middle" fill="#b45309" font-size="12.5" font-weight="700">① 淋巴道转移（癌最常见）</text>
        <text x="430" y="194" text-anchor="middle" fill="#475569" font-size="11.2">如乳腺癌→腋窝前哨淋巴结</text>
        <text x="430" y="214" text-anchor="middle" fill="#475569" font-size="11.2">胃癌→左锁骨上 Virchow 淋巴结</text>

        <rect x="580" y="20" width="260" height="230" rx="12" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
        <text x="710" y="48" text-anchor="middle" fill="#991b1b" font-size="16" font-weight="800">M · 远处转移（Metastasis）</text>
        <text x="596" y="80" fill="#334155" font-size="12">• M0：无远处器官转移</text>
        <text x="596" y="106" fill="#b91c1c" font-size="12" font-weight="700">• M1：存在远处转移（多归 Ⅳ 期）</text>
        <rect x="596" y="132" width="228" height="100" rx="8" fill="#ffffff" stroke="#fca5a5"/>
        <text x="710" y="156" text-anchor="middle" fill="#b91c1c" font-size="12.5" font-weight="700">② 血道转移 &amp; ③ 种植转移</text>
        <text x="710" y="178" text-anchor="middle" fill="#475569" font-size="11.2">肉瘤及肝/肾/肺/前列腺癌易血道转移</text>
        <text x="710" y="198" text-anchor="middle" fill="#475569" font-size="11.2">最常受累器官：肺、肝、骨、脑</text>
        <text x="710" y="218" text-anchor="middle" fill="#475569" font-size="11.2">胃癌腹膜种植双侧卵巢称 Krukenberg 瘤</text>
      </g>
    </svg>`
  },

  // 20. 中医：临床辨证论治六步全流程闭环图
  'tcm-bianzheng-flow': {
    title: '中医临证思维总图：从“望闻问切四诊合参”到“理法方药精准处方”六步闭环',
    caption: '中医看病不是凭单一症状对号入座，而是通过四诊收集全面证据 → 八纲总定方向 → 脏腑/六经/卫气营血精准锚定病机 → 确立治法 → 遣方加减 → 随证动态效验。',
    svg: `<svg viewBox="0 0 860 250" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="250" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 32)">
          <rect x="0" y="0" width="124" height="184" rx="10" fill="#ffffff" stroke="#1b4332" stroke-width="1.8"/>
          <rect x="0" y="0" width="124" height="36" rx="10" fill="#1b4332"/>
          <text x="62" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">① 四诊合参</text>
          <text x="12" y="60" fill="#334155" font-size="11.2">• 望神色舌象</text>
          <text x="12" y="84" fill="#334155" font-size="11.2">• 闻声音气味</text>
          <text x="12" y="108" fill="#334155" font-size="11.2">• 问十问寒热汗</text>
          <text x="12" y="132" fill="#334155" font-size="11.2">• 切寸关尺与腹</text>
          <text x="12" y="164" fill="#15803d" font-size="10.5" font-weight="700">客观采集全部证候</text>

          <text x="133" y="98" fill="#1b4332" font-size="16" font-weight="800">→</text>

          <rect x="148" y="0" width="124" height="184" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
          <rect x="148" y="0" width="124" height="36" rx="10" fill="#b45309"/>
          <text x="210" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">② 八纲定纲</text>
          <text x="160" y="60" fill="#334155" font-size="11.2">• 表 / 里 / 半表里</text>
          <text x="160" y="84" fill="#334155" font-size="11.2">• 寒 / 热 / 错杂</text>
          <text x="160" y="108" fill="#334155" font-size="11.2">• 虚 / 实 / 夹杂</text>
          <text x="160" y="132" fill="#334155" font-size="11.2">• 统归阴证阳证</text>
          <text x="160" y="164" fill="#b45309" font-size="10.5" font-weight="700">先辨大方向防误治</text>

          <text x="281" y="98" fill="#1b4332" font-size="16" font-weight="800">→</text>

          <rect x="296" y="0" width="134" height="184" rx="10" fill="#ffffff" stroke="#b91c1c" stroke-width="1.8"/>
          <rect x="296" y="0" width="134" height="36" rx="10" fill="#b91c1c"/>
          <text x="363" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">③ 精准定病机</text>
          <text x="308" y="60" fill="#334155" font-size="11.2">• 杂病：脏腑+气血</text>
          <text x="308" y="84" fill="#334155" font-size="11.2">• 伤寒：六经传变</text>
          <text x="308" y="108" fill="#334155" font-size="11.2">• 温病：卫气营血</text>
          <text x="308" y="132" fill="#334155" font-size="11.2">• 辨标本缓急主次</text>
          <text x="308" y="164" fill="#b91c1c" font-size="10.5" font-weight="700">谨守病机各司其属</text>

          <text x="439" y="98" fill="#1b4332" font-size="16" font-weight="800">→</text>

          <rect x="454" y="0" width="114" height="184" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
          <rect x="454" y="0" width="114" height="36" rx="10" fill="#0f766e"/>
          <text x="511" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">④ 确立治法</text>
          <text x="466" y="62" fill="#334155" font-size="11.2">• 汗吐下和</text>
          <text x="466" y="86" fill="#334155" font-size="11.2">• 温清消补</text>
          <text x="466" y="110" fill="#334155" font-size="11.2">• 急则治标</text>
          <text x="466" y="134" fill="#334155" font-size="11.2">• 缓则治本</text>
          <text x="466" y="164" fill="#0f766e" font-size="10.5" font-weight="700">法随证立</text>

          <text x="577" y="98" fill="#1b4332" font-size="16" font-weight="800">→</text>

          <rect x="592" y="0" width="118" height="184" rx="10" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.8"/>
          <rect x="592" y="0" width="118" height="36" rx="10" fill="#1e3a8a"/>
          <text x="651" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">⑤ 遣方用药</text>
          <text x="604" y="62" fill="#334155" font-size="11.2">• 选定经方/时方</text>
          <text x="604" y="86" fill="#334155" font-size="11.2">• 君臣佐使加减</text>
          <text x="604" y="110" fill="#334155" font-size="11.2">• 核查反畏禁忌</text>
          <text x="604" y="134" fill="#334155" font-size="11.2">• 医嘱煎服法</text>
          <text x="604" y="164" fill="#1e3a8a" font-size="10.5" font-weight="700">方证相应</text>

          <text x="719" y="98" fill="#1b4332" font-size="16" font-weight="800">→</text>

          <rect x="734" y="0" width="88" height="184" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.8"/>
          <text x="778" y="30" text-anchor="middle" fill="#14532d" font-size="13" font-weight="800">⑥ 复诊</text>
          <text x="778" y="54" text-anchor="middle" fill="#14532d" font-size="13" font-weight="800">效验</text>
          <text x="778" y="90" text-anchor="middle" fill="#166534" font-size="11">中病即止</text>
          <text x="778" y="114" text-anchor="middle" fill="#166534" font-size="11">随证转方</text>
          <text x="778" y="138" text-anchor="middle" fill="#166534" font-size="11">针药食养</text>
          <text x="778" y="162" text-anchor="middle" fill="#166534" font-size="11">闭环巩固</text>
        </g>
      </g>
    </svg>`
  },

  // 21. 中医小儿推拿：左手掌面与前臂特定穴位精准中文定位图
  'tcm-pediatric-hand': {
    title: '小儿推拿学核心：左手掌面与前臂高频特定穴精准定位与补泻方向图',
    caption: '小儿推拿多取左手（6岁以下尤效），操作讲究“轻快柔和、平稳着实”，需配爽身粉或抚触油作介质；五经（脾肝心肺肾）均宜审清“补（向心/旋推）”与“清（离心直推）”方向。',
    svg: `<svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="360" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左侧简化规范手掌与前臂示意图 -->
        <g transform="translate(36, 16)">
          <!-- 前臂 -->
          <rect x="132" y="218" width="84" height="114" rx="12" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>
          <!-- 手掌 -->
          <rect x="92" y="104" width="164" height="122" rx="34" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>
          <!-- 五指（大拇指在左） -->
          <rect x="34" y="128" width="64" height="28" rx="14" transform="rotate(-24 66 142)" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>
          <rect x="102" y="26" width="28" height="84" rx="14" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>
          <rect x="142" y="14" width="28" height="94" rx="14" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>
          <rect x="182" y="24" width="28" height="86" rx="14" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>
          <rect x="220" y="48" width="26" height="68" rx="13" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>

          <!-- 穴位高亮标注 -->
          <circle cx="52" cy="146" r="10" fill="#f59e0b" opacity="0.85"/><text x="16" y="124" fill="#92400e" font-size="11.5" font-weight="800">脾经</text>
          <circle cx="116" cy="40" r="9" fill="#15803d" opacity="0.85"/><text x="116" y="18" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="800">肝经</text>
          <circle cx="156" cy="28" r="9" fill="#dc2626" opacity="0.85"/><text x="156" y="10" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">心经</text>
          <circle cx="196" cy="38" r="9" fill="#475569" opacity="0.85"/><text x="196" y="18" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="800">肺经</text>
          <circle cx="233" cy="62" r="9" fill="#1e3a8a" opacity="0.85"/><text x="262" y="56" fill="#1e3a8a" font-size="11.5" font-weight="800">肾经</text>

          <!-- 四横纹 -->
          <line x1="106" y1="84" x2="242" y2="88" stroke="#b91c1c" stroke-width="2.2" stroke-dasharray="4 3"/>
          <text x="262" y="92" fill="#b91c1c" font-size="11" font-weight="700">四横纹（消积）</text>

          <!-- 内八卦圆 -->
          <circle cx="174" cy="164" r="34" fill="none" stroke="#1b4332" stroke-width="2.2" stroke-dasharray="5 3"/>
          <text x="174" y="168" text-anchor="middle" fill="#1b4332" font-size="12" font-weight="800">运内八卦</text>

          <!-- 板门（大鱼际） -->
          <ellipse cx="118" cy="184" rx="18" ry="22" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
          <text x="118" y="188" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">板门</text>

          <!-- 天河水（前臂内侧正中） -->
          <line x1="174" y1="228" x2="174" y2="322" stroke="#0284c7" stroke-width="4"/>
          <text x="174" y="278" text-anchor="middle" fill="#0369a1" font-size="11.5" font-weight="800">清天河水</text>
          <text x="174" y="294" text-anchor="middle" fill="#075985" font-size="10">（腕→肘直推）</text>

          <!-- 退六腑（尺侧缘） -->
          <line x1="210" y1="228" x2="210" y2="322" stroke="#991b1b" stroke-width="3.5"/>
          <text x="266" y="282" fill="#991b1b" font-size="11" font-weight="800">退六腑（肘→腕）</text>
          <text x="266" y="298" fill="#7f1d1d" font-size="10">大凉专退高热</text>
        </g>

        <!-- 右侧精准操作速查表 -->
        <rect x="406" y="20" width="434" height="320" rx="12" fill="#ffffff" stroke="#d6cfc2"/>
        <text x="424" y="48" fill="#1b4332" font-size="14.5" font-weight="800">小儿推拿高频要穴手法与主治速查</text>
        <g font-size="11.8" fill="#334155">
          <text x="424" y="76"><tspan font-weight="800" fill="#92400e">1. 补脾经：</tspan>拇指桡侧缘由指尖推向指根（或旋推），健脾消食止泻</text>
          <text x="424" y="102"><tspan font-weight="800" fill="#14532d">2. 清肝经：</tspan>食指螺纹面由指根推向指尖，平肝熄风、除烦退热（宜清不宜补）</text>
          <text x="424" y="128"><tspan font-weight="800" fill="#1e293b">3. 清/补肺经：</tspan>无名指面离心推为清（治外感咳喘），旋推为补（肺虚自汗）</text>
          <text x="424" y="154"><tspan font-weight="800" fill="#92400e">4. 揉板门：</tspan>手掌大鱼际平面揉动 100–300 次，专治积食呕吐、腹胀嗳气</text>
          <text x="424" y="180"><tspan font-weight="800" fill="#1b4332">5. 运内八卦：</tspan>顺时针运掌心内 2/3 圆周，宽胸理气、化痰止咳消宿食</text>
          <text x="424" y="206"><tspan font-weight="800" fill="#0369a1">6. 清天河水：</tspan>食中指自腕横纹推至肘横纹，性微凉最安全，治低中度发热</text>
          <text x="424" y="232"><tspan font-weight="800" fill="#991b1b">7. 退六腑：</tspan>前臂尺侧缘自肘推向腕，大寒大凉，专用于 39℃+ 实热高烧</text>
          <text x="424" y="258"><tspan font-weight="800" fill="#1b4332">8. 捏脊（背部）：</tspan>自尾骨长强沿脊柱向上捏至大椎 5–9 遍，振奋阳气强脾胃</text>
        </g>
        <rect x="424" y="278" width="398" height="46" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="436" y="298" fill="#991b1b" font-size="11.5" font-weight="700">安全提醒：小儿持续高热不退、精神萎靡、呼吸急促或惊厥，</text>
        <text x="436" y="315" fill="#991b1b" font-size="11.5" font-weight="700">请立即配合儿科就医评估，推拿仅作安全对症辅助调理！</text>
      </g>
    </svg>`
  },

  // 22. 西医眼科：房水循环与急性闭角型青光眼急救机制图
  'west-eye-glaucoma': {
    title: '眼科学核心：房水循环路径 & 急性闭角型青光眼“瞳孔阻滞→眼压骤升”急救机制图',
    caption: '正常房水由睫状体分泌→后房→经瞳孔入前房→前房角小梁网排出；急性闭角型青光眼因房角骤闭致眼压飙升（>40–60 mmHg），伴剧烈眼胀、同侧偏头痛、恶心呕吐与虹视，切忌误作胃肠炎或偏头痛延误致盲！',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <rect x="20" y="20" width="400" height="240" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
        <text x="220" y="46" text-anchor="middle" fill="#1e3a8a" font-size="14.5" font-weight="800">正常房水动态循环（眼压 10–21 mmHg）</text>
        <g transform="translate(38, 66)">
          <rect x="0" y="0" width="166" height="44" rx="8" fill="#ffffff" stroke="#60a5fa"/>
          <text x="83" y="20" text-anchor="middle" fill="#1d4ed8" font-size="12.5" font-weight="700">① 睫状体上皮分泌</text>
          <text x="83" y="36" text-anchor="middle" fill="#475569" font-size="10.5">进入眼球后房</text>
          <text x="180" y="27" fill="#1d4ed8" font-size="16" font-weight="800">→</text>
          <rect x="198" y="0" width="166" height="44" rx="8" fill="#ffffff" stroke="#60a5fa"/>
          <text x="281" y="20" text-anchor="middle" fill="#1d4ed8" font-size="12.5" font-weight="700">② 经瞳孔流入前房</text>
          <text x="281" y="36" text-anchor="middle" fill="#475569" font-size="10.5">营养角膜与晶状体</text>
          <rect x="198" y="72" width="166" height="44" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="281" y="92" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="700">③ 前房角小梁网排出</text>
          <text x="281" y="108" text-anchor="middle" fill="#166534" font-size="10.5">Schlemm管 → 巩膜静脉</text>
          <rect x="0" y="72" width="166" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="83" y="92" text-anchor="middle" fill="#92400e" font-size="12" font-weight="700">葡萄膜巩膜辅助外流</text>
          <text x="83" y="108" text-anchor="middle" fill="#78350f" font-size="10.5">前列腺素滴眼液靶点</text>
          <rect x="0" y="132" width="364" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="182" y="152" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">开角型青光眼：小梁网滤过阻力慢性增加</text>
          <text x="182" y="168" text-anchor="middle" fill="#475569" font-size="11">早期无痛、视野从周边潜行缩窄（“视力小偷”）</text>
        </g>

        <rect x="440" y="20" width="400" height="240" rx="12" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
        <text x="640" y="46" text-anchor="middle" fill="#991b1b" font-size="14.5" font-weight="800">🚨 急性闭角型青光眼发作（眼科头号急症）</text>
        <g transform="translate(456, 66)">
          <text x="0" y="16" fill="#7f1d1d" font-size="12" font-weight="700">典型诱因：暗室久留、情绪激动、误滴散瞳药（阿托品！）</text>
          <text x="0" y="40" fill="#334155" font-size="11.8">• 表现：突发患眼剧痛、视力骤降、看灯有<tspan font-weight="800" fill="#991b1b">彩虹光圈（虹视）</tspan></text>
          <text x="0" y="60" fill="#334155" font-size="11.8">• 体征：角膜雾状水肿、<tspan font-weight="800" fill="#991b1b">瞳孔散大固定</tspan>、指测眼球<tspan font-weight="800" fill="#991b1b">坚硬如石</tspan></text>
          <text x="0" y="80" fill="#b91c1c" font-size="11.8" font-weight="700">• 防坑：常伴剧烈偏头痛与喷射呕吐，易误诊神经/消化科！</text>
          <rect x="0" y="96" width="368" height="80" rx="8" fill="#ffffff" stroke="#fca5a5"/>
          <text x="14" y="118" fill="#991b1b" font-size="12.5" font-weight="800">急诊降眼压四步法（争分夺秒保视神经）：</text>
          <text x="14" y="138" fill="#334155" font-size="11.2">1. 缩瞳拉开房角：毛果芸香碱滴眼液（严禁散瞳！）</text>
          <text x="14" y="155" fill="#334155" font-size="11.2">2. 高渗脱水降压：20% 甘露醇静滴 + 乙酰唑胺抑制生成</text>
          <text x="14" y="172" fill="#334155" font-size="11.2">3. 眼压控制后激光虹膜周边切除（LPI）根治阻滞</text>
        </g>
      </g>
    </svg>`
  },

  // 23. 西医耳鼻喉：良性阵发性位置性眩晕（耳石症 BPPV）Epley 复位四步图
  'west-ear-bppv': {
    title: '耳鼻喉核心：后半规管耳石症（BPPV）Epley 手法复位四步精解（以右侧为例）',
    caption: '耳石症是临床最常见的周围性眩晕：特点为坐起/躺下/翻身时突发剧烈天旋地转，持续 <1 分钟，无耳鸣耳聋及偏瘫失语；85%+ 源于后半规管，经 Epley 手法复位常立竿见影。',
    svg: `<svg viewBox="0 0 860 260" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="260" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 20)">
          <rect x="0" y="0" width="194" height="218" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
          <rect x="0" y="0" width="194" height="36" rx="10" fill="#0284c7"/>
          <text x="97" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">① 诱发位（右侧垂头）</text>
          <text x="14" y="64" fill="#0f172a" font-size="12" font-weight="700">头向右转 45° 快速平躺</text>
          <text x="14" y="88" fill="#475569" font-size="11.5">肩部垫枕使头后仰悬垂 20°</text>
          <text x="14" y="114" fill="#0369a1" font-size="11.5">• 诱发出短暂眩晕与旋转眼震</text>
          <text x="14" y="138" fill="#0369a1" font-size="11.5">• 保持不动 30–60 秒</text>
          <text x="14" y="162" fill="#0369a1" font-size="11.5">  待眩晕完全消失</text>
          <text x="14" y="198" fill="#0f766e" font-size="11" font-weight="700">耳石从壶腹滑向半规管最低点</text>

          <rect x="208" y="0" width="194" height="218" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
          <rect x="208" y="0" width="194" height="36" rx="10" fill="#0284c7"/>
          <text x="305" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">② 转头 90° 至健侧</text>
          <text x="222" y="64" fill="#0f172a" font-size="12" font-weight="700">保持仰卧头后仰不变</text>
          <text x="222" y="88" fill="#475569" font-size="11.5">将头部缓慢向左旋转 90°</text>
          <text x="222" y="114" fill="#475569" font-size="11.5">（使面向左斜 45°）</text>
          <text x="222" y="142" fill="#0369a1" font-size="11.5">• 保持静止 30–60 秒</text>
          <text x="222" y="198" fill="#0f766e" font-size="11" font-weight="700">耳石继续沿后半规管向总脚移动</text>

          <rect x="416" y="0" width="194" height="218" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
          <rect x="416" y="0" width="194" height="36" rx="10" fill="#0f766e"/>
          <text x="513" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">③ 翻身左侧卧面朝下</text>
          <text x="430" y="64" fill="#0f172a" font-size="12" font-weight="700">身体向左侧翻身 90° 侧卧</text>
          <text x="430" y="88" fill="#475569" font-size="11.5">头部同步再向左转 90°</text>
          <text x="430" y="114" fill="#475569" font-size="11.5">鼻尖斜向下朝向床面 45°</text>
          <text x="430" y="142" fill="#0f766e" font-size="11.5">• 保持 30–60 秒至眼震停</text>
          <text x="430" y="198" fill="#0f766e" font-size="11" font-weight="700">耳石经总脚落回椭圆囊入口！</text>

          <rect x="624" y="0" width="196" height="218" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.8"/>
          <rect x="624" y="0" width="196" height="36" rx="10" fill="#15803d"/>
          <text x="722" y="23" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">④ 低头缓慢坐起归位</text>
          <text x="638" y="64" fill="#14532d" font-size="12" font-weight="700">保持微低头（下巴贴胸）</text>
          <text x="638" y="88" fill="#166534" font-size="11.5">双腿移出床沿缓慢坐起</text>
          <text x="638" y="114" fill="#166534" font-size="11.5">端坐微低头 15 分钟防跌倒</text>
          <rect x="636" y="134" width="172" height="70" rx="6" fill="#ffffff" stroke="#86efac"/>
          <text x="646" y="154" fill="#b91c1c" font-size="11" font-weight="700">⚠ 中枢卒中排除红线：</text>
          <text x="646" y="172" fill="#334155" font-size="10.5">若伴复视/饮水呛咳/肢体无力</text>
          <text x="646" y="188" fill="#334155" font-size="10.5">/剧烈头痛→严禁复位立即急诊！</text>
        </g>
      </g>
    </svg>`
  },

  // 24. 西医感染病：乙肝两对半六大经典模式速查判读图
  'west-hbv-markers': {
    title: '感染病学核心：乙肝五项（“两对半”）六大经典血清学模式临床判读图',
    caption: '记住核心逻辑：HBsAg 阳性 = 体内现症感染病毒；抗-HBs 阳性 = 具有保护性抗体；HBeAg 阳性 = 病毒高复制传染性强；抗-HBc 阳性 = 感染过乙肝的终身印记。',
    svg: `<svg viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="300" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif" font-size="12">
        <!-- 表头 -->
        <rect x="20" y="16" width="820" height="38" rx="8" fill="#1e3a8a"/>
        <g fill="#ffffff" font-weight="800" text-anchor="middle">
          <text x="102" y="40">血清学模式名称</text>
          <text x="210" y="40">HBsAg</text>
          <text x="268" y="40">抗-HBs</text>
          <text x="326" y="40">HBeAg</text>
          <text x="384" y="40">抗-HBe</text>
          <text x="442" y="40">抗-HBc</text>
          <text x="660" y="40">精准临床意义与随访行动</text>
        </g>

        <!-- Row 1: 大三阳 -->
        <rect x="20" y="60" width="820" height="36" rx="6" fill="#fef2f2" stroke="#fecaca"/>
        <text x="30" y="83" fill="#991b1b" font-weight="800">① 大三阳（1·3·5+）</text>
        <g text-anchor="middle" font-weight="800">
          <text x="210" y="83" fill="#dc2626">＋</text><text x="268" y="83" fill="#94a3b8">－</text><text x="326" y="83" fill="#dc2626">＋</text><text x="384" y="83" fill="#94a3b8">－</text><text x="442" y="83" fill="#dc2626">＋</text>
        </g>
        <text x="486" y="83" fill="#7f1d1d" font-size="11.2">病毒高复制、传染性强；查 HBV-DNA+肝功评估抗病毒</text>

        <!-- Row 2: 小三阳 -->
        <rect x="20" y="100" width="820" height="36" rx="6" fill="#fff7ed" stroke="#fed7aa"/>
        <text x="30" y="123" fill="#9a3412" font-weight="800">② 小三阳（1·4·5+）</text>
        <g text-anchor="middle" font-weight="800">
          <text x="210" y="123" fill="#dc2626">＋</text><text x="268" y="123" fill="#94a3b8">－</text><text x="326" y="123" fill="#94a3b8">－</text><text x="384" y="123" fill="#d97706">＋</text><text x="442" y="123" fill="#dc2626">＋</text>
        </g>
        <text x="486" y="123" fill="#7c2d12" font-size="11.2">复制常较低，但需查 HBV-DNA 排前C区变异活跃肝炎！</text>

        <!-- Row 3: 疫苗保护 -->
        <rect x="20" y="140" width="820" height="36" rx="6" fill="#ecfdf5" stroke="#a7f3d0"/>
        <text x="30" y="163" fill="#065f46" font-weight="800">③ 疫苗免疫（仅2+）</text>
        <g text-anchor="middle" font-weight="800">
          <text x="210" y="163" fill="#94a3b8">－</text><text x="268" y="163" fill="#16a34a">＋</text><text x="326" y="163" fill="#94a3b8">－</text><text x="384" y="163" fill="#94a3b8">－</text><text x="442" y="163" fill="#94a3b8">－</text>
        </g>
        <text x="486" y="163" fill="#14532d" font-size="11.2">最理想状态！接种乙肝疫苗成功，具备有效保护性免疫力</text>

        <!-- Row 4: 既往感染自愈 -->
        <rect x="20" y="180" width="820" height="36" rx="6" fill="#f0fdf4" stroke="#bbf7d0"/>
        <text x="30" y="203" fill="#166534" font-weight="800">④ 既往感染康复</text>
        <g text-anchor="middle" font-weight="800">
          <text x="210" y="203" fill="#94a3b8">－</text><text x="268" y="203" fill="#16a34a">＋</text><text x="326" y="203" fill="#94a3b8">－</text><text x="384" y="203" fill="#16a34a">±</text><text x="442" y="203" fill="#16a34a">＋</text>
        </g>
        <text x="486" y="203" fill="#14532d" font-size="11.2">曾自然感染并已清除病毒产生抗体（化疗/激素需防再激活）</text>

        <!-- Row 5: 全阴性 -->
        <rect x="20" y="220" width="820" height="34" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
        <text x="30" y="241" fill="#1e40af" font-weight="800">⑤ 全部阴性</text>
        <g text-anchor="middle" font-weight="800" fill="#94a3b8">
          <text x="210" y="241">－</text><text x="268" y="241">－</text><text x="326" y="241">－</text><text x="384" y="241">－</text><text x="442" y="241">－</text>
        </g>
        <text x="486" y="241" fill="#1e3a8a" font-size="11.2">未感染且无保护力（易感人群），建议按 0-1-6 月补种疫苗</text>

        <!-- Row 6: 单项抗-HBc阳性 -->
        <rect x="20" y="258" width="820" height="32" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="30" y="278" fill="#475569" font-weight="800">⑥ 仅抗-HBc阳性</text>
        <g text-anchor="middle" font-weight="800">
          <text x="210" y="278" fill="#94a3b8">－</text><text x="268" y="278" fill="#94a3b8">－</text><text x="326" y="278" fill="#94a3b8">－</text><text x="384" y="278" fill="#94a3b8">－</text><text x="442" y="278" fill="#d97706">＋</text>
        </g>
        <text x="486" y="278" fill="#334155" font-size="11.2">既往感染抗体衰减、窗口期或隐匿性乙肝，建议加查高敏 DNA</text>
      </g>
    </svg>`
  },

  // 25. 西医肿瘤学：现代抗肿瘤六大治疗武器协同全景图
  'west-cancer-therapies': {
    title: '肿瘤学核心：现代多学科综合诊疗（MDT）六大抗肿瘤武器协同全景图',
    caption: '当代癌症治疗已迈入“病理分型 + 基因检测 + 免疫微环境”精准时代，按局部控制（手术/放疗）与全身治疗（化疗/靶向/免疫/ADC）有机整合显著延长生存。',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 上排 局部+传统 -->
        <g transform="translate(20, 20)">
          <rect x="0" y="0" width="262" height="112" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="16" y="26" fill="#1e3a8a" font-size="13.5" font-weight="800">① 外科手术（早中期根治基石）</text>
          <text x="16" y="48" fill="#334155" font-size="11.2">• 完整切除原发灶 + 区域淋巴结清扫</text>
          <text x="16" y="68" fill="#334155" font-size="11.2">• 微创腔镜/达芬奇机器人保功能</text>
          <text x="16" y="88" fill="#1d4ed8" font-size="11">• 常配合术前新辅助降期 + 术后辅助防复发</text>

          <rect x="279" y="0" width="262" height="112" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/>
          <text x="295" y="26" fill="#115e59" font-size="13.5" font-weight="800">② 精准放疗（隐形手术刀）</text>
          <text x="295" y="48" fill="#334155" font-size="11.2">• 高能射线破坏肿瘤 DNA 双链</text>
          <text x="295" y="68" fill="#334155" font-size="11.2">• 调强 IMRT / 立体定向 SBRT / 质子重离子</text>
          <text x="295" y="88" fill="#0f766e" font-size="11">• 鼻咽癌根治首选；骨/脑转移止痛控灶极效</text>

          <rect x="558" y="0" width="262" height="112" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <text x="574" y="26" fill="#92400e" font-size="13.5" font-weight="800">③ 细胞毒化疗（全身广谱清扫）</text>
          <text x="574" y="48" fill="#334155" font-size="11.2">• 铂类/紫杉类/氟尿嘧啶/蒽环类</text>
          <text x="574" y="68" fill="#334155" font-size="11.2">• 杀伤快速分裂细胞，清微转移灶</text>
          <text x="574" y="88" fill="#b45309" font-size="11">• 重点防粒细胞缺乏伴发热（FN）与止吐护肝</text>
        </g>

        <!-- 下排 精准新时代 -->
        <g transform="translate(20, 148)">
          <rect x="0" y="0" width="262" height="112" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="16" y="26" fill="#5b21b6" font-size="13.5" font-weight="800">④ 分子靶向治疗（精确制导）</text>
          <text x="16" y="48" fill="#334155" font-size="11.2">• 先做基因检测 NGS 锁驱动突变！</text>
          <text x="16" y="68" fill="#334155" font-size="11.2">• EGFR（奥希替尼）/ ALK / HER2 / PARP</text>
          <text x="16" y="88" fill="#6d28d9" font-size="11">• 副反应轻、有效率高，关注耐药后二次活检</text>

          <rect x="279" y="0" width="262" height="112" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
          <text x="295" y="26" fill="#14532d" font-size="13.5" font-weight="800">⑤ 免疫治疗（松开 T 细胞刹车）</text>
          <text x="295" y="48" fill="#334155" font-size="11.2">• PD-1 / PD-L1 / CTLA-4 抑制剂 &amp; CAR-T</text>
          <text x="295" y="68" fill="#334155" font-size="11.2">• MSI-H / 高 PD-L1 患者可获长拖尾生存</text>
          <text x="295" y="88" fill="#b91c1c" font-size="11" font-weight="700">• 严密预警免疫性心肌炎/肺炎（irAE）！</text>

          <rect x="558" y="0" width="262" height="112" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="574" y="26" fill="#991b1b" font-size="13.5" font-weight="800">⑥ ADC 抗体偶联药（魔法子弹）</text>
          <text x="574" y="48" fill="#334155" font-size="11.2">• 单抗精确导航 + 连接子 + 高效毒素载荷</text>
          <text x="574" y="68" fill="#334155" font-size="11.2">• 如德曲妥珠单抗（T-DXd）具旁观者效应</text>
          <text x="574" y="88" fill="#991b1b" font-size="11">• 重塑乳腺癌/胃癌/肺癌/尿路上皮癌格局</text>
        </g>
      </g>
    </svg>`
  },

  // 26. 西医疼痛/肿瘤：WHO 三阶梯规范镇痛图
  'west-pain-ladder': {
    title: 'WHO 疼痛与癌痛三阶梯规范止痛原则（按阶梯 · 按时给药 · 首选口服 · 个体化）',
    caption: '规范足量止痛显著改善患者睡眠、免疫与生活质量；在医生指导下用于控制重度癌痛的口服缓释阿片类药物成瘾率极低（<1%），但务必同步常规预防便秘！',
    svg: `<svg viewBox="0 0 860 250" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="250" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 阶梯1 -->
        <rect x="24" y="148" width="256" height="82" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
        <text x="40" y="172" fill="#14532d" font-size="13.5" font-weight="800">第一阶梯：轻度疼痛（NRS 1–3分）</text>
        <text x="40" y="194" fill="#166534" font-size="11.5">非阿片类：对乙酰氨基酚 / NSAIDs</text>
        <text x="40" y="214" fill="#334155" font-size="11">布洛芬 / 塞来昔布（注意天花板效应与护胃）</text>

        <!-- 阶梯2 -->
        <rect x="296" y="86" width="260" height="144" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <text x="312" y="112" fill="#92400e" font-size="13.5" font-weight="800">第二阶梯：中度疼痛（NRS 4–6分）</text>
        <text x="312" y="136" fill="#78350f" font-size="11.5">弱阿片类（曲马多 / 可待因）</text>
        <text x="312" y="156" fill="#78350f" font-size="11.5">或 <tspan font-weight="800" fill="#92400e">低剂量强阿片类</tspan>（临床日趋优选）</text>
        <text x="312" y="182" fill="#334155" font-size="11">± 非阿片类 + 辅助镇痛药</text>
        <text x="312" y="204" fill="#92400e" font-size="11">（神经痛加普瑞巴林/加巴喷丁/度洛西汀）</text>

        <!-- 阶梯3 -->
        <rect x="572" y="22" width="264" height="208" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
        <text x="588" y="48" fill="#991b1b" font-size="13.5" font-weight="800">第三阶梯：重度疼痛（NRS 7–10分）</text>
        <text x="588" y="74" fill="#7f1d1d" font-size="11.8" font-weight="700">强阿片类（无封顶效应，按痛滴定）</text>
        <text x="588" y="98" fill="#334155" font-size="11.2">• 吗啡缓释片 / 羟考酮缓释片 / 芬太尼贴</text>
        <text x="588" y="120" fill="#334155" font-size="11.2">• 爆发痛予日剂量 10–20% 速释解救</text>
        <text x="588" y="142" fill="#334155" font-size="11.2">• 难治痛加微创介入（PCA/神经毁损）</text>
        <rect x="584" y="158" width="240" height="56" rx="8" fill="#ffffff" stroke="#fca5a5"/>
        <text x="596" y="178" fill="#991b1b" font-size="11.2" font-weight="800">必做副作用管理：</text>
        <text x="596" y="196" fill="#334155" font-size="10.8">便秘不会耐受，用阿片当天即配通便药！</text>
        <text x="596" y="210" fill="#334155" font-size="10.8">呼吸抑制特效解毒药：纳洛酮</text>

        <!-- 左上总则 -->
        <rect x="24" y="22" width="256" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="40" y="48" fill="#1e3a8a" font-size="13" font-weight="800">五大黄金用药铁律</text>
        <text x="40" y="70" fill="#334155" font-size="11.2">1. 首选无创<tspan font-weight="800" fill="#1e3a8a">口服</tspan>给药</text>
        <text x="40" y="88" fill="#334155" font-size="11.2">2. <tspan font-weight="800" fill="#1e3a8a">按时</tspan>给药（非痛了才吃！）</text>
        <text x="40" y="106" fill="#334155" font-size="11.2">3. 按阶梯选药 + 4. 个体化剂量</text>
        <text x="40" y="124" fill="#334155" font-size="11.2">5. 注意具体细节与不良反应防控</text>
      </g>
    </svg>`
  },

  // 27. 中医眼科：五轮学说精准中文五脏对应图
  'tcm-five-wheels': {
    title: '中医眼科学总纲：“五轮学说”眼部解剖分区与五脏归属精准图解',
    caption: '源自《灵枢·大惑论》与宋《太平圣惠方》：将眼由外至内划分为肉、血、气、风、水五轮，分属脾、心、肺、肝、肾五脏，做到“视眼表之变，揣五脏之机”。',
    svg: `<svg viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="300" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 中央人眼解剖示意 -->
        <g transform="translate(280, 56)">
          <!-- 眼睑轮廓（肉轮） -->
          <path d="M 10 92 Q 150 -8 290 92 Q 150 192 10 92 Z" fill="#fffbeb" stroke="#b45309" stroke-width="5"/>
          <!-- 两眦血络（血轮） -->
          <circle cx="28" cy="92" r="14" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
          <circle cx="272" cy="92" r="12" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
          <!-- 白睛巩膜（气轮） -->
          <ellipse cx="150" cy="92" rx="108" ry="62" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
          <!-- 黑睛角膜虹膜（风轮） -->
          <circle cx="150" cy="92" r="48" fill="#dcfce7" stroke="#15803d" stroke-width="3.5"/>
          <!-- 瞳神（水轮） -->
          <circle cx="150" cy="92" r="22" fill="#1e3a8a"/>
          <circle cx="158" cy="84" r="5" fill="#ffffff" opacity="0.8"/>
        </g>

        <!-- 五轮精准标注卡片 -->
        <rect x="20" y="20" width="234" height="74" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="34" y="42" fill="#92400e" font-size="13.5" font-weight="800">① 肉轮 · 胞睑（上下眼皮）→ 属脾</text>
        <text x="34" y="62" fill="#44403c" font-size="11">脾主肌肉；眼皮浮肿、麦粒肿针眼、</text>
        <text x="34" y="78" fill="#44403c" font-size="11">上睑下垂多责脾虚湿困或脾胃积热</text>
        <line x1="254" y1="58" x2="368" y2="92" stroke="#d97706" stroke-width="1.6"/>

        <rect x="20" y="112" width="234" height="74" rx="10" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.6"/>
        <text x="34" y="134" fill="#991b1b" font-size="13.5" font-weight="800">② 血轮 · 两眦（内外眼角）→ 属心</text>
        <text x="34" y="154" fill="#44403c" font-size="11">心主血脉；眦部赤脉红肿、流泪溃烂、</text>
        <text x="34" y="170" fill="#44403c" font-size="11">眼底出血多从心火亢盛或心血瘀阻论治</text>
        <line x1="254" y1="148" x2="300" y2="148" stroke="#b91c1c" stroke-width="1.6"/>

        <rect x="20" y="204" width="234" height="76" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
        <text x="34" y="226" fill="#1e293b" font-size="13.5" font-weight="800">③ 气轮 · 白睛（球结膜/巩膜）→ 属肺</text>
        <text x="34" y="246" fill="#44403c" font-size="11">肺主气色白；白睛红赤（天行赤眼）、</text>
        <text x="34" y="262" fill="#44403c" font-size="11">干涩灼痛（干眼症）多责肺经风热阴虚</text>
        <line x1="254" y1="224" x2="360" y2="180" stroke="#475569" stroke-width="1.6"/>

        <rect x="606" y="34" width="234" height="94" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.6"/>
        <text x="620" y="58" fill="#14532d" font-size="13.5" font-weight="800">④ 风轮 · 黑睛（角膜）→ 属肝</text>
        <text x="620" y="78" fill="#44403c" font-size="11">肝开窍于目、主风；黑睛星翳（角膜炎）、</text>
        <text x="620" y="96" fill="#44403c" font-size="11">畏光流泪、绿风内障剧痛多责肝经风热</text>
        <text x="620" y="114" fill="#166534" font-size="11" font-weight="700">或肝胆实火上冲，治宜清肝明目平风</text>
        <line x1="606" y1="90" x2="472" y2="132" stroke="#15803d" stroke-width="1.8"/>

        <rect x="600" y="162" width="242" height="104" rx="10" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.6"/>
        <text x="612" y="186" fill="#1e3a8a" font-size="12.6" font-weight="800">⑤ 水轮 · 瞳神（瞳孔/眼底）→ 属肾</text>
        <text x="612" y="206" fill="#44403c" font-size="10.8">肾主水藏精生髓通脑；圆翳内障（白内障）、</text>
        <text x="612" y="224" fill="#44403c" font-size="10.8">视瞻昏渺（眼底退变）、青盲多责肝肾精亏</text>
        <text x="612" y="242" fill="#1e40af" font-size="10.8" font-weight="700">治宜滋补肝肾、益精明目（杞菊/驻景丸）</text>
        <line x1="600" y1="204" x2="452" y2="156" stroke="#1e3a8a" stroke-width="1.8"/>
      </g>
    </svg>`
  },

  // 28. 中医各家学说：两千年学术流派演进谱系图
  'tcm-schools-tree': {
    title: '中医各家学说全景：从《内经》《伤寒》到金元四大家、明清温补/温病及近现代流派谱系',
    caption: '各学派并非彼此否定，而是针对不同时代气候、地域人群与病谱侧重补齐拼图，共同构成博大精深的完整中医学术宇宙。',
    svg: `<svg viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="310" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif" text-anchor="middle">
        <!-- 源头 -->
        <rect x="180" y="14" width="500" height="44" rx="12" fill="#1b4332"/>
        <text x="430" y="34" fill="#fff" font-size="13.5" font-weight="800">秦汉奠基：《黄帝内经》·《神农本草经》·《伤寒杂病论》</text>
        <text x="430" y="50" fill="#bbf7d0" font-size="10.5">整体观 · 阴阳藏象 · 六经经方万世之祖</text>

        <path d="M 430 58 L 430 74 M 115 74 L 745 74 M 115 74 L 115 90 M 325 74 L 325 90 M 535 74 L 535 90 M 745 74 L 745 90" stroke="#78716c" stroke-width="1.6" fill="none"/>

        <!-- 金元四大家 -->
        <rect x="20" y="90" width="190" height="86" rx="10" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.6"/>
        <text x="115" y="112" fill="#991b1b" font-size="13" font-weight="800">寒凉派 · 刘完素</text>
        <text x="115" y="132" fill="#44403c" font-size="11">“六气皆从火化”</text>
        <text x="115" y="149" fill="#44403c" font-size="10.8">善用辛凉清热降火</text>
        <text x="115" y="166" fill="#b91c1c" font-size="10.5" font-weight="700">防风通圣散 · 温病先声</text>

        <rect x="230" y="90" width="190" height="86" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
        <text x="325" y="112" fill="#9a3412" font-size="13" font-weight="800">攻邪派 · 张从正</text>
        <text x="325" y="132" fill="#44403c" font-size="11">“病由邪生，邪去正安”</text>
        <text x="325" y="149" fill="#44403c" font-size="10.8">善用汗、吐、下三法</text>
        <text x="325" y="166" fill="#c2410c" font-size="10.5" font-weight="700">《儒门事亲》祛邪务尽</text>

        <rect x="440" y="90" width="190" height="86" rx="10" fill="#fefce8" stroke="#b45309" stroke-width="1.6"/>
        <text x="535" y="112" fill="#92400e" font-size="13" font-weight="800">补土派 · 李东垣</text>
        <text x="535" y="132" fill="#44403c" font-size="11">“内伤脾胃，百病由生”</text>
        <text x="535" y="149" fill="#44403c" font-size="10.8">创阴火论与甘温除热</text>
        <text x="535" y="166" fill="#b45309" font-size="10.5" font-weight="700">《脾胃论》补中益气汤</text>

        <rect x="650" y="90" width="190" height="86" rx="10" fill="#eff6ff" stroke="#1e40af" stroke-width="1.6"/>
        <text x="745" y="112" fill="#1e3a8a" font-size="13" font-weight="800">滋阴派 · 朱丹溪</text>
        <text x="745" y="132" fill="#44403c" font-size="11">“阳常有余，阴常不足”</text>
        <text x="745" y="149" fill="#44403c" font-size="10.8">相火论 · 气血痰火湿食六郁</text>
        <text x="745" y="166" fill="#1e40af" font-size="10.5" font-weight="700">大补阴丸 · 越鞠丸</text>

        <!-- 明清近代四大高峰 -->
        <rect x="20" y="200" width="190" height="92" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="1.6"/>
        <text x="115" y="222" fill="#14532d" font-size="13" font-weight="800">明清 · 温病学派</text>
        <text x="115" y="242" fill="#44403c" font-size="10.8">吴又可·叶天士·薛雪·吴鞠通</text>
        <text x="115" y="260" fill="#44403c" font-size="10.8">卫气营血 × 三焦辨证</text>
        <text x="115" y="278" fill="#15803d" font-size="10.5" font-weight="700">银翘散 · 清营汤 · 三仁汤</text>

        <rect x="230" y="200" width="190" height="92" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.6"/>
        <text x="325" y="222" fill="#92400e" font-size="13" font-weight="800">明代 · 温补学派</text>
        <text x="325" y="242" fill="#44403c" font-size="10.8">薛己 · 赵献可 · 张景岳</text>
        <text x="325" y="260" fill="#44403c" font-size="10.8">重命门水火、阴中求阳</text>
        <text x="325" y="278" fill="#b45309" font-size="10.5" font-weight="700">左归丸 · 右归丸 · 《景岳全书》</text>

        <rect x="440" y="200" width="190" height="92" rx="10" fill="#ffffff" stroke="#991b1b" stroke-width="1.6"/>
        <text x="535" y="222" fill="#991b1b" font-size="13" font-weight="800">清代 · 活血 &amp; 扶阳派</text>
        <text x="535" y="242" fill="#44403c" font-size="10.8">王清任《医林改错》五逐瘀</text>
        <text x="535" y="260" fill="#44403c" font-size="10.8">郑钦安火神派重姜附扶阳</text>
        <text x="535" y="278" fill="#991b1b" font-size="10.5" font-weight="700">补阳还五汤 · 潜阳封髓丹</text>

        <rect x="650" y="200" width="190" height="92" rx="10" fill="#ecfdf5" stroke="#1b4332" stroke-width="1.8"/>
        <text x="745" y="222" fill="#1b4332" font-size="13" font-weight="800">近现代 · 汇通与新经方</text>
        <text x="745" y="242" fill="#44403c" font-size="10.8">张锡纯汇通 · 彭子益圆运动</text>
        <text x="745" y="260" fill="#44403c" font-size="10.8">胡希恕八纲 · 刘渡舟 · 黄煌</text>
        <text x="745" y="278" fill="#14532d" font-size="10.5" font-weight="700">方证对应 × 现代循证融合</text>
      </g>
    </svg>`
  },

  // 29. 中药炮制学：七大核心炮制工艺改向矩阵图
  'tcm-processing-matrix': {
    title: '中药炮制学精髓：七大经典辅料炮炙对药性、归经与毒性的精准调控矩阵',
    caption: '古训“入盐走肾仍须软坚，用醋注肝且能住痛，酒制升提，姜制发散，蜜炙甘缓难分”，炮制是中药区别于生草药的灵魂工艺。',
    svg: `<svg viewBox="0 0 860 270" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="270" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 20)">
          <rect x="0" y="0" width="196" height="106" rx="10" fill="#fef2f2" stroke="#b91c1c"/>
          <text x="14" y="24" fill="#991b1b" font-size="13.5" font-weight="800">🍷 酒炙（引药上行活血）</text>
          <text x="14" y="46" fill="#44403c" font-size="11">• 缓寒性、助活血、升提头目</text>
          <text x="14" y="66" fill="#7f1d1d" font-size="11">代表：酒大黄（清上焦活血）、</text>
          <text x="14" y="84" fill="#7f1d1d" font-size="11">酒黄芩（清肺火）、酒当归</text>

          <rect x="208" y="0" width="196" height="106" rx="10" fill="#ecfdf5" stroke="#15803d"/>
          <text x="222" y="24" fill="#14532d" font-size="13.5" font-weight="800">🍶 醋炙（入肝止痛散瘀）</text>
          <text x="222" y="46" fill="#44403c" font-size="11">• 引药入肝经、增强止痛减毒</text>
          <text x="222" y="66" fill="#166534" font-size="11">代表：醋柴胡（专疏肝）、</text>
          <text x="222" y="84" fill="#166534" font-size="11">醋延胡索（止痛力倍增）、醋香附</text>

          <rect x="416" y="0" width="196" height="106" rx="10" fill="#eff6ff" stroke="#1e40af"/>
          <text x="430" y="24" fill="#1e3a8a" font-size="13.5" font-weight="800">🧂 盐炙（引药下行入肾）</text>
          <text x="430" y="46" fill="#44403c" font-size="11">• 补肾固精、滋阴降相火软坚</text>
          <text x="430" y="66" fill="#1e40af" font-size="11">代表：盐杜仲（断丝强腰）、</text>
          <text x="430" y="84" fill="#1e40af" font-size="11">盐知母/盐黄柏（降肾虚火）</text>

          <rect x="624" y="0" width="196" height="106" rx="10" fill="#fffbeb" stroke="#d97706"/>
          <text x="638" y="24" fill="#92400e" font-size="13.5" font-weight="800">🍯 蜜炙（润肺止咳补中）</text>
          <text x="638" y="46" fill="#44403c" font-size="11">• 甘缓益气、增强润肺平喘</text>
          <text x="638" y="66" fill="#78350f" font-size="11">代表：炙甘草（补中益气）、</text>
          <text x="638" y="84" fill="#78350f" font-size="11">炙黄芪、炙麻黄、炙百部/款冬</text>

          <!-- 下排 -->
          <rect x="0" y="122" width="262" height="108" rx="10" fill="#ffffff" stroke="#ea580c"/>
          <text x="14" y="146" fill="#9a3412" font-size="13.5" font-weight="800">🫚 姜炙（温中止呕 · 减毒制寒）</text>
          <text x="14" y="168" fill="#44403c" font-size="11.2">• 抑制大寒败胃、解半夏厚朴咽喉刺激毒</text>
          <text x="14" y="188" fill="#7c2d12" font-size="11.2">代表：姜半夏（降逆止呕王牌）、</text>
          <text x="14" y="206" fill="#7c2d12" font-size="11.2">姜厚朴、姜竹茹、姜黄连</text>

          <rect x="279" y="122" width="262" height="108" rx="10" fill="#ffffff" stroke="#b45309"/>
          <text x="293" y="146" fill="#92400e" font-size="13.5" font-weight="800">🌾 麸炒 / 土炒（健脾止泻 · 缓燥）</text>
          <text x="293" y="168" fill="#44403c" font-size="11.2">• 缓和辛燥破气之力，增强健脾止泻固肠</text>
          <text x="293" y="188" fill="#78350f" font-size="11.2">代表：麸炒白术/苍术/枳壳、</text>
          <text x="293" y="206" fill="#78350f" font-size="11.2">土炒山药/白术（专治脾虚久泻）</text>

          <rect x="558" y="122" width="262" height="108" rx="10" fill="#ffffff" stroke="#334155"/>
          <text x="572" y="146" fill="#0f172a" font-size="13.5" font-weight="800">🔥 炒炭 / 蒸制（止血存性 · 变凉为温）</text>
          <text x="572" y="168" fill="#44403c" font-size="11.2">• 炒炭“红见黑则止”：大黄炭/艾叶炭/荆芥炭</text>
          <text x="572" y="188" fill="#334155" font-size="11.2">• 蒸制：生地(寒凉血)→熟地(微温滋补)；</text>
          <text x="572" y="206" fill="#b91c1c" font-size="11.2" font-weight="700">制何首乌/黑顺片附子大幅降毒！</text>
        </g>
      </g>
    </svg>`
  },

  // 30. 针灸核心：十二经五输穴五行配属 & 虚补其母·实泻其子完整查表图
  'tcm-wushu-muzi': {
    title: '针灸大成与《人纪》核心：十二经五输穴五行配属 & “虚补其母 · 实泻其子”全览查表图',
    caption: '牢记铁律：“阴井木，阳井金”（六阴经井荥输经合配木火土金水；六阳经井荥输经合配金水木火土）。本经虚证补其母穴，本经实证泻其子穴，乃是针灸临床立竿见影之大法！',
    svg: `<svg viewBox="0 0 860 365" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="365" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 顶部规律横幅 -->
        <rect x="18" y="14" width="404" height="36" rx="8" fill="#1b4332"/>
        <text x="220" y="37" text-anchor="middle" fill="#fff" font-size="12.8" font-weight="800">六阴经（脏）：井木 → 荥火 → 输土 → 经金 → 合水</text>
        <rect x="438" y="14" width="404" height="36" rx="8" fill="#991b1b"/>
        <text x="640" y="37" text-anchor="middle" fill="#fff" font-size="12.8" font-weight="800">六阳经（腑）：井金 → 荥水 → 输木 → 经火 → 合土</text>

        <!-- 左表：六阴经母子穴 -->
        <g transform="translate(18, 60)" font-size="11.2">
          <rect x="0" y="0" width="404" height="28" rx="6" fill="#d8f3dc"/>
          <text x="54" y="18" text-anchor="middle" fill="#14532d" font-weight="800">阴经（本行）</text>
          <text x="164" y="18" text-anchor="middle" fill="#14532d" font-weight="800">井 · 荥 · 输 · 经 · 合</text>
          <text x="292" y="18" text-anchor="middle" fill="#047857" font-weight="800">补母穴（虚）</text>
          <text x="366" y="18" text-anchor="middle" fill="#b91c1c" font-weight="800">泻子穴（实）</text>

          <rect x="0" y="32" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="55" fill="#1e293b" font-weight="800">肺经（金）</text>
          <text x="90" y="55" fill="#44403c">少商 鱼际 太渊 经渠 尺泽</text>
          <text x="292" y="55" text-anchor="middle" fill="#047857" font-weight="800">太渊（土）</text>
          <text x="366" y="55" text-anchor="middle" fill="#b91c1c" font-weight="800">尺泽（水）</text>

          <rect x="0" y="74" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="97" fill="#92400e" font-weight="800">脾经（土）</text>
          <text x="90" y="97" fill="#44403c">隐白 大都 太白 商丘 阴陵泉</text>
          <text x="292" y="97" text-anchor="middle" fill="#047857" font-weight="800">大都（火）</text>
          <text x="366" y="97" text-anchor="middle" fill="#b91c1c" font-weight="800">商丘（金）</text>

          <rect x="0" y="116" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="139" fill="#991b1b" font-weight="800">心经（火）</text>
          <text x="90" y="139" fill="#44403c">少冲 少府 神门 灵道 少海</text>
          <text x="292" y="139" text-anchor="middle" fill="#047857" font-weight="800">少冲（木）</text>
          <text x="366" y="139" text-anchor="middle" fill="#b91c1c" font-weight="800">神门（土）</text>

          <rect x="0" y="158" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="181" fill="#1e3a8a" font-weight="800">肾经（水）</text>
          <text x="90" y="181" fill="#44403c">涌泉 然谷 太溪 复溜 阴谷</text>
          <text x="292" y="181" text-anchor="middle" fill="#047857" font-weight="800">复溜（金）</text>
          <text x="366" y="181" text-anchor="middle" fill="#b91c1c" font-weight="800">涌泉（木）</text>

          <rect x="0" y="200" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="223" fill="#b45309" font-weight="800">心包（相火）</text>
          <text x="90" y="223" fill="#44403c">中冲 劳宫 大陵 间使 曲泽</text>
          <text x="292" y="223" text-anchor="middle" fill="#047857" font-weight="800">中冲（木）</text>
          <text x="366" y="223" text-anchor="middle" fill="#b91c1c" font-weight="800">大陵（土）</text>

          <rect x="0" y="242" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="265" fill="#14532d" font-weight="800">肝经（木）</text>
          <text x="90" y="265" fill="#44403c">大敦 行间 太冲 中封 曲泉</text>
          <text x="292" y="265" text-anchor="middle" fill="#047857" font-weight="800">曲泉（水）</text>
          <text x="366" y="265" text-anchor="middle" fill="#b91c1c" font-weight="800">行间（火）</text>
        </g>

        <!-- 右表：六阳经母子穴 -->
        <g transform="translate(438, 60)" font-size="11.2">
          <rect x="0" y="0" width="404" height="28" rx="6" fill="#fee2e2"/>
          <text x="54" y="18" text-anchor="middle" fill="#991b1b" font-weight="800">阳经（本行）</text>
          <text x="164" y="18" text-anchor="middle" fill="#991b1b" font-weight="800">井 · 荥 · 输 · 经 · 合</text>
          <text x="292" y="18" text-anchor="middle" fill="#047857" font-weight="800">补母穴（虚）</text>
          <text x="366" y="18" text-anchor="middle" fill="#b91c1c" font-weight="800">泻子穴（实）</text>

          <rect x="0" y="32" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="55" fill="#1e293b" font-weight="800">大肠（金）</text>
          <text x="86" y="55" fill="#44403c">商阳 二间 三间 阳溪 曲池</text>
          <text x="292" y="55" text-anchor="middle" fill="#047857" font-weight="800">曲池（土）</text>
          <text x="366" y="55" text-anchor="middle" fill="#b91c1c" font-weight="800">二间（水）</text>

          <rect x="0" y="74" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="97" fill="#92400e" font-weight="800">胃经（土）</text>
          <text x="86" y="97" fill="#44403c">厉兑 内庭 陷谷 解溪 足三里</text>
          <text x="292" y="97" text-anchor="middle" fill="#047857" font-weight="800">解溪（火）</text>
          <text x="366" y="97" text-anchor="middle" fill="#b91c1c" font-weight="800">厉兑（金）</text>

          <rect x="0" y="116" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="139" fill="#991b1b" font-weight="800">小肠（火）</text>
          <text x="86" y="139" fill="#44403c">少泽 前谷 后溪 阳谷 小海</text>
          <text x="292" y="139" text-anchor="middle" fill="#047857" font-weight="800">后溪（木）</text>
          <text x="366" y="139" text-anchor="middle" fill="#b91c1c" font-weight="800">小海（土）</text>

          <rect x="0" y="158" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="181" fill="#1e3a8a" font-weight="800">膀胱（水）</text>
          <text x="86" y="181" fill="#44403c">至阴 通谷 束骨 昆仑 委中</text>
          <text x="292" y="181" text-anchor="middle" fill="#047857" font-weight="800">至阴（金）</text>
          <text x="366" y="181" text-anchor="middle" fill="#b91c1c" font-weight="800">束骨（木）</text>

          <rect x="0" y="200" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="223" fill="#b45309" font-weight="800">三焦（相火）</text>
          <text x="86" y="223" fill="#44403c">关冲 液门 中渚 支沟 天井</text>
          <text x="292" y="223" text-anchor="middle" fill="#047857" font-weight="800">中渚（木）</text>
          <text x="366" y="223" text-anchor="middle" fill="#b91c1c" font-weight="800">天井（土）</text>

          <rect x="0" y="242" width="404" height="38" rx="5" fill="#ffffff" stroke="#d6cfc2"/>
          <text x="10" y="265" fill="#14532d" font-weight="800">胆经（木）</text>
          <text x="86" y="265" fill="#44403c">窍阴 侠溪 临泣 阳辅 阳陵泉</text>
          <text x="292" y="265" text-anchor="middle" fill="#047857" font-weight="800">侠溪（水）</text>
          <text x="366" y="265" text-anchor="middle" fill="#b91c1c" font-weight="800">阳辅（火）</text>
        </g>

        <text x="430" y="355" text-anchor="middle" fill="#78350f" font-size="11.2" font-weight="700">口诀：新病实证多泻子穴（如急性落枕/肩痛泻小肠经小海或肺经尺泽）；久病虚证多补母穴（如慢性虚劳补肾经复溜、肺经太渊）。</text>
      </g>
    </svg>`
  },

  // 31. 倪海厦《人纪》核心：六大健康金标准与心肾水火气化循环图
  'tcm-renji-six-health': {
    title: '倪海厦《人纪》总纲：“六大健康自查金标准” & 心移热于小肠·水火既济气化模型',
    caption: '《人纪》强调不靠晦涩名词，而以人最直观的眠、食、二便、寒热、津液六项日常体感验证体内阴阳平衡与治病进退，药对证则六项指标必然同步向好！',
    svg: `<svg viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="310" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左侧六大健康标准 -->
        <rect x="20" y="18" width="460" height="274" rx="12" fill="#ffffff" stroke="#d6cfc2" stroke-width="1.5"/>
        <text x="38" y="44" fill="#1b4332" font-size="14.5" font-weight="800">一、倪师“六大健康标准”（动态疗效试金石）</text>

        <g transform="translate(34, 58)" font-size="11.5">
          <rect x="0" y="0" width="208" height="66" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
          <text x="12" y="22" fill="#065f46" font-weight="800">① 一觉睡到天亮</text>
          <text x="12" y="40" fill="#44403c" font-size="10.8">子丑寅时无固定早醒</text>
          <text x="12" y="56" fill="#047857" font-size="10.5">→ 心肾相交、肝血充足</text>

          <rect x="222" y="0" width="208" height="66" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="234" y="22" fill="#92400e" font-weight="800">② 胃口正常知饥饿</text>
          <text x="234" y="40" fill="#44403c" font-size="10.8">按时思食，食后无痞胀</text>
          <text x="234" y="56" fill="#b45309" font-size="10.5">→ 胃气充沛、有胃气则生</text>

          <rect x="0" y="76" width="208" height="66" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
          <text x="12" y="98" fill="#92400e" font-weight="800">③ 晨起大便畅通成型</text>
          <text x="12" y="116" fill="#44403c" font-size="10.8">每日卯时排便不溏不结</text>
          <text x="12" y="132" fill="#78350f" font-size="10.5">→ 肺与大肠表里气化顺畅</text>

          <rect x="222" y="76" width="208" height="66" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="234" y="98" fill="#1e3a8a" font-weight="800">④ 小便每日 5–7 次淡黄</text>
          <text x="234" y="116" fill="#44403c" font-size="10.8">无频数灼痛、无起夜多尿</text>
          <text x="234" y="132" fill="#1d4ed8" font-size="10.5">→ 小肠蒸化与肾气固摄正常</text>

          <rect x="0" y="152" width="208" height="66" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="12" y="174" fill="#991b1b" font-weight="800">⑤ 手脚常年温热头面清凉</text>
          <text x="12" y="192" fill="#44403c" font-size="10.8">微汗不出盗汗，冬不冰冷</text>
          <text x="12" y="208" fill="#b91c1c" font-size="10.5">→ 心阳下达四末、水火既济</text>

          <rect x="222" y="152" width="208" height="66" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
          <text x="234" y="174" fill="#5b21b6" font-weight="800">⑥ 阳气勃发 / 经期准时无痛</text>
          <text x="234" y="192" fill="#44403c" font-size="10.8">男晨阳举；女经色正无块痛</text>
          <text x="234" y="208" fill="#6d28d9" font-size="10.5">→ 肾精充盈、冲任气血通达</text>
        </g>

        <!-- 右侧水火气化循环图 -->
        <rect x="498" y="18" width="342" height="274" rx="12" fill="#ffffff" stroke="#1b4332" stroke-width="1.6"/>
        <text x="669" y="44" text-anchor="middle" fill="#1b4332" font-size="14" font-weight="800">二、心肾交济与小肠蒸化循环</text>

        <rect x="594" y="60" width="150" height="44" rx="10" fill="#fef2f2" stroke="#b91c1c" stroke-width="2"/>
        <text x="669" y="80" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="800">心（上焦君火）</text>
        <text x="669" y="96" text-anchor="middle" fill="#7f1d1d" font-size="10.5">肺金清肃导心火下行</text>

        <line x1="669" y1="104" x2="669" y2="136" stroke="#b91c1c" stroke-width="2.4"/>
        <text x="748" y="124" fill="#b91c1c" font-size="10.8" font-weight="700">心移热于小肠 ↓</text>

        <rect x="564" y="138" width="210" height="50" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
        <text x="669" y="160" text-anchor="middle" fill="#9a3412" font-size="13" font-weight="800">小肠（下焦相火之炉）</text>
        <text x="669" y="178" text-anchor="middle" fill="#7c2d12" font-size="10.5">腐熟食物 · 温煦膀胱 · 蒸大肠水</text>

        <line x1="669" y1="188" x2="669" y2="220" stroke="#1e40af" stroke-width="2.4"/>
        <text x="744" y="208" fill="#1e40af" font-size="10.8" font-weight="700">温蒸肾水上升 ↑</text>

        <rect x="554" y="222" width="230" height="54" rx="10" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2"/>
        <text x="669" y="244" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">肾与膀胱（下焦寒水气化）</text>
        <text x="669" y="262" text-anchor="middle" fill="#1e40af" font-size="10.5">精气沿督脉上济心脑 → 头凉脚暖！</text>
      </g>
    </svg>`
  },

  // 32. 《伤寒论》群方之冠：桂枝汤加减演变谱系树
  'tcm-guizhi-family': {
    title: '《伤寒论》群方之冠：桂枝汤（桂·芍·姜·枣·草）一味加减化生十余千古经方树状图',
    caption: '仲景 113 方中逾 20 首脱胎于桂枝汤！看懂加葛根、加厚朴杏子、倍芍药、去芍药、加附子、加龙骨牡蛎的细微法度，就打通了经方组方活法。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="320" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 核心母方 -->
        <rect x="275" y="16" width="310" height="52" rx="12" fill="#991b1b"/>
        <text x="430" y="38" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">母方：桂枝汤（调和营卫·滋阴和阳）</text>
        <text x="430" y="57" text-anchor="middle" fill="#fecaca" font-size="11.2">桂枝 3两 · 芍药 3两 · 生姜 3两 · 炙甘草 2两 · 大枣 12枚</text>

        <!-- 四大分支 -->
        <g transform="translate(20, 92)" font-size="11">
          <!-- 分支1：加味解表宣肺 -->
          <rect x="0" y="0" width="196" height="208" rx="10" fill="#ffffff" stroke="#ea580c" stroke-width="1.6"/>
          <rect x="0" y="0" width="196" height="32" rx="10" fill="#fff7ed"/>
          <text x="98" y="21" text-anchor="middle" fill="#9a3412" font-size="12.5" font-weight="800">一、加味兼治表证</text>
          <text x="12" y="54" fill="#c2410c" font-weight="800">+ 葛根 → 桂枝加葛根汤</text>
          <text x="12" y="70" fill="#44403c">项背强几几、有汗恶风（颈椎）</text>
          <text x="12" y="98" fill="#c2410c" font-weight="800">+ 厚朴杏仁 → 桂枝加厚朴杏子汤</text>
          <text x="12" y="114" fill="#44403c">喘家外感风寒有汗而喘</text>
          <text x="12" y="142" fill="#c2410c" font-weight="800">+ 附子 → 桂枝加附子汤</text>
          <text x="12" y="158" fill="#44403c">发汗过多漏汗不止、恶风拘急</text>
          <text x="12" y="184" fill="#c2410c" font-weight="800">+ 人参等 → 新加汤</text>
          <text x="12" y="198" fill="#44403c">汗后气血津亏身痛脉沉迟</text>

          <!-- 分支2：倍芍药治腹痛虚劳 -->
          <rect x="208" y="0" width="196" height="208" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.6"/>
          <rect x="208" y="0" width="196" height="32" rx="10" fill="#fffbeb"/>
          <text x="306" y="21" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">二、倍芍药入太阴治腹</text>
          <text x="220" y="54" fill="#b45309" font-weight="800">倍芍药 → 桂枝加芍药汤</text>
          <text x="220" y="70" fill="#44403c">太阴脾虚肝乘、腹满时痛</text>
          <text x="220" y="98" fill="#b45309" font-weight="800">倍芍+饴糖 → 小建中汤</text>
          <text x="220" y="114" fill="#44403c">虚劳里急腹痛、心悸烦（+黄芪</text>
          <text x="220" y="129" fill="#44403c">成黄芪建中汤治胃溃疡虚痛）</text>
          <text x="220" y="156" fill="#b45309" font-weight="800">倍芍+大黄 → 桂枝加大黄汤</text>
          <text x="220" y="172" fill="#44403c">太阴误下兼实满大实痛</text>
          <text x="220" y="196" fill="#78350f" font-weight="700">一味剂量翻倍，解表变建中！</text>

          <!-- 分支3：去芍药通胸阳 -->
          <rect x="416" y="0" width="196" height="208" rx="10" fill="#ffffff" stroke="#1b4332" stroke-width="1.6"/>
          <rect x="416" y="0" width="196" height="32" rx="10" fill="#ecfdf5"/>
          <text x="514" y="21" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="800">三、去芍药专辛温通阳</text>
          <text x="428" y="54" fill="#15803d" font-weight="800">去芍药 → 桂枝去芍药汤</text>
          <text x="428" y="70" fill="#44403c">下后胸阳受损、脉促胸满</text>
          <text x="428" y="98" fill="#15803d" font-weight="800">去芍+附子 → 去芍加附子汤</text>
          <text x="428" y="114" fill="#44403c">阳虚更甚、微恶寒胸满</text>
          <text x="428" y="142" fill="#15803d" font-weight="800">去姜草+黄芪 → 黄芪桂枝五物</text>
          <text x="428" y="158" fill="#44403c">血痹肌肤麻木不仁（周神经病）</text>
          <text x="428" y="186" fill="#15803d" font-weight="800">加倍桂枝 → 桂枝加桂汤</text>
          <text x="428" y="200" fill="#44403c">温通心阳平冲降逆治奔豚气</text>

          <!-- 分支4：潜阳养血通脉 -->
          <rect x="624" y="0" width="196" height="208" rx="10" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.6"/>
          <rect x="624" y="0" width="196" height="32" rx="10" fill="#eff6ff"/>
          <text x="722" y="21" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">四、潜阳安神与通脉</text>
          <text x="636" y="54" fill="#1d4ed8" font-weight="800">+ 龙骨牡蛎 → 桂枝加龙牡汤</text>
          <text x="636" y="70" fill="#44403c">阴阳两虚失精梦交、心悸失眠</text>
          <text x="636" y="98" fill="#1d4ed8" font-weight="800">去姜+当归细辛通草 → 当归四逆</text>
          <text x="636" y="114" fill="#44403c">血虚寒厥、手足冰冷雷诺/冻疮</text>
          <text x="636" y="142" fill="#1d4ed8" font-weight="800">合麻黄汤 → 桂麻各半/二越一</text>
          <text x="636" y="158" fill="#44403c">微发其汗治面热身痒荨麻疹</text>
          <text x="636" y="186" fill="#1d4ed8" font-weight="800">合小柴胡 → 柴胡桂枝汤</text>
          <text x="636" y="200" fill="#44403c">太少合病、肢节烦疼微呕</text>
        </g>
      </g>
    </svg>`
  },

  // 33. 《伤寒论》& 倪海厦核心：外感六个经典经方精准鉴别决策树
  'tcm-cold-six-formulas': {
    title: '经方临证速判：《伤寒论》外感六大核心经方精准鉴别决策树（倪海厦/经方派实战）',
    caption: '遇外感风寒发热，只需依序问清“有无汗出 → 有无项强 → 有无里热烦渴 → 有无清稀白痰饮 → 有无往来寒热口苦”，6 秒锁定精准经方！',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 18)">
          <rect x="0" y="0" width="262" height="114" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.6"/>
          <text x="14" y="24" fill="#14532d" font-size="13.5" font-weight="800">① 桂枝汤（太阳中风 · 有汗）</text>
          <text x="14" y="46" fill="#334155" font-size="11.2">• 特征：怕风、微微自汗、头痛微热</text>
          <text x="14" y="66" fill="#334155" font-size="11.2">• 肌肉不紧绷，脉浮缓，口不渴</text>
          <text x="14" y="92" fill="#047857" font-size="11.2" font-weight="700">要诀：服后啜热稀粥取微汗即愈</text>

          <rect x="279" y="0" width="262" height="114" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
          <text x="293" y="24" fill="#9a3412" font-size="13.5" font-weight="800">② 麻黄汤（太阳伤寒 · 无汗身痛）</text>
          <text x="293" y="46" fill="#334155" font-size="11.2">• 特征：极度怕冷、<tspan font-weight="800" fill="#9a3412">完全无汗</tspan>、高热</text>
          <text x="293" y="66" fill="#334155" font-size="11.2">• 全身骨节酸痛、气喘、脉浮紧有力</text>
          <text x="293" y="92" fill="#c2410c" font-size="11.2" font-weight="700">禁忌：心脏弱/高血压/体虚自汗忌用</text>

          <rect x="558" y="0" width="262" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="572" y="24" fill="#1e3a8a" font-size="13.5" font-weight="800">③ 葛根汤（无汗 + 后项背强紧）</text>
          <text x="572" y="46" fill="#334155" font-size="11.2">• 特征：怕冷无汗 + <tspan font-weight="800" fill="#1e3a8a">后颈肩背僵硬</tspan></text>
          <text x="572" y="66" fill="#334155" font-size="11.2">• 常伴轻度下利（太阳阳明合病）</text>
          <text x="572" y="92" fill="#1d4ed8" font-size="11.2" font-weight="700">拓展：落枕、感冒初起项紧最常用！</text>

          <!-- 下排 -->
          <rect x="0" y="130" width="262" height="114" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="14" y="154" fill="#991b1b" font-size="13.5" font-weight="800">④ 大青龙汤（外寒无汗 + 里大热）</text>
          <text x="14" y="176" fill="#334155" font-size="11.2">• 特征：表寒无汗身痛 + <tspan font-weight="800" fill="#991b1b">内心极烦躁</tspan></text>
          <text x="14" y="196" fill="#334155" font-size="11.2">• 口渴欲饮冷水、咳嗽黄稠痰（麻杏石甘底）</text>
          <text x="14" y="222" fill="#b91c1c" font-size="11.2" font-weight="700">定位：壮实之人重流感表寒包火峻剂</text>

          <rect x="279" y="130" width="262" height="114" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/>
          <text x="293" y="154" fill="#115e59" font-size="13.5" font-weight="800">⑤ 小青龙汤（外寒无汗 + 内寒饮）</text>
          <text x="293" y="176" fill="#334155" font-size="11.2">• 特征：怕冷无汗、<tspan font-weight="800" fill="#115e59">口不渴、痰白清稀</tspan></text>
          <text x="293" y="196" fill="#334155" font-size="11.2">• 狂打喷嚏流清涕、咳喘不能平卧</text>
          <text x="293" y="222" fill="#0f766e" font-size="11.2" font-weight="700">定位：过敏性鼻炎与寒哮咳喘王牌方</text>

          <rect x="558" y="130" width="262" height="114" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <text x="572" y="154" fill="#92400e" font-size="13.5" font-weight="800">⑥ 小柴胡汤（少阳半表半里证）</text>
          <text x="572" y="176" fill="#334155" font-size="11.2">• 特征：<tspan font-weight="800" fill="#92400e">忽冷忽热</tspan>、口苦咽干、目眩</text>
          <text x="572" y="196" fill="#334155" font-size="11.2">• 胸胁苦满、没胃口、心烦想呕、淋巴大</text>
          <text x="572" y="222" fill="#b45309" font-size="11.2" font-weight="700">要诀：感冒拖延数日不愈转少阳首选</text>
        </g>
      </g>
    </svg>`
  },

  // 34. 奇经八脉与八脉交会穴四对精准中文配伍矩阵图
  'tcm-eight-meridians-map': {
    title: '针灸深度核心：奇经八脉生理总纲 & 八脉交会穴“四对黄金配穴”主治区域图',
    caption: '正经如沟渠，奇经如湖泽。四肢八个通于奇经八脉的交会要穴上下成对配合，即可远程统治心胸胃、颈项腰背、咽喉肺膈及头侧耳目四大战略区！',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 18)">
          <rect x="0" y="0" width="196" height="242" rx="10" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.6"/>
          <text x="98" y="26" text-anchor="middle" fill="#991b1b" font-size="13.5" font-weight="800">第一对：公孙 ⇄ 内关</text>
          <rect x="14" y="40" width="168" height="44" rx="7" fill="#ffffff"/>
          <text x="98" y="59" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="700">公孙（脾）→ 通冲脉</text>
          <text x="98" y="76" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="700">内关（心包）→ 通阴维脉</text>
          <text x="14" y="108" fill="#7f1d1d" font-size="12" font-weight="800">合治战略区：心 · 胸 · 胃</text>
          <text x="14" y="130" fill="#44403c" font-size="11">• 心悸、胸闷、冠心病心绞痛</text>
          <text x="14" y="150" fill="#44403c" font-size="11">• 胃痛、反酸、呕吐晕车呃逆</text>
          <text x="14" y="170" fill="#44403c" font-size="11">• 焦虑失眠、妇科冲任痛经</text>
          <text x="14" y="214" fill="#991b1b" font-size="10.8" font-weight="700">歌诀：公孙冲脉胃心胸，</text>
          <text x="14" y="230" fill="#991b1b" font-size="10.8" font-weight="700">内关阴维下总同。</text>

          <rect x="208" y="0" width="196" height="242" rx="10" fill="#eff6ff" stroke="#1e40af" stroke-width="1.6"/>
          <text x="306" y="26" text-anchor="middle" fill="#1e3a8a" font-size="13.5" font-weight="800">第二对：后溪 ⇄ 申脉</text>
          <rect x="222" y="40" width="168" height="44" rx="7" fill="#ffffff"/>
          <text x="306" y="59" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">后溪（小肠）→ 通督脉</text>
          <text x="306" y="76" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">申脉（膀胱）→ 通阳跷脉</text>
          <text x="222" y="108" fill="#1e3a8a" font-size="12" font-weight="800">合治：目内眦·颈项·耳·肩背腰</text>
          <text x="222" y="130" fill="#44403c" font-size="11">• 急性落枕、颈椎病项强</text>
          <text x="222" y="150" fill="#44403c" font-size="11">• 急性腰扭伤、脊柱强痛</text>
          <text x="222" y="170" fill="#44403c" font-size="11">• 癫痫昼发、失眠目不能合</text>
          <text x="222" y="214" fill="#1e40af" font-size="10.8" font-weight="700">歌诀：后溪督脉内眦颈，</text>
          <text x="222" y="230" fill="#1e40af" font-size="10.8" font-weight="700">申脉阳跷络亦通。</text>

          <rect x="416" y="0" width="196" height="242" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.6"/>
          <text x="514" y="26" text-anchor="middle" fill="#14532d" font-size="13.5" font-weight="800">第三对：临泣 ⇄ 外关</text>
          <rect x="430" y="40" width="168" height="44" rx="7" fill="#ffffff"/>
          <text x="514" y="59" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">足临泣（胆）→ 通带脉</text>
          <text x="514" y="76" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">外关（三焦）→ 通阳维脉</text>
          <text x="430" y="108" fill="#14532d" font-size="12" font-weight="800">合治：目锐眦·耳后·颊·颈肩胁</text>
          <text x="430" y="130" fill="#44403c" font-size="11">• 少阳偏头痛、耳鸣耳聋</text>
          <text x="430" y="150" fill="#44403c" font-size="11">• 肋间神经痛、带状疱疹胁痛</text>
          <text x="430" y="170" fill="#44403c" font-size="11">• 往来寒热、腰胯带脉胀重</text>
          <text x="430" y="214" fill="#15803d" font-size="10.8" font-weight="700">歌诀：临泣胆经连带脉，</text>
          <text x="430" y="230" fill="#15803d" font-size="10.8" font-weight="700">阳维锐眦外关逢。</text>

          <rect x="624" y="0" width="196" height="242" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>
          <text x="722" y="26" text-anchor="middle" fill="#92400e" font-size="13.5" font-weight="800">第四对：列缺 ⇄ 照海</text>
          <rect x="638" y="40" width="168" height="44" rx="7" fill="#ffffff"/>
          <text x="722" y="59" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">列缺（肺）→ 通任脉</text>
          <text x="722" y="76" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">照海（肾）→ 通阴跷脉</text>
          <text x="638" y="108" fill="#92400e" font-size="12" font-weight="800">合治：肺系 · 咽喉 · 胸膈</text>
          <text x="638" y="130" fill="#44403c" font-size="11">• 慢性咽炎、咽喉肿痛梅核气</text>
          <text x="638" y="150" fill="#44403c" font-size="11">• 久咳哮喘（金水相生）</text>
          <text x="638" y="170" fill="#44403c" font-size="11">• 阴虚失眠、嗜睡、产后尿闭</text>
          <text x="638" y="214" fill="#92400e" font-size="10.8" font-weight="700">歌诀：列缺任脉行肺系，</text>
          <text x="638" y="230" fill="#92400e" font-size="10.8" font-weight="700">阴跷照海膈喉咙。</text>
        </g>
      </g>
    </svg>`
  },

  // 35. 《黄帝内经》全生命周期曲线：女子七七 / 男子八八肾气盛衰图
  'tcm-neijing-baji': {
    title: '《素问·上古天真论》生命节律图谱：女子“七七” × 男子“八八”肾气天癸盛衰全周期',
    caption: '《内经》揭示人体以肾精肾气为生命主轴：女子以 7 年为一周期（四七 28 岁达鼎盛，七七 49 岁任脉虚天癸竭），男子以 8 年为一周期（四八 32 岁鼎盛，八八 64 岁天癸竭）。',
    svg: `<svg viewBox="0 0 860 332" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="332" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 浅色网格与坐标轴 -->
        <line x1="68" y1="88" x2="836" y2="88" stroke="#ece6da" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="68" y1="166" x2="836" y2="166" stroke="#ece6da" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="68" y1="248" x2="836" y2="248" stroke="#78716c" stroke-width="1.8"/>
        <line x1="68" y1="54" x2="68" y2="248" stroke="#78716c" stroke-width="1.8"/>
        <text x="60" y="92" text-anchor="end" fill="#57534e" font-size="11" font-weight="700">鼎盛</text>
        <text x="60" y="170" text-anchor="end" fill="#57534e" font-size="10.5">充盈</text>
        <text x="60" y="246" text-anchor="end" fill="#57534e" font-size="10.5">初萌/渐衰</text>

        <!-- 横轴年龄参考 -->
        <g font-size="10.5" fill="#78716c" text-anchor="middle">
          <text x="166" y="264">14岁</text>
          <text x="218" y="264">16岁</text>
          <text x="348" y="264">28岁</text>
          <text x="416" y="264">32岁</text>
          <text x="472" y="264">35岁</text>
          <text x="562" y="264">40岁</text>
          <text x="608" y="264">49岁</text>
          <text x="736" y="264">64岁</text>
        </g>

        <!-- 女子七七曲线（朱红，严格经过四节点） -->
        <path d="M 92 224 C 122 206, 144 192, 166 178 C 228 136, 286 86, 348 86 C 402 86, 438 114, 472 136 C 524 166, 566 190, 608 206 C 658 224, 710 234, 764 238"
              fill="none" stroke="#b91c1c" stroke-width="3.2" stroke-linecap="round"/>

        <!-- 男子八八曲线（墨青虚线，严格经过四节点） -->
        <path d="M 106 232 C 148 216, 184 202, 218 186 C 292 148, 354 88, 416 88 C 474 88, 520 104, 562 122 C 630 152, 686 184, 736 206 C 768 220, 796 230, 822 234"
              fill="none" stroke="#1b4332" stroke-width="3.2" stroke-dasharray="7 4" stroke-linecap="round"/>

        <!-- 细引线（置于标签与圆点之下） -->
        <g stroke-width="1.2" stroke-dasharray="3 2">
          <line x1="156" y1="116" x2="166" y2="173" stroke="#b91c1c"/>
          <line x1="348" y1="48" x2="348" y2="80" stroke="#b91c1c"/>
          <line x1="454" y1="164" x2="470" y2="141" stroke="#b91c1c"/>
          <line x1="592" y1="220" x2="604" y2="209" stroke="#b91c1c"/>
          <line x1="226" y1="208" x2="219" y2="191" stroke="#1b4332"/>
          <line x1="496" y1="48" x2="421" y2="85" stroke="#1b4332"/>
          <line x1="612" y1="86" x2="567" y2="119" stroke="#1b4332"/>
          <line x1="746" y1="154" x2="737" y2="200" stroke="#1b4332"/>
        </g>

        <!-- 曲线关键节点圆点 -->
        <g>
          <circle cx="166" cy="178" r="5" fill="#b91c1c" stroke="#fffdf8" stroke-width="1.8"/>
          <circle cx="348" cy="86" r="6" fill="#b91c1c" stroke="#fffdf8" stroke-width="1.8"/>
          <circle cx="472" cy="136" r="5" fill="#b91c1c" stroke="#fffdf8" stroke-width="1.8"/>
          <circle cx="608" cy="206" r="5.5" fill="#b91c1c" stroke="#fffdf8" stroke-width="1.8"/>
          <circle cx="218" cy="186" r="5" fill="#1b4332" stroke="#fffdf8" stroke-width="1.8"/>
          <circle cx="416" cy="88" r="6" fill="#1b4332" stroke="#fffdf8" stroke-width="1.8"/>
          <circle cx="562" cy="122" r="5" fill="#1b4332" stroke="#fffdf8" stroke-width="1.8"/>
          <circle cx="736" cy="206" r="5.5" fill="#1b4332" stroke="#fffdf8" stroke-width="1.8"/>
        </g>

        <!-- 独立避让白底标签胶囊（完全零压线、零碰撞） -->
        <g font-size="10.8" text-anchor="middle">
          <!-- 女子四胶囊 -->
          <rect x="74" y="88" width="174" height="28" rx="6" fill="#fffdf8" fill-opacity="0.96" stroke="#fca5a5" stroke-width="1.2"/>
          <text x="161" y="106" fill="#991b1b" font-weight="700">二七 14岁：天癸至月事下</text>

          <rect x="242" y="20" width="210" height="28" rx="6" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.3"/>
          <text x="347" y="38" fill="#991b1b" font-weight="800">四七 28岁：筋骨坚身体盛壮（顶峰）</text>

          <rect x="304" y="164" width="176" height="28" rx="6" fill="#fffdf8" fill-opacity="0.96" stroke="#fca5a5" stroke-width="1.2"/>
          <text x="392" y="182" fill="#991b1b" font-weight="700">五七 35岁：阳明脉衰面始焦</text>

          <rect x="386" y="208" width="206" height="28" rx="6" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.3"/>
          <text x="489" y="226" fill="#991b1b" font-weight="800">七七 49岁：任脉虚天癸竭地道不通</text>

          <!-- 男子四胶囊 -->
          <rect x="206" y="208" width="156" height="28" rx="6" fill="#fffdf8" fill-opacity="0.96" stroke="#86efac" stroke-width="1.2"/>
          <text x="284" y="226" fill="#14532d" font-weight="700">二八 16岁：精气溢泻</text>

          <rect x="468" y="20" width="204" height="28" rx="6" fill="#ecfdf5" stroke="#1b4332" stroke-width="1.3"/>
          <text x="570" y="38" fill="#14532d" font-weight="800">四八 32岁：筋骨隆盛肌肉满壮</text>

          <rect x="612" y="68" width="194" height="28" rx="6" fill="#fffdf8" fill-opacity="0.96" stroke="#86efac" stroke-width="1.2"/>
          <text x="709" y="86" fill="#14532d" font-weight="700">五八 40岁：肾气衰发堕齿槁</text>

          <rect x="652" y="126" width="194" height="28" rx="6" fill="#ecfdf5" stroke="#1b4332" stroke-width="1.3"/>
          <text x="749" y="144" fill="#14532d" font-weight="800">八八 64岁：天癸竭精少肾脏衰</text>
        </g>

        <!-- 图例与养生提示 -->
        <rect x="68" y="278" width="768" height="40" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
        <line x1="86" y1="298" x2="118" y2="298" stroke="#b91c1c" stroke-width="3"/>
        <text x="126" y="302" fill="#991b1b" font-size="11.5" font-weight="700">女子七七周期</text>
        <line x1="216" y1="298" x2="248" y2="298" stroke="#1b4332" stroke-width="3" stroke-dasharray="6 3"/>
        <text x="256" y="302" fill="#14532d" font-size="11.5" font-weight="700">男子八八周期</text>
        <text x="362" y="302" fill="#78350f" font-size="11.5" font-weight="700">养生抓手：女 35 岁护胃气阳明、男 40 岁惜肾精防劳耗，顺时调神可延缓衰老曲线！</text>
      </g>
    </svg>`
  },

  // 36. 《金匮要略》全25篇脏腑杂病核心经方全景导航图
  'tcm-jingui-map': {
    title: '《金匮要略》杂病论治全谱：六大系统核心病机与仲景镇馆名方矩阵',
    caption: '《金匮要略》以“脏腑经络先后”为总纲，首倡“见肝之病知肝传脾当先实脾”与“千般疢难不越三条”，为后世内伤杂病、妇科与危急杂证奠定万世法度。',
    svg: `<svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="320" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 顶栏总纲 -->
        <rect x="20" y="14" width="820" height="42" rx="10" fill="#1b4332"/>
        <text x="430" y="40" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">总纲：见肝之病，知肝传脾，当先实脾 · 大气一转，其气乃散 · 审因论治内伤杂病</text>

        <!-- 六大系统卡片 3x2 -->
        <g transform="translate(20, 68)">
          <rect x="0" y="0" width="264" height="110" rx="10" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
          <text x="14" y="24" fill="#991b1b" font-size="13.5" font-weight="800">① 胸痹心痛与肺痿肺痈</text>
          <text x="14" y="46" fill="#44403c" font-size="11.2">• 胸痹总纲：阳微阴弦（上焦阳虚阴乘）</text>
          <text x="14" y="66" fill="#44403c" font-size="11.2">• 代表：瓜蒌薤白半夏 / 枳实薤白桂枝</text>
          <text x="14" y="88" fill="#991b1b" font-size="11" font-weight="700">• 肺系：麦门冬汤 · 射干麻黄 · 苇茎汤</text>

          <rect x="278" y="0" width="264" height="110" rx="10" fill="#eff6ff" stroke="#1e40af" stroke-width="1.5"/>
          <text x="292" y="24" fill="#1e3a8a" font-size="13.5" font-weight="800">② 痰饮水气与黄疸消渴</text>
          <text x="292" y="46" fill="#44403c" font-size="11.2">• 痰饮总诀：病痰饮者，当以温药和之</text>
          <text x="292" y="66" fill="#44403c" font-size="11.2">• 代表：苓桂术甘 · 肾气丸 · 泽泻汤</text>
          <text x="292" y="88" fill="#1e3a8a" font-size="11" font-weight="700">• 水气黄疸：越婢加术 · 防己黄芪 · 茵陈蒿</text>

          <rect x="556" y="0" width="264" height="110" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
          <text x="570" y="24" fill="#92400e" font-size="13.5" font-weight="800">③ 血痹虚劳与中风历节</text>
          <text x="570" y="46" fill="#44403c" font-size="11.2">• 虚劳建中：小建中 · 黄芪建中 · 酸枣仁</text>
          <text x="570" y="66" fill="#44403c" font-size="11.2">• 干血痨瘀：大黄䗪虫丸（缓中补虚）</text>
          <text x="570" y="88" fill="#92400e" font-size="11" font-weight="700">• 历节血痹：桂枝芍药知母 · 黄芪桂枝五物</text>

          <!-- 下排 -->
          <rect x="0" y="124" width="264" height="110" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.5"/>
          <text x="14" y="148" fill="#14532d" font-size="13.5" font-weight="800">④ 腹满寒疝、呕吐与下利</text>
          <text x="14" y="170" fill="#44403c" font-size="11.2">• 实满寒实：大柴胡汤 · 大黄附子汤</text>
          <text x="14" y="190" fill="#44403c" font-size="11.2">• 虚寒剧痛：大建中汤 · 当归生姜羊肉汤</text>
          <text x="14" y="212" fill="#15803d" font-size="11" font-weight="700">• 呕利肠痈：吴茱萸 · 白头翁 · 大黄牡丹</text>

          <rect x="278" y="124" width="264" height="110" rx="10" fill="#fdf2f8" stroke="#be185d" stroke-width="1.5"/>
          <text x="292" y="148" fill="#9d174d" font-size="13.5" font-weight="800">⑤ 妇人妊娠 · 产后 · 杂病三篇</text>
          <text x="292" y="170" fill="#44403c" font-size="11.2">• 调经助孕：温经汤 · 胶艾汤 · 当归芍药散</text>
          <text x="292" y="190" fill="#44403c" font-size="11.2">• 癥瘕肌瘤：桂枝茯苓丸（下癥不伤正）</text>
          <text x="292" y="212" fill="#be185d" font-size="11" font-weight="700">• 情志气郁：甘麦大枣（脏躁）· 半夏厚朴</text>

          <rect x="556" y="124" width="264" height="110" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.5"/>
          <text x="570" y="148" fill="#5b21b6" font-size="13.5" font-weight="800">⑥ 痉湿暍、百合狐惑与出血</text>
          <text x="570" y="170" fill="#44403c" font-size="11.2">• 湿痹三法：微汗（麻黄加术）· 利湿实脾</text>
          <text x="570" y="190" fill="#44403c" font-size="11.2">• 狐惑白塞：甘草泻心汤 + 苦参雄黄外洗</text>
          <text x="570" y="212" fill="#6d28d9" font-size="11" font-weight="700">• 远血近血：黄土汤（温脾）· 赤小豆当归</text>
        </g>
      </g>
    </svg>`
  },

  // 37. 仲景十二大黄金经方药对阴阳配伍密码图
  'tcm-herb-pairs': {
    title: '经方灵魂：张仲景十二大黄金“药对”阴阳升降配伍密码',
    caption: '仲景组方精炼如兵法，两味核心药对一升一降、一散一收、一寒一热，构成了经方四两拨千斤的化学反应；同一药对改变比例，功效即随之转向！',
    svg: `<svg viewBox="0 0 860 326" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="326" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 16)">
          <!-- 行 1 -->
          <rect x="0" y="0" width="264" height="66" rx="8" fill="#ecfdf5" stroke="#15803d"/>
          <text x="12" y="22" fill="#14532d" font-size="13" font-weight="800">① 桂枝 ⇄ 白芍（调和营卫）</text>
          <text x="12" y="40" fill="#334155" font-size="10.8">1:1 桂枝汤解肌；重用芍药倍之→小建中缓痛</text>
          <text x="12" y="56" fill="#047857" font-size="10.5">一散一收 · 辛甘化阳 × 酸甘化阴</text>

          <rect x="278" y="0" width="264" height="66" rx="8" fill="#fef2f2" stroke="#dc2626"/>
          <text x="290" y="22" fill="#991b1b" font-size="13" font-weight="800">② 麻黄 ⇄ 石膏（宣肺清里热）</text>
          <text x="290" y="40" fill="#334155" font-size="10.8">麻黄宣闭平喘 + 生石膏清肺胃郁火防燥汗</text>
          <text x="290" y="56" fill="#b91c1c" font-size="10.5">代表：麻杏石甘汤 · 大青龙汤 · 越婢汤</text>

          <rect x="556" y="0" width="264" height="66" rx="8" fill="#fff7ed" stroke="#ea580c"/>
          <text x="568" y="22" fill="#9a3412" font-size="13" font-weight="800">③ 附子 ⇄ 干姜（回阳救逆铁搭档）</text>
          <text x="568" y="40" fill="#334155" font-size="10.8">“附子无干姜不热”：附子走而不守，干姜守而不走</text>
          <text x="568" y="56" fill="#c2410c" font-size="10.5">代表：四逆汤 · 通脉四逆汤（先煎附子！）</text>

          <!-- 行 2 -->
          <rect x="0" y="76" width="264" height="66" rx="8" fill="#fffbeb" stroke="#d97706"/>
          <text x="12" y="98" fill="#92400e" font-size="13" font-weight="800">④ 柴胡 ⇄ 黄芩（和解少阳枢机）</text>
          <text x="12" y="116" fill="#334155" font-size="10.8">柴胡升散透胆木郁气 + 黄芩苦寒清少阳相火</text>
          <text x="12" y="132" fill="#b45309" font-size="10.5">代表：小柴胡汤 · 大柴胡汤 · 柴胡桂枝汤</text>

          <rect x="278" y="76" width="264" height="66" rx="8" fill="#eff6ff" stroke="#2563eb"/>
          <text x="290" y="98" fill="#1e3a8a" font-size="13" font-weight="800">⑤ 半夏 ⇄ 黄连（辛开苦降消痞）</text>
          <text x="290" y="116" fill="#334155" font-size="10.8">半夏辛温降逆化痰 + 黄连苦寒清中焦郁热</text>
          <text x="290" y="132" fill="#1d4ed8" font-size="10.5">代表：半夏泻心汤 · 小陷胸汤（治心下痞）</text>

          <rect x="556" y="76" width="264" height="66" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
          <text x="568" y="98" fill="#5b21b6" font-size="13" font-weight="800">⑥ 黄连 ⇄ 肉桂（交通心肾水火）</text>
          <text x="568" y="116" fill="#334155" font-size="10.8">黄连降心火下交肾水 + 肉桂温肾阳上济心君</text>
          <text x="568" y="132" fill="#6d28d9" font-size="10.5">代表：交泰丸（治心肾不交顽固失眠）</text>

          <!-- 行 3 -->
          <rect x="0" y="152" width="264" height="66" rx="8" fill="#fef2f2" stroke="#b91c1c"/>
          <text x="12" y="174" fill="#991b1b" font-size="13" font-weight="800">⑦ 大黄 ⇄ 芒硝（峻下热结软坚）</text>
          <text x="12" y="192" fill="#334155" font-size="10.8">大黄荡涤推陈致新 + 芒硝咸寒软坚润燥粪</text>
          <text x="12" y="208" fill="#b91c1c" font-size="10.5">代表：大承气汤 · 调胃承气汤 · 桃核承气汤</text>

          <rect x="278" y="152" width="264" height="66" rx="8" fill="#f0fdfa" stroke="#0d9488"/>
          <text x="290" y="174" fill="#115e59" font-size="13" font-weight="800">⑧ 石膏 ⇄ 知母（清气分实热保津）</text>
          <text x="290" y="192" fill="#334155" font-size="10.8">生石膏辛甘大寒退壮热 + 知母苦寒润燥滋肾阴</text>
          <text x="290" y="208" fill="#0f766e" font-size="10.5">代表：白虎汤 · 白虎加人参汤（大热大渴）</text>

          <rect x="556" y="152" width="264" height="66" rx="8" fill="#ecfdf5" stroke="#166534"/>
          <text x="568" y="174" fill="#14532d" font-size="13" font-weight="800">⑨ 桂枝 ⇄ 茯苓（温阳化气利水）</text>
          <text x="568" y="192" fill="#334155" font-size="10.8">桂枝通阳气化膀胱 + 茯苓淡渗健脾利水饮</text>
          <text x="568" y="208" fill="#15803d" font-size="10.5">代表：五苓散 · 苓桂术甘汤 · 桂枝茯苓丸</text>

          <!-- 行 4 -->
          <rect x="0" y="228" width="264" height="66" rx="8" fill="#fffbeb" stroke="#b45309"/>
          <text x="12" y="250" fill="#92400e" font-size="13" font-weight="800">⑩ 黄芪 ⇄ 当归（益气生血 5:1）</text>
          <text x="12" y="268" fill="#334155" font-size="10.8">“有形之血不能速生，无形之气所当急固”</text>
          <text x="12" y="284" fill="#b45309" font-size="10.5">代表：当归补血汤 · 补阳还五汤</text>

          <rect x="278" y="228" width="264" height="66" rx="8" fill="#eff6ff" stroke="#1d4ed8"/>
          <text x="290" y="250" fill="#1e3a8a" font-size="13" font-weight="800">⑪ 半夏 ⇄ 生姜（和胃降逆止呕）</text>
          <text x="290" y="268" fill="#334155" font-size="10.8">生姜制半夏毒（相畏相杀）+ 协同化痰散饮止呕</text>
          <text x="290" y="284" fill="#1d4ed8" font-size="10.5">代表：小半夏汤（呕家圣药）· 旋覆代赭汤</text>

          <rect x="556" y="228" width="264" height="66" rx="8" fill="#fdf2f8" stroke="#be185d"/>
          <text x="568" y="250" fill="#9d174d" font-size="13" font-weight="800">⑫ 龙骨 ⇄ 牡蛎（重镇潜阳涩精）</text>
          <text x="568" y="268" fill="#334155" font-size="10.8">龙骨入心肝镇惊安神 + 牡蛎入肾软坚敛阴汗</text>
          <text x="568" y="284" fill="#be185d" font-size="10.5">代表：柴胡加龙骨牡蛎汤 · 桂枝甘草龙牡汤</text>
        </g>
      </g>
    </svg>`
  },

  // 38. 《神农本草经》四气五味升降浮沉与五脏归经图
  'tcm-herb-four-five': {
    title: '本草核心药性架构：四气寒热 × 五味作用 × 升降浮沉取类比象',
    caption: '《神农本草经》与《内经》以“辛甘发散为阳，酸苦涌泄为阴”统御药性；掌握五味入五脏与药用部位升降律，即可执简驭繁推演百药功效。',
    svg: `<svg viewBox="0 0 860 284" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="284" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左栏：四气寒热 -->
        <rect x="20" y="18" width="244" height="248" rx="10" fill="#ffffff" stroke="#d6cfc2" stroke-width="1.5"/>
        <text x="142" y="44" text-anchor="middle" fill="#1b4332" font-size="14" font-weight="800">一、四气（寒热温凉）</text>
        <rect x="34" y="60" width="216" height="44" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="142" y="79" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">大热 / 温（阳药）</text>
        <text x="142" y="96" text-anchor="middle" fill="#7f1d1d" font-size="10.8">散寒回阳补火：附子·干姜·肉桂·桂枝</text>
        <rect x="34" y="114" width="216" height="40" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
        <text x="142" y="138" text-anchor="middle" fill="#92400e" font-size="12" font-weight="700">平性（平和）：茯苓·山药·甘草·枸杞</text>
        <rect x="34" y="164" width="216" height="44" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="142" y="183" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">大寒 / 凉（阴药）</text>
        <text x="142" y="200" text-anchor="middle" fill="#1e40af" font-size="10.8">清热泻火凉血：石膏·黄连·大黄·生地</text>
        <text x="142" y="242" text-anchor="middle" fill="#57534e" font-size="11" font-weight="700">《本经》铁律：疗寒以热药，疗热以寒药</text>

        <!-- 中栏：五味入五脏 -->
        <rect x="282" y="18" width="300" height="248" rx="10" fill="#ffffff" stroke="#d6cfc2" stroke-width="1.5"/>
        <text x="432" y="44" text-anchor="middle" fill="#1b4332" font-size="14" font-weight="800">二、五味功效与归经</text>
        <g transform="translate(296, 58)" font-size="11.5">
          <rect x="0" y="0" width="272" height="34" rx="6" fill="#ecfdf5"/><text x="10" y="22" fill="#14532d"><tspan font-weight="800">酸（入肝）</tspan>：能收能涩 · 固汗止泻（五味子/白芍）</text>
          <rect x="0" y="40" width="272" height="34" rx="6" fill="#fef2f2"/><text x="10" y="62" fill="#991b1b"><tspan font-weight="800">苦（入心）</tspan>：能泄能燥 · 清火通腑（黄连/大黄）</text>
          <rect x="0" y="80" width="272" height="34" rx="6" fill="#fffbeb"/><text x="10" y="102" fill="#92400e"><tspan font-weight="800">甘（入脾）</tspan>：能补能缓 · 益气调中（人参/甘草）</text>
          <rect x="0" y="120" width="272" height="34" rx="6" fill="#f8fafc"/><text x="10" y="142" fill="#334155"><tspan font-weight="800">辛（入肺）</tspan>：能散能行 · 解表行气（麻黄/川芎）</text>
          <rect x="0" y="160" width="272" height="34" rx="6" fill="#eff6ff"/><text x="10" y="182" fill="#1e3a8a"><tspan font-weight="800">咸（入肾）</tspan>：能下能软 · 软坚散结（芒硝/牡蛎）</text>
        </g>

        <!-- 右栏：升降浮沉与药象 -->
        <rect x="600" y="18" width="240" height="248" rx="10" fill="#ffffff" stroke="#d6cfc2" stroke-width="1.5"/>
        <text x="720" y="44" text-anchor="middle" fill="#1b4332" font-size="14" font-weight="800">三、升降浮沉与药象律</text>
        <rect x="614" y="60" width="212" height="86" rx="8" fill="#ecfdf5" stroke="#86efac"/>
        <text x="720" y="82" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="800">↑ 升浮（轻清走上走表）</text>
        <text x="624" y="104" fill="#334155" font-size="11">• 质地：花、叶、枝、轻虚中空</text>
        <text x="624" y="122" fill="#334155" font-size="11">• 炮制：酒炒升提、姜汁炒发散</text>
        <text x="624" y="138" fill="#047857" font-size="10.8" font-weight="700">• 举陷解表：升麻·柴胡·桑叶·蝉蜕</text>

        <rect x="614" y="160" width="212" height="92" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
        <text x="720" y="182" text-anchor="middle" fill="#5b21b6" font-size="12.5" font-weight="800">↓ 沉降（重浊走下入里）</text>
        <text x="624" y="204" fill="#334155" font-size="11">• 质地：果实种子、根茎、矿物介壳</text>
        <text x="624" y="222" fill="#334155" font-size="11">• 炮制：盐炒入肾、醋炒收敛入肝</text>
        <text x="624" y="240" fill="#6d28d9" font-size="10.8" font-weight="700">• 潜阳通下：代赭石·龙牡·大黄·牛膝</text>
      </g>
    </svg>`
  },

  // 39. 经方腹诊八大核心腹证分区精准中文图谱
  'tcm-abdomen-eight': {
    title: '经方腹诊绝学：张仲景与东洋汉方“八大核心腹证”解剖分区速查图',
    caption: '患者仰卧屈膝、腹肌放松，医者温手三指轻柔按压探察软硬、抵抗、压痛、悸动与振水音；八大腹证直接对应经方，一按定乾坤！',
    svg: `<svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="360" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 中央人形胸腹解剖轮廓 -->
        <g transform="translate(335, 22)">
          <!-- 躯干外形 -->
          <path d="M 35 18 Q 95 6 155 18 L 172 135 Q 178 215 154 278 Q 95 296 36 278 Q 12 215 18 135 Z" fill="#fef9f0" stroke="#a8a29e" stroke-width="2"/>
          <!-- 肋弓 -->
          <path d="M 28 96 Q 95 44 162 96" fill="none" stroke="#78716c" stroke-width="2.2" stroke-dasharray="5 3"/>
          <!-- ① 胸胁苦满（双肋下） -->
          <ellipse cx="52" cy="88" rx="22" ry="11" transform="rotate(-24 52 88)" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <ellipse cx="138" cy="88" rx="22" ry="11" transform="rotate(24 138 88)" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <!-- ② 心下痞硬（剑突下） -->
          <ellipse cx="95" cy="94" rx="24" ry="15" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
          <text x="95" y="98" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">心下</text>
          <!-- ③ 腹皮拘急（双腹直肌条索） -->
          <rect x="64" y="114" width="16" height="84" rx="6" fill="#dcfce7" fill-opacity="0.7" stroke="#15803d" stroke-width="1.4"/>
          <rect x="110" y="114" width="16" height="84" rx="6" fill="#dcfce7" fill-opacity="0.7" stroke="#15803d" stroke-width="1.4"/>
          <!-- ④ 脐上悸动 + 肚脐 -->
          <circle cx="95" cy="142" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
          <circle cx="95" cy="164" r="5" fill="#78716c"/>
          <text x="95" y="180" text-anchor="middle" fill="#57534e" font-size="9.5" font-weight="700">脐</text>
          <!-- ⑤ 少腹急结（左下腹） -->
          <ellipse cx="132" cy="222" rx="22" ry="14" transform="rotate(-22 132 222)" fill="#fce7f3" stroke="#be185d" stroke-width="1.6"/>
          <!-- ⑥ 脐下不仁（正中下腹） -->
          <ellipse cx="95" cy="242" rx="20" ry="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="95" y="246" text-anchor="middle" fill="#5b21b6" font-size="9.5" font-weight="800">脐下</text>
          <!-- ⑦ 右下腹瘀结 -->
          <ellipse cx="58" cy="222" rx="20" ry="13" transform="rotate(22 58 222)" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
        </g>

        <!-- 左侧 4 张腹证卡 -->
        <g transform="translate(18, 18)">
          <rect x="0" y="0" width="286" height="66" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
          <text x="12" y="21" fill="#92400e" font-size="12.5" font-weight="800">① 胸胁苦满（季肋下胀满抵抗压痛）</text>
          <text x="12" y="40" fill="#334155" font-size="11">指腹斜探肋弓下有板实抵抗感、伴胸闷叹气</text>
          <text x="12" y="56" fill="#b45309" font-size="10.8" font-weight="700">→ 柴胡剂铁证（小柴胡 / 大柴胡 / 四逆散）</text>

          <rect x="0" y="76" width="286" height="66" rx="8" fill="#ecfdf5" stroke="#15803d" stroke-width="1.5"/>
          <text x="12" y="97" fill="#14532d" font-size="12.5" font-weight="800">③ 腹皮拘急（双腹直肌如绷紧琴弦）</text>
          <text x="12" y="116" fill="#334155" font-size="11">脐旁两肌束紧张挛急如木板，但按之深部虚软</text>
          <text x="12" y="132" fill="#15803d" font-size="10.8" font-weight="700">→ 芍药剂铁证（小建中汤 / 黄芪建中汤）</text>

          <rect x="0" y="152" width="286" height="66" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="12" y="173" fill="#1e3a8a" font-size="12.5" font-weight="800">④ 脐上筑动 / 心下振水音（水饮停聚）</text>
          <text x="12" y="192" fill="#334155" font-size="11">触及腹主动脉明显跳动，或轻拍上腹闻水声</text>
          <text x="12" y="208" fill="#1d4ed8" font-size="10.8" font-weight="700">→ 苓桂术甘汤 · 桂枝加桂汤 · 真武汤</text>

          <rect x="0" y="228" width="286" height="66" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
          <text x="12" y="249" fill="#9a3412" font-size="12.5" font-weight="800">⑦ 右下腹拘挛压痛（肠痈瘀热证）</text>
          <text x="12" y="268" fill="#334155" font-size="11">右下腹压痛屈右足痛甚（须先排除急诊阑尾炎！）</text>
          <text x="12" y="284" fill="#c2410c" font-size="10.8" font-weight="700">→ 大黄牡丹汤 · 薏苡附子败酱散</text>
        </g>

        <!-- 右侧 4 张腹证卡 -->
        <g transform="translate(556, 18)">
          <rect x="0" y="0" width="286" height="66" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="12" y="21" fill="#991b1b" font-size="12.5" font-weight="800">② 心下痞硬（剑突下满闷按之软或硬）</text>
          <text x="12" y="40" fill="#334155" font-size="11">按之濡软为虚痞，按之硬痛属结胸或大柴胡实证</text>
          <text x="12" y="56" fill="#b91c1c" font-size="10.8" font-weight="700">→ 五泻心汤 · 小陷胸汤 · 大柴胡汤</text>

          <rect x="0" y="76" width="286" height="66" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
          <text x="12" y="97" fill="#0f172a" font-size="12.5" font-weight="800">⑧ 全腹实满拒按 vs 虚满喜按</text>
          <text x="12" y="116" fill="#334155" font-size="11">全腹膨隆坚实拒按属阳明腑实；软而无力为脾虚</text>
          <text x="12" y="132" fill="#334155" font-size="10.8" font-weight="700">→ 实：三承气汤 ｜ 虚：厚朴生姜半夏参草</text>

          <rect x="0" y="152" width="286" height="66" rx="8" fill="#fdf2f8" stroke="#be185d" stroke-width="1.5"/>
          <text x="12" y="173" fill="#9d174d" font-size="12.5" font-weight="800">⑤ 少腹急结 / 少腹硬满（左下腹瘀血）</text>
          <text x="12" y="192" fill="#334155" font-size="11">左下腹斜擦按之陡然剧痛屈膝，或触及条索包块</text>
          <text x="12" y="208" fill="#be185d" font-size="10.8" font-weight="700">→ 桃核承气汤 · 桂枝茯苓丸 · 抵当汤</text>

          <rect x="0" y="228" width="286" height="66" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="12" y="249" fill="#5b21b6" font-size="12.5" font-weight="800">⑥ 脐下不仁 / 小腹弦急（下焦肾虚）</text>
          <text x="12" y="268" fill="#334155" font-size="11">上腹实而脐下空虚陷落无弹力，或正中一根细筋</text>
          <text x="12" y="284" fill="#6d28d9" font-size="10.8" font-weight="700">→ 金匮肾气丸（八味地黄丸）铁证！</text>
        </g>

        <!-- 底部安全红线 -->
        <rect x="18" y="324" width="824" height="26" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="430" y="341" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">⚠ 腹诊安全红线：触及全腹板状强直、反跳痛或明显搏动性包块，须即刻终止深按并紧急排查消化道穿孔/腹主动脉瘤等急腹症！</text>
      </g>
    </svg>`
  },

  // 40. 温病清凉养阴 vs 火神扶阳回阳辨证分水岭对照图
  'tcm-wenbing-vs-huoshen': {
    title: '中医两大巅峰流派汇通：温病清凉养阴派 × 扶阳火神派临证辨证分水岭',
    caption: '非“寒凉”与“温热”之门户对立，而是“实热伤阴（阳盛阴耗）”与“真寒阳衰（阴盛格阳）”之两极铁律；认准舌质、口渴与二便，绝不误寒作热、误热作寒！',
    svg: `<svg viewBox="0 0 860 304" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="304" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左：温病派 -->
        <rect x="20" y="18" width="384" height="226" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="1.8"/>
        <rect x="20" y="18" width="384" height="40" rx="12" fill="#15803d"/>
        <text x="212" y="43" text-anchor="middle" fill="#ffffff" font-size="14.5" font-weight="800">温病清凉养阴派（叶桂 · 薛雪 · 吴鞠通 · 王孟英）</text>
        <g transform="translate(34, 76)" font-size="11.5" fill="#1f2937">
          <text x="0" y="0" fill="#14532d" font-weight="800">核心病机：温热/湿热邪气亢盛，极易灼伤真阴津液</text>
          <text x="0" y="24">• 辨证主线：卫气营血（横）× 三焦（纵）</text>
          <text x="0" y="46">• 舌象铁证：<tspan font-weight="800" fill="#b91c1c">舌红/绛干瘦、苔黄燥或剥落无苔</tspan></text>
          <text x="0" y="68">• 渴便特征：大渴喜冷饮、小便短赤、大便秘结</text>
          <text x="0" y="90">• 脉象神色：脉数有力或细数、烦躁不眠、斑疹咽痛</text>
          <text x="0" y="114" fill="#15803d" font-weight="700">• 治法大要：透热转气 · 增水行舟 · 存一分津液一分生机</text>
          <text x="0" y="136" fill="#047857" font-weight="700">• 代表名方：银翘散 · 清营汤 · 增液承气 · 大定风珠</text>
        </g>

        <!-- 中央太极分水岭 -->
        <circle cx="430" cy="131" r="22" fill="#1b4332" stroke="#faf7f0" stroke-width="3"/>
        <text x="430" y="136" text-anchor="middle" fill="#fef3c7" font-size="13" font-weight="800">阴阳</text>

        <!-- 右：火神扶阳派 -->
        <rect x="456" y="18" width="384" height="226" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="1.8"/>
        <rect x="456" y="18" width="384" height="40" rx="12" fill="#c2410c"/>
        <text x="648" y="43" text-anchor="middle" fill="#ffffff" font-size="14.5" font-weight="800">扶阳火神派（郑钦安 · 卢铸之 · 李可）</text>
        <g transform="translate(470, 76)" font-size="11.5" fill="#1f2937">
          <text x="0" y="0" fill="#9a3412" font-weight="800">核心病机：先天坎阳式微，阴寒内盛甚则逼迫虚阳外越</text>
          <text x="0" y="24">• 辨证主线：万病总在一阴一阳，识破真寒假热</text>
          <text x="0" y="46">• 舌象铁证：<tspan font-weight="800" fill="#1d4ed8">舌淡胖嫩有齿痕、苔白滑润或黑滑</tspan></text>
          <text x="0" y="68">• 渴便特征：不渴或渴喜热饮、尿清长、便溏畏寒</text>
          <text x="0" y="90">• 脉象神色：脉沉微细弱或浮大无根、神倦嗜卧</text>
          <text x="0" y="114" fill="#c2410c" font-weight="700">• 治法大要：温坎扶阳 · 纳气归元 · 交通水火引龙雷</text>
          <text x="0" y="136" fill="#9a3412" font-weight="700">• 代表名方：四逆汤 · 潜阳丹 · 封髓丹 · 白通汤</text>
        </g>

        <!-- 底部合流原则 -->
        <rect x="20" y="256" width="820" height="34" rx="8" fill="#ffffff" stroke="#d6cfc2"/>
        <text x="430" y="278" text-anchor="middle" fill="#78350f" font-size="12" font-weight="800">临证最高境界：执阴阳之柄，寒者热之、热者寒之；兼融李东垣甘温除热（阴火）与仲景寒热平调，归于阴平阳秘！</text>
      </g>
    </svg>`
  },

  // 41. 西医心电图（ECG）经典波形与危急心律失常速认图
  'west-ecg-waves': {
    title: '心电图（ECG）临床速认：标准 P-QRS-T 间期铁律与四大致命图形预警',
    caption: '常规纸速 25 mm/s（1小格=0.04s，1大格=0.20s）；读懂正常间期与 STEMI 墓碑状抬高、房颤 f 波、室速宽大畸形波及高钾帐篷 T 波，可第一时间挽救生命！',
    svg: `<svg viewBox="0 0 860 338" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="338" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 上部：标准正常心电图周期详解 -->
        <rect x="20" y="16" width="820" height="154" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="36" y="38" fill="#0f172a" font-size="13.5" font-weight="800">标准窦性心搏波形与正常值范围（心率 60–100 次/分）</text>
        <!-- 心电纸细网格 -->
        <line x1="36" y1="116" x2="476" y2="116" stroke="#fee2e2" stroke-width="1.2"/>
        <!-- 标准 P-QRS-T 波形 -->
        <path d="M 42 116 L 92 116 Q 110 94 128 116 L 166 116 L 176 128 L 194 64 L 210 134 L 222 116 L 284 116 Q 318 80 354 116 L 468 116"
              fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- 波形字母 -->
        <text x="110" y="88" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">P</text>
        <text x="174" y="143" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">Q</text>
        <text x="194" y="58" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="800">R</text>
        <text x="212" y="147" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">S</text>
        <text x="318" y="76" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="800">T</text>
        <!-- 间期括弧标注 -->
        <line x1="92" y1="152" x2="176" y2="152" stroke="#2563eb" stroke-width="1.8"/>
        <text x="134" y="164" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">PR 0.12–0.20s</text>
        <line x1="222" y1="152" x2="284" y2="152" stroke="#0d9488" stroke-width="1.8"/>
        <text x="253" y="164" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">ST 段等电位</text>

        <!-- 右侧正常值清单 -->
        <g transform="translate(500, 38)" font-size="11.5" fill="#334155">
          <rect x="0" y="0" width="322" height="114" rx="8" fill="#f1f5f9"/>
          <text x="14" y="23"><tspan font-weight="800" fill="#1e3a8a">P 波</tspan>（心房除极）：时限 &lt; 0.12s，振幅 &lt; 0.25mV</text>
          <text x="14" y="44"><tspan font-weight="800" fill="#1d4ed8">PR 间期</tspan>：0.12–0.20s（&gt;0.20s 为Ⅰ度房室阻滞）</text>
          <text x="14" y="65"><tspan font-weight="800" fill="#b91c1c">QRS 波群</tspan>（心室除极）：0.06–0.10s（≥0.12s 宽大）</text>
          <text x="14" y="86"><tspan font-weight="800" fill="#0f766e">QTc 间期</tspan>：男≤0.44s / 女≤0.46s（过长防扭转室速）</text>
          <text x="14" y="105" fill="#dc2626" font-weight="700">心率口诀：300 ÷ R-R大格数（300/150/100/75/60）</text>
        </g>

        <!-- 下部：四大高危异常图形 4 列 -->
        <g transform="translate(20, 182)">
          <!-- STEMI -->
          <rect x="0" y="0" width="196" height="138" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="98" y="22" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">① 急性 STEMI 墓碑状</text>
          <path d="M 18 76 L 44 76 Q 52 66 60 76 L 74 76 L 80 86 L 92 40 L 100 50 Q 124 38 144 76 L 178 76" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <text x="12" y="104" fill="#334155" font-size="10.8">• ST段弓背向上显著抬高</text>
          <text x="12" y="122" fill="#b91c1c" font-size="10.8" font-weight="700">• 立即启动急诊 PCI 绿道！</text>

          <!-- 房颤 -->
          <rect x="208" y="0" width="196" height="138" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <text x="306" y="22" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">② 心房颤动（AF）</text>
          <path d="M 222 76 Q 227 72 232 77 Q 237 73 242 76 L 248 42 L 254 84 Q 262 72 270 77 Q 280 71 290 76 Q 300 73 310 76 L 316 42 L 322 84 Q 332 72 342 77 L 348 42 L 354 84 Q 368 74 386 76" fill="none" stroke="#d97706" stroke-width="2.3"/>
          <text x="220" y="104" fill="#334155" font-size="10.8">• P波消失代以细碎 f 波</text>
          <text x="220" y="122" fill="#b45309" font-size="10.8" font-weight="700">• R-R绝对不齐，抗凝防卒中</text>

          <!-- 室速 -->
          <rect x="416" y="0" width="196" height="138" rx="10" fill="#fdf2f8" stroke="#be185d" stroke-width="1.6"/>
          <text x="514" y="22" text-anchor="middle" fill="#9d174d" font-size="12.5" font-weight="800">③ 室性心动过速（VT）</text>
          <path d="M 430 68 C 440 34, 452 34, 462 76 C 472 92, 480 34, 494 38 C 504 40, 510 92, 524 88 C 534 86, 542 34, 556 38 C 568 40, 574 92, 594 68" fill="none" stroke="#be185d" stroke-width="2.6"/>
          <text x="428" y="104" fill="#334155" font-size="10.8">• 连续≥3个宽大畸形 QRS</text>
          <text x="428" y="122" fill="#be185d" font-size="10.8" font-weight="700">• 无脉立即非同步电除颤！</text>

          <!-- 高钾血症 -->
          <rect x="624" y="0" width="196" height="138" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="722" y="22" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">④ 高钾血症（帐篷状 T）</text>
          <path d="M 640 78 L 664 78 L 672 86 L 684 48 L 696 86 L 708 78 L 728 36 L 748 78 L 798 78" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>
          <text x="636" y="104" fill="#334155" font-size="10.8">• 高尖对称帐篷T → QRS增宽</text>
          <text x="636" y="122" fill="#1e3a8a" font-size="10.8" font-weight="700">• 首剂静推葡萄糖酸钙护心</text>
        </g>
      </g>
    </svg>`
  },

  // 42. 动脉血气分析（ABG）终极六步法决策树
  'west-abg-six-steps': {
    title: 'ICU 必备：动脉血气分析（ABG）六步法 × 阴离子间隙（AG）酸碱紊乱决策树',
    caption: '牢记正常基线：pH 7.35–7.45、PaCO₂ 35–45 mmHg、HCO₃⁻ 22–26 mmol/L、AG 8–16 mmol/L；按六步顺序逐层拆解，连三重混合酸碱失衡亦能一键破案！',
    svg: `<svg viewBox="0 0 860 318" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="318" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 6 步流式卡片 3x2 -->
        <g transform="translate(20, 18)">
          <!-- Step 1 -->
          <rect x="0" y="0" width="256" height="126" rx="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.6"/>
          <rect x="0" y="0" width="256" height="32" rx="10" fill="#1d4ed8"/>
          <text x="128" y="21" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Step 1 · 核验氧合与酸碱方向</text>
          <text x="12" y="54" fill="#334155" font-size="11.2">• 看氧合指数 PaO₂/FiO₂（正常&gt;400）</text>
          <text x="12" y="74" fill="#b91c1c" font-size="11.2" font-weight="700">• pH &lt; 7.35 → 酸血症（原发酸中毒）</text>
          <text x="12" y="94" fill="#0369a1" font-size="11.2" font-weight="700">• pH &gt; 7.45 → 碱血症（原发碱中毒）</text>
          <text x="12" y="114" fill="#64748b" font-size="10.5">pH 在 7.35–7.45 仍须警惕完全代偿/混合</text>

          <text x="268" y="68" text-anchor="middle" fill="#2563eb" font-size="18" font-weight="800">→</text>

          <!-- Step 2 -->
          <rect x="282" y="0" width="256" height="126" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
          <rect x="282" y="0" width="256" height="32" rx="10" fill="#0284c7"/>
          <text x="410" y="21" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Step 2 · 判定原发呼吸或代谢</text>
          <text x="294" y="54" fill="#334155" font-size="11.2">• ROME 口诀：呼吸相反，代谢相同</text>
          <text x="294" y="74" fill="#0f766e" font-size="11.2" font-weight="700">• pH 与 PaCO₂ 反向 → 原发呼吸性</text>
          <text x="294" y="94" fill="#b45309" font-size="11.2" font-weight="700">• pH 与 HCO₃⁻ 同向 → 原发代谢性</text>
          <text x="294" y="114" fill="#64748b" font-size="10.5">PaCO₂ 与 HCO₃⁻ 反向变化必为混合紊乱！</text>

          <text x="550" y="68" text-anchor="middle" fill="#0284c7" font-size="18" font-weight="800">→</text>

          <!-- Step 3 -->
          <rect x="564" y="0" width="256" height="126" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
          <rect x="564" y="0" width="256" height="32" rx="10" fill="#0d9488"/>
          <text x="692" y="21" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Step 3 · 算预期代偿范围</text>
          <text x="576" y="54" fill="#334155" font-size="11">• 代酸 Winter 公式：</text>
          <text x="576" y="72" fill="#0f766e" font-size="11" font-weight="700">  预计 PaCO₂ = 1.5×HCO₃⁻ + 8 ± 2</text>
          <text x="576" y="94" fill="#334155" font-size="11">• 急性呼酸：PaCO₂ 每↑10 → HCO₃⁻ ↑1</text>
          <text x="576" y="114" fill="#334155" font-size="11">• 慢性呼酸：PaCO₂ 每↑10 → HCO₃⁻ ↑3.5</text>

          <!-- 下排 Step 4 5 6 -->
          <rect x="0" y="148" width="256" height="132" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <rect x="0" y="148" width="256" height="32" rx="10" fill="#dc2626"/>
          <text x="128" y="169" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Step 4 · 计算阴离子间隙（AG）</text>
          <text x="12" y="200" fill="#991b1b" font-size="11.5" font-weight="800">AG = Na⁺ − (Cl⁻ + HCO₃⁻)</text>
          <text x="12" y="220" fill="#334155" font-size="11">• 正常值 8–16 mmol/L（低白蛋白需校正）</text>
          <text x="12" y="240" fill="#b91c1c" font-size="11" font-weight="700">• AG &gt; 16 必存在高 AG 代谢性酸中毒！</text>
          <text x="12" y="260" fill="#475569" font-size="10.5">高AG病因：酮症DKA · 乳酸 · 尿毒症 · 中毒</text>

          <text x="268" y="216" text-anchor="middle" fill="#dc2626" font-size="18" font-weight="800">→</text>

          <rect x="282" y="148" width="256" height="132" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <rect x="282" y="148" width="256" height="32" rx="10" fill="#d97706"/>
          <text x="410" y="169" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Step 5 · 算潜在 HCO₃⁻ 查隐藏代碱</text>
          <text x="294" y="200" fill="#92400e" font-size="11.5" font-weight="800">潜在 HCO₃⁻ = 实测 HCO₃⁻ + ΔAG</text>
          <text x="294" y="220" fill="#334155" font-size="11">• 其中 ΔAG = 实测 AG − 12</text>
          <text x="294" y="240" fill="#b45309" font-size="11" font-weight="700">• 潜在 HCO₃⁻ &gt; 26 → 合并代谢性碱中毒</text>
          <text x="294" y="260" fill="#b91c1c" font-size="11" font-weight="700">• 潜在 HCO₃⁻ &lt; 22 → 合并高氯性代酸</text>

          <text x="550" y="216" text-anchor="middle" fill="#d97706" font-size="18" font-weight="800">→</text>

          <rect x="564" y="148" width="256" height="132" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.6"/>
          <rect x="564" y="148" width="256" height="32" rx="10" fill="#15803d"/>
          <text x="692" y="169" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Step 6 · 结合血钾乳酸临床定案</text>
          <text x="576" y="200" fill="#334155" font-size="11">• 酸中毒常伴高钾，代碱常伴低钾低氯</text>
          <text x="576" y="220" fill="#334155" font-size="11">• 乳酸 &gt; 2 mmol/L 提示组织低灌注缺氧</text>
          <text x="576" y="240" fill="#15803d" font-size="11" font-weight="700">• 补碱铁律：除非 pH &lt; 7.10，慎盲目静滴</text>
          <text x="576" y="260" fill="#047857" font-size="10.8" font-weight="700">  碳酸氢钠，根治原发病（补液/通气）为王</text>
        </g>
      </g>
    </svg>`
  },

  // 43. 临床六大类抗菌药物覆盖谱与耐药菌靶点矩阵图
  'west-antibiotics-spectrum': {
    title: '临床抗感染核心：六大类抗菌药物覆盖谱矩阵（G⁺ / G⁻ / 铜绿 / 厌氧 / 非典型 / MRSA）',
    caption: '精准抗感染绝不靠“广谱狂轰”，而须对应感染部位常见致病菌与耐药谱精准选药；实心绿点代表强效主力覆盖，空心黄圈为部分有效，灰杠代表天然耐药或无效。',
    svg: `<svg viewBox="0 0 860 318" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="318" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 表头 -->
        <rect x="20" y="16" width="820" height="36" rx="8" fill="#1e3a8a"/>
        <text x="140" y="39" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">核心抗菌药物类别 / 代表药</text>
        <text x="315" y="39" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">链球/MSSA</text>
        <text x="405" y="39" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">MRSA</text>
        <text x="495" y="39" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">肠杆菌 G⁻</text>
        <text x="585" y="39" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">铜绿假单胞</text>
        <text x="675" y="39" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">厌氧菌</text>
        <text x="775" y="39" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">支原体/衣原体</text>

        <!-- 数据行（7行） -->
        <g font-size="11.5" text-anchor="middle">
          <!-- 行1 -->
          <rect x="20" y="56" width="820" height="32" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="32" y="76" text-anchor="start" fill="#0f172a" font-weight="700">① 三代头孢（头孢曲松/噻肟）</text>
          <text x="315" y="76" fill="#15803d" font-weight="800">● 强效</text>
          <text x="405" y="76" fill="#94a3b8">— 无效</text>
          <text x="495" y="76" fill="#15803d" font-weight="800">● 强效</text>
          <text x="585" y="76" fill="#94a3b8">—（他啶有效）</text>
          <text x="675" y="76" fill="#94a3b8">— 弱/无</text>
          <text x="775" y="76" fill="#94a3b8">— 无效</text>

          <!-- 行2 -->
          <rect x="20" y="88" width="820" height="32" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="32" y="108" text-anchor="start" fill="#0f172a" font-weight="700">② 哌拉西林他唑巴坦 / 头孢哌酮舒巴坦</text>
          <text x="315" y="108" fill="#15803d" font-weight="800">● 强效</text>
          <text x="405" y="108" fill="#94a3b8">— 无效</text>
          <text x="495" y="108" fill="#15803d" font-weight="800">● 广谱强</text>
          <text x="585" y="108" fill="#15803d" font-weight="800">● 主力</text>
          <text x="675" y="108" fill="#15803d" font-weight="800">● 覆盖</text>
          <text x="775" y="108" fill="#94a3b8">— 无效</text>

          <!-- 行3 -->
          <rect x="20" y="120" width="820" height="32" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="32" y="140" text-anchor="start" fill="#0f172a" font-weight="700">③ 碳青霉烯（美罗培南/亚胺培南）</text>
          <text x="315" y="140" fill="#15803d" font-weight="800">● 强效</text>
          <text x="405" y="140" fill="#94a3b8">— 无效</text>
          <text x="495" y="140" fill="#15803d" font-weight="800">● 抗ESBL</text>
          <text x="585" y="140" fill="#15803d" font-weight="800">● 王牌</text>
          <text x="675" y="140" fill="#15803d" font-weight="800">● 强覆盖</text>
          <text x="775" y="140" fill="#94a3b8">— 无效</text>

          <!-- 行4 -->
          <rect x="20" y="152" width="820" height="32" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="32" y="172" text-anchor="start" fill="#0f172a" font-weight="700">④ 呼吸喹诺酮（左氧氟沙星/莫西沙星）</text>
          <text x="315" y="172" fill="#15803d" font-weight="800">● 强效</text>
          <text x="405" y="172" fill="#94a3b8">— 不推荐</text>
          <text x="495" y="172" fill="#15803d" font-weight="800">● 强效</text>
          <text x="585" y="172" fill="#d97706" font-weight="700">◐ 左氧有效</text>
          <text x="675" y="172" fill="#d97706" font-weight="700">◐ 莫西有效</text>
          <text x="775" y="172" fill="#15803d" font-weight="800">● 一线强效</text>

          <!-- 行5 -->
          <rect x="20" y="184" width="820" height="32" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="32" y="204" text-anchor="start" fill="#0f172a" font-weight="700">⑤ 大环内酯/四环素（阿奇/多西环素）</text>
          <text x="315" y="204" fill="#d97706" font-weight="700">◐ 地区耐药</text>
          <text x="405" y="204" fill="#d97706" font-weight="700">◐ 多西CA</text>
          <text x="495" y="204" fill="#94a3b8">— 弱/无</text>
          <text x="585" y="204" fill="#94a3b8">— 无效</text>
          <text x="675" y="204" fill="#94a3b8">— 弱</text>
          <text x="775" y="204" fill="#15803d" font-weight="800">● 首选核心</text>

          <!-- 行6 -->
          <rect x="20" y="216" width="820" height="32" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="32" y="236" text-anchor="start" fill="#0f172a" font-weight="700">⑥ 万古霉素 / 利奈唑胺（抗 G⁺ 王牌）</text>
          <text x="315" y="236" fill="#15803d" font-weight="800">● 强效</text>
          <text x="405" y="236" fill="#dc2626" font-weight="800">★ 终极主力</text>
          <text x="495" y="236" fill="#94a3b8">— 无效</text>
          <text x="585" y="236" fill="#94a3b8">— 无效</text>
          <text x="675" y="236" fill="#d97706" font-weight="700">◐ 口服治难辨</text>
          <text x="775" y="236" fill="#94a3b8">— 无效</text>

          <!-- 行7 -->
          <rect x="20" y="248" width="820" height="32" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="32" y="268" text-anchor="start" fill="#0f172a" font-weight="700">⑦ 甲硝唑 / 奥硝唑（专杀厌氧菌）</text>
          <text x="315" y="268" fill="#94a3b8">— 无效</text>
          <text x="405" y="268" fill="#94a3b8">— 无效</text>
          <text x="495" y="268" fill="#94a3b8">— 无效</text>
          <text x="585" y="268" fill="#94a3b8">— 无效</text>
          <text x="675" y="268" fill="#dc2626" font-weight="800">★ 绝对专长</text>
          <text x="775" y="268" fill="#94a3b8">— 无效</text>
        </g>

        <rect x="20" y="286" width="820" height="22" rx="6" fill="#fef2f2"/>
        <text x="430" y="301" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">⚠ 用药铁律：普通病毒感冒禁用抗菌药！头孢哌酮、甲硝唑等用药期间及停药 7 天内严格禁酒防双硫仑样休克！</text>
      </g>
    </svg>`
  },

  // 44. 西医临床药理：抗菌药物 PK/PD 血药浓度-时间曲线与给药策略图
  'west-pk-pd': {
    title: '临床药理核心：抗菌药物 PK/PD 血药浓度曲线（时间依赖性 vs 浓度依赖性）',
    caption: '理解药物高于最低抑菌浓度（MIC）的规律，决定临床处方为何 β-内酰胺类须一天多次/延长滴注，而喹诺酮与氨基糖苷类宜每日一次集中拉高峰值！',
    svg: `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="280" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左侧：血药浓度时间图 -->
        <rect x="20" y="18" width="446" height="244" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="38" y="42" fill="#0f172a" font-size="13.5" font-weight="800">单次给药后血药浓度（C）— 时间（T）核心参数图</text>
        <!-- 坐标轴 -->
        <line x1="66" y1="226" x2="438" y2="226" stroke="#64748b" stroke-width="1.6"/>
        <line x1="66" y1="62" x2="66" y2="226" stroke="#64748b" stroke-width="1.6"/>
        <text x="58" y="72" text-anchor="end" fill="#64748b" font-size="10.5">浓度</text>
        <text x="432" y="242" text-anchor="end" fill="#64748b" font-size="10.5">时间 (h)</text>
        <!-- MIC 水平虚线 -->
        <line x1="66" y1="168" x2="438" y2="168" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>
        <text x="434" y="162" text-anchor="end" fill="#dc2626" font-size="11" font-weight="800">MIC（最低抑菌浓度）</text>
        <!-- AUC 阴影区 -->
        <path d="M 70 226 C 95 220, 120 74, 154 74 C 192 74, 240 132, 310 182 C 360 212, 400 220, 434 224 L 434 226 Z" fill="#dbeafe" fill-opacity="0.55"/>
        <!-- 浓度曲线 -->
        <path d="M 70 226 C 95 220, 120 74, 154 74 C 192 74, 240 132, 310 182 C 360 212, 400 220, 434 224" fill="none" stroke="#1d4ed8" stroke-width="3"/>
        <!-- Cmax 标注 -->
        <circle cx="154" cy="74" r="5" fill="#1d4ed8"/>
        <line x1="154" y1="74" x2="154" y2="168" stroke="#1d4ed8" stroke-width="1.4" stroke-dasharray="3 2"/>
        <rect x="172" y="62" width="132" height="24" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="238" y="78" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Cmax / MIC（峰高）</text>
        <!-- T>MIC 标注 -->
        <line x1="106" y1="184" x2="290" y2="184" stroke="#0f766e" stroke-width="2.2"/>
        <text x="198" y="201" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="800">← %T &gt; MIC（高于抑菌线时长）→</text>
        <text x="240" y="138" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="800">AUC（曲线下面积）</text>

        <!-- 右侧：三大 PK/PD 给药原则卡 -->
        <g transform="translate(482, 18)">
          <rect x="0" y="0" width="358" height="74" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.5"/>
          <text x="14" y="23" fill="#14532d" font-size="13" font-weight="800">① 时间依赖性（关键指标：%T &gt; MIC）</text>
          <text x="14" y="43" fill="#334155" font-size="11">代表：青霉素类、头孢菌素类、碳青霉烯类</text>
          <text x="14" y="61" fill="#047857" font-size="11" font-weight="700">方案：严格按 q8h/q6h 多次给药，重症延长静滴 3h</text>

          <rect x="0" y="85" width="358" height="74" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="14" y="108" fill="#1e3a8a" font-size="13" font-weight="800">② 浓度依赖性（关键指标：Cmax/MIC）</text>
          <text x="14" y="128" fill="#334155" font-size="11">代表：氨基糖苷类（阿米卡星）、甲硝唑、达托霉素</text>
          <text x="14" y="146" fill="#1d4ed8" font-size="11" font-weight="700">方案：日剂量单次集中给药（qd），提峰值减肾毒</text>

          <rect x="0" y="170" width="358" height="74" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
          <text x="14" y="193" fill="#92400e" font-size="13" font-weight="800">③ 时间依赖兼长 PAE（AUC/MIC）</text>
          <text x="14" y="213" fill="#334155" font-size="11">代表：万古霉素、氟喹诺酮、阿奇霉素、利奈唑胺</text>
          <text x="14" y="231" fill="#b45309" font-size="11" font-weight="700">方案：足量达标 AUC，万古霉素监测谷浓度防肾损</text>
        </g>
      </g>
    </svg>`
  },

  // 45. 体检高频结节影像 RADS 分级处理路径图（TI-RADS / BI-RADS / Lung-RADS）
  'west-rads-grading': {
    title: '告别体检结节恐慌：甲状腺（TI-RADS）· 乳腺（BI-RADS）· 肺结节分层处置路径',
    caption: '体检报告上的 1–5 类并非“癌症一到五期”，而是影像学评估的恶性风险概率梯度！绝大多数 1–3 类为良性病变，切忌过度焦虑，按期规范随访即可。',
    svg: `<svg viewBox="0 0 860 304" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="304" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 5 级横向风险阶梯 -->
        <g transform="translate(20, 18)">
          <rect x="0" y="0" width="154" height="232" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
          <rect x="0" y="0" width="154" height="40" rx="10" fill="#16a34a"/>
          <text x="77" y="25" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">1–2 类 · 良性</text>
          <text x="77" y="64" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">恶性风险：0%</text>
          <text x="12" y="92" fill="#334155" font-size="11">• 单纯囊肿、典型</text>
          <text x="12" y="108" fill="#334155" font-size="11">  海绵状甲状腺结节</text>
          <text x="12" y="128" fill="#334155" font-size="11">• 钙化肺肉芽肿</text>
          <line x1="12" y1="152" x2="142" y2="152" stroke="#bbf7d0"/>
          <text x="12" y="176" fill="#14532d" font-size="11.5" font-weight="800">行动建议：</text>
          <text x="12" y="196" fill="#166534" font-size="11">完全放心！按正常</text>
          <text x="12" y="214" fill="#166534" font-size="11">年度常规体检即可</text>

          <rect x="166" y="0" width="154" height="232" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/>
          <rect x="166" y="0" width="154" height="40" rx="10" fill="#0d9488"/>
          <text x="243" y="25" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">3 类 · 可能良性</text>
          <text x="243" y="64" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="800">恶性风险：&lt; 2%</text>
          <text x="178" y="92" fill="#334155" font-size="11">• 边界清、形态规整</text>
          <text x="178" y="108" fill="#334155" font-size="11">  纤维腺瘤/胶质结节</text>
          <text x="178" y="128" fill="#334155" font-size="11">• &lt;6mm纯磨玻璃肺影</text>
          <line x1="178" y1="152" x2="308" y2="152" stroke="#99f6e4"/>
          <text x="178" y="176" fill="#115e59" font-size="11.5" font-weight="800">行动建议：</text>
          <text x="178" y="196" fill="#0f766e" font-size="11">无需急于开刀！</text>
          <text x="178" y="214" fill="#0f766e" font-size="11">6–12个月定期复查</text>

          <rect x="332" y="0" width="154" height="232" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <rect x="332" y="0" width="154" height="40" rx="10" fill="#d97706"/>
          <text x="409" y="25" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">4A 类 · 低度可疑</text>
          <text x="409" y="64" text-anchor="middle" fill="#b45309" font-size="12" font-weight="800">恶性风险：2–10%</text>
          <text x="344" y="92" fill="#334155" font-size="11">• 出现1项可疑征象</text>
          <text x="344" y="108" fill="#334155" font-size="11">  (低回声/边缘欠清)</text>
          <text x="344" y="128" fill="#334155" font-size="11">• 仍以良性居多</text>
          <line x1="344" y1="152" x2="474" y2="152" stroke="#fde68a"/>
          <text x="344" y="176" fill="#92400e" font-size="11.5" font-weight="800">行动建议：</text>
          <text x="344" y="196" fill="#b45309" font-size="11">专科评估；达尺寸</text>
          <text x="344" y="214" fill="#b45309" font-size="11">阈值行穿刺(FNA)</text>

          <rect x="498" y="0" width="154" height="232" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
          <rect x="498" y="0" width="154" height="40" rx="10" fill="#ea580c"/>
          <text x="575" y="25" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">4B/4C · 中高可疑</text>
          <text x="575" y="64" text-anchor="middle" fill="#c2410c" font-size="12" font-weight="800">恶性风险：10–95%</text>
          <text x="510" y="92" fill="#334155" font-size="11">• 纵横比&gt;1、微钙化</text>
          <text x="510" y="108" fill="#334155" font-size="11">• 毛刺分叶、胸膜牵拉</text>
          <text x="510" y="128" fill="#334155" font-size="11">• 实性成分持续增大</text>
          <line x1="510" y1="152" x2="640" y2="152" stroke="#fed7aa"/>
          <text x="510" y="176" fill="#9a3412" font-size="11.5" font-weight="800">行动建议：</text>
          <text x="510" y="196" fill="#c2410c" font-size="11">尽快三甲专科就诊</text>
          <text x="510" y="214" fill="#c2410c" font-size="11">穿刺活检定病理！</text>

          <rect x="664" y="0" width="156" height="232" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <rect x="664" y="0" width="156" height="40" rx="10" fill="#dc2626"/>
          <text x="742" y="25" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">5 类 · 高度可疑</text>
          <text x="742" y="64" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="800">恶性风险：&gt; 95%</text>
          <text x="676" y="92" fill="#334155" font-size="11">• 典型恶性多征象</text>
          <text x="676" y="108" fill="#334155" font-size="11">  合并淋巴结异常</text>
          <text x="676" y="128" fill="#334155" font-size="11">• 早期微创治愈率高</text>
          <line x1="676" y1="152" x2="808" y2="152" stroke="#fecaca"/>
          <text x="676" y="176" fill="#991b1b" font-size="11.5" font-weight="800">行动建议：</text>
          <text x="676" y="196" fill="#b91c1c" font-size="11">活检确诊 + 规范</text>
          <text x="676" y="214" fill="#b91c1c" font-size="11">微创手术/综合治疗</text>
        </g>

        <rect x="20" y="262" width="820" height="28" rx="7" fill="#eff6ff" stroke="#bfdbfe"/>
        <text x="430" y="280" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">核心口诀：复查尽量选同一医院同档高清设备对比动态变化；切忌轻信“一吃就消结节”偏方耽误 4B 以上规范诊治！</text>
      </g>
    </svg>`
  },

  // 46. 十二正经表里配属、流注走向与手足三阴三阳立体总览图
  'tcm-twelve-meridians-overview': {
    title: '针灸总纲：十二正经“手足三阴三阳”表里配属与流注走向全景矩阵',
    caption: '记住铁律：“手三阴从胸走手，手三阳从手走头，足三阳从头走足，足三阴从足走腹胸”；六组表里经互为原络，左右上下对称取穴皆出于此！',
    svg: `<svg viewBox="0 0 860 326" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="326" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 顶部走向口诀栏 -->
        <rect x="20" y="14" width="820" height="36" rx="8" fill="#1b4332"/>
        <text x="430" y="37" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">循行总诀：手三阴（胸→手）→ 手三阳（手→头）→ 足三阳（头→足）→ 足三阴（足→胸腹）周而复始</text>

        <!-- 六组表里经卡片 3x2 -->
        <g transform="translate(20, 62)">
          <rect x="0" y="0" width="264" height="114" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.6"/>
          <rect x="0" y="0" width="264" height="30" rx="10" fill="#fef3c7"/>
          <text x="132" y="20" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">① 金 · 肺 ⇄ 大肠（手太阴/阳明）</text>
          <text x="12" y="52" fill="#334155" font-size="11.2">• 肺经：寅时 3–5点 ｜ 原:太渊 络:列缺</text>
          <text x="12" y="72" fill="#334155" font-size="11.2">• 大肠经：卯时 5–7点 ｜ 原:合谷 络:偏历</text>
          <text x="12" y="96" fill="#92400e" font-size="11" font-weight="700">主治战略：呼吸咳喘、咽喉头面齿痛、便秘</text>

          <rect x="278" y="0" width="264" height="114" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>
          <rect x="278" y="0" width="264" height="30" rx="10" fill="#fffbeb"/>
          <text x="410" y="20" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">② 土 · 脾 ⇄ 胃（足太阴/阳明）</text>
          <text x="290" y="52" fill="#334155" font-size="11.2">• 胃经：辰时 7–9点 ｜ 原:冲阳 络:丰隆</text>
          <text x="290" y="72" fill="#334155" font-size="11.2">• 脾经：巳时 9–11点 ｜ 原:太白 络:公孙</text>
          <text x="290" y="96" fill="#b45309" font-size="11" font-weight="700">主治战略：脾胃运化、痰湿水肿、妇科统血</text>

          <rect x="556" y="0" width="264" height="114" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>
          <rect x="556" y="0" width="264" height="30" rx="10" fill="#fef2f2"/>
          <text x="688" y="20" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">③ 君火 · 心 ⇄ 小肠（手少阴/太阳）</text>
          <text x="568" y="52" fill="#334155" font-size="11.2">• 心经：午时 11–13点 ｜ 原:神门 络:通里</text>
          <text x="568" y="72" fill="#334155" font-size="11.2">• 小肠经：未时 13–15点 ｜ 原:腕骨 络:支正</text>
          <text x="568" y="96" fill="#991b1b" font-size="11" font-weight="700">主治战略：心悸神志失眠、颈肩胛痛、耳目</text>

          <!-- 下排 -->
          <rect x="0" y="128" width="264" height="114" rx="10" fill="#ffffff" stroke="#1e40af" stroke-width="1.6"/>
          <rect x="0" y="128" width="264" height="30" rx="10" fill="#eff6ff"/>
          <text x="132" y="148" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">④ 水 · 肾 ⇄ 膀胱（足少阴/太阳）</text>
          <text x="12" y="180" fill="#334155" font-size="11.2">• 膀胱经：申时 15–17点 ｜ 原:京骨 络:飞扬</text>
          <text x="12" y="200" fill="#334155" font-size="11.2">• 肾经：酉时 17–19点 ｜ 原:太溪 络:大钟</text>
          <text x="12" y="224" fill="#1e3a8a" font-size="11" font-weight="700">主治战略：背俞调五脏、腰腿脊柱、生殖水液</text>

          <rect x="278" y="128" width="264" height="114" rx="10" fill="#ffffff" stroke="#be185d" stroke-width="1.6"/>
          <rect x="278" y="128" width="264" height="30" rx="10" fill="#fdf2f8"/>
          <text x="410" y="148" text-anchor="middle" fill="#9d174d" font-size="12.5" font-weight="800">⑤ 相火 · 心包 ⇄ 三焦（手厥阴/少阳）</text>
          <text x="290" y="180" fill="#334155" font-size="11.2">• 心包经：戌时 19–21点 ｜ 原:大陵 络:内关</text>
          <text x="290" y="200" fill="#334155" font-size="11.2">• 三焦经：亥时 21–23点 ｜ 原:阳池 络:外关</text>
          <text x="290" y="224" fill="#9d174d" font-size="11" font-weight="700">主治战略：胸闷胃呕、偏头痛耳鸣、气机水道</text>

          <rect x="556" y="128" width="264" height="114" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="1.6"/>
          <rect x="556" y="128" width="264" height="30" rx="10" fill="#ecfdf5"/>
          <text x="688" y="148" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="800">⑥ 木 · 肝 ⇄ 胆（足厥阴/少阳）</text>
          <text x="568" y="180" fill="#334155" font-size="11.2">• 胆经：子时 23–01点 ｜ 原:丘墟 络:光明</text>
          <text x="568" y="200" fill="#334155" font-size="11.2">• 肝经：丑时 01–03点 ｜ 原:太冲 络:蠡沟</text>
          <text x="568" y="224" fill="#14532d" font-size="11" font-weight="700">主治战略：情志疏泄、巅顶偏头痛、胁痛筋骨</text>
        </g>
      </g>
    </svg>`
  },

  // 47. 王琦院士中医九种体质九宫格全谱图
  'tcm-nine-constitutions': {
    title: '治未病核心：中医九种体质（平和 × 八大偏颇）辨识特征与调养总图',
    caption: '人群体质决定发病倾向与药食宜忌；除 1 种平和质外，8 种偏颇体质可单独或兼夹出现（如常见的阳虚夹痰湿、气郁夹血瘀），辨体施养事半功倍！',
    svg: `<svg viewBox="0 0 860 326" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="326" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 16)">
          <!-- 行1 -->
          <rect x="0" y="0" width="264" height="90" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
          <text x="12" y="22" fill="#14532d" font-size="13" font-weight="800">① 平和质（阴阳气血调和 · 理想型）</text>
          <text x="12" y="42" fill="#334155" font-size="11">特征：面色润泽、精力充沛、耐寒热、舌淡红</text>
          <text x="12" y="60" fill="#15803d" font-size="11" font-weight="700">调养：顺应四时节气、饮食有节、八段锦维持</text>
          <text x="12" y="78" fill="#64748b" font-size="10.5">忌过度进补或熬夜耗伤平衡</text>

          <rect x="278" y="0" width="264" height="90" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
          <text x="290" y="22" fill="#92400e" font-size="13" font-weight="800">② 气虚质（元气不足 · 易累易感冒）</text>
          <text x="290" y="42" fill="#334155" font-size="11">特征：语声低微、动则自汗、舌淡胖边有齿痕</text>
          <text x="290" y="60" fill="#b45309" font-size="11" font-weight="700">调养：黄芪山药粥 · 玉屏风散 · 灸足三里/气海</text>
          <text x="290" y="78" fill="#64748b" font-size="10.5">忌大汗剧烈运动与过度生冷耗气</text>

          <rect x="556" y="0" width="264" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="568" y="22" fill="#1e3a8a" font-size="13" font-weight="800">③ 阳虚质（火力不足 · 手脚冰凉）</text>
          <text x="568" y="42" fill="#334155" font-size="11">特征：畏寒喜热饮、易便溏夜尿、舌淡胖苔白滑</text>
          <text x="568" y="60" fill="#1d4ed8" font-size="11" font-weight="700">调养：当归生姜羊肉 · 肾气丸 · 督脉灸/三伏灸</text>
          <text x="568" y="78" fill="#64748b" font-size="10.5">忌冷饮绿茶苦寒凉茶、护腰腹与足底</text>

          <!-- 行2 -->
          <rect x="0" y="102" width="264" height="90" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="12" y="124" fill="#991b1b" font-size="13" font-weight="800">④ 阴虚质（津液亏虚 · 干瘦虚火）</text>
          <text x="12" y="144" fill="#334155" font-size="11">特征：手足心热、口干咽燥、大便干、舌红少苔</text>
          <text x="12" y="162" fill="#b91c1c" font-size="11" font-weight="700">调养：沙参麦冬银耳 · 六味地黄 · 揉太溪/照海</text>
          <text x="12" y="180" fill="#64748b" font-size="10.5">忌熬夜烧烤火锅辣椒，静养少剧汗</text>

          <rect x="278" y="102" width="264" height="90" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/>
          <text x="290" y="124" fill="#115e59" font-size="13" font-weight="800">⑤ 痰湿质（水湿停聚 · 腹肥困重）</text>
          <text x="290" y="144" fill="#334155" font-size="11">特征：腹部肥满松软、面部油腻、痰多苔厚腻</text>
          <text x="290" y="162" fill="#0f766e" font-size="11" font-weight="700">调养：陈皮茯苓薏米 · 苓桂术甘 · 拍丰隆/阴陵泉</text>
          <text x="290" y="180" fill="#64748b" font-size="10.5">戒甜饮肥甘宵夜，坚持快走微汗排湿</text>

          <rect x="556" y="102" width="264" height="90" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
          <text x="568" y="124" fill="#9a3412" font-size="13" font-weight="800">⑥ 湿热质（湿热郁蒸 · 痘油口苦）</text>
          <text x="568" y="144" fill="#334155" font-size="11">特征：满面油光痤疮、口苦口臭、大便黏滞苔黄腻</text>
          <text x="568" y="162" fill="#c2410c" font-size="11" font-weight="700">调养：绿豆赤小豆冬瓜 · 甘露消毒 · 按曲池/内庭</text>
          <text x="568" y="180" fill="#64748b" font-size="10.5">忌烟酒辛辣油炸、防痛风脂肪肝</text>

          <!-- 行3 -->
          <rect x="0" y="204" width="264" height="90" rx="10" fill="#fdf2f8" stroke="#be185d" stroke-width="1.5"/>
          <text x="12" y="226" fill="#9d174d" font-size="13" font-weight="800">⑦ 血瘀质（血行不畅 · 暗斑痛经）</text>
          <text x="12" y="246" fill="#334155" font-size="11">特征：肤色晦暗黑眼圈、痛经血块、舌紫暗络怒张</text>
          <text x="12" y="264" fill="#be185d" font-size="11" font-weight="700">调养：山楂玫瑰丹参茶 · 桂枝茯苓 · 按血海/三阴交</text>
          <text x="12" y="282" fill="#64748b" font-size="10.5">防心脑血管与肌瘤结节，多温通运动</text>

          <rect x="278" y="204" width="264" height="90" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="290" y="226" fill="#5b21b6" font-size="13" font-weight="800">⑧ 气郁质（肝气郁结 · 敏感叹气）</text>
          <text x="290" y="246" fill="#334155" font-size="11">特征：胸胁胀满善太息、咽中异物感、多虑失眠</text>
          <text x="290" y="264" fill="#6d28d9" font-size="11" font-weight="700">调养：玫瑰佛手茶 · 逍遥/四逆散 · 推太冲膻中</text>
          <text x="290" y="282" fill="#64748b" font-size="10.5">多户外社交大笑宣泄，护甲状腺与乳腺</text>

          <rect x="556" y="204" width="264" height="90" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
          <text x="568" y="226" fill="#0f172a" font-size="13" font-weight="800">⑨ 特禀质（先天过敏 · 易鼻炎荨麻疹）</text>
          <text x="568" y="246" fill="#334155" font-size="11">特征：无感冒也狂打喷嚏、换季哮喘/湿疹/过敏</text>
          <text x="568" y="264" fill="#334155" font-size="11" font-weight="700">调养：玉屏风散合消风散 · 灸迎香/风池/足三里</text>
          <text x="568" y="282" fill="#64748b" font-size="10.5">远离尘螨花粉海鲜发物，健脾益肺固表</text>
        </g>
      </g>
    </svg>`
  },

  // 48. 二十四节气四时气机与养生要穴食养全景图
  'tcm-24-solar-terms': {
    title: '《素问·四气调神》实践：二十四节气四时养生、食疗与经络灸法全年图',
    caption: '春生、夏长、秋收、冬藏；每逢节气交接前三天至后三天是人体气机转化节点，顺时食养与艾灸关键穴位（三伏灸/冬至灸）可事半功倍！',
    svg: `<svg viewBox="0 0 860 304" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="304" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 18)">
          <!-- 春 -->
          <rect x="0" y="0" width="196" height="236" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
          <rect x="0" y="0" width="196" height="36" rx="10" fill="#16a34a"/>
          <text x="98" y="23" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">春 · 发陈（养肝升阳）</text>
          <text x="12" y="58" fill="#14532d" font-size="11" font-weight="700">立春·雨水·惊蛰·春分·清明·谷雨</text>
          <text x="12" y="84" fill="#334155" font-size="11">• 作息：夜卧早起，广步于庭</text>
          <text x="12" y="106" fill="#334155" font-size="11">• 食养：省酸增甘（韭菜/芽菜</text>
          <text x="12" y="122" fill="#334155" font-size="11">  山药/大枣/玫瑰菊花茶）</text>
          <text x="12" y="148" fill="#15803d" font-size="11" font-weight="700">• 要穴：太冲·期门·风池·胆经</text>
          <text x="12" y="176" fill="#b45309" font-size="10.8">• 防病：春捂防风寒、过敏鼻炎</text>
          <text x="12" y="194" fill="#b45309" font-size="10.8">  与血压波动、情绪焦躁</text>

          <!-- 夏 -->
          <rect x="208" y="0" width="196" height="236" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <rect x="208" y="0" width="196" height="36" rx="10" fill="#dc2626"/>
          <text x="306" y="23" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">夏 · 蕃秀（养心祛湿）</text>
          <text x="220" y="58" fill="#991b1b" font-size="11" font-weight="700">立夏·小满·芒种·夏至·小暑·大暑</text>
          <text x="220" y="84" fill="#334155" font-size="11">• 作息：夜卧早起，小憩子午觉</text>
          <text x="220" y="106" fill="#334155" font-size="11">• 食养：清心健脾（莲子/绿豆</text>
          <text x="220" y="122" fill="#334155" font-size="11">  冬瓜/乌梅酸梅汤/姜枣防空调）</text>
          <text x="220" y="148" fill="#b91c1c" font-size="11" font-weight="700">• 要穴：内关·神门·阴陵泉·大椎</text>
          <text x="220" y="176" fill="#b45309" font-size="10.8">• 特色：三伏贴/三伏灸冬病夏治</text>
          <text x="220" y="194" fill="#b45309" font-size="10.8">  忌狂灌冰饮伤脾胃阳气</text>

          <!-- 秋 -->
          <rect x="416" y="0" width="196" height="236" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <rect x="416" y="0" width="196" height="36" rx="10" fill="#d97706"/>
          <text x="514" y="23" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">秋 · 容平（润肺收敛）</text>
          <text x="428" y="58" fill="#92400e" font-size="11" font-weight="700">立秋·处暑·白露·秋分·寒露·霜降</text>
          <text x="428" y="84" fill="#334155" font-size="11">• 作息：早卧早起，收敛神气</text>
          <text x="428" y="106" fill="#334155" font-size="11">• 食养：增酸减辛润燥（雪梨</text>
          <text x="428" y="122" fill="#334155" font-size="11">  百合/银耳/玉竹/蜂蜜黑芝麻）</text>
          <text x="428" y="148" fill="#b45309" font-size="11" font-weight="700">• 要穴：太渊·列缺·尺泽·迎香</text>
          <text x="428" y="176" fill="#b45309" font-size="10.8">• 防病：秋燥干咳鼻干、皮肤痒</text>
          <text x="428" y="194" fill="#b45309" font-size="10.8">  与悲秋情绪低落</text>

          <!-- 冬 -->
          <rect x="624" y="0" width="196" height="236" rx="10" fill="#eff6ff" stroke="#1e40af" stroke-width="1.6"/>
          <rect x="624" y="0" width="196" height="36" rx="10" fill="#1e40af"/>
          <text x="722" y="23" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">冬 · 闭藏（藏精补肾）</text>
          <text x="636" y="58" fill="#1e3a8a" font-size="11" font-weight="700">立冬·小雪·大雪·冬至·小寒·大寒</text>
          <text x="636" y="84" fill="#334155" font-size="11">• 作息：早卧晚起，必待日光</text>
          <text x="636" y="106" fill="#334155" font-size="11">• 食养：温补封藏（当归羊肉</text>
          <text x="636" y="122" fill="#334155" font-size="11">  黑豆核桃/冬季定制滋补膏方）</text>
          <text x="636" y="148" fill="#1d4ed8" font-size="11" font-weight="700">• 要穴：关元·肾俞·命门·涌泉</text>
          <text x="636" y="176" fill="#b91c1c" font-size="10.8">• 特色：冬至一阳生三九温灸</text>
          <text x="636" y="194" fill="#b91c1c" font-size="10.8">  严防心梗脑卒中清晨高发！</text>
        </g>

        <rect x="20" y="264" width="820" height="26" rx="6" fill="#ffffff" stroke="#d6cfc2"/>
        <text x="430" y="281" text-anchor="middle" fill="#1b4332" font-size="11.5" font-weight="800">四季通法：立春/立夏/立秋/立冬前 18 天为“脾旺土寄”之时，健脾和胃（四神汤/足三里）可平稳换季少生病！</text>
      </g>
    </svg>`
  },

  // 49. 传统导引绝学：八段锦全八式动作与靶向经络脏腑速查图
  'tcm-baduanjin-guide': {
    title: '传统导引第一功法：健身气功《八段锦》全八式呼吸引导与经络脏腑效应图',
    caption: '八段锦动作柔和连绵、松紧结合、动静相兼，12 分钟即可完整牵拉十二正经与督任二脉，是现代久坐族与慢病康复最安全的传统导引处方。',
    svg: `<svg viewBox="0 0 860 286" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="286" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 16)">
          <!-- 上排 1-4 -->
          <rect x="0" y="0" width="196" height="118" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="1.5"/>
          <text x="12" y="23" fill="#14532d" font-size="12.5" font-weight="800">第一式 · 两手托天理三焦</text>
          <text x="12" y="44" fill="#047857" font-size="11" font-weight="700">靶向：三焦经 · 胸腹脊柱</text>
          <text x="12" y="64" fill="#334155" font-size="10.8">• 上托吸气拔伸、下落呼气松沉</text>
          <text x="12" y="82" fill="#334155" font-size="10.8">• 效用：畅通上中下三焦气血</text>
          <text x="12" y="100" fill="#64748b" font-size="10.5">缓解久坐颈肩僵硬、提振精神</text>

          <rect x="208" y="0" width="196" height="118" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.5"/>
          <text x="220" y="23" fill="#92400e" font-size="12.5" font-weight="800">第二式 · 左右开弓似射雕</text>
          <text x="220" y="44" fill="#b45309" font-size="11" font-weight="700">靶向：肺经 · 大肠经 · 肩背</text>
          <text x="220" y="64" fill="#334155" font-size="10.8">• 马步开弓拉满、八字掌翘食指</text>
          <text x="220" y="82" fill="#334155" font-size="10.8">• 效用：扩胸展肩宣肺益宗气</text>
          <text x="220" y="100" fill="#64748b" font-size="10.5">改善圆肩驼背、增强肺活量</text>

          <rect x="416" y="0" width="196" height="118" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
          <text x="428" y="23" fill="#92400e" font-size="12.5" font-weight="800">第三式 · 调理脾胃须单举</text>
          <text x="428" y="44" fill="#d97706" font-size="11" font-weight="700">靶向：脾经 · 胃经 · 肝胆</text>
          <text x="428" y="64" fill="#334155" font-size="10.8">• 一手上撑一手下按对拉腹腔</text>
          <text x="428" y="82" fill="#334155" font-size="10.8">• 效用：升脾清降胃浊促运化</text>
          <text x="428" y="100" fill="#64748b" font-size="10.5">改善胃胀消化不良与胁肋郁滞</text>

          <rect x="624" y="0" width="196" height="118" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="636" y="23" fill="#1e3a8a" font-size="12.5" font-weight="800">第四式 · 五劳七伤往后瞧</text>
          <text x="636" y="44" fill="#1d4ed8" font-size="11" font-weight="700">靶向：督脉 · 颈胸椎 · 脑腑</text>
          <text x="636" y="64" fill="#334155" font-size="10.8">• 展臂旋掌沉肩、转头目视后方</text>
          <text x="636" y="82" fill="#334155" font-size="10.8">• 效用：刺激大椎疏泄脏腑劳损</text>
          <text x="636" y="100" fill="#64748b" font-size="10.5">改善眼疲劳、低头族颈椎酸紧</text>

          <!-- 下排 5-8 -->
          <rect x="0" y="132" width="196" height="118" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
          <text x="12" y="155" fill="#991b1b" font-size="12.5" font-weight="800">第五式 · 摇头摆尾去心火</text>
          <text x="12" y="176" fill="#b91c1c" font-size="11" font-weight="700">靶向：心经 · 肾经 · 脊柱侧屈</text>
          <text x="12" y="196" fill="#334155" font-size="10.8">• 宽马步俯身旋脊、尾闾摆动</text>
          <text x="12" y="214" fill="#334155" font-size="10.8">• 效用：交通心肾、清降虚烦火</text>
          <text x="12" y="232" fill="#64748b" font-size="10.5">改善熬夜心烦口疮与下肢无力</text>

          <rect x="208" y="132" width="196" height="118" rx="10" fill="#ffffff" stroke="#1e40af" stroke-width="1.5"/>
          <text x="220" y="155" fill="#1e3a8a" font-size="12.5" font-weight="800">第六式 · 两手攀足固肾腰</text>
          <text x="220" y="176" fill="#1d4ed8" font-size="11" font-weight="700">靶向：膀胱经 · 肾经 · 督脉</text>
          <text x="220" y="196" fill="#334155" font-size="10.8">• 摩运命门腰骶沿腿后摸足背</text>
          <text x="220" y="214" fill="#334155" font-size="10.8">• 效用：拉通后表筋膜强腰益肾</text>
          <text x="220" y="232" fill="#b91c1c" font-size="10.5">⚠ 高血压/急性腰突切勿过度低头</text>

          <rect x="416" y="132" width="196" height="118" rx="10" fill="#ffffff" stroke="#166534" stroke-width="1.5"/>
          <text x="428" y="155" fill="#14532d" font-size="12.5" font-weight="800">第七式 · 攒拳怒目增气力</text>
          <text x="428" y="176" fill="#15803d" font-size="11" font-weight="700">靶向：肝经（开窍于目主筋）</text>
          <text x="428" y="196" fill="#334155" font-size="10.8">• 瞪目冲拳旋腕、十趾抓地生力</text>
          <text x="428" y="214" fill="#334155" font-size="10.8">• 效用：疏泄肝气、强健筋骨力</text>
          <text x="428" y="232" fill="#64748b" font-size="10.5">缓解气郁胸闷与四肢倦怠乏力</text>

          <rect x="624" y="132" width="196" height="118" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="636" y="155" fill="#5b21b6" font-size="12.5" font-weight="800">第八式 · 背后七颠百病消</text>
          <text x="636" y="176" fill="#6d28d9" font-size="11" font-weight="700">靶向：足底涌泉 · 脊柱微震</text>
          <text x="636" y="196" fill="#334155" font-size="10.8">• 提踵立定吸气、轻落颠足呼气</text>
          <text x="636" y="214" fill="#334155" font-size="10.8">• 效用：轻震通督脉、收功归元</text>
          <text x="636" y="232" fill="#64748b" font-size="10.5">促下肢静脉回流，切忌重摔震脑</text>
        </g>
      </g>
    </svg>`
  },

  // 50. 仲景经方经典合方配伍黄金矩阵图
  'tcm-hefang-matrix': {
    title: '经方进阶秘钥：十大最高频仲景“经典合方”复合病机与专病靶点图',
    caption: '临床杂病多为多经合病、寒热错杂或气血水同病；两首经典经方按“去重留精、主次分明”合用，可精准击中复杂现代慢病！',
    svg: `<svg viewBox="0 0 860 318" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="318" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 16)">
          <!-- 左列 1-5 -->
          <rect x="0" y="0" width="402" height="50" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.4"/>
          <text x="12" y="20" fill="#92400e" font-size="12.5" font-weight="800">① 柴胡桂枝干姜汤 ＋ 当归芍药散</text>
          <text x="12" y="39" fill="#334155" font-size="11">上热口干失眠 ＋ 下寒便溏 ＋ 血虚水停 → 桥本甲减/更年期/顽固失眠</text>

          <rect x="0" y="58" width="402" height="50" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
          <text x="12" y="78" fill="#991b1b" font-size="12.5" font-weight="800">② 大柴胡汤 ＋ 桂枝茯苓丸</text>
          <text x="12" y="97" fill="#334155" font-size="11">少阳阳明郁实 ＋ 下焦瘀血腹实满 → 肥胖三高/重度脂肪肝/胆结石</text>

          <rect x="0" y="116" width="402" height="50" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.4"/>
          <text x="12" y="136" fill="#115e59" font-size="12.5" font-weight="800">③ 小柴胡汤 ＋ 五苓散（柴苓汤）</text>
          <text x="12" y="155" fill="#334155" font-size="11">少阳枢机不利 ＋ 膀胱水湿停蓄 → 病毒发热呕泻/肾炎水肿/梅尼埃眩晕</text>

          <rect x="0" y="174" width="402" height="50" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.4"/>
          <text x="12" y="194" fill="#5b21b6" font-size="12.5" font-weight="800">④ 小柴胡汤 ＋ 半夏厚朴汤（柴朴汤）</text>
          <text x="12" y="213" fill="#334155" font-size="11">肝胆郁热 ＋ 咽喉痰气互结梅核气 → 焦虑躯体化/支气管哮喘/反流咽炎</text>

          <rect x="0" y="232" width="402" height="50" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
          <text x="12" y="252" fill="#1e3a8a" font-size="12.5" font-weight="800">⑤ 半夏泻心汤 ＋ 旋覆代赭汤</text>
          <text x="12" y="271" fill="#334155" font-size="11">中焦寒热错杂痞满 ＋ 胃气上逆噫气 → 顽固反流性食管炎/化疗恶心呕吐</text>

          <!-- 右列 6-10 -->
          <rect x="418" y="0" width="402" height="50" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.4"/>
          <text x="430" y="20" fill="#14532d" font-size="12.5" font-weight="800">⑥ 麻杏石甘汤 ＋ 千金苇茎汤</text>
          <text x="430" y="39" fill="#334155" font-size="11">肺热壅盛喘咳 ＋ 痰瘀热毒蕴肺 → 重度肺炎恢复/慢阻肺黄痰/肺脓肿协同</text>

          <rect x="418" y="58" width="402" height="50" rx="8" fill="#ffffff" stroke="#1e40af" stroke-width="1.4"/>
          <text x="430" y="78" fill="#1e3a8a" font-size="12.5" font-weight="800">⑦ 真武汤 ＋ 桂枝茯苓丸</text>
          <text x="430" y="97" fill="#334155" font-size="11">肾阳虚寒水泛 ＋ 血瘀暗紫水肿 → 慢性心衰畏寒浮肿/慢性肾病下肢肿</text>

          <rect x="418" y="116" width="402" height="50" rx="8" fill="#ffffff" stroke="#be185d" stroke-width="1.4"/>
          <text x="430" y="136" fill="#9d174d" font-size="12.5" font-weight="800">⑧ 温经汤 ＋ 桂枝茯苓丸</text>
          <text x="430" y="155" fill="#334155" font-size="11">冲任虚寒唇干 ＋ 胞宫瘀血癥块 → 子宫肌瘤/腺肌病剧烈痛经/寒瘀不孕</text>

          <rect x="418" y="174" width="402" height="50" rx="8" fill="#ffffff" stroke="#ea580c" stroke-width="1.4"/>
          <text x="430" y="194" fill="#9a3412" font-size="12.5" font-weight="800">⑨ 麻黄附子细辛汤 ＋ 桂枝汤/小青龙</text>
          <text x="430" y="213" fill="#334155" font-size="11">少阴阳虚外感寒邪 ＋ 肺寒清涕 → 高龄嗜睡低热感冒/重度过敏性鼻炎</text>

          <rect x="418" y="232" width="402" height="50" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
          <text x="430" y="252" fill="#92400e" font-size="12.5" font-weight="800">⑩ 乌梅丸 ＋ 半夏泻心汤</text>
          <text x="430" y="271" fill="#334155" font-size="11">厥阴上热下寒极度错杂 ＋ 久泻口疮 → 溃疡性结肠炎/顽固复发口疮失眠</text>
        </g>
      </g>
    </svg>`
  },

  // 51. 西医慢病管理核心达标靶值总览图（血压/血糖/血脂/尿酸/肾功）
  'west-chronic-targets': {
    title: '单病种临床指南总览：五大高频慢病核心达标靶值与一线基石药物图谱',
    caption: '慢病长期管理的核心不是“吃药就行”，而是“监测达标（Treat-to-Target）”；不同合并症与年龄人群靶值存在分层差异，务必结合医师定期复评！',
    svg: `<svg viewBox="0 0 860 286" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="286" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <g transform="translate(20, 18)">
          <rect x="0" y="0" width="154" height="248" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <rect x="0" y="0" width="154" height="38" rx="10" fill="#dc2626"/>
          <text x="77" y="24" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">① 高血压达标</text>
          <text x="77" y="64" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="900">&lt; 130/80</text>
          <text x="77" y="80" text-anchor="middle" fill="#7f1d1d" font-size="10.5">mmHg（一般可耐受）</text>
          <line x1="12" y1="94" x2="142" y2="94" stroke="#fecaca"/>
          <text x="12" y="114" fill="#334155" font-size="10.8">• 高龄衰弱：&lt;140/90</text>
          <text x="12" y="134" fill="#334155" font-size="10.8">• 家庭自测：&lt;135/85</text>
          <text x="12" y="160" fill="#991b1b" font-size="11" font-weight="700">一线基石：A+C / A+D</text>
          <text x="12" y="178" fill="#475569" font-size="10.5">沙坦/普利 + 地平/噻嗪</text>
          <text x="12" y="210" fill="#dc2626" font-size="10.5" font-weight="700">红线：严禁 ACEI+ARB</text>
          <text x="12" y="228" fill="#475569" font-size="10.5">每日限盐 &lt; 5g</text>

          <rect x="166" y="0" width="154" height="248" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
          <rect x="166" y="0" width="154" height="38" rx="10" fill="#d97706"/>
          <text x="243" y="24" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">② 2型糖尿病</text>
          <text x="243" y="64" text-anchor="middle" fill="#92400e" font-size="14" font-weight="900">HbA1c &lt; 7.0%</text>
          <text x="243" y="80" text-anchor="middle" fill="#78350f" font-size="10.5">空腹 4.4–7.0 mmol/L</text>
          <line x1="178" y1="94" x2="308" y2="94" stroke="#fde68a"/>
          <text x="178" y="114" fill="#334155" font-size="10.8">• 餐后2h：&lt; 10.0</text>
          <text x="178" y="134" fill="#334155" font-size="10.8">• CGM TIR：&gt; 70%</text>
          <text x="178" y="160" fill="#92400e" font-size="11" font-weight="700">心肾保护：SGLT2i</text>
          <text x="178" y="178" fill="#475569" font-size="10.5">二甲双胍 + 列净/司美</text>
          <text x="178" y="210" fill="#b45309" font-size="10.5" font-weight="700">年检：眼底/UACR/足</text>
          <text x="178" y="228" fill="#475569" font-size="10.5">防低血糖 &lt;3.9 15-15法</text>

          <rect x="332" y="0" width="154" height="248" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <rect x="332" y="0" width="154" height="38" rx="10" fill="#2563eb"/>
          <text x="409" y="24" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">③ 血脂 LDL-C</text>
          <text x="409" y="64" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="900">&lt; 1.8 / 1.4</text>
          <text x="409" y="80" text-anchor="middle" fill="#1e40af" font-size="10.5">极高危&lt;1.8 / 超高危&lt;1.4</text>
          <line x1="344" y1="94" x2="474" y2="94" stroke="#bfdbfe"/>
          <text x="344" y="114" fill="#334155" font-size="10.8">• 普通低危：&lt; 3.4</text>
          <text x="344" y="134" fill="#334155" font-size="10.8">• 中高危：&lt; 2.6</text>
          <text x="344" y="160" fill="#1e3a8a" font-size="11" font-weight="700">三阶梯：他汀→依折</text>
          <text x="344" y="178" fill="#475569" font-size="10.5">→ PCSK9抑制剂/针剂</text>
          <text x="344" y="210" fill="#1d4ed8" font-size="10.5" font-weight="700">监测：4–8周 ALT/CK</text>
          <text x="344" y="228" fill="#475569" font-size="10.5">TG ≥5.6 急降防胰腺炎</text>

          <rect x="498" y="0" width="154" height="248" rx="10" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.6"/>
          <rect x="498" y="0" width="154" height="38" rx="10" fill="#0d9488"/>
          <text x="575" y="24" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">④ 尿酸痛风</text>
          <text x="575" y="64" text-anchor="middle" fill="#115e59" font-size="14" font-weight="900">&lt; 360 / 300</text>
          <text x="575" y="80" text-anchor="middle" fill="#0f766e" font-size="10.5">μmol/L（有痛风石&lt;300）</text>
          <line x1="510" y1="94" x2="640" y2="94" stroke="#99f6e4"/>
          <text x="510" y="114" fill="#334155" font-size="10.8">• 急性期：只抗炎止痛</text>
          <text x="510" y="134" fill="#334155" font-size="10.8">  秋水仙碱/NSAIDs</text>
          <text x="510" y="160" fill="#115e59" font-size="11" font-weight="700">降酸：非布司他/别嘌醇</text>
          <text x="510" y="178" fill="#475569" font-size="10.5">苯溴马隆（无结石肾好）</text>
          <text x="510" y="210" fill="#b91c1c" font-size="10.5" font-weight="700">别嘌醇查 HLA-B*5801</text>
          <text x="510" y="228" fill="#475569" font-size="10.5">忌啤酒果糖内脏浓汤</text>

          <rect x="664" y="0" width="156" height="248" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
          <rect x="664" y="0" width="156" height="38" rx="10" fill="#7c3aed"/>
          <text x="742" y="24" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">⑤ 甲功与心衰</text>
          <text x="742" y="64" text-anchor="middle" fill="#5b21b6" font-size="13.5" font-weight="900">甲减 TSH 达标</text>
          <text x="742" y="80" text-anchor="middle" fill="#6d28d9" font-size="10.5">早孕期 TSH 严控 &lt;2.5</text>
          <line x1="676" y1="94" x2="808" y2="94" stroke="#ddd6fe"/>
          <text x="676" y="114" fill="#334155" font-size="10.8">• HFrEF 心衰新四联：</text>
          <text x="676" y="132" fill="#334155" font-size="10.8">  ARNI + β阻 + MRA</text>
          <text x="676" y="150" fill="#334155" font-size="10.8">  + SGLT2i 黄金组合</text>
          <text x="676" y="176" fill="#5b21b6" font-size="11" font-weight="700">L-T4 晨空腹水服</text>
          <text x="676" y="194" fill="#475569" font-size="10.5">4–6周复查精准微调</text>
          <text x="676" y="222" fill="#6d28d9" font-size="10.5" font-weight="700">心衰每日晨起称体重！</text>
        </g>
      </g>
    </svg>`
  },

  // 52. 妇幼医学：全孕期关键产检时间轴与妊娠高危红灯图
  'west-prenatal-timeline': {
    title: '妇幼全周期核心：全孕期关键产检里程碑（6周 → 40周）与紧急就医红灯',
    caption: '规范产检是母婴安全的最大防线；切记三大不可错过“时间窗”：NT（11–13⁺⁶周）、系统大排畸（20–24周）、75g OGTT 糖耐量（24–28周）！',
    svg: `<svg viewBox="0 0 860 286" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="286" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 主时间轴横线 -->
        <line x1="44" y1="118" x2="816" y2="118" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>

        <!-- 6 大产检里程碑节点 -->
        <g text-anchor="middle">
          <!-- 1 -->
          <circle cx="88" cy="118" r="10" fill="#0284c7" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="24" y="22" width="128" height="76" rx="8" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.4"/>
          <text x="88" y="42" fill="#0369a1" font-size="12" font-weight="800">6–8周 · 确认宫内</text>
          <text x="88" y="60" fill="#334155" font-size="10.5">B超见胎心胎芽</text>
          <text x="88" y="76" fill="#334155" font-size="10.5">排除宫外孕·查甲功</text>
          <text x="88" y="90" fill="#0284c7" font-size="10" font-weight="700">叶酸 0.4–0.8mg/d</text>

          <!-- 2 -->
          <circle cx="225" cy="118" r="10" fill="#0d9488" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="160" y="140" width="130" height="76" rx="8" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.4"/>
          <text x="225" y="160" fill="#0f766e" font-size="12" font-weight="800">11–13⁺⁶周 · NT建档</text>
          <text x="225" y="178" fill="#334155" font-size="10.5">NT &lt; 2.5mm 正常</text>
          <text x="225" y="194" fill="#334155" font-size="10.5">核对预产期·建产检档</text>
          <text x="225" y="208" fill="#0f766e" font-size="10" font-weight="700">必查首次血尿传染病</text>

          <!-- 3 -->
          <circle cx="362" cy="118" r="10" fill="#7c3aed" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="296" y="22" width="132" height="76" rx="8" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.4"/>
          <text x="362" y="42" fill="#5b21b6" font-size="12" font-weight="800">15–20周 · 染色体筛查</text>
          <text x="362" y="60" fill="#334155" font-size="10.5">中唐 / 无创DNA NIPT</text>
          <text x="362" y="76" fill="#334155" font-size="10.5">高龄/高危→羊水穿刺</text>
          <text x="362" y="90" fill="#6d28d9" font-size="10" font-weight="700">排查21/18/13三体</text>

          <!-- 4 -->
          <circle cx="498" cy="118" r="10" fill="#ea580c" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="432" y="140" width="132" height="76" rx="8" fill="#fff7ed" stroke="#fdba74" stroke-width="1.4"/>
          <text x="498" y="160" fill="#9a3412" font-size="12" font-weight="800">20–24周 · 系统大排畸</text>
          <text x="498" y="178" fill="#334155" font-size="10.5">三维/四维结构详查</text>
          <text x="498" y="194" fill="#334155" font-size="10.5">颅脑/心脏/脊柱/四肢</text>
          <text x="498" y="208" fill="#c2410c" font-size="10" font-weight="700">全孕期最关键B超！</text>

          <!-- 5 -->
          <circle cx="635" cy="118" r="10" fill="#d97706" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="568" y="22" width="134" height="76" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
          <text x="635" y="42" fill="#92400e" font-size="12" font-weight="800">24–28周 · OGTT 糖耐</text>
          <text x="635" y="60" fill="#334155" font-size="10.5">喝75g糖水测三点血糖</text>
          <text x="635" y="76" fill="#b45309" font-size="10.5" font-weight="700">阈值 5.1 / 10.0 / 8.5</text>
          <text x="635" y="90" fill="#78350f" font-size="10">任一达标即诊妊娠糖尿</text>

          <!-- 6 -->
          <circle cx="772" cy="118" r="10" fill="#15803d" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="706" y="140" width="132" height="76" rx="8" fill="#ecfdf5" stroke="#86efac" stroke-width="1.4"/>
          <text x="772" y="160" fill="#14532d" font-size="12" font-weight="800">32–40周 · 胎监与分娩</text>
          <text x="772" y="178" fill="#334155" font-size="10.5">32周起每周胎心监护</text>
          <text x="772" y="194" fill="#334155" font-size="10.5">36周查 GBS + 估体重</text>
          <text x="772" y="208" fill="#15803d" font-size="10" font-weight="700">每日自数胎动防缺氧</text>
        </g>

        <!-- 底部紧急红灯 -->
        <rect x="20" y="236" width="820" height="36" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
        <text x="430" y="259" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">🚨 孕期紧急就医红灯：阴道流血/流液（破水立即平卧垫高臀部）· 胎动骤减50% · 血压≥140/90伴头痛眼花上腹痛 · 规律剧烈宫缩！</text>
      </g>
    </svg>`
  },

  // 53. 运动医学：上交叉综合征（圆肩驼背）× 下交叉综合征（骨盆前倾）矫正图
  'west-posture-crossed': {
    title: '体态矫正生物力学：上交叉（头前引圆肩）× 下交叉（骨盆前倾）肌群失衡矩阵',
    caption: '不良体态的根源是“过紧缩短肌群”与“拉长无力肌群”呈对角线交叉失衡；矫正铁律永远是“先松解拉伸紧张肌，再强化激活薄弱肌”！',
    svg: `<svg viewBox="0 0 860 288" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="288" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 左侧：上交叉 -->
        <rect x="20" y="18" width="400" height="252" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
        <rect x="20" y="18" width="400" height="38" rx="12" fill="#1e3a8a"/>
        <text x="220" y="42" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">一、上交叉综合征（头前引 · 圆肩 · 含胸驼背）</text>

        <rect x="34" y="70" width="178" height="86" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="123" y="90" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">🔴 过紧缩短肌（先松解拉伸）</text>
        <text x="44" y="112" fill="#334155" font-size="11">• 前侧：胸大肌、胸小肌</text>
        <text x="44" y="130" fill="#334155" font-size="11">• 后上：上斜方肌、肩胛提肌</text>
        <text x="44" y="148" fill="#b91c1c" font-size="10.5">• 枕下肌群（易致紧张性头痛）</text>

        <rect x="228" y="70" width="178" height="86" rx="8" fill="#ecfdf5" stroke="#86efac"/>
        <text x="317" y="90" text-anchor="middle" fill="#14532d" font-size="12" font-weight="800">🟢 拉长无力肌（重点强化）</text>
        <text x="238" y="112" fill="#334155" font-size="11">• 前上：深层颈屈肌（收下巴）</text>
        <text x="238" y="130" fill="#334155" font-size="11">• 后下：中下斜方肌、菱形肌</text>
        <text x="238" y="148" fill="#15803d" font-size="10.5">• 前锯肌（稳定肩胛防翼状肩）</text>

        <rect x="34" y="168" width="372" height="88" rx="8" fill="#eff6ff"/>
        <text x="46" y="189" fill="#1e3a8a" font-size="12" font-weight="800">核心矫正三步处方（每日 10 分钟）：</text>
        <text x="46" y="209" fill="#334155" font-size="11">1. 门框拉伸胸大/胸小肌 30s×3组 + 泡沫轴松胸椎</text>
        <text x="46" y="227" fill="#334155" font-size="11">2. 靠墙收下巴（Chin Tuck）15次×3组激活深层颈屈肌</text>
        <text x="46" y="245" fill="#1d4ed8" font-size="11" font-weight="700">3. 弹力带面拉（Face Pull）与俯卧 Y-T-W 练下斜方</text>

        <!-- 右侧：下交叉 -->
        <rect x="440" y="18" width="400" height="252" rx="12" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
        <rect x="440" y="18" width="400" height="38" rx="12" fill="#0f766e"/>
        <text x="640" y="42" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">二、下交叉综合征（骨盆前倾 · 挺腹 · 慢性下腰痛）</text>

        <rect x="454" y="70" width="178" height="86" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="543" y="90" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">🔴 过紧缩短肌（先松解拉伸）</text>
        <text x="464" y="112" fill="#334155" font-size="11">• 前下：髂腰肌、股直肌</text>
        <text x="464" y="130" fill="#334155" font-size="11">• 后上：腰段竖脊肌、腰方肌</text>
        <text x="464" y="148" fill="#b91c1c" font-size="10.5">• 久坐导致屈髋肌极度挛缩</text>

        <rect x="648" y="70" width="178" height="86" rx="8" fill="#ecfdf5" stroke="#86efac"/>
        <text x="737" y="90" text-anchor="middle" fill="#14532d" font-size="12" font-weight="800">🟢 拉长无力肌（重点强化）</text>
        <text x="658" y="112" fill="#334155" font-size="11">• 前上：腹横肌、腹直肌</text>
        <text x="658" y="130" fill="#334155" font-size="11">• 后下：臀大肌、臀中肌</text>
        <text x="658" y="148" fill="#15803d" font-size="10.5">• 腘绳肌（辅助维持骨盆中立）</text>

        <rect x="454" y="168" width="372" height="88" rx="8" fill="#f0fdfa"/>
        <text x="466" y="189" fill="#0f766e" font-size="12" font-weight="800">核心矫正三步处方（每日 10 分钟）：</text>
        <text x="466" y="209" fill="#334155" font-size="11">1. 跪姿弓箭步骨盆后倾拉伸髂腰肌 每侧 45s×3组</text>
        <text x="466" y="227" fill="#334155" font-size="11">2. 仰卧死虫式（Dead Bug）保持腰贴地练深层腹横肌</text>
        <text x="466" y="245" fill="#0f766e" font-size="11" font-weight="700">3. 骨盆后倾臀桥 + 蚌式开合强臀肌，严防仰卧起坐代偿</text>
      </g>
    </svg>`
  },

  // 54. 睡眠医学：正常睡眠周期架构（N1-N2-N3-REM）与 CBT-I 五大黄金技术图
  'west-sleep-architecture': {
    title: '临床睡眠医学：夜间 90 分钟睡眠周期结构图（深睡 N3 / REM）× CBT-I 一线疗法',
    caption: '人类每晚经历 4–5 个约 90 分钟的睡眠周期：前半夜富含修复身体与清除脑内 β-淀粉样蛋白的 N3 深度睡眠，后半夜富含巩固记忆与情绪的 REM 梦境睡眠！',
    svg: `<svg viewBox="0 0 860 302" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="302" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 上半：睡眠周期阶梯波形 -->
        <rect x="20" y="16" width="820" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="36" y="38" fill="#0f172a" font-size="13" font-weight="800">整夜 8 小时睡眠分期图（Hypnogram：前半夜重 N3 深睡，后半夜重 REM 梦境）</text>
        <!-- Y 轴标签 -->
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="74" y="60" font-weight="700" fill="#dc2626">清醒 W</text>
          <text x="74" y="84" font-weight="700" fill="#d97706">REM 梦</text>
          <text x="74" y="108">浅睡 N1</text>
          <text x="74" y="132">中睡 N2</text>
          <text x="74" y="156" font-weight="700" fill="#4338ca">深睡 N3</text>
        </g>
        <!-- 网格线 -->
        <line x1="82" y1="56" x2="816" y2="56" stroke="#f1f5f9"/>
        <line x1="82" y1="80" x2="816" y2="80" stroke="#fef3c7"/>
        <line x1="82" y1="104" x2="816" y2="104" stroke="#f1f5f9"/>
        <line x1="82" y1="128" x2="816" y2="128" stroke="#f1f5f9"/>
        <line x1="82" y1="152" x2="816" y2="152" stroke="#e0e7ff"/>
        <!-- 睡眠周期曲线 -->
        <path d="M 86 56 L 106 56 L 116 104 L 136 128 L 154 152 L 222 152 L 236 128 L 252 80 L 278 80 L 290 128 L 312 152 L 368 152 L 386 128 L 406 80 L 448 80 L 462 128 L 486 152 L 516 152 L 532 128 L 552 80 L 608 80 L 622 128 L 672 128 L 692 80 L 766 80 L 784 104 L 800 56"
              fill="none" stroke="#1d4ed8" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- REM 高亮色块 -->
        <rect x="252" y="75" width="26" height="10" rx="3" fill="#f59e0b"/>
        <rect x="406" y="75" width="42" height="10" rx="3" fill="#f59e0b"/>
        <rect x="552" y="75" width="56" height="10" rx="3" fill="#f59e0b"/>
        <rect x="692" y="75" width="74" height="10" rx="3" fill="#f59e0b"/>

        <!-- 下半：CBT-I 慢性失眠一线非药物五大支柱 -->
        <g transform="translate(20, 184)">
          <rect x="0" y="0" width="156" height="102" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="78" y="22" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">① 刺激控制法</text>
          <text x="10" y="44" fill="#334155" font-size="10.5">• 床只用于睡觉与亲密</text>
          <text x="10" y="62" fill="#334155" font-size="10.5">• 躺超20分睡不着就起床</text>
          <text x="10" y="80" fill="#1d4ed8" font-size="10.5" font-weight="700">• 困倦再回床重建反射</text>

          <rect x="166" y="0" width="156" height="102" rx="9" fill="#ecfdf5" stroke="#16a34a"/>
          <text x="244" y="22" text-anchor="middle" fill="#14532d" font-size="12" font-weight="800">② 睡眠限制法</text>
          <text x="176" y="44" fill="#334155" font-size="10.5">• 拒绝醒着赖床凑小时</text>
          <text x="176" y="62" fill="#334155" font-size="10.5">• 短期压缩在床时长</text>
          <text x="176" y="80" fill="#15803d" font-size="10.5" font-weight="700">• 效率≥85%后渐延长</text>

          <rect x="332" y="0" width="156" height="102" rx="9" fill="#fffbeb" stroke="#d97706"/>
          <text x="410" y="22" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">③ 昼夜光照节律</text>
          <text x="342" y="44" fill="#334155" font-size="10.5">• 固定起床比早睡更重要</text>
          <text x="342" y="62" fill="#334155" font-size="10.5">• 晨晒20分太阳定生物钟</text>
          <text x="342" y="80" fill="#b45309" font-size="10.5" font-weight="700">• 午后14点后禁咖啡因</text>

          <rect x="498" y="0" width="156" height="102" rx="9" fill="#f5f3ff" stroke="#7c3aed"/>
          <text x="576" y="22" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="800">④ 认知焦虑重构</text>
          <text x="508" y="44" fill="#334155" font-size="10.5">• 破除“必须睡满8小时”</text>
          <text x="508" y="62" fill="#334155" font-size="10.5">• 绝不在半夜反复看表</text>
          <text x="508" y="80" fill="#6d28d9" font-size="10.5" font-weight="700">• 越用力逼睡越清醒</text>

          <rect x="664" y="0" width="156" height="102" rx="9" fill="#fef2f2" stroke="#dc2626"/>
          <text x="742" y="22" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">⑤ 排雷 OSA 与用药</text>
          <text x="674" y="44" fill="#334155" font-size="10.5">• 响鼾憋气必查睡眠PSG</text>
          <text x="674" y="62" fill="#334155" font-size="10.5">• 切忌拿饮酒助眠毁深睡</text>
          <text x="674" y="80" fill="#b91c1c" font-size="10.5" font-weight="700">• 助眠药须遵医嘱缓减</text>
        </g>
      </g>
    </svg>`
  },

  // 55. 精准肿瘤学：NGS 驱动基因靶向与免疫标志物临床决策树
  'west-precision-oncology': {
    title: '精准医学核心：肿瘤 NGS 基因检测驱动突变（靶向）× 免疫标志物临床决策树',
    caption: '现代肿瘤治疗已进入“分子分型时代”：先分清胚系突变（遗传家族风险）与体细胞突变（肿瘤靶点），匹配精准靶向/ADC/免疫疗法可大幅延长生存与提升生活质量！',
    svg: `<svg viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="300" rx="12" fill="#f8fafc"/>
      <g font-family="system-ui, sans-serif">
        <!-- 顶部入口 -->
        <rect x="230" y="14" width="400" height="44" rx="10" fill="#1e3a8a"/>
        <text x="430" y="34" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">组织活检（金标准）或液体活检 ctDNA → NGS 二代基因测序</text>
        <text x="430" y="50" text-anchor="middle" fill="#bfdbfe" font-size="10.8">严格区分 ACMG 致病突变 vs 意义未明 VUS（切忌把 VUS 当阳性过度治疗！）</text>

        <!-- 三大分支连线 -->
        <path d="M 430 58 L 430 74 M 150 74 L 710 74 M 150 74 L 150 90 M 430 74 L 430 90 M 710 74 L 710 90" stroke="#64748b" stroke-width="1.8" fill="none"/>

        <!-- 分支1：靶向驱动基因 -->
        <rect x="20" y="90" width="260" height="192" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
        <rect x="20" y="90" width="260" height="34" rx="10" fill="#eff6ff"/>
        <text x="150" y="112" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">① 明确驱动基因（精准靶向）</text>
        <text x="32" y="146" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#1d4ed8">EGFR</tspan> (肺癌)：奥希替尼（三代TKI）</text>
        <text x="32" y="168" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#1d4ed8">ALK / ROS1</tspan>：阿来替尼 / 洛拉替尼</text>
        <text x="32" y="190" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#1d4ed8">HER2</tspan> (乳/胃)：曲妥珠 / T-DXd ADC</text>
        <text x="32" y="212" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#1d4ed8">BRCA1/2</tspan>：奥拉帕利（PARP抑制剂）</text>
        <text x="32" y="234" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#1d4ed8">BRAF / KRAS G12C</tspan>：达拉非尼等</text>
        <text x="32" y="264" fill="#0f766e" font-size="10.8" font-weight="700">优势：高效低毒，耐药后可再活检换代</text>

        <!-- 分支2：免疫标志物 -->
        <rect x="300" y="90" width="260" height="192" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
        <rect x="300" y="90" width="260" height="34" rx="10" fill="#f0fdfa"/>
        <text x="430" y="112" text-anchor="middle" fill="#115e59" font-size="13" font-weight="800">② 免疫检查点标志物（PD-1/L1）</text>
        <text x="312" y="146" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#0f766e">MSI-H / dMMR</tspan>：跨癌种免疫特效</text>
        <text x="312" y="168" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#0f766e">PD-L1 高表达</tspan>：TPS ≥50% 单药免疫</text>
        <text x="312" y="190" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#0f766e">TMB-H</tspan>（高肿瘤突变负荷）：获益高</text>
        <text x="312" y="216" fill="#b45309" font-size="11" font-weight="700">⚠ 警惕免疫不良反应（irAEs）：</text>
        <text x="312" y="236" fill="#475569" font-size="10.8">免疫性肺炎、心肌炎、肝炎、甲减</text>
        <text x="312" y="264" fill="#991b1b" font-size="10.8" font-weight="700">EGFR/ALK 阳性肺癌慎盲目单用免疫！</text>

        <!-- 分支3：药物基因组学与遗传咨询 -->
        <rect x="580" y="90" width="260" height="192" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>
        <rect x="580" y="90" width="260" height="34" rx="10" fill="#f5f3ff"/>
        <text x="710" y="112" text-anchor="middle" fill="#5b21b6" font-size="13" font-weight="800">③ 药物基因 PGx &amp; 遗传咨询</text>
        <text x="592" y="146" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#6d28d9">CYP2C19 慢代谢</tspan>：氯吡格雷低效换药</text>
        <text x="592" y="168" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#6d28d9">HLA-B*5801 阳性</tspan>：禁用别嘌醇防剥脱</text>
        <text x="592" y="190" fill="#334155" font-size="11.2">• <tspan font-weight="800" fill="#6d28d9">UGT1A1 / DPYD</tspan>：预警化疗重度骨髓毒</text>
        <text x="592" y="216" fill="#5b21b6" font-size="11" font-weight="700">胚系致病突变（如 BRCA / Lynch）：</text>
        <text x="592" y="236" fill="#475569" font-size="10.8">建议一级亲属遗传咨询与提前早筛</text>
        <text x="592" y="264" fill="#15803d" font-size="10.8" font-weight="700">前沿突破：CAR-T · ADC · CRISPR</text>
      </g>
    </svg>`
  }
};
