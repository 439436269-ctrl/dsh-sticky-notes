window.__ModuleLoader__.load({
  id: "@vfvrpq/dsh-sticky-notes",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const React = require("react");
    const h = React.createElement;
    const useState = React.useState;
    const useEffect = React.useEffect;
    const useMemo = React.useMemo;
    const useRef = React.useRef;
    const useCallback = React.useCallback;

    /** Locale namespace of this plugin (matches the slot registrations). */
    const NS = "stickyNotes";
    /** Sidebar entry id; the main board registers the same key. */
    const PANEL_ID = "sticky-notes";
    /** Route the host half mounts at; overridden by the injected boot config. */
    const DEFAULT_ROUTE_PATH = "/api/dsh-notes";
    /** Boot global the host half writes into the served page. */
    const CONFIG_GLOBAL = "__DSH_STICKY_NOTES_CONFIG__";
    /** Quiet period after the last keystroke before a note is written. */
    const SAVE_DELAY_MS = 550;
    /** How long the two-click confirmations stay armed. */
    const CONFIRM_TIMEOUT_MS = 4000;
    /** How long the undo toast stays up. */
    const TOAST_TIMEOUT_MS = 6000;
    /** Preview length on a card. */
    const PREVIEW_LENGTH = 180;
    /** Board densities: "auto" fills the width, a number pins the columns. */
    const DENSITIES = ["auto", "2", "3", "4", "5"];
    /** Sort keys; mirrors the host's SORT_MODES. */
    const SORTS = ["updated", "created", "title"];
    /** Colour ids; mirrors the host palette. */
    const COLORS = ["plain", "amber", "rose", "mint", "sky", "violet", "slate"];
    /** Where the board remembers density and sort for this browser. */
    const PREFS_KEY = "dsh-sticky-notes:prefs";

    /** Toolbar actions for the Markdown editor; labels and placeholders are localized below. */
    const MARKDOWN_ACTIONS = [
      { id: "bold", labelKey: "mdBold", glyph: "B", style: "bold", wrap: ["**", "**"], placeholderKey: "mdPlaceholderBold" },
      { id: "italic", labelKey: "mdItalic", glyph: "I", style: "italic", wrap: ["*", "*"], placeholderKey: "mdPlaceholderItalic" },
      { id: "strike", labelKey: "mdStrike", glyph: "S", style: "strike", wrap: ["~~", "~~"], placeholderKey: "mdPlaceholderStrike" },
      { id: "code", labelKey: "mdCode", glyph: "</>", style: "code", wrap: ["`", "`"], placeholderKey: "mdPlaceholderCode" },
      { id: "link", labelKey: "mdLink", glyph: "↗", style: "link", wrap: ["[", "](https://)"], placeholderKey: "mdPlaceholderLink" },
      { id: "heading", labelKey: "mdHeading", glyph: "H2", linePrefix: "## " },
      { id: "bullet", labelKey: "mdBullet", glyph: "•", linePrefix: "- " },
      { id: "quote", labelKey: "mdQuote", glyph: "❝", linePrefix: "> " }
    ];

    const zh = {
      panelTitle: "便签",
      newNote: "新建便签",
      search: "搜索便签…",
      count: "{n} 条",
      filterColor: "颜色",
      allColors: "全部",
      viewAll: "全部",
      viewPinned: "置顶",
      viewTrash: "回收站",
      sort: "排序",
      sortUpdated: "最近更新",
      sortCreated: "创建时间",
      sortTitle: "标题",
      density: "每行",
      densityAuto: "自适应",
      densityN: "{n} 个",
      exportAll: "导出 Markdown",
      empty: "还没有便签。",
      emptyHint: "点「新建便签」，或让助手用 note_create 记一条。",
      emptyPinned: "还没有置顶的便签。",
      emptyTrash: "回收站是空的。",
      emptyFiltered: "没有符合条件的便签。",
      editorTitle: "标题",
      editorBody: "写点什么…",
      markdownPreview: "Markdown 预览",
      markdownEmpty: "在左侧输入 Markdown，这里会实时显示格式。",
      mdToolbar: "Markdown 格式",
      mdBold: "粗体",
      mdItalic: "斜体",
      mdStrike: "删除线",
      mdCode: "行内代码",
      mdLink: "链接",
      mdHeading: "标题",
      mdBullet: "无序列表",
      mdQuote: "引用",
      mdPlaceholderBold: "粗体",
      mdPlaceholderItalic: "斜体",
      mdPlaceholderStrike: "删除线",
      mdPlaceholderCode: "代码",
      mdPlaceholderLink: "链接文字",
      editNote: "编辑便签",
      colorLabel: "颜色",
      pin: "置顶",
      pinned: "已置顶",
      unpin: "取消置顶",
      copy: "复制",
      copied: "已复制",
      duplicate: "复制一份",
      archive: "移到回收站",
      restore: "恢复",
      purge: "永久删除",
      confirmPurge: "确认永久删除",
      clearTrash: "清空回收站",
      confirmClearTrash: "确认清空",
      trashEmpty: "回收站已清空",
      close: "关闭",
      saved: "已保存",
      saving: "保存中…",
      saveFailed: "保存失败",
      loadFailed: "便签加载失败",
      retry: "重试",
      undo: "撤销",
      archivedToast: "已移到回收站",
      purgedToast: "已永久删除",
      chars: "{n} 字",
      created: "创建于 {time}",
      updated: "更新于 {time}",
      justNow: "刚刚",
      minutesAgo: "{n} 分钟前",
      hoursAgo: "{n} 小时前",
      daysAgo: "{n} 天前",
      colorPlain: "默认",
      colorAmber: "琥珀",
      colorRose: "玫瑰",
      colorMint: "薄荷",
      colorSky: "天蓝",
      colorViolet: "紫罗兰",
      colorSlate: "石板"
    };

    const en = {
      panelTitle: "Notes",
      newNote: "New note",
      search: "Search notes…",
      count: "{n}",
      filterColor: "Colour",
      allColors: "All",
      viewAll: "All",
      viewPinned: "Pinned",
      viewTrash: "Trash",
      sort: "Sort",
      sortUpdated: "Recently updated",
      sortCreated: "Created",
      sortTitle: "Title",
      density: "Per row",
      densityAuto: "Auto",
      densityN: "{n}",
      exportAll: "Export Markdown",
      empty: "No notes yet.",
      emptyHint: "Click “New note”, or ask the assistant to run note_create.",
      emptyPinned: "Nothing is pinned yet.",
      emptyTrash: "The trash is empty.",
      emptyFiltered: "No note matches these filters.",
      editorTitle: "Title",
      editorBody: "Write something…",
      markdownPreview: "Markdown preview",
      markdownEmpty: "Type Markdown on the left to see the formatted note here.",
      mdToolbar: "Markdown formatting",
      mdBold: "Bold",
      mdItalic: "Italic",
      mdStrike: "Strikethrough",
      mdCode: "Inline code",
      mdLink: "Link",
      mdHeading: "Heading",
      mdBullet: "Bulleted list",
      mdQuote: "Quote",
      mdPlaceholderBold: "bold",
      mdPlaceholderItalic: "italic",
      mdPlaceholderStrike: "strikethrough",
      mdPlaceholderCode: "code",
      mdPlaceholderLink: "link text",
      editNote: "Edit note",
      colorLabel: "Colour",
      pin: "Pin",
      pinned: "Pinned",
      unpin: "Unpin",
      copy: "Copy",
      copied: "Copied",
      duplicate: "Duplicate",
      archive: "Move to trash",
      restore: "Restore",
      purge: "Delete permanently",
      confirmPurge: "Confirm delete",
      clearTrash: "Empty trash",
      confirmClearTrash: "Confirm empty",
      trashEmpty: "Trash emptied",
      close: "Close",
      saved: "Saved",
      saving: "Saving…",
      saveFailed: "Save failed",
      loadFailed: "Could not load notes",
      retry: "Retry",
      undo: "Undo",
      archivedToast: "Moved to trash",
      purgedToast: "Deleted permanently",
      chars: "{n} chars",
      created: "Created {time}",
      updated: "Updated {time}",
      justNow: "just now",
      minutesAgo: "{n} min ago",
      hoursAgo: "{n} h ago",
      daysAgo: "{n} d ago",
      colorPlain: "Plain",
      colorAmber: "Amber",
      colorRose: "Rose",
      colorMint: "Mint",
      colorSky: "Sky",
      colorViolet: "Violet",
      colorSlate: "Slate"
    };

    /** Colour swatch labels, keyed by id. */
    const COLOR_LABELS = {
      plain: "colorPlain",
      amber: "colorAmber",
      rose: "colorRose",
      mint: "colorMint",
      sky: "colorSky",
      violet: "colorViolet",
      slate: "colorSlate"
    };

    /** Scoped styles; every selector starts at the panel root attribute. */
    const STYLE = [
      '[data-dsh-sticky-notes]{display:flex;flex-direction:column;flex:1 1 auto;height:100%;min-height:0;box-sizing:border-box;color:var(--dsw-alias-label-primary,#1f2329);background:var(--dsw-alias-bg-layer-1,rgba(255,255,255,.94));font-size:13px}',
      '[data-dsh-sticky-notes] .dsn-header{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;flex:none;padding:12px 16px 8px}',
      '[data-dsh-sticky-notes] .dsn-title{font-size:15px;font-weight:600}',
      '[data-dsh-sticky-notes] .dsn-count{font-size:12px;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.55));font-variant-numeric:tabular-nums}',
      '[data-dsh-sticky-notes] .dsn-spacer{flex:1 1 auto}',
      '[data-dsh-sticky-notes] .dsn-primary{appearance:none;border:0;border-radius:8px;padding:6px 12px;font:inherit;font-size:12px;font-weight:500;cursor:pointer;color:#fff;background:var(--dsw-alias-brand-primary,#2c6ef2)}',
      '[data-dsh-sticky-notes] .dsn-primary:hover{filter:brightness(1.06)}',
      '[data-dsh-sticky-notes] .dsn-ghost{appearance:none;border:0;border-radius:8px;padding:5px 10px;font:inherit;font-size:12px;cursor:pointer;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.62));background:transparent}',
      '[data-dsh-sticky-notes] .dsn-ghost:hover{background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.06));color:var(--dsw-alias-label-primary,#1f2329)}',
      '[data-dsh-sticky-notes] .dsn-ghost[data-armed="true"]{color:var(--dsw-alias-state-error-primary,#d32029);background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.06))}',
      '[data-dsh-sticky-notes] .dsn-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;flex:none;padding:0 16px 10px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))}',
      '[data-dsh-sticky-notes] .dsn-search{flex:1 1 200px;min-width:140px;max-width:320px;padding:6px 10px;border-radius:8px;border:1px solid transparent;outline:none;font:inherit;font-size:12px;color:inherit;background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.05))}',
      '[data-dsh-sticky-notes] .dsn-search:focus{border-color:var(--dsw-alias-border-l2,rgba(0,0,0,.18))}',
      '[data-dsh-sticky-notes] .dsn-tabs{display:flex;gap:2px;padding:2px;border-radius:9px;background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.05))}',
      '[data-dsh-sticky-notes] .dsn-tab{appearance:none;border:0;border-radius:7px;padding:4px 9px;font:inherit;font-size:12px;cursor:pointer;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.6));background:transparent}',
      '[data-dsh-sticky-notes] .dsn-tab[data-active="true"]{background:var(--dsw-alias-bg-layer-1,rgba(255,255,255,.9));color:var(--dsw-alias-label-primary,#1f2329);box-shadow:0 1px 2px rgba(0,0,0,.12)}',
      '[data-dsh-sticky-notes] .dsn-tab .dsn-tabcount{opacity:.6;margin-left:4px;font-variant-numeric:tabular-nums}',
      '[data-dsh-sticky-notes] .dsn-colors{display:flex;align-items:center;gap:4px}',
      '[data-dsh-sticky-notes] .dsn-swatch{appearance:none;width:16px;height:16px;padding:0;border-radius:50%;cursor:pointer;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.2));background-color:var(--dsn-accent,transparent)}',
      '[data-dsh-sticky-notes] .dsn-swatch[data-color="plain"]{background:linear-gradient(135deg,rgba(0,0,0,.06),rgba(0,0,0,.16))}',
      '[data-dsh-sticky-notes] .dsn-swatch[data-active="true"]{box-shadow:0 0 0 2px var(--dsw-alias-bg-layer-1,#fff),0 0 0 4px var(--dsw-alias-brand-primary,#2c6ef2)}',
      '[data-dsh-sticky-notes] .dsn-select{appearance:none;border:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.1));border-radius:8px;padding:4px 8px;font:inherit;font-size:12px;color:inherit;background:transparent;cursor:pointer}',
      '[data-dsh-sticky-notes] .dsn-field{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.6))}',
      '[data-dsh-sticky-notes] .dsn-body{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 20px}',
      '[data-dsh-sticky-notes] .dsn-board{display:grid;gap:12px;align-content:start}',
      '[data-dsh-sticky-notes] .dsn-board[data-density="auto"]{grid-template-columns:repeat(auto-fill,minmax(216px,1fr))}',
      '[data-dsh-sticky-notes] .dsn-board[data-density="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}',
      '[data-dsh-sticky-notes] .dsn-board[data-density="3"]{grid-template-columns:repeat(3,minmax(0,1fr))}',
      '[data-dsh-sticky-notes] .dsn-board[data-density="4"]{grid-template-columns:repeat(4,minmax(0,1fr))}',
      '[data-dsh-sticky-notes] .dsn-board[data-density="5"]{grid-template-columns:repeat(5,minmax(0,1fr))}',
      '[data-dsh-sticky-notes] .dsn-card{position:relative;display:flex;flex-direction:column;gap:6px;min-height:148px;box-sizing:border-box;padding:12px 12px 8px;border-radius:12px;cursor:pointer;text-align:left;color:inherit;font:inherit;border:1px solid color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-border-l1)) 34%,transparent);background:color-mix(in srgb,var(--dsn-accent,transparent) 13%,var(--dsw-alias-bg-layer-1,#fff))}',
      '[data-dsh-sticky-notes] .dsn-card:hover{border-color:color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-border-l2)) 62%,transparent)}',
      '[data-dsh-sticky-notes] .dsn-card[data-pinned="true"]{box-shadow:inset 3px 0 0 color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-brand-primary)) 70%,transparent)}',
      '[data-dsh-sticky-notes] .dsn-card-head{display:flex;align-items:flex-start;gap:6px}',
      '[data-dsh-sticky-notes] .dsn-card-title{margin:0;font-size:13px;font-weight:600;line-height:1.4;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}',
      '[data-dsh-sticky-notes] .dsn-card-text{flex:1 1 auto;margin:0;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.66));white-space:pre-wrap;overflow:hidden;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;word-break:break-word}',
      '[data-dsh-sticky-notes] .dsn-card-foot{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.55))}',
      '[data-dsh-sticky-notes] .dsn-pin{display:inline-flex;align-items:center;flex:none;margin-top:1px;color:color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-brand-primary)) 72%,var(--dsw-alias-label-secondary))}',
      '[data-dsh-sticky-notes] .dsn-card[data-archived="true"] .dsn-card-actions{opacity:1}',
      '[data-dsh-sticky-notes] .dsn-card-actions{display:flex;align-items:center;gap:2px;opacity:0;transition:opacity .12s ease}',
      '[data-dsh-sticky-notes] .dsn-card:hover .dsn-card-actions,[data-dsh-sticky-notes] .dsn-card:focus-within .dsn-card-actions{opacity:1}',
      '[data-dsh-sticky-notes] .dsn-icon{appearance:none;border:0;border-radius:6px;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;padding:0;cursor:pointer;color:inherit;background:transparent}',
      '[data-dsh-sticky-notes] .dsn-icon:hover{background:color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-label-primary)) 14%,transparent)}',
      '[data-dsh-sticky-notes] .dsn-icon[data-on="true"]{color:color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-brand-primary)) 85%,var(--dsw-alias-label-primary))}',
      '[data-dsh-sticky-notes] .dsn-empty{margin:0;padding:26px 6px;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.55))}',
      '[data-dsh-sticky-notes] .dsn-error{display:flex;flex-direction:column;gap:10px;align-items:flex-start;padding:24px 20px;font-size:12.5px;color:var(--dsw-alias-state-error-primary,#d32029)}',
      '[data-dsh-sticky-notes] .dsn-retry{appearance:none;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.16));border-radius:8px;padding:5px 12px;font:inherit;font-size:12px;cursor:pointer;color:var(--dsw-alias-label-primary,#1f2329);background:transparent}',
      '[data-dsh-sticky-notes] .dsn-colors[aria-label]{margin:0}',
      '[data-dsh-sticky-notes] .dsn-modal{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.32);box-sizing:border-box}',
      '[data-dsh-sticky-notes] .dsn-dialog{display:flex;flex-direction:column;gap:10px;width:min(680px,94vw);max-height:min(78vh,760px);box-sizing:border-box;padding:16px 18px 14px;border-radius:14px;border:1px solid color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-border-l1)) 30%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsn-accent,transparent) 7%,var(--dsw-alias-bg-overlay,var(--dsw-alias-bg-layer-1)));box-shadow:0 18px 48px rgba(0,0,0,.3);color:var(--dsw-alias-label-primary,#1f2329)}',
      '[data-dsh-sticky-notes] .dsn-dialog-title{border:0;outline:none;background:transparent;font:inherit;font-size:19px;font-weight:600;color:inherit;padding:0}',
      '[data-dsh-sticky-notes] .dsn-dialog-title::placeholder{color:var(--dsw-alias-state-idle-primary,rgba(0,0,0,.35))}',
      '[data-dsh-sticky-notes] .dsn-dialog-body{flex:1 1 auto;min-height:170px;width:100%;box-sizing:border-box;border:0;outline:none;resize:none;background:transparent;font:inherit;font-size:13px;line-height:1.7;color:inherit;padding:0}',
      '[data-dsh-sticky-notes] .dsn-dialog-body::placeholder{color:var(--dsw-alias-state-idle-primary,rgba(0,0,0,.35))}',
      '[data-dsh-sticky-notes] .dsn-dialog-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
      '[data-dsh-sticky-notes] .dsn-dialog-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));font-size:11.5px;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.56))}',
      '[data-dsh-sticky-notes] .dsn-save[data-state="saved"]{color:var(--dsw-alias-state-success-primary,#128a3a)}',
      '[data-dsh-sticky-notes] .dsn-save[data-state="failed"]{color:var(--dsw-alias-state-error-primary,#d32029)}',
      '[data-dsh-sticky-notes] .dsn-toast{position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:90;display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:10px;font-size:12.5px;color:var(--dsw-alias-bg-layer-1,#fff);background:var(--dsw-alias-label-primary,#1f2329);box-shadow:0 8px 24px rgba(0,0,0,.3)}',
      '[data-dsh-sticky-notes] .dsn-toast button{appearance:none;border:0;border-radius:6px;padding:3px 8px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;color:inherit;background:rgba(127,127,127,.28)}',
      '[data-dsh-sticky-notes] .dsn-md strong{font-weight:650}',
      '[data-dsh-sticky-notes] .dsn-md em{font-style:italic}',
      '[data-dsh-sticky-notes] .dsn-md del{text-decoration:line-through;text-decoration-thickness:1.5px;opacity:.62}',
      '[data-dsh-sticky-notes] .dsn-md code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.92em;padding:1px 4px;border-radius:4px;background:color-mix(in srgb,currentColor 9%,transparent)}',
      '[data-dsh-sticky-notes] .dsn-md a{color:var(--dsw-alias-brand-primary,#2c6ef2);text-decoration:underline;text-underline-offset:2px;word-break:break-word}',
      '[data-dsh-sticky-notes] .dsn-md>:first-child{margin-top:0}',
      '[data-dsh-sticky-notes] .dsn-md>:last-child{margin-bottom:0}',
      '[data-dsh-sticky-notes] .dsn-md-p{margin:0 0 .65em}',
      '[data-dsh-sticky-notes] .dsn-md h1,[data-dsh-sticky-notes] .dsn-md h2,[data-dsh-sticky-notes] .dsn-md h3,[data-dsh-sticky-notes] .dsn-md h4,[data-dsh-sticky-notes] .dsn-md h5,[data-dsh-sticky-notes] .dsn-md h6{margin:.35em 0 .35em;line-height:1.35;font-weight:650}',
      '[data-dsh-sticky-notes] .dsn-md h1{font-size:1.35em}',
      '[data-dsh-sticky-notes] .dsn-md h2{font-size:1.2em}',
      '[data-dsh-sticky-notes] .dsn-md h3{font-size:1.08em}',
      '[data-dsh-sticky-notes] .dsn-md h4,[data-dsh-sticky-notes] .dsn-md h5,[data-dsh-sticky-notes] .dsn-md h6{font-size:1em}',
      '[data-dsh-sticky-notes] .dsn-md ul,[data-dsh-sticky-notes] .dsn-md ol{margin:0 0 .65em;padding-left:1.45em}',
      '[data-dsh-sticky-notes] .dsn-md li{margin:.1em 0}',
      '[data-dsh-sticky-notes] .dsn-md blockquote{margin:0 0 .65em;padding:1px 0 1px 10px;border-left:3px solid color-mix(in srgb,var(--dsn-accent,var(--dsw-alias-brand-primary,#2c6ef2)) 50%,transparent);color:var(--dsw-alias-label-secondary,rgba(0,0,0,.66))}',
      '[data-dsh-sticky-notes] .dsn-md pre{margin:0 0 .65em;padding:8px 10px;border-radius:8px;overflow:auto;background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.05));font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre}',
      '[data-dsh-sticky-notes] .dsn-md pre code{padding:0;background:transparent;font-size:inherit}',
      '[data-dsh-sticky-notes] .dsn-md hr{margin:.8em 0;border:0;border-top:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))}',
      '[data-dsh-sticky-notes] .dsn-md-task{list-style:none;margin-left:-1.25em}',
      '[data-dsh-sticky-notes] .dsn-md-task input{margin:0 5px 0 0;vertical-align:-1px;accent-color:var(--dsw-alias-brand-primary,#2c6ef2)}',
      '[data-dsh-sticky-notes] .dsn-dialog{width:min(860px,94vw)}',
      '[data-dsh-sticky-notes] .dsn-md-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:3px}',
      '[data-dsh-sticky-notes] .dsn-md-btn{appearance:none;border:1px solid transparent;border-radius:6px;min-width:26px;height:24px;padding:0 6px;font:inherit;font-size:11.5px;line-height:1;cursor:pointer;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.68));background:transparent}',
      '[data-dsh-sticky-notes] .dsn-md-btn:hover{color:var(--dsw-alias-label-primary,#1f2329);background:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.06));border-color:var(--dsw-alias-border-l1,rgba(0,0,0,.08))}',
      '[data-dsh-sticky-notes] .dsn-md-btn[data-style="bold"]{font-weight:700}',
      '[data-dsh-sticky-notes] .dsn-md-btn[data-style="italic"]{font-style:italic}',
      '[data-dsh-sticky-notes] .dsn-md-btn[data-style="strike"]{text-decoration:line-through}',
      '[data-dsh-sticky-notes] .dsn-md-btn[data-style="code"]{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
      '[data-dsh-sticky-notes] .dsn-dialog-panes{display:flex;gap:14px;flex:1 1 auto;min-height:195px;max-height:min(48vh,420px);min-width:0}',
      '[data-dsh-sticky-notes] .dsn-md-pane{display:flex;flex-direction:column;gap:6px;flex:1 1 0;min-width:0;min-height:0}',
      '[data-dsh-sticky-notes] .dsn-md-pane-label{flex:none;font-size:11px;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.5))}',
      '[data-dsh-sticky-notes] .dsn-dialog-body{flex:1 1 auto;width:100%;min-height:170px;height:auto}',
      '[data-dsh-sticky-notes] .dsn-dialog-preview{flex:1 1 auto;min-height:0;overflow:auto;box-sizing:border-box;padding:0 0 0 14px;border-left:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));font-size:13px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}',
      '[data-dsh-sticky-notes] .dsn-md-empty{font-size:12px;color:var(--dsw-alias-label-secondary,rgba(0,0,0,.5))}',
      '@media (max-width:640px){[data-dsh-sticky-notes] .dsn-dialog-panes{flex-direction:column;max-height:56vh}[data-dsh-sticky-notes] .dsn-dialog-preview{padding:10px 0 0;border-left:0;border-top:1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));min-height:90px}}'
    ].join("\n");

    /** Accent per colour id; the card and the swatches read the same value. */
    const ACCENTS = {
      plain: "transparent",
      amber: "#D9A200",
      rose: "#D9526F",
      mint: "#2E9C67",
      sky: "#2F7BD8",
      violet: "#7757D6",
      slate: "#5B6472"
    };

    /** Which CSS custom property a colour sets, or nothing for plain. */
    function accentStyle(color) {
      const accent = ACCENTS[color] ?? "transparent";
      return accent === "transparent" ? undefined : { "--dsn-accent": accent };
    }

    /** Module-level translator; replaced by `apply()` once the locale service binds. */
    let fallbackTranslate = (key) => key;

    /** The route path the host half published, with the shipped default. */
    function configuredRoutePath() {
      const config = globalThis[CONFIG_GLOBAL];
      return typeof config === "object" && config !== null && typeof config.routePath === "string" && config.routePath !== ""
        ? config.routePath
        : DEFAULT_ROUTE_PATH;
    }

    /**
     * Install the scoped stylesheet once.
     * @returns a disposer removing the tag.
     */
    function installStyle() {
      if (typeof document === "undefined") return () => {};
      const tagId = "dsh-sticky-notes/board.css";
      if (document.querySelector('style[data-plugin-css="' + tagId + '"]') !== null) return () => {};
      const tag = document.createElement("style");
      tag.dataset.plugin = "dsh-sticky-notes";
      tag.dataset.pluginCss = tagId;
      tag.textContent = STYLE;
      document.head.appendChild(tag);
      return () => {
        if (tag.parentNode !== null) tag.parentNode.removeChild(tag);
      };
    }

    /**
     * Fill `{key}` placeholders.
     * @param template - localized template.
     * @param values - substitution table.
     * @returns the rendered string.
     */
    function fill(template, values) {
      return String(template).replace(/\{(\w+)\}/g, (whole, key) =>
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : whole
      );
    }

    /** Inline punctuation that can be escaped with a backslash. */
    const ESCAPABLE = /^[\\`*_{}\[\]()#+\-.!|>~]$/;
    /** Block markers understood by the note editor. */
    const MD_HEADING = /^\s{0,3}(#{1,6})\s+(.*)$/;
    const MD_HR = /^\s{0,3}(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/;
    const MD_UL = /^\s{0,3}[-+*]\s+(.*)$/;
    const MD_OL = /^\s{0,3}(\d+)[.)]\s+(.*)$/;

    /**
     * Find the closing delimiter of inline formatting.
     * @param text - inline Markdown.
     * @param marker - the delimiter to find.
     * @param from - index just past the opening delimiter.
     * @param char - delimiter character, used to avoid splitting double markers.
     * @returns the position of the closing delimiter, or -1.
     */
    function findClosing(text, marker, from, char) {
      let pos = text.indexOf(marker, from);
      while (pos !== -1) {
        let valid = pos > from;
        if (valid && marker.length === 1) {
          if (text[pos - 1] === char || text[pos + 1] === char) valid = false;
          if (valid && char === "_" && /[A-Za-z0-9]/.test(text[pos + 1] ?? "")) valid = false;
        }
        if (valid) return pos;
        pos = text.indexOf(marker, pos + marker.length);
      }
      return -1;
    }

    /**
     * Parse the inline Markdown subset: bold, italic, strikethrough, code, links and escapes.
     * Raw HTML is returned as plain text; React escapes it when rendering.
     * @param source - inline Markdown.
     * @returns a flat list of text and formatting tokens.
     */
    function parseInline(source) {
      const text = String(source ?? "");
      const tokens = [];
      let buffer = "";
      const flush = () => {
        if (buffer !== "") {
          tokens.push({ type: "text", value: buffer });
          buffer = "";
        }
      };
      let i = 0;
      while (i < text.length) {
        const ch = text[i];
        const next = text[i + 1];
        if (ch === "\\" && next !== undefined && ESCAPABLE.test(next)) {
          buffer += next;
          i += 2;
          continue;
        }
        if (ch === "`" && next !== "`") {
          const end = text.indexOf("`", i + 1);
          if (end > i + 1) {
            flush();
            tokens.push({ type: "code", value: text.slice(i + 1, end).replace(/^ (.*) $/s, "$1") });
            i = end + 1;
            continue;
          }
        }
        if (ch === "~" && next === "~") {
          const end = findClosing(text, "~~", i + 2, "~");
          if (end !== -1) {
            flush();
            tokens.push({ type: "del", children: parseInline(text.slice(i + 2, end)) });
            i = end + 2;
            continue;
          }
        }
        if (ch === "*" || ch === "_") {
          const double = next === ch;
          const marker = double ? ch + ch : ch;
          const intrawordUnderscore = ch === "_" && i > 0 && /[A-Za-z0-9]/.test(text[i - 1]);
          if (!intrawordUnderscore) {
            const end = findClosing(text, marker, i + marker.length, ch);
            if (end !== -1) {
              flush();
              const children = parseInline(text.slice(i + marker.length, end));
              tokens.push({ type: double ? "strong" : "em", children });
              i = end + marker.length;
              continue;
            }
          }
        }
        if (ch === "[") {
          const link = /^\[([^\]\n]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)(?:\s+"[^"]*")?\)/i.exec(text.slice(i));
          if (link !== null) {
            flush();
            tokens.push({ type: "link", href: link[2], children: parseInline(link[1]) });
            i += link[0].length;
            continue;
          }
        }
        if (ch === "<") {
          const link = /^<((?:https?:\/\/|mailto:)[^>\s]+)>/i.exec(text.slice(i));
          if (link !== null) {
            flush();
            tokens.push({ type: "link", href: link[1], children: [{ type: "text", value: link[1] }] });
            i += link[0].length;
            continue;
          }
        }
        buffer += ch;
        i += 1;
      }
      flush();
      return tokens;
    }

    /**
     * Whether a line starts a Markdown block other than a paragraph.
     * @param line - one source line.
     * @returns true when the line opens a heading, fence, quote, rule or list.
     */
    function startsMarkdownBlock(line) {
      return (
        /^\s{0,3}(`{3,}|~{3,})/.test(line) ||
        /^\s{0,3}>/.test(line) ||
        MD_HEADING.test(line) ||
        MD_HR.test(line) ||
        MD_UL.test(line) ||
        MD_OL.test(line)
      );
    }

    /**
     * Parse the block Markdown subset: headings, paragraphs, lists, task items,
     * blockquotes, fenced code and horizontal rules.
     * @param source - note body.
     * @returns block nodes with inline tokens.
     */
    function parseMarkdown(source) {
      const lines = String(source ?? "").replace(/\r\n?/g, "\n").split("\n");
      const blocks = [];
      let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        if (line.trim() === "") {
          i += 1;
          continue;
        }
        const fence = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
        if (fence !== null) {
          const marker = fence[1];
          const fenceChar = marker[0];
          const fenceLength = marker.length;
          const body = [];
          i += 1;
          while (i < lines.length) {
            const close = /^\s{0,3}(`{3,}|~{3,})\s*$/.exec(lines[i]);
            if (close !== null && close[1][0] === fenceChar && close[1].length >= fenceLength) {
              i += 1;
              break;
            }
            body.push(lines[i]);
            i += 1;
          }
          blocks.push({ type: "code", value: body.join("\n") });
          continue;
        }
        const heading = MD_HEADING.exec(line);
        if (heading !== null) {
          blocks.push({
            type: "heading",
            level: heading[1].length,
            tokens: parseInline(heading[2].replace(/\s+#+\s*$/, ""))
          });
          i += 1;
          continue;
        }
        if (/^\s{0,3}>/.test(line)) {
          const inner = [];
          while (i < lines.length && /^\s{0,3}>/.test(lines[i])) {
            inner.push(lines[i].replace(/^\s{0,3}>\s?/, ""));
            i += 1;
          }
          blocks.push({ type: "blockquote", children: parseMarkdown(inner.join("\n")) });
          continue;
        }
        if (MD_HR.test(line)) {
          blocks.push({ type: "hr" });
          i += 1;
          continue;
        }
        let unordered = MD_UL.exec(line);
        let ordered = unordered === null ? MD_OL.exec(line) : null;
        if (unordered !== null || ordered !== null) {
          const isOrdered = ordered !== null;
          const start = isOrdered ? Number.parseInt(ordered[1], 10) : 1;
          const items = [];
          while (i < lines.length) {
            const ul = MD_UL.exec(lines[i]);
            const ol = MD_OL.exec(lines[i]);
            let raw;
            if (isOrdered) {
              if (ol === null) break;
              raw = ol[2];
            } else {
              if (ul === null) break;
              raw = ul[1];
            }
            let checked;
            let content = raw;
            if (!isOrdered) {
              const task = /^\[([ xX])\]\s+(.*)$/.exec(content);
              if (task !== null) {
                checked = task[1].toLowerCase() === "x";
                content = task[2];
              }
            }
            items.push({ checked, tokens: parseInline(content) });
            i += 1;
          }
          blocks.push({ type: "list", ordered: isOrdered, start, items });
          continue;
        }
        const paragraph = [];
        while (i < lines.length) {
          const current = lines[i];
          if (current.trim() === "") break;
          if (paragraph.length > 0 && startsMarkdownBlock(current)) break;
          paragraph.push(current);
          i += 1;
        }
        blocks.push({ type: "paragraph", tokens: parseInline(paragraph.join("\n")) });
      }
      return blocks;
    }

    /**
     * Flatten inline tokens for the compact card preview, keeping formatting wrappers.
     * @param tokens - parsed inline tokens.
     * @param out - destination list.
     */
    function previewInlineTokens(tokens, out) {
      for (const token of tokens) {
        if (token.type === "text" || token.type === "code") {
          out.push({ type: token.type, value: token.value.replace(/\s+/g, " ") });
        } else if (token.type === "link") {
          const children = [];
          previewInlineTokens(token.children, children);
          out.push({ type: "link", href: token.href, children });
        } else if (token.type === "strong" || token.type === "em" || token.type === "del") {
          const children = [];
          previewInlineTokens(token.children, children);
          out.push({ type: token.type, children });
        }
      }
    }

    /** Append a separating space to the inline preview unless one is already there. */
    function previewSpace(out) {
      const last = out[out.length - 1];
      if (last === undefined) return;
      if (last.type === "text") {
        if (!/\s$/.test(last.value)) last.value += " ";
      } else {
        out.push({ type: "text", value: " " });
      }
    }

    /**
     * Flatten blocks into one inline preview stream.
     * @param blocks - parsed Markdown blocks.
     * @param out - destination token list.
     */
    function previewBlocks(blocks, out) {
      for (const block of blocks) {
        if (out.length > 0) previewSpace(out);
        if (block.type === "paragraph" || block.type === "heading") {
          previewInlineTokens(block.tokens, out);
        } else if (block.type === "code") {
          out.push({ type: "code", value: block.value.replace(/\s+/g, " ").trim() });
        } else if (block.type === "blockquote") {
          previewBlocks(block.children, out);
        } else if (block.type === "list") {
          block.items.forEach((item, index) => {
            if (index > 0) previewSpace(out);
            const prefix =
              item.checked !== undefined
                ? item.checked
                  ? "☑ "
                  : "☐ "
                : block.ordered
                  ? `${block.start + index}. `
                  : "• ";
            out.push({ type: "text", value: prefix });
            previewInlineTokens(item.tokens, out);
          });
        } else if (block.type === "hr") {
          out.push({ type: "text", value: "—" });
        }
      }
    }

    /**
     * Limit an inline token stream to a character budget, keeping wrappers intact.
     * @param tokens - inline tokens.
     * @param limit - maximum visible characters.
     * @returns the truncated tokens, with an ellipsis when text was cut.
     */
    function truncateTokens(tokens, limit) {
      let used = 0;
      let cut = false;
      function walk(list) {
        const kept = [];
        for (const token of list) {
          if (used >= limit) {
            cut = true;
            break;
          }
          if (token.type === "text" || token.type === "code") {
            if (token.value.length === 0) continue;
            if (used + token.value.length > limit) {
              kept.push({ type: token.type, value: token.value.slice(0, limit - used) });
              used = limit;
              cut = true;
              break;
            }
            used += token.value.length;
            kept.push(token);
          } else {
            const children = walk(token.children ?? []);
            if (children.length > 0) {
              if (token.type === "link") kept.push({ type: "link", href: token.href, children });
              else kept.push({ type: token.type, children });
            }
            if (cut) break;
          }
        }
        return kept;
      }
      const result = walk(tokens);
      if (cut) result.push({ type: "text", value: "…" });
      return result;
    }

    /**
     * Build the formatted card preview for a Markdown body.
     * @param source - note body.
     * @param limit - maximum visible characters before the ellipsis.
     * @returns inline formatting tokens.
     */
    function markdownPreviewTokens(source, limit = PREVIEW_LENGTH) {
      const out = [];
      previewBlocks(parseMarkdown(source), out);
      return truncateTokens(out, limit);
    }

    /**
     * Wrap or prefix the current selection in the Markdown editor.
     * @param value - current body text.
     * @param start - selection start.
     * @param end - selection end.
     * @param id - action id from MARKDOWN_ACTIONS.
     * @param t - translator, used for the placeholder text.
     * @returns the new value and the selection to restore.
     */
    function applyMarkdownFormat(value, start, end, id, t = fallbackTranslate) {
      const source = String(value ?? "");
      const from = Number.isInteger(start) ? Math.min(Math.max(start, 0), source.length) : source.length;
      const to = Number.isInteger(end) ? Math.min(Math.max(end, from), source.length) : from;
      const action = MARKDOWN_ACTIONS.find((entry) => entry.id === id);
      if (action === undefined) return { value: source, start: from, end: to };
      if (Array.isArray(action.wrap)) {
        const selected = source.slice(from, to);
        const content = selected === "" ? String(t(action.placeholderKey)) : selected;
        const insertion = action.wrap[0] + content + action.wrap[1];
        return {
          value: source.slice(0, from) + insertion + source.slice(to),
          start: from + action.wrap[0].length,
          end: from + action.wrap[0].length + content.length
        };
      }
      if (typeof action.linePrefix === "string") {
        const lineStart = source.lastIndexOf("\n", Math.max(0, from - 1)) + 1;
        const searchFrom = to > from && source[to - 1] === "\n" ? to - 1 : to;
        let lineEnd = source.indexOf("\n", searchFrom);
        if (lineEnd === -1) lineEnd = source.length;
        const block = source.slice(lineStart, lineEnd);
        const lines = block.split("\n");
        const nonEmpty = lines.filter((line) => line.trim() !== "");
        const allPrefixed = nonEmpty.length > 0 && nonEmpty.every((line) => line.startsWith(action.linePrefix));
        const changed = lines
          .map((line) => {
            if (line.trim() === "") return line;
            return allPrefixed ? line.slice(action.linePrefix.length) : action.linePrefix + line;
          })
          .join("\n");
        return {
          value: source.slice(0, lineStart) + changed + source.slice(lineEnd),
          start: lineStart,
          end: lineStart + changed.length
        };
      }
      return { value: source, start: from, end: to };
    }

    /**
     * Collapse a body into a one-line card preview.
     * @param body - note body.
     * @returns at most `PREVIEW_LENGTH` characters.
     */
    function previewOf(body) {
      const flat = String(body ?? "").replace(/\s+/g, " ").trim();
      return flat.length > PREVIEW_LENGTH ? flat.slice(0, PREVIEW_LENGTH) + "…" : flat;
    }

    /**
     * Whether a note matches a search term.
     * @param note - the note.
     * @param query - raw search input.
     * @returns true when the term appears in the title or the body.
     */
    function matchesNote(note, query) {
      const term = String(query ?? "").trim().toLowerCase();
      if (term === "") return true;
      return `${note.title}\n${note.body}`.toLowerCase().includes(term);
    }

    /** Whether a note sits in the trash. */
    function archivedOf(note) {
      return typeof note.archivedAt === "number" && note.archivedAt > 0;
    }

    /**
     * Apply the board filters the way the host does, so an offline render and
     * a tool answer agree.
     * @param notes - every note.
     * @param options - `{ view, color, query }`.
     * @returns the matching notes.
     */
    function filterNotes(notes, options) {
      const view = options?.view ?? "all";
      const color = options?.color && options.color !== "all" ? options.color : "";
      return notes.filter((note) => {
        const archived = archivedOf(note);
        if (view === "trash" ? !archived : archived) return false;
        if (view === "pinned" && !note.pinned) return false;
        if (color !== "" && note.color !== color) return false;
        return matchesNote(note, options?.query);
      });
    }

    /**
     * Pinned first, then the chosen key; the trash keeps plain history order.
     * @param notes - notes to sort.
     * @param mode - `updated` | `created` | `title`.
     * @returns a new, sorted array.
     */
    function sortNotes(notes, mode) {
      const keyed = notes.map((note) => ({ note, archived: archivedOf(note) }));
      keyed.sort((left, right) => {
        const pinLeft = left.archived ? 0 : left.note.pinned ? 1 : 0;
        const pinRight = right.archived ? 0 : right.note.pinned ? 1 : 0;
        if (pinLeft !== pinRight) return pinRight - pinLeft;
        if (mode === "title") {
          const compared = left.note.title.localeCompare(right.note.title, undefined, { sensitivity: "base" });
          if (compared !== 0) return compared;
        } else if (mode === "created") {
          if (left.note.createdAt !== right.note.createdAt) return right.note.createdAt - left.note.createdAt;
        } else if (left.note.updatedAt !== right.note.updatedAt) {
          return right.note.updatedAt - left.note.updatedAt;
        }
        return left.note.id < right.note.id ? -1 : left.note.id > right.note.id ? 1 : 0;
      });
      return keyed.map((entry) => entry.note);
    }

    /**
     * Counts shown on the view tabs.
     * @param notes - every note.
     * @returns `{ all, pinned, trash }`.
     */
    function countsOf(notes) {
      let all = 0;
      let pinned = 0;
      let trash = 0;
      for (const note of notes) {
        if (archivedOf(note)) trash += 1;
        else {
          all += 1;
          if (note.pinned) pinned += 1;
        }
      }
      return { all, pinned, trash };
    }

    /**
     * Human relative time for a timestamp.
     * @param value - epoch ms.
     * @param t - translator.
     * @returns a short localized label, or the empty string when unknown.
     */
    function formatRelative(value, t) {
      const translate = typeof t === "function" ? t : fallbackTranslate;
      if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return "";
      const diff = Date.now() - value;
      const minute = 60000;
      const hour = 60 * minute;
      const day = 24 * hour;
      if (!Number.isFinite(diff) || diff < minute) return translate("justNow");
      if (diff < hour) return fill(translate("minutesAgo"), { n: Math.floor(diff / minute) });
      if (diff < day) return fill(translate("hoursAgo"), { n: Math.floor(diff / hour) });
      if (diff < 7 * day) return fill(translate("daysAgo"), { n: Math.floor(diff / day) });
      return new Date(value).toLocaleDateString();
    }

    /**
     * One call against the notes route.
     * @param path - route path.
     * @param payload - POST body, or null/undefined for a GET.
     * @returns the parsed JSON answer.
     */
    async function request(path, payload) {
      const init =
        payload === null || payload === undefined
          ? { method: "GET", headers: { accept: "application/json" }, cache: "no-store", credentials: "same-origin" }
          : {
              method: "POST",
              headers: { "content-type": "application/json", accept: "application/json" },
              body: JSON.stringify(payload),
              cache: "no-store",
              credentials: "same-origin"
            };
      const response = await fetch(path, init);
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        const detail = body !== null && typeof body === "object" && typeof body.error === "string" ? body.error : "";
        throw new Error(detail === "" ? "HTTP " + response.status : detail);
      }
      return body ?? {};
    }

    /** Read the board preferences this browser saved. */
    function readPrefs() {
      try {
        const raw = globalThis.localStorage?.getItem(PREFS_KEY);
        const parsed = raw === undefined || raw === null ? null : JSON.parse(raw);
        return {
          density: DENSITIES.includes(parsed?.density) ? parsed.density : "auto",
          sort: SORTS.includes(parsed?.sort) ? parsed.sort : "updated"
        };
      } catch {
        return { density: "auto", sort: "updated" };
      }
    }

    /** Persist the board preferences, ignoring a storage-denied browser. */
    function writePrefs(prefs) {
      try {
        globalThis.localStorage?.setItem(PREFS_KEY, JSON.stringify(prefs));
      } catch {
        /* private mode / quota: the board still works, it just forgets. */
      }
    }

    /** A small inline glyph set: pin, trash, copy, duplicate, restore, close. */
    function Glyph(props) {
      const size = props?.size ?? 14;
      const common = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: props?.filled === true ? "currentColor" : "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
        focusable: "false",
        style: { display: "block" }
      };
      switch (props.name) {
        case "pin":
          return h("svg", common, h("path", { d: "M9 4h6l-1 6 3 3v1H7v-1l3-3z" }), h("path", { d: "M12 14v6" }));
        case "trash":
          return h("svg", common, h("path", { d: "M5 7h14" }), h("path", { d: "M9 7V5h6v2" }), h("path", { d: "M7 7l1 12h8l1-12" }));
        case "copy":
          return h("svg", common, h("rect", { x: 9, y: 9, width: 10, height: 10, rx: 2 }), h("path", { d: "M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" }));
        case "duplicate":
          return h("svg", common, h("rect", { x: 4, y: 4, width: 11, height: 11, rx: 2 }), h("path", { d: "M9 20h9a2 2 0 0 0 2-2V9" }));
        case "restore":
          return h("svg", common, h("path", { d: "M4 12a8 8 0 1 0 3-6.3" }), h("path", { d: "M4 4v5h5" }));
        case "close":
          return h("svg", common, h("path", { d: "M6 6l12 12M18 6L6 18" }));
        case "plus":
          return h("svg", common, h("path", { d: "M12 5v14M5 12h14" }));
        default:
          return null;
      }
    }

    /** The sidebar entry: a note glyph sized by the owner. */
    function Icon(props) {
      const size = typeof props?.size === "number" && props.size > 0 ? props.size : 20;
      return h(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.6,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": true,
          focusable: "false",
          style: { display: "block", opacity: props?.active === true ? 1 : 0.78 }
        },
        h("path", { d: "M6.25 3.75h8.2l3.3 3.3v13.2H6.25z" }),
        h("path", { d: "M14.45 3.75v3.35h3.3" }),
        h("path", { d: "M9 11.1h6M9 14.2h6M9 17.3h3.6" })
      );
    }

    /**
     * Turn inline tokens into React nodes. Everything is built as elements or
     * text, never as raw HTML, so note bodies cannot inject markup.
     * @param tokens - inline tokens.
     * @param keyPrefix - base for React keys.
     * @returns React children.
     */
    function renderInlineTokens(tokens, keyPrefix) {
      return tokens.map((token, index) => {
        const key = `${keyPrefix}-${index}`;
        switch (token.type) {
          case "text":
            return token.value;
          case "code":
            return h("code", { key }, token.value);
          case "strong":
            return h("strong", { key }, renderInlineTokens(token.children, key));
          case "em":
            return h("em", { key }, renderInlineTokens(token.children, key));
          case "del":
            return h("del", { key }, renderInlineTokens(token.children, key));
          case "link":
            return h(
              "a",
              {
                key,
                href: token.href,
                target: "_blank",
                rel: "noopener noreferrer",
                onClick: (event) => event.stopPropagation()
              },
              renderInlineTokens(token.children, key)
            );
          default:
            return null;
        }
      });
    }

    /**
     * Turn parsed block nodes into React nodes for the editor preview.
     * @param blocks - parsed blocks.
     * @param keyPrefix - base for React keys.
     * @returns React children.
     */
    function renderMarkdownBlocks(blocks, keyPrefix) {
      return blocks.map((block, index) => {
        const key = `${keyPrefix}-${index}`;
        if (block.type === "heading") {
          return h("h" + block.level, { key }, renderInlineTokens(block.tokens, key));
        }
        if (block.type === "paragraph") {
          return h("p", { key, className: "dsn-md-p" }, renderInlineTokens(block.tokens, key));
        }
        if (block.type === "code") {
          return h("pre", { key }, h("code", {}, block.value));
        }
        if (block.type === "blockquote") {
          return h("blockquote", { key }, renderMarkdownBlocks(block.children, key));
        }
        if (block.type === "hr") return h("hr", { key });
        if (block.type === "list") {
          const items = block.items.map((item, itemIndex) => {
            const itemKey = `${key}-${itemIndex}`;
            const children = [];
            if (item.checked !== undefined) {
              children.push(
                h("input", {
                  key: "check",
                  type: "checkbox",
                  checked: item.checked,
                  disabled: true,
                  readOnly: true,
                  tabIndex: -1,
                  "aria-hidden": true
                })
              );
              children.push(" ");
            }
            children.push(...renderInlineTokens(item.tokens, itemKey));
            return h(
              "li",
              { key: itemKey, className: item.checked !== undefined ? "dsn-md-task" : undefined },
              children
            );
          });
          return h(block.ordered ? "ol" : "ul", { key, start: block.ordered ? block.start : undefined }, items);
        }
        return null;
      });
    }

    /** One note tile. */
    function NoteCard(props) {
      const { note, t, onOpen, onPin, onArchive, onRestore } = props;
      const archived = archivedOf(note);
      const previewTokens = useMemo(() => markdownPreviewTokens(note.body), [note.body]);
      return h(
        "article",
        {
          className: "dsn-card",
          "data-color": note.color,
          "data-pinned": note.pinned ? "true" : "false",
          "data-archived": archived ? "true" : "false",
          style: accentStyle(note.color),
          tabIndex: 0,
          role: "button",
          "aria-label": note.title,
          onClick: () => onOpen(note.id),
          onKeyDown: (event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onOpen(note.id);
            }
          }
        },
        h(
          "div",
          { className: "dsn-card-head" },
          h("h3", { className: "dsn-card-title" }, note.title || t("editorTitle")),
          note.pinned ? h("span", { className: "dsn-pin", title: t("pinned") }, h(Glyph, { name: "pin", size: 12, filled: true })) : null,
          h("span", { className: "dsn-spacer" }),
          h(
            "span",
            { className: "dsn-card-actions" },
            h(
              "button",
              {
                type: "button",
                className: "dsn-icon",
                title: note.pinned ? t("unpin") : t("pin"),
                "aria-label": note.pinned ? t("unpin") : t("pin"),
                "aria-pressed": note.pinned ? "true" : "false",
                "data-on": note.pinned ? "true" : "false",
                onClick: (event) => {
                  event.stopPropagation();
                  onPin(note);
                }
              },
              h(Glyph, { name: "pin", filled: note.pinned })
            ),
            h(
              "button",
              {
                type: "button",
                className: "dsn-icon",
                title: archived ? t("restore") : t("archive"),
                "aria-label": archived ? t("restore") : t("archive"),
                onClick: (event) => {
                  event.stopPropagation();
                  if (archived) onRestore(note);
                  else onArchive(note);
                }
              },
              h(Glyph, { name: archived ? "restore" : "trash" })
            )
          )
        ),
        note.body.trim() === ""
          ? null
          : h("div", { className: "dsn-card-text dsn-md" }, renderInlineTokens(previewTokens, "preview")),
        h(
          "div",
          { className: "dsn-card-foot" },
          h("span", {}, formatRelative(archived ? note.archivedAt : note.updatedAt, t)),
          h("span", { className: "dsn-spacer" }),
          note.color === "plain" ? null : h("span", { className: "dsn-swatch", style: accentStyle(note.color), "aria-hidden": true })
        )
      );
    }

    /** The editor dialog for one note, with debounced auto-save. */
    function NoteEditor(props) {
      const { note, t, onPatch, onArchive, onRestore, onPurge, onDuplicate, onClose } = props;
      const archived = archivedOf(note);
      const [draft, setDraft] = useState({ title: note.title, body: note.body });
      const [color, setColor] = useState(note.color);
      const [pinned, setPinned] = useState(note.pinned);
      const [saveState, setSaveState] = useState("idle");
      const [armed, setArmed] = useState(false);
      const [copied, setCopied] = useState(false);
      const timer = useRef(null);
      const confirmTimer = useRef(null);
      const bodyRef = useRef(null);

      useEffect(
        () => () => {
          if (timer.current !== null) clearTimeout(timer.current);
          if (confirmTimer.current !== null) clearTimeout(confirmTimer.current);
        },
        []
      );

      function schedule(next) {
        setDraft(next);
        setSaveState("saving");
        if (timer.current !== null) clearTimeout(timer.current);
        timer.current = setTimeout(async () => {
          timer.current = null;
          try {
            await onPatch(note.id, { title: next.title, body: next.body });
            setSaveState("saved");
          } catch {
            setSaveState("failed");
          }
        }, SAVE_DELAY_MS);
      }

      async function applyNow(patch) {
        setSaveState("saving");
        try {
          await onPatch(note.id, patch);
          setSaveState("saved");
        } catch {
          setSaveState("failed");
        }
      }

      function applyFormat(actionId) {
        const target = bodyRef.current;
        const start = target !== null ? target.selectionStart : draft.body.length;
        const end = target !== null ? target.selectionEnd : draft.body.length;
        const applied = applyMarkdownFormat(draft.body, start, end, actionId, t);
        schedule({ title: draft.title, body: applied.value });
        setTimeout(() => {
          const element = bodyRef.current;
          if (element !== null && typeof element.focus === "function") {
            element.focus();
            if (typeof element.setSelectionRange === "function") {
              element.setSelectionRange(applied.start, applied.end);
            }
          }
        }, 0);
      }

      function armPurge() {
        if (armed) {
          onPurge(note.id);
          return;
        }
        setArmed(true);
        if (confirmTimer.current !== null) clearTimeout(confirmTimer.current);
        confirmTimer.current = setTimeout(() => {
          confirmTimer.current = null;
          setArmed(false);
        }, CONFIRM_TIMEOUT_MS);
      }

      const saveLabel =
        saveState === "saved" ? t("saved") : saveState === "failed" ? t("saveFailed") : saveState === "saving" ? t("saving") : "";
      const previewNodes = useMemo(() => renderMarkdownBlocks(parseMarkdown(draft.body), "preview-block"), [draft.body]);

      return h(
        "div",
        {
          className: "dsn-modal",
          role: "presentation",
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) onClose();
          }
        },
        h(
          "div",
          {
            className: "dsn-dialog",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": t("editNote"),
            "data-color": color,
            style: accentStyle(color)
          },
          h("input", {
            className: "dsn-dialog-title",
            value: draft.title,
            placeholder: t("editorTitle"),
            "aria-label": t("editorTitle"),
            spellCheck: false,
            onChange: (event) => schedule({ title: event.target.value, body: draft.body })
          }),
          h(
            "div",
            { className: "dsn-dialog-row" },
            h("span", { className: "dsn-field" }, t("colorLabel")),
            h(
              "div",
              { className: "dsn-colors", role: "group", "aria-label": t("colorLabel") },
              COLORS.map((id) =>
                h("button", {
                  key: id,
                  type: "button",
                  className: "dsn-swatch",
                  "data-color": id,
                  "data-active": color === id ? "true" : "false",
                  title: t(COLOR_LABELS[id]),
                  "aria-label": t(COLOR_LABELS[id]),
                  "aria-pressed": color === id ? "true" : "false",
                  style: accentStyle(id),
                  onClick: () => {
                    setColor(id);
                    void applyNow({ color: id });
                  }
                })
              )
            ),
            h("span", { className: "dsn-spacer" }),
            h(
              "button",
              {
                type: "button",
                className: "dsn-ghost",
                "aria-pressed": pinned ? "true" : "false",
                "data-on": pinned ? "true" : "false",
                onClick: () => {
                  setPinned(!pinned);
                  void applyNow({ pinned: !pinned });
                }
              },
              h(Glyph, { name: "pin", filled: pinned }),
              " ",
              pinned ? t("pinned") : t("pin")
            )
          ),
          h(
            "div",
            { className: "dsn-md-toolbar", role: "toolbar", "aria-label": t("mdToolbar") },
            MARKDOWN_ACTIONS.map((action) =>
              h(
                "button",
                {
                  key: action.id,
                  type: "button",
                  className: "dsn-md-btn",
                  "data-style": action.style,
                  title: t(action.labelKey),
                  "aria-label": t(action.labelKey),
                  onClick: () => applyFormat(action.id)
                },
                action.glyph
              )
            )
          ),
          h(
            "div",
            { className: "dsn-dialog-panes" },
            h(
              "div",
              { className: "dsn-md-pane" },
              h("span", { className: "dsn-md-pane-label" }, "Markdown"),
              h("textarea", {
                ref: bodyRef,
                className: "dsn-dialog-body",
                value: draft.body,
                placeholder: t("editorBody"),
                "aria-label": t("editorBody"),
                spellCheck: false,
                onChange: (event) => schedule({ title: draft.title, body: event.target.value })
              })
            ),
            h(
              "div",
              { className: "dsn-md-pane" },
              h("span", { className: "dsn-md-pane-label" }, t("markdownPreview")),
              h(
                "div",
                { className: "dsn-dialog-preview dsn-md", "data-markdown-preview": "true" },
                draft.body.trim() === ""
                  ? h("span", { className: "dsn-md-empty" }, t("markdownEmpty"))
                  : previewNodes
              )
            )
          ),
          h(
            "div",
            { className: "dsn-dialog-foot" },
            h("span", { className: "dsn-save", "data-state": saveState, role: "status" }, saveLabel),
            h("span", {}, fill(t("chars"), { n: draft.body.length })),
            h("span", { className: "dsn-spacer" }),
            h(
              "button",
              {
                type: "button",
                className: "dsn-ghost",
                title: t("copy"),
                onClick: async () => {
                  try {
                    await navigator.clipboard.writeText(`${draft.title}\n\n${draft.body}`);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1600);
                  } catch {
                    setCopied(false);
                  }
                }
              },
              copied ? t("copied") : t("copy")
            ),
            h(
              "button",
              {
                type: "button",
                className: "dsn-ghost",
                title: t("duplicate"),
                onClick: () => onDuplicate(note.id)
              },
              t("duplicate")
            ),
            archived
              ? h(
                  "button",
                  {
                    type: "button",
                    className: "dsn-ghost",
                    onClick: () => onRestore(note.id)
                  },
                  t("restore")
                )
              : h(
                  "button",
                  {
                    type: "button",
                    className: "dsn-ghost",
                    onClick: () => onArchive(note.id)
                  },
                  t("archive")
                ),
            h(
              "button",
              {
                type: "button",
                className: "dsn-ghost",
                "data-armed": armed ? "true" : "false",
                onClick: armPurge
              },
              armed ? t("confirmPurge") : t("purge")
            ),
            h(
              "button",
              {
                type: "button",
                className: "dsn-icon",
                title: t("close"),
                "aria-label": t("close"),
                onClick: onClose
              },
              h(Glyph, { name: "close" })
            )
          )
        )
      );
    }

    /** The board registered on the `main` slot. */
    function Board(props) {
      const t = typeof props?.t === "function" ? props.t : fallbackTranslate;
      const routePath = props?.routePath ?? configuredRoutePath();
      const prefs = useMemo(readPrefs, []);
      const [notes, setNotes] = useState([]);
      const [status, setStatus] = useState("loading");
      const [error, setError] = useState("");
      const [query, setQuery] = useState("");
      const [color, setColor] = useState("all");
      const [view, setView] = useState("all");
      const [sort, setSort] = useState(prefs.sort);
      const [density, setDensity] = useState(prefs.density);
      const [editingId, setEditingId] = useState(null);
      const [toast, setToast] = useState(null);
      const [trashArmed, setTrashArmed] = useState(false);
      const searchRef = useRef(null);
      const trashTimer = useRef(null);

      useEffect(() => {
        writePrefs({ density, sort });
      }, [density, sort]);

      const load = useCallback(async () => {
        try {
          const data = await request(routePath, null);
          setNotes(Array.isArray(data.notes) ? data.notes : []);
          setStatus("ready");
          setError("");
        } catch (failure) {
          setStatus("failed");
          setError(String(failure && failure.message ? failure.message : failure));
        }
      }, [routePath]);

      useEffect(() => {
        load();
      }, [load]);

      // The assistant writes through the same store: refresh when the window
      // comes back so a note created in the conversation shows up.
      useEffect(() => {
        const refresh = () => {
          void load();
        };
        const onVisibility = () => {
          if (document.visibilityState !== "hidden") refresh();
        };
        window.addEventListener("focus", refresh);
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
          window.removeEventListener("focus", refresh);
          document.removeEventListener("visibilitychange", onVisibility);
        };
      }, [load]);

      const counts = useMemo(() => countsOf(notes), [notes]);
      const visible = useMemo(
        () => sortNotes(filterNotes(notes, { view, color, query }), sort),
        [notes, view, color, query, sort]
      );
      const editing = notes.find((note) => note.id === editingId) ?? null;

      const showToast = useCallback((message, action) => {
        setToast({ message, action });
      }, []);

      useEffect(() => {
        if (toast === null) return undefined;
        const timer = setTimeout(() => setToast(null), TOAST_TIMEOUT_MS);
        return () => clearTimeout(timer);
      }, [toast]);

      useEffect(
        () => () => {
          if (trashTimer.current !== null) clearTimeout(trashTimer.current);
        },
        []
      );

      const createNote = useCallback(async () => {
        try {
          const data = await request(routePath, { action: "create", title: "", body: "", color: color === "all" ? "plain" : color });
          setNotes(Array.isArray(data.notes) ? data.notes : []);
          setStatus("ready");
          if (data.note && typeof data.note.id === "string") setEditingId(data.note.id);
        } catch (failure) {
          setStatus("failed");
          setError(String(failure && failure.message ? failure.message : failure));
        }
      }, [routePath, color]);

      const patchNote = useCallback(
        async (id, patch) => {
          const data = await request(routePath, { action: "update", id, ...patch });
          if (Array.isArray(data.notes)) setNotes(data.notes);
          return data.note;
        },
        [routePath]
      );

      const archiveNote = useCallback(
        async (id) => {
          const data = await request(routePath, { action: "archive", id });
          if (Array.isArray(data.notes)) setNotes(data.notes);
          if (editingId === id) setEditingId(null);
          showToast(t("archivedToast"), async () => {
            const restored = await request(routePath, { action: "restore", id });
            if (Array.isArray(restored.notes)) setNotes(restored.notes);
          });
        },
        [routePath, editingId, t, showToast]
      );

      const restoreNote = useCallback(
        async (id) => {
          const data = await request(routePath, { action: "restore", id });
          if (Array.isArray(data.notes)) setNotes(data.notes);
        },
        [routePath]
      );

      const purgeNote = useCallback(
        async (id) => {
          const data = await request(routePath, { action: "purge", id });
          if (Array.isArray(data.notes)) setNotes(data.notes);
          if (editingId === id) setEditingId(null);
          showToast(t("purgedToast"));
        },
        [routePath, editingId, t, showToast]
      );

      const duplicateNote = useCallback(
        async (id) => {
          const data = await request(routePath, { action: "duplicate", id });
          if (Array.isArray(data.notes)) setNotes(data.notes);
          if (data.note && typeof data.note.id === "string") setEditingId(data.note.id);
        },
        [routePath]
      );

      async function clearTrash() {
        if (!trashArmed) {
          setTrashArmed(true);
          if (trashTimer.current !== null) clearTimeout(trashTimer.current);
          trashTimer.current = setTimeout(() => {
            trashTimer.current = null;
            setTrashArmed(false);
          }, CONFIRM_TIMEOUT_MS);
          return;
        }
        setTrashArmed(false);
        const data = await request(routePath, { action: "clear-trash" });
        if (Array.isArray(data.notes)) setNotes(data.notes);
        setToast({ message: t("trashEmpty") });
      }

      // Ctrl/Cmd+N creates, Ctrl/Cmd+F focuses the search, Escape closes.
      useEffect(() => {
        const onKey = (event) => {
          const meta = event.ctrlKey || event.metaKey;
          const key = String(event.key).toLowerCase();
          if (meta && key === "n") {
            event.preventDefault();
            void createNote();
          } else if (meta && key === "f") {
            event.preventDefault();
            searchRef.current?.focus();
          } else if (event.key === "Escape" && editingId !== null) {
            setEditingId(null);
          }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
      }, [createNote, editingId]);

      function exportMarkdown() {
        const list = sortNotes(filterNotes(notes, { view: "all", color: "all", query: "" }), "updated");
        const lines = [`# ${t("panelTitle")}`, ""];
        for (const note of list) {
          lines.push(`## ${note.title}`, "");
          if (note.body.trim() !== "") lines.push(note.body, "");
          lines.push(`<!-- ${note.id} · ${note.color} · ${new Date(note.updatedAt).toISOString()} -->`, "");
        }
        const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "sticky-notes.md";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      }

      const tabs = [
        { id: "all", label: t("viewAll"), count: counts.all },
        { id: "pinned", label: t("viewPinned"), count: counts.pinned },
        { id: "trash", label: t("viewTrash"), count: counts.trash }
      ];

      const header = h(
        "header",
        { className: "dsn-header" },
        h("span", { className: "dsn-title" }, t("panelTitle")),
        h("span", { className: "dsn-count" }, fill(t("count"), { n: counts.all })),
        h("span", { className: "dsn-spacer" }),
        h("button", { type: "button", className: "dsn-primary", onClick: createNote, title: "Ctrl/Cmd+N" }, t("newNote"))
      );

      const toolbar = h(
        "div",
        { className: "dsn-toolbar" },
        h("input", {
          ref: searchRef,
          className: "dsn-search",
          type: "search",
          value: query,
          placeholder: t("search"),
          "aria-label": t("search"),
          spellCheck: false,
          onChange: (event) => setQuery(event.target.value)
        }),
        h(
          "div",
          { className: "dsn-tabs", role: "tablist", "aria-label": t("panelTitle") },
          tabs.map((tab) =>
            h(
              "button",
              {
                key: tab.id,
                type: "button",
                role: "tab",
                className: "dsn-tab",
                "data-active": view === tab.id ? "true" : "false",
                "aria-selected": view === tab.id ? "true" : "false",
                onClick: () => setView(tab.id)
              },
              tab.label,
              h("span", { className: "dsn-tabcount" }, String(tab.count))
            )
          )
        ),
        h(
          "div",
          { className: "dsn-colors", role: "group", "aria-label": t("filterColor") },
          h(
            "button",
            {
              type: "button",
              className: "dsn-ghost",
              "data-active": color === "all" ? "true" : "false",
              "aria-pressed": color === "all" ? "true" : "false",
              onClick: () => setColor("all")
            },
            t("allColors")
          ),
          COLORS.map((id) =>
            h("button", {
              key: id,
              type: "button",
              className: "dsn-swatch",
              "data-color": id,
              "data-active": color === id ? "true" : "false",
              title: t(COLOR_LABELS[id]),
              "aria-label": t(COLOR_LABELS[id]),
              "aria-pressed": color === id ? "true" : "false",
              style: accentStyle(id),
              onClick: () => setColor(color === id ? "all" : id)
            })
          )
        ),
        h(
          "label",
          { className: "dsn-field" },
          t("sort"),
          h(
            "select",
            { className: "dsn-select", value: sort, "aria-label": t("sort"), onChange: (event) => setSort(event.target.value) },
            h("option", { value: "updated" }, t("sortUpdated")),
            h("option", { value: "created" }, t("sortCreated")),
            h("option", { value: "title" }, t("sortTitle"))
          )
        ),
        h(
          "label",
          { className: "dsn-field" },
          t("density"),
          h(
            "select",
            { className: "dsn-select", value: density, "aria-label": t("density"), onChange: (event) => setDensity(event.target.value) },
            DENSITIES.map((id) =>
              h("option", { key: id, value: id }, id === "auto" ? t("densityAuto") : fill(t("densityN"), { n: id }))
            )
          )
        ),
        h("span", { className: "dsn-spacer" }),
        view === "trash" && counts.trash > 0
          ? h(
              "button",
              { type: "button", className: "dsn-ghost", "data-armed": trashArmed ? "true" : "false", onClick: clearTrash },
              trashArmed ? t("confirmClearTrash") : t("clearTrash")
            )
          : null,
        h("button", { type: "button", className: "dsn-ghost", onClick: exportMarkdown }, t("exportAll"))
      );

      let body;
      if (status === "failed") {
        body = h(
          "div",
          { className: "dsn-error", role: "alert" },
          h("span", {}, t("loadFailed") + (error === "" ? "" : "：" + error)),
          h("button", { type: "button", className: "dsn-retry", onClick: load }, t("retry"))
        );
      } else if (visible.length === 0) {
        const message =
          view === "trash"
            ? t("emptyTrash")
            : view === "pinned"
              ? t("emptyPinned")
              : notes.length === 0
                ? t("empty") + " " + t("emptyHint")
                : t("emptyFiltered");
        body = h("p", { className: "dsn-empty" }, message);
      } else {
        body = h(
          "div",
          { className: "dsn-board", "data-density": density },
          visible.map((note) =>
            h(NoteCard, {
              key: note.id,
              note,
              t,
              onOpen: setEditingId,
              onPin: (target) => void patchNote(target.id, { pinned: !target.pinned }),
              onArchive: (target) => void archiveNote(target.id),
              onRestore: (target) => void restoreNote(target.id)
            })
          )
        );
      }

      return h(
        "div",
        { "data-dsh-sticky-notes": "", "data-status": status, "data-view": view },
        header,
        toolbar,
        h("div", { className: "dsn-body" }, body),
        editing === null
          ? null
          : h(NoteEditor, {
              key: editing.id,
              note: editing,
              t,
              onPatch: patchNote,
              onArchive: (id) => void archiveNote(id),
              onRestore: (id) => void restoreNote(id),
              onPurge: (id) => void purgeNote(id),
              onDuplicate: (id) => void duplicateNote(id),
              onClose: () => setEditingId(null)
            }),
        toast === null
          ? null
          : h(
              "div",
              { className: "dsn-toast", role: "status" },
              h("span", {}, toast.message),
              toast.action
                ? h(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        const action = toast.action;
                        setToast(null);
                        void action();
                      }
                    },
                    t("undo")
                  )
                : null
            )
      );
    }

    /** Browser-side services this half needs. */
    const inject = ["slots", "locale"];

    /**
     * Register the sidebar entry, the board, and the dictionaries.
     * @param ctx - client root context.
     */
    function apply(ctx) {
      const removeStyle = installStyle();
      ctx.effect(() => () => removeStyle(), "sticky-notes: styles");

      const t = ctx.locale.bind(NS);
      fallbackTranslate = t;
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), "sticky-notes: dictionaries");
      const routePath = configuredRoutePath();

      ctx.slots.inject("main", () =>
        ctx.slots.register({ name: "main", key: PANEL_ID, locale: NS }, (props) =>
          h(Board, Object.assign({}, props, { t, routePath }))
        )
      );

      ctx.slots.inject("sidebar.panellist", () =>
        ctx.slots.register(
          { name: "sidebar.panellist", id: PANEL_ID, order: 40, label: () => t("panelTitle"), locale: NS },
          (props) => h(Icon, { size: props?.size, active: props?.active === true })
        )
      );
    }

    exports.apply = apply;
    exports.inject = inject;
    exports.configuredRoutePath = configuredRoutePath;
    exports.previewOf = previewOf;
    exports.parseInlineMarkdown = parseInline;
    exports.parseMarkdown = parseMarkdown;
    exports.markdownPreviewTokens = markdownPreviewTokens;
    exports.applyMarkdownFormat = applyMarkdownFormat;
    exports.MARKDOWN_ACTIONS = MARKDOWN_ACTIONS;
    exports.matchesNote = matchesNote;
    exports.filterNotes = filterNotes;
    exports.sortNotes = sortNotes;
    exports.countsOf = countsOf;
    exports.formatRelative = formatRelative;
    exports.accents = ACCENTS;
    exports.COLORS = COLORS;
    exports.DENSITIES = DENSITIES;
    exports.SORTS = SORTS;
    exports.PANEL_ID = PANEL_ID;
    exports.DEFAULT_ROUTE_PATH = DEFAULT_ROUTE_PATH;
    return module.exports;
  }
});
