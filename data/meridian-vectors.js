// 独立【经络腧穴交互总馆】专属矢量图谱库：十四正经逐经循行路径图（14幅）＋ 陈玉琴/吴清忠专图（2幅）= 16幅交互矢量图
window.MED_DATA = window.MED_DATA || {};

(function () {
  // 统一高颜值十四正经逐经循行流程图生成器（清晰标明起止、属络脏腑、子午流注、路径节点与五大核心要穴，零重叠零越界）
  function buildMeridianSvg(cfg) {
    const nodes = cfg.nodes; // 6 个关键循行/要穴节点: [{ title, sub, code, accent }]
    const xPositions = [78, 218, 358, 498, 638, 778];
    const yPositions = [118, 174, 118, 174, 118, 174];
    const pathD = xPositions.map((x, i) => `${i === 0 ? 'M' : 'L'} ${x} ${yPositions[i]}`).join(' ');

    return `<svg viewBox="0 0 860 288" xmlns="http://www.w3.org/2000/svg" class="med-svg">
      <rect width="860" height="288" rx="12" fill="#faf7f0"/>
      <g font-family="system-ui, sans-serif">
        <!-- 顶部经脉信息标题横栏 -->
        <rect x="18" y="14" width="824" height="44" rx="10" fill="${cfg.color}"/>
        <text x="34" y="41" fill="#ffffff" font-size="14.5" font-weight="800">${cfg.name}（${cfg.code} · 共 ${cfg.count} 穴）</text>
        <text x="826" y="41" text-anchor="end" fill="#fef9c3" font-size="12" font-weight="700">${cfg.meta}</text>

        <!-- 立体流注路径折线底轨 -->
        <path d="${pathD}" fill="none" stroke="${cfg.light}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${pathD}" fill="none" stroke="${cfg.color}" stroke-width="3" stroke-dasharray="7 4" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- 方向小箭头标记 -->
        ${[0, 1, 2, 3, 4].map((i) => {
          const mx = (xPositions[i] + xPositions[i + 1]) / 2;
          const my = (yPositions[i] + yPositions[i + 1]) / 2;
          return `<circle cx="${mx}" cy="${my}" r="10" fill="#ffffff" stroke="${cfg.color}" stroke-width="1.4"/><text x="${mx}" y="${my + 4}" text-anchor="middle" fill="${cfg.color}" font-size="11" font-weight="900">→</text>`;
        }).join('')}

        <!-- 6 个核心节点卡片与圆点 -->
        ${nodes.map((nd, i) => {
          const cx = xPositions[i];
          const cy = yPositions[i];
          const isTop = i % 2 === 0;
          const boxY = isTop ? 66 : 190;
          const boxX = Math.max(12, Math.min(712, cx - 68));
          const txtX = boxX + 68;
          const lineY1 = isTop ? boxY + 42 : boxY;
          const lineY2 = isTop ? cy - 8 : cy + 8;
          return `
            <line x1="${cx}" y1="${lineY1}" x2="${cx}" y2="${lineY2}" stroke="${cfg.color}" stroke-width="1.5"/>
            <circle cx="${cx}" cy="${cy}" r="8" fill="${nd.accent ? '#dc2626' : cfg.color}" stroke="#ffffff" stroke-width="2.5"/>
            <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="900">${i + 1}</text>
            <rect x="${boxX}" y="${boxY}" width="136" height="42" rx="8" fill="#ffffff" stroke="${nd.accent ? '#dc2626' : cfg.color}" stroke-width="${nd.accent ? '1.8' : '1.3'}"/>
            <text x="${txtX}" y="${boxY + 17}" text-anchor="middle" fill="${nd.accent ? '#991b1b' : '#1f2937'}" font-size="11.2" font-weight="800">${nd.title}</text>
            <text x="${txtX}" y="${boxY + 34}" text-anchor="middle" fill="#57534e" font-size="9.6">${nd.sub}</text>
          `;
        }).join('')}

        <!-- 底部特定穴精华条 -->
        <rect x="18" y="244" width="824" height="32" rx="8" fill="#ffffff" stroke="#dfd7c7"/>
        <text x="430" y="264" text-anchor="middle" fill="#44403c" font-size="11.5" font-weight="700">${cfg.footer}</text>
      </g>
    </svg>`;
  }

  const meridianConfigs = {
    LU: {
      code: 'LU', name: '手太阴肺经循行与核心要穴路径', count: 11, color: '#b45309', light: '#fef3c7',
      meta: '寅时 03–05点 · 属肺络大肠 · 从胸走手',
      nodes: [
        { title: '起于中焦→中府', sub: 'LU1 肺募穴·防气胸', accent: true },
        { title: '云门→侠白', sub: '上臂内侧前缘下行' },
        { title: '尺泽（合水）', sub: 'LU5 肘横纹·清肺泄热', accent: true },
        { title: '孔最（肺郄穴）', sub: 'LU6 急性咯血哮喘' },
        { title: '列缺→太渊', sub: 'LU7络通任·LU9原脉会', accent: true },
        { title: '鱼际→少商', sub: 'LU11井穴点刺利咽', accent: true }
      ],
      footer: '特定穴速记：原穴 太渊(LU9) ｜ 络穴 列缺(LU7·通任脉) ｜ 郄穴 孔最(LU6) ｜ 肺募 中府(LU1) ｜ 肺俞 BL13'
    },
    LI: {
      code: 'LI', name: '手阳明大肠经循行与核心要穴路径', count: 20, color: '#c2410c', light: '#ffedd5',
      meta: '卯时 05–07点 · 属大肠络肺 · 从手走头',
      nodes: [
        { title: '商阳（井金）', sub: 'LI1 食指端·咽痛退热' },
        { title: '合谷（大肠原）', sub: 'LI4 面口合谷收·孕禁', accent: true },
        { title: '阳溪→偏历', sub: 'LI6 络穴·通利水道' },
        { title: '手三里→曲池', sub: 'LI11合土·退高热降压', accent: true },
        { title: '臂臑→肩髃', sub: 'LI15 治肩周冻结要穴' },
        { title: '交人中→迎香', sub: 'LI20对侧鼻翼·通鼻窍', accent: true }
      ],
      footer: '特定穴速记：原穴 合谷(LI4) ｜ 络穴 偏历(LI6) ｜ 郄穴 温溜(LI7) ｜ 合穴 曲池(LI11) ｜ 下合 上巨虚(ST37)'
    },
    ST: {
      code: 'ST', name: '足阳明胃经循行与核心要穴路径', count: 45, color: '#d97706', light: '#fef3c7',
      meta: '辰时 07–09点 · 属胃络脾 · 从头走足',
      nodes: [
        { title: '承泣→四白→地仓', sub: 'ST1–ST4 面瘫眼病要区' },
        { title: '颊车→头维→人迎', sub: 'ST6/ST8/ST9 避颈动脉' },
        { title: '胸腹支→天枢', sub: 'ST25 大肠募·双向调便', accent: true },
        { title: '梁丘→犊鼻→足三里', sub: 'ST36 肚腹三里留·强壮', accent: true },
        { title: '上巨虚→丰隆', sub: 'ST40 络穴·化痰第一穴', accent: true },
        { title: '解溪→内庭→厉兑', sub: 'ST44清胃火·ST45井穴' }
      ],
      footer: '特定穴速记：合穴 足三里(ST36) ｜ 络穴 丰隆(ST40) ｜ 原穴 冲阳(ST42) ｜ 郄穴 梁丘(ST34) ｜ 胃募 中脘(CV12)'
    },
    SP: {
      code: 'SP', name: '足太阴脾经循行与核心要穴路径', count: 21, color: '#a16207', light: '#fef9c3',
      meta: '巳时 09–11点 · 属脾络胃 · 从足走腹胸',
      nodes: [
        { title: '隐白（井木）', sub: 'SP1 艾灸止崩漏要穴' },
        { title: '太白→公孙', sub: 'SP4 络穴通冲脉配内关', accent: true },
        { title: '三阴交（肝脾肾）', sub: 'SP6 妇科统血·孕禁针', accent: true },
        { title: '地机→阴陵泉', sub: 'SP8痛经·SP9健脾利湿', accent: true },
        { title: '血海（调血海）', sub: 'SP10 活血养血止痒', accent: true },
        { title: '入腹属脾→大包', sub: 'SP21 脾之大络统全身' }
      ],
      footer: '特定穴速记：原穴 太白(SP3) ｜ 络穴 公孙(SP4·通冲脉) ｜ 郄穴 地机(SP8) ｜ 合穴 阴陵泉(SP9) ｜ 脾募 章门(LR13)'
    },
    HT: {
      code: 'HT', name: '手少阴心经循行与核心要穴路径', count: 9, color: '#dc2626', light: '#fee2e2',
      meta: '午时 11–13点 · 属心络小肠 · 从胸走手',
      nodes: [
        { title: '极泉（腋窝顶点）', sub: 'HT1 弹拨理气·避腋动脉' },
        { title: '青灵→少海', sub: 'HT3 合水·交通心肾' },
        { title: '灵道→通里', sub: 'HT5 络穴·治暴喑心悸', accent: true },
        { title: '阴郄（心郄穴）', sub: 'HT6 治阴虚盗汗心痛', accent: true },
        { title: '神门（原/输土）', sub: 'HT7 安神助眠第一穴', accent: true },
        { title: '少府→少冲', sub: 'HT9 井穴点刺开窍醒神' }
      ],
      footer: '特定穴速记：原穴 神门(HT7) ｜ 络穴 通里(HT5) ｜ 郄穴 阴郄(HT6) ｜ 心募 巨阙(CV14) ｜ 心俞 BL15'
    },
    SI: {
      code: 'SI', name: '手太阳小肠经循行与核心要穴路径', count: 19, color: '#b91c1c', light: '#fee2e2',
      meta: '未时 13–15点 · 属小肠络心 · 从手走头',
      nodes: [
        { title: '少泽（井金）', sub: 'SI1 小指端·通乳退热' },
        { title: '后溪（通督脉）', sub: 'SI3 落枕急性腰痛神穴', accent: true },
        { title: '腕骨→养老', sub: 'SI6 郄穴·明目止肩腰急痛', accent: true },
        { title: '支正→小海', sub: 'SI7 络穴·治疣与神志' },
        { title: '天宗→肩井会大椎', sub: 'SI11 肩胛中心·理气通乳', accent: true },
        { title: '颧髎→听宫', sub: 'SI19 张口凹陷·耳鸣耳聋', accent: true }
      ],
      footer: '特定穴速记：输穴 后溪(SI3·通督脉) ｜ 原穴 腕骨(SI4) ｜ 郄穴 养老(SI6) ｜ 络穴 支正(SI7) ｜ 下合 下巨虚(ST39)'
    },
    BL: {
      code: 'BL', name: '足太阳膀胱经循行与核心要穴路径', count: 67, color: '#1d4ed8', light: '#dbeafe',
      meta: '申时 15–17点 · 属膀胱络肾 · 从头走足（全身67穴最长阳经）',
      nodes: [
        { title: '睛明→攒竹→天柱', sub: 'BL1避眼球·BL10护延髓' },
        { title: '大杼→肺心肝脾肾俞', sub: '第一侧线1.5寸·全调五脏', accent: true },
        { title: '膏肓→志室→八髎', sub: '第2侧线·胸背斜刺防气胸', accent: true },
        { title: '秩边→承扶→委中', sub: 'BL40 腰背委中求·刺络', accent: true },
        { title: '承山→飞扬→昆仑', sub: 'BL60 压心包先按引水下行', accent: true },
        { title: '申脉→束骨→至阴', sub: 'BL62通阳跷·BL67灸正胎位' }
      ],
      footer: '特定穴速记：八会骨会 大杼(BL11) · 血会 膈俞(BL17) ｜ 下合 委中(BL40) ｜ 通阳跷 申脉(BL62) ｜ 膀胱募 中极(CV3)'
    },
    KI: {
      code: 'KI', name: '足少阴肾经循行与核心要穴路径', count: 27, color: '#1e3a8a', light: '#dbeafe',
      meta: '酉时 17–19点 · 属肾络膀胱 · 从足走胸腹',
      nodes: [
        { title: '涌泉（井木）', sub: 'KI1 足心·引火归元醒神', accent: true },
        { title: '然谷→太溪（原穴）', sub: 'KI3 补肾滋阴第一要穴', accent: true },
        { title: '大钟→水泉→照海', sub: 'KI6 通阴跷·配列缺利咽眠', accent: true },
        { title: '复溜→交信→筑宾', sub: 'KI7 配合谷调控汗出', accent: true },
        { title: '阴谷→腹部0.5寸上行', sub: 'KI11–KI21 补肾调冲任' },
        { title: '步廊→俞府（胸部）', sub: 'KI22–KI27 斜刺防气胸' }
      ],
      footer: '特定穴速记：井穴 涌泉(KI1) ｜ 原穴 太溪(KI3) ｜ 通阴跷 照海(KI6) ｜ 经金 复溜(KI7) ｜ 肾募 京门(GB25)'
    },
    PC: {
      code: 'PC', name: '手厥阴心包经循行与陈玉琴/吴清忠压心包路径', count: 9, color: '#be185d', light: '#fce7f3',
      meta: '戌时 19–21点 · 属心包络三焦 · 从胸走手',
      nodes: [
        { title: '前置引水：昆仑+膻中', sub: '先通昆仑再静压膻中', accent: true },
        { title: '天池→天泉', sub: 'PC1 乳外1寸·斜刺防气胸' },
        { title: '曲泽（合水）', sub: 'PC3 肘窝·清心包实热' },
        { title: '郄门（心包郄）', sub: 'PC4 急症心悸胸痛必选', accent: true },
        { title: '间使→内关（通阴维）', sub: 'PC6 内关心胸胃·配公孙', accent: true },
        { title: '大陵→劳宫→中冲', sub: 'PC7原穴·PC9井穴急救' }
      ],
      footer: '陈玉琴/吴清忠要点：按压心包经重在静心慢压（昆仑→膻中→天池至中冲）排心包积水，配内关(PC6)护心减压！'
    },
    TE: {
      code: 'TE', name: '手少阳三焦经循行与核心要穴路径', count: 23, color: '#9d174d', light: '#fce7f3',
      meta: '亥时 21–23点 · 属三焦络心包 · 从手走头',
      nodes: [
        { title: '关冲→液门→中渚', sub: 'TE3 输木·耳鸣手指屈伸', accent: true },
        { title: '阳池（三焦原）', sub: 'TE4 腕背·调津液消渴' },
        { title: '外关（络·通阳维）', sub: 'TE5 配足临泣治偏头痛', accent: true },
        { title: '支沟（经火）', sub: 'TE6 治胁痛与便秘王牌', accent: true },
        { title: '天井→肩髎→翳风', sub: 'TE17 耳垂后·面瘫耳鸣', accent: true },
        { title: '角孙→耳门→丝竹空', sub: 'TE23 眉梢·眼睑偏头痛' }
      ],
      footer: '特定穴速记：原穴 阳池(TE4) ｜ 络穴 外关(TE5·通阳维) ｜ 郄穴 会宗(TE7) ｜ 下合 委阳(BL39) ｜ 三焦募 石门(CV5)'
    },
    GB: {
      code: 'GB', name: '足少阳胆经循行与陈玉琴/吴清忠“敲胆经”核心路径', count: 44, color: '#15803d', light: '#dcfce7',
      meta: '子时 23–01点 · 属胆络肝 · 从头走足（敲胆经主干）',
      nodes: [
        { title: '瞳子髎→听会→率谷', sub: 'GB1–GB19 少阳偏头痛区' },
        { title: '风池→肩井', sub: 'GB20避延髓·GB21孕禁防气胸', accent: true },
        { title: '日月→京门→带脉', sub: 'GB24胆募·GB25肾募' },
        { title: '敲胆经四点（大腿外侧）', sub: '环跳→风市→中渎→膝阳关', accent: true },
        { title: '阳陵泉（筋会/合）', sub: 'GB34 舒筋活络治胆胁痛', accent: true },
        { title: '悬钟→丘墟→足临泣', sub: 'GB39髓会·GB41通带脉', accent: true }
      ],
      footer: '敲胆经要诀：平坐翘腿自环跳(GB30)→风市(GB31)→中渎(GB32)→膝阳关(GB33)轻震敲击约2分钟/侧；孕妇禁敲、23点后勿狂敲！'
    },
    LR: {
      code: 'LR', name: '足厥阴肝经循行与核心要穴路径', count: 14, color: '#166534', light: '#dcfce7',
      meta: '丑时 01–03点 · 属肝络胆 · 从足走胸胁',
      nodes: [
        { title: '大敦（井木）', sub: 'LR1 疝气崩漏苏厥' },
        { title: '行间（荥火）', sub: 'LR2 泻肝火第一要穴', accent: true },
        { title: '太冲（原/输土）', sub: 'LR3 疏肝消气降压神穴', accent: true },
        { title: '蠡沟→中都→曲泉', sub: 'LR5络穴·LR6郄穴·LR8合水' },
        { title: '绕阴器→章门（脏会）', sub: 'LR13 脾募穴·调肝脾不和', accent: true },
        { title: '期门（肝募穴）', sub: 'LR14 乳下六肋·斜刺防气胸', accent: true }
      ],
      footer: '特定穴速记：原穴 太冲(LR3·配LI4开四关) ｜ 荥火 行间(LR2) ｜ 脏会/脾募 章门(LR13) ｜ 肝募 期门(LR14)'
    },
    GV: {
      code: 'GV', name: '督脉（阳脉之海）循行与核心要穴路径', count: 28, color: '#7c3aed', light: '#ede9fe',
      meta: '总督全身阳气 · 贯脊入络脑 · 后正中线上行',
      nodes: [
        { title: '长强（督脉络穴）', sub: 'GV1 尾骨端下·痔脱肛' },
        { title: '腰阳关→命门', sub: 'GV4 L2下·温补先天真阳', accent: true },
        { title: '至阳→身柱→大椎', sub: 'GV14 诸阳之会·退热升阳', accent: true },
        { title: '哑门→风府（高危！）', sub: 'GV15/16 严禁向上深刺防伤延髓', accent: true },
        { title: '百会（诸阳之巅）', sub: 'GV20 升阳举陷醒脑安神', accent: true },
        { title: '印堂→水沟（人中）', sub: 'GV26 昏迷休克急救要穴', accent: true }
      ],
      footer: '核心安全红线：哑门(GV15)与风府(GV16)紧邻延髓生命中枢，非专业严禁深刺；命门/大椎艾灸温阳效果极佳！'
    },
    CV: {
      code: 'CV', name: '任脉（阴脉之海）循行与核心要穴路径', count: 24, color: '#0f766e', light: '#ccfbf1',
      meta: '总任全身阴经 · 主胞胎生殖 · 前正中线上行',
      nodes: [
        { title: '会阴→中极→关元', sub: 'CV4 元气关藏·培元温灸', accent: true },
        { title: '气海→神阙（禁针）', sub: 'CV6生气海·CV8隔盐姜灸', accent: true },
        { title: '水分→中脘（腑会）', sub: 'CV12 胃募·一切胃病总穴', accent: true },
        { title: '巨阙→膻中（气会）', sub: 'CV17 心包募·静压理气解郁', accent: true },
        { title: '天突（高危避气管）', sub: 'CV22 严禁直刺防伤主动脉', accent: true },
        { title: '廉泉→承浆', sub: 'CV23/24 吞咽语言面瘫' }
      ],
      footer: '特定穴集萃：中极(膀胱募) · 关元(小肠募) · 石门(三焦募) · 中脘(胃募/腑会) · 巨阙(心募) · 膻中(心包募/气会)！'
    }
  };

  const vectors = {};
  Object.keys(meridianConfigs).forEach((k) => {
    vectors[k] = buildMeridianSvg(meridianConfigs[k]);
  });

  // 专属图 15：陈玉琴/吴清忠「一式三招（敲胆经＋早睡＋压心包经）」实操路径示意图
  vectors['CHEN_WU_THREE'] = `<svg viewBox="0 0 860 302" xmlns="http://www.w3.org/2000/svg" class="med-svg">
    <rect width="860" height="302" rx="12" fill="#faf7f0"/>
    <g font-family="system-ui, sans-serif">
      <rect x="20" y="14" width="820" height="38" rx="9" fill="#1b4332"/>
      <text x="430" y="38" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">陈玉琴循经指压 × 吴清忠《人体使用手册》核心“一式三招”全链路协同图</text>

      <!-- 三大招卡片 -->
      <g transform="translate(20, 64)">
        <rect x="0" y="0" width="264" height="184" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.6"/>
        <text x="132" y="25" text-anchor="middle" fill="#14532d" font-size="13.5" font-weight="800">第一招 · 敲胆经（造血材料）</text>
        <text x="14" y="50" fill="#334155" font-size="11.2">• 部位：大腿外侧裤缝四点</text>
        <text x="14" y="70" fill="#15803d" font-size="11.5" font-weight="800">  环跳 → 风市 → 中渎 → 膝阳关</text>
        <text x="14" y="92" fill="#334155" font-size="11.2">• 手法：平坐翘腿空拳微震敲击</text>
        <text x="14" y="112" fill="#334155" font-size="11.2">• 时长：每侧约 2 分钟微热即可</text>
        <text x="14" y="132" fill="#334155" font-size="11.2">• 目标：促胆汁分泌、提营养吸收</text>
        <rect x="12" y="146" width="240" height="28" rx="6" fill="#fef2f2"/>
        <text x="132" y="164" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">⚠ 孕妇禁敲 · 经期/高龄/23点后慎敲</text>

        <rect x="278" y="0" width="264" height="184" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
        <text x="410" y="25" text-anchor="middle" fill="#1e3a8a" font-size="13.5" font-weight="800">第二招 · 早睡养血（造血时间）</text>
        <text x="292" y="50" fill="#334155" font-size="11.2">• 核心窗：天黑至凌晨 01:40 深睡</text>
        <text x="292" y="70" fill="#1d4ed8" font-size="11.5" font-weight="800">  建议 22:30 前入睡（弱者 22:00）</text>
        <text x="292" y="92" fill="#334155" font-size="11.2">• 周目标：累计 ≥12 小时黄金深睡</text>
        <text x="292" y="112" fill="#334155" font-size="11.2">• 原理：止血气透支、重启夜间修复</text>
        <text x="292" y="132" fill="#334155" font-size="11.2">• 辅助：晚间温水泡脚、不刷焦虑屏</text>
        <rect x="290" y="146" width="240" height="28" rx="6" fill="#dbeafe"/>
        <text x="410" y="164" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">阴虚血少者先调早睡，再缓加敲压！</text>

        <rect x="556" y="0" width="264" height="184" rx="10" fill="#fdf2f8" stroke="#be185d" stroke-width="1.6"/>
        <text x="688" y="25" text-anchor="middle" fill="#9d174d" font-size="13.5" font-weight="800">第三招 · 压心包经（真正重头戏）</text>
        <text x="570" y="50" fill="#334155" font-size="11.2">• 步骤①：先压外踝后 <tspan font-weight="800" fill="#9d174d">昆仑穴</tspan> 2分/侧</text>
        <text x="570" y="70" fill="#334155" font-size="11.2">• 步骤②：平卧静心轻压 <tspan font-weight="800" fill="#9d174d">膻中穴</tspan></text>
        <text x="570" y="90" fill="#334155" font-size="11.2">• 步骤③：天池→曲泽→内关→中冲</text>
        <text x="570" y="110" fill="#334155" font-size="11.2">• 进阶配：膈俞 · 命门 · 委中 · 太冲</text>
        <text x="570" y="130" fill="#be185d" font-size="11" font-weight="700">• 要诀：平情绪不生闷气、排心包积水</text>
        <rect x="568" y="146" width="240" height="28" rx="6" fill="#fef2f2"/>
        <text x="688" y="164" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">⚠ 突发胸痛压榨感立刻拨 120 查心梗！</text>
      </g>

      <!-- 底部总括 -->
      <rect x="20" y="260" width="820" height="28" rx="7" fill="#ffffff" stroke="#dfd7c7"/>
      <text x="430" y="278" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="800">核心口诀：血足（敲胆经+早睡）· 心通（压心包）· 气平（不生气）· 随症寻经（按痛点）｜养生不替代器质急重症规范就医！</text>
    </g>
  </svg>`;

  // 专属图 16：吴清忠「人体血气能量五级演化模型」阶梯图
  vectors['WU_BLOOD_LEVELS'] = `<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="med-svg">
    <rect width="860" height="280" rx="12" fill="#faf7f0"/>
    <g font-family="system-ui, sans-serif">
      <text x="430" y="30" text-anchor="middle" fill="#1b4332" font-size="14.5" font-weight="800">吴清忠《人体使用手册》核心模型：人体血气能量五级阶梯与修复规律</text>

      <!-- 5 级阶梯卡片 -->
      <g transform="translate(20, 46)">
        <rect x="0" y="0" width="154" height="184" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.6"/>
        <rect x="0" y="0" width="154" height="32" rx="10" fill="#15803d"/>
        <text x="77" y="21" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">1级 · 健康水平</text>
        <text x="12" y="54" fill="#14532d" font-size="11" font-weight="700">能量充沛 · 随时自愈</text>
        <text x="12" y="76" fill="#334155" font-size="10.8">• 受寒即打喷嚏排寒</text>
        <text x="12" y="96" fill="#334155" font-size="10.8">• 饮食好睡眠深精神足</text>
        <text x="12" y="116" fill="#334155" font-size="10.8">• 垃圾及时清理不易胖</text>
        <text x="12" y="156" fill="#15803d" font-size="10.8" font-weight="700">策略：顺时作息保持</text>

        <rect x="166" y="12" width="154" height="172" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <rect x="166" y="12" width="154" height="32" rx="10" fill="#0284c7"/>
        <text x="243" y="33" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">2级 · 阳虚水平</text>
        <text x="178" y="64" fill="#0369a1" font-size="11" font-weight="700">仍有抵抗 · 小病不断</text>
        <text x="178" y="86" fill="#334155" font-size="10.8">• 易感冒发烧过敏鼻炎</text>
        <text x="178" y="106" fill="#334155" font-size="10.8">• 怕冷易疲劳消化偏弱</text>
        <text x="178" y="126" fill="#334155" font-size="10.8">• 看似多病实则有战力</text>
        <text x="178" y="160" fill="#0284c7" font-size="10.8" font-weight="700">策略：一式三招最快回升</text>

        <rect x="332" y="24" width="154" height="160" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <rect x="332" y="24" width="154" height="32" rx="10" fill="#d97706"/>
        <text x="409" y="45" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">3级 · 阴虚水平</text>
        <text x="344" y="76" fill="#92400e" font-size="11" font-weight="700">⚠ 透支库存 · 假精力旺</text>
        <text x="344" y="96" fill="#334155" font-size="10.8">• 越晚越精神、极少感冒</text>
        <text x="344" y="116" fill="#334155" font-size="10.8">• 停工排垃圾渐发胖上火</text>
        <text x="344" y="136" fill="#334155" font-size="10.8">• 误以为“从不生病很强”</text>
        <text x="344" y="166" fill="#b45309" font-size="10.8" font-weight="700">策略：先早睡止损+压心包</text>

        <rect x="498" y="36" width="154" height="148" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
        <rect x="498" y="36" width="154" height="32" rx="10" fill="#ea580c"/>
        <text x="575" y="57" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">4级 · 阴阳两虚</text>
        <text x="510" y="88" fill="#9a3412" font-size="11" font-weight="700">库存枯竭 · 消耗肌体</text>
        <text x="510" y="108" fill="#334155" font-size="10.8">• 极度疲乏盗汗出油重</text>
        <text x="510" y="128" fill="#334155" font-size="10.8">• 血糖血压代谢显著失衡</text>
        <text x="510" y="164" fill="#c2410c" font-size="10.8" font-weight="700">策略：就医监测+缓步养血</text>

        <rect x="664" y="48" width="156" height="136" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
        <rect x="664" y="48" width="156" height="32" rx="10" fill="#dc2626"/>
        <text x="742" y="69" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">5级 · 失控临界</text>
        <text x="676" y="100" fill="#991b1b" font-size="11" font-weight="700">吸收造血衰 · 器质重病</text>
        <text x="676" y="120" fill="#334155" font-size="10.8">• 须立即规范医院救治！</text>
        <text x="676" y="140" fill="#b91c1c" font-size="10.8" font-weight="700">• 严禁单靠敲压延误诊治</text>
        <text x="676" y="166" fill="#991b1b" font-size="10.5" font-weight="700">医疗为主 · 温和舒缓为辅</text>
      </g>

      <rect x="20" y="242" width="820" height="26" rx="6" fill="#ffffff" stroke="#dfd7c7"/>
      <text x="430" y="259" text-anchor="middle" fill="#1b4332" font-size="11.5" font-weight="800">上升规律：从阴虚回升到阳虚时常短暂恢复“感冒打喷嚏”，须与真实感染或器质性恶化客观鉴别，必要时及时就医化验！</text>
    </g>
  </svg>`;

  window.MED_DATA.meridianVectors = vectors;
})();
