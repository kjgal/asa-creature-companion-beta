const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),app=read('site/app.js');
const data=['catalogue','guides','creature-info','taming-data','taming-calculator'].map(n=>read('site/'+n+'.js')).join('\n');
const routing=app.slice(app.indexOf('function creatureProfileReply'),app.indexOf("document.querySelectorAll('[data-question]')"));
const art=app.split('\n').find(l=>l.startsWith('function creatureArt('));
const method=app.split('\n').find(l=>l.startsWith('function methodLabel('));
vm.runInNewContext(data+"\nlet reply,chatTarget,currentTab='plan',state={rate:1};function say(t){reply=t;}function planningEstimate(){return null;}\n"+routing+'\n'+method+'\n'+art+`

const fresh=['Pyraxus','Nanuqo','Khoron','Qilin','Silvanor','Vitryon','Xeranox','Zuffin','Drathorak'];
assert.deepEqual([creatureCatalogue.length,Object.keys(tamingGuides).length,Object.keys(creatureInfo).length,Object.keys(generalHabitats).length,Object.keys(aberrationHabitats).length],[212,204,206,212,44]);
assert.equal(new Set(creatureCatalogue.map(c=>c.name)).size,212);
for(const name of fresh){
 const c=creatureCatalogue.find(c=>c.name===name);assert.ok(c);assert.ok(c.artworkPending);assert.ok(creatureArt(name).includes('Artwork pending'));assert.ok(!creatureArt(name).includes('<img'));
 chatTarget=name;ask('Habitat?');assert.ok(reply.includes('Dragontopia'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats[name]);
 if(name!=='Drathorak'){
 assert.ok(!tamingGuides[name]);assert.equal(methodLabel(name),'Method not checked');
 ask('How do I tame it?');assert.ok(reply.includes('has not been added yet'));assert.ok(!/knockout|passive tame|kibble/i.test(reply));
 ask('What food do I need?');assert.ok(reply.includes('still being checked'));
 }else{assert.equal(methodLabel(name),'Acquisition');assert.equal(tamingGuides[name].method,'acquisition');ask('How do I tame it?');assert.ok(reply.includes('still being checked'));assert.ok(reply.includes('How to acquire'));assert.ok(!/https:|References for/i.test(reply));}
}
for(const name of ['Lumina','Umbra','Gargantar']){chatTarget=name;ask('Habitat?');assert.ok(reply.includes('Dragontopia'));assert.ok(reply.includes('exclusive'));assert.ok(!reply.includes('Scorched Earth'));assert.ok(creatureInfo[name].historicalEncounterHabitat);assert.equal(tamingGuides[name].availabilityReviewed,'2026-12-11');}
assert.ok(creatureInfo.Gargantar.spawnNotes.points.length>0);assert.ok(creatureInfo.Gargantar.historicalEncounterHabitat.includes('Valguero'));
assert.equal(tamingGuides.Lumina.method,'special');assert.ok(tamingGuides.Lumina.steps[2].includes('breath'));assert.ok(tamingGuides.Lumina.steps[3].includes('distance'));assert.ok(tamingGuides.Lumina.food.includes('Suggested method'));assert.ok(tamingGuides.Lumina.verification.suggestedPending.some(x=>x.includes('retained')));
chatTarget='Lumina';ask('How do I tame it?');assert.ok(reply.includes('breath'));assert.ok(reply.includes('Suggested method'));assert.ok(!/https:|References for|youtube/i.test(reply));
assert.ok(JSON.stringify(tamingGuides.Concavenator).includes('Suggested method'));
chatTarget='Mosasaurus';ask('How do I tame it?');assert.ok(reply.includes('future TLC'));assert.equal(tamingGuides.Mosasaurus.method,'knockout');

for(const name of ['Otter','Castoroides']){
 chatTarget=name;const guide=tamingGuides[name];assert.equal(guide.checked,'2026-12-12');assert.equal(guide.method,name==='Otter'?'passive':'knockout');
 ask('How do I tame it?');assert.ok(reply.includes(guide.overview));assert.ok(reply.includes(guide.steps[0]));assert.ok(reply.includes(guide.tips));assert.ok(!/https:|References for|youtube/i.test(reply));
 ask('What food do I need?');assert.equal(reply,guide.food);
 ask('What should I bring?');assert.equal(reply,guide.preparation);
 ask('Habitat?');assert.ok(reply.startsWith(generalHabitats[name]));assert.ok(reply.includes('Sanctuary'));if(name==='Otter')assert.ok(reply.includes(aberrationHabitats.Otter));
}
assert.ok(tamingGuides.Otter.food.includes('body'));assert.ok(tamingGuides.Otter.tips.includes('Taming List'));assert.ok(tamingGuides.Castoroides.food.includes('Mejoberries'));
for(const name of ['Nanuqo','Pyraxus','Vitryon']){chatTarget=name;ask('Habitat?');assert.ok(reply.includes('Dragontopia'));assert.ok(reply.includes('pending'));assert.ok(!/https:|References for|youtube/i.test(reply));}
assert.ok(generalHabitats.Nanuqo.includes('Scarlet Frostlands'));assert.ok(generalHabitats.Pyraxus.includes('calderas'));assert.ok(generalHabitats.Vitryon.includes('ruins'));

const food=Object.keys(tamingCalculationData.creatures.Rex.foods).find(k=>tamingCalculationData.creatures.Rex.foods[k].quantityReviewed!==false);assert.ok(TamingCalculator.estimate('Rex',150,1,food));
`,{assert});
const html=read('site/index.html');for(const asset of ['guides.js?v=guide-review-dec12','catalogue.js?v=guide-review-dec12','creature-info.js?v=habitat-review-dec12'])assert.ok(html.includes(asset));
assert.match(html,/noindex/);assert.ok(!html.includes('<iframe'));assert.ok(!app.includes('/api/official-rate'));assert.ok(app.includes('official-rate.json?checked='));assert.ok(!app.includes('(scheduled check)'));assert.ok(!app.includes('References for '));
console.log('December 12 passive/knockout routes, freshwater and dragon habitats, pending guides and visibility checks passed.');
