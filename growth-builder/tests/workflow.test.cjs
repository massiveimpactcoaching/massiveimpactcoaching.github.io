const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),M=require('../core.js'),O=require('../onboarding.js');
function harness(existing){
 const store=new Map(existing),elements=new Map(),listeners={},app={innerHTML:'',focus(){},addEventListener(name,fn){listeners[name]=fn;}};
 elements.set('app',app);elements.set('dashboardButton',{addEventListener(){}});
 const localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 const document={getElementById:id=>elements.get(id)||null,querySelectorAll:()=>[]};
 const context={window:{MIC:M,MICOnboarding:O,scrollTo(){}},document,localStorage,crypto:{randomUUID:()=>String(Math.random())},confirm:()=>true,console};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app.js'),'utf8'),context);
 return {app,store,elements,click(act,data={}){listeners.click({target:{closest:()=>({dataset:{act,...data},disabled:false})}});},change(target){listeners.change({target});},input(target){listeners.input({target});},submit(id='questionForm'){listeners.submit({target:{id},preventDefault(){}});},data(){return JSON.parse(store.get('mic-growth-builder-demo-v1'));}};
}
test('draft validation, local save and resume',()=>{
 const h=harness();h.click('start-event');assert.match(h.app.innerHTML,/Question 1 of 20/);
 h.elements.set('fieldError',{innerHTML:''});h.submit();assert.match(h.elements.get('fieldError').innerHTML,/Please complete/);
 h.input({dataset:{field:'name'},value:'Fixture Lawn Care'});h.change({dataset:{field:'industry'},value:'Other'});assert.match(h.app.innerHTML,/Describe your industry/);
 h.input({dataset:{field:'industryOther'},value:'Tree trimming'});h.submit();assert.match(h.app.innerHTML,/Question 2 of 20/);
 h.click('save-exit');const resumed=harness(h.store);resumed.click('resume');assert.match(resumed.app.innerHTML,/Question 2 of 20/);assert.equal(resumed.data().records[0].answers.name,'Fixture Lawn Care');
});
test('sample managed selection, demo payment, generation, revision and delivery',()=>{
 const h=harness();h.click('sample-hardscape');assert.match(h.app.innerHTML,/Oak &amp; Stone Outdoor Living/);
 h.click('review-next');h.change({dataset:{},name:'upgrade',value:'managed'});assert.match(h.app.innerHTML,/\$150\/mo/);
 h.click('upgrade-next');h.elements.set('testConsent',{checked:true});h.click('fake-pay');assert.equal(h.data().records[0].payment,'Simulated paid — no charge');
 assert.match(h.app.innerHTML,/Domain &amp; hosting/);h.elements.set('onboardError',{innerHTML:''});h.submit('onboardForm');assert.match(h.elements.get('onboardError').innerHTML,/Please complete/);
 const fixture={domainStatus:'No',preferredDomain:'example.test',hosting:'Recommend a solution',accountSetup:'Guide me on a screen share',emailStatus:'No',emailProvider:'Google Workspace (Gmail)',mailboxes:'owner@example.test',leadRoute:'Use my discovery contact information',tracking:'Basic analytics',launchDate:'Flexible',approver:'Demo owner',managedFocus:'Website maintenance',gbp:'Not created',updates:'Scheduled monthly review',reporting:'Monthly',billingApproval:'I will pay vendors directly and approve costs before purchase',accessPlan:'Schedule a guided setup call',permission:'I understand nothing goes live until I approve the finished site'};
 for(const step of O.steps({upgrade:'managed'})){for(const field of step.fields)if(fixture[field.id])h.input({dataset:{onboard:field.id},value:fixture[field.id]});h.submit('onboardForm');}
 assert.match(h.app.innerHTML,/Review your setup details/);h.click('onboard-submit');assert.equal(h.data().records[0].onboarding.status,'Submitted');
 h.click('dashboard');let id=h.data().records[0].id;h.click('open-record',{id});
 h.elements.set('websitePreview',{srcdoc:''});h.click('generate');assert.equal(h.data().records[0].stage,'Review ready');assert.match(h.elements.get('websitePreview').srcdoc,/class="editorial"/);
 h.elements.set('revisionNote',{value:'New tagline'});h.click('request-revision');assert.equal(h.data().records[0].revisionCount,1);
 h.elements.set('editTagline',{value:'New tagline'});h.elements.set('editStory',{value:'New story'});h.elements.set('editColor',{value:'#123456'});h.elements.set('editServices',{value:'Paver patios, Retaining walls'});h.click('revise');assert.match(h.elements.get('websitePreview').srcdoc,/New tagline/);
 h.click('approve');assert.equal(h.data().records[0].stage,'Approved');h.click('delivered');assert.equal(h.data().records[0].stage,'Delivered');assert.match(h.app.innerHTML,/No email was sent/);
});

test('implementation paths, conditional fields, no-email checklist and payment guides',()=>{assert.equal(O.steps({upgrade:'launch'}).length,4);assert.equal(O.steps({upgrade:'managed'}).length,5);assert(!O.visible(O.steps({upgrade:'launch'})[0],{domainStatus:'No'}).some(f=>f.id==='registrar'));assert(!O.tasks({upgrade:'launch',onboarding:{answers:{emailProvider:'No business email needed'}}}).some(([id])=>id==='email'));assert(O.guides.domain[2][2].includes('Products, Domains, & Purchase'));assert(O.guides.email[3][2].includes('billing privileges'));});
