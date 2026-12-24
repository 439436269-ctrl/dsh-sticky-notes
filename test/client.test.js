import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { ROUTE_PATH } from "../lib/config.js";
import { COLOR_IDS } from "../lib/palette.js";

/**
 * Load the browser bundle the way the web shell does: register a factory, then
 * materialize it with a module-table `require`.
 * @returns the bundle exports.
 */
async function loadBundle() {
  const source = await readFile(new URL("../lib/client.js", import.meta.url), "utf8");
  const registrations = [];
  globalThis.window = {
    __ModuleLoader__: {
      load: (registration) => registrations.push(registration)
    }
  };
  // The bundle is a classic script, not an ES module; evaluate it directly so
  // the registration facade it targets is the one installed above.
  new Function(source)();
  assert.equal(registrations.length, 1);
  const registration = registrations[0];
  assert.equal(registration.id, "@vfvrpq/dsh-sticky-notes");
  const exports = registration.factory((specifier) => {
    if (specifier === "react") {
      return {
        createElement: () => null,
        useState: () => [undefined, () => {}],
        useEffect: () => {},
        useMemo: (factory) => factory(),
        useRef: () => ({ current: null }),
        useCallback: (fn) => fn
      };
    }
    throw new Error(`unexpected module request ${specifier}`);
  });
  return exports;
}

/** A note fixture. */
function note(overrides = {}) {
  return {
    id: "n1",
    title: "t",
    body: "",
    color: "plain",
    pinned: false,
    createdAt: 1,
    updatedAt: 1,
    archivedAt: null,
    ...overrides
  };
}

/** A client context that records slot registrations and dictionaries. */
function fakeClientContext() {
  const slots = [];
  const dictionaries = [];
  const effects = [];
  const ctx = {
    effect: (factory, label) => {
      const cleanup = factory();
      effects.push({ label, cleanup: typeof cleanup === "function" ? cleanup : undefined });
    },
    locale: {
      bind: () => (key) => key,
      register: (namespace, value) => {
        dictionaries.push({ namespace, value });
        return () => {};
      }
    },
    slots: {
      inject: (name, factory) => {
        assert.equal(typeof factory, "function");
        const cleanup = factory();
        return typeof cleanup === "function" ? cleanup : () => {};
      },
      register: (definition, component) => {
        slots.push({ ...definition, component });
        return () => {};
      }
    }
  };
  return { ctx, slots, dictionaries, effects };
}

test("the bundle registers itself under the package name and requires only react", async () => {
  const exports = await loadBundle();
  assert.equal(typeof exports.apply, "function");
  assert.deepEqual(exports.inject, ["slots", "locale"]);
  assert.equal(exports.DEFAULT_ROUTE_PATH, ROUTE_PATH, "the bundle mirrors the host route path");
});

test("the shared palette matches the host and every swatch has an accent", async () => {
  const exports = await loadBundle();
  assert.deepEqual(exports.COLORS, [...COLOR_IDS]);
  for (const color of exports.COLORS) {
    assert.equal(typeof exports.accents[color], "string", `${color} needs an accent`);
  }
  assert.deepEqual(exports.DENSITIES, ["auto", "2", "3", "4", "5"]);
  assert.deepEqual(exports.SORTS, ["updated", "created", "title"]);
});

test("the route path comes from the injected boot config with a shipped default", async () => {
  const exports = await loadBundle();
  delete globalThis.__DSH_STICKY_NOTES_CONFIG__;
  assert.equal(exports.configuredRoutePath(), ROUTE_PATH);
  globalThis.__DSH_STICKY_NOTES_CONFIG__ = { routePath: "/api/custom-notes" };
  assert.equal(exports.configuredRoutePath(), "/api/custom-notes");
  globalThis.__DSH_STICKY_NOTES_CONFIG__ = { routePath: 42 };
  assert.equal(exports.configuredRoutePath(), ROUTE_PATH);
  delete globalThis.__DSH_STICKY_NOTES_CONFIG__;
});

test("previewOf collapses whitespace and shortens long bodies", async () => {
  const exports = await loadBundle();
  assert.equal(exports.previewOf("  a\n\n b  "), "a b");
  const long = "x".repeat(300);
  assert.equal(exports.previewOf(long).length, 181, "180 characters plus the ellipsis");
  assert.ok(exports.previewOf(long).endsWith("…"));
});

test("parseInlineMarkdown turns common inline Markdown into formatting tokens", async () => {
  const exports = await loadBundle();
  const tokens = exports.parseInlineMarkdown("~~done~~ **重点** *斜体* `code` [文档](https://example.com/a)");
  assert.deepEqual(tokens, [
    { type: "del", children: [{ type: "text", value: "done" }] },
    { type: "text", value: " " },
    { type: "strong", children: [{ type: "text", value: "重点" }] },
    { type: "text", value: " " },
    { type: "em", children: [{ type: "text", value: "斜体" }] },
    { type: "text", value: " " },
    { type: "code", value: "code" },
    { type: "text", value: " " },
    { type: "link", href: "https://example.com/a", children: [{ type: "text", value: "文档" }] }
  ]);
});

test("inline Markdown only links safe protocols and leaves HTML as plain text", async () => {
  const exports = await loadBundle();
  const raw = "[x](javascript:alert(1)) <script>alert(1)</script>";
  const tokens = exports.parseInlineMarkdown(raw);
  assert.equal(tokens.some((token) => token.type === "link"), false);
  assert.equal(tokens.map((token) => token.value ?? "").join(""), raw);
  assert.equal(exports.parseInlineMarkdown("[x](https://example.com)")[0].href, "https://example.com");
  assert.equal(exports.parseInlineMarkdown("[x](mailto:a@example.com)")[0].href, "mailto:a@example.com");
  assert.equal(
    exports.parseInlineMarkdown("\\*not italic\\*").map((token) => token.value ?? "").join(""),
    "*not italic*"
  );
});

test("parseMarkdown handles headings, lists, task items, quotes, fences and rules", async () => {
  const exports = await loadBundle();
  const blocks = exports.parseMarkdown(
    "# 标题\n\n- 第一项\n- ~~旧项~~\n\n1. one\n2. two\n\n> 引用 **重点**\n\n```js\nconst x = 1;\n```\n\n---\n\n- [ ] 待办\n- [x] 完成"
  );
  assert.equal(blocks[0].type, "heading");
  assert.equal(blocks[0].level, 1);
  assert.equal(blocks[0].tokens[0].value, "标题");
  assert.equal(blocks[1].type, "list");
  assert.equal(blocks[1].ordered, false);
  assert.equal(blocks[1].items.length, 2);
  assert.equal(blocks[1].items[1].tokens[0].type, "del");
  assert.equal(blocks[2].type, "list");
  assert.equal(blocks[2].ordered, true);
  assert.equal(blocks[2].items.length, 2);
  assert.equal(blocks[3].type, "blockquote");
  assert.equal(blocks[3].children[0].type, "paragraph");
  assert.equal(blocks[3].children[0].tokens[1].type, "strong");
  assert.equal(blocks[4].type, "code");
  assert.equal(blocks[4].value, "const x = 1;");
  assert.equal(blocks[5].type, "hr");
  assert.equal(blocks[6].type, "list");
  assert.equal(blocks[6].items[0].checked, false);
  assert.equal(blocks[6].items[1].checked, true);
});

test("markdownPreviewTokens flattens blocks, keeps formatting and truncates", async () => {
  const exports = await loadBundle();
  const plain = (tokens) =>
    tokens.map((token) => (Array.isArray(token.children) ? plain(token.children) : token.value ?? "")).join("");
  const preview = exports.markdownPreviewTokens("# 标题\n\n- **一项**\n- [x] 完成\n\n> 引用");
  assert.equal(preview[0].type, "text");
  assert.equal(plain(preview), "标题 • 一项 ☑ 完成 引用");
  assert.ok(preview.some((token) => token.type === "strong"));
  const long = exports.markdownPreviewTokens("~~" + "x".repeat(300) + "~~");
  assert.equal(long[0].type, "del");
  assert.equal(plain(long).length, 181);
  assert.ok(plain(long).endsWith("…"));
});

test("applyMarkdownFormat wraps selections and toggles line prefixes", async () => {
  const exports = await loadBundle();
  const t = (key) =>
    ({ mdPlaceholderBold: "粗体", mdPlaceholderStrike: "删除线", mdPlaceholderLink: "链接文字" })[key] ?? key;
  assert.deepEqual(exports.applyMarkdownFormat("hello world", 6, 11, "strike", t), {
    value: "hello ~~world~~",
    start: 8,
    end: 13
  });
  assert.deepEqual(exports.applyMarkdownFormat("hello ", 6, 6, "bold", t), {
    value: "hello **粗体**",
    start: 8,
    end: 10
  });
  assert.deepEqual(exports.applyMarkdownFormat("click", 0, 5, "link", t), {
    value: "[click](https://)",
    start: 1,
    end: 6
  });
  const heading = exports.applyMarkdownFormat("item1\nitem2", 0, 11, "heading", t);
  assert.equal(heading.value, "## item1\n## item2");
  assert.equal(heading.start, 0);
  assert.equal(heading.end, heading.value.length);
  assert.equal(exports.applyMarkdownFormat(heading.value, 0, heading.value.length, "heading", t).value, "item1\nitem2");
  assert.equal(exports.applyMarkdownFormat("one\ntwo", 2, 2, "bullet", t).value, "- one\ntwo");
  assert.equal(exports.applyMarkdownFormat("one\ntwo", 0, 7, "quote", t).value, "> one\n> two");
});

test("filterNotes and sortNotes match the host rules", async () => {
  const exports = await loadBundle();
  const notes = [
    note({ id: "a", title: "milk", color: "mint", updatedAt: 3, createdAt: 3 }),
    note({ id: "b", title: "eggs", color: "rose", pinned: true, updatedAt: 1, createdAt: 1 }),
    note({ id: "c", title: "old", color: "mint", archivedAt: 9, updatedAt: 0, createdAt: 4 }),
    note({ id: "d", title: "milk note", color: "rose", updatedAt: 2, createdAt: 2 })
  ];
  assert.deepEqual(exports.filterNotes(notes, { view: "all" }).map((entry) => entry.id), ["a", "b", "d"]);
  assert.deepEqual(exports.filterNotes(notes, { view: "trash" }).map((entry) => entry.id), ["c"]);
  assert.deepEqual(exports.filterNotes(notes, { view: "pinned" }).map((entry) => entry.id), ["b"]);
  assert.deepEqual(exports.filterNotes(notes, { color: "mint" }).map((entry) => entry.id), ["a"]);
  assert.deepEqual(exports.filterNotes(notes, { query: "milk" }).map((entry) => entry.id), ["a", "d"]);

  assert.deepEqual(exports.sortNotes(notes, "updated").map((entry) => entry.id), ["b", "a", "d", "c"]);
  assert.deepEqual(exports.sortNotes(notes, "created").map((entry) => entry.id), ["b", "c", "a", "d"]);
  assert.deepEqual(exports.countsOf(notes), { all: 3, pinned: 1, trash: 1 });
});

test("formatRelative labels recent and older timestamps", async () => {
  const exports = await loadBundle();
  const t = (key) => key;
  assert.equal(exports.formatRelative(Date.now(), t), "justNow");
  assert.equal(exports.formatRelative(Date.now() - 5 * 60000, t), "minutesAgo");
  assert.equal(exports.formatRelative(Date.now() - 3 * 3600000, t), "hoursAgo");
  assert.equal(exports.formatRelative(Date.now() - 2 * 86400000, t), "daysAgo");
  assert.equal(exports.formatRelative(0, t), "", "a missing timestamp renders nothing");
  assert.equal(exports.formatRelative(undefined, t), "");
});

test("apply registers the main board and the sidebar entry under one id", async () => {
  const exports = await loadBundle();
  globalThis.__DSH_STICKY_NOTES_CONFIG__ = { routePath: "/api/custom-notes" };
  const { ctx, slots, dictionaries, effects } = fakeClientContext();
  exports.apply(ctx);
  delete globalThis.__DSH_STICKY_NOTES_CONFIG__;

  assert.equal(dictionaries.length, 1);
  assert.equal(dictionaries[0].namespace, "stickyNotes");
  assert.equal(typeof dictionaries[0].value.zh.panelTitle, "string");
  assert.equal(typeof dictionaries[0].value.en.panelTitle, "string");
  assert.equal(typeof dictionaries[0].value.zh.colorMint, "string");
  assert.notEqual(dictionaries[0].value.zh.panelTitle, dictionaries[0].value.en.panelTitle);

  assert.equal(slots.length, 2);
  const main = slots.find((slot) => slot.name === "main");
  const entry = slots.find((slot) => slot.name === "sidebar.panellist");
  assert.ok(main !== undefined, "the main board is registered");
  assert.ok(entry !== undefined, "the sidebar entry is registered");
  assert.equal(main.key, entry.id, "the sidebar id addresses exactly this panel");
  assert.equal(entry.id, exports.PANEL_ID);
  assert.equal(main.locale, "stickyNotes");
  assert.equal(entry.locale, "stickyNotes");
  assert.equal(typeof entry.order, "number");
  assert.equal(entry.label(), "panelTitle", "the label is a thunk the shell re-reads");
  assert.equal(typeof main.component, "function");
  assert.equal(typeof entry.component, "function");
  // The icon is drawn from the owner's size, so it stays square at any rail width.
  assert.equal(entry.component({ size: 18, active: true }), null);
  assert.ok(effects.length >= 2, "styles and dictionaries are disposed with the plugin");
  for (const effect of effects) assert.equal(typeof effect.cleanup, "function");
});
