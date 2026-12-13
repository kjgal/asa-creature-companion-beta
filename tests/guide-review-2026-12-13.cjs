const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),app=read('site/app.js');
const data=['catalogue','guides','creature-info','taming-data','taming-calculator'].map(n=>read('site/'+n+'.js')).join('\n');
const routing=app.slice(app.indexOf('function creatureProfileReply'),app.indexOf("document.querySelectorAll('[data-question]')"));
const art=app.split('\n').find(l=>l.startsWith('function creatureArt('));
const method=app.split('\n').find(l=>l.startsWith('function methodLabel('));
vm.runInNewContext(data+"\nlet reply,chatTarget,currentTab='plan',state={rate:1};function say(t){reply=t;}function planningEstimate(){return null;}\n"+routing+'\n'+method+'\n'+art+`

const fresh=['Pyraxus','Nanuqo','Khoron','Qilin','Silvanor','Vitryon','Xeranox','Zuffin','Drathorak'];

assert.deepEqual([creatureCatalogue.length,Object.keys(tamingGuides).length,Object.keys(creatureInfo).length,Object.keys(generalHabitats).length,Object.keys(aberrationHabitats).length],[212,205,206,212,44]);
assert.equal(tamingGuides.Zuffin.method,'special');assert.equal(methodLabel('Zuffin'),'Special tame');assert.equal(tamingGuides.Drathorak.method,'acquisition');assert.equal(methodLabel('Drathorak'),'Acquisition');
for(const name of ['Zuffin','Drathorak']){chatTarget=name;const g=tamingGuides[name];assert.equal(g.checked,'2026-12-13');ask('How do I tame it?');assert.ok(reply.includes(g.overview));assert.ok(reply.includes(g.steps[0]));assert.ok(reply.includes(g.tips));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);ask('Habitat?');assert.ok(reply.includes('Dragontopia'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats[name]);assert.ok(creatureArt(name).includes('Artwork pending'));}
assert.ok(tamingGuides.Zuffin.steps.join(' ').includes('color-sequence'));assert.ok(tamingGuides.Zuffin.specialAction.includes('pending'));assert.ok(tamingGuides.Drathorak.preparation.includes('Watchtower'));assert.ok(tamingGuides.Drathorak.preparation.includes('Draconic Tek Sword'));assert.ok(generalHabitats.Drathorak.includes('arena'));assert.ok(!/[0-9]|%/.test(tamingGuides.Drathorak.steps.join(' ')));assert.ok(tamingGuides.Drathorak.specialAction.includes('withheld'));
for(const name of ['Pyraxus','Nanuqo','Khoron','Qilin','Silvanor','Vitryon','Xeranox']){assert.ok(!tamingGuides[name]);chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes('has not been added yet'));assert.equal(methodLabel(name),'Method not checked');}
for(const name of ['Lumina','Umbra','Gargantar']){chatTarget=name;ask('Habitat?');assert.ok(reply.includes('exclusive'));assert.ok(!reply.includes('Scorched Earth'));assert.ok(creatureInfo[name].historicalEncounterHabitat);}
assert.ok(creatureInfo.Gargantar.spawnNotes.points.length);assert.ok(JSON.stringify(tamingGuides.Concavenator).includes('Suggested method'));
const food=Object.keys(tamingCalculationData.creatures.Rex.foods).find(k=>tamingCalculationData.creatures.Rex.foods[k].quantityReviewed!==false);assert.ok(TamingCalculator.estimate('Rex',150,1,food));
`,{assert});
const html=read('site/index.html');for(const asset of ['guides.js?v=guide-review-dec13','catalogue.js?v=guide-review-dec13','creature-info.js?v=habitat-review-dec13'])assert.ok(html.includes(asset));
assert.match(html,/noindex/);assert.ok(!html.includes('<iframe'));assert.ok(!app.includes('/api/official-rate'));assert.ok(app.includes('official-rate.json?checked='));assert.ok(!app.includes('(scheduled check)'));assert.ok(!app.includes('References for '));
console.log('December 13 Zuffin special, Drathorak acquisition/arena, pending coverage and visibility checks passed.');
