// 岐黄 · 协和 纯前端零依赖声光实战引擎
// 1. 中文语音听书朗读（Web Speech API）
// 2. 家庭急救 CPR 110 次/分钟国际标准按压节拍器（Web Audio API）
// 3. 《内经》角/徵/宫/商/羽五音舒缓古琴泛音合成器 + 4-7-8 动态呼吸引导光环
(function () {
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  // ==================== 1. 中文语音听书引擎 ====================
  const ttsState = { speaking: false, paused: false, rate: 1.0, title: '' };

  function stopTts() {
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
    ttsState.speaking = false;
    ttsState.paused = false;
    updateTtsUi();
  }

  function speakText(text, title, rate) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      return { ok: false, msg: '当前浏览器暂不支持原生中文语音朗读' };
    }
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return { ok: false, msg: '当前页面没有可朗读的正文内容' };

    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(clean.slice(0, 6000));
    utt.lang = 'zh-CN';
    utt.rate = Number(rate) || ttsState.rate || 1.0;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const zhVoice = voices.find((v) => /zh|cmn/i.test(v.lang));
    if (zhVoice) utt.voice = zhVoice;

    ttsState.speaking = true;
    ttsState.paused = false;
    ttsState.title = title || '正在朗读正文';
    utt.onend = () => { ttsState.speaking = false; ttsState.paused = false; updateTtsUi(); };
    utt.onerror = () => { ttsState.speaking = false; ttsState.paused = false; updateTtsUi(); };

    window.speechSynthesis.speak(utt);
    updateTtsUi();
    return { ok: true, msg: '🔊 已开始中文语音听书朗读' };
  }

  function togglePauseTts() {
    if (!window.speechSynthesis || !ttsState.speaking) return;
    if (ttsState.paused) {
      window.speechSynthesis.resume();
      ttsState.paused = false;
    } else {
      window.speechSynthesis.pause();
      ttsState.paused = true;
    }
    updateTtsUi();
  }

  function setTtsRate(rate) {
    ttsState.rate = Number(rate) || 1.0;
    document.querySelectorAll('[data-tts-rate]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.ttsRate) === ttsState.rate);
    });
  }

  function updateTtsUi() {
    const bar = document.getElementById('ttsMiniBar');
    if (!bar) return;
    bar.classList.toggle('hidden', !ttsState.speaking);
    const lbl = document.getElementById('ttsMiniTitle');
    if (lbl) lbl.textContent = (ttsState.paused ? '⏸ 已暂停：' : '🔊 听书中：') + ttsState.title;
    const pBtn = document.getElementById('ttsPauseBtn');
    if (pBtn) pBtn.textContent = ttsState.paused ? '▶ 继续' : '⏸ 暂停';
  }

  // ==================== 2. CPR 110 BPM 国际标准胸外按压声光节拍器 ====================
  let cprTimer = null;
  let cprCount = 0;

  function playBeep(freq, durationSec, gainVal) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durationSec);
    } catch (e) {}
  }

  function stopCprMetronome() {
    if (cprTimer) {
      clearInterval(cprTimer);
      cprTimer = null;
    }
    cprCount = 0;
    const btn = document.getElementById('cprMetroBtn');
    if (btn) btn.textContent = '❤️ 启动 110 次/分 CPR 按压声光节拍器';
    const pulse = document.getElementById('cprPulseOrb');
    if (pulse) pulse.classList.remove('beating');
  }

  function toggleCprMetronome() {
    if (cprTimer) {
      stopCprMetronome();
      return false;
    }
    cprCount = 0;
    const intervalMs = Math.round(60000 / 110); // 约 545ms / 次（国际标准 100–120 次/分黄金中值）
    const tick = () => {
      cprCount++;
      const mod30 = ((cprCount - 1) % 30) + 1;
      const isAccent = mod30 === 1 || mod30 === 30;
      playBeep(isAccent ? 1046 : 784, 0.08, isAccent ? 0.35 : 0.22);
      const cntEl = document.getElementById('cprBeatCounter');
      if (cntEl) {
        cntEl.textContent = `按压第 ${cprCount} 次（本轮 ${mod30}/30）${mod30 === 30 ? ' — 满30次可配合2次人工呼吸或持续按压' : ''}`;
      }
      const pulse = document.getElementById('cprPulseOrb');
      if (pulse) {
        pulse.classList.remove('beating');
        void pulse.offsetWidth;
        pulse.classList.add('beating');
      }
    };
    tick();
    cprTimer = setInterval(tick, intervalMs);
    const btn = document.getElementById('cprMetroBtn');
    if (btn) btn.textContent = '⏹ 停止 CPR 节拍器';
    return true;
  }

  // ==================== 3. 《内经》五音古琴泛音合成器 + 4-7-8 呼吸引导光环 ====================
  const FIVE_TONES = {
    jue:  { name: '角音（Mi · 木/肝）', freqs: [329.63, 493.88, 659.25], tip: '舒达肝气、化解郁结怒气' },
    zhi:  { name: '徵音（Sol · 火/心）', freqs: [392.00, 587.33, 783.99], tip: '温振心阳、驱散低落倦怠' },
    gong: { name: '宫音（Do · 土/脾）', freqs: [261.63, 392.00, 523.25], tip: '宽和脾胃、缓解思虑过度' },
    shang:{ name: '商音（Re · 金/肺）', freqs: [293.66, 440.00, 587.33], tip: '肃降肺气、抚平悲忧秋郁' },
    yu:   { name: '羽音（La · 水/肾）', freqs: [220.00, 329.63, 440.00], tip: '滋阴潜阳、定惊助眠养肾' }
  };

  let toneNodes = [];
  let activeToneKey = null;

  function stopFiveTone() {
    toneNodes.forEach((n) => {
      try {
        if (n.gain && audioCtx) {
          n.gain.gain.cancelScheduledValues(audioCtx.currentTime);
          n.gain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
        }
        if (n.osc) n.osc.stop((audioCtx ? audioCtx.currentTime : 0) + 0.28);
      } catch (e) {}
    });
    toneNodes = [];
    activeToneKey = null;
    document.querySelectorAll('[data-play-tone]').forEach((b) => b.classList.remove('active'));
    const status = document.getElementById('fiveToneStatus');
    if (status) status.textContent = '点击上方任意一音，聆听柔和泛音和声（离线纯算法合成，建议低音量放松聆听）';
  }

  function playFiveTone(key) {
    if (activeToneKey === key) {
      stopFiveTone();
      return;
    }
    stopFiveTone();
    const cfg = FIVE_TONES[key];
    const ctx = getAudioCtx();
    if (!cfg || !ctx) return;

    activeToneKey = key;
    const now = ctx.currentTime;
    cfg.freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      const targetVol = idx === 0 ? 0.085 : (idx === 1 ? 0.032 : 0.015);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(targetVol, now + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      toneNodes.push({ osc, gain });
    });

    document.querySelectorAll('[data-play-tone]').forEach((b) => {
      b.classList.toggle('active', b.dataset.playTone === key);
    });
    const status = document.getElementById('fiveToneStatus');
    if (status) status.textContent = `🎵 正在播放：${cfg.name} — ${cfg.tip}（再次点击当前音可平滑淡出停止）`;
  }

  // 4-7-8 呼吸冥想动态光环
  let breathTimer = null;
  let breathPhaseIdx = 0;
  let breathSecLeft = 4;
  const BREATH_PHASES = [
    { label: '鼻缓吸气', sec: 4, scale: 1.32, color: '#15803d' },
    { label: '轻柔屏息', sec: 7, scale: 1.32, color: '#b45309' },
    { label: '缩唇慢呼', sec: 8, scale: 0.84, color: '#1d4ed8' }
  ];

  function stopBreathCoach() {
    if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
    const btn = document.getElementById('breathCoachBtn');
    if (btn) btn.textContent = '🌬️ 启动 4-7-8 助眠减压呼吸光环';
    const orb = document.getElementById('breathOrb');
    if (orb) { orb.style.transform = 'scale(1)'; orb.textContent = '准备静心'; }
  }

  function toggleBreathCoach() {
    if (breathTimer) { stopBreathCoach(); return false; }
    breathPhaseIdx = 0;
    breathSecLeft = BREATH_PHASES[0].sec;
    const renderBreath = () => {
      const ph = BREATH_PHASES[breathPhaseIdx];
      const orb = document.getElementById('breathOrb');
      if (orb) {
        orb.style.transform = `scale(${ph.scale})`;
        orb.style.background = ph.color;
        orb.textContent = `${ph.label} ${breathSecLeft}s`;
      }
      breathSecLeft--;
      if (breathSecLeft <= 0) {
        breathPhaseIdx = (breathPhaseIdx + 1) % BREATH_PHASES.length;
        breathSecLeft = BREATH_PHASES[breathPhaseIdx].sec;
      }
    };
    renderBreath();
    breathTimer = setInterval(renderBreath, 1000);
    const btn = document.getElementById('breathCoachBtn');
    if (btn) btn.textContent = '⏹ 停止呼吸引导';
    return true;
  }

  function stopAllAudio() {
    stopTts();
    stopCprMetronome();
    stopFiveTone();
    stopBreathCoach();
  }

  window.AUDIO_WELLNESS = {
    speakText,
    stopTts,
    togglePauseTts,
    setTtsRate,
    toggleCprMetronome,
    stopCprMetronome,
    playFiveTone,
    stopFiveTone,
    toggleBreathCoach,
    stopBreathCoach,
    stopAllAudio,
    FIVE_TONES
  };
})();
