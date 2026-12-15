(() => {
  'use strict';

  /* =========================================================
   * 1. 스테이지 설정 및 SVG 국기 에셋
   * ========================================================= */
  const FLAG_SVGS = {
    KR: {
      label: '대한민국',
      svg: `<svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg" aria-label="대한민국 국기">
        <rect width="90" height="60" fill="#ffffff"/>
        <g transform="translate(45,30) rotate(-33.7)">
          <path d="M-14,0 A14,14 0 0,1 14,0 A7,7 0 0,1 0,0 A7,7 0 0,0 -14,0 Z" fill="#cd2e3a"/>
          <path d="M14,0 A14,14 0 0,1 -14,0 A7,7 0 0,1 0,0 A7,7 0 0,0 14,0 Z" fill="#0047a0"/>
        </g>
        <g stroke="#111827" stroke-width="2.4">
          <g transform="translate(20,14) rotate(-33.7)">
            <line x1="-8" y1="-4" x2="8" y2="-4"/><line x1="-8" y1="0" x2="8" y2="0"/><line x1="-8" y1="4" x2="8" y2="4"/>
          </g>
          <g transform="translate(70,14) rotate(33.7)">
            <line x1="-8" y1="-4" x2="-1.5" y2="-4"/><line x1="1.5" y1="-4" x2="8" y2="-4"/>
            <line x1="-8" y1="0" x2="8" y2="0"/>
            <line x1="-8" y1="4" x2="-1.5" y2="4"/><line x1="1.5" y1="4" x2="8" y2="4"/>
          </g>
          <g transform="translate(20,46) rotate(33.7)">
            <line x1="-8" y1="-4" x2="8" y2="-4"/>
            <line x1="-8" y1="0" x2="-1.5" y2="0"/><line x1="1.5" y1="0" x2="8" y2="0"/>
            <line x1="-8" y1="4" x2="8" y2="4"/>
          </g>
          <g transform="translate(70,46) rotate(-33.7)">
            <line x1="-8" y1="-4" x2="-1.5" y2="-4"/><line x1="1.5" y1="-4" x2="8" y2="-4"/>
            <line x1="-8" y1="0" x2="-1.5" y2="0"/><line x1="1.5" y1="0" x2="8" y2="0"/>
            <line x1="-8" y1="4" x2="-1.5" y2="4"/><line x1="1.5" y1="4" x2="8" y2="4"/>
          </g>
        </g>
      </svg>`
    },
    US: {
      label: '미국',
      svg: `<svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg" aria-label="미국 국기">
        <rect width="90" height="60" fill="#ffffff"/>
        <g fill="#b22234">
          <rect y="0" width="90" height="4.6"/><rect y="9.2" width="90" height="4.6"/>
          <rect y="18.4" width="90" height="4.6"/><rect y="27.6" width="90" height="4.6"/>
          <rect y="36.8" width="90" height="4.6"/><rect y="46" width="90" height="4.6"/>
          <rect y="55.4" width="90" height="4.6"/>
        </g>
        <rect width="38" height="32.2" fill="#3c3b6e"/>
        <g fill="#ffffff">
          <circle cx="7" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="23" cy="6" r="1.6"/><circle cx="31" cy="6" r="1.6"/>
          <circle cx="11" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="27" cy="12" r="1.6"/>
          <circle cx="7" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/><circle cx="23" cy="18" r="1.6"/><circle cx="31" cy="18" r="1.6"/>
          <circle cx="11" cy="24" r="1.6"/><circle cx="19" cy="24" r="1.6"/><circle cx="27" cy="24" r="1.6"/>
        </g>
      </svg>`
    },
    JP: {
      label: '일본',
      svg: `<svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg" aria-label="일본 국기">
        <rect width="90" height="60" fill="#ffffff"/>
        <circle cx="45" cy="30" r="16" fill="#bc002d"/>
      </svg>`
    },
    FR: {
      label: '프랑스',
      svg: `<svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg" aria-label="프랑스 국기">
        <rect x="0" width="30" height="60" fill="#0055a4"/>
        <rect x="30" width="30" height="60" fill="#ffffff"/>
        <rect x="60" width="30" height="60" fill="#ef4135"/>
      </svg>`
    },
    GB: {
      label: '영국',
      svg: `<svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg" aria-label="영국 국기">
        <rect width="90" height="60" fill="#012169"/>
        <path d="M0,0 L90,60 M90,0 L0,60" stroke="#ffffff" stroke-width="11"/>
        <path d="M0,0 L90,60 M90,0 L0,60" stroke="#c8102e" stroke-width="6"/>
        <path d="M45,0 V60 M0,30 H90" stroke="#ffffff" stroke-width="16"/>
        <path d="M45,0 V60 M0,30 H90" stroke="#c8102e" stroke-width="10"/>
      </svg>`
    },
    BR: {
      label: '브라질',
      svg: `<svg viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg" aria-label="브라질 국기">
        <rect width="90" height="60" fill="#009c3b"/>
        <polygon points="45,7 81,30 45,53 9,30" fill="#ffdf00"/>
        <circle cx="45" cy="30" r="14" fill="#002776"/>
        <path d="M31.5,27 Q45,22 58.5,31" fill="none" stroke="#ffffff" stroke-width="3"/>
      </svg>`
    }
  };

  const STAGES = [
    {
      stage: 1,
      mode: 'match',
      theme: '과일',
      memorizeSeconds: 5,
      items: [
        { key: 'apple', emoji: '🍎', label: '사과' },
        { key: 'banana', emoji: '🍌', label: '바나나' },
        { key: 'grape', emoji: '🍇', label: '포도' },
        { key: 'watermelon', emoji: '🍉', label: '수박' },
        { key: 'strawberry', emoji: '🍓', label: '딸기' },
        { key: 'peach', emoji: '🍑', label: '복숭아' }
      ]
    },
    {
      stage: 2,
      mode: 'match',
      theme: '세계 국기',
      memorizeSeconds: 5,
      items: [
        { key: 'KR', flag: FLAG_SVGS.KR },
        { key: 'US', flag: FLAG_SVGS.US },
        { key: 'JP', flag: FLAG_SVGS.JP },
        { key: 'FR', flag: FLAG_SVGS.FR },
        { key: 'GB', flag: FLAG_SVGS.GB },
        { key: 'BR', flag: FLAG_SVGS.BR }
      ]
    },
    {
      stage: 3,
      mode: 'match',
      theme: '과자·디저트',
      memorizeSeconds: 5,
      items: [
        { key: 'cookie', emoji: '🍪', label: '쿠키' },
        { key: 'donut', emoji: '🍩', label: '도넛' },
        { key: 'cupcake', emoji: '🧁', label: '컵케이크' },
        { key: 'chocolate', emoji: '🍫', label: '초콜릿' },
        { key: 'candy', emoji: '🍬', label: '사탕' },
        { key: 'cake', emoji: '🍰', label: '케이크' }
      ]
    },
    {
      stage: 4,
      mode: 'match',
      theme: '동물',
      memorizeSeconds: 5,
      items: [
        { key: 'dog', emoji: '🐶', label: '강아지' },
        { key: 'cat', emoji: '🐱', label: '고양이' },
        { key: 'panda', emoji: '🐼', label: '판다' },
        { key: 'fox', emoji: '🦊', label: '여우' },
        { key: 'lion', emoji: '🦁', label: '사자' },
        { key: 'rabbit', emoji: '🐰', label: '토끼' }
      ]
    },
    {
      stage: 5,
      mode: 'match',
      theme: '탈것',
      memorizeSeconds: 5,
      items: [
        { key: 'car', emoji: '🚗', label: '자동차' },
        { key: 'plane', emoji: '✈️', label: '비행기' },
        { key: 'train', emoji: '🚂', label: '기차' },
        { key: 'ship', emoji: '🚢', label: '배' },
        { key: 'bike', emoji: '🚲', label: '자전거' },
        { key: 'rocket', emoji: '🚀', label: '로켓' }
      ]
    },
    {
      stage: 6,
      mode: 'match',
      theme: '자연·우주',
      memorizeSeconds: 5,
      items: [
        { key: 'sun', emoji: '🌞', label: '해' },
        { key: 'moon', emoji: '🌙', label: '달' },
        { key: 'star', emoji: '⭐', label: '별' },
        { key: 'rainbow', emoji: '🌈', label: '무지개' },
        { key: 'clover', emoji: '🍀', label: '네잎클로버' },
        { key: 'blossom', emoji: '🌸', label: '벚꽃' }
      ]
    },
    {
      stage: 7,
      mode: 'math',
      theme: '사칙연산 I',
      memorizeSeconds: 10,
      totalQuestions: 10
    },
    {
      stage: 8,
      mode: 'math',
      theme: '사칙연산 II',
      memorizeSeconds: 10,
      totalQuestions: 10
    }
  ];

  const NUMBER_LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const ALPHABET_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
  const OPERATORS = ['+', '-', '×', '÷'];

  /* =========================================================
   * 2. Web Audio API BGM & 효과음 엔진 (잔잔한 로파이/오르골 스타일)
   * ========================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.bgmGain = null;
      this.sfxGain = null;
      this.isMuted = false;
      this.isBgmPlaying = false;
      this.schedulerId = null;
      this.stepIndex = 0;
      this.nextNoteTime = 0;

      // Cmaj7 - Am7 - Fmaj7 - G6 잔잔한 16스텝 오르골/로파이 패턴 (Hz)
      this.melodyPattern = [
        523.25, 659.25, 783.99, 987.77, // Cmaj7 (C5, E5, G5, B5)
        440.00, 523.25, 659.25, 783.99, // Am7   (A4, C5, E5, G5)
        349.23, 440.00, 523.25, 659.25, // Fmaj7 (F4, A4, C5, E5)
        392.00, 493.88, 587.33, 659.25  // G6    (G4, B4, D5, E5)
      ];
      this.bassPattern = [
        130.81, null, null, null, // C3
        110.00, null, null, null, // A2
        87.31,  null, null, null, // F2
        98.00,  null, null, null  // G2
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;

        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.bgmGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();

        const lowPass = this.ctx.createBiquadFilter();
        lowPass.type = 'lowpass';
        lowPass.frequency.value = 1800;

        this.bgmGain.gain.value = 0.22;
        this.sfxGain.gain.value = 0.55;
        this.masterGain.gain.value = this.isMuted ? 0 : 0.85;

        this.bgmGain.connect(lowPass);
        lowPass.connect(this.masterGain);
        this.sfxGain.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    startBgm() {
      if (!this.ensureContext() || this.isBgmPlaying) return;
      this.isBgmPlaying = true;
      this.stepIndex = 0;
      this.nextNoteTime = this.ctx.currentTime + 0.08;

      this.schedulerId = window.setInterval(() => {
        if (!this.ctx || !this.isBgmPlaying) return;
        const lookAhead = 0.2;
        while (this.nextNoteTime < this.ctx.currentTime + lookAhead) {
          this.scheduleBgmStep(this.stepIndex, this.nextNoteTime);
          this.nextNoteTime += 0.44; // 차분한 ~68-72 BPM 감성 템포
          this.stepIndex = (this.stepIndex + 1) % this.melodyPattern.length;
        }
      }, 100);
    }

    stopBgm() {
      this.isBgmPlaying = false;
      if (this.schedulerId !== null) {
        clearInterval(this.schedulerId);
        this.schedulerId = null;
      }
    }

    scheduleBgmStep(step, time) {
      const freq = this.melodyPattern[step];
      if (freq) {
        this.playMusicBoxTone(freq, time, 0.78, 0.22);
      }

      const bassFreq = this.bassPattern[step];
      if (bassFreq) {
        this.playWarmPadTone(bassFreq, time, 1.55, 0.24);
      }
    }

    playMusicBoxTone(freq, time, duration, peakGain) {
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, time);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.12, time);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peakGain, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(this.bgmGain);

      osc.start(time);
      overtone.start(time);
      osc.stop(time + duration + 0.02);
      overtone.stop(time + duration + 0.02);
    }

    playWarmPadTone(freq, time, duration, peakGain) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peakGain, time + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(this.bgmGain);

      osc.start(time);
      osc.stop(time + duration + 0.05);
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0 : 0.85, now + 0.05);
      }
      if (!this.isMuted && !this.isBgmPlaying) {
        this.startBgm();
      }
      return this.isMuted;
    }

    playSfxTone(freq, delay, duration, type = 'sine', volume = 0.22) {
      if (!this.ensureContext() || this.isMuted) return;
      const start = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(start);
      osc.stop(start + duration + 0.02);
    }

    playFlip() {
      this.playSfxTone(480, 0, 0.07, 'triangle', 0.14);
      this.playSfxTone(660, 0.025, 0.07, 'sine', 0.1);
    }

    playSuccess() {
      this.playSfxTone(523.25, 0, 0.16, 'sine', 0.24);
      this.playSfxTone(659.25, 0.08, 0.18, 'sine', 0.24);
      this.playSfxTone(783.99, 0.16, 0.28, 'triangle', 0.2);
    }

    playError() {
      this.playSfxTone(240, 0, 0.14, 'triangle', 0.2);
      this.playSfxTone(196, 0.11, 0.2, 'triangle', 0.2);
    }

    playStageClear() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        this.playSfxTone(f, idx * 0.09, 0.34, 'sine', 0.24);
      });
    }

    playVictory() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, idx) => {
        this.playSfxTone(f, idx * 0.1, 0.45, 'triangle', 0.24);
      });
    }
  }

  /* =========================================================
   * 3. 유틸리티 함수
   * ========================================================= */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function evaluateMath(a, op, b) {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        if (b === 0 || a % b !== 0) return NaN;
        return a / b;
      default:
        return NaN;
    }
  }

  /**
   * 보드에 배치된 숫자 8개 중 서로 다른 2개와 연산기호 4개를 조합해
   * 도출 가능한 0 이상의 정수 결과값 풀에서 중복 없이 최대 10개의 목표 숫자를 추출
   */
  function generateMathTargets(numbers, count = 10) {
    const validSet = new Set();

    for (let i = 0; i < numbers.length; i++) {
      for (let j = 0; j < numbers.length; j++) {
        if (i === j) continue;
        const a = numbers[i];
        const b = numbers[j];

        for (const op of OPERATORS) {
          const res = evaluateMath(a, op, b);
          if (Number.isInteger(res) && res >= 0) {
            validSet.add(res);
          }
        }
      }
    }

    const pool = shuffleArray(Array.from(validSet));
    const targets = pool.slice(0, count);

    while (targets.length < count && pool.length > 0) {
      targets.push(pool[targets.length % pool.length]);
    }
    return targets;
  }

  /* =========================================================
   * 4. DOM 참조 및 게임 상태
   * ========================================================= */
  const els = {
    screenStart: document.getElementById('screen-start'),
    screenGame: document.getElementById('screen-game'),

    btnStart: document.getElementById('btn-start'),
    btnStartRules: document.getElementById('btn-start-rules'),
    btnRules: document.getElementById('btn-rules'),
    btnBgm: document.getElementById('btn-bgm'),
    bgmIcon: document.getElementById('bgm-icon'),
    bgmLabel: document.getElementById('bgm-label'),
    btnHome: document.getElementById('btn-home'),

    hudStage: document.getElementById('hud-stage'),
    hudTheme: document.getElementById('hud-theme'),
    hudProgress: document.getElementById('hud-progress'),
    hudTimer: document.getElementById('hud-timer'),

    memorizeBar: document.getElementById('memorize-bar'),
    memorizeSeconds: document.getElementById('memorize-seconds'),
    memorizeFill: document.getElementById('memorize-fill'),

    matchInstruction: document.getElementById('match-instruction'),
    matchStatusText: document.getElementById('match-status-text'),

    mathPanel: document.getElementById('math-panel'),
    mathQuestionNum: document.getElementById('math-question-num'),
    slot0: document.getElementById('slot-0'),
    slot1: document.getElementById('slot-1'),
    slot2: document.getElementById('slot-2'),
    mathTarget: document.getElementById('math-target'),
    mathFeedback: document.getElementById('math-feedback'),

    cardGrid: document.getElementById('card-grid'),

    overlayClear: document.getElementById('overlay-clear'),
    clearTitle: document.getElementById('clear-title'),
    clearDesc: document.getElementById('clear-desc'),
    clearNextInfo: document.getElementById('clear-next-info'),
    btnNextStage: document.getElementById('btn-next-stage'),

    overlayVictory: document.getElementById('overlay-victory'),
    victoryTime: document.getElementById('victory-time'),
    victoryAttempts: document.getElementById('victory-attempts'),
    btnPlayAgain: document.getElementById('btn-play-again'),

    overlayRules: document.getElementById('overlay-rules'),
    btnCloseRules: document.getElementById('btn-close-rules'),
    btnConfirmRules: document.getElementById('btn-confirm-rules')
  };

  const sound = new SoundEngine();

  const state = {
    isRunning: false,
    isPaused: false,
    stageIndex: 0,
    phase: 'idle', // 'idle' | 'memorize' | 'play' | 'clear' | 'victory'
    isLocked: false,

    cards: [],
    cardElements: [],

    // Stage 1~6
    flippedMatchCards: [],
    matchedPairs: 0,

    // Stage 7~8
    mathTargets: [],
    mathIndex: 0,
    mathSelected: [],

    // 타이머 & 통계
    totalElapsedMs: 0,
    lastTickTime: 0,
    playTimerId: null,

    memorizeDurationMs: 5000,
    memorizeRemainingMs: 0,
    memorizeIntervalId: null,

    pendingTimeouts: [],
    totalAttempts: 0
  };

  /* =========================================================
   * 5. 타이머 / 비동기 작업 관리
   * ========================================================= */
  function registerTimeout(fn, delay) {
    const id = window.setTimeout(() => {
      state.pendingTimeouts = state.pendingTimeouts.filter((t) => t !== id);
      fn();
    }, delay);
    state.pendingTimeouts.push(id);
    return id;
  }

  function clearAllPendingTimeouts() {
    state.pendingTimeouts.forEach((id) => clearTimeout(id));
    state.pendingTimeouts = [];
  }

  function clearMemorizeTimer() {
    if (state.memorizeIntervalId !== null) {
      clearInterval(state.memorizeIntervalId);
      state.memorizeIntervalId = null;
    }
  }

  function startPlayTimer() {
    stopPlayTimer();
    state.lastTickTime = performance.now();
    state.playTimerId = window.setInterval(() => {
      if (!state.isRunning || state.isPaused || state.phase === 'clear' || state.phase === 'victory') {
        state.lastTickTime = performance.now();
        return;
      }
      const now = performance.now();
      state.totalElapsedMs += now - state.lastTickTime;
      state.lastTickTime = now;
      updateElapsedDisplay();
    }, 250);
  }

  function stopPlayTimer() {
    if (state.playTimerId !== null) {
      clearInterval(state.playTimerId);
      state.playTimerId = null;
    }
  }

  function updateElapsedDisplay() {
    const secs = Math.floor(state.totalElapsedMs / 1000);
    els.hudTimer.textContent = `⏱ ${formatTime(secs)}`;
  }

  /* =========================================================
   * 6. 게임 시작 및 스테이지 초기화
   * ========================================================= */
  function startNewGame() {
    clearAllPendingTimeouts();
    clearMemorizeTimer();

    sound.ensureContext();
    if (!sound.isMuted) {
      sound.startBgm();
    }

    state.isRunning = true;
    state.isPaused = false;
    state.stageIndex = 0;
    state.totalElapsedMs = 0;
    state.totalAttempts = 0;

    els.screenStart.classList.add('hidden');
    els.screenGame.classList.remove('hidden');
    els.btnHome.classList.remove('hidden');
    els.overlayClear.classList.add('hidden');
    els.overlayVictory.classList.add('hidden');

    updateElapsedDisplay();
    startPlayTimer();
    loadStage(0);
  }

  function goToHome() {
    clearAllPendingTimeouts();
    clearMemorizeTimer();
    stopPlayTimer();

    state.isRunning = false;
    state.isPaused = false;
    state.phase = 'idle';

    els.overlayClear.classList.add('hidden');
    els.overlayVictory.classList.add('hidden');
    els.screenGame.classList.add('hidden');
    els.screenStart.classList.remove('hidden');
    els.btnHome.classList.add('hidden');
  }

  function loadStage(index) {
    clearAllPendingTimeouts();
    clearMemorizeTimer();

    state.stageIndex = index;
    state.phase = 'memorize';
    state.isLocked = true;
    state.flippedMatchCards = [];
    state.matchedPairs = 0;
    state.mathSelected = [];
    state.mathIndex = 0;

    const config = STAGES[index];
    const isMath = config.mode === 'math';

    // HUD 업데이트
    els.hudStage.textContent = `Stage ${config.stage} / ${STAGES.length}`;
    els.hudTheme.textContent = config.theme;
    els.hudTheme.classList.toggle('is-math', isMath);

    if (isMath) {
      els.hudProgress.textContent = `문제: 1 / ${config.totalQuestions}`;
    } else {
      els.hudProgress.textContent = '남은 쌍: 6';
    }

    // 배너 초기화
    els.memorizeBar.classList.remove('hidden');
    els.matchInstruction.classList.add('hidden');
    els.mathPanel.classList.add('hidden');

    // 카드 데이터 생성
    if (isMath) {
      const allNumbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      const chosenNumbers = allNumbers.slice(0, 8);
      const rawItems = [
        ...chosenNumbers.map((num) => ({ type: 'number', value: num })),
        ...OPERATORS.map((op) => ({ type: 'operator', value: op }))
      ];
      state.cards = shuffleArray(rawItems).map((item, idx) => ({
        index: idx,
        backLabel: ALPHABET_LABELS[idx],
        colorTheme: 'red',
        mode: 'math',
        type: item.type,
        value: item.value
      }));
      state.mathTargets = generateMathTargets(chosenNumbers, config.totalQuestions);
    } else {
      const doubled = [...config.items, ...config.items];
      state.cards = shuffleArray(doubled).map((item, idx) => ({
        index: idx,
        backLabel: NUMBER_LABELS[idx],
        colorTheme: 'blue',
        mode: 'match',
        key: item.key,
        emoji: item.emoji || null,
        flag: item.flag || null,
        label: item.label || (item.flag ? item.flag.label : ''),
        matched: false
      }));
    }

    renderBoard();
    startMemorizeCountdown(config.memorizeSeconds);
  }

  function renderBoard() {
    els.cardGrid.innerHTML = '';
    state.cardElements = [];

    state.cards.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `card card--${card.colorTheme} is-flipped`;
      btn.dataset.index = String(idx);
      btn.setAttribute('aria-label', `${card.backLabel}번 카드`);

      const frontClass =
        card.mode === 'math'
          ? card.type === 'operator'
            ? 'card-face card-face--front is-operator'
            : 'card-face card-face--front is-number'
          : 'card-face card-face--front';

      let frontInner = '';
      if (card.mode === 'match') {
        if (card.flag) {
          frontInner = `
            <div class="card-svg-flag">${card.flag.svg}</div>
            <span class="card-sub-caption">${card.flag.label}</span>
          `;
        } else {
          frontInner = `<span class="card-emoji" aria-hidden="true">${card.emoji}</span>`;
        }
      } else {
        const tag = card.type === 'operator' ? '기호' : '숫자';
        frontInner = `
          <span class="card-math-value">${card.value}</span>
          <span class="card-math-tag">${tag}</span>
        `;
      }

      btn.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-face--back">
            <span class="card-label">${card.backLabel}</span>
          </div>
          <div class="${frontClass}">
            ${frontInner}
          </div>
        </div>
      `;

      btn.addEventListener('click', () => handleCardClick(idx));
      els.cardGrid.appendChild(btn);
      state.cardElements.push(btn);
    });
  }

  /* =========================================================
   * 7. 암기 카운트다운 및 게임 전환
   * ========================================================= */
  function startMemorizeCountdown(seconds) {
    state.memorizeDurationMs = seconds * 1000;
    state.memorizeRemainingMs = state.memorizeDurationMs;
    updateMemorizeUI();

    let lastTime = performance.now();
    state.memorizeIntervalId = window.setInterval(() => {
      const now = performance.now();
      if (state.isPaused) {
        lastTime = now;
        return;
      }

      state.memorizeRemainingMs = Math.max(0, state.memorizeRemainingMs - (now - lastTime));
      lastTime = now;
      updateMemorizeUI();

      if (state.memorizeRemainingMs <= 0) {
        clearMemorizeTimer();
        beginPlayPhase();
      }
    }, 100);
  }

  function updateMemorizeUI() {
    const remainSec = Math.ceil(state.memorizeRemainingMs / 1000);
    const pct = (state.memorizeRemainingMs / state.memorizeDurationMs) * 100;
    els.memorizeSeconds.textContent = `${remainSec}초`;
    els.memorizeFill.style.width = `${pct}%`;
  }

  function beginPlayPhase() {
    state.phase = 'play';
    state.isLocked = false;

    // 모든 카드 뒷면(숫자 1~12 또는 알파벳 A~L)으로 뒤집기
    state.cardElements.forEach((el) => el.classList.remove('is-flipped'));
    sound.playFlip();

    els.memorizeBar.classList.add('hidden');
    const config = STAGES[state.stageIndex];

    if (config.mode === 'match') {
      els.matchInstruction.classList.remove('hidden');
      els.matchStatusText.textContent = '같은 그림의 카드 2장을 찾아보세요!';
    } else {
      els.mathPanel.classList.remove('hidden');
      renderMathQuestion();
    }
  }

  /* =========================================================
   * 8. 카드 클릭 처리 (짝 맞추기 & 사칙연산)
   * ========================================================= */
  function handleCardClick(index) {
    if (state.phase !== 'play' || state.isLocked || state.isPaused) return;

    const card = state.cards[index];
    const cardEl = state.cardElements[index];
    if (!card || !cardEl) return;

    // 이미 뒤집혔거나 매칭된 카드는 무시
    if (cardEl.classList.contains('is-flipped') || card.matched) return;

    cardEl.classList.add('is-flipped');
    sound.playFlip();

    if (card.mode === 'match') {
      handleMatchSelection(card, cardEl);
    } else {
      handleMathSelection(card, cardEl);
    }
  }

  /* ----- [Stage 1~6] 그림 짝 맞추기 로직 ----- */
  function handleMatchSelection(card, cardEl) {
    state.flippedMatchCards.push({ card, cardEl });

    if (state.flippedMatchCards.length < 2) return;

    state.totalAttempts += 1;
    state.isLocked = true;

    const [first, second] = state.flippedMatchCards;

    if (first.card.key === second.card.key) {
      first.card.matched = true;
      second.card.matched = true;
      first.cardEl.classList.add('is-matched');
      second.cardEl.classList.add('is-matched');

      state.matchedPairs += 1;
      const remain = 6 - state.matchedPairs;
      els.hudProgress.textContent = `남은 쌍: ${remain}`;
      els.matchStatusText.textContent =
        remain > 0 ? `짝을 찾았어요! (${state.matchedPairs} / 6 쌍 완료)` : '모든 짝을 찾았습니다! 🎉';

      sound.playSuccess();
      state.flippedMatchCards = [];
      state.isLocked = false;

      if (state.matchedPairs === 6) {
        registerTimeout(() => handleStageClear(), 550);
      }
    } else {
      els.matchStatusText.textContent = '그림이 달라요! 위치를 다시 기억해보세요.';
      sound.playError();

      registerTimeout(() => {
        first.cardEl.classList.remove('is-flipped');
        second.cardEl.classList.remove('is-flipped');
        state.flippedMatchCards = [];
        state.isLocked = false;
        els.matchStatusText.textContent = '같은 그림의 카드 2장을 찾아보세요!';
      }, 800);
    }
  }

  /* ----- [Stage 7~8] 사칙연산 퀴즈 로직 ----- */
  function renderMathQuestion() {
    const config = STAGES[state.stageIndex];
    const target = state.mathTargets[state.mathIndex];

    els.hudProgress.textContent = `문제: ${state.mathIndex + 1} / ${config.totalQuestions}`;
    els.mathQuestionNum.textContent = `문제 ${state.mathIndex + 1} / ${config.totalQuestions}`;
    els.mathTarget.textContent = String(target);
    els.mathFeedback.textContent = '';
    els.mathFeedback.className = 'math-feedback';

    resetMathSlots();
  }

  function resetMathSlots() {
    [els.slot0, els.slot1, els.slot2].forEach((slot, idx) => {
      slot.textContent = '?';
      slot.className = idx === 1 ? 'eq-slot eq-slot-op' : 'eq-slot';
    });
  }

  function handleMathSelection(card, cardEl) {
    const slotElements = [els.slot0, els.slot1, els.slot2];
    const pos = state.mathSelected.length;

    state.mathSelected.push({ card, cardEl });
    const slotEl = slotElements[pos];
    slotEl.textContent = String(card.value);
    slotEl.classList.add('is-filled');

    if (state.mathSelected.length < 3) return;

    state.totalAttempts += 1;
    state.isLocked = true;

    const [s0, s1, s2] = state.mathSelected;
    const isOrderValid =
      s0.card.type === 'number' &&
      s1.card.type === 'operator' &&
      s2.card.type === 'number';

    const target = state.mathTargets[state.mathIndex];
    const result = isOrderValid ? evaluateMath(s0.card.value, s1.card.value, s2.card.value) : NaN;
    const isCorrect = isOrderValid && Number.isInteger(result) && result === target;

    if (isCorrect) {
      slotElements.forEach((el) => el.classList.add('is-correct'));
      els.mathFeedback.textContent = `정답입니다! ${s0.card.value} ${s1.card.value} ${s2.card.value} = ${target} 🎉`;
      els.mathFeedback.className = 'math-feedback is-success';
      sound.playSuccess();

      registerTimeout(() => {
        state.mathSelected.forEach((item) => item.cardEl.classList.remove('is-flipped'));
        state.mathSelected = [];
        state.mathIndex += 1;

        const config = STAGES[state.stageIndex];
        if (state.mathIndex >= config.totalQuestions) {
          state.isLocked = false;
          handleStageClear();
        } else {
          renderMathQuestion();
          state.isLocked = false;
        }
      }, 900);
    } else {
      slotElements.forEach((el) => el.classList.add('is-wrong'));
      state.mathSelected.forEach((item) => item.cardEl.classList.add('is-shake'));

      if (!isOrderValid) {
        els.mathFeedback.textContent = '순서 오류! [숫자] → [연산기호] → [숫자] 순서로 선택하세요.';
      } else if (Number.isNaN(result)) {
        els.mathFeedback.textContent = `오답! ${s0.card.value} ÷ ${s2.card.value} 은(는) 나누어떨어지지 않습니다.`;
      } else {
        els.mathFeedback.textContent = `오답! (${s0.card.value} ${s1.card.value} ${s2.card.value} = ${result}, 목표: ${target})`;
      }
      els.mathFeedback.className = 'math-feedback is-error';
      sound.playError();

      registerTimeout(() => {
        state.mathSelected.forEach((item) => {
          item.cardEl.classList.remove('is-shake');
          item.cardEl.classList.remove('is-flipped');
        });
        state.mathSelected = [];
        resetMathSlots();
        els.mathFeedback.textContent = '';
        els.mathFeedback.className = 'math-feedback';
        state.isLocked = false;
      }, 950);
    }
  }

  /* =========================================================
   * 9. 스테이지 클리어 & 최종 축하 화면
   * ========================================================= */
  function handleStageClear() {
    const current = STAGES[state.stageIndex];
    const isFinalStage = state.stageIndex === STAGES.length - 1;

    if (isFinalStage) {
      state.phase = 'victory';
      stopPlayTimer();
      sound.playVictory();

      const totalSeconds = Math.floor(state.totalElapsedMs / 1000);
      els.victoryTime.textContent = formatTime(totalSeconds);
      els.victoryAttempts.textContent = `${state.totalAttempts}회`;
      els.overlayVictory.classList.remove('hidden');
      return;
    }

    state.phase = 'clear';
    sound.playStageClear();

    const next = STAGES[state.stageIndex + 1];
    els.clearTitle.textContent = `Stage ${current.stage} 클리어!`;
    els.clearDesc.textContent =
      current.mode === 'match'
        ? `'${current.theme}' 6쌍을 모두 찾았습니다!`
        : `'${current.theme}' 10문제를 모두 맞혔습니다!`;

    if (next.mode === 'math') {
      els.clearNextInfo.textContent = `다음은 Stage ${next.stage} (${next.theme})! 10초 동안 숫자·연산기호 위치를 기억하고 10문제를 풀어보세요.`;
    } else {
      els.clearNextInfo.textContent = `다음은 Stage ${next.stage} (${next.theme})! 5초 동안 그림의 위치를 기억해보세요.`;
    }

    els.overlayClear.classList.remove('hidden');
  }

  /* =========================================================
   * 10. 규칙 모달 & BGM 버튼 이벤트
   * ========================================================= */
  function openRulesModal() {
    state.isPaused = true;
    els.overlayRules.classList.remove('hidden');
  }

  function closeRulesModal() {
    els.overlayRules.classList.add('hidden');
    state.isPaused = false;
    state.lastTickTime = performance.now();
  }

  function updateBgmButtonUI(isMuted) {
    els.btnBgm.classList.toggle('is-muted', isMuted);
    els.btnBgm.setAttribute('aria-pressed', String(!isMuted));
    els.bgmIcon.textContent = isMuted ? '🔇' : '🔊';
    els.bgmLabel.textContent = isMuted ? 'BGM 꺼짐' : 'BGM 켜짐';
  }

  function bindEvents() {
    els.btnStart.addEventListener('click', startNewGame);
    els.btnPlayAgain.addEventListener('click', startNewGame);
    els.btnHome.addEventListener('click', goToHome);

    els.btnNextStage.addEventListener('click', () => {
      els.overlayClear.classList.add('hidden');
      loadStage(state.stageIndex + 1);
    });

    els.btnRules.addEventListener('click', openRulesModal);
    els.btnStartRules.addEventListener('click', openRulesModal);
    els.btnCloseRules.addEventListener('click', closeRulesModal);
    els.btnConfirmRules.addEventListener('click', closeRulesModal);

    els.overlayRules.addEventListener('click', (e) => {
      if (e.target === els.overlayRules) {
        closeRulesModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.overlayRules.classList.contains('hidden')) {
        closeRulesModal();
      }
    });

    els.btnBgm.addEventListener('click', () => {
      sound.ensureContext();
      const muted = sound.toggleMute();
      updateBgmButtonUI(muted);
    });
  }

  bindEvents();
})();
