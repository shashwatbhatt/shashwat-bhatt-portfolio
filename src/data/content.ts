export const profile = {
  name: 'Shashwat Bhatt',
  role: 'Product Manager · Fintech, SaaS & Technology',
  intro: 'Technical Product Manager and product builder with 11+ years across software engineering, fintech and SaaS. I combine engineering foundations and product strategy to take products from discovery through delivery. Today, I prototype hands-on with AI coding tools while leading cross-functional teams toward measurable outcomes.',
  email: 'shashwatbhatt57@gmail.com',
  linkedin: 'https://linkedin.com/in/shashwatbhatt',
  location: 'Bengaluru, India',
};

export const impact = [
  { value: '60% → 86%', label: 'Self-service account creation conversion', company: 'Moniepoint' },
  { value: '$5M', label: 'Annual vendor cost savings', company: 'Tekion' },
  { value: '225%', label: 'Revenue growth through product work', company: 'LottieFiles' },
  { value: '$1M', label: 'Total equity raised', company: 'Clientjoy' },
];

export const experience = [
  { company: 'Moniepoint', role: 'Product Manager', dates: 'Nov 2023 — Nov 2026', points: ['Led individual and business onboarding initiatives supporting millions of accounts; improved self-service account creation conversion from 60% to 86%.', 'Led a USSD billing initiative using customer feedback, support complaints and funnel analysis to identify friction.', 'Reviewed RFCs and merge requests for business logic, security and edge cases.', 'Turned requirements into prototypes, technical specifications, Jira tasks and acceptance criteria.'] },
  { company: 'Tekion', role: 'Product Manager', dates: 'Jul 2022 — Jun 2023', points: ['Led a vehicle cost-sheet and quote-generation solution, replacing a third-party vendor and saving $5 million annually.', 'Onboarded Renault Retail Group in France onto Tekion’s dealership management suite.'] },
  { company: 'LottieFiles', role: 'Product Manager', dates: 'Jun 2021 — Jun 2022', points: ['Led feature development for a creative assets marketplace for designers and engineers.', 'Defined requirements and led a cross-functional team of nine; drove 225% revenue growth through product work.', 'Helped reach a $1.2M+ ARR milestone directly attributable to product work I led.'] },
  { company: 'Clientjoy', role: 'Co-founder & Head of Product', dates: 'Aug 2017 — May 2021', points: ['Built the product from idea to launch, leading product strategy and engineering execution.', 'Developed CRM, invoicing and payments capabilities for agencies and freelancers.', 'Raised $1M in total equity and helped build Clientjoy to a peak headcount of 63 before its acquisition by Synup.'] },
  { company: 'Phoenix Labs', role: 'Software Engineer', dates: 'Jun 2015 — Jul 2017', points: ['Created a real-time productivity app used by 21,000 monthly users.', 'Optimised APIs, reducing response time from 3.5 seconds to 0.9 seconds.', 'Built API integrations, caching layers and web services.'] },
];

export const skills = [
  { title: 'Product', text: 'Product strategy, discovery, roadmapping, analytics, stakeholder management and data privacy.' },
  { title: 'Technical', text: 'Java, observability, SQL, APIs, production monitoring, Git and application security.' },
  { title: 'AI workflows', text: 'Hands-on prototyping with AI coding tools, AI agents and technical specification generation.' },
  { title: 'Tools & domains', text: 'Mixpanel, Metabase, Jira, B2B SaaS, fintech and digital onboarding.' },
];

export const education = { institution: 'L.D. College of Engineering', degree: 'Bachelor of Engineering · Computer Engineering', dates: 'June 2011 — May 2015', university: 'Gujarat Technological University' };

export const servedUsers = ['Moniepoint', 'CRED', 'Swiggy', 'Google', 'Netflix', 'Spotify', 'Amazon', 'Microsoft'];

export const projects = [
  { slug: 'rise-relay', name: 'Rise Relay', group: 'personal', tag: 'Personal · Flutter · Consumer app', summary: 'A playful alarm app that turns one wake-up time into a configurable relay of reminders. Built around the small, familiar frustration of setting several alarms by hand just to get up once.' },
  { slug: 'digital-onboarding', name: 'Digital onboarding', group: 'company', tag: 'Fintech · Moniepoint', image: '/notion/moniepoint.svg', summary: 'Led individual and business onboarding for millions of accounts. Customer and funnel research helped lift self-service account creation conversion from 60% to 86%.' },
  { slug: 'cost-sheets-quotes', name: 'Cost sheets & quotes', group: 'company', tag: 'Automotive · Tekion', image: '/notion/tekion.svg', summary: 'Led a vehicle cost-sheet and quote-generation product that replaced a third-party vendor and delivered $5M in annual savings.' },
  { slug: 'linkjoy', name: 'Linkjoy', group: 'company', tag: 'B2B · SaaS', summary: 'Co-built a social bio link and audience retargeting platform for creators. Reached 210+ customers and generated $1.2M in sales in under a year.' },
  { slug: 'robo-adviser', name: 'Robo-adviser', group: 'company', tag: 'Fintech · Aditya Birla Capital', summary: 'Helped build a personalized online financial planning adviser using 15 algorithms. It processed thousands of data points in about seven seconds and generated 2.4M leads.' },
  { slug: 'iconscout-marketplace', name: 'Iconscout marketplace', group: 'company', tag: 'Marketplace · SaaS · LottieFiles', image: '/notion/iconscout.svg', summary: 'Drove 225% revenue growth and a $1.2M+ ARR milestone directly attributable to product work; reduced churn by 50% and grew DAU/MAU by 300% year over year.' },
  { slug: 'clientjoy', name: 'Clientjoy', group: 'company', tag: 'B2B SaaS · Co-founder', image: '/notion/clientjoy.svg', summary: 'Co-founded and built CRM, invoicing and payments software for agencies and freelancers. Raised $1M, reached $410K revenue, and was acquired by Synup.' },
];

export const projectStories = [
  {
    slug: 'digital-onboarding', name: 'Digital onboarding', company: 'Moniepoint', role: 'Product Manager', category: 'Fintech · Product growth',
    intro: 'Making individual and business account creation easier for millions of customers.',
    challenge: 'Account creation had room to become more self-service. Customer feedback and funnel research helped identify where people were getting stuck.',
    work: ['Led onboarding initiatives for individual and business accounts.', 'Used customer and funnel research to identify friction in self-service account creation.', 'Worked across product delivery to improve the onboarding experience.'],
    outcomes: ['Self-service account creation conversion moved from 60% to 86%.'],
  },
  {
    slug: 'cost-sheets-quotes', name: 'Cost sheets & quotes', company: 'Tekion', role: 'Product Manager', category: 'Automotive · SaaS',
    intro: 'Replacing a third-party tool with cost sheets and quote generation for automotive retail.',
    challenge: 'Dealership teams needed a way to create vehicle cost sheets and quotes within their operating workflow.',
    work: ['Led the cost-sheet and quote-generation product.', 'Worked on the replacement for a third-party vendor.', 'Onboarded Renault Retail Group in France onto Tekion’s dealership management suite.'],
    outcomes: ['$5M in annual savings from replacing the vendor.'],
  },
  {
    slug: 'linkjoy', name: 'Linkjoy', company: 'Linkjoy', role: 'Co-builder', category: 'B2B · SaaS',
    intro: 'A social bio link and audience retargeting platform built for creators.',
    challenge: 'Creators needed a simple destination for their audience and a way to bring visitors back to their work.',
    work: ['Co-built the product for creator bio links and audience retargeting.', 'Helped take the product from an early idea to a working SaaS offering.'],
    outcomes: ['Reached 210+ customers and generated $1.2M in sales in under a year.'],
  },
  {
    slug: 'robo-adviser', name: 'Robo-adviser', company: 'Aditya Birla Capital', role: 'Product contributor', category: 'Fintech · Personal finance',
    intro: 'Bringing personalized online financial planning to a large audience.',
    challenge: 'The product used multiple algorithms and thousands of data points to produce an online financial plan quickly.',
    work: ['Helped build a personalized online financial planning adviser.', 'Worked on a product using 15 algorithms and processing thousands of data points in about seven seconds.'],
    outcomes: ['The experience generated 2.4M leads.'],
  },
  {
    slug: 'iconscout-marketplace', name: 'Iconscout marketplace', company: 'LottieFiles', role: 'Product Manager', category: 'Marketplace · SaaS',
    intro: 'Growing a creative asset marketplace for designers and engineers.',
    overview: 'Iconscout brings creative assets together for designers and engineers. At LottieFiles, I led feature development for the marketplace and worked with a cross-functional team of nine.',
    challenge: 'The product work was tied to marketplace health: growing revenue while improving engagement and retention.',
    work: ['Led feature development for the creative assets marketplace.', 'Defined requirements and guided a cross-functional team of nine through delivery.'],
    outcomes: ['Revenue grew 225%, with product work directly attributable to a $1.2M+ ARR milestone.', 'Reduced churn by 50% and grew DAU/MAU by 300% year over year.'],
  },
  {
    slug: 'clientjoy', name: 'Clientjoy', company: 'Clientjoy', role: 'Co-founder & Head of Product', category: 'B2B SaaS · Startup',
    intro: 'Building client lifecycle software for agencies and freelancers, from the first product idea through acquisition.',
    challenge: 'Agencies and freelancers managed leads, proposals, clients, and invoices across separate tools.',
    work: ['Co-founded and built the product from idea to launch.', 'Developed CRM, invoicing, and payments capabilities.', 'Led product strategy and engineering execution.'],
    outcomes: ['$1M total equity raised, $410K revenue, and acquisition by Synup.', 'Entrepreneur India reported an $800K Pre-Series A round from GVFL in 2020; the $1M figure on this site is total equity raised.'],
    source: { label: 'Read the Entrepreneur India funding report', url: 'https://www.entrepreneur.com/en-in/finance/funding-alert-saas-platform-clientjoy-raises-800000-in/359271' },
  },
];

export const recommendations = [
  { name: 'Foong Wai', role: 'Product Manager, LottieFiles', quote: 'Shashwat stands out with his maturity, helpfulness, work ethic, intelligence, and humility. His technical capabilities coupled with a sharp business and marketing savviness gives him the killer combo to experiment, execute, and deliver repeatable product growth.' },
  { name: 'Shashi Prakash', role: 'Product Manager, Aditya Birla Capital', quote: 'I was really impressed with the technical and management skills exhibited by Shashwat while working on a complex project. He always came prepared with potential solutions and has a customer-centric approach and good business acumen.' },
  { name: 'Grace Kim', role: 'People & Culture Lead, LottieFiles', quote: 'He cared deeply about the growth of every team member as well as his personal growth. Every interaction with Shashwat was uplifting, professional, authentic, and smiley. I would strongly recommend him to a team that may benefit from his caring leadership style.' },
  { name: 'Alyssa Amir', role: 'Product Lead, LottieFiles', quote: 'Shashwat is a true team player. He brings the best out of his teammates and drives exceptional results. I would confidently recommend him as a dedicated and knowledgeable Product person and an all-around great person.' },
];

export const press = [
  { outlet: 'Startup News', title: 'Synup takes over Gujarat’s cloud platform Clientjoy', url: 'https://startupnews.fyi/2024/01/19/social-media-marketing-solutions-provider-synup-takes-over-gujarats-cloud-platform-clientjoy-2/' },
  { outlet: 'Entrepreneur India', title: 'Clientjoy raises $800,000 in funding', url: 'https://www.entrepreneur.com/en-in/finance/funding-alert-saas-platform-clientjoy-raises-800000-in/359271' },
  { outlet: 'YourStory', title: 'SaaS startup Clientjoy raises funding', url: 'https://yourstory.com/2020/11/funding-alert-saas-startup-clientjoy-gvfl' },
];

export const story = { outsideWork: 'On weekends I learn about maths, philosophy and psychology. Generalist, centrist and rational optimist probably describe me best. I also enjoy long walks by the sea and hiking in the mountains.', writingUrl: 'https://app.notion.com/p/d294664cf3d24a09bd2e3923efcbb360', newsletterUrl: 'https://chilipepper.io/form/extrahot-yellowgreen-pimento-c766ec3f-5bb5-499d-83a6-9115933ef26c' };
