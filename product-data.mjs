// Product detail content is kept separate from the page renderer so a catalogue/CMS
// can replace this module without changing the template. Confirm reseller-specific
// SKU, delivery, billing and renewal terms in Brio's order flow before launch.
const msIcon = name => "/assets/apps/ms"+name+".svg";
const gIcon = name => "/assets/apps/"+name.split("_")[0]+".png";

const microsoftApps = [
  ['Word', 'Create and edit documents.', msIcon('Word'), 'Everyday applications'],
  ['Excel', 'Analyse data in spreadsheets.', msIcon('Excel'), 'Everyday applications'],
  ['PowerPoint', 'Build and present slides.', msIcon('PowerPoint'), 'Everyday applications'],
  ['Outlook', 'Manage Exchange email and calendars.', msIcon('Outlook'), 'Everyday applications'],
  ['Forms', 'Collect feedback and run surveys.', msIcon('Forms'), 'Everyday applications'],
  ['Teams', 'Chat, meet and collaborate.', msIcon('Teams'), 'Connected services'],
  ['OneNote', 'Organise notes in shared notebooks.', msIcon('OneNote'), 'Connected services'],
  ['OneDrive', 'Store and share personal work files.', msIcon('OneDrive'), 'Connected services'],
  ['Copilot Chat', 'AI chat for eligible work accounts.', msIcon('Copilot'), 'Connected services'],
  ['SharePoint', 'Create team sites and shared libraries.', msIcon('SharePoint'), 'Connected services']
].map(([name, description, icon, group]) => ({ name, description, icon, group }));

const googleApps = [
  ['Docs', 'Create documents together.', gIcon('docs_2020q4'), 'Everyday applications'],
  ['Sheets', 'Work together in spreadsheets.', gIcon('sheets_2020q4'), 'Everyday applications'],
  ['Slides', 'Build presentations together.', gIcon('slides_2020q4'), 'Everyday applications'],
  ['Gmail', 'Business email on your domain.', gIcon('gmail_2020q4'), 'Everyday applications'],
  ['Forms', 'Collect responses and run quizzes.', gIcon('forms'), 'Everyday applications'],
  ['Gemini', 'Draft emails and use AI chat.', gIcon('gemini'), 'Connected services'],
  ['Meet', 'Host video meetings.', gIcon('meet_2020q4'), 'Connected services'],
  ['Calendar', 'Schedule people and events.', gIcon('calendar_2020q4'), 'Connected services'],
  ['Chat', 'Keep conversations connected.', gIcon('chat_2020q4'), 'Connected services'],
  ['Drive', 'Store and share team files.', gIcon('drive_2020q4'), 'Connected services']
].map(([name, description, icon, group]) => ({ name, description, icon, group }));

const msBase = {
  family: 'Microsoft 365', category: 'Business productivity', publisher: 'Microsoft', vendor: 'microsoft',
  source: 'https://www.microsoft.com/en-in/microsoft-365/business/microsoft-365-plans-and-pricing',
  requirements: [
    ['Desktop', 'Supported Windows or macOS version; check Microsoft’s current system requirements.'],
    ['Web', 'A current supported browser and internet connection.'],
    ['Mobile', 'Microsoft 365 apps for supported iOS and Android devices.']
  ],
  delivery: ['Complete your order for the selected licence in Brio’s store.', 'Follow the digital fulfilment and account instructions provided by Brio after purchase.', 'Assign the licence in your Microsoft 365 environment and start using the included services.'],
  deliveryNote: 'Digital subscription. Fulfilment timing, tenant setup and renewal terms are confirmed during Brio’s order process.'
};
const gwBase = {
  family: 'Google Workspace', category: 'Business productivity', publisher: 'Google', vendor: 'google',
  source: 'https://workspace.google.com/pricing.html',
  requirements: [
    ['Web', 'A current supported browser and internet connection.'],
    ['Mobile', 'Google Workspace apps for supported Android and iOS devices.'],
    ['Administration', 'A business domain and access to DNS settings may be needed for email setup.']
  ],
  delivery: ['Complete your order for the selected subscription in Brio’s store.', 'Follow the digital fulfilment and domain setup instructions provided by Brio.', 'Assign users in the Google Admin console and start using Workspace.'],
  deliveryNote: 'Digital subscription. Fulfilment timing, domain setup and renewal terms are confirmed during Brio’s order process.'
};

const product = (base, details) => ({ ...base, ...details, fullName: `${base.family} ${details.name}` });

export const products = {
  'microsoft-365-business-basic': product(msBase, {
    name: 'Business Basic', slug: 'microsoft-365-business-basic',
    overviewTitle: 'A connected foundation for everyday work.',
    short: 'Business email, cloud storage and teamwork with web and mobile Microsoft 365 apps.',
    overview: 'Business Basic gives small teams a connected place for email, files and collaboration. It is designed for organisations that work mainly in a browser or on mobile devices and do not require the installable desktop Office apps.',
    highlights: ['Custom business email', 'Web and mobile Office apps', '1 TB OneDrive storage per user', 'Teams meetings and chat'],
    apps: microsoftApps,
    features: [
      { category: 'Create', title: 'Work in a browser or on mobile', text: 'Use web and mobile versions of Word, Excel and PowerPoint to create and collaborate.' },
      { category: 'Communicate', title: 'Email and calendar on your domain', text: 'Exchange and Outlook bring business email and scheduling into one place.' },
      { category: 'Collaborate', title: 'Meet and share as a team', text: 'Use Teams, OneDrive and SharePoint to keep conversations and files connected.' }
    ],
    specs: [['Licence model', 'Per-user business subscription'], ['Users', 'One assigned user per licence; business plans support up to 300 users'], ['Office apps', 'Web and mobile versions; desktop Office apps are not included'], ['Cloud storage', '1 TB OneDrive per user'], ['Platforms', 'Web, iOS and Android; supported desktop browsers']],
    faqs: [
      ['Does this include desktop Word and Excel?', 'No. Business Basic includes web and mobile versions. For installable desktop apps, review Business Standard.'],
      ['How many people can use one licence?', 'Each licence is assigned to one user. Add a licence for each person who needs access.'],
      ['Is Teams included?', 'Yes. Brio lists Teams for this edition. You can chat, call and host video meetings.']
    ]
  }),
  'microsoft-365-business-standard': product(msBase, {
    name: 'Business Standard', slug: 'microsoft-365-business-standard',
    overviewTitle: 'Desktop Office apps with business email',
    short: 'Install Word, Excel, PowerPoint and Outlook, use your own email domain and host webinars in Teams.',
    overview: 'Business Standard suits teams that need to work offline as well as share files online. Draft a proposal in Word, send a OneDrive link through Outlook and review the same document together in Teams.',
    highlights: ['Desktop, web and mobile Office apps', 'Custom business email', '1 TB OneDrive storage per user', 'Teams meetings and webinars with registration'],
    apps: microsoftApps,
    features: [
      { category: 'Productivity', title: 'Edit files offline', text: 'Save a OneDrive file locally before you travel. Edit it in the desktop app and sync your changes when you reconnect.' },
      { category: 'Communication', title: 'Bring email and meetings together', text: 'Use a professional address on your domain with Exchange and Outlook. Teams adds chat, calls and online meetings.' },
      { category: 'Cloud files', title: 'Keep the latest work within reach', text: 'OneDrive provides 1 TB of personal cloud storage per user. SharePoint supports shared team sites and document libraries.' },
      { category: 'Administration', title: 'Manage people and access', text: 'Central administration helps you assign licences, manage users and apply the core identity and security controls available in Business Standard.' }
    ],
    specs: [['Publisher', 'Microsoft'], ['Licence model', 'Per-user business subscription'], ['Users', 'One assigned user per licence; business plans support up to 300 users'], ['Office apps', 'Desktop, web and mobile versions'], ['Cloud storage', '1 TB OneDrive per user'], ['Business email', 'Custom domain with Exchange Online'], ['Platforms', 'Windows, macOS, web, iOS and Android'], ['Deployment', 'Digital subscription; apps and services are accessed through a Microsoft 365 account']],
    faqs: [
      ['What does Business Standard include?', 'Desktop, web and mobile productivity apps, business email, OneDrive storage and SharePoint. This edition also includes Teams meetings and webinars.'],
      ['How many people can use one licence?', 'One licence is assigned to one user. Microsoft 365 business plans support organisations with up to 300 users.'],
      ['Can I use the apps on more than one device?', 'The subscription is assigned to a person, not a single device. Microsoft allows sign-in on multiple supported devices, subject to its current activation limits.'],
      ['Does it include full Microsoft 365 Copilot?', 'No. Copilot in the Office apps and grounded in your work data requires a separate qualifying licence or a plan that includes it.'],
      ['How is my subscription activated?', 'Brio’s order flow confirms the exact fulfilment process. Once your subscription is provisioned, an administrator assigns the licence to the intended user in Microsoft 365.'],
      ['What happens at renewal?', 'The applicable billing and renewal terms depend on the selected Brio offer and are shown in the order process.']
    ]
  }),
  'microsoft-365-business-premium': product(msBase, {
    name: 'Business Premium', slug: 'microsoft-365-business-premium',
    overviewTitle: 'Productivity with protection built around your business.',
    short: 'The Business Standard productivity experience with advanced security and device management.',
    overview: 'Business Premium is for organisations that want familiar Microsoft 365 apps and collaboration with added protection for people, devices and business data. It combines the desktop productivity experience with identity, endpoint and threat protection capabilities.',
    highlights: ['Desktop, web and mobile Office apps', 'Business email and 1 TB OneDrive storage', 'Advanced identity and device controls', 'Defender for Business'],
    apps: microsoftApps,
    features: [
      { category: 'Productivity', title: 'Work across devices', text: 'Use installable Office apps with cloud-based email, files and teamwork.' },
      { category: 'Protection', title: 'Help defend your business', text: 'Defender for Business and advanced protection features help guard against common threats.' },
      { category: 'Management', title: 'Manage access and devices', text: 'Use Microsoft Intune and identity controls to apply policies to company data and devices.' }
    ],
    specs: [['Licence model', 'Per-user business subscription'], ['Users', 'One assigned user per licence; business plans support up to 300 users'], ['Office apps', 'Desktop, web and mobile versions'], ['Cloud storage', '1 TB OneDrive per user'], ['Security', 'Defender for Business and advanced identity protection'], ['Device management', 'Microsoft Intune'], ['Platforms', 'Windows, macOS, web, iOS and Android']],
    faqs: [['Does Premium include the Office desktop apps?', 'Yes. Business Premium includes desktop, web and mobile productivity apps.'], ['Is Copilot included?', 'Full Microsoft 365 Copilot is separate unless the specific offer says otherwise.'], ['How many people can use one licence?', 'Each licence is assigned to one user.']]
  }),
  'google-workspace-business-starter': product(gwBase, {
    name: 'Business Starter', slug: 'google-workspace-business-starter',
    overviewTitle: 'A simple place for your team to get work done.',
    short: 'Professional email and essential Google Workspace collaboration for small teams.',
    overview: 'Business Starter gives teams a shared foundation for email, meetings, documents and files. It works in the browser and on mobile, making it a practical starting point for organisations moving to a managed business workspace.',
    highlights: ['Custom business email', '30 GB pooled storage per user', 'Meetings for up to 100 participants', 'Google’s core collaboration apps'],
    apps: googleApps,
    features: [{ category: 'Communication', title: 'Use your business identity', text: 'Gmail and Calendar support day-to-day communication on your domain.' }, { category: 'Collaboration', title: 'Create together', text: 'Docs, Sheets and Slides make shared editing straightforward.' }, { category: 'Meetings', title: 'Connect from anywhere', text: 'Google Meet supports video meetings for up to 100 participants.' }],
    specs: [['Licence model', 'Per-user Workspace subscription'], ['Users', 'One licence per person, up to 300 users'], ['Storage', '30 GB pooled storage per user'], ['Video meetings', 'Up to 100 participants'], ['Access', 'Web and supported mobile apps']],
    faqs: [['How much storage is included?', 'Business Starter provides 30 GB pooled storage per user.'], ['Do I need a domain?', 'Use a domain you control. Your administrator may need to verify ownership and update your mail records.'], ['How do users get access?', 'An administrator assigns the purchased subscription to users in Google Admin.']]
  }),
  'google-workspace-business-standard': product(gwBase, {
    name: 'Business Standard', slug: 'google-workspace-business-standard',
    overviewTitle: 'More room to create, meet and collaborate.',
    short: 'More space and richer meetings for growing teams working in Google Workspace.',
    overview: 'Business Standard builds on the Workspace essentials with larger pooled storage, enhanced video meetings and broader Gemini assistance. It is suited to teams that rely on shared files, frequent meetings and fast collaboration.',
    highlights: ['Custom business email', '2 TB pooled storage per user', 'Meetings with recording and noise cancellation', 'Gemini in more Workspace apps'],
    apps: googleApps,
    features: [{ category: 'Storage', title: 'Give work room to grow', text: '2 TB pooled storage per user supports larger shared collections of files.' }, { category: 'Meetings', title: 'Make meetings more useful', text: 'Meet supports recording, noise cancellation and up to 150 participants.' }, { category: 'Creation', title: 'Create and collaborate', text: 'Use Docs, Sheets and Slides with expanded Gemini assistance where available.' }],
    specs: [['Licence model', 'Per-user Workspace subscription'], ['Users', 'One licence per person, up to 300 users'], ['Storage', '2 TB pooled storage per user'], ['Video meetings', 'Up to 150 participants, with recording and noise cancellation'], ['Access', 'Web and supported mobile apps']],
    faqs: [['How much storage is included?', 'Business Standard provides 2 TB pooled storage per user.'], ['Can meetings be recorded?', 'Yes. Google lists meeting recording and noise cancellation for Business Standard.'], ['How do users get access?', 'An administrator assigns the purchased subscription in Google Admin.']]
  }),
  'google-workspace-business-plus': product(gwBase, {
    name: 'Business Plus', slug: 'google-workspace-business-plus',
    overviewTitle: 'Collaboration with added capacity and control.',
    short: 'Workspace collaboration with more storage and added security and compliance controls.',
    overview: 'Business Plus supports teams that need more capacity and stronger administration. It includes the Workspace collaboration apps alongside larger pooled storage, Vault and advanced endpoint management.',
    highlights: ['5 TB pooled storage per user', 'Meetings for up to 500 participants', 'Google Vault', 'Advanced endpoint management'],
    apps: googleApps,
    features: [{ category: 'Storage', title: 'Store more shared work', text: '5 TB pooled storage per user gives growing teams more capacity.' }, { category: 'Meetings', title: 'Bring larger groups together', text: 'Google Meet supports meetings of up to 500 participants.' }, { category: 'Control', title: 'Keep more oversight', text: 'Vault and advanced endpoint management add retention and device controls.' }],
    specs: [['Licence model', 'Per-user Workspace subscription'], ['Users', 'One licence per person, up to 300 users'], ['Storage', '5 TB pooled storage per user'], ['Video meetings', 'Up to 500 participants'], ['Additional controls', 'Google Vault and advanced endpoint management'], ['Access', 'Web and supported mobile apps']],
    faqs: [['What does Vault do?', 'Google Vault supports retention, search and export for supported Workspace data.'], ['How much storage is included?', 'Business Plus provides 5 TB pooled storage per user.'], ['How do users get access?', 'An administrator assigns the purchased subscription in Google Admin.']]
  })
};
