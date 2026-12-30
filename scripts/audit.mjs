import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3010";
const routes = process.argv.slice(3);
const defaultRoutes = [
  "/",
  "/inventory",
  "/inventory/2022-mercedes-benz-gle-450",
  "/inventory/2024-jac-js6",
  "/sourcing",
  "/about",
  "/how-it-works",
  "/private-garage",
  "/track",
  "/design",
];
const targets = routes.length ? routes : defaultRoutes;
const axeSource = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const results = [];

for (const route of targets) {
  for (const vp of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
  ]) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text().slice(0, 300));
    });
    page.on("pageerror", (err) => consoleErrors.push(`PAGEERROR: ${err.message.slice(0, 300)}`));
    const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(700);
    const metrics = await page.evaluate(() => ({
      title: document.title,
      h1: [...document.querySelectorAll("h1")].map((el) => el.innerText.replace(/\s+/g, " ").trim()),
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      docHeight: document.documentElement.scrollHeight,
    }));
    await page.addScriptTag({ content: axeSource });
    const axe = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"] },
      });
      return result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        samples: v.nodes.slice(0, 4).map((n) => ({
          target: n.target.join(" "),
          html: n.html.slice(0, 140),
          summary: n.failureSummary?.split("\n").slice(0, 2).join(" | "),
        })),
      }));
    });
    results.push({
      route,
      viewport: vp.name,
      status: response?.status(),
      ...metrics,
      consoleErrors,
      axe,
    });
    await context.close();
  }
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
