// TyDesign automated standard tests. Run: node tests/run.mjs
// Covers token sync, contrast, responsive overflow, keyboard, form,
// interaction, and visual regression against tests/baselines/.
// Visual regression is pinned to one whole environment, not only a
// browser version: PINNED_OS (the exact CI runner image) + Chromium
// PINNED_CHROMIUM + the gallery's bundled font. Baselines are made in
// that same environment (recorded in tests/baselines/ENVIRONMENT.md)
// and are only authoritative there. On any other OS or browser (for
// example Windows with Edge) visual checks are reported as skipped
// with the diff shown, never silently passed, and baselines are never
// auto-created or auto-updated. Update baselines manually, in the
// pinned environment only: node tests/run.mjs --update-baselines
export const PINNED_CHROMIUM = "160.0.8195.19";
export const PINNED_OS = "ubuntu-24.04";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { platform } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readTokens, tokensCss } from "../tools/tokens.mjs";
import { launch } from "./cdp.mjs";
import { decodePng, diffRatio } from "./png.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let passed = 0, failed = 0;
function check(name, ok, detail = "") {
  if (ok) { passed++; console.log(`ok   ${name}`); }
  else { failed++; console.log(`FAIL ${name}${detail ? " — " + detail : ""}`); }
}

// 1. Token sync: gallery CSS variables equal DESIGN.md frontmatter.
const tokens = readTokens();
const cssOnDisk = readFileSync(join(root, "examples", "tokens.css"), "utf8");
check("token sync: examples/tokens.css matches DESIGN.md", cssOnDisk === tokensCss(tokens),
  "run node tools/tokens.mjs");
const gallery = readFileSync(join(root, "examples", "index.html"), "utf8");
check("gallery links tokens.css", gallery.includes('href="tokens.css"'));
check("gallery has viewport meta", /name="viewport"[^>]*width=device-width/.test(gallery));
check("gallery has media queries", (gallery.match(/@media/g) || []).length >= 3);
check("gallery has real form inputs", (gallery.match(/<input|<select/g) || []).length >= 10);
check("scrollbar exception present (visible indicator class)",
  gallery.includes(".scroll-visible") && !/scrollbar-width:\s*none/.test(gallery));
check("gallery uses bundled pinned font",
  gallery.includes('url("fonts/tydesign-sans-regular.woff2")') &&
  existsSync(join(root, "examples", "fonts", "tydesign-sans-regular.woff2")) &&
  existsSync(join(root, "examples", "fonts", "tydesign-sans-bold.woff2")) &&
  existsSync(join(root, "examples", "fonts", "LICENSE.txt")));

// 2. Contrast: text tokens against their backgrounds must pass 4.5:1.
function luminance(hex) {
  const c = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
const pairs = [
  ["colors-text", "colors-surface"], ["colors-text", "colors-background"],
  ["colors-text-secondary", "colors-surface"], ["colors-text-muted", "colors-surface"],
  ["colors-on-accent", "colors-accent"],
  ["colors-success-text", "colors-surface"], ["colors-success-text", "colors-success-soft"],
  ["colors-warning-text", "colors-surface"], ["colors-warning-text", "colors-warning-soft"],
  ["colors-danger-text", "colors-surface"], ["colors-danger-text", "colors-danger-soft"],
  ["colors-info-text", "colors-surface"], ["colors-info-text", "colors-info-soft"],
  ["colors-dark-text", "colors-dark-background"],
];
for (const [fg, bg] of pairs) {
  const ratio = contrast(tokens[fg], tokens[bg]);
  check(`contrast ${fg} on ${bg} = ${ratio.toFixed(2)}:1`, ratio >= 4.5);
}

// Focus ring: non-text contrast at least 3:1 against every background it
// can sit on. The soft accent border is 1.42:1 on white and must never
// be used as the focus ring.
for (const bg of ["colors-surface", "colors-background", "colors-surface-muted",
                  "colors-accent-soft", "colors-dark-background", "colors-dark-surface"]) {
  const ratio = contrast(tokens["colors-focus-ring"], tokens[bg]);
  check(`focus ring contrast on ${bg} = ${ratio.toFixed(2)}:1`, ratio >= 3);
}
check("gallery focus ring uses focus-ring token",
  /:focus-visible \{[^}]*var\(--colors-focus-ring\)/.test(gallery) &&
  !/:focus-visible \{[^}]*accent-border/.test(gallery));

// 3. Browser tests against the live gallery.
const url = pathToFileURL(join(root, "examples", "index.html")).href;
const browser = await launch(url);
try {
  // Responsive: no horizontal overflow at key widths.
  for (const [w, h, mobile] of [[320, 640, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1440, 900, false]]) {
    await browser.setViewport(w, h, mobile);
    const overflow = await browser.evaluate(
      "document.documentElement.scrollWidth - document.documentElement.clientWidth");
    check(`responsive ${w}px: no horizontal overflow`, overflow <= 0, `overflow ${overflow}px`);
  }
  await browser.setViewport(390, 844, true);
  check("phone: bottom nav visible", await browser.evaluate(
    "getComputedStyle(document.querySelector('nav.bottom')).display !== 'none'"));
  check("phone: sidebar hidden", await browser.evaluate(
    "getComputedStyle(document.querySelector('nav.side')).display === 'none'"));
  const phoneData = await browser.evaluate(`(() => {
    const table = document.querySelector('.table-wrap');
    const list = document.querySelector('#phoneList');
    const first = list.querySelector('.list-row');
    return {
      tableDisplay: getComputedStyle(table).display,
      listDisplay: getComputedStyle(list).display,
      rows: list.querySelectorAll('.list-row').length,
      title: first?.querySelector('.title')?.textContent || "",
      meta: first?.querySelector('.meta')?.textContent || "",
      badge: first?.querySelector('.badge')?.textContent || "",
    };
  })()`);
  check("phone: data is a title-meta-status list, not a table",
    phoneData.tableDisplay === "none" && phoneData.listDisplay !== "none" &&
    phoneData.rows === 10 && phoneData.title.length > 0 &&
    phoneData.meta.includes("·") && phoneData.badge.length > 0,
    JSON.stringify(phoneData));
  await browser.setViewport(1440, 900, false);
  check("desktop: sidebar visible", await browser.evaluate(
    "getComputedStyle(document.querySelector('nav.side')).display !== 'none'"));
  check("desktop: data is a table, phone list hidden", await browser.evaluate(
    "getComputedStyle(document.querySelector('.table-wrap')).display !== 'none' && " +
    "getComputedStyle(document.querySelector('#phoneList')).display === 'none'"));

  // Sticky header stays on scroll.
  const sticky = await browser.evaluate(`(async () => {
    scrollTo(0, 1200); await new Promise(r => setTimeout(r, 250));
    const top = document.querySelector('header.top').getBoundingClientRect().top;
    const scrolled = document.querySelector('header.top').classList.contains('scrolled');
    scrollTo(0, 0); return { top, scrolled };
  })()`);
  check("sticky header sticks with scrolled state", sticky.top === 0 && sticky.scrolled, JSON.stringify(sticky));

  // Keyboard: Tab reaches interactive elements with visible focus.
  await browser.evaluate("document.body.focus(); scrollTo(0,0)");
  let focused = "";
  for (let i = 0; i < 6 && !focused; i++) {
    await browser.key("Tab", "Tab", 9);
    focused = await browser.evaluate(
      "document.activeElement && document.activeElement !== document.body ? document.activeElement.id || document.activeElement.tagName : ''");
  }
  check("keyboard: Tab moves focus", Boolean(focused), focused);
  const outline = await browser.evaluate(
    "getComputedStyle(document.activeElement).outlineStyle + ' ' + getComputedStyle(document.activeElement).outlineWidth");
  check("keyboard: focus outline visible", !outline.startsWith("none"), outline);

  // Form: submit empty shows icon + message, labels connected.
  const form = await browser.evaluate(`(() => {
    document.querySelector('#demoForm').requestSubmit();
    const err = document.querySelector('#namaError');
    return {
      shown: err.classList.contains('show'),
      text: err.textContent.trim(),
      invalid: document.querySelector('#nama').getAttribute('aria-invalid'),
      describedby: document.querySelector('#nama').getAttribute('aria-describedby'),
      labels: [...document.querySelectorAll('#demoForm input, #demoForm select')]
        .every(el => document.querySelector('label[for="' + el.id + '"]')),
    };
  })()`);
  check("form: empty submit shows error message", form.shown && form.text.length > 10, form.text);
  check("form: aria-invalid + aria-describedby set", form.invalid === "true" && form.describedby === "namaError");
  check("form: every field has a connected label", form.labels);
  const filled = await browser.evaluate(`(() => {
    document.querySelector('#fillBtn').click();
    document.querySelector('#demoForm').requestSubmit();
    return document.querySelector('#toast').classList.contains('show');
  })()`);
  check("form: valid submit shows toast", filled);

  // Pagination + stat filter actually change the table.
  const pageTest = await browser.evaluate(`(() => {
    const first = document.querySelector('#tbody tr td').textContent;
    document.querySelector('#pagination button[data-page="2"]').click();
    const second = document.querySelector('#tbody tr td').textContent;
    document.querySelector('[data-filter="Perbaikan"]').click();
    const rows = document.querySelectorAll('#tbody tr').length;
    const range = document.querySelector('#pagination .range').textContent;
    document.querySelector('[data-filter="semua"]').click();
    return { first, second, rows, range };
  })()`);
  check("pagination: page 2 shows different rows", pageTest.first !== pageTest.second);
  check("stat filter: Perbaikan narrows table", pageTest.rows === 6 && pageTest.range.includes("dari 6"),
    JSON.stringify(pageTest));
  // Every stat card number must equal the filtered list total.
  const statConsistency = await browser.evaluate(`(() => {
    const out = [];
    for (const card of document.querySelectorAll('#stats [data-filter]')) {
      card.click();
      const total = Number(document.querySelector('#pagination .range').textContent.split(' dari ')[1]);
      out.push({ filter: card.dataset.filter, card: Number(card.querySelector('[data-count]').textContent), total });
    }
    document.querySelector('[data-filter="semua"]').click();
    return out;
  })()`);
  check("stat cards counted from the same data as the list",
    statConsistency.every((x) => x.card === x.total), JSON.stringify(statConsistency));

  // Pagination by keyboard: focus stays on the active page button after
  // moving, instead of being dropped when the buttons re-render.
  await browser.evaluate("document.querySelector('#pagination button[data-page=\"2\"]').focus()");
  await browser.key(" ", "Space", 32);
  const pagFocus = await browser.evaluate(`(() => ({
    page: document.activeElement?.dataset?.page,
    current: document.activeElement?.getAttribute('aria-current'),
  }))()`);
  check("pagination keyboard: focus stays on active page button",
    pagFocus.page === "2" && pagFocus.current === "page", JSON.stringify(pagFocus));
  await browser.evaluate("document.querySelector('#pagination button[data-page=\"next\"]').focus()");
  await browser.key(" ", "Space", 32);
  const pagFocus2 = await browser.evaluate(`(() => ({
    page: document.activeElement?.dataset?.page,
    current: document.activeElement?.getAttribute('aria-current'),
  }))()`);
  check("pagination keyboard: next keeps focus on new active page",
    pagFocus2.page === "3" && pagFocus2.current === "page", JSON.stringify(pagFocus2));
  await browser.evaluate("document.querySelector('#pagination button[data-page=\"1\"]').click()");

  // Dialog + sheet: focus trapped inside, Esc closes, focus returns to opener.
  await browser.evaluate("document.querySelector('#dialogBtn').focus(); document.querySelector('#dialogBtn').click()");
  check("dialog opens", await browser.evaluate("document.querySelector('#dialog').open"));
  for (let i = 0; i < 4; i++) await browser.key("Tab", "Tab", 9);
  check("dialog: Tab focus stays inside", await browser.evaluate(
    "document.querySelector('#dialog').contains(document.activeElement)"));
  await browser.key("Tab", "Tab", 9, 8); // Shift+Tab
  check("dialog: Shift+Tab focus stays inside", await browser.evaluate(
    "document.querySelector('#dialog').contains(document.activeElement)"));
  await browser.key("Escape", "Escape", 27);
  check("Esc closes dialog", await browser.evaluate("!document.querySelector('#dialog').open"));
  check("dialog: focus returns to opener", await browser.evaluate(
    "document.activeElement.id === 'dialogBtn'"));
  await browser.evaluate("document.querySelector('#sheetBtn').focus(); document.querySelector('#sheetBtn').click()");
  await new Promise((r) => setTimeout(r, 450));
  check("sheet opens", await browser.evaluate("document.querySelector('#sheet').classList.contains('open')"));
  for (let i = 0; i < 4; i++) await browser.key("Tab", "Tab", 9);
  check("sheet: Tab focus stays inside", await browser.evaluate(
    "document.querySelector('#sheet').contains(document.activeElement)"),
    await browser.evaluate("document.activeElement.id || document.activeElement.tagName"));
  await browser.key("Tab", "Tab", 9, 8); // Shift+Tab
  check("sheet: Shift+Tab focus stays inside", await browser.evaluate(
    "document.querySelector('#sheet').contains(document.activeElement)"));
  await browser.key("Escape", "Escape", 27);
  await new Promise((r) => setTimeout(r, 450));
  check("Esc closes sheet", await browser.evaluate("!document.querySelector('#sheet').classList.contains('open')"));
  check("sheet: focus returns to opener", await browser.evaluate(
    "document.activeElement.id === 'sheetBtn'"));

  // Inputs work: stepper, combo filter, toggle.
  const inputs = await browser.evaluate(`(() => {
    document.querySelector('#qtyPlus').click();
    document.querySelector('#qtyPlus').click();
    const qty = document.querySelector('#qtyOut').textContent;
    const combo = document.querySelector('#combo');
    combo.focus(); combo.value = 'teknisi';
    combo.dispatchEvent(new Event('input', { bubbles: true }));
    const hits = document.querySelectorAll('#comboList button').length;
    return { qty, hits };
  })()`);
  check("stepper increments", inputs.qty === "3", inputs.qty);
  check("combo filters by typing", inputs.hits === 1, String(inputs.hits));

  // Visual regression: desktop + phone against baselines (tolerance 1.5%
  // pixels), authoritative only in the pinned environment: PINNED_OS +
  // pinned Chromium + bundled font. Baselines are never auto-created or
  // auto-updated; a missing baseline fails, and --update-baselines is
  // refused outside that environment so a different OS/renderer can
  // never silently become the new truth.
  const product = await browser.browserVersion();
  let osId = platform();
  try {
    const rel = readFileSync("/etc/os-release", "utf8");
    const id = rel.match(/^ID=(.+)$/m)?.[1].replace(/"/g, "");
    const ver = rel.match(/^VERSION_ID="?([^"\n]+)"?$/m)?.[1];
    if (id && ver) osId = `${id}-${ver}`;
  } catch {}
  const pinned = product.includes(PINNED_CHROMIUM) && osId === PINNED_OS;
  console.log(`browser: ${product} on ${osId}${pinned ? " (pinned environment)" :
    ` (pinned environment is Chromium ${PINNED_CHROMIUM} on ${PINNED_OS})`}`);
  const update = process.argv.includes("--update-baselines");
  if (update && !pinned) {
    check("visual: baseline update refused outside pinned environment", false,
      `${product} on ${osId}; baselines are only made on ${PINNED_OS} with chrome-headless-shell@${PINNED_CHROMIUM}`);
  }
  // Fresh page state for the shots: no toast, filter, or scroll left
  // over from the interaction tests above.
  await browser.evaluate("location.reload()");
  await new Promise((r) => setTimeout(r, 900));
  for (const [name, w, h, mobile] of [["desktop", 1440, 900, false], ["phone", 390, 844, true]]) {
    await browser.setViewport(w, h, mobile);
    await browser.evaluate("scrollTo(0,0)");
    await new Promise((r) => setTimeout(r, 400));
    const shot = await browser.screenshot();
    const basePath = join(root, "tests", "baselines", `${name}.png`);
    if (!existsSync(basePath)) {
      check(`visual ${name}: baseline exists`, false,
        "missing; create it manually in the pinned environment: node tests/run.mjs --update-baselines");
    } else if (update && pinned) {
      writeFileSync(basePath, shot);
      check(`visual ${name}: baseline updated manually in pinned environment`, true);
    } else {
      const ratio = diffRatio(decodePng(shot), decodePng(readFileSync(basePath)));
      if (pinned) {
        check(`visual ${name}: diff ${(ratio * 100).toFixed(2)}% within 1.5%`, ratio <= 0.015);
      } else {
        console.log(`skip visual ${name}: diff ${(ratio * 100).toFixed(2)}% on ${product} / ${osId}; ` +
          `authoritative only in pinned environment ${PINNED_OS} + Chromium ${PINNED_CHROMIUM} (other OS/renderers differ)`);
      }
    }
  }
} finally {
  browser.close();
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
