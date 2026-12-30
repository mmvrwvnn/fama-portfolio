import puppeteer from "puppeteer-core";
const OUT = "/downloads/fama-v2";
const BASE = process.env.BASE_URL || "http://localhost:4173";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars"] });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const errors = [];
const pages = [
  ["home", "/"],
  ["work", "/work"],
  ["category", "/work/category/media-production"],
  ["project", "/work/placeholder-03"],
];
for (const [name, vp] of [["desktop", {width:1440,height:900,deviceScaleFactor:1}], ["phone", {width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true}]]) {
  for (const [label, path] of pages) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    page.on("pageerror", e => errors.push(`${name}/${label} pageerror: ${String(e).slice(0,140)}`));
    page.on("requestfailed", r => errors.push(`${name}/${label} failed: ${r.url().slice(0,100)}`));
    await page.goto(BASE + path, { waitUntil: "load", timeout: 60000 });
    await sleep(3400);
    await page.evaluate(async () => { const s=Math.round(innerHeight*0.6); for(let y=0;y<document.body.scrollHeight;y+=s){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,100));} });
    await sleep(700);
    if (label === "home") {
      await page.evaluate(() => { const el = document.querySelector("#work"); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40); });
      await sleep(900);
    } else {
      await page.evaluate(() => window.scrollTo(0,0));
      await sleep(700);
    }
    await page.screenshot({ path: `${OUT}/${name}-${label}.png` });
    if (name === "desktop") {
      const state = await page.evaluate(() => ({
        title: document.title,
        h1: document.querySelector("h1")?.textContent?.slice(0, 40),
        h2s: [...document.querySelectorAll("h2")].slice(0, 6).map(h => h.textContent.slice(0, 34)),
        broken: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src.split("/").pop()),
        links: [...document.querySelectorAll('a[href*="/work"]')].slice(0, 8).map(a => a.getAttribute("href")),
      }));
      console.log(label, JSON.stringify(state));
    }
    await page.close();
  }
}
console.log("errors", JSON.stringify(errors));
await browser.close();
