// Read-only storefront snapshot checked 14 December 2026.
// Replace this module with Brio's authoritative catalogue and pricing feed before launch.
export const observedAt = '14 December 2026';
export const contactUrl = 'https://www.briotech.com/contact-us/';

export const vendors = {
  google: {
    name: 'Google Workspace',
    eyebrow: 'GOOGLE WORKSPACE WITH BRIO',
    heroTitle: 'Do more with Google Workspace and Gemini.',
    heroText: 'Bring email, files, meetings, and useful AI into one place. Explore what Gemini and Gemini Notebook add at each tier, then choose the right Workspace plan for your team.',
    introTitle: 'Everything your team needs to stay connected.',
    introText: 'Start with the essentials and add more storage, meeting capabilities, and controls as your organisation grows.',
    benefits: [
      { title: 'Work from anywhere', text: 'Use familiar Google apps to create, communicate, and collaborate across devices.' },
      { title: 'Use your business domain', text: 'Give your team professional email addresses and a shared place for daily work.' },
      { title: 'Choose room to grow', text: 'Move from core collaboration to more storage, meeting tools, and administration.' }
    ],
    plans: [
      { name: 'Business Starter', price: 161, fit: 'For teams getting business email and core collaboration in place.', ai: 'Gemini in Gmail, Gemini chat, and basic Gemini Notebook access', features: ['Custom business email', '30 GB pooled storage per user', 'Video meetings for up to 100 participants'], order: 'https://store.briotech.com/order/google/2109229042165652139420340445924136788/IN' },
      { name: 'Business Standard', price: 864, fit: 'For growing teams that need more space and meeting tools.', ai: 'Gemini in Gmail, Docs, Meet & more; expanded Gemini Notebook', features: ['2 TB pooled storage per user', 'Meetings with recording and noise cancellation', 'Gemini across more Workspace apps'], order: 'https://store.briotech.com/order/google/2109229042165642189420240445524136788/IN' },
      { name: 'Business Plus', price: 1700, fit: 'For organisations that need added security and control.', ai: 'All Standard AI access, with more storage and controls', features: ['5 TB pooled storage per user', 'Meetings for up to 500 participants', 'Vault and advanced endpoint management'], order: 'https://store.briotech.com/order/google/2109229042265742149420231445524236789/IN' }
    ],
    ai: {
      title: 'AI that fits into the work you already do.',
      intro: 'Gemini helps with daily work in Workspace. The depth of access changes by plan, so the AI benefits below are tied to the right tier.',
      lead: { tag: 'STARTER → PLUS', title: 'Gemini in Workspace', text: 'Starter brings Gemini to Gmail and offers chat in the Gemini app. Standard and Plus extend the assistant into Docs, Meet, and more Workspace apps.', example: 'Draft a reply. Shape a document. Catch up on a meeting.' },
      support: [
        { tag: 'BASIC / EXPANDED', title: 'NotebookLM / Gemini Notebook', text: 'Google’s AI research tool has basic access on Starter and expanded access on Standard and Plus.' },
        { tag: 'ALL THREE PLANS', title: 'Google Vids', text: 'Google lists AI-powered video creation and editing with Starter, Standard, and Plus.' }
      ],
      beyond: { tag: 'SEPARATE FROM WORKSPACE', title: 'Explore Antigravity for development teams', text: 'A Workspace account may use a limited starter quota if its administrator permits access. These Workspace plans do not include an Antigravity plan, higher rate limits, or AI credits.', href: 'https://antigravity.google/docs/workspace/', label: 'See Antigravity access options' },
      source: 'https://workspace.google.com/pricing.html'
    },
    relatedTitle: 'More ways to make Workspace work for you.',
    relatedText: 'Explore Brio’s wider Google Workspace expertise for larger environments and change programmes.',
    related: [
      { title: 'Workspace Enterprise', text: 'Explore options for larger teams and more complex security needs.', href: 'https://www.briotech.com/google-workspace-enterprise/' },
      { title: 'Deployment & migration', text: 'Discuss moving mail, calendars, documents, and users into Workspace.', href: 'https://www.briotech.com/google-workspace-enterprise/' },
      { title: 'Training & adoption', text: 'Help teams get comfortable with a new way of working.', href: 'https://www.briotech.com/google-workspace-enterprise/' }
    ],
    faqs: [
      { q: 'Which Google AI tools come with these plans?', a: 'Starter includes Gemini in Gmail, Gemini app chat, basic Gemini Notebook access, and Google Vids. Standard adds Gemini in Docs, Meet, and more, plus expanded Gemini Notebook access. Plus includes Standard’s AI features.' },
      { q: 'Is Antigravity included with Google Workspace?', a: 'No. A Workspace account may use a limited Antigravity starter quota if its administrator permits access, but these plans do not include Antigravity subscriptions, higher rate limits, or AI credits.' },
      { q: 'Do I need a domain to get started?', a: 'The current Brio order setup asks for your business domain and licence quantity. If you are unsure which domain to use, contact Brio before placing an order.' },
      { q: 'How are the prices shown here calculated?', a: 'These are the monthly figures displayed on Brio’s storefront on 14 December 2026. The final billing term, quantity, taxes, and payable amount are confirmed in the live order flow.' },
      { q: 'Can Brio help with migration?', a: 'Brio describes Workspace consulting, deployment, migration, and training services on its website. Contact the team to confirm the scope for your organisation.' }
    ],
    source: 'https://workspace.google.com/pricing.html'
  },
  microsoft: {
    name: 'Microsoft 365',
    eyebrow: 'MICROSOFT 365 WITH BRIO',
    heroTitle: 'Microsoft 365, with AI for everyday work.',
    heroText: 'Give your team familiar apps, secure collaboration, and a starting point for AI with Copilot Chat. Explore what the base plans include and where full Copilot needs an added licence.',
    introTitle: 'Familiar tools, with room to do more.',
    introText: 'Choose cloud-first essentials, add desktop apps, or extend protection across your people and devices.',
    benefits: [
      { title: 'Stay connected', text: 'Bring business email, meetings, and file sharing into the daily flow of work.' },
      { title: 'Work across devices', text: 'Choose web and mobile apps or add desktop versions in higher tiers.' },
      { title: 'Protect your business', text: 'Business Premium adds more advanced identity, security, and device controls.' }
    ],
    plans: [
      { name: 'Business Basic', price: 131, fit: 'For business email and cloud-first teamwork.', ai: 'Copilot Chat for eligible work accounts; full Copilot sold separately', features: ['Custom business email', 'Web and mobile Microsoft apps', '1 TB cloud storage per user'], order: 'https://store.briotech.com/order/microsoft/2084564478086841345881276264737536562/IN' },
      { name: 'Business Standard', price: 693, fit: 'For teams that also need desktop productivity apps.', ai: 'Copilot Chat for eligible users; Copilot in apps needs an add-on', features: ['Everything in Business Basic', 'Desktop Word, Excel, PowerPoint, and Outlook', 'Webinars and added collaboration tools'], order: 'https://store.briotech.com/order/microsoft/2084564478086841345881876264737536563/IN' },
      { name: 'Business Premium', price: 1647, fit: 'For productivity with stronger protection and control.', ai: 'Copilot Chat plus Defender for Business; full Copilot is separate', features: ['Everything in Business Standard', 'Advanced identity and threat protection', 'Device management capabilities'], order: 'https://store.briotech.com/order/microsoft/2084564478086841345881876269737536564/IN' }
    ],
    ai: {
      title: 'Start with AI. Add more when you need it.',
      intro: 'The three Microsoft 365 business plans here provide a foundation for AI. Copilot Chat is included for eligible users; work-grounded Copilot across apps is a separate licence.',
      lead: { tag: 'ELIGIBLE BASIC → PREMIUM', title: 'Microsoft 365 Copilot Chat', text: 'Use secure, web-grounded AI chat to research, brainstorm, and draft. Eligibility requires a qualifying licence and an Entra work account.', example: 'Research an idea. Draft a first pass. Get unstuck faster.' },
      support: [
        { tag: 'SEPARATE ADD-ON', title: 'Copilot in Microsoft 365 apps', text: 'Copilot connected to your work data and apps such as Word, Excel, PowerPoint, Outlook, and Teams requires a Copilot licence or a plan with Copilot.' },
        { tag: 'BUSINESS PREMIUM', title: 'Defender for Business', text: 'Premium includes Microsoft’s AI-powered device protection alongside its security and management features.' }
      ],
      beyond: { tag: 'GO FURTHER WITH COPILOT', title: 'Bring Copilot into your team’s workflow', text: 'Business Basic, Standard, and Premium can be eligible base licences for Microsoft Copilot Business. Confirm the add-on, price, and tenant requirements with Brio.', href: 'https://store.briotech.com/?service=microsoft', label: 'Explore Copilot options at Brio' },
      source: 'https://www.microsoft.com/en-in/microsoft-365/business/microsoft-365-plans-and-pricing'
    },
    relatedTitle: 'Explore more Microsoft options.',
    relatedText: 'Find specialist plans and add-ons in the current Brio catalogue. Availability and eligibility should be confirmed in the live store.',
    related: [
      { title: 'Business Essentials', text: 'Business email offering powered by Microsoft 365.', href: 'https://store.briotech.com/?service=microsoft' },
      { title: 'Apps & Copilot', text: 'Microsoft 365 Apps for business or enterprise, and Copilot for Microsoft 365.', href: 'https://store.briotech.com/?service=microsoft' },
      { title: 'Enterprise & frontline', text: 'Office 365 E1, E3, E5, and Microsoft 365 F1 listings.', href: 'https://store.briotech.com/?service=microsoft' }
    ],
    faqs: [
      { q: 'Which Microsoft 365 business plan should I choose?', a: 'Business Basic covers email and web or mobile apps. Business Standard adds desktop apps and more collaboration tools. Business Premium adds advanced security and device management. Confirm the exact entitlements before ordering.' },
      { q: 'Which Copilot features are included?', a: 'Eligible users on Business Basic, Standard, and Premium can use Microsoft 365 Copilot Chat with an Entra work account. Full Copilot connected to Microsoft 365 apps and work data requires a separate licence or a plan with Copilot.' },
      { q: 'How are the prices shown here calculated?', a: 'These are the monthly figures displayed on Brio’s storefront on 14 December 2026. The final billing term, quantity, taxes, and payable amount are confirmed in the live order flow.' },
      { q: 'Can Brio help with setup or migration?', a: 'Brio describes Microsoft 365 plan selection, setup, migration, support, and training services on its website. Contact the team to confirm what applies to your order.' }
    ],
    source: 'https://www.microsoft.com/en-in/microsoft-365/business/microsoft-365-plans-and-pricing'
  }
};
