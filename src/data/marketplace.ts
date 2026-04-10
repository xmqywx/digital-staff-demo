export interface MarketplaceItem {
  id: string
  name: string
  category: string
  description: string
  fullDescription: string
  author: string
  rating: number
  skillCount: number
  channelCount: number
  price: string
  featured: boolean
  skills: string[]
  channels: string[]
  users: number
}

export const marketplaceCategories = [
  'All',
  'Customer Service',
  'Legal',
  'Education',
  'Tech Support',
  'HR',
  'Sales',
  'Personal',
  'Healthcare',
] as const

export const marketplaceItems: MarketplaceItem[] = [
  {
    id: 'mp-001',
    name: 'Customer Support Pro',
    category: 'Customer Service',
    description:
      'Enterprise-grade customer support digital human with multilingual capabilities and smart escalation.',
    fullDescription:
      'Customer Support Pro is a fully-featured digital human designed for enterprise customer service teams. It handles inquiries across multiple languages, resolves common issues autonomously, and intelligently escalates complex cases to human agents.\n\nBuilt on best practices from thousands of support interactions, it understands context, remembers conversation history, and provides consistent, brand-aligned responses.\n\nIdeal for teams looking to scale their support operations without sacrificing quality or response times.',
    author: 'Digital Staff Team',
    rating: 4.8,
    skillCount: 5,
    channelCount: 8,
    price: '$9/mo',
    featured: true,
    skills: [
      'Knowledge Search',
      'Ticket Creator',
      'Email Composer',
      'Translation',
      'Sentiment Analysis',
    ],
    channels: ['web', 'telegram', 'slack', 'whatsapp', 'email', 'sms', 'discord', 'line'],
    users: 1240,
  },
  {
    id: 'mp-002',
    name: 'Legal Research Assistant',
    category: 'Legal',
    description:
      'Contract review, compliance checks, and regulatory guidance with built-in legal disclaimers.',
    fullDescription:
      'Legal Research Assistant helps legal teams move faster by automating document review, compliance research, and regulatory analysis. It can parse contracts, identify key clauses, and flag potential issues.\n\nEvery response includes appropriate legal disclaimers, and the system is designed to surface relevant precedents and regulations rather than provide definitive legal advice.\n\nPerfect for in-house legal teams, law firms, and compliance departments that need to process large volumes of documents efficiently.',
    author: 'Digital Staff Team',
    rating: 4.6,
    skillCount: 4,
    channelCount: 3,
    price: '$19/mo',
    featured: true,
    skills: ['Knowledge Search', 'Document Reader', 'Web Search', 'Data Analyzer'],
    channels: ['web', 'slack', 'email'],
    users: 380,
  },
  {
    id: 'mp-003',
    name: 'AI Tutor',
    category: 'Education',
    description:
      'Adaptive learning companion that explains concepts, creates quizzes, and tracks progress.',
    fullDescription:
      'AI Tutor is an intelligent learning companion that adapts to each student\'s pace and learning style. It can explain complex concepts in simple terms, generate practice quizzes, and track progress over time.\n\nThe tutor covers a broad range of subjects including mathematics, science, language arts, and programming. It uses the Socratic method to guide students toward understanding rather than simply providing answers.\n\nSuitable for educational institutions, online learning platforms, and individual learners seeking personalized tutoring.',
    author: 'EduTech Labs',
    rating: 4.7,
    skillCount: 4,
    channelCount: 5,
    price: '$12/mo',
    featured: false,
    skills: ['Knowledge Search', 'Data Analyzer', 'Web Search', 'Quiz Generator'],
    channels: ['web', 'telegram', 'discord', 'slack', 'whatsapp'],
    users: 890,
  },
  {
    id: 'mp-004',
    name: 'Tech Support Specialist',
    category: 'Tech Support',
    description:
      'Diagnoses technical issues, walks through solutions, and logs detailed support tickets.',
    fullDescription:
      'Tech Support Specialist is purpose-built for IT help desks and technical support teams. It can diagnose common hardware and software issues, provide step-by-step troubleshooting guides, and automatically log detailed support tickets.\n\nThe system integrates with popular ticketing platforms and can execute diagnostic commands when given appropriate permissions. It learns from resolved tickets to improve future troubleshooting accuracy.\n\nDesigned for IT departments, MSPs, and SaaS companies that need to provide responsive technical support at scale.',
    author: 'Digital Staff Team',
    rating: 4.5,
    skillCount: 5,
    channelCount: 6,
    price: '$9/mo',
    featured: false,
    skills: ['Knowledge Search', 'Code Executor', 'Ticket Creator', 'Web Search', 'Shell Access'],
    channels: ['web', 'slack', 'telegram', 'discord', 'email', 'sms'],
    users: 620,
  },
  {
    id: 'mp-005',
    name: 'HR Onboarding Assistant',
    category: 'HR',
    description:
      'Streamlines employee onboarding, policy lookups, and benefits inquiries with confidentiality.',
    fullDescription:
      'HR Onboarding Assistant automates the employee onboarding experience from day one. It guides new hires through paperwork, explains company policies, answers benefits questions, and schedules orientation sessions.\n\nThe system handles sensitive information with strict confidentiality and can integrate with HR platforms like BambooHR, Workday, and Gusto. It ensures consistent onboarding experiences across departments and locations.\n\nIdeal for growing companies that want to provide a professional onboarding experience without overburdening their HR team.',
    author: 'PeopleOps Co',
    rating: 4.3,
    skillCount: 4,
    channelCount: 4,
    price: '$15/mo',
    featured: false,
    skills: ['Knowledge Search', 'Calendar Manager', 'Email Composer', 'Document Reader'],
    channels: ['web', 'slack', 'email', 'sms'],
    users: 340,
  },
  {
    id: 'mp-006',
    name: 'Sales Development Rep',
    category: 'Sales',
    description:
      'Qualifies leads, schedules demos, follows up with prospects, and updates CRM records.',
    fullDescription:
      'Sales Development Rep automates the top of your sales funnel. It qualifies inbound leads based on your ICP criteria, schedules product demos, sends personalized follow-up emails, and keeps your CRM updated in real-time.\n\nThe system can handle multi-touch outreach sequences and adapts its messaging based on prospect engagement signals. It works around the clock to ensure no lead falls through the cracks.\n\nPerfect for B2B sales teams that want to increase pipeline velocity without hiring additional SDRs.',
    author: 'Digital Staff Team',
    rating: 4.4,
    skillCount: 5,
    channelCount: 5,
    price: '$19/mo',
    featured: true,
    skills: ['CRM Connector', 'Email Composer', 'Calendar Manager', 'Web Search', 'Data Analyzer'],
    channels: ['web', 'email', 'slack', 'telegram', 'whatsapp'],
    users: 510,
  },
  {
    id: 'mp-007',
    name: 'Personal Assistant',
    category: 'Personal',
    description:
      'Versatile daily assistant for schedules, reminders, translations, and general queries.',
    fullDescription:
      'Personal Assistant is a general-purpose digital human that handles your day-to-day productivity tasks. It manages your calendar, sets reminders, translates text between languages, and answers general knowledge questions.\n\nUnlike specialized assistants, it excels at context-switching between different types of tasks throughout the day. It learns your preferences over time and proactively suggests optimizations to your workflow.\n\nGreat for busy professionals, executives, and anyone who wants an always-available assistant across their favorite messaging channels.',
    author: 'Digital Staff Team',
    rating: 4.9,
    skillCount: 4,
    channelCount: 7,
    price: 'Free',
    featured: true,
    skills: ['Calendar Manager', 'Web Search', 'Translation', 'Email Composer'],
    channels: ['web', 'telegram', 'discord', 'slack', 'whatsapp', 'line', 'sms'],
    users: 2100,
  },
  {
    id: 'mp-008',
    name: 'Healthcare Guide',
    category: 'Healthcare',
    description:
      'General health information, appointment scheduling, and medication reminders.',
    fullDescription:
      'Healthcare Guide provides general health information, helps schedule medical appointments, and sends medication reminders. All responses include appropriate medical disclaimers and never replace professional medical advice.\n\nThe system can explain common medical conditions in plain language, help patients prepare for doctor visits, and track basic health metrics over time.\n\nDesigned for healthcare providers, clinics, and wellness platforms that want to improve patient engagement between visits.',
    author: 'MedAssist Inc',
    rating: 3.8,
    skillCount: 3,
    channelCount: 4,
    price: '$29/mo',
    featured: false,
    skills: ['Knowledge Search', 'Calendar Manager', 'Reminder System'],
    channels: ['web', 'sms', 'whatsapp', 'email'],
    users: 180,
  },
  {
    id: 'mp-009',
    name: 'E-commerce Advisor',
    category: 'Customer Service',
    description:
      'Product recommendations, order tracking, and returns handling for online stores.',
    fullDescription:
      'E-commerce Advisor is tailored for online retail businesses. It provides personalized product recommendations based on browsing history and preferences, tracks orders in real-time, and handles returns and exchange requests.\n\nThe system integrates with popular e-commerce platforms like Shopify, WooCommerce, and BigCommerce. It can upsell and cross-sell naturally during conversations, increasing average order value.\n\nPerfect for e-commerce businesses that want to provide 24/7 shopping assistance without maintaining a large support team.',
    author: 'ShopBot Labs',
    rating: 4.2,
    skillCount: 4,
    channelCount: 6,
    price: 'Free',
    featured: false,
    skills: ['Knowledge Search', 'Web Search', 'Email Composer', 'Data Analyzer'],
    channels: ['web', 'whatsapp', 'telegram', 'email', 'sms', 'line'],
    users: 760,
  },
  {
    id: 'mp-010',
    name: 'Content Writer',
    category: 'Personal',
    description:
      'Drafts blog posts, social media content, email newsletters, and marketing copy.',
    fullDescription:
      'Content Writer helps marketing teams and individual creators produce high-quality written content at scale. It can draft blog posts, social media updates, email newsletters, and marketing copy aligned with your brand voice.\n\nThe system learns your tone, style, and brand guidelines over time. It can research topics, suggest outlines, and produce publish-ready drafts that need minimal editing.\n\nIdeal for content marketers, small business owners, and agencies that need to maintain a consistent content publishing cadence.',
    author: 'Digital Staff Team',
    rating: 4.1,
    skillCount: 3,
    channelCount: 3,
    price: '$9/mo',
    featured: false,
    skills: ['Web Search', 'Email Composer', 'Data Analyzer'],
    channels: ['web', 'slack', 'email'],
    users: 430,
  },
]
