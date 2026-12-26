"use strict";
/* Node unit tests: node tests/run-tests.js */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const app = require("../app.js");
let pass = 0, fail = 0;
function check(name, fn){
  try{ fn(); pass++; console.log("PASS", name); }
  catch(e){ fail++; console.log("FAIL", name, "-", e.message); }
}

/* pagination */
check("splitPages: scene markers + paragraphs", ()=>{
  const pages = app.splitPages("【場景：海邊】\n第一段文字喺度。第二句都喺度。\n\n【場景：山上】\n另一段。", 70);
  assert.strictEqual(pages[0].scene, "海邊");
  assert.ok(pages.some(p=>p.scene==="山上"));
});
check("splitPages: respects chars-per-page roughly", ()=>{
  const text = Array.from({length:20},(_,i)=>`這是第${i}句話，內容唔長。`).join("");
  const pages = app.splitPages(text, 40);
  assert.ok(pages.length >= 4);
  pages.forEach(p=>assert.ok(p.text.length <= 60, p.text));
});
check("splitPages: long sentence hard-split, nothing lost", ()=>{
  const text = "長".repeat(250);
  const pages = app.splitPages(text, 70);
  assert.strictEqual(pages.map(p=>p.text).join(""), text);
});
check("splitPages: empty input", ()=>assert.deepStrictEqual(app.splitPages("",70),[]));
check("splitPages: dialogue kept", ()=>{
  const pages = app.splitPages("佢講：「我哋走啦！」大家一齊走。", 70);
  assert.ok(pages[0].text.includes("「我哋走啦！」"));
});
check("sample stories paginate in 3 languages", ()=>{
  for(const l of ["zh-Hant","zh-Hans","en"]){
    const pages = app.splitPages(app.SAMPLE[l].text, 70);
    assert.ok(pages.length >= 4, l+" pages="+pages.length);
  }
});

/* i18n completeness */
check("i18n: same keys in zh-Hant/zh-Hans/en", ()=>{
  const base = Object.keys(app.I18N["zh-Hant"]).sort();
  for(const l of ["zh-Hans","en"]) assert.deepStrictEqual(Object.keys(app.I18N[l]).sort(), base, l);
});
check("i18n: no empty strings", ()=>{
  for(const l in app.I18N) for(const k in app.I18N[l]) assert.ok(app.I18N[l][k].trim().length>0, l+"."+k);
});
check("i18n: every data-i18n key in index.html exists", ()=>{
  const html = fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
  const keys = [...html.matchAll(/data-i18n(?:-ph)?="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(keys.length > 40);
  keys.forEach(k=>assert.ok(app.I18N["zh-Hant"][k], "missing "+k));
});

/* styles */
check("styles: exactly 19", ()=>assert.strictEqual(app.STYLES.length, 19));
check("styles: common = 7 incl 3D film", ()=>{
  assert.strictEqual(app.COMMON_STYLE_IDS.length, 7);
  assert.ok(app.COMMON_STYLE_IDS.includes("3d-film"));
  for(const id of ["watercolor","q-cute","anime","ink","photo","starry"]) assert.ok(app.COMMON_STYLE_IDS.includes(id), id);
});
check("styles: trilingual names complete", ()=>{
  app.STYLES.forEach(s=>{ for(const l of ["zh-Hant","zh-Hans","en"]) assert.ok(s.names[l]&&s.names[l].trim(), s.id+" "+l); });
});
check("styles: unique ids, distinct patterns", ()=>{
  assert.strictEqual(new Set(app.STYLES.map(s=>s.id)).size, 19);
  assert.strictEqual(new Set(app.STYLES.map(s=>s.pattern)).size, 19);
});
check("styles: palette/font/border/transition/filter/prompt present", ()=>{
  app.STYLES.forEach(s=>{
    assert.ok(s.palette.bg&&s.palette.ink&&s.palette.accent&&s.palette.panel, s.id);
    assert.ok(s.font&&s.border&&s.transition&&s.filter, s.id);
    assert.ok(s.prompt.length>30, s.id+" prompt");
  });
});
check("styles: 3D prompt is original-IP safe wording", ()=>{
  const s = app.STYLES.find(x=>x.id==="3d-film");
  assert.ok(/original 3D animated-film/.test(s.prompt));
  assert.ok(/warm cinematic/.test(s.prompt) && /depth of field/.test(s.prompt));
});

/* motion / ken burns */
check("motion: auto rotates zoomIn/zoomOut/panL/panR", ()=>{
  assert.deepStrictEqual([0,1,2,3].map(i=>app.motionFor("auto",i,false)), ["zoomIn","zoomOut","panL","panR"]);
});
check("motion: reduce-motion fully disables", ()=>{
  assert.strictEqual(app.motionFor("auto",0,true), "off");
  assert.strictEqual(app.motionFor("zoomIn",0,true), "off");
  assert.deepStrictEqual(app.kenBurnsTransform("off",0.5), {scale:1,dx:0,dy:0});
});
check("kenBurns: zoomIn grows, zoomOut shrinks, pan moves", ()=>{
  assert.ok(app.kenBurnsTransform("zoomIn",1).scale > app.kenBurnsTransform("zoomIn",0).scale);
  assert.ok(app.kenBurnsTransform("zoomOut",1).scale < app.kenBurnsTransform("zoomOut",0).scale);
  assert.notStrictEqual(app.kenBurnsTransform("panL",0).dx, app.kenBurnsTransform("panL",1).dx);
});

/* srt / duration / episodes */
check("SRT: format + monotonic times", ()=>{
  const srt = app.buildSRT([{kind:"cover",text:"標題"},{text:"第一頁文字。"},{text:"第二頁。"}], 0.95);
  assert.ok(/^1\n00:00:00,000 --> /.test(srt));
  assert.ok(srt.includes("標題") && srt.includes("第一頁文字。"));
});
check("duration: recorded audio wins over estimate", ()=>{
  assert.ok(Math.abs(app.pageDuration({text:"短",audioDur:5},0.95)-5.4)<0.01);
  assert.ok(app.estimateSeconds("字".repeat(42),0.95) > 8);
});
check("episodes: auto split + manual breaks", ()=>{
  const pages = Array.from({length:20},()=>({text:"x"}));
  assert.strictEqual(app.suggestEpisodes(pages,16,[]).length, 2);
  assert.strictEqual(app.suggestEpisodes(pages,16,[5,10]).length, 3);
});

/* project export strips keys/media */
check("sanitizeProject: keys always stripped, media optional", ()=>{
  const state = {settings:{title:"T",keys:["secret"]},keys:[{key:"abc"}],bgm:"data:audio",
    pages:[{text:"a",image:"data:img",audio:"data:aud"}]};
  const noMedia = app.sanitizeProject(state,false);
  const json = JSON.stringify(noMedia);
  assert.ok(!json.includes("secret") && !json.includes("abc") && !json.includes("data:"));
  const withMedia = app.sanitizeProject(state,true);
  assert.ok(JSON.stringify(withMedia).includes("data:img"));
  assert.ok(!JSON.stringify(withMedia).includes("abc"));
});

/* docx xml */
check("docxXmlToText: paragraphs + entities", ()=>{
  const xml = "<w:p><w:r><w:t>第一段 &amp; 內容</w:t></w:r></w:p><w:p><w:r><w:t>第二段</w:t></w:r></w:p>";
  assert.strictEqual(app.docxXmlToText(xml), "第一段 & 內容\n\n第二段");
});

/* static files */
check("files: manifest/sw/version/icons exist", ()=>{
  const root = path.join(__dirname,"..");
  for(const f of ["index.html","styles.css","app.js","manifest.webmanifest","sw.js","version.json","LICENSE",
                  "icons/icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-180.png","icons/icon-32.png"])
    assert.ok(fs.existsSync(path.join(root,f)), f);
  const man = JSON.parse(fs.readFileSync(path.join(root,"manifest.webmanifest"),"utf8"));
  assert.strictEqual(man.display,"standalone");
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
