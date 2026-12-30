import puppeteer from "puppeteer-core";
const OUT = "/downloads/fama-v2";
const BASE = "https://mmvrwvnn.github.io/fama-portfolio";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars"] });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const errors = [];
const targets = [
  ["home", "/"],
  ["work", "/work"],
  ["category", "/work/category/media-production"],
  ["project", "/work/placeholder-03"],
];
for (const [name, vp] of [["desktop", {width:1440,height:900,deviceScaleFactor:1}], ["phone", {width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true}]]) {
  for (const [label, path] of targets) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    page.on("pageerror", e => errors.push(`${name}/${label}: ${String(e).slice(0,120)}`));
    await page.goto(BASE + path + "?v=" + Date.now(), { waitUntil: "load", timeout: 60000 });
    await sleep(3200);
    await page.evaluate(async () => { const s=Math.round(innerHeight*0.62); for(let y=0;y<document.body.scrollHeight;y+=s){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,90));} window.scrollTo(0,0); await new Promise(r=>setTimeout(r,400)); });
    await sleep(500);
    await page.screenshot({ path: `${OUT}/${name}-${label}.png` });
    if (name === "desktop") {
      const s = await page.evaluate(() => ({ title: document.title, h1: document.querySelector("h1")?.textContent?.slice(0,32), cats: [...document.querySelectorAll('a[href*="/work/category/"]')].map(a=>a.getAttribute("href")).slice(0,4), broken: [...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src.split("/").pop()) }));
      console.log(label, JSON.stringify(s));
    }
    await page.close();
  }
}
console.log("errors", JSON.stringify(errors));
await browser.close();
