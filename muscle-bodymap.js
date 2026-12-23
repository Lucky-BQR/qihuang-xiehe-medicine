// 岐黄 · 协和 医学全科图文典藏 — Netter 级写实医学解剖彩绘 × 精准水平中文引线标注引擎（v3.20）
// 全面替代简笔火柴人：基于 9 幅高精写实医学解剖彩图，1:1 复刻专业医学图谱的「真实肌纤维解剖底图 ＋ 水平细引线中文标注 ＋ 半透明分色高亮」
(function () {
  const W = 1000;
  const H = 562.5; // 16:9 标准高精彩图坐标系（1344x756 & 1280x720 均为精准 16:9）

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const SHORT_PIN_NAME = {
    'hand-intrinsics': '大鱼际/手内在肌',
    'apl-epb': '拇长展/拇短伸肌',
    'supra-infrahyoids': '舌骨上下肌群',
    'vastus-lateralis-intermedius': '股外侧/股中间肌',
    'semitendinosus-semimembranosus': '半腱/半膜肌',
    'flexor-digitorum-hallucis-longus': '趾长/拇长屈肌',
    'extensor-digitorum-hallucis-longus': '趾长/拇长伸肌',
    'plantar-intrinsics-fascia': '足底筋膜/内在肌',
    'fibularis-longus-brevis': '腓骨长短肌',
    'brachialis-coracobrachialis': '肱肌/喙肱肌',
    'teres-minor-major': '小圆/大圆肌'
  };

  function shortLabel(name, id) {
    if (id && SHORT_PIN_NAME[id]) return SHORT_PIN_NAME[id];
    return String(name || '').replace(/（.*?）/g, '').trim();
  }

  const REGION_IMG = {
    'head-neck': './assets/images/rehab-muscles-head-neck.jpg',
    'shoulder-back': './assets/images/rehab-muscles-shoulder-back.jpg',
    'arm-forearm': './assets/images/rehab-muscles-arm-forearm.jpg',
    'core-spine': './assets/images/rehab-muscles-core-spine.jpg',
    'hip-thigh': './assets/images/rehab-muscles-hip-thigh.jpg',
    'leg-foot': './assets/images/rehab-muscles-leg-foot.jpg'
  };

  // ===================== 一、60 块核心骨骼肌在 Netter 高清彩图上的实测精准解剖坐标 =====================
  // x, y: 肌腹中心百分比坐标 (0-100); tp: 激痛点百分比坐标; side: 引线出向 ('L'|'R'); ly: 区域全景图标签纵坐标(防碰撞)
  // crop: [cx%, cy%, cw%, ch%] 单肌高倍特写裁切窗; img: 可选专属覆盖底图
  const MUSCLE_PIN_MAP = {
    // ---- 1. 头颈部（9肌 · rehab-muscles-head-neck.jpg）----
    'scm': { x: 26.0, y: 61.0, tp: [24.8, 56.0], side: 'L', ly: 63, view: '头颈侧剖 · 浅层', crop: [6, 18, 40, 78], glow: [22, 60, -24] },
    'scalenes': { x: 22.5, y: 67.5, tp: [22.2, 64.0], side: 'L', ly: 76, view: '颈外侧深层 · 臂丛孔', crop: [5, 26, 40, 70], glow: [18, 44, -14] },
    'suboccipitals': { x: 75.5, y: 36.0, tp: [75.8, 36.0], side: 'R', ly: 22, view: '枕下深层 · 寰枢区', crop: [52, 6, 44, 72], glow: [26, 20, -18] },
    'deep-neck-flexors': { x: 31.8, y: 65.5, tp: [31.5, 60.5], side: 'R', ly: 75, view: '颈前深层 · 椎前肌', crop: [10, 24, 38, 72], glow: [16, 44, 8] },
    'splenius': { x: 69.5, y: 44.5, tp: [70.0, 42.5], side: 'L', ly: 43, view: '项背深层 · 夹肌群', crop: [52, 8, 44, 76], glow: [20, 42, -16] },
    'levator-scapulae': { x: 78.6, y: 51.5, tp: [79.2, 57.5], side: 'R', ly: 50, view: '颈肩背深剖 · 肩胛上角', crop: [54, 14, 42, 78], glow: [16, 52, -12] },
    'masseter': { x: 31.6, y: 45.0, tp: [31.2, 43.0], side: 'R', ly: 46, view: '颌面侧剖 · 咀嚼主力', crop: [10, 8, 36, 62], glow: [24, 32, 16] },
    'temporalis': { x: 27.5, y: 25.0, tp: [28.0, 24.0], side: 'L', ly: 20, view: '颞窝扇形 · 太阳穴', crop: [10, 6, 36, 60], glow: [44, 34, -10] },
    'supra-infrahyoids': { x: 34.5, y: 56.5, tp: [34.2, 55.0], side: 'R', ly: 60, view: '下颌底 · 舌骨上下', crop: [12, 20, 36, 68], glow: [22, 26, 12] },

    // ---- 2. 肩胸肩袖与上背（12肌 · rehab-muscles-shoulder-back.jpg + 肩袖特写）----
    'upper-trapezius': { x: 68.5, y: 30.0, tp: [66.2, 31.0], side: 'L', ly: 20, view: '项背浅层 · 上斜方', crop: [50, 8, 46, 80], glow: [34, 24, -22] },
    'mid-lower-trapezius': { x: 70.5, y: 52.0, tp: [69.5, 47.0], side: 'L', ly: 50, view: '上中背浅层 · 稳肩胛', crop: [50, 14, 46, 82], glow: [26, 56, -10] },
    'rhomboids': { x: 77.2, y: 44.5, tp: [77.0, 45.0], side: 'R', ly: 22, view: '上背深层剥离 · 菱形肌', crop: [52, 14, 44, 78], glow: [24, 34, 22] },
    'serratus-anterior': { x: 37.5, y: 67.5, tp: [37.0, 66.0], side: 'R', ly: 76, view: '胸外侧肋壁 · 锯齿肌', crop: [8, 18, 42, 78], glow: [24, 44, 28] },
    'pectoralis-major': { x: 34.5, y: 47.0, tp: [35.0, 45.0], side: 'R', ly: 48, view: '胸前浅层 · 扇形胸大肌', crop: [8, 16, 42, 78], glow: [52, 46, -6] },
    'pectoralis-minor': { x: 16.5, y: 48.0, tp: [15.5, 44.0], side: 'L', ly: 46, view: '胸前深层剥离 · 喙突三束', crop: [2, 16, 42, 78], glow: [28, 44, 24] },
    'latissimus-dorsi': { x: 64.5, y: 70.0, tp: [64.0, 65.0], side: 'L', ly: 74, view: '下背阔肌 · 胸腰拉索', crop: [50, 18, 46, 80], glow: [42, 54, -18] },
    'deltoid': { x: 42.5, y: 42.0, tp: [43.0, 41.0], side: 'R', ly: 32, view: '肩头立体三束 · 三角肌', crop: [10, 16, 40, 76], glow: [34, 46, 12] },
    'supraspinatus': { x: 83.2, y: 38.5, tp: [83.0, 38.5], side: 'R', ly: 36, view: '肩袖深剖 · 冈上窝', crop: [56, 14, 42, 76], glow: [34, 18, -10] },
    'infraspinatus': { x: 84.5, y: 48.0, tp: [84.5, 48.0], side: 'R', ly: 50, view: '肩袖深剖 · 冈下窝', crop: [56, 16, 42, 76], glow: [40, 30, -14] },
    'teres-minor-major': { x: 85.8, y: 56.2, tp: [85.5, 56.0], side: 'R', ly: 66, view: '肩袖下缘 · 大小圆肌', crop: [56, 18, 42, 76], glow: [36, 20, -24] },
    'subscapularis': { x: 60.5, y: 50.5, tp: [58.0, 48.0], side: 'R', ly: 80, view: '肩胛前面深剖 · 肩袖前壁', img: './assets/images/west-sports-joint-rehab.jpg', crop: [36, 16, 40, 72], glow: [54, 46, 18], regionFallback: [15.0, 40.5] },

    // ---- 3. 上臂、前臂与手腕（9肌 · rehab-muscles-arm-forearm.jpg）----
    'biceps-brachii': { x: 24.0, y: 32.0, tp: [24.0, 33.5], side: 'L', ly: 26, view: '上臂前面 · 长短双头', crop: [8, 4, 30, 90], glow: [22, 52, 10] },
    'brachialis-coracobrachialis': { x: 25.8, y: 41.0, tp: [25.8, 41.0], side: 'R', ly: 36, view: '上臂前深层 · 纯屈肘', crop: [8, 6, 30, 88], glow: [20, 38, 10] },
    'triceps-brachii': { x: 48.6, y: 31.0, tp: [48.6, 30.0], side: 'R', ly: 24, view: '上臂后面 · 三头与鹰嘴', crop: [38, 4, 26, 92], glow: [24, 58, -4] },
    'brachioradialis': { x: 19.5, y: 52.0, tp: [19.5, 50.0], side: 'L', ly: 48, view: '前臂外前缘 · 肱桡肌', crop: [8, 12, 30, 86], glow: [18, 46, 14] },
    'pronator-teres': { x: 23.5, y: 49.0, tp: [23.5, 49.0], side: 'R', ly: 50, view: '肘窝斜束 · 正中神经通道', crop: [8, 14, 30, 84], glow: [22, 24, 32] },
    'wrist-extensors': { x: 52.4, y: 56.0, tp: [51.5, 51.0], side: 'R', ly: 52, view: '前臂背侧 · 网球肘核心', crop: [38, 12, 26, 86], glow: [20, 56, -8] },
    'wrist-flexors': { x: 22.2, y: 56.5, tp: [23.2, 52.5], side: 'L', ly: 63, view: '前臂掌侧 · 高尔夫肘核心', crop: [8, 14, 30, 84], glow: [20, 52, 16] },
    'apl-epb': { x: 54.4, y: 67.5, tp: [54.4, 69.0], side: 'R', ly: 72, view: '腕背桡侧 · 鼻烟壶腱鞘', crop: [39, 32, 24, 64], glow: [18, 34, -12] },
    'hand-intrinsics': { x: 15.6, y: 77.0, tp: [15.6, 76.5], side: 'L', ly: 82, view: '手掌面 · 大鱼际与骨间肌', crop: [7, 46, 26, 52], glow: [28, 30, -14] },

    // ---- 4. 核心腹壁、膈肌与脊柱（9肌 · rehab-muscles-core-spine.jpg）----
    'diaphragm': { x: 30.5, y: 29.0, tp: [30.5, 30.0], side: 'R', ly: 20, view: '胸腹深剖 · 穹顶呼吸主肌', crop: [6, 4, 42, 86], glow: [42, 26, 12] },
    'transversus-abdominis': { x: 36.5, y: 44.0, tp: [36.5, 44.0], side: 'R', ly: 42, view: '腹壁最深层 · 天然束腰', crop: [6, 8, 42, 86], glow: [36, 44, 0] },
    'rectus-abdominis': { x: 22.5, y: 42.0, tp: [22.5, 40.0], side: 'L', ly: 32, view: '腹前浅层 · 腹直肌与白线', crop: [6, 8, 42, 86], glow: [26, 74, 0] },
    'external-oblique': { x: 14.5, y: 44.0, tp: [14.5, 43.0], side: 'L', ly: 50, view: '腹外侧浅层 · 斜向拉索', crop: [6, 8, 42, 86], glow: [28, 62, 16] },
    'internal-oblique': { x: 16.5, y: 56.5, tp: [16.5, 55.0], side: 'L', ly: 66, view: '腹外侧中层 · 对角抗旋', crop: [6, 12, 42, 84], glow: [28, 48, -18] },
    'quadratus-lumborum': { x: 82.5, y: 47.5, tp: [82.0, 46.5], side: 'R', ly: 46, view: '腰背深层 · 肋骨至髂嵴', crop: [53, 8, 42, 86], glow: [28, 44, -8] },
    'erector-spinae': { x: 79.8, y: 31.5, tp: [79.0, 40.5], side: 'R', ly: 24, view: '脊柱旁深层 · 纵行肌柱', crop: [53, 4, 42, 88], glow: [24, 72, -4] },
    'lumbar-multifidus': { x: 76.0, y: 50.0, tp: [76.5, 54.0], side: 'R', ly: 66, view: '贴椎体最深层 · 节段锁稳', crop: [53, 14, 42, 82], glow: [20, 56, 0] },
    'pelvic-floor': { x: 28.5, y: 76.0, tp: [28.5, 76.0], side: 'R', ly: 80, view: '骨盆底深层 · 核心底托', crop: [8, 36, 40, 62], glow: [40, 22, 0] },

    // ---- 5. 骨盆、髋臀与大腿（12肌 · rehab-muscles-hip-thigh.jpg）----
    'iliopsoas': { x: 19.5, y: 19.0, tp: [20.0, 22.0], side: 'L', ly: 16, view: '骨盆前深层 · 屈髋引擎', crop: [7, 2, 40, 88], glow: [24, 52, 16] },
    'gluteus-maximus': { x: 66.5, y: 31.0, tp: [66.0, 30.0], side: 'L', ly: 28, view: '臀后浅层 · 伸髋总引擎', crop: [54, 4, 40, 88], glow: [54, 52, -12] },
    'gluteus-medius': { x: 84.0, y: 17.5, tp: [83.5, 18.0], side: 'R', ly: 14, view: '臀后深剖 · 稳盆总司令', crop: [55, 2, 40, 86], glow: [36, 26, -8] },
    'gluteus-minimus': { x: 84.5, y: 25.0, tp: [84.5, 25.0], side: 'R', ly: 26, view: '臀深层 · 假坐骨痛源头', crop: [55, 2, 40, 86], glow: [34, 22, 10] },
    'piriformis-deep-rotators': { x: 82.5, y: 31.0, tp: [82.0, 30.0], side: 'R', ly: 39, view: '臀深层 · 坐骨神经门户', crop: [56, 6, 38, 84], glow: [34, 20, 18] },
    'tfl-itb': { x: 12.5, y: 36.0, tp: [12.5, 34.0], side: 'L', ly: 34, view: '髋外侧 · 阔筋膜与髂胫束', crop: [7, 6, 40, 88], glow: [18, 66, 4] },
    'rectus-femoris': { x: 15.5, y: 56.0, tp: [15.5, 52.0], side: 'L', ly: 52, view: '大腿正前 · 双关节股直肌', crop: [7, 10, 40, 88], glow: [24, 68, 4] },
    'vastus-medialis-obliquus': { x: 20.5, y: 71.0, tp: [20.5, 71.0], side: 'R', ly: 74, view: '膝内上方 · 稳髌水滴肌', crop: [7, 18, 40, 80], glow: [22, 34, 14] },
    'vastus-lateralis-intermedius': { x: 12.6, y: 59.0, tp: [12.6, 58.0], side: 'L', ly: 68, view: '大腿前外侧 · 股外侧肌', crop: [7, 12, 40, 86], glow: [20, 62, 6] },
    'biceps-femoris': { x: 62.5, y: 58.0, tp: [62.5, 58.0], side: 'L', ly: 62, view: '大腿后外侧 · 股二头肌', crop: [54, 12, 40, 86], glow: [22, 66, 6] },
    'semitendinosus-semimembranosus': { x: 69.0, y: 58.0, tp: [69.0, 57.0], side: 'R', ly: 62, view: '大腿后内侧 · 半腱半膜', crop: [54, 12, 40, 86], glow: [22, 66, -4] },
    'hip-adductors': { x: 21.5, y: 47.0, tp: [21.5, 45.0], side: 'R', ly: 48, view: '大腿内侧 · 髋内收肌群', crop: [7, 8, 40, 88], glow: [26, 56, -12] },

    // ---- 6. 小腿、足踝与足底（9肌 · rehab-muscles-leg-foot.jpg）----
    'gastrocnemius': { x: 47.5, y: 38.0, tp: [47.5, 36.0], side: 'L', ly: 34, view: '小腿后浅层 · 双头腓肠肌', crop: [37, 4, 26, 92], glow: [26, 56, 4] },
    'soleus': { x: 52.6, y: 47.0, tp: [52.6, 49.0], side: 'R', ly: 48, view: '小腿后深开窗 · 比目鱼肌', crop: [37, 6, 26, 90], glow: [24, 52, -4] },
    'tibialis-anterior': { x: 18.0, y: 44.0, tp: [18.0, 41.0], side: 'R', ly: 42, view: '小腿前外侧 · 勾脚主力', crop: [6, 4, 30, 92], glow: [18, 60, 4] },
    'tibialis-posterior': { x: 74.5, y: 35.0, tp: [72.0, 26.0], side: 'R', ly: 22, view: '足内侧深层 · 足弓悬吊索', crop: [62, 6, 36, 52], glow: [36, 20, 18] },
    'fibularis-longus-brevis': { x: 13.0, y: 40.0, tp: [13.0, 35.0], side: 'L', ly: 34, view: '小腿外侧 · 防崴脚拉索', crop: [6, 4, 30, 92], glow: [16, 62, 4] },
    'popliteus': { x: 51.5, y: 22.0, tp: [51.5, 23.0], side: 'R', ly: 18, view: '膝后腘窝深层 · 解锁钥匙', crop: [37, 4, 26, 68], glow: [24, 18, -22] },
    'flexor-digitorum-hallucis-longus': { x: 77.5, y: 41.0, tp: [75.0, 39.0], side: 'R', ly: 42, view: '足内侧纵弓 · 屈趾长肌腱', crop: [62, 8, 36, 50], glow: [44, 16, 8] },
    'extensor-digitorum-hallucis-longus': { x: 20.5, y: 76.0, tp: [16.5, 52.0], side: 'L', ly: 76, view: '足背伸趾肌腱 · 伸肌支持带', crop: [6, 26, 32, 72], glow: [32, 32, 26] },
    'plantar-intrinsics-fascia': { x: 79.0, y: 72.0, tp: [75.0, 73.0], side: 'R', ly: 78, view: '足底解剖 · 筋膜与内在肌', crop: [62, 52, 36, 42], glow: [62, 28, -4] }
  };

  // ===================== 二、全身正背面写实 3D 肌肉 × 骨骼双全图标注清单（对标用户参考图 2 & 图 3）=====================
  const FULLBODY_PINS = [
    // 左侧：正面浅层肌肉（x 标注在左侧 18–190 留白区）
    { id: 'masseter', label: '面肌 / 咬肌', px: 30.8, py: 12.0, side: 'L', ly: 10.5, color: '#dc2626' },
    { id: 'scm', label: '胸锁乳突肌', px: 31.6, py: 18.8, side: 'L', ly: 17.5, color: '#ea580c' },
    { id: 'deltoid', label: '三角肌', px: 26.6, py: 23.0, side: 'L', ly: 24.5, color: '#059669' },
    { id: 'pectoralis-major', label: '胸大肌', px: 30.0, py: 26.5, side: 'L', ly: 31.5, color: '#dc2626' },
    { id: 'biceps-brachii', label: '肱二头肌', px: 26.2, py: 32.5, side: 'L', ly: 38.5, color: '#7c3aed' },
    { id: 'rectus-abdominis', label: '腹直肌', px: 31.8, py: 36.2, side: 'L', ly: 45.5, color: '#0284c7' },
    { id: 'external-oblique', label: '腹外斜肌', px: 29.0, py: 38.2, side: 'L', ly: 52.5, color: '#0f766e' },
    { id: 'hip-adductors', label: '大腿内收肌', px: 32.0, py: 55.5, side: 'L', ly: 60.5, color: '#b45309' },
    { id: 'rectus-femoris', label: '股四头肌', px: 29.6, py: 58.0, side: 'L', ly: 68.5, color: '#d97706' },
    { id: 'tibialis-anterior', label: '胫骨前肌', px: 29.3, py: 78.5, side: 'L', ly: 79.0, color: '#0284c7' },
    // 右侧：背面肌肉与核心后链（x 标注在右侧 810–982 留白区）
    { id: 'suboccipitals', label: '枕下肌 / 颈椎', px: 67.2, py: 16.5, side: 'R', ly: 11.0, color: '#0f766e' },
    { id: 'upper-trapezius', label: '斜方肌', px: 64.8, py: 22.5, side: 'R', ly: 19.0, color: '#dc2626' },
    { id: 'infraspinatus', label: '冈下肌 / 肩袖', px: 63.2, py: 26.5, side: 'R', ly: 27.0, color: '#ea580c' },
    { id: 'triceps-brachii', label: '肱三头肌', px: 60.0, py: 33.5, side: 'R', ly: 35.0, color: '#7c3aed' },
    { id: 'latissimus-dorsi', label: '背阔肌', px: 64.0, py: 34.5, side: 'R', ly: 43.0, color: '#0284c7' },
    { id: 'erector-spinae', label: '胸腰筋膜 / 竖脊肌', px: 67.2, py: 40.0, side: 'R', ly: 51.0, color: '#0f766e' },
    { id: 'gluteus-maximus', label: '臀大肌', px: 64.5, py: 50.0, side: 'R', ly: 59.0, color: '#059669' },
    { id: 'biceps-femoris', label: '腘绳肌群', px: 64.4, py: 62.5, side: 'R', ly: 68.0, color: '#7c3aed' },
    { id: 'gastrocnemius', label: '小腿三头肌', px: 63.8, py: 76.5, side: 'R', ly: 77.5, color: '#dc2626' },
    { id: 'plantar-intrinsics-fascia', label: '跟腱 / 足底链', px: 64.2, py: 87.0, side: 'R', ly: 86.5, color: '#b45309' }
  ];

  // ===================== 三、渲染 1：全身正背面写实肌肉 × 206 骨骼交互总图（对标参考图 2 & 图 3）=====================
  function renderFullBodyInteractiveAtlas(focusId) {
    const callouts = FULLBODY_PINS.map((p) => {
      const tx = (p.px / 100) * W;
      const ty = (p.py / 100) * H;
      const isLeft = p.side === 'L';
      const labelY = (p.ly / 100) * H;
      const elbowX = isLeft ? 196 : 804;
      const textX = isLeft ? 188 : 812;
      const anchor = isLeft ? 'end' : 'start';
      const isAct = focusId === p.id;
      const c = p.color || '#dc2626';

      return `
        <g class="netter-pin ${isAct ? 'is-active' : ''}" data-sim-jump-muscle="${escHtml(p.id)}" role="button" tabindex="0">
          <!-- 半透明柔和肌群聚焦晕 -->
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${isAct ? 20 : 12}" fill="${c}" opacity="${isAct ? 0.32 : 0.16}"/>
          <!-- 精准利落医学引线 -->
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${elbowX},${labelY.toFixed(1)} ${isLeft ? elbowX - 4 : elbowX + 4},${labelY.toFixed(1)}" fill="none" stroke="${isAct ? c : '#334155'}" stroke-width="${isAct ? 2.1 : 1.2}" opacity="${isAct ? 1 : 0.78}"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${isAct ? 4.8 : 3.6}" fill="${c}" stroke="#ffffff" stroke-width="1.6"/>
          <!-- 清晰中文大标签（点击直达肌肉详解） -->
          <rect x="${isLeft ? (textX - p.label.length * 14 - 16) : (textX - 4)}" y="${(labelY - 12.5).toFixed(1)}" width="${p.label.length * 14 + 20}" height="24" rx="12" fill="${isAct ? c : 'rgba(255,255,255,0.92)'}" stroke="${isAct ? c : 'rgba(148,163,184,0.45)'}" stroke-width="1"/>
          <text x="${isLeft ? (textX - 6) : (textX + 6)}" y="${(labelY + 4.2).toFixed(1)}" text-anchor="${anchor}" fill="${isAct ? '#ffffff' : c}" font-size="13.2" font-weight="800">${escHtml(p.label)}</text>
        </g>
      `;
    }).join('');

    return `
      <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>
        <image href="./assets/images/west-anatomy-musculoskeletal.jpg" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
        <!-- 中央骨骼解剖辅助标牌 -->
        <rect x="444" y="14" width="112" height="24" rx="12" fill="rgba(15,118,110,0.1)" stroke="rgba(15,118,110,0.35)"/>
        <text x="500" y="30" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="800">正面 · 背面双全图</text>
        <text x="330" y="548" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">前面观：浅层肌群（左）× 骨骼架构（右）</text>
        <text x="672" y="548" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">后面观：后链肌群（左）× 脊柱肩骨（右）</text>
        ${callouts}
      </svg>
    `;
  }

  // ===================== 四、渲染 2：6 大区域 Netter 高清解剖引线标注大图（1:1 对标参考图 1！）=====================
  function renderRegionAnnotatedAtlas(regionId, regionMuscles, focusMuscleId) {
    const imgSrc = REGION_IMG[regionId] || REGION_IMG['head-neck'];
    const list = (regionMuscles || []).filter((m) => MUSCLE_PIN_MAP[m.id]);

    // 针对 2 列或 3 列布局计算最干净的外部/边栏锚点，避免引线交叉压字
    const pinsHtml = list.map((m) => {
      const p = MUSCLE_PIN_MAP[m.id];
      // 肩胛下肌专用图在大图里用胸前深层 fallback 位置指向肩胛下窝
      const px = p.regionFallback ? p.regionFallback[0] : p.x;
      const py = p.regionFallback ? p.regionFallback[1] : p.y;
      const tx = (px / 100) * W;
      const ty = (py / 100) * H;
      const isLeft = p.side === 'L';
      const ly = ((p.ly || py) / 100) * H;
      const lbl = shortLabel(m.name, m.id);
      const isAct = focusMuscleId === m.id;
      const isTight = /紧张|短缩|过劳|高张|代偿/.test(m.roleType || '');
      const accent = isAct ? '#dc2626' : (isTight ? '#b91c1c' : '#0369a1');

      // 根据区域分图位置把标签停靠在最干净的留白边（左图停左缘/中缝，右图停中缝/右缘）
      let lx;
      if (regionId === 'arm-forearm') {
        lx = px < 36 ? (isLeft ? 88 : 340) : (isLeft ? 395 : 640);
      } else if (regionId === 'leg-foot') {
        lx = px < 35 ? (isLeft ? 82 : 340) : (px < 60 ? (isLeft ? 372 : 616) : 978);
      } else {
        lx = px < 50 ? (isLeft ? 102 : 478) : (isLeft ? 522 : 982);
      }
      const goLeft = lx < tx;
      const padW = Math.min(148, Math.max(76, lbl.length * 12.8 + 20));
      const boxX = goLeft ? Math.max(4, lx - padW) : Math.min(W - padW - 4, lx);
      const lineEndX = goLeft ? boxX + padW : boxX;

      return `
        <g class="netter-pin ${isAct ? 'is-active' : ''}" data-rehab-focus="${escHtml(m.id)}" role="button" tabindex="0">
          ${isAct ? `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="22" fill="#ef4444" opacity="0.28"/>` : ''}
          <polyline points="${tx.toFixed(1)},${ty.toFixed(1)} ${(tx + (lineEndX - tx) * 0.45).toFixed(1)},${ly.toFixed(1)} ${lineEndX.toFixed(1)},${ly.toFixed(1)}" fill="none" stroke="${isAct ? '#dc2626' : '#334155'}" stroke-width="${isAct ? 2.2 : 1.15}" opacity="${isAct ? 1 : 0.78}"/>
          <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${isAct ? 5.2 : 3.5}" fill="${accent}" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="${boxX.toFixed(1)}" y="${(ly - 11.5).toFixed(1)}" width="${padW.toFixed(1)}" height="22" rx="11" fill="${isAct ? '#dc2626' : 'rgba(255,255,255,0.93)'}" stroke="${isAct ? '#dc2626' : 'rgba(100,116,139,0.45)'}" stroke-width="${isAct ? 1.4 : 1}"/>
          <text x="${(boxX + padW / 2).toFixed(1)}" y="${(ly + 3.6).toFixed(1)}" text-anchor="middle" fill="${isAct ? '#ffffff' : '#0f172a'}" font-size="11.6" font-weight="800">${escHtml(lbl)}</text>
        </g>
      `;
    }).join('');

    return `
      <svg class="netter-atlas-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="${W}" height="${H}" fill="#fcfbf7"/>
        <image href="${imgSrc}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
        ${pinsHtml}
      </svg>
    `;
  }

  // ===================== 五、渲染 3：60 块单肌卡片左侧「Netter 真实解剖局部特写放大镜」（彻底替代火柴人！）=====================
  function renderBodyMapSvg(m) {
    const p = MUSCLE_PIN_MAP[m.id] || { x: 50, y: 50, tp: [50, 50], view: '解剖定位', crop: [10, 10, 80, 80], glow: [28, 36, 0] };
    const imgSrc = p.img || REGION_IMG[m.region] || REGION_IMG['head-neck'];
    const isTight = /紧张|短缩|过劳|高张|代偿/.test(m.roleType || '');
    const mainColor = isTight ? '#dc2626' : '#0284c7';
    const lbl = shortLabel(m.name, m.id);

    // 计算高倍特写裁切框（保持 250×300 的精致竖构图比例 5:6）
    const [cxPct, cyPct, cwPct, chPct] = p.crop || [10, 10, 40, 80];
    const vx = (cxPct / 100) * W;
    const vy = (cyPct / 100) * H;
    const vw = (cwPct / 100) * W;
    const vh = (chPct / 100) * H;

    const mx = (p.x / 100) * W;
    const my = (p.y / 100) * H;
    const tpx = ((p.tp ? p.tp[0] : p.x) / 100) * W;
    const tpy = ((p.tp ? p.tp[1] : p.y) / 100) * H;
    const [grx, gry, grot] = p.glow || [26, 36, 0];

    // 按 5:6 真实容器比例计算 slice 后的实际可见窗，确保 60 肌单卡标签 100% 居中完整不切边
    const boxAr = 5 / 6;
    const vbAr = vw / vh;
    const visW = vbAr > boxAr ? (vh * boxAr) : vw;
    const visH = vbAr > boxAr ? vh : (vw / boxAr);
    const visX = vx + (vw - visW) * 0.5;
    const visY = vy + (vh - visH) * 0.5;

    const putRight = (mx - visX) < visW * 0.50;
    const fSizeNum = visW * 0.05;
    const tagW = Math.min(visW * 0.6, Math.max(visW * 0.34, lbl.length * (fSizeNum * 1.08) + visW * 0.1));
    const tagH = visW * 0.125;
    const padSide = visW * 0.04;
    const tagX = putRight ? (visX + visW - tagW - padSide) : (visX + padSide);
    const tagY = Math.max(visY + visH * 0.12, Math.min(visY + visH - tagH - visH * 0.12, my - tagH * 0.5));
    const lineEndX = putRight ? tagX : (tagX + tagW);
    const lineEndY = tagY + tagH * 0.5;
    const fSize = fSizeNum.toFixed(1);
    const tpR = (visW * 0.028).toFixed(1);

    return `
      <div class="netter-card-figure">
        <div class="netter-fig-head">
          <span class="nf-view-tag">${escHtml(p.view || '解剖特写')}</span>
          <span class="nf-role-tag ${isTight ? 'is-tight' : 'is-weak'}">${isTight ? '易紧张' : '易无力'}</span>
        </div>
        <svg class="netter-zoom-svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="mglow_${escHtml(m.id)}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${mainColor}" stop-opacity="0.46"/>
              <stop offset="65%" stop-color="${mainColor}" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="${mainColor}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#fcfbf7"/>
          <image href="${imgSrc}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>

          <!-- 柔和通透的解剖分色聚焦光晕（保留底层真实 Netter 肌纤维纹理！） -->
          <g transform="translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${grot})">
            <ellipse cx="0" cy="0" rx="${(grx * 1.15).toFixed(1)}" ry="${(gry * 1.15).toFixed(1)}" fill="url(#mglow_${escHtml(m.id)})"/>
            <ellipse cx="0" cy="0" rx="${(grx * 0.62).toFixed(1)}" ry="${(gry * 0.62).toFixed(1)}" fill="none" stroke="${mainColor}" stroke-width="${(vw * 0.006).toFixed(1)}" stroke-dasharray="${(vw * 0.016).toFixed(1)} ${(vw * 0.01).toFixed(1)}" opacity="0.88"/>
          </g>

          <!-- 激痛点精准红心标记 -->
          <circle cx="${tpx.toFixed(1)}" cy="${tpy.toFixed(1)}" r="${(tpR * 1.45).toFixed(1)}" fill="#f59e0b" opacity="0.34"/>
          <circle cx="${tpx.toFixed(1)}" cy="${tpy.toFixed(1)}" r="${(tpR * 0.78).toFixed(1)}" fill="#dc2626" stroke="#ffffff" stroke-width="${(vw * 0.005).toFixed(1)}"/>

          <!-- 图 1 同款利落带圆点水平引线 ＋ 清晰中文肌名标签 -->
          <polyline points="${mx.toFixed(1)},${my.toFixed(1)} ${(mx + (lineEndX - mx) * 0.45).toFixed(1)},${lineEndY.toFixed(1)} ${lineEndX.toFixed(1)},${lineEndY.toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="${(vw * 0.013).toFixed(1)}" opacity="0.9"/>
          <polyline points="${mx.toFixed(1)},${my.toFixed(1)} ${(mx + (lineEndX - mx) * 0.45).toFixed(1)},${lineEndY.toFixed(1)} ${lineEndX.toFixed(1)},${lineEndY.toFixed(1)}" fill="none" stroke="${mainColor}" stroke-width="${(vw * 0.007).toFixed(1)}"/>
          <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(vw * 0.014).toFixed(1)}" fill="${mainColor}" stroke="#ffffff" stroke-width="${(vw * 0.005).toFixed(1)}"/>
          <rect x="${tagX.toFixed(1)}" y="${tagY.toFixed(1)}" width="${tagW.toFixed(1)}" height="${tagH.toFixed(1)}" rx="${(tagH * 0.5).toFixed(1)}" fill="${mainColor}" stroke="#ffffff" stroke-width="${(vw * 0.005).toFixed(1)}"/>
          <text x="${(tagX + tagW / 2).toFixed(1)}" y="${(tagY + tagH * 0.67).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="${fSize}" font-weight="900">${escHtml(lbl)}</text>
        </svg>
        <div class="netter-fig-foot">
          <span><i style="background:${mainColor}"></i> 靶肌高光</span>
          <span><i style="background:#f59e0b"></i> 激痛点</span>
          <span class="nf-zoom-tip">🔍 点击放大</span>
        </div>
      </div>
    `;
  }

  // ===================== 六、渲染 4：40 招康复动作「Netter 真实肌肉特写 × 力学矢量路线图」（彻底替代简笔火柴人！）=====================
  function matchExerciseMuscle(ex) {
    const txt = `${ex.name || ''} ${ex.targets || ''} ${ex.id || ''}`;
    if (/正中神经|尺神经|桡神经|腕管|屈肌腱/.test(txt)) {
      return { img: './assets/images/rehab-muscles-arm-forearm.jpg', crop: [63, 4, 30, 92], x: 78, y: 48, mode: 'nerve', label: '上肢周围神经滑行路径', ang: 78 };
    }
    if (/坐骨神经/.test(txt)) {
      return { img: './assets/images/rehab-muscles-hip-thigh.jpg', crop: [68, 12, 26, 84], x: 81.5, y: 45, mode: 'nerve', label: '坐骨神经滑行路径', ang: 86 };
    }
    if (/深层颈屈肌|收下巴|前庭|VOR|等长抗阻稳颈/.test(txt)) return { mid: 'deep-neck-flexors', mode: 'contract', ang: 90 };
    if (/枕下/.test(txt)) return { mid: 'suboccipitals', mode: 'stretch', ang: 0 };
    if (/斜角肌|肩胛提肌/.test(txt)) return { mid: 'levator-scapulae', mode: 'stretch', ang: 72 };
    if (/颞下颌|Rocabado/.test(txt)) return { mid: 'masseter', mode: 'activate', ang: 80 };
    if (/胸小肌|开胸|门框/.test(txt)) return { mid: 'pectoralis-minor', mode: 'stretch', ang: 32 };
    if (/翻书|胸椎/.test(txt)) return { mid: 'mid-lower-trapezius', mode: 'stretch', ang: 15 };
    if (/靠墙天使|Y-T-W-L/.test(txt)) return { mid: 'mid-lower-trapezius', mode: 'contract', ang: 25 };
    if (/前锯肌/.test(txt)) return { mid: 'serratus-anterior', mode: 'contract', ang: -35 };
    if (/外旋|睡眠者|肩袖/.test(txt)) return { mid: 'infraspinatus', mode: 'contract', ang: -15 };
    if (/伸肌离心|网球肘|Tyler Twist(?!.*Reverse)/.test(txt)) return { mid: 'wrist-extensors', mode: 'contract', ang: 82 };
    if (/屈肌离心|高尔夫|Reverse Tyler/.test(txt)) return { mid: 'wrist-flexors', mode: 'contract', ang: 78 };
    if (/旋前|旋后|铁锤/.test(txt)) return { mid: 'pronator-teres', mode: 'contract', ang: 28 };
    if (/前臂屈伸肌群/.test(txt)) return { mid: 'wrist-flexors', mode: 'stretch', ang: 80 };
    if (/膈肌|DNS|90-90|呼吸|吹气球|PRI/.test(txt)) return { mid: 'diaphragm', mode: 'activate', ang: 0 };
    if (/死虫|腹横肌|卷腹|Curl-Up/.test(txt)) return { mid: 'transversus-abdominis', mode: 'contract', ang: 0 };
    if (/侧桥|腰方肌/.test(txt)) return { mid: 'quadratus-lumborum', mode: 'contract', ang: 85 };
    if (/鸟狗|多裂肌/.test(txt)) return { mid: 'lumbar-multifidus', mode: 'contract', ang: 88 };
    if (/麦肯基|McKenzie/.test(txt)) return { mid: 'erector-spinae', mode: 'stretch', ang: 90 };
    if (/托马斯|髂腰肌/.test(txt)) return { mid: 'iliopsoas', mode: 'stretch', ang: 76 };
    if (/臀桥|单腿罗马尼亚|RDL/.test(txt)) return { mid: 'gluteus-maximus', mode: 'contract', ang: -28 };
    if (/蚌式|螃蟹走|侧步/.test(txt)) return { mid: 'gluteus-medius', mode: 'contract', ang: -12 };
    if (/北欧|腘绳肌/.test(txt)) return { mid: 'biceps-femoris', mode: 'contract', ang: 86 };
    if (/踝背屈|跟腱|小腿/.test(txt)) return { mid: 'soleus', mode: ex.category === 'stretch' ? 'stretch' : 'contract', ang: 88 };
    if (/靠墙微蹲|TKE|伸膝/.test(txt)) return { mid: 'vastus-medialis-obliquus', mode: 'contract', ang: 72 };
    if (/提踵|Alfredson/.test(txt)) return { mid: 'gastrocnemius', mode: 'contract', ang: 88 };
    if (/短足|足弓/.test(txt)) return { mid: 'plantar-intrinsics-fascia', mode: 'contract', ang: 0 };
    if (/足趾瑜伽|脚趾/.test(txt)) return { mid: 'extensor-digitorum-hallucis-longus', mode: 'activate', ang: 40 };
    if (/单腿渐进平衡/.test(txt)) return { mid: 'fibularis-longus-brevis', mode: 'activate', ang: 88 };
    // 兜底按部位
    const fallback = { 'head-neck': 'scm', 'shoulder-back': 'infraspinatus', 'arm-forearm': 'wrist-extensors', 'core-spine': 'transversus-abdominis', 'hip-thigh': 'gluteus-medius', 'leg-foot': 'tibialis-anterior' };
    return { mid: fallback[ex.region] || 'gluteus-medius', mode: ex.category === 'stretch' ? 'stretch' : 'contract', ang: 0 };
  }

  function renderExerciseRouteSvg(ex) {
    const cfg = matchExerciseMuscle(ex);
    const pin = cfg.mid ? MUSCLE_PIN_MAP[cfg.mid] : null;
    const imgSrc = cfg.img || (pin && (pin.img || REGION_IMG[ex.region])) || REGION_IMG[ex.region] || REGION_IMG['core-spine'];
    const [cxPct, cyPct, cwPct, chPct] = cfg.crop || (pin && pin.crop) || [10, 10, 42, 82];
    const px = cfg.x !== undefined ? cfg.x : (pin ? pin.x : 50);
    const py = cfg.y !== undefined ? cfg.y : (pin ? pin.y : 50);
    const mode = cfg.mode || (ex.category === 'stretch' ? 'stretch' : (ex.category === 'neuro' ? 'nerve' : 'contract'));

    const vx = (cxPct / 100) * W;
    const vy = (cyPct / 100) * H;
    const vw = (cwPct / 100) * W;
    const vh = (chPct / 100) * H;
    const mx = (px / 100) * W;
    const my = (py / 100) * H;

    const isStretch = mode === 'stretch';
    const isNerve = mode === 'nerve';
    const col = isNerve ? '#d97706' : (isStretch ? '#0284c7' : '#dc2626');
    const badge = isNerve ? '神经滑行路径' : (isStretch ? '双向牵伸方向' : '靶肌收缩发力');
    const rad = ((cfg.ang || 0) * Math.PI) / 180;
    const span = vw * 0.24;
    const dx = Math.cos(rad) * span;
    const dy = Math.sin(rad) * span;
    const sw = (vw * 0.015).toFixed(1);
    const uid = `er_${escHtml(ex.id || 'x')}`;

    // 绘制清晰的收缩汇聚双箭 / 双向拉长虚线双箭 / 神经双端滑动箭
    let vectorMarkup = '';
    if (isStretch || isNerve) {
      vectorMarkup = `
        <line x1="${(mx - dx).toFixed(1)}" y1="${(my - dy).toFixed(1)}" x2="${(mx + dx).toFixed(1)}" y2="${(my + dy).toFixed(1)}"
              stroke="#ffffff" stroke-width="${(vw * 0.026).toFixed(1)}" stroke-linecap="round" opacity="0.88"/>
        <line x1="${(mx - dx).toFixed(1)}" y1="${(my - dy).toFixed(1)}" x2="${(mx + dx).toFixed(1)}" y2="${(my + dy).toFixed(1)}"
              stroke="${col}" stroke-width="${sw}" stroke-dasharray="${(vw * 0.022).toFixed(1)} ${(vw * 0.014).toFixed(1)}"
              marker-start="url(#${uid}_arrS)" marker-end="url(#${uid}_arrE)"/>
      `;
    } else {
      // 收缩汇聚：两端向肌腹中心汇聚发力
      vectorMarkup = `
        <line x1="${(mx - dx * 1.15).toFixed(1)}" y1="${(my - dy * 1.15).toFixed(1)}" x2="${(mx - dx * 0.25).toFixed(1)}" y2="${(my - dy * 0.25).toFixed(1)}"
              stroke="#ffffff" stroke-width="${(vw * 0.026).toFixed(1)}" stroke-linecap="round" opacity="0.88"/>
        <line x1="${(mx - dx * 1.15).toFixed(1)}" y1="${(my - dy * 1.15).toFixed(1)}" x2="${(mx - dx * 0.25).toFixed(1)}" y2="${(my - dy * 0.25).toFixed(1)}"
              stroke="${col}" stroke-width="${sw}" marker-end="url(#${uid}_arrE)"/>
        <line x1="${(mx + dx * 1.15).toFixed(1)}" y1="${(my + dy * 1.15).toFixed(1)}" x2="${(mx + dx * 0.25).toFixed(1)}" y2="${(my + dy * 0.25).toFixed(1)}"
              stroke="#ffffff" stroke-width="${(vw * 0.026).toFixed(1)}" stroke-linecap="round" opacity="0.88"/>
        <line x1="${(mx + dx * 1.15).toFixed(1)}" y1="${(my + dy * 1.15).toFixed(1)}" x2="${(mx + dx * 0.25).toFixed(1)}" y2="${(my + dy * 0.25).toFixed(1)}"
              stroke="${col}" stroke-width="${sw}" marker-end="url(#${uid}_arrE)"/>
      `;
    }

    return `
      <div class="netter-ex-figure">
        <div class="netter-ex-badge" style="background:${col};">${badge}</div>
        <svg class="netter-ex-svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="${uid}_arrE" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="${col}"/>
            </marker>
            <marker id="${uid}_arrS" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto">
              <path d="M 10 1 L 1 5 L 10 9 z" fill="${col}"/>
            </marker>
            <radialGradient id="${uid}_g" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${col}" stop-opacity="0.44"/>
              <stop offset="100%" stop-color="${col}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#fcfbf7"/>
          <image href="${imgSrc}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid meet"/>
          <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(vw * 0.19).toFixed(1)}" fill="url(#${uid}_g)"/>
          <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(vw * 0.024).toFixed(1)}" fill="${col}" stroke="#ffffff" stroke-width="${(vw * 0.008).toFixed(1)}"/>
          ${vectorMarkup}
        </svg>
        <div class="netter-ex-foot">🔍 点图放大靶肌路线</div>
      </div>
    `;
  }

  window.MUSCLE_BODYMAP = {
    MUSCLE_PIN_MAP,
    FULLBODY_PINS,
    renderFullBodyInteractiveAtlas,
    renderRegionAnnotatedAtlas,
    renderBodyMapSvg,
    renderExerciseRouteSvg
  };
})();
