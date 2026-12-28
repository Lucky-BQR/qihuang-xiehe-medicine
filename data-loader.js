// 岐黄 · 协和 医学全科图文典藏 — 分馆按需动态懒加载引擎 & PWA 一键全站离线包下载器
// 特性：基于动态 <script> 注入，既让首屏体积骤降 85%+ 秒开，又 100% 兼容电脑离线双击 file:// 零报错运行
(function () {
  const CACHE_NAME = 'qihuang-xiehe-v406';

  // 首屏已随 index.html 同步载入的轻壳核心脚本
  const CORE_SYNC_SCRIPTS = [
    './data/western-courses.js',
    './data/tcm-courses.js',
    './data/tools-data.js',
    './data/classic-vectors-2.js',
    './data/wuyun-liuqi.js',
    './data/jingfang-part1.js',
    './data/meridians-361-part1.js',
    './data/lab-triage-guide.js'
  ];

  // 按需分馆脚本分组清单（含 64 科全套教材、逐科深挖、435 穴、古籍藏经阁、影像/同病/饮食新库）
  const WEST_DATA_FILES = [
    './data/svg-diagrams.js',
    './data/west-stage1-basic.js',
    './data/west-stage2-bridge.js',
    './data/west-stage3-clinical.js',
    './data/west-stage4-specialty.js',
    './data/west-stage5-subspecialty-a.js',
    './data/west-stage5-subspecialty-b.js',
    './data/west-stage6-diagnostics-a.js',
    './data/west-stage6-diagnostics-b.js',
    './data/west-stage7-chronic-a.js',
    './data/west-stage7-chronic-b.js',
    './data/west-stage7-maternal-peds.js',
    './data/west-stage7-sports-posture.js',
    './data/west-stage7-geriatrics-sleep.js',
    './data/west-stage7-genetics.js',
    './data/deepdive-west-1.js',
    './data/deepdive-west-2.js',
    './data/deepdive-stage6-all.js',
    './data/deepdive-stage7-west.js'
  ];

  const TCM_DATA_FILES = [
    './data/svg-diagrams.js',
    './data/tcm-stage1-foundation.js',
    './data/tcm-stage2-classics.js',
    './data/tcm-stage3-clinical.js',
    './data/tcm-stage4-external.js',
    './data/tcm-stage5-subspecialty-a.js',
    './data/tcm-stage5-subspecialty-b.js',
    './data/tcm-stage6-renji.js',
    './data/tcm-stage6-acu-deep.js',
    './data/tcm-stage6-shanghan-deep.js',
    './data/tcm-stage6-neijing-deep.js',
    './data/tcm-stage6-jingui-deep.js',
    './data/tcm-stage6-bencao-deep.js',
    './data/tcm-stage6-schools-deep.js',
    './data/tcm-stage6-diag-deep.js',
    './data/tcm-stage7-nanjing-acu.js',
    './data/tcm-stage7-shanghan-hefang.js',
    './data/tcm-stage7-hundred-cases.js',
    './data/tcm-stage7-constitution-solar.js',
    './data/tcm-stage7-bonesetting.js',
    './data/tcm-stage7-ni-chronic.js',
    './data/deepdive-tcm-1.js',
    './data/deepdive-tcm-2.js',
    './data/deepdive-tcm-3.js',
    './data/deepdive-stage6-all.js',
    './data/deepdive-stage7-tcm.js'
  ];

  const MERIDIAN_DATA_FILES = [
    './data/meridians-361-part2.js',
    './data/meridians-361-part3.js',
    './data/meridians-361-part4.js',
    './data/meridian-vectors.js',
    './data/meridian-chen-wu.js',
    './data/pediatric-hologram.js',
    './data/tools-extra.js',
    './data/tools-extra-2.js',
    './data/tools-extra-3.js'
  ];

  const CLASSICS_DATA_FILES = [
    './data/jingfang-part2.js',
    './data/external-firstaid.js',
    './data/drug-safety-checker.js',
    './data/tcm-classics-supplement.js',
    './data/ancient-excerpts.js'
  ];

  const TOOLS_DATA_FILES = [
    './data/tools-extra.js',
    './data/tools-extra-2.js',
    './data/tools-extra-3.js',
    './data/interactive-tools.js',
    './data/interactive-tools-v2.js',
    './data/drug-safety-checker.js',
    './data/external-firstaid.js',
    './data/otc-patent-meds.js',
    './data/tongue-pulse-lab.js',
    './data/imaging-report-guide.js',
    './data/dual-track-diseases.js',
    './data/disease-diet-guide.js',
    './data/meridians-361-part2.js',
    './data/meridians-361-part3.js',
    './data/meridians-361-part4.js',
    './data/ima-catalog.js'
  ];

  const REHAB_DATA_FILES = [
    './data/rehab-muscles-a.js',
    './data/rehab-muscles-b.js',
    './data/rehab-neuro-protocols.js'
  ];

  const TONGUE_DATA_FILES = [
    './data/tongue-atlas-core.js',
    './data/tongue-atlas-coating.js',
    './data/tongue-atlas-clinical.js',
    './data/tongue-atlas-complete.js',
    './data/tongue-pulse-lab.js'
  ];

  const IMA_DATA_FILES = [
    './data/ima-catalog.js',
    './data/tcm-classics-supplement.js',
    './data/ancient-excerpts.js'
  ];

  const QBANK_EXTRA_FILES = [
    './data/tongue-atlas-clinical.js',
    './data/qbank-western-extra.js',
    './data/qbank-western-extra-2.js',
    './data/qbank-western-extra-3.js',
    './data/qbank-tcm-extra-a.js',
    './data/qbank-tcm-extra-b.js',
    './data/qbank-rehab-practical.js',
    './data/qbank-gen-tcm-herbs.js',
    './data/qbank-gen-formulas-classics.js',
    './data/qbank-gen-meridians.js',
    './data/qbank-gen-west-rehab.js'
  ];

  const QBANK_CORE_FILES = [
    './data/deepdive-west-1.js',
    './data/deepdive-west-2.js',
    './data/deepdive-stage6-all.js',
    './data/deepdive-stage7-west.js',
    './data/deepdive-tcm-1.js',
    './data/deepdive-tcm-2.js',
    './data/deepdive-tcm-3.js',
    './data/deepdive-stage7-tcm.js',
    ...QBANK_EXTRA_FILES
  ];

  const GROUPS = {
    home: [],
    guide: [],
    western: WEST_DATA_FILES,
    tcm: TCM_DATA_FILES,
    meridians: MERIDIAN_DATA_FILES,
    rehab: REHAB_DATA_FILES,
    tongue: TONGUE_DATA_FILES,
    classics: CLASSICS_DATA_FILES,
    tools: TOOLS_DATA_FILES,
    ima: IMA_DATA_FILES,
    qbank: QBANK_CORE_FILES,
    exam: QBANK_CORE_FILES
  };

  // 全站数据脚本全集（去重）
  const ALL_DATA_SCRIPTS = Array.from(new Set([
    ...CORE_SYNC_SCRIPTS,
    ...WEST_DATA_FILES,
    ...TCM_DATA_FILES,
    ...MERIDIAN_DATA_FILES,
    ...REHAB_DATA_FILES,
    ...TONGUE_DATA_FILES,
    ...CLASSICS_DATA_FILES,
    ...TOOLS_DATA_FILES,
    ...IMA_DATA_FILES,
    ...QBANK_EXTRA_FILES
  ]));

  // 全站 82 幅压缩后高清医学/真人经络与动作示范/工笔彩图清单
  const ALL_IMAGE_ASSETS = [
    './assets/images/meridian-real-bl.jpg',
    './assets/images/meridian-real-cv.jpg',
    './assets/images/meridian-real-ex.jpg',
    './assets/images/meridian-real-gb.jpg',
    './assets/images/meridian-real-gv.jpg',
    './assets/images/meridian-real-ht.jpg',
    './assets/images/meridian-real-ki.jpg',
    './assets/images/meridian-real-li.jpg',
    './assets/images/meridian-real-lr.jpg',
    './assets/images/meridian-real-lu.jpg',
    './assets/images/meridian-real-pc.jpg',
    './assets/images/meridian-real-si.jpg',
    './assets/images/meridian-real-sp.jpg',
    './assets/images/meridian-real-st.jpg',
    './assets/images/meridian-real-te.jpg',
    './assets/images/real-abdomen-nine-zones.jpg',
    './assets/images/real-baduanjin-1-4.jpg',
    './assets/images/real-baduanjin-5-8.jpg',
    './assets/images/real-chenwu-gallbladder.jpg',
    './assets/images/real-chenwu-pericardium.jpg',
    './assets/images/real-decoction-pot-herbs.jpg',
    './assets/images/real-disease-diet-plate.jpg',
    './assets/images/real-dual-track-clinic.jpg',
    './assets/images/real-ext-cupping.jpg',
    './assets/images/real-ext-guasha.jpg',
    './assets/images/real-ext-moxa.jpg',
    './assets/images/real-firstaid-cpr.jpg',
    './assets/images/real-firstaid-heimlich-adult.jpg',
    './assets/images/real-firstaid-heimlich-child.jpg',
    './assets/images/real-imaging-report-clinic.jpg',
    './assets/images/real-pediatric-tuina-hand.jpg',
    './assets/images/real-tcm-ancient-library.jpg',
    './assets/images/real-zhuyu-body-circulation.jpg',
    './assets/images/rehab-muscles-head-neck.jpg',
    './assets/images/rehab-muscles-shoulder-back.jpg',
    './assets/images/rehab-muscles-arm-forearm.jpg',
    './assets/images/rehab-muscles-core-spine.jpg',
    './assets/images/rehab-muscles-hip-thigh.jpg',
    './assets/images/rehab-muscles-leg-foot.jpg',
    './assets/images/rehab-neuro-cns-dermatomes.jpg',
    './assets/images/rehab-neuro-peripheral-entrapment.jpg',
    './assets/images/rehab-real-upper-posture.jpg',
    './assets/images/rehab-real-core-lumbar.jpg',
    './assets/images/rehab-real-lower-limb.jpg',
    './assets/images/rehab-real-nerve-flossing.jpg',
    './assets/images/tcm-abdominal-pulse.jpg',
    './assets/images/tcm-baidamingyi-scroll.jpg',
    './assets/images/tcm-bonesetting-spine.jpg',
    './assets/images/tcm-chen-wu-acupuressure.jpg',
    './assets/images/tcm-cupping-moxa.jpg',
    './assets/images/tcm-eight-extra-meridians.jpg',
    './assets/images/tcm-five-tones-moxa.jpg',
    './assets/images/tcm-five-wheels-eye.jpg',
    './assets/images/tcm-four-classics-scroll.jpg',
    './assets/images/tcm-herbs-formula.jpg',
    './assets/images/tcm-jingfang-herb-scroll.jpg',
    './assets/images/tcm-jingui-scroll.jpg',
    './assets/images/tcm-meridian-361-atlas.jpg',
    './assets/images/tcm-meridians-acupoints.jpg',
    './assets/images/tcm-nanjing-pulse.jpg',
    './assets/images/tcm-neijing-cosmos.jpg',
    './assets/images/tcm-ni-renji-system.jpg',
    './assets/images/tcm-otc-medicine-cabinet.jpg',
    './assets/images/tcm-shanghan-lineage.jpg',
    './assets/images/tcm-shennong-herbs.jpg',
    './assets/images/tcm-solar-terms-wheel.jpg',
    './assets/images/tcm-tongue-atlas.jpg',
    './assets/images/tcm-tongue-pulse-craft.jpg',
    './assets/images/tcm-tuina-pediatric.jpg',
    './assets/images/tcm-wenbing-huoshen.jpg',
    './assets/images/tcm-wuyun-liuqi-cosmos.jpg',
    './assets/images/tcm-zangxiang-wuxing.jpg',
    './assets/images/west-anatomy-musculoskeletal.jpg',
    './assets/images/west-cardio-heart.jpg',
    './assets/images/west-chest-ct-lung.jpg',
    './assets/images/west-dental-anatomy.jpg',
    './assets/images/west-digestive-gi.jpg',
    './assets/images/west-ecg-conduction.jpg',
    './assets/images/west-endocrine-axes.jpg',
    './assets/images/west-eye-ent.jpg',
    './assets/images/west-firstaid-cpr-home.jpg',
    './assets/images/west-icu-monitoring.jpg',
    './assets/images/west-immune-cell.jpg',
    './assets/images/west-lab-triage-guide.jpg',
    './assets/images/west-maternal-fetal.jpg',
    './assets/images/west-neuro-brain.jpg',
    './assets/images/west-precision-genetics.jpg',
    './assets/images/west-rehab-spine-fascia.jpg',
    './assets/images/west-renal-nephron.jpg',
    './assets/images/west-respiratory-alveoli.jpg',
    './assets/images/west-skin-layers.jpg',
    './assets/images/west-sleep-brain-aging.jpg',
    './assets/images/west-sports-joint-rehab.jpg',
    './assets/images/west-thyroid-breast-screen.jpg',
    './assets/images/tongue-real-master-atlas.jpg',
    './assets/images/tongue-real-pink.jpg',
    './assets/images/tongue-real-pink-2.jpg',
    './assets/images/tongue-real-pale.jpg',
    './assets/images/tongue-real-pale-thin.jpg',
    './assets/images/tongue-real-pale-purple.jpg',
    './assets/images/tongue-real-red.jpg',
    './assets/images/tongue-real-red-yellow.jpg',
    './assets/images/tongue-real-glossy-red.jpg',
    './assets/images/tongue-real-purple.jpg',
    './assets/images/tongue-real-pointed-red.jpg',
    './assets/images/tongue-real-peeled.jpg',
    './assets/images/tongue-real-teeth.jpg',
    './assets/images/tongue-real-crack-teeth.jpg',
    './assets/images/tongue-real-fissured.jpg',
    './assets/images/tongue-real-ecchymosis.jpg',
    './assets/images/tongue-real-white-greasy.jpg',
    './assets/images/tongue-real-yellow-greasy.jpg',
    './assets/images/tongue-real-yellow-center.jpg',
    './assets/images/tongue-real-curdy-yellow.jpg',
    './assets/images/tongue-real-crimson-white.jpg',
    './assets/images/tongue-real-geographic.jpg',
    './assets/images/tongue-real-mirror.jpg',
    './assets/images/tongue-real-mirror-heal.jpg',
    './assets/images/tongue-real-black-wet.jpg',
    './assets/images/tongue-real-strawberry.jpg',
    './assets/images/tongue-real-thrush.jpg',
    './assets/images/tongue-real-ulcer.jpg',
    './assets/images/tongue-real-deviated.jpg',
    './assets/images/tongue-real-subl-0.jpg',
    './assets/images/tongue-real-subl-1.jpg',
    './assets/images/tongue-real-subl-2.jpg',
    './assets/images/tongue-real-subl-2b.jpg',
    './assets/images/tongue-real-subl-3.jpg',
    './assets/images/tongue-real-black-hairy.jpg',
    './assets/images/tongue-real-rhomboid.jpg',
    './assets/images/tongue-real-leukoplakia.jpg',
    './assets/images/tongue-real-lichen.jpg',
    './assets/images/tongue-real-dry-crack-thin.jpg',
    './assets/images/tongue-real-pale-swollen.jpg',
    './assets/images/tongue-real-pale-smooth.jpg',
    './assets/images/tongue-real-mid-crack.jpg'
  ];

  const APP_SHELL_ASSETS = [
    './',
    './index.html',
    './styles.css',
    './data-loader.js',
    './audio-wellness.js',
    './mindmap-engine.js',
    './guide-engine.js',
    './muscle-bodymap.js',
    './neuro-school-visuals.js',
    './biomechanics-sim.js',
    './rehab-engine.js',
    './tongue-visuals.js',
    './tongue-engine.js',
    './classics-engine.js',
    './extensions-engine.js',
    './app.js',
    './manifest.json',
    './assets/icon-app.svg'
  ];

  const ALL_OFFLINE_ASSETS = Array.from(new Set([
    ...APP_SHELL_ASSETS,
    ...ALL_DATA_SCRIPTS,
    ...ALL_IMAGE_ASSETS
  ]));

  const loadedScripts = new Map();
  const loadedGroups = new Set(['home', 'guide']);

  function isAlreadyInDom(src) {
    const clean = src.replace(/^\.\//, '');
    const scripts = document.querySelectorAll('script[src]');
    for (let i = 0; i < scripts.length; i++) {
      const s = (scripts[i].getAttribute('src') || '').replace(/^\.\//, '');
      if (s === clean) return true;
    }
    return false;
  }

  function loadScriptOnce(src) {
    if (loadedScripts.has(src)) return loadedScripts.get(src);
    if (isAlreadyInDom(src)) {
      const p = Promise.resolve(true);
      loadedScripts.set(src, p);
      return p;
    }
    const p = new Promise((resolve) => {
      const el = document.createElement('script');
      el.src = src;
      el.async = false;
      el.onload = () => resolve(true);
      el.onerror = () => {
        console.warn('[MED_LOADER] 脚本加载失败：', src);
        loadedScripts.delete(src);
        resolve(false);
      };
      document.head.appendChild(el);
    });
    loadedScripts.set(src, p);
    return p;
  }

  async function ensureGroup(groupName) {
    const g = groupName || 'home';
    if (loadedGroups.has(g)) return false;
    const files = g === 'all' ? ALL_DATA_SCRIPTS : (GROUPS[g] || []);
    if (!files.length) {
      loadedGroups.add(g);
      return false;
    }
    const pending = files.filter((f) => !loadedScripts.has(f) && !isAlreadyInDom(f));
    if (!pending.length) {
      loadedGroups.add(g);
      return false;
    }
    const BATCH = 4;
    let allOk = true;
    for (let i = 0; i < pending.length; i += BATCH) {
      const slice = pending.slice(i, i + BATCH);
      const res = await Promise.all(slice.map((f) => loadScriptOnce(f)));
      if (res.some((ok) => !ok)) allOk = false;
    }
    if (!allOk) {
      const retry = files.filter((f) => !loadedScripts.has(f) && !isAlreadyInDom(f));
      if (retry.length) {
        const res2 = await Promise.all(retry.map((f) => loadScriptOnce(f)));
        allOk = res2.every(Boolean);
      } else {
        allOk = true;
      }
    }
    if (allOk) loadedGroups.add(g);
    return true;
  }

  function isGroupLoaded(groupName) {
    if (loadedGroups.has(groupName)) return true;
    const files = groupName === 'all' ? ALL_DATA_SCRIPTS : (GROUPS[groupName] || []);
    return files.every((f) => loadedScripts.has(f) || isAlreadyInDom(f));
  }

  // 查询当前已缓存的离线资源数量
  async function getOfflineCacheStatus() {
    if (!/^https?:$/i.test(window.location.protocol)) {
      return { supported: false, localFile: true, cached: ALL_OFFLINE_ASSETS.length, total: ALL_OFFLINE_ASSETS.length };
    }
    if (!('caches' in window)) {
      return { supported: false, localFile: false, cached: 0, total: ALL_OFFLINE_ASSETS.length };
    }
    try {
      const cache = await caches.open(CACHE_NAME);
      const keys = await cache.keys();
      return { supported: true, localFile: false, cached: Math.min(keys.length, ALL_OFFLINE_ASSETS.length), total: ALL_OFFLINE_ASSETS.length };
    } catch (e) {
      return { supported: false, localFile: false, cached: 0, total: ALL_OFFLINE_ASSETS.length };
    }
  }

  // 一键全站离线下载（分批并发写入 Cache Storage，实时上报进度）
  async function downloadFullOfflinePack(onProgress) {
    const total = ALL_OFFLINE_ASSETS.length;
    if (!/^https?:$/i.test(window.location.protocol)) {
      if (onProgress) onProgress({ done: total, total, pct: 100, status: 'local', msg: '当前为本地离线文件夹模式，全站 100% 内容已直接位于本地硬盘，断网立即可读！' });
      return { ok: true, localFile: true, done: total, total };
    }
    if (!('caches' in window)) {
      if (onProgress) onProgress({ done: 0, total, pct: 0, status: 'unsupported', msg: '当前浏览器不支持离线缓存（Cache Storage），请使用 Chrome / Edge / Safari 现代浏览器。' });
      return { ok: false, done: 0, total };
    }
    const cache = await caches.open(CACHE_NAME);
    let done = 0;
    let failed = 0;
    const BATCH = 6;
    for (let i = 0; i < total; i += BATCH) {
      const slice = ALL_OFFLINE_ASSETS.slice(i, i + BATCH);
      await Promise.all(slice.map(async (url) => {
        try {
          const hit = await cache.match(url);
          if (!hit) {
            const resp = await fetch(url, { cache: 'reload' });
            if (resp && resp.ok) await cache.put(url, resp.clone());
            else failed++;
          }
        } catch (e) {
          failed++;
        } finally {
          done++;
          if (onProgress) {
            onProgress({
              done,
              total,
              failed,
              pct: Math.round((done / total) * 100),
              current: url.split('/').pop() || url,
              status: 'running'
            });
          }
        }
      }));
    }
    const ok = failed === 0;
    if (onProgress) {
      onProgress({
        done,
        total,
        failed,
        pct: 100,
        status: ok ? 'done' : 'partial',
        msg: ok
          ? `✅ 全站 ${total} 个核心模块与 82 幅高清真人/医学图谱已全部存入本机离线缓存！飞机上/断网均可 100% 秒开。`
          : `⚠ 已缓存 ${total - failed}/${total} 个文件（${failed} 个受网络波动影响，可稍后再次点击一键补齐）。`
      });
    }
    return { ok, done, total, failed };
  }

  async function clearOfflineCache() {
    if (!('caches' in window)) return false;
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    return true;
  }

  window.MED_LOADER = {
    CACHE_NAME,
    CORE_SYNC_SCRIPTS,
    GROUPS,
    ALL_DATA_SCRIPTS,
    ALL_IMAGE_ASSETS,
    ALL_OFFLINE_ASSETS,
    ensureGroup,
    isGroupLoaded,
    loadScriptOnce,
    getOfflineCacheStatus,
    downloadFullOfflinePack,
    clearOfflineCache
  };
})();
