import {chromium} from "@playwright/test";
import {mkdir, writeFile} from "node:fs/promises";

const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:4173";
const executablePath = `${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-1193/chrome-mac/headless_shell`;
const cases = [
  {name: "mobile-320", width: 320, height: 740, path: "/"},
  {name: "mobile-375-es", width: 375, height: 812, path: "/es"},
  {name: "mobile-414-support", width: 414, height: 896, path: "/support"},
  {name: "tablet-768-fr-privacy", width: 768, height: 1024, path: "/fr/privacy"},
  {name: "desktop-1440", width: 1440, height: 1000, path: "/"}
];

await mkdir("artifacts/qa", {recursive: true});
const browser = await chromium.launch({headless: true, executablePath});
const results = [];

for (const testCase of cases) {
  const context = await browser.newContext({
    viewport: {width: testCase.width, height: testCase.height},
    colorScheme: testCase.name.includes("desktop") || testCase.name.includes("privacy") ? "dark" : "light",
    reducedMotion: "reduce"
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  await page.goto(`${baseUrl}${testCase.path}`, {waitUntil: "networkidle"});

  const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < totalHeight; y += Math.max(400, testCase.height - 120)) {
    await page.evaluate((top) => window.scrollTo({top, behavior: "instant"}), y);
    await page.waitForTimeout(40);
  }
  await page.evaluate(() => window.scrollTo({top: 0, behavior: "instant"}));
  await page.waitForTimeout(80);

  const inspection = await page.evaluate(() => ({
    url: location.href,
    title: document.title,
    lang: document.documentElement.lang,
    horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
    mainHeading: document.querySelector("h1")?.textContent?.trim() ?? "",
    brokenImages: Array.from(document.images)
      .filter((image) => !image.complete || image.naturalWidth === 0)
      .map((image) => image.currentSrc || image.src),
    unlabeledImages: Array.from(document.images)
      .filter((image) => image.getAttribute("alt") === null)
      .map((image) => image.currentSrc || image.src)
  }));

  await page.screenshot({path: `artifacts/qa/${testCase.name}.png`, fullPage: true});
  results.push({...testCase, ...inspection, consoleErrors});
  await context.close();
}

const interactionContext = await browser.newContext({viewport: {width: 375, height: 812}, colorScheme: "light"});
const interactionPage = await interactionContext.newPage();
await interactionPage.goto(`${baseUrl}/support`, {waitUntil: "networkidle"});
await interactionPage.getByRole("button", {name: /Does Stedivo create an account/i}).click();
const faqExpanded = await interactionPage.getByRole("button", {name: /Does Stedivo create an account/i}).getAttribute("aria-expanded");
await interactionPage.getByRole("button", {name: /Use dark appearance/i}).click();
const themeClass = await interactionPage.locator("html").getAttribute("class");
await interactionPage.getByRole("link", {name: "ES", exact: true}).first().click();
await interactionPage.waitForLoadState("networkidle");
const languageUrl = interactionPage.url();
await interactionPage.keyboard.press("Tab");
const focusVisible = await interactionPage.evaluate(() => {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) return false;
  const style = getComputedStyle(active);
  return style.outlineStyle !== "none" || style.boxShadow !== "none";
});
results.push({name: "interactions", faqExpanded, themeClass, languageUrl, focusVisible});
await interactionContext.close();

await browser.close();
await writeFile("artifacts/browser-qa.json", JSON.stringify({baseUrl, checkedAt: new Date().toISOString(), results}, null, 2));

const failures = results.filter((result) =>
  result.horizontalOverflow ||
  result.brokenImages?.length ||
  result.unlabeledImages?.length ||
  result.consoleErrors?.length ||
  result.faqExpanded === "false" ||
  (result.name === "interactions" && (!result.themeClass?.includes("dark") || !result.languageUrl?.includes("/es") || !result.focusVisible))
);

if (failures.length) {
  console.error(JSON.stringify({status: "failed", failures}, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({status: "passed", cases: results.length}, null, 2));
