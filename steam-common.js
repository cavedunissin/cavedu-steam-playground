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

  function renderTopbar(currentId) {
    if (isEmbed) return;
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
        <span class="brand-pill">小學生自然科學</span>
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
    setupHiDPICanvas,
    drawArrow,
    drawRoundedRect,
    playTone,
    playSuccess,
    playPop
  };
})();
