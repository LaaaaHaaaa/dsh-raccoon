// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var Ct=Object.create;var Ke=Object.defineProperty;var _t=Object.getOwnPropertyDescriptor;var Ot=Object.getOwnPropertyNames;var Mt=Object.getPrototypeOf,Rt=Object.prototype.hasOwnProperty;var It=(e,n)=>{for(var t in n)Ke(e,t,{get:n[t],enumerable:!0})},zn=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of Ot(n))!Rt.call(e,i)&&i!==t&&Ke(e,i,{get:()=>n[i],enumerable:!(r=_t(n,i))||r.enumerable});return e};var Pt=(e,n,t)=>(t=e!=null?Ct(Mt(e)):{},zn(n||!e||!e.__esModule?Ke(t,"default",{value:e,enumerable:!0}):t,e)),At=e=>zn(Ke({},"__esModule",{value:!0}),e);var vr={};It(vr,{apply:()=>gr,inject:()=>mr,name:()=>fr,resolveRequestUrl:()=>kt});module.exports=At(vr);var D=require("react");var He={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},Un={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function Qe(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?Un:He}function Ye(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var We=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
    @layer dpui.tokens, dpui.base, dpui.components;
    
    @layer dpui.tokens {
      /* --- src/tokens/generated/tokens.css --- */
      /* AUTO-GENERATED FROM src/tokens/tokens.json \u2014 DO NOT EDIT DIRECTLY */
      :where(:root, :host) {
        --dpui-dur-none: 0ms;
        --dpui-dur-instant: 80ms;
        --dpui-dur-feedback: 120ms;
        --dpui-dur-exit: 120ms;
        --dpui-dur-open: 250ms;
        --dpui-dur-slide: 220ms;
        --dpui-dur-bounce: 280ms;
        --dpui-ease: cubic-bezier(0.2, 0, 0, 1);
        --dpui-ease-settle: cubic-bezier(0.22, 1, 0.36, 1);
        --dpui-ease-glide: cubic-bezier(0.4, 0, 0.2, 1);
        --dpui-ease-spring: cubic-bezier(0.32, 0.72, 0, 1);
        --dpui-spring: cubic-bezier(0.32, 0.72, 0, 1);
        --dpui-dist-nudge: 4px;
        --dpui-dist-travel: 8px;
        --dpui-dist-switch-overshoot: 1px;
        --dpui-scale-dropdown: 0.97;
        --dpui-scale-dropdown-exit: 0.99;
        --dpui-scale-dialog: 0.96;
        --dpui-blur-enter: 3px;
        --dpui-layer-sticky: 10;
        --dpui-layer-popover: 10000;
        --dpui-layer-modal: 10100;
        --dpui-layer-tooltip: 10200;
        --dpui-control-h: 32px;
        --dpui-control-h-sm: 28px;
        --dpui-menu-row-h: 34px;
      }
    
      @media (pointer: coarse) {
        :where(:root, :host) {
          --dpui-control-h: 44px;
          --dpui-control-h-sm: 36px;
        }
      }
    
      :where(body, :host) {
        --dpui-font-mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
        --dpui-text: var(--dsw-alias-label-primary, #1f2328);
        --dpui-muted: var(--dsw-alias-label-secondary, #59636e);
        --dpui-subtle: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary, #76808c));
        --dpui-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, #8c959f));
        --dpui-accent: var(--dsw-alias-brand-primary, #2563eb);
        --dpui-success: var(--dsw-alias-state-success-primary, #16a34a);
        --dpui-warning: var(--dsw-alias-state-warn-primary, #d97706);
        --dpui-error: var(--dsw-alias-state-error-primary, #dc2626);
        --dpui-idle: var(--dsw-alias-state-idle-primary, #6b7280);
        --dpui-base: var(--dsw-alias-bg-base, #ffffff);
        --dpui-surface: var(--dsw-alias-bg-layer-1, #f6f8fa);
        --dpui-overlay: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-overlay, #ffffff));
        --dpui-sidebar: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-layer-1, #f6f8fa));
        --dpui-line: var(--dsw-alias-border-l1, rgba(31, 35, 40, 0.06));
        --dpui-on-accent: var(--dsw-alias-label-primary-foreground, #ffffff);
        --dpui-on-color: var(--dsw-alias-label-on-color, #ffffff);
        --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);
        --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));
        --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));
        --dpui-selected: var(--dsw-alias-bg-base, #ffffff);
        --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);
        --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));
        --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);
        --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);
        --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);
        --dpui-r-xs: var(--dsw-radius-xs, 4px);
        --dpui-r-sm: var(--dsw-radius-sm, 8px);
        --dpui-r-md: var(--dsw-radius-md, 12px);
        --dpui-r-lg: var(--dsw-radius-lg, 16px);
        --dpui-r-pill: 999px;
        --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));
        --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));
        --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));
        --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));
      }
    
      /* Re-evaluate --dpui-font-scale at [data-dpui="v2"] so subtree scaling works on :root, body, or UiRoot */
      :where([data-dpui="v2"]) {
        --dpui-fs-xs: calc(12px * var(--dpui-font-scale, 1));
        --dpui-fs-sm: calc(13px * var(--dpui-font-scale, 1));
        --dpui-fs-md: calc(14px * var(--dpui-font-scale, 1));
        --dpui-fs-lg: calc(15px * var(--dpui-font-scale, 1));
      }
    
      :where(body[data-ds-dark-theme], html[data-ds-dark-theme] body, html.dark body, body.dark) {
        --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));
        --dpui-card: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));
        --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
        --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-pill-shadow: none;
        --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));
        --dpui-switch-thumb: #ffffff;
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);
        --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);
        --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);
      }
    
      /* Explicit subtree theme override only when UiRoot forces a mode differing from document */
      :where([data-dpui="v2"][data-dpui-theme-force="light"]) {
        --dpui-track: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-card: var(--dsw-alias-bg-layer-1, #ffffff);
        --dpui-border: var(--dsw-alias-border-l2, rgba(31, 35, 40, 0.12));
        --dpui-border-hover: var(--dsw-alias-border-l3, rgba(31, 35, 40, 0.2));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #f6f8fa);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #eef1f5);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 6%, transparent));
        --dpui-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 10%, transparent));
        --dpui-selected: var(--dsw-alias-bg-base, #ffffff);
        --dpui-pill-shadow: 0 1px 2px rgba(20, 20, 19, 0.08);
        --dpui-switch-track: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--dsw-alias-label-primary, #1f2328) 14%, transparent));
        --dpui-switch-thumb: var(--dsw-alias-bg-base, #ffffff);
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.18);
        --dpui-shadow: 0 10px 32px rgba(20, 20, 19, 0.16), 0 2px 8px rgba(20, 20, 19, 0.08);
        --dpui-modal-shadow: 0 24px 64px rgba(20, 20, 19, 0.2), 0 4px 12px rgba(20, 20, 19, 0.1);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #4176e6))) 36%, transparent);
      }
    
      :where([data-dpui="v2"][data-dpui-theme-force="dark"]) {
        --dpui-track: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2, #353638));
        --dpui-card: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));
        --dpui-border-hover: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.18));
        --dpui-plate: var(--dsw-alias-bg-layer-1, #232324);
        --dpui-plate-hover: var(--dsw-alias-bg-layer-2, #2c2c2e);
        --dpui-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
        --dpui-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-selected: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.14));
        --dpui-pill-shadow: none;
        --dpui-switch-track: var(--dsw-specific-selector, rgba(255, 255, 255, 0.22));
        --dpui-switch-thumb: #ffffff;
        --dpui-scrim: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.5));
        --dpui-shadow-sm: 0 1px 2px rgba(20, 20, 19, 0.24);
        --dpui-shadow: 0 8px 28px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45);
        --dpui-modal-shadow: 0 24px 64px rgba(0, 0, 0, 0.56), 0 4px 12px rgba(0, 0, 0, 0.36);
        --dpui-focus-ring: color-mix(in srgb, var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #7aaaff))) 48%, transparent);
      }
    }
    
    @layer dpui.base {
      /* --- src/primitives/styles/base.css --- */
      [data-dpui="v2"],
      [data-dpui="v2"] *,
      [data-dpui="v2"] *::before,
      [data-dpui="v2"] *::after {
        box-sizing: border-box;
      }
    
      [data-dpui="v2"] {
        color: var(--dpui-text);
        font-family: var(--dsw-font-family, inherit);
        font-size: var(--dpui-fs-md);
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
      }
    
      [data-dpui="v2"] [hidden] {
        display: none !important;
      }
    
      [data-dpui="v2"] :is(button, input, select, textarea, a, [tabindex]):focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dpui-accent));
        outline-offset: 2px;
      }
    
      [data-dpui-gutter="stable"] {
        scrollbar-gutter: stable;
      }
    
      @keyframes dp2-spin {
        to {
          transform: rotate(360deg);
        }
      }
    
      @media (prefers-reduced-motion: reduce) {
        [data-dpui="v2"],
        [data-dpui="v2"] *,
        [data-dpui="v2"] *::before,
        [data-dpui="v2"] *::after,
        [class^="dp2-"],
        [class*=" dp2-"],
        [class^="dp2-"] *,
        [class*=" dp2-"] *,
        [class^="dp2-"]::before,
        [class*=" dp2-"]::before,
        [class^="dp2-"]::after,
        [class*=" dp2-"]::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
      }
    
      body[data-dpui-motion="reduced"] [data-dpui="v2"],
      body[data-dpui-motion="reduced"] [data-dpui="v2"] *,
      body[data-dpui-motion="reduced"] [data-dpui="v2"] *::before,
      body[data-dpui-motion="reduced"] [data-dpui="v2"] *::after,
      body[data-dpui-motion="reduced"] [class^="dp2-"],
      body[data-dpui-motion="reduced"] [class*=" dp2-"],
      body[data-dpui-motion="reduced"] [class^="dp2-"] *,
      body[data-dpui-motion="reduced"] [class*=" dp2-"] *,
      body[data-dpui-motion="reduced"] [class^="dp2-"]::before,
      body[data-dpui-motion="reduced"] [class*=" dp2-"]::before,
      body[data-dpui-motion="reduced"] [class^="dp2-"]::after,
      body[data-dpui-motion="reduced"] [class*=" dp2-"]::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }
    }
    
    @layer dpui.components {
      /* --- src/primitives/basic/basic.css --- */
      /* Shared material plate for interactive controls */
      .dp2-button,
      .dp2-input,
      .dp2-textarea,
      .dp2-select,
      .dp2-secret-input {
        color: var(--dpui-text);
        background: var(--dpui-plate);
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-sm);
        font: inherit;
        font-size: var(--dpui-fs-sm);
        line-height: 1.4;
        transition:
          background-color var(--dpui-dur-feedback) var(--dpui-ease),
          border-color var(--dpui-dur-feedback) var(--dpui-ease),
          color var(--dpui-dur-feedback) var(--dpui-ease),
          box-shadow var(--dpui-dur-feedback) var(--dpui-ease),
          opacity var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      /* Button */
      .dp2-button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: var(--dpui-control-h);
        padding: 6px 11px;
        line-height: 18px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
      }
    
      .dp2-button[data-size="sm"] {
        min-height: var(--dpui-control-h-sm);
        padding: 4px 10px;
        font-size: var(--dpui-fs-xs);
        border-radius: var(--dpui-r-sm);
      }
    
      .dp2-button[data-icon-only="true"] {
        width: var(--dpui-control-h);
        padding: 0;
      }
    
      .dp2-button[data-icon-only="true"][data-size="sm"] {
        width: var(--dpui-control-h-sm);
      }
    
      @media (hover: hover) {
        .dp2-button:hover:not(:disabled) {
          border-color: var(--dpui-border-hover);
          background: var(--dpui-plate-hover);
        }
      }
    
      .dp2-button:active:not(:disabled) {
        background: var(--dpui-active);
      }
    
      .dp2-button[data-variant="primary"] {
        background: var(--dpui-accent);
        border-color: transparent;
        color: var(--dpui-on-accent);
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="primary"]:hover:not(:disabled) {
          filter: brightness(1.06);
        }
      }
    
      .dp2-button[data-variant="subtle"] {
        background: transparent;
        border-color: var(--dpui-border);
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="subtle"]:hover:not(:disabled) {
          background: var(--dpui-hover);
        }
      }
    
      .dp2-button[data-variant="ghost"] {
        background: transparent;
        border-color: transparent;
        box-shadow: none;
        color: var(--dpui-muted);
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="ghost"]:hover:not(:disabled) {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-button[data-variant="danger"] {
        color: var(--dpui-error);
        border-color: color-mix(in srgb, var(--dpui-error) 35%, transparent);
        background: color-mix(in srgb, var(--dpui-error) 7%, transparent);
        box-shadow: none;
      }
    
      @media (hover: hover) {
        .dp2-button[data-variant="danger"]:hover:not(:disabled) {
          background: color-mix(in srgb, var(--dpui-error) 14%, transparent);
          border-color: color-mix(in srgb, var(--dpui-error) 55%, transparent);
        }
      }
    
      .dp2-button[data-confirming="true"] {
        background: var(--dpui-error);
        border-color: var(--dpui-error);
        color: var(--dpui-on-color);
      }
    
      @media (hover: hover) {
        .dp2-button[data-confirming="true"]:hover:not(:disabled) {
          background: var(--dpui-error);
          filter: brightness(1.06);
        }
      }
    
      .dp2-button:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      .dp2-button-content {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
    
      .dp2-button-content-loading {
        opacity: 0.72;
      }
    
      .dp2-button-spinner {
        width: 12px;
        height: 12px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        border: 1.5px solid currentColor;
        border-right-color: transparent;
        animation: dp2-spin var(--dpui-dur-bounce) linear infinite;
      }
    
      /* Switch with armed-motion guard (completely still on first paint) */
      .dp2-switch {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex: none;
        width: 36px;
        height: 20px;
        padding: 2px;
        border: 0;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-track);
        cursor: pointer;
      }
    
      .dp2-switch[data-moved="true"] {
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-switch[data-checked="true"] {
        background: var(--dpui-accent);
      }
    
      .dp2-switch:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-switch-thumb {
        width: 16px;
        height: 16px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-thumb);
        box-shadow: var(--dpui-shadow-sm);
        transform: translateX(0);
      }
    
      .dp2-switch[data-checked="true"] .dp2-switch-thumb {
        background: var(--dpui-on-accent);
        transform: translateX(16px);
      }
    
      .dp2-switch[data-moved="true"][data-checked="true"] .dp2-switch-thumb {
        animation: dp2-switch-on var(--dpui-dur-bounce) var(--dpui-spring) both;
      }
    
      .dp2-switch[data-moved="true"][data-checked="false"] .dp2-switch-thumb {
        animation: dp2-switch-off var(--dpui-dur-bounce) var(--dpui-spring) both;
      }
    
      @keyframes dp2-switch-on {
        0% {
          transform: translateX(0);
        }
        55% {
          transform: translateX(calc(16px + var(--dpui-dist-switch-overshoot)));
        }
        80%,
        100% {
          transform: translateX(16px);
        }
      }
    
      @keyframes dp2-switch-off {
        0% {
          transform: translateX(16px);
        }
        55% {
          transform: translateX(calc(-1 * var(--dpui-dist-switch-overshoot)));
        }
        80%,
        100% {
          transform: translateX(0);
        }
      }
    
      /* Form Inputs */
      .dp2-input,
      .dp2-textarea,
      .dp2-select {
        width: 100%;
        min-width: 0;
        min-height: var(--dpui-control-h);
        padding: 6px 10px;
        line-height: 18px;
      }
    
      .dp2-input::placeholder,
      .dp2-textarea::placeholder,
      .dp2-secret-input-field::placeholder {
        color: var(--dpui-caption);
        opacity: 1;
      }
    
      .dp2-input:focus-visible,
      .dp2-textarea:focus-visible,
      .dp2-select:focus-visible,
      .dp2-secret-input:has(> .dp2-secret-input-field:focus-visible) {
        border-color: var(--dpui-accent);
        box-shadow: 0 0 0 2px var(--dpui-focus-ring);
        outline: none;
      }
    
      .dp2-input:disabled,
      .dp2-textarea:disabled,
      .dp2-select:disabled,
      .dp2-secret-input[data-disabled="true"] {
        cursor: not-allowed;
        opacity: 0.55;
      }
    
      .dp2-textarea {
        min-height: 76px;
        padding: 8px 10px;
        resize: vertical;
      }
    
      .dp2-select {
        height: var(--dpui-control-h);
        padding: 0 26px 0 10px;
        cursor: pointer;
      }
    
      .dp2-secret-input {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        min-width: 0;
        min-height: var(--dpui-control-h);
        padding: 0 4px 0 10px;
      }
    
      .dp2-secret-input-field {
        flex: 1 1 0;
        min-width: 0;
        width: 100%;
        border: 0;
        padding: 6px 0;
        background: transparent;
        color: inherit;
        font: inherit;
        line-height: 18px;
        outline: none;
      }
    
      .dp2-secret-input-field:focus-visible {
        outline: none;
      }
    
      .dp2-secret-input-field:disabled {
        cursor: not-allowed;
      }
    
      .dp2-secret-input-toggle {
        flex: none;
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 3px 7px;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        line-height: 1.4;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-secret-input-toggle:hover:not(:disabled) {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-secret-input-toggle:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      /* Field */
      .dp2-field {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
      }
    
      .dp2-field-label {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        font-weight: 550;
      }
    
      .dp2-field-required {
        color: var(--dpui-error);
      }
    
      .dp2-field-description {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-field-error {
        color: var(--dpui-error);
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-field[data-invalid="true"] :where(.dp2-input, .dp2-textarea, .dp2-select, .dp2-secret-input) {
        border-color: var(--dpui-error);
      }
    
      /* Feedback: Tag, Chip, StatusDot, Notice */
      .dp2-tag {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 1px 6px;
        border-radius: var(--dpui-r-xs);
        border: 0;
        background: var(--dpui-hover);
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        font-weight: 500;
        line-height: 1.45;
        white-space: nowrap;
      }
    
      .dp2-tag[data-tone="brand"] {
        color: var(--dpui-accent);
        background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);
      }
    
      .dp2-tag[data-tone="ok"] {
        color: var(--dpui-success);
        background: color-mix(in srgb, var(--dpui-success) 12%, transparent);
      }
    
      .dp2-tag[data-tone="warn"] {
        color: var(--dpui-warning);
        background: color-mix(in srgb, var(--dpui-warning) 12%, transparent);
      }
    
      .dp2-tag[data-tone="error"] {
        color: var(--dpui-error);
        background: color-mix(in srgb, var(--dpui-error) 12%, transparent);
      }
    
      .dp2-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-height: var(--dpui-control-h-sm);
        padding: 3px 10px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-sm);
        background: var(--dpui-surface);
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        font-weight: 500;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), border-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-chip:hover:not(:disabled) {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-chip[data-active="true"] {
        border-color: color-mix(in srgb, var(--dpui-accent) 42%, transparent);
        background: color-mix(in srgb, var(--dpui-accent) 12%, transparent);
        color: var(--dpui-accent);
      }
    
      .dp2-chip:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      .dp2-status-dot {
        display: inline-block;
        flex: none;
        width: 7px;
        height: 7px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-idle);
      }
    
      .dp2-status-dot[data-tone="brand"] { background: var(--dpui-accent); }
      .dp2-status-dot[data-tone="ok"] { background: var(--dpui-success); }
      .dp2-status-dot[data-tone="warn"] { background: var(--dpui-warning); }
      .dp2-status-dot[data-tone="error"] { background: var(--dpui-error); }
      .dp2-status-dot[data-tone="default"] { background: var(--dpui-muted); }
    
      .dp2-notice {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px 12px;
        padding: 10px 12px;
        border-radius: var(--dpui-r-sm);
        border: 1px solid var(--dpui-border);
        background: var(--dpui-surface);
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        line-height: 1.48;
      }
    
      .dp2-notice[data-has-title="true"] {
        align-items: flex-start;
      }
    
      .dp2-notice[data-kind="ok"] {
        border-color: color-mix(in srgb, var(--dpui-success) 32%, transparent);
        background: color-mix(in srgb, var(--dpui-success) 8%, transparent);
      }
    
      .dp2-notice[data-kind="warn"] {
        border-color: color-mix(in srgb, var(--dpui-warning) 34%, transparent);
        background: color-mix(in srgb, var(--dpui-warning) 9%, transparent);
      }
    
      .dp2-notice[data-kind="error"] {
        border-color: color-mix(in srgb, var(--dpui-error) 34%, transparent);
        background: color-mix(in srgb, var(--dpui-error) 9%, transparent);
      }
    
      .dp2-notice[data-kind="busy"] {
        border-color: color-mix(in srgb, var(--dpui-accent) 30%, transparent);
        background: color-mix(in srgb, var(--dpui-accent) 8%, transparent);
      }
    
      .dp2-notice-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        color: var(--dpui-muted);
      }
    
      .dp2-notice[data-kind="ok"] .dp2-notice-icon { color: var(--dpui-success); }
      .dp2-notice[data-kind="warn"] .dp2-notice-icon { color: var(--dpui-warning); }
      .dp2-notice[data-kind="error"] .dp2-notice-icon { color: var(--dpui-error); }
      .dp2-notice[data-kind="busy"] .dp2-notice-icon { color: var(--dpui-accent); }
    
      .dp2-notice-body {
        flex: 1 1 180px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
    
      .dp2-notice-title {
        color: var(--dpui-text);
        font-weight: 600;
        line-height: 1.4;
      }
    
      .dp2-notice-content {
        min-width: 0;
        overflow-wrap: anywhere;
      }
    
      .dp2-notice-actions {
        display: inline-flex;
        align-items: center;
        flex: none;
        gap: 6px;
        margin-left: auto;
      }
    
      .dp2-notice-dismiss {
        flex: none;
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 2px 6px;
        background: transparent;
        color: var(--dpui-subtle);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        line-height: 1.4;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-notice-dismiss:hover {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      /* CodeBlock & KeyValueRow */
      .dp2-code-block-wrap {
        position: relative;
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
    
      .dp2-code-block {
        margin: 0;
        padding: 10px 72px 10px 12px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-sm);
        background: var(--dpui-surface);
        color: var(--dpui-text);
        font-family: var(--dpui-font-mono);
        font-size: var(--dpui-fs-xs);
        line-height: 1.5;
        overflow-x: auto;
      }
    
      .dp2-code-block-copy {
        position: absolute;
        top: 6px;
        right: 6px;
      }
    
      .dp2-key-value {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        padding: 7px 0;
        border-top: 0.5px solid var(--dpui-line);
        font-size: var(--dpui-fs-sm);
      }
    
      .dp2-key-value:first-child {
        border-top: 0;
      }
    
      .dp2-key-value-label {
        color: var(--dpui-subtle);
        flex: none;
      }
    
      .dp2-key-value-value {
        color: var(--dpui-text);
        text-align: right;
        min-width: 0;
        overflow-wrap: anywhere;
        word-break: break-word;
      }
    
      /* Typography & EmptyState */
      .dp2-text {
        margin: 0;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        line-height: 1.48;
      }
    
      .dp2-text[data-size="xs"] {
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-text[data-size="md"] {
        font-size: var(--dpui-fs-md);
        line-height: 1.5;
      }
    
      .dp2-text[data-size="lg"] {
        font-size: var(--dpui-fs-lg);
        line-height: 1.45;
      }
    
      .dp2-text[data-tone="muted"] { color: var(--dpui-muted); }
      .dp2-text[data-tone="subtle"] { color: var(--dpui-subtle); }
      .dp2-text[data-tone="caption"] { color: var(--dpui-caption); }
      .dp2-text[data-tone="brand"] { color: var(--dpui-accent); }
      .dp2-text[data-tone="ok"] { color: var(--dpui-success); }
      .dp2-text[data-tone="warn"] { color: var(--dpui-warning); }
      .dp2-text[data-tone="error"] { color: var(--dpui-error); }
    
      .dp2-text[data-weight="normal"] { font-weight: 400; }
      .dp2-text[data-weight="medium"] { font-weight: 500; }
      .dp2-text[data-weight="semibold"] { font-weight: 600; }
    
      .dp2-text[data-mono="true"] {
        font-family: var(--dpui-font-mono);
      }
    
      .dp2-text[data-truncate="true"] {
        display: block;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-text[data-wrap="anywhere"] {
        overflow-wrap: anywhere;
      }
    
      .dp2-empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 8px;
        min-width: 0;
        padding: 24px 16px;
      }
    
      .dp2-empty-state[data-surface="card"] {
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-card);
      }
    
      .dp2-empty-state[data-align="start"] {
        align-items: flex-start;
        text-align: left;
      }
    
      .dp2-empty-state[data-compact="true"] {
        padding: 16px 14px;
        gap: 6px;
      }
    
      .dp2-empty-state-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--dpui-subtle);
      }
    
      .dp2-empty-state-title {
        margin: 0;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 600;
        line-height: 1.4;
      }
    
      .dp2-empty-state-desc {
        margin: 0;
        max-width: 44ch;
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        line-height: 1.5;
      }
    
      .dp2-empty-state-action {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 4px;
      }
    
      /* Layout helpers */
      .dp2-stack {
        display: flex;
        flex-direction: column;
        gap: var(--dp2-stack-gap, 12px);
        min-width: 0;
      }
    
      .dp2-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--dp2-row-gap, 8px);
        min-width: 0;
      }
    
      .dp2-row[data-align="start"] { align-items: flex-start; }
      .dp2-row[data-align="end"] { align-items: flex-end; }
      .dp2-row[data-align="stretch"] { align-items: stretch; }
      .dp2-row[data-align="baseline"] { align-items: baseline; }
    
      .dp2-row-between {
        justify-content: space-between;
      }
    
      .dp2-row-nowrap {
        flex-wrap: nowrap;
      }
    
      .dp2-row > :where(.dp2-input, .dp2-select, .dp2-secret-input, .dp2-field) {
        flex: 1 1 var(--dp2-row-field-min, 180px);
        width: auto;
        min-width: 0;
      }
    
      .dp2-row.dp2-row-nowrap > :where(.dp2-input, .dp2-select, .dp2-secret-input, .dp2-field) {
        flex-basis: 0;
      }
    
      .dp2-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(var(--dp2-grid-min, 200px), 1fr));
        gap: var(--dp2-grid-gap, 12px);
        min-width: 0;
      }
    
      .dp2-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        padding: 14px 16px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-card);
      }
    
      .dp2-card[data-active="true"] {
        border-color: var(--dpui-accent);
        box-shadow: 0 0 0 1px var(--dpui-accent);
      }
    
      @media (pointer: coarse) {
        .dp2-input,
        .dp2-textarea,
        .dp2-select,
        .dp2-secret-input-field {
          font-size: 16px;
        }
      }
    
      /* --- src/primitives/menu/menu.css --- */
      /* Composable menu primitives aligned with DSH ModelSelect, Menu, and MenuGroup contracts */
      .dp2-menu-group {
        box-sizing: border-box;
        position: relative;
        display: flex;
        flex-direction: column;
        min-width: 0;
        font-family: inherit;
      }
    
      .dp2-menu-group + .dp2-menu-group {
        margin-top: 3px;
      }
    
      .dp2-menu-group-start {
        position: absolute;
        top: 0;
        left: 0;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
      }
    
      .dp2-menu-group-label {
        box-sizing: border-box;
        padding: 4px 8px 2px;
        border-radius: var(--dpui-r-md);
        color: var(--dpui-subtle);
        font-size: calc(11px * var(--dpui-font-scale, 1));
        font-weight: 500;
        line-height: 16px;
        user-select: none;
      }
    
      .dp2-menu-group[data-sticky="true"] > .dp2-menu-group-label {
        position: sticky;
        top: 0;
        z-index: 1;
        background: var(--dsw-alias-menu-group-header-fill, var(--dpui-overlay));
      }
    
      .dp2-menu-group-label[data-stuck] {
        background: var(--dsw-alias-menu-group-header-fill, var(--dpui-overlay));
      }
    
      .dp2-menu-item {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        min-width: 0;
        min-height: var(--dpui-menu-row-h);
        padding: 6px 8px;
        border: 0;
        border-radius: var(--dpui-r-md);
        background: transparent;
        color: var(--dpui-text);
        font-family: inherit;
        font-size: var(--dpui-fs-sm);
        font-weight: 400;
        line-height: 20px;
        text-align: left;
        cursor: pointer;
        outline: none;
        transition:
          background-color var(--dpui-dur-feedback) var(--dpui-ease),
          color var(--dpui-dur-feedback) var(--dpui-ease),
          opacity var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-menu-item:hover:not(:disabled):not([aria-disabled="true"]) {
          background: var(--dpui-hover);
        }
      }
    
      .dp2-menu-item:focus-visible:not(:disabled):not([aria-disabled="true"]) {
        background: var(--dpui-hover);
        outline: none;
      }
    
      .dp2-menu-item:active:not(:disabled):not([aria-disabled="true"]) {
        background: var(--dpui-active);
      }
    
      .dp2-menu-item:disabled,
      .dp2-menu-item[aria-disabled="true"] {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-menu-item[data-tone="danger"] {
        color: var(--dpui-error);
      }
    
      @media (hover: hover) {
        .dp2-menu-item[data-tone="danger"]:hover:not(:disabled):not([aria-disabled="true"]) {
          background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--dpui-error) 10%, transparent));
        }
      }
    
      .dp2-menu-item[data-tone="danger"]:focus-visible:not(:disabled):not([aria-disabled="true"]) {
        background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--dpui-error) 10%, transparent));
        outline: none;
      }
    
      .dp2-menu-item-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 14px;
        height: 14px;
        color: var(--dsw-alias-menu-icon, var(--dpui-muted));
      }
    
      .dp2-menu-item[data-tone="danger"] .dp2-menu-item-icon {
        color: currentColor;
      }
    
      .dp2-menu-item-copy {
        display: flex;
        flex-direction: column;
        gap: 1px;
        flex: 1 1 auto;
        min-width: 0;
      }
    
      .dp2-menu-item-label {
        color: inherit;
        font-weight: 400;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-menu-item-desc {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 16px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-menu-item-value {
        flex: 0 1 auto;
        max-width: 60%;
        min-width: 0;
        margin-left: auto;
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-sm);
        text-align: right;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-menu-item-trailing {
        display: inline-flex;
        align-items: center;
        flex: none;
        gap: 6px;
        color: var(--dpui-subtle);
      }
    
      .dp2-menu-item-chevron {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 12px;
        height: 12px;
        color: var(--dpui-subtle);
      }
    
      .dp2-menu-item-check {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 14px;
        height: 14px;
        color: var(--dpui-text);
      }
    
      .dp2-menu-item-spinner {
        box-sizing: border-box;
        width: 12px;
        height: 12px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        border: 1.5px solid var(--dpui-subtle);
        border-right-color: transparent;
        animation: dp2-spin var(--dpui-dur-bounce) linear infinite;
      }
    
      /* Compact menu switch indicator (single accessible button[role="switch"]) */
      .dp2-menu-switch-track {
        box-sizing: border-box;
        position: relative;
        display: inline-flex;
        align-items: center;
        flex: none;
        width: 30px;
        height: 17px;
        padding: 2px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-track);
      }
    
      .dp2-menu-switch-item[data-moved="true"] .dp2-menu-switch-track {
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-menu-switch-item[data-checked="true"] .dp2-menu-switch-track {
        background: var(--dpui-accent);
      }
    
      .dp2-menu-switch-thumb {
        box-sizing: border-box;
        width: 13px;
        height: 13px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-switch-thumb);
        box-shadow: var(--dpui-shadow-sm);
        transform: translateX(0);
      }
    
      .dp2-menu-switch-item[data-moved="true"] .dp2-menu-switch-thumb {
        transition: transform var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-menu-switch-item[data-checked="true"] .dp2-menu-switch-thumb {
        background: var(--dpui-on-accent);
        transform: translateX(13px);
      }
    
      /* Separator aligns with row content and uses l2 stroke visible on translucent MenuSurface */
      .dp2-menu-divider {
        box-sizing: border-box;
        margin: 3px 8px;
        border: 0;
        border-top: 0.5px solid var(--dsw-alias-border-l2, var(--dpui-border));
      }
    
      /* --- src/primitives/navigation/navigation.css --- */
      .dp2-segment-group {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 2px;
        min-width: 0;
        padding: 2px;
        border: 0;
        border-radius: var(--dpui-r-sm);
        background: var(--dpui-track);
      }
    
      .dp2-segment-group[data-has-highlight="true"]::before {
        content: '';
        position: absolute;
        z-index: 0;
        inset: 0 auto auto 0;
        width: var(--dp2-highlight-w);
        height: var(--dp2-highlight-h);
        border-radius: var(--dpui-r-xs);
        background: var(--dpui-selected);
        box-shadow: var(--dpui-pill-shadow);
        pointer-events: none;
        transform: translate(var(--dp2-highlight-x), var(--dp2-highlight-y));
      }
    
      .dp2-segment-group[data-has-highlight="true"][data-pill-animated="true"]::before {
        transition:
          transform var(--dpui-dur-slide) var(--dpui-ease-glide),
          width var(--dpui-dur-slide) var(--dpui-ease-glide),
          height var(--dpui-dur-slide) var(--dpui-ease-glide);
      }
    
      .dp2-segment {
        position: relative;
        z-index: 1;
        min-width: 0;
        min-height: 26px;
        padding: 4px 10px;
        border: 0;
        border-radius: var(--dpui-r-xs);
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-sm);
        font-weight: 500;
        line-height: 1.35;
        cursor: pointer;
        user-select: none;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-segment-group:not([data-has-highlight="true"]) > .dp2-segment[data-active="true"] {
        background: var(--dpui-selected);
        box-shadow: var(--dpui-pill-shadow);
      }
    
      .dp2-segment[data-active="true"] {
        color: var(--dpui-text);
      }
    
      @media (hover: hover) {
        .dp2-segment:hover:not(:disabled) {
          color: var(--dpui-text);
        }
      }
    
      .dp2-segment:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      /* --- src/primitives/overlay/overlay.css --- */
      .dp2-popover,
      .dp2-modal {
        --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
        --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
        color: var(--dpui-text);
        background: var(--dpui-card);
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        box-shadow: var(--dpui-shadow);
        font-size: var(--dpui-fs-sm);
      }
    
      .dp2-popover {
        position: fixed;
        z-index: var(--dpui-layer-popover);
        min-width: 240px;
        max-width: min(380px, calc(100vw - 24px));
        overflow: auto;
        opacity: 0;
        pointer-events: none;
        transform: translateY(var(--dpui-dist-nudge)) scale(var(--dpui-scale-dropdown-exit));
        scale: calc(var(--dpui-scale-dropdown) / var(--dpui-scale-dropdown-exit));
        transition:
          opacity var(--dpui-dur-exit) var(--dpui-ease-settle),
          transform var(--dpui-dur-exit) var(--dpui-ease-settle),
          scale var(--dpui-dur-none) linear var(--dpui-dur-exit),
          visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);
        visibility: hidden;
      }
    
      .dp2-popover[data-placement="below"] {
        transform: translateY(calc(-1 * var(--dpui-dist-nudge))) scale(var(--dpui-scale-dropdown-exit));
      }
    
      .dp2-popover[data-open="true"] {
        opacity: 1;
        pointer-events: auto;
        transform: none;
        scale: 1;
        visibility: visible;
        transition:
          opacity var(--dpui-dur-open) var(--dpui-ease-settle),
          transform var(--dpui-dur-open) var(--dpui-ease-settle),
          scale var(--dpui-dur-open) var(--dpui-ease-settle),
          visibility var(--dpui-dur-none) linear;
      }
    
      .dp2-modal-scrim {
        position: fixed;
        inset: 0;
        z-index: var(--dpui-layer-modal);
        display: grid;
        place-items: center;
        padding: 16px;
        background: var(--dpui-scrim);
        opacity: 0;
        transition:
          opacity var(--dpui-dur-exit) var(--dpui-ease),
          visibility var(--dpui-dur-none) linear var(--dpui-dur-exit);
        visibility: hidden;
      }
    
      .dp2-modal-scrim[data-open="true"] {
        opacity: 1;
        visibility: visible;
        transition:
          opacity var(--dpui-dur-open) var(--dpui-ease),
          visibility var(--dpui-dur-none) linear;
      }
    
      .dp2-modal {
        display: flex;
        flex-direction: column;
        width: min(560px, 100%);
        max-height: min(720px, calc(100vh - 32px));
        border-radius: var(--dpui-r-lg);
        background: var(--dpui-overlay);
        box-shadow: var(--dpui-modal-shadow);
        overflow: hidden;
        transform: scale(var(--dpui-scale-dialog));
        transition: transform var(--dpui-dur-exit) var(--dpui-ease-settle);
      }
    
      .dp2-modal[data-size="sm"] {
        width: min(400px, 100%);
      }
    
      .dp2-modal[data-size="lg"] {
        width: min(720px, 100%);
      }
    
      .dp2-modal-scrim[data-open="true"] .dp2-modal {
        transform: none;
        transition: transform var(--dpui-dur-open) var(--dpui-ease-settle);
      }
    
      .dp2-overlay-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        border-bottom: 0.5px solid var(--dpui-line);
      }
    
      .dp2-overlay-title {
        min-width: 0;
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 600;
      }
    
      .dp2-popover .dp2-overlay-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-overlay-actions {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex: none;
      }
    
      .dp2-overlay-body {
        padding: 14px;
        overflow: auto;
      }
    
      .dp2-overlay-foot {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding: 10px 14px;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-overlay-close {
        flex: none;
        border: 0;
        border-radius: var(--dpui-r-sm);
        padding: 4px 8px;
        color: var(--dpui-subtle);
        background: transparent;
        font: inherit;
        font-size: var(--dpui-fs-xs);
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease), color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-overlay-close:hover {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-popover-item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: var(--dpui-menu-row-h);
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 2px 7px;
        color: var(--dpui-text);
        background: transparent;
        font: inherit;
        font-size: var(--dpui-fs-sm);
        text-align: left;
        cursor: pointer;
        transition: background-color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-popover-item:hover:not(:disabled) {
          background: var(--dpui-hover);
        }
      }
    
      @media (pointer: coarse) {
        .dp2-popover-item {
          min-height: var(--dpui-control-h);
        }
      }
    
      .dp2-popover-item:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    
      .dp2-popover-item-icon {
        display: inline-flex;
        align-items: center;
        color: var(--dpui-muted);
        margin-top: 2px;
      }
    
      .dp2-popover-item-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
    
      .dp2-popover-item-label {
        color: var(--dpui-text);
        font-weight: 500;
      }
    
      .dp2-popover-item-desc {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-popover-divider {
        margin: 6px 0;
        border: 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      /* --- src/patterns/settings/settings.css --- */
      .dp2-settings-root,
      .dp2-settings-page,
      .dp2-settings-page * {
        min-width: 0;
      }
    
      .dp2-settings-page {
        display: flex;
        flex-direction: column;
        gap: 16px;
        width: 100%;
        color: var(--dpui-text);
        font-family: var(--dsw-font-family, inherit);
        font-size: var(--dpui-fs-md);
      }
    
      .dp2-settings-page[data-variant="section"] {
        padding-top: 16px;
      }
    
      .dp2-settings-page[data-variant="card"] {
        padding: 18px 20px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-surface);
      }
    
      .dp2-settings-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px 16px;
      }
    
      .dp2-settings-header-text {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
    
      .dp2-settings-header-actions {
        display: flex;
        align-items: center;
        flex: none;
        gap: 8px;
      }
    
      .dp2-settings-title {
        margin: 0;
        color: var(--dpui-text);
        font-family: var(--dsw-font-family, inherit);
        font-size: var(--dpui-fs-lg);
        font-weight: 600;
        line-height: 1.35;
      }
    
      .dp2-settings-description {
        margin: 0;
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 1.5;
      }
    
      .dp2-settings-fieldset {
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        border: 0;
      }
    
      .dp2-settings-content,
      .dp2-settings-group-content,
      .dp2-settings-panels {
        display: flex;
        flex-direction: column;
      }
    
      .dp2-settings-group {
        padding: 24px 0 4px;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-settings-group:first-child {
        padding-top: 16px;
        border-top: 0;
      }
    
      .dp2-settings-group-title {
        margin: 0 0 4px;
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        font-weight: 600;
        letter-spacing: 0.04em;
        line-height: 18px;
      }
    
      .dp2-settings-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px 8px;
        padding: 16px 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-settings-row:first-child,
      .dp2-notice + .dp2-settings-row {
        border-top: 0;
      }
    
      .dp2-settings-row[data-layout="block"] {
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
      }
    
      .dp2-settings-row[data-sub="true"] {
        border-top: 0;
        padding-top: 0;
      }
    
      .dp2-settings-row[data-sub="true"]:not([data-layout="block"]) {
        margin-left: 8px;
        padding: 6px 0 10px 14px;
        border-left: 1.5px solid var(--dpui-border);
      }
    
      .dp2-settings-row[data-sub="true"][data-nested="true"]:not([data-layout="block"]) {
        margin-left: 22px;
      }
    
      /* When disabled, dim primary text & controls while keeping explanatory note readable */
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-head,
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-description,
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-control {
        opacity: 0.5;
      }
    
      .dp2-settings-row[data-disabled="true"] .dp2-settings-row-control {
        pointer-events: none;
      }
    
      .dp2-settings-row-text {
        flex: 1 1 140px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding-right: 40px;
      }
    
      .dp2-settings-row[data-control-width="wide"] .dp2-settings-row-text {
        flex: 1 1 220px;
      }
    
      .dp2-settings-row[data-layout="block"] .dp2-settings-row-text {
        flex: none;
        padding-right: 0;
      }
    
      .dp2-settings-row-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
    
      .dp2-settings-row-title-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
    
      .dp2-settings-row-lead,
      .dp2-settings-row-aside {
        display: inline-flex;
        align-items: center;
        flex: none;
        gap: 6px;
      }
    
      .dp2-settings-row-title {
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 400;
        line-height: 22px;
      }
    
      .dp2-settings-row-description {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
      }
    
      .dp2-settings-row-note {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
      }
    
      .dp2-settings-row-note[data-tone="accent"] {
        color: var(--dpui-accent);
      }
    
      .dp2-settings-row-note[data-tone="warn"] {
        color: var(--dpui-warning);
      }
    
      .dp2-settings-row-note[data-tone="error"] {
        color: var(--dpui-error);
      }
    
      .dp2-settings-row-error {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 4px 8px;
        color: var(--dpui-error);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
      }
    
      .dp2-settings-row-error-text {
        min-width: 0;
      }
    
      .dp2-settings-row-retry {
        flex: none;
        border: 0;
        padding: 0;
        background: transparent;
        color: var(--dpui-accent);
        font: inherit;
        font-weight: 500;
        text-decoration: underline;
        text-underline-offset: 2px;
        cursor: pointer;
        transition: opacity var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-settings-row-retry:hover:not(:disabled) {
          opacity: 0.8;
        }
      }
    
      .dp2-settings-row-retry:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-settings-row[data-busy="true"] .dp2-settings-row-control {
        cursor: progress;
      }
    
      .dp2-settings-row-control {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
      }
    
      .dp2-settings-row[data-layout="block"] .dp2-settings-row-control {
        width: 100%;
        display: block;
      }
    
      .dp2-settings-tabs {
        container-type: inline-size;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    
      .dp2-settings-tab-list {
        display: flex;
        width: 100%;
      }
    
      .dp2-settings-tab {
        flex: 1 1 0;
        min-width: max-content;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
      }
    
      .dp2-settings-tab-icon {
        display: inline-flex;
        align-items: center;
      }
    
      .dp2-settings-tab-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-settings-tab-badge {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-settings-panels {
        position: relative;
      }
    
      .dp2-settings-panel {
        display: flex;
        flex-direction: column;
        outline: none;
      }
    
      .dp2-settings-panel[data-active="true"][data-direction="forward"] {
        --dp2-panel-shift: var(--dpui-dist-travel);
        animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;
      }
    
      .dp2-settings-panel[data-active="true"][data-direction="back"] {
        --dp2-panel-shift: calc(-1 * var(--dpui-dist-travel));
        animation: dp2-settings-panel-in var(--dpui-dur-open) var(--dpui-ease-settle) both;
      }
    
      .dp2-preview-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 8px;
        width: 100%;
      }
    
      .dp2-preview-card {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
        padding: 12px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-card);
        color: var(--dpui-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
        transition:
          border-color var(--dpui-dur-feedback) var(--dpui-ease),
          box-shadow var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-preview-card:hover:not(:disabled):not([data-active="true"]) {
          border-color: var(--dpui-border-hover);
        }
      }
    
      .dp2-preview-card[data-active="true"] {
        border-color: var(--dsw-alias-appearance-selected-border, var(--dpui-accent));
        background: var(--dsw-alias-appearance-selected-fill, var(--dpui-card));
        box-shadow: 0 0 0 1px var(--dsw-alias-appearance-selected-border, var(--dpui-accent));
      }
    
      .dp2-preview-card:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-preview-card-label {
        font-size: var(--dpui-fs-sm);
        font-weight: 600;
      }
    
      .dp2-preview-card-content {
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-dirty-bar {
        position: sticky;
        bottom: 0;
        z-index: var(--dpui-layer-sticky);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 14px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-md);
        background: var(--dpui-overlay);
        box-shadow: var(--dpui-shadow);
        animation: dp2-dirty-in var(--dpui-dur-open) var(--dpui-spring) both;
      }
    
      .dp2-dirty-message {
        color: var(--dpui-text);
        font-size: var(--dpui-fs-sm);
        font-weight: 500;
      }
    
      .dp2-dirty-actions {
        display: flex;
        flex: none;
        gap: 8px;
      }
    
      [data-readonly="true"] .dp2-dirty-bar {
        display: none;
      }
    
      @container (max-width: 39em) {
        .dp2-settings-tab-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
        }
    
        .dp2-settings-tab {
          min-width: 0;
        }
      }
    
      @keyframes dp2-settings-panel-in {
        from {
          opacity: 0;
          filter: blur(var(--dpui-blur-enter));
          transform: translateX(var(--dp2-panel-shift, var(--dpui-dist-travel)));
        }
        to {
          opacity: 1;
          filter: none;
          transform: none;
        }
      }
    
      @keyframes dp2-dirty-in {
        from {
          opacity: 0;
          transform: translateY(var(--dpui-dist-nudge));
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
    
      /* --- src/patterns/models/models.css --- */
      .dp2-model-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        min-width: 0;
      }
    
      .dp2-model-toolbar {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px 12px;
      }
    
      .dp2-model-search {
        position: relative;
        flex: 1 1 200px;
        min-width: 0;
      }
    
      .dp2-model-search .dp2-input {
        padding-right: 54px;
      }
    
      .dp2-model-search-clear {
        position: absolute;
        top: 50%;
        right: 4px;
        transform: translateY(-50%);
        border: 0;
        border-radius: var(--dpui-r-xs);
        padding: 2px 6px;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        cursor: pointer;
      }
    
      @media (hover: hover) {
        .dp2-model-search-clear:hover {
          background: var(--dpui-hover);
          color: var(--dpui-text);
        }
      }
    
      .dp2-model-toolbar-actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
    
      .dp2-model-toolbar-actions .dp2-button {
        min-height: var(--dpui-control-h);
        border-radius: var(--dpui-r-sm);
      }
    
      .dp2-model-count {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        font-variant-numeric: tabular-nums;
        margin-right: 4px;
      }
    
      .dp2-model-empty {
        padding: 20px 12px;
        border-top: 0.5px solid var(--dpui-line);
        color: var(--dpui-muted);
        font-size: var(--dpui-fs-sm);
        text-align: center;
      }
    
      .dp2-model-groups {
        display: flex;
        flex-direction: column;
      }
    
      .dp2-model-group {
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-group-head {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        padding: 10px 0 6px;
        border: 0;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        font-weight: 650;
        letter-spacing: 0.03em;
        text-align: left;
      }
    
      .dp2-model-group-toggle {
        cursor: pointer;
        transition: color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      @media (hover: hover) {
        .dp2-model-group-toggle:hover {
          color: var(--dpui-text);
        }
      }
    
      .dp2-model-group-chevron {
        width: 12px;
        text-align: center;
      }
    
      .dp2-model-group-label {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-model-group-count {
        flex: none;
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
    
      .dp2-model-items {
        display: flex;
        flex-direction: column;
      }
    
      .dp2-model-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-row:first-child {
        border-top: 0;
      }
    
      .dp2-model-row[data-disabled="true"] {
        opacity: 0.52;
      }
    
      .dp2-model-row-info {
        display: flex;
        flex-direction: column;
        gap: 3px;
        flex: 1 1 auto;
        min-width: 0;
      }
    
      .dp2-model-row-title-line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
    
      .dp2-model-row-name {
        color: var(--dpui-text);
        font-size: var(--dpui-fs-md);
        font-weight: 500;
        line-height: 20px;
        overflow-wrap: anywhere;
      }
    
      .dp2-model-row-desc,
      .dp2-model-row-meta {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 18px;
        overflow-wrap: anywhere;
      }
    
      .dp2-model-row-trailing {
        display: flex;
        align-items: center;
        flex: none;
        gap: 8px;
      }
    
      .dp2-model-row-actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
    
      .dp2-model-skeleton {
        display: flex;
        flex-direction: column;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-skeleton-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 0;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-model-skeleton-row:first-child {
        border-top: 0;
      }
    
      .dp2-model-skeleton-lines {
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1 1 auto;
        min-width: 0;
      }
    
      .dp2-model-skeleton-title,
      .dp2-model-skeleton-desc,
      .dp2-model-skeleton-switch {
        display: block;
        background: var(--dpui-track);
        opacity: 0.72;
      }
    
      .dp2-model-skeleton-title {
        width: 38%;
        min-width: 110px;
        height: 14px;
        border-radius: var(--dpui-r-xs);
      }
    
      .dp2-model-skeleton-desc {
        width: 62%;
        min-width: 160px;
        height: 11px;
        border-radius: var(--dpui-r-xs);
      }
    
      .dp2-model-skeleton-switch {
        flex: none;
        width: 36px;
        height: 20px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
      }
    
      /* --- src/patterns/quota/quota.css --- */
      /* Progress bars */
      .dp2-quota-bar,
      .dp2-segmented-quota {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
      }
    
      .dp2-quota-bar[data-disabled="true"] {
        opacity: 0.52;
      }
    
      .dp2-quota-bar-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-quota-bar-label {
        color: var(--dpui-text);
        font-weight: 500;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-quota-bar-value {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex: none;
        color: var(--dpui-muted);
        font-variant-numeric: tabular-nums;
      }
    
      .dp2-quota-bar-badge {
        padding: 0 5px;
      }
    
      .dp2-quota-track,
      .dp2-segmented-quota-track {
        position: relative;
        display: flex;
        width: 100%;
        height: 6px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-track);
        overflow: hidden;
      }
    
      .dp2-quota-bar[data-size="sm"] .dp2-quota-track {
        height: 4px;
      }
    
      .dp2-quota-fill,
      .dp2-segmented-quota-slice {
        height: 100%;
        background: var(--dpui-accent);
        transition: width var(--dpui-dur-slide) var(--dpui-ease);
      }
    
      .dp2-quota-fill {
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
      }
    
      .dp2-quota-fill[data-tone="ok"],
      .dp2-segmented-quota-slice[data-tone="ok"] {
        background: var(--dpui-success);
      }
    
      .dp2-quota-fill[data-tone="warn"],
      .dp2-segmented-quota-slice[data-tone="warn"] {
        background: var(--dpui-warning);
      }
    
      .dp2-quota-fill[data-tone="error"],
      .dp2-segmented-quota-slice[data-tone="error"] {
        background: var(--dpui-error);
      }
    
      .dp2-quota-fill[data-tone="idle"],
      .dp2-quota-fill[data-tone="default"],
      .dp2-segmented-quota-slice[data-tone="idle"],
      .dp2-segmented-quota-slice[data-tone="default"] {
        background: var(--dpui-idle);
      }
    
      .dp2-quota-bar-subtitle {
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 1.45;
      }
    
      .dp2-segmented-quota-legend {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px 12px;
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-segmented-quota-legend-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: var(--dpui-subtle);
      }
    
      .dp2-segmented-quota-legend-label {
        color: var(--dpui-text);
      }
    
      .dp2-segmented-quota-legend-value {
        font-variant-numeric: tabular-nums;
      }
    
      /* Composer pill trigger \u2014 compact and restrained for DSH composer bars */
      .dp2-quota-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 26px;
        padding: 0 9px;
        border: 1px solid var(--dpui-border);
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: transparent;
        color: var(--dpui-muted);
        font: inherit;
        font-size: var(--dpui-fs-xs);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        transition:
          background-color var(--dpui-dur-feedback) var(--dpui-ease),
          border-color var(--dpui-dur-feedback) var(--dpui-ease),
          color var(--dpui-dur-feedback) var(--dpui-ease);
      }
    
      .dp2-quota-pill[aria-expanded="true"] {
        background: var(--dpui-hover);
        border-color: var(--dpui-border);
        color: var(--dpui-text);
      }
    
      @media (hover: hover) {
        .dp2-quota-pill:hover:not(:disabled) {
          background: var(--dpui-hover);
          border-color: var(--dpui-border);
          color: var(--dpui-text);
        }
      }
    
      .dp2-quota-pill:disabled {
        cursor: not-allowed;
        opacity: 0.48;
      }
    
      .dp2-quota-pill-label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
    
      .dp2-quota-pill-bars {
        display: inline-flex;
        flex-direction: column;
        justify-content: center;
        flex: none;
        width: 28px;
        gap: 2px;
      }
    
      .dp2-quota-pill-bars[data-sparse="true"] {
        gap: 3px;
      }
    
      .dp2-quota-mini-bar {
        display: block;
        width: 100%;
        height: 3px;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-track);
        overflow: hidden;
      }
    
      .dp2-quota-pill-bars[data-count="3"] .dp2-quota-mini-bar {
        height: 4px;
      }
    
      .dp2-quota-pill-bars[data-count="2"] .dp2-quota-mini-bar {
        height: 5px;
      }
    
      .dp2-quota-pill-bars[data-count="1"] .dp2-quota-mini-bar {
        height: 6px;
      }
    
      .dp2-quota-mini-fill {
        display: block;
        height: 100%;
        border-radius: var(--dpui-r-pill);
        corner-shape: round;
        background: var(--dpui-accent);
        transition: width var(--dpui-dur-slide) var(--dpui-ease);
      }
    
      .dp2-quota-mini-bar[data-tone="ok"] .dp2-quota-mini-fill {
        background: var(--dpui-success);
      }
    
      .dp2-quota-mini-bar[data-tone="warn"] .dp2-quota-mini-fill {
        background: var(--dpui-warning);
      }
    
      .dp2-quota-mini-bar[data-tone="error"] .dp2-quota-mini-fill {
        background: var(--dpui-error);
      }
    
      .dp2-quota-mini-bar[data-tone="idle"] .dp2-quota-mini-fill,
      .dp2-quota-mini-bar[data-tone="default"] .dp2-quota-mini-fill {
        background: var(--dpui-idle);
      }
    
      .dp2-quota-pill[data-compact="true"] {
        padding: 0 7px;
        gap: 5px;
      }
    
      .dp2-quota-pill-flag {
        color: var(--dpui-warning);
        font-size: var(--dpui-fs-xs);
      }
    
      .dp2-quota-popover {
        min-width: 280px;
      }
    
      .dp2-quota-popover-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    
      .dp2-quota-popover-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 8px;
        border-top: 0.5px solid var(--dpui-line);
      }
    
      .dp2-quota-popover-footer[data-split="true"] {
        justify-content: space-between;
      }
    
      /* TurnUsageLine \u2014 compact, pure-presentational single-line usage summary */
      .dp2-turn-usage {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        max-width: 100%;
        min-width: 0;
        color: var(--dpui-subtle);
        font-size: var(--dpui-fs-xs);
        line-height: 1.4;
        font-variant-numeric: tabular-nums;
        -webkit-user-select: text;
        user-select: text;
      }
    
      .dp2-turn-usage[data-loading="true"] {
        opacity: 0.64;
      }
    
      .dp2-turn-usage-leading {
        display: inline-flex;
        align-items: center;
        flex: none;
        color: var(--dpui-caption);
      }
    
      .dp2-turn-usage-items {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 8px;
        min-width: 0;
      }
    
      .dp2-turn-usage-item {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-width: 0;
        max-width: 100%;
      }
    
      .dp2-turn-usage-item + .dp2-turn-usage-item::before {
        content: "\xB7";
        margin-right: 4px;
        color: var(--dpui-caption);
      }
    
      .dp2-turn-usage-item[data-tone="ok"] .dp2-turn-usage-value {
        color: var(--dpui-success);
      }
    
      .dp2-turn-usage-item[data-tone="warn"] .dp2-turn-usage-value {
        color: var(--dpui-warning);
      }
    
      .dp2-turn-usage-item[data-tone="error"] .dp2-turn-usage-value {
        color: var(--dpui-error);
      }
    
      .dp2-turn-usage-item[data-tone="brand"] .dp2-turn-usage-value {
        color: var(--dpui-accent);
      }
    
      .dp2-turn-usage-item[data-tone="idle"] .dp2-turn-usage-value {
        color: var(--dpui-idle);
      }
    
      .dp2-turn-usage-label {
        color: var(--dpui-caption);
        white-space: nowrap;
      }
    
      .dp2-turn-usage-value {
        color: var(--dpui-muted);
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    
      .dp2-turn-usage-approx {
        color: var(--dpui-caption);
        flex: none;
      }
    
      .dp2-turn-usage-loading {
        color: var(--dpui-caption);
      }
    
      .dp2-turn-usage-refresh {
        flex: none;
        padding: 2px 6px;
        min-height: 22px;
        font-size: var(--dpui-fs-xs);
        color: var(--dpui-subtle);
      }
    
      @media (hover: hover) {
        .dp2-turn-usage-refresh:hover:not(:disabled) {
          color: var(--dpui-text);
          background: var(--dpui-hover);
        }
      }
    }
    `;var ze="2026-12-26.1";var $n={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},jn={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var Fn="data-dpui-style",gn="data-dpui-rev",vn=Symbol.for("dsh-provider-ui.style-refcount.v2"),hn=globalThis;function Dt(){return hn[vn]||(hn[vn]={counts:new WeakMap}),hn[vn].counts}function Lt(e,n){return e.localeCompare(n,"en",{numeric:!0})}function Xe(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=Dt(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${Fn}="${"v2"}"]`,i=e.head.querySelector(r);if(!i)i=e.createElement("style"),i.setAttribute(Fn,"v2"),i.setAttribute(gn,ze),i.textContent=We,e.head.appendChild(i);else{let d=i.getAttribute(gn)??"";Lt(ze,d)>0&&(i.setAttribute(gn,ze),i.textContent=We)}let o=!1;return()=>{if(o)return;o=!0;let d=n.get(e)??0;d<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,d-1)}}function qt(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function zt(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function Bn(e,n){if(zt(e))return 0;let t=$n[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let i=r.getComputedStyle(e).getPropertyValue(jn[n]);return qt(i)??t}catch{return t}}var Vn=require("react"),Gn="data-dpui-gutter",bn=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),xn=globalThis;function Ut(){return xn[bn]||(xn[bn]=new WeakMap),xn[bn]}function $t(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function Kn(e,n=!0){(0,Vn.useEffect)(()=>{if(!n)return;let t=$t(e.current);if(!t)return;let r=Ut(),i=r.get(t)??0;return r.set(t,i+1),i===0&&t.setAttribute(Gn,"stable"),()=>{let o=r.get(t)??0;o<=1?(r.delete(t),t.removeAttribute(Gn)):r.set(t,o-1)}},[n,e])}var Hn="data-dpui-page-zoom";function Qn(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function $e(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(Hn)??e.documentElement?.getAttribute(Hn);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?Qn(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let i=e.documentElement?Qn(t.getComputedStyle(e.documentElement).zoom):null;if(i!==null&&i!==1)return i}return 1}function Xn(e,n=$e()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function wn(e,n=$e()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function Zn(e=typeof window>"u"?void 0:window,n=$e(e?.document)){return wn({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function _e(e,n){return Number.isFinite(e)?e:n}function Jn(e,n,t,r={}){let i=Math.max(0,_e(r.margin??12,12)),o=Math.max(0,_e(r.gap??8,8)),d=r.side??"above",f=r.align??"end",p=Math.max(0,_e(n.width,0)),a=Math.max(0,_e(n.height,0)),l=Math.max(0,_e(t.width,0)),m=Math.max(0,_e(t.height,0)),g={above:Math.max(0,e.top-o-i),below:Math.max(0,m-e.bottom-o-i),left:Math.max(0,e.left-o-i),right:Math.max(0,l-e.right-o-i)},v={above:"below",below:"above",left:"right",right:"left"},u=d==="left"||d==="right"?p:a,h=v[d],c=g[d]>=u||g[d]>=g[h]?d:h,y=Math.max(0,_e(r.minHeight??120,120)),b=c==="above"||c==="below"?g[c]:Math.max(0,m-i*2),k=Math.min(r.maxHeight??520,Math.max(y,b)),S=Math.max(0,Math.min(k,Math.max(y,m-i*2))),_=Math.min(a,S),I=f==="end"?e.right-p:e.left,T=f==="end"?"right":"left",w=I,$=e.bottom+o,oe=`${T} top`;c==="above"?(w=I,$=e.top-_-o,oe=`${T} bottom`):c==="below"?(w=I,$=e.bottom+o,oe=`${T} top`):c==="left"?(w=e.left-p-o,$=e.bottom-_,oe="right bottom"):(w=e.right+o,$=e.bottom-_,oe="left bottom");let Q=Math.max(i,l-p-i),de=Math.max(i,m-_-i);return w=Math.min(Math.max(i,w),Q),$=Math.min(Math.max(i,$),de),{left:w,top:$,maxHeight:S,side:c,transformOrigin:oe}}var Yn=Symbol.for("dsh-provider-ui.overlay-registry.v2"),Wn=globalThis;function jt(){let e=Wn[Yn];if(e)return e;let n={popovers:new Map,modals:[]};return Wn[Yn]=n,n}function et(e,n){let t=jt();for(let[i,o]of Array.from(t.popovers.entries()))i!==e&&o.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}var G=require("react");function Ae({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[i,o]=(0,G.useState)(e),[d,f]=(0,G.useState)(!1),p=(0,G.useRef)(!1),a=(0,G.useRef)(!1),l=(0,G.useRef)(e),m=(0,G.useRef)(e),g=(0,G.useRef)(null),v=(0,G.useCallback)(()=>{g.current!==null&&(clearTimeout(g.current),g.current=null)},[]);(0,G.useEffect)(()=>v,[v]),(0,G.useEffect)(()=>{!p.current&&!a.current&&(m.current=e,l.current=e,o(e))},[e]);let u=(0,G.useCallback)(T=>{v(),a.current=!1;let w=r?T.trim():T;m.current=w,l.current=w,w!==T&&o(w),w!==e&&n(w)},[v,n,r,e]),h=(0,G.useCallback)(T=>{t<=0||(v(),g.current=setTimeout(()=>{g.current=null,p.current||u(T)},t))},[v,t,u]),c=(0,G.useCallback)(()=>{p.current||u(m.current)},[u]),y=(0,G.useCallback)(()=>{v(),a.current=!1;let T=l.current;m.current=T,o(T)},[v]),b=(0,G.useCallback)(T=>{let w=T.target.value;a.current||(l.current=e,a.current=!0),m.current=w,o(w),p.current||h(w)},[h,e]),k=(0,G.useCallback)(()=>{p.current=!0,f(!0),v()},[v]),S=(0,G.useCallback)(T=>{p.current=!1,f(!1);let w=T.currentTarget.value;m.current=w,o(w),h(w)},[h]),_=(0,G.useCallback)(()=>{!p.current&&a.current&&u(m.current)},[u]),I=(0,G.useCallback)(T=>{p.current||T.nativeEvent.isComposing||(T.key==="Escape"?(T.preventDefault(),y()):T.key==="Enter"&&T.currentTarget.tagName==="INPUT"&&u(m.current))},[u,y]);return{value:i,dirty:i!==e,composing:d,commitNow:c,revert:y,inputProps:{value:i,onChange:b,onCompositionStart:k,onCompositionEnd:S,onBlur:_,onKeyDown:I}}}var M=require("react");function Ft(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function nt(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function yn(e,n){if(n.size===0)return e;let t={...e};for(let[r,i]of n)t[r]=i.value;return t}function Bt(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let i of r.keys)t.add(i);return t}function kn({source:e,revision:n,onCommit:t,isFieldEqual:r=Ft,rejectedMessage:i="Settings update was rejected"}){let o=(0,M.useRef)(e),d=(0,M.useRef)(n),f=(0,M.useRef)(t),p=(0,M.useRef)(r),a=(0,M.useRef)(i),l=(0,M.useRef)(!0),m=(0,M.useRef)(0),g=(0,M.useRef)(!1),v=(0,M.useRef)(null),u=(0,M.useRef)([]),h=(0,M.useRef)(new Map),c=(0,M.useRef)({}),y=(0,M.useRef)(new Map),[b,k]=(0,M.useState)(()=>new Map),[S,_]=(0,M.useState)(()=>new Set),[I,T]=(0,M.useState)(()=>({})),w=(0,M.useCallback)(()=>{for(let[C,P]of h.current)nt(P,o.current[C],d.current,p.current)&&h.current.delete(C)},[]),$=(0,M.useCallback)(()=>{l.current&&(w(),k(new Map(h.current)),_(Bt(v.current,u.current)),T({...c.current}))},[w]);(0,M.useEffect)(()=>(l.current=!0,()=>{l.current=!1}),[]),(0,M.useEffect)(()=>{o.current=e,d.current=n,f.current=t,p.current=r,a.current=i,w()},[r,t,w,i,n,e]);let oe=(0,M.useCallback)(async()=>{if(!g.current){g.current=!0;try{for(;u.current.length>0;){let C=u.current.shift();v.current=C,$();let P=yn(o.current,h.current),z=!1,ee;try{z=await f.current(C.patch,P)!==!1,z||(ee=new Error(a.current))}catch(L){z=!1,ee=L}v.current=null;for(let L of C.keys){let X=h.current.get(L);!X||X.generation!==C.generation||(z?p.current(o.current[L],X.value)?h.current.delete(L):h.current.set(L,{...X,settled:!0,settledRevision:d.current}):(h.current.delete(L),c.current={...c.current,[L]:ee},y.current.set(L,C.patch)))}$();for(let L of C.resolvers)L(z)}}finally{g.current=!1,v.current=null}}},[$]),Q=(0,M.useCallback)(C=>{let P=Object.keys(C);if(P.length===0)return Promise.resolve(!0);w();let z=yn(o.current,h.current);if(!P.some(N=>!p.current(z[N],C[N])||c.current[N]!==void 0))return Promise.resolve(!0);let L=++m.current,X={...c.current};for(let N of P){delete X[N],y.current.delete(N);let O=h.current.get(N);h.current.set(N,{value:C[N],generation:L,settled:!1,baseValue:O?O.baseValue:o.current[N],settledRevision:void 0})}c.current=X;let ke=P.map(String).toSorted().join("\0");return new Promise(N=>{let O=u.current[u.current.length-1];O&&O.keySig===ke?(O.patch={...O.patch,...C},O.generation=L,O.resolvers.push(N)):u.current.push({keys:P,keySig:ke,patch:{...C},generation:L,resolvers:[N]}),$(),oe()})},[oe,w,$]),de=(0,M.useCallback)((C,P)=>{let z={[C]:P};return Q(z)},[Q]),be=(0,M.useCallback)(async C=>{if(C!==void 0){let ee=y.current.get(C);return ee?Q(ee):!0}let P=Array.from(new Set(y.current.values()));if(P.length===0)return!0;let z=!0;for(let ee of P)await Q(ee)||(z=!1);return z},[Q]),ce=(0,M.useCallback)(C=>{if(C!==void 0){if(c.current[C]===void 0&&!y.current.has(C))return;let P={...c.current};delete P[C],c.current=P,y.current.delete(C)}else{if(Object.keys(c.current).length===0&&y.current.size===0)return;c.current={},y.current.clear()}$()},[$]),B;for(let[C,P]of b)nt(P,e[C],n,r)&&(B??=new Map(b),B.delete(C));B&&k(B);let ue=(0,M.useMemo)(()=>yn(e,b),[e,b]),Y=(0,M.useCallback)(C=>S.has(C),[S]),ye=(0,M.useCallback)(C=>I[C],[I]);return{value:ue,pending:S.size>0,pendingKeys:S,errors:I,isPending:Y,errorOf:ye,update:Q,setField:de,retry:be,clearError:ce}}var Ze=require("react/jsx-runtime"),Z=require("react");var Je={isMobile:!1,embedded:!1,messages:He},en=(0,Z.createContext)(Je);function rt(e){let[n,t]=(0,Z.useState)(()=>e&&typeof document<"u"?Ye(document):void 0);return(0,Z.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(Ye(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let i=new window.MutationObserver(r);return i.observe(document.documentElement,{attributeFilter:["lang"]}),()=>i.disconnect()},[e]),e?n:void 0}function J(){return(0,Z.useContext)(en)}function it({portal:e,viewport:n,theme:t,locale:r,isMobile:i,embedded:o,close:d,messages:f,children:p}){(0,Z.useInsertionEffect)(()=>Xe(),[]);let a=(0,Z.useContext)(en),l=a===Je,m=r===void 0&&a.locale===void 0,g=rt(m),v=r??a.locale??g,u=(0,Z.useMemo)(()=>{let c=l||r!==void 0&&r!==a.locale?Qe(v):a.messages;return f?{...c,...f}:c},[l,r,f,a.locale,a.messages,v]),h=(0,Z.useMemo)(()=>({portal:e??a.portal,viewport:n??a.viewport,theme:t??a.theme,locale:v,isMobile:i??a.isMobile,embedded:o??a.embedded,close:d??a.close,messages:u}),[d,o,i,u,a,e,v,t,n]);return(0,Ze.jsx)(en.Provider,{value:h,children:p})}function tt(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function De({theme:e,contents:n=!1,className:t,style:r,ref:i,children:o,...d}){let f=J(),p=f===Je,a=rt(p),[l,m]=(0,Z.useState)(()=>typeof document>"u"?void 0:tt(document));(0,Z.useInsertionEffect)(()=>Xe(),[]),(0,Z.useEffect)(()=>{let k=()=>m(tt(document));k();let S=new window.MutationObserver(k);for(let _ of[document.documentElement,document.body])S.observe(_,{attributeFilter:["class","data-ds-dark-theme"]});return()=>S.disconnect()},[]);let g=l??"light",v=e??f.theme,u=v??l,h=v&&v!==g?v:void 0,c=n?{display:"contents",...r}:r,y=(0,Z.useMemo)(()=>p&&a?{...Je,locale:a,messages:Qe(a)}:null,[a,p]),b=y?(0,Ze.jsx)(en.Provider,{value:y,children:o}):o;return(0,Ze.jsx)("div",{...d,ref:i,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":u,"data-dpui-theme-force":h,style:c,children:b})}var Se=require("react/jsx-runtime"),fe=require("react");var V=(...e)=>e.filter(Boolean).join(" ");function je(e,n){return typeof e=="string"&&e.length>0?e:n}function H({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:i,className:o,type:d="button",children:f,ref:p,...a}){return(0,Se.jsxs)("button",{...a,ref:p,type:d,className:V("dp2-button",o),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:i||t,"aria-busy":t||void 0,children:[t?(0,Se.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,Se.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:f})]})}function Sn({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:i=3e3,onKeyDown:o,variant:d="danger",...f}){let{messages:p}=J(),[a,l]=(0,fe.useState)(!1),m=(0,fe.useRef)(null);r&&a&&l(!1);let g=(0,fe.useCallback)(()=>{m.current!==null&&clearTimeout(m.current),m.current=null},[]);return(0,fe.useEffect)(()=>g,[g]),(0,fe.useEffect)(()=>{r&&g()},[g,r]),(0,Se.jsx)(H,{...f,variant:d,disabled:r,onClick:()=>{if(!r){if(a){g(),l(!1),t();return}l(!0),g(),m.current=setTimeout(()=>{m.current=null,l(!1)},i)}},onKeyDown:h=>{a&&h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),g(),l(!1)),o?.(h)},"aria-live":"polite","data-confirming":a?"true":void 0,children:a?n??p.confirm:e})}function se({checked:e,onChange:n,disabled:t,className:r,ref:i,...o}){let[d,f]=(0,fe.useState)(!1);return(0,Se.jsx)("button",{...o,ref:i,type:"button",role:"switch",className:V("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":d?"true":void 0,onClick:()=>{t||(f(!0),n(!e))},children:(0,Se.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var me=require("react/jsx-runtime"),at=require("react");function Ne({className:e,ref:n,...t}){return(0,me.jsx)("input",{...t,ref:n,className:V("dp2-input",e)})}function Nn({showLabel:e,hideLabel:n,hideOnBlur:t=!1,autoComplete:r="off",spellCheck:i=!1,className:o,style:d,inputClassName:f,inputStyle:p,disabled:a,ref:l,...m}){let{messages:g}=J(),[v,u]=(0,at.useState)(!1),h=v?n??g.hideSecret:e??g.showSecret,c=v?je(n,g.hideSecret):je(e,g.showSecret);return(0,me.jsxs)("span",{className:V("dp2-secret-input",o),style:d,"data-disabled":a?"true":void 0,onBlur:y=>{t&&v&&!y.currentTarget.contains(y.relatedTarget)&&u(!1)},children:[(0,me.jsx)("input",{...m,ref:l,disabled:a,autoComplete:r,spellCheck:i,type:v?"text":"password",className:V("dp2-secret-input-field",f),style:p}),(0,me.jsx)("button",{type:"button",className:"dp2-secret-input-toggle",disabled:a,"aria-label":c,"aria-pressed":v,onClick:()=>u(y=>!y),children:(0,me.jsx)("span",{"aria-hidden":"true",children:h})})]})}function nn({className:e,ref:n,...t}){return(0,me.jsx)("textarea",{...t,ref:n,className:V("dp2-textarea",e)})}function Tn({className:e,ref:n,...t}){return(0,me.jsx)("select",{...t,ref:n,className:V("dp2-select",e)})}var ne=require("react/jsx-runtime"),tn=require("react");function xe({tone:e="default",className:n,...t}){return(0,ne.jsx)("span",{...t,className:V("dp2-tag",n),"data-tone":e})}function En({active:e=!1,className:n,ref:t,type:r="button",...i}){return(0,ne.jsx)("button",{...i,ref:t,type:r,className:V("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Fe({tone:e="idle",className:n,...t}){return(0,ne.jsx)("span",{...t,"aria-hidden":"true",className:V("dp2-status-dot",n),"data-tone":e})}function ge({kind:e="info",icon:n,title:t,action:r,dismissible:i=!1,onDismiss:o,dismissLabel:d,role:f,className:p,children:a,...l}){let{messages:m}=J(),[g,v]=(0,tn.useState)(!1);if(g)return null;let u=d??m.dismiss,h=je(d,m.dismiss),c=r!==void 0||i;return(0,ne.jsxs)("div",{...l,className:V("dp2-notice",p),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":i?"true":void 0,role:f??(e==="error"?"alert":"status"),children:[n!==void 0?(0,ne.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,ne.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,ne.jsx)("div",{className:"dp2-notice-title",children:t}):null,a!==void 0?(0,ne.jsx)("div",{className:"dp2-notice-content",children:a}):null]}),c?(0,ne.jsxs)("div",{className:"dp2-notice-actions",children:[r,i?(0,ne.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":h,onClick:()=>{o||v(!0),o?.()},children:(0,ne.jsx)("span",{"aria-hidden":"true",children:u})}):null]}):null]})}function rn({label:e,value:n,className:t,...r}){return(0,ne.jsxs)("div",{...r,className:V("dp2-key-value",t),children:[(0,ne.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,ne.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var Te=require("react/jsx-runtime");function Oe({as:e="span",size:n="sm",tone:t="default",weight:r,mono:i=!1,truncate:o=!1,wrap:d,htmlFor:f,className:p,...a}){return(0,Te.jsx)(e,{...a,htmlFor:e==="label"?f:void 0,className:V("dp2-text",p),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":i?"true":void 0,"data-truncate":o?"true":void 0,"data-wrap":d})}function an({icon:e,title:n,description:t,action:r,surface:i="card",align:o="center",compact:d=!1,className:f,...p}){return(0,Te.jsxs)("div",{...p,className:V("dp2-empty-state",f),"data-surface":i,"data-align":o,"data-compact":d?"true":void 0,children:[e!==void 0?(0,Te.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,Te.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,Te.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,Te.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var Be=require("react/jsx-runtime");function Me({gap:e,className:n,style:t,...r}){return(0,Be.jsx)("div",{...r,className:V("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function Le({gap:e,between:n=!1,wrap:t=!0,align:r,className:i,style:o,...d}){return(0,Be.jsx)("div",{...d,className:V("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",i),"data-align":r&&r!=="center"?r:void 0,style:{...o,...e?{"--dp2-row-gap":e}:void 0}})}function on({gap:e,minColumn:n,className:t,style:r,...i}){return(0,Be.jsx)("div",{...i,className:V("dp2-grid",t),style:{...r,...e?{"--dp2-grid-gap":e}:void 0,...n?{"--dp2-grid-min":n}:void 0}})}function Cn({as:e="section",active:n=!1,className:t,...r}){return(0,Be.jsx)(e,{...r,className:V("dp2-card",t),"data-active":n?"true":void 0})}var dn=require("react/jsx-runtime"),re=require("react");function sn({className:e,children:n,ref:t,...r}){return(0,dn.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function Gt(e){return e.querySelector('[data-active="true"]')}function ln(e){let n=(0,re.useRef)(null),t=(0,re.useRef)(null),r=(0,re.useRef)(null),i=(0,re.useRef)(null),o=(0,re.useRef)(!1),d=(0,re.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),f=(0,re.useCallback)(()=>{let l=n.current;if(!l)return;let m=Gt(l);if(!m){i.current=null,o.current=!1,l.removeAttribute("data-has-highlight"),l.removeAttribute("data-pill-animated");return}let g=l.getBoundingClientRect(),v=m.getBoundingClientRect();if(g.width<=0||v.width<=0||v.height<=0)return;let u=l.offsetWidth>0?g.width/l.offsetWidth:1,h=Number.isFinite(u)&&u>0?u:1,c=Math.round(((v.left-g.left)/h-l.clientLeft)*100)/100,y=Math.round(((v.top-g.top)/h-l.clientTop)*100)/100,b=Math.round(v.width/h*100)/100,k=Math.round(v.height/h*100)/100,S=i.current;S&&S.x===c&&S.y===y&&S.w===b&&S.h===k||(i.current={x:c,y,w:b,h:k},l.style.setProperty("--dp2-highlight-x",`${c}px`),l.style.setProperty("--dp2-highlight-y",`${y}px`),l.style.setProperty("--dp2-highlight-w",`${b}px`),l.style.setProperty("--dp2-highlight-h",`${k}px`),l.setAttribute("data-has-highlight","true"),o.current||(o.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),p=(0,re.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){f();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,f()})},[f]),a=(0,re.useCallback)(()=>{d(),i.current=null,o.current=!1;let l=n.current;l&&(l.removeAttribute("data-has-highlight"),l.removeAttribute("data-pill-animated"),l.style.removeProperty("--dp2-highlight-x"),l.style.removeProperty("--dp2-highlight-y"),l.style.removeProperty("--dp2-highlight-w"),l.style.removeProperty("--dp2-highlight-h"))},[d]);return(0,re.useLayoutEffect)(f,[e,f]),(0,re.useLayoutEffect)(()=>{let l=n.current;if(!l)return a;let m=typeof ResizeObserver=="function"?new ResizeObserver(p):null,g=new Set,v=()=>{if(!m)return;let c=new Set(Array.from(l.children));for(let y of g)c.has(y)||(m.unobserve(y),g.delete(y));for(let y of c)g.has(y)||(m.observe(y),g.add(y))};m?.observe(l),v();let u=typeof MutationObserver=="function"?new MutationObserver(()=>{v(),p()}):null;u?.observe(l,{childList:!0});let h=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{h||p()}),()=>{h=!0,u?.disconnect(),m?.disconnect(),g.clear(),a()}},[p,a]),{ref:n,handle:{reflow:p,release:a}}}function ot(e,n,t){for(let r=1;r<=e.length;r+=1){let i=(n+t*r+e.length)%e.length;if(!e[i]?.disabled)return i}return-1}function _n(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function On({options:e,value:n,onChange:t,ariaLabel:r,disabled:i=!1,className:o}){let{ref:d}=ln(n),f=(0,re.useRef)([]),p=e.findIndex(m=>m.value===n&&!m.disabled),a=p>=0?p:_n(e,!1),l=(m,g)=>{if(i)return;let v=-1;if(m.key==="ArrowRight"||m.key==="ArrowDown"?v=ot(e,g,1):m.key==="ArrowLeft"||m.key==="ArrowUp"?v=ot(e,g,-1):m.key==="Home"?v=_n(e,!1):m.key==="End"&&(v=_n(e,!0)),v<0)return;m.preventDefault(),f.current[v]?.focus();let u=e[v];u&&!u.disabled&&u.value!==n&&t(u.value)};return(0,dn.jsx)(sn,{ref:d,className:o,role:"radiogroup","aria-label":r,"aria-disabled":i||void 0,children:e.map((m,g)=>{let v=m.value===n,u=i||m.disabled;return(0,dn.jsx)("button",{ref:h=>{f.current[g]=h},type:"button",className:"dp2-segment",role:"radio","aria-checked":v,"data-active":v?"true":void 0,tabIndex:g===a?0:-1,disabled:u,onClick:()=>{!u&&m.value!==n&&t(m.value)},onKeyDown:h=>l(h,g),children:m.label},m.value)})})}var W=require("react/jsx-runtime"),R=Pt(require("react"),1);var Vt=280,Kt=160;function Ht(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function dt(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Qt(e,n){let[t,r]=(0,R.useState)(e),[i,o]=(0,R.useState)(e),d=(0,R.useRef)(void 0);return e&&!t&&r(!0),!e&&i&&o(!1),(0,R.useEffect)(()=>()=>{d.current!==void 0&&clearTimeout(d.current)},[]),(0,R.useEffect)(()=>{if(e){d.current!==void 0&&(clearTimeout(d.current),d.current=void 0);let a=!1;return queueMicrotask(()=>{a||o(!0)}),()=>{a=!0}}if(!t)return;let f=n.current,p=f?Bn(f,"exit"):0;if(p<=0){let a=!1;return queueMicrotask(()=>{a||r(!1)}),()=>{a=!0}}return d.current=setTimeout(()=>{d.current=void 0,r(!1)},p),()=>{d.current!==void 0&&(clearTimeout(d.current),d.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&i}}function Yt(e){return e!==null&&!e.closest("[inert]")}function Wt(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function st({trigger:e,title:n,children:t,open:r,defaultOpen:i=!1,onOpenChange:o,closeLabel:d,showClose:f=!0,headerAction:p,className:a,side:l="above",align:m="end"}){let g=J(),v=d??g.messages.close,u=(0,R.useRef)(null),h=(0,R.useRef)(null),c=(0,R.useRef)(null),[y,b]=(0,R.useState)(i),k=r!==void 0,S=k?r:y,[_,I]=(0,R.useState)(null),{present:T,visible:w}=Qt(S,h),$=(0,R.useRef)(S);(0,R.useEffect)(()=>{$.current=S},[S]);let Q=`dp2-popover-${(0,R.useId)()}`,de=`${Q}-title`,be=typeof n=="string"&&n.trim().length>0,ce=(0,R.useRef)(null),B=(0,R.useCallback)(N=>{N&&!Yt(u.current)||(N&&(c.current=u.current),$.current=N,k||b(N),o?.(N))},[k,o]),ue=(0,R.useCallback)(()=>{let N=u.current,O=h.current;if(!N||!O||typeof window>"u")return;let K=$e(N.ownerDocument),x=Xn(N.getBoundingClientRect(),K),j=g.viewport?wn(g.viewport,K):Zn(window,K);I(Jn(x,{width:O.offsetWidth||Vt,height:O.offsetHeight||Kt},j,{side:l,align:m}))},[m,l,g.viewport]);(0,R.useLayoutEffect)(()=>{if(!T)return;ue();let N=h.current,O=u.current,K=typeof ResizeObserver>"u"?null:new ResizeObserver(ue);K&&(N&&K.observe(N),O&&K.observe(O));let x=()=>ue();return window.addEventListener("resize",x),window.addEventListener("scroll",x,!0),()=>{K?.disconnect(),window.removeEventListener("resize",x),window.removeEventListener("scroll",x,!0)}},[ue,T]),(0,R.useEffect)(()=>{if(!(!T||!S))return ce.current?.(),ce.current=et(Q,()=>B(!1)),()=>{ce.current?.(),ce.current=null}},[Q,S,T,B]);let Y=(0,R.useCallback)(N=>{N.key==="Escape"&&(N.preventDefault(),B(!1),dt(c,$))},[B]);(0,R.useEffect)(()=>{if(!T||!S||!w||typeof document>"u")return;let N=h.current;N&&!N.contains(document.activeElement)&&N.focus({preventScroll:!0})},[S,T,w]),(0,R.useEffect)(()=>{if(!T||!S||typeof document>"u")return;let N=O=>{let K=O.target;!K||u.current?.contains(K)||h.current?.contains(K)||B(!1)};return document.addEventListener("pointerdown",N,!0),g.portal||document.addEventListener("keydown",Y,!0),()=>{document.removeEventListener("pointerdown",N,!0),g.portal||document.removeEventListener("keydown",Y,!0)}},[Y,S,T,B,g.portal]);let ye=(0,R.useCallback)(N=>{let O=N.key;if(O!=="ArrowDown"&&O!=="ArrowUp"&&O!=="Home"&&O!=="End")return;let K=h.current;if(!K)return;let x=K.ownerDocument.activeElement;if(x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.tagName==="SELECT"))return;let j=Array.from(K.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(te=>!te.closest("[inert]")&&!te.hidden);if(j.length===0)return;N.preventDefault();let q=x?j.indexOf(x):-1,A=0;O==="Home"?A=0:O==="End"?A=j.length-1:O==="ArrowDown"?A=q<0?0:(q+1)%j.length:O==="ArrowUp"&&(A=q<0?j.length-1:(q-1+j.length)%j.length),j[A]?.focus()},[]),C=e.props.ref,P=e.props.onClick,z=(0,R.useCallback)(N=>{u.current=N,Ht(C,N)},[C]),ee=R.default.cloneElement(e,{ref:z,"aria-haspopup":"dialog","aria-expanded":S,onClick:N=>{P?.(N),N.defaultPrevented||B(!S)}}),L=T?(0,W.jsxs)("div",{ref:h,className:a?`dp2-popover ${a}`:"dp2-popover","data-open":w?"true":"false","data-placement":_?.side??l,role:"dialog","aria-label":be?n:void 0,"aria-labelledby":be?void 0:de,style:Wt(_,w),tabIndex:-1,onKeyDown:ye,children:[(0,W.jsxs)("div",{className:"dp2-overlay-head",children:[(0,W.jsx)("strong",{id:de,className:"dp2-overlay-title",title:be?n:void 0,children:n}),p!==void 0||f?(0,W.jsxs)("div",{className:"dp2-overlay-actions",children:[p,f?(0,W.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":v,onClick:()=>{B(!1),dt(c,$)},children:v}):null]}):null]}),(0,W.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,X=g.portal,ke=L?X?(0,W.jsx)(X,{onKeyDownCapture:Y,children:(0,W.jsx)(De,{contents:!0,children:L})}):L:null;return(0,W.jsxs)(W.Fragment,{children:[ee,ke]})}function lt({icon:e,description:n,className:t,children:r,type:i="button",...o}){return(0,W.jsxs)("button",{...o,type:i,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,W.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,W.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,W.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,W.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function ut({className:e}){return(0,W.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}var Ge=require("react/jsx-runtime");function le({title:e,children:n,className:t,...r}){return(0,Ge.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,Ge.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,Ge.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var pe=require("react/jsx-runtime"),pt=require("react");function Xt({title:e,description:n,actions:t,children:r,readOnly:i=!1,variant:o,className:d}){let f=J(),p=(0,pt.useRef)(null);Kn(p,!0);let a=o??(f.embedded?"embedded":"section"),l=e!==void 0||n!==void 0||t!==void 0;return(0,pe.jsxs)("div",{ref:p,className:d?`dp2-settings-page ${d}`:"dp2-settings-page","data-variant":a,"data-embedded":f.embedded?"true":"false","data-readonly":i?"true":void 0,children:[l?(0,pe.jsxs)("header",{className:"dp2-settings-header",children:[(0,pe.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,pe.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,pe.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,pe.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,pe.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:i,children:(0,pe.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function Mn(e){return(0,pe.jsx)(De,{className:"dp2-settings-root",children:(0,pe.jsx)(Xt,{...e})})}var ie=require("react/jsx-runtime");function F({title:e,description:n,control:t,aside:r,lead:i,children:o,note:d,noteTone:f="muted",busy:p=!1,error:a,onRetry:l,retryLabel:m,sub:g=!1,nested:v=!1,disabled:u=!1,layout:h="inline",controlWidth:c="compact",className:y,...b}){let{messages:k}=J(),S=t??o,_=a!=null&&a!==!1,I=["dp2-settings-row",y].filter(Boolean).join(" ");return(0,ie.jsxs)("div",{className:I,"data-layout":h,"data-control-width":c,"data-sub":g?"true":void 0,"data-nested":v?"true":void 0,"data-disabled":u?"true":void 0,"data-busy":p?"true":void 0,"data-error":_?"true":void 0,...b,children:[(0,ie.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,ie.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,ie.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[i!==void 0?(0,ie.jsx)("div",{className:"dp2-settings-row-lead",children:i}):null,(0,ie.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,ie.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,ie.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,d!==void 0?(0,ie.jsx)("div",{className:"dp2-settings-row-note","data-tone":f,children:d}):null,_?(0,ie.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,ie.jsx)("span",{className:"dp2-settings-row-error-text",children:a}),l?(0,ie.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:u||p,onClick:l,children:m??k.retry}):null]}):null]}),S!==void 0?(0,ie.jsx)("div",{className:"dp2-settings-row-control","aria-busy":p?"true":void 0,children:S}):null]})}var ve=require("react/jsx-runtime"),Re=require("react");function ct(e){return e.find(n=>!n.disabled)?.id}function Rn({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:i="Settings sections",className:o}){let[d,f]=(0,Re.useState)(()=>{let b=n??t;return b!==void 0&&e.some(k=>k.id===b&&!k.disabled)?b:ct(e)}),p=n??d??ct(e),a=e.findIndex(b=>b.id===p),[l,m]=(0,Re.useState)(()=>({index:a,direction:"none"})),g=(0,Re.useId)(),{ref:v}=ln(p),u=(0,Re.useRef)([]),h=l.direction;if(a>=0&&a!==l.index){let b=l.index>=0?a>l.index?"forward":"back":"none";h=b,m({index:a,direction:b})}let c=b=>{let k=e.findIndex(S=>S.id===b);k<0||e[k]?.disabled||(k!==a&&m({index:k,direction:a>=0?k>=a?"forward":"back":"none"}),n===void 0&&f(b),r?.(b))},y=(b,k)=>{let S=-1,_=b.key==="ArrowRight"||b.key==="ArrowDown"?1:b.key==="ArrowLeft"||b.key==="ArrowUp"?-1:0;if(_)for(let T=1;T<=e.length;T+=1){let w=(k+_*T+e.length)%e.length;if(!e[w]?.disabled){S=w;break}}else if(b.key==="Home")S=e.findIndex(T=>!T.disabled);else if(b.key==="End"){for(let T=e.length-1;T>=0;T-=1)if(!e[T]?.disabled){S=T;break}}if(S<0)return;b.preventDefault(),u.current[S]?.focus();let I=e[S];I&&c(I.id)};return(0,ve.jsxs)("div",{className:o?`dp2-settings-tabs ${o}`:"dp2-settings-tabs",children:[(0,ve.jsx)(sn,{ref:v,role:"tablist","aria-label":i,className:"dp2-settings-tab-list",children:e.map((b,k)=>{let S=b.id===p;return(0,ve.jsxs)("button",{ref:_=>{u.current[k]=_},type:"button",role:"tab",id:`${g}-${b.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":S,"aria-controls":`${g}-${b.id}-panel`,"data-active":S?"true":void 0,tabIndex:S?0:-1,disabled:b.disabled,onClick:()=>c(b.id),onKeyDown:_=>y(_,k),children:[b.icon?(0,ve.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:b.icon}):null,(0,ve.jsx)("span",{className:"dp2-settings-tab-label",children:b.label}),b.badge!==void 0?(0,ve.jsx)("span",{className:"dp2-settings-tab-badge",children:b.badge}):null]},b.id)})}),(0,ve.jsx)("div",{className:"dp2-settings-panels",children:e.map(b=>{let k=b.id===p;return!k&&!b.keepMounted?null:(0,ve.jsx)("section",{id:`${g}-${b.id}-panel`,"aria-labelledby":`${g}-${b.id}-tab`,className:"dp2-settings-panel","data-active":k?"true":void 0,"data-direction":k&&h!=="none"?h:void 0,role:"tabpanel","aria-hidden":!k,hidden:!k,tabIndex:0,children:b.content},b.id)})})]})}var E=require("react/jsx-runtime"),he=require("react");function Zt(e){return e instanceof Set?e:new Set(e)}function Jt(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function In({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:i,onSearchChange:o,searchable:d=!0,searchPlaceholder:f,collapsibleGroups:p=!0,defaultCollapsedGroups:a=[],loading:l=!1,showEnabledFilter:m=!1,enabledOnlyLabel:g,onRefresh:v,refreshing:u=!1,refreshLabel:h,refreshingLabel:c,enableAllLabel:y,disableAllLabel:b,clearLabel:k,emptyState:S,noMatchesState:_,renderActions:I,className:T}){let{messages:w}=J(),[$,oe]=(0,he.useState)(""),[Q,de]=(0,he.useState)(!1),[be,ce]=(0,he.useState)(()=>new Set(a)),B=i??$,ue=x=>{i===void 0&&oe(x),o?.(x)},Y=(0,he.useMemo)(()=>Zt(n),[n]),C=B.trim().length>0||Q,P=e.length===0&&(l||u),z=(0,he.useMemo)(()=>e.filter(x=>(!Q||Y.has(x.id))&&Jt(x,B)),[Q,Y,e,B]),ee=(0,he.useMemo)(()=>{let x=new Map;for(let j of z){let q=j.group?.trim()||"",A=q||"__ungrouped__",te=x.get(A);te?te.items.push(j):x.set(A,{key:A,label:q||void 0,items:[j]})}return Array.from(x.values())},[z]),L=(0,he.useMemo)(()=>e.reduce((x,j)=>x+(Y.has(j.id)?1:0),0),[Y,e]),X=(0,he.useMemo)(()=>z.filter(x=>!x.disabled),[z]),ke=X.some(x=>!Y.has(x.id)),N=X.some(x=>Y.has(x.id)),O=x=>{ce(j=>{let q=new Set(j);return q.has(x)?q.delete(x):q.add(x),q})},K=d||v||r||e.length>0;return(0,E.jsxs)("div",{className:T?`dp2-model-list ${T}`:"dp2-model-list",children:[K?(0,E.jsxs)("div",{className:"dp2-model-toolbar",children:[d?(0,E.jsxs)("div",{className:"dp2-model-search",children:[(0,E.jsx)(Ne,{type:"search",value:B,onChange:x=>ue(x.target.value),onKeyDown:x=>{x.key==="Escape"&&B.length>0&&(x.preventDefault(),ue(""))},placeholder:f??w.searchModels,"aria-label":f??w.searchModels}),B.length>0?(0,E.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":k??w.clear,onClick:()=>ue(""),children:k??w.clear}):null]}):null,(0,E.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,E.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:C?`${w.matched} ${z.length}/${e.length} \xB7 ${w.enabled} ${L}/${e.length}`:`${w.enabled} ${L}/${e.length}`}),m&&e.length>0?(0,E.jsx)(En,{className:"dp2-model-enabled-filter",active:Q,onClick:()=>de(x=>!x),children:g??w.enabledOnly}):null,r&&X.length>0?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(H,{size:"sm",variant:"subtle",disabled:!ke,onClick:()=>r(X.filter(x=>!Y.has(x.id)).map(x=>x.id),!0),children:y??w.enableAll}),(0,E.jsx)(H,{size:"sm",variant:"subtle",disabled:!N,onClick:()=>r(X.filter(x=>Y.has(x.id)).map(x=>x.id),!1),children:b??w.disableAll})]}):null,v?(0,E.jsx)(H,{size:"sm",variant:"default",loading:u,onClick:v,children:u?c??w.refreshing:h??w.refresh}):null]})]}):null,P?(0,E.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":w.refreshing,children:[0,1,2,3].map(x=>(0,E.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,E.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,E.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,E.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,E.jsx)("span",{className:"dp2-model-skeleton-switch"})]},x))}):e.length===0?(0,E.jsx)("div",{className:"dp2-model-empty",children:S??w.noModels}):z.length===0?(0,E.jsx)("div",{className:"dp2-model-empty",children:_??w.noMatches}):(0,E.jsx)("div",{className:"dp2-model-groups",children:ee.map(x=>{let j=!C&&x.label!==void 0&&p&&be.has(x.key),q=x.items.reduce((A,te)=>A+(Y.has(te.id)?1:0),0);return(0,E.jsxs)("section",{className:"dp2-model-group","data-collapsed":j?"true":void 0,children:[x.label!==void 0?p?(0,E.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!j,onClick:()=>O(x.key),children:[(0,E.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:j?"\u25B8":"\u25BE"}),(0,E.jsx)("span",{className:"dp2-model-group-label",children:x.label}),(0,E.jsxs)("span",{className:"dp2-model-group-count",children:[q,"/",x.items.length]})]}):(0,E.jsxs)("div",{className:"dp2-model-group-head",children:[(0,E.jsx)("span",{className:"dp2-model-group-label",children:x.label}),(0,E.jsxs)("span",{className:"dp2-model-group-count",children:[q,"/",x.items.length]})]}):null,j?null:(0,E.jsx)("div",{className:"dp2-model-items",role:"list",children:x.items.map(A=>{let te=Y.has(A.id);return(0,E.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":te?"true":"false","data-disabled":A.disabled?"true":void 0,children:[(0,E.jsxs)("div",{className:"dp2-model-row-info",children:[(0,E.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,E.jsx)("span",{className:"dp2-model-row-name",title:A.name,children:A.name}),A.tags?.map((Ce,Et)=>{let mn=typeof Ce=="string"?{label:Ce}:Ce;return(0,E.jsx)(xe,{tone:mn.tone,children:mn.label},`${mn.label}-${Et}`)})]}),A.description!==void 0?(0,E.jsx)("div",{className:"dp2-model-row-desc",children:A.description}):null,A.meta!==void 0?(0,E.jsx)("div",{className:"dp2-model-row-meta",children:A.meta}):null]}),(0,E.jsxs)("div",{className:"dp2-model-row-trailing",children:[I?(0,E.jsx)("div",{className:"dp2-model-row-actions",children:I(A,te)}):null,(0,E.jsx)(se,{checked:te,disabled:A.disabled,"aria-label":A.name,onChange:Ce=>t(A.id,Ce)})]})]},A.id)})})]},x.key)})})]})}var U=require("react/jsx-runtime"),ft=require("react");function un(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function Pn(e){return Math.max(0,Math.min(100,e))}function pn({label:e,valueText:n,subtitle:t,percent:r,tone:i,stale:o=!1,disabled:d=!1,size:f="md",className:p}){let{messages:a}=J(),l=r!=null&&Number.isFinite(r),m=l?Pn(r):0,g=i??un(r,{stale:o,disabled:d}),v=d?a.disabled:o?a.stale:l?void 0:a.unavailable;return(0,U.jsxs)("div",{className:p?`dp2-quota-bar ${p}`:"dp2-quota-bar","data-size":f,"data-tone":g,"data-known":l?"true":"false","data-stale":o?"true":void 0,"data-disabled":d?"true":void 0,children:[e!==void 0||n!==void 0||v!==void 0?(0,U.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,U.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,U.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(l?`${Math.round(m)}%`:v),o&&n!==void 0?(0,U.jsx)(xe,{tone:"warn",className:"dp2-quota-bar-badge",children:a.stale}):null]})]}):null,(0,U.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":l?Math.round(m):void 0,"aria-valuetext":typeof n=="string"?n:v,"aria-label":typeof e=="string"?e:void 0,children:(0,U.jsx)("div",{className:"dp2-quota-fill","data-tone":g,style:{width:l?`${m}%`:"0%"}})}),t!==void 0?(0,U.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function An({label:e,title:n,percent:t,miniBars:r,tone:i,stale:o=!1,unavailable:d=!1,disabled:f=!1,compact:p=!1,open:a,defaultOpen:l=!1,onOpenChange:m,onRefresh:g,refreshing:v=!1,refreshLabel:u,refreshPlacement:h="footer",onOpenSettings:c,settingsLabel:y,showClose:b=!0,headerAction:k,closeLabel:S,side:_="above",align:I="end",ariaLabel:T,className:w,popoverClassName:$,children:oe}){let Q=J(),{messages:de}=Q,[be,ce]=(0,ft.useState)(l),B=a!==void 0,ue=B?a:be,Y=q=>{B||ce(q),m?.(q)},ye=!d&&t!==null&&t!==void 0&&Number.isFinite(t)?Pn(t):void 0,C=i??un(ye??null,{stale:o,disabled:f}),P=r!==void 0?r.slice(0,5):ye!==void 0?[{percent:ye,tone:C}]:[],z=p===!0||p==="auto"&&Q.isMobile&&P.length>0,ee=z&&P.length>0,L=typeof e=="string"?e:typeof n=="string"?n:void 0,X=T??(ee?L:void 0),ke=(0,U.jsxs)("button",{type:"button",className:w?`dp2-quota-pill ${w}`:"dp2-quota-pill","data-tone":C,"data-stale":o?"true":void 0,"data-unavailable":d?"true":void 0,"data-compact":z?"true":void 0,disabled:f,"aria-label":X,title:z?L:void 0,children:[(0,U.jsx)(Fe,{tone:C}),ee?null:(0,U.jsx)("span",{className:"dp2-quota-pill-label",children:e}),P.length>0?(0,U.jsx)("span",{className:"dp2-quota-pill-bars","data-count":P.length,"data-sparse":P.length<=2?"true":void 0,"aria-hidden":"true",children:P.map((q,A)=>{let te=q.percent!==null&&q.percent!==void 0&&Number.isFinite(q.percent)?Pn(q.percent):null,Ce=q.tone??un(te,{disabled:q.disabled});return(0,U.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":Ce,"data-disabled":q.disabled?"true":void 0,children:(0,U.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:te===null?"0%":`${te}%`}})},`${q.label??"bar"}-${A}`)})}):null,o&&!z?(0,U.jsx)("span",{className:"dp2-quota-pill-flag",children:de.stale}):null]}),N=g?(0,U.jsx)(H,{size:"sm",variant:h==="header"&&b?"ghost":"subtle",loading:v,onClick:g,children:v?de.refreshing:u??de.refresh}):null,O=c?(0,U.jsx)(H,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{Y(!1),c()},children:y??de.settings}):null,K=h==="footer"&&N!==null,x=K||O!==null,j=h==="header"&&N?k!==void 0?(0,U.jsxs)(U.Fragment,{children:[k,N]}):N:k;return(0,U.jsx)(De,{contents:!0,children:(0,U.jsx)(st,{trigger:ke,title:n,open:ue,onOpenChange:Y,closeLabel:S,showClose:b,headerAction:j,side:_,align:I,className:$?`dp2-quota-popover ${$}`:"dp2-quota-popover",children:(0,U.jsxs)("div",{className:"dp2-quota-popover-body",children:[oe,x?(0,U.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":O&&K?"true":void 0,children:[O,K?N:null]}):null]})})})}function mt(e,n={}){let t=n.prefix??[],r=[];for(let[i,o]of Object.entries(e)){let d=[...t,i];o===void 0?r.push({op:"unset",path:d}):r.push({op:"set",path:d,value:o})}return r}async function Dn(e,n,t){if(!e||!e.state.writable)return!1;let r=mt(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var Ee=require("react/jsx-runtime"),gt=require("react");var vt="settings.section",ht="settings.section.icon",bt="plugins.bundle.config";var xt="plugins.row.config";var wt="conversation.input.right";function yt(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let i=[],o=()=>{for(let d of i.splice(0).toReversed())d()};try{n((d,f)=>{let p=d.name;i.push(r.inject(p,()=>r.register(d,f)))})}catch(d){throw o(),d}return o});return()=>t.dispose()}function er(e){return typeof e=="function"?e():e}function nr(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let i of t)if(!Object.is(e[i],n[i]))return!1;return!0}function cn(e,n,t){function r(i){let o=i.useDocumentPortal(),d=i.useDocumentViewport(),f=i.useTheme(u=>u.active.colorScheme),p=i.useMobile(),a=er(n.messages),[l,m]=(0,gt.useState)(a),g=l;nr(l,a)||(g=a,m(a));let v=!t&&"close"in i&&typeof i.close=="function"?i.close:void 0;return(0,Ee.jsx)(it,{portal:o,viewport:d,theme:n.theme??f,locale:n.uiLocale,isMobile:p,embedded:t,close:v,messages:g,children:(0,Ee.jsx)(e,{...i})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function tr(e,n,t,r,i){let{id:o,order:d,label:f,priority:p,locale:a,inject:l}=t,m=cn(r,t,i);return yt(e,g=>g({name:n,id:o,order:d,label:f,priority:p,locale:a,inject:l},m))}function Ln(e,n,t){let{id:r,order:i,label:o,priority:d,locale:f,inject:p,icon:a}=n,l={priority:d,locale:f,inject:p},m=cn(u=>(0,Ee.jsx)(t,{...u}),n,!1),g=cn(t,n,!0),v=n.rowKey&&n.summary?cn(n.summary,n,!0):void 0;return yt(e,u=>{u({name:vt,id:r,order:i,label:o,...l},m),a&&u({name:ht,id:r,priority:d},h=>(0,Ee.jsx)(a,{...h})),n.bundleKey&&u({name:bt,key:n.bundleKey,...l},h=>h.view==="page"?(0,Ee.jsx)(g,{...h,view:"page"}):null),n.rowKey&&u({name:xt,key:n.rowKey,...l},h=>h.view==="page"?(0,Ee.jsx)(g,{...h,view:"page"}):v?(0,Ee.jsx)(v,{...h,view:"summary"}):null)})}function qn(e,n,t){return tr(e,wt,n,t,!1)}var s=require("react/jsx-runtime"),Ie="dsh-raccoon",rr="/plugins/dsh-raccoon",Ve={enabled:!0,baseUrl:"http://127.0.0.1:7863",apiKey:"",targets:["raccoon:cn"],modelAllowlist:[],modelBlocklist:[],generation:{contextWindow:2e5,maxOutputTokens:32768,defaultEffort:"",temperature:null,sendMaxTokens:!0},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},reasoning:{enabled:!0,emitEffort:!0,emitThinkingLevel:!0,effortMap:{}},timeouts:{headerMs:3e4,firstByteMs:12e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4,retryQuota:!1},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!0},catalog:{ttlMs:3e5,includeUnavailable:!1},debug:{logRequests:!1,logStreamErrors:!0}};function kt(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function fn(e,{method:n="GET",body:t}={}){let r=await fetch(kt(`${rr}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),i=await r.text(),o=null;try{o=i===""?null:JSON.parse(i)}catch{o={error:"bad-json",message:i.slice(0,200)}}if(!r.ok)throw new Error(o?.message??o?.error??`HTTP ${r.status}`);return o}function qe(e){return e?e instanceof Error?e.message:String(e):""}function Pe(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":Math.abs(e)>=1e4?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function St(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`}function Nt(e){return e.disabled||e.manualDisabled?{tone:"idle",label:"\u5DF2\u505C\u7528"}:e.paused?{tone:"warn",label:"\u5DF2\u6682\u505C"}:e.error?{tone:"error",label:"\u5F02\u5E38"}:e.coolUntil?{tone:"warn",label:"\u51B7\u5374\u4E2D"}:e.validated?{tone:"ok",label:"\u53EF\u7528"}:{tone:"brand",label:"\u672A\u6838\u9A8C"}}function Tt({auto:e=!0}={}){let[n,t]=(0,D.useState)(null),[r,i]=(0,D.useState)(""),[o,d]=(0,D.useState)(e),f=(0,D.useRef)(!1),p=(0,D.useCallback)(async({force:a=!1}={})=>{if(f.current)return null;f.current=!0,d(!0);try{let l=a?await fn("/refresh",{method:"POST"}):await fn("/state");return t(l),i(""),l}catch(l){return i(qe(l)),null}finally{f.current=!1,d(!1)}},[]);return(0,D.useEffect)(()=>{if(!e)return;p();let a=setInterval(()=>{p()},5*6e4);return a.unref?.(),()=>clearInterval(a)},[e,p]),{state:n,error:r,loading:o,reload:p}}function ir({settings:e,state:n,error:t,loading:r,reload:i,testing:o,testResult:d,onTest:f}){let p=Ae({value:e.value.baseUrl??Ve.baseUrl,trim:!0,onCommit:u=>{e.setField("baseUrl",u)}}),a=Ae({value:e.value.apiKey??"",trim:!0,onCommit:u=>{e.setField("apiKey",u)}}),l=Ae({value:e.value.proxy?.url??"",trim:!0,onCommit:u=>{e.update({proxy:{url:u}})}}),m=Ae({value:(e.value.targets??[]).join(", "),trim:!0,onCommit:u=>{e.update({targets:u.split(/[,，\s]+/u).map(h=>h.trim()).filter(Boolean)})}}),g=!t&&n!==null&&!n.panelError,v=n===null?r?"\u6B63\u5728\u8FDE\u63A5\u7F51\u5173\u2026":"\u5C1A\u672A\u53D6\u5F97\u7F51\u5173\u72B6\u6001":`\u6A21\u578B ${n.models?.length??0} \u4E2A \xB7 \u5C0F\u6D63\u718A\u8D26\u53F7 ${n.accounts?.length??0} \u4E2A \xB7 ${St(n.lastSyncAt)}`;return(0,s.jsxs)(le,{title:"workbuddy2api \u7F51\u5173",children:[(0,s.jsx)(F,{title:"\u542F\u7528\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u5173\u95ED\u540E\u4E0D\u518D\u6CE8\u518C provider\uFF0C\u6A21\u578B\u9009\u62E9\u5668\u91CC\u7684\u5C0F\u6D63\u718A\u4F1A\u6D88\u5931\u3002",busy:e.isPending("enabled"),error:qe(e.errorOf("enabled")),onRetry:()=>{e.retry("enabled")},control:(0,s.jsx)(se,{checked:e.value.enabled!==!1,onChange:u=>{e.setField("enabled",u)},"aria-label":"\u542F\u7528\u5546\u6C64\u5C0F\u6D63\u718A"})}),(0,s.jsx)(F,{title:"\u7F51\u5173\u5730\u5740",sub:!0,description:"OpenAI \u517C\u5BB9 /v1 \u4E0E\u7BA1\u7406\u9762\u677F /panel/api \u540C\u6E90\uFF0C\u5982 http://127.0.0.1:7863 \u6216 https://example.com",controlWidth:"wide",busy:e.isPending("baseUrl"),error:qe(e.errorOf("baseUrl")),onRetry:()=>{e.retry("baseUrl")},control:(0,s.jsx)(Ne,{...p.inputProps,placeholder:"http://127.0.0.1:7863",spellCheck:!1})}),(0,s.jsx)(F,{title:"\u7F51\u5173\u5BC6\u94A5",sub:!0,description:"workbuddy2api \u7684 api_key\uFF0C\u540C\u65F6\u7528\u4E8E /v1 \u4E0E /panel/api\uFF1B\u7F51\u5173\u6CA1\u8BBE\u5BC6\u94A5\u5C31\u7559\u7A7A\u3002",controlWidth:"wide",busy:e.isPending("apiKey"),error:qe(e.errorOf("apiKey")),onRetry:()=>{e.retry("apiKey")},control:(0,s.jsx)(Nn,{...a.inputProps,placeholder:"\u7559\u7A7A\u8868\u793A\u7F51\u5173\u672A\u542F\u7528\u5BC6\u94A5"})}),(0,s.jsx)(F,{title:"\u63A5\u5165\u901A\u9053",sub:!0,description:"\u9017\u53F7\u5206\u9694\uFF0C\u9ED8\u8BA4 raccoon:cn\uFF08\u5546\u6C64\u5C0F\u6D63\u718A\u56FD\u5185\u7248\uFF09\u3002",controlWidth:"wide",busy:e.isPending("targets"),control:(0,s.jsx)(Ne,{...m.inputProps,placeholder:"raccoon:cn",spellCheck:!1})}),(0,s.jsx)(F,{title:"\u51FA\u7AD9\u4EE3\u7406",sub:!0,description:"\u8BBF\u95EE\u7F51\u5173\u6240\u7528\u7684\u4EE3\u7406\uFF08http:// \u6216 socks5://\uFF09\uFF0C\u7559\u7A7A\u76F4\u8FDE\uFF1B\u9700\u8981\u4E3B\u673A\u88C5\u6709 undici\u3002",controlWidth:"wide",busy:e.isPending("proxy"),control:(0,s.jsx)(Ne,{...l.inputProps,placeholder:"socks5://127.0.0.1:7890",spellCheck:!1})}),(0,s.jsx)(F,{title:"\u8FDE\u901A\u72B6\u6001",sub:!0,description:t!==""?`\u7F51\u5173\u72B6\u6001\u8BFB\u53D6\u5931\u8D25\uFF1A${t}`:v,note:n?.panelError?`\u8D26\u53F7\u63A5\u53E3\uFF1A${n.panelError}`:void 0,noteTone:"warn",control:(0,s.jsxs)(Le,{gap:"0.5rem",wrap:!0,align:"center",children:[(0,s.jsx)(Fe,{tone:g?"ok":"warn"}),(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:r,onClick:()=>{i({force:!0})},children:"\u5237\u65B0"}),(0,s.jsx)(H,{size:"sm",variant:"subtle",loading:o,disabled:e.value.enabled===!1,onClick:f,children:"\u53D1\u9001\u6D4B\u8BD5\u8BF7\u6C42"})]})}),e.value.baseUrl&&n?.baseUrlError?(0,s.jsx)(ge,{kind:"warn",title:"\u7F51\u5173\u5730\u5740\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u56DE\u843D\u5230\u9ED8\u8BA4\u503C\u3002"}):null,n?.catalogError?(0,s.jsx)(ge,{kind:"warn",title:`\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25\uFF1A${n.catalogError}`}):null,d?(0,s.jsx)(ge,{kind:d.ok?"ok":"error",title:d.ok?`\u6D4B\u8BD5\u901A\u8FC7 \xB7 ${d.model} \xB7 ${d.latencyMs}ms`:`\u6D4B\u8BD5\u5931\u8D25\uFF1A${d.message}`,children:d.ok&&d.reply?(0,s.jsx)(Oe,{size:"sm",children:d.reply}):null}):null]})}function ar({account:e,busy:n,onAction:t}){let r=Nt(e),i=e.quota?.balance,o=e.quota?.used,d=e.quota?.total,f=e.quota?.packages??[],p=typeof i=="number"&&typeof d=="number"&&d>0?Math.max(0,Math.min(100,i/d*100)):null;return(0,s.jsx)(Cn,{as:"section",children:(0,s.jsxs)(Me,{gap:"0.55rem",children:[(0,s.jsxs)(Le,{between:!0,wrap:!0,align:"center",children:[(0,s.jsxs)(Le,{gap:"0.5rem",align:"center",wrap:!0,children:[(0,s.jsx)(Oe,{weight:"semibold",truncate:!0,children:e.name||e.id}),(0,s.jsx)(xe,{tone:r.tone,children:r.label}),e.priority>0?(0,s.jsxs)(xe,{tone:"brand",children:["\u4F18\u5148 ",e.priority]}):null,(e.groups??[]).map(a=>(0,s.jsx)(xe,{children:a},a))]}),(0,s.jsx)(Oe,{size:"sm",mono:!0,truncate:!0,children:e.id})]}),(0,s.jsx)(pn,{label:"\u53EF\u7528\u79EF\u5206",valueText:i==null?"\u672A\u67E5\u8BE2":Pe(i),percent:p,tone:typeof i=="number"&&i<=100?"warn":"ok",subtitle:e.quota?.error?`\u989D\u5EA6\u67E5\u8BE2\u5931\u8D25\uFF1A${e.quota.error}`:`\u5355\u4F4D ${e.quota?.unit??"points"}${typeof o=="number"?` \xB7 \u5DF2\u7528 ${Pe(o)}`:""}`}),f.length>0?(0,s.jsx)(on,{gap:"0.4rem",minColumn:"7rem",children:f.map(a=>(0,s.jsx)(rn,{label:a.name,value:a.unlimited?"\u4E0D\u9650":Pe(a.total)},`${a.name}`))}):null,e.error?(0,s.jsx)(ge,{kind:"error",title:e.error}):null,(e.blockedModels??[]).length>0?(0,s.jsxs)(Oe,{size:"sm",tone:"muted",children:["\u5DF2\u5C4F\u853D\u6A21\u578B\uFF1A",e.blockedModels.join("\u3001")]}):null,(0,s.jsxs)(Le,{gap:"0.4rem",wrap:!0,children:[(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:n==="quota",onClick:()=>t(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:n==="liveness",onClick:()=>t(e,"liveness"),children:"\u6D4B\u6D3B"}),(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:n==="models",onClick:()=>t(e,"models"),children:"\u5237\u65B0\u6A21\u578B"}),(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:n==="checkin",onClick:()=>t(e,"checkin"),children:"\u7B7E\u5230"}),(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:n==="mobile-reward",onClick:()=>t(e,"mobile-reward"),children:"\u9886\u79FB\u52A8\u7AEF\u5956\u52B1"}),(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:n==="update",onClick:()=>t(e,"update",{disabled:!(e.disabled||e.manualDisabled)}),children:e.disabled||e.manualDisabled?"\u542F\u7528":"\u505C\u7528"}),(0,s.jsx)(Sn,{size:"sm",variant:"danger",label:"\u5220\u9664",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:n==="delete",onConfirm:()=>t(e,"delete")})]})]})})}function or({state:e,error:n,loading:t,reload:r,busyAction:i,onAction:o,notice:d}){let f=e?.accounts??[],p=e?.totals??{points:0,accounts:0,usable:0},a=e?.usage??[],l=(e?.baseUrl??Ve.baseUrl).replace(/\/+$/u,"");return(0,s.jsxs)(Me,{gap:"0.9rem",children:[(0,s.jsxs)(le,{title:"\u8D26\u53F7\u6C60\u603B\u89C8",children:[(0,s.jsx)(F,{title:"\u53EF\u7528\u79EF\u5206\u5408\u8BA1",sub:!0,description:`${Pe(p.points)} \u5206 \xB7 ${p.usable}/${p.accounts} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531${p.lowestExpiry?` \xB7 \u6700\u65E9\u5230\u671F ${String(p.lowestExpiry).slice(0,10)}`:""}`,control:(0,s.jsx)(H,{size:"sm",variant:"subtle",loading:t,onClick:()=>{r({force:!0})},children:"\u91CD\u65B0\u540C\u6B65"})}),(0,s.jsx)(F,{title:"\u53BB\u7F51\u5173\u9762\u677F",sub:!0,description:"\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\u3001\u5BFC\u5165\u51ED\u8BC1\u3001\u4EE3\u7406\u6C60\u4E0E\u7B7E\u5230\u7B56\u7565\u90FD\u5728 workbuddy2api \u9762\u677F\u5B8C\u6210\uFF1B\u672C\u9762\u677F\u53EA\u505A\u5C55\u793A\u4E0E\u5FEB\u6377\u64CD\u4F5C\u3002",control:(0,s.jsx)(H,{size:"sm",variant:"ghost",onClick:()=>globalThis.open?.(`${l}/panel/`,"_blank","noopener"),children:"\u6253\u5F00\u9762\u677F"})})]}),n!==""?(0,s.jsx)(ge,{kind:"error",title:`\u8BFB\u53D6\u7F51\u5173\u5931\u8D25\uFF1A${n}`}):null,d?(0,s.jsx)(ge,{kind:d.kind,title:d.text,dismissible:!0}):null,f.length===0&&!t?(0,s.jsx)(an,{title:"\u7F51\u5173\u91CC\u8FD8\u6CA1\u6709\u5546\u6C64\u5C0F\u6D63\u718A\u8D26\u53F7",description:"\u5728 workbuddy2api \u9762\u677F\u7684\u300C\u5E73\u53F0\u8D26\u53F7\u300D\u91CC\u767B\u5F55 / \u5BFC\u5165 raccoon:cn \u8D26\u53F7\uFF0C\u518D\u56DE\u6765\u70B9\u91CD\u65B0\u540C\u6B65\u3002"}):null,f.length>0?(0,s.jsx)(on,{gap:"0.75rem",minColumn:"22rem",children:f.map(m=>(0,s.jsx)(ar,{account:m,busy:i,onAction:o},m.id))}):null,a.length>0?(0,s.jsx)(le,{title:"\u7528\u91CF\uFF08\u7F51\u5173\u4FA7\u7EDF\u8BA1\uFF09",children:(0,s.jsx)(Me,{gap:"0.3rem",children:a.slice(0,12).map((m,g)=>(0,s.jsx)(rn,{label:`${m.model||"\u2014"} \xB7 ${m.account||"\u2014"}`,value:`\u8BF7\u6C42 ${m.requests} \xB7 \u5931\u8D25 ${m.failed} \xB7 token ${m.promptTokens+m.completionTokens}${m.charge?` \xB7 ${m.charge}${m.unit??""}`:""}`},`${m.account}-${m.model}-${g}`))})}):null]})}function dr({settings:e,state:n,reload:t,loading:r}){let[i,o]=(0,D.useState)(""),d=n?.models??[],f=e.value.modelBlocklist??[],p=e.value.modelAllowlist??[],a=u=>f.includes(u.id)||f.includes(u.bare),l=d.filter(u=>!a(u)).map(u=>u.id),m=(0,D.useMemo)(()=>d.map(u=>{let h=[];return u.supportsImages&&h.push({label:"\u56FE\u7247",tone:"ok"}),u.supportsReasoning&&h.push({label:"\u601D\u8003",tone:"brand"}),u.supportsToolCall&&h.push({label:"\u5DE5\u5177",tone:"default"}),u.isDefault&&h.push({label:"\u9ED8\u8BA4",tone:"warn"}),{id:u.id,name:u.name||u.bare,group:u.target||"raccoon",description:u.description||void 0,tags:h,meta:`${Math.round((u.contextWindow??0)/1e3)}k${(u.efforts??[]).length?` \xB7 ${u.efforts.length} \u6863`:""}`}}),[d]),g=(0,D.useMemo)(()=>new Map(d.map(u=>[u.id,u])),[d]),v=(u,h)=>{let c=g.get(u),y=[u,c?.bare].filter(Boolean),b=new Set(f);h?y.forEach(k=>b.delete(k)):y.forEach(k=>b.add(k)),e.setField("modelBlocklist",[...b])};return(0,s.jsxs)(Me,{gap:"0.6rem",children:[(0,s.jsxs)(le,{title:"\u76EE\u5F55",children:[(0,s.jsx)(F,{title:"\u6A21\u578B\u6765\u6E90",sub:!0,description:`\u7F51\u5173 ${n?.baseUrl??"\u2014"} \u7684 /v1/models\uFF0C\u53EA\u4FDD\u7559 raccoon \u901A\u9053\uFF1B\u300C\u505C\u7528\u300D\u5199\u5165 modelBlocklist\u3002`,note:n?.catalogError?`\u4E0A\u6B21\u5237\u65B0\u5931\u8D25\uFF1A${n.catalogError}`:void 0,noteTone:"warn",control:(0,s.jsx)(H,{size:"sm",variant:"ghost",loading:r,onClick:()=>{t({force:!0})},children:"\u5237\u65B0\u76EE\u5F55"})}),(0,s.jsx)(F,{title:"\u56FE\u7247\u8F93\u5165",sub:!0,description:"auto \u8DDF\u968F\u7F51\u5173\u80FD\u529B\uFF1B\u5B98\u65B9\u9996\u671F\u62D2\u7EDD\u56FE\u7247\uFF0C\u672A\u6253\u8865\u4E01\u7684\u7F51\u5173\u9009\u300C\u5173\u95ED\u300D\u3002",busy:e.isPending("images"),control:(0,s.jsx)(On,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F3A\u5236\u5F00"},{value:"off",label:"\u5173\u95ED"}],onChange:u=>{e.update({images:{...e.value.images??Ve.images,mode:u}})}})}),p.length>0?(0,s.jsx)(ge,{kind:"info",title:`\u767D\u540D\u5355\u751F\u6548\u4E2D\uFF08${p.length} \u9879\uFF09\uFF1A\u53EA\u6709\u540D\u5355\u5185\u4E14\u672A\u88AB\u505C\u7528\u7684\u6A21\u578B\u4F1A\u51FA\u73B0\u5728\u9009\u62E9\u5668\u91CC\u3002`}):null]}),(0,s.jsx)(In,{models:m,enabledIds:l,onToggle:v,onBatchToggle:(u,h)=>{let c=[];for(let b of u){let k=g.get(b);c.push(b,k?.bare)}let y=c.filter(Boolean);h?e.setField("modelBlocklist",f.filter(b=>!y.includes(b))):e.setField("modelBlocklist",[...new Set([...f,...y])])},search:i,onSearchChange:o,searchable:!0,searchPlaceholder:"\u7B5B\u9009\u6A21\u578B\u2026",collapsibleGroups:!0,showEnabledFilter:!0,loading:r&&d.length===0,refreshing:r,emptyState:(0,s.jsx)(an,{title:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",description:"\u68C0\u67E5\u7F51\u5173\u5730\u5740\u3001\u5BC6\u94A5\u4E0E\u901A\u9053\u914D\u7F6E\uFF0C\u6216\u70B9\u4E0A\u65B9\u5237\u65B0\u76EE\u5F55\u3002"})})]})}function ae({title:e,description:n,value:t,onCommit:r,min:i,max:o,step:d,busy:f}){let[p,a]=(0,D.useState)(String(t??""));return(0,D.useEffect)(()=>{a(String(t??""))},[t]),(0,s.jsx)(F,{title:e,sub:!0,description:n,busy:f,controlWidth:"compact",control:(0,s.jsx)(Ne,{type:"number",value:p,min:i,max:o,step:d,onChange:l=>a(l.target.value),onBlur:()=>{let l=Number(p);if(!Number.isFinite(l)||l<(i??-1/0)||l>(o??1/0)){a(String(t??""));return}r(Math.round(l))},onKeyDown:l=>{l.key==="Enter"&&l.currentTarget.blur()}})})}function we(e,n){return{...Ve[n]??{},...e.value[n]??{}}}function sr({settings:e,state:n}){let[t,r]=(0,D.useState)((e.value.modelAllowlist??[]).join(`
    `)),[i,o]=(0,D.useState)((e.value.modelBlocklist??[]).join(`
    `));(0,D.useEffect)(()=>{r((e.value.modelAllowlist??[]).join(`
    `))},[e.value.modelAllowlist]),(0,D.useEffect)(()=>{o((e.value.modelBlocklist??[]).join(`
    `))},[e.value.modelBlocklist]);let d=(c,y)=>{e.setField(c,y.split(/[\n,，\s]+/u).map(b=>b.trim()).filter(Boolean))},f=we(e,"generation"),p=we(e,"reasoning"),a=we(e,"images"),l=we(e,"retry"),m=we(e,"pacing"),g=we(e,"timeouts"),v=we(e,"catalog"),u=we(e,"panel"),h=we(e,"debug");return(0,s.jsxs)(Me,{gap:"0.9rem",children:[(0,s.jsxs)(le,{title:"\u751F\u6210\u53C2\u6570",children:[(0,s.jsx)(ae,{title:"\u9ED8\u8BA4\u4E0A\u4E0B\u6587\uFF08token\uFF09",description:"\u4E0A\u6E38\u672A\u7ED9 max_allowed_size \u65F6\u4F7F\u7528",value:f.contextWindow,min:1e3,max:4e6,step:1e3,busy:e.isPending("generation"),onCommit:c=>{e.update({generation:{...f,contextWindow:c}})}}),(0,s.jsx)(ae,{title:"\u8F93\u51FA\u4E0A\u9650\uFF08token\uFF09",description:"0 \u8868\u793A\u4E0D\u5E26 max_tokens",value:f.maxOutputTokens,min:0,max:1e6,step:512,onCommit:c=>{e.update({generation:{...f,maxOutputTokens:c}})}}),(0,s.jsx)(F,{title:"\u4E0B\u53D1 max_tokens",sub:!0,control:(0,s.jsx)(se,{checked:f.sendMaxTokens!==!1,onChange:c=>{e.update({generation:{...f,sendMaxTokens:c}})}})}),(0,s.jsx)(F,{title:"\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D",sub:!0,description:"\u8C03\u7528\u65B9\u6CA1\u6307\u5B9A\u6863\u4F4D\u65F6\u4F7F\u7528\uFF1B\u7559\u7A7A\u6CBF\u7528\u4E0A\u6E38\u9ED8\u8BA4\u3002",control:(0,s.jsxs)(Tn,{value:f.defaultEffort??"",onChange:c=>{e.update({generation:{...f,defaultEffort:c.target.value}})},children:[(0,s.jsx)("option",{value:"",children:"\u6CBF\u7528\u4E0A\u6E38"}),(0,s.jsx)("option",{value:"low",children:"low"}),(0,s.jsx)("option",{value:"medium",children:"medium"}),(0,s.jsx)("option",{value:"high",children:"high"}),(0,s.jsx)("option",{value:"xhigh",children:"xhigh"}),(0,s.jsx)("option",{value:"max",children:"max"})]})})]}),(0,s.jsxs)(le,{title:"\u601D\u8003\u6863\u4F4D\u4E0B\u53D1",children:[(0,s.jsx)(F,{title:"\u5141\u8BB8\u4E0B\u53D1\u601D\u8003\u6863\u4F4D",sub:!0,control:(0,s.jsx)(se,{checked:p.enabled!==!1,onChange:c=>{e.update({reasoning:{...p,enabled:c}})}})}),(0,s.jsx)(F,{title:"\u53D1\u6807\u51C6 reasoning_effort",sub:!0,control:(0,s.jsx)(se,{checked:p.emitEffort!==!1,onChange:c=>{e.update({reasoning:{...p,emitEffort:c}})}})}),(0,s.jsx)(F,{title:"\u53D1 raccoon_thinking_level",sub:!0,description:"\u7F51\u5173\u79C1\u6709\u5B57\u6BB5\uFF0C\u53EF\u7CBE\u786E\u5BF9\u9F50\u5B98\u65B9 off / level_1\u2026level_5\u3002",control:(0,s.jsx)(se,{checked:p.emitThinkingLevel!==!1,onChange:c=>{e.update({reasoning:{...p,emitThinkingLevel:c}})}})})]}),(0,s.jsxs)(le,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,s.jsx)(ae,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:a.maxImages,min:0,max:32,onCommit:c=>{e.update({images:{...a,maxImages:c}})}}),(0,s.jsx)(ae,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",value:a.maxPerImageBytes,min:1024,max:67108864,step:1024,onCommit:c=>{e.update({images:{...a,maxPerImageBytes:c}})}}),(0,s.jsx)(ae,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u5B57\u8282",value:a.maxTotalBytes,min:1024,max:268435456,step:1024,onCommit:c=>{e.update({images:{...a,maxTotalBytes:c}})}})]}),(0,s.jsxs)(le,{title:"\u91CD\u8BD5\u4E0E\u8282\u6D41",children:[(0,s.jsx)(ae,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:l.maxAttempts,min:0,max:8,onCommit:c=>{e.update({retry:{...l,maxAttempts:c}})}}),(0,s.jsx)(ae,{title:"\u9000\u907F\u57FA\u6570\uFF08\u6BEB\u79D2\uFF09",value:l.baseMs,min:0,max:6e4,step:100,onCommit:c=>{e.update({retry:{...l,baseMs:c}})}}),(0,s.jsx)(ae,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09",description:"0 = \u5173\u95ED\uFF1B\u4EC5\u5728\u7F51\u5173\u4E0A\u6E38\u6309\u6A21\u578B\u9650\u6D41\u65F6\u5F00\u542F",value:m.minIntervalMs,min:0,max:6e5,step:500,onCommit:c=>{e.update({pacing:{...m,minIntervalMs:c,enabled:c>0}})}}),(0,s.jsx)(F,{title:"\u79EF\u5206\u8017\u5C3D\u4E5F\u91CD\u8BD5",sub:!0,control:(0,s.jsx)(se,{checked:l.retryQuota===!0,onChange:c=>{e.update({retry:{...l,retryQuota:c}})}})})]}),(0,s.jsxs)(le,{title:"\u8D85\u65F6\u4E0E\u76EE\u5F55",children:[(0,s.jsx)(ae,{title:"\u7B49\u5F85\u54CD\u5E94\u5934\uFF08\u6BEB\u79D2\uFF09",value:g.headerMs,min:1e3,max:6e5,step:500,onCommit:c=>{e.update({timeouts:{...g,headerMs:c}})}}),(0,s.jsx)(ae,{title:"\u6D41\u7A7A\u95F2\uFF08\u6BEB\u79D2\uFF09",value:g.idleMs,min:1e3,max:18e5,step:1e3,onCommit:c=>{e.update({timeouts:{...g,idleMs:c}})}}),(0,s.jsx)(ae,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u65F6\u957F\uFF08\u6BEB\u79D2\uFF09",value:g.totalMs,min:1e3,max:72e5,step:1e3,onCommit:c=>{e.update({timeouts:{...g,totalMs:c}})}}),(0,s.jsx)(ae,{title:"\u76EE\u5F55\u7F13\u5B58\uFF08\u6BEB\u79D2\uFF09",value:v.ttlMs,min:0,max:864e5,step:1e4,onCommit:c=>{e.update({catalog:{...v,ttlMs:c}})}}),(0,s.jsx)(F,{title:"\u5217\u51FA\u4E0D\u53EF\u7528\u6A21\u578B",sub:!0,description:"\u628A\u88AB\u7F51\u5173\u9501\u6389 / \u65E0\u8D26\u53F7\u670D\u52A1\u7684\u6A21\u578B\u4E5F\u663E\u793A\u51FA\u6765\uFF08\u8BF7\u6C42\u65F6\u7531\u7F51\u5173\u7ED9\u6743\u5A01\u9519\u8BEF\uFF09\u3002",control:(0,s.jsx)(se,{checked:v.includeUnavailable===!0,onChange:c=>{e.update({catalog:{...v,includeUnavailable:c}})}})})]}),(0,s.jsxs)(le,{title:"\u6A21\u578B\u8FC7\u6EE4",children:[(0,s.jsx)(F,{title:"\u767D\u540D\u5355\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09",sub:!0,description:"\u7559\u7A7A\u8868\u793A\u7F51\u5173\u76EE\u5F55\u91CC\u5168\u90E8 raccoon \u6A21\u578B\u3002",controlWidth:"wide",layout:"block",control:(0,s.jsx)(nn,{rows:3,value:t,spellCheck:!1,onChange:c=>r(c.target.value),onBlur:()=>d("modelAllowlist",t)})}),(0,s.jsx)(F,{title:"\u9ED1\u540D\u5355\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09",sub:!0,description:"\u4F18\u5148\u7EA7\u9AD8\u4E8E\u767D\u540D\u5355\uFF1B\u6A21\u578B\u9875\u7684\u300C\u505C\u7528\u300D\u4E5F\u5199\u8FD9\u91CC\u3002",controlWidth:"wide",layout:"block",control:(0,s.jsx)(nn,{rows:3,value:i,spellCheck:!1,onChange:c=>o(c.target.value),onBlur:()=>d("modelBlocklist",i)})})]}),(0,s.jsxs)(le,{title:"\u9762\u677F\u4E0E\u8C03\u8BD5",children:[(0,s.jsx)(F,{title:"\u8F93\u5165\u6846\u79EF\u5206\u80F6\u56CA",sub:!0,busy:e.isPending("panel"),control:(0,s.jsx)(se,{checked:u.showQuotaPill!==!1,onChange:c=>{e.update({panel:{...u,showQuotaPill:c}})}})}),(0,s.jsx)(ae,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694\uFF08\u5206\u949F\uFF09",value:u.quotaRefreshMinutes,min:0,max:1440,onCommit:c=>{e.update({panel:{...u,quotaRefreshMinutes:c}})}}),(0,s.jsx)(ae,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:u.lowPointsThreshold,min:0,max:1e6,step:10,onCommit:c=>{e.update({panel:{...u,lowPointsThreshold:c}})}}),(0,s.jsx)(F,{title:"\u6253\u5370\u6BCF\u6B21\u8BF7\u6C42\u65E5\u5FD7",sub:!0,description:"\u5199\u5230 DSH \u4E3B\u673A\u65E5\u5FD7\uFF0C\u6392\u67E5\u7F51\u5173\u95EE\u9898\u7528\u3002",control:(0,s.jsx)(se,{checked:h.logRequests===!0,onChange:c=>{e.update({debug:{...h,logRequests:c}})}})})]}),n?.modelLocks?(0,s.jsx)(ge,{kind:"info",title:"\u7F51\u5173\u4FA7\u5B58\u5728\u6A21\u578B\u7EA7\u9650\u6D41\u9501\uFF1A\u90E8\u5206\u6A21\u578B\u4F1A\u77ED\u6682\u4E0D\u51FA\u73B0\u5728\u76EE\u5F55\u91CC\uFF0C\u5C5E\u6B63\u5E38\u73B0\u8C61\u3002"}):null]})}function lr(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,r=(0,D.useMemo)(()=>({...Ve,...n?.state.value??{}}),[n?.state.value]),i=kn({source:r,revision:n?.state.revision,onCommit:_=>n?Dn(n,_):Promise.resolve(!0)}),{state:o,error:d,loading:f,reload:p}=Tt(),[a,l]=(0,D.useState)(!1),[m,g]=(0,D.useState)(null),[v,u]=(0,D.useState)(""),[h,c]=(0,D.useState)(null),[y,b]=(0,D.useState)("connection"),k=(0,D.useCallback)(async()=>{l(!0),g(null);try{g({ok:!0,...await fn("/test",{method:"POST",body:{}})})}catch(_){g({ok:!1,message:qe(_)})}finally{l(!1)}},[]),S=(0,D.useCallback)(async(_,I,T)=>{u(I),c(null);try{await fn(`/account/${encodeURIComponent(_.id)}`,{method:"POST",body:{action:I,patch:T}}),c({kind:"ok",text:I==="delete"?`\u5DF2\u5220\u9664\u8D26\u53F7 ${_.name||_.id}`:`${I==="quota"?"\u67E5\u79EF\u5206":I==="liveness"?"\u6D4B\u6D3B":I==="checkin"?"\u7B7E\u5230":I==="models"?"\u6A21\u578B\u5237\u65B0":I==="mobile-reward"?"\u9886\u53D6\u79FB\u52A8\u7AEF\u5956\u52B1":"\u8D26\u53F7\u66F4\u65B0"}\u5B8C\u6210`}),await p({force:!0})}catch(w){c({kind:"error",text:`\u64CD\u4F5C\u5931\u8D25\uFF1A${qe(w)}`})}finally{u("")}},[p]);return(0,s.jsx)(Mn,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u7ECF workbuddy2api \u7F51\u5173\u53CD\u4EE3\u7684\u6A21\u578B\u63D0\u4F9B\u65B9",readOnly:t,children:(0,s.jsx)(Rn,{value:y,onChange:b,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"connection",label:"\u8FDE\u63A5",content:(0,s.jsx)(ir,{settings:i,state:o,error:d,loading:f,reload:p,testing:a,testResult:m,onTest:k})},{id:"accounts",label:o?.accounts?.length?`\u8D26\u53F7\u4E0E\u989D\u5EA6 (${o.accounts.length})`:"\u8D26\u53F7\u4E0E\u989D\u5EA6",content:(0,s.jsx)(or,{state:o,error:d,loading:f,reload:p,busyAction:v,onAction:S,notice:h})},{id:"models",label:o?.models?.length?`\u6A21\u578B (${o.models.length})`:"\u6A21\u578B",content:(0,s.jsx)(dr,{settings:i,state:o,reload:p,loading:f})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,s.jsx)(sr,{settings:i,state:o})}]})})}function ur({state:e,loading:n,model:t,onRefresh:r}){let i=e?.accounts??[],o=e?.totals??{points:0,accounts:0,usable:0},d=i.length>0?o.points/i.length:0,f=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,p=(e?.models??[]).find(a=>a.id===t||a.bare===t);return(0,s.jsxs)(An,{label:e?`${Pe(o.points)} \u5206`:"\u5C0F\u6D63\u718A",title:p?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${p.name||p.bare}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:i.length===0?"idle":d<f?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,s.jsx)(pn,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:Pe(o.points),percent:null,subtitle:`${o.usable??0}/${o.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${St(e?.lastSyncAt)}`}),(0,s.jsx)(ut,{}),i.length===0?(0,s.jsx)(Oe,{size:"sm",children:"\u7F51\u5173\u91CC\u8FD8\u6CA1\u6709\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB workbuddy2api \u9762\u677F\u5BFC\u5165\u3002"}):null,i.slice(0,8).map(a=>(0,s.jsxs)(lt,{description:Nt(a).label,children:[a.name||a.id,"\uFF1A",Pe(a.quota?.balance)]},a.id))]})}var pr=()=>null;function cr(e){let t=(typeof e.useProjection=="function"?e.useProjection:pr)("modelSelection"),r=t?.next??t?.lastUsed??null,{state:i,loading:o,reload:d}=Tt({auto:r?.provider==="raccoon"});return r?.provider!=="raccoon"||i&&i.quotaPill===!1?null:(0,s.jsx)(ur,{model:r.model,state:i,loading:o,onRefresh:()=>{d({force:!0})}})}var fr=Ie,mr=["slots","locale"];function gr(e){let n=[];try{n.push(Ln(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:Ie,rowKey:`${Ie}#main`,summary:()=>"workbuddy2api \u53CD\u4EE3"},lr))}catch(t){console.error(`[${Ie}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(qn(e,{id:`${Ie}-quota`,order:26},cr))}catch(t){console.error(`[${Ie}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${Ie}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
