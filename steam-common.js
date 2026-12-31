(function () {
  const params = new URLSearchParams(window.location.search);
  const isEmbed = params.get('embed') === '1';
  if (isEmbed) {
    document.body.classList.add('embed-mode');
  }

  let soundEnabled = true;
  let audioCtx = null;

  function loadTheme() {
    try {
      const saved = localStorage.getItem('steam_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    if (typeof window !== 'undefined' && window.matchMedia) {
      try {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
      } catch (_) {}
    }
    return 'light';
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    if (document.documentElement && document.documentElement.setAttribute) {
      document.documentElement.setAttribute('data-theme', t);
    }
    try { localStorage.setItem('steam_theme', t); } catch (_) {}
    const btn = document.getElementById ? document.getElementById('steamThemeBtn') : null;
    if (btn) {
      btn.textContent = t === 'dark' ? '☀️ 亮色' : '🌙 暗色';
      btn.title = t === 'dark' ? '切換為亮色模式' : '切換為暗色模式';
    }
    const embBtn = document.getElementById ? document.getElementById('steamEmbedThemeBtn') : null;
    if (embBtn) {
      embBtn.textContent = t === 'dark' ? '☀️ 亮色' : '🌙 暗色';
      embBtn.title = t === 'dark' ? '切換為亮色模式' : '切換為暗色模式';
    }
    return t;
  }

  let currentTheme = applyTheme(loadTheme());

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq = 520, duration = 0.08, type = 'sine', gainVal = 0.06) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  function playSuccess() {
    playTone(523.25, 0.1, 'triangle', 0.07);
    setTimeout(() => playTone(659.25, 0.1, 'triangle', 0.07), 90);
    setTimeout(() => playTone(783.99, 0.16, 'triangle', 0.08), 180);
  }

  function playPop() {
    playTone(440, 0.05, 'sine', 0.05);
  }

  // ==================== Playful Web Audio Gag Sound Effects ====================
  function playSlideWhistle(up = true) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(up ? 320 : 1200, now);
      osc.frequency.exponentialRampToValueAtTime(up ? 1350 : 240, now + 0.36);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.39);
    } catch (_) {}
  }

  function playDuckQuack() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [0, 0.16].forEach((offset) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(340, now + offset);
        osc.frequency.exponentialRampToValueAtTime(190, now + offset + 0.12);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1100, now + offset);
        filter.Q.setValueAtTime(3.5, now + offset);
        gain.gain.setValueAtTime(0.11, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.14);
      });
    } catch (_) {}
  }

  function playBoing() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.32);
      lfo.frequency.setValueAtTime(22, now);
      lfoGain.gain.setValueAtTime(45, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.37);
      lfo.stop(now + 0.37);
    } catch (_) {}
  }

  function playRaspberry() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.linearRampToValueAtTime(62, now + 0.28);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.31);
    } catch (_) {}
  }

  function playFanfare8Bit() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 80, 160, 240, 360, 440];
    notes.forEach((f, i) => {
      setTimeout(() => playTone(f, i === notes.length - 1 ? 0.24 : 0.09, 'square', 0.06), times[i]);
    });
  }

  function playRcxBeep() {
    // Classic 1999 LEGO RCX 2-tone startup chirp!
    playTone(1046.5, 0.08, 'square', 0.07);
    setTimeout(() => playTone(1567.98, 0.14, 'square', 0.07), 95);
  }

  // ==================== 1999 LEGO RCX Mega Easter Egg (Unlock at 10 Unique Labs) ====================
  function loadVisitedLabs() {
    try { return JSON.parse(localStorage.getItem('steam_visited_labs') || '[]'); } catch (_) { return []; }
  }
  function saveVisitedLabs(arr) {
    try { localStorage.setItem('steam_visited_labs', JSON.stringify(arr)); } catch (_) {}
  }

  function showRcxOriginModal() {
    if (!document.createElement || !document.body) return;
    let overlay = document.getElementById('steamRcxModal');
    if (overlay) {
      overlay.classList.add('open');
      playRcxBeep();
      return;
    }
    overlay = document.createElement('div');
    overlay.id = 'steamRcxModal';
    overlay.className = 'rcx-overlay open';
    overlay.innerHTML = `
      <div class="rcx-modal" role="dialog" aria-modal="true" aria-labelledby="rcxTitle">
        <button type="button" class="rcx-close" id="rcxCloseBtn" aria-label="關閉">✕</button>
        <div class="rcx-kicker">🏆 探索 10 個實驗室解鎖・CAVEDU 隱藏大彩蛋</div>
        <h2 id="rcxTitle">🟡 1999 年的黃色方塊：LEGO RCX 的起點</h2>
        <div class="rcx-brick-wrap" aria-hidden="true">
          <svg viewBox="0 0 280 138" width="240" height="118">
            <rect x="18" y="14" width="244" height="112" rx="14" fill="#facc15" stroke="#a16207" stroke-width="4"/>
            <rect x="44" y="4" width="26" height="12" rx="3" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
            <rect x="86" y="4" width="26" height="12" rx="3" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
            <rect x="168" y="4" width="26" height="12" rx="3" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
            <rect x="210" y="4" width="26" height="12" rx="3" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
            <rect x="36" y="24" width="44" height="16" rx="3" fill="#334155"/>
            <rect x="118" y="24" width="44" height="16" rx="3" fill="#334155"/>
            <rect x="200" y="24" width="44" height="16" rx="3" fill="#334155"/>
            <text x="58" y="36" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="bold">1</text>
            <text x="140" y="36" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="bold">2</text>
            <text x="222" y="36" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="bold">3</text>
            <rect x="74" y="48" width="132" height="44" rx="6" fill="#84a98c" stroke="#1e293b" stroke-width="3"/>
            <text x="140" y="76" text-anchor="middle" fill="#0f172a" font-family="monospace" font-size="22" font-weight="900">1999 RCX</text>
            <rect x="36" y="102" width="38" height="14" rx="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
            <rect x="84" y="102" width="38" height="14" rx="4" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
            <rect x="158" y="102" width="38" height="14" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
            <rect x="206" y="102" width="38" height="14" rx="4" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
            <text x="55" y="112" text-anchor="middle" fill="#fff" font-size="8" font-weight="bold">ON</text>
            <text x="103" y="112" text-anchor="middle" fill="#fff" font-size="8" font-weight="bold">RUN</text>
            <text x="177" y="112" text-anchor="middle" fill="#fff" font-size="8" font-weight="bold">VIEW</text>
            <text x="225" y="112" text-anchor="middle" fill="#fff" font-size="8" font-weight="bold">PRGM</text>
          </svg>
        </div>
        <p class="rcx-story">
          恭喜你親手探索超過 <strong>10 個科學互動實驗</strong>！<br><br>
          你知道嗎？<strong>CAVEDU 教育團隊</strong>的起點，其實可以一路追溯到 <strong>1999 年那顆經典的黃色 LEGO MINDSTORMS RCX</strong>！當年它只有一顆 8 位元微處理器、32 KB 記憶體、還要靠紅外線發射塔慢慢傳程式——卻就是這顆會「嗶嗶叫」的黃色積木，讓我們一腳踏入了<strong>機器人與動手做 STEAM 教學</strong>的世界。<br><br>
          從 1999 年的 LEGO RCX、NXT、Arduino、micro:bit、樹莓派，一路走到今天你在瀏覽器就能免費玩到的 <strong>100 個 STEAM 互動實驗與 Physical AI</strong>，二十多年來我們最沒變的初衷永遠只有一句話：<strong>「讓每個人都能親手把好奇心變成會動的作品！」</strong>
        </p>
        <div class="rcx-actions">
          <a class="btn btn-primary" href="cavedu-domo.html">🚪 進入 CAVEDU 秘密工作室（找阿吉老師 &amp; Antigravity 聊天！）→</a>
          <button type="button" class="btn btn-amber" id="rcxBeepBtn">🔊 聽 1999 RCX 嗶聲</button>
          <a class="btn" href="https://blog.cavedu.com/" target="_blank" rel="noopener">📚 CAVEDU 部落格</a>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#rcxCloseBtn').addEventListener('click', () => overlay.classList.remove('open'));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('open'); });
    overlay.querySelector('#rcxBeepBtn').addEventListener('click', () => { playRcxBeep(); spawnEmojiRain(['🟡', '🤖', '⚙️', '✨', '🎉'], 20); });
    playRcxBeep();
  }

  function recordLabExploration(currentId) {
    if (!currentId) return;
    const visited = loadVisitedLabs();
    const isNew = !visited.includes(currentId);
    if (isNew) {
      visited.push(currentId);
      saveVisitedLabs(visited);
    }
    const pill = document.getElementById ? document.getElementById('steamRcxPill') : null;
    if (pill) {
      if (visited.length >= 10) {
        pill.textContent = '🏆 1999 RCX 故事';
        pill.classList.add('rcx-unlocked');
        pill.title = '已探索 10+ 實驗！點我看 CAVEDU 1999 LEGO RCX 隱藏大彩蛋';
      } else {
        pill.textContent = `🧭 探索 ${visited.length}/10`;
        pill.title = `再玩 ${10 - visited.length} 個不同實驗，解鎖 CAVEDU 1999 隱藏大彩蛋！`;
      }
    }
    const alreadyShown = loadCount('steam_rcx_shown') > 0;
    if (visited.length >= 10 && !alreadyShown && !isEmbed) {
      saveCount('steam_rcx_shown', 1);
      unlockEgg('cavedu-1999-rcx', '探索滿 10 個實驗！解鎖「CAVEDU 1999 LEGO RCX 起源大彩蛋」！');
      setTimeout(() => showRcxOriginModal(), 900);
    }
  }

  // ==================== Key Tech One-Liner + Core Code Snippet (All 100 Labs) ====================
  const KEY_TECH_OVERRIDES = {
    'lever': { tech: '透過「力矩 τ = F × d」即時計算左右兩側總力矩差，以阻尼角加速度模擬翹翹板傾斜平衡。', code: `const torqueL = leftWeights.reduce((s, w) => s + w.mass * w.dist, 0);\nconst torqueR = rightWeights.reduce((s, w) => s + w.mass * w.dist, 0);\nconst targetAngle = Math.max(-0.35, Math.min(0.35, (torqueR - torqueL) * 0.012));` },
    'gears': { tech: '依相鄰齒輪齒數比計算角速度 ω₂ = -ω₁ × (N₁ / N₂)，負號精準還原嚙合齒輪的反向旋轉。', code: `let omega = baseSpeed;\ngears.forEach((g, i) => {\n  if (i > 0) omega = -omega * (gears[i - 1].teeth / g.teeth);\n  g.angle += omega * dt;\n});` },
    'inclined-plane': { tech: '將重力分解為沿斜面的下拉分力 mg·sinθ 與正向摩擦力 μmg·cosθ，驗證省力與拉長距離的功守恆。', code: `const fGravity = mass * 9.8 * Math.sin(rad);\nconst fFriction = mu * mass * 9.8 * Math.cos(rad);\nconst fPull = fGravity + fFriction; // 沿斜面推拉所需合力` },
    'pulley': { tech: '以承重繩段數 N 計算省力比 F = W / N，並同步將拉繩距離放大為位移的 N 倍。', code: `const effortN = loadN / supportingRopes;\nconst ropePulled = liftHeight * supportingRopes;\nconst workDone = effortN * ropePulled; // 理想狀態功守恆` },
    'wheel-axle': { tech: '利用輪半徑 R 與軸半徑 r 的同軸力矩平衡（F_輪 × R = F_軸 × r），切換省力與省時模式。', code: `const ratio = wheelRadius / axleRadius;\nconst effort = mode === 'wheel' ? load / ratio : load * ratio;\nwheelAngle += angularSpeed * dt;` },
    'wedge-screw': { tech: '將斜面角度公式延伸為劈的機械利益 MA = L / t 與螺旋的圓周螺距比 MA = 2πr / pitch。', code: `const maWedge = bladeLength / bladeThickness;\nconst maScrew = (2 * Math.PI * handleRadius) / threadPitch;` },
    'bridge-truss': { tech: '比較平板、拱橋與三角形桁架的抗彎剛度門檻，當卡車載重超過極限時觸發形變與斷裂物理。', code: `const stress = truckWeight / bridgeCapacity[type];\nconst sagPx = Math.min(40, stress * 18);\nif (stress > 1.0) triggerCollapse();` },
    'wave-simulator': { tech: '把海面拆成幾十個頻譜分量（波長對數分布＋Phillips 式能量衰減），每個分量依色散關係 ω=√(gk) 演進，在 vertex shader 逐分量疊加，水平位移 Jacobian 當白泡沫門檻。', code: `const k = 2 * Math.PI / wavelength;\nconst omega = Math.sqrt(9.81 * k); // 色散關係：長波跑得快\n// shader 內逐分量疊加：y += amp * sin(k*dot(dir,xz) - omega*t + phase)` },
    'pid-drone': { tech: '以真實時間步長 dt 執行閉迴路 PID 控制，結合比例 P、積分 I 抗重力與微分 D 阻尼抑制震盪。', code: `const err = TARGET_Y - y;\ninteg = clamp(integ + err * dt, -25, 25);\nconst thrust = clamp(9.8 + kp * err + ki * integ - kd * vy, 0, 28);\nvy += (thrust - 9.8) * dt; y += vy * dt;` },

    'buoyancy': { tech: '依阿基米德原理嚴格分離「材料體積 V」與「密封船殼最大排水容量 C」，以一致 g = 10 N/kg 求解重量 W = mg、最大浮力 Fmax = ρCg 與實際排水 D = min(C, m/ρ)。', code: `const g = 10; // N/kg，與畫面讀數一致\nconst massKg = materialRho * materialVolL;\nconst weightN = massKg * g;\nconst fMaxN = fluidRho * capacityL * g;\nconst dispL = Math.min(capacityL, massKg / fluidRho);\nconst buoyN = fluidRho * dispL * g;` },
    'circuits': { tech: '根據串聯分壓或並聯等壓規則即時重算支路電流，並以動畫粒子流速視覺化電子流動。', code: `const totalV = batteries * 1.5;\nconst bulbV = isParallel ? totalV : (broken ? 0 : totalV / 2);\nconst brightness = broken && !isParallel ? 0 : Math.min(1, bulbV / 3.0);` },
    'capacitor-boom': { tech: '以指數 RC 充放電曲線更新電容電壓，並累積過壓／反接熱應力至 100% 觸發粒子爆漿與螢幕震動。', code: `vc += (targetV - vc) * (1 - Math.exp(-dt / tau));\nconst overload = reversed || vs > ratedV;\nif (overload) stress = Math.min(100, stress + 1.4);\nif (stress >= 100) spawnExplosion(cx, cy);` },
    'led-burnout': { tech: '以歐姆定律計算流經 LED 的限流電流 I = (Vs - Vf) / R，超過安全電流門檻即觸發燒毀冒煙動畫。', code: `const currentMa = ((vs - 2.0) / Math.max(1, resistorOhm)) * 1000;\nif (currentMa > 45) { burned = true; spawnSmoke(); }` },
    'ohms-law': { tech: '即時求解歐姆定律 I = V / R 與焦耳電功率 P = V × I，並將每組操作點繪製於 V-I 特性圖。', code: `const currentA = voltage / resistance;\nconst powerW = voltage * currentA;\nconst overheat = powerW > 2.5;` },
    'logic-gates': { tech: '以 JavaScript 位元與布林邏輯運算子即時求值 AND / OR / NOT / XOR / NAND，同步高亮真值表列。', code: `const gates = { AND: a & b, OR: a | b, XOR: a ^ b, NAND: (a & b) ^ 1 };\nconst out = gates[selectedGate];` },
    'rgb-led-mixer': { tech: '將 RGB 8-bit 數值 (0~255) 對應為光三原色加色混合，並同步繪製 Arduino analogWrite PWM 方波占空比。', code: `const dutyPct = Math.round((pwmVal / 255) * 100);\nconst cssColor = \`rgb(\${r}, \${g}, \${b})\`;` },
    'servo-pwm': { tech: '將目標角度 (0°~180°) 線性映射到標準伺服機脈衝寬度 (500~2500 µs)，驅動機械臂平滑旋轉。', code: `const pulseUs = Math.round(500 + (angle / 180) * 2000);\nctx.rotate((angle - 90) * Math.PI / 180);` },
    'ultrasonic-radar': { tech: '依聲速 340 m/s 換算往返微秒回波時間 t = 2d / 0.0343，搭配極座標掃描線渲染雷達畫面。', code: `const echoUs = Math.round((distanceCm * 2) / 0.0343);\nconst detectedDist = (echoUs * 0.0343) / 2;` },

    'sound-waves': { tech: '使用瀏覽器原生 Web Audio API OscillatorNode 即時合成正弦／方波／鋸齒波，同步在 Canvas 繪製示波器波形。', code: `const osc = audioCtx.createOscillator();\nosc.type = waveform; osc.frequency.value = freqHz;\nosc.connect(gainNode).connect(audioCtx.destination);` },
    'synth-harmonics': { tech: '將 1～6 倍整數泛音的獨立 OscillatorNode 並聯混音，即時驗證傅立葉級數 y(t) = Σ aₙ sin(nωt)。', code: `let y = 0;\namps.forEach((a, n) => { y += a * Math.sin((n + 1) * phase); });\nctx.lineTo(x, cy - (y / sum) * 90);` },
    'beat-drum-pad': { tech: '以純數學振盪器頻率滑降與白噪音濾波合成大鼓、小鼓與銅鈸，配合 16 步進計時器依 BPM 循環播放。', code: `// 合成大鼓 Kick：頻率 150Hz 瞬間滑降到 40Hz\nosc.frequency.setValueAtTime(150, now);\nosc.frequency.exponentialRampToValueAtTime(40, now + 0.12);` },
    'theremin-synth': { tech: '監聽指標 X/Y 座標，以指數映射連續控制 Web Audio 振盪器頻率與 GainNode 音量實現隔空演奏。', code: `const freq = 130 * Math.pow(2, (pointerX / w) * 3);\nconst vol = Math.max(0.01, 1 - pointerY / h);\nosc.frequency.setTargetAtTime(freq, now, 0.02);` },
    'chladni-patterns': { tech: '以二維平板駐波節線方程式 cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0 驅動 1600 顆沙粒往波節線聚集。', code: `const amp = Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y)\n          - Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y);\np.x += (Math.random() - 0.5) * Math.abs(amp) * 0.04;` },
    'mic-spectrum': { tech: '串接 getUserMedia 麥克風串流與 Web Audio AnalyserNode，即時執行快速傅立葉轉換 (FFT) 取得頻譜能量。', code: `const analyser = actx.createAnalyser();\nanalyser.fftSize = 256;\nanalyser.getByteFrequencyData(freqData);\nconst peakHz = (maxIdx * actx.sampleRate) / analyser.fftSize;` },

    'resonance-bridge': { tech: '以標準阻尼受迫振動振幅公式 A(f) ∝ 1/√[(1−r²)² + (2ζr)²] 模擬自然頻率共振峰。', code: `const r = driveFreq / naturalFreq;\nconst gain = 1 / Math.hypot(1 - r * r, 2 * zeta * r);\nconst deckY = baseY + Math.sin(u * Math.PI * 2) * Math.sin(phase) * amp;` },
    'carbon-footprint': { tech: '採用 IPCC 對數輻射強迫近似 ΔF = 5.35·ln(CO₂/280) 與平衡升溫模型，並以蒙地卡羅粒子模擬紅外線反射。', code: `const ratio = co2 / 280;\nconst rf = 5.35 * Math.log(ratio);\nconst tempC = 13.8 + 3.0 * Math.log2(ratio);` },
    'chemical-equilibrium': { tech: '以凡特荷夫方程式計算溫度對應的平衡常數 Kp(T)，再由解離度 α = √[Kp/(Kp+4P)] 精準求得 NO₂ 莫耳分率。', code: `const kp = 0.145 * Math.exp((-57200 / 8.314) * (1 / T - 1 / 298.15));\nconst alpha = Math.sqrt(kp / (kp + 4 * pressure));\nconst xNO2 = (2 * alpha) / (1 + alpha);` },
    'gravity-well': { tech: '以固定光速向量步進積分模擬光束經過黑洞重力井的彎折軌跡，並判斷是否跌入事件視界 Rs。', code: `const f = (mass * 420) / (r * r * r);\nvx += dx * f; vy += dy * f;\nconst spd = Math.hypot(vx, vy);\nvx = (vx / spd) * c; vy = (vy / spd) * c;` },
    'rocket-launch': { tech: '以真實時間步長 dt 追蹤火箭質量隨拋棄第一節驟降的淨加速度 a = F/m − g，驅動火箭衝破 100 km 卡門線。', code: `const mass = staged ? 0.55 : 1.0;\nconst acc = (thrust * 0.42) / mass - 9.8;\nvel = Math.max(0, vel + acc * 0.18 * stepScale);` },
    'acid-base': { tech: '將連續 pH 值 (1~13.5) 透過分段 HSL 色彩插值映射為紫色高麗菜花青素光譜，並同步判定石蕊試紙變色。', code: `const type = ph < 6.8 ? '酸性' : ph > 7.2 ? '鹼性' : '中性';\nconst hue = ph < 7 ? 330 - (7 - ph) * 12 : 250 - (ph - 7) * 28;` },
    'dna-builder': { tech: '以正弦相位差繪製旋轉雙股螺旋骨架，並用查表字典 {A:T, T:A, C:G, G:C} 即時檢核鹼基互補配對。', code: `const PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };\nconst isCorrect = pickedBase === PAIR[templateSeq[idx]];\nconst y1 = cy - sep, y2 = cy + sep;` },
    'neural-perceptron': { tech: '實作經典感知器學習規則：每當線性預測符號與標籤不符時，依學習率 lr 即時修正權重 w₁、w₂ 與偏差 b。', code: `const pred = w1 * p.x + w2 * p.y + b >= 0 ? 1 : -1;\nif (pred !== p.label) {\n  w1 += lr * p.label * p.x; w2 += lr * p.label * p.y; b += lr * p.label;\n}` },
    'gradient-descent': { tech: '沿目標函數導數負方向迭代更新位置 x ← x − η·f′(x)，直觀呈現學習率過大震盪與剛剛好收斂的差異。', code: `const grad = dLossDx(x);\nx = x - learningRate * grad;\ntrail.push({ x, y: loss(x) });` },
    'sorting-race': { tech: '以非同步步進器交錯執行氣泡排序 O(N²) 與快速排序 O(N log N)，每次比較數值即觸發對應音高提示音。', code: `if (arr[j] > arr[j + 1]) {\n  [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n  playTone(220 + arr[j] * 6, 0.04);\n}` },
    'game-of-life': { tech: '以雙緩衝二維陣列同步計算每格 8 鄰居存活數，嚴格套用康威 4 條演化規則湧現滑翔機與振盪器。', code: `const alive = grid[r][c];\nnext[r][c] = alive ? (neighbors === 2 || neighbors === 3 ? 1 : 0)\n                   : (neighbors === 3 ? 1 : 0);` },
    'fractal-tree': { tech: '使用遞迴函數搭配 Canvas 座標旋轉 (ctx.rotate) 與長度縮放，僅 8 行程式即可長出對稱分形樹冠。', code: `function branch(len, depth) {\n  ctx.lineTo(0, -len); ctx.translate(0, -len);\n  if (depth <= 0) return;\n  ctx.save(); ctx.rotate(angle); branch(len * 0.72, depth - 1); ctx.restore();\n}` },
    'spirograph': { tech: '以內擺線參數方程式 (R−r)cosθ + d·cos((R−r)θ/r) 逐點繪製齒輪萬花尺曲線，並用最大公因數計算花瓣週期。', code: `const k = (R - r) / r;\nconst x = cx + (R - r) * Math.cos(t) + d * Math.cos(k * t);\nconst y = cy + (R - r) * Math.sin(t) - d * Math.sin(k * t);` },
    'galton-board': { tech: '讓每顆鋼珠在每層釘子進行 50/50 伯努利隨機左右分支，累積 200 顆後自然收斂成高斯鐘形分布。', code: `for (let row = 0; row < ROWS; row++) {\n  slot += Math.random() < 0.5 ? 0 : 1;\n}\nbins[slot]++; // 二項分布逼近常態分布` }
  };

  const KEY_TECH_CATEGORY_FALLBACK = {
    tech: (me) => ({ tech: `結合 HTML5 Canvas 高解析繪圖與剛體幾何／力學比例公式，即時呈現「${me.title}」的省力倍率與動態位移。`, code: `// requestAnimationFrame 60fps 互動模擬迴圈\nfunction update(dt) {\n  const effort = load / mechanicalAdvantage;\n  renderMechanism(ctx, angle, effort);\n}` }),
    electronics: (me) => ({ tech: `以即時節點電壓／電流公式計算「${me.title}」電路狀態，搭配動態粒子與安全門檻判斷呈現電子訊號變化。`, code: `// 即時電路狀態與安全門檻運算\nconst current = voltage / Math.max(1, resistance);\nconst isSafe = current <= maxRatedCurrent;\nrenderCircuit(ctx, current, isSafe);` }),
    sound: (me) => ({ tech: `利用瀏覽器內建 Web Audio API 即時合成聲波頻率與諧波，同步於 Canvas 繪製「${me.title}」聲學視覺化波形。`, code: `const osc = audioCtx.createOscillator();\nosc.frequency.setTargetAtTime(freqHz, audioCtx.currentTime, 0.02);\nrenderWaveform(ctx, freqHz, amplitude);` }),
    physics: (me) => ({ tech: `在瀏覽器中以即時物理方程式與時間步進積分運算「${me.title}」，讓每次滑桿調整都能立即觀察力、能量與波動變化。`, code: `// 物理狀態更新與 Canvas 向量渲染\nconst acc = netForce / mass;\nvel += acc * dt; pos += vel * dt;\nSTEAM.drawArrow(ctx, x1, y1, x2, y2, '#2563eb');` }),
    chemistry: (me) => ({ tech: `透過粒子動力學與化學計量／濃度比例公式模擬「${me.title}」，以色彩與粒子動畫呈現微觀反應與巨觀現象。`, code: `// 化學狀態與粒子模擬\nparticles.forEach((p) => { p.x += p.vx * tempFactor; p.y += p.vy * tempFactor; });\nupdateReactionColor(ctx, concentration, temperature);` }),
    earth: (me) => ({ tech: `以軌道幾何或大氣地質簡化數值模型模擬「${me.title}」，把跨越數百公里與數十年的自然現象濃縮進互動畫布。`, code: `// 天文軌道／地科系統即時步進\nangle += angularVelocity * dt;\nconst x = cx + orbitR * Math.cos(angle), y = cy + orbitR * Math.sin(angle);` }),
    biology: (me) => ({ tech: `以生理週期／族群耦合模型結合互動顯微繪圖呈現「${me.title}」，讓生命現象的動態平衡一目了然。`, code: `// 生物動態系統模擬\nphase = (phase + rate * dt) % 1;\nrenderBioSystem(ctx, phase, intensity);` }),
    math: (me) => ({ tech: `以精確幾何座標轉換與即時面積／機率演算法驅動「${me.title}」，把抽象數學公式變成看得見的視覺直覺。`, code: `// 數學幾何即時渲染\nconst areaC = a * a + b * b;\nrenderGeometry(ctx, a, b, Math.sqrt(areaC));` }),
    ai: (me) => ({ tech: `以純前端 JavaScript 實作「${me.title}」核心資訊與機器學習演算法，零後端即可即時觀察每一步運算與決策邊界。`, code: `// 演算法即時步進與視覺化\nstepAlgorithm(state);\nrenderVisualization(ctx, state);` })
  };

  function getKeyTech(currentId) {
    if (KEY_TECH_OVERRIDES[currentId]) return KEY_TECH_OVERRIDES[currentId];
    const catalog = window.STEAM_CATALOG || [];
    const me = catalog.find((c) => c.id === currentId) || { title: currentId, category: 'physics' };
    const fn = KEY_TECH_CATEGORY_FALLBACK[me.category] || KEY_TECH_CATEGORY_FALLBACK.physics;
    return fn(me);
  }

  // ==================== 100 Curated Scientist Stories & Lab Gags ====================
  const SCIENTIST_STORIES = {
    'lever': { who: '阿基米德（古希臘）', emoji: '🧔‍♂️', story: '阿基米德曾豪氣大喊：「給我一個支點，我就能舉起整個地球！」結果後人認真幫他算了一下：就算真有支點，要把地球舉高 1 公分，他得在宇宙另一端走上幾兆年才推得動呢！', gag: '警告：支點歪了！剛剛差點把地球撬進太陽裡 🌍💥' },
    'gears': { who: '安提基特拉古希臘工匠', emoji: '🏺', story: '兩千年前希臘人沉船裡撈出一台「安提基特拉機械」，裡面塞滿 30 多顆青銅精密齒輪，竟能預測日食、月相跟奧運舉辦年份，被稱作人類史上第一台類比電腦！', gag: '齒輪加速到 9999 RPM！你的滑鼠已經準備起飛了 ⚙️🚀' },
    'inclined-plane': { who: '古埃及金字塔工程師', emoji: '🐫', story: '古埃及人沒有吊車，卻把 2.5 噸重的巨石搬上 146 公尺高的胡夫金字塔。秘密武器正是超長土坡斜面＋在沙地上灑水減低摩擦力！', gag: '滑梯上蠟過度！實驗箱直接衝出螢幕去逛夜市了 🛷💨' },
    'pulley': { who: '阿基米德（古希臘）', emoji: '⛵', story: '國王不相信滑輪能省力，阿基米德便用滑輪組綁住一艘載滿貨物的巨大戰艦，自己坐在椅子上「單手輕輕一拉」，整艘大船竟然緩緩被拖上沙灘，國王下巴差點掉下來！', gag: '繩子拉太長了！現在繞了地球半圈還沒拉完 🏗️😂' },
    'wheel-axle': { who: '美索不達米亞陶工', emoji: '🛞', story: '猜猜輪子最早發明出來是幹嘛的？不是用來造車，而是 5500 年前用來「拉胚做陶碗」的陶輪！過了整整 300 年才有人靈光一閃：把它立起來裝在木板上就能推東西了！', gag: '方向盤轉太猛，實驗室已經原地甩尾三圈半 🎡🏎️' },
    'wedge-screw': { who: '阿基米德螺旋泵', emoji: '🔩', story: '阿基米德發明的「螺旋抽水機」把斜面捲在圓柱上，轉一轉就能把低處的水運到高處。最狂的是——直到兩千多年後的今天，很多農田和巧克力噴泉都還在用這個設計！', gag: '螺絲鎖太緊了，現在全宇宙只剩綠巨人浩克轉得開 🔩💪' },
    'bridge-truss': { who: '艾菲爾（法國工程師）', emoji: '🗼', story: '艾菲爾鐵塔當年剛蓋好時，巴黎藝術家聯名大罵它是「醜陋的鐵架怪物」，沒想到全靠數千個三角形桁架撐過百年強風，如今變成全世界最浪漫的地標！', gag: '剛剛有一隻超重恐龍偷走過橋面，還好三角形扛住了 🦖🌉' },
    'wave-simulator': { who: '傑瑞・泰森多夫（FFT 海洋先驅）', emoji: '🌊', story: '2001 年皮克斯工程師傑瑞・泰森多夫在 SIGGRAPH 發表用快速傅立葉轉換（FFT）生成海面的方法，把幾千個小波在頻率空間一次算完，電影《海底總動員》的海面就是這樣來的！直到今天，遊戲裡的海洋幾乎都還是這一招的後代。', gag: '浪頭尖到翻白泡沫啦！鴨子衝浪板已經被浪捲走三塊 🌊🏄' },
    'pid-drone': { who: '米諾爾斯基（船舶自動舵先驅）', emoji: '🧭', story: '1922 年俄裔工程師米諾爾斯基在美國戰艦上觀察「老船長怎麼握方向盤」，發現人類直覺其實就是在算「現在偏多少 (P)、過去累積偏多少 (I)、未來會衝多快 (D)」，於是寫出造福所有無人機的 PID 公式！', gag: '無人機 Kp 調太大，開始跳起高速機械舞啦 🚁🕺' },

    'buoyancy': { who: '阿基米德（古希臘）', emoji: '🛁', story: '國王懷疑金匠偷換皇冠黃金，阿基米德在澡堂泡澡時看到水溢出來，瞬間悟出浮力與排水體積原理！他太興奮了，竟然忘了穿衣服直接光著屁股衝上街大喊「Eureka（我找到了）！」', gag: '浴缸水滿出來啦！快拿拖把救救阿基米德的拖鞋 🛁💦' },
    'electromagnet': { who: '奧斯特（丹麥物理學家）', emoji: '🧭', story: '1820 年奧斯特在大學上課做電路示範時，不小心把一顆指北針放在電線旁邊，通電瞬間指針竟然自己甩動！這個「上課小意外」揭開了電與磁是一家人的世紀大發現！', gag: '磁力開太強！附近所有人的湯匙跟迴紋針都飛過來黏在螢幕上了 🧲🥄' },
    'optics': { who: '牛頓（英國物理學家）', emoji: '🌈', story: '1666 年牛頓在家裡把窗簾全部拉黑，只在木百葉窗挖了一個小孔讓一束陽光射進三稜鏡，牆上瞬間綻放出七色彩虹！大家以前以為彩虹是玻璃變出來的魔法，牛頓再放第二顆稜鏡把七色光重新合回白光，一舉證明「白光其實是七色光混出來的」！', gag: '彩虹折射角度太帥，獨角獸已經在螢幕外面排隊打卡 🦄🌈' },
    'sound-waves': { who: '赫茲（德國物理學家）', emoji: '📻', story: '聲音頻率的單位「赫茲 (Hz)」是為了紀念海因里希・赫茲。當年他證實電磁波存在時，學生問這有什麼用？他老實回答：「大概完全沒用吧！」結果後來全世界 Wi-Fi、手機和廣播全靠它！', gag: '警報！剛剛發出一個只有海豚跟隔壁柴犬聽得到的超音波 🐕🎵' },
    'pendulum': { who: '伽利略（義大利物理學家）', emoji: '⛪', story: '19 歲的伽利略在比薩大教堂做禮拜時有點走神，盯著天花板搖晃的吊燈看，還伸手摸自己手腕脈搏來計時！結果意外發現：不管擺幅大或小，來回一次時間竟然幾乎一樣！', gag: '單擺催眠模式啟動……你現在覺得眼皮越來越重……才怪 🕰️😵‍💫' },
    'gravity-drop': { who: '阿波羅 15 號太空人史考特', emoji: '👨‍🚀', story: '傳說伽利略在比薩斜塔丟鐵球，但最帥的驗證發生在 1971 年！太空人戴維・史考特真的在沒有空氣的月球上，一手拿地質鐵鎚、一手拿老鷹羽毛同時放手，兩者完美同時落地！', gag: '地心引力暫時請假去喝珍奶，實驗室進入無重力漂浮狀態 🪶🧋' },
    'friction-slide': { who: '達文西（義大利全才）', emoji: '🎨', story: '畫出《蒙娜麗莎》的達文西其實早在牛頓出生前兩百年，就在筆記本裡畫滿木塊拉動實驗，發現了摩擦力定律——只不過他習慣用「鏡像反字」寫筆記，後人過了兩百年才看懂！', gag: '地板剛打完十層蠟！連企鵝走過去都會劈腿滑倒 🐧🧊' },
    'spring-hooke': { who: '虎克（英國科學家）', emoji: '🌀', story: '虎克和牛頓是科學史上最著名的死對頭！虎克為了防止別人偷走他的彈簧定律，一開始竟然把拉丁文公式打亂成密碼「ceiiinosssttuv」發表，過了兩年才揭曉答案是「伸長與受力成正比」！', gag: '彈簧拉太長變成直麵條了，虎克正在後台氣到跳腳 🍜🌀' },
    'heat-transfer': { who: '傅立葉（法國數學家）', emoji: '🧣', story: '研究熱傳導方程式的傅立葉超怕冷！他常年在夏天也穿著厚重毛大衣、把房間烤得像三溫暖，因為他堅信高溫能治百病——結果每天把自己悶得滿頭大汗還是寫出了偉大熱力學！', gag: '溫度感測器顯示：現在已經熱到可以在鍵盤上煎荷包蛋了 🍳🔥' },
    'static-electricity': { who: '富蘭克林（美國科學家）', emoji: '🪁', story: '大家都聽過富蘭克林雷雨天放風箏抓閃電的故事，但其實千萬不能模仿！當年俄國有位物理學家照著做想測雷電，結果真的被閃電劈中，幸好後來富蘭克林發明避雷針救了無數人！', gag: '嗶啪！你的頭髮已經被靜電吸成一顆蓬鬆蒲公英了 ⚡🌼' },

    'circuits': { who: '愛迪生（美國發明家）', emoji: '💡', story: '愛迪生為了找出最耐燒的燈絲，試了超過 6000 種材料，從棉花、頭髮到培根都試過，最後竟然靠「日本京都的竹子」做成碳化竹絲，讓燈泡連續亮了超過 1200 小時！', gag: '燈泡亮度突破天際！太空站剛回報說從外太空看到你的螢幕了 🛰️💡' },
    'capacitor-boom': { who: '萊頓瓶發明者穆森布魯克', emoji: '💥', story: '1746 年荷蘭科學家發明世界第一顆電容器「萊頓瓶」，他不小心親手摸到帶電瓶口被電得靈魂出竅，嚇得寫信警告法國朋友：「就算把整個法蘭西王國送給我，我也不敢再摸第二次！」', gag: '防爆小組已待命！還好這裡爆漿只需要按「換一顆」，不用賠媽媽錢 💥😂' },
    'states-of-matter': { who: '布朗（蘇格蘭植物學家）', emoji: '🧊', story: '1827 年植物學家布朗用顯微鏡看水裡的花粉，發現死掉的花粉竟然一直瘋狂抖動！大家原本以為花粉還活著，後來愛因斯坦證明：那是看不見的水分子一直在撞它！', gag: '分子們喝了太多能量飲料，現在正在燒杯裡開搖滾演唱會 🎸🫧' },
    'acid-base': { who: '波以耳（英國化學家）', emoji: '🧪', story: '酸鹼試紙竟然也是意外發明的！17 世紀化學家波以耳不小心把鹽酸濺到剛摘的紫羅蘭花瓣上，花瓣瞬間變紅！他靈機一動把花汁泡在紙上，世界第一張酸鹼指示試紙就此誕生！', gag: '紫色高麗菜汁警告：再亂混下去就要調出傳說中的黑暗料理了 🥬✨' },
    'chemical-reaction': { who: '普利斯特里（英國化學家）', emoji: '🫧', story: '你喝過氣泡水嗎？發現氧氣的普利斯特里當年住在啤酒廠隔壁，他常去偷接發酵桶冒出的二氧化碳氣體打進清水裡，結果意外發明了全世界第一杯「汽水」！', gag: '泡泡火山噴發！實驗室天花板已經沾滿小蘇打泡沫了 🌋🫧' },
    'filtration-separation': { who: '希波克拉底（古希臘醫學之父）', emoji: '🚰', story: '兩千四百年前古希臘名醫希波克拉底就發現生水會讓人生病，他發明了「希波克拉底濾袋」，先把水煮沸再用麻布袋層層過濾雜質，可說是世界最早的濾水器！', gag: '過濾完畢！這杯水純淨到連裡面的魚都開始懷疑人生 🐟💧' },
    'combustion-triangle': { who: '拉瓦節（近代化學之父）', emoji: '🕯️', story: '以前大家以為東西能燃燒是因為裡面藏著一種叫「燃素」的神秘幽靈，直到拉瓦節用超精密天平證明：燃燒其實只是物質和「氧氣」結合，直接把燃素幽靈送進歷史博物館！', gag: '消防隊員路過表示：這個實驗室非常安全，給五顆星好評 🚒⭐' },
    'rusting-lab': { who: '德里鐵柱古印度鐵匠', emoji: '⛓️', story: '印度新德里有一根 1600 年前打造的「德里鐵柱」，風吹雨打一千多年竟然幾乎沒生鏽！科學家化驗後才發現，古鐵匠煉鐵時留下高含量磷，在表面形成超薄保護膜幫它防鏽！', gag: '鐵釘抗議中：「快幫我塗防鏽油漆，我不想變成橘色餅乾啦！」 ⛓️🎨' },
    'density-tower': { who: '死海的漂浮秘密', emoji: '🌈', story: '在以色列與約旦交界的「死海」，鹽分是一般海水的將近 10 倍，密度高到就算你完全不會游泳，也能直接躺在海面上悠哉看報紙——但千萬別讓海水跑進眼睛裡！', gag: '七彩密度塔已達成！看起來超像一杯貴鬆鬆的網美漸層特調 🍹🌈' },
    'osmosis-egg': { who: '諾萊特神父（法國物理學家）', emoji: '🥚', story: '1748 年法國物理學家諾萊特用豬膀胱封住裝滿酒精的瓶口再泡進水裡，結果豬膀胱竟然越鼓越大最後「砰」一聲爆掉！這場有點味道的實驗，成了人類史上第一次記錄到滲透作用！', gag: '這顆彈跳蛋彈性太好，剛才不小心彈到天花板又彈回來 🥚🏀' },
    'chromatography': { who: '茨維特（俄國植物學家）', emoji: '🎨', story: '「色層分析 (Chromatography)」是俄國科學家茨維特發明的，最巧的是他的俄文姓氏「Tsvet」翻譯成中文正好就是「顏色」的意思，根本天生注定要研究色素分離！', gag: '黑色彩色筆的秘密曝光了！原來它只是紅黃藍三兄弟疊羅漢 🎨🕵️' },
    'crystal-growing': { who: '開普勒（德國天文學家）', emoji: '💎', story: '天文學家克卜勒有天走在雪地裡，突然被飄在大衣上的六角形雪花迷住，寫了一篇《論六角雪花》送給朋友當新年禮物，意外成為現代結晶學的開山之作！', gag: '明礬結晶長太大顆，珠寶店老闆剛打電話來問要不要批發 💎📞' },

    'ohms-law': { who: '歐姆（德國物理學家）', emoji: '⚡', story: '歐姆當年發表超偉大的「V = IR」定律時，德國教育部長竟然痛批他是「胡說八道的異端邪說」，害他氣到辭掉中學老師工作窮了好幾年，直到 14 年後英國皇家學會頒獎才幫他平反！', gag: '電阻君正在流汗：「大哥電壓別再轉高了，我要變成烤香腸了！」 🌭⚡' },
    'lens-optics': { who: '列文虎克（荷蘭布商）', emoji: '🔎', story: '荷蘭賣布的老闆列文虎克原本只是想磨一顆更好的放大鏡來檢查布料品質，沒想到磨著磨著功力太強，放大到 270 倍，竟然成為全人類第一個看見細菌的奇人！', gag: '焦距沒對好，現在鏡頭裡的畫面全部變成抽象派藝術畫 🔎🖼️' },
    'newton-second-law': { who: '牛頓（英國物理學家）', emoji: '🍎', story: '牛頓寫出《自然哲學的數學原理》奠定 F = ma，但他其實超宅又社恐，寫完還懶得出版！多虧好友哈雷（就是哈雷彗星那位！）自掏腰包出錢幫他印刷，人類才看到這本神書！', gag: '合力 F 開到最大！滑車已經超速收到太空警察的罰單了 🏎️🚨' },
    'fluid-pressure': { who: '帕斯卡（法國數學與物理學家）', emoji: '🛢️', story: '1646 年帕斯卡做過超浮誇的「裂桶實驗」：他在一個裝滿水的堅固木桶頂端插了一根超細的 10 公尺長管子，自己爬上二樓只倒進「一杯水」，結果整座厚木桶竟然當場被水壓撐爆！', gag: '千斤頂頂太高了！車主找不到車，原來已經升上三樓陽台 🚗🏢' },
    'bohr-atom': { who: '波耳（丹麥物理學家）', emoji: '⚛️', story: '波耳拿到諾貝爾物理獎後，丹麥嘉士伯啤酒廠太開心了，竟然送他一棟豪宅，還鋪了一條專屬水管「直接把啤酒廠接到他家廚房水龍頭」，讓他一輩子免費喝到飽！', gag: '電子跳槽到外層殼層去度假了，請稍後再撥 ⚛️🏖️' },
    'titration-lab': { who: '蓋-呂薩克（法國化學家）', emoji: '🧪', story: '化學家蓋-呂薩克不只發明滴定管，還是超狂熱氣球玩家！1804 年他獨自搭氫氣球飛上 7000 公尺高空採集空氣樣本，差點冷到昏倒，只為了證明高空的空氣比例跟地面一樣！', gag: '手抖多滴了一滴 NaOH！酚酞瞬間從透明變成螢光粉紅芭比色 💗🧪' },
    'electrolysis-water': { who: '卡萊爾與尼科爾森', emoji: '🫧', story: '1800 年伏打剛發明電池寫信給英國皇家學會，還沒正式公開，收到信的科學家卡萊爾就迫不及待自己照著組一顆電池，把電線插進水裡，結果意外成為史上第一個電解水的人！', gag: '氫氣泡泡偷偷開派對，請勿在旁邊點仙女棒喔 🫧🚫🔥' },
    'chemical-balancer': { who: '拉瓦節夫人（瑪麗-安娜）', emoji: '⚖️', story: '拉瓦節能精準驗證質量守恆，背後超強神隊友是他的妻子瑪麗-安娜！她不只負責畫所有實驗儀器插圖、翻譯外國論文，還會幫先生記錄精準數據，是真正的化學實驗室共同創辦人！', gag: '天平終於平衡了！兩邊原子開心地擊掌慶祝 ⚖️🙌' },

    'projectile-motion': { who: '伽利略（義大利物理學家）', emoji: '🚀', story: '伽利略是第一個把拋物線拆成「水平等速＋鉛直自由落體」的數學天才。當年砲兵原本都靠運氣亂打，自從學會他這招，才知道 45° 仰角可以打得最遠！', gag: '45° 完美發射！剛剛那顆砲彈飛太遠，直接打進隔壁數學實驗室 🎯😂' },
    'momentum-collision': { who: '牛頓擺的命名趣事', emoji: '🎱', story: '桌上常見那組「咔噠、咔噠」互撞的鋼珠玩具叫「牛頓擺」，但它其實不是牛頓發明的！而是 1967 年一位英國演員西蒙・普雷布爾發明並拿牛頓的名字當品牌行銷，結果賣翻全世界！', gag: '撞擊聲太療癒，小心盯著看不知不覺就會發呆半小時 🎱😵' },
    'double-slit': { who: '湯瑪斯・楊（英國全才）', emoji: '🌊', story: '做雙狹縫實驗證明光是波的湯瑪斯・楊被稱作「最後一位無所不知的人」：他 2 歲就會閱讀、精通 12 種語言，除了懂物理與醫學，還是幫人類破解古埃及羅塞塔石碑象形文字的關鍵功臣！', gag: '量子貓貓偷看了一眼狹縫，干涉條紋害羞地消失了 🐱👀' },
    'faraday-induction': { who: '法拉第（英國物理學家）', emoji: '🧲', story: '法拉第小時候家貧只上過小學，靠在書店當裝訂學徒「邊裝訂邊偷看百科全書」自學成才！後來英國首相問他發電機有什麼用？他神回：「先生，總有一天你會對它收稅的！」', gag: '磁鐵拉太快了！剛才不小心幫整條街的路燈都充飽電了 🧲⚡' },
    'ideal-gas': { who: '波以耳與查理', emoji: '💨', story: '查理定律的發現者雅克・查理本人就是個熱氣球狂熱者！1783 年他搭自己做的氫氣球降落在法國鄉下，結果農民以為那是從天而降的恐怖大怪獸，竟然拿草叉衝上去把氣球戳破！', gag: '壓力表破表啦！容器裡的氣體分子全部集體抗議要求換大房間 💨🏠' },
    'chemical-equilibrium': { who: '勒沙特列（法國化學家）', emoji: '⚖️', story: '勒沙特列原理說白話就是「化學系統超叛逆」：你加熱它就想吸熱降溫、你加壓它就想縮體積，永遠跟你唱反調！據說勒沙特列本人也超固執，很符合自己發明的定律！', gag: '系統表示：「你越逼我，我越要往反方向走，哼！」 😤⚖️' },
    'galvanic-cell': { who: '伽伐尼與伏打（義大利）', emoji: '🐸', story: '電池竟然是從「青蛙腿」誕生的！解剖學家伽伐尼用銅鉤和鐵刀碰到死青蛙腿時，青蛙竟然踢腿了！伏打研究後證明不是青蛙有魔法，而是「兩種不同金屬＋電解液」能發電，進而發明電池！', gag: '鹽橋一拔掉，電子們瞬間集體原地罷工喝下午茶 🔋☕' },
    'radioactive-decay': { who: '居禮夫人（瑪麗・居禮）', emoji: '☢️', story: '居禮夫人是史上第一位拿過兩次諾貝爾獎（物理＋化學）的傳奇人物！她的實驗筆記本到一百多年後的今天竟然還帶有放射性，必須鎖在法國圖書館的鉛盒裡，想看還得穿防護衣簽切結書！', gag: '半衰期隨機骰子發威！最後一顆頑固原子核說它還要再撐一百年 ☢️🎲' },

    'led-burnout': { who: '中村修二（藍光 LED 之父）', emoji: '💡', story: '紅光和綠光 LED 早就有了，但全世界卡關 30 年做不出亮藍光 LED。日本小公司工程師中村修二不顧老闆反對，每天自己土法煉鋼改機台，終於造出藍光 LED，拿了諾貝爾獎還點亮了所有手機螢幕！', gag: '一陣白煙飄過……電子元件的靈魂已經化作青煙飛向天堂了 💨👼' },
    'diode-rectifier': { who: '弗萊明（英國電機工程師）', emoji: '➡️', story: '第一顆電子二極體（真空管）是 1904 年弗萊明發明的，當時大家叫它「弗萊明閥門」，因為它就像單行道柵欄一樣，只准電流往單一方向通行、反方向直接吃閉門羹！', gag: '二極體保全大喊：「此路不通！負半波請回頭！」 🚧➡️' },
    'logic-gates': { who: '布林與香農（數位時代之父）', emoji: '🧠', story: '1937 年才 21 歲的研究生香農寫了一篇碩士論文，把 19 世紀數學家布林的「真／假邏輯」和電路開關結合，這篇被譽為「史上最偉大碩士論文」的點子，直接誕生了現代所有電腦與手機！', gag: '輸入 1 與 1，電腦深思熟慮三秒後驕傲地回答：「沒錯，是 1！」 🧠💻' },
    'voltage-divider': { who: '阿杜諾 (Arduino) 創客精神', emoji: '🎚️', story: '光敏電阻分壓電路是全宇宙創客的第一堂感測課！據說 Arduino 這個名字其實來自義大利一間小酒吧的名字，創辦人們當年就是天天在那間酒吧邊聊天邊設計出讓小朋友都能玩的電路板！', gag: '天黑請閉眼，自動小夜燈已為你溫柔點亮 🌙💡' },

    'doppler-effect': { who: '都卜勒（奧地利物理學家）', emoji: '🎺', story: '1845 年荷蘭科學家為了驗證都卜勒效應，做了史上最浮誇的實驗：他租了一台蒸汽火車，請一整個「小號樂團」站在無蓋貨車上邊吹同一個音邊狂飆過去，讓鐵軌旁的音樂家聽音高有沒有變！', gag: '轟隆！！剛剛衝破 1.0 馬赫，螢幕旁邊的奶茶差點被音爆震翻 ✈️💥' },
    'photoelectric': { who: '愛因斯坦（德國／美國物理學家）', emoji: '☀️', story: '冷知識！愛因斯坦拿諾貝爾物理獎並不是因為大家最熟的《相對論》，而是因為他解釋了「光電效應」，證明光是一顆顆的「光子」，這才讓現代太陽能板和數位相機得以誕生！', gag: '紅光光子拼命敲門，金屬板冷回：「能量不夠，請換紫光再來！」 ☀️🚪' },
    'shm-wave': { who: '惠更斯（荷蘭物理學家）', emoji: '🌊', story: '荷蘭全才惠更斯不只發明了史上第一座精準的擺鐘，還用自製望遠鏡發現了土星環與土衛六！他甚至寫過一本書認真猜測「其他星球上是不是也住著會做音樂和幾何的外星人」！', gag: '這個正弦波實在太絲滑了，堪比剛抹平的鮮奶油蛋糕 🌊🍰' },
    'specific-heat': { who: '布萊克（蘇格蘭化學家）', emoji: '🏖️', story: '18 世紀蘇格蘭科學家布萊克發現不同物質升溫難度不同（比熱），而且他超會當好老師——他的實驗室助理兼好友，正是後來改良蒸汽機掀起工業革命的瓦特！', gag: '中午赤腳踩沙灘警報！你的腳底板現在正在表演輕功水上漂 🏖️🔥' },

    'eclipse-sim': { who: '泰勒斯（古希臘哲學之父）', emoji: '🌑', story: '西元前 585 年兩個古國正在戰場上打得你死我活，突然白天變黑夜發生日全食！雙方嚇得以為天神發怒，當場丟下武器簽和平協議！而數學家泰勒斯早在事前就預言了這場日食！', gag: '天狗表示：「我只是路過打個哈欠，真的沒有把太陽吃掉啦！」 🐶🌑' },
    'plate-tectonics': { who: '韋格納（德國氣象學家）', emoji: '🌋', story: '1912 年韋格納看著世界地圖覺得南美洲和非洲像拼圖一樣能合起來，提出「大陸漂移說」。當時地質學界全場嘲笑他，直到他過世 30 年後海底探測才證明：他是對的！', gag: '歐亞板塊與菲律賓海板塊輕輕擊掌，台灣玉山又長高了 0.5 公分 ⛰️✨' },
    'cell-microscope': { who: '虎克（英國科學家）', emoji: '🔬', story: '1665 年虎克用自製顯微鏡看軟木塞薄片，看到一格格像修道院小房間的構造，於是借用「小房間 (Cell)」這個字來命名——這就是「細胞」英文名字的由來！', gag: '放大倍率開到 4000×！你好像看到一隻葉綠體對你比耶 ✌️🌿' },
    'photosynthesis': { who: '英格豪斯（荷蘭醫師）', emoji: '🌿', story: '1779 年英格豪斯把植物泡在水裡曬太陽，做超過 500 次實驗，終於發現植物只有在「有陽光」的綠色葉片才會吐出氧氣泡泡；晚上關燈植物其實也跟我們一樣在呼吸喔！', gag: '葉綠體工廠宣布：今日氧氣產量達標，全體員工下班曬太陽 🌿☀️' },

    'rgb-led-mixer': { who: '馬克士威（蘇格蘭物理學家）', emoji: '🎨', story: '人類史上第一張彩色照片竟然是物理學家馬克士威在 1861 年拍的！他對著一條彩色格子緞帶，分別用紅、綠、藍三片濾鏡各拍一次再疊起來投影，就變出了世界第一張彩色照片！', gag: '紅綠藍全開 255！你成功合成了「傳說中的純白閃光彈」 😎✨' },
    'transistor-switch': { who: '巴丁、布拉頓與蕭克利', emoji: '🎛️', story: '1947 年貝爾實驗室發明世界第一顆電晶體，長得像歪七扭八的金屬迴紋針！沒想到今天你口袋裡的一支手機晶片裡，竟然塞進了超過 100 億顆微縮電晶體！', gag: '小電流一出手，大馬達立刻轉到懷疑人生 🎛️💨' },
    'water-cycle': { who: '伯納德・帕利西（法國陶藝師）', emoji: '🌧️', story: '中世紀歐洲人一直以為河水是從地底神祕無底洞湧出來的，直到 16 世紀一位愛觀察大自然的法國陶藝師帕利西勇敢反駁：「不對！河水全部都是雨水掉下來再流進海裡的！」', gag: '氣象台急報：實驗室局部地區降下珍珠奶茶雨（誤） 🌧️🧋' },
    'moon-phases': { who: '牛頓與月球引力', emoji: '🌙', story: '月球其實正在以每年約 3.8 公分的速度慢慢遠離地球（跟你的指甲長的速度差不多）！幾億年前恐龍抬頭看到的滿月，可是比我們現在看到的還要大顆、潮汐也更猛烈呢！', gag: '滿月登場！提醒一下，隔壁的狼人同學可能要變身了 🐺🌕' },
    'heart-circulation': { who: '哈維（英國醫師）', emoji: '❤️', story: '以前大家以為肝臟每天會製造新血然後被身體用光，直到 1628 年哈維算了一下：心臟一小時就能打出比體重還重的血！這才證明血液其實是在體內「不斷循環」的高速公路！', gag: '心跳衝破 180 BPM！你是在跑百米還是剛看到數學考卷？ ❤️🏃' },
    'dna-builder': { who: '羅莎琳・富蘭克林（英國化學家）', emoji: '🧬', story: '解開 DNA 雙股螺旋結構最關鍵的證據，是女科學家羅莎琳・富蘭克林拍出的經典 X 光繞射「第 51 號照片」。如果把你身體裡所有細胞的 DNA 接成一條線，長度竟然可以從地球來回太陽超過 60 趟！', gag: 'A 配 T、C 配 G！如果你把 A 配給 G，DNA 編輯老師會默默幫你按 Ctrl+Z 🧬⌨️' },
    'bernoulli-wing': { who: '萊特兄弟（美國單車店老闆）', emoji: '🛫', story: '造出世界第一架飛機的萊特兄弟原本只是開腳踏車店的！他們嫌當時科學家的飛行數據都錯的，乾脆在單車店後面自己用木箱和電風扇造了一座「迷你風洞」，測了 200 種機翼才飛上藍天！', gag: '攻角拉太高失速啦！還好機長緊急打開降落傘平安落地 🛫🪂' },

    'synth-harmonics': { who: '傅立葉（法國數學家）', emoji: '🎹', story: '拿破崙出征埃及時把數學家傅立葉也帶在身邊當顧問！傅立葉後來提出一個顛覆世界的想法：不管多複雜的樂器聲音，全都可以拆成一堆單純的「正弦波」疊加起來！', gag: '泛音全開！這段電子音已經可以直接拿去當電玩大魔王背景音樂了 🎹👾' },
    'beat-drum-pad': { who: '羅蘭 TR-808 鼓機工程師', emoji: '🥁', story: '1980 年推出的經典鼓機 TR-808 原本因為「鼓聲太假、不像真鼓」被樂評嫌到停產，沒想到嘻哈與電音音樂人愛上它超低沉的大鼓聲，反讓它變成改變全世界流行音樂的傳奇神機！', gag: 'DJ 貓咪已上台刷碟！全場請跟著 120 BPM 一起點頭 🐱🎧' },
    'acoustic-beats': { who: '亥姆霍茲（德國物理與生理學家）', emoji: '〰️', story: '亥姆霍茲不只懂物理，還是位超強鋼琴玩家！他曾用空心銅球做成「亥姆霍茲共鳴器」貼在耳朵上，單靠人耳就能把複雜和弦裡的每一個泛音拆開來聽！', gag: '嗡—嗡—嗡—這聲音好像一艘迷你飛碟正在你耳邊倒車入庫 🛸〰️' },
    'chord-harmony': { who: '畢達哥拉斯（古希臘數學家）', emoji: '🎸', story: '傳說畢達哥拉斯路過打鐵店時，發現不同重量的鐵鎚敲起來有的超和諧、有的超刺耳！他回家拿琴弦一測，發現 2:1 八度、3:2 五度這些「簡單整數比」正是音樂好聽的數學密碼！', gag: '利薩如曲線轉得太美，你已經不知不覺畫出一隻幾何蝴蝶 🦋🎸' },
    'theremin-synth': { who: '李昂・特雷門（俄國發明家）', emoji: '🛸', story: '發明不用碰觸就能演奏的特雷門琴的俄國科學家，後來還秘密發明了一種不用電池的「木雕國徽竊聽器」，送給美國駐蘇聯大使掛在辦公室牆上整整七年都沒被發現！', gag: '嗚嗚嗚～～隔壁房間還以為你剛召喚出外星人艦隊了 👽🛸' },
    'chladni-patterns': { who: '克拉尼（德國物理學家）', emoji: '✨', story: '1809 年克拉尼帶著鐵板、細沙和小提琴弓到巴黎表演給拿破崙看！拉弓瞬間細沙跳出完美幾何圖騰，拿破崙驚呆了，當場掏出 6000 法郎獎金贊助他出版聲學專書！', gag: '細沙排隊排得比開學典禮還整齊，班長看了都感動落淚 ✨🫡' },
    'mic-spectrum': { who: '庫利與圖基（FFT 演算法）', emoji: '🎤', story: '我們現在能即時在瀏覽器看聲音頻譜，全靠 1965 年發表的「快速傅立葉轉換 (FFT)」演算法——不過後來歷史學家翻舊筆記才發現，數學王子高斯早在 1805 年就自己推導過一模一樣的速算法，只是懶得發表！', gag: '頻譜偵測到超強歌聲！你的浴室演唱會門票已經秒殺完售 🎤🌟' },
    'echo-reverb': { who: '斯帕蘭札尼（義大利生物學家）', emoji: '🦇', story: '1793 年義大利科學家斯帕蘭札尼把蝙蝠眼睛蒙住，發現牠在暗房裡照樣能躲開細線；但一塞住耳朵牠就撞牆了！這才揭開蝙蝠靠「耳朵聽回音看世界」的超能力！', gag: '喂——喂——喂——連山谷都回你：「你剛剛喊太大聲啦！」 🏔️📣' },
    'pipe-organ': { who: '古希臘水壓管風琴', emoji: '🎺', story: '兩千兩百年前亞歷山大港的工程師克特西比烏斯，竟然用水壓推動空氣發明了世界第一台「水壓管風琴」，聲音大到連古羅馬競技場裡幾萬名觀眾都聽得一清二楚！', gag: '低音管吹太猛，桌上的咖啡杯剛剛跟著共振跳了兩下 🎺☕' },
    'morse-code-sound': { who: '山繆・摩斯（美國畫家與發明家）', emoji: '📡', story: '摩斯原本其實是名職業肖像畫家！他設計摩斯密碼時超聰明，特別跑去印刷廠數哪個英文字母鉛字最多——結果發現「E」最常用，所以把 E 設成最短的一個點「·」，大幅加快發報速度！', gag: '嘀答嘀答！你剛剛發出的摩斯密碼翻譯出來是：「給我一杯珍奶」 📡🧋' },

    'orbital-slingshot': { who: '牛頓大砲思想實驗', emoji: '🛰️', story: '早在第一顆人造衛星升空前 270 年，牛頓就在書裡畫了一門架在高山上的巨砲：如果砲彈射得夠快（7.9 km/s），它往下掉的弧度剛好跟地球彎曲一樣，就會永遠掉不下來變成衛星！', gag: '速度飆破 11.2 km/s！衛星說聲掰掰直接飛去火星渡假了 🛰️🌌' },
    'solar-system': { who: '克卜勒（德國天文學家）', emoji: '🪐', story: '克卜勒算行星軌道時原本堅信軌道一定是完美圓形，但火星數據總是差了那麼 0.13 度！他沒有把誤差當作算錯而忽略，硬是重算好幾年，才發現行星軌道其實是「橢圓」的！', gag: '土星表示：「誰再說我的光環是呼拉圈，我就不借他玩！」 🪐💫' },
    'rocket-launch': { who: '戈達德（美國現代火箭之父）', emoji: '🚀', story: '1920 年戈達德提出火箭能飛進真空太空，紐約時報竟然寫社論嘲笑他連高中物理都不懂（以為真空沒東西推）！直到 1969 年阿波羅 11 號登月前一天，紐約時報才正式登報向他道歉！', gag: '3、2、1……點火！全宇宙最可愛的火箭已經成功把午餐帶上太空 🚀🍱' },
    'gravity-well': { who: '史瓦西（德國物理學家）', emoji: '🕳️', story: '愛因斯坦 1915 年發表廣義相對論後，以為方程式太複雜沒人解得出來。沒想到才過一個月，正在一戰前線戰壕裡躲砲彈的德國物理學家史瓦西，竟寄來黑洞半徑的精確解！', gag: '小心！你的滑鼠游標剛才差點被黑洞事件視界吸進去了 🕳️🖱️' },
    'carbon-footprint': { who: '尤妮絲・富特（美國女科學家）', emoji: '🌍', story: '早在 1856 年，美國女科學家尤妮絲・富特就在玻璃筒裡裝進二氧化碳拿去曬太陽，發現它比一般空氣吸熱快得多，成為史上第一個預言「大氣二氧化碳增加會讓地球變暖」的先驅！', gag: '北極熊發來急件：「拜託把 CO₂ 拉低一點，我的冰塊快融成刨冰了！」 🐻‍❄️🍧' },

    'fractal-tree': { who: '曼德布洛特（分形幾何之父）', emoji: '🌳', story: '數學家曼德布洛特曾提出一個腦洞大開的問題：「英國的海岸線到底有多長？」答案竟然是——看你拿多小的尺量！尺越短量出來越長，這就是大自然裡花椰菜、閃電和樹枝都藏著的「分形」魔法！', gag: '遞迴長到第 11 層！這棵樹已經茂密到松鼠在裡面迷路了 🐿️🌳' },
    'pythagoras-visual': { who: '畢達哥拉斯學派', emoji: '📐', story: '畢達哥拉斯學派是個超神秘的數學社團，傳說他們最忌諱兩件事：一是絕對不吃蠶豆，二是發現 √2 是無理數時嚇壞了，差點把揭露這個秘密的學徒丟進大海裡！', gag: 'a² + b² = c² 認證通過！直角三角形開心地挺直了腰桿 📐😎' },
    'galton-board': { who: '法蘭西斯・高爾頓（英國學者）', emoji: '🎲', story: '達爾文的表弟高爾頓是個超級「量測狂人」：他不只發明釘板展示常態分布，還曾拿小針在口袋裡偷偷戳紙洞，統計演講廳裡觀眾「每分鐘坐立不安幾次」來幫無聊程度打分數！', gag: '200 顆鋼珠同時滾下！這聲音聽起來像極了夜市彈珠台 🎲🔔' },
    'spirograph': { who: '丹尼斯・費雪（英國工程師）', emoji: '🌀', story: '萬花尺原本是英國工程師丹尼斯・費雪在 1965 年為了幫自己畫精密機械圖而發明的工具，結果他拿回家給小朋友試畫，小孩玩到不肯睡覺，最後變成賣出數千萬套的世紀經典玩具！', gag: '恭喜完成一幅世界級幾何曼陀羅，美術館門票已經幫你印好了 🌀🖼️' },

    'neural-perceptron': { who: '羅森布拉特（AI 感知器之父）', emoji: '🧠', story: '1958 年心理學家羅森布拉特造出世界第一台硬體 AI 機器「Mark I 感知器」，裡面沒有晶片，而是用 400 個光感應器接上「馬達自己轉動的電位器旋鈕」來學習辨認英文字母！', gag: 'AI 神經元看了一眼貓咪和狗狗，自信地宣布：「牠們都是可愛生物！」 🐱🐶' },
    'gradient-descent': { who: '柯西（法國數學大師）', emoji: '⛰️', story: '今天訓練 ChatGPT 和 Gemini 核心演算法「梯度下降」，其實早在 1847 年就被法國數學家柯西發明了！當年他只是想算出小行星的軌道誤差，壓根沒想到 180 年後會用來訓練 AI！', gag: '學習率調太高！AI 小球像彈力球一樣飛出山谷找不回來了 ⛰️🏀' },
    'binary-counter': { who: '萊布尼茨（德國數學家）', emoji: '💻', story: '發明二進位的數學家萊布尼茨收到傳教士從中國寄來的《易經》八卦圖後大為震驚！他發現八卦的陰爻（0）與陽爻（1）竟然跟他剛發明的二進位數字完美對應！', gag: '01001000 01001001！電腦剛剛用二進位跟你說了一聲 HI 💻👋' },
    'sorting-race': { who: '湯尼・霍爾（快速排序發明者）', emoji: '📊', story: '26 歲的湯尼・霍爾在莫斯科做俄英機器翻譯時發明了神速的「快速排序 (Quick Sort)」。他一開始還不敢相信這麼簡單的演算法會最快，結果半世紀過去，全球電腦還在用它！', gag: '氣泡排序喘氣中：「等我一下啦，快速排序你不要跑那麼快！」 📊🏃' },
    'game-of-life': { who: '約翰・康威（英國數學家）', emoji: '👾', story: '數學家康威 1970 年和學生在休息室用「圍棋棋盤和茶杯」手擺出生命遊戲！最搞笑的是，康威晚年一度有點討厭這遊戲，因為大家每次見到他都只聊生命遊戲，忽略他其他更深奧的數學研究！', gag: '滑翔機飛出邊界去探索新宇宙了，祝它旅途愉快 👾🚀' },

    'servo-pwm': { who: '創客與機器人關節', emoji: '🦾', story: '小小一顆藍色的 SG90 伺服馬達裡其實藏著一套完整的「閉迴路大腦」：馬達＋減速齒輪＋角度感測電位器！只要給它 1.5 毫秒的脈衝寬度，它不管被誰推都會拼命把自己推回正中央 90°！', gag: '機械手臂啟動「跟大家揮揮手」模式，萌度瞬間破表 🦾👋' },
    'ultrasonic-radar': { who: '朗之萬（法國物理學家）', emoji: '🦇', story: '1912 年鐵達尼號撞冰山沉沒後，法國物理學家朗之萬立志要造出能在水下偵測冰山的「超音波聲納」，這項技術後來一路進化成今天每台自走車頭上那兩顆可愛的 HC-SR04 眼睛！', gag: '逼逼逼！雷達偵測到前方 15 公分有一隻好奇的小手正在揮舞 🦇✋' },
    'wheatstone-bridge': { who: '克里斯蒂與惠斯登', emoji: '⚖️', story: '其實「惠斯登電橋」最早是英國科學家克里斯蒂在 1833 年發明的，但大家沒人注意；直到 10 年後惠斯登拿來大肆推廣並改良，結果名字就被記成惠斯登電橋（幸好惠斯登論文裡有老實註明是克里斯蒂發明的）！', gag: '檢流計完美歸零 0.00V！你的調校手感已經超越瑞士鐘錶師 ⚖️⌚' },
    'fuse-breaker': { who: '愛迪生保險絲專利', emoji: '🔌', story: '1890 年愛迪生幫世界第一個「保險絲」申請專利！因為當時城市剛拉起電線，只要短路整棟木造房子就可能燒起來，這根故意設計成「最脆弱、先燒斷犧牲自己」的小金屬絲救了全世界的家！', gag: '啪！無熔絲開關跳電啦！快把吹風機跟微波爐分開插啦 🔌⚡' },

    'gyroscope-spin': { who: '傅科（法國物理學家）', emoji: '🎡', story: '1852 年法國物理學家傅科為了用更小的裝置證明地球在自轉，親手發明並命名了「陀螺儀 (Gyroscope)」。今天不只火箭和無人機靠它定位，連你手機裡都有比米粒還小的微型陀螺儀！', gag: '陀螺轉速滿格！就算地球晃一下它也完全不為所動 🎡😎' },
    'resonance-bridge': { who: '塔科馬海峽吊橋奇蹟', emoji: '🌉', story: '1940 年美國塔科馬吊橋因為陣風與橋身發生劇烈扭轉共振而像海浪一樣狂扭最後斷裂！整場災難唯一留在橋上車裡的是名叫 Tubby 的小狗——雖然教授衝上橋想救牠卻被嚇壞的牠咬了一口，幸好沒有任何人類受傷，這畫面也成了全宇宙物理課必看影片！', gag: '吊橋開始跳波浪舞啦！快把陣風頻率調開救救這座橋 🌉🌊' },
    'centripetal-loop': { who: '世界上第一座迴環雲霄飛車', emoji: '🎢', story: '1846 年巴黎建了世界第一座 360° 迴環雲霄飛車，但當時設計成正圓形，乘客在底部會承受高達 12 倍重力差點扭傷脖子！後來工程師改用「水滴形布洛索曲線」，才變得既刺激又安全！', gag: '雲霄飛車衝過最高點！全車乘客的尖叫聲已達 110 分貝 🎢😱' },
    'magnet-levitation': { who: '磁浮列車 603 km/h 世界紀錄', emoji: '🚄', story: '因為把輪軌摩擦徹底變成零，日本超導磁浮列車在 2015 年跑出了時速 603 公里的驚人紀錄——這速度從台北到高雄只需要大約 35 分鐘，連一杯熱咖啡都還沒涼就到了！', gag: '磁浮模式全開！本班列車即將以光速（誤）駛離實驗室 🚄💨' },
    'mirror-kaleidoscope': { who: '布魯斯特（蘇格蘭物理學家）', emoji: '🪞', story: '蘇格蘭光學家布魯斯特在 1816 年研究偏振光時意外發明了萬花筒！原本以為只是個科學儀器，結果一上市全倫敦陷入瘋狂，三個月狂賣 20 萬支——但因為專利沒寫好，滿街山寨版讓他一毛版稅都沒賺到！', gag: '萬花筒開啟 12 鏡模式！你隨手畫一條線都像大師級彩繪玻璃 🪞✨' },
    'fireworks-flame': { who: '本生燈與光譜分析', emoji: '🎆', story: '化學家本生和物理學家克希荷夫發現每種金屬燒起來都有獨一無二的焰色「指紋」！他們不只用來做彩色煙火，還把這招拿去分析太陽光，竟然遠在地球上就發現了太陽裡的「氦元素」！', gag: '咻——砰！今晚實驗室專屬跨年煙火秀免費為你加演一場 🎆🎉' },
    'predator-prey': { who: '洛特卡與沃爾泰拉', emoji: '🦊', story: '數學家沃爾泰拉當年發現一戰期間停戰不捕魚，海裡反而是「兇猛鯊魚變多、食用小魚變少」！他算出一套掠食者與獵物方程式，後來發現這組波浪也完美解釋了加拿大百年兔子和山貓的毛皮交易紀錄！', gag: '草原急報：兔子剛剛偷偷開了一家紅蘿蔔吃到飽餐廳 🐰🥕' }
  };

  // ==================== Global Easter Egg & Useless Chaos State ====================
  function loadCount(key) {
    try { return Number(localStorage.getItem(key) || '0') || 0; } catch (_) { return 0; }
  }
  function saveCount(key, val) {
    try { localStorage.setItem(key, String(val)); } catch (_) {}
  }
  function loadEggs() {
    try { return JSON.parse(localStorage.getItem('steam_eggs_found') || '[]'); } catch (_) { return []; }
  }
  function saveEggs(arr) {
    try { localStorage.setItem('steam_eggs_found', JSON.stringify(arr)); } catch (_) {}
  }

  function getChaosRank(clicks) {
    if (clicks >= 40) return '👽 突破次元壁的瘋狂科學家';
    if (clicks >= 20) return '👑 宇宙無用按鈕之王';
    if (clicks >= 10) return '🏆 搞笑諾貝爾獎候選人';
    if (clicks >= 5) return '😈 專業實驗室搗蛋鬼';
    if (clicks >= 1) return '🤭 手癢新手';
    return '😇 乖巧好學生';
  }

  function showEggToast(text, duration = 3400) {
    let toast = document.getElementById('steamEggToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'steamEggToast';
      toast.className = 'egg-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), duration);
  }

  function spawnEmojiRain(emojis, count = 26) {
    const layer = document.createElement('div');
    layer.className = 'emoji-rain-layer';
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'emoji-drop';
      span.textContent = emojis[i % emojis.length];
      span.style.left = `${Math.random() * 96 + 2}%`;
      span.style.fontSize = `${22 + Math.random() * 20}px`;
      span.style.animationDuration = `${1.4 + Math.random() * 1.4}s`;
      span.style.animationDelay = `${Math.random() * 0.45}s`;
      layer.appendChild(span);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 3400);
  }

  const CATEGORY_EMOJIS = {
    tech: ['⚙️', '🔧', '🏗️', '🦖', '🛞'],
    electronics: ['💥', '⚡', '🔋', '🤖', '💡'],
    sound: ['🎵', '🦆', '🎺', '🐱', '🥁'],
    physics: ['🍎', '🧲', '🌈', '🛸', '🚀'],
    chemistry: ['🧪', '🫧', '🌋', '💎', '🎆'],
    earth: ['🪐', '☄️', '👽', '🌋', '🌙'],
    biology: ['🧬', '🐰', '🦊', '🌿', '🦠'],
    math: ['📐', '🎲', '🌀', '🌳', '✨'],
    ai: ['🤖', '🧠', '👾', '💻', '🐱']
  };

  function unlockEgg(eggKey, msg) {
    const found = loadEggs();
    const isNew = !found.includes(eggKey);
    if (isNew) {
      found.push(eggKey);
      saveEggs(found);
    }
    const pill = document.getElementById('steamEggPill');
    if (pill) pill.textContent = `🥚 彩蛋 ${found.length}`;
    playFanfare8Bit();
    spawnEmojiRain(['🥚', '🎉', '✨', '🏆', '🦆'], 24);
    showEggToast(isNew ? `🥚 新彩蛋解鎖（第 ${found.length} 顆）！${msg}` : `🥚 彩蛋再現！${msg}`, 4200);
  }

  // ==================== Robot Kingdom (機器人王國) Kit & Product Mapping ====================
  const RK_BASE = 'https://robotkingdom.com.tw';
  const RK_GROVE_KIT = {
    name: 'Grove Beginner Kit for Arduino（免焊接 10 合 1 創客入門套件）',
    desc: '內建 Arduino 相容主控板與 10 種常用電子感測／LED／蜂鳴器模組，免焊接防呆接線，直接把螢幕上的電路實驗搬到桌上實作！',
    url: `${RK_BASE}/product/grove-beginner-kit-for-arduino/`,
    browseUrl: `${RK_BASE}/products/?q=arduino`,
    browseLabel: '逛更多 Arduino 教具'
  };

  function rkSearch(q, name, desc, extraUrl, extraLabel) {
    return {
      name,
      desc,
      url: `${RK_BASE}/products/?q=${encodeURIComponent(q)}`,
      browseUrl: extraUrl || `${RK_BASE}/`,
      browseLabel: extraLabel || '逛機器人王國商城'
    };
  }

  const ROBOT_KINGDOM_OVERRIDES = {
    'circuits': RK_GROVE_KIT,
    'led-burnout': { ...RK_GROVE_KIT, browseUrl: `${RK_BASE}/products/?q=LED`, browseLabel: '逛更多 LED 與電阻零件' },
    'ohms-law': RK_GROVE_KIT,
    'voltage-divider': { ...RK_GROVE_KIT, browseUrl: `${RK_BASE}/products/?q=${encodeURIComponent('光感測')}`, browseLabel: '逛光敏電阻／光感測模組' },
    'diode-rectifier': RK_GROVE_KIT,
    'capacitor-boom': { ...RK_GROVE_KIT, browseUrl: `${RK_BASE}/products/?q=${encodeURIComponent('麵包板')}`, browseLabel: '逛麵包板與電子材料包' },
    'fuse-breaker': RK_GROVE_KIT,
    'rgb-led-mixer': rkSearch('RGB', 'RGB 全彩 LED 模組與 Arduino PWM 調光套件', '用實體 RGB LED 模組搭配 Arduino 或 micro:bit 寫出 1600 萬色呼吸燈！', RK_GROVE_KIT.url, '看 Grove Arduino 入門套件'),
    'servo-pwm': rkSearch('SG90', 'SG90 微型伺服馬達與機械手臂套件', '買一顆超人氣 SG90 伺服機，親手用 PWM 訊號控制 0°～180° 機械關節！', RK_GROVE_KIT.url, '看 Grove Arduino 入門套件'),
    'ultrasonic-radar': rkSearch('HC-SR04', 'HC-SR04 / HC-SR04P 超音波測距模組', '自走車避障必備！親手接上超音波感測器實測距離並做倒車雷達！', `${RK_BASE}/products/?q=${encodeURIComponent('自走車')}`, '逛自走車套件'),
    'transistor-switch': rkSearch('馬達', '直流馬達與驅動控制模組', '用微控制器與馬達驅動模組，實作小電流控制大馬達正反轉與調速！', RK_GROVE_KIT.url, '看 Grove Arduino 入門套件'),
    'wheatstone-bridge': rkSearch('感測器', '精密感測器與量測模組專區', '探索各式壓力、重量與類比感測器模組，把電橋量測原理做成電子磅秤！', RK_GROVE_KIT.url, '看 Grove Arduino 入門套件'),
    'logic-gates': rkSearch('microbit', 'BBC micro:bit 數位邏輯與互動開發套件', '用實體 micro:bit 按鈕與 LED 矩陣親手寫出 AND / OR / XOR 數位邏輯！', RK_GROVE_KIT.url, '看 Grove Arduino 入門套件'),
    'binary-counter': rkSearch('microbit', 'BBC micro:bit 二進位與資訊科學套件', '用 micro:bit 5×5 LED 燈陣列親手打造會計數的二進位燈泡計算機！', `${RK_BASE}/products/?q=arduino`, '逛 Arduino 套件'),

    'mic-spectrum': rkSearch('聲音', '聲音感測器與麥克風收音模組', '接上實體聲音感測器，用拍手與歌聲即時控制 LED 音量條與聲控裝置！', `${RK_BASE}/products/?q=microbit`, '逛 micro:bit 聲光套件'),
    'echo-reverb': rkSearch('超音波', '超音波與聲學測距感測模組', '像蝙蝠一樣用實體聲波感測器量測距離，親手驗證聲速與回波時間！', `${RK_BASE}/products/?q=arduino`, '逛 Arduino 套件'),
    'sound-waves': rkSearch('蜂鳴器', '蜂鳴器與 micro:bit 音樂聲學套件', '用無源蜂鳴器或 micro:bit V2 內建喇叭，寫程式發出各種頻率音階與波形！', `${RK_BASE}/products/?q=microbit`, '逛 micro:bit 套件'),
    'beat-drum-pad': rkSearch('microbit', 'BBC micro:bit V2 音樂節拍創作套件', '把 micro:bit 變身隨身電子鼓機與體感樂器，搖一搖就能打節奏！', `${RK_BASE}/products/?q=${encodeURIComponent('蜂鳴器')}`, '逛蜂鳴器模組'),
    'morse-code-sound': rkSearch('蜂鳴器', '蜂鳴器＋按鈕摩斯密碼電報實作套件', '用實體按鈕、LED 與蜂鳴器，親手打造一台會發光又會逼逼叫的摩斯電報機！', RK_GROVE_KIT.url, '看 Grove Arduino 入門套件'),

    'pid-drone': rkSearch('無人機', '教育編程無人機與飛控套件', '從模擬器進階到實體編程無人機，親身體驗姿態控制與自動懸停！', `${RK_BASE}/products/?q=${encodeURIComponent('陀螺儀')}`, '逛陀螺儀感測器'),
    'gyroscope-spin': rkSearch('陀螺儀', '六軸陀螺儀與加速度感測模組 (MPU6050)', '用實體陀螺儀感測器讀取三軸角速度，打造平衡車與姿態偵測專題！', `${RK_BASE}/products/?q=arduino`, '逛 Arduino 套件'),
    'electromagnet': rkSearch('磁', '磁力／霍爾感測器與電磁創客模組', '搭配磁鐵與霍爾磁力感測器，實作無接觸磁控開關與電磁實驗！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學套件'),
    'faraday-induction': rkSearch('磁', '磁力感測與發電創客實驗模組', '動手測試磁場變化與感應電流，延伸打造手搖發電或磁感應偵測器！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學套件'),
    'magnet-levitation': rkSearch('磁', '磁力感測與磁浮科技實驗模組', '結合磁鐵與霍爾感測器，探索磁力排斥與無摩擦懸浮的科技應用！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學套件'),
    'optics': rkSearch('光感測', '光感測器與光學創客實驗模組', '用光感測模組量測不同顏色與角度的光線強度，把光學實驗數位化！', RK_GROVE_KIT.url, '看 Grove Arduino 入門套件'),
    'lens-optics': rkSearch('光感測', '光感測與影像鏡頭模組專區', '從透鏡成像延伸到實體相機與光感測模組，探索攝影與機器視覺！', `${RK_BASE}/products/?q=AI`, '逛 AI 視覺套件'),
    'photoelectric': rkSearch('太陽能', '太陽能板與光電感測實驗模組', '把光電效應變成真實電力！用迷你太陽能板驅動馬達與 LED 燈！', `${RK_BASE}/products/?q=${encodeURIComponent('光感測')}`, '逛光感測模組'),
    'heat-transfer': rkSearch('溫度', '溫度感測器與熱學實驗模組', '用數位溫度感測器即時記錄不同材質的升溫曲線，做一場真正的科學對照實驗！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學套件'),
    'specific-heat': rkSearch('溫度', '防水溫度感測器與熱學數據收集模組', '同時測量水與沙子的溫度變化，親手驗證比熱差異與海陸風原理！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學套件'),

    'acid-base': rkSearch('pH', 'pH 酸鹼度感測器與科學實驗模組', '除了紫色高麗菜汁，還能用數位 pH 感測器精準量出各種飲料的酸鹼值！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學家套件'),
    'titration-lab': rkSearch('pH', '數位 pH 酸鹼感測與水質檢測模組', '把酸鹼滴定接上數位 pH 感測器與開發板，親手畫出真實的 S 型滴定曲線！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學家套件'),
    'filtration-separation': rkSearch('水質', 'Gravity 水質與濁度檢測感測模組', '過濾完的水到底夠不夠乾淨？用實體濁度與水質感測器測出精準數據！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學家套件'),
    'carbon-footprint': rkSearch('CO2', 'CO₂ 二氧化碳與空氣品質感測模組', '用實體 CO₂ 感測器量測教室與戶外的二氧化碳 ppm，打造校園氣象監測站！', `${RK_BASE}/products/?q=${encodeURIComponent('溫濕度')}`, '逛溫濕度感測器'),
    'water-cycle': rkSearch('溫濕度', '溫濕度與氣象站感測套件', '接上溫濕度與氣壓感測器，親手組裝一台屬於自己的迷你校園氣象站！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學家套件'),
    'plate-tectonics': rkSearch('震動', '震動與加速度地震警報實驗模組', '用震動感測器與蜂鳴器，打造桌面上會即時響鈴的迷你地震警報器！', `${RK_BASE}/products/?q=microbit`, '逛 micro:bit 套件'),
    'heart-circulation': rkSearch('心率', '心率脈搏感測器模組', '把手指輕放感測器上，親眼在電腦螢幕看到自己真實的心跳波形與 BPM！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學家套件'),
    'photosynthesis': rkSearch('土壤', '智慧植栽：土壤濕度與光照感測套件', '用光照與土壤濕度感測器幫教室盆栽打造自動澆水與光合作用監測系統！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學家套件'),

    'neural-perceptron': rkSearch('AI', 'AI 人工智慧視覺與邊緣運算開發套件', '把網頁裡的 AI 神經元搬進真實世界！用實體 AI 相機與開發板訓練影像辨識！', `${RK_BASE}/products/?q=${encodeURIComponent('Raspberry Pi')}`, '逛樹莓派專區'),
    'gradient-descent': rkSearch('AI', 'AI 機器學習與邊緣運算開發套件', '搭配樹莓派或 AI 開發板，親手跑起真正的機器學習模型訓練！', `${RK_BASE}/products/?q=${encodeURIComponent('Raspberry Pi')}`, '逛樹莓派專區'),
    'sorting-race': rkSearch('Raspberry Pi', '樹莓派 Raspberry Pi 程式與演算法開發套件', '在實體樹莓派上用 Python 實作演算法、控制 LED 燈條跑出酷炫排序動畫！', `${RK_BASE}/products/?q=microbit`, '逛 micro:bit 套件'),
    'game-of-life': rkSearch('microbit', 'BBC micro:bit LED 矩陣與創意程式套件', '在 micro:bit 的 5×5 LED 燈陣列上跑起迷你康威生命遊戲！', `${RK_BASE}/products/?q=${encodeURIComponent('Raspberry Pi')}`, '逛樹莓派專區')
  };

  const ROBOT_KINGDOM_CATEGORY_FALLBACK = {
    tech: rkSearch('LEGO', '簡單機械與結構積木創客教具（齒輪・槓桿・輪軸）', '搭配齒輪、連桿與結構積木套件，親手拼組出會動、能省力的實體機械裝置！', `${RK_BASE}/products/?q=${encodeURIComponent('機械手臂')}`, '逛機械手臂與機構套件'),
    electronics: RK_GROVE_KIT,
    sound: rkSearch('microbit', 'BBC micro:bit V2 聲音與音樂互動套件', '內建麥克風與揚聲器！免接複雜線路就能寫程式合成音樂、做聲控與互動樂器！', `${RK_BASE}/products/?q=${encodeURIComponent('蜂鳴器')}`, '逛蜂鳴器與聲音模組'),
    physics: rkSearch('Boson', 'DFRobot Boson 科學家實驗套件（中小學物理探究）', '專為中小學科學實驗與科展設計的模組化感測套件，免寫程式也能收集真實物理數據！', `${RK_BASE}/products/?q=arduino`, '逛 Arduino 實驗套件'),
    chemistry: rkSearch('Boson', 'DFRobot Boson 科學家套件（酸鹼・導電・水質實驗）', '內含 pH、導電度、溫度等科學感測模組，讓自然與化學實驗升級成數位科展等級！', `${RK_BASE}/products/?q=${encodeURIComponent('水質')}`, '逛水質與環境感測器'),
    earth: rkSearch('太陽能', '地球科學、環境感測與綠能創客套件', '結合溫濕度、太陽能與環境感測模組，把天文氣象與永續議題變成動手做專題！', `${RK_BASE}/products/?q=Boson`, '逛 Boson 科學套件'),
    biology: rkSearch('Boson', 'DFRobot Boson 生物與自然科學感測套件', '用心率、光照、土壤濕度等安全模組，親手量測動植物與人體的生命現象數據！', `${RK_BASE}/products/?q=${encodeURIComponent('感測器')}`, '逛感測器專區'),
    math: rkSearch('microbit', 'BBC micro:bit 創意數學與幾何互動套件', '結合程式邏輯、LED 矩陣與感測器，讓數學規律、機率與幾何藝術在手上活起來！', `${RK_BASE}/products/?q=arduino`, '逛 Arduino 套件'),
    ai: rkSearch('AI', 'AI 人工智慧與樹莓派創客開發套件', '從網頁模擬進階到實體 AI 裝置，體驗電腦視覺、機器學習與智慧機器人專題！', `${RK_BASE}/products/?q=${encodeURIComponent('Raspberry Pi')}`, '逛樹莓派專區')
  };

  function getRobotKingdomRec(currentId) {
    if (ROBOT_KINGDOM_OVERRIDES[currentId]) return ROBOT_KINGDOM_OVERRIDES[currentId];
    const catalog = window.STEAM_CATALOG || [];
    const me = catalog.find((c) => c.id === currentId);
    const cat = me ? me.category : 'electronics';
    return ROBOT_KINGDOM_CATEGORY_FALLBACK[cat] || RK_GROVE_KIT;
  }

  function getScientistStory(currentId) {
    return SCIENTIST_STORIES[currentId] || {
      who: 'CAVEDU 科學史小精靈',
      emoji: '🧙‍♂️',
      story: '科學史上許多最偉大的發明，都始於科學家「欸？如果我亂調一下這個會怎樣？」的調皮念頭！大膽動手試試看就對了！',
      gag: '警告：你的好奇心已經突破 9000！✨🚀'
    };
  }

  // ==================== Curated Cross-Lab Knowledge Graph ====================
  const RELATED_MAP = {
    'lever': ['wheel-axle', 'pulley', 'gears', 'bridge-truss'],
    'gears': ['lever', 'wheel-axle', 'pulley', 'spirograph'],
    'inclined-plane': ['wedge-screw', 'friction-slide', 'newton-second-law', 'pulley'],
    'pulley': ['lever', 'wheel-axle', 'inclined-plane', 'spring-hooke'],
    'wheel-axle': ['lever', 'gears', 'pulley', 'gyroscope-spin'],
    'wedge-screw': ['inclined-plane', 'lever', 'friction-slide', 'bridge-truss'],
    'bridge-truss': ['lever', 'resonance-bridge', 'pythagoras-visual', 'inclined-plane'],
    'wave-simulator': ['shm-wave', 'double-slit', 'buoyancy', 'fluid-pressure'],
    'pid-drone': ['servo-pwm', 'ultrasonic-radar', 'newton-second-law', 'gradient-descent'],

    'circuits': ['ohms-law', 'led-burnout', 'capacitor-boom', 'fuse-breaker'],
    'capacitor-boom': ['led-burnout', 'fuse-breaker', 'ohms-law', 'transistor-switch'],
    'led-burnout': ['capacitor-boom', 'ohms-law', 'rgb-led-mixer', 'diode-rectifier'],
    'ohms-law': ['circuits', 'led-burnout', 'voltage-divider', 'wheatstone-bridge'],
    'diode-rectifier': ['led-burnout', 'capacitor-boom', 'transistor-switch', 'circuits'],
    'logic-gates': ['binary-counter', 'transistor-switch', 'circuits', 'neural-perceptron'],
    'voltage-divider': ['ohms-law', 'wheatstone-bridge', 'led-burnout', 'transistor-switch'],
    'rgb-led-mixer': ['optics', 'led-burnout', 'servo-pwm', 'mirror-kaleidoscope'],
    'transistor-switch': ['logic-gates', 'servo-pwm', 'capacitor-boom', 'ohms-law'],
    'servo-pwm': ['rgb-led-mixer', 'ultrasonic-radar', 'pid-drone', 'gears'],
    'ultrasonic-radar': ['echo-reverb', 'servo-pwm', 'doppler-effect', 'pid-drone'],
    'wheatstone-bridge': ['voltage-divider', 'ohms-law', 'circuits', 'fuse-breaker'],
    'fuse-breaker': ['ohms-law', 'capacitor-boom', 'led-burnout', 'circuits'],

    'sound-waves': ['synth-harmonics', 'theremin-synth', 'acoustic-beats', 'mic-spectrum'],
    'synth-harmonics': ['sound-waves', 'chladni-patterns', 'mic-spectrum', 'chord-harmony'],
    'beat-drum-pad': ['sound-waves', 'synth-harmonics', 'theremin-synth', 'sorting-race'],
    'acoustic-beats': ['sound-waves', 'chord-harmony', 'pipe-organ', 'doppler-effect'],
    'chord-harmony': ['synth-harmonics', 'acoustic-beats', 'shm-wave', 'spirograph'],
    'theremin-synth': ['sound-waves', 'synth-harmonics', 'mic-spectrum', 'chladni-patterns'],
    'chladni-patterns': ['synth-harmonics', 'pipe-organ', 'resonance-bridge', 'double-slit'],
    'mic-spectrum': ['synth-harmonics', 'sound-waves', 'theremin-synth', 'acoustic-beats'],
    'echo-reverb': ['ultrasonic-radar', 'doppler-effect', 'sound-waves', 'pipe-organ'],
    'pipe-organ': ['sound-waves', 'acoustic-beats', 'chladni-patterns', 'resonance-bridge'],
    'morse-code-sound': ['binary-counter', 'sound-waves', 'logic-gates', 'echo-reverb'],

    'buoyancy': ['density-tower', 'fluid-pressure', 'bernoulli-wing', 'osmosis-egg'],
    'electromagnet': ['faraday-induction', 'magnet-levitation', 'circuits', 'ohms-law'],
    'optics': ['lens-optics', 'double-slit', 'mirror-kaleidoscope', 'rgb-led-mixer'],
    'pendulum': ['shm-wave', 'gravity-drop', 'spring-hooke', 'resonance-bridge'],
    'gravity-drop': ['projectile-motion', 'pendulum', 'orbital-slingshot', 'newton-second-law'],
    'friction-slide': ['inclined-plane', 'newton-second-law', 'momentum-collision', 'magnet-levitation'],
    'spring-hooke': ['shm-wave', 'pendulum', 'pulley', 'newton-second-law'],
    'heat-transfer': ['specific-heat', 'states-of-matter', 'carbon-footprint', 'ideal-gas'],
    'static-electricity': ['electromagnet', 'circuits', 'bohr-atom', 'capacitor-boom'],
    'lens-optics': ['optics', 'mirror-kaleidoscope', 'cell-microscope', 'double-slit'],
    'newton-second-law': ['friction-slide', 'momentum-collision', 'rocket-launch', 'projectile-motion'],
    'fluid-pressure': ['buoyancy', 'bernoulli-wing', 'ideal-gas', 'density-tower'],
    'projectile-motion': ['gravity-drop', 'orbital-slingshot', 'newton-second-law', 'centripetal-loop'],
    'momentum-collision': ['newton-second-law', 'rocket-launch', 'gyroscope-spin', 'centripetal-loop'],
    'double-slit': ['optics', 'photoelectric', 'chladni-patterns', 'shm-wave'],
    'faraday-induction': ['electromagnet', 'magnet-levitation', 'ohms-law', 'transistor-switch'],
    'doppler-effect': ['sound-waves', 'echo-reverb', 'acoustic-beats', 'bernoulli-wing'],
    'photoelectric': ['double-slit', 'fireworks-flame', 'bohr-atom', 'optics'],
    'shm-wave': ['pendulum', 'spring-hooke', 'sound-waves', 'chord-harmony'],
    'specific-heat': ['heat-transfer', 'water-cycle', 'states-of-matter', 'carbon-footprint'],
    'bernoulli-wing': ['fluid-pressure', 'doppler-effect', 'rocket-launch', 'pid-drone'],
    'gyroscope-spin': ['wheel-axle', 'centripetal-loop', 'orbital-slingshot', 'momentum-collision'],
    'resonance-bridge': ['bridge-truss', 'chladni-patterns', 'pipe-organ', 'shm-wave'],
    'centripetal-loop': ['projectile-motion', 'orbital-slingshot', 'gyroscope-spin', 'gravity-drop'],
    'magnet-levitation': ['electromagnet', 'faraday-induction', 'friction-slide', 'circuits'],
    'mirror-kaleidoscope': ['optics', 'lens-optics', 'spirograph', 'fractal-tree'],
    'radioactive-decay': ['bohr-atom', 'galton-board', 'photoelectric', 'chemical-equilibrium'],

    'states-of-matter': ['ideal-gas', 'heat-transfer', 'water-cycle', 'crystal-growing'],
    'acid-base': ['titration-lab', 'chemical-reaction', 'chromatography', 'electrolysis-water'],
    'chemical-reaction': ['acid-base', 'combustion-triangle', 'chemical-balancer', 'chemical-equilibrium'],
    'filtration-separation': ['chromatography', 'crystal-growing', 'density-tower', 'water-cycle'],
    'combustion-triangle': ['rusting-lab', 'chemical-reaction', 'fireworks-flame', 'carbon-footprint'],
    'rusting-lab': ['combustion-triangle', 'galvanic-cell', 'chemical-balancer', 'electrolysis-water'],
    'density-tower': ['buoyancy', 'filtration-separation', 'osmosis-egg', 'fluid-pressure'],
    'osmosis-egg': ['cell-microscope', 'density-tower', 'photosynthesis', 'states-of-matter'],
    'chromatography': ['filtration-separation', 'acid-base', 'optics', 'crystal-growing'],
    'crystal-growing': ['states-of-matter', 'filtration-separation', 'fractal-tree', 'chemical-reaction'],
    'bohr-atom': ['fireworks-flame', 'radioactive-decay', 'chemical-balancer', 'photoelectric'],
    'titration-lab': ['acid-base', 'chemical-balancer', 'chemical-equilibrium', 'chemical-reaction'],
    'electrolysis-water': ['galvanic-cell', 'chemical-balancer', 'circuits', 'chemical-reaction'],
    'chemical-balancer': ['chemical-reaction', 'electrolysis-water', 'titration-lab', 'bohr-atom'],
    'ideal-gas': ['states-of-matter', 'chemical-equilibrium', 'fluid-pressure', 'heat-transfer'],
    'chemical-equilibrium': ['ideal-gas', 'titration-lab', 'chemical-reaction', 'predator-prey'],
    'galvanic-cell': ['electrolysis-water', 'rusting-lab', 'circuits', 'ohms-law'],
    'fireworks-flame': ['bohr-atom', 'photoelectric', 'optics', 'combustion-triangle'],

    'eclipse-sim': ['moon-phases', 'solar-system', 'optics', 'orbital-slingshot'],
    'plate-tectonics': ['resonance-bridge', 'water-cycle', 'carbon-footprint', 'gravity-well'],
    'water-cycle': ['states-of-matter', 'specific-heat', 'carbon-footprint', 'photosynthesis'],
    'moon-phases': ['eclipse-sim', 'solar-system', 'orbital-slingshot', 'gravity-drop'],
    'orbital-slingshot': ['solar-system', 'rocket-launch', 'gravity-well', 'centripetal-loop'],
    'solar-system': ['orbital-slingshot', 'eclipse-sim', 'moon-phases', 'gravity-well'],
    'rocket-launch': ['orbital-slingshot', 'newton-second-law', 'momentum-collision', 'bernoulli-wing'],
    'gravity-well': ['orbital-slingshot', 'solar-system', 'optics', 'projectile-motion'],
    'carbon-footprint': ['heat-transfer', 'water-cycle', 'photosynthesis', 'combustion-triangle'],

    'cell-microscope': ['osmosis-egg', 'photosynthesis', 'dna-builder', 'lens-optics'],
    'photosynthesis': ['cell-microscope', 'carbon-footprint', 'water-cycle', 'predator-prey'],
    'heart-circulation': ['fluid-pressure', 'predator-prey', 'cell-microscope', 'shm-wave'],
    'dna-builder': ['cell-microscope', 'binary-counter', 'game-of-life', 'fractal-tree'],
    'predator-prey': ['chemical-equilibrium', 'game-of-life', 'photosynthesis', 'heart-circulation'],

    'fractal-tree': ['spirograph', 'mirror-kaleidoscope', 'crystal-growing', 'game-of-life'],
    'pythagoras-visual': ['bridge-truss', 'inclined-plane', 'projectile-motion', 'spirograph'],
    'galton-board': ['radioactive-decay', 'game-of-life', 'sorting-race', 'neural-perceptron'],
    'spirograph': ['gears', 'chord-harmony', 'fractal-tree', 'mirror-kaleidoscope'],
    'neural-perceptron': ['gradient-descent', 'logic-gates', 'galton-board', 'sorting-race'],
    'gradient-descent': ['neural-perceptron', 'pid-drone', 'projectile-motion', 'sorting-race'],
    'binary-counter': ['logic-gates', 'morse-code-sound', 'dna-builder', 'sorting-race'],
    'sorting-race': ['binary-counter', 'beat-drum-pad', 'galton-board', 'neural-perceptron'],
    'game-of-life': ['predator-prey', 'fractal-tree', 'dna-builder', 'binary-counter']
  };

  // ==================== Domain DIY & Inquiry Generators ====================
  const LAB_DIY_OVERRIDES = {
    'rocket-launch': '找一顆長條氣球、一段吸管、一條 3 公尺棉線與膠帶：把棉線穿過吸管兩端拉緊固定，吹飽氣球貼在吸管上放手！親眼驗證氣體向後噴出、氣球火箭向前衝的牛頓第三運動定律！',
    'orbital-slingshot': '在安全空曠處，用細繩綁住一顆輕量海綿球水平慢速旋轉，感受手指拉住繩子的「向心力」；若突然放手，球會沿切線飛出，這正是衛星脫離軌道的原理！',
    'gravity-well': '把一塊有彈性的布拉緊固定在臉盆口，中間放一顆較重的蘋果壓出凹陷（重力井），再沿邊緣滾出輕彈珠，觀察彈珠路徑如何因「空間凹陷」而彎曲！',
    'plate-tectonics': '拿兩塊厚海綿或毛巾平放桌面相向推擠，觀察中間如何隆起成「摺皺山脈（像台灣玉山）」；再把兩塊毛巾左右錯開摩擦，體驗錯動斷層累積能量後瞬間滑動的地震機制！',
    'water-cycle': '在透明夾鏈袋裡裝一點點藍色素水、封口貼在有陽光的窗戶上：半天內就能親眼看見水蒸發成霧氣、在袋子頂端凝結成水滴再像下雨一樣流回袋底！',
    'carbon-footprint': '準備兩個透明玻璃罐與兩支溫度計，一罐蓋緊保鮮膜（模擬溫室氣體層）、一罐敞開，同時放陽光下 10 分鐘記錄溫差，體驗熱能被困住的溫室效應！'
  };

  const CATEGORY_DIY = {
    tech: '找身邊的尺、橡皮擦、免洗筷或紙板，動手做一個實體迷你模型，把螢幕上測出的「省力倍數」在餐桌上實際驗證一次！',
    electronics: '如果手邊有麵包板、電池盒、LED 與 220Ω 電阻（或 micro:bit / Arduino），試著把今天模擬成功的接法真正接起來點亮吧！（提醒：爆炸與過載實驗只在網頁裡安全體驗就好喔！）',
    sound: '拿家裡的玻璃杯裝不同高度的水輕敲、或把橡皮筋拉長拉短撥動，用手機錄音或開「麥克風頻譜儀」對比看看真實聲音波形！',
    physics: '用手機慢動作攝影（240 fps）拍下日常生活中這個物理現象（如落球、擺盪、折光或滑行），逐格檢查跟模擬器是不是一模一樣！',
    chemistry: '在大人陪同下，用廚房常見安全材料（醋、小蘇打、鹽、糖、紫色高麗菜或濾紙）做一次實體對照實驗，並把觀察結果寫進實驗紀錄表！',
    earth: '晚上抬頭觀察月亮形狀、記錄今天的天氣與風向，或用一顆手電筒＋籃球＋乒乓球在暗房裡親手演出日食與月食！',
    biology: '到公園觀察樹葉脈絡、摸摸手腕脈搏比較運動前後的心率變化，把真實生物數據記下來跟模擬器對照！',
    math: '拿一張方格紙與圓規／尺，把你剛剛調出最喜歡的數字組合畫出來，並試著用公式預測下一組還沒試過的結果！',
    ai: '找家人或同學玩「人工智慧分類遊戲」：準備 10 張圖卡，看看你能不能只用 1 個簡單規則全部正確分類，感受 AI 怎麼從錯誤中學習！'
  };

  function getRelatedLabs(currentId) {
    const catalog = window.STEAM_CATALOG || [];
    const byId = Object.fromEntries(catalog.map((c) => [c.id, c]));
    const me = byId[currentId];
    const picked = [];
    const seen = new Set([currentId]);

    const mapped = RELATED_MAP[currentId] || [];
    for (const rid of mapped) {
      if (byId[rid] && !seen.has(rid)) {
        picked.push(byId[rid]);
        seen.add(rid);
      }
    }
    if (picked.length < 4 && me) {
      for (const c of catalog) {
        if (!seen.has(c.id) && c.category === me.category) {
          picked.push(c);
          seen.add(c.id);
          if (picked.length >= 4) break;
        }
      }
    }
    return picked.slice(0, 4);
  }

  function buildQuizzes(me) {
    const t0 = (me.tags && me.tags[0]) || me.title;
    const t1 = (me.tags && me.tags[1]) || '控制變因';
    return [
      {
        q: `1. 在「${me.title}」實驗中，如果要科學地找出規律，最正確的操作方法是？`,
        opts: [
          { text: '一次把所有拉桿全部亂拉', ok: false, fb: '提示：一次改太多參數，就不知道是哪一個造成變化囉！' },
          { text: '每次只改變 1 個變因，並記錄數值變化', ok: true, fb: '✅ 沒錯！這就是科學家最重要的「控制變因法」！' },
          { text: '只看預設畫面完全不動', ok: false, fb: '提示：動手調整並記錄至少 3 組數據才能發現規律！' }
        ]
      },
      {
        q: `2. 這個實驗最核心探討的科學概念與哪一組關鍵字最相關？`,
        opts: [
          { text: `${t0} 與 ${t1}`, ok: true, fb: `✅ 答對了！你已經抓住「${me.title}」的核心關鍵字！` },
          { text: '完全與數值比例無關的純運氣事件', ok: false, fb: '提示：看看上方「💡 科學小秘密」裡的公式，背後其實有精準規律喔！' },
          { text: '只跟網頁背景顏色有關的視覺錯覺', ok: false, fb: '提示：背景顏色不影響物理／化學／數學計算，核心概念寫在上方標題與公式區！' }
        ]
      },
      {
        q: `3. 當你把主要控制參數調到「極端值（最大或最小）」時，最建議怎麼驗證？`,
        opts: [
          { text: '直接猜測結果不用實測', ok: false, fb: '提示：科學精神是「先預測，再親手拉動驗證」！' },
          { text: '先在心中預測，再拉動滑桿實測並按「📸 記錄數據」對照', ok: true, fb: '🏆 太棒了！你已經具備小小科學家的完整探究思維！' },
          { text: '把畫面關掉改背課本標準答案', ok: false, fb: '提示：互動實驗室最大的價值就是能安全測試極端條件，親眼驗證才記得牢！' }
        ]
      }
    ];
  }

  const SCHEMATIC_IDS = new Set([
    'gravity-well', 'carbon-footprint', 'plate-tectonics', 'water-cycle', 'heart-circulation',
    'photosynthesis', 'cell-microscope', 'density-tower', 'states-of-matter', 'capacitor-boom',
    'led-burnout', 'combustion-triangle', 'rusting-lab', 'osmosis-egg', 'chromatography',
    'crystal-growing', 'fireworks-flame', 'eclipse-sim', 'moon-phases', 'solar-system',
    'magnet-levitation', 'static-electricity', 'heat-transfer', 'bohr-atom'
  ]);
  const NUMERICAL_IDS = new Set([
    'pid-drone', 'orbital-slingshot', 'predator-prey', 'galton-board', 'radioactive-decay',
    'neural-perceptron', 'gradient-descent', 'sorting-race', 'game-of-life', 'mic-spectrum',
    'chemical-equilibrium', 'titration-lab', 'projectile-motion', 'momentum-collision', 'wave-simulator',
    'double-slit', 'chladni-patterns', 'rocket-launch', 'bernoulli-wing', 'resonance-bridge'
  ]);

  // ==================== Real pageview counter (GoatCounter) ====================
  // Pageviews are recorded by the GoatCounter count.js snippet on every page.
  // Display uses GoatCounter public counts; requires "Allow public access to
  // counts" in GoatCounter settings. Until enabled, counters are hidden
  // instead of showing local/fake numbers.
  const HOT_CANDIDATES = [
    'capacitor-boom', 'theremin-synth', 'chladni-patterns', 'fireworks-flame',
    'beat-drum-pad', 'circuits', 'led-burnout', 'pid-drone',
    'rocket-launch', 'gravity-well', 'buoyancy', 'mic-spectrum',
    'neural-perceptron', 'fuse-breaker'
  ];

  async function gcCount(path) {
    try {
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 4000) : null;
      const res = await fetch(`https://cavedu.goatcounter.com/counter/${encodeURIComponent(path)}.json`, ctrl ? { signal: ctrl.signal } : undefined);
      if (timer) clearTimeout(timer);
      const data = await res.json().catch(() => null); // 404 body carries count:0
      if (!data || data.count === undefined) return null;
      const n = Number(String(data.count || '').replace(/[^0-9]/g, ''));
      return Number.isFinite(n) ? n : null;
    } catch (_) { return null; }
  }

  async function trackPageHit(currentId) {
    const siteEl = document.getElementById ? document.getElementById('steamSiteVisits') : null;
    if (siteEl) {
      const val = await gcCount('/cavedu-steam-playground/');
      if (val !== null) siteEl.textContent = val.toLocaleString();
      else { const box = siteEl.closest ? siteEl.closest('.stat-box') : null; if (box) box.style.display = 'none'; }
    }
    if (currentId) {
      const badge = document.getElementById ? document.getElementById('steamLabViewsBadge') : null;
      if (badge) {
        const val = await gcCount(window.location.pathname + window.location.search);
        if (val !== null) badge.textContent = `👁️ 真實瀏覽 ${val.toLocaleString()} 次`;
        else badge.style.display = 'none';
      }
    }
  }

  async function fetchTrendingLabs(topN = 6, forceRefresh = false) {
    // Editorial picks ranked by real GoatCounter pageviews when available;
    // plays=0 (badge hidden) until public counts are enabled.
    const catalog = window.STEAM_CATALOG || [];
    const byId = Object.fromEntries(catalog.map((c) => [c.id, c]));
    const items = await Promise.all(HOT_CANDIDATES.map(async (id, order) => {
      const it = byId[id];
      const plays = it ? await gcCount('/cavedu-steam-playground/' + it.file) : null;
      return { id, plays: plays || 0, order };
    }));
    return items.filter((r) => byId[r.id])
      .sort((a, b) => (b.plays - a.plays) || (a.order - b.order))
      .slice(0, topN)
      .map((r) => ({ ...byId[r.id], plays: r.plays }));
  }

  function getModelTypeBadge(id) {
    if (NUMERICAL_IDS.has(id)) return { text: '🔬 數值模擬模型', title: '此頁面依據數學／物理方程式即時數值模擬（含簡化假設）' };
    if (SCHEMATIC_IDS.has(id)) return { text: '🎨 概念示意動畫', title: '此頁面為教學概念示意模型，供直覺理解現象，非實測精密儀器數據' };
    return { text: '📐 理想公式模型', title: '此頁面採用理想條件下的經典物理／化學／數學公式計算' };
  }

  function renderExploreHub(currentId) {
    if (currentId && !isEmbed) {
      const tagRow = document.querySelector('.lab-header .tag-row');
      if (tagRow && !tagRow.querySelector('.model-type-badge')) {
        const mt = getModelTypeBadge(currentId);
        const span = document.createElement('span');
        span.className = 'badge badge-purple model-type-badge';
        span.textContent = mt.text;
        span.title = mt.title;
        tagRow.appendChild(span);
      }
      if (tagRow && !tagRow.querySelector('#steamLabViewsBadge')) {
        const viewsSpan = document.createElement('span');
        viewsSpan.id = 'steamLabViewsBadge';
        viewsSpan.className = 'badge badge-green';
        viewsSpan.textContent = '👁️ 瀏覽統計載入中…';
        tagRow.appendChild(viewsSpan);
      }
    }
    trackPageHit(currentId);
    if (isEmbed || !currentId) return;
    const main = document.querySelector('main.lab-shell');
    const catalog = window.STEAM_CATALOG || [];
    const me = catalog.find((c) => c.id === currentId);
    if (!main || !me) return;

    // Inject prominent real-world safety guardrail banner on high-energy/burnout simulation labs
    if (me.dangerSim && !main.querySelector('.safety-guard-banner')) {
      const labGrid = main.querySelector('.lab-grid');
      if (labGrid) {
        const warn = document.createElement('div');
        warn.className = 'safety-guard-banner';
        warn.innerHTML = '<strong>⚠️ 真實世界安全守則：</strong>本實驗為「<strong>網頁安全模擬</strong>」，讓你無風險看見過壓爆漿、元件燒毀、過載跳電或高能化學反應的嚴重後果。<strong>現實生活中切勿超壓、反接電解電容、省略限流電阻、延長線過載或自行操作明火化學品</strong>，避免起火、燙傷或觸電！';
        main.insertBefore(warn, labGrid);
      }
    }

    const related = getRelatedLabs(currentId);
    const quizzes = buildQuizzes(me);
    const diyText = LAB_DIY_OVERRIDES[currentId] || CATEGORY_DIY[me.category] || CATEGORY_DIY.physics;
    const storyInfo = getScientistStory(currentId);
    const rkRec = getRobotKingdomRec(currentId);
    const techInfo = getKeyTech(currentId);
    const clicksInit = loadCount('steam_useless_clicks');
    const emojisForLab = CATEGORY_EMOJIS[me.category] || CATEGORY_EMOJIS.physics;
    recordLabExploration(currentId);

    const hub = document.createElement('section');
    hub.className = 'explore-hub';
    hub.innerHTML = `
      <div class="fun-grid">
        <div class="story-card">
          <div class="story-head">
            <span class="story-avatar">${storyInfo.emoji}</span>
            <div>
              <div class="story-kicker">📜 科學家八卦與冷知識小故事</div>
              <h2 class="story-title">${storyInfo.who}</h2>
            </div>
          </div>
          <p class="story-body">${storyInfo.story}</p>
          <div class="story-hint">🥚 <strong>彩蛋線索：</strong>試著連點上方實驗標題 <code>${me.title}</code> 3 下，或狂點左上角 CAVEDU Logo 5 下看看會發生什麼！</div>
        </div>

        <div class="chaos-card">
          <div class="chaos-head">
            <h2>🤪 實驗室惡搞與無用趣味</h2>
            <span class="badge badge-red" id="chaosRankBadge">${getChaosRank(clicksInit)}</span>
          </div>
          <p class="chaos-desc" id="chaosOutput">這裡有一顆科學家嚴禁觸碰的神秘按鈕……按下去對實驗完全沒幫助，但超級好玩！</p>
          <div class="chaos-actions">
            <button type="button" class="btn-chaos" id="uselessChaosBtn">🚫 千萬別按（真的沒用）</button>
          </div>
          <div class="chaos-sfx-row">
            <span class="chaos-stat" id="chaosStat">全站累積已浪費 <strong>${clicksInit * 3}</strong> 秒（跨頁共按 <strong>${clicksInit}</strong> 次）</span>
            <div class="btn-row">
              <button type="button" class="btn btn-sm" id="sfxDuckBtn" title="鴨子叫">🦆 嘎嘎</button>
              <button type="button" class="btn btn-sm" id="sfxWhistleBtn" title="滑音哨">😗 咻—</button>
              <button type="button" class="btn btn-sm" id="sfxBoingBtn" title="彈簧聲">🌀 ㄉㄨㄞ</button>
              <button type="button" class="btn btn-sm" id="sfxFartBtn" title="搞笑低音">💨 噗—</button>
              <button type="button" class="btn btn-sm" id="resetChaosBtn" title="重置全站無用計數">🔄 歸零</button>
            </div>
          </div>
        </div>
      </div>

      <div class="explore-grid">
        <div class="explore-card">
          <h2>🔬 10 分鐘深度探究任務單 <span class="badge badge-green" id="inqProg">0 / 4 完成</span></h2>
          <div class="inquiry-list" id="inqList">
            <label class="inquiry-item"><input type="checkbox" data-step="0" /><span><strong>步驟 1（觀察基準）</strong>：先看預設參數下的畫面與數值，按右側「📸 記錄這組數據」留存第 1 組對照基準。</span></label>
            <label class="inquiry-item"><input type="checkbox" data-step="1" /><span><strong>步驟 2（控制變因）</strong>：只改變「其中一個」滑桿或開關，連續記錄 <strong>3 組以上</strong>不同設定的數據，找出上升或下降規律。</span></label>
            <label class="inquiry-item"><input type="checkbox" data-step="2" /><span><strong>步驟 3（極端測試）</strong>：故意拉到最大值、最小值或觸發特殊狀態（如臨界點、過載、反接或共振），觀察系統極限表現！</span></label>
            <label class="inquiry-item"><input type="checkbox" data-step="3" /><span><strong>步驟 4（破關測驗）</strong>：完成下方 3 題隨堂檢核並拿到滿分勳章，再挑選一個「延伸閱讀」跨主題串連！</span></label>
          </div>
        </div>

        <div class="explore-card">
          <h2>📝 實驗數據紀錄表（可匯出作業） <span class="badge badge-blue" id="logCount">0 筆紀錄</span></h2>
          <div class="btn-row" style="margin-bottom:8px;">
            <button type="button" class="btn btn-primary btn-sm" id="snapDataBtn">📸 記錄這組實驗數據</button>
            <button type="button" class="btn btn-green btn-sm" id="exportCsvBtn">📥 匯出 CSV</button>
            <button type="button" class="btn btn-sm" id="clearLogBtn">🗑️ 清空</button>
          </div>
          <div class="log-table-wrap">
            <table class="log-table" id="logTable">
              <thead><tr id="logHead"><th>次數</th><th>即時實驗指標</th></tr></thead>
              <tbody id="logBody"><tr><td colspan="5" style="color:var(--ink-muted);padding:14px;">調好上方滑桿後，點「📸 記錄這組實驗數據」開始收集你的對照表！</td></tr></tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="explore-card">
        <h2>🧩 隨堂破關小測驗 <span class="badge badge-purple" id="quizScore">0 / ${quizzes.length} 答對</span></h2>
        <div id="quizWrap"></div>
      </div>

      <div class="tech-card">
        <div class="tech-head">
          <div>
            <span class="badge badge-blue">💻 本頁關鍵技術與程式碼解密</span>
            <p class="tech-oneliner"><strong>一句話看懂關鍵技術：</strong>${techInfo.tech}</p>
          </div>
          <button type="button" class="btn btn-sm" id="copyCodeBtn">📋 複製核心程式</button>
        </div>
        <pre class="tech-code"><code id="techCodeBlock"></code></pre>
      </div>

      <div class="diy-banner">
        <strong>🛠️ 離開螢幕也能玩（居家／教室 DIY 挑戰）：</strong>${diyText}
      </div>

      <div class="rk-card">
        <div class="rk-body">
          <span class="badge badge-amber">🛒 機器人王國 Robot Kingdom 推薦教具</span>
          <h3>${rkRec.name}</h3>
          <p>${rkRec.desc}</p>
        </div>
        <div class="rk-actions">
          <a class="btn btn-primary" href="${rkRec.url}" target="_blank" rel="noopener">🛒 查看對應實體套件 →</a>
          ${rkRec.browseUrl && rkRec.browseUrl !== rkRec.url ? `<a class="btn btn-sm" href="${rkRec.browseUrl}" target="_blank" rel="noopener">🔎 ${rkRec.browseLabel || '逛更多相關教具'}</a>` : ''}
        </div>
      </div>

      <div class="related-section">
        <h2>📚 延伸閱讀：我還可以做什麼？</h2>
        <p class="related-sub">玩懂「${me.title}」之後，推薦你接著挑戰這 ${related.length} 個高度相關的互動實驗，把科學概念全部串起來！</p>
        <div class="related-grid">
          ${related
            .map(
              (r) => `
            <a class="related-card" href="${r.file}">
              <div class="related-card-head">
                <span>${r.emoji}</span>
                <span>${r.title}</span>
              </div>
              <div class="tag-row">
                <span class="badge badge-amber">${r.categoryLabel}</span>
                <span class="badge badge-blue">${r.grade}</span>
              </div>
              <p>${r.summary}</p>
              <span class="related-cta">接著玩這個實驗 →</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    `;
    main.appendChild(hub);

    // 1. Inquiry Checklist logic
    const inqInputs = [...hub.querySelectorAll('#inqList input')];
    function updateInq() {
      let done = 0;
      inqInputs.forEach((inp) => {
        inp.parentElement.classList.toggle('checked', inp.checked);
        if (inp.checked) done++;
      });
      hub.querySelector('#inqProg').textContent = `${done} / ${inqInputs.length} 完成`;
    }
    inqInputs.forEach((inp) => inp.addEventListener('change', () => { playPop(); updateInq(); }));

    // 2. Live HUD / Structured Snapshot Data Logger logic (with duplicate detection!)
    const logs = [];
    const seenKeys = new Set();
    let headers = [];
    let isStructured = false;

    function captureData() {
      if (typeof window.STEAM_LAB_SNAPSHOT === 'function') {
        const snap = window.STEAM_LAB_SNAPSHOT();
        if (snap && Array.isArray(snap.headers) && Array.isArray(snap.values)) {
          isStructured = true;
          return {
            lbls: snap.headers,
            vals: snap.values.map((v) => String(v)),
            key: snap.dedupeKey || snap.values.join('|'),
            raw: snap
          };
        }
      }
      isStructured = false;
      const metrics = [...document.querySelectorAll('.stage-hud .hud-metric')];
      const lbls = metrics.map((m) => (m.querySelector('.hud-label')?.textContent || '').trim());
      const vals = metrics.map((m) => (m.querySelector('.hud-value')?.textContent || '').trim());
      return { lbls, vals, key: vals.join('|'), raw: null };
    }

    function renderLogTable() {
      const head = hub.querySelector('#logHead');
      const body = hub.querySelector('#logBody');
      const uniqueCount = seenKeys.size;
      hub.querySelector('#logCount').textContent = `${uniqueCount} 組不重複（共 ${logs.length} 筆）`;
      if (logs.length === 0) {
        body.innerHTML = '<tr><td colspan="5" style="color:var(--ink-muted);padding:14px;">調好上方參數後，點「📸 記錄這組實驗數據」開始收集你的對照表！</td></tr>';
        return;
      }
      head.innerHTML = `<th>次數</th><th>狀態</th>${headers.map((h) => `<th>${h}</th>`).join('')}`;
      body.innerHTML = logs
        .map((row, idx) => `<tr><td><strong>#${idx + 1}</strong></td><td>${row.isDup ? '<span class="badge badge-amber">再觀察</span>' : '<span class="badge badge-green">新設定</span>'}</td>${row.vals.map((v) => `<td>${v}</td>`).join('')}</tr>`)
        .join('');
    }

    const inputHistory = [];

    function isSingleVariableSet(rows) {
      if (rows.length < 3) return false;
      const first = rows[0];
      if (!first || typeof first !== 'object') return false;
      const keys = Object.keys(first).filter((k) => ['objKey', 'fluidKey', 'volL', 'capL'].includes(k));
      if (keys.length === 0) return false;
      let changed = 0;
      for (const k of keys) {
        const vals = new Set(rows.map((r) => String(r[k])));
        if (vals.size > 1) changed++;
      }
      return changed === 1;
    }

    hub.querySelector('#snapDataBtn').addEventListener('click', () => {
      const { lbls, vals, key, raw } = captureData();
      if (!vals.length) return;
      headers = lbls;
      const isDup = seenKeys.has(key);
      seenKeys.add(key);
      if (!isDup && raw) inputHistory.push(raw);
      logs.push({ vals, isDup, key });
      playPop();
      renderLogTable();
      if (typeof window.STEAM_ON_TRIAL_RECORDED === 'function') {
        window.STEAM_ON_TRIAL_RECORDED({ snapshot: raw, isDup, uniqueCount: seenKeys.size, totalCount: logs.length });
      }
      if (seenKeys.size >= 1 && !inqInputs[0].checked) { inqInputs[0].checked = true; updateInq(); }
      if (isSingleVariableSet(inputHistory) && !inqInputs[1].checked) { inqInputs[1].checked = true; updateInq(); playSuccess(); }
    });

    hub.querySelector('#clearLogBtn').addEventListener('click', () => {
      logs.length = 0; seenKeys.clear(); inputHistory.length = 0;
      if (inqInputs[0]) inqInputs[0].checked = false;
      if (inqInputs[1]) inqInputs[1].checked = false;
      updateInq();
      playPop(); renderLogTable();
      if (typeof window.STEAM_ON_TRIALS_CLEARED === 'function') window.STEAM_ON_TRIALS_CLEARED();
    });

    hub.querySelector('#exportCsvBtn').addEventListener('click', () => {
      if (!logs.length) return;
      const tag = isStructured ? 'structured' : 'hud-summary';
      const lines = [
        ['次數', '紀錄狀態', '資料格式', ...headers].join(','),
        ...logs.map((r, i) => [i + 1, r.isDup ? '再觀察' : '新設定', tag, ...r.vals.map((v) => `"${v.replace(/"/g, '""')}"`)].join(','))
      ];
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${currentId}-experiment-log.csv`;
      a.click();
      playSuccess();
    });

    // 3. Interactive 3-Question Quiz
    const qWrap = hub.querySelector('#quizWrap');
    const solved = new Set();
    qWrap.innerHTML = quizzes
      .map(
        (q, qi) => `
      <div class="quiz-q" data-qi="${qi}">
        <div class="quiz-q-title">${q.q}</div>
        <div class="quiz-opts">
          ${q.opts.map((o, oi) => `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${o.text}</button>`).join('')}
        </div>
        <div class="quiz-feedback" id="qfb${qi}"></div>
      </div>`
      )
      .join('');

    qWrap.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.qi), oi = Number(btn.dataset.oi);
        const opt = quizzes[qi].opts[oi];
        const parent = btn.closest('.quiz-q');
        parent.querySelectorAll('.quiz-opt').forEach((b) => b.classList.remove('correct', 'wrong'));
        btn.classList.add(opt.ok ? 'correct' : 'wrong');
        const fb = hub.querySelector(`#qfb${qi}`);
        fb.textContent = opt.fb;
        fb.style.color = opt.ok ? '#065f46' : '#b91c1c';
        if (opt.ok) {
          solved.add(qi);
          playSuccess();
        } else {
          playTone(220, 0.1, 'sawtooth', 0.06);
        }
        hub.querySelector('#quizScore').textContent = `${solved.size} / ${quizzes.length} 答對`;
        if (solved.size === quizzes.length && !inqInputs[3].checked) {
          inqInputs[3].checked = true;
          updateInq();
        }
      });
    });

    // 4. Useless Chaos Button & Sound Gags
    let localGagStep = 0;
    const stageCard = document.querySelector('.stage-card');
    const chaosOut = hub.querySelector('#chaosOutput');
    const chaosStat = hub.querySelector('#chaosStat');
    const chaosRank = hub.querySelector('#chaosRankBadge');
    const chaosBtn = hub.querySelector('#uselessChaosBtn');

    const btnLabels = [
      '🚫 千萬別按（真的沒用）',
      '🫣 我說了別按！再按試試看',
      '🚨 警告：牛頓正在看著你！',
      '🦆 完了，鴨子要衝出來了！',
      '🌈 好吧，你贏了！點我開派對',
      '💥 再按一次我就原地起飛！'
    ];

    chaosBtn.addEventListener('click', () => {
      const total = loadCount('steam_useless_clicks') + 1;
      saveCount('steam_useless_clicks', total);
      chaosStat.innerHTML = `全站累積已浪費 <strong>${total * 3}</strong> 秒（跨頁共按 <strong>${total}</strong> 次）`;
      chaosRank.textContent = getChaosRank(total);

      const mode = localGagStep % 6;
      localGagStep++;
      chaosBtn.textContent = btnLabels[localGagStep % btnLabels.length];

      if (mode === 0) {
        playDuckQuack();
        spawnEmojiRain(emojisForLab, 26);
        chaosOut.textContent = storyInfo.gag;
      } else if (mode === 1) {
        playSlideWhistle(false);
        if (stageCard) {
          stageCard.classList.add('chaos-upsidedown');
          setTimeout(() => stageCard.classList.remove('chaos-upsidedown'), 2500);
        }
        chaosOut.textContent = '🙃 哎呀！牛頓打瞌睡了，實驗室重力暫時顛倒 2.5 秒！';
      } else if (mode === 2) {
        playBoing();
        if (stageCard) {
          stageCard.classList.remove('chaos-jelly');
          void stageCard.offsetWidth;
          stageCard.classList.add('chaos-jelly');
          setTimeout(() => stageCard.classList.remove('chaos-jelly'), 900);
        }
        chaosOut.textContent = '🍮 實驗舞台變成布丁果凍了！ㄉㄨㄞ ㄉㄨㄞ ㄉㄨㄞ～';
      } else if (mode === 3) {
        playRaspberry();
        document.body.classList.remove('chaos-shake');
        void document.body.offsetWidth;
        document.body.classList.add('chaos-shake');
        setTimeout(() => document.body.classList.remove('chaos-shake'), 650);
        chaosOut.textContent = `⚠️ 系統警告：你的手癢指數已達 ${9000 + total * 13}！實驗室微幅抖動中！`;
      } else if (mode === 4) {
        playFanfare8Bit();
        document.body.classList.add('chaos-party');
        spawnEmojiRain(['🌈', '🪩', '🎉', '🐱', '🦆', ...emojisForLab], 32);
        setTimeout(() => document.body.classList.remove('chaos-party'), 2800);
        chaosOut.textContent = '🪩 恭喜觸發【彩虹迪斯可科學派對】！全體原子跟著節拍搖擺！';
      } else {
        playSlideWhistle(true);
        spawnEmojiRain(['🦆', '💩', '🧪', '⚡', '🚀'], 22);
        chaosOut.textContent = `🏅 恭喜獲得「全宇宙最無用但最帥氣按鈕」第 ${total} 號認證！${storyInfo.gag}`;
      }

      if (total === 10) {
        unlockEgg('useless-10', '你按了 10 次無用按鈕，正式榮獲「搞笑諾貝爾獎候選人」！');
      } else if (total === 25) {
        unlockEgg('useless-25', '25 次！你已經是全宇宙公認的「無用按鈕大師」！');
      }
    });

    hub.querySelector('#sfxDuckBtn').addEventListener('click', () => { playDuckQuack(); spawnEmojiRain(['🦆'], 10); });
    hub.querySelector('#sfxWhistleBtn').addEventListener('click', () => { playSlideWhistle(Math.random() > 0.5); });
    hub.querySelector('#sfxBoingBtn').addEventListener('click', () => { playBoing(); });
    hub.querySelector('#sfxFartBtn').addEventListener('click', () => { playRaspberry(); showEggToast('💨 噗——！是誰在實驗室偷放氣體？一定是理想氣體膨脹！', 2600); });
    hub.querySelector('#resetChaosBtn').addEventListener('click', () => {
      saveCount('steam_useless_clicks', 0);
      chaosStat.innerHTML = `全站累積已浪費 <strong>0</strong> 秒（跨頁共按 <strong>0</strong> 次）`;
      chaosRank.textContent = getChaosRank(0);
      chaosOut.textContent = '已歸零！你現在又變回乖巧好學生了 😇';
      playPop();
    });

    // 4.5 Key Tech Code Block & Copy Button
    const codeEl = hub.querySelector('#techCodeBlock');
    if (codeEl) codeEl.textContent = techInfo.code;
    const copyBtn = hub.querySelector('#copyCodeBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(techInfo.code).catch(() => {});
        }
        copyBtn.textContent = '✅ 已複製！';
        playPop();
        setTimeout(() => { copyBtn.textContent = '📋 複製核心程式'; }, 1600);
      });
    }

    // 5. Hidden Easter Egg: Click lab <h1> 3 times!
    const h1 = document.querySelector('.lab-title-wrap h1, .lab-title-row h1, main.lab-shell h1');
    if (h1) {
      h1.style.cursor = 'pointer';
      h1.style.userSelect = 'none';
      h1.title = '連點 3 下說不定有隱藏彩蛋…';
      let titleClicks = 0;
      let titleTimer = null;
      h1.addEventListener('click', () => {
        titleClicks++;
        clearTimeout(titleTimer);
        titleTimer = setTimeout(() => { titleClicks = 0; }, 1600);
        if (titleClicks >= 3) {
          titleClicks = 0;
          unlockEgg(`lab-${currentId}`, `解鎖「${me.title}」專屬隱藏彩蛋！${storyInfo.gag}`);
        } else {
          playPop();
        }
      });
    }
  }

  function renderTopbar(currentId) {
    if (!isEmbed) {
      const header = document.createElement('header');
      header.className = 'steam-topbar';
      const catalog = window.STEAM_CATALOG || [];
      const sitesNav = document.querySelector('.sites-nav');

      const options = catalog
        .map(
          (item) =>
            `<option value="${item.file}" ${item.id === currentId ? 'selected' : ''}>${item.emoji} ${item.title}</option>`
        )
        .join('');

      header.innerHTML = `
        <div class="topbar-left">
          <a class="brand-link" href="index.html">
            <img src="logo.png" alt="CAVEDU" onerror="this.style.display='none'">
            <span>CAVEDU STEAM 互動科學實驗室</span>
          </a>
          <span class="brand-pill">101 互動實驗 🌊</span>
          <span class="brand-pill egg-pill" id="steamEggPill" title="全站隱藏彩蛋收集數">🥚 彩蛋 ${loadEggs().length}</span>
          <button type="button" class="brand-pill rcx-pill ${loadVisitedLabs().length >= 10 ? 'rcx-unlocked' : ''}" id="steamRcxPill" title="${loadVisitedLabs().length >= 10 ? '點我看 CAVEDU 1999 LEGO RCX 起源大彩蛋' : `再玩 ${10 - loadVisitedLabs().length} 個不同實驗解鎖 1999 大彩蛋！`}">${loadVisitedLabs().length >= 10 ? '🏆 1999 RCX 故事' : `🧭 探索 ${loadVisitedLabs().length}/10`}</button>
        </div>
        <div class="topbar-right">
          ${
            currentId
              ? `<select class="nav-select" aria-label="切換實驗">${options}</select>`
              : ''
          }
          ${sitesNav ? '' : `
          <select class="nav-select" id="steamSitesSelect" aria-label="切換 CAVEDU 系列網站">
            <option value="">🌐 系列網站</option>
            <option value="index.html">🧪 STEAM 實驗室</option>
            <option value="https://cavedunissin.github.io/cavedu-physical-ai-playground/">🤖 Physical AI</option>
            <option value="https://cavedunissin.github.io/cavedu-ai-literacy-playground/">🧠 AI 素養</option>
            <option value="https://cavedunissin.github.io/cavedu-maker-playground/">🔧 Maker</option>
            <option value="https://cavedunissin.github.io/cavedu-ai-game-playground/">🎮 AI Game</option>
            <option value="https://cavedunissin.github.io/cavedu-music-playground/">🎵 Music</option>
          </select>`}
          <button type="button" class="nav-btn" id="steamThemeBtn" title="切換亮色／暗色模式">${currentTheme === 'dark' ? '☀️ 亮色' : '🌙 暗色'}</button>
          <button type="button" class="nav-btn" id="steamSoundBtn" title="音效開關">🔊 音效開</button>
          ${currentId ? '<a class="nav-btn" href="index.html">🏠 全部實驗</a>' : ''}
        </div>
      `;

      if (sitesNav) sitesNav.after(header); else document.body.prepend(header);

      const select = header.querySelector('.nav-select:not(#steamSitesSelect)');
      if (select) {
        select.addEventListener('change', (e) => {
          window.location.href = e.target.value;
        });
      }
      const sitesSel = header.querySelector('#steamSitesSelect');
      if (sitesSel) {
        sitesSel.addEventListener('change', (e) => {
          if (e.target.value) window.location.href = e.target.value;
        });
      }

      const rcxPill = header.querySelector('#steamRcxPill');
      if (rcxPill) {
        rcxPill.addEventListener('click', () => {
          const v = loadVisitedLabs();
          if (v.length >= 10) {
            showRcxOriginModal();
          } else {
            playPop();
            showEggToast(`🧭 你已探索 ${v.length} / 10 個不同實驗！再玩 ${10 - v.length} 個就能解鎖「CAVEDU 1999 隱藏大彩蛋」喔！`, 3600);
          }
        });
      }

      const themeBtn = header.querySelector('#steamThemeBtn');
      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          currentTheme = applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
          playPop();
        });
      }

      const soundBtn = header.querySelector('#steamSoundBtn');
      if (soundBtn) {
        soundBtn.addEventListener('click', () => {
          soundEnabled = !soundEnabled;
          soundBtn.textContent = soundEnabled ? '🔊 音效開' : '🔇 靜音';
          if (soundEnabled) playPop();
        });
      }

      // Hidden Easter Egg: Click CAVEDU Logo 5 times!
      const logoImg = header.querySelector('.brand-link img');
      if (logoImg) {
        logoImg.style.cursor = 'pointer';
        logoImg.title = '點 5 下試試看？';
        let logoClicks = 0;
        let logoTimer = null;
        logoImg.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          logoClicks++;
          clearTimeout(logoTimer);
          logoTimer = setTimeout(() => { logoClicks = 0; }, 1800);
          if (logoClicks >= 5) {
            logoClicks = 0;
            document.body.classList.add('chaos-party');
            setTimeout(() => document.body.classList.remove('chaos-party'), 3000);
            unlockEgg('cavedu-logo', '找到 CAVEDU 館長隱藏彩蛋！你是全宇宙最會玩科學的探險家！');
          } else {
            playPop();
          }
        });
      }

      // Hidden Easter Egg: Type "cavedu" anywhere!
      let keyBuf = '';
      window.addEventListener('keydown', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
        if (e.key && e.key.length === 1) {
          keyBuf = (keyBuf + e.key.toLowerCase()).slice(-6);
          if (keyBuf === 'cavedu') {
            keyBuf = '';
            document.body.classList.add('chaos-party');
            setTimeout(() => document.body.classList.remove('chaos-party'), 3200);
            unlockEgg('secret-cavedu-code', '輸入神秘密碼 CAVEDU 成功！啟動全宇宙彩蛋雨！');
          }
        }
      });
    } else if (document.createElement && document.body && document.body.appendChild) {
      // Embed mode (e.g. inside GitBook iframe): show a compact floating light/dark toggle!
      const embBtn = document.createElement('button');
      embBtn.type = 'button';
      embBtn.id = 'steamEmbedThemeBtn';
      embBtn.className = 'embed-theme-btn';
      embBtn.textContent = currentTheme === 'dark' ? '☀️ 亮色' : '🌙 暗色';
      embBtn.title = '切換亮色／暗色模式';
      embBtn.addEventListener('click', () => {
        currentTheme = applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        playPop();
      });
      document.body.appendChild(embBtn);
    }

    if (currentId) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => renderExploreHub(currentId));
      } else {
        renderExploreHub(currentId);
      }
      // Per-lab mischievous easter egg button (daily batches; labs without
      // an entry in fun-eggs-steam.js simply get no button).
      if (!isEmbed && !document.querySelector('script[src*="fun-eggs-steam.js"]')) {
        const fe = document.createElement('script');
        fe.src = 'fun-eggs-steam.js?v=6';
        document.body.appendChild(fe);
      }
    } else if (!isEmbed) {
      trackPageHit('');
    }

    // URL shortcut: ?rcx=1 opens the 1999 RCX modal; ?domo=1 teleports directly to the secret DOMO studio!
    if (!isEmbed && params.get('domo') === '1') {
      window.location.href = 'cavedu-domo.html';
    } else if (!isEmbed && params.get('rcx') === '1') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(() => showRcxOriginModal(), 200));
      } else {
        setTimeout(() => showRcxOriginModal(), 200);
      }
    }
  }

  function setupHiDPICanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 4, label = '') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 4) return;
    const ang = Math.atan2(dy, dx);
    const head = Math.min(14, len * 0.35 + 6);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(ang) * (head * 0.6), y2 - Math.sin(ang) * (head * 0.6));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fill();

    if (label) {
      ctx.font = 'bold 12px "Noto Sans TC", sans-serif';
      const tw = ctx.measureText(label).width;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - 12;
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      drawRoundedRect(ctx, mx - tw / 2 - 6, my - 11, tw + 12, 20, 8);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, mx, my - 1);
    }
    ctx.restore();
  }

  function drawRoundedRect(ctx, x, y, w, h, r = 10) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  window.STEAM = {
    isEmbed,
    renderTopbar,
    getRelatedLabs,
    getScientistStory,
    getRobotKingdomRec,
    getKeyTech,
    showRcxOriginModal,
    unlockEgg,
    fetchTrendingLabs,
    SCIENTIST_STORIES,
    RELATED_MAP,
    setupHiDPICanvas,
    drawArrow,
    drawRoundedRect,
    playTone,
    playSuccess,
    playPop,
    playDuckQuack,
    playSlideWhistle,
    playBoing,
    playRaspberry,
    playFanfare8Bit
  };
})();
