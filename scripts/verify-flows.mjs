import { chromium } from "playwright-core";

const base = process.argv[2] ?? "http://localhost:3010";
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const results = [];
const errors = [];

function check(name, condition, detail = "") {
  results.push({ name, pass: Boolean(condition), detail });
  if (!condition) errors.push(`${name}${detail ? ` — ${detail}` : ""}`);
}

const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const notFound = new Set();
const watch = (target, prefix = "") => {
  target.on("pageerror", (error) => errors.push(`${prefix}pageerror: ${error.message}`));
  target.on("response", (response) => {
    if (response.status() >= 400) notFound.add(`${response.status()} ${response.url()}`);
  });
};
watch(page);

// 1. Home hero search → inventory results + URL sync
await page.goto(base, { waitUntil: "networkidle" });
const dock = page.locator('form[role="search"]').first();
await dock.locator('input[name="q"]').fill("Prado");
await dock.locator('select[name="collection"]').selectOption("in-stock");
await dock.locator('button[type="submit"]').click();
await page.waitForURL(/\/inventory\?.*q=Prado/);
await page.waitForTimeout(600);
check("hero search routes to inventory", page.url().includes("/inventory?q=Prado&collection=in-stock"), page.url());
const countText = (await page.locator('[aria-live="polite"]').first().innerText()).toLowerCase();
check("hero search returns one match with grammar", countText.replace(/\s+/g, " ").trim() === "1 vehicle matches your view", countText);
const cardsAfterSearch = await page.locator("article").count();
check("hero search shows one listing", cardsAfterSearch === 1, String(cardsAfterSearch));

// 2. Clear filters
await page.getByRole("button", { name: "Clear all filters" }).click();
await page.waitForTimeout(500);
check("clear filters restores seven cars", (await page.locator("article").count()) === 7, String(await page.locator("article").count()));
check("clear filters cleans URL", !page.url().includes("q=") && !page.url().includes("collection="), page.url());

// 3. Collection chip
await page.getByRole("button", { name: /Sourced from China/ }).click();
await page.waitForTimeout(500);
check("china chip shows two cars", (await page.locator("article").count()) === 2, String(await page.locator("article").count()));
check("china chip syncs URL", page.url().includes("collection=china-sourcing"), page.url());

// 4. Empty state + reset
await page.locator("#inventory-search").fill("zzzz");
await page.waitForTimeout(400);
const emptyText = (await page.locator("body").innerText()).toLowerCase();
check("empty state appears", emptyText.includes("nothing matches"), "");
await page.getByRole("button", { name: "Clear filters" }).click();
await page.waitForTimeout(400);
check("empty-state reset restores seven cars", (await page.locator("article").count()) === 7, String(await page.locator("article").count()));

// 5. Private Garage form validation and success
await page.goto(`${base}/private-garage`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Request access/ }).click();
check("private garage empty email shows error", (await page.locator("#private-garage-error").count()) === 1, "");
await page.locator("#private-garage-email").fill("not-an-email");
await page.getByRole("button", { name: /Request access/ }).click();
check("private garage invalid email shows error", (await page.locator("#private-garage-error").count()) === 1, "");
await page.locator("#private-garage-email").fill("ada@example.com");
await page.getByRole("button", { name: /Request access/ }).click();
const success = (await page.getByRole("status").innerText()).toLowerCase();
check("private garage success state", success.includes("on the list"), success);

// 6. Vehicle enquiry form on mobile viewport
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
const phone = await mobile.newPage();
watch(phone, "mobile ");
await phone.goto(`${base}/inventory/2022-mercedes-benz-gle-450`, { waitUntil: "networkidle" });
await phone.locator("#enquire").scrollIntoViewIfNeeded();
await phone.waitForTimeout(500);
await phone.locator('#enquire button[type="submit"]').click();
const enquiryErrors = await phone.locator('#enquire [role="alert"]').allInnerTexts();
check("enquiry empty submit shows two errors", enquiryErrors.length === 2, enquiryErrors.join(" | "));
await phone.locator("#enquiry-name").fill("Ada Obi");
await phone.locator("#enquiry-phone").fill("0803 123 4567");
await phone.locator("#enquiry-action").selectOption({ label: "Book a physical inspection" });
await phone.locator('#enquire button[type="submit"]').click();
const enquirySuccess = (await phone.locator("#enquire [role=status]").innerText()).toLowerCase();
check("enquiry success names the buyer and action", enquirySuccess.includes("noted, ada") && enquirySuccess.includes("book a physical inspection"), enquirySuccess);
await phone.screenshot({ path: "shots/gm-vehicle-390-enquiry.png" });

// 7. Track demo order
await page.goto(`${base}/track`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "View demo order" }).click();
await page.waitForTimeout(300);
check("track demo populates order", (await page.locator("#track-order").inputValue()) === "IAM-00241", "");
check("track demo marks lookup", (await page.locator("text=Demo lookup").count()) > 0, "");
await page.locator("#track-order").fill("");
await page.locator("#track-phone").fill("");
await page.getByRole("button", { name: /Track my order/ }).click();
check("track empty lookup shows error", (await page.locator("#track-error").count()) === 1, "");

// 8. Mobile menu: open, lock scroll, Escape closes, link closes
await phone.goto(`${base}/`, { waitUntil: "networkidle" });
const menuButton = phone.getByRole("button", { name: "Open menu" });
await menuButton.click();
await phone.waitForSelector("#mobile-menu");
check("mobile menu opens", (await phone.locator("#mobile-menu").count()) === 1, "");
check("mobile menu locks body scroll", (await phone.evaluate(() => document.body.style.overflow)) === "hidden", "");
await phone.keyboard.press("Escape");
await phone.waitForTimeout(450);
check("mobile menu closes on Escape", (await phone.locator("#mobile-menu").count()) === 0, "");
check("mobile menu releases body scroll", (await phone.evaluate(() => document.body.style.overflow)) !== "hidden", "");
await phone.getByRole("button", { name: "Open menu" }).click();
await phone.waitForSelector("#mobile-menu");
await phone.locator('#mobile-menu a[href="/about"]').click();
await phone.waitForURL(/\/about$/);
await phone.waitForTimeout(500);
check("mobile menu closes after navigating", (await phone.locator("#mobile-menu").count()) === 0, phone.url());
check("mobile menu button resets after navigating", (await phone.getByRole("button", { name: "Open menu" }).count()) === 1, "");

// 9. Design direction page removed from the public site
await page.goto(base, { waitUntil: "networkidle" });
check("no link to /design on the page", (await page.locator('a[href="/design"]').count()) === 0, String(await page.locator('a[href="/design"]').count()));
const homeText = (await page.locator("body").innerText()).toLowerCase();
check("no 'Design direction' copy on the page", !homeText.includes("design direction"), "");
const designResponse = await page.request.get(`${base}/design`, { maxRedirects: 0 });
check("removed /design route returns 404", designResponse.status() === 404, String(designResponse.status()));
await phone.getByRole("button", { name: "Open menu" }).click();
await phone.waitForSelector("#mobile-menu");
check("mobile menu has no Design direction link", (await phone.locator('#mobile-menu a[href="/design"]').count()) === 0, "");
check("mobile menu lists six links", (await phone.locator("#mobile-menu nav a").count()) === 6, String(await phone.locator("#mobile-menu nav a").count()));

await mobile.close();
await context.close();
await browser.close();

for (const result of results) {
  console.log(`${result.pass ? "PASS" : "FAIL"}  ${result.name}${result.pass ? "" : ` — ${result.detail}`}`);
}
console.log(`\n${results.filter((r) => r.pass).length}/${results.length} checks passed`);
if (errors.length) {
  console.log("\nRuntime errors:");
  for (const error of [...new Set(errors)]) console.log(` - ${error}`);
  process.exitCode = 1;
}
if (notFound.size) {
  console.log("\nRequests with error status:");
  for (const item of notFound) console.log(` - ${item}`);
  process.exitCode = 1;
}
if (results.some((r) => !r.pass)) process.exitCode = 1;
