// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。
// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。
window.__ModuleLoader__.load({
  id: "dsh-raccoon",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var Tt=Object.create;var Ge=Object.defineProperty;var Et=Object.getOwnPropertyDescriptor;var Ct=Object.getOwnPropertyNames;var _t=Object.getPrototypeOf,Ot=Object.prototype.hasOwnProperty;var Mt=(e,n)=>{for(var t in n)Ge(e,t,{get:n[t],enumerable:!0})},zn=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of Ct(n))!Ot.call(e,i)&&i!==t&&Ge(e,i,{get:()=>n[i],enumerable:!(r=Et(n,i))||r.enumerable});return e};var Rt=(e,n,t)=>(t=e!=null?Tt(_t(e)):{},zn(n||!e||!e.__esModule?Ge(t,"default",{value:e,enumerable:!0}):t,e)),It=e=>zn(Ge({},"__esModule",{value:!0}),e);var vr={};Mt(vr,{apply:()=>gr,inject:()=>mr,name:()=>fr,resolveRequestUrl:()=>wt});module.exports=It(vr);var M=require("react");var Ve={showSecret:"Show",hideSecret:"Hide",copy:"Copy",copied:"Copied",copyFailed:"Copy failed",confirm:"Confirm",close:"Close",dismiss:"Dismiss",save:"Save",discard:"Discard",saving:"Saving\u2026",unsavedChanges:"Unsaved changes",refresh:"Refresh",refreshing:"Refreshing\u2026",retry:"Retry",settings:"Settings",searchModels:"Filter models\u2026",noModels:"No models available",noMatches:"No matching models",clear:"Clear",enableAll:"Enable all",disableAll:"Disable all",enabled:"Enabled",enabledOnly:"Enabled only",matched:"Matched",stale:"Stale",unavailable:"Unavailable",disabled:"Disabled"},qn={showSecret:"\u663E\u793A",hideSecret:"\u9690\u85CF",copy:"\u590D\u5236",copied:"\u5DF2\u590D\u5236",copyFailed:"\u590D\u5236\u5931\u8D25",confirm:"\u786E\u8BA4",close:"\u5173\u95ED",dismiss:"\u5173\u95ED",save:"\u4FDD\u5B58",discard:"\u653E\u5F03",saving:"\u4FDD\u5B58\u4E2D\u2026",unsavedChanges:"\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539",refresh:"\u5237\u65B0",refreshing:"\u5237\u65B0\u4E2D\u2026",retry:"\u91CD\u8BD5",settings:"\u8BBE\u7F6E",searchModels:"\u7B5B\u9009\u6A21\u578B\u2026",noModels:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",noMatches:"\u65E0\u5339\u914D\u6A21\u578B",clear:"\u6E05\u7A7A",enableAll:"\u5168\u90E8\u542F\u7528",disableAll:"\u5168\u90E8\u7981\u7528",enabled:"\u5DF2\u542F\u7528",enabledOnly:"\u4EC5\u770B\u5DF2\u542F\u7528",matched:"\u5339\u914D",stale:"\u6570\u636E\u53EF\u80FD\u5DF2\u8FC7\u671F",unavailable:"\u6682\u4E0D\u53EF\u7528",disabled:"\u5DF2\u7981\u7528"};function Ke(e){return typeof e=="string"&&/^zh(?:$|[-_])/i.test(e.trim())?qn:Ve}function He(e){let n=e?.documentElement?.lang?.trim();return n||void 0}var Qe=`/* dsh-provider-ui v2 (2026-12-26.1) \u2014 AUTO-GENERATED */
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
    `;var qe="2026-12-26.1";var Un={none:0,instant:80,feedback:120,exit:120,open:250,slide:220,bounce:280},Fn={none:"--dpui-dur-none",instant:"--dpui-dur-instant",feedback:"--dpui-dur-feedback",exit:"--dpui-dur-exit",open:"--dpui-dur-open",slide:"--dpui-dur-slide",bounce:"--dpui-dur-bounce"};var jn="data-dpui-style",cn="data-dpui-rev",fn=Symbol.for("dsh-provider-ui.style-refcount.v2"),mn=globalThis;function Pt(){return mn[fn]||(mn[fn]={counts:new WeakMap}),mn[fn].counts}function Dt(e,n){return e.localeCompare(n,"en",{numeric:!0})}function Ye(e=typeof document>"u"?void 0:document){if(!e||!e.head)return()=>{};let n=Pt(),t=n.get(e)??0;n.set(e,t+1);let r=`style[${jn}="${"v2"}"]`,i=e.head.querySelector(r);if(!i)i=e.createElement("style"),i.setAttribute(jn,"v2"),i.setAttribute(cn,qe),i.textContent=Qe,e.head.appendChild(i);else{let s=i.getAttribute(cn)??"";Dt(qe,s)>0&&(i.setAttribute(cn,qe),i.textContent=Qe)}let a=!1;return()=>{if(a)return;a=!0;let s=n.get(e)??0;s<=1?(n.delete(e),e.head?.querySelector(r)?.remove()):n.set(e,s-1)}}function At(e){let n=e.trim();if(!n)return null;if(n.endsWith("ms")){let r=Number.parseFloat(n.slice(0,-2));return Number.isFinite(r)&&r>=0?r:null}if(n.endsWith("s")){let r=Number.parseFloat(n.slice(0,-1));return Number.isFinite(r)&&r>=0?r*1e3:null}let t=Number.parseFloat(n);return Number.isFinite(t)&&t>=0?t:null}function Lt(e){let n=e?.ownerDocument??(typeof document>"u"?void 0:document);if(n?.body?.getAttribute("data-dpui-motion")==="reduced")return!0;let r=n?.defaultView??(typeof window>"u"?void 0:window);if(r&&typeof r.matchMedia=="function")try{return r.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}return!1}function $n(e,n){if(Lt(e))return 0;let t=Un[n];if(!e)return t;let r=e.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!r||typeof r.getComputedStyle!="function")return t;try{let i=r.getComputedStyle(e).getPropertyValue(Fn[n]);return At(i)??t}catch{return t}}var Gn=require("react"),Bn="data-dpui-gutter",gn=Symbol.for("dsh-provider-ui.scroller-gutter.v2"),vn=globalThis;function zt(){return vn[gn]||(vn[gn]=new WeakMap),vn[gn]}function qt(e){let n=e?.parentElement??null,t=e?.ownerDocument?.defaultView??(typeof window>"u"?void 0:window);if(!t||typeof t.getComputedStyle!="function")return null;for(;n&&n!==e?.ownerDocument?.documentElement;){let r=t.getComputedStyle(n).overflowY;if(r==="auto"||r==="scroll")return n;n=n.parentElement}return null}function Vn(e,n=!0){(0,Gn.useEffect)(()=>{if(!n)return;let t=qt(e.current);if(!t)return;let r=zt(),i=r.get(t)??0;return r.set(t,i+1),i===0&&t.setAttribute(Bn,"stable"),()=>{let a=r.get(t)??0;a<=1?(r.delete(t),t.removeAttribute(Bn)):r.set(t,a-1)}},[n,e])}var Kn="data-dpui-page-zoom";function Hn(e){if(!e||e==="normal")return null;let n=e.endsWith("%")?Number.parseFloat(e)/100:Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:null}function Fe(e=typeof document>"u"?void 0:document){if(!e)return 1;let n=e.body?.getAttribute(Kn)??e.documentElement?.getAttribute(Kn);if(n){let r=Number.parseFloat(n);if(Number.isFinite(r)&&r>0)return r}let t=e.defaultView??(typeof window>"u"?void 0:window);if(t&&typeof t.getComputedStyle=="function"){let r=e.body?Hn(t.getComputedStyle(e.body).zoom):null;if(r!==null&&r!==1)return r;let i=e.documentElement?Hn(t.getComputedStyle(e.documentElement).zoom):null;if(i!==null&&i!==1)return i}return 1}function Wn(e,n=Fe()){return!Number.isFinite(n)||n<=0||n===1?e:{top:e.top/n,right:e.right/n,bottom:e.bottom/n,left:e.left/n,width:e.width===void 0?void 0:e.width/n,height:e.height===void 0?void 0:e.height/n}}function hn(e,n=Fe()){let t=Number.isFinite(n)&&n>0?n:1;return{width:e.width/t,height:e.height/t}}function Xn(e=typeof window>"u"?void 0:window,n=Fe(e?.document)){return hn({width:e?.innerWidth??0,height:e?.innerHeight??0},n)}function Ee(e,n){return Number.isFinite(e)?e:n}function Zn(e,n,t,r={}){let i=Math.max(0,Ee(r.margin??12,12)),a=Math.max(0,Ee(r.gap??8,8)),s=r.side??"above",m=r.align??"end",c=Math.max(0,Ee(n.width,0)),d=Math.max(0,Ee(n.height,0)),l=Math.max(0,Ee(t.width,0)),g=Math.max(0,Ee(t.height,0)),f={above:Math.max(0,e.top-a-i),below:Math.max(0,g-e.bottom-a-i),left:Math.max(0,e.left-a-i),right:Math.max(0,l-e.right-a-i)},p={above:"below",below:"above",left:"right",right:"left"},o=s==="left"||s==="right"?c:d,v=p[s],x=f[s]>=o||f[s]>=f[v]?s:v,y=Math.max(0,Ee(r.minHeight??120,120)),h=x==="above"||x==="below"?f[x]:Math.max(0,g-i*2),N=Math.min(r.maxHeight??520,Math.max(y,h)),S=Math.max(0,Math.min(N,Math.max(y,g-i*2))),D=Math.min(d,S),V=m==="end"?e.right-c:e.left,T=m==="end"?"right":"left",w=V,U=e.bottom+a,oe=`${T} top`;x==="above"?(w=V,U=e.top-D-a,oe=`${T} bottom`):x==="below"?(w=V,U=e.bottom+a,oe=`${T} top`):x==="left"?(w=e.left-c-a,U=e.bottom-D,oe="right bottom"):(w=e.right+a,U=e.bottom-D,oe="left bottom");let H=Math.max(i,l-c-i),de=Math.max(i,g-D-i);return w=Math.min(Math.max(i,w),H),U=Math.min(Math.max(i,U),de),{left:w,top:U,maxHeight:S,side:x,transformOrigin:oe}}var Qn=Symbol.for("dsh-provider-ui.overlay-registry.v2"),Yn=globalThis;function Ut(){let e=Yn[Qn];if(e)return e;let n={popovers:new Map,modals:[]};return Yn[Qn]=n,n}function Jn(e,n){let t=Ut();for(let[i,a]of Array.from(t.popovers.entries()))i!==e&&a.close();t.popovers.set(e,{id:e,close:n});let r=!1;return()=>{if(r)return;r=!0,t.popovers.get(e)?.close===n&&t.popovers.delete(e)}}var $=require("react");function We({value:e,onCommit:n,debounceMs:t=0,trim:r=!1}){let[i,a]=(0,$.useState)(e),[s,m]=(0,$.useState)(!1),c=(0,$.useRef)(!1),d=(0,$.useRef)(!1),l=(0,$.useRef)(e),g=(0,$.useRef)(e),f=(0,$.useRef)(null),p=(0,$.useCallback)(()=>{f.current!==null&&(clearTimeout(f.current),f.current=null)},[]);(0,$.useEffect)(()=>p,[p]),(0,$.useEffect)(()=>{!c.current&&!d.current&&(g.current=e,l.current=e,a(e))},[e]);let o=(0,$.useCallback)(T=>{p(),d.current=!1;let w=r?T.trim():T;g.current=w,l.current=w,w!==T&&a(w),w!==e&&n(w)},[p,n,r,e]),v=(0,$.useCallback)(T=>{t<=0||(p(),f.current=setTimeout(()=>{f.current=null,c.current||o(T)},t))},[p,t,o]),x=(0,$.useCallback)(()=>{c.current||o(g.current)},[o]),y=(0,$.useCallback)(()=>{p(),d.current=!1;let T=l.current;g.current=T,a(T)},[p]),h=(0,$.useCallback)(T=>{let w=T.target.value;d.current||(l.current=e,d.current=!0),g.current=w,a(w),c.current||v(w)},[v,e]),N=(0,$.useCallback)(()=>{c.current=!0,m(!0),p()},[p]),S=(0,$.useCallback)(T=>{c.current=!1,m(!1);let w=T.currentTarget.value;g.current=w,a(w),v(w)},[v]),D=(0,$.useCallback)(()=>{!c.current&&d.current&&o(g.current)},[o]),V=(0,$.useCallback)(T=>{c.current||T.nativeEvent.isComposing||(T.key==="Escape"?(T.preventDefault(),y()):T.key==="Enter"&&T.currentTarget.tagName==="INPUT"&&o(g.current))},[o,y]);return{value:i,dirty:i!==e,composing:s,commitNow:x,revert:y,inputProps:{value:i,onChange:h,onCompositionStart:N,onCompositionEnd:S,onBlur:D,onKeyDown:V}}}var O=require("react");function Ft(e,n){if(Object.is(e,n))return!0;if(e===null||n===null||typeof e!="object"||typeof n!="object")return!1;try{return JSON.stringify(e)===JSON.stringify(n)}catch{return!1}}function et(e,n,t,r){return e.settled?r(n,e.value)||t!==void 0&&e.settledRevision!==void 0&&t!==e.settledRevision?!0:!r(n,e.baseValue):!1}function bn(e,n){if(n.size===0)return e;let t={...e};for(let[r,i]of n)t[r]=i.value;return t}function jt(e,n){let t=new Set;if(e)for(let r of e.keys)t.add(r);for(let r of n)for(let i of r.keys)t.add(i);return t}function xn({source:e,revision:n,onCommit:t,isFieldEqual:r=Ft,rejectedMessage:i="Settings update was rejected"}){let a=(0,O.useRef)(e),s=(0,O.useRef)(n),m=(0,O.useRef)(t),c=(0,O.useRef)(r),d=(0,O.useRef)(i),l=(0,O.useRef)(!0),g=(0,O.useRef)(0),f=(0,O.useRef)(!1),p=(0,O.useRef)(null),o=(0,O.useRef)([]),v=(0,O.useRef)(new Map),x=(0,O.useRef)({}),y=(0,O.useRef)(new Map),[h,N]=(0,O.useState)(()=>new Map),[S,D]=(0,O.useState)(()=>new Set),[V,T]=(0,O.useState)(()=>({})),w=(0,O.useCallback)(()=>{for(let[C,I]of v.current)et(I,a.current[C],s.current,c.current)&&v.current.delete(C)},[]),U=(0,O.useCallback)(()=>{l.current&&(w(),N(new Map(v.current)),D(jt(p.current,o.current)),T({...x.current}))},[w]);(0,O.useEffect)(()=>(l.current=!0,()=>{l.current=!1}),[]),(0,O.useEffect)(()=>{a.current=e,s.current=n,m.current=t,c.current=r,d.current=i,w()},[r,t,w,i,n,e]);let oe=(0,O.useCallback)(async()=>{if(!f.current){f.current=!0;try{for(;o.current.length>0;){let C=o.current.shift();p.current=C,U();let I=bn(a.current,v.current),z=!1,ee;try{z=await m.current(C.patch,I)!==!1,z||(ee=new Error(d.current))}catch(A){z=!1,ee=A}p.current=null;for(let A of C.keys){let W=v.current.get(A);!W||W.generation!==C.generation||(z?c.current(a.current[A],W.value)?v.current.delete(A):v.current.set(A,{...W,settled:!0,settledRevision:s.current}):(v.current.delete(A),x.current={...x.current,[A]:ee},y.current.set(A,C.patch)))}U();for(let A of C.resolvers)A(z)}}finally{f.current=!1,p.current=null}}},[U]),H=(0,O.useCallback)(C=>{let I=Object.keys(C);if(I.length===0)return Promise.resolve(!0);w();let z=bn(a.current,v.current);if(!I.some(k=>!c.current(z[k],C[k])||x.current[k]!==void 0))return Promise.resolve(!0);let A=++g.current,W={...x.current};for(let k of I){delete W[k],y.current.delete(k);let _=v.current.get(k);v.current.set(k,{value:C[k],generation:A,settled:!1,baseValue:_?_.baseValue:a.current[k],settledRevision:void 0})}x.current=W;let we=I.map(String).toSorted().join("\0");return new Promise(k=>{let _=o.current[o.current.length-1];_&&_.keySig===we?(_.patch={..._.patch,...C},_.generation=A,_.resolvers.push(k)):o.current.push({keys:I,keySig:we,patch:{...C},generation:A,resolvers:[k]}),U(),oe()})},[oe,w,U]),de=(0,O.useCallback)((C,I)=>{let z={[C]:I};return H(z)},[H]),ve=(0,O.useCallback)(async C=>{if(C!==void 0){let ee=y.current.get(C);return ee?H(ee):!0}let I=Array.from(new Set(y.current.values()));if(I.length===0)return!0;let z=!0;for(let ee of I)await H(ee)||(z=!1);return z},[H]),ce=(0,O.useCallback)(C=>{if(C!==void 0){if(x.current[C]===void 0&&!y.current.has(C))return;let I={...x.current};delete I[C],x.current=I,y.current.delete(C)}else{if(Object.keys(x.current).length===0&&y.current.size===0)return;x.current={},y.current.clear()}U()},[U]),j;for(let[C,I]of h)et(I,e[C],n,r)&&(j??=new Map(h),j.delete(C));j&&N(j);let se=(0,O.useMemo)(()=>bn(e,h),[e,h]),Q=(0,O.useCallback)(C=>S.has(C),[S]),xe=(0,O.useCallback)(C=>V[C],[V]);return{value:se,pending:S.size>0,pendingKeys:S,errors:V,isPending:Q,errorOf:xe,update:H,setField:de,retry:ve,clearError:ce}}var Xe=require("react/jsx-runtime"),X=require("react");var Ze={isMobile:!1,embedded:!1,messages:Ve},Je=(0,X.createContext)(Ze);function tt(e){let[n,t]=(0,X.useState)(()=>e&&typeof document<"u"?He(document):void 0);return(0,X.useEffect)(()=>{if(!e||typeof document>"u")return;let r=()=>t(He(document));if(r(),typeof window>"u"||typeof window.MutationObserver!="function")return;let i=new window.MutationObserver(r);return i.observe(document.documentElement,{attributeFilter:["lang"]}),()=>i.disconnect()},[e]),e?n:void 0}function ne(){return(0,X.useContext)(Je)}function rt({portal:e,viewport:n,theme:t,locale:r,isMobile:i,embedded:a,close:s,messages:m,children:c}){(0,X.useInsertionEffect)(()=>Ye(),[]);let d=(0,X.useContext)(Je),l=d===Ze,g=r===void 0&&d.locale===void 0,f=tt(g),p=r??d.locale??f,o=(0,X.useMemo)(()=>{let x=l||r!==void 0&&r!==d.locale?Ke(p):d.messages;return m?{...x,...m}:x},[l,r,m,d.locale,d.messages,p]),v=(0,X.useMemo)(()=>({portal:e??d.portal,viewport:n??d.viewport,theme:t??d.theme,locale:p,isMobile:i??d.isMobile,embedded:a??d.embedded,close:s??d.close,messages:o}),[s,a,i,o,d,e,p,t,n]);return(0,Xe.jsx)(Je.Provider,{value:v,children:c})}function nt(e){if(!e)return;let n=e.documentElement,t=e.body;if(n?.hasAttribute("data-ds-dark-theme")||t?.hasAttribute("data-ds-dark-theme")||n?.classList.contains("dark")||t?.classList.contains("dark"))return"dark"}function De({theme:e,contents:n=!1,className:t,style:r,ref:i,children:a,...s}){let m=ne(),c=m===Ze,d=tt(c),[l,g]=(0,X.useState)(()=>typeof document>"u"?void 0:nt(document));(0,X.useInsertionEffect)(()=>Ye(),[]),(0,X.useEffect)(()=>{let N=()=>g(nt(document));N();let S=new window.MutationObserver(N);for(let D of[document.documentElement,document.body])S.observe(D,{attributeFilter:["class","data-ds-dark-theme"]});return()=>S.disconnect()},[]);let f=l??"light",p=e??m.theme,o=p??l,v=p&&p!==f?p:void 0,x=n?{display:"contents",...r}:r,y=(0,X.useMemo)(()=>c&&d?{...Ze,locale:d,messages:Ke(d)}:null,[d,c]),h=y?(0,Xe.jsx)(Je.Provider,{value:y,children:a}):a;return(0,Xe.jsx)("div",{...s,ref:i,className:t?`dp2-root ${t}`:"dp2-root","data-dpui":"v2","data-dpui-theme":o,"data-dpui-theme-force":v,style:x,children:h})}var ye=require("react/jsx-runtime"),fe=require("react");var K=(...e)=>e.filter(Boolean).join(" ");function wn(e,n){return typeof e=="string"&&e.length>0?e:n}function B({variant:e="default",size:n="md",loading:t=!1,iconOnly:r=!1,disabled:i,className:a,type:s="button",children:m,ref:c,...d}){return(0,ye.jsxs)("button",{...d,ref:c,type:s,className:K("dp2-button",a),"data-variant":e,"data-size":n,"data-icon-only":r?"true":void 0,"data-loading":t?"true":void 0,disabled:i||t,"aria-busy":t||void 0,children:[t?(0,ye.jsx)("span",{className:"dp2-button-spinner","aria-hidden":"true"}):null,(0,ye.jsx)("span",{className:t?"dp2-button-content dp2-button-content-loading":"dp2-button-content",children:m})]})}function yn({label:e,confirmLabel:n,onConfirm:t,disabled:r,resetMs:i=3e3,onKeyDown:a,variant:s="danger",...m}){let{messages:c}=ne(),[d,l]=(0,fe.useState)(!1),g=(0,fe.useRef)(null);r&&d&&l(!1);let f=(0,fe.useCallback)(()=>{g.current!==null&&clearTimeout(g.current),g.current=null},[]);return(0,fe.useEffect)(()=>f,[f]),(0,fe.useEffect)(()=>{r&&f()},[f,r]),(0,ye.jsx)(B,{...m,variant:s,disabled:r,onClick:()=>{if(!r){if(d){f(),l(!1),t();return}l(!0),f(),g.current=setTimeout(()=>{g.current=null,l(!1)},i)}},onKeyDown:v=>{d&&v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),f(),l(!1)),a?.(v)},"aria-live":"polite","data-confirming":d?"true":void 0,children:d?n??c.confirm:e})}function he({checked:e,onChange:n,disabled:t,className:r,ref:i,...a}){let[s,m]=(0,fe.useState)(!1);return(0,ye.jsx)("button",{...a,ref:i,type:"button",role:"switch",className:K("dp2-switch",r),"aria-checked":e,disabled:t,"data-checked":e?"true":"false","data-moved":s?"true":void 0,onClick:()=>{t||(m(!0),n(!e))},children:(0,ye.jsx)("span",{className:"dp2-switch-thumb","aria-hidden":"true"})})}var Ae=require("react/jsx-runtime"),$t=require("react");function Ce({className:e,ref:n,...t}){return(0,Ae.jsx)("input",{...t,ref:n,className:K("dp2-input",e)})}function kn({className:e,ref:n,...t}){return(0,Ae.jsx)("textarea",{...t,ref:n,className:K("dp2-textarea",e)})}function en({className:e,ref:n,...t}){return(0,Ae.jsx)("select",{...t,ref:n,className:K("dp2-select",e)})}var te=require("react/jsx-runtime"),nn=require("react");function be({tone:e="default",className:n,...t}){return(0,te.jsx)("span",{...t,className:K("dp2-tag",n),"data-tone":e})}function Sn({active:e=!1,className:n,ref:t,type:r="button",...i}){return(0,te.jsx)("button",{...i,ref:t,type:r,className:K("dp2-chip",n),"aria-pressed":e,"data-active":e?"true":void 0})}function Nn({tone:e="idle",className:n,...t}){return(0,te.jsx)("span",{...t,"aria-hidden":"true",className:K("dp2-status-dot",n),"data-tone":e})}function Le({kind:e="info",icon:n,title:t,action:r,dismissible:i=!1,onDismiss:a,dismissLabel:s,role:m,className:c,children:d,...l}){let{messages:g}=ne(),[f,p]=(0,nn.useState)(!1);if(f)return null;let o=s??g.dismiss,v=wn(s,g.dismiss),x=r!==void 0||i;return(0,te.jsxs)("div",{...l,className:K("dp2-notice",c),"data-kind":e,"data-has-title":t!==void 0?"true":void 0,"data-dismissible":i?"true":void 0,role:m??(e==="error"?"alert":"status"),children:[n!==void 0?(0,te.jsx)("span",{className:"dp2-notice-icon","aria-hidden":"true",children:n}):null,(0,te.jsxs)("div",{className:"dp2-notice-body",children:[t!==void 0?(0,te.jsx)("div",{className:"dp2-notice-title",children:t}):null,d!==void 0?(0,te.jsx)("div",{className:"dp2-notice-content",children:d}):null]}),x?(0,te.jsxs)("div",{className:"dp2-notice-actions",children:[r,i?(0,te.jsx)("button",{type:"button",className:"dp2-notice-dismiss","aria-label":v,onClick:()=>{a||p(!0),a?.()},children:(0,te.jsx)("span",{"aria-hidden":"true",children:o})}):null]}):null]})}function Tn({label:e,value:n,className:t,...r}){return(0,te.jsxs)("div",{...r,className:K("dp2-key-value",t),children:[(0,te.jsx)("span",{className:"dp2-key-value-label",children:e}),(0,te.jsx)("span",{className:"dp2-key-value-value",title:typeof n=="string"?n:void 0,children:n})]})}var ke=require("react/jsx-runtime");function _e({as:e="span",size:n="sm",tone:t="default",weight:r,mono:i=!1,truncate:a=!1,wrap:s,htmlFor:m,className:c,...d}){return(0,ke.jsx)(e,{...d,htmlFor:e==="label"?m:void 0,className:K("dp2-text",c),"data-size":n,"data-tone":t!=="default"?t:void 0,"data-weight":r,"data-mono":i?"true":void 0,"data-truncate":a?"true":void 0,"data-wrap":s})}function tn({icon:e,title:n,description:t,action:r,surface:i="card",align:a="center",compact:s=!1,className:m,...c}){return(0,ke.jsxs)("div",{...c,className:K("dp2-empty-state",m),"data-surface":i,"data-align":a,"data-compact":s?"true":void 0,children:[e!==void 0?(0,ke.jsx)("span",{className:"dp2-empty-state-icon","aria-hidden":"true",children:e}):null,(0,ke.jsx)("div",{className:"dp2-empty-state-title",children:n}),t!==void 0?(0,ke.jsx)("p",{className:"dp2-empty-state-desc",children:t}):null,r!==void 0?(0,ke.jsx)("div",{className:"dp2-empty-state-action",children:r}):null]})}var je=require("react/jsx-runtime");function Se({gap:e,className:n,style:t,...r}){return(0,je.jsx)("div",{...r,className:K("dp2-stack",n),style:{...t,...e?{"--dp2-stack-gap":e}:void 0}})}function Oe({gap:e,between:n=!1,wrap:t=!0,align:r,className:i,style:a,...s}){return(0,je.jsx)("div",{...s,className:K("dp2-row",n&&"dp2-row-between",!t&&"dp2-row-nowrap",i),"data-align":r&&r!=="center"?r:void 0,style:{...a,...e?{"--dp2-row-gap":e}:void 0}})}function rn({gap:e,minColumn:n,className:t,style:r,...i}){return(0,je.jsx)("div",{...i,className:K("dp2-grid",t),style:{...r,...e?{"--dp2-grid-gap":e}:void 0,...n?{"--dp2-grid-min":n}:void 0}})}function En({as:e="section",active:n=!1,className:t,...r}){return(0,je.jsx)(e,{...r,className:K("dp2-card",t),"data-active":n?"true":void 0})}var an=require("react/jsx-runtime"),ie=require("react");function on({className:e,children:n,ref:t,...r}){return(0,an.jsx)("div",{ref:t,className:e?`dp2-segment-group ${e}`:"dp2-segment-group",...r,children:n})}function Bt(e){return e.querySelector('[data-active="true"]')}function dn(e){let n=(0,ie.useRef)(null),t=(0,ie.useRef)(null),r=(0,ie.useRef)(null),i=(0,ie.useRef)(null),a=(0,ie.useRef)(!1),s=(0,ie.useCallback)(()=>{t.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(t.current),t.current=null),r.current!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(r.current),r.current=null)},[]),m=(0,ie.useCallback)(()=>{let l=n.current;if(!l)return;let g=Bt(l);if(!g){i.current=null,a.current=!1,l.removeAttribute("data-has-highlight"),l.removeAttribute("data-pill-animated");return}let f=l.getBoundingClientRect(),p=g.getBoundingClientRect();if(f.width<=0||p.width<=0||p.height<=0)return;let o=l.offsetWidth>0?f.width/l.offsetWidth:1,v=Number.isFinite(o)&&o>0?o:1,x=Math.round(((p.left-f.left)/v-l.clientLeft)*100)/100,y=Math.round(((p.top-f.top)/v-l.clientTop)*100)/100,h=Math.round(p.width/v*100)/100,N=Math.round(p.height/v*100)/100,S=i.current;S&&S.x===x&&S.y===y&&S.w===h&&S.h===N||(i.current={x,y,w:h,h:N},l.style.setProperty("--dp2-highlight-x",`${x}px`),l.style.setProperty("--dp2-highlight-y",`${y}px`),l.style.setProperty("--dp2-highlight-w",`${h}px`),l.style.setProperty("--dp2-highlight-h",`${N}px`),l.setAttribute("data-has-highlight","true"),a.current||(a.current=!0,typeof requestAnimationFrame=="function"&&(r.current=requestAnimationFrame(()=>{r.current=null,n.current?.setAttribute("data-pill-animated","true")}))))},[]),c=(0,ie.useCallback)(()=>{if(typeof requestAnimationFrame!="function"){m();return}t.current!==null&&cancelAnimationFrame(t.current),t.current=requestAnimationFrame(()=>{t.current=null,m()})},[m]),d=(0,ie.useCallback)(()=>{s(),i.current=null,a.current=!1;let l=n.current;l&&(l.removeAttribute("data-has-highlight"),l.removeAttribute("data-pill-animated"),l.style.removeProperty("--dp2-highlight-x"),l.style.removeProperty("--dp2-highlight-y"),l.style.removeProperty("--dp2-highlight-w"),l.style.removeProperty("--dp2-highlight-h"))},[s]);return(0,ie.useLayoutEffect)(m,[e,m]),(0,ie.useLayoutEffect)(()=>{let l=n.current;if(!l)return d;let g=typeof ResizeObserver=="function"?new ResizeObserver(c):null,f=new Set,p=()=>{if(!g)return;let x=new Set(Array.from(l.children));for(let y of f)x.has(y)||(g.unobserve(y),f.delete(y));for(let y of x)f.has(y)||(g.observe(y),f.add(y))};g?.observe(l),p();let o=typeof MutationObserver=="function"?new MutationObserver(()=>{p(),c()}):null;o?.observe(l,{childList:!0});let v=!1;return typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{v||c()}),()=>{v=!0,o?.disconnect(),g?.disconnect(),f.clear(),d()}},[c,d]),{ref:n,handle:{reflow:c,release:d}}}function it(e,n,t){for(let r=1;r<=e.length;r+=1){let i=(n+t*r+e.length)%e.length;if(!e[i]?.disabled)return i}return-1}function Cn(e,n){if(n){for(let t=e.length-1;t>=0;t-=1)if(!e[t]?.disabled)return t;return-1}return e.findIndex(t=>!t.disabled)}function _n({options:e,value:n,onChange:t,ariaLabel:r,disabled:i=!1,className:a}){let{ref:s}=dn(n),m=(0,ie.useRef)([]),c=e.findIndex(g=>g.value===n&&!g.disabled),d=c>=0?c:Cn(e,!1),l=(g,f)=>{if(i)return;let p=-1;if(g.key==="ArrowRight"||g.key==="ArrowDown"?p=it(e,f,1):g.key==="ArrowLeft"||g.key==="ArrowUp"?p=it(e,f,-1):g.key==="Home"?p=Cn(e,!1):g.key==="End"&&(p=Cn(e,!0)),p<0)return;g.preventDefault(),m.current[p]?.focus();let o=e[p];o&&!o.disabled&&o.value!==n&&t(o.value)};return(0,an.jsx)(on,{ref:s,className:a,role:"radiogroup","aria-label":r,"aria-disabled":i||void 0,children:e.map((g,f)=>{let p=g.value===n,o=i||g.disabled;return(0,an.jsx)("button",{ref:v=>{m.current[f]=v},type:"button",className:"dp2-segment",role:"radio","aria-checked":p,"data-active":p?"true":void 0,tabIndex:f===d?0:-1,disabled:o,onClick:()=>{!o&&g.value!==n&&t(g.value)},onKeyDown:v=>l(v,f),children:g.label},g.value)})})}var Y=require("react/jsx-runtime"),R=Rt(require("react"),1);var Gt=280,Vt=160;function Kt(e,n){typeof e=="function"?e(n):e&&"current"in e&&(e.current=n)}function at(e,n){queueMicrotask(()=>{if(n.current)return;let t=e.current;t&&t.isConnected&&t.focus()})}function Ht(e,n){let[t,r]=(0,R.useState)(e),[i,a]=(0,R.useState)(e),s=(0,R.useRef)(void 0);return e&&!t&&r(!0),!e&&i&&a(!1),(0,R.useEffect)(()=>()=>{s.current!==void 0&&clearTimeout(s.current)},[]),(0,R.useEffect)(()=>{if(e){s.current!==void 0&&(clearTimeout(s.current),s.current=void 0);let d=!1;return queueMicrotask(()=>{d||a(!0)}),()=>{d=!0}}if(!t)return;let m=n.current,c=m?$n(m,"exit"):0;if(c<=0){let d=!1;return queueMicrotask(()=>{d||r(!1)}),()=>{d=!0}}return s.current=setTimeout(()=>{s.current=void 0,r(!1)},c),()=>{s.current!==void 0&&(clearTimeout(s.current),s.current=void 0)}},[e,t,n]),{present:e||t,visible:e&&i}}function Qt(e){return e!==null&&!e.closest("[inert]")}function Yt(e,n){return{...e?{left:`${e.left}px`,top:`${e.top}px`,maxHeight:`${e.maxHeight}px`,transformOrigin:e.transformOrigin}:{},...n?{}:{pointerEvents:"none"}}}function ot({trigger:e,title:n,children:t,open:r,defaultOpen:i=!1,onOpenChange:a,closeLabel:s,showClose:m=!0,headerAction:c,className:d,side:l="above",align:g="end"}){let f=ne(),p=s??f.messages.close,o=(0,R.useRef)(null),v=(0,R.useRef)(null),x=(0,R.useRef)(null),[y,h]=(0,R.useState)(i),N=r!==void 0,S=N?r:y,[D,V]=(0,R.useState)(null),{present:T,visible:w}=Ht(S,v),U=(0,R.useRef)(S);(0,R.useEffect)(()=>{U.current=S},[S]);let H=`dp2-popover-${(0,R.useId)()}`,de=`${H}-title`,ve=typeof n=="string"&&n.trim().length>0,ce=(0,R.useRef)(null),j=(0,R.useCallback)(k=>{k&&!Qt(o.current)||(k&&(x.current=o.current),U.current=k,N||h(k),a?.(k))},[N,a]),se=(0,R.useCallback)(()=>{let k=o.current,_=v.current;if(!k||!_||typeof window>"u")return;let G=Fe(k.ownerDocument),b=Wn(k.getBoundingClientRect(),G),F=f.viewport?hn(f.viewport,G):Xn(window,G);V(Zn(b,{width:_.offsetWidth||Gt,height:_.offsetHeight||Vt},F,{side:l,align:g}))},[g,l,f.viewport]);(0,R.useLayoutEffect)(()=>{if(!T)return;se();let k=v.current,_=o.current,G=typeof ResizeObserver>"u"?null:new ResizeObserver(se);G&&(k&&G.observe(k),_&&G.observe(_));let b=()=>se();return window.addEventListener("resize",b),window.addEventListener("scroll",b,!0),()=>{G?.disconnect(),window.removeEventListener("resize",b),window.removeEventListener("scroll",b,!0)}},[se,T]),(0,R.useEffect)(()=>{if(!(!T||!S))return ce.current?.(),ce.current=Jn(H,()=>j(!1)),()=>{ce.current?.(),ce.current=null}},[H,S,T,j]);let Q=(0,R.useCallback)(k=>{k.key==="Escape"&&(k.preventDefault(),j(!1),at(x,U))},[j]);(0,R.useEffect)(()=>{if(!T||!S||!w||typeof document>"u")return;let k=v.current;k&&!k.contains(document.activeElement)&&k.focus({preventScroll:!0})},[S,T,w]),(0,R.useEffect)(()=>{if(!T||!S||typeof document>"u")return;let k=_=>{let G=_.target;!G||o.current?.contains(G)||v.current?.contains(G)||j(!1)};return document.addEventListener("pointerdown",k,!0),f.portal||document.addEventListener("keydown",Q,!0),()=>{document.removeEventListener("pointerdown",k,!0),f.portal||document.removeEventListener("keydown",Q,!0)}},[Q,S,T,j,f.portal]);let xe=(0,R.useCallback)(k=>{let _=k.key;if(_!=="ArrowDown"&&_!=="ArrowUp"&&_!=="Home"&&_!=="End")return;let G=v.current;if(!G)return;let b=G.ownerDocument.activeElement;if(b&&(b.tagName==="INPUT"||b.tagName==="TEXTAREA"||b.tagName==="SELECT"))return;let F=Array.from(G.querySelectorAll('.dp2-popover-item:not(:disabled), button[role="menuitem"]:not(:disabled), button[role="menuitemradio"]:not(:disabled), button[role="switch"]:not(:disabled)')).filter(re=>!re.closest("[inert]")&&!re.hidden);if(F.length===0)return;k.preventDefault();let L=b?F.indexOf(b):-1,P=0;_==="Home"?P=0:_==="End"?P=F.length-1:_==="ArrowDown"?P=L<0?0:(L+1)%F.length:_==="ArrowUp"&&(P=L<0?F.length-1:(L-1+F.length)%F.length),F[P]?.focus()},[]),C=e.props.ref,I=e.props.onClick,z=(0,R.useCallback)(k=>{o.current=k,Kt(C,k)},[C]),ee=R.default.cloneElement(e,{ref:z,"aria-haspopup":"dialog","aria-expanded":S,onClick:k=>{I?.(k),k.defaultPrevented||j(!S)}}),A=T?(0,Y.jsxs)("div",{ref:v,className:d?`dp2-popover ${d}`:"dp2-popover","data-open":w?"true":"false","data-placement":D?.side??l,role:"dialog","aria-label":ve?n:void 0,"aria-labelledby":ve?void 0:de,style:Yt(D,w),tabIndex:-1,onKeyDown:xe,children:[(0,Y.jsxs)("div",{className:"dp2-overlay-head",children:[(0,Y.jsx)("strong",{id:de,className:"dp2-overlay-title",title:ve?n:void 0,children:n}),c!==void 0||m?(0,Y.jsxs)("div",{className:"dp2-overlay-actions",children:[c,m?(0,Y.jsx)("button",{type:"button",className:"dp2-overlay-close","aria-label":p,onClick:()=>{j(!1),at(x,U)},children:p}):null]}):null]}),(0,Y.jsx)("div",{className:"dp2-overlay-body",children:t})]}):null,W=f.portal,we=A?W?(0,Y.jsx)(W,{onKeyDownCapture:Q,children:(0,Y.jsx)(De,{contents:!0,children:A})}):A:null;return(0,Y.jsxs)(Y.Fragment,{children:[ee,we]})}function dt({icon:e,description:n,className:t,children:r,type:i="button",...a}){return(0,Y.jsxs)("button",{...a,type:i,className:t?`dp2-popover-item ${t}`:"dp2-popover-item",children:[e?(0,Y.jsx)("span",{className:"dp2-popover-item-icon","aria-hidden":"true",children:e}):null,(0,Y.jsxs)("span",{className:"dp2-popover-item-text",children:[(0,Y.jsx)("span",{className:"dp2-popover-item-label",children:r}),n!==void 0?(0,Y.jsx)("span",{className:"dp2-popover-item-desc",children:n}):null]})]})}function st({className:e}){return(0,Y.jsx)("hr",{className:e?`dp2-popover-divider ${e}`:"dp2-popover-divider"})}var $e=require("react/jsx-runtime");function le({title:e,children:n,className:t,...r}){return(0,$e.jsxs)("section",{className:t?`dp2-settings-group ${t}`:"dp2-settings-group",...r,children:[(0,$e.jsx)("div",{role:"heading","aria-level":3,className:"dp2-settings-group-title",children:e}),(0,$e.jsx)("div",{className:"dp2-settings-group-content",children:n})]})}var ue=require("react/jsx-runtime"),lt=require("react");function Wt({title:e,description:n,actions:t,children:r,readOnly:i=!1,variant:a,className:s}){let m=ne(),c=(0,lt.useRef)(null);Vn(c,!0);let d=a??(m.embedded?"embedded":"section"),l=e!==void 0||n!==void 0||t!==void 0;return(0,ue.jsxs)("div",{ref:c,className:s?`dp2-settings-page ${s}`:"dp2-settings-page","data-variant":d,"data-embedded":m.embedded?"true":"false","data-readonly":i?"true":void 0,children:[l?(0,ue.jsxs)("header",{className:"dp2-settings-header",children:[(0,ue.jsxs)("div",{className:"dp2-settings-header-text",children:[e!==void 0?(0,ue.jsx)("div",{role:"heading","aria-level":2,className:"dp2-settings-title",children:e}):null,n!==void 0?(0,ue.jsx)("p",{className:"dp2-settings-description",children:n}):null]}),t!==void 0?(0,ue.jsx)("div",{className:"dp2-settings-header-actions",children:t}):null]}):null,(0,ue.jsx)("fieldset",{className:"dp2-settings-fieldset",disabled:i,children:(0,ue.jsx)("div",{className:"dp2-settings-content",children:r})})]})}function On(e){return(0,ue.jsx)(De,{className:"dp2-settings-root",children:(0,ue.jsx)(Wt,{...e})})}var ae=require("react/jsx-runtime");function Z({title:e,description:n,control:t,aside:r,lead:i,children:a,note:s,noteTone:m="muted",busy:c=!1,error:d,onRetry:l,retryLabel:g,sub:f=!1,nested:p=!1,disabled:o=!1,layout:v="inline",controlWidth:x="compact",className:y,...h}){let{messages:N}=ne(),S=t??a,D=d!=null&&d!==!1,V=["dp2-settings-row",y].filter(Boolean).join(" ");return(0,ae.jsxs)("div",{className:V,"data-layout":v,"data-control-width":x,"data-sub":f?"true":void 0,"data-nested":p?"true":void 0,"data-disabled":o?"true":void 0,"data-busy":c?"true":void 0,"data-error":D?"true":void 0,...h,children:[(0,ae.jsxs)("div",{className:"dp2-settings-row-text",children:[(0,ae.jsxs)("div",{className:"dp2-settings-row-head",children:[(0,ae.jsxs)("div",{className:"dp2-settings-row-title-wrap",children:[i!==void 0?(0,ae.jsx)("div",{className:"dp2-settings-row-lead",children:i}):null,(0,ae.jsx)("div",{className:"dp2-settings-row-title",children:e})]}),r!==void 0?(0,ae.jsx)("div",{className:"dp2-settings-row-aside",children:r}):null]}),n!==void 0?(0,ae.jsx)("div",{className:"dp2-settings-row-description",children:n}):null,s!==void 0?(0,ae.jsx)("div",{className:"dp2-settings-row-note","data-tone":m,children:s}):null,D?(0,ae.jsxs)("div",{className:"dp2-settings-row-error",role:"alert",children:[(0,ae.jsx)("span",{className:"dp2-settings-row-error-text",children:d}),l?(0,ae.jsx)("button",{type:"button",className:"dp2-settings-row-retry",disabled:o||c,onClick:l,children:g??N.retry}):null]}):null]}),S!==void 0?(0,ae.jsx)("div",{className:"dp2-settings-row-control","aria-busy":c?"true":void 0,children:S}):null]})}var me=require("react/jsx-runtime"),Me=require("react");function ut(e){return e.find(n=>!n.disabled)?.id}function Mn({tabs:e,value:n,defaultValue:t,onChange:r,ariaLabel:i="Settings sections",className:a}){let[s,m]=(0,Me.useState)(()=>{let h=n??t;return h!==void 0&&e.some(N=>N.id===h&&!N.disabled)?h:ut(e)}),c=n??s??ut(e),d=e.findIndex(h=>h.id===c),[l,g]=(0,Me.useState)(()=>({index:d,direction:"none"})),f=(0,Me.useId)(),{ref:p}=dn(c),o=(0,Me.useRef)([]),v=l.direction;if(d>=0&&d!==l.index){let h=l.index>=0?d>l.index?"forward":"back":"none";v=h,g({index:d,direction:h})}let x=h=>{let N=e.findIndex(S=>S.id===h);N<0||e[N]?.disabled||(N!==d&&g({index:N,direction:d>=0?N>=d?"forward":"back":"none"}),n===void 0&&m(h),r?.(h))},y=(h,N)=>{let S=-1,D=h.key==="ArrowRight"||h.key==="ArrowDown"?1:h.key==="ArrowLeft"||h.key==="ArrowUp"?-1:0;if(D)for(let T=1;T<=e.length;T+=1){let w=(N+D*T+e.length)%e.length;if(!e[w]?.disabled){S=w;break}}else if(h.key==="Home")S=e.findIndex(T=>!T.disabled);else if(h.key==="End"){for(let T=e.length-1;T>=0;T-=1)if(!e[T]?.disabled){S=T;break}}if(S<0)return;h.preventDefault(),o.current[S]?.focus();let V=e[S];V&&x(V.id)};return(0,me.jsxs)("div",{className:a?`dp2-settings-tabs ${a}`:"dp2-settings-tabs",children:[(0,me.jsx)(on,{ref:p,role:"tablist","aria-label":i,className:"dp2-settings-tab-list",children:e.map((h,N)=>{let S=h.id===c;return(0,me.jsxs)("button",{ref:D=>{o.current[N]=D},type:"button",role:"tab",id:`${f}-${h.id}-tab`,className:"dp2-segment dp2-settings-tab","aria-selected":S,"aria-controls":`${f}-${h.id}-panel`,"data-active":S?"true":void 0,tabIndex:S?0:-1,disabled:h.disabled,onClick:()=>x(h.id),onKeyDown:D=>y(D,N),children:[h.icon?(0,me.jsx)("span",{className:"dp2-settings-tab-icon","aria-hidden":"true",children:h.icon}):null,(0,me.jsx)("span",{className:"dp2-settings-tab-label",children:h.label}),h.badge!==void 0?(0,me.jsx)("span",{className:"dp2-settings-tab-badge",children:h.badge}):null]},h.id)})}),(0,me.jsx)("div",{className:"dp2-settings-panels",children:e.map(h=>{let N=h.id===c;return!N&&!h.keepMounted?null:(0,me.jsx)("section",{id:`${f}-${h.id}-panel`,"aria-labelledby":`${f}-${h.id}-tab`,className:"dp2-settings-panel","data-active":N?"true":void 0,"data-direction":N&&v!=="none"?v:void 0,role:"tabpanel","aria-hidden":!N,hidden:!N,tabIndex:0,children:h.content},h.id)})})]})}var E=require("react/jsx-runtime"),ge=require("react");function Xt(e){return e instanceof Set?e:new Set(e)}function Zt(e,n){let t=n.trim().toLowerCase();if(!t||e.id.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)||e.group&&e.group.toLowerCase().includes(t)||typeof e.description=="string"&&e.description.toLowerCase().includes(t))return!0;if(e.tags){for(let r of e.tags)if((typeof r=="string"?r:r.label).toLowerCase().includes(t))return!0}return!1}function Rn({models:e,enabledIds:n,onToggle:t,onBatchToggle:r,search:i,onSearchChange:a,searchable:s=!0,searchPlaceholder:m,collapsibleGroups:c=!0,defaultCollapsedGroups:d=[],loading:l=!1,showEnabledFilter:g=!1,enabledOnlyLabel:f,onRefresh:p,refreshing:o=!1,refreshLabel:v,refreshingLabel:x,enableAllLabel:y,disableAllLabel:h,clearLabel:N,emptyState:S,noMatchesState:D,renderActions:V,className:T}){let{messages:w}=ne(),[U,oe]=(0,ge.useState)(""),[H,de]=(0,ge.useState)(!1),[ve,ce]=(0,ge.useState)(()=>new Set(d)),j=i??U,se=b=>{i===void 0&&oe(b),a?.(b)},Q=(0,ge.useMemo)(()=>Xt(n),[n]),C=j.trim().length>0||H,I=e.length===0&&(l||o),z=(0,ge.useMemo)(()=>e.filter(b=>(!H||Q.has(b.id))&&Zt(b,j)),[H,Q,e,j]),ee=(0,ge.useMemo)(()=>{let b=new Map;for(let F of z){let L=F.group?.trim()||"",P=L||"__ungrouped__",re=b.get(P);re?re.items.push(F):b.set(P,{key:P,label:L||void 0,items:[F]})}return Array.from(b.values())},[z]),A=(0,ge.useMemo)(()=>e.reduce((b,F)=>b+(Q.has(F.id)?1:0),0),[Q,e]),W=(0,ge.useMemo)(()=>z.filter(b=>!b.disabled),[z]),we=W.some(b=>!Q.has(b.id)),k=W.some(b=>Q.has(b.id)),_=b=>{ce(F=>{let L=new Set(F);return L.has(b)?L.delete(b):L.add(b),L})},G=s||p||r||e.length>0;return(0,E.jsxs)("div",{className:T?`dp2-model-list ${T}`:"dp2-model-list",children:[G?(0,E.jsxs)("div",{className:"dp2-model-toolbar",children:[s?(0,E.jsxs)("div",{className:"dp2-model-search",children:[(0,E.jsx)(Ce,{type:"search",value:j,onChange:b=>se(b.target.value),onKeyDown:b=>{b.key==="Escape"&&j.length>0&&(b.preventDefault(),se(""))},placeholder:m??w.searchModels,"aria-label":m??w.searchModels}),j.length>0?(0,E.jsx)("button",{type:"button",className:"dp2-model-search-clear","aria-label":N??w.clear,onClick:()=>se(""),children:N??w.clear}):null]}):null,(0,E.jsxs)("div",{className:"dp2-model-toolbar-actions",children:[(0,E.jsx)("span",{className:"dp2-model-count","aria-live":"polite",children:C?`${w.matched} ${z.length}/${e.length} \xB7 ${w.enabled} ${A}/${e.length}`:`${w.enabled} ${A}/${e.length}`}),g&&e.length>0?(0,E.jsx)(Sn,{className:"dp2-model-enabled-filter",active:H,onClick:()=>de(b=>!b),children:f??w.enabledOnly}):null,r&&W.length>0?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(B,{size:"sm",variant:"subtle",disabled:!we,onClick:()=>r(W.filter(b=>!Q.has(b.id)).map(b=>b.id),!0),children:y??w.enableAll}),(0,E.jsx)(B,{size:"sm",variant:"subtle",disabled:!k,onClick:()=>r(W.filter(b=>Q.has(b.id)).map(b=>b.id),!1),children:h??w.disableAll})]}):null,p?(0,E.jsx)(B,{size:"sm",variant:"default",loading:o,onClick:p,children:o?x??w.refreshing:v??w.refresh}):null]})]}):null,I?(0,E.jsx)("div",{className:"dp2-model-skeleton",role:"status","aria-busy":"true","aria-label":w.refreshing,children:[0,1,2,3].map(b=>(0,E.jsxs)("div",{className:"dp2-model-skeleton-row",children:[(0,E.jsxs)("div",{className:"dp2-model-skeleton-lines",children:[(0,E.jsx)("span",{className:"dp2-model-skeleton-title"}),(0,E.jsx)("span",{className:"dp2-model-skeleton-desc"})]}),(0,E.jsx)("span",{className:"dp2-model-skeleton-switch"})]},b))}):e.length===0?(0,E.jsx)("div",{className:"dp2-model-empty",children:S??w.noModels}):z.length===0?(0,E.jsx)("div",{className:"dp2-model-empty",children:D??w.noMatches}):(0,E.jsx)("div",{className:"dp2-model-groups",children:ee.map(b=>{let F=!C&&b.label!==void 0&&c&&ve.has(b.key),L=b.items.reduce((P,re)=>P+(Q.has(re.id)?1:0),0);return(0,E.jsxs)("section",{className:"dp2-model-group","data-collapsed":F?"true":void 0,children:[b.label!==void 0?c?(0,E.jsxs)("button",{type:"button",className:"dp2-model-group-head dp2-model-group-toggle","aria-expanded":!F,onClick:()=>_(b.key),children:[(0,E.jsx)("span",{className:"dp2-model-group-chevron","aria-hidden":"true",children:F?"\u25B8":"\u25BE"}),(0,E.jsx)("span",{className:"dp2-model-group-label",children:b.label}),(0,E.jsxs)("span",{className:"dp2-model-group-count",children:[L,"/",b.items.length]})]}):(0,E.jsxs)("div",{className:"dp2-model-group-head",children:[(0,E.jsx)("span",{className:"dp2-model-group-label",children:b.label}),(0,E.jsxs)("span",{className:"dp2-model-group-count",children:[L,"/",b.items.length]})]}):null,F?null:(0,E.jsx)("div",{className:"dp2-model-items",role:"list",children:b.items.map(P=>{let re=Q.has(P.id);return(0,E.jsxs)("div",{className:"dp2-model-row",role:"listitem","data-enabled":re?"true":"false","data-disabled":P.disabled?"true":void 0,children:[(0,E.jsxs)("div",{className:"dp2-model-row-info",children:[(0,E.jsxs)("div",{className:"dp2-model-row-title-line",children:[(0,E.jsx)("span",{className:"dp2-model-row-name",title:P.name,children:P.name}),P.tags?.map((Te,Nt)=>{let pn=typeof Te=="string"?{label:Te}:Te;return(0,E.jsx)(be,{tone:pn.tone,children:pn.label},`${pn.label}-${Nt}`)})]}),P.description!==void 0?(0,E.jsx)("div",{className:"dp2-model-row-desc",children:P.description}):null,P.meta!==void 0?(0,E.jsx)("div",{className:"dp2-model-row-meta",children:P.meta}):null]}),(0,E.jsxs)("div",{className:"dp2-model-row-trailing",children:[V?(0,E.jsx)("div",{className:"dp2-model-row-actions",children:V(P,re)}):null,(0,E.jsx)(he,{checked:re,disabled:P.disabled,"aria-label":P.name,onChange:Te=>t(P.id,Te)})]})]},P.id)})})]},b.key)})})]})}var q=require("react/jsx-runtime"),pt=require("react");function sn(e,n={}){if(n.disabled)return"idle";if(n.stale)return"warn";if(e==null||!Number.isFinite(e))return"idle";let t=n.errorThreshold??10,r=n.warnThreshold??30;return e<=t?"error":e<=r?"warn":"ok"}function In(e){return Math.max(0,Math.min(100,e))}function ln({label:e,valueText:n,subtitle:t,percent:r,tone:i,stale:a=!1,disabled:s=!1,size:m="md",className:c}){let{messages:d}=ne(),l=r!=null&&Number.isFinite(r),g=l?In(r):0,f=i??sn(r,{stale:a,disabled:s}),p=s?d.disabled:a?d.stale:l?void 0:d.unavailable;return(0,q.jsxs)("div",{className:c?`dp2-quota-bar ${c}`:"dp2-quota-bar","data-size":m,"data-tone":f,"data-known":l?"true":"false","data-stale":a?"true":void 0,"data-disabled":s?"true":void 0,children:[e!==void 0||n!==void 0||p!==void 0?(0,q.jsxs)("div",{className:"dp2-quota-bar-head",children:[(0,q.jsx)("span",{className:"dp2-quota-bar-label",children:e}),(0,q.jsxs)("span",{className:"dp2-quota-bar-value",children:[n??(l?`${Math.round(g)}%`:p),a&&n!==void 0?(0,q.jsx)(be,{tone:"warn",className:"dp2-quota-bar-badge",children:d.stale}):null]})]}):null,(0,q.jsx)("div",{className:"dp2-quota-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":l?Math.round(g):void 0,"aria-valuetext":typeof n=="string"?n:p,"aria-label":typeof e=="string"?e:void 0,children:(0,q.jsx)("div",{className:"dp2-quota-fill","data-tone":f,style:{width:l?`${g}%`:"0%"}})}),t!==void 0?(0,q.jsx)("div",{className:"dp2-quota-bar-subtitle",children:t}):null]})}function Pn({label:e,title:n,percent:t,miniBars:r,tone:i,stale:a=!1,unavailable:s=!1,disabled:m=!1,compact:c=!1,open:d,defaultOpen:l=!1,onOpenChange:g,onRefresh:f,refreshing:p=!1,refreshLabel:o,refreshPlacement:v="footer",onOpenSettings:x,settingsLabel:y,showClose:h=!0,headerAction:N,closeLabel:S,side:D="above",align:V="end",ariaLabel:T,className:w,popoverClassName:U,children:oe}){let H=ne(),{messages:de}=H,[ve,ce]=(0,pt.useState)(l),j=d!==void 0,se=j?d:ve,Q=L=>{j||ce(L),g?.(L)},xe=!s&&t!==null&&t!==void 0&&Number.isFinite(t)?In(t):void 0,C=i??sn(xe??null,{stale:a,disabled:m}),I=r!==void 0?r.slice(0,5):xe!==void 0?[{percent:xe,tone:C}]:[],z=c===!0||c==="auto"&&H.isMobile&&I.length>0,ee=z&&I.length>0,A=typeof e=="string"?e:typeof n=="string"?n:void 0,W=T??(ee?A:void 0),we=(0,q.jsxs)("button",{type:"button",className:w?`dp2-quota-pill ${w}`:"dp2-quota-pill","data-tone":C,"data-stale":a?"true":void 0,"data-unavailable":s?"true":void 0,"data-compact":z?"true":void 0,disabled:m,"aria-label":W,title:z?A:void 0,children:[(0,q.jsx)(Nn,{tone:C}),ee?null:(0,q.jsx)("span",{className:"dp2-quota-pill-label",children:e}),I.length>0?(0,q.jsx)("span",{className:"dp2-quota-pill-bars","data-count":I.length,"data-sparse":I.length<=2?"true":void 0,"aria-hidden":"true",children:I.map((L,P)=>{let re=L.percent!==null&&L.percent!==void 0&&Number.isFinite(L.percent)?In(L.percent):null,Te=L.tone??sn(re,{disabled:L.disabled});return(0,q.jsx)("span",{className:"dp2-quota-mini-bar","data-tone":Te,"data-disabled":L.disabled?"true":void 0,children:(0,q.jsx)("span",{className:"dp2-quota-mini-fill",style:{width:re===null?"0%":`${re}%`}})},`${L.label??"bar"}-${P}`)})}):null,a&&!z?(0,q.jsx)("span",{className:"dp2-quota-pill-flag",children:de.stale}):null]}),k=f?(0,q.jsx)(B,{size:"sm",variant:v==="header"&&h?"ghost":"subtle",loading:p,onClick:f,children:p?de.refreshing:o??de.refresh}):null,_=x?(0,q.jsx)(B,{size:"sm",variant:"ghost",className:"dp2-quota-settings-btn",onClick:()=>{Q(!1),x()},children:y??de.settings}):null,G=v==="footer"&&k!==null,b=G||_!==null,F=v==="header"&&k?N!==void 0?(0,q.jsxs)(q.Fragment,{children:[N,k]}):k:N;return(0,q.jsx)(De,{contents:!0,children:(0,q.jsx)(ot,{trigger:we,title:n,open:se,onOpenChange:Q,closeLabel:S,showClose:h,headerAction:F,side:D,align:V,className:U?`dp2-quota-popover ${U}`:"dp2-quota-popover",children:(0,q.jsxs)("div",{className:"dp2-quota-popover-body",children:[oe,b?(0,q.jsxs)("div",{className:"dp2-quota-popover-footer","data-split":_&&G?"true":void 0,children:[_,G?k:null]}):null]})})})}function ct(e,n={}){let t=n.prefix??[],r=[];for(let[i,a]of Object.entries(e)){let s=[...t,i];a===void 0?r.push({op:"unset",path:s}):r.push({op:"set",path:s,value:a})}return r}async function Dn(e,n,t){if(!e||!e.state.writable)return!1;let r=ct(n,t);return r.length===0?!0:e.mutate(r,e.state.revision)}var Ne=require("react/jsx-runtime"),ft=require("react");var mt="settings.section",gt="settings.section.icon",vt="plugins.bundle.config";var ht="plugins.row.config";var bt="conversation.input.right";function xt(e,n){let t=e.inject(["slots","theme","uiResponsive"],({slots:r})=>{let i=[],a=()=>{for(let s of i.splice(0).toReversed())s()};try{n((s,m)=>{let c=s.name;i.push(r.inject(c,()=>r.register(s,m)))})}catch(s){throw a(),s}return a});return()=>t.dispose()}function Jt(e){return typeof e=="function"?e():e}function er(e,n){if(e===n)return!0;if(!e||!n)return!1;let t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(let i of t)if(!Object.is(e[i],n[i]))return!1;return!0}function un(e,n,t){function r(i){let a=i.useDocumentPortal(),s=i.useDocumentViewport(),m=i.useTheme(o=>o.active.colorScheme),c=i.useMobile(),d=Jt(n.messages),[l,g]=(0,ft.useState)(d),f=l;er(l,d)||(f=d,g(d));let p=!t&&"close"in i&&typeof i.close=="function"?i.close:void 0;return(0,Ne.jsx)(rt,{portal:a,viewport:s,theme:n.theme??m,locale:n.uiLocale,isMobile:c,embedded:t,close:p,messages:f,children:(0,Ne.jsx)(e,{...i})})}return r.displayName=`DpuiBridge(${e.displayName||e.name||"Slot"})`,r}function nr(e,n,t,r,i){let{id:a,order:s,label:m,priority:c,locale:d,inject:l}=t,g=un(r,t,i);return xt(e,f=>f({name:n,id:a,order:s,label:m,priority:c,locale:d,inject:l},g))}function An(e,n,t){let{id:r,order:i,label:a,priority:s,locale:m,inject:c,icon:d}=n,l={priority:s,locale:m,inject:c},g=un(o=>(0,Ne.jsx)(t,{...o}),n,!1),f=un(t,n,!0),p=n.rowKey&&n.summary?un(n.summary,n,!0):void 0;return xt(e,o=>{o({name:mt,id:r,order:i,label:a,...l},g),d&&o({name:gt,id:r,priority:s},v=>(0,Ne.jsx)(d,{...v})),n.bundleKey&&o({name:vt,key:n.bundleKey,...l},v=>v.view==="page"?(0,Ne.jsx)(f,{...v,view:"page"}):null),n.rowKey&&o({name:ht,key:n.rowKey,...l},v=>v.view==="page"?(0,Ne.jsx)(f,{...v,view:"page"}):p?(0,Ne.jsx)(p,{...v,view:"summary"}):null)})}function Ln(e,n,t){return nr(e,bt,n,t,!1)}var u=require("react/jsx-runtime"),Re="dsh-raccoon",tr="/plugins/dsh-raccoon",Ie={enabled:!0,baseUrl:"https://xiaohuanxiong.com",login:{callbackPort:53682,sessionTtlMinutes:10,appName:"\u5546\u6C64\u5C0F\u6D63\u718A"},accounts:{autoSelect:"round-robin",keepAliveMinutes:30,refreshBeforeExpiryMinutes:30,grantDesktopPoints:!0},generation:{contextWindow:2e5,maxOutputTokens:32768,defaultEffort:"",temperature:null,sendMaxTokens:!0},images:{mode:"auto",maxImages:4,maxPerImageBytes:4194304,maxTotalBytes:12582912,pixelBudget:8294400},reasoning:{enabled:!0,effortMap:{}},timeouts:{headerMs:3e4,idleMs:18e4,totalMs:12e5,catalogMs:2e4},retry:{maxAttempts:3,baseMs:800,maxMs:2e4},pacing:{enabled:!1,minIntervalMs:0},proxy:{url:""},panel:{showQuotaPill:!0,quotaRefreshMinutes:10,lowPointsThreshold:100,showModelLocks:!1},catalog:{ttlMs:3e5,includeHidden:!0,disabledModels:[]},debug:{logRequests:!1,logStreamErrors:!0}};function wt(e,n=globalThis.document?.baseURI){if(n==null)return e;try{let t=new URL(String(e).replace(/^\/+/u,""),n);return`${t.pathname}${t.search}`}catch{return e}}async function Pe(e,{method:n="GET",body:t}={}){let r=await fetch(wt(`${tr}${e}`),{method:n,...t===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(t)},credentials:"same-origin"}),i=await r.text(),a=null;try{a=i===""?null:JSON.parse(i)}catch{a={error:"bad-json",message:i.slice(0,200)}}if(!r.ok)throw new Error(a?.message??a?.error??`HTTP ${r.status}`);return a}function Be(e){return e?e instanceof Error?e.message:String(e):""}function ze(e){return typeof e!="number"||!Number.isFinite(e)?"\u2014":Math.abs(e)>=1e4?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function yt(e){if(!e)return"\u5C1A\u672A\u540C\u6B65";let n=Date.now()-e;return n<6e4?"\u521A\u521A":n<36e5?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`}function rr(e){return!e||e<=0?"\u5DF2\u8FC7\u671F":e>86400?`${Math.floor(e/86400)} \u5929\u540E`:e>3600?`${Math.floor(e/3600)} \u5C0F\u65F6\u540E`:`${Math.max(1,Math.floor(e/60))} \u5206\u949F\u540E`}function kt(e){return e.disabled?{tone:"idle",label:"\u5DF2\u505C\u7528"}:e.lastError?{tone:"error",label:"\u5F02\u5E38"}:e.expiresInSec<=0?{tone:"warn",label:"\u9700\u91CD\u65B0\u767B\u5F55"}:e.hasRefreshToken?{tone:"ok",label:"\u53EF\u7528"}:{tone:"warn",label:"\u65E0\u6CD5\u81EA\u52A8\u7EED\u671F"}}function St({auto:e=!0}={}){let[n,t]=(0,M.useState)(null),[r,i]=(0,M.useState)(""),[a,s]=(0,M.useState)(e),m=(0,M.useRef)(!1),c=(0,M.useCallback)(async({force:d=!1}={})=>{if(m.current)return null;m.current=!0,s(!0);try{let l=d?await Pe("/refresh",{method:"POST"}):await Pe(`/state${d?"?quota=1":""}`);return t(l),i(""),l}catch(l){return i(Be(l)),null}finally{m.current=!1,s(!1)}},[]);return(0,M.useEffect)(()=>{if(!e)return;c();let d=setInterval(()=>{c()},5*6e4);return d.unref?.(),()=>clearInterval(d)},[e,c]),{state:n,error:r,loading:a,reload:c}}function ir({state:e,onLoggedIn:n}){let[t,r]=(0,M.useState)(null),[i,a]=(0,M.useState)(""),[s,m]=(0,M.useState)(!1),[c,d]=(0,M.useState)(""),[l,g]=(0,M.useState)(""),f=(0,M.useRef)(null),p=()=>{f.current!==null&&(clearInterval(f.current),f.current=null)};(0,M.useEffect)(()=>p,[]);let o=(0,M.useCallback)(async()=>{m(!0),a(""),g("");try{let y=await Pe("/login/start",{method:"POST"});r(y),a("\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743\u2026"),p(),f.current=setInterval(async()=>{try{let h=await Pe(`/login/poll?sessionId=${encodeURIComponent(y.sessionId)}`);h.status==="success"?(p(),a("\u767B\u5F55\u6210\u529F"),r(null),await n?.()):(h.status==="error"||h.status==="expired"||h.status==="unknown")&&(p(),a(`\u767B\u5F55\u5931\u8D25\uFF1A${h.message||h.status}`),r(null))}catch(h){p(),a(`\u767B\u5F55\u5931\u8D25\uFF1A${Be(h)}`)}},2e3),f.current.unref?.()}catch(y){a(`\u53D1\u8D77\u767B\u5F55\u5931\u8D25\uFF1A${Be(y)}`)}finally{m(!1)}},[n]),v=(0,M.useCallback)(async()=>{g(""),m(!0);try{await Pe("/login/code",{method:"POST",body:{code:c}}),a("\u767B\u5F55\u6210\u529F"),d(""),await n?.()}catch(y){g(Be(y))}finally{m(!1)}},[c,n]),x=(0,M.useCallback)(async()=>{t!==null&&await Pe("/login/cancel",{method:"POST",body:{sessionId:t.sessionId}}).catch(()=>null),p(),r(null),a("\u5DF2\u53D6\u6D88")},[t]);return(0,u.jsxs)(le,{title:"\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7",children:[(0,u.jsx)(Z,{title:"\u6D4F\u89C8\u5668\u6388\u6743\u767B\u5F55",sub:!0,description:"\u70B9\u5F00\u59CB\u767B\u5F55\u540E\u4F1A\u6253\u5F00\u5B98\u65B9\u6388\u6743\u9875\uFF1B\u767B\u5F55\u5B8C\u6210\u540E\u6D4F\u89C8\u5668\u4F1A\u8DF3\u56DE\u672C\u673A\u7AEF\u53E3\uFF0C\u63D2\u4EF6\u81EA\u52A8\u4FDD\u5B58\u8D26\u53F7\u3002",control:(0,u.jsx)(B,{size:"sm",variant:"primary",loading:s,onClick:()=>{o()},children:e?.hasAccounts?"\u6DFB\u52A0\u53E6\u4E00\u4E2A\u8D26\u53F7":"\u5F00\u59CB\u767B\u5F55"})}),t!==null?(0,u.jsx)(Z,{title:"\u6388\u6743\u5730\u5740",sub:!0,layout:"block",description:`\u56DE\u8C03\uFF1A${t.redirect}\uFF08\u672C\u673A\u7AEF\u53E3 ${t.port}\uFF0C${Math.round((t.expiresAt-Date.now())/6e4)} \u5206\u949F\u5185\u6709\u6548\uFF09`,control:(0,u.jsxs)(Se,{gap:"0.4rem",children:[(0,u.jsx)(_e,{mono:!0,size:"sm",wrap:"anywhere",children:t.authorizeUrl}),(0,u.jsxs)(Oe,{gap:"0.4rem",wrap:!0,children:[(0,u.jsx)(B,{size:"sm",variant:"subtle",onClick:()=>globalThis.open?.(t.authorizeUrl,"_blank","noopener"),children:"\u6253\u5F00\u6388\u6743\u9875"}),(0,u.jsx)(B,{size:"sm",variant:"ghost",onClick:()=>{navigator.clipboard?.writeText(t.authorizeUrl).catch(()=>null)},children:"\u590D\u5236\u94FE\u63A5"}),(0,u.jsx)(B,{size:"sm",variant:"ghost",onClick:()=>{x()},children:"\u53D6\u6D88"})]})]})}):null,i!==""?(0,u.jsx)(Le,{kind:i.includes("\u6210\u529F")?"ok":i.includes("\u5931\u8D25")?"error":"info",title:i}):null,(0,u.jsx)(Z,{title:"\u624B\u52A8\u7C98\u8D34\u6388\u6743\u7801",sub:!0,layout:"block",description:"DSH \u8DD1\u5728\u670D\u52A1\u5668\u3001\u6D4F\u89C8\u5668\u5728\u53E6\u4E00\u53F0\u673A\u5668\u65F6\u7528\u8FD9\u6761\uFF1A\u6388\u6743\u540E\u4ECE\u8DF3\u8F6C\u5730\u5740\u91CC\u590D\u5236 code\uFF08\u6216\u6574\u6BB5 URL\uFF09\u8D34\u8FDB\u6765\u3002",control:(0,u.jsxs)(Se,{gap:"0.4rem",children:[(0,u.jsx)(kn,{rows:2,value:c,spellCheck:!1,placeholder:"\u7C98\u8D34 code \u6216\u5B8C\u6574\u56DE\u8C03\u5730\u5740",onChange:y=>d(y.target.value)}),(0,u.jsx)(Oe,{gap:"0.4rem",children:(0,u.jsx)(B,{size:"sm",variant:"subtle",loading:s,disabled:c.trim()==="",onClick:()=>{v()},children:"\u63D0\u4EA4\u6388\u6743\u7801"})}),l!==""?(0,u.jsx)(_e,{size:"sm",tone:"error",children:l}):null]})})]})}function ar({account:e,busy:n,onAction:t}){let r=kt(e),i=e.quota?.balance,a=e.quota?.packages??[];return(0,u.jsx)(En,{as:"section",children:(0,u.jsxs)(Se,{gap:"0.55rem",children:[(0,u.jsxs)(Oe,{between:!0,wrap:!0,align:"center",children:[(0,u.jsxs)(Oe,{gap:"0.5rem",align:"center",wrap:!0,children:[(0,u.jsx)(_e,{weight:"semibold",truncate:!0,children:e.name||e.uid||e.id}),(0,u.jsx)(be,{tone:r.tone,children:r.label}),e.orgCode?(0,u.jsxs)(be,{children:["\u4F01\u4E1A ",e.orgCode]}):null,e.iam?(0,u.jsx)(be,{tone:"warn",children:"IAM"}):null]}),(0,u.jsx)(_e,{size:"xs",mono:!0,truncate:!0,children:e.uid||e.id})]}),(0,u.jsx)(ln,{label:"\u53EF\u7528\u79EF\u5206",valueText:i==null?"\u672A\u67E5\u8BE2":ze(i),percent:null,tone:typeof i=="number"&&i<=100?"warn":"ok",subtitle:`\u5355\u4F4D points \xB7 \u4EE4\u724C${rr(e.expiresInSec)}\u5230\u671F${e.lastError?` \xB7 ${e.lastError}`:""}`}),a.length>0?(0,u.jsx)(rn,{gap:"0.4rem",minColumn:"7rem",children:a.map(s=>(0,u.jsx)(Tn,{label:s.name,value:ze(s.total)},s.name))}):null,(0,u.jsxs)(Oe,{gap:"0.4rem",wrap:!0,children:[(0,u.jsx)(B,{size:"sm",variant:"ghost",loading:n==="quota",onClick:()=>t(e,"quota"),children:"\u67E5\u79EF\u5206"}),(0,u.jsx)(B,{size:"sm",variant:"ghost",loading:n==="refresh",onClick:()=>t(e,"refresh"),children:"\u5237\u65B0\u4EE4\u724C"}),(0,u.jsx)(B,{size:"sm",variant:"ghost",loading:n==="heartbeat",onClick:()=>t(e,"heartbeat"),children:"\u8BBE\u5907\u5FC3\u8DF3"}),(0,u.jsx)(B,{size:"sm",variant:"ghost",loading:n==="models",onClick:()=>t(e,"models"),children:"\u5237\u65B0\u6A21\u578B"}),(0,u.jsx)(B,{size:"sm",variant:"ghost",loading:n==="mobile-grant",onClick:()=>t(e,"mobile-grant"),children:"\u9886\u79FB\u52A8\u7AEF\u5956\u52B1"}),(0,u.jsx)(B,{size:"sm",variant:"ghost",loading:n==="toggle",onClick:()=>t(e,e.disabled?"enable":"disable"),children:e.disabled?"\u542F\u7528":"\u505C\u7528"}),(0,u.jsx)(yn,{size:"sm",variant:"danger",label:"\u5220\u9664",confirmLabel:"\u786E\u8BA4\u5220\u9664",loading:n==="remove",onConfirm:()=>t(e,"remove")})]})]})})}function or({state:e,error:n,loading:t,reload:r,busyAction:i,onAction:a,notice:s,onLoggedIn:m}){let c=e?.accounts??[],d=e?.totals??{points:0,accounts:0,usable:0};return(0,u.jsxs)(Se,{gap:"0.9rem",children:[(0,u.jsx)(ir,{state:e,onLoggedIn:m}),(0,u.jsx)(le,{title:"\u8D26\u53F7\u6C60\u603B\u89C8",children:(0,u.jsx)(Z,{title:"\u53EF\u7528\u79EF\u5206\u5408\u8BA1",sub:!0,description:`${ze(d.points)} \u5206 \xB7 ${d.usable}/${d.accounts} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${yt(e?.lastSyncAt)}${d.expiringSoon?` \xB7 ${d.expiringSoon} \u4E2A\u8D26\u53F7 24 \u5C0F\u65F6\u5185\u5230\u671F`:""}`,control:(0,u.jsx)(B,{size:"sm",variant:"subtle",loading:t,onClick:()=>{r({force:!0})},children:"\u91CD\u65B0\u540C\u6B65"})})}),n!==""?(0,u.jsx)(Le,{kind:"error",title:`\u8BFB\u53D6\u8D26\u53F7\u5931\u8D25\uFF1A${n}`}):null,s?(0,u.jsx)(Le,{kind:s.kind,title:s.text,dismissible:!0}):null,e?.catalogError?(0,u.jsx)(Le,{kind:"warn",title:`\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25\uFF1A${e.catalogError}`}):null,c.length===0&&!t?(0,u.jsx)(tn,{title:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7",description:"\u70B9\u4E0A\u9762\u7684\u300C\u5F00\u59CB\u767B\u5F55\u300D\uFF0C\u7528\u5FAE\u4FE1\u6216\u624B\u673A\u53F7\u5728\u5B98\u65B9\u6388\u6743\u9875\u767B\u5F55\u4E00\u6B21\uFF0C\u63D2\u4EF6\u4F1A\u81EA\u52A8\u4FDD\u5B58\u8D26\u53F7\u5E76\u9886\u684C\u9762\u7AEF\u767B\u5F55\u79EF\u5206\u3002"}):null,c.length>0?(0,u.jsx)(rn,{gap:"0.75rem",minColumn:"22rem",children:c.map(l=>(0,u.jsx)(ar,{account:l,busy:i,onAction:a},l.id))}):null]})}function dr({settings:e,state:n,reload:t,loading:r}){let[i,a]=(0,M.useState)(""),s=n?.models??[],m=e.value.catalog?.disabledModels??[],c=p=>m.includes(p.id),d=s.filter(p=>!c(p)).map(p=>p.id),l=(0,M.useMemo)(()=>new Map(s.map(p=>[p.id,p])),[s]),g=(0,M.useMemo)(()=>s.map(p=>{let o=[];return p.supportsImages&&o.push({label:"\u56FE\u7247",tone:"ok"}),(p.efforts??[]).length>0&&o.push({label:"\u601D\u8003",tone:"brand"}),p.supportsToolCall&&o.push({label:"\u5DE5\u5177",tone:"default"}),p.visible===!1&&o.push({label:"\u5185\u90E8",tone:"warn"}),{id:p.id,name:p.name||p.id,group:"\u5C0F\u6D63\u718A",description:p.description||void 0,tags:o,meta:`${Math.round((p.contextWindow??0)/1e3)}k${(p.efforts??[]).length?` \xB7 ${p.efforts.join("/")}`:""}`}}),[s]),f=(p,o)=>{let v=new Set(m);o?v.delete(p):v.add(p),e.setField("catalog",{...e.value.catalog??Ie.catalog,disabledModels:[...v]})};return(0,u.jsxs)(Se,{gap:"0.6rem",children:[(0,u.jsxs)(le,{title:"\u76EE\u5F55",children:[(0,u.jsx)(Z,{title:"\u6A21\u578B\u6765\u6E90",sub:!0,description:"\u8BFB\u5B98\u65B9 model_catalog\uFF08categories[type=chat]\uFF09\uFF1B\u300C\u505C\u7528\u300D\u53EA\u5F71\u54CD DSH \u9009\u62E9\u5668\uFF0C\u4E0D\u6539\u53D8\u4E0A\u6E38\u3002",note:n?.catalogError?`\u4E0A\u6B21\u5237\u65B0\u5931\u8D25\uFF1A${n.catalogError}`:void 0,noteTone:"warn",control:(0,u.jsx)(B,{size:"sm",variant:"ghost",loading:r,onClick:()=>{t({force:!0})},children:"\u5237\u65B0\u76EE\u5F55"})}),(0,u.jsx)(Z,{title:"\u56FE\u7247\u8F93\u5165",sub:!0,description:"auto \u8DDF\u968F\u76EE\u5F55\u80FD\u529B\uFF1B\u5B98\u65B9\u9996\u671F\u62D2\u7EDD\u56FE\u7247\u65F6\u9009\u300C\u5173\u95ED\u300D\uFF0CDSH \u4F1A\u81EA\u5DF1\u628A\u56FE\u8F6C\u6210\u5360\u4F4D\u6587\u672C\u3002",busy:e.isPending("images"),control:(0,u.jsx)(_n,{ariaLabel:"\u56FE\u7247\u8F93\u5165",value:e.value.images?.mode??"auto",options:[{value:"auto",label:"\u8DDF\u968F"},{value:"on",label:"\u5F3A\u5236\u5F00"},{value:"off",label:"\u5173\u95ED"}],onChange:p=>{e.update({images:{...e.value.images??Ie.images,mode:p}})}})}),(0,u.jsx)(Z,{title:"\u5217\u51FA\u5185\u90E8\u6A21\u578B",sub:!0,description:"\u4E0A\u6E38 visible:false \u7684\u9ED8\u8BA4 / \u5185\u90E8\u6A21\u578B\uFF08\u5982 raccoon-xxxx\uFF09\u4E5F\u663E\u793A\u51FA\u6765\u3002",control:(0,u.jsx)(he,{checked:e.value.catalog?.includeHidden!==!1,onChange:p=>{e.setField("catalog",{...e.value.catalog??Ie.catalog,includeHidden:p})}})})]}),(0,u.jsx)(Rn,{models:g,enabledIds:d,onToggle:f,onBatchToggle:(p,o)=>{let v=new Set(m);for(let x of p)o?v.delete(x):l.has(x)&&v.add(x);e.setField("catalog",{...e.value.catalog??Ie.catalog,disabledModels:[...v]})},search:i,onSearchChange:a,searchable:!0,searchPlaceholder:"\u7B5B\u9009\u6A21\u578B\u2026",collapsibleGroups:!0,showEnabledFilter:!0,loading:r&&s.length===0,refreshing:r,emptyState:(0,u.jsx)(tn,{title:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",description:"\u5148\u767B\u5F55\u8D26\u53F7\uFF0C\u518D\u70B9\u4E0A\u65B9\u5237\u65B0\u76EE\u5F55\u3002"})})]})}function J({title:e,description:n,value:t,onCommit:r,min:i,max:a,step:s,busy:m}){let[c,d]=(0,M.useState)(String(t??""));return(0,M.useEffect)(()=>{d(String(t??""))},[t]),(0,u.jsx)(Z,{title:e,sub:!0,description:n,busy:m,controlWidth:"compact",control:(0,u.jsx)(Ce,{type:"number",value:c,min:i,max:a,step:s,onChange:l=>d(l.target.value),onBlur:()=>{let l=Number(c);if(!Number.isFinite(l)||l<(i??-1/0)||l>(a??1/0)){d(String(t??""));return}r(Math.round(l))},onKeyDown:l=>{l.key==="Enter"&&l.currentTarget.blur()}})})}function pe(e,n){return{...Ie[n]??{},...e.value[n]??{}}}function sr({settings:e}){let n=We({value:e.value.baseUrl??Ie.baseUrl,trim:!0,onCommit:o=>{e.setField("baseUrl",o)}}),t=We({value:e.value.proxy?.url??"",trim:!0,onCommit:o=>{e.update({proxy:{url:o}})}}),r=pe(e,"generation"),i=pe(e,"images"),a=pe(e,"reasoning"),s=pe(e,"retry"),m=pe(e,"pacing"),c=pe(e,"timeouts"),d=pe(e,"catalog"),l=pe(e,"panel"),g=pe(e,"debug"),f=pe(e,"accounts"),p=pe(e,"login");return(0,u.jsxs)(Se,{gap:"0.9rem",children:[(0,u.jsxs)(le,{title:"\u8D26\u53F7\u4E0E\u767B\u5F55",children:[(0,u.jsx)(Z,{title:"\u81EA\u52A8\u9009\u53F7\u7B56\u7565",sub:!0,description:"\u591A\u4E2A\u8D26\u53F7\u65F6\u6309\u54EA\u79CD\u987A\u5E8F\u6311\u53F7\u53D1\u8BF7\u6C42\u3002",control:(0,u.jsxs)(en,{value:f.autoSelect??"round-robin",onChange:o=>{e.setField("accounts",{...f,autoSelect:o.target.value})},children:[(0,u.jsx)("option",{value:"round-robin",children:"\u8F6E\u8BE2"}),(0,u.jsx)("option",{value:"first",children:"\u56FA\u5B9A\u7B2C\u4E00\u4E2A"}),(0,u.jsx)("option",{value:"least-used",children:"\u6700\u4E45\u672A\u7528"})]})}),(0,u.jsx)(J,{title:"\u4EE4\u724C\u5230\u671F\u524D\u5237\u65B0\uFF08\u5206\u949F\uFF09",description:"0 = \u53EA\u5728\u6536\u5230 401 \u65F6\u5237\u65B0",value:f.refreshBeforeExpiryMinutes,min:0,max:10080,onCommit:o=>{e.setField("accounts",{...f,refreshBeforeExpiryMinutes:o})}}),(0,u.jsx)(J,{title:"\u4FDD\u6D3B\u95F4\u9694\uFF08\u5206\u949F\uFF09",description:"\u5237\u4EE4\u724C + \u8BBE\u5907\u5FC3\u8DF3\uFF1B0 = \u5173\u95ED",value:f.keepAliveMinutes,min:0,max:1440,onCommit:o=>{e.setField("accounts",{...f,keepAliveMinutes:o})}}),(0,u.jsx)(Z,{title:"\u767B\u5F55\u540E\u81EA\u52A8\u9886\u684C\u9762\u7AEF\u79EF\u5206",sub:!0,description:"\u5B98\u65B9\u5E42\u7B49\u63A5\u53E3\uFF0C\u9996\u6B21\u767B\u5F55\u901A\u5E38 +3000\u3002",control:(0,u.jsx)(he,{checked:f.grantDesktopPoints!==!1,onChange:o=>{e.setField("accounts",{...f,grantDesktopPoints:o})}})}),(0,u.jsx)(J,{title:"\u767B\u5F55\u56DE\u8C03\u7AEF\u53E3",description:"\u672C\u673A\u56DE\u73AF\u7AEF\u53E3\uFF1B\u88AB\u5360\u7528\u65F6\u81EA\u52A8\u6362\u968F\u673A\u7AEF\u53E3",value:p.callbackPort,min:0,max:65535,onCommit:o=>{e.setField("login",{...p,callbackPort:o})}})]}),(0,u.jsxs)(le,{title:"\u8FDE\u63A5",children:[(0,u.jsx)(Z,{title:"\u5B98\u65B9\u7AD9\u70B9",sub:!0,description:"\u9ED8\u8BA4 https://xiaohuanxiong.com\uFF0C\u4E00\u822C\u4E0D\u7528\u6539",controlWidth:"wide",busy:e.isPending("baseUrl"),control:(0,u.jsx)(Ce,{...n.inputProps,spellCheck:!1})}),(0,u.jsx)(Z,{title:"\u51FA\u7AD9\u4EE3\u7406",sub:!0,description:"http:// \u6216 socks5://\uFF0C\u7559\u7A7A\u76F4\u8FDE",controlWidth:"wide",control:(0,u.jsx)(Ce,{...t.inputProps,placeholder:"socks5://127.0.0.1:7890",spellCheck:!1})})]}),(0,u.jsxs)(le,{title:"\u751F\u6210\u53C2\u6570",children:[(0,u.jsx)(J,{title:"\u9ED8\u8BA4\u4E0A\u4E0B\u6587\uFF08token\uFF09",description:"\u4E0A\u6E38\u672A\u4E0B\u53D1 context_window \u65F6\u4F7F\u7528",value:r.contextWindow,min:1e3,max:4e6,step:1e3,onCommit:o=>{e.setField("generation",{...r,contextWindow:o})}}),(0,u.jsx)(J,{title:"\u8F93\u51FA\u4E0A\u9650\uFF08token\uFF09",description:"0 \u8868\u793A\u4E0D\u5E26 max_tokens",value:r.maxOutputTokens,min:0,max:1e6,step:512,onCommit:o=>{e.setField("generation",{...r,maxOutputTokens:o})}}),(0,u.jsx)(Z,{title:"\u9ED8\u8BA4\u601D\u8003\u6863\u4F4D",sub:!0,description:"\u8C03\u7528\u65B9\u6CA1\u6307\u5B9A\u65F6\u7528\uFF1B\u7559\u7A7A\u6CBF\u7528\u4E0A\u6E38\u9ED8\u8BA4",control:(0,u.jsxs)(en,{value:r.defaultEffort??"",onChange:o=>{e.setField("generation",{...r,defaultEffort:o.target.value})},children:[(0,u.jsx)("option",{value:"",children:"\u6CBF\u7528\u4E0A\u6E38"}),(0,u.jsx)("option",{value:"minimal",children:"\u6781\u8F7B"}),(0,u.jsx)("option",{value:"low",children:"\u8F7B"}),(0,u.jsx)("option",{value:"medium",children:"\u4E2D"}),(0,u.jsx)("option",{value:"high",children:"\u9AD8"}),(0,u.jsx)("option",{value:"xhigh",children:"\u8D85\u9AD8"})]})}),(0,u.jsx)(Z,{title:"\u5141\u8BB8\u4E0B\u53D1\u601D\u8003\u6863\u4F4D",sub:!0,description:"\u6309\u6A21\u578B params.raccoon_thinking \u51B3\u5B9A\uFF0C\u6863\u4F4D\u4EE5 raccoon_thinking_level \u4E0B\u53D1",control:(0,u.jsx)(he,{checked:a.enabled!==!1,onChange:o=>{e.setField("reasoning",{...a,enabled:o})}})})]}),(0,u.jsxs)(le,{title:"\u56FE\u7247\u9884\u7B97",children:[(0,u.jsx)(J,{title:"\u6700\u591A\u56FE\u7247\u5F20\u6570",value:i.maxImages,min:0,max:32,onCommit:o=>{e.setField("images",{...i,maxImages:o})}}),(0,u.jsx)(J,{title:"\u5355\u5F20\u5B57\u8282\u4E0A\u9650",value:i.maxPerImageBytes,min:1024,max:67108864,step:1024,onCommit:o=>{e.setField("images",{...i,maxPerImageBytes:o})}}),(0,u.jsx)(J,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u5B57\u8282",value:i.maxTotalBytes,min:1024,max:268435456,step:1024,onCommit:o=>{e.setField("images",{...i,maxTotalBytes:o})}})]}),(0,u.jsxs)(le,{title:"\u91CD\u8BD5\u4E0E\u8282\u6D41",children:[(0,u.jsx)(J,{title:"\u989D\u5916\u91CD\u8BD5\u6B21\u6570",value:s.maxAttempts,min:0,max:8,onCommit:o=>{e.setField("retry",{...s,maxAttempts:o})}}),(0,u.jsx)(J,{title:"\u9000\u907F\u57FA\u6570\uFF08\u6BEB\u79D2\uFF09",value:s.baseMs,min:0,max:6e4,step:100,onCommit:o=>{e.setField("retry",{...s,baseMs:o})}}),(0,u.jsx)(J,{title:"\u8BF7\u6C42\u6700\u5C0F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09",description:"0 = \u5173\u95ED",value:m.minIntervalMs,min:0,max:6e5,step:500,onCommit:o=>{e.setField("pacing",{...m,minIntervalMs:o,enabled:o>0})}})]}),(0,u.jsxs)(le,{title:"\u8D85\u65F6\u4E0E\u76EE\u5F55",children:[(0,u.jsx)(J,{title:"\u7B49\u5F85\u54CD\u5E94\u5934\uFF08\u6BEB\u79D2\uFF09",value:c.headerMs,min:1e3,max:6e5,step:500,onCommit:o=>{e.setField("timeouts",{...c,headerMs:o})}}),(0,u.jsx)(J,{title:"\u6D41\u7A7A\u95F2\uFF08\u6BEB\u79D2\uFF09",value:c.idleMs,min:1e3,max:18e5,step:1e3,onCommit:o=>{e.setField("timeouts",{...c,idleMs:o})}}),(0,u.jsx)(J,{title:"\u5355\u6B21\u8BF7\u6C42\u603B\u65F6\u957F\uFF08\u6BEB\u79D2\uFF09",value:c.totalMs,min:1e3,max:72e5,step:1e3,onCommit:o=>{e.setField("timeouts",{...c,totalMs:o})}}),(0,u.jsx)(J,{title:"\u76EE\u5F55\u7F13\u5B58\uFF08\u6BEB\u79D2\uFF09",value:d.ttlMs,min:0,max:864e5,step:1e4,onCommit:o=>{e.setField("catalog",{...d,ttlMs:o})}})]}),(0,u.jsxs)(le,{title:"\u9762\u677F\u4E0E\u8C03\u8BD5",children:[(0,u.jsx)(Z,{title:"\u8F93\u5165\u6846\u79EF\u5206\u80F6\u56CA",sub:!0,description:"\u53EA\u5728\u9009\u4E2D \u5C0F\u6D63\u718A \u6A21\u578B\u7684\u4F1A\u8BDD\u91CC\u663E\u793A",control:(0,u.jsx)(he,{checked:l.showQuotaPill!==!1,onChange:o=>{e.setField("panel",{...l,showQuotaPill:o})}})}),(0,u.jsx)(J,{title:"\u79EF\u5206\u5237\u65B0\u95F4\u9694\uFF08\u5206\u949F\uFF09",value:l.quotaRefreshMinutes,min:0,max:1440,onCommit:o=>{e.setField("panel",{...l,quotaRefreshMinutes:o})}}),(0,u.jsx)(J,{title:"\u4F4E\u79EF\u5206\u63D0\u9192\u9608\u503C",value:l.lowPointsThreshold,min:0,max:1e6,step:10,onCommit:o=>{e.setField("panel",{...l,lowPointsThreshold:o})}}),(0,u.jsx)(Z,{title:"\u6253\u5370\u6BCF\u6B21\u8BF7\u6C42\u65E5\u5FD7",sub:!0,control:(0,u.jsx)(he,{checked:g.logRequests===!0,onChange:o=>{e.setField("debug",{...g,logRequests:o})}})})]})]})}function lr(e){let n="form"in e?e.form:void 0,t=n?!n.state.writable:!1,r=(0,M.useMemo)(()=>({...Ie,...n?.state.value??{}}),[n?.state.value]),i=xn({source:r,revision:n?.state.revision,onCommit:y=>n?Dn(n,y):Promise.resolve(!0)}),{state:a,error:s,loading:m,reload:c}=St(),[d,l]=(0,M.useState)(""),[g,f]=(0,M.useState)(null),[p,o]=(0,M.useState)("accounts"),v=(0,M.useCallback)(async(y,h)=>{l(h==="enable"||h==="disable"?"toggle":h),f(null);try{await Pe(`/account/${encodeURIComponent(y.id)}`,{method:"POST",body:{action:h}});let N={quota:"\u67E5\u79EF\u5206",refresh:"\u5237\u65B0\u4EE4\u724C",heartbeat:"\u8BBE\u5907\u5FC3\u8DF3",models:"\u5237\u65B0\u6A21\u578B","mobile-grant":"\u9886\u79FB\u52A8\u7AEF\u5956\u52B1",enable:"\u542F\u7528",disable:"\u505C\u7528",remove:"\u5220\u9664"}[h]??h;f({kind:"ok",text:`${y.name||y.uid} ${N}\u5B8C\u6210`}),await c({force:!0})}catch(N){f({kind:"error",text:`\u64CD\u4F5C\u5931\u8D25\uFF1A${Be(N)}`})}finally{l("")}},[c]),x=(0,M.useCallback)(async()=>{f({kind:"ok",text:"\u8D26\u53F7\u5DF2\u4FDD\u5B58"}),await c({force:!0})},[c]);return(0,u.jsx)(On,{title:"\u5546\u6C64\u5C0F\u6D63\u718A",description:"\u76F4\u8FDE\u5C0F\u6D63\u718A\u5B98\u65B9\u63A5\u53E3\uFF0C\u767B\u5F55\u4E0E\u8D26\u53F7\u90FD\u5728\u63D2\u4EF6\u91CC",readOnly:t,children:(0,u.jsx)(Mn,{value:p,onChange:o,ariaLabel:"\u5546\u6C64\u5C0F\u6D63\u718A\u8BBE\u7F6E",tabs:[{id:"accounts",label:a?.accounts?.length?`\u8D26\u53F7\u4E0E\u989D\u5EA6 (${a.accounts.length})`:"\u8D26\u53F7\u4E0E\u989D\u5EA6",content:(0,u.jsx)(or,{state:a,error:s,loading:m,reload:c,busyAction:d,onAction:v,notice:g,onLoggedIn:x})},{id:"models",label:a?.models?.length?`\u6A21\u578B (${a.models.length})`:"\u6A21\u578B",content:(0,u.jsx)(dr,{settings:i,state:a,reload:c,loading:m})},{id:"advanced",label:"\u9AD8\u7EA7\u8BBE\u7F6E",content:(0,u.jsx)(sr,{settings:i})}]})})}function ur({state:e,loading:n,model:t,onRefresh:r}){let i=e?.accounts??[],a=e?.totals??{points:0,accounts:0,usable:0},s=i.length>0?a.points/i.length:0,m=typeof e?.lowPointsThreshold=="number"?e.lowPointsThreshold:100,c=(e?.models??[]).find(d=>d.id===t);return(0,u.jsxs)(Pn,{label:e?`${ze(a.points)} \u5206`:"\u5C0F\u6D63\u718A",title:c?`\u5546\u6C64\u5C0F\u6D63\u718A \xB7 ${c.name}`:"\u5546\u6C64\u5C0F\u6D63\u718A\u79EF\u5206",percent:null,miniBars:[],tone:i.length===0?"idle":s<m?"warn":"ok",stale:n,unavailable:e===null&&!n,onRefresh:r,refreshing:n,children:[(0,u.jsx)(ln,{label:"\u5408\u8BA1\u53EF\u7528\u79EF\u5206",valueText:ze(a.points),percent:null,subtitle:`${a.usable??0}/${a.accounts??0} \u4E2A\u8D26\u53F7\u53EF\u8DEF\u7531 \xB7 ${yt(e?.lastSyncAt)}`}),(0,u.jsx)(st,{}),i.length===0?(0,u.jsx)(_e,{size:"sm",children:"\u8FD8\u6CA1\u6709\u767B\u5F55\u5C0F\u6D63\u718A\u8D26\u53F7\uFF0C\u53BB \u8BBE\u7F6E \u2192 \u5546\u6C64\u5C0F\u6D63\u718A \u767B\u5F55\u3002"}):null,i.slice(0,8).map(d=>(0,u.jsxs)(dt,{description:kt(d).label,children:[d.name||d.uid,"\uFF1A",ze(d.quota?.balance)]},d.id))]})}var pr=()=>null;function cr(e){let t=(typeof e.useProjection=="function"?e.useProjection:pr)("modelSelection"),r=t?.next??t?.lastUsed??null,i=r?.provider==="raccoon",{state:a,loading:s,reload:m}=St({auto:i});return!i||a&&a.quotaPill===!1?null:(0,u.jsx)(ur,{model:r.model,state:a,loading:s,onRefresh:()=>{m({force:!0})}})}var fr=Re,mr=["slots","locale"];function gr(e){let n=[];try{n.push(An(e,{id:"raccoon",order:46,label:()=>"\u5546\u6C64\u5C0F\u6D63\u718A",bundleKey:Re,rowKey:`${Re}#main`,summary:()=>"\u63D2\u4EF6\u5185\u767B\u5F55 \xB7 \u76F4\u8FDE\u5B98\u65B9"},lr))}catch(t){console.error(`[${Re}] \u8BBE\u7F6E\u5206\u533A\u6CE8\u518C\u5931\u8D25:`,t)}try{n.push(Ln(e,{id:`${Re}-quota`,order:26},cr))}catch(t){console.error(`[${Re}] \u79EF\u5206\u80F6\u56CA\u6CE8\u518C\u5931\u8D25:`,t)}return()=>{for(let t of n)try{t?.()}catch(r){console.error(`[${Re}] dispose \u5931\u8D25:`,r)}}}
    
    return module.exports;
  }
});
