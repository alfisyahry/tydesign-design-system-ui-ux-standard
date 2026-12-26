// Regenerate assets/*.png from the interactive gallery.
// Run: node tools/screenshots.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launch } from "../tests/cdp.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const url = pathToFileURL(join(root, "examples", "index.html")).href;
const browser = await launch(url);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function shot(name) {
  await wait(450);
  writeFileSync(join(root, "assets", name), await browser.screenshot());
  console.log("assets/" + name);
}
async function go(id) {
  await browser.evaluate(`(() => {
    const el = document.querySelector('${id}');
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - 76, behavior: 'instant' });
  })()`);
  await wait(350);
}
try {
  await browser.setViewport(1440, 900, false);
  await browser.evaluate("scrollTo(0,0)");
  await shot("desktop.png");
  await go("#pilihan"); await shot("inputs.png");
  await browser.evaluate(`(() => {
    document.querySelector('#demoForm').requestSubmit();
    document.querySelector('#form').scrollIntoView();
  })()`);
  await shot("form.png");
  await go("#tabel"); await shot("sticky.png");
  await browser.evaluate("document.querySelector('#sheetBtn').click()");
  await shot("sheet.png");
  await browser.evaluate("document.querySelector('#sheetClose').click()");
  await browser.setViewport(1440, 720, false);
  await go("#keadaan"); await shot("states.png");
  await browser.setViewport(1440, 900, false);
  await go("#lapisan"); await shot("collapse.png");
  await browser.setViewport(390, 844, true);
  await browser.evaluate("scrollTo(0,0)");
  await shot("phone.png");
  await browser.evaluate("document.querySelector('#splash').classList.add('show')");
  await shot("splash.png");
} finally {
  browser.close();
}
