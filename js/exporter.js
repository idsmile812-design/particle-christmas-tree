/**
 * LumièreTree - Standalone Single-File HTML Gift Exporter
 * Generates a 100% offline-ready, zero-dependency HTML file containing:
 * - Optional Gift Unwrap Intro Overlay (triggers gather animation + auto-plays music)
 * - Full 3D Particle Christmas Tree Engine (with 3D Text Morph, Toppers & Beat Pulse)
 * - Built-in Web Audio Christmas Music Box
 * - Embedded user customization & optional compressed photos
 */
window.LumiereExporter = (function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeJson(obj) {
    return JSON.stringify(obj).replace(/<\//g, '<\\/');
  }

  function fontStack(style) {
    if (style === 'romantic') {
      return "'Snell Roundhand', 'Apple Chancery', 'Brush Script MT', 'Segoe Script', 'KaiTi', 'STKaiti', cursive";
    }
    if (style === 'modern') {
      return "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', sans-serif";
    }
    return "'Lumiere Cormorant', 'Didot', 'Bodoni MT', 'Playfair Display', 'Songti SC', 'STSong', Georgia, serif";
  }

  function generateHTML(config) {
    const gift = config.gift || {};
    const colors = config.colors || {};
    const titleText = escapeHtml(gift.title || 'Merry Christmas');
    const subtitleText = escapeHtml(gift.subtitle || '');
    const recipientText = escapeHtml(gift.recipient || '');
    const senderText = escapeHtml(gift.sender || '');
    const showText = gift.showText !== false;
    const unwrapIntro = gift.unwrapIntro !== false;
    const hasMusic = gift.music && gift.music !== 'none';
    const crtEnabled = !!(config.display && config.display.crt);
    const scanlinesEnabled = !!(config.display && config.display.scanlines);

    const engineSource = window.createParticleTreeEngine.toString();
    const audioSource = window.createMusicBox.toString();
    const iconSource = window.createLumiereIcons.toString();
    const fontData = window.LumiereFont.data;
    const fontLicense = window.LumiereFont.license;
    const tvStyles = window.LumiereTvStyles;
    const giftControls = `<div class="gift-controls stage-pill">
      <button class="ctrl-btn pill-btn" id="btnScatter" data-icon="sparkles" title="散开为星河或汇聚为圣诞树">散开星河</button>
      <button class="ctrl-btn pill-btn" id="btnTextMorph" data-icon="typography" title="粒子变形成发光文字">粒子文字</button>
      <button class="ctrl-btn pill-btn" id="btnReplay" data-icon="refresh" title="重播汇聚动画">重播</button>
      <button class="ctrl-btn pill-btn" id="btnFitView" data-icon="eye" title="恢复完整树体视图">全貌</button>
      ${hasMusic ? `<button class="ctrl-btn pill-btn" id="btnMusic" data-icon="player-play" title="播放或暂停八音盒音乐">播放音乐</button>` : ''}
    </div>`;
    const configJson = safeJson(config);
    const titleFont = fontStack(gift.fontStyle);

    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${titleText}${recipientText ? ' · To ' + recipientText : ''}</title>
  <style>
    @font-face {
      font-family: 'Lumiere Cormorant';
      font-style: normal;
      font-weight: 600;
      font-display: swap;
      src: url('${fontData}') format('woff2');
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: ${colors.bgTop || '#040814'};
      color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    #stage {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      cursor: grab;
    }
    canvas:active { cursor: grabbing; }
    /* Gift Unwrap Intro Overlay */
    .unwrap-overlay {
      position: fixed;
      inset: 0;
      z-index: 40;
      display: grid;
      place-items: center;
      background: radial-gradient(circle at center, rgba(10, 18, 36, 0.55) 0%, rgba(4, 8, 20, 0.88) 100%);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .unwrap-overlay.opened {
      opacity: 0;
      transform: scale(1.08);
      pointer-events: none;
    }
    .unwrap-card {
      text-align: center;
      padding: 36px 32px 32px;
      border-radius: 26px;
      max-width: min(90vw, 380px);
      background: rgba(14, 22, 42, 0.68);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.55), 0 0 40px ${colors.secondary || '#ffd452'}22;
      animation: floatCard 3.2s ease-in-out infinite;
    }
    .unwrap-icon {
      width: 74px;
      height: 74px;
      margin: 0 auto 18px;
      border-radius: 22px;
      background: linear-gradient(135deg, ${colors.primary || '#22e58b'}, ${colors.secondary || '#ffd452'});
      display: grid;
      place-items: center;
      font-size: 36px;
      box-shadow: 0 12px 34px ${colors.secondary || '#ffd452'}44;
    }
    .unwrap-to {
      font-size: 12px;
      letter-spacing: 3px;
      color: rgba(255, 255, 255, 0.68);
      margin-bottom: 8px;
    }
    .unwrap-heading {
      font-family: ${titleFont};
      font-size: 26px;
      font-weight: 600;
      margin-bottom: 10px;
      background: linear-gradient(120deg, #ffffff 10%, ${colors.secondary || '#ffd452'} 65%, ${colors.primary || '#22e58b'} 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .unwrap-desc {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.72);
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .unwrap-btn {
      appearance: none;
      border: none;
      padding: 13px 28px;
      border-radius: 999px;
      background: linear-gradient(120deg, ${colors.primary || '#22e58b'}, ${colors.secondary || '#ffd452'});
      color: #07101c;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 10px 28px ${colors.secondary || '#ffd452'}44;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .unwrap-btn:hover {
      transform: translateY(-2px) scale(1.03);
      box-shadow: 0 14px 34px ${colors.secondary || '#ffd452'}66;
    }
    @keyframes floatCard {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-7px); }
    }

    .gift-header {
      position: fixed;
      top: max(22px, env(safe-area-inset-top));
      left: 0;
      right: 0;
      text-align: center;
      pointer-events: none;
      padding: 0 20px;
      z-index: 10;
      transition: opacity 0.8s ease;
      animation: fadeDown 1.4s ease both;
    }
    body.awaiting-unwrap .gift-header,
    body.awaiting-unwrap .gift-footer {
      opacity: 0;
      pointer-events: none;
    }
    .gift-to {
      font-size: 13px;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.72);
      margin-bottom: 6px;
    }
    .gift-title {
      font-family: ${titleFont};
      font-size: clamp(28px, 6vw, 54px);
      font-weight: 600;
      letter-spacing: 2px;
      background: linear-gradient(120deg, #ffffff 10%, ${colors.secondary || '#ffd452'} 55%, ${colors.primary || '#22e58b'} 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 0 18px ${colors.secondary || '#ffd452'}66);
      line-height: 1.2;
    }
    .gift-subtitle {
      margin-top: 8px;
      font-size: clamp(13px, 2.4vw, 16px);
      color: rgba(255, 255, 255, 0.82);
      letter-spacing: 1.2px;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.75);
    }

    .gift-footer {
      position: fixed;
      bottom: max(20px, env(safe-area-inset-bottom));
      left: 0;
      right: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      z-index: 10;
      pointer-events: none;
      padding: 0 16px;
      transition: opacity 0.8s ease;
    }
    .gift-from {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.68);
      letter-spacing: 1.5px;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
    }
    .gift-controls {
      pointer-events: auto;
      display: inline-flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(12, 18, 34, 0.52);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
    }
    .ctrl-btn {
      appearance: none;
      border: none;
      background: rgba(255, 255, 255, 0.08);
      color: rgba(255, 255, 255, 0.92);
      font-size: 12px;
      padding: 7px 12px;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
    }
    .ctrl-btn:hover {
      background: rgba(255, 255, 255, 0.18);
      transform: translateY(-1px);
    }
    .ctrl-btn.active {
      background: ${colors.secondary || '#ffd452'}33;
      color: #ffffff;
      box-shadow: 0 0 14px ${colors.secondary || '#ffd452'}44;
    }
    .ui-icon {
      width: 14px;
      height: 14px;
      flex: 0 0 auto;
      transition: transform 0.2s ease;
    }
    .unwrap-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
    }
    .unwrap-btn .ui-icon { width: 17px; height: 17px; }
    .unwrap-icon .ui-icon {
      width: 38px;
      height: 38px;
      color: #092019;
      stroke-width: 1.55;
    }
    .ctrl-btn:focus-visible,
    .unwrap-btn:focus-visible {
      outline: 2px solid ${colors.secondary || '#ffd452'};
      outline-offset: 2px;
    }
    @media (hover: hover) {
      #btnReplay:hover .ui-icon { transform: rotate(-35deg); }
      #btnMusic:hover .ui-icon,
      .unwrap-btn:hover .ui-icon { transform: scale(1.14); }
    }
    @media (prefers-reduced-motion: reduce) {
      .ui-icon { transition: none; }
      .unwrap-card { animation: none; }
    }
    .hint {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.42);
      letter-spacing: 0.8px;
    }
    @keyframes fadeDown {
      from { opacity: 0; transform: translateY(-14px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .photo-lightbox {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 64px 24px 32px;
      background: rgba(2, 5, 11, 0.88);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
    }
    .photo-lightbox[hidden] { display: none; }
    .photo-lightbox img {
      display: block;
      max-width: min(86vw, 780px);
      max-height: 74vh;
      object-fit: contain;
      border: 10px solid #fffaf0;
      border-bottom-width: 28px;
      border-radius: 3px;
      box-shadow: 0 28px 90px rgba(0, 0, 0, 0.65);
    }
    .photo-lightbox p { color: rgba(255,255,255,0.55); font-size: 11px; letter-spacing: 2px; }
    .photo-lightbox-close {
      position: absolute;
      top: 22px;
      right: 24px;
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border: 1px solid rgba(255,255,255,0.16);
      border-radius: 50%;
      background: rgba(255,255,255,0.07);
      color: #fff;
      cursor: pointer;
    }
    .photo-lightbox-close .ui-icon { width: 18px; height: 18px; }
    ${tvStyles}
  </style>
</head>
<body class="${unwrapIntro ? 'awaiting-unwrap ' : ''}${crtEnabled ? 'crt-mode ' : ''}${scanlinesEnabled ? 'scanlines-mode' : ''}">
  <div id="stage">
    <div class="tv-set">
      <div class="tv-screen">
        <canvas id="treeCanvas"></canvas>

  ${unwrapIntro ? `<div class="unwrap-overlay" id="unwrapOverlay">
    <div class="unwrap-card">
      <div class="unwrap-icon" data-icon="gift"></div>
      ${recipientText ? `<div class="unwrap-to">TO · ${recipientText}</div>` : ''}
      <div class="unwrap-heading">你收到一份圣诞惊喜</div>
      <div class="unwrap-desc">${senderText ? ('来自 ' + senderText + ' 的专属星河圣诞树') : '一棵为你定制的 3D 发光星河圣诞树'}</div>
      <button class="unwrap-btn" id="btnUnwrap" data-icon="sparkles">点击开启礼物</button>
    </div>
  </div>` : ''}

  ${showText ? `<header class="gift-header">
    ${recipientText ? `<div class="gift-to">TO · ${recipientText}</div>` : ''}
    <h1 class="gift-title">${titleText}</h1>
    ${subtitleText ? `<p class="gift-subtitle">${subtitleText}</p>` : ''}
  </header>` : ''}

  <footer class="gift-footer">
    ${showText && senderText ? `<div class="gift-from">From ${senderText}</div>` : ''}
    ${crtEnabled ? '' : giftControls}
    <div class="hint">拖拽旋转 · 滚轮缩放 · 点击烟花 / 照片放大 · 双击散开星河</div>
  </footer>
      </div>
      <div class="tv-hardware" aria-hidden="true">
        <div class="tv-brand">LUMIÈRE</div>
        <div class="tv-knob"></div>
        <div class="tv-knob tv-knob-small"></div>
        <div class="tv-speaker"></div>
        <div class="tv-led"></div>
      </div>
      <div class="tv-controls" aria-label="电视功能控制">${crtEnabled ? giftControls : ''}</div>
      <span class="tv-foot tv-foot-left" aria-hidden="true"></span>
      <span class="tv-foot tv-foot-right" aria-hidden="true"></span>
    </div>
  </div>
  <div class="photo-lightbox" id="photoLightbox" role="dialog" aria-modal="true" aria-label="查看圣诞记忆照片" hidden>
    <button class="photo-lightbox-close" id="photoLightboxClose" data-icon="x" aria-label="关闭照片"></button>
    <img id="photoLightboxImage" alt="圣诞记忆照片" />
    <p>这一瞬，值得被星光记住</p>
  </div>

  <script>
    const CONFIG = ${configJson};
    const createMusicBox = ${audioSource};
    const createParticleTreeEngine = ${engineSource};
    const createLumiereIcons = ${iconSource};

    (function () {
      const Icons = createLumiereIcons();
      Icons.render();
      const canvas = document.getElementById('treeCanvas');
      const engine = createParticleTreeEngine(canvas, CONFIG, {
        onPhoto: function (src) {
          document.getElementById('photoLightboxImage').src = src;
          document.getElementById('photoLightbox').hidden = false;
          document.getElementById('photoLightboxClose').focus();
        }
      });
      engine.start();

      const photoLightbox = document.getElementById('photoLightbox');
      const photoLightboxClose = document.getElementById('photoLightboxClose');
      function closePhotoLightbox() {
        photoLightbox.hidden = true;
        document.getElementById('photoLightboxImage').removeAttribute('src');
      }
      photoLightboxClose.addEventListener('click', closePhotoLightbox);
      photoLightbox.addEventListener('click', function (e) {
        if (e.target === photoLightbox) closePhotoLightbox();
      });

      const btnScatter = document.getElementById('btnScatter');
      const btnTextMorph = document.getElementById('btnTextMorph');
      const btnReplay = document.getElementById('btnReplay');
      const btnFitView = document.getElementById('btnFitView');
      const btnMusic = document.getElementById('btnMusic');
      const unwrapOverlay = document.getElementById('unwrapOverlay');
      const btnUnwrap = document.getElementById('btnUnwrap');

      const hasMusic = CONFIG.gift && CONFIG.gift.music && CONFIG.gift.music !== 'none';
      const music = hasMusic ? createMusicBox() : null;
      if (music && CONFIG.gift.audioReactive !== false) {
        music.onBeat(function (intensity) {
          engine.pulseBeat(intensity);
        });
      }

      function syncMusicUI(playing) {
        if (!btnMusic) return;
        Icons.set(btnMusic, playing ? 'volume' : 'player-play', playing ? '音乐播放中' : '播放音乐');
        btnMusic.classList.toggle('active', playing);
      }

      function syncMorphUI() {
        const mode = engine.getMorphMode();
        Icons.set(btnScatter, mode === 'scatter' ? 'christmas-tree' : 'sparkles', mode === 'scatter' ? '汇聚圣诞树' : '散开星河');
        btnScatter.classList.toggle('active', mode === 'scatter');
        Icons.set(btnTextMorph, mode === 'text' ? 'christmas-tree' : 'typography', mode === 'text' ? '变回圣诞树' : '粒子文字');
        btnTextMorph.classList.toggle('active', mode === 'text');
      }

      if (unwrapOverlay && btnUnwrap) {
        engine.setMorphMode('scatter');
        syncMorphUI();
        btnUnwrap.addEventListener('click', function () {
          unwrapOverlay.classList.add('opened');
          document.body.classList.remove('awaiting-unwrap');
          engine.replayGather();
          syncMorphUI();
          engine.spawnFirework(window.innerWidth * 0.5, window.innerHeight * 0.44);
          setTimeout(function () {
            engine.spawnFirework(window.innerWidth * 0.36, window.innerHeight * 0.36);
            engine.spawnFirework(window.innerWidth * 0.64, window.innerHeight * 0.36);
          }, 260);
          if (music) {
            const playing = music.start(CONFIG.gift.music);
            syncMusicUI(playing);
          }
          setTimeout(function () { unwrapOverlay.remove(); }, 800);
        });
      }

      btnScatter.addEventListener('click', function () {
        engine.toggleScatter();
        syncMorphUI();
      });

      btnTextMorph.addEventListener('click', function () {
        engine.toggleTextMorph();
        syncMorphUI();
      });

      btnReplay.addEventListener('click', function () {
        engine.replayGather();
        syncMorphUI();
      });

      btnFitView.addEventListener('click', function () {
        engine.fitView();
      });

      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closePhotoLightbox();
          return;
        }
        if (!photoLightbox.hidden) return;
        if (e.code === 'Space') {
          e.preventDefault();
          engine.toggleScatter();
          syncMorphUI();
        }
      });

      if (btnMusic && music) {
        btnMusic.addEventListener('click', function () {
          const playing = music.toggle(CONFIG.gift.music);
          syncMusicUI(playing);
        });
      }
    })();
  </script>
  <script type="text/plain" id="font-license">${fontLicense}</script>
</body>
</html>`;
  }

  function downloadHTML(config) {
    const html = generateHTML(config);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const rawName = (config.gift && config.gift.recipient) ? config.gift.recipient.trim() : 'christmas-tree';
    const safeName = rawName.replace(/[\\/:*?"<>|]+/g, '').slice(0, 24) || 'christmas-tree';
    const a = document.createElement('a');
    a.href = url;
    a.download = 'christmas-gift-' + safeName + '.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return html;
  }

  return { generateHTML, downloadHTML };
})();
