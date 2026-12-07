// Content for the demo detail pages (/demos/<slug>), keyed by the demo's slug.
//
// The demo's name, technologies, industries and status are NOT repeated here:
// they come from the CMS (Demos collection), so they are kept in one place.
//
// ONE FIXED TEMPLATE for every demo: the same sections, in the same order, with the same headings.
// Every field below is required and the item counts are fixed, so TypeScript shows an error
// when a demo is missing a section or has too many / too few items.
// Section order on the page:
//   1 hero, 2 product intro, 3 the problem, 4 solutions offered, 5 how it works,
//   (agents: only for demos tagged "Agentic AI" in the CMS), 6 key features, 7 business value,
//   8 demo walkthrough, 9 where it fits, 10 tech stack, 11 call to action.

import type { DetailIconName } from '@/components/democentral/detail/detailIcons'

/** A list of exactly N items, e.g. Exactly<Card, 4>. */
type Exactly<T, N extends number, R extends T[] = []> = R['length'] extends N ? R : Exactly<T, N, [T, ...R]>
/** A list of From to To items (both included), e.g. Between<Card, 4, 6>. */
type Between<T, From extends number, To extends number, R extends T[] = Exactly<T, From>> =
  | R
  | (R['length'] extends To ? never : Between<T, From, To, [...R, T]>)

type Card = { title: string; text: string }

export type DemoDetail = {
  /** Not shown to visitors. 'approved-pending': real content, numbers still need marketing approval.
   *  'draft': written by us, needs real content and marketing approval. */
  contentStatus: 'draft' | 'approved-pending'
  /** 1 HERO: the icon next to the demo name, and the summary under it. */
  heroIcon: DetailIconName
  overview: string
  /** 2 PRODUCT INTRO: badge, title, text and 3 or 4 stat tiles. */
  product: {
    badge: string
    title: string
    text: string
    stats: Between<{ value: string; label: string }, 3, 4>
  }
  /** 3 THE PROBLEM: exactly 4. */
  problems: Exactly<Card, 4>
  /** 4 SOLUTIONS OFFERED: exactly 4. */
  solutions: Exactly<Card, 4>
  /** 5 HOW IT WORKS: 4 to 6 numbered steps. */
  howItWorks: Between<Card, 4, 6>
  /** Agents: only shown (right after How it works) when the demo is tagged "Agentic AI" in the CMS. */
  agents?: { name: string; role: string; text: string }[]
  /** 6 KEY FEATURES: exactly 6. */
  features: Exactly<{ icon: DetailIconName; title: string; text: string }, 6>
  /** 7 BUSINESS VALUE: exactly 4. */
  value: Exactly<{ metric: string; title: string; text: string }, 4>
  /** 8 DEMO WALKTHROUGH: the small line in the video box, e.g. "4 min 37 s walkthrough". */
  videoLength: string
  /** 9 WHERE IT FITS: exactly 4 use cases (the industry tags come from the CMS). */
  useCases: Exactly<Card, 4>
  /** 10 TECH STACK: 4 to 8. */
  techStack: Between<{ name: string; role: string }, 4, 8>
}

export const DEMO_DETAILS: Record<string, DemoDetail> = {
  // Copied from the approved design (Demo_Detail_Intelligent_Document_Automation.html),
  // which copied it from the current live page.
  'intelligent-document-automation': {
    overview:
      'Enterprises handle large volumes of unstructured documents where data extraction is still largely manual, creating bottlenecks, errors and slow cycle times across HR, finance, legal and operations teams. The Intelligent Document Automation Platform uses AI to extract, classify and activate data from any document type with high accuracy. Business teams can automate document intake, remove manual data entry, speed up decisions and keep accuracy at scale.',
    heroIcon: 'doc',
    product: {
      badge: 'Intelligent Document Processing Platform',
      badgeIcon: 'chat',
      title: 'Optira: AI-Powered Document Automation',
      text: 'Automate complex business processes and query all document types with an advanced ChatGPT interface. Achieve 99%+ accuracy with complete data security and privacy compliance.',
      art: `<svg viewBox="0 0 395 230" width="100%" aria-hidden="true">
  <rect x="30" y="30" width="120" height="150" rx="8" fill="#fff" stroke="#e3e8dd" style="filter:drop-shadow(0 6px 12px rgba(0,0,0,.1))"/>
  <rect x="46" y="48" width="56" height="7" rx="3" fill="#3f7a1f"/><rect x="46" y="66" width="88" height="5" fill="#dfe3dc"/>
  <rect x="46" y="80" width="88" height="16" rx="3" fill="#e3ecf8" stroke="#1f5fbf"/><rect x="46" y="106" width="88" height="5" fill="#dfe3dc"/>
  <rect x="46" y="120" width="88" height="16" rx="3" fill="#e3ecf8" stroke="#1f5fbf"/><rect x="46" y="146" width="60" height="5" fill="#dfe3dc"/>
  <path d="M168 105h40M198 95l10 10-10 10" fill="none" stroke="#3f7a1f" stroke-width="3" stroke-linecap="round"/>
  <g fill="#fff" stroke="#3f7a1f" stroke-width="1.5"><rect x="226" y="40" width="140" height="30" rx="6"/><rect x="226" y="80" width="140" height="30" rx="6"/><rect x="226" y="120" width="140" height="30" rx="6"/></g>
  <g fill="#3f7a1f"><circle cx="242" cy="55" r="5"/><circle cx="242" cy="95" r="5"/><circle cx="242" cy="135" r="5"/></g>
  <g fill="#c9d4c0"><rect x="254" y="52" width="90" height="6" rx="3"/><rect x="254" y="92" width="70" height="6" rx="3"/><rect x="254" y="132" width="82" height="6" rx="3"/></g>
  <rect x="226" y="166" width="140" height="40" rx="20" fill="#f2b705"/>
  <text x="296" y="191" text-anchor="middle" font-family="Inter" font-size="13" font-weight="700" fill="#2a2100">99%+ accuracy</text>
</svg>`,
    },
    problems: [
      { text: 'Many different types of documents are stored in different locations, but they are essential for business decisions.' },
      { text: 'Working with these documents is time-consuming, error-prone and very expensive.' },
      { text: 'Business decision makers are limited in their ability to query across all enterprise data.' },
      { text: 'They typically have to look at many dashboards and query many systems to get the information they need.' },
    ],
    solutions: [
      { title: 'Workflow Automation', text: 'Optira automates the workflow of bringing documents into enterprise systems to improve decision making.' },
      { title: 'Saving Time', text: 'Optira makes the process fast, efficient and 99% error free. Enterprises save hours of manual work.' },
      { title: 'Effortless Data Query', text: 'Query across all enterprise data with simple English questions, powered by ChatGPT.' },
      { title: 'Enhanced Search Ability', text: 'No need to know what is where. Users ask a question and get one consolidated answer.' },
    ],
    featuresTitle: 'Features of the IDP solution',
    features: [
      { icon: 'upload', title: 'Document Upload and Processing', text: 'Upload many document types: bank statements, invoices, receipts, vouchers, fax and handwritten notes.' },
      { icon: 'folder', title: 'Flexible Upload Methods', text: 'Upload one by one or in bulk. Automate upload and download by pointing to source folders.' },
      { icon: 'cloud', title: 'Cloud Integration', text: 'Integrate with OneDrive, Azure Blob, Amazon S3, Snowflake, local desktop or drive, cloud, ERP or CRM systems.' },
      { icon: 'calendar', title: 'Scheduled Ingestion', text: 'Schedule ingestion date, time and frequency for automated document processing.' },
      { icon: 'check', title: '99%+ Accuracy', text: 'Digitise documents with 99%+ accuracy, with or without human review.' },
      { icon: 'export', title: 'Multi-Format Export', text: 'Download extracted data as PDF, CSV, TXT or JSON for easy integration.' },
      { icon: 'chat', title: 'ChatGPT Interface', text: 'Ask questions about all your documents in natural language and get instant answers.' },
      { icon: 'db', title: 'ERP Integration', text: 'Send processed data straight into existing enterprise ERP systems for workflow automation.' },
      { icon: 'users', title: 'Multi-Tenant Capabilities', text: 'Enterprise users can onboard their own customers with complete isolation and security.' },
      { icon: 'shield', title: 'VPC Security', text: 'Enterprises can provide access to their VPC for secure uploading and downloading of documents.' },
      { icon: 'tag', title: 'White Labelling', text: 'Enterprises can brand the platform as their own.' },
      { icon: 'lock', title: 'Data Privacy', text: 'A Virtual Private Cloud setup keeps full compliance with data security and privacy rules.' },
    ],
    video: { title: 'Intelligent Document Automation Platform demo', length: '4 min 37 s walkthrough' },
    highlight: {
      title: { before: 'Digitise documents with ', em: '99%+', after: ' accuracy' },
      sub: 'With or without any human intervention.',
      points: [
        'Extract key entities from many file formats, including spreadsheets, CSV, PDFs, documents, images and handwritten notes.',
        'Send processed data straight into existing enterprise ERP systems.',
        'Query processed documents through a custom ChatGPT-style interface.',
        'Full compliance with data security and privacy rules.',
      ],
    },
    industryText: 'Suitable for finance, legal, insurance, healthcare, logistics, retail and compliance workflows.',
    applications: ['Finance', 'Legal', 'Insurance', 'Healthcare', 'Logistics', 'Retail', 'Compliance', 'Banking'],
  },

  // Source: current live page on democentral.ai, copied on 2026-12-07 (ai-search-engine.ts).
  // Edits: em dashes removed and wording tightened (brand copy rules, requirements doc 6.1).
  // TODO: the metrics (sub-second, 86%+, 100M+, 40%, 100%) are from the old page and need marketing approval.
  'ai-search-engine': {
    overview:
      "Employees in global enterprises waste time searching across disconnected systems, and language barriers make cross-regional knowledge slow to reach. Keyword search tools return noisy results that lack context. The AI Search Engine is a multilingual, context-aware enterprise search platform that understands what a query means and surfaces accurate answers from the organisation's knowledge base. Teams find information faster, work across languages more easily, and lose less time to poor search.",
    heroIcon: 'search',
    product: {
      badge: 'RAG-Powered Literature Discovery',
      title: 'AI Search Engine',
      text: 'An advanced Retrieval-Augmented Generation (RAG) system for searching and analysing academic literature. Upload PDFs, run semantic search, generate AI summaries and ask questions about your documents, powered by GPT-4 and sentence transformers.',
    },
    problems: [
      { title: 'Inadequate keyword search', text: 'Keyword search could not handle large, complex repositories. It missed the meaning and context behind a query.' },
      { title: 'Multimodal complexity', text: 'Content came in many formats, including text, tables, images and PDFs, so parsing and retrieval needed multimodal AI.' },
      { title: 'Scalability requirements', text: 'The solution had to handle tens of millions of documents with low latency and controlled cost.' },
      { title: 'Enterprise integration', text: 'Production use needed enterprise-grade integration, security and monitoring.' },
    ],
    howItWorks: [
      { title: 'Upload PDFs', text: 'Upload research papers. Text is extracted automatically.' },
      { title: 'Automatic indexing', text: 'Documents are split into chunks and embedded into vector space.' },
      { title: 'Semantic search', text: 'Ask in natural language and AI finds the most relevant passages.' },
      { title: 'AI analysis', text: 'Get summaries and ask follow-up questions with GPT-4.' },
    ],
    features: [
      { icon: 'search', title: 'Semantic Search', text: 'RAG-based retrieval using sentence transformers and TF-IDF filtering for highly relevant results.' },
      { icon: 'sparkles', title: 'AI Summarisation', text: 'GPT-4 summaries of search results, with context and citations.' },
      { icon: 'chat', title: 'Interactive Q&A', text: 'Ask questions about specific documents in a multi-turn conversation.' },
      { icon: 'upload', title: 'PDF Upload and Indexing', text: 'Upload papers with automatic chunking, embeddings and vector storage.' },
      { icon: 'layers', title: 'Neural Reranking', text: 'Cross-encoder reranking improves result quality and relevance scores.' },
      { icon: 'db', title: 'ChromaDB Integration', text: 'Persistent vector storage with fast similarity search and metadata filters.' },
    ],
    value: [
      { metric: 'Sub-second', title: 'Efficiency', text: 'Millisecond-level retrieval at massive scale with optimised vector search.' },
      { metric: '86%+', title: 'Accuracy', text: 'Better precision and recall, with citation-backed answers and neural reranking.' },
      { metric: '100M+', title: 'Scalability', text: 'Proven support for over 100 million documents with ChromaDB and distributed indexing.' },
      { metric: '40%', title: 'Cost optimisation', text: 'Smart indexing and parallel processing cut infrastructure costs by up to 40%.' },
      { metric: '100%', title: 'Trust', text: 'Every result links to its sources, so it can always be checked.' },
    ],
    video: { title: 'AI Search Engine demo', length: 'Walkthrough video' },
    highlight: {
      title: { before: 'Built for ', em: 'enterprise', after: ' scale' },
      sub: 'Fast, reliable search across millions of documents.',
      points: [
        'Optimised vector search with sub-second response times.',
        'Enterprise-grade error handling and logging.',
        'Handles millions of documents with ChromaDB.',
        'Multi-stage ranking with TF-IDF and neural reranking.',
      ],
    },
    techStack: [
      { name: 'Sentence Transformers', role: 'Embeddings' },
      { name: 'ChromaDB', role: 'Vector database' },
      { name: 'OpenAI GPT-4', role: 'LLM' },
      { name: 'TF-IDF', role: 'Filtering' },
      { name: 'Cross-Encoder', role: 'Reranking' },
      { name: 'PyPDF2', role: 'PDF processing' },
      { name: 'Flask API', role: 'Backend' },
      { name: 'React + TypeScript', role: 'Frontend' },
    ],
    industryText: 'Useful wherever teams need answers from large document collections.',
    useCases: [
      { title: 'Academic research', text: 'Quickly find and analyse relevant papers for literature reviews.' },
      { title: 'Corporate knowledge', text: 'Search internal documents and reports efficiently.' },
      { title: 'Legal research', text: 'Find precedents and relevant case law in document archives.' },
      { title: 'Scientific discovery', text: 'Explore connections across research papers and patents.' },
    ],
  },

  // Source: current live page on democentral.ai, copied on 2026-12-07 (cash-flow-ai-agents.ts).
  // Edits: wording tightened and em dashes removed (brand copy rules, requirements doc 6.1).
  // TODO: the metrics (8 agents, 95%+, 60%, 70%, 3x) are from the old page and need marketing approval.
  'cash-flow-ai-agents': {
    overview:
      'Manual collections are slow, reactive and hard to prioritise across large volumes of outstanding invoices. High DSO and unpredictable cash flow create financial strain that standard AR tools cannot fix. Cash Flow AI Agents automate the collections workflow: they analyse receivables, predict payment risk, rank accounts by priority and trigger the next best action, including outreach and escalation. Finance teams collect cash faster, reduce DSO, lower collection costs and move from chasing payments to managing cash flow ahead of time.',
    heroIcon: 'coins',
    product: {
      badge: 'Intelligent Automation for Efficient Debt Collection',
      title: 'AI-Powered Collections Agent',
      text: 'Turn accounts receivable questions in plain English into actionable answers. Eight specialised agents, coordinated with LangGraph and powered by an LLM with RAG, handle analysis, forecasting and automated email follow-up.',
      stats: [
        { value: '8', label: 'AI agents' },
        { value: '95%+', label: 'Accuracy' },
        { value: '60%', label: 'DSO reduction' },
        { value: '70%', label: 'Time saved' },
      ],
    },
    problems: [
      { text: 'Financial documents and data needed for collections decisions are spread across many systems.' },
      { text: 'Working with accounts receivable data is slow, error-prone and needs a lot of manual effort.' },
      { text: 'Collections teams cannot easily query full customer behaviour and payment patterns.' },
      { text: 'Analysts have to check several dashboards and systems to see the full picture of one account.' },
    ],
    howItWorksTitle: 'System architecture',
    howItWorksIntro: 'How a plain-English question becomes an answer, from the query to SQL with an LLM and RAG.',
    howItWorks: [
      { title: 'User query', text: 'A question in plain English is submitted through the interface.' },
      { title: 'FastAPI gateway', text: 'The FastAPI backend validates the request and routes it.' },
      { title: 'LangGraph orchestration', text: 'The right agent is selected and the workflow is managed.' },
      { title: 'AI processing', text: 'GPT-4o Mini with RAG works out the context of the question.' },
      { title: 'MySQL data retrieval', text: 'SQL runs against the database and the data is extracted.' },
      { title: 'Response generation', text: 'A clear answer with citations is shown in the interface.' },
    ],
    solutions: [
      { title: 'Workflow Automation', text: 'AI agents automate the collections workflow from question to action, so decisions are faster and more accurate.' },
      { title: 'Efficiency and Accuracy', text: 'Questions are handled quickly with 95%+ accuracy. Teams save hours of manual research.' },
      { title: 'Unified Data Access', text: 'Query all financial data with simple English questions, powered by an LLM and RAG.' },
      { title: 'Proactive Collections', text: 'Predictive models flag high-risk accounts automatically, so teams can act early.' },
    ],
    agentsTitle: 'The eight AI agents',
    agentsIntro: 'Each agent handles one part of the collections workflow.',
    agents: [
      { name: 'Router Agent', role: 'Intent classification', text: 'Works out what the user wants and sends the request down the right path, using few-shot classification.' },
      { name: 'Analyst Agent', role: 'SQL query generation', text: 'Turns plain-English questions into optimised SQL and runs it against MySQL to get the financial data.' },
      { name: 'Profiler Agent', role: 'Behaviour analysis', text: 'Analyses customer behaviour and sentiment to judge risk and payment patterns.' },
      { name: 'Forecaster Agent', role: 'Payment prediction', text: 'Predicts future payments from historical trends using machine learning.' },
      { name: 'Strategist Agent', role: 'Action recommendation', text: 'Chooses the next best action from the data, business rules and customer context.' },
      { name: 'Detective Agent', role: 'Dispute resolution', text: 'Investigates payment disputes using history, transaction context and pattern analysis.' },
      { name: 'Email Drafter Agent', role: 'Communication automation', text: 'Drafts professional, personalised emails for customer follow-ups.' },
      { name: 'General Assistant', role: 'General questions', text: 'Answers general questions that do not need a specialist agent.' },
    ],
    featuresTitle: 'Key features',
    features: [
      { icon: 'chat', title: 'Natural Language Queries', text: 'Ask detailed questions in plain English about receivables, overdue invoices and customer payment behaviour.' },
      { icon: 'bolt', title: 'Real-Time Query Handling', text: 'Complex questions are processed instantly, with large datasets summarised for quick decisions.' },
      { icon: 'mail', title: 'Automated Email Drafting', text: 'AI drafts professional collection emails, making communication faster and cash flow more predictable.' },
      { icon: 'users', title: 'Multi-Agent Orchestration', text: 'Eight specialised agents work together on routing, analysis, forecasting and communication.' },
      { icon: 'chart', title: 'Predictive Analytics', text: 'Machine learning forecasts payment behaviour and flags high-risk accounts early.' },
      { icon: 'layers', title: 'Contextual Intelligence', text: 'RAG keeps every answer grounded in real data, with sources shown.' },
    ],
    valueTitle: 'Operational and strategic benefits',
    value: [
      { metric: '70%', title: 'Time saved', text: 'Automation cuts manual effort in handling questions and analysing data.' },
      { metric: '60%', title: 'DSO reduction', text: 'Automatic prioritisation targets high-risk accounts and reduces overdue invoices.' },
      { metric: '3x', title: 'Productivity', text: 'Smart summaries free analysts to focus on strategic conversations.' },
      { metric: '95%+', title: 'Accuracy', text: 'Lower DSO, a better customer experience and stronger compliance.' },
    ],
    video: { title: 'Cash Flow AI Agents demo', length: 'Walkthrough video' },
    techStack: [
      { name: 'FastAPI', role: 'Backend' },
      { name: 'LangGraph', role: 'Orchestration' },
      { name: 'OpenAI GPT-4o Mini', role: 'AI model' },
      { name: 'RAG Processing', role: 'AI technique' },
      { name: 'MySQL', role: 'Database' },
      { name: 'Python', role: 'Language' },
    ],
    industryText: 'Suitable for banking, financial services, insurance, healthcare, telecom, utilities, retail and manufacturing.',
    applications: ['Banking', 'Financial Services', 'Insurance', 'Healthcare', 'Telecom', 'Utilities', 'Retail', 'Manufacturing'],
    roadmapTitle: 'Future enhancements',
    roadmapIntro: 'Today: question handling, summaries and email automation. Coming next:',
    roadmap: [
      'Predictive payment modelling with advanced machine learning.',
      'Advanced dispute resolution with automated case management.',
      'ERP integration (SAP, Oracle, Microsoft Dynamics 365).',
      'Communication channels (Microsoft Teams, Slack).',
      'CRM and BI connections (Salesforce, Microsoft Dynamics, Power BI).',
      'Full end-to-end integration with the enterprise ecosystem.',
    ],
    cta: {
      title: 'Ready to transform your collections process?',
      text: 'See eight AI agents work together to automate your accounts receivable workflow.',
    },
  },

  // Source: current live page on democentral.ai, copied on 2026-12-07 (fin-research-ai-agents.ts).
  // Edits: wording tightened, em/en dashes removed (brand copy rules, requirements doc 6.1).
  // TODO: the metrics (8 minutes, 40 to 60 hours, 99%, 25x, 50+, 90%, $160K+, 100%) are from the old page
  //       and need marketing approval. "Bias-free" is a strong claim: marketing should confirm it too.
  'fin-research-ai-agents': {
    heroIcon: 'chart',
    overview:
      'Equity research is slow and expensive. Analysts spend 40 to 60 hours per company gathering data, checking sources and formatting reports, which limits coverage and delays decisions. Fin Research AI Agents automate the whole process with agentic AI and RAG, producing institutional-grade research reports in about 8 minutes. Investment firms and strategy teams can cover 50+ companies at once, cut research costs by up to 90%, and get standard, citation-backed reports that support faster, more confident decisions.',
    product: {
      badge: 'Fin Research AI Agents',
      title: 'Agentic AI-Based Financial Research Tool',
      text: 'Automates equity and sector research from data collection to finished report. A RAG architecture with Firecrawl web scraping and Google Gemini replaces 40 to 60 hours of manual work with an 8-minute AI analysis. It produces institutional-grade reports across 50+ companies at once, giving investment teams, hedge funds and analysts faster, accurate and cost-efficient financial intelligence.',
    },
    problems: [
      { title: 'Time-intensive research', text: 'Analysts spend 70% of their time gathering data from many sources, which slows reports and leaves less time for strategy.' },
      { title: 'Manual errors and bias', text: 'Manual work brings errors, inconsistencies and human bias, which lowers research quality and decision accuracy.' },
      { title: 'Limited coverage', text: 'Teams can cover only 2 to 3 companies a week, which limits research breadth and competitive intelligence.' },
      { title: 'High operational costs', text: 'Producing professional-grade reports is expensive, which hurts profitability and makes research hard to scale.' },
    ],
    howItWorksTitle: 'How it works in 5 steps',
    howItWorks: [
      { title: 'Configure research', text: 'Choose the research focus (financial, investment, market, corporate or general), enter target URLs, set prompts and adjust sector-specific settings.' },
      { title: 'Intelligent scraping', text: 'Firecrawl extracts content across multiple pages with smart filters, with live progress tracking.' },
      { title: 'AI analysis', text: 'Gemini analyses the content, improves data quality, fills missing values and produces professional investment insights.' },
      { title: 'Generate reports', text: 'See the financial analysis, investment thesis, risk assessment, bull and bear cases, and catalyst timeline.' },
      { title: 'Deliver results', text: 'Get institutional-grade reports in HTML or text, styled and ready to send to clients.' },
    ],
    featuresTitle: 'AI-powered solution architecture',
    features: [
      { icon: 'search', title: 'Automated Data Gathering', text: 'Real-time crawling, multi-page extraction and smart content filtering with the Firecrawl API.' },
      { icon: 'sparkles', title: 'AI-Driven Analysis', text: 'Standard, professional-grade insights with Google Gemini 2.5 Flash.' },
      { icon: 'doc', title: 'Actionable Reporting', text: 'Investment thesis, bull and bear cases, risk assessment and catalyst timeline.' },
      { icon: 'layers', title: 'Scalable Coverage', text: 'Analyse 50+ companies at the same time, greatly widening research reach.' },
      { icon: 'coins', title: 'Cost Optimisation', text: 'Cuts research costs by about 90% while improving accuracy, consistency and compliance.' },
      { icon: 'mail', title: 'Email Delivery', text: 'Reports are sent to clients automatically through SMTP or Gmail.' },
    ],
    valueTitle: 'Business value and ROI',
    value: [
      { metric: '99%', title: 'Time reduction', text: '8-minute AI analysis instead of 40 to 60 hours of manual work.' },
      { metric: '25x', title: 'Coverage expansion', text: '50+ companies analysed at once instead of 2 to 3 manually.' },
      { metric: '90%', title: 'Cost reduction', text: '$160K+ yearly savings per analyst, with the same quality.' },
      { metric: '100%', title: 'Consistency', text: 'Standard, institutional-grade reports every time.' },
      { metric: 'Real-time', title: 'Live processing', text: 'Live progress tracking and instant updates during analysis.' },
    ],
    techStack: [
      { name: 'Firecrawl API', role: 'Web scraping' },
      { name: 'Google Gemini 2.5 Flash', role: 'AI model' },
      { name: 'RAG', role: 'Architecture' },
      { name: 'Flask + Python', role: 'Backend' },
      { name: 'React + TypeScript', role: 'Frontend' },
      { name: 'SMTP / Gmail', role: 'Email service' },
    ],
    industryText: 'Built for teams that need fast, reliable financial research.',
    useCases: [
      { title: 'Hedge funds and asset managers', text: 'Automate equity research, sector analysis and investment thesis writing for portfolio teams.' },
      { title: 'Investment banks', text: 'Cover more sectors, produce client-ready reports and support M&A due diligence.' },
      { title: 'Private equity firms', text: 'Run market research, competitive analysis and valuation support for deal sourcing.' },
      { title: 'Corporate strategy teams', text: 'Track competitors and market trends, and support strategic planning with real-time insights.' },
      { title: 'Research and analytics firms', text: 'Offer more services, reduce analyst workload and deliver insights faster.' },
    ],
  },

  // Support Genie AI. Source: current live page on democentral.ai, copied on 2026-12-07.
  // Edits: wording tightened, emoji removed from use cases (brand rules, requirements doc 6.1: "No emoji").
  // TODO: the metrics (70%, <2s, 24/7, 10x, 95% CSAT) are from the old page and need marketing approval.
  // NOTE: requirements doc 3.4 says Support Genie AI should be repositioned around support automation
  //       (or upgraded to the agentic support ticket agent). This content already focuses on support.
  'support-genie-ai': {
    heroIcon: 'chat',
    overview:
      'Traditional support systems struggle with complex, multi-format questions, which leads to long waits, frequent escalations and rising costs. Improving support quality without hiring more staff is a constant challenge. Support Genie AI is a multimodal agent that understands text, images and data. It answers questions, analyses customer information, creates visuals and automates resolutions. Support teams lower the cost per ticket, handle routine questions at scale, solve more issues on first contact, and let human agents focus on the cases that really need them.',
    product: {
      badge: 'AI-Powered Customer Support',
      title: 'Conversational AI Call Center',
      text: 'An enterprise-grade customer support solution built on Google Gemini and the ChromaDB vector database. AI agents understand context, remember the conversation and give instant, accurate answers around the clock.',
      stats: [
        { value: '70%', label: 'Cost reduction' },
        { value: '24/7', label: 'Availability' },
        { value: '<2s', label: 'Response time' },
      ],
    },
    problems: [
      { title: 'Long wait times', text: 'Customers wait minutes or hours for a reply, which leads to frustration and drop-off.' },
      { title: 'High operational costs', text: 'Large support teams are needed for high query volumes, which is expensive.' },
      { title: 'Limited availability', text: 'Support is not available outside business hours, which leaves gaps in service.' },
      { title: 'Inconsistent responses', text: "Answer quality varies with each agent's experience and training." },
    ],
    howItWorks: [
      { title: 'Query processing', text: 'The question is received, its intent identified, key details extracted and the context understood.' },
      { title: 'Knowledge retrieval', text: 'Relevant information is found in the vector database using semantic search.' },
      { title: 'Response generation', text: 'Gemini writes a personalised answer from the retrieved knowledge and the conversation so far.' },
      { title: 'Context maintenance', text: 'The conversation history is kept, so follow-up questions work naturally.' },
      { title: 'Human escalation', text: 'Complex questions go to a human agent, with the full conversation attached.' },
    ],
    // The old page calls this section "AI-Powered Solution Architecture" (shown as green solution cards).
    solutionsTitle: 'AI-powered solution architecture',
    solutionsIntro: 'Advanced AI on enterprise-grade infrastructure for a better customer experience.',
    solutions: [
      { title: 'Intent Classification Engine', text: 'NLP models sort each question and route it to the right place.' },
      { title: 'Context Management System', text: 'Keeps the conversation history across turns, so replies stay coherent.' },
      { title: 'Vector-Based Knowledge Retrieval', text: 'ChromaDB searches your whole knowledge base by meaning, very fast.' },
      { title: 'Entity Extraction and Validation', text: 'Finds and checks key details like order IDs, dates and account numbers.' },
      { title: 'Human Agent Handoff', text: 'Hands complex issues to a human agent smoothly, with full context.' },
      { title: 'Multi-Language Support', text: 'Talks to customers in their preferred language.' },
    ],
    featuresTitle: 'Key features',
    features: [
      { icon: 'sparkles', title: 'Intent Classification', text: 'Identifies what the customer wants from their question using NLP.' },
      { icon: 'chat', title: 'Context-Aware Responses', text: 'Remembers the conversation, so the dialogue flows naturally.' },
      { icon: 'db', title: 'Vector Database', text: 'ChromaDB semantic search for instant answers from the knowledge base.' },
      { icon: 'search', title: 'Entity Extraction', text: 'Picks out key details like order numbers, dates and customer information.' },
      { icon: 'layers', title: 'Multi-Provider LLM', text: 'Works with Gemini and other LLM providers.' },
      { icon: 'bolt', title: 'Smart Suggestions', text: 'Suggests replies based on the conversation context.' },
    ],
    valueTitle: 'Business value and ROI',
    value: [
      { metric: '70%', title: 'Cost reduction', text: 'Automated answers cut support operating costs.' },
      { metric: '<2s', title: 'Response time', text: 'Instant answers instead of minutes or hours of waiting.' },
      { metric: '24/7', title: 'Availability', text: 'Support around the clock without staff on every shift.' },
      { metric: '10x', title: 'Scalability', text: 'Handles thousands of conversations at the same time.' },
      { metric: '95%', title: 'Customer satisfaction', text: 'Higher CSAT through consistent, accurate answers.' },
    ],
    video: { title: 'Support Genie AI demo', length: '1 min 42 s walkthrough' },
    techStack: [
      { name: 'Google Gemini AI', role: 'AI model' },
      { name: 'Sentence Transformers', role: 'NLP engine' },
      { name: 'ChromaDB', role: 'Vector database' },
      { name: 'Python + Flask', role: 'Backend' },
      { name: 'React + TypeScript', role: 'Frontend' },
      { name: 'RESTful Services', role: 'APIs' },
      { name: 'Pandas + Parquet', role: 'Data processing' },
      { name: 'Semantic Embeddings', role: 'Search' },
    ],
    // "Where it fits": use cases (emoji from the old page removed).
    industryText: 'Works across industries wherever customers need fast, accurate answers.',
    useCases: [
      { title: 'E-commerce support', text: 'Order tracking, returns, refunds, product questions and shipping updates.' },
      { title: 'Banking and finance', text: 'Account questions, transaction support, loan information and balance checks.' },
      { title: 'Telecommunications', text: 'Billing support, plan changes, technical troubleshooting and service activation.' },
      { title: 'Healthcare', text: 'Appointment booking, insurance questions, medical records access and prescription refills.' },
      { title: 'Travel and hospitality', text: 'Booking help, itinerary changes, cancellations and loyalty programme support.' },
      { title: 'Insurance', text: 'Policy information, claims processing, coverage questions and premium calculations.' },
    ],
  },

  // Health Intel AI. Source: current live page on democentral.ai, copied on 2026-12-07.
  // Edits: wording tightened, emoji removed (brand rules, requirements doc 6.1).
  //
  // TODO: NEEDS MARKETING / DELIVERY APPROVAL before going live:
  // - All numbers: 65%, 87%, $14M per 100K lives, 92% HEDIS, 50M+ records, 12 models, 52 tables,
  //   99.9% model accuracy, 47 risk models, 200ms, 500+ guidelines, 100+ institutions, 10K users.
  // - Compliance claim: "HIPAA, GDPR, HITRUST and ONC certification ready".
  // - The old page had a "Live Deployments" section (health systems with 500K+ beds, a trial with n=45K).
  //   That reads like real client deployments, so it is shown here as use cases WITHOUT those claims.
  //   Delivery must confirm before any deployment claim is published (requirements doc section 3: clearance).
  //
  // Mapping notes (no new fields needed):
  // - "Clinical recommendations" uses the agents section (name, role = priority label, text).
  // - "OMOP CDM v6.0 + FHIR R5" uses the highlight band. The raw database field names were left out
  //   (requirements doc 6.2: lead with business value; technical detail stays light).
  'health-intel-ai': {
    heroIcon: 'heart',
    overview:
      'AI clinical decision support built on GPT-4o, OMOP and FHIR. It helps healthcare teams reduce readmissions, automate EHR notes and reach a diagnosis faster.',
    product: {
      badge: 'Next-Gen Healthcare AI',
      title: 'Automated Clinical Intelligence Platform',
      text: 'Real-time patient insights from OMOP and FHIR data, multimodal machine learning and GPT-4o clinical reasoning. An enterprise-grade clinical decision support system that connects OMOP CDM v6.0 and FHIR R5 with multimodal ML models and Azure OpenAI GPT-4o, for real-time risk prediction, treatment optimisation and automated clinical documentation.',
      stats: [
        { value: '50M+', label: 'Patient records' },
        { value: '12', label: 'ML models' },
        { value: '52', label: 'OMOP tables' },
        { value: '99.9%', label: 'Model accuracy' },
      ],
    },
    problems: [
      { title: 'Data interoperability', text: '80% of healthcare data is locked in proprietary EHR formats that analytics tools cannot use.' },
      { title: 'Alert fatigue', text: 'Physicians get 200+ alerts a day, and only 12% are clinically useful.' },
      { title: 'Documentation burden', text: 'Physicians spend 2+ hours a day on EHR documentation instead of patient care.' },
      { title: 'Model drift', text: 'Static ML models lose 30% of their performance within 6 months without retraining.' },
    ],
    howItWorksTitle: 'Real-time clinical workflow',
    howItWorks: [
      { title: 'EHR data ingestion', text: 'Real-time FHIR and OMOP streaming from Epic, Cerner and Allscripts EHRs.' },
      { title: 'Standards harmonisation', text: 'Two-way OMOP and FHIR mapping with concept normalisation.' },
      { title: 'Risk model inference', text: '47 clinical risk models run in parallel with 200 ms latency.' },
      { title: 'Clinical reasoning', text: 'GPT-4o produces evidence-based recommendations with citations.' },
      { title: 'Provider decision support', text: 'Insights reach clinicians through the EHR inbox and ambient voice.' },
      { title: 'Continuous learning', text: 'Models retrain automatically using provider feedback and outcome data.' },
    ],
    // "Clinical recommendations": the role is shown as the priority label.
    agentsTitle: 'Clinical recommendations',
    agentsIntro: 'The kinds of recommendations clinicians receive, with their priority.',
    agents: [
      { name: 'Preventive care', role: 'Routine', text: "Screening recommendations based on USPSTF guidelines and the patient's risk profile." },
      { name: 'Medication optimisation', role: 'Action required', text: 'Dose adjustments, deprescribing opportunities and drug interaction alerts.' },
      { name: 'Care gap closure', role: 'Quality', text: 'HEDIS measures, quality metrics and preventive service opportunities.' },
      { name: 'Acute risk alerts', role: 'Critical', text: 'Sepsis, fall risk and deterioration alerts with 87% precision.' },
    ],
    // The old page calls this section "Production Architecture".
    solutionsTitle: 'Production architecture',
    solutionsIntro: 'Layers that combine standards interoperability, ensemble ML and clinical reasoning AI, with enterprise scale and compliance.',
    solutions: [
      { title: 'OMOP/FHIR Harmonisation Engine', text: 'Real-time two-way mapping across 52 OMOP tables and FHIR resources.' },
      { title: 'Ensemble ML Platform', text: '12 specialised models with automatic drift detection and retraining.' },
      { title: 'GPT-4o Clinical Agent', text: 'Step-by-step reasoning with built-in NCCN and USPSTF guidelines and drug databases.' },
      { title: 'Federated Learning Network', text: 'Privacy-preserving training across 100+ institutions without moving data.' },
      { title: 'Real-Time Inference Engine', text: 'Sub-second predictions with 99.9% uptime for 10K concurrent users.' },
      { title: 'HIPAA/GDPR Compliance Suite', text: 'Full audit trails, data lineage and automated regulatory compliance.' },
    ],
    featuresTitle: 'Enterprise features',
    features: [
      { icon: 'db', title: 'OMOP + FHIR Integration', text: 'Two-way mapping between OMOP CDM v6.0 and FHIR R5 for full interoperability.' },
      { icon: 'layers', title: 'Multimodal ML Ensemble', text: '12 specialised models for risk prediction, drug interactions and outcome forecasting.' },
      { icon: 'sparkles', title: 'GPT-4o Clinical Reasoning', text: 'Medical reasoning with 500+ clinical guidelines built into the reasoning chain.' },
      { icon: 'chat', title: 'Ambient Clinical Voice', text: 'Real-time clinical notes from natural doctor-patient conversations.' },
      { icon: 'chart', title: 'Real-Time Risk Engine', text: 'Sub-second risk scores across 47 clinical risk models, with drift detection.' },
      { icon: 'shield', title: 'Federated Learning', text: 'Privacy-preserving model training across 100+ healthcare institutions.' },
    ],
    valueTitle: 'Proven ROI metrics',
    value: [
      { metric: '65%', title: 'Less documentation', text: 'Ambient voice removes 2+ hours of EHR documentation a day.' },
      { metric: '87%', title: 'Risk prediction precision', text: 'Accuracy for sepsis, readmission and deterioration prediction.' },
      { metric: '$14M', title: 'Annual savings', text: 'Per 100K lives, from better care delivery and outcomes.' },
      { metric: '92%', title: 'HEDIS improvement', text: 'Automatic care gap closure across quality measures.' },
      { metric: '100%', title: 'Regulatory compliance', text: 'Ready for HIPAA, GDPR, HITRUST and ONC certification.' },
    ],
    video: { title: 'Health Intel AI demo', length: 'Walkthrough video' },
    // "OMOP CDM v6.0 + FHIR R5" band (the file's titleBefore/titleAccent/titleAfter → before/em/after).
    highlight: {
      title: { before: 'Built on ', em: 'OMOP and FHIR', after: ' standards' },
      sub: 'Supports OMOP CDM v6.0 (52 tables) and FHIR R5 resources for interoperability and regulatory compliance.',
      points: [
        'Universal interoperability: works with any EHR through the FHIR and OMOP harmonisation layer.',
        'Research ready: compatible with the OHDSI, PCORnet and Sentinel analytics networks.',
        'Real-time processing: sub-second analytics across 50M+ patient records.',
      ],
    },
    techStack: [
      { name: 'Azure OpenAI GPT-4o', role: 'AI model' },
      { name: 'TensorFlow 2.15 + Keras', role: 'ML framework' },
      { name: 'scikit-learn 1.4', role: 'ML library' },
      { name: 'OMOP CDM v6.0 + FHIR R5', role: 'Data standard' },
      { name: 'SNOMED CT / ICD-11 / LOINC', role: 'Ontologies' },
      { name: 'FastAPI + Python 3.12', role: 'Backend' },
      { name: 'React 18 + TypeScript + Vite', role: 'Frontend' },
      { name: 'Apache Airflow + Dask', role: 'Data pipeline' },
      { name: 'OAuth2, HIPAA and GDPR', role: 'Security' },
    ],
    // "Where it fits". From the old "Live Deployments" section, rewritten as use cases (see note above).
    industryText: 'Designed for health systems, academic medical centres, payers and ACOs.',
    useCases: [
      { title: 'Health systems', text: 'Enterprise-wide clinical decision support, real-time sepsis prediction, ambient clinical documentation and population health risk stratification.' },
      { title: 'Academic medical centres', text: 'Prospective clinical trials, real-world evidence, drug safety signal detection and precision medicine cohorts.' },
      { title: 'Payers and ACOs', text: 'Utilisation management automation, readmission prevention, high-cost claimant identification and quality-based reimbursement.' },
    ],
  },
}
