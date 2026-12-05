// V1.8 audit: cross-browser regression for all released recipes (node demo/regression-all.cjs chromium|webkit)
const pw=require('playwright');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
const engine=process.argv[2]||'chromium';const shots=process.env.CT_SHOTS||'';const root='http://127.0.0.1:8000/demo/';
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'recipes.js'),'utf8'),ctx);const recipes=ctx.window.RECIPES;
const quarantine=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/media-quarantine.json'),'utf8')).items;
const qpaths=new Set(quarantine.map(q=>q.path));
let checks=0,fails=[];const check=(ok,msg)=>{checks++;if(!ok)fails.push(msg)};
(async()=>{const browser=await pw[engine].launch({headless:true});try{
 assert.equal(recipes.length,28);
 for(const q of quarantine){const r=recipes.find(x=>x.id===q.recipe);const st=r.stepDetails[q.step-1];check(st.media&&st.media.status==='quarantined'&&st.media.path===q.path,q.path+' not flagged quarantined in recipes.js');check(fs.existsSync(path.join(__dirname,q.path)),q.path+' original retained for audit')}
 for(const width of [375,430,1280]){
  const c=await browser.newContext({viewport:{width,height:844},hasTouch:width<500});const page=await c.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const r of recipes){
   await page.goto(root+'#recipe/'+r.id);await page.waitForSelector('.method li');
   const approved=r.stepDetails.filter(s=>s.media&&s.media.status==='approved').length;
   check(await page.locator('.method li').count()===r.steps.length,r.id+' steps @'+width);
   const m=await page.evaluate(()=>{const el=document.querySelector('.method');const b=el.getBoundingClientRect();return {w:b.width,vw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth}});
   check(m.sw<=m.vw,r.id+' horizontal overflow @'+width);
   if(width<=430)check(m.w>=m.vw*0.8,r.id+' method column crushed to '+Math.round(m.w)+'px @'+width);
   const srcs=await page.$$eval('.method .stage-photo img',els=>els.map(e=>e.getAttribute('src')));
   check(srcs.length===approved,r.id+' stage photos rendered '+srcs.length+' expected '+approved+' @'+width);
   check(srcs.every(s=>!qpaths.has(s)),r.id+' quarantined photo rendered @'+width);
   if(width===1280){await page.evaluate(async()=>{for(const i of document.querySelectorAll('.method .stage-photo img')){i.loading='eager';i.scrollIntoView();await new Promise(res=>i.complete?res():(i.onload=i.onerror=res))}});
    const broken=await page.$$eval('.method .stage-photo img',els=>els.filter(e=>!e.naturalWidth).map(e=>e.src));check(broken.length===0,r.id+' broken stage images '+broken.join(','));}
   if(shots&&(r.id==='choc-chip'||r.id==='tacos'))await page.screenshot({path:path.join(shots,engine+'-recipe-'+r.id+'-'+width+'.png'),fullPage:false});
   await page.goto(root+'#cook/'+r.id);await page.waitForSelector('.cook-step .checkpoint');
   const d=await page.evaluate(()=>{const btns=[...document.querySelectorAll('.cook-dock button')].map(b=>b.getBoundingClientRect());return {minH:Math.min(...btns.map(b=>b.height)),minW:Math.min(...btns.map(b=>b.width)),sw:document.documentElement.scrollWidth,vw:document.documentElement.clientWidth}});
   check(d.minH>=44&&d.minW>=44,r.id+' cook control tap target '+d.minW+'x'+d.minH+' @'+width);check(d.sw<=d.vw,r.id+' cook overflow @'+width);
   await page.evaluate(()=>{const m=document.querySelector('main');m.scrollTop=m.scrollHeight;window.scrollTo(0,document.documentElement.scrollHeight)});await page.waitForTimeout(50);
   const last=await page.evaluate(()=>{const dock=document.querySelector('.cook-dock');const kids=[...document.querySelectorAll('.cook > *')].filter(e=>e!==dock&&e.tagName!=='DIALOG');return {pos:getComputedStyle(dock).position,lastBottom:Math.max(...kids.map(e=>e.getBoundingClientRect().bottom)),dockTop:dock.getBoundingClientRect().top}});
   if(last.pos==='fixed'||last.pos==='sticky')check(last.lastBottom<=last.dockTop+1,r.id+' content hidden under cook dock by '+Math.round(last.lastBottom-last.dockTop)+'px @'+width);
   if(shots&&r.id==='choc-chip'){await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(shots,engine+'-cook-'+r.id+'-'+width+'.png')});}
  }
  // persistence: save, kitchen ingredients checks, three timers across two recipes, reload
  await page.goto(root+'#recipe/tacos');await page.waitForSelector('[data-save]');await page.locator('.action-row [data-save]').first().click();
  await page.locator('[data-ingredient]').nth(1).check();
  await page.goto(root+'#cook/tacos');await page.waitForSelector('#timer-label');
  for(const [l,mn] of [['Corn',6],['Steak',4]]){await page.fill('#timer-label',l);await page.fill('#mins',String(mn));await page.locator('[data-timer="start"]').click();}
  await page.locator('[data-step="next"]').click();
  await page.goto(root+'#cook/katsu');await page.waitForSelector('#timer-label');await page.fill('#timer-label','Rice');await page.fill('#mins','20');await page.locator('[data-timer="start"]').click();
  await page.reload();await page.waitForSelector('[data-clock]');check(await page.locator('[data-clock]').count()===1,'katsu timers isolated @'+width);
  await page.goto(root+'#cook/tacos');await page.waitForSelector('[data-clock]');check(await page.locator('[data-clock]').count()===2,'tacos two timers persist @'+width);
  check(/2 of/i.test(await page.locator('.cook .section-head .subline').innerText()),'tacos step persists @'+width);
  await page.goto(root+'#saved');await page.waitForSelector('.recipe');check(await page.locator('.recipe').filter({hasText:'chimichurri'}).count()===1,'saved persists @'+width);
  await page.goto(root+'#recipe/tacos');await page.waitForSelector('[data-ingredient]');check(await page.locator('[data-ingredient]').nth(1).isChecked(),'ingredient check persists @'+width);
  check(errors.length===0,'page errors @'+width+': '+errors.join('|'));await c.close();
 }
 for(const r of recipes){check(fs.existsSync(path.join(__dirname,'pdfs',r.id+'.pdf')),r.id+' pdf missing')}
}finally{await browser.close()}
console.log(engine+': '+(checks-fails.length)+'/'+checks+' checks passed');if(fails.length){console.log('FAILURES ('+fails.length+'):\n - '+[...new Set(fails)].join('\n - '));process.exit(1)}})().catch(e=>{console.error(e);process.exit(2)});
