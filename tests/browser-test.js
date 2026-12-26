"use strict";
/* Headless Chromium test via CDP (no deps; Node >=22 global WebSocket/fetch).
   Serves the app, runs ?autotest=1 (sample -> paginate -> preview -> real
   MediaRecorder export with injected narration tone), screenshots at
   phone/iPad/desktop, checks overflow + style grid + docx parse + filter. */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = path.join(__dirname, "..");
const CHROME = process.env.CHROME || path.join(process.env.HOME,
  ".cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell");
const MIME = {".html":"text/html",".css":"text/css",".js":"text/javascript",".json":"application/json",
  ".webmanifest":"application/manifest+json",".png":"image/png",".svg":"image/svg+xml",".wav":"audio/wav",".docx":"application/octet-stream"};

const server = http.createServer((req,res)=>{
  const url = new URL(req.url, "http://x");
  if(url.pathname === "/__test_upload" && req.method === "POST"){
    const name = path.basename(url.searchParams.get("name")||"test-export.webm");
    const chunks=[]; req.on("data",c=>chunks.push(c));
    req.on("end",()=>{ fs.writeFileSync(path.join(__dirname,name),Buffer.concat(chunks));
      res.writeHead(200); res.end("ok"); });
    return;
  }
  let p = decodeURIComponent(url.pathname); if(p==="/") p="/index.html";
  const file = path.join(ROOT,p);
  if(!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()){
    res.writeHead(404); res.end("nf"); return;
  }
  res.writeHead(200,{"Content-Type":MIME[path.extname(file)]||"application/octet-stream"});
  fs.createReadStream(file).pipe(res);
});

function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

async function main(){
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  const chrome = spawn(CHROME,["--headless","--disable-gpu","--no-sandbox",
    "--remote-debugging-port=0","--autoplay-policy=no-user-gesture-required",
    "--use-fake-ui-for-media-stream","about:blank"],{stdio:["ignore","pipe","pipe"]});
  let wsUrl = null;
  chrome.stderr.on("data",d=>{
    const m = String(d).match(/DevTools listening on (ws:\/\/\S+)/);
    if(m) wsUrl = m[1];
  });
  for(let i=0;i<50 && !wsUrl;i++) await sleep(200);
  if(!wsUrl) throw new Error("chrome devtools ws not found");
  /* get page target */
  const host = wsUrl.match(/ws:\/\/([^/]+)/)[1];
  const targets = await (await fetch(`http://${host}/json/list`)).json();
  const page = targets.find(t=>t.type==="page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ ws.onopen=res; ws.onerror=rej; });
  let id=0; const pending=new Map();
  ws.onmessage = ev=>{
    const msg = JSON.parse(ev.data);
    if(msg.id && pending.has(msg.id)){ pending.get(msg.id)(msg); pending.delete(msg.id); }
  };
  const send=(method,params={})=>new Promise(res=>{ const i=++id; pending.set(i,res);
    ws.send(JSON.stringify({id:i,method,params})); });
  const evaluate=async expr=>{
    const r = await send("Runtime.evaluate",{expression:expr,awaitPromise:true,returnByValue:true});
    if(r.result && r.result.exceptionDetails)
      throw new Error("eval: "+JSON.stringify(r.result.exceptionDetails).slice(0,400));
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  await send("Page.enable"); await send("Runtime.enable");
  const results = {};
  async function shot(name,w,h,expr){
    await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<600});
    await sleep(450);
    if(expr) await evaluate(expr);
    await sleep(350);
    const r = await send("Page.captureScreenshot",{format:"png"});
    fs.writeFileSync(path.join(ROOT,"screenshots",name),Buffer.from(r.result.data,"base64"));
    results[name] = await evaluate("({iw:innerWidth,sw:document.documentElement.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth+1})");
  }

  /* 1. autotest: sample -> paginate -> preview -> export */
  await send("Page.navigate",{url:base+"/?autotest=1"});
  let auto=null;
  for(let i=0;i<80;i++){ await sleep(500);
    const title = await evaluate("document.title");
    if(title==="AUTOTEST-DONE"){ auto = JSON.parse(await evaluate("document.getElementById('autotest-result').textContent")); break; }
  }
  results.autotest = auto;

  /* 2. fresh page for UI checks + screenshots */
  await send("Page.navigate",{url:base+"/"});
  await sleep(1200);
  results.simpleStyles = await evaluate("document.querySelectorAll('.style-card').length");
  await evaluate("document.getElementById('sampleBtn').click(); document.getElementById('paginateBtn').click();");
  await sleep(600);
  results.pages = await evaluate("window.__SB.state.pages.length");
  await shot("phone-390-input.png",390,844,"window.__SB.switchTab('input')");
  await shot("phone-390-preview.png",390,844,"window.__SB.switchTab('preview'); window.__SB.gotoPage(1)");
  await shot("ipad-820-settings.png",820,1180,"window.__SB.switchTab('settings')");
  await shot("desktop-1280-pages.png",1280,800,"window.__SB.switchTab('pages')");
  /* advanced: all 19 styles */
  await evaluate("document.getElementById('modeBtn').click(); window.__SB.switchTab('settings');");
  await sleep(600);
  results.advancedStyles = await evaluate("document.querySelectorAll('.style-card').length");
  await shot("desktop-1280-styles19.png",1280,900,"document.getElementById('styleGrid').scrollIntoView()");
  /* filter + per-page style draw must not throw */
  results.filterDraw = await evaluate(`(async()=>{
    const c=document.createElement('canvas'); c.width=640;c.height=360;
    const imgC=document.createElement('canvas'); imgC.width=64;imgC.height=64;
    const ix=imgC.getContext('2d'); ix.fillStyle='#c96'; ix.fillRect(0,0,64,64);
    const pg={text:'濾鏡測試頁',image:imgC.toDataURL(),styleId:'retro-hk'};
    await new Promise(r=>setTimeout(r,300));
    window.__SB.drawPage(c.getContext('2d'),640,360,pg,1,0.5);
    window.__SB.state.settings.applyFilter=false;
    window.__SB.drawPage(c.getContext('2d'),640,360,pg,1,0.5);
    window.__SB.state.settings.applyFilter=true;
    return 'ok';
  })()`);
  /* docx parse in browser */
  results.docx = await evaluate(`(async()=>{
    const blob=await (await fetch('tests/sample.docx')).blob();
    return await window.__SB.readDocx(new File([blob],'sample.docx'));
  })()`);
  /* language switch */
  results.langEn = await evaluate(`(()=>{ const s=document.getElementById('langSel');
    s.value='en'; s.dispatchEvent(new Event('change'));
    return document.querySelector('[data-i18n="navInput"]').textContent; })()`);
  results.langHans = await evaluate(`(()=>{ const s=document.getElementById('langSel');
    s.value='zh-Hans'; s.dispatchEvent(new Event('change'));
    return document.querySelector('[data-i18n="navInput"]').textContent; })()`);

  console.log(JSON.stringify(results,null,2));
  const ok = auto && !auto.error && auto.uploaded && auto.bytes>10000
    && results.simpleStyles===7 && results.advancedStyles===19
    && results.pages>=6 && results.filterDraw==="ok"
    && /Docx/.test(results.docx||"")
    && Object.values(results).every(v=>!v||typeof v!=="object"||v.overflow!==true);
  console.log(ok ? "BROWSER-TEST PASS" : "BROWSER-TEST FAIL");
  ws.close(); chrome.kill(); server.close();
  process.exit(ok?0:1);
}
main().catch(e=>{ console.error(e); process.exit(1); });
