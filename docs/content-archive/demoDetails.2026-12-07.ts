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
  // ===================================================================================================
  // THE 6 DEMOS WITH REAL CONTENT (contentStatus 'approved-pending': real content, numbers still need
  // marketing approval). Items written by us to fill a template section are marked "// DRAFT".
  // ===================================================================================================

  // Intelligent Document Automation. Copied from the approved design
  // (Demo_Detail_Intelligent_Document_Automation.html), which copied it from the current live page.
  // Refitted to the fixed template on 2026-12-07: 12 features cut to the strongest 6 (VPC security and
  // data privacy merged, ERP integration merged into export); the "99%+ accuracy" highlight band moved
  // into Business value; the industry tiles became use cases.
  'intelligent-document-automation': {
    contentStatus: 'approved-pending',
    heroIcon: 'doc',
    overview:
      'Enterprises handle large volumes of unstructured documents where data extraction is still largely manual, creating bottlenecks, errors and slow cycle times across HR, finance, legal and operations teams. The Intelligent Document Automation Platform uses AI to extract, classify and activate data from any document type with high accuracy. Business teams can automate document intake, remove manual data entry, speed up decisions and keep accuracy at scale.',
    product: {
      badge: 'Intelligent Document Processing Platform',
      title: 'Optira: AI-Powered Document Automation',
      text: 'Automate complex business processes and query all document types with an advanced ChatGPT interface. Achieve 99%+ accuracy with complete data security and privacy compliance.',
      // DRAFT: stat tiles written from this page's own content.
      stats: [
        { value: '99%+', label: 'Accuracy' },
        { value: '4', label: 'Export formats' },
        { value: 'ERP', label: 'Ready to integrate' },
      ],
    },
    problems: [
      // DRAFT: the 4 titles (the texts are the real ones).
      { title: 'Scattered documents', text: 'Many different types of documents are stored in different locations, but they are essential for business decisions.' },
      { title: 'Slow, costly manual work', text: 'Working with these documents is time-consuming, error-prone and very expensive.' },
      { title: 'Limited access to data', text: 'Business decision makers are limited in their ability to query across all enterprise data.' },
      { title: 'Too many dashboards', text: 'They typically have to look at many dashboards and query many systems to get the information they need.' },
    ],
    solutions: [
      { title: 'Workflow Automation', text: 'Optira automates the workflow of bringing documents into enterprise systems to improve decision making.' },
      { title: 'Saving Time', text: 'Optira makes the process fast, efficient and 99% error free. Enterprises save hours of manual work.' },
      { title: 'Effortless Data Query', text: 'Query across all enterprise data with simple English questions, powered by ChatGPT.' },
      { title: 'Enhanced Search Ability', text: 'No need to know what is where. Users ask a question and get one consolidated answer.' },
    ],
    // DRAFT: all 4 steps, written from this page's features and highlight points.
    howItWorks: [
      { title: 'Upload documents', text: 'Upload one by one, in bulk, from source folders or on a schedule.' },
      { title: 'Extract the data', text: 'AI pulls key entities from PDFs, images, spreadsheets and handwritten notes.' },
      { title: 'Review and send', text: 'Check the results if needed, then export them or send them straight into your ERP.' },
      { title: 'Ask questions', text: 'Query all processed documents in plain English through the ChatGPT interface.' },
    ],
    features: [
      { icon: 'upload', title: 'Document Upload and Processing', text: 'Upload many document types: bank statements, invoices, receipts, vouchers, fax and handwritten notes.' },
      { icon: 'cloud', title: 'Cloud Integration', text: 'Integrate with OneDrive, Azure Blob, Amazon S3, Snowflake, local desktop or drive, cloud, ERP or CRM systems.' },
      { icon: 'check', title: '99%+ Accuracy', text: 'Digitise documents with 99%+ accuracy, with or without human review.' },
      // Merged: "Multi-Format Export" + "ERP Integration".
      { icon: 'export', title: 'Export and ERP Integration', text: 'Download extracted data as PDF, CSV, TXT or JSON, or send it straight into your ERP system.' },
      { icon: 'chat', title: 'ChatGPT Interface', text: 'Ask questions about all your documents in natural language and get instant answers.' },
      // Merged: "VPC Security" + "Data Privacy".
      { icon: 'lock', title: 'Data Privacy and VPC Security', text: 'A Virtual Private Cloud setup keeps full compliance with data security and privacy rules.' },
    ],
    // DRAFT: the 4 value cards. The first is the page's "99%+ accuracy" highlight band; the others are
    // written from the page's own solutions and features (no new numbers).
    value: [
      { metric: '99%+', title: 'Accuracy', text: 'Digitise documents with or without human review.' },
      { metric: 'Hours', title: 'Of manual work saved', text: 'Manual data entry is replaced by automatic extraction.' },
      { metric: 'Faster', title: 'Decisions', text: 'One answer from all documents, instead of many dashboards.' },
      { metric: 'Secure', title: 'By design', text: 'A Virtual Private Cloud keeps documents private and compliant.' },
    ],
    videoLength: '4 min 37 s walkthrough',
    // DRAFT: the 4 use cases, written from the page's industry list
    // (finance, legal, insurance, healthcare, logistics, retail, compliance, banking).
    useCases: [
      { title: 'Finance and banking', text: 'Process bank statements, invoices, receipts and vouchers without manual entry.' },
      { title: 'Legal and compliance', text: 'Find key details across contracts and records with one plain-English question.' },
      { title: 'Insurance and healthcare', text: 'Digitise forms, faxes and handwritten notes, and send the data to core systems.' },
      { title: 'Logistics and retail', text: 'Capture data from shipping documents and receipts straight into the ERP.' },
    ],
    // DRAFT: tech stack written from the tools this page names. Delivery should confirm the real stack.
    techStack: [
      { name: 'ChatGPT (OpenAI)', role: 'Document Q&A' },
      { name: 'OneDrive, Azure Blob, Amazon S3', role: 'Document sources' },
      { name: 'Snowflake', role: 'Data source' },
      { name: 'Virtual Private Cloud', role: 'Security' },
      { name: 'ERP and CRM connectors', role: 'Integration' },
    ],
  },

  // AI Search Engine. Source: current live page on democentral.ai, copied on 2026-12-07 (ai-search-engine.ts).
  // Edits: em dashes removed and wording tightened (brand copy rules, requirements doc 6.1).
  // TODO: the metrics (sub-second, 86%+, 100M+, 40%) are from the old page and need marketing approval.
  // Refitted to the fixed template on 2026-12-07: the "Built for enterprise scale" highlight band and the
  // "100% Trust" value card moved into Solutions offered.
  'ai-search-engine': {
    contentStatus: 'approved-pending',
    heroIcon: 'search',
    overview:
      "Employees in global enterprises waste time searching across disconnected systems, and language barriers make cross-regional knowledge slow to reach. Keyword search tools return noisy results that lack context. The AI Search Engine is a multilingual, context-aware enterprise search platform that understands what a query means and surfaces accurate answers from the organisation's knowledge base. Teams find information faster, work across languages more easily, and lose less time to poor search.",
    product: {
      badge: 'RAG-Powered Literature Discovery',
      title: 'AI Search Engine',
      text: 'An advanced Retrieval-Augmented Generation (RAG) system for searching and analysing academic literature. Upload PDFs, run semantic search, generate AI summaries and ask questions about your documents, powered by GPT-4 and sentence transformers.',
      // DRAFT: stat tiles taken from this page's own value cards.
      stats: [
        { value: 'Sub-second', label: 'Search speed' },
        { value: '86%+', label: 'Accuracy' },
        { value: '100M+', label: 'Documents' },
      ],
    },
    problems: [
      { title: 'Inadequate keyword search', text: 'Keyword search could not handle large, complex repositories. It missed the meaning and context behind a query.' },
      { title: 'Multimodal complexity', text: 'Content came in many formats, including text, tables, images and PDFs, so parsing and retrieval needed multimodal AI.' },
      { title: 'Scalability requirements', text: 'The solution had to handle tens of millions of documents with low latency and controlled cost.' },
      { title: 'Enterprise integration', text: 'Production use needed enterprise-grade integration, security and monitoring.' },
    ],
    // DRAFT: the 4 solutions, written from the page's "Built for enterprise scale" points and "Trust" card.
    solutions: [
      { title: 'Enterprise-Scale Search', text: 'Optimised vector search handles millions of documents with ChromaDB.' },
      { title: 'Multi-Stage Ranking', text: 'TF-IDF filtering and neural reranking put the most relevant passages first.' },
      { title: 'Answers With Sources', text: 'Every result links to its sources, so it can always be checked.' },
      { title: 'Ready for Production', text: 'Enterprise-grade error handling and logging keep search reliable.' },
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
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Academic research', text: 'Quickly find and analyse relevant papers for literature reviews.' },
      { title: 'Corporate knowledge', text: 'Search internal documents and reports efficiently.' },
      { title: 'Legal research', text: 'Find precedents and relevant case law in document archives.' },
      { title: 'Scientific discovery', text: 'Explore connections across research papers and patents.' },
    ],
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
  },

  // Cash Flow AI Agents. Source: current live page on democentral.ai, copied on 2026-12-07 (cash-flow-ai-agents.ts).
  // Edits: wording tightened and em dashes removed (brand copy rules, requirements doc 6.1).
  // TODO: the metrics (8 agents, 95%+, 60%, 70%, 3x) are from the old page and need marketing approval.
  // Refitted to the fixed template on 2026-12-07: the roadmap ("Future enhancements") and the custom
  // call to action were removed; the industry tiles became use cases.
  'cash-flow-ai-agents': {
    contentStatus: 'approved-pending',
    heroIcon: 'coins',
    overview:
      'Manual collections are slow, reactive and hard to prioritise across large volumes of outstanding invoices. High DSO and unpredictable cash flow create financial strain that standard AR tools cannot fix. Cash Flow AI Agents automate the collections workflow: they analyse receivables, predict payment risk, rank accounts by priority and trigger the next best action, including outreach and escalation. Finance teams collect cash faster, reduce DSO, lower collection costs and move from chasing payments to managing cash flow ahead of time.',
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
      // DRAFT: the 4 titles (the texts are the real ones).
      { title: 'Scattered financial data', text: 'Financial documents and data needed for collections decisions are spread across many systems.' },
      { title: 'Slow manual work', text: 'Working with accounts receivable data is slow, error-prone and needs a lot of manual effort.' },
      { title: 'No full customer view', text: 'Collections teams cannot easily query full customer behaviour and payment patterns.' },
      { title: 'Too many dashboards', text: 'Analysts have to check several dashboards and systems to see the full picture of one account.' },
    ],
    solutions: [
      { title: 'Workflow Automation', text: 'AI agents automate the collections workflow from question to action, so decisions are faster and more accurate.' },
      { title: 'Efficiency and Accuracy', text: 'Questions are handled quickly with 95%+ accuracy. Teams save hours of manual research.' },
      { title: 'Unified Data Access', text: 'Query all financial data with simple English questions, powered by an LLM and RAG.' },
      { title: 'Proactive Collections', text: 'Predictive models flag high-risk accounts automatically, so teams can act early.' },
    ],
    howItWorks: [
      { title: 'User query', text: 'A question in plain English is submitted through the interface.' },
      { title: 'FastAPI gateway', text: 'The FastAPI backend validates the request and routes it.' },
      { title: 'LangGraph orchestration', text: 'The right agent is selected and the workflow is managed.' },
      { title: 'AI processing', text: 'GPT-4o Mini with RAG works out the context of the question.' },
      { title: 'MySQL data retrieval', text: 'SQL runs against the database and the data is extracted.' },
      { title: 'Response generation', text: 'A clear answer with citations is shown in the interface.' },
    ],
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
    features: [
      { icon: 'chat', title: 'Natural Language Queries', text: 'Ask detailed questions in plain English about receivables, overdue invoices and customer payment behaviour.' },
      { icon: 'bolt', title: 'Real-Time Query Handling', text: 'Complex questions are processed instantly, with large datasets summarised for quick decisions.' },
      { icon: 'mail', title: 'Automated Email Drafting', text: 'AI drafts professional collection emails, making communication faster and cash flow more predictable.' },
      { icon: 'users', title: 'Multi-Agent Orchestration', text: 'Eight specialised agents work together on routing, analysis, forecasting and communication.' },
      { icon: 'chart', title: 'Predictive Analytics', text: 'Machine learning forecasts payment behaviour and flags high-risk accounts early.' },
      { icon: 'layers', title: 'Contextual Intelligence', text: 'RAG keeps every answer grounded in real data, with sources shown.' },
    ],
    value: [
      { metric: '70%', title: 'Time saved', text: 'Automation cuts manual effort in handling questions and analysing data.' },
      { metric: '60%', title: 'DSO reduction', text: 'Automatic prioritisation targets high-risk accounts and reduces overdue invoices.' },
      { metric: '3x', title: 'Productivity', text: 'Smart summaries free analysts to focus on strategic conversations.' },
      { metric: '95%+', title: 'Accuracy', text: 'Lower DSO, a better customer experience and stronger compliance.' },
    ],
    videoLength: 'Walkthrough video',
    // DRAFT: the 4 use cases, written from the page's industry list (banking, financial services,
    // insurance, healthcare, telecom, utilities, retail, manufacturing).
    useCases: [
      { title: 'Banking and financial services', text: 'Rank overdue accounts by risk and plan the next action for each one.' },
      { title: 'Insurance and healthcare', text: 'Track unpaid balances and draft clear, personal follow-up emails.' },
      { title: 'Telecom and utilities', text: 'Handle large volumes of small overdue bills and flag high-risk customers early.' },
      { title: 'Retail and manufacturing', text: 'Follow up on business invoices and investigate payment disputes with the full history.' },
    ],
    techStack: [
      { name: 'FastAPI', role: 'Backend' },
      { name: 'LangGraph', role: 'Orchestration' },
      { name: 'OpenAI GPT-4o Mini', role: 'AI model' },
      { name: 'RAG Processing', role: 'AI technique' },
      { name: 'MySQL', role: 'Database' },
      { name: 'Python', role: 'Language' },
    ],
  },

  // Fin Research AI Agents. Source: current live page on democentral.ai, copied on 2026-12-07 (fin-research-ai-agents.ts).
  // Edits: wording tightened, em/en dashes removed (brand copy rules, requirements doc 6.1).
  // TODO: the metrics (8 minutes, 40 to 60 hours, 99%, 25x, 50+, 90%, $160K+, 100%) are from the old page
  //       and need marketing approval. "Bias-free" is a strong claim: marketing should confirm it too.
  // Refitted to the fixed template on 2026-12-07: value cards 5 → 4 ("Real-time" live processing removed),
  // use cases 5 → 4 ("Research and analytics firms" removed).
  'fin-research-ai-agents': {
    contentStatus: 'approved-pending',
    heroIcon: 'chart',
    overview:
      'Equity research is slow and expensive. Analysts spend 40 to 60 hours per company gathering data, checking sources and formatting reports, which limits coverage and delays decisions. Fin Research AI Agents automate the whole process with agentic AI and RAG, producing institutional-grade research reports in about 8 minutes. Investment firms and strategy teams can cover 50+ companies at once, cut research costs by up to 90%, and get standard, citation-backed reports that support faster, more confident decisions.',
    product: {
      badge: 'Fin Research AI Agents',
      title: 'Agentic AI-Based Financial Research Tool',
      text: 'Automates equity and sector research from data collection to finished report. A RAG architecture with Firecrawl web scraping and Google Gemini replaces 40 to 60 hours of manual work with an 8-minute AI analysis. It produces institutional-grade reports across 50+ companies at once, giving investment teams, hedge funds and analysts faster, accurate and cost-efficient financial intelligence.',
      // DRAFT: stat tiles taken from this page's own numbers.
      stats: [
        { value: '8 min', label: 'Per report' },
        { value: '50+', label: 'Companies at once' },
        { value: '90%', label: 'Lower research cost' },
      ],
    },
    problems: [
      { title: 'Time-intensive research', text: 'Analysts spend 70% of their time gathering data from many sources, which slows reports and leaves less time for strategy.' },
      { title: 'Manual errors and bias', text: 'Manual work brings errors, inconsistencies and human bias, which lowers research quality and decision accuracy.' },
      { title: 'Limited coverage', text: 'Teams can cover only 2 to 3 companies a week, which limits research breadth and competitive intelligence.' },
      { title: 'High operational costs', text: 'Producing professional-grade reports is expensive, which hurts profitability and makes research hard to scale.' },
    ],
    // DRAFT: the 4 solutions, written from this page's problems and features.
    solutions: [
      { title: 'Automated Research', text: 'From data gathering to finished report, with no manual copy and paste.' },
      { title: 'Consistent Quality', text: 'Every report follows the same institutional-grade structure.' },
      { title: 'Wider Coverage', text: 'Research many companies at the same time instead of 2 to 3 a week.' },
      { title: 'Lower Research Cost', text: 'Analysts spend less time collecting data and more time on strategy.' },
    ],
    howItWorks: [
      { title: 'Configure research', text: 'Choose the research focus (financial, investment, market, corporate or general), enter target URLs, set prompts and adjust sector-specific settings.' },
      { title: 'Intelligent scraping', text: 'Firecrawl extracts content across multiple pages with smart filters, with live progress tracking.' },
      { title: 'AI analysis', text: 'Gemini analyses the content, improves data quality, fills missing values and produces professional investment insights.' },
      { title: 'Generate reports', text: 'See the financial analysis, investment thesis, risk assessment, bull and bear cases, and catalyst timeline.' },
      { title: 'Deliver results', text: 'Get institutional-grade reports in HTML or text, styled and ready to send to clients.' },
    ],
    // DRAFT: the old page does not name its agents. These 4 are written from the "How it works" steps;
    // delivery should confirm the real agent names and roles.
    agents: [
      { name: 'Research Agent', role: 'Data collection', text: 'Uses Firecrawl to gather content from the target pages, with smart filters.' },
      { name: 'Analysis Agent', role: 'Financial analysis', text: 'Uses Gemini to check the data, fill gaps and find investment insights.' },
      { name: 'Report Agent', role: 'Report writing', text: 'Writes the investment thesis, risk assessment, bull and bear cases, and catalyst timeline.' },
      { name: 'Delivery Agent', role: 'Distribution', text: 'Formats the report in HTML or text and emails it to clients.' },
    ],
    features: [
      { icon: 'search', title: 'Automated Data Gathering', text: 'Real-time crawling, multi-page extraction and smart content filtering with the Firecrawl API.' },
      { icon: 'sparkles', title: 'AI-Driven Analysis', text: 'Standard, professional-grade insights with Google Gemini 2.5 Flash.' },
      { icon: 'doc', title: 'Actionable Reporting', text: 'Investment thesis, bull and bear cases, risk assessment and catalyst timeline.' },
      { icon: 'layers', title: 'Scalable Coverage', text: 'Analyse 50+ companies at the same time, greatly widening research reach.' },
      { icon: 'coins', title: 'Cost Optimisation', text: 'Cuts research costs by about 90% while improving accuracy, consistency and compliance.' },
      { icon: 'mail', title: 'Email Delivery', text: 'Reports are sent to clients automatically through SMTP or Gmail.' },
    ],
    value: [
      { metric: '99%', title: 'Time reduction', text: '8-minute AI analysis instead of 40 to 60 hours of manual work.' },
      { metric: '25x', title: 'Coverage expansion', text: '50+ companies analysed at once instead of 2 to 3 manually.' },
      { metric: '90%', title: 'Cost reduction', text: '$160K+ yearly savings per analyst, with the same quality.' },
      { metric: '100%', title: 'Consistency', text: 'Standard, institutional-grade reports every time.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Hedge funds and asset managers', text: 'Automate equity research, sector analysis and investment thesis writing for portfolio teams.' },
      { title: 'Investment banks', text: 'Cover more sectors, produce client-ready reports and support M&A due diligence.' },
      { title: 'Private equity firms', text: 'Run market research, competitive analysis and valuation support for deal sourcing.' },
      { title: 'Corporate strategy teams', text: 'Track competitors and market trends, and support strategic planning with real-time insights.' },
    ],
    techStack: [
      { name: 'Firecrawl API', role: 'Web scraping' },
      { name: 'Google Gemini 2.5 Flash', role: 'AI model' },
      { name: 'RAG', role: 'Architecture' },
      { name: 'Flask + Python', role: 'Backend' },
      { name: 'React + TypeScript', role: 'Frontend' },
      { name: 'SMTP / Gmail', role: 'Email service' },
    ],
  },

  // Support Genie AI. Source: current live page on democentral.ai, copied on 2026-12-07.
  // Edits: wording tightened, emoji removed from use cases (brand rules, requirements doc 6.1: "No emoji").
  // TODO: the metrics (70%, <2s, 24/7, 95% CSAT) are from the old page and need marketing approval.
  // NOTE: requirements doc 3.4 says Support Genie AI should be repositioned around support automation
  //       (or upgraded to the agentic support ticket agent). This content already focuses on support.
  // Refitted to the fixed template on 2026-12-07: solutions 6 → 4 (context management and entity
  // extraction are already in Key features), value 5 → 4 ("10x scalability" removed),
  // use cases 6 → 4 (travel and insurance removed).
  'support-genie-ai': {
    contentStatus: 'approved-pending',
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
    solutions: [
      { title: 'Intent Classification Engine', text: 'NLP models sort each question and route it to the right place.' },
      { title: 'Vector-Based Knowledge Retrieval', text: 'ChromaDB searches your whole knowledge base by meaning, very fast.' },
      { title: 'Human Agent Handoff', text: 'Hands complex issues to a human agent smoothly, with full context.' },
      { title: 'Multi-Language Support', text: 'Talks to customers in their preferred language.' },
    ],
    howItWorks: [
      { title: 'Query processing', text: 'The question is received, its intent identified, key details extracted and the context understood.' },
      { title: 'Knowledge retrieval', text: 'Relevant information is found in the vector database using semantic search.' },
      { title: 'Response generation', text: 'Gemini writes a personalised answer from the retrieved knowledge and the conversation so far.' },
      { title: 'Context maintenance', text: 'The conversation history is kept, so follow-up questions work naturally.' },
      { title: 'Human escalation', text: 'Complex questions go to a human agent, with the full conversation attached.' },
    ],
    features: [
      { icon: 'sparkles', title: 'Intent Classification', text: 'Identifies what the customer wants from their question using NLP.' },
      { icon: 'chat', title: 'Context-Aware Responses', text: 'Remembers the conversation, so the dialogue flows naturally.' },
      { icon: 'db', title: 'Vector Database', text: 'ChromaDB semantic search for instant answers from the knowledge base.' },
      { icon: 'search', title: 'Entity Extraction', text: 'Picks out key details like order numbers, dates and customer information.' },
      { icon: 'layers', title: 'Multi-Provider LLM', text: 'Works with Gemini and other LLM providers.' },
      { icon: 'bolt', title: 'Smart Suggestions', text: 'Suggests replies based on the conversation context.' },
    ],
    value: [
      { metric: '70%', title: 'Cost reduction', text: 'Automated answers cut support operating costs.' },
      { metric: '<2s', title: 'Response time', text: 'Instant answers instead of minutes or hours of waiting.' },
      { metric: '24/7', title: 'Availability', text: 'Support around the clock without staff on every shift.' },
      { metric: '95%', title: 'Customer satisfaction', text: 'Higher CSAT through consistent, accurate answers.' },
    ],
    videoLength: '1 min 42 s walkthrough',
    useCases: [
      { title: 'E-commerce support', text: 'Order tracking, returns, refunds, product questions and shipping updates.' },
      { title: 'Banking and finance', text: 'Account questions, transaction support, loan information and balance checks.' },
      { title: 'Telecommunications', text: 'Billing support, plan changes, technical troubleshooting and service activation.' },
      { title: 'Healthcare', text: 'Appointment booking, insurance questions, medical records access and prescription refills.' },
    ],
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
  },

  // Health Intel AI. Source: current live page on democentral.ai, copied on 2026-12-07.
  // Edits: wording tightened, emoji removed (brand rules, requirements doc 6.1).
  //
  // TODO: NEEDS MARKETING / DELIVERY APPROVAL before going live:
  // - All numbers: 65%, 87%, $14M per 100K lives, 92% HEDIS, 50M+ records, 12 models, 52 tables,
  //   99.9% model accuracy, 47 risk models, 200ms, 500+ guidelines, 100+ institutions.
  // - The old page had a "Live Deployments" section (health systems with 500K+ beds, a trial with n=45K).
  //   That reads like real client deployments, so it is shown here as use cases WITHOUT those claims.
  //   Delivery must confirm before any deployment claim is published (requirements doc section 3: clearance).
  //
  // Refitted to the fixed template on 2026-12-07:
  // - Not tagged Agentic AI, so the "Clinical recommendations" cards were merged into the
  //   "GPT-4o Clinical Agent" solution card.
  // - The "OMOP and FHIR standards" highlight band was merged into the harmonisation solution card
  //   and a new "Research networks" use case.
  // - Solutions 6 → 4 (federated learning is already in Key features; real-time inference removed),
  //   value 5 → 4 ("100% regulatory compliance" removed, it was a strong claim), tech stack 9 → 8
  //   (TensorFlow and scikit-learn merged into one item).
  'health-intel-ai': {
    contentStatus: 'approved-pending',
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
    solutions: [
      // Merged with the highlight band's "works with any EHR" point.
      { title: 'OMOP/FHIR Harmonisation Engine', text: 'Real-time two-way mapping across 52 OMOP tables and FHIR resources, so it works with any EHR.' },
      { title: 'Ensemble ML Platform', text: '12 specialised models with automatic drift detection and retraining.' },
      // Merged with the "Clinical recommendations" cards.
      { title: 'GPT-4o Clinical Agent', text: 'Step-by-step reasoning with built-in NCCN and USPSTF guidelines. Gives preventive care, medication, care gap and acute risk recommendations, each with a priority.' },
      { title: 'HIPAA/GDPR Compliance Suite', text: 'Full audit trails, data lineage and automated regulatory compliance.' },
    ],
    howItWorks: [
      { title: 'EHR data ingestion', text: 'Real-time FHIR and OMOP streaming from Epic, Cerner and Allscripts EHRs.' },
      { title: 'Standards harmonisation', text: 'Two-way OMOP and FHIR mapping with concept normalisation.' },
      { title: 'Risk model inference', text: '47 clinical risk models run in parallel with 200 ms latency.' },
      { title: 'Clinical reasoning', text: 'GPT-4o produces evidence-based recommendations with citations.' },
      { title: 'Provider decision support', text: 'Insights reach clinicians through the EHR inbox and ambient voice.' },
      { title: 'Continuous learning', text: 'Models retrain automatically using provider feedback and outcome data.' },
    ],
    features: [
      { icon: 'db', title: 'OMOP + FHIR Integration', text: 'Two-way mapping between OMOP CDM v6.0 and FHIR R5 for full interoperability.' },
      { icon: 'layers', title: 'Multimodal ML Ensemble', text: '12 specialised models for risk prediction, drug interactions and outcome forecasting.' },
      { icon: 'sparkles', title: 'GPT-4o Clinical Reasoning', text: 'Medical reasoning with 500+ clinical guidelines built into the reasoning chain.' },
      { icon: 'chat', title: 'Ambient Clinical Voice', text: 'Real-time clinical notes from natural doctor-patient conversations.' },
      { icon: 'chart', title: 'Real-Time Risk Engine', text: 'Sub-second risk scores across 47 clinical risk models, with drift detection.' },
      { icon: 'shield', title: 'Federated Learning', text: 'Privacy-preserving model training across 100+ healthcare institutions.' },
    ],
    value: [
      { metric: '65%', title: 'Less documentation', text: 'Ambient voice removes 2+ hours of EHR documentation a day.' },
      { metric: '87%', title: 'Risk prediction precision', text: 'Accuracy for sepsis, readmission and deterioration prediction.' },
      { metric: '$14M', title: 'Annual savings', text: 'Per 100K lives, from better care delivery and outcomes.' },
      { metric: '92%', title: 'HEDIS improvement', text: 'Automatic care gap closure across quality measures.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Health systems', text: 'Enterprise-wide clinical decision support, real-time sepsis prediction, ambient clinical documentation and population health risk stratification.' },
      { title: 'Academic medical centres', text: 'Prospective clinical trials, real-world evidence, drug safety signal detection and precision medicine cohorts.' },
      { title: 'Payers and ACOs', text: 'Utilisation management automation, readmission prevention, high-cost claimant identification and quality-based reimbursement.' },
      // DRAFT: written from the highlight band's "Research ready" point.
      { title: 'Research networks', text: 'Run studies on OMOP data with the OHDSI, PCORnet and Sentinel analytics networks.' },
    ],
    techStack: [
      { name: 'Azure OpenAI GPT-4o', role: 'AI model' },
      { name: 'TensorFlow, Keras, scikit-learn', role: 'ML frameworks' },
      { name: 'OMOP CDM v6.0 + FHIR R5', role: 'Data standard' },
      { name: 'SNOMED CT / ICD-11 / LOINC', role: 'Ontologies' },
      { name: 'FastAPI + Python 3.12', role: 'Backend' },
      { name: 'React 18 + TypeScript + Vite', role: 'Frontend' },
      { name: 'Apache Airflow + Dask', role: 'Data pipeline' },
      { name: 'OAuth2, HIPAA and GDPR', role: 'Security' },
    ],
  },
  // ===================================================================================================
  // THE 12 DRAFT DEMOS (contentStatus 'draft'). Written on 2026-12-07 from each demo's name, tagline,
  // technologies and industries (src/data/demos.ts) and the facts in the requirements doc.
  // Rules used: no invented numbers, money amounts or customer names (metrics use words); short, plain
  // sentences; no em dashes; no emoji. The tech stacks are generic on purpose: delivery should replace
  // them with the real tools.
  // ===================================================================================================

  // DRAFT: needs real content and marketing approval
  'care-roster-ai': {
    contentStatus: 'draft',
    heroIcon: 'calendar',
    overview:
      'Building nurse and staff rosters by hand takes hours. Managers juggle shift rules, skills, leave requests and last-minute absences, and the result often feels unfair to staff. Care Roster AI builds schedules automatically. It follows your staffing rules, shares shifts fairly across the team and updates the roster quickly when plans change. Managers spend less time on spreadsheets, and staff get rosters they can trust.',
    product: {
      badge: 'AI-Powered Staff Scheduling',
      title: 'Smart Rosters for Healthcare Teams',
      text: 'Care Roster AI turns staff availability, skills and shift rules into a ready-to-use roster. Managers review it, make changes if needed and share it with the team.',
      stats: [
        { value: 'Minutes', label: 'To build a roster' },
        { value: 'Fair', label: 'Shift sharing' },
        { value: 'Rules', label: 'Always checked' },
        { value: '24/7', label: 'Cover planning' },
      ],
    },
    problems: [
      { title: 'Hours of manual planning', text: 'Managers spend hours building rosters in spreadsheets every cycle.' },
      { title: 'Complex rules', text: 'Shift rules, skills, rest periods and leave are hard to track by hand.' },
      { title: 'Unfair workloads', text: 'Night, weekend and holiday shifts are not always shared fairly.' },
      { title: 'Last-minute changes', text: 'Absences force quick changes that can leave shifts short of staff.' },
    ],
    solutions: [
      { title: 'Automatic Roster Building', text: 'Creates a full roster from availability, skills and shift needs.' },
      { title: 'Rules Built In', text: 'Follows your staffing, rest and skill rules on every shift.' },
      { title: 'Fair Shift Sharing', text: 'Balances nights, weekends and holidays across the team.' },
      { title: 'Fast Replanning', text: 'Suggests cover when someone is absent, without rebuilding the whole roster.' },
    ],
    howItWorks: [
      { title: 'Add your team', text: 'Load staff, skills, contracts and availability.' },
      { title: 'Set the rules', text: 'Define shift needs, rest periods and skill mix for each ward or unit.' },
      { title: 'Build the roster', text: 'AI creates a schedule that meets the rules and shares shifts fairly.' },
      { title: 'Review and share', text: 'Managers check the roster, adjust it and share it with staff.' },
      { title: 'Handle changes', text: 'When someone is absent, the system suggests the best cover.' },
    ],
    features: [
      { icon: 'calendar', title: 'Automatic Scheduling', text: 'Builds complete rosters from your rules and staff data.' },
      { icon: 'users', title: 'Skill Matching', text: 'Puts the right skills on every shift.' },
      { icon: 'check', title: 'Rule Checks', text: 'Flags any shift that breaks a staffing or rest rule.' },
      { icon: 'chart', title: 'Fairness Tracking', text: 'Shows how nights, weekends and holidays are shared.' },
      { icon: 'bolt', title: 'Quick Cover Suggestions', text: 'Finds suitable staff when a shift opens up.' },
      { icon: 'export', title: 'Easy Sharing', text: 'Share rosters with staff and export them in common formats.' },
    ],
    value: [
      { metric: 'Faster', title: 'Planning', text: 'Rosters are ready in minutes, not hours.' },
      { metric: 'Fairer', title: 'Shifts', text: 'Staff can see that hard shifts are shared evenly.' },
      { metric: 'Safer', title: 'Staffing', text: 'Every shift has the right skills and enough cover.' },
      { metric: 'Lower', title: 'Admin load', text: 'Managers spend more time with patients and teams.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Hospitals', text: 'Plan nurse rosters across wards with different skill needs.' },
      { title: 'Care homes', text: 'Schedule carers fairly across day, night and weekend shifts.' },
      { title: 'Clinics', text: 'Match doctors, nurses and support staff to opening hours.' },
      { title: 'Home care services', text: 'Plan carer shifts around the needs of each client.' },
    ],
    techStack: [
      { name: 'Scheduling optimisation model', role: 'AI/ML' },
      { name: 'Rules engine', role: 'Staffing rules' },
      { name: 'Web dashboard', role: 'Manager view' },
      { name: 'REST API', role: 'Integration' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'shield-sms-ai': {
    contentStatus: 'draft',
    heroIcon: 'shield',
    overview:
      'Spam and fraud text messages cost telecom customers money and trust. Scammers change their wording quickly, so fixed keyword filters miss new attacks and block good messages by mistake. Shield SMS AI uses machine learning to read each message and spot spam and fraud patterns in real time. Telecom operators can stop harmful messages before they reach customers, protect their brand and reduce the work of handling fraud complaints.',
    product: {
      badge: 'AI-Powered SMS Protection',
      title: 'Spam and Fraud Detection for Telecom',
      text: 'Shield SMS AI checks text messages as they pass through the network. It flags spam, phishing and fraud attempts, so operators can block them or warn customers.',
      stats: [
        { value: 'Real-time', label: 'Detection' },
        { value: '24/7', label: 'Protection' },
        { value: 'Adaptive', label: 'To new scams' },
      ],
    },
    problems: [
      { title: 'Constantly changing scams', text: 'Fraudsters change message wording to get past filters.' },
      { title: 'Customer losses', text: 'Phishing texts trick customers into sharing details or sending money.' },
      { title: 'Genuine messages blocked', text: 'Simple keyword rules block genuine messages by mistake.' },
      { title: 'Heavy manual review', text: 'Fraud teams spend a lot of time checking reported messages by hand.' },
    ],
    solutions: [
      { title: 'Smart Message Scoring', text: 'Rates each message for spam and fraud risk as it arrives.' },
      { title: 'Learns New Patterns', text: 'Models are retrained on new examples, so they keep up with new scams.' },
      { title: 'Fewer False Alarms', text: 'Reads the whole message, not just keywords, so genuine texts get through.' },
      { title: 'Clear Review Queue', text: 'Sends unclear cases to analysts with the reason they were flagged.' },
    ],
    howItWorks: [
      { title: 'Receive the message', text: 'Messages are passed to the system as they travel through the network.' },
      { title: 'Analyse the content', text: 'The model reads the text, the links and the sender patterns.' },
      { title: 'Score the risk', text: 'Each message gets a spam and fraud risk score.' },
      { title: 'Take action', text: 'High-risk messages are blocked or flagged, based on your rules.' },
      { title: 'Learn and improve', text: 'Analyst feedback is used to improve the model over time.' },
    ],
    features: [
      { icon: 'shield', title: 'Fraud Detection', text: 'Spots phishing, fake offers and payment scams.' },
      { icon: 'search', title: 'Link Checking', text: 'Looks at web links inside messages for signs of fraud.' },
      { icon: 'bolt', title: 'Real-Time Scoring', text: 'Checks messages as they pass through the network.' },
      { icon: 'check', title: 'Custom Rules', text: 'Set your own block, warn and allow rules.' },
      { icon: 'chart', title: 'Threat Dashboard', text: 'Shows spam trends, top threats and blocked messages.' },
      { icon: 'sparkles', title: 'Continuous Learning', text: 'Improves with new examples and analyst feedback.' },
    ],
    value: [
      { metric: 'Fewer', title: 'Scam losses', text: 'Customers are protected before they read a fraud message.' },
      { metric: 'Stronger', title: 'Customer trust', text: 'Customers can trust the messages they receive.' },
      { metric: 'Lower', title: 'Review effort', text: 'Analysts focus only on the unclear cases.' },
      { metric: 'Real-time', title: 'Protection', text: 'Harmful messages are stopped as they arrive.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Mobile network operators', text: 'Filter spam and fraud across the whole network.' },
      { title: 'SMS aggregators', text: 'Check business message traffic before it is delivered.' },
      { title: 'Fraud and security teams', text: 'Investigate scam campaigns with clear reports.' },
      { title: 'Customer care teams', text: 'Answer spam complaints faster with the message history.' },
    ],
    techStack: [
      { name: 'Text classification model', role: 'AI/ML' },
      { name: 'Natural language processing', role: 'Message analysis' },
      { name: 'Rules engine', role: 'Block and allow rules' },
      { name: 'Analytics dashboard', role: 'Reporting' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'agri-know-ai-assistant': {
    contentStatus: 'draft',
    heroIcon: 'chat',
    overview:
      'Farmers and field teams need quick, trusted answers about crops, pests, soil and weather. Expert advice is not always available, and searching through manuals and reports takes time. Agri Know AI Assistant answers farming questions in plain language. It uses retrieval-augmented generation (RAG) to find answers in trusted agriculture knowledge and shows where each answer comes from. Farmers get practical advice when they need it, and advisory teams can support more people.',
    product: {
      badge: 'AI Farming Assistant',
      title: 'Trusted Answers for Farmers',
      text: 'Ask a farming question in plain language and get a clear answer based on trusted agriculture sources. Each answer shows its sources, so the advice can be checked.',
      stats: [
        { value: '24/7', label: 'Answers' },
        { value: 'Sourced', label: 'Every answer' },
        { value: 'Plain', label: 'Language' },
      ],
    },
    problems: [
      { title: 'Limited expert access', text: 'Farmers cannot always reach an agronomist when a problem appears.' },
      { title: 'Scattered knowledge', text: 'Useful advice is spread across manuals, reports and websites.' },
      { title: 'Slow answers', text: 'Searching for the right information takes time in busy seasons.' },
      { title: 'Generic advice', text: 'General tips do not always match the crop, the season or the problem.' },
    ],
    solutions: [
      { title: 'Instant Answers', text: 'Answers farming questions at any time of day.' },
      { title: 'Trusted Sources', text: 'Answers come from approved agriculture knowledge, not the open web.' },
      { title: 'Source Links', text: 'Every answer shows where it came from.' },
      { title: 'Follow-Up Questions', text: 'Farmers can ask more questions to get advice that fits their case.' },
    ],
    howItWorks: [
      { title: 'Ask a question', text: 'Type a farming question in plain language.' },
      { title: 'Find the knowledge', text: 'The system searches trusted agriculture documents for relevant passages.' },
      { title: 'Write the answer', text: 'An LLM writes a clear answer from those passages.' },
      { title: 'Show the sources', text: 'The answer lists the documents it used.' },
    ],
    features: [
      { icon: 'chat', title: 'Plain Language Q&A', text: 'Ask questions the way you would ask an advisor.' },
      { icon: 'search', title: 'Semantic Search', text: 'Finds answers by meaning, not just keywords.' },
      { icon: 'doc', title: 'Source Citations', text: 'Each answer links to the documents behind it.' },
      { icon: 'db', title: 'Agriculture Knowledge Base', text: 'Holds approved manuals, guides and research.' },
      { icon: 'upload', title: 'Easy Content Updates', text: 'Add new documents to keep the advice current.' },
      { icon: 'users', title: 'Support for Advisors', text: 'Helps advisory teams answer more questions.' },
    ],
    value: [
      { metric: '24/7', title: 'Access to advice', text: 'Farmers get answers whenever a question comes up.' },
      { metric: 'Faster', title: 'Answers', text: 'No more searching through manuals and reports.' },
      { metric: 'Trusted', title: 'Advice', text: 'Answers come from approved sources and can be checked.' },
      { metric: 'Wider', title: 'Reach', text: 'Advisory teams can support more farmers.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Farmers', text: 'Get advice on crops, pests, soil and weather.' },
      { title: 'Agricultural advisory services', text: 'Answer common questions faster and more consistently.' },
      { title: 'Agri input companies', text: 'Help customers use seeds, fertilisers and crop protection correctly.' },
      { title: 'Farmer cooperatives', text: 'Share trusted knowledge with all members.' },
    ],
    techStack: [
      { name: 'Large language model', role: 'Answer writing' },
      { name: 'Retrieval-augmented generation (RAG)', role: 'Grounded answers' },
      { name: 'Vector database', role: 'Semantic search' },
      { name: 'Agriculture document library', role: 'Knowledge source' },
      { name: 'Chat interface', role: 'Frontend' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'smart-agro-advisor': {
    contentStatus: 'draft',
    heroIcon: 'leaf',
    overview:
      'Choosing what to plant and when to act is hard. Soil, weather and market conditions change every season, and wrong choices cost yield and money. Smart Agro Advisor uses machine learning to study field and weather data and recommend the right crops and next actions. Farmers and agribusinesses can plan with more confidence, use inputs better and react sooner to changing conditions.',
    product: {
      badge: 'AI Crop Advisory',
      title: 'Data-Driven Crop and Farming Recommendations',
      text: 'Smart Agro Advisor brings field data and weather data together and turns them into clear recommendations: which crop to grow, and what to do next in the field.',
      stats: [
        { value: 'Data-led', label: 'Decisions' },
        { value: 'Field-level', label: 'Advice' },
        { value: 'Seasonal', label: 'Planning' },
      ],
    },
    problems: [
      { title: 'Uncertain crop choice', text: 'Crops are often chosen by habit, not by field conditions.' },
      { title: 'Changing weather', text: 'Weather shifts make sowing and spraying dates hard to plan.' },
      { title: 'Wasted inputs', text: 'Water, seed and fertiliser are often used more than needed.' },
      { title: 'Data not used', text: 'Soil and weather data exist but are hard to turn into decisions.' },
    ],
    solutions: [
      { title: 'Crop Recommendations', text: 'Suggests crops that suit the soil, climate and season.' },
      { title: 'Action Planning', text: 'Recommends when to sow, water, feed and harvest.' },
      { title: 'Better Input Use', text: 'Helps apply the right amount of water and fertiliser.' },
      { title: 'Simple Advice', text: 'Turns data into clear, plain-language guidance.' },
    ],
    howItWorks: [
      { title: 'Add field data', text: 'Enter soil details, field location and past crops.' },
      { title: 'Add weather data', text: 'Local weather data is added to the analysis.' },
      { title: 'Run the models', text: 'Machine learning models compare the conditions with crop needs.' },
      { title: 'Get recommendations', text: 'See suggested crops and next actions for each field.' },
    ],
    features: [
      { icon: 'leaf', title: 'Crop Recommendation', text: 'Suggests the crops that best fit each field.' },
      { icon: 'cloud', title: 'Weather-Aware Advice', text: 'Takes the local weather into account.' },
      { icon: 'calendar', title: 'Activity Calendar', text: 'Plans sowing, watering, feeding and harvest dates.' },
      { icon: 'chart', title: 'Field Insights', text: 'Shows how each field is doing over time.' },
      { icon: 'layers', title: 'Many Fields, One Place', text: 'Manage advice for all your fields together.' },
      { icon: 'chat', title: 'Plain Language Guidance', text: 'Explains each recommendation simply.' },
    ],
    value: [
      { metric: 'Better', title: 'Crop choices', text: 'Grow crops that suit each field and season.' },
      { metric: 'Lower', title: 'Input waste', text: 'Use water, seed and fertiliser where they are needed.' },
      { metric: 'Timely', title: 'Field actions', text: 'Act at the right moment, not too early or too late.' },
      { metric: 'Clear', title: 'Planning', text: 'Plan the season with data, not guesswork.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Farmers', text: 'Choose crops and plan field work with confidence.' },
      { title: 'Agribusinesses', text: 'Plan crop programmes across many growers.' },
      { title: 'Advisory services', text: 'Give data-based advice to more farmers.' },
      { title: 'Input suppliers', text: 'Recommend the right products for each field.' },
    ],
    techStack: [
      { name: 'Machine learning models', role: 'Recommendations' },
      { name: 'Weather data feed', role: 'Weather input' },
      { name: 'Field data store', role: 'Soil and crop data' },
      { name: 'Web dashboard', role: 'Frontend' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'veg-intel-ai': {
    contentStatus: 'draft',
    heroIcon: 'satellite',
    overview:
      'Checking crop health across large areas on foot is slow, and problems are often found too late. Veg Intel AI uses satellite images and machine learning to monitor crop and vegetation health from above. It highlights stressed or damaged areas on a map, so teams know where to look first. Farmers, agribusinesses and land managers can act sooner, plan field visits better and track changes over time.',
    product: {
      badge: 'Satellite Crop Monitoring',
      title: 'Crop and Vegetation Health from Space',
      text: 'Veg Intel AI analyses satellite images to show the health of crops and vegetation on a map. Problem areas stand out clearly, and changes can be tracked across the season.',
      stats: [
        { value: 'Wide', label: 'Area coverage' },
        { value: 'Map-based', label: 'Insights' },
        { value: 'Seasonal', label: 'Tracking' },
      ],
    },
    problems: [
      { title: 'Slow field checks', text: 'Walking fields to check crops takes a lot of time.' },
      { title: 'Late detection', text: 'Disease, pests and water stress are often found too late.' },
      { title: 'Large areas', text: 'Big or remote areas are hard to check regularly.' },
      { title: 'No history', text: 'Without records, it is hard to compare this season with the last.' },
    ],
    solutions: [
      { title: 'Health Maps', text: 'Shows crop health across every field on one map.' },
      { title: 'Early Warning', text: 'Highlights stressed areas before problems spread.' },
      { title: 'Targeted Visits', text: 'Teams visit the areas that need attention first.' },
      { title: 'Change Tracking', text: 'Compares images over time to show how fields change.' },
    ],
    howItWorks: [
      { title: 'Select the area', text: 'Mark the fields or region to monitor.' },
      { title: 'Get satellite images', text: 'Recent satellite images of the area are collected.' },
      { title: 'Analyse vegetation', text: 'AI measures vegetation health in each part of the field.' },
      { title: 'Map the results', text: 'Healthy and stressed areas are shown in clear colours.' },
      { title: 'Track over time', text: 'New images are compared with earlier ones.' },
    ],
    features: [
      { icon: 'satellite', title: 'Satellite Image Analysis', text: 'Reads satellite images to judge crop and vegetation health.' },
      { icon: 'layers', title: 'Vegetation Health Maps', text: 'Colour maps show healthy and stressed areas.' },
      { icon: 'bolt', title: 'Stress Alerts', text: 'Warns you when an area starts to decline.' },
      { icon: 'chart', title: 'Trend Reports', text: 'Shows how fields change across the season.' },
      { icon: 'search', title: 'Zoom to Problem Areas', text: 'Find and inspect stressed zones quickly.' },
      { icon: 'export', title: 'Report Export', text: 'Share maps and findings with your team.' },
    ],
    value: [
      { metric: 'Earlier', title: 'Problem detection', text: 'Spot crop stress before it spreads.' },
      { metric: 'Wider', title: 'Coverage', text: 'Monitor large and remote areas from one screen.' },
      { metric: 'Smarter', title: 'Field visits', text: 'Send teams only where they are needed.' },
      { metric: 'Clear', title: 'Season view', text: 'See how every field changes over time.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Large farms', text: 'Monitor every field without walking them all.' },
      { title: 'Agribusinesses', text: 'Track grower fields across a whole region.' },
      { title: 'Crop insurance', text: 'Review crop condition for claims and risk checks.' },
      { title: 'Land and forest management', text: 'Watch vegetation change across large areas.' },
    ],
    techStack: [
      { name: 'Satellite imagery', role: 'Data source' },
      { name: 'Vegetation index analysis', role: 'Crop health' },
      { name: 'Machine learning models', role: 'Stress detection' },
      { name: 'Map dashboard', role: 'Frontend' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'spatial-iq-ai': {
    contentStatus: 'draft',
    heroIcon: 'ruler',
    overview:
      'Knowing how much storage or floor space is free matters for planning, but measuring it by hand is slow and often inaccurate. Spatial IQ AI uses computer vision to measure space from camera images. It shows how much space is used and how much is free, so warehouse and site teams can plan storage, deliveries and layouts with facts instead of guesses.',
    product: {
      badge: 'Computer Vision Space Measurement',
      title: 'Measure Space from Images',
      text: 'Point a camera at a storage area or floor and Spatial IQ AI estimates the used and free space. The results appear on a simple dashboard for planning.',
      stats: [
        { value: 'Visual', label: 'Space measurement' },
        { value: 'Faster', label: 'Than manual checks' },
        { value: 'Live', label: 'Usage view' },
      ],
    },
    problems: [
      { title: 'Manual measuring', text: 'Measuring space by hand is slow and needs staff on site.' },
      { title: 'Guesswork', text: 'Space estimates are often rough, which leads to poor planning.' },
      { title: 'Hidden free space', text: 'Unused space is hard to see, so capacity is lost.' },
      { title: 'Out-of-date records', text: 'Space records are not updated often enough.' },
    ],
    solutions: [
      { title: 'Image-Based Measurement', text: 'Estimates space from photos or camera feeds.' },
      { title: 'Used and Free Space', text: 'Shows clearly what is occupied and what is free.' },
      { title: 'Regular Updates', text: 'Measure again at any time with new images.' },
      { title: 'Planning Support', text: 'Gives teams the facts they need to plan storage and layouts.' },
    ],
    howItWorks: [
      { title: 'Capture images', text: 'Take photos or use camera feeds of the area.' },
      { title: 'Detect the space', text: 'Computer vision finds floors, racks, stacks and open areas.' },
      { title: 'Measure', text: 'The system estimates used and free space.' },
      { title: 'Report', text: 'The results appear on the dashboard for planning.' },
    ],
    features: [
      { icon: 'upload', title: 'Photo and Camera Input', text: 'Works with photos and existing camera feeds.' },
      { icon: 'ruler', title: 'Space Measurement', text: 'Estimates the area that is used and free.' },
      { icon: 'layers', title: 'Object and Stack Detection', text: 'Finds racks, pallets and stacks in each image.' },
      { icon: 'chart', title: 'Usage Dashboard', text: 'Shows space use by area and over time.' },
      { icon: 'truck', title: 'Storage Planning', text: 'Helps decide where new stock can go.' },
      { icon: 'export', title: 'Shareable Reports', text: 'Share space reports with your team.' },
    ],
    value: [
      { metric: 'Faster', title: 'Space checks', text: 'Measure areas in moments instead of walking them.' },
      { metric: 'Better', title: 'Use of space', text: 'Find and use free space that was hidden.' },
      { metric: 'Fewer', title: 'Site visits', text: 'Check space from images, not on foot.' },
      { metric: 'Clear', title: 'Planning data', text: 'Plan storage and layouts with facts.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Warehouses', text: 'Track free storage space for incoming stock.' },
      { title: 'Distribution centres', text: 'Plan floor space for deliveries and dispatch.' },
      { title: 'Construction sites', text: 'Measure floor areas and material storage space.' },
      { title: 'Real estate and facilities', text: 'Check how floor space in buildings is used.' },
    ],
    techStack: [
      { name: 'Computer vision models', role: 'Space detection' },
      { name: 'Image processing', role: 'Pre-processing' },
      { name: 'Measurement engine', role: 'Area estimates' },
      { name: 'Web dashboard', role: 'Frontend' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'arch-plan-ai': {
    contentStatus: 'draft',
    heroIcon: 'plan',
    overview:
      'Many building plans exist only as scans, photos or paper copies. Redrawing them in CAD by hand takes a lot of time and skilled effort. Arch Plan AI uses computer vision to read floor plan images and turn them into editable CAD drawings. Architects, builders and property teams can reuse old plans faster, start new designs sooner and keep their drawings in one digital format.',
    product: {
      badge: 'Floor Plan to CAD',
      title: 'Turn Floor Plan Images into CAD Drawings',
      text: 'Upload a floor plan image and Arch Plan AI detects walls, doors, windows and rooms, then creates an editable CAD drawing you can open and refine.',
      stats: [
        { value: 'Editable', label: 'CAD output' },
        { value: 'Faster', label: 'Than redrawing' },
        { value: 'Scans', label: 'And photos as input' },
      ],
    },
    problems: [
      { title: 'Manual redrawing', text: 'Turning paper or scanned plans into CAD takes hours of skilled work.' },
      { title: 'Old plans', text: 'Many existing buildings only have paper or image plans.' },
      { title: 'Tracing errors', text: 'Manual tracing can miss or misplace walls and openings.' },
      { title: 'Slow project starts', text: 'Design work waits until the plans are digitised.' },
    ],
    solutions: [
      { title: 'Automatic Conversion', text: 'Turns floor plan images into CAD drawings.' },
      { title: 'Element Detection', text: 'Finds walls, doors, windows and rooms automatically.' },
      { title: 'Editable Output', text: 'The result can be opened and edited in CAD tools.' },
      { title: 'Faster Starts', text: 'Teams can begin design work sooner.' },
    ],
    howItWorks: [
      { title: 'Upload the plan', text: 'Upload a scan or photo of the floor plan.' },
      { title: 'Detect elements', text: 'Computer vision finds walls, doors, windows and rooms.' },
      { title: 'Build the drawing', text: 'The elements are turned into clean CAD lines and shapes.' },
      { title: 'Review and download', text: 'Check the drawing and download the CAD file.' },
    ],
    features: [
      { icon: 'upload', title: 'Image Upload', text: 'Upload scans or photos of floor plans.' },
      { icon: 'search', title: 'Wall and Opening Detection', text: 'Finds walls, doors and windows on the plan.' },
      { icon: 'plan', title: 'Room Detection', text: 'Recognises rooms and their outlines.' },
      { icon: 'export', title: 'CAD Export', text: 'Download the drawing as a CAD file.' },
      { icon: 'check', title: 'Review Step', text: 'Check and correct the result before export.' },
      { icon: 'folder', title: 'Plan Library', text: 'Keep converted plans together in one place.' },
    ],
    value: [
      { metric: 'Faster', title: 'Plan conversion', text: 'Get a CAD drawing without redrawing by hand.' },
      { metric: 'Lower', title: 'Drafting effort', text: 'Skilled staff spend time on design, not tracing.' },
      { metric: 'Reusable', title: 'Old plans', text: 'Bring paper and scanned plans back into use.' },
      { metric: 'Digital', title: 'Plan archive', text: 'Keep all plans in one editable format.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Architects', text: 'Reuse existing plans as a base for new designs.' },
      { title: 'Builders and contractors', text: 'Digitise plans for renovation projects.' },
      { title: 'Property and facility managers', text: 'Build a digital archive of building plans.' },
      { title: 'Interior designers', text: 'Start layouts from an accurate floor plan.' },
    ],
    techStack: [
      { name: 'Computer vision models', role: 'Element detection' },
      { name: 'Image processing', role: 'Plan clean-up' },
      { name: 'Vector conversion', role: 'Line drawing' },
      { name: 'CAD file export', role: 'Output' },
      { name: 'Web app', role: 'Frontend' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'safety-ppe-detection': {
    contentStatus: 'draft',
    heroIcon: 'hardhat',
    overview:
      'Missing safety gear is a common cause of workplace injuries. Supervisors cannot watch every worker all the time, and manual checks are easy to miss. Safety PPE Detection uses computer vision on camera feeds to check that workers wear helmets, vests and other required gear. It raises an alert when gear is missing, so teams can act straight away and build a stronger safety culture.',
    product: {
      badge: 'AI Safety Monitoring',
      title: 'Automatic PPE Compliance Checks',
      text: 'Safety PPE Detection watches existing camera feeds and checks each worker for the required safety gear. Missing gear triggers an alert with an image as evidence.',
      stats: [
        { value: 'Real-time', label: 'Alerts' },
        { value: '24/7', label: 'Monitoring' },
        { value: 'Existing', label: 'Cameras' },
      ],
    },
    problems: [
      { title: 'Limited supervision', text: 'Supervisors cannot watch every area and every worker.' },
      { title: 'Missing gear', text: 'Workers sometimes forget or remove helmets, vests or gloves.' },
      { title: 'Slow response', text: 'Problems are found after the fact, not when they happen.' },
      { title: 'Weak records', text: 'There is little evidence for safety reviews and audits.' },
    ],
    solutions: [
      { title: 'Automatic Gear Checks', text: 'Checks helmets, vests and other gear on every worker in view.' },
      { title: 'Instant Alerts', text: 'Tells supervisors straight away when gear is missing.' },
      { title: 'Image Evidence', text: 'Saves a snapshot of each event for review.' },
      { title: 'Safety Reports', text: 'Shows trends by area and time of day.' },
    ],
    howItWorks: [
      { title: 'Connect cameras', text: 'Link existing CCTV or site cameras.' },
      { title: 'Detect workers', text: 'Computer vision finds the people in each frame.' },
      { title: 'Check the gear', text: 'The model checks each person for the required safety gear.' },
      { title: 'Send alerts', text: 'Missing gear triggers an alert with an image.' },
      { title: 'Review trends', text: 'Reports show where and when issues happen.' },
    ],
    features: [
      { icon: 'users', title: 'Worker Detection', text: 'Finds people in camera views, even on busy sites.' },
      { icon: 'hardhat', title: 'PPE Recognition', text: 'Recognises helmets, vests and other safety gear.' },
      { icon: 'bolt', title: 'Real-Time Alerts', text: 'Sends an alert the moment gear is missing.' },
      { icon: 'check', title: 'Rules per Zone', text: 'Set which gear is needed in each area.' },
      { icon: 'chart', title: 'Compliance Dashboard', text: 'Shows safety trends by area and shift.' },
      { icon: 'folder', title: 'Event History', text: 'Keeps images and records for audits.' },
    ],
    value: [
      { metric: 'Safer', title: 'Workplaces', text: 'Missing gear is caught before an accident happens.' },
      { metric: 'Faster', title: 'Response', text: 'Supervisors act as soon as an alert arrives.' },
      { metric: '24/7', title: 'Monitoring', text: 'Every camera is checked all day and all night.' },
      { metric: 'Clear', title: 'Audit records', text: 'Images and reports support safety reviews.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Manufacturing plants', text: 'Check safety gear on production floors.' },
      { title: 'Warehouses', text: 'Check vests and helmets in loading and storage areas.' },
      { title: 'Construction sites', text: 'Check helmets and vests across the whole site.' },
      { title: 'Energy and utilities', text: 'Monitor safety gear at plants and field sites.' },
    ],
    techStack: [
      { name: 'Object detection models', role: 'PPE recognition' },
      { name: 'Video stream processing', role: 'Camera input' },
      { name: 'Alert service', role: 'Notifications' },
      { name: 'Web dashboard', role: 'Reporting' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'intrusion-detection-system': {
    contentStatus: 'draft',
    heroIcon: 'camera',
    overview:
      'Restricted areas need constant watching, but security teams cannot look at every camera all the time. Intrusions are often seen only when footage is reviewed later. The Intrusion Detection System uses computer vision on CCTV feeds to spot people entering restricted zones in real time. It sends an alert with an image straight away, so security teams can respond quickly and keep sites safe.',
    product: {
      badge: 'AI Video Security',
      title: 'Real-Time Intrusion Alerts from CCTV',
      text: 'Mark restricted zones on your camera views. When a person enters a zone, the system sends an alert with a snapshot, so your team can act at once.',
      stats: [
        { value: 'Real-time', label: 'Alerts' },
        { value: '24/7', label: 'Monitoring' },
        { value: 'Existing', label: 'CCTV' },
      ],
    },
    problems: [
      { title: 'Too many screens', text: 'Security staff cannot watch every camera at once.' },
      { title: 'Late discovery', text: 'Intrusions are often found only when footage is reviewed.' },
      { title: 'False alarms', text: 'Basic motion alerts are triggered by animals, shadows and weather.' },
      { title: 'Large sites', text: 'Fences and remote areas are hard to patrol.' },
    ],
    solutions: [
      { title: 'Person Detection', text: 'Recognises people, not just movement, to cut false alarms.' },
      { title: 'Restricted Zones', text: 'Mark the areas that need protection on each camera.' },
      { title: 'Instant Alerts', text: 'Sends an alert with a snapshot the moment a zone is entered.' },
      { title: 'Event Review', text: 'Keeps a record of every alert for later review.' },
    ],
    howItWorks: [
      { title: 'Connect cameras', text: 'Link your existing CCTV feeds.' },
      { title: 'Mark the zones', text: 'Draw restricted areas on each camera view.' },
      { title: 'Detect people', text: 'Computer vision watches each zone for people.' },
      { title: 'Alert the team', text: 'An alert with a snapshot is sent at once.' },
      { title: 'Review events', text: 'Check past alerts and footage in one place.' },
    ],
    features: [
      { icon: 'lock', title: 'Restricted Zones', text: 'Draw the areas to protect on any camera view.' },
      { icon: 'users', title: 'Person Detection', text: 'Tells people apart from animals and moving objects.' },
      { icon: 'bolt', title: 'Instant Alerts', text: 'Sends alerts with a snapshot as soon as a zone is entered.' },
      { icon: 'calendar', title: 'Zone Schedules', text: 'Turn zones on for set hours, such as nights and weekends.' },
      { icon: 'folder', title: 'Event History', text: 'Keeps every alert with its image for review.' },
      { icon: 'chart', title: 'Security Dashboard', text: 'Shows alerts by camera, zone and time.' },
    ],
    value: [
      { metric: 'Faster', title: 'Response', text: 'Teams know about an intrusion as it happens.' },
      { metric: 'Fewer', title: 'False alarms', text: 'Only people trigger alerts, not shadows or animals.' },
      { metric: '24/7', title: 'Coverage', text: 'Every camera is watched all day and all night.' },
      { metric: 'Clear', title: 'Evidence', text: 'Each alert comes with an image for review.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Warehouses and yards', text: 'Protect stock areas and yards after hours.' },
      { title: 'Factories', text: 'Keep people out of restricted machine areas.' },
      { title: 'Critical sites', text: 'Watch fences and entry points at utility and data sites.' },
      { title: 'Offices and campuses', text: 'Protect server rooms and staff-only areas.' },
    ],
    techStack: [
      { name: 'Person detection models', role: 'Computer vision' },
      { name: 'Video stream processing', role: 'CCTV input' },
      { name: 'Zone rules engine', role: 'Restricted areas' },
      { name: 'Alert service', role: 'Notifications' },
      { name: 'Web dashboard', role: 'Monitoring' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  // One unified counting demo (requirements doc): many object types and capture modes, including
  // metal bar counting and logistics/FMCG product counting.
  'vision-count-ai': {
    contentStatus: 'draft',
    heroIcon: 'box',
    overview:
      'Counting sacks, cartons, bars, tiles and bricks by hand is slow and error-prone, and mistakes lead to stock gaps and disputes. Vision Count AI is one counting tool for many object types and many ways of capturing images. It counts from a mobile photo or video, from one or several CCTV cameras, on a conveyor, and in dense stacks with spatial counting. Warehouse, factory and logistics teams get fast, consistent counts and a clear record of every count.',
    product: {
      badge: 'AI Object Counting',
      title: 'One Counting Tool for Every Object',
      text: 'Vision Count AI counts sacks, cartons, metal bars, tiles, bricks and more. Choose a capture mode: mobile photo, mobile video, CCTV, multi-CCTV, conveyor, or spatial counting for dense stacks.',
      stats: [
        { value: 'Many', label: 'Object types' },
        { value: 'Mobile', label: 'Photo and video' },
        { value: 'CCTV', label: 'Single or multi-camera' },
        { value: 'Dense', label: 'Stack counting' },
      ],
    },
    problems: [
      { title: 'Slow manual counts', text: 'Counting large stacks or loads by hand takes a lot of time.' },
      { title: 'Counting errors', text: 'Manual counts are often wrong, which causes stock gaps.' },
      { title: 'Quantity disputes', text: 'Without proof, suppliers and customers argue over quantities.' },
      { title: 'Different setups', text: 'Each site counts in a different way, from phones to fixed cameras.' },
    ],
    solutions: [
      { title: 'Many Object Types', text: 'Counts sacks, cartons, metal bars, tiles, bricks and more.' },
      { title: 'Flexible Capture', text: 'Works with mobile photos and video, CCTV, multi-CCTV and conveyors.' },
      { title: 'Dense Stack Counting', text: 'Spatial counting handles tightly packed stacks.' },
      { title: 'Proof of Count', text: 'Saves an image with each count as evidence.' },
    ],
    howItWorks: [
      { title: 'Pick a scenario', text: 'Choose the object type and the capture mode.' },
      { title: 'Capture', text: 'Take a photo or video, or connect CCTV or a conveyor camera.' },
      { title: 'Detect and count', text: 'Computer vision finds and counts each object.' },
      { title: 'Review the result', text: 'See the count with each object marked on the image.' },
      { title: 'Save and share', text: 'Store the count and share it with your team or systems.' },
    ],
    features: [
      { icon: 'box', title: 'Product Counting', text: 'Counts logistics and FMCG products such as cartons and sacks.' },
      { icon: 'factory', title: 'Metal Bar Counting', text: 'Counts bar ends in bundles and stacks.' },
      { icon: 'upload', title: 'Mobile Photo and Video', text: 'Count on the spot with a phone.' },
      { icon: 'camera', title: 'CCTV and Multi-CCTV', text: 'Count continuously from one or several cameras.' },
      { icon: 'bolt', title: 'Conveyor Counting', text: 'Counts items as they move along a line.' },
      { icon: 'layers', title: 'Spatial Counting', text: 'Counts items in dense, tightly packed stacks.' },
    ],
    value: [
      { metric: 'Faster', title: 'Counts', text: 'Count a full load or stack in moments.' },
      { metric: 'Fewer', title: 'Counting errors', text: 'The same method gives the same result every time.' },
      { metric: 'Clear', title: 'Proof', text: 'Each count is saved with its image.' },
      { metric: 'Flexible', title: 'Capture options', text: 'Use phones, CCTV or conveyor cameras.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Warehousing and logistics', text: 'Count inbound and outbound loads at the dock.' },
      { title: 'Manufacturing', text: 'Count metal bars, tiles and bricks at the end of the line.' },
      { title: 'FMCG and consumer goods', text: 'Count cartons and sacks in storage and dispatch.' },
      { title: 'Food and beverage', text: 'Count packed goods as they move along conveyors.' },
    ],
    techStack: [
      { name: 'Object detection models', role: 'Computer vision' },
      { name: 'Mobile capture app', role: 'Photo and video' },
      { name: 'Video stream processing', role: 'CCTV and conveyor' },
      { name: 'Spatial counting model', role: 'Dense stacks' },
      { name: 'Web dashboard', role: 'Reporting' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  // One unified quality inspection demo (requirements doc): real-time defect detection and analytics,
  // A/B/C/D grading with batch image processing, and food safety contamination alerts with evidence
  // review. The visitor picks a scenario: manufactured parts, packaged goods or food safety.
  'vision-inspect-ai': {
    contentStatus: 'draft',
    heroIcon: 'eye',
    overview:
      'Manual quality checks are slow, tiring and inconsistent, and defects that slip through reach customers. Vision Inspect AI is one quality inspection tool for manufactured parts, packaged goods and food safety. It detects defects in real time, grades products A, B, C or D in batches, and raises food safety contamination alerts with evidence for review. Quality teams catch problems earlier, grade products the same way every time and keep a clear record.',
    product: {
      badge: 'AI Quality Inspection',
      title: 'One Inspection Tool for Parts, Packages and Food',
      text: 'Pick a scenario: manufactured parts, packaged goods or food safety. Vision Inspect AI finds defects in real time, grades products A to D in batches and flags contamination with image evidence.',
      stats: [
        { value: 'Real-time', label: 'Defect detection' },
        { value: 'A to D', label: 'Quality grading' },
        { value: 'Batch', label: 'Image processing' },
        { value: 'Evidence', label: 'For every alert' },
      ],
    },
    problems: [
      { title: 'Inconsistent checks', text: 'Different inspectors judge the same product differently.' },
      { title: 'Missed defects', text: 'Small defects are easy to miss on a fast line.' },
      { title: 'Slow grading', text: 'Grading large batches by hand takes a long time.' },
      { title: 'Food safety risk', text: 'Contamination that is missed can lead to recalls.' },
    ],
    solutions: [
      { title: 'Real-Time Defect Detection', text: 'Finds defects as products pass the camera.' },
      { title: 'A/B/C/D Grading', text: 'Grades products in batches with the same rules every time.' },
      { title: 'Contamination Alerts', text: 'Flags possible food contamination straight away.' },
      { title: 'Evidence Review', text: 'Saves images so teams can check each decision.' },
    ],
    howItWorks: [
      { title: 'Choose a scenario', text: 'Manufactured parts, packaged goods or food safety.' },
      { title: 'Capture images', text: 'Use line cameras or upload a batch of images.' },
      { title: 'Inspect', text: 'Computer vision checks each item for defects or contamination.' },
      { title: 'Grade and alert', text: 'Items are graded A to D, and serious issues raise an alert.' },
      { title: 'Review', text: 'Teams review flagged items with the image evidence.' },
    ],
    features: [
      { icon: 'eye', title: 'Defect Detection', text: 'Spots scratches, dents, cracks and other visible defects.' },
      { icon: 'tag', title: 'Quality Grading', text: 'Sorts products into A, B, C and D grades.' },
      { icon: 'folder', title: 'Batch Processing', text: 'Inspects large sets of images in one run.' },
      { icon: 'shield', title: 'Food Safety Alerts', text: 'Flags signs of contamination for quick action.' },
      { icon: 'check', title: 'Evidence Review', text: 'Check each flagged item with its image.' },
      { icon: 'chart', title: 'Quality Analytics', text: 'Tracks defect types and trends over time.' },
    ],
    value: [
      { metric: 'Earlier', title: 'Defect detection', text: 'Problems are caught on the line, not by customers.' },
      { metric: 'Consistent', title: 'Grading', text: 'Every product is judged by the same rules.' },
      { metric: 'Lower', title: 'Recall risk', text: 'Contamination is flagged before products ship.' },
      { metric: 'Clear', title: 'Quality records', text: 'Every decision is saved with its image.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Manufacturing', text: 'Inspect parts for surface and shape defects.' },
      { title: 'Consumer goods and FMCG', text: 'Check packaging, labels and seals.' },
      { title: 'Food and beverage', text: 'Spot contamination and foreign objects.' },
      { title: 'Warehousing and logistics', text: 'Check goods for damage when they arrive.' },
    ],
    techStack: [
      { name: 'Defect detection models', role: 'Computer vision' },
      { name: 'Image classification', role: 'Quality grading' },
      { name: 'Batch processing pipeline', role: 'Image batches' },
      { name: 'Alert service', role: 'Food safety' },
      { name: 'Analytics dashboard', role: 'Reporting' },
    ],
  },

  // DRAFT: needs real content and marketing approval
  'predictive-maintenance': {
    contentStatus: 'draft',
    heroIcon: 'wrench',
    overview:
      'Unplanned equipment failures stop production, raise repair costs and can put people at risk. Fixed maintenance schedules often service machines too early or too late. Predictive Maintenance uses machine learning on sensor data to spot early signs of failure. It monitors equipment health, warns teams before a breakdown and helps plan maintenance at the right time. Operations teams reduce downtime, extend equipment life and spend maintenance budgets where they matter.',
    product: {
      badge: 'AI Equipment Health Monitoring',
      title: 'Spot Failures Before They Happen',
      text: 'Predictive Maintenance reads sensor data such as temperature, vibration and pressure, finds unusual patterns and warns teams early, so repairs can be planned, not rushed.',
      stats: [
        { value: 'Early', label: 'Failure warnings' },
        { value: '24/7', label: 'Sensor monitoring' },
        { value: 'Planned', label: 'Maintenance' },
      ],
    },
    problems: [
      { title: 'Unplanned downtime', text: 'Sudden breakdowns stop production and delay orders.' },
      { title: 'Wasted maintenance', text: 'Fixed schedules service healthy machines and miss failing ones.' },
      { title: 'Hidden warning signs', text: 'Small changes in sensor data are hard to spot by eye.' },
      { title: 'Costly repairs', text: 'Late fixes cost more than early ones.' },
    ],
    solutions: [
      { title: 'Early Warnings', text: 'Spots unusual patterns before a failure happens.' },
      { title: 'Sensor Monitoring', text: 'Watches equipment health around the clock.' },
      { title: 'Maintenance Scheduling', text: 'Plans work at the right time, based on real condition.' },
      { title: 'Clear Priorities', text: 'Shows which machines need attention first.' },
    ],
    howItWorks: [
      { title: 'Connect sensors', text: 'Stream data from equipment sensors.' },
      { title: 'Learn normal behaviour', text: 'Models learn how each machine normally runs.' },
      { title: 'Detect changes', text: 'Unusual patterns are flagged as early warning signs.' },
      { title: 'Alert and plan', text: 'Teams get alerts and schedule maintenance.' },
      { title: 'Improve', text: 'Results from repairs help improve the models.' },
    ],
    features: [
      { icon: 'signal', title: 'Sensor Monitoring', text: 'Collects and watches sensor data from every machine.' },
      { icon: 'chart', title: 'Anomaly Detection', text: 'Finds unusual readings that point to a problem.' },
      { icon: 'bolt', title: 'Failure Alerts', text: 'Warns teams before a breakdown happens.' },
      { icon: 'calendar', title: 'Maintenance Scheduling', text: 'Plans work around real equipment condition.' },
      { icon: 'layers', title: 'Equipment Health Scores', text: 'Gives each machine a simple health rating.' },
      { icon: 'factory', title: 'Fleet View', text: 'Shows the health of all machines in one place.' },
    ],
    value: [
      { metric: 'Fewer', title: 'Breakdowns', text: 'Problems are fixed before they stop production.' },
      { metric: 'Lower', title: 'Repair costs', text: 'Early fixes cost less than emergency repairs.' },
      { metric: 'Longer', title: 'Equipment life', text: 'Machines are serviced when they need it.' },
      { metric: 'Planned', title: 'Maintenance work', text: 'Teams plan repairs instead of rushing them.' },
    ],
    videoLength: 'Walkthrough video',
    useCases: [
      { title: 'Manufacturing', text: 'Keep production lines running.' },
      { title: 'Energy and utilities', text: 'Monitor pumps, turbines and transformers.' },
      { title: 'Healthcare', text: 'Keep critical medical equipment available.' },
      { title: 'Facilities', text: 'Maintain heating, cooling, lifts and other building systems.' },
    ],
    techStack: [
      { name: 'Machine learning models', role: 'Failure prediction' },
      { name: 'Sensor data pipeline', role: 'Data input' },
      { name: 'Time-series database', role: 'Sensor history' },
      { name: 'Alert service', role: 'Notifications' },
      { name: 'Web dashboard', role: 'Monitoring' },
    ],
  },
}
