(function () {
  const params = new URLSearchParams(window.location.search);
  const isEmbed = params.get('embed') === '1';
  if (isEmbed) {
    document.body.classList.add('embed-mode');
  }

  let soundEnabled = true;
  let audioCtx = null;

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

  // ==================== Curated Cross-Lab Knowledge Graph ====================
  const RELATED_MAP = {
    'lever': ['wheel-axle', 'pulley', 'gears', 'bridge-truss'],
    'gears': ['lever', 'wheel-axle', 'pulley', 'spirograph'],
    'inclined-plane': ['wedge-screw', 'friction-slide', 'newton-second-law', 'pulley'],
    'pulley': ['lever', 'wheel-axle', 'inclined-plane', 'spring-hooke'],
    'wheel-axle': ['lever', 'gears', 'pulley', 'gyroscope-spin'],
    'wedge-screw': ['inclined-plane', 'lever', 'friction-slide', 'bridge-truss'],
    'bridge-truss': ['lever', 'resonance-bridge', 'pythagoras-visual', 'inclined-plane'],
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
          { text: '完全與數值比例無關的隨機現象', ok: false, fb: '提示：看看上方「💡 科學小秘密」裡的公式，背後其實有精準規律喔！' }
        ]
      },
      {
        q: `3. 當你把主要控制參數調到「極端值（最大或最小）」時，最建議怎麼驗證？`,
        opts: [
          { text: '直接猜測結果不用實測', ok: false, fb: '提示：科學精神是「先預測，再親手拉動驗證」！' },
          { text: '先在心中預測，再拉動滑桿實測並按「📸 記錄數據」對照', ok: true, fb: '🏆 太棒了！你已經具備小小科學家的完整探究思維！' }
        ]
      }
    ];
  }

  function renderExploreHub(currentId) {
    if (isEmbed || !currentId) return;
    const main = document.querySelector('main.lab-shell');
    const catalog = window.STEAM_CATALOG || [];
    const me = catalog.find((c) => c.id === currentId);
    if (!main || !me) return;

    const related = getRelatedLabs(currentId);
    const quizzes = buildQuizzes(me);
    const diyText = CATEGORY_DIY[me.category] || CATEGORY_DIY.physics;

    const hub = document.createElement('section');
    hub.className = 'explore-hub';
    hub.innerHTML = `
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

      <div class="diy-banner">
        <strong>🛠️ 離開螢幕也能玩（居家／教室 DIY 挑戰）：</strong>${diyText}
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

    // 2. Live HUD Data Logger logic
    const logs = [];
    let headers = [];
    function captureHud() {
      const metrics = [...document.querySelectorAll('.stage-hud .hud-metric')];
      const lbls = metrics.map((m) => (m.querySelector('.hud-label')?.textContent || '').trim());
      const vals = metrics.map((m) => (m.querySelector('.hud-value')?.textContent || '').trim());
      return { lbls, vals };
    }

    function renderLogTable() {
      const head = hub.querySelector('#logHead');
      const body = hub.querySelector('#logBody');
      hub.querySelector('#logCount').textContent = `${logs.length} 筆紀錄`;
      if (logs.length === 0) {
        body.innerHTML = '<tr><td colspan="5" style="color:var(--ink-muted);padding:14px;">調好上方滑桿後，點「📸 記錄這組實驗數據」開始收集你的對照表！</td></tr>';
        return;
      }
      head.innerHTML = `<th>次數</th>${headers.map((h) => `<th>${h}</th>`).join('')}`;
      body.innerHTML = logs
        .map((row, idx) => `<tr><td><strong>#${idx + 1}</strong></td>${row.map((v) => `<td>${v}</td>`).join('')}</tr>`)
        .join('');
    }

    hub.querySelector('#snapDataBtn').addEventListener('click', () => {
      const { lbls, vals } = captureHud();
      if (!vals.length) return;
      headers = lbls;
      logs.push(vals);
      playPop();
      renderLogTable();
      if (logs.length >= 1 && !inqInputs[0].checked) { inqInputs[0].checked = true; updateInq(); }
      if (logs.length >= 3 && !inqInputs[1].checked) { inqInputs[1].checked = true; updateInq(); playSuccess(); }
    });

    hub.querySelector('#clearLogBtn').addEventListener('click', () => {
      logs.length = 0; playPop(); renderLogTable();
    });

    hub.querySelector('#exportCsvBtn').addEventListener('click', () => {
      if (!logs.length) return;
      const lines = [['次數', ...headers].join(','), ...logs.map((r, i) => [i + 1, ...r.map((v) => `"${v.replace(/"/g, '""')}"`)].join(','))];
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
  }

  function renderTopbar(currentId) {
    if (!isEmbed) {
      const header = document.createElement('header');
      header.className = 'steam-topbar';
      const catalog = window.STEAM_CATALOG || [];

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
            <span>CAVEDU STEAM 實驗室</span>
          </a>
          <span class="brand-pill">100 互動實驗 💯</span>
        </div>
        <div class="topbar-right">
          ${
            currentId
              ? `<select class="nav-select" aria-label="切換實驗">${options}</select>`
              : ''
          }
          <button type="button" class="nav-btn" id="steamSoundBtn" title="音效開關">🔊 音效開</button>
          ${currentId ? '<a class="nav-btn" href="index.html">🏠 全部實驗</a>' : ''}
        </div>
      `;

      document.body.prepend(header);

      const select = header.querySelector('.nav-select');
      if (select) {
        select.addEventListener('change', (e) => {
          window.location.href = e.target.value;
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
    }

    if (currentId) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => renderExploreHub(currentId));
      } else {
        renderExploreHub(currentId);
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
    RELATED_MAP,
    setupHiDPICanvas,
    drawArrow,
    drawRoundedRect,
    playTone,
    playSuccess,
    playPop
  };
})();
