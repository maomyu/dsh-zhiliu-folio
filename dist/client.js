window.__ModuleLoader__.load({id:'dsh-zhiliu-folio',factory(require){const module={exports:{}};let exports=module.exports;
var Vo=Object.create;var Z=Object.defineProperty;var Xo=Object.getOwnPropertyDescriptor;var Ko=Object.getOwnPropertyNames;var Yo=Object.getPrototypeOf,Uo=Object.prototype.hasOwnProperty;var Go=(e,l)=>{for(var r in l)Z(e,r,{get:l[r],enumerable:!0})},vo=(e,l,r,i)=>{if(l&&typeof l=="object"||typeof l=="function")for(let a of Ko(l))!Uo.call(e,a)&&a!==r&&Z(e,a,{get:()=>l[a],enumerable:!(i=Xo(l,a))||i.enumerable});return e};var Jo=(e,l,r)=>(r=e!=null?Vo(Yo(e)):{},vo(l||!e||!e.__esModule?Z(r,"default",{value:e,enumerable:!0}):r,e)),Qo=e=>vo(Z({},"__esModule",{value:!0}),e);var xe={};Go(xe,{PANEL:()=>co,Panel:()=>Ro,apply:()=>he,default:()=>be,ensureFolioSession:()=>Do,folioSessionId:()=>io,inject:()=>le});module.exports=Qo(xe);var m=require("react");var ko="dsh-zhiliu-folio",B="folio",go={mode:"strict",typeSymbol:"FolioJson",create:()=>({parse(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("Expected an object");return e}})},wo=[{id:B+"/request",service:B,namespace:B,method:"request",invocation:{kind:"direct"},parameters:[{name:"input",wire:"input",source:"json",codec:go}],cancellation:{parameter:"signal"},result:go}];var yo=`/* 知流 Folio · 编辑部纸张与朱砂。深浅色都跟着 DSH 的 color-scheme。 */

.folio-root,
.folio-scrim,
.folio-drawer,
.folio-side,
.folio-splitter,
.folio-entry,
.folio-chat {
  --folio-paper: #fbf9f5;
  --folio-paper: light-dark(#fbf9f5, #16120e);
  --folio-surface: #ffffff;
  --folio-surface: light-dark(#ffffff, #1e1915);
  --folio-wash: #f4efe7;
  --folio-wash: light-dark(#f4efe7, #262019);
  --folio-ink: #1c1917;
  --folio-ink: light-dark(#1c1917, #f3ede3);
  --folio-ink-2: #57524c;
  --folio-ink-2: light-dark(#57524c, #c9c0b4);
  --folio-ink-3: #847e75;
  --folio-ink-3: light-dark(#847e75, #978d80);
  --folio-hair: #e9e2d7;
  --folio-hair: light-dark(#e9e2d7, #332b23);
  --folio-hair-2: #dfd6c7;
  --folio-hair-2: light-dark(#dfd6c7, #40362c);
  --folio-verm: #b8432e;
  --folio-verm: light-dark(#b8432e, #e0705a);
  --folio-verm-dark: #963423;
  --folio-verm-dark: light-dark(#963423, #c45b46);
  --folio-pine: #1e6b52;
  --folio-pine: light-dark(#1e6b52, #74c4a5);
  --folio-ochre: #a16207;
  --folio-ochre: light-dark(#a16207, #d7a34a);
  --folio-shadow: 0 1px 2px rgba(45, 36, 28, 0.05), 0 18px 40px -28px rgba(52, 41, 30, 0.28);
  --folio-shadow-soft: 0 1px 2px rgba(45, 36, 28, 0.035), 0 10px 24px -18px rgba(52, 41, 30, 0.22);
  --folio-sans: "Plus Jakarta Sans", "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", system-ui, sans-serif;
  --folio-serif: "Fraunces", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "Noto Serif CJK SC", Georgia, serif;
  --folio-mono: "JetBrains Mono", "SF Mono", ui-monospace, SFMono-Regular, monospace;
  --folio-ease: cubic-bezier(0.16, 1, 0.3, 1);
}

.folio-root {
  flex: 1;
  min-width: 0;
  min-height: 0;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  color: var(--folio-ink);
  background:
    radial-gradient(ellipse 70% 38% at 50% 0%, color-mix(in srgb, var(--folio-wash) 70%, transparent), transparent 72%),
    var(--folio-paper);
  font: 13.5px/1.65 var(--folio-sans);
  color-scheme: inherit;
  container: folio / inline-size;
  font-feature-settings: "kern" 1, "liga" 1;
  -webkit-font-smoothing: antialiased;
}
.folio-root *,
.folio-root *::before,
.folio-root *::after { box-sizing: border-box; }
.folio-root h1,
.folio-root h2,
.folio-root h3,
.folio-root h4,
.folio-root p { margin: 0; }
.folio-root button { font: inherit; color: inherit; cursor: pointer; background: none; border: 0; }
.folio-root button:disabled { cursor: progress; opacity: 0.55; }
.folio-root button:focus-visible,
.folio-root a:focus-visible,
.folio-root input:focus-visible,
.folio-root textarea:focus-visible,
.folio-root select:focus-visible { outline: 2px solid var(--folio-verm); outline-offset: 2px; }
.folio-root a { color: inherit; }
.folio-root kbd { font: 10px/1 var(--folio-mono); padding: 3px 5px; border-radius: 5px; border: 1px solid color-mix(in srgb, currentColor 22%, transparent); opacity: 0.7; }

.folio-mono { font-family: var(--folio-mono); font-variant-numeric: tabular-nums; font-size: 11.5px; letter-spacing: 0.01em; }
.folio-muted { color: var(--folio-ink-3); }
.folio-label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--folio-ink-3); }
.folio-spacer { flex: 1; }

/* ------------------------------------------------------------------ top */

.folio-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px clamp(18px, 3.4cqw, 44px) 10px;
  flex-wrap: wrap;
}
.folio-brand { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.folio-brand-mark {
  width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center;
  align-self: center;
  background: color-mix(in srgb, var(--folio-verm) 10%, var(--folio-surface));
  color: var(--folio-verm);
  border: 1px solid color-mix(in srgb, var(--folio-verm) 22%, var(--folio-hair));
}
.folio-brand-name { font-family: var(--folio-serif); font-size: 20px; letter-spacing: -0.01em; }
.folio-brand-name em { font-style: italic; color: var(--folio-verm); font-weight: 500; }
.folio-brand-sub { font-size: 11px; color: var(--folio-ink-3); letter-spacing: 0.02em; white-space: nowrap; }
.folio-top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.folio-btn {
  display: inline-flex; align-items: center; gap: 7px;
  min-height: 32px; padding: 0 13px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 12px; font-weight: 500;
  transition: background 180ms var(--folio-ease), color 180ms var(--folio-ease), border-color 180ms var(--folio-ease), transform 180ms var(--folio-ease);
  white-space: nowrap;
}
.folio-btn svg { flex: none; }
.folio-btn:hover { transform: translateY(-1px); }
.folio-btn.is-dark { background: var(--folio-ink); color: var(--folio-paper); }
.folio-btn.is-dark:hover { background: var(--folio-verm); }
.folio-btn.is-verm { background: var(--folio-verm); color: #fbf4ee; }
.folio-btn.is-verm:hover { background: var(--folio-verm-dark); }
.folio-btn.is-pine { background: var(--folio-pine); color: #f1f7f3; }
.folio-btn.is-line { border-color: var(--folio-hair-2); color: var(--folio-ink-2); background: var(--folio-surface); }
.folio-btn.is-line:hover { border-color: color-mix(in srgb, var(--folio-verm) 45%, var(--folio-hair-2)); color: var(--folio-verm); }
.folio-btn.is-ghost { color: var(--folio-ink-2); }
.folio-btn.is-ghost:hover { color: var(--folio-verm); background: color-mix(in srgb, var(--folio-verm) 7%, transparent); }
.folio-btn.is-quiet { color: var(--folio-ink-3); padding: 0 9px; }
.folio-btn.is-quiet:hover { color: var(--folio-ink); background: var(--folio-wash); }
.folio-icon-btn {
  width: 30px; height: 30px; border-radius: 999px; display: grid; place-items: center;
  color: var(--folio-ink-2); border: 1px solid var(--folio-hair);
  background: var(--folio-surface);
}
.folio-icon-btn:hover { color: var(--folio-verm); border-color: color-mix(in srgb, var(--folio-verm) 40%, var(--folio-hair)); }

/* ----------------------------------------------------------------- tabs */

.folio-tabs {
  display: flex; align-items: center; gap: 4px;
  padding: 0 clamp(18px, 3.4cqw, 44px);
  border-bottom: 1px solid var(--folio-hair);
  position: sticky; top: 0; z-index: 6;
  background: color-mix(in srgb, var(--folio-paper) 88%, transparent);
  backdrop-filter: blur(10px) saturate(1.2);
}
.folio-tab {
  position: relative; display: inline-flex; align-items: center; gap: 7px;
  padding: 11px 4px 12px; margin-right: 18px;
  font-size: 13px; color: var(--folio-ink-3);
  transition: color 160ms var(--folio-ease);
}
.folio-tab:hover { color: var(--folio-ink); }
.folio-tab.is-on { color: var(--folio-ink); font-weight: 600; }
.folio-tab.is-on::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px;
  background: var(--folio-verm); border-radius: 2px;
}
.folio-tab-count { font: 10.5px/1 var(--folio-mono); color: var(--folio-ink-3); padding: 3px 5px; border-radius: 999px; background: var(--folio-wash); }
.folio-tab.is-on .folio-tab-count { color: var(--folio-verm); background: color-mix(in srgb, var(--folio-verm) 9%, transparent); }
.folio-tabs-rule { flex: 1; }
.folio-tabs-note { font: 10.5px/1 var(--folio-mono); color: var(--folio-ink-3); letter-spacing: 0.03em; }

/* ----------------------------------------------------------------- main */

.folio-main { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; }
.folio-view {
  max-width: 1080px; margin: 0 auto;
  padding: 26px clamp(18px, 3.4cqw, 44px) 72px;
  display: flex; flex-direction: column; gap: 20px;
  animation: folio-rise 320ms var(--folio-ease);
}
@keyframes folio-rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

.folio-view-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-bottom: 16px; border-bottom: 1px solid var(--folio-hair); }
.folio-eyebrow { font: 10.5px/1 var(--folio-mono); letter-spacing: 0.16em; text-transform: uppercase; color: var(--folio-verm); }
.folio-view-title h1 { font-family: var(--folio-serif); font-size: 27px; font-weight: 500; letter-spacing: -0.015em; margin-top: 6px; }
.folio-view-sub { margin-top: 4px; color: var(--folio-ink-3); font-size: 11.5px; }
.folio-view-actions { display: flex; gap: 8px; flex-wrap: wrap; }

.folio-note {
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  padding: 12px 16px; border-radius: 14px;
  background: color-mix(in srgb, var(--folio-wash) 72%, var(--folio-surface));
  border: 1px solid var(--folio-hair);
  color: var(--folio-ink-2); font-size: 12.5px;
}

/* -------------------------------------------------------------- proposal */

.folio-deck { display: flex; flex-direction: column; gap: 16px; }
.folio-proposal {
  background: var(--folio-surface);
  border: 1px solid var(--folio-hair);
  border-radius: 20px;
  padding: 22px clamp(18px, 2.4cqw, 28px);
  box-shadow: var(--folio-shadow-soft);
  display: flex; flex-direction: column; gap: 12px;
  transition: border-color 200ms var(--folio-ease), box-shadow 240ms var(--folio-ease);
}
.folio-proposal:hover { border-color: var(--folio-hair-2); box-shadow: var(--folio-shadow); }
.folio-proposal.is-lead { border-color: color-mix(in srgb, var(--folio-verm) 26%, var(--folio-hair)); }
.folio-proposal.is-done { opacity: 0.92; }
.folio-proposal-meta { display: flex; align-items: center; gap: 8px; color: var(--folio-ink-3); font-size: 11.5px; flex-wrap: wrap; }
.folio-proposal-title { font-family: var(--folio-serif); font-size: 22px; line-height: 1.35; font-weight: 500; letter-spacing: -0.01em; }
.folio-proposal-angle { color: var(--folio-ink-2); font-size: 13.5px; line-height: 1.78; }
.folio-proposal-now {
  font-size: 12.5px; color: var(--folio-ink-2); padding-left: 12px;
  border-left: 2px solid color-mix(in srgb, var(--folio-pine) 55%, transparent);
}
.folio-proposal-now span { display: block; font: 10px/1.6 var(--folio-mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--folio-pine); }
.folio-highlights { list-style: none; padding: 12px 14px; margin: 0; border-radius: 12px; background: var(--folio-paper); border: 1px solid var(--folio-hair); display: flex; flex-direction: column; gap: 6px; }
.folio-highlights li { display: flex; gap: 10px; font-size: 12.5px; color: var(--folio-ink-2); line-height: 1.7; }
.folio-highlights .folio-mono { color: var(--folio-verm); padding-top: 2px; }
.folio-signals { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; }
.folio-signal { display: inline-flex; align-items: baseline; gap: 6px; max-width: 100%; font-size: 12px; color: var(--folio-ink-2); padding: 2px 0; }
.folio-signal span { color: var(--folio-ink-3); font-size: 11px; flex: none; }
.folio-signal b { font-weight: 500; border-bottom: 1px solid var(--folio-hair-2); padding-bottom: 1px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 30ch; }
.folio-signal:hover b { color: var(--folio-verm); border-color: color-mix(in srgb, var(--folio-verm) 40%, transparent); }
.folio-src { display: inline-flex; align-items: center; gap: 4px; font: 11px/1 var(--folio-mono); color: var(--folio-ink-3); }
.folio-src:hover { color: var(--folio-verm); }
.folio-proposal-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 12px; border-top: 1px solid var(--folio-hair); }

/* ----------------------------------------------------------------- chips */

.folio-chip {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 8px; border-radius: 999px;
  font-size: 10.5px; line-height: 1.4; letter-spacing: 0.02em;
  background: var(--folio-wash); color: var(--folio-ink-2);
  border: 1px solid transparent; white-space: nowrap;
}
.folio-chip.is-lead { color: var(--folio-verm); background: color-mix(in srgb, var(--folio-verm) 9%, transparent); }
.folio-chip.is-explore { color: var(--folio-ochre); background: color-mix(in srgb, var(--folio-ochre) 10%, transparent); }
.folio-chip.is-pine { color: var(--folio-pine); background: color-mix(in srgb, var(--folio-pine) 10%, transparent); }
.folio-chip.is-ochre { color: var(--folio-ochre); background: color-mix(in srgb, var(--folio-ochre) 10%, transparent); }
.folio-chip.is-muted { color: var(--folio-ink-3); text-decoration: line-through; }
.folio-chip.is-plain { background: transparent; border-color: var(--folio-hair); color: var(--folio-ink-2); }

/* ----------------------------------------------------------------- empty */

.folio-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  gap: 8px; padding: 52px 24px;
  background: var(--folio-surface); border: 1px dashed var(--folio-hair-2); border-radius: 20px;
}
.folio-empty-mark { width: 44px; height: 44px; border-radius: 14px; display: grid; place-items: center; background: var(--folio-wash); color: var(--folio-verm); margin-bottom: 4px; }
.folio-empty-title { font-family: var(--folio-serif); font-size: 19px; }
.folio-empty-hint { font-size: 12.5px; color: var(--folio-ink-3); max-width: 44ch; line-height: 1.75; }
.folio-empty-actions { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; justify-content: center; }

/* ---------------------------------------------------------------- studio */

.folio-studio { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 18px; align-items: start; }
.folio-studio-list { display: flex; flex-direction: column; gap: 4px; position: sticky; top: 6px; }
.folio-studio-row {
  text-align: left; padding: 11px 12px; border-radius: 12px; border: 1px solid transparent;
  display: flex; flex-direction: column; gap: 4px;
  transition: background 160ms var(--folio-ease), border-color 160ms var(--folio-ease);
}
.folio-studio-row:hover { background: var(--folio-wash); }
.folio-studio-row.is-on { background: var(--folio-surface); border-color: var(--folio-hair-2); box-shadow: var(--folio-shadow-soft); }
.folio-studio-title { font-size: 12.5px; font-weight: 500; line-height: 1.55; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.folio-studio-meta { display: flex; gap: 8px; font: 10.5px/1.6 var(--folio-mono); color: var(--folio-ink-3); }

.folio-manuscript {
  background: var(--folio-surface); border: 1px solid var(--folio-hair); border-radius: 20px;
  box-shadow: var(--folio-shadow-soft); overflow: hidden;
  display: flex; flex-direction: column;
}
.folio-manuscript-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 18px; border-bottom: 1px solid var(--folio-hair); flex-wrap: wrap; }
.folio-manuscript-tools { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.folio-format-tabs { display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--folio-wash); }
.folio-format-tab { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 999px; font-size: 11.5px; color: var(--folio-ink-3); }
.folio-format-tab.is-on { background: var(--folio-surface); color: var(--folio-ink); box-shadow: 0 1px 2px rgba(45, 36, 28, 0.08); font-weight: 500; }
.folio-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--folio-hair-2); }
.folio-dot[data-has="true"] { background: var(--folio-pine); }

.folio-hooks { display: flex; flex-direction: column; gap: 6px; padding: 14px 18px 4px; }
.folio-hook { display: flex; gap: 10px; align-items: baseline; text-align: left; padding: 8px 11px; border-radius: 10px; border: 1px solid var(--folio-hair); background: var(--folio-paper); font-size: 12px; color: var(--folio-ink-2); transition: border-color 160ms var(--folio-ease); }
.folio-hook b { flex: none; font-size: 10.5px; color: var(--folio-ochre); font-weight: 500; }
.folio-hook.is-on { border-color: color-mix(in srgb, var(--folio-verm) 45%, var(--folio-hair)); background: color-mix(in srgb, var(--folio-verm) 3%, var(--folio-surface)); }
.folio-hook:hover { border-color: var(--folio-hair-2); }

.folio-paper { padding: 22px clamp(20px, 3cqw, 40px) 10px; }
.folio-md { font-size: 14px; line-height: 1.9; color: var(--folio-ink); max-width: 68ch; }
.folio-md h2 { font-family: var(--folio-serif); font-size: 23px; font-weight: 500; line-height: 1.4; margin: 4px 0 14px; letter-spacing: -0.01em; }
.folio-md h3 { font-family: var(--folio-serif); font-size: 18px; font-weight: 500; margin: 26px 0 10px; }
.folio-md h4 { font-size: 14px; font-weight: 600; margin: 22px 0 8px; }
.folio-md p { margin: 0 0 12px; }
.folio-md ul { margin: 0 0 12px; padding-left: 1.1em; }
.folio-md li { margin: 0 0 6px; }
.folio-md blockquote { margin: 0 0 12px; padding: 4px 0 4px 14px; border-left: 2px solid var(--folio-verm); color: var(--folio-ink-2); }
.folio-md code { font-family: var(--folio-mono); font-size: 0.88em; padding: 1px 5px; border-radius: 5px; background: var(--folio-wash); }
.folio-md pre { font-family: var(--folio-mono); font-size: 12px; background: var(--folio-wash); padding: 12px 14px; border-radius: 10px; overflow: auto; }
.folio-md a { color: var(--folio-verm); text-decoration: underline; text-underline-offset: 3px; }
.folio-md strong { font-weight: 600; }

.folio-editor { width: 100%; min-height: 420px; resize: vertical; font: 13px/1.8 var(--folio-mono); color: var(--folio-ink); background: var(--folio-paper); border: 1px solid var(--folio-hair-2); border-radius: 12px; padding: 16px; }
.folio-editor-actions { display: flex; gap: 8px; padding-top: 10px; }
.folio-anchors { margin: 12px 18px 0; padding: 12px 14px; border-radius: 12px; background: var(--folio-paper); border: 1px solid var(--folio-hair); }
.folio-anchors ol { margin: 8px 0 0; padding-left: 1.2em; display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--folio-ink-2); }
.folio-anchors li { display: flex; gap: 12px; justify-content: space-between; align-items: baseline; }
.folio-anchors a { font: 11px/1 var(--folio-mono); color: var(--folio-pine); white-space: nowrap; }
.folio-anchors em { font-style: normal; font: 11px/1 var(--folio-mono); color: var(--folio-ink-3); white-space: nowrap; }
.folio-manuscript-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 18px 16px; border-top: 1px solid var(--folio-hair); margin-top: 8px; font-size: 11.5px; color: var(--folio-ink-3); }

/* --------------------------------------------------------------- following */

.folio-filterbar { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.folio-input {
  width: 100%; min-height: 36px; padding: 0 13px;
  border-radius: 10px; border: 1px solid var(--folio-hair-2);
  background: var(--folio-surface); color: var(--folio-ink);
  font: 12.5px/1.5 var(--folio-sans);
  transition: border-color 160ms var(--folio-ease), background 160ms var(--folio-ease);
}
.folio-input::placeholder { color: var(--folio-ink-3); }
.folio-input:hover { border-color: color-mix(in srgb, var(--folio-ink-3) 45%, var(--folio-hair-2)); }
.folio-filterbar .folio-input { width: auto; flex: 1; min-width: 200px; }
.folio-textarea { min-height: 130px; padding: 12px 13px; resize: vertical; }
.folio-segment { display: inline-flex; padding: 3px; gap: 2px; border-radius: 999px; background: var(--folio-wash); }
.folio-segment-btn { padding: 5px 11px; border-radius: 999px; font-size: 11.5px; color: var(--folio-ink-3); }
.folio-segment-btn.is-on { background: var(--folio-surface); color: var(--folio-ink); font-weight: 500; box-shadow: 0 1px 2px rgba(45, 36, 28, 0.08); }

.folio-items { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.folio-item { display: flex; align-items: stretch; gap: 6px; border-bottom: 1px solid var(--folio-hair); }
.folio-item:first-child { border-top: 1px solid var(--folio-hair); }
.folio-item-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; text-align: left; padding: 16px 8px 16px 2px; }
.folio-item-main:hover .folio-item-title { color: var(--folio-verm); }
.folio-item-meta { display: flex; align-items: center; gap: 8px; font: 10.5px/1.6 var(--folio-mono); color: var(--folio-ink-3); flex-wrap: wrap; }
.folio-item-title { font-family: var(--folio-serif); font-size: 16.5px; font-weight: 500; line-height: 1.45; transition: color 160ms var(--folio-ease); }
.folio-item-summary { font-size: 12.5px; color: var(--folio-ink-2); line-height: 1.7; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.folio-item-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
.folio-item-main .folio-pin { color: var(--folio-verm); display: inline-flex; }
.folio-check { width: 34px; flex: none; color: var(--folio-hair-2); display: grid; place-items: center; border-radius: 10px; }
.folio-check:hover { background: var(--folio-wash); color: var(--folio-ink-3); }
.folio-check[data-on="yes"] { color: var(--folio-pine); }

/* --------------------------------------------------------------- evolution */

.folio-evolve-list { display: flex; flex-direction: column; gap: 12px; }
.folio-evolve { background: var(--folio-surface); border: 1px solid var(--folio-hair-2); border-radius: 16px; padding: 18px 20px; display: flex; flex-direction: column; gap: 8px; }
.folio-evolve-head { display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--folio-ink-3); }
.folio-evolve-title { font-family: var(--folio-serif); font-size: 18px; line-height: 1.45; }
.folio-evolve-new { font-size: 12px; color: var(--folio-pine); }
.folio-evolve-reason { font-size: 12.5px; color: var(--folio-ink-2); line-height: 1.75; }
.folio-timeline { display: flex; flex-direction: column; gap: 10px; padding-top: 6px; }
.folio-timeline ol { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; }
.folio-timeline li { display: flex; align-items: baseline; gap: 12px; padding: 9px 0; border-bottom: 1px dashed var(--folio-hair); font-size: 12px; color: var(--folio-ink-2); }
.folio-timeline li .folio-mono { flex: none; color: var(--folio-ink-3); }
.folio-timeline li[data-status="accepted"] .folio-mono { color: var(--folio-pine); }
.folio-timeline li time { margin-left: auto; font: 10.5px/1 var(--folio-mono); color: var(--folio-ink-3); }

/* ----------------------------------------------------------------- impact */

.folio-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; }
.folio-stat { background: var(--folio-surface); border: 1px solid var(--folio-hair); border-radius: 16px; padding: 16px 18px; display: flex; flex-direction: column; gap: 3px; }
.folio-stat-label { font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--folio-ink-3); }
.folio-stat-value { font-family: var(--folio-serif); font-size: 28px; font-weight: 500; line-height: 1.15; font-variant-numeric: tabular-nums; }
.folio-stat.is-verm .folio-stat-value { color: var(--folio-verm); }
.folio-stat-hint { font-size: 11px; color: var(--folio-ink-3); }
.folio-table { width: 100%; border-collapse: collapse; background: var(--folio-surface); border: 1px solid var(--folio-hair); border-radius: 14px; overflow: hidden; font-size: 12px; }
.folio-table th { text-align: left; font-weight: 500; font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--folio-ink-3); padding: 10px 12px; border-bottom: 1px solid var(--folio-hair); background: var(--folio-paper); }
.folio-table td { padding: 10px 12px; border-bottom: 1px solid var(--folio-hair); color: var(--folio-ink-2); }
.folio-table tr:last-child td { border-bottom: 0; }

/* ---------------------------------------------------------------- connect */

.folio-connect { display: flex; flex-direction: column; gap: 12px; font-size: 12.5px; color: var(--folio-ink-2); }
.folio-tool-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.folio-tool-list li { display: flex; gap: 12px; align-items: baseline; padding: 7px 0; border-bottom: 1px dashed var(--folio-hair); }
.folio-tool-list code { flex: none; width: 18ch; font: 11px/1.6 var(--folio-mono); color: var(--folio-verm); }
.folio-tool-list span { font-size: 12px; color: var(--folio-ink-2); }
.folio-connect code { font-family: var(--folio-mono); font-size: 11px; }

/* ------------------------------------------------------------------ modal */

.folio-scrim {
  position: fixed; inset: 0; z-index: 80;
  background: color-mix(in srgb, var(--folio-ink) 32%, transparent);
  backdrop-filter: blur(3px);
  display: flex; align-items: center; justify-content: center;
  padding: 24px;
  animation: folio-fade 160ms var(--folio-ease);
}
.folio-scrim.is-right { justify-content: flex-end; align-items: stretch; padding: 0; }
@keyframes folio-fade { from { opacity: 0 } to { opacity: 1 } }
.folio-modal {
  width: min(var(--folio-modal-width, 560px), 100%); max-height: 88vh;
  background: var(--folio-surface); border: 1px solid var(--folio-hair-2); border-radius: 20px;
  box-shadow: 0 30px 80px -40px rgba(28, 25, 23, 0.55);
  display: flex; flex-direction: column; overflow: hidden;
  color: var(--folio-ink);
  font: 13.5px/1.65 var(--folio-sans);
  animation: folio-pop 220ms var(--folio-ease);
}
@keyframes folio-pop { from { opacity: 0; transform: translateY(10px) scale(0.99) } to { opacity: 1; transform: none } }
.folio-modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 18px 20px 12px; border-bottom: 1px solid var(--folio-hair); }
.folio-modal-head h2 { font-family: var(--folio-serif); font-size: 20px; font-weight: 500; }
.folio-modal-head p { font-size: 11.5px; color: var(--folio-ink-3); margin-top: 4px; line-height: 1.6; }
.folio-modal-body { padding: 18px 20px 20px; overflow: auto; display: flex; flex-direction: column; gap: 12px; }
.folio-modal-actions { display: flex; gap: 8px; flex-wrap: wrap; padding-top: 4px; }
.folio-field { display: flex; flex-direction: column; gap: 6px; }
.folio-field > span { font-size: 11px; color: var(--folio-ink-3); letter-spacing: 0.04em; }
.folio-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

.folio-drawer {
  width: min(560px, 100%); height: 100%;
  background: var(--folio-paper); border-left: 1px solid var(--folio-hair-2);
  display: flex; flex-direction: column;
  animation: folio-slide 240ms var(--folio-ease);
  color: var(--folio-ink);
  font: 13.5px/1.65 var(--folio-sans);
}
@keyframes folio-slide { from { transform: translateX(24px); opacity: 0 } to { transform: none; opacity: 1 } }
.folio-detail-head { padding: 22px 24px 14px; border-bottom: 1px solid var(--folio-hair); display: flex; flex-direction: column; gap: 8px; }
.folio-detail-head h2 { font-family: var(--folio-serif); font-size: 22px; font-weight: 500; line-height: 1.4; }
.folio-detail-actions { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.folio-detail-actions .folio-icon-btn { margin-left: auto; }
.folio-detail-body { flex: 1; overflow: auto; padding: 18px 24px 20px; display: flex; flex-direction: column; gap: 14px; }
.folio-detail-summary { font-size: 13.5px; line-height: 1.85; color: var(--folio-ink-2); }
.folio-detail-row { display: flex; flex-direction: column; gap: 7px; }
.folio-detail-buttons { display: flex; gap: 6px; align-items: center; }
.folio-detail-buttons.is-wrap { flex-wrap: wrap; }
.folio-pill { padding: 5px 11px; border-radius: 999px; border: 1px solid var(--folio-hair-2); font-size: 11.5px; color: var(--folio-ink-2); }
.folio-pill.is-on { background: color-mix(in srgb, var(--folio-pine) 10%, transparent); border-color: color-mix(in srgb, var(--folio-pine) 40%, transparent); color: var(--folio-pine); }
.folio-select { padding: 5px 9px; border-radius: 8px; border: 1px solid var(--folio-hair-2); background: var(--folio-surface); color: var(--folio-ink-2); font-size: 11.5px; }
.folio-inline-input { width: 10ch; padding: 3px 8px; border-radius: 999px; border: 1px dashed var(--folio-hair-2); background: transparent; color: var(--folio-ink); font-size: 11.5px; }
.folio-metrics { display: flex; gap: 14px; flex-wrap: wrap; align-items: baseline; }
.folio-metrics span { display: inline-flex; gap: 6px; align-items: baseline; }
.folio-metrics em { font-style: normal; font-size: 10.5px; color: var(--folio-ink-3); font-family: var(--folio-mono); }
.folio-metrics b { font-weight: 500; }
.folio-metrics small { color: var(--folio-ink-3); font-size: 10.5px; }
.folio-lineage { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--folio-ink-2); }
.folio-lineage li { padding: 8px 10px; border-radius: 10px; background: var(--folio-surface); border: 1px solid var(--folio-hair); }
.folio-lineage li[data-status="proposed"] { border-color: color-mix(in srgb, var(--folio-ochre) 40%, var(--folio-hair)); }
.folio-lineage p { margin-top: 4px; color: var(--folio-ink-3); font-size: 11.5px; }
.folio-note-inline { font-size: 12px; color: var(--folio-ochre); background: color-mix(in srgb, var(--folio-ochre) 7%, transparent); padding: 9px 12px; border-radius: 10px; }
.folio-fulltext { border: 1px solid var(--folio-hair); border-radius: 12px; background: var(--folio-surface); }
.folio-fulltext summary { cursor: pointer; padding: 10px 14px; font-size: 12px; color: var(--folio-ink-2); }
.folio-fulltext-body { padding: 0 14px 14px; font-size: 12px; line-height: 1.8; color: var(--folio-ink-2); white-space: pre-wrap; max-height: 320px; overflow: auto; font-family: var(--folio-serif); }
.folio-detail-foot { display: flex; align-items: center; gap: 8px; padding: 12px 20px 16px; border-top: 1px solid var(--folio-hair); background: var(--folio-surface); flex-wrap: wrap; }

/* --------------------------------------------------------------- feedback */

.folio-toast {
  position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%);
  z-index: 90; background: var(--folio-ink); color: var(--folio-paper);
  font-size: 12px; padding: 10px 16px; border-radius: 999px;
  box-shadow: 0 12px 30px -12px rgba(28, 25, 23, 0.6);
  animation: folio-pop 200ms var(--folio-ease);
}
.folio-spinner { width: 15px; height: 15px; border-radius: 50%; border: 1.5px solid var(--folio-hair-2); border-top-color: var(--folio-verm); animation: folio-spin 700ms linear infinite; display: inline-block; }
@keyframes folio-spin { to { transform: rotate(360deg) } }
.folio-root.is-loading { align-items: center; justify-content: center; gap: 10px; color: var(--folio-ink-3); font-size: 12px; }
.folio-error { margin: auto; text-align: center; display: flex; flex-direction: column; gap: 8px; align-items: center; }

/* -------------------------------------------------------------- narrow */

@container folio (max-width: 860px) {
  .folio-studio { grid-template-columns: 1fr; }
  .folio-studio-list { position: static; flex-direction: row; overflow-x: auto; padding-bottom: 4px; }
  .folio-studio-row { min-width: 220px; }
  .folio-brand-sub { display: none; }
  .folio-tabs-note { display: none; }
  .folio-grid-2 { grid-template-columns: 1fr; }
}
@container folio (max-width: 620px) {
  .folio-top { padding-top: 12px; }
  .folio-brand-sub, .folio-top-actions .folio-btn.is-ghost { display: none; }
  .folio-view { padding-top: 18px; }
  .folio-view-title h1 { font-size: 23px; }
  .folio-proposal-title { font-size: 19px; }
  .folio-tab { margin-right: 12px; }
}

@media (prefers-reduced-motion: reduce) {
  .folio-root *, .folio-root *::before, .folio-root *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}


/* ------------------------------------------------- in the native conversation */

.folio-frame { display: contents; }
.folio-frame.is-active {
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
}
.folio-frame.is-active > .folio-chat {
  display: flex;
  flex-direction: column;
  flex: 0 0 clamp(320px, var(--folio-chat-width, 48%), calc(100% - 360px - 5px));
  min-width: 0;
  min-height: 0;
  position: relative;
  container-type: inline-size;
  --dsh-chat-content-width: min(100% - 26px, 760px);
  --dsh-composer-card-max-width: min(100% - 20px, 780px);
  background:
    radial-gradient(ellipse 70% 32% at 50% 0%, color-mix(in srgb, var(--folio-wash) 62%, transparent), transparent 70%),
    var(--folio-paper);
}
.folio-frame.is-active > .folio-side {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  background: var(--folio-paper);
  color: var(--folio-ink);
  color-scheme: inherit;
  border-left: 1px solid var(--folio-hair);
}
.folio-side > .folio-root { flex: 1; width: 100%; }
.folio-splitter {
  flex: 0 0 5px;
  cursor: col-resize;
  position: relative;
  touch-action: none;
  background: transparent;
}
.folio-splitter::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 2px;
  width: 1px;
  background: var(--folio-hair);
  transition: background 160ms var(--folio-ease);
}
.folio-splitter:hover::after,
.folio-splitter:focus-visible::after { background: var(--folio-verm); }
.folio-splitter:focus-visible { outline: none; }

.folio-entry {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--folio-ink-3);
  font-size: 13px;
  background: var(--folio-paper);
}
.folio-entry button { font: inherit; cursor: pointer; }

/* 右栏里的工作台：收紧一点，品牌只留名字。 */
.folio-root.is-framed .folio-top { padding-top: 12px; }
.folio-root.is-framed .folio-brand-sub { display: none; }
.folio-root.is-framed .folio-tabs { padding-inline: clamp(14px, 3.4cqw, 30px); }
.folio-root.is-framed .folio-view { padding-top: 20px; padding-bottom: 40px; }
.folio-root.is-framed .folio-top-actions .folio-btn.is-ghost,
.folio-root.is-framed .folio-top-actions .folio-btn.is-quiet { display: none; }

@media (max-width: 980px) {
  .folio-frame.is-active > .folio-chat { flex-basis: 46%; }
}

/* ------------------------------------------------ workbench inside conversation */

/* 原生顶栏：只留知流自己的那条。 */
header[data-window-drag]:has(.folio-wb-header) {
  display: flex;
  align-items: center;
  min-height: 52px;
  overflow: visible;
}
header[data-window-drag]:has(.folio-wb-header) > [data-conversation-header-leading] {
  flex: 1;
  min-width: 0;
  padding-inline-start: max(0px, calc(var(--dsh-frame-leading-clearance, 0px) - 20px));
}
header[data-window-drag]:has(.folio-wb-header) [data-slot="conversation.session.header"] > div:not(:has(> [data-conversation-header-corner])),
header[data-window-drag]:has(.folio-wb-header) [data-slot="conversation.session.header"] > div > :not([data-conversation-header-corner]) { display: none; }

.folio-wb-header {
  --fx-accent: light-dark(#b8432e, #e0705a);
  --fx-ink: var(--dsw-alias-label-primary, light-dark(#1c1917, #f3ede3));
  --fx-muted: var(--dsw-alias-label-secondary, light-dark(#57524c, #c9c0b4));
  --fx-line: var(--dsw-alias-border-l2, light-dark(#e5ded2, #3a332b));
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  color: var(--fx-ink);
  font: 13.5px/1.5 "Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif;
  -webkit-app-region: no-drag;
}
.folio-wb-header button { border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.folio-wb-brand { display: flex; align-items: center; gap: 7px; white-space: nowrap; padding-inline: 2px; }
.folio-wb-brand svg { color: var(--fx-accent); }
.folio-wb-brand b { font-weight: 600; font-size: 15px; letter-spacing: -0.01em; }
.folio-wb-brand i { font-family: Georgia, "Songti SC", serif; font-style: italic; color: var(--fx-accent); font-weight: 500; }
.folio-wb-rule { width: 1px; height: 15px; background: var(--fx-line); }
.folio-wb-pages { display: flex; align-items: center; gap: 2px; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.folio-wb-pages::-webkit-scrollbar { display: none; }
.folio-wb-pages button {
  padding: 5px 9px;
  border-radius: 8px;
  color: var(--fx-muted);
  white-space: nowrap;
  transition: background 150ms ease, color 150ms ease;
}
.folio-wb-pages button:hover { background: color-mix(in srgb, var(--fx-ink) 6%, transparent); color: var(--fx-ink); }
.folio-wb-pages button.is-on { color: var(--fx-ink); background: color-mix(in srgb, var(--fx-accent) 10%, transparent); font-weight: 600; }
.folio-wb-spacer { flex: 1; min-width: 8px; }
.folio-wb-new {
  display: inline-flex; align-items: center; gap: 5px;
  height: 30px; padding: 0 11px;
  border: 1px solid var(--fx-line) !important;
  border-radius: 999px;
  white-space: nowrap;
  font-size: 12.5px;
}
.folio-wb-new:hover { border-color: var(--fx-accent) !important; color: var(--fx-accent); }

/* 左边：原生输入框上方一行身份，更像素工作台。 */
.folio-composer-label {
  order: -1;
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 2px 14px -5px;
  color: var(--dsw-alias-label-primary, light-dark(#1c1917, #f3ede3));
  font: 12px/18px "Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif;
  min-width: 0;
}
.folio-composer-label b { white-space: nowrap; font-weight: 600; }
.folio-composer-label > span:last-child { color: var(--dsw-alias-label-secondary, light-dark(#57524c, #c9c0b4)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.folio-composer-mark {
  display: grid; place-items: center;
  width: 16px; height: 16px; border-radius: 5px;
  background: light-dark(#b8432e, #e0705a); color: #fdf8f2;
  flex: none;
}
[data-folio-shell] [data-composer-card] { border-color: light-dark(#e5ded2, #3a332b); }
[data-folio-shell] [data-composer-card]:focus-within { outline: 1px solid light-dark(#b8432e, #e0705a); outline-offset: 0; }
[data-folio-shell] [data-composer-card] button:not(:disabled):is([aria-label^="发送"],[aria-label^="Send"]) {
  background: light-dark(#b8432e, #e0705a); color: #fdf8f2;
}
[data-folio-shell] [data-chat-flow-kind="user"] [data-message-bubble] {
  background: light-dark(#f4efe7, #262019);
  color: inherit;
  border-radius: 18px;
}

/* 右栏：栏目已经搬到顶栏，这里不再重复品牌与页签。 */
.folio-root.is-framed .folio-top { justify-content: flex-end; padding-block: 8px 6px; }
.folio-root.is-framed .folio-brand { display: none; }
.folio-root.is-framed .folio-tabs { display: none; }
.folio-root.is-framed .folio-view { padding-top: 16px; }

/* --------------------------------------------------------- custom chat */

.folio-chat { background: var(--folio-paper); color: var(--folio-ink); color-scheme: inherit; }
.folio-talk {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(ellipse 60% 30% at 50% 0%, color-mix(in srgb, var(--folio-wash) 55%, transparent), transparent 70%),
    var(--folio-paper);
  font: 14px/1.75 var(--folio-sans);
}
.folio-talk.is-loading { align-items: center; justify-content: center; gap: 10px; color: var(--folio-ink-3); font-size: 12px; }
.folio-talk-scroll { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 26px 24px 12px; }
.folio-talk-thread { max-width: 42rem; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
.folio-talk-empty { max-width: 34rem; margin: auto; padding: 32px 8px 48px; text-align: left; }
.folio-talk-kicker { font: 10.5px/1 var(--folio-mono); letter-spacing: .14em; text-transform: uppercase; color: var(--folio-verm); margin-bottom: 14px !important; }
.folio-talk-empty h2 { font-family: var(--folio-serif); font-size: 30px; line-height: 1.2; letter-spacing: -.02em; margin-bottom: 10px; }
.folio-talk-empty > p:not(.folio-talk-kicker) { color: var(--folio-ink-2); max-width: 26rem; }
.folio-talk-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
.folio-talk-chips button {
  min-height: 34px; padding: 0 13px;
  border: 1px solid var(--folio-hair-2);
  border-radius: 999px;
  background: var(--folio-surface);
  color: var(--folio-ink-2);
  font-size: 12.5px;
  transition: border-color 160ms var(--folio-ease), color 160ms var(--folio-ease), transform 160ms var(--folio-ease);
}
.folio-talk-chips button:hover { border-color: color-mix(in srgb, var(--folio-verm) 45%, var(--folio-hair-2)); color: var(--folio-verm); transform: translateY(-1px); }
.folio-talk-msg { display: flex; flex-direction: column; gap: 5px; max-width: 92%; }
.folio-talk-who { font: 10.5px/1 var(--folio-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--folio-ink-3); }
.folio-talk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.folio-talk-msg.is-user { align-self: flex-end; align-items: flex-end; }
.folio-talk-msg.is-user .folio-talk-text {
  background: var(--folio-wash);
  border: 1px solid var(--folio-hair);
  border-radius: 18px 18px 4px 18px;
  padding: 10px 14px;
}
.folio-talk-msg.is-assistant .folio-talk-text { padding-left: 14px; border-left: 2px solid color-mix(in srgb, var(--folio-verm) 40%, transparent); }
.folio-talk-tools { font: 10.5px/1.6 var(--folio-mono); color: var(--folio-ink-3); padding-left: 14px; }
.folio-talk-typing { display: inline-flex; gap: 4px; padding: 12px 14px; }
.folio-talk-typing i { width: 5px; height: 5px; border-radius: 50%; background: var(--folio-verm); opacity: .35; animation: folio-blink 1.2s infinite ease-in-out; }
.folio-talk-typing i:nth-child(2) { animation-delay: .15s; }
.folio-talk-typing i:nth-child(3) { animation-delay: .3s; }
@keyframes folio-blink { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-2px); } }

.folio-talk-compose {
  margin: 0 18px 18px;
  padding: 10px 12px 8px;
  border: 1px solid var(--folio-hair-2);
  border-radius: 16px;
  background: var(--folio-surface);
  box-shadow: var(--folio-shadow-soft);
  transition: border-color 160ms var(--folio-ease), box-shadow 160ms var(--folio-ease);
}
.folio-talk-compose:focus-within { border-color: color-mix(in srgb, var(--folio-verm) 55%, var(--folio-hair-2)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--folio-verm) 10%, transparent), var(--folio-shadow-soft); }
.folio-talk-compose textarea {
  display: block;
  width: 100%;
  resize: none;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--folio-ink);
  font: inherit;
  line-height: 1.7;
  min-height: 48px;
  max-height: 180px;
}
.folio-talk-compose textarea::placeholder { color: var(--folio-ink-3); }
.folio-talk-compose-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.folio-talk-compose-row > span { font: 10.5px/1.6 var(--folio-mono); color: var(--folio-ink-3); letter-spacing: .02em; }
.folio-talk-send, .folio-talk-stop {
  min-height: 30px; padding: 0 14px;
  border-radius: 999px;
  font-size: 12.5px; font-weight: 500;
}
.folio-talk-send { background: var(--folio-verm); color: #fdf8f2; }
.folio-talk-send:hover { background: var(--folio-verm-dark); }
.folio-talk-send:disabled { opacity: .35; cursor: default; }
.folio-talk-stop { border: 1px solid var(--folio-hair-2); color: var(--folio-ink-2); background: var(--folio-paper); }
.folio-talk-stop:hover { border-color: var(--folio-verm); color: var(--folio-verm); }
.folio-talk-error { margin-top: 6px !important; font-size: 12px; color: var(--folio-verm); }

@media (max-width: 720px) {
  .folio-talk-scroll { padding-inline: 16px; }
  .folio-talk-empty h2 { font-size: 25px; }
}

/* --------------------------------------------------------- slash commands */
.folio-talk-compose { position: relative; }
.folio-slash-menu {
  position: absolute;
  inset-inline: 0;
  bottom: calc(100% + 8px);
  z-index: 6;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px;
  border: 1px solid var(--folio-hair-2);
  border-radius: 12px;
  background: var(--folio-surface);
  box-shadow: 0 14px 40px -22px #0006;
}
.folio-slash-item {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  text-align: start;
}
.folio-slash-item b { font: 12px/1.5 var(--folio-mono); color: var(--folio-verm); }
.folio-slash-item span { color: var(--folio-ink-2); font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.folio-slash-item.is-on, .folio-slash-item:hover { background: var(--folio-wash); }
.folio-slash-hint { margin-top: 6px !important; font: 10.5px/1.6 var(--folio-mono); color: var(--folio-ink-3); }

/* ---------------------------------------------- native chat, folio skin */

.folio-chat-owner {
  flex: none;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 22px 8px;
  border-bottom: 1px solid var(--folio-hair);
  font: 11px/1.5 var(--folio-sans);
  color: var(--folio-ink-3);
  letter-spacing: .02em;
}
.folio-chat-owner b { font: 600 12px/1.5 var(--folio-sans); color: var(--folio-ink); }
.folio-chat-mark { display: inline-flex; color: var(--folio-verm); }

[data-folio-shell] [data-conversation-scroll] {
  scrollbar-gutter: auto !important;
  margin-right: 0 !important;
  scrollbar-width: none;
  font-family: var(--folio-serif);
  color: var(--folio-ink);
}
[data-folio-shell] [data-conversation-scroll]::-webkit-scrollbar { display: none; }
[data-folio-shell] [data-chat-flow-kind="user"] [data-message-bubble] {
  background: var(--folio-wash);
  color: var(--folio-ink);
  border-radius: 16px;
  padding: 9px 15px;
  box-shadow: inset 0 0 0 1px var(--folio-hair);
  font: 14px/1.75 var(--folio-sans);
}
[data-folio-shell] [data-chat-flow-kind="turn-process"] { font-size: 11.5px; letter-spacing: .01em; }
[data-folio-shell] [data-composer-card] {
  background: var(--folio-surface);
  border-radius: 14px;
  box-shadow: 0 0 0 1px var(--folio-hair), var(--folio-shadow-soft);
}
[data-folio-shell] [data-composer-placeholder] { font-size: 0; }
[data-folio-shell] [data-composer-placeholder]::after {
  content: '说一个选题，或贴一条资料…';
  font: 14px/1.6 var(--folio-sans);
  color: var(--folio-ink-3);
  white-space: nowrap;
}

/* ---------------------------------------------- bundled skill strip */

.folio-skill-bar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 22px 8px;
  border-bottom: 1px solid var(--folio-hair);
  overflow-x: auto;
  scrollbar-width: none;
  background: color-mix(in srgb, var(--folio-wash) 34%, transparent);
}
.folio-skill-bar::-webkit-scrollbar { display: none; }
.folio-skill-label {
  font: 10.5px/1.5 var(--folio-mono);
  letter-spacing: .06em;
  color: var(--folio-ink-3);
  text-transform: uppercase;
  white-space: nowrap;
}
.folio-skill-chip {
  border: 1px solid var(--folio-hair-2);
  background: var(--folio-surface);
  color: var(--folio-verm);
  border-radius: 999px;
  padding: 3px 9px;
  font: 11.5px/1.5 var(--folio-mono);
  cursor: pointer;
  white-space: nowrap;
  transition: border-color .15s var(--folio-ease), background .15s var(--folio-ease);
}
.folio-skill-chip:hover {
  border-color: var(--folio-verm);
  background: color-mix(in srgb, var(--folio-verm) 7%, var(--folio-surface));
}
`;var U=require("react"),lo=require("react-dom");var oo=Jo(require("react"),1),oe=e=>{let l=e?._store;if(l&&!l.validated)try{l.validated=1}catch{}return e},Y=(e,l,r)=>{let i=r===void 0?l:{...l||{},key:r};return oe(oo.default.createElement(e,i))},o=Y,t=Y;var P=oo.default.Fragment,we={jsx:Y,jsxs:Y,jsxDEV:Y,Fragment:oo.default.Fragment};var D=({size:e=16})=>t("svg",{"aria-hidden":"true",width:e,height:e,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[o("path",{d:"M5 3.5h6.5L15 7v9.5H5z"}),o("path",{d:"M11.5 3.5V7H15"}),o("path",{d:"M7.5 10h5M7.5 12.5h5M7.5 15h3"})]}),w={spark:o("svg",{width:"13",height:"13",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3M4.7 4.7l2.1 2.1M13.2 13.2l2.1 2.1M15.3 4.7l-2.1 2.1M6.8 13.2l-2.1 2.1"})}),plus:o("svg",{width:"13",height:"13",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",children:o("path",{d:"M10 4v12M4 10h12"})}),arrow:o("svg",{width:"13",height:"13",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M4 10h12M11 5l5 5-5 5"})}),up:o("svg",{width:"12",height:"12",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M6 12l4-4 4 4"})}),close:o("svg",{width:"14",height:"14",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",children:o("path",{d:"M5 5l10 10M15 5L5 15"})}),link:o("svg",{width:"12",height:"12",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M8 12l4-4M7.5 6.5l1-1a3 3 0 014.2 4.2l-1 1M12.5 13.5l-1 1a3 3 0 01-4.2-4.2l1-1"})}),check:o("svg",{width:"13",height:"13",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M4 10.5l4 4 8-9"})}),refresh:o("svg",{width:"13",height:"13",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M16 8a6 6 0 10.2 4M16 4v4h-4"})}),copy:t("svg",{width:"12",height:"12",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:[o("rect",{x:"7",y:"7",width:"9",height:"9",rx:"1.6"}),o("path",{d:"M13 7V4.6A1.6 1.6 0 0011.4 3H4.6A1.6 1.6 0 003 4.6v6.8A1.6 1.6 0 004.6 13H7"})]}),pin:o("svg",{width:"12",height:"12",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M12 3l5 5-3 1-2 4-4-4 4-2zM8 12l-4 5"})}),book:o("svg",{width:"12",height:"12",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:o("path",{d:"M3 4.5h5.5A2.5 2.5 0 0111 7v9a2 2 0 00-2-2H3zM17 4.5h-3.5A2.5 2.5 0 0011 7v9a2 2 0 012-2h4z"})})};function _({tone:e="",children:l,as:r="span",...i}){return o(r,{className:"folio-chip"+(e?" is-"+e:""),...i,children:l})}function W({title:e,hint:l,children:r}){return t("div",{className:"folio-empty",children:[o("div",{className:"folio-empty-mark","aria-hidden":"true",children:o(D,{size:22})}),o("p",{className:"folio-empty-title",children:e}),l&&o("p",{className:"folio-empty-hint",children:l}),r&&o("div",{className:"folio-empty-actions",children:r})]})}function H({label:e,value:l,hint:r,tone:i}){return t("div",{className:"folio-stat"+(i?" is-"+i:""),children:[o("span",{className:"folio-stat-label",children:e}),o("strong",{className:"folio-stat-value",children:l}),r&&o("span",{className:"folio-stat-hint",children:r})]})}function G({title:e,hint:l,children:r,onClose:i,width:a=560,className:n=""}){return(0,U.useEffect)(()=>{let f=u=>{u.key==="Escape"&&i?.()};return document.addEventListener("keydown",f),()=>document.removeEventListener("keydown",f)},[i]),(0,lo.createPortal)(o("div",{className:"folio-scrim",role:"presentation",onMouseDown:f=>{f.target===f.currentTarget&&i?.()},children:t("section",{className:"folio-modal "+n,role:"dialog","aria-modal":"true","aria-label":e,style:{"--folio-modal-width":a+"px"},children:[t("header",{className:"folio-modal-head",children:[t("div",{children:[o("h2",{children:e}),l&&o("p",{children:l})]}),o("button",{type:"button",className:"folio-icon-btn",onClick:i,"aria-label":"关闭",children:w.close})]}),o("div",{className:"folio-modal-body",children:r})]})}),document.body)}function No({children:e,onClose:l,label:r="详情"}){return(0,U.useEffect)(()=>{let i=a=>{a.key==="Escape"&&l?.()};return document.addEventListener("keydown",i),()=>document.removeEventListener("keydown",i)},[l]),(0,lo.createPortal)(o("div",{className:"folio-scrim is-right",role:"presentation",onMouseDown:i=>{i.target===i.currentTarget&&l?.()},children:o("aside",{className:"folio-drawer",role:"dialog","aria-modal":"true","aria-label":r,children:e})}),document.body)}function eo(e){let l=[],r=/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g,i=0,a;for(;a=r.exec(e);){a.index>i&&l.push(e.slice(i,a.index));let n=a[0];if(n.startsWith("**"))l.push(o("strong",{children:n.slice(2,-2)},a.index));else if(n.startsWith("`"))l.push(o("code",{children:n.slice(1,-1)},a.index));else{let f=n.slice(1,n.indexOf("]")),u=n.slice(n.indexOf("](")+2,-1);l.push(o("a",{href:u,target:"_blank",rel:"noopener noreferrer",children:f},a.index))}i=a.index+n.length}return i<e.length&&l.push(e.slice(i)),l}function Co({text:e=""}){let l=(0,U.useMemo)(()=>{let r=String(e).replace(/\r\n/g,`
`).split(`
`),i=[],a=[],n=null,f=null,u=()=>{a.length&&(i.push({type:"p",text:a.join(" ")}),a=[]),n&&(i.push({type:"ul",items:n}),n=null)};for(let c of r){if(c.trim().startsWith("```")){f?(i.push({type:"code",text:f.join(`
`)}),f=null):(u(),f=[]);continue}if(f){f.push(c);continue}let b=/^(#{1,3})\s+(.*)$/.exec(c);if(b){u(),i.push({type:"h",level:b[1].length,text:b[2]});continue}if(/^\s*[-*]\s+/.test(c)){a.length&&(i.push({type:"p",text:a.join(" ")}),a=[]),(n||=[]).push(c.replace(/^\s*[-*]\s+/,""));continue}if(/^>\s?/.test(c)){u(),i.push({type:"quote",text:c.replace(/^>\s?/,"")});continue}if(!c.trim()){u();continue}n&&u(),a.push(c.trim())}return f&&i.push({type:"code",text:f.join(`
`)}),u(),i},[e]);return o("div",{className:"folio-md",children:l.map((r,i)=>{if(r.type==="h"){let a=r.level===1?"h2":r.level===2?"h3":"h4";return o(a,{children:eo(r.text)},i)}return r.type==="ul"?o("ul",{children:r.items.map((a,n)=>o("li",{children:eo(a)},n))},i):r.type==="quote"?o("blockquote",{children:eo(r.text)},i):r.type==="code"?o("pre",{children:r.text},i):o("p",{children:eo(r.text)},i)})})}async function R(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}function ro({label:e="读取中"}){return o("span",{className:"folio-spinner",role:"status","aria-label":e})}function q({iso:e}){if(!e)return null;let l=new Date(e);if(Number.isNaN(l.getTime()))return null;let r=Math.floor((Date.now()-l.getTime())/864e5),i=r<=0?"今天":r===1?"昨天":r<30?`${r} 天前`:`${l.getMonth()+1} 月 ${l.getDate()} 日`;return o("time",{dateTime:e,children:i})}var V=globalThis.__dshPluginWorkspaces??=new Map,no=e=>String(e).replace(/["\\]/g,"\\$&");function so(e){return Object.values(e?.byId??{}).find(l=>(l?.retainedBy?.mainView??0)>0)?.id||""}function fo(e,l,r){let i,a=-1/0;for(let n of e?.items??[]){if(r&&V.has(n.workspaceId))continue;let f=-1/0;for(let u of n.sessionIds)f=Math.max(f,l?.byId?.[u]?.updatedAt??-1/0);f===-1/0&&(f=Date.parse(n.createdAt)||0),(i===void 0||f>a)&&(i=n.workspaceId,a=f)}return i}function ee(e,l){if(!e?.startSession||e.startSession.__dshPluginGuard)return;let r=e.startSession,i=function(a,n){try{if(a===void 0&&V.size){let f=l.workspaces()?.getSnapshot?.(),u=l.sessions()?.getSnapshot?.(),c=so(u),p=(c?f?.items?.find(s=>s.sessionIds.includes(c))?.workspaceId:void 0)??(f?.phase==="ready"&&u?.phase==="ready"?fo(f,u,!1):void 0);if(p!==void 0&&V.has(p)){let s=fo(f,u,!0);if(s)return r.call(this,s,n)}}}catch{}return r.call(this,a,n)};i.__dshPluginGuard=!0,e.startSession=i}function So(e,{name:l,label:r,workspaceId:i,isOwned:a,isLeftover:n=()=>!1,subscribe:f,refresh:u,loaded:c=()=>!0}){let b=z=>e[z]??e.get?.(z),p={sessions:()=>b("sessions")?.list,workspaces:()=>b("workspaces")?.list},s=b("layout"),v=b("uiWorkspace");ee(v,p);let k=document.createElement("style");k.id=`${l}-sidebar`,document.head.append(k);let d="",C=new Set,F=new Set,g=()=>{let z=i(),I=new Set((Array.isArray(z)?z:[z]).filter(Boolean));for(let y of C)I.has(y)||V.delete(y);for(let y of I)V.set(y,l);C=I;let S=p.sessions()?.getSnapshot?.(),L=p.workspaces()?.getSnapshot?.(),N=so(S),xo=s?.panelInfo?.getSnapshot?.()?.activePanelId??null,Q=(L?.items||[]).filter(y=>I.has(y.workspaceId)),h=new Set(L?.archivedSessionIds??[]),j=Object.keys(S?.byId??{}).filter(y=>a(y)).map(y=>`[data-row-key="session:${no(y)}"]`);for(let y of Q){if(c()&&y.sessionIds.some($=>!a($)&&!h.has($)&&S?.byId?.[$]&&(!S.byId[$].blank||$===N)&&!n(S.byId[$])))continue;let ao=`[data-row-key="workspace:${no(y.workspaceId)}"]`;j.push(ao,`[class*="groupSection"]:has(> ${ao})`,`[class*="groupSection"]:has(> * > ${ao})`)}let O=[];if(j.length&&O.push(`${j.join(`,
`)} { display: none !important; }`),N&&xo===null&&a(N)){let y=`button[aria-label="${no(r)}"]:not([aria-haspopup])`;O.push(`[class*="panelList"] > div:has(> ${y}), [class*="panelEntry"]:has(> ${y}) { background-color: var(--dsw-alias-interactive-bg-hover); }`)}let K=O.join(`
`);K!==d&&(d=K,k.textContent=K),c()&&N&&Q.some(y=>y.sessionIds.includes(N))&&S.byId[N]?.blank&&!a(N)&&!F.has(N)&&(F.add(N),Promise.resolve(u?.()).then(()=>{let y=p.sessions()?.getSnapshot?.();if(a(N)||so(y)!==N||!y?.byId?.[N]?.blank)return;let to=fo(p.workspaces()?.getSnapshot?.(),y,!0);to&&v?.startSession?.(to)}).catch(()=>{}))},E=!1,T=()=>{E||(E=!0,queueMicrotask(()=>{E=!1;try{g()}catch{}}))},x=[f?.(T),p.sessions()?.subscribe?.(T),p.workspaces()?.subscribe?.(T),s?.panelInfo?.subscribe?.(T)].filter(Boolean);return T(),()=>{for(let z of x)try{z()}catch{}for(let z of C)V.delete(z);k.remove()}}var M=require("react");var ie=[["x_thread","X 串推"]],Mo=Object.fromEntries(ie),zo={core_high_roi:["主线","lead"],exploration_buffer:["探索","explore"]},Io={current:["现行","pine"],review_needed:["待复核","ochre"],superseded:["已过时","muted"]};function Fo({data:e,api:l,talk:r,openItem:i,refresh:a,toast:n}){let f=e.proposals.filter(s=>s.status!=="rejected").slice(0,6),u=f.filter(s=>s.status==="pending"),c=f.filter(s=>s.status==="delivered"),b=(0,M.useMemo)(()=>new Map(e.items.map(s=>[s.id,s])),[e.items]),p=e.stats.dailyQuota||1;return t("section",{className:"folio-view",children:[o(J,{eyebrow:"For You",title:"今日选题",sub:t("span",{className:"folio-mono",children:[e.stats.deliveredToday,"/",p," 已制作 · 一天不超过三条"]}),actions:t(P,{children:[t("button",{type:"button",className:"folio-btn is-ghost",onClick:()=>r("refresh"),children:[w.refresh," 换一批"]}),t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>r("deliver"),children:[w.spark," 让 Agent 写"]})]})}),!e.persona&&t("div",{className:"folio-note",children:[o("p",{children:"还没有创作者设定。先让 Agent 问你几句，之后选题与成稿会更准。"}),o("button",{type:"button",className:"folio-btn is-line",onClick:()=>r("taste"),children:"建立设定"})]}),u.length===0&&c.length===0?o(W,{title:"今天还没有选题",hint:"让 Agent 读一遍资料库，按你的定位给出最多三条：两条主线加一条探索。",children:t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>r("refresh"),children:[w.spark," 生成今日选题"]})}):o("div",{className:"folio-deck",children:f.map((s,v)=>t("article",{className:"folio-proposal"+(v===0?" is-lead":"")+(s.status==="delivered"?" is-done":""),children:[t("div",{className:"folio-proposal-meta",children:[t("span",{className:"folio-mono",children:["0",v+1]}),o("span",{"aria-hidden":"true",children:"·"}),o(_,{tone:zo[s.category][1],children:zo[s.category][0]}),o("span",{children:Mo[s.recommendedFormat]||s.recommendedFormat}),o("span",{className:"folio-spacer"}),s.status==="delivered"?o(_,{tone:"pine",children:"已出稿"}):o("span",{className:"folio-muted",children:s.dateKey})]}),o("h2",{className:"folio-proposal-title",children:s.title}),o("p",{className:"folio-proposal-angle",children:s.sharpAngle}),s.whyNow&&t("p",{className:"folio-proposal-now",children:[o("span",{children:"为什么是现在"}),s.whyNow]}),s.deepReadHighlights?.length>0&&o("ul",{className:"folio-highlights",children:s.deepReadHighlights.slice(0,3).map((k,d)=>t("li",{children:[t("span",{className:"folio-mono",children:["0",d+1]}),k]},d))}),t("div",{className:"folio-signals",children:[s.signalItemIds.map(k=>{let d=b.get(k);return d?t("button",{type:"button",className:"folio-signal",onClick:()=>i(d),children:[o("span",{children:d.platform}),o("b",{children:d.title})]},k):null}),s.sourceUrl&&t("a",{className:"folio-src",href:s.sourceUrl,target:"_blank",rel:"noopener noreferrer",children:[w.link," 原文"]})]}),t("div",{className:"folio-proposal-actions",children:[s.status==="delivered"&&s.deliverableId?t("button",{type:"button",className:"folio-btn is-pine",onClick:()=>r("open-deliverable",{id:s.deliverableId}),children:["打开成稿 ",w.arrow]}):t("button",{type:"button",className:"folio-btn is-verm",onClick:()=>r("deliver",{title:s.title,proposalId:s.id}),children:["写 X 串推 ",w.arrow]}),o("button",{type:"button",className:"folio-btn is-line",onClick:()=>r("opinion",{title:s.title,proposalId:s.id}),children:"加观点"}),s.status!=="delivered"&&o("button",{type:"button",className:"folio-btn is-quiet",onClick:async()=>{await l({op:"proposal",id:s.id,action:"reject",reason:"too_generic"}),n("换掉了这条选题"),a()},children:"换掉"})]})]},s.id))})]})}function Eo({data:e,api:l,talk:r,toast:i,refresh:a,focusId:n}){let f=e.deliverables,[u,c]=(0,M.useState)(n||f[0]?.id||""),[b,p]=(0,M.useState)(!1),[s,v]=(0,M.useState)(""),[k,d]=(0,M.useState)(!1),[C,F]=(0,M.useState)(!1),g=f.find(x=>x.id===u)||f[0],E=g&&g.formats[g.activeFormat]||"",T=async()=>{g&&(await l({op:"deliverable",id:g.id,body:s,activeFormat:g.activeFormat,note:"页面上手改"}),p(!1),i("正文已保存"),a())};return t("section",{className:"folio-view is-studio",children:[o(J,{eyebrow:"Created",title:"成品台",sub:t("span",{className:"folio-mono",children:[f.length," 篇 · ",e.stats.published," 已发布"]}),actions:t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>r("deliver"),children:[w.spark," 写新稿"]})}),f.length===0?o(W,{title:"还没有成稿",hint:"从「今日选题」点一篇进去，让 Agent 写成 X 串推，或者直接说一个题目。",children:o("button",{type:"button",className:"folio-btn is-dark",onClick:()=>r("deliver"),children:"写第一篇"})}):t("div",{className:"folio-studio",children:[o("aside",{className:"folio-studio-list",children:f.map(x=>t("button",{type:"button",className:"folio-studio-row"+(x.id===g?.id?" is-on":""),onClick:()=>{c(x.id),p(!1)},children:[o("span",{className:"folio-studio-title",children:x.title}),t("span",{className:"folio-studio-meta",children:[o("span",{children:Mo[x.activeFormat]}),o("span",{children:x.status==="published"?"已发布":"待发"}),o(q,{iso:x.updatedAt})]})]},x.id))}),g&&t("article",{className:"folio-manuscript",children:[t("header",{className:"folio-manuscript-head",children:[o("span",{className:"folio-label",children:"X 串推"}),t("div",{className:"folio-manuscript-tools",children:[t("button",{type:"button",className:"folio-btn is-quiet",onClick:async()=>{let x=await R(E);i(x?"正文已复制":"复制失败，请手动选择")},children:[w.copy," 复制"]}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>{p(!0),v(E)},children:"编辑"}),g.status==="published"?o(_,{tone:"pine",children:"已发布"}):o("button",{type:"button",className:"folio-btn is-line",onClick:()=>d(!0),children:"记录发布"}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>F(!0),children:"记效果"})]})]}),g.hooks?.length>0&&t("div",{className:"folio-hooks",children:[o("span",{className:"folio-label",children:"开头"}),g.hooks.map(x=>t("button",{type:"button",className:"folio-hook"+(g.selectedHookId===x.id?" is-on":""),onClick:async()=>{await l({op:"deliverable",id:g.id,selectedHookId:x.id}),a()},children:[o("b",{children:x.label}),o("span",{children:x.text})]},x.id))]}),o("div",{className:"folio-paper",children:b?t(P,{children:[o("textarea",{className:"folio-editor",value:s,onChange:x=>v(x.target.value),spellCheck:!1}),t("div",{className:"folio-editor-actions",children:[o("button",{type:"button",className:"folio-btn is-dark",onClick:T,children:"保存"}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>p(!1),children:"取消"})]})]}):E?o(Co,{text:E}):o(W,{title:"还没有正文",hint:"让 Agent 写成 X 串推，事实仍引用同一批资料。",children:o("button",{type:"button",className:"folio-btn is-line",onClick:()=>r("deliver",{title:g.title}),children:"让 Agent 补写"})})}),g.factAnchors?.length>0&&t("div",{className:"folio-anchors",children:[o("span",{className:"folio-label",children:"事实锚点"}),o("ol",{children:g.factAnchors.map(x=>t("li",{children:[o("span",{children:x.claim}),x.sourceUrl?o("a",{href:x.sourceUrl,target:"_blank",rel:"noopener noreferrer",children:x.sourceTitle||"来源"}):o("em",{children:x.sourceTitle})]},x.index))})]}),t("footer",{className:"folio-manuscript-foot",children:[o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>r("polish",{title:g.title,note:"开头更短，删掉形容词"}),children:"让 Agent 润色"}),t("span",{className:"folio-muted",children:["人工投入约 ",g.humanMinutes||0," 分钟"]})]})]})]}),k&&g&&o(te,{title:g.title,onClose:()=>d(!1),onSave:async({channel:x,url:z})=>{await l({op:"deliverable",id:g.id,status:"published",publishedChannel:x,publishedUrl:z}),d(!1),i("已记下发布"),a()}}),C&&g&&o(ae,{title:g.title,onClose:()=>F(!1),onSave:async x=>{await l({op:"reward",deliverableId:g.id,...x}),F(!1),i("效果已记下"),a()}})]})}function Ao({data:e,api:l,openItem:r,talk:i,toast:a,refresh:n}){let[f,u]=(0,M.useState)(""),[c,b]=(0,M.useState)("current"),p=(0,M.useMemo)(()=>{let s=f.trim().toLowerCase();return e.items.filter(v=>c==="review"&&v.freshnessStatus!=="review_needed"||c==="current"&&v.freshnessStatus==="superseded"||c==="superseded"&&v.freshnessStatus!=="superseded"?!1:s?v.title.toLowerCase().includes(s)||v.summary.toLowerCase().includes(s)||v.tags.some(k=>k.toLowerCase().includes(s))||v.platform.toLowerCase().includes(s):!0)},[e.items,f,c]);return t("section",{className:"folio-view",children:[o(J,{eyebrow:"Following",title:"关注分类",sub:t("span",{className:"folio-mono",children:[e.items.length," 条资料 · ",e.stats.review," 条待复核"]}),actions:t(P,{children:[o("button",{type:"button",className:"folio-btn is-ghost",onClick:()=>i("audit"),children:"巡检过时"}),t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>i("capture"),children:[w.plus," 收录"]})]})}),t("div",{className:"folio-filterbar",children:[o("input",{className:"folio-input",value:f,onChange:s=>u(s.target.value),placeholder:"搜标题、摘要、标签、平台","aria-label":"搜索资料"}),o("div",{className:"folio-segment",children:[["current","现行"],["review","待复核"],["superseded","已过时"],["all","全部"]].map(([s,v])=>o("button",{type:"button",className:"folio-segment-btn"+(c===s?" is-on":""),onClick:()=>b(s),children:v},s))})]}),p.length===0?o(W,{title:f?"没有匹配的资料":"资料库还是空的",hint:"贴一条链接，或者把一段文字、逐字稿收进来；Agent 会写摘要、要点和标签。",children:t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>i("capture"),children:[w.plus," 收录第一条"]})}):o("ol",{className:"folio-items",children:p.map(s=>{let[v,k]=Io[s.freshnessStatus]||Io.current;return t("li",{className:"folio-item",children:[t("button",{type:"button",className:"folio-item-main",onClick:()=>r(s),children:[t("span",{className:"folio-item-meta",children:[o("span",{children:s.platform}),o(q,{iso:s.createdAt}),s.isPinned&&o("span",{className:"folio-pin",children:w.pin})]}),o("span",{className:"folio-item-title",children:s.title}),o("span",{className:"folio-item-summary",children:s.summary||"还没有摘要"}),t("span",{className:"folio-item-tags",children:[o(_,{tone:k,children:v}),s.readStatus==="absorbed"?o(_,{children:"已读"}):null,s.tags.slice(0,4).map(d=>o(_,{tone:"plain",children:d},d))]})]}),o("button",{type:"button",className:"folio-check","aria-label":s.readStatus==="absorbed"?"标为未读":"标为已读","data-on":s.readStatus==="absorbed"?"yes":"no",onClick:async()=>{await l({op:"update-item",id:s.id,patch:{readStatus:s.readStatus==="absorbed"?"later":"absorbed"}}),n()},children:w.check})]},s.id)})})]})}function jo({data:e,api:l,talk:r,openItem:i,toast:a,refresh:n}){let f=e.evolution.filter(p=>p.status==="proposed"),u=e.evolution.filter(p=>p.status!=="proposed"),c=(0,M.useMemo)(()=>new Map(e.items.map(p=>[p.id,p])),[e.items]),b=async(p,s)=>{await l({op:"evolution",action:s?"accept":"dismiss",id:p.id}),a(s?"已接受：旧知识退场":"已保留旧结论"),n()};return t("section",{className:"folio-view",children:[o(J,{eyebrow:"Evolution",title:"演进",sub:t("span",{className:"folio-mono",children:[f.length," 条待定 · 已过时 ",e.stats.superseded]}),actions:t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>r("audit"),children:[w.spark," 让 Agent 巡检"]})}),f.length===0?o(W,{title:"没有待定的演进",hint:"当新资料推翻旧结论时，Agent 会先记一条提案，由你决定要不要让旧知识退场。"}):o("div",{className:"folio-evolve-list",children:f.map(p=>t("article",{className:"folio-evolve",children:[t("div",{className:"folio-evolve-head",children:[o(_,{tone:"ochre",children:"待定"}),o(q,{iso:p.createdAt})]}),o("p",{className:"folio-evolve-title",children:p.oldTitle}),p.newTitle&&t("p",{className:"folio-evolve-new",children:["被《",p.newTitle,"》替代"]}),o("p",{className:"folio-evolve-reason",children:p.reason}),t("div",{className:"folio-proposal-actions",children:[t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>b(p,!0),children:[w.check," 接受演进"]}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>b(p,!1),children:"保留旧结论"}),c.get(p.oldItemId)&&o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>i(c.get(p.oldItemId)),children:"看旧条目"})]})]},p.id))}),u.length>0&&t("div",{className:"folio-timeline",children:[o("span",{className:"folio-label",children:"演进记录"}),o("ol",{children:u.slice(0,12).map(p=>t("li",{"data-status":p.status,children:[o("span",{className:"folio-mono",children:p.status==="accepted"?"换代":"保留"}),t("span",{children:[p.oldTitle,p.newTitle?` → ${p.newTitle}`:""]}),o(q,{iso:p.updatedAt})]},p.id))})]})]})}function To({data:e,talk:l,openItem:r}){let i=e.stats;return t("section",{className:"folio-view",children:[o(J,{eyebrow:"Impact",title:"复盘",sub:t("span",{className:"folio-mono",children:["最近 ",e.rewards.length," 条效果记录"]}),actions:t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>l("impact"),children:[w.spark," 让 Agent 复盘"]})}),t("div",{className:"folio-stats",children:[o(H,{label:"资料",value:i.items,hint:`近七天 +${i.recentItems}`}),o(H,{label:"成稿",value:i.deliverables,hint:`已发布 ${i.published}`}),o(H,{label:"播放/阅读",value:i.views,hint:"用户自报数据"}),o(H,{label:"线索",value:i.leads,hint:"咨询或转化"}),o(H,{label:"杠杆",value:i.leverage||"—",hint:"效果 / 人工分钟",tone:"verm"})]}),e.rewards.length===0?o(W,{title:"还没有效果数据",hint:"成稿发布后，把播放、互动、增粉和线索记进来，复盘才有依据。"}):t("table",{className:"folio-table",children:[o("thead",{children:t("tr",{children:[o("th",{children:"成稿"}),o("th",{children:"渠道"}),o("th",{children:"播放"}),o("th",{children:"互动"}),o("th",{children:"增粉"}),o("th",{children:"线索"}),o("th",{children:"日期"})]})}),o("tbody",{children:e.rewards.map(a=>t("tr",{children:[o("td",{children:a.deliverableTitle}),o("td",{children:a.channel}),o("td",{className:"folio-mono",children:a.views||"—"}),o("td",{className:"folio-mono",children:a.engagements||"—"}),o("td",{className:"folio-mono",children:a.newFollowers||"—"}),o("td",{className:"folio-mono",children:a.leads||"—"}),o("td",{children:o(q,{iso:a.loggedAt})})]},a.id))})]}),e.deliverables.filter(a=>a.status!=="published").length>0&&o("div",{className:"folio-note",children:t("p",{children:[e.deliverables.filter(a=>a.status!=="published").length," 篇成稿还没标发布。发布后在成品台点「记录发布」，效果数据才挂得上。"]})})]})}function Lo({tools:e}){return t("div",{className:"folio-connect",children:[o("p",{children:"知流 Folio 的工具在任何对话里都能用。直接说人话，Agent 自己会选："}),o("ul",{className:"folio-tool-list",children:e.map(l=>t("li",{children:[o("code",{children:l.name}),o("span",{children:l.hint})]},l.name))}),t("p",{className:"folio-muted",children:["数据在本机 ",o("code",{children:"~/.dsh/zhiliu-folio"}),"，不上传。"]})]})}function J({eyebrow:e,title:l,sub:r,actions:i}){return t("header",{className:"folio-view-head",children:[t("div",{className:"folio-view-title",children:[o("span",{className:"folio-eyebrow",children:e}),o("h1",{children:l}),r&&o("div",{className:"folio-view-sub",children:r})]}),i&&o("div",{className:"folio-view-actions",children:i})]})}function te({title:e,onClose:l,onSave:r}){let[i,a]=(0,M.useState)("X"),[n,f]=(0,M.useState)("");return t(qo,{title:"记录发布",hint:e,onClose:l,children:[t("label",{className:"folio-field",children:[o("span",{children:"渠道"}),o("input",{className:"folio-input",value:i,onChange:u=>a(u.target.value),placeholder:"X"})]}),t("label",{className:"folio-field",children:[o("span",{children:"链接（可选）"}),o("input",{className:"folio-input",value:n,onChange:u=>f(u.target.value),placeholder:"https://"})]}),t("div",{className:"folio-modal-actions",children:[o("button",{type:"button",className:"folio-btn is-dark",onClick:()=>r({channel:i,url:n}),children:"记下"}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:l,children:"取消"})]})]})}function ae({title:e,onClose:l,onSave:r}){let[i,a]=(0,M.useState)({channel:"",views:"",engagements:"",newFollowers:"",leads:"",note:""}),n=u=>c=>a({...i,[u]:c.target.value}),f=u=>i[u]===""?void 0:Number(i[u]);return t(qo,{title:"记录效果",hint:e,onClose:l,children:[t("div",{className:"folio-grid-2",children:[t("label",{className:"folio-field",children:[o("span",{children:"渠道"}),o("input",{className:"folio-input",value:i.channel,onChange:n("channel"),placeholder:"X"})]}),t("label",{className:"folio-field",children:[o("span",{children:"播放/阅读"}),o("input",{className:"folio-input",inputMode:"numeric",value:i.views,onChange:n("views")})]}),t("label",{className:"folio-field",children:[o("span",{children:"互动"}),o("input",{className:"folio-input",inputMode:"numeric",value:i.engagements,onChange:n("engagements")})]}),t("label",{className:"folio-field",children:[o("span",{children:"新增关注"}),o("input",{className:"folio-input",inputMode:"numeric",value:i.newFollowers,onChange:n("newFollowers")})]}),t("label",{className:"folio-field",children:[o("span",{children:"线索"}),o("input",{className:"folio-input",inputMode:"numeric",value:i.leads,onChange:n("leads")})]})]}),t("label",{className:"folio-field",children:[o("span",{children:"数据口径（可选）"}),o("input",{className:"folio-input",value:i.note,onChange:n("note"),placeholder:"例如：发布 48 小时数据"})]}),t("div",{className:"folio-modal-actions",children:[o("button",{type:"button",className:"folio-btn is-dark",onClick:()=>r({channel:i.channel,views:f("views"),engagements:f("engagements"),newFollowers:f("newFollowers"),leads:f("leads"),note:i.note}),children:"记下"}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:l,children:"取消"})]})]})}function qo({title:e,hint:l,children:r,onClose:i}){return o(G,{title:e,hint:l,onClose:i,children:r})}var co="zhiliu-folio",le=["slots","remote","uiWorkspace"],_o=[["proposals","今日选题"],["studio","成品台"],["following","关注分类"],["evolution","演进"],["impact","复盘"]],re=[{name:"folio_capture",hint:"读原文后收进资料库：摘要、要点、标签、平台与指标"},{name:"folio_search",hint:"按关键词、标签、平台、演进状态找资料"},{name:"folio_read",hint:"读一条资料的正文、指标与演进关系"},{name:"folio_update",hint:"改标签、阅读状态、追踪频率、置顶与指标"},{name:"folio_evolve",hint:"新资料替代旧结论：提案、接受或保留"},{name:"folio_propose",hint:"一天最多三条选题，绑定资料库条目"},{name:"folio_deliverable",hint:"写 X 串推、改正文、记录发布"},{name:"folio_reward",hint:"记录播放、互动、增粉与线索"},{name:"folio_persona",hint:"保存定位、受众、语气与常写方向"},{name:"folio_status",hint:"总览：统计、待定选题与最近资料"}],Po={capture:e=>e.url?`把这条链接收进知流 Folio：先读原文，再写摘要、要点和标签。${e.url}`:"我要收一条资料进知流 Folio，先问我贴链接还是给原文。",refresh:()=>"看一下知流 Folio 的资料库，按我的定位换一批今天可写的选题（最多三条：两条主线加一条探索），每条绑定资料库条目并写清切入角度和为什么是现在。",deliver:e=>e.title?`把选题《${e.title}》写成 X 串推（thread）：开头两行给钩子，全文 5–8 条、每条不超过 280 字，事实只引用资料库里已有的条目，开头给两个可选版本。`:"从知流 Folio 里挑一条值得写的选题，帮我写成 X 串推。先问我写哪条，或者你先给建议。",opinion:e=>`我想在《${e.title}》里加一个自己的观点，先问我的看法，再把它融进成稿。`,polish:e=>`把《${e.title}》的成稿润色一下：${e.note||"更短、更具体，删掉形容词"}。事实不要改。`,audit:()=>"巡检知流 Folio 里可能过时的知识：找出被新资料推翻的条目，逐条说明理由，先用 folio_evolve 提提案，不要直接接受。",impact:()=>"看一下知流 Folio 的效果数据，告诉我哪类选题更值得继续做，并给出下一周的三条选题建议。",taste:()=>"帮我建立创作者设定：问我定位、受众、变现目标、语气和常写方向，然后保存到知流 Folio。",connect:()=>"告诉我怎么用 Agent 操作知流 Folio：有哪些工具、分别在什么时候用。",auditItem:e=>`判断《${e.title}》这条资料是不是已经过时：给我依据，觉得过时就先用 folio_evolve 提一条提案。`};function ne(e){return async function(r){let i;try{i=await e.remote[B].request(r)}catch(n){throw Object.assign(new Error(n?.message||"连接中断，请稍后再试。"),{code:n?.code||"transport"})}let a=i?.ok?i?.value?.error:i?.value?.error??i?.error??{};if(!i?.ok||a)throw Object.assign(new Error(a?.message||"操作没完成，再试一次。"),{code:a?.code||"unavailable"});return i.value}}var X={tab:"proposals",listeners:new Set};function Wo(){let[e,l]=(0,m.useState)(X.tab);return(0,m.useEffect)(()=>{let r=()=>l(X.tab);return X.listeners.add(r),()=>X.listeners.delete(r)},[]),[e,r=>{X.tab=r;for(let i of X.listeners)i()}]}function Oo(){let e=document.querySelector("[data-conversation-content]")?.dataset.conversationSession||"";return!!e&&e===io()}function se({ctx:e,request:l}){let[r,i]=Wo(),a=()=>{Ho(e,l).catch(()=>{})};return t("nav",{className:"folio-wb-header","aria-label":"知流 Folio",children:[t("span",{className:"folio-wb-brand",children:[o(D,{size:16}),t("b",{children:["知流 ",o("i",{children:"Folio"})]})]}),o("span",{className:"folio-wb-rule","aria-hidden":"true"}),o("div",{className:"folio-wb-pages",role:"tablist","aria-label":"工作台页面",children:_o.map(([n,f])=>o("button",{type:"button",role:"tab","aria-selected":r===n,className:r===n?"is-on":"",onClick:()=>i(n),children:f},n))}),o("span",{className:"folio-wb-spacer"}),t("button",{type:"button",className:"folio-wb-new",onClick:a,children:[w.plus,"新对话"]})]})}function fe(e,l){let r=null,i=()=>{Oo()?r||(r=e.slots.inject("conversation.header.leading",()=>e.slots.register({name:"conversation.header.leading",priority:-30},()=>o(se,{ctx:e,request:l})))):r&&(r(),r=null)},a=new MutationObserver(i);a.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-conversation-session"]});let n=setInterval(i,700);return i(),()=>{a.disconnect(),clearInterval(n),r?.()}}var uo="dsh.folio.session",mo="dsh.folio.workspace";function io(){try{return localStorage.getItem(uo)||""}catch{return""}}function $o(e){try{e?localStorage.setItem(uo,e):localStorage.removeItem(uo)}catch{}}function po(){try{return localStorage.getItem(mo)||""}catch{return""}}function bo(e){try{e?localStorage.setItem(mo,e):localStorage.removeItem(mo)}catch{}}function Bo(e){return typeof e=="string"?e:e?.value?.sessionId||e?.sessionId||""}async function Do(e,l){let r=e.uiWorkspace||e.get?.("uiWorkspace");if(!r?.openSession)throw new Error("这个版本的 DSH 不能从插件打开会话。");let i=await l({op:"native-open"});i?.workspaceId&&bo(i.workspaceId);let a=Bo(i);if(!a)throw new Error("没能打开对话。");return $o(a),r.openSession(a),a}async function Ho(e,l){let r=e.uiWorkspace||e.get?.("uiWorkspace");if(!r?.openSession)throw new Error("这个版本的 DSH 不能从插件打开会话。");let i=await l({op:"native-new"});i?.workspaceId&&bo(i.workspaceId);let a=Bo(i);if(!a)throw new Error("没能新建对话。");return $o(a),r.openSession(a),a}function Ro({request:e,ctx:l,inFrame:r=!1}){let[i,a]=(0,m.useState)(null),[n,f]=Wo(),[u,c]=(0,m.useState)(!1),[b,p]=(0,m.useState)(""),[s,v]=(0,m.useState)(""),[k,d]=(0,m.useState)(!1),[C,F]=(0,m.useState)(!1),[g,E]=(0,m.useState)(null),[T,x]=(0,m.useState)(""),z=(0,m.useRef)(null),I=(0,m.useCallback)(async()=>{try{let h=await e({op:"snapshot"});a(h),p("")}catch(h){p(h.message)}},[e]);(0,m.useEffect)(()=>{I()},[I]),(0,m.useEffect)(()=>{let h=setInterval(()=>{document.hidden||I()},6e3);return()=>clearInterval(h)},[I]),(0,m.useEffect)(()=>{let h=A=>{(A.metaKey||A.ctrlKey)&&A.key.toLowerCase()==="k"&&(A.preventDefault(),d(!0))};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[]),(0,m.useEffect)(()=>()=>clearTimeout(z.current),[]);let S=(0,m.useCallback)(h=>{v(h),clearTimeout(z.current),z.current=setTimeout(()=>v(""),2600)},[]),L=(0,m.useCallback)(async h=>{c(!0);try{let A=await e(h);return A?.snapshot&&a(A.snapshot),A}finally{c(!1)}},[e]),N=(0,m.useCallback)((h,A={})=>{if(h==="open-deliverable"){x(A.id||""),f("studio");return}let j=(Po[h]||Po.connect)(A);try{if(putInComposer(l,io(),j)==="skipped")throw new Error("先打开知流 Folio 的对话。");S("已写进左边输入框，回车发送");return}catch(O){R(j).then(K=>S(K?"输入框未就绪，提示词已复制":O.message||"输入框未就绪"))}},[l,S]),xo=(0,m.useCallback)(()=>{Ho(l,e).catch(h=>S(h.message||"新建对话失败"))},[l,e,S]),Q=(0,m.useMemo)(()=>_o.map(([h,A])=>({id:h,label:A,count:h==="proposals"?(i?.proposals||[]).filter(j=>j.status==="pending").length||0:h==="studio"?(i?.deliverables||[]).length||0:h==="following"?(i?.items||[]).length||0:h==="evolution"?(i?.evolution||[]).filter(j=>j.status==="proposed").length||0:(i?.rewards||[]).length||0})),[i]);return b&&!i?o("div",{className:"folio-root",children:t("div",{className:"folio-error",children:[o("p",{children:"知流 Folio 暂时打不开。"}),o("p",{className:"folio-muted",children:b}),o("button",{type:"button",className:"folio-btn is-dark",onClick:I,children:"重试"})]})}):i?t("div",{className:`folio-root${r?" is-framed":""}`,children:[t("header",{className:"folio-top",children:[t("div",{className:"folio-brand",children:[o("span",{className:"folio-brand-mark",children:o(D,{size:17})}),t("span",{className:"folio-brand-name",children:["知流 ",o("em",{children:"Folio"})]}),o("span",{className:"folio-brand-sub",children:"个人资讯智囊 · 知识演进"})]}),t("div",{className:"folio-top-actions",children:[i.items.some(h=>h.example)&&o("button",{type:"button",className:"folio-btn is-quiet",onClick:async()=>{await L({op:"clear-example"}),S("示例数据已清空")},children:"清空示例"}),o("button",{type:"button",className:"folio-icon-btn",onClick:()=>F(!0),"aria-label":"接入说明",children:"?"}),t("button",{type:"button",className:"folio-btn is-dark",onClick:()=>d(!0),children:[w.plus," 收录 ",o("kbd",{children:"⌘K"})]})]})]}),t("nav",{className:"folio-tabs","aria-label":"工作台栏目",children:[Q.map(h=>t("button",{type:"button",className:"folio-tab"+(n===h.id?" is-on":""),"aria-current":n===h.id?"page":void 0,onClick:()=>f(h.id),children:[o("span",{children:h.label}),o("span",{className:"folio-tab-count",children:h.count})]},h.id)),o("span",{className:"folio-tabs-rule","aria-hidden":"true"}),o("span",{className:"folio-tabs-note",children:u?"同步中…":"本机 · 不上传"})]}),t("main",{className:"folio-main",children:[n==="proposals"&&o(Fo,{data:i,api:L,talk:N,openItem:E,refresh:I,toast:S}),n==="studio"&&o(Eo,{data:i,api:L,talk:N,toast:S,refresh:I,focusId:T}),n==="following"&&o(Ao,{data:i,api:L,talk:N,openItem:E,refresh:I,toast:S}),n==="evolution"&&o(jo,{data:i,api:L,talk:N,openItem:E,refresh:I,toast:S}),n==="impact"&&o(To,{data:i,talk:N,openItem:E})]}),k&&o(pe,{onClose:()=>d(!1),onToast:S,onSaved:I,onAskAgent:h=>{d(!1),N("capture",{url:h})},request:e}),C&&t(G,{title:"接入",hint:"Agent 怎么操作知流 Folio",onClose:()=>F(!1),width:560,children:[o(Lo,{tools:re}),o("div",{className:"folio-modal-actions",children:o("button",{type:"button",className:"folio-btn is-dark",onClick:()=>{F(!1),N("connect")},children:"让 Agent 讲一遍"})})]}),g&&o(de,{item:g,data:i,api:L,talk:N,onClose:()=>E(null),onToast:S,refresh:I}),s&&o("div",{className:"folio-toast",role:"status",children:s})]}):t("div",{className:"folio-root is-loading",children:[o(ro,{label:"正在读资料库"}),o("p",{children:"正在读资料库…"})]})}function pe({request:e,onClose:l,onToast:r,onSaved:i,onAskAgent:a}){let[n,f]=(0,m.useState)(""),[u,c]=(0,m.useState)(""),[b,p]=(0,m.useState)(""),[s,v]=(0,m.useState)(!1),k=(0,m.useRef)(null);(0,m.useEffect)(()=>{k.current?.focus()},[]);let d=async C=>{if(!s){if(!n.trim()&&!b.trim()&&!u.trim()){r("至少给链接、标题或一段文字");return}v(!0);try{let F=await e({op:"capture",url:n.trim(),title:u.trim(),text:b.trim()});i(),r(F.duplicate?"这条链接已经在资料库里":"已收进资料库"),C&&n.trim()?a(n.trim()):l()}catch(F){r(F.message)}finally{v(!1)}}};return t(G,{title:"收录一条资料",hint:"链接、原文或一段笔记都行。摘要与要点可以留给 Agent 读完后补。",onClose:l,width:620,children:[t("label",{className:"folio-field",children:[o("span",{children:"链接"}),o("input",{ref:k,className:"folio-input",value:n,onChange:C=>f(C.target.value),placeholder:"https://",spellCheck:!1})]}),t("label",{className:"folio-field",children:[o("span",{children:"标题（可选）"}),o("input",{className:"folio-input",value:u,onChange:C=>c(C.target.value),placeholder:"先留空，让 Agent 读完再取"})]}),t("label",{className:"folio-field",children:[o("span",{children:"正文或笔记（可选）"}),o("textarea",{className:"folio-input folio-textarea",value:b,onChange:C=>p(C.target.value),placeholder:"贴原文、逐字稿，或你自己的一段想法"})]}),t("div",{className:"folio-modal-actions",children:[o("button",{type:"button",className:"folio-btn is-dark",disabled:s,onClick:()=>d(!0),children:s?"收集中…":"收下并让 Agent 精读"}),o("button",{type:"button",className:"folio-btn is-line",disabled:s,onClick:()=>d(!1),children:"只收下"}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:l,children:"取消"})]})]})}function de({item:e,data:l,api:r,talk:i,onClose:a,onToast:n,refresh:f}){let[u,c]=(0,m.useState)(""),[b,p]=(0,m.useState)(!1),s=l.evolution.filter(d=>d.oldItemId===e.id||d.newItemId===e.id),v=l.items.find(d=>d.id===e.supersededById),k=async d=>{await r({op:"update-item",id:e.id,patch:d}),f()};return t(No,{onClose:a,label:e.title,children:[t("header",{className:"folio-detail-head",children:[t("span",{className:"folio-item-meta",children:[o("span",{children:e.platform}),o(q,{iso:e.createdAt}),e.example&&o("span",{className:"folio-chip is-plain",children:"示例"})]}),o("h2",{children:e.title}),t("div",{className:"folio-detail-actions",children:[e.url&&t("a",{className:"folio-btn is-line",href:e.url,target:"_blank",rel:"noopener noreferrer",children:[w.link," 原文"]}),t("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>k({isPinned:!e.isPinned}),children:[w.pin," ",e.isPinned?"取消置顶":"置顶"]}),o("button",{type:"button",className:"folio-icon-btn",onClick:a,"aria-label":"关闭",children:w.close})]})]}),t("div",{className:"folio-detail-body",children:[e.summary&&o("p",{className:"folio-detail-summary",children:e.summary}),e.keyTakeaways.length>0&&o("ul",{className:"folio-highlights",children:e.keyTakeaways.map((d,C)=>t("li",{children:[t("span",{className:"folio-mono",children:["0",C+1]}),d]},C))}),t("div",{className:"folio-detail-row",children:[o("span",{className:"folio-label",children:"状态"}),t("div",{className:"folio-detail-buttons",children:[o("button",{type:"button",className:"folio-pill"+(e.readStatus==="absorbed"?" is-on":""),onClick:()=>k({readStatus:e.readStatus==="absorbed"?"later":"absorbed"}),children:e.readStatus==="absorbed"?"已读":"标为已读"}),t("select",{className:"folio-select",value:e.watchFrequency,onChange:d=>k({watchFrequency:d.target.value}),"aria-label":"追踪频率",children:[o("option",{value:"none",children:"不追踪"}),o("option",{value:"daily",children:"每天"}),o("option",{value:"weekly",children:"每周"}),o("option",{value:"monthly",children:"每月"})]})]})]}),t("div",{className:"folio-detail-row",children:[o("span",{className:"folio-label",children:"标签"}),t("div",{className:"folio-detail-buttons is-wrap",children:[e.tags.map(d=>o("span",{className:"folio-chip is-plain",children:d},d)),o("input",{className:"folio-inline-input",value:u,placeholder:"加标签",onChange:d=>c(d.target.value),onKeyDown:async d=>{d.key!=="Enter"||!u.trim()||(await k({tags:[...e.tags,u.trim()]}),c(""))}})]})]}),e.metrics&&Object.keys(e.metrics).length>0&&t("div",{className:"folio-detail-row",children:[o("span",{className:"folio-label",children:"指标"}),t("div",{className:"folio-metrics",children:[Object.entries(e.metrics).filter(([,d])=>typeof d=="number").map(([d,C])=>t("span",{children:[o("em",{children:d}),o("b",{className:"folio-mono",children:C})]},d)),e.metrics.lastCheckedAt&&t("small",{children:["更新于 ",o(q,{iso:e.metrics.lastCheckedAt})]})]})]}),s.length>0&&t("div",{className:"folio-detail-row",children:[o("span",{className:"folio-label",children:"演进"}),o("ul",{className:"folio-lineage",children:s.map(d=>t("li",{"data-status":d.status,children:[d.status==="accepted"?"已换代":d.status==="proposed"?"待定":"已保留"," · ",d.oldTitle,d.newTitle?` → ${d.newTitle}`:"",d.reason&&o("p",{children:d.reason})]},d.id))})]}),e.freshnessStatus!=="current"&&o("p",{className:"folio-note-inline",children:e.freshnessStatus==="superseded"?`这条已经过时${v?`，现行版本是《${v.title}》`:""}。`:e.freshnessNote||"等待复核这条是否已被新资料替代。"}),e.fullContent&&t("details",{className:"folio-fulltext",children:[t("summary",{children:["正文/逐字稿 · ",e.fullContent.length," 字符"]}),o("div",{className:"folio-fulltext-body",children:e.fullContent.slice(0,2e4)})]})]}),t("footer",{className:"folio-detail-foot",children:[t("button",{type:"button",className:"folio-btn is-line",onClick:()=>i("auditItem",{title:e.title}),children:[w.spark," 判断是否过时"]}),t("button",{type:"button",className:"folio-btn is-quiet",onClick:async()=>{let d=await R(e.url||e.title);n(d?"已复制":"复制失败")},children:[w.copy," 复制"]}),o("span",{className:"folio-spacer"}),b?t(P,{children:[o("button",{type:"button",className:"folio-btn is-verm",onClick:async()=>{await r({op:"delete-item",id:e.id}),n("已从资料库移除"),a(),f()},children:"确认删除"}),o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>p(!1),children:"取消"})]}):o("button",{type:"button",className:"folio-btn is-quiet",onClick:()=>p(!0),children:"删除"})]})]})}function ce({frame:e}){let l=(0,m.useRef)(null),r=n=>{n.button===0&&(n.preventDefault(),l.current={x:n.clientX,width:e.current?.getBoundingClientRect().width||0,start:parseFloat(getComputedStyle(e.current).getPropertyValue("--folio-chat-width"))||50},n.currentTarget.setPointerCapture(n.pointerId))},i=n=>{let f=l.current;if(!f||!f.width)return;let u=Math.max(28,Math.min(72,f.start+(n.clientX-f.x)/f.width*100));e.current.style.setProperty("--folio-chat-width",u.toFixed(2)+"%");try{localStorage.setItem("dsh.folio.split",u.toFixed(2))}catch{}},a=()=>{l.current=null};return o("div",{className:"folio-splitter",role:"separator","aria-orientation":"vertical","aria-label":"调整对话和工作台的宽度",onPointerDown:r,onPointerMove:i,onPointerUp:a,onPointerCancel:a})}function ue({children:e,request:l,ctx:r}){let i=(0,m.useRef)(null),[,a]=(0,m.useState)(0),[n,f]=(0,m.useState)([]);return(0,m.useEffect)(()=>{let c=!0;return l({op:"skills"}).then(b=>{c&&Array.isArray(b?.skills)&&f(b.skills)}).catch(()=>{}),()=>{c=!1}},[l]),(0,m.useLayoutEffect)(()=>{let c=()=>a(s=>s+1),b=new MutationObserver(c);b.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-conversation-session"]});let p=setInterval(c,900);return()=>{b.disconnect(),clearInterval(p)}},[]),(0,m.useLayoutEffect)(()=>{let c="";try{c=localStorage.getItem("dsh.folio.split")||""}catch{}c&&i.current&&i.current.style.setProperty("--folio-chat-width",`${c}%`)},[]),Oo()?t("div",{ref:i,className:"folio-frame is-active","data-folio-shell":"",children:[t("div",{className:"folio-chat",children:[t("div",{className:"folio-chat-owner",children:[o("span",{className:"folio-chat-mark",children:o(D,{size:13})}),o("b",{children:"知流 Agent"}),o("span",{children:"资料库 · 选题 · 成稿"})]}),n.length>0&&t("div",{className:"folio-skill-bar","aria-label":"知流自带技能",children:[o("span",{className:"folio-skill-label",children:"自带技能"}),n.map(c=>t("button",{type:"button",className:"folio-skill-chip",title:c.description||"",onClick:()=>{let b="/"+c.name+" ";try{if(putInComposer(r,io(),b)==="skipped")throw new Error("输入框还没准备好")}catch{R(b)}},children:["/",c.name]},c.name))]}),e]}),o(ce,{frame:i}),o("aside",{className:"folio-side",children:o(Ro,{request:l,ctx:r,inFrame:!0})})]}):o("div",{ref:i,className:"folio-frame is-passive",children:e})}function me({ctx:e,request:l}){let[r,i]=(0,m.useState)(""),a=(0,m.useCallback)(()=>{i(""),Do(e,l).catch(n=>i(n.message||"打不开对话"))},[e,l]);return(0,m.useEffect)(()=>{a()},[a]),o("div",{className:"folio-entry",children:r?t(P,{children:[o("p",{children:"知流 Folio 暂时打不开。"}),o("p",{className:"folio-muted",children:r}),o("button",{type:"button",className:"folio-btn is-dark",onClick:a,children:"重试"})]}):t(P,{children:[o(ro,{label:"正在打开知流 Folio"}),o("p",{children:"正在打开知流 Folio…"})]})})}async function ho(e){let l=document.createElement("style");l.dataset.zhiliuFolio="true",l.textContent=yo,document.head.append(l),e.effect(()=>()=>l.remove());let r=await e.remote.$mount({package:ko,descriptors:wo}),i=e.inject(["remote."+B],a=>{let n=ne(a);a.effect(()=>{let f=null;return(async()=>{if(f)return;let c=po();if(!c)try{let b=await n({op:"native-status"});b?.workspaceId&&(bo(b.workspaceId),c=b.workspaceId)}catch{}c&&(f=So(a,{name:"zhiliu-folio",label:"知流 Folio",workspaceId:()=>po()||c,isOwned:b=>!!((a.workspaces||a.get?.("workspaces"))?.list?.getSnapshot?.()?.items||[]).find(v=>v.workspaceId===(po()||c))?.sessionIds?.includes(b),subscribe:b=>(a.workspaces||a.get?.("workspaces"))?.list?.subscribe?.(b)||(()=>{}),refresh:async()=>{},loaded:()=>!0}))})(),()=>{f?.(),f=null}}),a.slots.inject("conversation.hero.frame",()=>a.slots.register({name:"conversation.hero.frame",id:"zhiliu-folio:frame"},f=>o(ue,{...f,request:n,ctx:a}))),a.effect(()=>fe(a,n)),a.effect(()=>a.slots.inject("sidebar.panellist",()=>a.slots.register({name:"sidebar.panellist",id:co,label:"知流 Folio",order:44},()=>o(D,{size:17})))),a.effect(()=>a.slots.inject("main",()=>a.slots.register({name:"main",key:co},()=>o(me,{ctx:a,request:n}))))});try{await i}catch(a){throw console.error("ZHILIU_FOLIO_INSTALL_FAILED",a&&(a.stack||a.message||String(a))),await i.dispose?.(),await r?.(),a}return async()=>{await i.dispose?.(),await r?.()}}ho.inject=["slots","remote","layout","sessions","workspaces","uiWorkspace","conversation"];var be=ho,he=ho;

return module.exports;}});
