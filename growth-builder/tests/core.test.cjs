const assert=require('node:assert/strict'),test=require('node:test'),M=require('../core.js');
const a={name:'Oak & Stone <script>alert(1)</script>',owner:'Demo',deliveryEmail:'owner@example.test',publicEmail:'info@example.test',phone:'419-555-0100',homeCity:'Lima, Ohio',industry:'Hardscaping & outdoor living',priority:'Paver patios',services:'Paver patios, Retaining walls',story:'Locally owned.',differentiators:'Careful planning.',nextStep:'Review details and arrange an estimate.',response:'One business day',budget:'Yes',style:'Premium & elegant',brandColor:'#74604a',useLogoColor:'No',voice:'Premium & polished',platforms:['Facebook','Instagram'],frequency:'3 posts/week',emailAudience:['Past customers'],faq:'Q: Do you install patios?\nA: Yes.',email:'test'};
const media={logo:[],photos:[]};
test('20 event steps, narrower scopes skip social, email and automation',()=>{
 assert.equal(M.flow(M.PACKAGES.event.features).length,20);
 const ids=M.flow(M.PACKAGES.starter.features).map(s=>s.id);
 assert(!ids.includes('social'));assert(!ids.includes('email'));assert(!ids.includes('bot'));
 assert(M.flow(M.PACKAGES.automation.features).some(s=>s.id==='quote'));
});
test('conditional website and budget fields',()=>{
 const presence=M.steps.find(s=>s.id==='presence');
 assert(M.visibleFields(presence,{hasSite:'Yes'},media).some(f=>f.id==='siteUrl'));
 assert(!M.visibleFields(presence,{hasSite:'No'},media).some(f=>f.id==='siteUrl'));
 assert(M.validateStep(presence,{hasSite:'Yes'},media));
 const rules=M.steps.find(s=>s.id==='leadRules');
 assert(!M.visibleFields(rules,{budget:'No'},media).some(f=>f.id==='budgetBands'));
});
test('event files, safe website and 60-day social schedule',async()=>{
 let files=M.artifacts(a,media,M.PACKAGES.event.features);
 assert.equal(Object.keys(files).length,8);let html=files['index.html'];
 assert(html.includes('class="editorial"'));assert(html.includes('const LEAD_ENDPOINT = ""'));
 assert(!html.includes('<script>alert(1)</script>'));assert(html.includes('noindex,nofollow'));assert(html.includes('name="budget"'));
 assert.equal(M.articles(a).length,3);const posts=M.socialPlan(a);
 assert.equal(posts.length,26);assert.equal(posts.at(-1).day,60);assert.equal(posts[0].variants.length,2);
 assert(!M.artifacts(a,media,M.PACKAGES.starter.features)['60-day-social-content.md']);
 const blob=M.zip(files),b=new Uint8Array(await blob.arrayBuffer());
 assert.equal(new DataView(b.buffer).getUint32(0,true),0x04034b50);
});
test('different layouts, palette, and no unwanted budget qualifier',()=>{
 let bold=M.makeWebsite({...a,style:'Bold & rugged',budget:'No'},media,['website']);
 assert(bold.includes('class="bold"'));assert(!bold.includes('name="budget"'));
 assert.equal(M.design({...a,style:'Natural & welcoming'},media).layout,'natural');
 assert.notEqual(M.design(a,media).paper,M.design({...a,style:'Modern & clean'},media).paper);
});
