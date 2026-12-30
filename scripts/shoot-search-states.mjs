import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3010";
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
mkdirSync("shots", { recursive: true });
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

async function shoot(label, width, height, focusSelector, clipName) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  const form = page.locator('form[role="search"]').first();
  if (focusSelector) {
    await form.locator(focusSelector).focus();
    await page.waitForTimeout(250);
  }
  const box = await form.boundingBox();
  if (!box) throw new Error("search form not found");
  const pad = 24;
  const clip = {
    x: Math.max(0, box.x - pad),
    y: Math.max(0, box.y - pad),
    width: Math.min(width - Math.max(0, box.x - pad), box.width + pad * 2),
    height: box.height + pad * 2 + 44,
  };
  await page.screenshot({ path: `shots/${clipName}.png`, clip });
  console.log(label, JSON.stringify(clip));
  await context.close();
}

await shoot("desktop input", 1440, 900, 'input[name="q"]', "search-focus-desktop-input");
await shoot("desktop select", 1440, 900, 'select[name="collection"]', "search-focus-desktop-select");
await shoot("desktop button", 1440, 900, 'button[type="submit"]', "search-focus-desktop-button");
await shoot("desktop idle", 1440, 900, null, "search-focus-desktop-idle");
await shoot("mobile input", 390, 844, 'input[name="q"]', "search-focus-mobile-input");
await shoot("mobile select", 390, 844, 'select[name="collection"]', "search-focus-mobile-select");

await browser.close();
