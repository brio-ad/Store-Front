// Brio India store, 14 December 2026. Supplementary offers have no verified direct order URL.
import { vendors } from './site-data.mjs';
import { products } from './product-data.mjs';

export const store = 'https://store.briotech.com/?service=microsoft';
const additional = [
  ['business-essentials','Business Essentials',79,'Email, apps & AI','Outlook',
    'A smaller mailbox and web apps for teams starting with business email.',
    ['10 GB mailbox','10 GB cloud storage','Custom domain email','Online meetings and group chat'],
    'Brio bundles email, web and mobile productivity apps and 12 months of Perk Payroll. Check the storage limits against your existing mailboxes before migrating.'],
  ['apps-business','Microsoft 365 Apps for business',563,'Email, apps & AI','Word',
    'Desktop Office apps for teams that already have email hosting.',
    ['Desktop and web apps','OneDrive for Business','Word, Excel and PowerPoint','Email hosting excluded'],
    'Choose this when your team needs installed Office applications and file sharing while keeping your current mail provider. Outlook can connect to an existing mailbox.'],
  ['copilot','Copilot for Microsoft 365',2246,'Email, apps & AI','Copilot',
    'An AI add-on for an eligible Microsoft 365 subscription.',
    ['Copilot in Microsoft 365 apps','Business Chat and Pages','Copilot Studio','Adoption reporting'],
    'Use work context to draft documents, summarise discussions and analyse spreadsheets. Confirm your base licence and enabled apps with Brio before adding Copilot.'],
  ['office-e1','Office 365 E1 (no Teams)',581,'Enterprise suites','Outlook',
    'Cloud email and browser-based collaboration for larger teams.',
    ['Exchange Online','SharePoint','OneDrive for Business','Teams excluded'],
    'For people who work mainly in the browser and need shared sites, email and online files. Check E3 if your organisation also needs installed Office apps.'],
  ['office-e3','Office 365 E3 (no Teams)',1553,'Enterprise suites','Word',
    'Office apps and enterprise email with archiving needs.',
    ['Exchange Online','Mailbox archiving','SharePoint and OneDrive','Teams excluded'],
    'For teams that need document collaboration and access to archived email. Ask Brio to confirm retention requirements and any separate Teams licences.'],
  ['office-e5','Office 365 E5 without Audio Conferencing',2678,'Enterprise suites','Excel',
    'Enterprise productivity with advanced security and analytics.',
    ['Exchange Online','SharePoint','OneDrive for Business','Audio Conferencing excluded'],
    'This listing excludes Audio Conferencing. If meeting participants need to dial in by phone, check the available conferencing options with Brio before ordering.'],
  ['apps-enterprise','Microsoft 365 Apps for enterprise',900,'Enterprise apps & frontline','PowerPoint',
    'Installed Office apps and file storage for enterprise deployments.',
    ['Office for PC and Mac','1 TB OneDrive storage','Cloud file sharing','Email hosting excluded'],
    'For organisations deploying Office applications separately from their email service. Compare with the Office 365 suites if you also need hosted mail.'],
  ['frontline-f1','Microsoft 365 F1',167,'Enterprise apps & frontline','Teams',
    'Communication and shared resources for frontline staff.',
    ['Microsoft Teams','SharePoint','Access to team resources','Frontline eligibility applies'],
    'For frontline workers who need to follow updates and access internal sites. Confirm role eligibility, device restrictions and mailbox requirements with Brio.']
].map(([id,name,price,group,icon,fit,highlights,detail]) => ({
  slug:'microsoft-'+id, name, fullName:name==='Business Essentials' ? name+' Powered by Microsoft 365' : name,
  vendor:'microsoft', price, group, icon, fit, highlights, detail
}));

export const catalogue = Object.fromEntries(Object.entries(vendors).map(([key,v]) => {
  const core = v.plans.map(plan => {
    const p = Object.values(products).find(item => item.vendor===key && item.name===plan.name);
    return {...plan, group:'Business suites', slug:p.slug, fullName:p.fullName, vendor:key,
      highlights:p.highlights, keywords:p.apps.map(app=>app.name).join(' ')};
  });
  return [key, [...core,...additional.filter(item=>item.vendor===key)]];
}));
export const offers = Object.values(catalogue).flat();
export const specialistPlans = additional;
