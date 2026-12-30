import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3010";
const routes = process.argv.slice(3);
const targets = routes.length
  ? routes
  : ["/", "/inventory", "/inventory/2024-jac-js6", "/sourcing", "/about", "/how-it-works", "/private-garage", "/track", "/design"];
const axeSource = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
const seen = new Map();

for (const route of targets) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.addScriptTag({ content: axeSource });
  const nodes = await page.evaluate(async () => {
    const result = await window.axe.run(document, { runOnly: ["color-contrast"] });
    const out = [];
    for (const v of result.violations) {
      for (const n of v.nodes) {
        const el = document.querySelector(n.target[0]);
        out.push({
          route: location.pathname,
          tag: el?.tagName.toLowerCase(),
          cls: el?.className?.toString().slice(0, 220),
          text: (el?.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 50),
          summary: n.any?.[0]?.message ?? "",
        });
      }
    }
    return out;
  });
  for (const n of nodes) {
    const key = `${n.cls} :: ${n.summary}`;
    if (!seen.has(key)) seen.set(key, { ...n, count: 0, routes: new Set() });
    const e = seen.get(key);
    e.count++;
    e.routes.add(route);
  }
  await context.close();
}
await browser.close();

for (const e of seen.values()) {
  console.log(`\n${e.count}x [${[...e.routes].join(", ")}]`);
  console.log(`  <${e.tag}> "${e.text}"`);
  console.log(`  class: ${e.cls}`);
  console.log(`  ${e.summary.slice(0, 190)}`);
}
