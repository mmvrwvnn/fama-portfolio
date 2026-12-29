import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars"] });
const errors = [];
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
page.on("console", m => { if (m.type() === "error") errors.push("console: " + m.text().slice(0,200)); });
page.on("pageerror", e => errors.push("pageerror: " + String(e).slice(0,200)));
page.on("requestfailed", r => errors.push("requestfailed: " + r.url().slice(0,120)));
await page.goto("http://localhost:4173/", { waitUntil: "load", timeout: 60000 });
await new Promise(r => setTimeout(r, 3500));
await page.evaluate(async () => { const s=Math.round(innerHeight*0.6); for(let y=0;y<document.body.scrollHeight;y+=s){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,110));} });
await new Promise(r => setTimeout(r, 1200));
const info = await page.evaluate(() => ({
  videos: [...document.querySelectorAll("video")].map(v => ({ src: (v.currentSrc||"").split("/").pop(), ready: v.readyState, paused: v.paused })),
  images: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src.split("/").pop()),
  height: document.body.scrollHeight,
}));
await page.goto("http://localhost:4173/work/placeholder-01", { waitUntil: "load", timeout: 60000 });
await new Promise(r => setTimeout(r, 3000));
const detail = await page.evaluate(() => ({ title: document.title, h1: document.querySelector("h1")?.textContent }));
console.log(JSON.stringify({ errors, info, detail }, null, 1));
await browser.close();
