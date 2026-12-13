/**
 * Astro HUD stylesheet — warm Nordic «slate glass + amber» game UI.
 *
 * Mobile-first: iPhone Duo folded (~360–430 px), phones, iPhone Duo unfolded / tablets (~760–980 px)
 * and desktop (1024–1280+ px). Injected once into <head> by `mountAstroHud` (idempotent, id `astro-ui-styles`).
 *
 * Tokens (custom properties on .astro-ui): --aui-glass*, --aui-edge, --aui-spec, --aui-gold / --aui-gold-hi,
 * --aui-ease (cubic-bezier(0.22, 1, 0.36, 1)). Legacy aliases (--aui-bg, --aui-accent, …) are kept.
 */

export const ASTRO_HUD_STYLE_ID = "astro-ui-styles";

export const ASTRO_HUD_CSS = `
.astro-ui {
  /* ---- Designsystem: varm nordisk skiferglass + rav ---- */
  --aui-glass: rgba(16, 20, 28, 0.74);
  --aui-glass-strong: rgba(14, 18, 25, 0.84);
  --aui-glass-solid: rgb(24, 28, 37);
  --aui-glass-solid-strong: rgb(19, 23, 31);
  --aui-blur: blur(18px) saturate(150%);
  --aui-edge: rgba(255, 245, 224, 0.14);
  --aui-edge-strong: rgba(255, 245, 224, 0.24);
  --aui-spec: inset 0 1px 0 rgba(255, 248, 232, 0.12);
  --aui-shadow: 0 10px 30px -12px rgba(4, 6, 10, 0.65), 0 2px 6px rgba(4, 6, 10, 0.28);
  --aui-fg: #f7f1e6;
  --aui-dim: #c9c0b0;
  --aui-mute: #9a9385;
  --aui-gold: #e5b567;
  --aui-gold-hi: #f3ce88;
  --aui-gold-ink: #2a1d08;
  --aui-gold-bg: rgba(229, 181, 103, 0.16);
  --aui-gold-bg-strong: rgba(229, 181, 103, 0.26);
  --aui-glow: 0 0 0 1px rgba(243, 206, 136, 0.55), 0 0 18px -2px rgba(229, 181, 103, 0.55), inset 0 1px 0 rgba(255, 236, 196, 0.28);
  --aui-good: #a6dcae;
  --aui-bad: #f2a083;
  --aui-warn: #f0aa5c;
  --aui-text-shadow: 0 1px 2px rgba(5, 7, 12, 0.55), 0 0 10px rgba(5, 7, 12, 0.25);
  --aui-radius: 16px;
  --aui-radius-sm: 11px;
  --aui-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --aui-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
  --aui-dur: 260ms;
  /* Bakoverkompatible aliaser */
  --aui-bg: var(--aui-glass);
  --aui-bg-strong: var(--aui-glass-strong);
  --aui-line: var(--aui-edge);
  --aui-accent: var(--aui-gold);
  --aui-accent-bg: var(--aui-gold-bg);
  --aui-safe-t: max(8px, env(safe-area-inset-top, 0px));
  --aui-safe-r: max(10px, env(safe-area-inset-right, 0px));
  --aui-safe-b: max(8px, env(safe-area-inset-bottom, 0px));
  --aui-safe-l: max(10px, env(safe-area-inset-left, 0px));
  position: absolute;
  inset: 0;
  z-index: 10;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  padding: var(--aui-safe-t) var(--aui-safe-r) var(--aui-safe-b) var(--aui-safe-l);
  pointer-events: none !important; /* 3D-verdenen får alle trykk i mellomrommene */
  color: var(--aui-fg);
  font: 500 13px/1.3 system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  letter-spacing: 0.005em;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.astro-ui *, .astro-ui *::before, .astro-ui *::after { box-sizing: border-box; }
.astro-ui [hidden] { display: none !important; }

/* ---------- Ikoner ---------- */
.astro-ui-icon { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; width: 1.15em; height: 1.15em; line-height: 0; }
.astro-ui-svg { display: block; width: 100%; height: 100%; overflow: visible; }

/* Kun faktiske kontroller/paneler tar imot pekerhendelser. */
.astro-ui-top, .astro-ui-bottom, .astro-ui-top-right, .astro-ui-top-right-row, .astro-ui-tools { pointer-events: none; }
.astro-ui-ctl, .astro-ui-panel, .astro-ui-scroll {
  pointer-events: auto;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}

/* ---------- Glassflater ---------- */
.astro-ui-panel, .astro-ui-pill {
  background: var(--aui-glass);
  background-image: linear-gradient(180deg, rgba(255, 246, 228, 0.06), rgba(255, 246, 228, 0) 42%);
  border: 1px solid var(--aui-edge);
  border-radius: var(--aui-radius);
  -webkit-backdrop-filter: var(--aui-blur);
  backdrop-filter: var(--aui-blur);
  box-shadow: var(--aui-spec), var(--aui-shadow);
}
@supports not ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
  .astro-ui-panel, .astro-ui-pill, .astro-ui-stats, .astro-ui-chronicle-list { background-color: var(--aui-glass-solid); }
  .astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn { background-color: var(--aui-glass-solid); }
  .astro-ui-globe { background-color: var(--aui-glass-solid-strong); }
  .astro-ui-menu { background-color: var(--aui-glass-solid-strong); }
}

.astro-ui button {
  appearance: none;
  -webkit-appearance: none;
  margin: 0;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
  min-width: 44px;
  min-height: 44px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--aui-dur) var(--aui-ease), color var(--aui-dur) var(--aui-ease),
    border-color var(--aui-dur) var(--aui-ease), box-shadow var(--aui-dur) var(--aui-ease),
    transform 320ms var(--aui-spring), opacity var(--aui-dur) var(--aui-ease);
}
.astro-ui button:active:not(:disabled) { transform: scale(0.95); transition-duration: 90ms; }
.astro-ui button:focus { outline: none; }
.astro-ui button:focus-visible, .astro-ui input:focus-visible {
  outline: 2px solid var(--aui-gold-hi);
  outline-offset: 2px;
  box-shadow: 0 0 0 5px rgba(229, 181, 103, 0.22);
}
.astro-ui button:disabled { opacity: 0.55; cursor: progress; }

/* ---------- Topplinje ---------- */
.astro-ui-top {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  grid-template-areas: "date res tools right";
  align-items: start;
  gap: 8px;
}
.astro-ui-date {
  grid-area: date;
  justify-self: start;
  max-width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 5px 6px 5px 14px;
  border-radius: 999px;
  white-space: nowrap;
  pointer-events: none;
}
.astro-ui-date-text {
  font-variant-numeric: tabular-nums;
  font-weight: 650;
  font-size: 14px;
  letter-spacing: 0.01em;
  text-shadow: var(--aui-text-shadow);
}
.astro-ui-era {
  --era: var(--aui-gold);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 11px 0 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--era);
  background: rgba(229, 181, 103, 0.14);
  border: 1px solid rgba(255, 245, 224, 0.2);
  background: color-mix(in srgb, var(--era) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--era) 42%, transparent);
  transition: color 600ms var(--aui-ease), background-color 600ms var(--aui-ease), border-color 600ms var(--aui-ease);
}
.astro-ui-era .astro-ui-icon { width: 15px; height: 15px; }
.astro-ui-era[data-era="stone"] { --era: #e2c497; }
.astro-ui-era[data-era="medieval"] { --era: #b4d4a2; }
.astro-ui-era[data-era="modern"] { --era: #a9cdf0; }

.astro-ui-res {
  grid-area: res;
  display: flex;
  gap: 6px;
  align-items: center;
  min-height: 44px;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  pointer-events: none;
}
.astro-ui-res::-webkit-scrollbar { display: none; }
.astro-ui-res-pill {
  --tone: var(--aui-gold);
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px 0 9px;
  border-radius: 999px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  font-weight: 650;
  pointer-events: auto;
}
.astro-ui-res-pill:first-child { margin-left: auto; }
.astro-ui-res-pill:last-child { margin-right: auto; }
.astro-ui-res-pill[data-resource="population"] { --tone: #f0d9b0; }
.astro-ui-res-pill[data-resource="food"] { --tone: #ecc26a; }
.astro-ui-res-pill[data-resource="wood"] { --tone: #a9cf94; }
.astro-ui-res-pill[data-resource="stone"] { --tone: #c3c8d2; }
.astro-ui-res-pill[data-resource="faith"] { --tone: #f3ce88; }
.astro-ui-res-icon { width: 17px; height: 17px; color: var(--tone); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--tone) 35%, transparent)); }
.astro-ui-res-label { display: none; color: var(--aui-dim); font-weight: 500; font-size: 12px; }
.astro-ui-res-value { min-width: 2ch; text-align: right; font-size: 13.5px; text-shadow: var(--aui-text-shadow); }

.astro-ui-top-right { grid-area: right; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; position: relative; }
.astro-ui-top-right-row { display: flex; gap: 6px; }
.astro-ui-speed { display: flex; align-items: center; gap: 2px; padding: 0 3px; border-radius: 999px; }
.astro-ui-speed button {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 44px;
  padding: 0 9px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  color: var(--aui-dim);
}
/* Myk «perle» bak valgt hastighet som spretter inn. */
.astro-ui-speed button::before {
  content: "";
  position: absolute;
  inset: 5px 1px;
  z-index: -1;
  border-radius: 999px;
  background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold));
  box-shadow: var(--aui-glow);
  opacity: 0;
  transform: scale(0.7);
  transition: opacity var(--aui-dur) var(--aui-ease), transform 380ms var(--aui-spring);
}
.astro-ui-speed-icon { width: 14px; height: 14px; }
.astro-ui-speed button.is-pause .astro-ui-speed-icon { width: 16px; height: 16px; }
.astro-ui-speed button.is-active { color: var(--aui-gold-ink); }
.astro-ui-speed button.is-active::before { opacity: 1; transform: none; }
.astro-ui-speed[data-current-speed="0"] button.is-active { animation: aui-pause-breathe 2.4s var(--aui-ease) infinite; }
.astro-ui-menu-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; color: var(--aui-fg); }
.astro-ui-menu-btn .astro-ui-icon { width: 20px; height: 20px; transition: transform 360ms var(--aui-spring), opacity 200ms var(--aui-ease); }
.astro-ui-menu-icon-close { position: absolute; opacity: 0; transform: rotate(-90deg) scale(0.6); }
.astro-ui-menu-btn[aria-expanded="true"] { color: var(--aui-gold-ink); background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold)); border-color: transparent; box-shadow: var(--aui-glow); }
.astro-ui-menu-btn[aria-expanded="true"] .astro-ui-menu-icon-open { opacity: 0; transform: rotate(90deg) scale(0.6); }
.astro-ui-menu-btn[aria-expanded="true"] .astro-ui-menu-icon-close { opacity: 1; transform: none; }

.astro-ui-stats {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--aui-dim);
  background: var(--aui-glass);
  border: 1px solid var(--aui-edge);
  -webkit-backdrop-filter: var(--aui-blur);
  backdrop-filter: var(--aui-blur);
  pointer-events: none;
}
.astro-ui-stats .is-warn { color: var(--aui-warn); }

/* ---------- Meny / popover ---------- */
.astro-ui-menu {
  position: absolute;
  top: 52px;
  right: 0;
  width: min(340px, calc(100vw - 20px));
  max-height: calc(100vh - 130px);
  max-height: calc(100dvh - 130px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 245, 224, 0.2) transparent;
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background-color: var(--aui-glass-strong);
  border-radius: 20px;
  transform-origin: top right;
  animation: aui-pop-in 300ms var(--aui-ease) both;
  z-index: 3;
}
.astro-ui-menu-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: -4px -6px -4px 0; }
.astro-ui-menu-title { font-size: 11.5px; font-weight: 700; color: var(--aui-gold-hi); text-transform: uppercase; letter-spacing: 0.12em; }
.astro-ui-menu-close { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; color: var(--aui-dim); }
.astro-ui-menu-close .astro-ui-icon { width: 18px; height: 18px; }
.astro-ui-field { display: flex; flex-direction: column; gap: 6px; }
.astro-ui-field-head { display: flex; justify-content: space-between; align-items: center; color: var(--aui-dim); font-size: 12.5px; font-weight: 600; }
.astro-ui-field-title { display: inline-flex; align-items: center; gap: 7px; }
.astro-ui-field-title .astro-ui-icon { width: 16px; height: 16px; color: var(--aui-gold); }
.astro-ui-time-value {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: 15px;
  color: var(--aui-fg);
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(255, 245, 224, 0.07);
}
.astro-ui-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  min-height: 44px;
  margin: 0;
  background: transparent;
  accent-color: var(--aui-gold);
  touch-action: pan-y;
  pointer-events: auto;
  cursor: pointer;
}
/* Sporet viser døgnet: natt – morgengry – dag – skumring – natt. */
.astro-ui-slider::-webkit-slider-runnable-track {
  height: 8px;
  border-radius: 999px;
  border: 1px solid var(--aui-edge);
  background: linear-gradient(90deg, #1c2440 0%, #3a3f6b 18%, #e59a6b 27%, #f3ce88 36%, #fbe8bd 50%, #f3ce88 64%, #e08b5d 74%, #3a3f6b 84%, #1c2440 100%);
}
.astro-ui-slider::-moz-range-track {
  height: 8px;
  border-radius: 999px;
  border: 1px solid var(--aui-edge);
  background: linear-gradient(90deg, #1c2440 0%, #3a3f6b 18%, #e59a6b 27%, #f3ce88 36%, #fbe8bd 50%, #f3ce88 64%, #e08b5d 74%, #3a3f6b 84%, #1c2440 100%);
}
.astro-ui-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  margin-top: -9px;
  border-radius: 50%;
  background: #fff8ea;
  border: 3px solid var(--aui-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 12px rgba(229, 181, 103, 0.5);
  transition: transform 220ms var(--aui-spring);
}
.astro-ui-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff8ea;
  border: 3px solid var(--aui-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45), 0 0 12px rgba(229, 181, 103, 0.5);
}
.astro-ui-slider:active::-webkit-slider-thumb { transform: scale(1.15); }
.astro-ui-seg { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.astro-ui-seg button, .astro-ui-menu-action, .astro-ui-switch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 12px;
  border-radius: var(--aui-radius-sm);
  border: 1px solid var(--aui-edge);
  background: rgba(255, 245, 224, 0.05);
  box-shadow: var(--aui-spec);
  font-weight: 600;
  text-align: center;
}
.astro-ui-seg button .astro-ui-icon, .astro-ui-menu-action .astro-ui-icon { width: 17px; height: 17px; color: var(--aui-dim); transition: color var(--aui-dur) var(--aui-ease); }
.astro-ui-seg button.is-active {
  color: var(--aui-gold-hi);
  background: var(--aui-gold-bg);
  border-color: rgba(243, 206, 136, 0.6);
  box-shadow: var(--aui-glow);
  font-weight: 700;
}
.astro-ui-seg button.is-active .astro-ui-icon { color: var(--aui-gold-hi); }
.astro-ui-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.astro-ui-menu-action { font-weight: 650; }
.astro-ui-menu-action.is-busy .astro-ui-icon { animation: aui-spin 1.6s linear infinite; }
.astro-ui-switch { justify-content: space-between; gap: 10px; width: 100%; text-align: left; }
.astro-ui-switch-label { display: inline-flex; align-items: center; gap: 9px; min-width: 0; }
.astro-ui-switch-icon { width: 17px; height: 17px; color: var(--aui-dim); }
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-icon { color: var(--aui-gold-hi); }
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-icon-off,
.astro-ui-switch[aria-checked="false"] .astro-ui-switch-icon-on { display: none; }
.astro-ui-switch-track {
  flex: 0 0 auto;
  position: relative;
  width: 42px;
  height: 26px;
  border-radius: 999px;
  background: rgba(255, 245, 224, 0.16);
  border: 1px solid var(--aui-edge);
  transition: background-color var(--aui-dur) var(--aui-ease), box-shadow var(--aui-dur) var(--aui-ease);
}
.astro-ui-switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff8ea;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  transition: transform 340ms var(--aui-spring);
}
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-track { background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold)); box-shadow: 0 0 12px -2px rgba(229, 181, 103, 0.6); }
.astro-ui-switch[aria-checked="true"] .astro-ui-switch-track::after { transform: translateX(16px); }

/* ---------- Bunn: krønike + gudekrefter ---------- */
.astro-ui-bottom { display: flex; flex-direction: column; align-items: stretch; gap: 8px; }
.astro-ui-chronicle {
  width: 100%;
  max-width: 560px;
  align-self: center;
  display: flex;
  flex-direction: column-reverse; /* Skuffen vokser oppover fra linjen */
  overflow: hidden;
  border-radius: 18px;
  transition: box-shadow 400ms var(--aui-ease), border-color 400ms var(--aui-ease), background-color 400ms var(--aui-ease);
}
.astro-ui-chronicle.is-open { background-color: var(--aui-glass-strong); }
.astro-ui-chronicle-bar {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 0 8px 0 14px;
  text-align: left;
  border-radius: 17px;
}
.astro-ui-chronicle.is-fresh { border-color: rgba(243, 206, 136, 0.55); animation: aui-fresh 1.8s var(--aui-ease) 2; }
.astro-ui-chronicle.is-fresh .astro-ui-chronicle-bar { background: var(--aui-gold-bg); }
.astro-ui-chronicle-icon { width: 18px; height: 18px; color: var(--aui-gold); }
.astro-ui-chronicle-title {
  flex: 0 0 auto;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--aui-gold-hi);
}
.astro-ui-chronicle-latest {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--aui-fg);
  padding-left: 10px;
  border-left: 1px solid var(--aui-edge);
}
.astro-ui-chronicle[data-latest-kind="era"] .astro-ui-chronicle-latest { color: var(--aui-gold-hi); }
.astro-ui-chronicle[data-latest-kind="good"] .astro-ui-chronicle-latest { color: var(--aui-good); }
.astro-ui-chronicle[data-latest-kind="bad"] .astro-ui-chronicle-latest { color: var(--aui-bad); }
.astro-ui-chronicle-chevron {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  color: var(--aui-dim);
  background: rgba(255, 245, 224, 0.06);
  transition: transform 420ms var(--aui-spring), background-color var(--aui-dur) var(--aui-ease);
}
.astro-ui-chronicle-chevron .astro-ui-svg { width: 18px; height: 18px; }
.astro-ui-chronicle.is-open .astro-ui-chronicle-chevron { transform: rotate(180deg); background: var(--aui-gold-bg); color: var(--aui-gold-hi); }
.astro-ui-chronicle-list {
  list-style: none;
  margin: 0;
  padding: 6px 14px 4px;
  max-height: min(46vh, 380px);
  max-height: min(46dvh, 380px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 245, 224, 0.2) transparent;
  -webkit-user-select: text;
  user-select: text;
  opacity: 1;
  visibility: visible;
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14px, #000 calc(100% - 10px), transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0, #000 14px, #000 calc(100% - 10px), transparent 100%);
  transition: max-height 420ms var(--aui-ease), opacity 280ms var(--aui-ease), padding 420ms var(--aui-ease), visibility 0s linear 0s;
}
/* Lukket skuff: kollapser mykt i stedet for å forsvinne brått (fortsatt skjult for skjermlesere). */
.astro-ui .astro-ui-chronicle-list[hidden] {
  display: block !important;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
  opacity: 0;
  visibility: hidden;
  overflow: hidden;
  transition: max-height 340ms var(--aui-ease), opacity 200ms var(--aui-ease), padding 340ms var(--aui-ease), visibility 0s linear 340ms;
}
.astro-ui-chronicle-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 9px 0 9px 20px;
  line-height: 1.45;
}
.astro-ui-chronicle-item + .astro-ui-chronicle-item { border-top: 1px solid rgba(255, 245, 224, 0.07); }
.astro-ui-chronicle-item::before {
  content: "";
  position: absolute;
  left: 3px;
  top: 15px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--aui-mute);
  box-shadow: 0 0 0 3px rgba(255, 245, 224, 0.05);
}
.astro-ui-chronicle-item[data-kind="era"]::before { background: var(--aui-gold-hi); box-shadow: 0 0 10px rgba(243, 206, 136, 0.7); width: 9px; height: 9px; left: 2px; top: 14px; transform: rotate(45deg); border-radius: 2px; }
.astro-ui-chronicle-item[data-kind="good"]::before { background: var(--aui-good); }
.astro-ui-chronicle-item[data-kind="bad"]::before { background: var(--aui-bad); }
.astro-ui-chronicle-item time, .astro-ui-chronicle-date {
  align-self: flex-start;
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.04em;
  color: var(--aui-dim);
  font-variant-numeric: tabular-nums;
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(255, 245, 224, 0.07);
}
.astro-ui-chronicle-text { color: var(--aui-fg); font-size: 13px; }
.astro-ui-chronicle-item[data-kind="era"] .astro-ui-chronicle-text { color: var(--aui-gold-hi); font-weight: 700; }
.astro-ui-chronicle-item[data-kind="good"] .astro-ui-chronicle-text { color: var(--aui-good); }
.astro-ui-chronicle-item[data-kind="bad"] .astro-ui-chronicle-text { color: var(--aui-bad); }
.astro-ui-chronicle-empty { padding: 12px 0; color: var(--aui-dim); font-style: italic; text-align: center; }

.astro-ui-powers {
  display: flex;
  gap: 4px;
  padding: 5px;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  border-radius: 22px;
  align-self: stretch;
}
.astro-ui-powers::-webkit-scrollbar { display: none; }
/* Auto-marger: sentrert når det er plass, scrollbar fra venstre når det ikke er det. */
.astro-ui-power:first-child { margin-left: auto; }
.astro-ui-power:last-child { margin-right: auto; }
.astro-ui-power {
  position: relative;
  flex: 1 1 0;
  scroll-snap-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 54px;
  max-width: 96px;
  min-height: 64px;
  padding: 6px 4px 5px;
  border-radius: 17px;
  border: 1px solid transparent;
  color: var(--aui-fg);
}
.astro-ui-power-icon {
  width: 24px;
  height: 24px;
  margin-bottom: 1px;
  color: var(--aui-fg);
  transition: color var(--aui-dur) var(--aui-ease), transform 380ms var(--aui-spring), filter var(--aui-dur) var(--aui-ease);
}
.astro-ui-power-label {
  font-size: 11px;
  font-weight: 650;
  line-height: 1.12;
  text-align: center;
  /* Aldri orddeling: etikettene står alltid på én linje. */
  white-space: nowrap;
  overflow-wrap: normal;
  word-break: normal;
  hyphens: manual;
  max-width: 100%;
}
/* Kort mobil-etikett under 480 px, fullt navn fra 480 px. */
.astro-ui-power-label-short { display: none; }
@media (max-width: 479px) {
  .astro-ui-power-label-full { display: none; }
  .astro-ui-power-label-short { display: inline; }
  /* Sju krefter på ~370 px: ca. 48–52 px per knapp, ≥ 44 px trykkflate, aldri orddeling eller kutting. */
  .astro-ui .astro-ui-powers { gap: 2px; padding: 4px; }
  .astro-ui .astro-ui-power { min-width: 44px; padding: 6px 1px 5px; }
  .astro-ui .astro-ui-power-label { font-size: 10px; letter-spacing: 0; }
  .astro-ui .astro-ui-power-cost { font-size: 9.5px; letter-spacing: 0; }
}
/* 480–599 px: sju fulle navn rekker ikke, så korte etiketter brukes til dokken har plass (fra 600 px). */
@media (min-width: 480px) and (max-width: 599px) {
  .astro-ui-power-label-full { display: none; }
  .astro-ui-power-label-short { display: inline; }
  .astro-ui .astro-ui-power { min-width: 44px; padding: 6px 2px 5px; }
}
.astro-ui-power-cost {
  font-size: 10px;
  font-weight: 600;
  color: var(--aui-mute);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.astro-ui-power.is-free .astro-ui-power-cost { color: var(--aui-good); opacity: 0.85; }
.astro-ui-power.is-active {
  background: linear-gradient(180deg, var(--aui-gold-bg-strong), rgba(229, 181, 103, 0.08));
  border-color: rgba(243, 206, 136, 0.62);
  box-shadow: var(--aui-glow);
}
.astro-ui-power.is-active .astro-ui-power-icon { color: var(--aui-gold-hi); transform: translateY(-1px) scale(1.08); filter: drop-shadow(0 0 7px rgba(243, 206, 136, 0.65)); }
.astro-ui-power.is-active .astro-ui-power-label { color: var(--aui-gold-hi); }
.astro-ui-power.is-active::after {
  content: "";
  position: absolute;
  bottom: 2px;
  left: 50%;
  width: 16px;
  height: 2px;
  margin-left: -8px;
  border-radius: 2px;
  background: var(--aui-gold-hi);
  box-shadow: 0 0 8px var(--aui-gold);
}
/* Meteor: varm glør (rød-rav) i stedet for gull når den er valgt. */
.astro-ui-power[data-power="meteor"] .astro-ui-power-icon { color: #f4b08a; }
.astro-ui-power[data-power="meteor"].is-active {
  background: linear-gradient(180deg, rgba(240, 120, 64, 0.3), rgba(229, 91, 52, 0.09));
  border-color: rgba(255, 160, 110, 0.66);
  box-shadow: 0 0 0 1px rgba(255, 150, 100, 0.5), 0 0 18px -2px rgba(240, 110, 60, 0.6), inset 0 1px 0 rgba(255, 220, 190, 0.26);
}
.astro-ui-power[data-power="meteor"].is-active .astro-ui-power-icon { color: #ffc29c; filter: drop-shadow(0 0 7px rgba(255, 130, 80, 0.7)); }
.astro-ui-power[data-power="meteor"].is-active .astro-ui-power-label { color: #ffc29c; }
.astro-ui-power[data-power="meteor"].is-active::after { background: #ffb084; box-shadow: 0 0 8px rgba(255, 120, 70, 0.9); }
.astro-ui-power.is-unaffordable .astro-ui-power-icon, .astro-ui-power.is-unaffordable .astro-ui-power-label { opacity: 0.55; }

/* ---------- «Hva er nytt» (oppdateringslogg) ---------- */
.astro-ui-menu-action.astro-ui-news-btn { grid-column: 1 / -1; }
.astro-ui-news-badge, .astro-ui-news-version, .astro-ui-news-entry-version {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(243, 206, 136, 0.42);
  background: var(--aui-gold-bg);
  color: var(--aui-gold-hi);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.astro-ui-news {
  position: absolute;
  inset: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--aui-safe-t) var(--aui-safe-r) var(--aui-safe-b) var(--aui-safe-l);
  background: radial-gradient(ellipse at 50% 40%, rgba(8, 10, 15, 0.5), rgba(5, 7, 11, 0.78));
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
  pointer-events: auto;
  touch-action: manipulation;
  animation: aui-fade-in 260ms var(--aui-ease) both;
}
.astro-ui-news-card {
  display: flex;
  flex-direction: column;
  width: min(100%, 460px);
  max-height: 100%;
  min-height: 0;
  overflow: hidden;
  border-radius: 22px;
  border-color: rgba(243, 206, 136, 0.34);
  background-color: var(--aui-glass-strong);
  box-shadow: var(--aui-spec), 0 0 0 1px rgba(243, 206, 136, 0.08), 0 24px 60px -18px rgba(3, 4, 8, 0.8);
  animation: aui-pop-in 340ms var(--aui-spring) both;
}
.astro-ui-news-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; padding: 16px 10px 10px 18px; }
.astro-ui-news-head-text { display: flex; flex-direction: column; align-items: flex-start; gap: 7px; min-width: 0; }
.astro-ui-news-title { margin: 0; font-size: 19px; font-weight: 750; line-height: 1.2; letter-spacing: -0.005em; color: var(--aui-fg); text-shadow: var(--aui-text-shadow); }
.astro-ui-news-close { display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; color: var(--aui-dim); flex: 0 0 auto; }
.astro-ui-news-close .astro-ui-icon { width: 18px; height: 18px; }
.astro-ui-news-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: 2px 18px 12px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 245, 224, 0.28) transparent;
}
.astro-ui-news-entry + .astro-ui-news-entry { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--aui-edge); }
.astro-ui-news-entry-head { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; margin: 0 0 6px; font-size: 14px; font-weight: 700; color: var(--aui-fg); }
.astro-ui-news-entry:not(.is-latest) .astro-ui-news-entry-head { font-size: 13px; color: var(--aui-dim); }
.astro-ui-news-entry:not(.is-latest) .astro-ui-news-entry-version { background: rgba(255, 245, 224, 0.06); border-color: var(--aui-edge); color: var(--aui-dim); }
.astro-ui-news-entry-date { font-size: 11.5px; font-weight: 500; color: var(--aui-mute); }
.astro-ui-news-list { margin: 0; padding: 0 0 0 18px; display: grid; gap: 6px; font-size: 13.5px; line-height: 1.42; color: var(--aui-fg); }
.astro-ui-news-list li::marker { color: var(--aui-gold); }
.astro-ui-news-entry:not(.is-latest) .astro-ui-news-list { font-size: 12.5px; color: var(--aui-dim); }
.astro-ui-news-foot { padding: 10px 18px 16px; border-top: 1px solid var(--aui-edge); }
.astro-ui .astro-ui-news-play {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 48px;
  padding: 0 18px;
  border-radius: 15px;
  border: 1px solid rgba(255, 226, 168, 0.7);
  background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold));
  color: var(--aui-gold-ink);
  font-size: 15px;
  font-weight: 750;
  letter-spacing: 0.01em;
  box-shadow: inset 0 1px 0 rgba(255, 250, 235, 0.6), 0 8px 22px -10px rgba(229, 181, 103, 0.8);
}
@keyframes aui-fade-in { from { opacity: 0; } to { opacity: 1; } }
@media (max-height: 480px) {
  .astro-ui-news-head { padding-top: 10px; padding-bottom: 4px; }
  .astro-ui-news-title { font-size: 16px; }
  .astro-ui-news-foot { padding-top: 8px; padding-bottom: 10px; }
}
@media (hover: hover) and (pointer: fine) {
  .astro-ui .astro-ui-news-play:hover { filter: brightness(1.06); transform: translateY(-1px); }
  .astro-ui-news-close:hover { background-color: rgba(255, 245, 224, 0.08); color: var(--aui-fg); }
}
.astro-ui-power.is-unaffordable .astro-ui-power-cost { color: var(--aui-warn); font-weight: 700; }

/* ---------- Animasjoner ---------- */
@keyframes aui-pop-in { from { opacity: 0; transform: translateY(-6px) scale(0.97); } to { opacity: 1; transform: none; } }
@keyframes aui-fresh { 0%, 100% { box-shadow: var(--aui-spec), var(--aui-shadow); } 45% { box-shadow: var(--aui-spec), var(--aui-shadow), 0 0 0 1px rgba(243, 206, 136, 0.5), 0 0 26px -4px rgba(229, 181, 103, 0.7); } }
@keyframes aui-pause-breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.72; } }
@keyframes aui-drawer-up { from { opacity: 0; transform: translateY(8px) scale(0.98); } to { opacity: 1; transform: none; } }
@keyframes aui-spin { to { transform: rotate(360deg); } }


/* ---------- Årstid-pille + Klode/Overflate-knapp (topplinje) ---------- */
.astro-ui [data-season="spring"] { --season: #7cd493; }
.astro-ui [data-season="summer"] { --season: #f0be67; }
.astro-ui [data-season="autumn"] { --season: #e68a52; }
.astro-ui [data-season="winter"] { --season: #8fd0f8; }
.astro-ui-tools { grid-area: tools; display: flex; align-items: center; justify-content: center; gap: 6px; min-width: 0; pointer-events: none; }
.astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 14px 0 11px;
  border-radius: 999px;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 650;
  letter-spacing: 0.01em;
  text-shadow: var(--aui-text-shadow);
  background-color: var(--aui-glass);
  background-image: linear-gradient(180deg, rgba(255, 246, 228, 0.06), rgba(255, 246, 228, 0) 42%);
  border: 1px solid var(--aui-edge);
  -webkit-backdrop-filter: var(--aui-blur);
  backdrop-filter: var(--aui-blur);
  box-shadow: var(--aui-spec), var(--aui-shadow);
}
.astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-season-opt { --season: #f0be67; }
.astro-ui .astro-ui-season-btn {
  color: var(--season);
  background-color: rgba(16, 20, 28, 0.78);
  background-color: color-mix(in srgb, var(--season) 13%, rgba(16, 20, 28, 0.78));
  border-color: rgba(243, 206, 136, 0.4);
  border-color: color-mix(in srgb, var(--season) 46%, transparent);
  transition: color 500ms var(--aui-ease), background-color 500ms var(--aui-ease), border-color 500ms var(--aui-ease), box-shadow var(--aui-dur) var(--aui-ease), transform 320ms var(--aui-spring);
}
.astro-ui-season-btn .astro-ui-icon, .astro-ui-view-btn .astro-ui-icon { width: 19px; height: 19px; transition: transform 480ms var(--aui-spring), color 500ms var(--aui-ease); }
.astro-ui .astro-ui-view-btn { color: var(--aui-fg); }
.astro-ui-view-btn .astro-ui-icon { color: var(--aui-gold); }
.astro-ui .astro-ui-view-btn[data-view="globe"] {
  color: var(--aui-gold-hi);
  background-color: rgba(60, 46, 22, 0.8);
  background-color: color-mix(in srgb, var(--aui-gold) 16%, rgba(16, 20, 28, 0.78));
  border-color: rgba(243, 206, 136, 0.6);
  box-shadow: var(--aui-glow);
}
.astro-ui-season-btn:active .astro-ui-icon { transform: rotate(40deg) scale(1.1); }
.astro-ui-season-btn, .astro-ui-view-btn, .astro-ui-season-opt, .astro-ui-land-btn { font-variant-numeric: tabular-nums; }

/* ---------- Klode-modus: bunnbar med regionkort + årstidsvelger ---------- */
.astro-ui-globe {
  align-self: center;
  width: min(100%, 560px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 22px;
  background-color: var(--aui-glass-strong);
  animation: aui-drawer-up 420ms var(--aui-ease) both;
}
.astro-ui-site { display: flex; flex-direction: column; min-width: 0; }
.astro-ui-site-info { display: flex; flex-direction: column; gap: 6px; padding: 2px 4px 0; min-width: 0; }
.astro-ui-site-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 7px; }
.astro-ui-site-name { font-size: 19px; font-weight: 700; line-height: 1.2; color: var(--aui-fg); text-shadow: var(--aui-text-shadow); }
.astro-ui-site-sep { color: var(--aui-mute); font-weight: 700; }
.astro-ui-site-region { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--aui-gold-hi); }
.astro-ui-site-desc { margin: 0; font-size: 13px; line-height: 1.45; color: var(--aui-dim); }
.astro-ui-site-empty { margin: 0; padding: 10px 4px; text-align: center; font-style: italic; color: var(--aui-dim); }
.astro-ui .astro-ui-land-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 48px;
  margin-top: 4px;
  padding: 0 16px;
  border-radius: 14px;
  white-space: nowrap;
  font-size: 15px;
  font-weight: 750;
  letter-spacing: 0.01em;
  color: var(--aui-gold-ink);
  background: linear-gradient(180deg, var(--aui-gold-hi), var(--aui-gold));
  border: 1px solid rgba(255, 236, 196, 0.55);
  box-shadow: var(--aui-glow);
}
.astro-ui-land-btn .astro-ui-icon { width: 20px; height: 20px; }
.astro-ui .astro-ui-land-btn:disabled, .astro-ui .astro-ui-land-btn.is-locked {
  color: var(--aui-dim);
  background: rgba(255, 245, 224, 0.06);
  border: 1px dashed var(--aui-edge-strong);
  box-shadow: none;
  opacity: 1;
  cursor: not-allowed;
  font-weight: 650;
}
.astro-ui-season-seg { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.astro-ui .astro-ui-season-opt {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 44px;
  min-height: 54px;
  padding: 6px 4px;
  border-radius: 14px;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 650;
  color: var(--aui-dim);
  background: rgba(255, 245, 224, 0.05);
  border: 1px solid var(--aui-edge);
  box-shadow: var(--aui-spec);
}
.astro-ui-season-opt-icon { width: 22px; height: 22px; color: var(--season); transition: transform 380ms var(--aui-spring), filter var(--aui-dur) var(--aui-ease); }
.astro-ui .astro-ui-season-opt.is-active {
  color: var(--season);
  font-weight: 750;
  background: rgba(255, 245, 224, 0.08);
  background: color-mix(in srgb, var(--season) 16%, transparent);
  border-color: var(--season);
  border-color: color-mix(in srgb, var(--season) 70%, transparent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--season) 35%, transparent), 0 0 18px -3px color-mix(in srgb, var(--season) 60%, transparent), inset 0 1px 0 rgba(255, 248, 232, 0.16);
}
.astro-ui-season-opt.is-active .astro-ui-season-opt-icon { transform: translateY(-1px) scale(1.1); filter: drop-shadow(0 0 7px color-mix(in srgb, var(--season) 60%, transparent)); }
@media (min-width: 760px), (max-height: 480px) and (min-width: 560px) {
  .astro-ui-globe { width: min(100%, 760px); display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 14px; padding: 14px; }
  .astro-ui-season-seg { grid-template-columns: repeat(2, 86px); }
}
@media (max-height: 480px) {
  .astro-ui-site-desc { font-size: 12.5px; line-height: 1.35; }
  .astro-ui .astro-ui-land-btn { min-height: 44px; }
  .astro-ui .astro-ui-season-opt { min-height: 46px; }
}

/* ---------- To rader øverst: telefoner, iPhone Duo utbrettet, nettbrett og smal desktop (< 1280 px) ----------
   Rad 1: dato · årstid/klode · hastighet/meny. Rad 2: ressurser (egen sentrert rad, kolliderer aldri med kontrollene). */
@media (max-width: 1279px) {
  .astro-ui-top {
    grid-template-columns: minmax(0, 1fr) auto auto;
    grid-template-areas: "date tools right" "res res res";
    row-gap: 6px;
  }
  .astro-ui[data-view-mode="globe"] .astro-ui-top { grid-template-areas: "date tools right"; }
  .astro-ui-res { min-height: 34px; gap: 5px; }
  .astro-ui-res-pill { padding: 0 10px 0 8px; gap: 5px; }
  .astro-ui-date { min-width: 0; padding-left: 12px; gap: 6px; }
  .astro-ui-date-text { overflow: hidden; text-overflow: ellipsis; font-size: 13px; }
}
/* Smale telefoner (< 600 px): dato + hastighet/meny øverst, årstid + klode på egen rad, deretter ressurser. */
@media (max-width: 599px) {
  .astro-ui-date-text { font-size: 13px; }
  .astro-ui-top { grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "date right" "tools tools" "res res"; }
  .astro-ui[data-view-mode="globe"] .astro-ui-top { grid-template-areas: "date right" "tools tools"; }
}
@media (max-width: 429px) {
  .astro-ui-speed button:not(.is-pause) .astro-ui-speed-icon { display: none; }
  .astro-ui-speed button { padding: 0 6px; }
  .astro-ui-era { padding: 0 8px 0 7px; font-size: 10.5px; letter-spacing: 0.03em; }
  .astro-ui-res-pill { height: 32px; padding: 0 8px 0 7px; gap: 4px; }
  .astro-ui-res-icon { width: 15px; height: 15px; }
  .astro-ui-res-value { font-size: 12.5px; }
  .astro-ui-chronicle-title { display: none; }
  .astro-ui-chronicle-latest { padding-left: 0; border-left: 0; }
}
@media (max-width: 359px) {
  .astro-ui-era-text { display: none; }
  .astro-ui-era { padding: 0 7px; }
  .astro-ui-speed button { padding: 0 3px; font-size: 11.5px; }
  .astro-ui-power { min-width: 48px; }
  .astro-ui-power-label { font-size: 10px; }
}

/* ---------- Bredere skjermer: iPhone Duo utbrettet, nettbrett, desktop ---------- */
@media (min-width: 600px) {
  .astro-ui { font-size: 13.5px; }
  .astro-ui-powers { align-self: center; max-width: 100%; gap: 6px; padding: 6px; }
  .astro-ui-power { flex: 0 0 auto; min-width: 84px; padding: 7px 8px 6px; }
  .astro-ui-power-label { white-space: nowrap; font-size: 11.5px; }
  .astro-ui-power-cost { font-size: 10.5px; }
}
/* Ressursnavn vises når det er plass: to-rads oppsett (600–1279 px) og romslig desktop (>= 1480 px). */
@media (min-width: 600px) and (max-width: 1279px), (min-width: 1480px) {
  .astro-ui-res-label { display: inline; }
}
/* Én felles topprad først på bred desktop (>= 1280 px); ressurssporet kan alltid krympe og rulle. */
.astro-ui-res { min-width: 0; }
@media (min-width: 1100px) {
  .astro-ui { --aui-safe-r: max(16px, env(safe-area-inset-right, 0px)); --aui-safe-l: max(16px, env(safe-area-inset-left, 0px)); --aui-safe-t: max(14px, env(safe-area-inset-top, 0px)); --aui-safe-b: max(14px, env(safe-area-inset-bottom, 0px)); }
  /* Bunn-raden har fast høyde = dokken/krønikelinjen. Krønikelisten åpnes oppover
     som et absolutt lag over linjen, så gudekraft-dokken aldri flytter seg. */
  .astro-ui-bottom {
    position: relative;
    display: grid;
    grid-template-columns: minmax(260px, 1fr) auto minmax(0, 1fr);
    grid-template-areas: "chron powers .";
    align-items: end;
    gap: 14px;
  }
  .astro-ui-chronicle { position: relative; grid-area: chron; justify-self: start; align-self: end; align-items: stretch; width: min(360px, 100%); max-width: none; overflow: visible; }
  .astro-ui-chronicle-list {
    position: absolute;
    left: -1px;
    right: -1px;
    bottom: calc(100% + 1px);
    z-index: 1;
    border: 1px solid var(--aui-edge);
    border-radius: 18px;
    background-color: var(--aui-glass-strong);
    background-image: linear-gradient(180deg, rgba(255, 246, 228, 0.06), rgba(255, 246, 228, 0) 42%);
    -webkit-backdrop-filter: var(--aui-blur);
    backdrop-filter: var(--aui-blur);
    box-shadow: var(--aui-spec), var(--aui-shadow);
    padding: 8px 14px 6px;
    transform-origin: bottom left;
    transition: max-height 420ms var(--aui-ease), opacity 280ms var(--aui-ease), padding 420ms var(--aui-ease), transform 420ms var(--aui-ease), visibility 0s linear 0s;
  }
  .astro-ui-chronicle.is-open .astro-ui-chronicle-list { animation: aui-drawer-up 420ms var(--aui-ease) both; }
  .astro-ui .astro-ui-chronicle-list[hidden] { transform: translateY(8px) scale(0.98); }
  .astro-ui-powers { align-self: end; }
  .astro-ui-chronicle-list { max-height: min(56vh, 460px); max-height: min(56dvh, 460px); }
  .astro-ui-powers { grid-area: powers; }
  .astro-ui-power-icon { width: 26px; height: 26px; }
}
@media (min-width: 1280px) {
  .astro-ui-power { min-width: 92px; min-height: 70px; }
  .astro-ui-chronicle { width: min(380px, 100%); }
}
/* Liggende telefon: lite høyde. */
@media (max-height: 480px) {
  .astro-ui { gap: 4px; }
  .astro-ui-chronicle-list { max-height: 38vh; max-height: 38dvh; }
  .astro-ui-power { min-height: 48px; flex-direction: row; gap: 6px; padding: 4px 10px; }
  .astro-ui-power-label { white-space: nowrap; }
  .astro-ui-power-icon { width: 20px; height: 20px; margin: 0; }
  .astro-ui-power-cost::before { content: "· "; }
  .astro-ui-power.is-active::after { display: none; }
}

@media (hover: hover) and (pointer: fine) {
  .astro-ui .astro-ui-season-btn:hover, .astro-ui .astro-ui-view-btn:hover { border-color: var(--aui-edge-strong); transform: translateY(-1px); }
  .astro-ui .astro-ui-season-opt:not(.is-active):hover { background: rgba(255, 245, 224, 0.1); color: var(--aui-fg); }
  .astro-ui .astro-ui-land-btn:not(:disabled):hover { filter: brightness(1.06); transform: translateY(-1px); }
  .astro-ui-power:hover, .astro-ui-seg button:hover, .astro-ui-menu-action:hover, .astro-ui-switch:hover,
  .astro-ui-menu-close:hover, .astro-ui-chronicle-bar:hover { background-color: rgba(255, 245, 224, 0.08); }
  .astro-ui-power:hover .astro-ui-power-icon { transform: translateY(-2px); }
  .astro-ui-power.is-active:hover { background-color: transparent; }
  .astro-ui-speed button:not(.is-active):hover { color: var(--aui-fg); }
  .astro-ui-menu-btn:not([aria-expanded="true"]):hover { background-color: rgba(30, 36, 48, 0.86); border-color: var(--aui-edge-strong); }
  .astro-ui-chronicle-bar:hover .astro-ui-chronicle-chevron { background: var(--aui-gold-bg); color: var(--aui-gold-hi); }
}

/* ---------- Tilgjengelighet ---------- */
@media (prefers-contrast: more) {
  .astro-ui {
    --aui-glass: rgba(8, 10, 14, 0.96);
    --aui-glass-strong: rgb(6, 8, 11);
    --aui-edge: rgba(255, 245, 224, 0.55);
    --aui-dim: #ece5d7;
    --aui-mute: #d6cfc0;
    --aui-gold: #ffcf7a;
    --aui-gold-hi: #ffe2a8;
  }
  .astro-ui-panel, .astro-ui-pill { background-image: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .astro-ui-news { background: rgba(0, 0, 0, 0.88); -webkit-backdrop-filter: none; backdrop-filter: none; }
  .astro-ui-power.is-active, .astro-ui-seg button.is-active, .astro-ui .astro-ui-season-opt.is-active { border-width: 2px; }
  .astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn { background-image: none; -webkit-backdrop-filter: none; backdrop-filter: none; border-color: var(--aui-edge); }
  .astro-ui .astro-ui-season-opt { border-color: var(--aui-edge); }
  .astro-ui button:focus-visible, .astro-ui input:focus-visible { outline-width: 3px; }
  .astro-ui-chronicle-list { -webkit-mask-image: none; mask-image: none; }
}
@media (forced-colors: active) {
  .astro-ui-panel, .astro-ui-pill, .astro-ui-stats, .astro-ui-chronicle-list,
  .astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn, .astro-ui .astro-ui-season-opt, .astro-ui .astro-ui-land-btn { border: 1px solid CanvasText; background: Canvas; color: CanvasText; }
  .astro-ui-power.is-active, .astro-ui-speed button.is-active, .astro-ui-seg button.is-active, .astro-ui-menu-btn[aria-expanded="true"],
  .astro-ui .astro-ui-season-opt.is-active, .astro-ui .astro-ui-view-btn[data-view="globe"] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
    border-color: Highlight;
  }
  .astro-ui-svg { stroke: currentColor; }
  .astro-ui-power[data-power="meteor"].is-active { background: Highlight; color: HighlightText; border-color: Highlight; box-shadow: none; }
  .astro-ui-power[data-power="meteor"].is-active .astro-ui-power-icon, .astro-ui-power[data-power="meteor"].is-active .astro-ui-power-label { color: HighlightText; filter: none; }
  .astro-ui-news-card { border: 1px solid CanvasText; background: Canvas; color: CanvasText; }
  .astro-ui .astro-ui-news-play { forced-color-adjust: none; background: Highlight; color: HighlightText; border-color: Highlight; }
}
@media (prefers-reduced-motion: reduce) {
  .astro-ui *, .astro-ui *::before, .astro-ui *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
  .astro-ui button:active:not(:disabled) { transform: none; }
}
`;

/** Injects the HUD stylesheet once (idempotent). Safe no-op without a DOM. */
export function injectAstroHudStyles(doc: Document | undefined = typeof document !== "undefined" ? document : undefined): void {
  if (!doc || !doc.head) return;
  if (doc.getElementById(ASTRO_HUD_STYLE_ID)) return;
  const style = doc.createElement("style");
  style.id = ASTRO_HUD_STYLE_ID;
  style.textContent = ASTRO_HUD_CSS;
  doc.head.appendChild(style);
}
