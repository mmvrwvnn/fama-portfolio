import puppeteer from "puppeteer-core";
const OUT = "/downloads/fama-shots";
const URL = "https://mmvrwvnn.github.io/fama-portfolio/";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars"] });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const errors = [];
for (const [name, vp] of [["live-desktop", {width:1440,height:900,deviceScaleFactor:1}], ["live-phone", {width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true}]]) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  page.on("pageerror", e => errors.push(name + " pageerror: " + String(e).slice(0,160)));
  page.on("requestfailed", r => errors.push(name + " failed: " + r.url().slice(0,120)));
  await page.goto(URL, { waitUntil: "load", timeout: 60000 });
  await sleep(3800);
  await page.screenshot({ path: `${OUT}/${name}-hero.png` });
  await page.evaluate(async () => { const s=Math.round(innerHeight*0.55); for(let y=0;y<document.body.scrollHeight;y+=s){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,110));} });
  await sleep(800);
  await page.evaluate(() => window.scrollTo(0,0)); await sleep(600);
  const state = await page.evaluate(() => ({
    title: document.title,
    heroText: document.querySelector("h1")?.textContent,
    sections: [...document.querySelectorAll("section[id]")].map(s => s.id),
    broken: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src.split("/").pop()),
    videoReady: [...document.querySelectorAll("video")].map(v => v.readyState),
    h: document.body.scrollHeight,
  }));
  console.log(name, JSON.stringify(state));
  await page.goto(URL + "work/placeholder-02", { waitUntil: "load", timeout: 60000 });
  await sleep(3000);
  await page.screenshot({ path: `${OUT}/${name}-project.png` });
  const d = await page.evaluate(() => ({ title: document.title, h1: document.querySelector("h1")?.textContent }));
  console.log(name, "detail", JSON.stringify(d));
  await page.close();
}
console.log("errors", JSON.stringify(errors));
await browser.close();
