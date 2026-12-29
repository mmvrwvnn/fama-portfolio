// Local visual check: renders the built site in headless Chrome and captures
// desktop + phone screenshots of each section into /downloads.
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const URL = process.env.SHOT_URL || "http://localhost:4173/";
const OUT = process.env.SHOT_OUT || "/downloads/fama-shots";
const ONLY = process.env.SHOT_ONLY || "";

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--font-render-hinting=none"],
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 130));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

async function capture(name, { width, height, dsf = 1, mobile = false }) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: dsf, isMobile: mobile, hasTouch: mobile });
  await page.goto(URL, { waitUntil: "load", timeout: 60000 });
  await sleep(3200); // preloader + hero entrance
  await scrollThrough(page);
  await sleep(600);

  const shots = [
    ["hero", 0],
    ["work", "#work"],
    ["studio", "#studio"],
    ["services", "#services"],
    ["behind", "#behind"],
    ["contact", "#contact"],
  ];

  for (const [label, target] of shots) {
    if (ONLY && !ONLY.split(",").includes(label)) continue;
    if (target === 0) {
      await page.evaluate(() => window.scrollTo(0, 0));
    } else {
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
      }, target);
    }
    await sleep(1100);
    await page.screenshot({ path: `${OUT}/${name}-${label}.png` });
    console.log(`shot ${name}-${label}`);
  }

  if (!ONLY || ONLY.includes("full")) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(500);
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
    console.log(`shot ${name}-full`);
  }

  await page.close();
}

await capture("desktop", { width: 1440, height: 900 });
await capture("phone", { width: 390, height: 844, dsf: 2, mobile: true });

await browser.close();
console.log("done");
