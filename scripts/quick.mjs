import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu"] });
const p = await b.newPage();
const errs = [];
p.on("pageerror", e => errs.push("pageerror " + String(e).slice(0,160)));
p.on("console", m => { if (m.type() === "error") errs.push("console " + m.text().slice(0,160)); });
for (const path of ["/", "/work", "/work/category/media-production", "/work/placeholder-03", "/work/category/nope"]) {
  await p.goto("http://localhost:4173" + path, { waitUntil: "load", timeout: 30000 });
  await new Promise(r => setTimeout(r, 2200));
  const s = await p.evaluate(() => ({ url: location.pathname, title: document.title, h1: document.querySelector("h1")?.textContent?.slice(0,30), h2: [...document.querySelectorAll("h2")].slice(0,3).map(x=>x.textContent.slice(0,24)) }));
  console.log(path, JSON.stringify(s));
}
console.log("errors", JSON.stringify(errs));
await b.close();
