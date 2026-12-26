// Minimal Chrome DevTools Protocol client: no dependencies.
// Finds Chrome from CHROME_BIN, common paths, or a Playwright cache.
import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium", "/usr/bin/chromium-browser",
  ].filter(Boolean);
  for (const c of candidates) if (existsSync(c)) return c;
  const cache = join(homedir(), ".cache", "ms-playwright");
  if (existsSync(cache)) {
    for (const dir of readdirSync(cache)) {
      for (const rel of [
        "chrome-headless-shell-linux64/chrome-headless-shell",
        "chrome-linux/chrome",
      ]) {
        const p = join(cache, dir, rel);
        if (existsSync(p)) return p;
      }
    }
  }
  throw new Error("Chrome not found. Set CHROME_BIN to a Chrome/Chromium binary.");
}

export async function launch(url) {
  const chrome = findChrome();
  const port = 9300 + Math.floor(Math.random() * 500);
  const proc = spawn(chrome, [
    "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars=false",
    `--remote-debugging-port=${port}`, "--remote-debugging-address=127.0.0.1",
    "about:blank",
  ], { stdio: "ignore" });
  let wsUrl;
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
      const target = await res.json();
      wsUrl = target.webSocketDebuggerUrl;
      if (wsUrl) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  if (!wsUrl) { proc.kill(); throw new Error("Chrome DevTools endpoint did not start"); }
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (msg) => {
    const data = JSON.parse(msg.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(new Error(JSON.stringify(data.error)));
      else resolve(data.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url });
  await new Promise((r) => setTimeout(r, 900));
  const evaluate = async (expression) => {
    const res = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.text + " " + (res.exceptionDetails.exception?.description || ""));
    return res.result.value;
  };
  const key = async (keyName, code, vk, modifiers = 0) => {
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: keyName, code, windowsVirtualKeyCode: vk, modifiers });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: keyName, code, windowsVirtualKeyCode: vk, modifiers });
    await new Promise((r) => setTimeout(r, 120));
  };
  const browserVersion = async () => (await send("Browser.getVersion")).product;
  const screenshot = async () => {
    const res = await send("Page.captureScreenshot", { format: "png" });
    return Buffer.from(res.data, "base64");
  };
  const setViewport = async (width, height, mobile = false) => {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    await new Promise((r) => setTimeout(r, 350));
  };
  const close = () => { try { ws.close(); } catch {} proc.kill(); };
  return { send, evaluate, key, screenshot, setViewport, browserVersion, close };
}
