window.LumiereTvStyles = `
.tv-set { position: absolute; inset: 0; }
.tv-screen { position: absolute; inset: 0; overflow: hidden; }
.tv-hardware, .tv-foot { display: none; }
.tv-screen::before, .tv-screen::after {
  content: '';
  position: absolute;
  inset: 0;
  display: none;
  pointer-events: none;
  border-radius: inherit;
}
.tv-screen .gift-overlay,
.tv-screen .gift-header {
  position: absolute;
  top: 24px;
  left: 0;
  right: 0;
  transition: opacity 0.25s ease;
}
.tv-screen .stage-footer,
.tv-screen .gift-footer {
  position: absolute;
  bottom: 22px;
  left: 0;
  right: 0;
  transition: opacity 0.25s ease;
}
body.crt-mode #stageWrap,
body.crt-mode #stage {
  background: radial-gradient(ellipse at 50% 38%, #25262a 0%, #0c0e12 48%, #030507 100%);
}
body.crt-mode .tv-set {
  inset: auto;
  top: 50%;
  left: calc((100vw - var(--panel-w, 0px)) / 2);
  transform: translate(-50%, -50%);
  width: min(900px, calc(100vw - var(--panel-w, 0px) - 56px));
  height: min(660px, calc(100vh - 86px));
  display: flex;
  padding: 24px 20px 68px;
  border: 1px solid #5b554c;
  border-radius: 34px 34px 28px 28px;
  background: linear-gradient(145deg, #4b4740 0%, #2c2b29 38%, #17191b 100%);
  box-shadow: 0 30px 65px rgba(0,0,0,0.72), inset 2px 2px 2px rgba(255,255,255,0.12), inset -3px -4px 8px rgba(0,0,0,0.55);
}
body.crt-mode.panel-hidden .tv-set,
body.crt-mode.preview-mode .tv-set {
  left: 50%;
  width: min(1020px, calc(100vw - 64px));
  height: min(720px, calc(100vh - 64px));
}
body.crt-mode .tv-screen {
  position: relative;
  inset: auto;
  flex: 1;
  min-width: 0;
  min-height: 0;
  border: 10px solid #090b0d;
  border-radius: 9% / 10%;
  background: #020406;
  box-shadow: inset 0 0 24px #000, 0 0 0 2px #4b4741, 0 0 0 5px #111315, 0 4px 10px rgba(0,0,0,0.65);
  transform: perspective(900px) rotateX(0.25deg);
}
body.crt-mode .tv-screen::before {
  display: block;
  z-index: 20;
  background:
    linear-gradient(115deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.025) 18%, transparent 34%, transparent 76%, rgba(255,255,255,0.025) 100%),
    radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.28) 70%, rgba(0,0,0,0.8) 112%);
  box-shadow: inset 0 0 110px rgba(0,0,0,0.55);
}
body.crt-mode .tv-screen::after {
  display: block;
  z-index: 21;
  opacity: 0.82;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E");
  background-size: 180px 180px;
}
body.crt-mode #treeCanvas { filter: contrast(1.18) saturate(0.62) brightness(0.88) sepia(0.14); }
body.scanlines-mode .tv-screen::after {
  display: block;
  z-index: 22;
  opacity: 0.9;
  background-image: repeating-linear-gradient(0deg, rgba(0,0,0,0.32) 0, rgba(0,0,0,0.32) 1px, rgba(255,255,255,0.045) 1px, rgba(255,255,255,0.045) 2px, transparent 2px, transparent 4px);
}
body.crt-mode.scanlines-mode .tv-screen::after {
  background-image:
    repeating-linear-gradient(0deg, rgba(0,0,0,0.32) 0, rgba(0,0,0,0.32) 1px, rgba(255,255,255,0.045) 1px, rgba(255,255,255,0.045) 2px, transparent 2px, transparent 4px),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E");
  background-size: auto, 180px 180px;
}
.tv-controls { display: none; }
body.crt-mode .tv-controls {
  position: absolute;
  left: 30px;
  right: 30px;
  bottom: 14px;
  z-index: 30;
  display: flex;
  justify-content: center;
  pointer-events: auto;
}
.tv-controls .stage-pill {
  gap: 8px;
  max-width: 100%;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  backdrop-filter: none;
}
.tv-controls .pill-btn {
  padding: 7px 11px;
  border: 1px solid #08090a;
  border-radius: 6px;
  background: linear-gradient(#343634, #202220);
  color: #b7b4aa;
  font-size: 11px;
  text-shadow: 0 1px 1px #000;
  box-shadow: 0 4px 0 #08090a, inset 0 1px 0 rgba(255,255,255,0.1);
  transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
}
.tv-controls .pill-btn:hover {
  transform: translateY(0);
  background: #3b3e3a;
}
.tv-controls .pill-btn.active {
  transform: translateY(3px);
  background: #242622;
  color: #e5cf84;
  box-shadow: 0 1px 0 #08090a, inset 0 1px 3px rgba(0,0,0,0.65);
}
body.crt-mode .tv-hardware {
  display: flex;
  flex: 0 0 52px;
  flex-direction: column;
  align-items: center;
  margin-left: 16px;
  padding: 10px 0 4px;
  color: #a49b88;
}
.tv-brand { font-family: Georgia, serif; font-size: 8px; letter-spacing: 1.5px; }
.tv-knob {
  position: relative;
  width: 34px;
  height: 34px;
  margin-top: 30px;
  border: 1px solid #090a0b;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #57544d 0%, #262827 45%, #101112 100%);
  box-shadow: 1px 2px 4px rgba(0,0,0,0.65), inset 1px 1px 1px rgba(255,255,255,0.15);
}
.tv-knob::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 15px;
  width: 2px;
  height: 9px;
  border-radius: 2px;
  background: #b0a891;
}
.tv-knob-small { width: 25px; height: 25px; margin-top: 16px; }
.tv-knob-small::after { left: 11px; height: 7px; }
.tv-speaker {
  width: 32px;
  flex: 1;
  min-height: 80px;
  max-height: 190px;
  margin-top: 24px;
  border-radius: 8px;
  background: repeating-linear-gradient(0deg, #090a0b 0%, #090a0b 3px, transparent 3px, transparent 7px);
  opacity: 0.8;
}
.tv-led {
  width: 6px;
  height: 6px;
  margin-top: auto;
  border-radius: 50%;
  background: #ffc061;
  box-shadow: 0 0 8px #ffad42;
}
body.crt-mode .tv-foot {
  position: absolute;
  bottom: -18px;
  z-index: -1;
  display: block;
  width: 84px;
  height: 22px;
  border-radius: 0 0 12px 12px;
  background: linear-gradient(#242526, #0b0c0e);
  box-shadow: 0 10px 16px rgba(0,0,0,0.65);
}
.tv-foot-left { left: 12%; transform: skewX(-12deg); }
.tv-foot-right { right: 12%; transform: skewX(12deg); }
@media (max-width: 820px) {
  body.crt-mode .tv-set {
    top: 16px;
    left: 50%;
    width: calc(100vw - 20px);
    height: 38vh;
    min-height: 290px;
    padding: 12px 10px 62px;
    border-radius: 22px;
    transform: translateX(-50%);
  }
  body.crt-mode.panel-hidden .tv-set,
  body.crt-mode.preview-mode .tv-set {
    top: 50%;
    width: calc(100vw - 20px);
    height: min(74vh, 620px);
    transform: translate(-50%, -50%);
  }
  body.crt-mode .tv-screen { border-width: 7px; border-radius: 8% / 8%; }
  body.crt-mode .tv-hardware { flex-basis: 32px; margin-left: 8px; padding-top: 7px; }
  .tv-brand { font-size: 6px; letter-spacing: 0.7px; }
  .tv-knob { width: 22px; height: 22px; margin-top: 16px; }
  .tv-knob::after { left: 9px; height: 6px; }
  .tv-knob-small { width: 18px; height: 18px; margin-top: 10px; }
  .tv-knob-small::after { left: 7px; height: 5px; }
  .tv-speaker { width: 20px; min-height: 45px; margin-top: 14px; }
  .tv-led { width: 4px; height: 4px; }
  body.crt-mode .tv-foot { width: 58px; height: 15px; bottom: -13px; }
  body.crt-mode .tv-controls { left: 18px; right: 18px; bottom: 10px; }
  .tv-controls .stage-pill { gap: 5px; }
  .tv-controls .pill-btn { padding: 5px 7px; font-size: 9px; }
  .tv-controls .pill-btn .ui-icon { width: 12px; height: 12px; }
  .tv-screen .stage-footer, .tv-screen .gift-footer { bottom: 12px; }
  .tv-screen .gift-overlay, .tv-screen .gift-header { top: 16px; }
}
`;
if (document.head) {
  const style = document.createElement('style');
  style.dataset.lumiereTv = 'true';
  style.textContent = window.LumiereTvStyles;
  document.head.appendChild(style);
}
