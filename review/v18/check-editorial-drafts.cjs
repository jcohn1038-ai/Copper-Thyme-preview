const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'recipes.js'),'utf8'),ctx);
const released=ctx.window.RECIPES,drafts=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/italian-collection-drafts.json'),'utf8'));
assert.deepEqual(drafts,[]);
const ids=['aglio-e-olio','pomodoro-pasta','bruschetta-pomodoro','caprese','risotto-funghi','chicken-piccata','cacio-e-pepe','tagliatelle-ragu'];
assert.equal(released.length,28);
for(const id of ids){
  const r=released.find(x=>x.id===id);
  assert.ok(r,id);
  assert.equal(r.version,1);
  assert.match(r.status,/Not personally kitchen-tested/);
  assert.equal(r.media.hero.status,'approved');
  assert.ok(r.stepDetails.filter(s=>s.media&&s.media.status==='approved').length>=2,id+' stages');
  assert.equal(r.ingredientGroups.flatMap(g=>g.items).join('|'),r.ingredients.join('|'));
  assert.equal(r.steps.length,r.stepDetails.length);
}
assert.equal(released.find(r=>r.id==='chicken-piccata').cuisine,'Italian-American');
assert.equal(released.filter(r=>ids.includes(r.id)&&r.cuisine==='Italian').length,7);
console.log('PASS: 8 Italian-collection recipes integrated; draft file is empty; piccata stays Italian-American.');
