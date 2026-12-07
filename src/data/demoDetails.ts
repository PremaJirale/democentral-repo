// Content for the demo detail pages (/demos/<slug>), keyed by the demo's slug.
//
// The demo's name, technologies, industries and status are NOT repeated here:
// they come from the CMS (Demos collection), so they are kept in one place.
//
// Every section is optional: a section with no content is not shown at all (never empty).
// Section order on the page: hero, product, problem, solutions, how it works, features, business value,
// video, highlight, tech stack, where it fits, call to action.

import type { DetailIconName } from '@/components/democentral/detail/detailIcons'

export type DemoDetail = {
  /** The long intro under the demo name in the green hero. */
  overview?: string
  /** Icon in the hero, next to the demo name. Default: doc. */
  heroIcon?: DetailIconName
  product?: {
    badge: string
    /** Icon in the badge. Leave out for a badge without icon. */
    badgeIcon?: DetailIconName
    title: string
    text: string
    /** The picture on the right of the product box: an SVG, written by us (not user input).
     *  Leave out and the text uses the full width. */
    art?: string
  }
  /** "The problem": each item can have a short title. */
  problems?: { title?: string; text: string }[]
  /** "Solutions offered" (green cards). */
  solutions?: { title: string; text: string }[]
  /** "How it works": numbered steps. */
  howItWorks?: { title: string; text: string }[]
  /** Heading of the features section, e.g. "Features of the IDP solution". */
  featuresTitle?: string
  features?: { icon: DetailIconName; title: string; text: string }[]
  /** "Business value": a big metric, a title and one line each. */
  value?: { metric: string; title: string; text: string }[]
  video?: { title: string; length: string }
  highlight?: {
    /** The heading is split so the middle part can be shown in yellow. */
    title: { before: string; em: string; after: string }
    sub: string
    points: string[]
  }
  /** "Tech stack": small cards with a library or tool and its role. */
  techStack?: { name: string; role: string }[]
  /** "Where it fits": a line of text, industry tiles and/or use cases. */
  industryText?: string
  applications?: string[]
  useCases?: { title: string; text: string }[]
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
}
