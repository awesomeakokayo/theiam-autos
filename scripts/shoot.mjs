import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import path from "node:path";

const [, , url = "http://localhost:3010", out = "shots/home", width = "1440", height = "900", mode = "viewport"] = process.argv;
const w = Number(width);
const h = Number(height);
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";

mkdirSync(path.dirname(out), { recursive: true });
const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);

if (mode === "full") {
  await page.screenshot({ path: `${out}.jpg`, fullPage: true, type: "jpeg", quality: 80 });
} else if (mode === "walk") {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.floor(h * 0.7)) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(180);
  }
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${out}.jpg`, fullPage: true, type: "jpeg", quality: 80 });
} else if (mode.startsWith("scroll=")) {
  const y = Number(mode.split("=")[1]);
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}.jpg`, type: "jpeg", quality: 82 });
} else if (mode.startsWith("#")) {
  const el = page.locator(mode).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await el.screenshot({ path: `${out}.jpg`, type: "jpeg", quality: 82 });
} else {
  await page.screenshot({ path: `${out}.jpg`, type: "jpeg", quality: 82 });
}

const heightDoc = await page.evaluate(() => document.documentElement.scrollHeight);
const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
console.log(JSON.stringify({ out: `${out}.jpg`, url: page.url(), title: await page.title(), width: w, height: h, mode, docHeight: heightDoc, overflow }));
await browser.close();
