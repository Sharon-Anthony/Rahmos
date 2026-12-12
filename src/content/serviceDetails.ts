export type ServiceDetail = {
  slug: string;
  eyebrow: string;
  headline: string;
  intro: string;
  facts: { label: string; value: string }[];
  included: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  documents: string[];
  goodToKnow: string;
  faqs: { q: string; a: string }[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "company-setup",
    eyebrow: "Company setup & formation",
    headline: "A company that fits the way you plan to work.",
    intro:
      "Mainland, free zone or offshore: each route changes where you can trade, who you can hire and what you will pay every year. We start with your activity and your goals, then build the setup around them.",
    facts: [
      { label: "Best for", value: "Founders, investors, foreign companies" },
      { label: "Routes", value: "Mainland · Free zone · Offshore" },
      { label: "Typical timeline", value: "A few days to a few weeks" },
    ],
    included: [
      { title: "Jurisdiction advice", text: "A plain comparison of mainland, free zone and offshore for your activity, budget and visa needs." },
      { title: "Trade name & initial approval", text: "Name checks and reservation, then initial approval from the licensing authority." },
      { title: "Licence & registration", text: "Activity selection, application filing, and collection of your trade licence and registration documents." },
      { title: "Office or flexi-desk", text: "Help meeting the registered-address requirement of your chosen authority." },
      { title: "Next steps, planned", text: "We line up visas, banking and tax registration so nothing waits on something else." },
    ],
    steps: [
      { title: "Discovery call", text: "We learn what you will sell, where, and to whom." },
      { title: "Choose the structure", text: "You get a recommended route with costs laid out in writing." },
      { title: "Documents & approvals", text: "We prepare and file everything, and keep you updated at each approval." },
      { title: "Licence issued", text: "You receive your licence and company documents, ready to trade." },
    ],
    documents: [
      "Passport copies of all shareholders and managers",
      "Passport-size photographs",
      "Proposed trade names (a few options)",
      "Intended business activities",
      "Proof of address and contact details",
      "Corporate documents, if a company is a shareholder",
    ],
    goodToKnow:
      "Requirements differ between authorities and change from time to time. We confirm the current list for your chosen jurisdiction before you pay anything.",
    faqs: [
      { q: "Mainland or free zone: which is right for my business?", a: "The right jurisdiction depends on your business activities, target market, operational requirements, and long-term objectives. Mainland companies generally offer broader flexibility to conduct business across the UAE, while free zones provide jurisdiction-specific benefits, licensing options, and business incentives." },
      { q: "Is 100% foreign ownership allowed?", a: "Yes. 100% foreign ownership is permitted for most business activities across UAE mainland and free zones." },
      { q: "What does Dubai free zone company formation cost?", a: "It depends on the free zone, business activity and number of visas. We give you an itemised quote with government fees and our fees before you commit." },
      { q: "Do you offer Dubai company formation for UK residents?", a: "Yes, we support UK-based founders. Requirements depend on the jurisdiction and activity, and we confirm them at your first consultation." },
      { q: "Do I need to live in the UAE to set up?", a: "Not always. Some steps can be completed remotely. We tell you upfront which ones need you in person." },
      { q: "How long does it take?", a: "It varies by authority and how ready your documents are. We give you a realistic timeline for your route before we begin." },
    ],
  },
  {
    slug: "visa-processing",
    eyebrow: "Visa processing",
    headline: "Residency without the running around.",
    intro:
      "Investor, partner, employee or family: every visa follows a sequence of permits, medicals and biometrics. We manage the sequence so you only show up when you are needed.",
    facts: [
      { label: "Best for", value: "Owners, employers, families" },
      { label: "Visa types", value: "Investor · Employment · Family" },
      { label: "Typical timeline", value: "Often within a couple of weeks" },
    ],
    included: [
      { title: "Entry permits", text: "Applications for people applying from outside the UAE." },
      { title: "Status change", text: "Converting a visit status to residency from inside the country." },
      { title: "Medical & Emirates ID", text: "Booking the medical test and Emirates ID biometrics at approved centres." },
      { title: "Visa stamping", text: "Final stamping and issue of your residence visa." },
      { title: "Renewals & cancellations", text: "Reminders and handling before expiry, so nothing lapses." },
      { title: "Family & dependent visas", text: "Visas for your spouse, children and parents, from entry permit to Emirates ID." },
    ],
    steps: [
      { title: "Eligibility check", text: "We confirm which visa category you qualify for." },
      { title: "Permit or status change", text: "We file the entry permit or convert your status." },
      { title: "Medical & biometrics", text: "We book your appointments, tell you what to bring and guide you on what to do at each step." },
      { title: "Visa issued", text: "Your residence visa is stamped and Emirates ID follows." },
    ],
    documents: [
      "Passport valid for at least six months",
      "Recent passport-style photograph",
      "Company trade licence (investor or employment visas)",
      "Employment contract or offer letter (employees)",
      "Attested marriage or birth certificates (family visas)",
      "Proof of accommodation, where required",
      "Marriage and birth certificates (attested), for family visas",
    ],
    goodToKnow:
      "Processing times and requirements depend on the visa type and the issuing authority. We give you the current checklist before we file.",
    faqs: [
      { q: "Can I sponsor my family?", a: "Usually yes, if you hold a valid residence visa and meet the income and accommodation requirements. We check these with you first." },
      { q: "Do I have to be in the UAE?", a: "Some steps, such as the medical test and biometrics, need you here in person. We schedule them to keep your time in the country short." },
      { q: "What if my visa is about to expire?", a: "Tell us as early as you can. We handle renewal so there is no gap in your status." },
    ],
  },
  {
    slug: "bank-accounts",
    eyebrow: "Bank account processing",
    headline: "A corporate account, opened without the guesswork.",
    intro:
      "Banks look closely at who owns a company and what it does. We prepare your file the way compliance teams like to see it, and stay with it until the account is active.",
    facts: [
      { label: "Best for", value: "New and existing companies" },
      { label: "We handle", value: "Documents · KYC · Bank liaison" },
      { label: "Typical timeline", value: "Varies by bank and profile" },
    ],
    included: [
      { title: "Bank selection", text: "We match your profile and activity to maximise your chances of successful account opening." },
      { title: "Document preparation", text: "A clean, complete application pack so there are fewer back-and-forth requests." },
      { title: "KYC coordination", text: "We help you answer compliance questions clearly and consistently." },
      { title: "Follow-up", text: "We ensure your business banking application is taken through to account opening." },
    ],
    steps: [
      { title: "Profile review", text: "We look at your structure, activity and source of funds." },
      { title: "Choose the bank", text: "We recommend the best-fit options and explain why." },
      { title: "Submit the application", text: "We prepare and submit your documents, then handle questions." },
      { title: "Account active", text: "You complete any in-person steps and start banking." },
    ],
    documents: [
      "Trade licence and company incorporation documents",
      "Passports and Emirates IDs of owners and signatories",
      "Business plan or description of activity",
      "Proof of address",
      "Source-of-funds information",
      "Contracts or invoices with customers or suppliers, where relevant",
    ],
    goodToKnow:
      "Banking Made Seamless. We secure the right banking solution, tailored to your business profile and requirements.",
    faqs: [
      { q: "Is UAE corporate bank account opening guaranteed?", a: "No. Each bank makes its own due diligence and approval decision. We provide UAE corporate bank account opening assistance: preparing documents, introducing suitable banks and following up." },
      { q: "Can you ensure successful bank account opening?", a: "We carefully assess your business profile, identify the most suitable banking partner, and manage the application with precision to ensure it meets the bank's requirements and is positioned for a smooth approval process." },
      { q: "Is a physical bank visit required to open an account?", a: "Not necessarily. Depending on your business profile and the bank's requirements, the account opening process can be completed entirely remotely or may require a one-time visit. We guide you through the most convenient option." },
      { q: "Can I open an account before my company is fully set up?", a: "Usually the licence is required first. We plan the order of steps so there is no wasted time." },
    ],
  },
  {
    slug: "accounting",
    eyebrow: "Accounting & bookkeeping",
    headline: "Books you can actually read.",
    intro:
      "Good accounts tell you where the business stands, not just what it owes. We keep your records tidy, report in plain language, and make sure you are ready for audit or tax filing.",
    facts: [
      { label: "Best for", value: "Owners who want clear numbers" },
      { label: "We handle", value: "Bookkeeping · Reports · Year-end" },
      { label: "Rhythm", value: "Monthly or quarterly" },
    ],
    included: [
      { title: "Day-to-day bookkeeping", text: "Sales, purchases, bank and expense records kept up to date." },
      { title: "Management reports", text: "Profit and loss, balance sheet and cash position, explained simply." },
      { title: "Year-end accounts", text: "Financial statements prepared and ready for audit where required." },
      { title: "Tax-ready records", text: "Books arranged so VAT and corporate tax filings are straightforward." },
    ],
    steps: [
      { title: "Set up", text: "We review your current records and agree how you will share documents." },
      { title: "Regular bookkeeping", text: "We record transactions and reconcile your bank accounts." },
      { title: "Review & report", text: "You receive reports and a short call to talk through them." },
      { title: "Year-end close", text: "We prepare final accounts and support your auditor if needed." },
    ],
    documents: [
      "Bank statements",
      "Sales and purchase invoices",
      "Expense receipts",
      "Payroll records",
      "Previous accounts, if any",
      "Trade licence and VAT or tax registration details",
    ],
    goodToKnow:
      "Whether your company needs an audit depends on its licence and jurisdiction. We tell you what applies to you.",
    faqs: [
      { q: "What software do you use?", a: "We work with common cloud accounting tools and can adapt to what you already use. Confirm the exact tools with us on your first call." },
      { q: "Can you catch up on past months?", a: "Yes. We can clean up and complete earlier periods before starting regular bookkeeping." },
      { q: "Do I need an audit?", a: "It depends on your jurisdiction and licence type. We check this for you." },
    ],
  },
  {
    slug: "tax-advisory",
    eyebrow: "Tax advisory: VAT, CT & Invoice",
    headline: "Registered on time. Filed correctly.",
    intro:
      "UAE tax rules are clear once someone explains them in order. We register you, file for you, and answer to the Federal Tax Authority on your behalf.",
    facts: [
      { label: "Best for", value: "Any UAE business" },
      { label: "Covers", value: "VAT · Corporate tax · Invoice" },
      { label: "Liaison", value: "Federal Tax Authority (FTA)" },
    ],
    included: [
      { title: "VAT registration", text: "We assess whether you must or may register, then file with the FTA." },
      { title: "VAT returns", text: "Preparation and submission of your returns on schedule." },
      { title: "Corporate tax registration", text: "Registration and compliance support for UAE corporate tax." },
      { title: "Corporate tax returns", text: "Preparation and filing, with records organised for the year." },
      { title: "Transfer pricing guidance", text: "Advice where related-party transactions make it relevant." },
      { title: "FTA correspondence", text: "We respond to queries and notices for you." },
    ],
    steps: [
      { title: "Tax health check", text: "We review your activity and income to see what applies." },
      { title: "Register", text: "We submit your VAT and corporate tax registrations." },
      { title: "File on schedule", text: "We prepare returns and remind you before every deadline." },
      { title: "Stay compliant", text: "Ongoing advice as your business and the rules change." },
    ],
    documents: [
      "Trade licence and company documents",
      "Owners' passports and Emirates IDs",
      "Financial statements or management accounts",
      "Sales and purchase records",
      "Existing FTA login details, if registered",
      "Contracts with related parties, where relevant",
    ],
    goodToKnow:
      "Tax thresholds, rates and deadlines are set by law and can change. We confirm the current position for your business in writing.",
    faqs: [
      { q: "Do I have to register for VAT?", a: "It depends on your taxable turnover. Registration becomes mandatory above a set threshold, and is optional below it. We check where you stand." },
      { q: "Does corporate tax apply to free zone companies?", a: "Free zone companies must register, and some may qualify for special treatment if they meet certain conditions. We assess this for your company." },
      { q: "What if I missed a deadline?", a: "Speak to us straight away. Late filing can carry penalties, and we can help you put things right." },
    ],
  },
  {
    slug: "consulting-compliance",
    eyebrow: "Management consulting & PRO services",
    headline: "The steady hand behind a growing business.",
    intro:
      "Licences expire, shareholders change and rules move. We keep your paperwork in order and give practical advice when you are deciding how to structure and grow.",
    facts: [
      { label: "Best for", value: "Established companies" },
      { label: "Covers", value: "PRO · Renewals · Advisory" },
      { label: "Rhythm", value: "Ongoing or one-off" },
    ],
    included: [
      { title: "Corporate secretarial", text: "Records, resolutions and amendments to your company documents." },
      { title: "Licence renewals", text: "Renewals tracked and filed ahead of expiry." },
      { title: "Establishment card", text: "Issue and renewal of your establishment card." },
      { title: "Management advisory", text: "A sounding board on structure, growth and governance." },
    ],
    steps: [
      { title: "Compliance review", text: "We list every licence, card and filing your company has." },
      { title: "Calendar", text: "You get one calendar of deadlines, so nothing sneaks up on you." },
      { title: "We handle it", text: "We file and collect, and send you confirmation each time." },
      { title: "Advise", text: "We meet regularly to talk through what comes next." },
    ],
    documents: [
      "Trade licence and establishment card",
      "Memorandum or articles of association",
      "Owners' and managers' passports",
      "Tenancy contract or registered address proof",
      "Previous amendment or renewal records",
    ],
    goodToKnow:
      "Renewal rules differ by authority and some penalties build up daily. The earlier you tell us about an expiry, the better.",
    faqs: [
      { q: "How early should I start a licence renewal?", a: "As early as possible: ideally a few weeks before expiry. We track dates for our ongoing clients." },
      { q: "Can you act as my PRO only?", a: "Yes. You can use our PRO service on its own, without any of our other services." },
      { q: "Do you offer one-off advice?", a: "Yes. Ask us for a single consultation if you only need guidance on a specific decision." },
    ],
  },
  {
    slug: "golden-visa",
    eyebrow: "Golden Visa",
    headline: "Long-term UAE residency, without the guesswork.",
    intro:
      "The Golden Visa gives eligible investors, entrepreneurs, specialised professionals and property owners long-term residency in the UAE. We check which category you qualify for and manage the full application.",
    facts: [
      { label: "Best for", value: "Investors, entrepreneurs, professionals" },
      { label: "Validity", value: "Long-term residency" },
      { label: "Typical timeline", value: "Varies by category" },
    ],
    included: [
      { title: "Eligibility check", text: "We review your profile and tell you which Golden Visa category fits you." },
      { title: "Document preparation", text: "We prepare and review every document before submission." },
      { title: "Application filing", text: "We submit your application and follow up with the authority." },
      { title: "Medical, Emirates ID & stamping", text: "We arrange the remaining steps until your visa is issued." },
      { title: "Family inclusion", text: "Guidance on adding your spouse and children to your residency." },
    ],
    steps: [
      { title: "Eligibility review", text: "We confirm the category and requirements that apply to you." },
      { title: "Document collection", text: "You send your documents and we check them." },
      { title: "Application", text: "We file and track your application." },
      { title: "Visa issued", text: "Medical test, Emirates ID and visa stamping are completed." },
    ],
    documents: [
      "Passport copy and photographs",
      "Proof of qualification (investment, property, business, salary or certificates, depending on category)",
      "Current visa and Emirates ID, if resident",
      "Health insurance details",
    ],
    goodToKnow:
      "Criteria and thresholds are set by the authorities and can change. We confirm the current requirements for your category before you start.",
    faqs: [
      { q: "Who can apply for a Golden Visa?", a: "Several groups can qualify, including investors, entrepreneurs, property owners and certain professionals. We check which route fits you." },
      { q: "Can my family be included?", a: "In most cases yes. We guide you on adding your spouse and children." },
      { q: "Do I need to live in the UAE?", a: "Requirements on stay depend on the category. We explain the rules for yours." },
    ],
  },
  // {
  //   slug: "pro-services",
  //   eyebrow: "PRO services",
  //   headline: "Government paperwork, off your desk.",
  //   intro:
  //     "Our Public Relations Officers handle your dealings with UAE government departments, so renewals, approvals and amendments are filed correctly and on time.",
  //   facts: [
  //     { label: "Best for", value: "Companies of every size" },
  //     { label: "Works with", value: "Mainland and free zone entities" },
  //     { label: "Engagement", value: "One-off or ongoing" },
  //   ],
  //   included: [
  //     { title: "Licence renewals", text: "Tracked and filed ahead of expiry." },
  //     { title: "Establishment card", text: "Issue and renewal of your establishment card." },
  //     { title: "Document attestation", text: "Attestation and legalisation of commercial and personal documents." },
  //     { title: "Amendments", text: "Changes to activities, partners, managers, name or address." },
  //     { title: "Employee visa paperwork", text: "Visa and labour processing for your staff." },
  //   ],
  //   steps: [
  //     { title: "Tell us what you need", text: "Share the task or let us review your licence and card dates." },
  //     { title: "We prepare and file", text: "We collect documents and submit them to the right authority." },
  //     { title: "We follow up", text: "We chase approvals and collect the results." },
  //     { title: "Confirmation", text: "You receive the finished documents and a confirmation each time." },
  //   ],
  //   documents: [
  //     "Trade licence and establishment card",
  //     "Memorandum or articles of association",
  //     "Owners' and managers' passports",
  //     "Tenancy contract or registered address proof",
  //   ],
  //   goodToKnow:
  //     "Some penalties build up daily after expiry. Tell us about upcoming dates early and we will handle the rest.",
  //   faqs: [
  //     { q: "Can I use your PRO service on its own?", a: "Yes. You do not need any of our other services." },
  //     { q: "Do you handle one-off tasks?", a: "Yes. We take single tasks as well as ongoing support." },
  //     { q: "Do you track renewal dates?", a: "Yes, for our ongoing clients, so nothing expires unnoticed." },
  //   ],
  // },
  {
    slug: "trademark-registration",
    eyebrow: "Trademark registration",
    headline: "Your brand, legally yours.",
    intro:
      "Registering your trademark protects your name and logo from being used by others. We search, file and follow your application through to the registration certificate.",
    facts: [
      { label: "Best for", value: "Businesses, founders, brands" },
      { label: "Protects", value: "Names, logos and slogans" },
      { label: "Typical timeline", value: "Several months" },
    ],
    included: [
      { title: "Availability search", text: "We check whether your mark is already taken or too similar to another." },
      { title: "Class selection", text: "We pick the right trademark classes for your goods and services." },
      { title: "Filing", text: "We prepare and submit your application." },
      { title: "Follow-up", text: "We answer queries and objections from the authority." },
      { title: "Certificate & renewal", text: "You receive your certificate, and we remind you before renewal is due." },
    ],
    steps: [
      { title: "Brand search", text: "We check availability before you spend on filing." },
      { title: "File", text: "We submit your application in the correct classes." },
      { title: "Examination", text: "We handle any questions from the authority." },
      { title: "Registration", text: "Your mark is registered and the certificate is issued." },
    ],
    documents: [
      "Trade licence copy (for companies) or passport copy (for individuals)",
      "Logo file in high resolution, if registering a logo",
      "List of goods or services",
      "Power of attorney, if required",
    ],
    goodToKnow:
      "Registration generally protects you only in the country where you file. If you sell abroad, ask us about registering in other markets.",
    faqs: [
      { q: "Do I need a registered company first?", a: "Not always. Individuals can also register a trademark. We confirm what applies to you." },
      { q: "How long does protection last?", a: "Trademarks are registered for a fixed period and can be renewed. We track the dates for you." },
      { q: "Can I register abroad too?", a: "Yes. We can advise on international filing." },
    ],
  },
  {
    slug: "global-company-setup",
    eyebrow: "Global company setup",
    headline: "Set up in the right jurisdiction, wherever it is.",
    intro:
      "We help you form companies in leading international and offshore jurisdictions, and recommend the one that fits your activity, ownership and tax position.",
    facts: [
      { label: "Best for", value: "Holding, trading, investment and funds" },
      { label: "Jurisdictions", value: "20 countries" },
      { label: "Typical timeline", value: "Varies by country" },
    ],
    included: [
      { title: "Jurisdiction comparison", text: "A plain comparison of options for your goals, cost and substance needs." },
      { title: "Incorporation", text: "We prepare and file the incorporation documents." },
      { title: "Registered agent & address", text: "Local agent and registered office where required." },
      { title: "Banking support", text: "Guidance on opening a corporate account for the new entity." },
      { title: "Annual compliance", text: "Renewals, filings and ongoing obligations in each country." },
    ],
    steps: [
      { title: "Discovery call", text: "We learn what the entity will do and who will own it." },
      { title: "Choose the country", text: "You get a recommendation with costs in writing." },
      { title: "Incorporate", text: "We prepare, file and track the application." },
      { title: "Bank and maintain", text: "We support banking and annual compliance." },
    ],
    documents: [
      "Passport copies of all shareholders and directors",
      "Proof of address (recent utility bill or bank statement)",
      "Proposed company names",
      "Business activity description",
      "Source-of-funds information",
    ],
    goodToKnow:
      "Rules on tax, reporting and economic substance differ by country and change often. We confirm the current position before you commit.",
    faqs: [
      { q: "Which countries do you cover?", a: "Cayman Islands, British Virgin Islands, UK, US, China, Singapore, Hong Kong, Bahamas, Panama, Switzerland, Malaysia, India, Cyprus, Malta, Canada, Seychelles, Marshall Islands, Nevis, Belize and Mauritius." },
      { q: "Can I set up without travelling?", a: "In many cases yes. We tell you upfront which steps need you in person." },
      { q: "How do I choose a country?", a: "It depends on your activity, ownership and tax goals. We compare the options with you on a free call." },
    ],
  },
];

export const getServiceDetail = (slug: string) => serviceDetails.find((d) => d.slug === slug);