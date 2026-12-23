(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.MICOnboarding=api;})(globalThis,function(){
'use strict';
const f=(id,label,options,when)=>({id,label,options,when});
const yes=['Yes','No','Not sure'];
const steps=[
 {title:'Domain & hosting',desc:'Choose your preferred domain and account ownership. MIC can recommend alternatives and confirm renewal pricing before purchase.',fields:[
 f('domainStatus','Do you already own a domain?',['Yes','No','Not sure']),
 f('existingDomain','Current domain',null,a=>a.domainStatus==='Yes'),
 f('registrar','Current domain provider',['GoDaddy','Namecheap','Cloudflare','Other','Not sure'],a=>a.domainStatus==='Yes'),
 f('preferredDomain','First-choice domain (or enter Not sure)'),
 f('alternativeDomains','Second and third choices (optional)'),
 f('hosting','Hosting preference',['Recommend a solution','Keep existing hosting','Discuss before launch']),
 f('accountSetup','Account setup preference',['I will create accounts and invite MIC','Guide me on a screen share','I already have accounts'])]},
 {title:'Professional business email',desc:'You own and pay your email provider directly. MIC can configure email after your approval and delegated access.',fields:[
 f('emailStatus','Do you have professional email already?',['Yes','No','Not sure']),
 f('emailProvider','Email preference',['Google Workspace (Gmail)','Microsoft 365','Keep current provider','No business email needed','Recommend a solution']),
 f('mailboxes','Desired email addresses and users (e.g. info@, owner@)',null,a=>a.emailProvider&&a.emailProvider!=='No business email needed'),
 f('emailMigration','Need help moving existing email?',yes,a=>a.emailStatus==='Yes'),
 f('emailPreserve','Existing email or services that must not be interrupted (optional)',null,a=>a.emailStatus==='Yes')]},
 {title:'Website launch & leads',desc:'Confirm how your completed website should connect to your existing business.',fields:[
 f('leadRoute','Where should contact and quote requests be sent?',['Use my discovery contact information','Another email or team member','Discuss CRM or integration']),
 f('leadDestination','Lead recipient or routing notes',null,a=>a.leadRoute==='Another email or team member'||a.leadRoute==='Discuss CRM or integration'),
 f('tracking','Analytics and tracking preference',['Basic analytics','Discuss advanced tracking','No tracking for now']),
 f('existingServices','Existing website, store, forms, scheduling or other integrations to preserve (optional)'),
 f('launchDate','Desired launch date or flexible timing'),
 f('approver','Who can approve the final site and third-party costs?')]},
 {title:'Ongoing management',managed:true,desc:'Choose the services you want to discuss. Final scope and any additional fees must be confirmed separately.',fields:[
 f('managedFocus','Highest priority',['Website maintenance','Lead generation','Google Business Profile and reviews','Content and social marketing','Automation and chatbot','Discuss a mix']),
 f('gbp','Google Business Profile status',['Already verified','Exists but not verified','Not created','Not sure']),
 f('social','Social accounts to manage (names or public URLs; optional)'),
 f('automation','Desired chatbot, follow-up, review, scheduling or CRM workflows (optional)'),
 f('updates','Website/content update preference',['Send changes as needed','Scheduled monthly review','Discuss a regular cadence']),
 f('reporting','Preferred review/report cadence',['Monthly','Quarterly','Discuss with MIC'])]},
 {title:'Account handoff & approvals',desc:'No passwords, cards, verification codes, or API keys belong in this form. Customer-owned accounts use delegated invitations.',fields:[
 f('billingApproval','Third-party purchases and renewals',['I will pay vendors directly and approve costs before purchase','I need help reviewing vendor costs']),
 f('accessPlan','How should we arrange secure access?',['Send delegation instructions','Schedule a guided setup call','I already have suitable accounts and can invite MIC']),
 f('permission','Launch authorization',['I understand nothing goes live until I approve the finished site']),
 f('notes','Anything else MIC needs to know? (optional)')]}
];
const optional=new Set(['alternativeDomains','emailPreserve','existingServices','social','automation','notes']);
const applicable=r=>steps.filter(s=>!s.managed||r.upgrade==='managed');
const visible=(s,a)=>s.fields.filter(x=>!x.when||x.when(a));
const validate=(s,a)=>{const missing=visible(s,a).find(x=>!optional.has(x.id)&&(!String(a[x.id]||'').trim()||(x.options&&!x.options.includes(a[x.id]))));return missing?'Please complete: '+missing.label:'';};
function init(r){return r.onboarding||(r.onboarding={step:0,answers:{},status:'Draft',checks:{}});}
function tasks(r){const a=r.onboarding?.answers||{};return [
 ['scope','Confirm implementation scope, third-party fees and renewal responsibility'],
 ['domain',a.domainStatus==='Yes'?'Confirm customer-owned domain and existing DNS; obtain delegated access':'Confirm domain availability and price; client creates account and adds payment method'],
 ['purchase','Obtain written purchase approval; use delegated purchase permission or customer checkout (never collect payment details)'],
 ['host','Confirm customer-controlled hosting or agreed managed hosting, access and backups'],
 ...(a.emailProvider!=='No business email needed'?[['email','Confirm mailboxes, provider fees and admin delegation; preserve existing mail, configure and test email']]:[]),
 ['leads','Configure lead routing; test form submission and delivery'],
 ['qa','Review mobile, accessibility, SSL, DNS, analytics consent and existing integrations'],
 ['approval','Obtain final site and publication approval from authorized customer'],
 ['live','Publish approved site; verify live URL, forms and email'],
 ['handoff','Send access and ownership summary, renewal dates and support instructions'],
 ...(r.upgrade==='managed'?[['managed','Agree recurring scope, delegated platform access, update cadence and reporting'],['review','Schedule the first ongoing review and document cancellation/offboarding']]:[])
];}
const guides={
 domain:[
 ['Open GoDaddy','https://www.godaddy.com/','Create or sign in to your own account with your own recovery email and two-step verification. Existing domain? Keep it; tell MIC the registrar instead of buying another.'],
 ['Add your own payment method','https://account.godaddy.com/','Enter payment information directly with GoDaddy. Do not send your card number to MIC. Confirm registration and renewal costs with MIC before purchasing.'],
 ['Grant MIC access','https://www.godaddy.com/help/invite-a-delegate-to-access-my-godaddy-account-12376','Open Delegate Access, choose Invite to Access, and enter the MIC name and email supplied in your welcome message. Choose Products, Domains, & Purchase only if you authorize MIC to purchase; otherwise choose the narrowest domain access.'],
 ['Confirm the invitation','https://www.godaddy.com/help/delegate-access-levels-of-permission-12374','Let MIC know when you have sent the invitation. MIC accepts it, confirms the approved domain and costs, then configures DNS. You retain control and pay GoDaddy directly.']
 ],
 email:[
 ['Start Google Workspace','https://workspace.google.com/','Choose a business plan after reviewing the per-user fees with MIC. Create the organization under your business name and existing or approved domain. If you already use Workspace, skip signup.'],
 ['Set up owner access and billing','https://admin.google.com/','Keep the owner super-admin login, recovery details and two-step verification under your control. Enter billing information directly in Google. Never share passwords or security codes.'],
 ['Agree on mailboxes and aliases','https://support.google.com/a/answer/33327','Tell MIC which people need their own sign-in/inbox and which addresses can be aliases in an existing inbox. Separate paid mailboxes may add costs.'],
 ['Grant only needed administrator permissions','https://knowledge.workspace.google.com/admin/users/assign-specific-admin-roles','Arrange a guided call with MIC or create a separate admin identity for MIC (confirm any licensing cost first). In Admin console, Directory > Users > select that identity > Admin roles and privileges. Assign only agreed roles. Keep billing privileges with the owner.'],
 ['Let MIC finish configuration','https://knowledge.workspace.google.com/admin/domains/set-up-mx-records-for-google-workspace','MIC verifies domain ownership, plans any existing mail migration before DNS changes, configures Gmail and email authentication, then tests sending and receiving. You may revoke temporary access after setup.']
 ]
};
return {guides,steps:applicable,visible,validate,init,tasks,optional};
});
