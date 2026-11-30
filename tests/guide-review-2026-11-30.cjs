const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),app=read('site/app.js');
const data=['catalogue','guides','creature-info','taming-data','taming-calculator'].map(n=>read('site/'+n+'.js')).join('\n');
const routing=app.slice(app.indexOf('function creatureProfileReply'),app.indexOf("document.querySelectorAll('[data-question]')"));
const method=app.split('\n').find(l=>l.startsWith('function methodLabel('));
vm.runInNewContext(data+"\nlet reply,chatTarget,currentTab='plan',state={rate:1};function say(t){reply=t;}function planningEstimate(){return null;}\n"+routing+'\n'+method+`
assert.deepEqual([creatureCatalogue.length,Object.keys(tamingGuides).length,Object.keys(creatureInfo).length,Object.keys(generalHabitats).length,Object.keys(aberrationHabitats).length],[203,203,196,203,41]);
for(const name of ['Tapejara']){
 chatTarget=name;const g=tamingGuides[name];assert.equal(g.method,'knockout');assert.equal(g.checked,'2026-11-30');
 ask('How do I tame it?');assert.ok(reply.includes(g.overview));assert.ok(reply.includes(g.steps[0]));assert.ok(reply.includes(g.tips));assert.ok(!/https:|References for|youtube/i.test(reply));
 ask('What food do I need?');assert.equal(reply,g.food);assert.ok(reply.includes('Superior Kibble'));
 ask('What should I bring?');assert.equal(reply,g.preparation);
 ask('Habitat?');assert.ok(reply.startsWith(generalHabitats[name]));assert.ok(reply.includes('vary by map'));assert.ok(!/https:|References for|youtube/i.test(reply));
 assert.ok(!aberrationHabitats[name]);
}
assert.ok(tamingGuides.Tapejara.specialAction.includes('flee'));assert.ok(tamingGuides.Tapejara.steps[1].includes('bola'));
chatTarget='Quetzal';ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Quetzal));assert.ok(reply.includes('vary by map'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.equal(tamingGuides.Quetzal.checked,'2026-10-09');assert.equal(tamingGuides.Quetzal.upcomingChange.checked,'2026-11-30');assert.ok(tamingGuides.Quetzal.specialAction.includes('Suggested alternative'));
chatTarget='Mosasaurus';ask('How do I tame it?');assert.ok(reply.includes('future TLC'));assert.equal(tamingGuides.Mosasaurus.method,'knockout');assert.equal(tamingGuides.Mosasaurus.checked,'2026-10-06');assert.equal(tamingGuides.Mosasaurus.upcomingChange.checked,'2026-11-28');
assert.ok(JSON.stringify(tamingGuides.Concavenator).includes('Suggested method'));assert.ok(!creatureCatalogue.some(c=>['Silvanor','Vitryon','Khoron','Zuffin'].includes(c.name)));
const food=Object.keys(tamingCalculationData.creatures.Rex.foods).find(k=>tamingCalculationData.creatures.Rex.foods[k].quantityReviewed!==false);assert.ok(TamingCalculator.estimate('Rex',150,1,food));
`,{assert});
const html=read('site/index.html');for(const asset of ['guides.js?v=guide-review-nov30','catalogue.js?v=guide-review-nov30','creature-info.js?v=habitat-review-nov30'])assert.ok(html.includes(asset));
assert.match(html,/noindex/);assert.ok(!html.includes('<iframe'));assert.ok(!app.includes('/api/official-rate'));assert.ok(app.includes('official-rate.json?checked='));assert.ok(!app.includes('(scheduled check)'));assert.ok(!app.includes('References for '));
console.log('November 30 knockout, habitat, future TLC and visibility checks passed.');
