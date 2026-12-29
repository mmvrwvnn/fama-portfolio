import puppeteer from "puppeteer-core";
const OUT = "/downloads/fama-shots";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=1"] });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
for (const [name, vp] of [["desktop", {width:1440,height:900,deviceScaleFactor:1}], ["phone", {width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true}]]) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  await page.goto("http://localhost:4173/work/placeholder-03", { waitUntil: "load", timeout: 60000 });
  await sleep(3200);
  await page.evaluate(async () => { const step=Math.round(innerHeight*0.6); for(let y=0;y<document.body.scrollHeight;y+=step){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,120));} window.scrollTo(0,0); await new Promise(r=>setTimeout(r,400)); });
  await page.screenshot({ path: `${OUT}/${name}-project-detail.png` });
  console.log("shot", name, "project-detail");
  await page.close();
}
await browser.close();
