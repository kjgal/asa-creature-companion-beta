const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),app=read('site/app.js');
const data=['catalogue','guides','creature-info','taming-data','taming-calculator'].map(n=>read('site/'+n+'.js')).join('\n');
const routing=app.slice(app.indexOf('function creatureProfileReply'),app.indexOf("document.querySelectorAll('[data-question]')"));
const art=app.split('\n').find(l=>l.startsWith('function creatureArt('));
const method=app.split('\n').find(l=>l.startsWith('function methodLabel('));
vm.runInNewContext(data+"\nlet reply,chatTarget,currentTab='plan',state={rate:1};function say(t){reply=t;}function planningEstimate(){return null;}\n"+routing+'\n'+method+'\n'+art+`

const fresh=['Pyraxus','Nanuqo','Khoron','Qilin','Silvanor','Vitryon','Xeranox','Zuffin','Drathorak'];

assert.deepEqual([creatureCatalogue.length,Object.keys(tamingGuides).length,Object.keys(creatureInfo).length,Object.keys(generalHabitats).length,Object.keys(aberrationHabitats).length],[212,211,209,212,45]);
assert.equal(tamingGuides.Zuffin.method,'special');assert.equal(methodLabel('Zuffin'),'Special tame');assert.equal(tamingGuides.Drathorak.method,'acquisition');assert.equal(methodLabel('Drathorak'),'Acquisition');
for(const name of ['Zuffin','Drathorak']){chatTarget=name;const g=tamingGuides[name];assert.equal(g.checked,name==='Drathorak'?'2026-12-14':'2026-12-13');ask('How do I tame it?');assert.ok(reply.includes(g.overview));assert.ok(reply.includes(g.steps[0]));assert.ok(reply.includes(g.tips));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);ask('Habitat?');assert.ok(reply.includes('Dragontopia'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats[name]);assert.ok(creatureArt(name).includes('Artwork pending'));}
assert.ok(tamingGuides.Zuffin.steps.join(' ').includes('color-sequence'));assert.ok(tamingGuides.Zuffin.specialAction.includes('pending'));assert.ok(tamingGuides.Drathorak.preparation.includes('Watchtower'));assert.ok(tamingGuides.Drathorak.preparation.includes('Draconic Tek Sword'));assert.ok(generalHabitats.Drathorak.includes('arena'));assert.ok(!/[0-9]|%/.test(tamingGuides.Drathorak.steps.join(' ')));assert.ok(tamingGuides.Drathorak.specialAction.includes('withheld'));
for(const name of ['Khoron']){assert.ok(!tamingGuides[name]);chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes('has not been added yet'));assert.equal(methodLabel(name),'Method not checked');}
for(const name of ['Lumina','Umbra','Gargantar']){chatTarget=name;ask('Habitat?');assert.ok(reply.includes('exclusive'));assert.ok(!reply.includes('Scorched Earth'));assert.ok(creatureInfo[name].historicalEncounterHabitat);}
assert.ok(creatureInfo.Gargantar.spawnNotes.points.length);assert.ok(JSON.stringify(tamingGuides.Concavenator).includes('Suggested method'));

for(const name of ['Qilin','Nanuqo','Silvanor','Vitryon']){
 const g=tamingGuides[name];assert.equal(g.method,'special');assert.equal(g.checked,'2026-12-14');assert.equal(methodLabel(name),'Special tame');chatTarget=name;
 ask('How do I tame it?');assert.ok(reply.includes(g.overview));assert.ok(reply.includes(g.steps[0]));assert.ok(reply.includes(g.tips));assert.ok(!/https:|References for|youtube/i.test(reply));
 ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);
 ask('Habitat?');assert.ok(reply.includes('Dragontopia'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats[name]);assert.ok(creatureArt(name).includes('Artwork pending'));
}
assert.ok(tamingGuides.Qilin.food.includes('Rockarrot'));assert.ok(tamingGuides.Qilin.steps.join(' ').includes('aim marker'));
for(const name of ['Nanuqo','Silvanor','Vitryon']){assert.ok(tamingGuides[name].food.includes('offering'));assert.ok(tamingGuides[name].food.includes('pending'));assert.ok(tamingGuides[name].steps.join(' ').includes('unconscious'));}
assert.ok(generalHabitats.Nanuqo.includes('Scarlet Frostlands'));assert.ok(generalHabitats.Silvanor.includes('canopy'));
assert.ok(tamingGuides.Drathorak.provenance.conflicts.includes('official server notes'));


for(const name of ['Pyraxus','Xeranox']){const g=tamingGuides[name];assert.equal(g.method,'special');assert.equal(g.checked,'2026-12-15');assert.equal(methodLabel(name),'Special tame');chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes(g.overview));assert.ok(reply.includes(g.steps[0]));assert.ok(reply.includes(g.tips));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);ask('Habitat?');assert.ok(reply.includes('Dragontopia'));assert.ok(!aberrationHabitats[name]);assert.ok(creatureArt(name).includes('Artwork pending'));}
assert.ok(tamingGuides.Pyraxus.food.includes('Offering'));assert.ok(tamingGuides.Pyraxus.specialAction.includes('does not prescribe'));assert.ok(tamingGuides.Xeranox.food.includes('tamed creatures'));assert.ok(tamingGuides.Xeranox.steps.join(' ').includes('Drake Claw'));assert.ok(tamingGuides.Xeranox.specialAction.includes('pending'));
chatTarget='Khoron';ask('Habitat?');assert.ok(reply.includes('Elemental Sanctum'));assert.ok(reply.includes('pending'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!tamingGuides.Khoron);


for(const name of ['Xeranox','Vitryon','Qilin','Nanuqo','Silvanor','Pyraxus']){
 const g=tamingGuides[name];assert.equal(g.patchReviewed,name==='Pyraxus'?'2026-12-19':name==='Qilin'?'2026-12-21':['Nanuqo','Silvanor','Vitryon'].includes(name)?'2026-12-22':'2026-12-16');assert.notEqual(g.checked,'2026-12-16');assert.equal(g.method,'special');chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes(g.patchChange));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!/[0-9]/.test(g.patchChange));assert.equal(creatureCatalogue.find(c=>c.name===name).patchReviewed,name==='Pyraxus'?'2026-12-19':name==='Qilin'?'2026-12-21':['Nanuqo','Silvanor','Vitryon'].includes(name)?'2026-12-22':'2026-12-16');
}
assert.ok(tamingGuides.Xeranox.patchChange.includes('excludes Stone Army'));assert.ok(tamingGuides.Vitryon.patchChange.includes('target size'));assert.ok(tamingGuides.Qilin.patchChange.includes('walking'));
chatTarget='Xeranox';ask('Habitat?');assert.ok(reply.includes('Elemental Sanctum'));assert.ok(reply.includes('pending'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats.Xeranox);


for(const name of ['Glowtail','Featherlight']){const g=tamingGuides[name];assert.equal(g.method,'passive');assert.equal(g.checked,'2026-12-17');chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes(g.overview));assert.ok(reply.includes(g.steps[0]));assert.ok(reply.includes(g.tips));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats[name]));assert.ok(reply.includes(aberrationHabitats[name]));}
assert.ok(tamingGuides.Glowtail.specialAction.includes('water'));assert.ok(tamingGuides.Glowtail.tips.includes('torpor'));assert.ok(tamingGuides.Featherlight.food.includes('Auric Mushroom'));
chatTarget='Zuffin';ask('Habitat?');assert.ok(reply.includes('across Dragontopia'));assert.ok(reply.includes('pending'));assert.ok(!/https:|References for|youtube/i.test(reply));
assert.ok(aberrationHabitats.Featherlight.includes('native'));assert.ok(aberrationHabitats.Featherlight.includes('red'));assert.ok(generalHabitats.Glowtail.includes('Old Railway Cave'));


const mg=tamingGuides.Magmasaur;assert.equal(mg.method,'acquisition');assert.equal(mg.checked,'2026-10-15');assert.equal(mg.patchReviewed,'2026-12-18');assert.equal(methodLabel('Magmasaur'),'Acquisition');assert.equal(creatureCatalogue.find(c=>c.name==='Magmasaur').patchReviewed,'2026-12-18');
chatTarget='Magmasaur';ask('How do I tame it?');assert.ok(reply.includes(mg.overview));assert.ok(reply.includes(mg.patchChange));assert.ok(reply.includes('Wild adults'));assert.ok(!/https:|References for|youtube/i.test(reply));
ask('What food do I need?');assert.equal(reply,mg.food);ask('What should I bring?');assert.equal(reply,mg.preparation);
ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Magmasaur));assert.ok(reply.includes('highlands and trenches'));assert.ok(reply.includes('does not guarantee a nest'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats.Magmasaur);
assert.ok(!/[0-9]/.test(mg.patchChange));assert.ok(mg.patchProvenance.comparisonLimitations.includes('legacy ASE'));


for(const name of ['Pyraxus','Reaper King']){
 const g=tamingGuides[name];assert.equal(g.patchReviewed,'2026-12-19');assert.notEqual(g.checked,'2026-12-19');assert.equal(creatureCatalogue.find(c=>c.name===name).patchReviewed,'2026-12-19');
 chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes(g.patchChange));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);
 ask('Habitat?');assert.ok(reply.startsWith(generalHabitats[name]));assert.ok(reply.includes('Dragontopia'));assert.ok(!/https:|References for|youtube/i.test(reply));
 assert.ok(!/[0-9]/.test(g.patchChange));
}
assert.ok(tamingGuides.Pyraxus.patchChange.includes('heals to full'));assert.ok(tamingGuides.Pyraxus.patchChange.includes('requirements have increased'));assert.equal(tamingGuides.Pyraxus.method,'special');
assert.equal(tamingGuides['Reaper King'].method,'acquisition');assert.equal(tamingGuides['Reaper Queen'].method,'not-tameable');assert.ok(tamingGuides['Reaper King'].patchChange.includes('conceived on Dragontopia'));assert.ok(generalHabitats['Reaper King'].includes('variant still need verification'));assert.ok(!aberrationHabitats.Pyraxus);


for(const name of ['Bulbdog','Shinehorn']){
 const g=tamingGuides[name];assert.equal(g.method,'passive');assert.equal(g.checked,'2026-12-20');assert.equal(creatureCatalogue.find(c=>c.name===name).guideReviewed,'2026-12-20');
 chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes(g.overview));assert.ok(reply.includes(g.steps[0]));assert.ok(reply.includes(g.tips));assert.ok(!/https:|References for|youtube/i.test(reply));
 ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats[name]));assert.ok(reply.includes(aberrationHabitats[name]));assert.ok(!/https:|References for|youtube/i.test(reply));
 assert.ok(!/[0-9]/.test(g.overview+g.food+g.preparation+g.steps.join(' ')+g.specialAction+g.tips));
}
assert.ok(tamingGuides.Bulbdog.food.includes('Aquatic Mushroom'));assert.ok(tamingGuides.Bulbdog.tips.includes('meat'));assert.ok(tamingGuides.Shinehorn.food.includes('fully grown'));assert.ok(tamingGuides.Shinehorn.food.includes('Aggeravic Mushroom'));assert.ok(generalHabitats.Shinehorn.includes("Milton's Grotto"));assert.ok(generalHabitats.Shinehorn.includes('limited part'));assert.ok(aberrationHabitats.Bulbdog.includes('green'));assert.ok(aberrationHabitats.Shinehorn.includes('blue'));


const q=tamingGuides.Qilin;assert.equal(q.checked,'2026-12-14');assert.equal(q.foodReviewed,'2026-12-21');assert.equal(q.method,'special');assert.ok(q.food.includes('Rockarrot is required'));assert.ok(!/berries|Algae|crops|preferred/.test(q.food));assert.ok(q.preparation.includes('Elder Tree'));assert.ok(q.preparation.includes('does not establish Qilin habitat'));assert.ok(q.foodProvenance.conflict.includes('takes precedence'));assert.ok(creatureInfo.Qilin.acquisition.includes(q.food));assert.ok(creatureCatalogue.find(c=>c.name==='Qilin').guideStatus.includes('mounted'));
chatTarget='Qilin';ask('What food do I need?');assert.equal(reply,q.food);ask('What should I bring?');assert.equal(reply,q.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Qilin));assert.ok(reply.includes('pending'));assert.ok(!reply.includes('Elder Tree'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats.Qilin);


for(const name of ['Nanuqo','Silvanor','Vitryon']){
 const g=tamingGuides[name];assert.equal(g.checked,'2026-12-14');assert.equal(g.patchReviewed,'2026-12-22');assert.equal(g.method,'special');assert.ok(g.patchChange.includes('heals to full'));assert.ok(g.patchChange.includes('costs have also been reduced'));assert.ok(!/[0-9]/.test(g.patchChange));assert.equal(creatureCatalogue.find(c=>c.name===name).patchReviewed,'2026-12-22');
 chatTarget=name;ask('How do I tame it?');assert.ok(reply.includes(g.patchChange));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,g.food);ask('What should I bring?');assert.equal(reply,g.preparation);assert.ok(!aberrationHabitats[name]);
}
chatTarget='Vitryon';ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Vitryon));assert.ok(reply.includes('Storm-exposed ruins'));assert.ok(reply.includes('do not establish a wild spawn'));assert.ok(reply.includes('pending'));assert.ok(!/https:|References for|youtube/i.test(reply));


const zu=tamingGuides.Zuffin;assert.equal(zu.checked,'2026-12-13');assert.equal(zu.patchReviewed,'2026-12-23');assert.equal(zu.method,'special');assert.ok(zu.specialAction.includes('color names'));assert.ok(zu.specialAction.includes('capped'));assert.ok(!/[0-9]/.test(zu.specialAction));assert.ok(zu.patchProvenance.conflict.includes('take precedence'));assert.equal(creatureCatalogue.find(c=>c.name==='Zuffin').patchReviewed,'2026-12-23');
chatTarget='Zuffin';ask('How do I tame it?');assert.ok(reply.includes(zu.patchChange));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,zu.food);ask('What should I bring?');assert.equal(reply,zu.preparation);
chatTarget='Griffin';ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Griffin));for(const region of ['Phokintos','Khorintos','Lemnokis'])assert.ok(reply.includes(region));assert.ok(reply.includes('pending'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats.Griffin);assert.equal(creatureCatalogue.find(c=>c.name==='Griffin').availabilityReviewed,'2026-12-23');


const ka=tamingGuides.Karkinos;assert.equal(ka.checked,'2026-10-13');assert.equal(ka.foodReviewed,'2026-12-24');assert.equal(ka.method,'knockout');assert.ok(ka.food.includes('Spoiled Meat'));assert.ok(ka.specialAction.includes('main body'));assert.ok(ka.tips.some(t=>t.includes('aquatic threats')));assert.ok(!/[0-9]/.test(ka.food));assert.equal(creatureCatalogue.find(c=>c.name==='Karkinos').foodReviewed,'2026-12-24');
chatTarget='Karkinos';ask('How do I tame it?');assert.ok(reply.includes(ka.overview));assert.ok(reply.includes('aquatic threats'));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,ka.food);ask('What should I bring?');assert.equal(reply,ka.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Karkinos));for(const place of ['ASA Ragnarok','Astraeos','The Overlook','green','blue'])assert.ok(reply.includes(place));assert.ok(reply.includes('not a separate Aberrant'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(tamingGuides['Roll Rat'].specialAction.includes('Player-reported'));


const ra=tamingGuides.Ravager;assert.equal(ra.checked,'2026-10-07');assert.equal(ra.tacticsReviewed,'2026-12-25');assert.equal(ra.method,'knockout');assert.ok(ra.specialAction.includes('harder to subdue'));assert.ok(ra.specialAction.includes('isolate it first'));assert.equal(creatureCatalogue.find(c=>c.name==='Ravager').tacticsReviewed,'2026-12-25');
chatTarget='Ravager';ask('How do I tame it?');assert.ok(reply.includes(ra.tips));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,ra.food);ask('What should I bring?');assert.equal(reply,ra.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Ravager));for(const place of ['Astraeos','green','blue','not a separate Aberrant'])assert.ok(reply.includes(place));assert.ok(reply.includes('does not establish red/Element or surface'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!/[0-9]/.test(ra.specialAction));


const ac=tamingGuides.Achatina;assert.equal(ac.checked,'2026-10-02');assert.equal(ac.method,'knockout');assert.equal(ac.foodReviewed,'2026-12-26');assert.ok(ac.food.includes('after taming'));assert.ok(ac.preparation.includes('replenish cakes'));
chatTarget='Achatina';ask('What food do I need?');assert.equal(reply,ac.food);ask('What should I bring?');assert.equal(reply,ac.preparation);ask('How do I tame it?');assert.ok(reply.includes(ac.overview));assert.ok(!/https:|References for|youtube/i.test(reply));
assert.equal(tamingGuides.Arthropluera.method,'passive');chatTarget='Arthropluera';ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Arthropluera));for(const part of ['Aberrant variant','blue','Crystalline Swamps','coverage remain unverified'])assert.ok(reply.includes(part));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!/[0-9]/.test(ac.food+ac.preparation));assert.equal(creatureCatalogue.find(c=>c.name==='Arthropluera').habitatReviewed,'2026-12-26');


const fe=tamingGuides.Ferox;assert.equal(fe.checked,'2026-10-17');assert.equal(fe.method,'special');assert.equal(fe.patchReviewed,'2026-12-27');assert.ok(fe.patchChange.includes('no longer resets'));assert.ok(fe.patchChange.includes('addiction state'));assert.ok(!/[0-9]/.test(fe.patchChange));assert.equal(creatureCatalogue.find(c=>c.name==='Ferox').patchReviewed,'2026-12-27');
chatTarget='Ferox';ask('How do I tame it?');assert.ok(reply.includes(fe.patchChange));assert.ok(reply.includes(fe.overview));assert.ok(!/https:|References for|youtube/i.test(reply));ask('What food do I need?');assert.equal(reply,fe.food);ask('What should I bring?');assert.equal(reply,fe.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Ferox));for(const part of ['Arctic','cave encounters','Other-map coverage remains pending','mission variants are excluded'])assert.ok(reply.includes(part));assert.ok(!aberrationHabitats.Ferox);assert.ok(!/https:|References for|youtube/i.test(reply));


const th=tamingGuides.Therizinosaurus;
assert.equal(th.method,'knockout');assert.equal(th.checked,'2026-10-02');assert.equal(th.tlcReviewed,'2026-12-28');
assert.ok(th.food.includes('Exceptional Kibble'));assert.ok(th.specialAction.includes('not a passive-feed prompt'));
chatTarget='Therizinosaurus';ask('How do I tame it?');assert.ok(reply.includes(th.overview));assert.ok(reply.includes(th.specialAction));assert.ok(!/https:|References for|youtube/i.test(reply));
ask('What food do I need?');assert.equal(reply,th.food);ask('What should I bring?');assert.equal(reply,th.preparation);
ask('Abilities?');assert.equal(reply,creatureUses.Therizinosaurus.abilities);assert.ok(reply.includes('Cross Swipe'));assert.ok(reply.includes('does not gather'));assert.ok(reply.includes('turn-in-place'));assert.ok(!/[0-9]|https:|References for|youtube/i.test(reply));
ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Therizinosaurus));assert.ok(reply.includes('Southern Jungle'));assert.ok(reply.includes('coverage remains pending'));assert.ok(!aberrationHabitats.Therizinosaurus);assert.ok(!/https:|References for|youtube/i.test(reply));
assert.equal(creatureInfo.Therizinosaurus.habitat,generalHabitats.Therizinosaurus);
assert.equal(creatureCatalogue.find(c=>c.name==='Therizinosaurus').tlcReviewed,'2026-12-28');


const mega29=tamingGuides.Megatherium;assert.equal(mega29.checked,'2026-10-06');assert.equal(mega29.method,'knockout');assert.equal(mega29.preparationReviewed,'2026-12-29');assert.ok(mega29.preparation.includes('knockback'));
chatTarget='Megatherium';ask('How do I tame it?');assert.ok(reply.includes(mega29.overview));assert.ok(reply.includes(mega29.tips));
ask('What food do I need?');assert.equal(reply,mega29.food);ask('What should I bring?');assert.equal(reply,mega29.preparation);
ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Megatherium));assert.ok(reply.includes('Redwood'));assert.ok(reply.includes('snowy'));assert.ok(reply.includes('remain pending'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.ok(!aberrationHabitats.Megatherium);
assert.equal(creatureInfo.Megatherium.habitat,generalHabitats.Megatherium);

const proc30=tamingGuides.Procoptodon;assert.equal(proc30.checked,'2026-11-20');assert.equal(proc30.method,'knockout');assert.equal(proc30.foodReviewed,'2026-12-30');
chatTarget='Procoptodon';ask('How do I tame it?');assert.ok(reply.includes(proc30.overview));assert.ok(reply.includes(proc30.tips));
ask('What food do I need?');assert.equal(reply,proc30.food);assert.ok(reply.includes('preferred'));assert.ok(reply.includes('alternative'));assert.ok(reply.includes('post-tame'));assert.ok(!/[0-9]|https:|References for|youtube/i.test(reply));
ask('What should I bring?');assert.equal(reply,proc30.preparation);
ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Procoptodon));assert.ok(reply.includes('foothills'));assert.ok(reply.includes('coverage remains pending'));assert.ok(!aberrationHabitats.Procoptodon);assert.ok(!/https:|References for|youtube/i.test(reply));
assert.equal(creatureInfo.Procoptodon.habitat,generalHabitats.Procoptodon);

const dim31=tamingGuides.Dimetrodon;assert.equal(dim31.method,'knockout');assert.equal(dim31.checked,'2026-12-07');assert.ok(dim31.specialAction.includes('Excess damage'));assert.ok(dim31.specialAction.includes('torpor drops quickly'));
chatTarget='Dimetrodon';ask('How do I tame it?');assert.ok(reply.includes(dim31.overview));ask('What food do I need?');assert.equal(reply,dim31.food);ask('What should I bring?');assert.equal(reply,dim31.preparation);
ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Dimetrodon));assert.ok(reply.includes('swamp')||reply.includes('Swamp'));assert.ok(reply.includes('Aberrant Dimetrodon'));assert.ok(reply.includes('Bioluminescent'));assert.ok(!/https:|References for|youtube/i.test(reply));

const para01=tamingGuides.Parasaur;assert.equal(para01.checked,'2026-09-30');assert.equal(para01.method,'knockout');chatTarget='Parasaur';
ask('How do I tame it?');assert.ok(reply.includes(para01.specialAction));ask('What food do I need?');assert.equal(reply,para01.food);ask('What should I bring?');assert.equal(reply,para01.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Parasaur));assert.ok(reply.includes("The Island"));assert.ok(reply.includes('coverage remain pending'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.equal(creatureInfo.Parasaur.habitat,generalHabitats.Parasaur);

const tri02=tamingGuides.Triceratops;assert.equal(tri02.checked,'2026-09-30');assert.equal(tri02.method,'knockout');chatTarget='Triceratops';ask('How do I tame it?');assert.ok(reply.includes(tri02.specialAction));assert.ok(reply.includes('sideways'));
ask('What food do I need?');assert.equal(reply,tri02.food);ask('What should I bring?');assert.equal(reply,tri02.preparation);ask('Habitat?');assert.ok(reply.startsWith(generalHabitats.Triceratops));assert.ok(reply.includes('The Center'));assert.ok(reply.includes('remain pending'));assert.ok(!/https:|References for|youtube/i.test(reply));assert.equal(creatureInfo.Triceratops.habitat,generalHabitats.Triceratops);
const food=Object.keys(tamingCalculationData.creatures.Rex.foods).find(k=>tamingCalculationData.creatures.Rex.foods[k].quantityReviewed!==false);assert.ok(TamingCalculator.estimate('Rex',150,1,food));
`,{assert});
const html=read('site/index.html');for(const asset of ['guides.js?v=guide-review-jan02','catalogue.js?v=guide-review-jan02','creature-info.js?v=habitat-review-jan02'])assert.ok(html.includes(asset));
assert.match(html,/noindex/);assert.ok(!html.includes('<iframe'));assert.ok(!app.includes('/api/official-rate'));assert.ok(app.includes('official-rate.json?checked='));assert.ok(!app.includes('(scheduled check)'));assert.ok(!app.includes('References for '));
console.log('January 2 Triceratops charge, coastal habitat and retained behavior checks passed.');
