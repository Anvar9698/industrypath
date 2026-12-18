import type {
  CommunityItem,
  EvidenceType,
  FutureScenarioItem,
  IndustrySignalItem,
  OccupationItem,
  SourceRecord,
} from '../types/intelligence.ts';

export const INDUSTRY_METADATA = {
  marketCode: 'MY',
  marketName: 'Malaysia',
  industrySlug: 'data-analytics-ai-my',
  industryName: 'Data Science, Data Analytics & Artificial Intelligence',
  shortName: 'Data & AI (Malaysia)',
  language: 'English',
  futureLanguages: ['Bahasa Melayu'],
  lastCuratedDate: '2026-12-01',
  overview:
    "Malaysia's Data Science, Data Analytics, and Artificial Intelligence ecosystem has transitioned from foundational digital adoption to large-scale cloud infrastructure investment, formal national AI governance, and sector-wide analytics deployment across banking, telecommunications, energy, retail, e-commerce, and semiconductor manufacturing.",
};

export const INDUSTRY_HISTORY_TIMELINE = [
  {
    period: '2015–2019',
    era: 'Big Data Analytics Foundations',
    summary:
      'MDEC introduced the National Big Data Analytics (BDA) Framework and Centres of Excellence, prompting Malaysian banks, telcos, and GLCs to form their first dedicated analytics and BI teams.',
    keyMilestone: 'Early enterprise BI adoption & university data science degree launches across UM, UTM, MMU, and APU.',
    sourceCode: 'SRC-MDEC-MD',
  },
  {
    period: '2021–2023',
    era: 'MyDIGITAL & National AI Roadmap',
    summary:
      'Malaysia launched the MyDIGITAL Blueprint and the National AI Roadmap (2021–2025) under MOSTI, formalizing national digital economy targets, cloud-first public policies, and seven priority AI governance principles.',
    keyMilestone: 'Shift from isolated descriptive reporting toward cloud data warehouses and predictive ML teams.',
    sourceCode: 'SRC-NAIO-MY',
  },
  {
    period: '2024',
    era: 'Hyperscale Cloud Wave & PDPA Reform',
    summary:
      'AWS launched its Malaysia cloud region (ap-southeast-5), while Microsoft (US$2.2B) and Google (US$2B) announced major cloud, data center, and AI skilling investments. Parliament passed the Personal Data Protection (Amendment) Act 2024 and launched the National AI Office (NAIO) in December 2024.',
    keyMilestone: 'Local data residency enabled regulated industries (finance, healthcare, public sector) to modernize cloud data stacks.',
    sourceCode: 'SRC-AWS-MY',
  },
  {
    period: '2025–2026',
    era: 'Production AI Engineering & Workforce Reskilling',
    summary:
      'Enterprises moved beyond generative AI pilots toward production retrieval-augmented generation (RAG), governed data pipelines, and mandatory PDPA compliance (Data Protection Officers and breach notification), intensifying demand for hybrid analytics and AI engineering skills.',
    keyMilestone: 'TalentCorp & MyMahir expanded national AI/digital workforce readiness frameworks for graduates and mid-career talent.',
    sourceCode: 'SRC-TC-AI',
  },
];

export const INDUSTRY_LANDSCAPE_SEGMENTS = [
  {
    segment: 'Financial Services, Islamic Finance & Digital Banking',
    maturity: 'High Adoption',
    hubs: 'Kuala Lumpur, Cyberjaya',
    description:
      'Traditional Malaysian banks, digital bank licensees, and fintechs run mature credit-risk modeling, fraud analytics, eKYC computer vision, and governed BI reporting under Bank Negara Malaysia oversight.',
    primaryRoles: ['Data Analyst', 'Business Intelligence Analyst', 'Data Scientist', 'Data Engineer'],
  },
  {
    segment: 'Hyperscale Cloud & Data Center Ecosystem',
    maturity: 'Rapid Expansion',
    hubs: 'Klang Valley, Selangor, Johor, Cyberjaya',
    description:
      'Multi-billion-dollar cloud regions and AI data center campuses have expanded local demand for cloud data architecture, FinOps, lakehouse engineering, and enterprise AI integration partners.',
    primaryRoles: ['Data Engineer', 'Machine Learning Engineer', 'AI Engineer'],
  },
  {
    segment: 'E-Commerce, Super-Apps & Telecommunications',
    maturity: 'High Adoption',
    hubs: 'Kuala Lumpur, Petaling Jaya',
    description:
      'Consumer platforms rely on experimentation, churn prediction, recommendation engines, pricing optimization, and real-time event streaming across millions of Malaysian users.',
    primaryRoles: ['Data Analyst', 'Data Scientist', 'Machine Learning Engineer', 'Data Engineer'],
  },
  {
    segment: 'Semiconductor, E&E & Industrial Analytics',
    maturity: 'Growing Specialization',
    hubs: 'Penang, Kulim Hi-Tech Park, Johor',
    description:
      'Malaysia’s northern E&E corridor increasingly deploys yield analytics, predictive equipment maintenance, automated optical inspection (computer vision), and supply-chain forecasting.',
    primaryRoles: ['Data Engineer', 'Machine Learning Engineer', 'Data Analyst'],
  },
  {
    segment: 'Energy, GLCs & Public Sector GovTech',
    maturity: 'Modernizing',
    hubs: 'Kuala Lumpur, Putrajaya, Sarawak',
    description:
      'Government-linked companies and digital agencies are modernizing legacy data silos, deploying bilingual/Malay-capable AI assistants, and strengthening statutory data governance.',
    primaryRoles: ['Business Intelligence Analyst', 'Data Engineer', 'AI Engineer'],
  },
];

export const KEY_ORGANIZATIONS_MY = [
  {
    name: 'National AI Office (NAIO) — Ministry of Digital',
    type: 'National Policy & Governance',
    role: 'Central coordinating body established in Dec 2024 to shape Malaysia’s AI policy, ethical guidelines, and national AI action plans.',
    url: 'https://www.digital.gov.my',
  },
  {
    name: 'Malaysia Digital Economy Corporation (MDEC)',
    type: 'Digital Economy Agency',
    role: 'Leads Malaysia Digital (MD) status, digital investment facilitation, and industry-academia tech talent initiatives.',
    url: 'https://mdec.my',
  },
  {
    name: 'TalentCorp Malaysia & MyMahir',
    type: 'Workforce & Skills Intelligence',
    role: 'Publishes the Critical Occupations List (MyCOL) and sector workforce impact studies on AI, digital, and green economy transitions.',
    url: 'https://www.talentcorp.com.my',
  },
  {
    name: 'Department of Statistics Malaysia (DOSM)',
    type: 'Official National Statistics',
    role: 'Publishes the ICT Satellite Account (ICTSA), labour force statistics, and national digital economy indicators.',
    url: 'https://www.dosm.gov.my',
  },
  {
    name: 'AWS, Google Cloud & Microsoft Malaysia',
    type: 'Hyperscale Cloud & AI Infrastructure',
    role: 'Committed multi-billion-USD cloud regions, data centers, and AI skilling programs in Malaysia between 2024 and 2038.',
    url: 'https://aws.amazon.com/local/malaysia/',
  },
  {
    name: 'PIKOM (National Tech Association of Malaysia)',
    type: 'Industry Association',
    role: 'Represents Malaysia’s tech industry and publishes annual Economic & Digital Job Market Outlook analyses.',
    url: 'https://www.pikom.org.my',
  },
];

export const MAJOR_TECHNOLOGIES_MY = [
  {
    name: 'Cloud Data Warehouses & Lakehouses',
    adoptionStage: 'Mainstream Enterprise Standard',
    examples: 'BigQuery, Snowflake, Databricks, AWS Redshift, Microsoft Fabric',
    relevance:
      'Local cloud regions in Malaysia allow regulated enterprises to migrate on-premise databases into governed cloud analytical platforms.',
  },
  {
    name: 'Analytics Engineering & Semantic BI Layers',
    adoptionStage: 'Rapidly Growing',
    examples: 'SQL, dbt, Power BI, Tableau, Looker Studio, Apache Airflow',
    relevance:
      'Bridges raw data ingestion and trusted executive dashboards, reducing conflicting KPI definitions across departments.',
  },
  {
    name: 'Applied Generative AI & Retrieval-Augmented Generation (RAG)',
    adoptionStage: 'Transitioning Pilot → Production',
    examples: 'LLM APIs, vector indexes, evaluation harnesses, structured tool calling, prompt guardrails',
    relevance:
      'Enables internal knowledge assistants, customer operations automation, and multilingual (English / Bahasa Melayu) document processing.',
  },
  {
    name: 'MLOps, Observability & Data Governance',
    adoptionStage: 'Emerging Priority',
    examples: 'MLflow, Docker, Kubernetes, CI/CD, data lineage, PII masking & PDPA access controls',
    relevance:
      'Essential for moving models out of notebooks into reliable, auditable production services compliant with Malaysia’s updated PDPA.',
  },
];

export const INDUSTRY_CHALLENGES_OPPORTUNITIES = {
  challenges: [
    {
      title: 'Entry-Level Readiness Gap in Production Engineering',
      description:
        'University coursework frequently emphasizes clean classroom datasets and standalone notebooks, whereas Malaysian employers increasingly ask junior hires for SQL fluency, version control, data quality testing, and business communication.',
      evidenceType: 'Job-Market Observation' as EvidenceType,
    },
    {
      title: 'Uneven Data Maturity Across Malaysian SMEs',
      description:
        'While banks, telcos, and MNCs run modern cloud stacks, many Malaysian SMEs still rely on fragmented spreadsheets, limiting immediate demand for specialized research-only data scientists outside major hubs.',
      evidenceType: 'Research Finding' as EvidenceType,
    },
    {
      title: 'Regulatory Compliance & Data Governance Complexity',
      description:
        'Following the PDPA (Amendment) Act 2024, organizations must appoint Data Protection Officers, enforce mandatory breach notifications, and manage cross-border data transfers carefully when adopting AI services.',
      evidenceType: 'Government Policy' as EvidenceType,
    },
  ],
  opportunities: [
    {
      title: 'Regional Cloud & AI Hub Momentum',
      description:
        'Concurrent multi-year infrastructure investments by AWS, Microsoft, and Google position Malaysia as a core Southeast Asian cloud and data hub, creating spillover demand for local cloud data and AI implementation specialists.',
      evidenceType: 'Company Announcement' as EvidenceType,
    },
    {
      title: 'National Skilling & Industry-Academia Alignment',
      description:
        'Programs anchored by TalentCorp, MyMahir, MDEC, and hyperscaler skilling pledges provide students and fresh graduates with structured, subsidized pathways into cloud and applied AI roles.',
      evidenceType: 'Government Policy' as EvidenceType,
    },
    {
      title: 'Hybrid Domain + Data Talent Advantage',
      description:
        'Graduates who combine domain literacy (finance, supply chain, healthcare, manufacturing) with strong SQL, BI, and applied AI workflow skills can differentiate rapidly in Malaysia’s enterprise market.',
      evidenceType: 'Analytical Hypothesis' as EvidenceType,
    },
  ],
};

export const SOURCES_SEED: Omit<SourceRecord, 'id'>[] = [
  {
    code: 'SRC-NAIO-MY',
    title: 'Establishment of Malaysia National AI Office (NAIO) & National AI Governance Framework',
    publisher: 'Ministry of Digital Malaysia / NAIO',
    url: 'https://www.digital.gov.my',
    publishedAt: '2024-12-12',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'National AI Policy & Governance',
    evidenceType: 'Government Policy',
    licenseNote: 'Editorial summary linking to official government portal; no verbatim reproduction.',
  },
  {
    code: 'SRC-AWS-MY',
    title: 'AWS Launches Asia Pacific (Malaysia) Cloud Region (ap-southeast-5) with US$6.2B Planned Investment',
    publisher: 'Amazon Web Services (AWS)',
    url: 'https://aws.amazon.com/local/malaysia/',
    publishedAt: '2024-08-22',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Cloud Infrastructure & Data Residency',
    evidenceType: 'Company Announcement',
    licenseNote: 'Public corporate announcement summarized with direct attribution link.',
  },
  {
    code: 'SRC-GOOG-MY',
    title: 'Google Announces US$2 Billion Investment in Malaysia for First Data Center and Cloud Region',
    publisher: 'Google',
    url: 'https://blog.google/around-the-globe/google-asia/google-malaysia-investment-2024/',
    publishedAt: '2024-05-30',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Cloud & AI Infrastructure Investment',
    evidenceType: 'Company Announcement',
    licenseNote: 'Public announcement summarized with citation link.',
  },
  {
    code: 'SRC-MSFT-MY',
    title: 'Microsoft Announces US$2.2 Billion Investment to Fuel Malaysia’s Cloud and AI Transformation',
    publisher: 'Microsoft Asia News Center',
    url: 'https://news.microsoft.com/apac/2024/05/02/microsoft-announces-us2-2-billion-investment-to-fuel-malaysias-cloud-and-ai-transformation/',
    publishedAt: '2024-05-02',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'AI Infrastructure & National Skilling',
    evidenceType: 'Company Announcement',
    licenseNote: 'Public press release summarized with direct citation link.',
  },
  {
    code: 'SRC-PDPA-2024',
    title: 'Personal Data Protection (Amendment) Act 2024 — Mandatory DPO, Breach Notification & Data Portability',
    publisher: 'Department of Personal Data Protection (JPDP Malaysia)',
    url: 'https://www.pdp.gov.my',
    publishedAt: '2024-10-17',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Data Privacy & AI Compliance',
    evidenceType: 'Government Policy',
    licenseNote: 'Statutory summary referencing official JPDP Malaysia portal.',
  },
  {
    code: 'SRC-TC-AI',
    title: 'Impact Study of AI, Digital and Green Economy on the Malaysian Workforce & MyCOL',
    publisher: 'TalentCorp Malaysia / MyMahir',
    url: 'https://www.talentcorp.com.my',
    publishedAt: '2024-11-18',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Workforce Impact & Critical Occupations',
    evidenceType: 'Research Finding',
    licenseNote: 'Synthesized workforce insights referencing TalentCorp & MyMahir official portals.',
  },
  {
    code: 'SRC-MDEC-MD',
    title: 'Malaysia Digital (MD) Initiative & Digital Economy Talent Ecosystem',
    publisher: 'Malaysia Digital Economy Corporation (MDEC)',
    url: 'https://mdec.my',
    publishedAt: '2025-02-10',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Digital Industry Growth & Ecosystem',
    evidenceType: 'Government Policy',
    licenseNote: 'Summary linking to official MDEC portal.',
  },
  {
    code: 'SRC-DOSM-ICT',
    title: 'Information and Communication Technology Satellite Account (ICTSA) & Digital Economy Indicators',
    publisher: 'Department of Statistics Malaysia (DOSM)',
    url: 'https://www.dosm.gov.my',
    publishedAt: '2025-10-15',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Macroeconomic Digital Economy Contribution',
    evidenceType: 'Official Statistic',
    licenseNote: 'Official statistical reference; users directed to DOSM for latest release tables.',
  },
  {
    code: 'SRC-PIKOM-OUTLOOK',
    title: 'Economic & Digital Job Market Outlook Malaysia',
    publisher: 'PIKOM (The National Tech Association of Malaysia)',
    url: 'https://www.pikom.org.my',
    publishedAt: '2025-07-01',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Tech Salary Benchmarks & Hiring Trends',
    evidenceType: 'Job-Market Observation',
    licenseNote: 'High-level thematic reference only; proprietary compensation tables are not redistributed.',
  },
  {
    code: 'SRC-MYFJ',
    title: 'MYFutureJobs National Labour Market & Occupation Insights',
    publisher: 'PERKESO / MYFutureJobs',
    url: 'https://myfuturejobs.gov.my',
    publishedAt: '2025-09-01',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Malaysia Job Market Demand',
    evidenceType: 'Job-Market Observation',
    licenseNote: 'Directional portal reference; live listings accessed directly on MYFutureJobs.',
  },
  {
    code: 'SRC-WEF-2025',
    title: 'The Future of Jobs Report 2025 — AI, Big Data & Analytical Thinking Shifts',
    publisher: 'World Economic Forum (WEF)',
    url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/',
    publishedAt: '2025-01-07',
    retrievedAt: '2026-11-15',
    geoScope: 'Global / Southeast Asia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Global Role & Skill Evolution',
    evidenceType: 'Research Finding',
    licenseNote: 'Summary citing WEF public publication.',
  },
  {
    code: 'SRC-ILO-GENAI',
    title: 'Generative AI and Jobs: Augmentation vs. Automation Exposure Across Clerical and Analytical Roles',
    publisher: 'International Labour Organization (ILO)',
    url: 'https://www.ilo.org',
    publishedAt: '2023-08-21',
    retrievedAt: '2026-11-15',
    geoScope: 'Global',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Task Augmentation & Role Transformation',
    evidenceType: 'Research Finding',
    licenseNote: 'Research summary referencing official ILO publication.',
  },
  {
    code: 'SRC-WB-MY',
    title: 'Malaysia Economic Monitor — Accelerating Digital Productivity and Firm-Level Adoption',
    publisher: 'World Bank',
    url: 'https://www.worldbank.org/en/country/malaysia',
    publishedAt: '2025-04-15',
    retrievedAt: '2026-11-15',
    geoScope: 'Malaysia',
    relatedIndustry: 'Data Science, Data Analytics & AI',
    relatedSubject: 'Enterprise Productivity & Digital Gap',
    evidenceType: 'Research Finding',
    licenseNote: 'Summary citing World Bank Malaysia country research.',
  },
];

export const SIGNALS_SEED: (Omit<IndustrySignalItem, 'id' | 'source'> & { sourceCode: string })[] = [
  {
    slug: 'my-hyperscale-cloud-regions-launch',
    headline: 'Hyperscale Cloud Regions & Multi-Billion AI Infrastructure Expansion in Malaysia',
    publishedAt: '2024-08-22',
    category: 'Infrastructure',
    epistemicCategory: 'Verified Fact',
    sourceCode: 'SRC-AWS-MY',
    summary:
      'AWS launched its Asia Pacific (Malaysia) Region (ap-southeast-5) alongside a US$6.2B long-term planned investment, complementing multi-billion-dollar cloud and AI infrastructure commitments announced by Microsoft (US$2.2B) and Google (US$2B in Selangor).',
    whyItMatters:
      'In-country cloud regions remove data residency barriers for Malaysian banks, insurers, hospitals, and public-sector agencies—accelerating cloud data warehouse migrations and localized AI workloads.',
    affectedSegments: [
      'Hyperscale Cloud & Data Center Ecosystem',
      'Financial Services, Islamic Finance & Digital Banking',
      'Energy, GLCs & Public Sector GovTech',
    ],
    occupationalImplications: [
      'Higher enterprise demand for Data Engineers skilled in cloud lakehouses, IaC, and secure data pipelines.',
      'Growing need for ML Engineers and AI Engineers who can deploy models within Malaysian regional cloud zones.',
      'BI and Data Analysts increasingly query cloud warehouses (BigQuery, Redshift, Fabric) rather than local spreadsheets.',
    ],
    relatedRoles: ['data-engineer', 'ai-engineer', 'ml-engineer', 'data-analyst'],
    relatedSkills: ['Cloud Data Platforms (AWS/GCP/Azure)', 'SQL & Data Modeling', 'Data Pipeline Orchestration', 'Cloud Security & IAM'],
  },
  {
    slug: 'my-national-ai-office-launch',
    headline: 'Malaysia Launches National AI Office (NAIO) to Coordinate National AI Strategy & Governance',
    publishedAt: '2024-12-12',
    category: 'Regulation & Policy',
    epistemicCategory: 'Verified Fact',
    sourceCode: 'SRC-NAIO-MY',
    summary:
      'The Ministry of Digital officially launched the National AI Office (NAIO) to serve as Malaysia’s central authority for AI policy coordination, ethical AI guidelines, industry standards, and national AI readiness.',
    whyItMatters:
      'Clearer national AI governance gives Malaysian enterprises and GLCs institutional confidence to move AI initiatives from isolated proofs-of-concept into regulated production deployments.',
    affectedSegments: [
      'Energy, GLCs & Public Sector GovTech',
      'Financial Services, Islamic Finance & Digital Banking',
      'E-Commerce, Super-Apps & Telecommunications',
    ],
    occupationalImplications: [
      'AI Engineers and Data Scientists are increasingly expected to document model evaluation, bias checks, and explainability.',
      'Public-sector and GLC analytics roles emphasize responsible AI auditing and transparent KPI reporting.',
    ],
    relatedRoles: ['ai-engineer', 'data-scientist', 'ml-engineer'],
    relatedSkills: ['AI Evaluation & Guardrails', 'Responsible AI & Governance', 'Model Documentation', 'Stakeholder Communication'],
  },
  {
    slug: 'my-pdpa-amendment-2024-enforcement',
    headline: 'PDPA (Amendment) Act 2024 Introduces Mandatory Breach Notification & Data Protection Officers',
    publishedAt: '2024-10-17',
    category: 'Regulation & Policy',
    epistemicCategory: 'Verified Fact',
    sourceCode: 'SRC-PDPA-2024',
    summary:
      'Malaysia’s Personal Data Protection (Amendment) Act 2024 strengthens statutory obligations for data controllers and processors, including mandatory personal data breach notifications, Data Protection Officer (DPO) appointments, biometric data protections, and updated cross-border transfer rules.',
    whyItMatters:
      'Every data pipeline, analytics mart, and RAG knowledge base processing Malaysian customer records must now embed privacy-by-design, PII masking, and access auditing.',
    affectedSegments: [
      'Financial Services, Islamic Finance & Digital Banking',
      'E-Commerce, Super-Apps & Telecommunications',
      'Energy, GLCs & Public Sector GovTech',
    ],
    occupationalImplications: [
      'Data Engineers must implement schema-level PII classification, masking, retention policies, and audit logs.',
      'BI and Data Analysts must handle governed, anonymized views instead of exporting raw customer tables.',
      'AI Engineers must prevent sensitive personal data leakage into external prompts or vector stores.',
    ],
    relatedRoles: ['data-engineer', 'bi-analyst', 'ai-engineer', 'data-analyst'],
    relatedSkills: ['Data Governance & PDPA Compliance', 'SQL Access Control & Masking', 'Data Lineage & Cataloging', 'Prompt & RAG Security'],
  },
  {
    slug: 'talentcorp-my-ai-workforce-impact',
    headline: 'TalentCorp Study Highlights Task Transformation Across Malaysian Digital & Analytical Roles',
    publishedAt: '2024-11-18',
    category: 'Talent & Skills',
    epistemicCategory: 'Evidence-Based Analysis',
    sourceCode: 'SRC-TC-AI',
    summary:
      'TalentCorp and MyMahir’s workforce impact assessment examines how AI, digital, and green transitions are reshaping Malaysian occupations—highlighting both emerging digital roles and task-level reskilling needs across established analytical functions.',
    whyItMatters:
      'For university students and fresh graduates, routine reporting tasks face faster automation, making analytical judgment, domain interpretation, and modern tooling far more decisive for employability.',
    affectedSegments: [
      'Financial Services, Islamic Finance & Digital Banking',
      'E-Commerce, Super-Apps & Telecommunications',
      'Semiconductor, E&E & Industrial Analytics',
    ],
    occupationalImplications: [
      'Data Analysts and BI Analysts shift time from manual Excel compilation toward metric design, self-serve semantic models, and decision framing.',
      'Graduates need demonstrable portfolio projects showing end-to-end problem framing, not only certificate completion.',
    ],
    relatedRoles: ['data-analyst', 'bi-analyst', 'data-scientist'],
    relatedSkills: ['Analytical Problem Framing', 'SQL & Analytics Engineering', 'BI Semantic Modeling', 'Data Storytelling'],
  },
  {
    slug: 'wef-2025-ai-big-data-skill-surge',
    headline: 'WEF Future of Jobs 2025 Identifies AI, Big Data & Analytical Thinking Among Fastest-Growing Skills',
    publishedAt: '2025-01-07',
    category: 'Talent & Skills',
    epistemicCategory: 'Evidence-Based Analysis',
    sourceCode: 'SRC-WEF-2025',
    summary:
      'Global employer survey findings in the World Economic Forum Future of Jobs Report 2025 rank AI and big data, networks and cybersecurity, and technological literacy among the fastest-growing workplace skills through 2030, alongside human analytical thinking.',
    whyItMatters:
      'Multinational shared-services centers and tech hubs in Kuala Lumpur and Penang align their regional hiring frameworks closely with global skills benchmarks.',
    affectedSegments: [
      'Semiconductor, E&E & Industrial Analytics',
      'Financial Services, Islamic Finance & Digital Banking',
      'E-Commerce, Super-Apps & Telecommunications',
    ],
    occupationalImplications: [
      'Broadens competition for hybrid roles that merge software engineering discipline with applied ML and analytics.',
      'Reinforces the durability of human analytical thinking, experimental rigor, and cross-functional communication.',
    ],
    relatedRoles: ['ai-engineer', 'ml-engineer', 'data-scientist', 'data-analyst'],
    relatedSkills: ['Python Software Engineering', 'Applied LLM & RAG Architecture', 'Experimentation & Statistics', 'Analytical Problem Framing'],
  },
  {
    slug: 'ilo-genai-task-augmentation-evidence',
    headline: 'ILO Research Indicates Generative AI Primarily Augments Analytical Tasks Rather Than Wholesale Role Replacement',
    publishedAt: '2023-08-21',
    category: 'Research & Innovation',
    epistemicCategory: 'Evidence-Based Analysis',
    sourceCode: 'SRC-ILO-GENAI',
    summary:
      'International Labour Organization analysis finds that while clerical routine tasks have high automation exposure, analytical, technical, and professional roles are predominantly exposed to task augmentation—changing daily workflows rather than eliminating occupations outright.',
    whyItMatters:
      'Helps Malaysian students make grounded career choices instead of reacting to sensationalist headlines claiming analytics or coding jobs have disappeared.',
    affectedSegments: [
      'Financial Services, Islamic Finance & Digital Banking',
      'E-Commerce, Super-Apps & Telecommunications',
      'Energy, GLCs & Public Sector GovTech',
    ],
    occupationalImplications: [
      'Data Analysts use AI coding assistants to accelerate SQL/Python drafting, raising expectations for validation, business logic, and error detection.',
      'Software and ML Engineers spend more time on architecture, evaluation, and systems integration.',
    ],
    relatedRoles: ['data-analyst', 'bi-analyst', 'data-scientist', 'ml-engineer', 'ai-engineer'],
    relatedSkills: ['Code & Query Verification', 'Statistical Validation', 'AI Workflow Integration', 'Domain Business Acumen'],
  },
];

export const EMERGING_TRENDS_SEED = [
  {
    title: 'In-Country Cloud Modernization & Sovereign Data Stacks',
    epistemicLabel: 'Verified Fact',
    horizon: 'Active Now (2024–2027)',
    description:
      'With local hyperscale regions operating or under construction in Malaysia, regulated firms are migrating legacy data warehouses to cloud-native lakehouses.',
    sourceCode: 'SRC-AWS-MY',
  },
  {
    title: 'Rise of the AI Engineer Alongside Classical Data Science',
    epistemicLabel: 'Evidence-Based Analysis',
    horizon: 'Near-Term (2025–2027)',
    description:
      'Organizations increasingly hire software-oriented AI Engineers to integrate foundation models, RAG pipelines, and evaluation frameworks into applications, complementing statistical Data Scientists.',
    sourceCode: 'SRC-WEF-2025',
  },
  {
    title: 'Privacy-First & PDPA-Auditable Data Engineering',
    epistemicLabel: 'Verified Fact',
    horizon: 'Active Now (2024–2026)',
    description:
      'Malaysia’s PDPA (Amendment) Act 2024 elevates data cataloging, PII masking, consent tracking, and breach readiness from optional best practices to board-level requirements.',
    sourceCode: 'SRC-PDPA-2024',
  },
  {
    title: 'AI-Assisted Analytics & Shift Toward Semantic Governance',
    epistemicLabel: 'Evidence-Based Analysis',
    horizon: 'Near-Term (2025–2028)',
    description:
      'Natural-language querying and AI copilots speed up ad-hoc SQL and chart creation, pushing BI and Data Analysts toward trusted semantic models, metric ownership, and decision advisory.',
    sourceCode: 'SRC-ILO-GENAI',
  },
];

export const REGULATORY_ECONOMIC_SHIFTS = [
  {
    title: 'Personal Data Protection (Amendment) Act 2024',
    type: 'Regulatory Change',
    epistemicLabel: 'Verified Fact',
    impact:
      'Requires designated Data Protection Officers (DPOs), mandatory data breach notification, direct compliance obligations on data processors, and stricter cross-border data transfer governance.',
    sourceCode: 'SRC-PDPA-2024',
  },
  {
    title: 'National AI Office (NAIO) Coordination & Voluntary-to-Structured AI Standards',
    type: 'National Policy',
    epistemicLabel: 'Verified Fact',
    impact:
      'Establishes a central Malaysian focal point for ethical AI adoption, sectoral guidelines, and public-private R&D alignment across priority industries.',
    sourceCode: 'SRC-NAIO-MY',
  },
  {
    title: 'Hyperscale Cloud & Data Center Capital Inflows (Klang Valley & Johor)',
    type: 'Economic Shift',
    epistemicLabel: 'Verified Fact',
    impact:
      'Multi-billion-dollar infrastructure investments deepen Malaysia’s digital supply chain, creating sustained demand for cloud architecture, data engineering, and regional managed services.',
    sourceCode: 'SRC-MSFT-MY',
  },
  {
    title: 'SME vs. Large-Enterprise Digital Productivity Divide',
    type: 'Economic Challenge',
    epistemicLabel: 'Evidence-Based Analysis',
    impact:
      'World Bank analysis highlights that closing productivity gaps requires broader digital and analytical adoption among Malaysian SMEs—not only among top banks and MNCs.',
    sourceCode: 'SRC-WB-MY',
  },
];

export const FUTURE_SCENARIOS_SEED: Omit<FutureScenarioItem, 'id'>[] = [
  {
    slug: 'scenario-my-regional-cloud-ai-hub',
    title: 'Malaysia Scales Into an ASEAN Production Data & Applied AI Delivery Hub',
    epistemicCategory: 'Hypothetical Future Scenario',
    horizon: 'Medium-Term (3–5 Years)',
    confidenceLevel: 'Moderate',
    uncertaintyNote:
      'Depends on grid/water sustainability for data centers, local engineering talent retention vs. regional salary competition (e.g., Singapore), and pace of SME enterprise adoption.',
    summary:
      'Sustained hyperscaler cloud region operations in Klang Valley and Johor combine with NAIO governance frameworks to attract regional regional-hub data teams, cloud migration consultancies, and bilingual Southeast Asian AI product engineering centers.',
    supportingEvidence: [
      {
        statement: 'AWS launched its Malaysia cloud region (ap-southeast-5) with a US$6.2B long-term commitment.',
        sourceCode: 'SRC-AWS-MY',
        publisher: 'Amazon Web Services (AWS)',
        url: 'https://aws.amazon.com/local/malaysia/',
      },
      {
        statement: 'Microsoft (US$2.2B) and Google (US$2B) announced parallel Malaysia cloud and AI infrastructure investments.',
        sourceCode: 'SRC-MSFT-MY',
        publisher: 'Microsoft Asia News Center',
        url: 'https://news.microsoft.com/apac/2024/05/02/microsoft-announces-us2-2-billion-investment-to-fuel-malaysias-cloud-and-ai-transformation/',
      },
    ],
    relevantTrends: [
      'In-Country Cloud Modernization & Sovereign Data Stacks',
      'Rise of the AI Engineer Alongside Classical Data Science',
    ],
    possibleIndustryChanges: [
      'Expansion of Malaysian regional delivery centers handling ASEAN-wide data engineering and MLOps.',
      'Higher enterprise spending on local system integrators building cloud lakehouses and RAG applications.',
      'Greater employer competition for cloud-certified mid-level engineers.',
    ],
    occupationalEffects: [
      {
        roleSlug: 'data-engineer',
        roleTitle: 'Data Engineer',
        effect: 'Likely sustained demand for cloud-native pipelines, lakehouse modeling, and cost-efficient data architecture.',
        isHypothesis: true,
      },
      {
        roleSlug: 'ai-engineer',
        roleTitle: 'AI Engineer',
        effect: 'Emergence of dedicated applied AI product teams integrating multilingual LLMs and enterprise APIs.',
        isHypothesis: true,
      },
      {
        roleSlug: 'ml-engineer',
        roleTitle: 'Machine Learning Engineer',
        effect: 'Increased focus on reliable serving, latency optimization, and model monitoring at regional scale.',
        isHypothesis: true,
      },
    ],
    skillImplications: [
      {
        skill: 'Cloud Data Platforms (AWS/GCP/Azure)',
        direction: 'Rising Core',
        rationale: 'Local cloud regions make cloud-native architecture the default enterprise deployment target.',
      },
      {
        skill: 'Applied LLM & RAG Architecture',
        direction: 'Specialized Premium',
        rationale: 'Enterprises need engineers who can ship evaluated, grounded AI workflows safely.',
      },
      {
        skill: 'MLOps & Containerized Deployment',
        direction: 'Rising Core',
        rationale: 'Moving beyond prototype notebooks requires CI/CD, observability, and cost control.',
      },
    ],
  },
  {
    slug: 'scenario-augmented-analytics-bar-shift',
    title: 'AI Copilots Compress Routine Reporting & Raise the Analytical Bar for Junior Roles',
    epistemicCategory: 'Hypothetical Future Scenario',
    horizon: 'Near-Term (1–2 Years)',
    confidenceLevel: 'High',
    uncertaintyNote:
      'Speed of adoption varies sharply between tech-native firms and traditional SMEs; legacy ERP/spreadsheet environments may adopt copilots more gradually.',
    summary:
      'AI-assisted SQL generation, automated dashboard drafting, and spreadsheet copilots reduce time spent on repetitive ad-hoc queries—shifting entry-level expectations toward metric governance, business problem framing, data quality auditing, and executive storytelling.',
    supportingEvidence: [
      {
        statement: 'ILO research concludes generative AI predominantly augments analytical tasks rather than eliminating technical roles outright.',
        sourceCode: 'SRC-ILO-GENAI',
        publisher: 'International Labour Organization (ILO)',
        url: 'https://www.ilo.org',
      },
      {
        statement: 'TalentCorp’s workforce impact study highlights ongoing task redesign across Malaysian analytical occupations.',
        sourceCode: 'SRC-TC-AI',
        publisher: 'TalentCorp Malaysia / MyMahir',
        url: 'https://www.talentcorp.com.my',
      },
    ],
    relevantTrends: [
      'AI-Assisted Analytics & Shift Toward Semantic Governance',
      'Rise of the AI Engineer Alongside Classical Data Science',
    ],
    possibleIndustryChanges: [
      'Fewer entry-level roles focused exclusively on manual Excel copy-pasting or static monthly slide compilation.',
      'Convergence of Data Analyst and Analytics Engineer workflows around dbt, semantic layers, and automated testing.',
      'Higher emphasis on verifying AI-generated queries against real business definitions.',
    ],
    occupationalEffects: [
      {
        roleSlug: 'data-analyst',
        roleTitle: 'Data Analyst',
        effect: 'Less time on boilerplate query writing; more emphasis on causal reasoning, experiment design, and stakeholder advisory.',
        isHypothesis: true,
      },
      {
        roleSlug: 'bi-analyst',
        roleTitle: 'Business Intelligence Analyst',
        effect: 'Greater ownership of governed semantic layers (Power BI/Looker/dbt) so AI copilots query accurate KPIs.',
        isHypothesis: true,
      },
      {
        roleSlug: 'data-scientist',
        roleTitle: 'Data Scientist',
        effect: 'Routine EDA accelerates; value concentrates on experimental design, domain modeling, and measurable business ROI.',
        isHypothesis: true,
      },
    ],
    skillImplications: [
      {
        skill: 'Code & Query Verification',
        direction: 'Evolving Workflow',
        rationale: 'Analysts must catch subtle join fan-outs, leakage, and logic flaws produced by AI assistants.',
      },
      {
        skill: 'BI Semantic Modeling',
        direction: 'Rising Core',
        rationale: 'Self-serve and AI-assisted BI only work when underlying metric definitions are rigorously governed.',
      },
      {
        skill: 'Analytical Problem Framing',
        direction: 'Rising Core',
        rationale: 'Translating ambiguous Malaysian business questions into testable metrics remains deeply human.',
      },
    ],
  },
  {
    slug: 'scenario-regulated-trustworthy-ai-compliance',
    title: 'Strict Data Privacy & Sectoral AI Governance Make Compliance a Core Technical Discipline',
    epistemicCategory: 'Hypothetical Future Scenario',
    horizon: 'Near-Term (1–2 Years)',
    confidenceLevel: 'High',
    uncertaintyNote:
      'Exact enforcement pace and whether Malaysia introduces binding AI legislation beyond NAIO guidelines remain subject to parliamentary and regulatory decisions.',
    summary:
      'Following PDPA (Amendment) Act 2024 implementation and NAIO sectoral standards, Malaysian banks, healthcare providers, telcos, and GLCs embed privacy engineering, audit trails, and model evaluation gates directly into data and AI delivery lifecycles.',
    supportingEvidence: [
      {
        statement: 'PDPA (Amendment) Act 2024 mandates Data Protection Officers, breach reporting, and direct processor compliance.',
        sourceCode: 'SRC-PDPA-2024',
        publisher: 'Department of Personal Data Protection (JPDP Malaysia)',
        url: 'https://www.pdp.gov.my',
      },
      {
        statement: 'NAIO was launched under the Ministry of Digital to oversee national AI standards and ethical governance.',
        sourceCode: 'SRC-NAIO-MY',
        publisher: 'Ministry of Digital Malaysia / NAIO',
        url: 'https://www.digital.gov.my',
      },
    ],
    relevantTrends: [
      'Privacy-First & PDPA-Auditable Data Engineering',
      'In-Country Cloud Modernization & Sovereign Data Stacks',
    ],
    possibleIndustryChanges: [
      'Mandatory privacy reviews and red-teaming prior to releasing customer-facing AI assistants.',
      'Higher adoption of data catalogs, lineage tools, and role-based access controls across analytical warehouses.',
      'Preference for architectures keeping sensitive Malaysian PII inside local cloud regions.',
    ],
    occupationalEffects: [
      {
        roleSlug: 'data-engineer',
        roleTitle: 'Data Engineer',
        effect: 'Privacy-by-design, automated PII masking, and data lineage become baseline production requirements.',
        isHypothesis: true,
      },
      {
        roleSlug: 'ai-engineer',
        roleTitle: 'AI Engineer',
        effect: 'Guardrail engineering, citation grounding, and systematic evaluation suites become core deliverables.',
        isHypothesis: true,
      },
      {
        roleSlug: 'bi-analyst',
        roleTitle: 'Business Intelligence Analyst',
        effect: 'Strict row-level security and governed datasets replace ad-hoc raw CSV sharing.',
        isHypothesis: true,
      },
    ],
    skillImplications: [
      {
        skill: 'Data Governance & PDPA Compliance',
        direction: 'Rising Core',
        rationale: 'Engineers and analysts who understand statutory privacy rules reduce organizational risk.',
      },
      {
        skill: 'AI Evaluation & Guardrails',
        direction: 'Specialized Premium',
        rationale: 'Regulated enterprises cannot ship unverified LLM outputs without measurable accuracy and safety checks.',
      },
    ],
  },
  {
    slug: 'scenario-sme-pragmatic-analytics-wave',
    title: 'Cost-Effective Cloud & SaaS Tools Unlock Pragmatic Analytics Across Malaysian SMEs',
    epistemicCategory: 'Hypothetical Future Scenario',
    horizon: 'Long-Term (5+ Years)',
    confidenceLevel: 'Exploratory',
    uncertaintyNote:
      'High uncertainty: SME digitization depends on financing incentives, leadership digital literacy, and whether turnkey SaaS analytics reduces the need for full-time in-house data specialists.',
    summary:
      'Lower-cost cloud BI, automated connectors, and national digital adoption grants could expand analytics hiring beyond Klang Valley banks and MNCs into mid-sized Malaysian retail, logistics, agritech, and manufacturing firms.',
    supportingEvidence: [
      {
        statement: 'World Bank Malaysia research emphasizes firm-level digital adoption among SMEs as essential for national productivity.',
        sourceCode: 'SRC-WB-MY',
        publisher: 'World Bank',
        url: 'https://www.worldbank.org/en/country/malaysia',
      },
      {
        statement: 'MDEC’s Malaysia Digital initiatives target broader enterprise digital transformation across states.',
        sourceCode: 'SRC-MDEC-MD',
        publisher: 'Malaysia Digital Economy Corporation (MDEC)',
        url: 'https://mdec.my',
      },
    ],
    relevantTrends: [
      'AI-Assisted Analytics & Shift Toward Semantic Governance',
      'In-Country Cloud Modernization & Sovereign Data Stacks',
    ],
    possibleIndustryChanges: [
      'Emergence of generalist "Full-Stack Analyst / Analytics Engineer" roles inside mid-market firms.',
      'Growth in boutique Malaysian data consultancies serving SMEs in Penang, Johor, and Sarawak.',
    ],
    occupationalEffects: [
      {
        roleSlug: 'bi-analyst',
        roleTitle: 'Business Intelligence Analyst',
        effect: 'Potential demand growth in mid-market operations, inventory, and finance reporting outside KL.',
        isHypothesis: true,
      },
      {
        roleSlug: 'data-analyst',
        roleTitle: 'Data Analyst',
        effect: 'Versatile generalists who can clean messy ERP data and present commercial insights gain opportunities.',
        isHypothesis: true,
      },
    ],
    skillImplications: [
      {
        skill: 'End-to-End Lightweight Data Stacks',
        direction: 'Evolving Workflow',
        rationale: 'Mid-sized businesses favor pragmatic SQL + BI + lightweight automation over heavy custom infrastructure.',
      },
      {
        skill: 'Domain Business Acumen',
        direction: 'Rising Core',
        rationale: 'SME leaders prioritize immediate revenue, margin, and operational clarity over experimental modeling.',
      },
    ],
  },
];

export const FUTURE_RISKS_OPPORTUNITIES = {
  risks: [
    {
      title: 'Over-Indexing on Hype Without Engineering Fundamentals',
      epistemicLabel: 'Evidence-Based Analysis',
      description:
        'Graduates who focus solely on surface-level prompt demos without SQL, Python software engineering, statistics, or data modeling face steep interview rejection rates.',
    },
    {
      title: 'Regional Talent Drain & Senior Bottlenecks',
      epistemicLabel: 'Job-Market Observation',
      description:
        'Cross-border salary differentials in Singapore and remote global markets can tighten senior mentorship availability inside Malaysian teams, making structured self-directed growth critical.',
    },
    {
      title: 'Unverified AI Deployments & Governance Reversals',
      epistemicLabel: 'Analytical Hypothesis',
      description:
        'High-profile data privacy breaches or hallucinated enterprise AI outputs could trigger temporary project freezes if governance and evaluation discipline lag behind deployment.',
    },
  ],
  opportunities: [
    {
      title: 'High-Leverage Career Entry via Analytics Engineering & Cloud Data',
      epistemicLabel: 'Evidence-Based Analysis',
      description:
        'Because clean, governed data is a prerequisite for every AI initiative, strong SQL, data modeling, and cloud pipeline skills remain resilient entry pathways across Malaysia.',
    },
    {
      title: 'Localized Bahasa Melayu & ASEAN Domain AI Applications',
      epistemicLabel: 'Analytical Hypothesis',
      description:
        'Malaysian talent holds a natural advantage in building, evaluating, and governing multilingual (Bahasa Melayu, English, Mandarin, Tamil) and local-regulation-aware AI systems.',
    },
    {
      title: 'Industry-Aligned Certifications & Open-Source Portfolios',
      epistemicLabel: 'Evidence-Based Analysis',
      description:
        'Publicly demonstrable projects using Malaysian open datasets (e.g., DOSM OpenDOSM portal) signal practical competence far more credibly than passive course certificates.',
    },
  ],
};

export const OCCUPATIONS_SEED: Omit<OccupationItem, 'id'>[] = [
  {
    slug: 'data-analyst',
    title: 'Data Analyst',
    shortTitle: 'Data Analyst',
    category: 'Analytics & Insights',
    overview:
      'Transforms raw operational, customer, and financial data into structured analyses, clear KPIs, and actionable recommendations that support business decisions.',
    responsibilities: [
      'Translate ambiguous stakeholder business questions into measurable analytical hypotheses and metrics.',
      'Extract, clean, join, and validate datasets across relational databases, cloud warehouses, and spreadsheets.',
      'Identify trends, root causes, funnel drop-offs, and operational anomalies using exploratory and statistical analysis.',
      'Present concise findings, trade-offs, and recommended actions to non-technical product, finance, or operations teams.',
    ],
    dailyTasks: [
      'Write and review SQL queries to investigate KPI shifts or customer cohort behavior.',
      'Clean and reconcile inconsistent operational records and validate metric definitions.',
      'Build or update interactive dashboards and executive weekly reviews.',
      'Collaborate with product managers, marketers, or finance leads to scope ad-hoc investigations.',
    ],
    technicalSkills: [
      { name: 'SQL & Relational Querying', priority: 'Core', context: 'Window functions, CTEs, joins, query validation across PostgreSQL/BigQuery/Snowflake.' },
      { name: 'Spreadsheets & Financial/Business Modeling', priority: 'Core', context: 'Advanced Excel / Google Sheets for rapid reconciliation and stakeholder handoffs.' },
      { name: 'Data Visualization (Power BI / Tableau / Looker)', priority: 'Core', context: 'Clear executive storytelling and self-serve reporting.' },
      { name: 'Python (pandas, NumPy) for Analysis', priority: 'Growing', context: 'Automated data cleaning, statistical checks, and repeatable analysis notebooks.' },
      { name: 'Statistics & A/B Experiment Interpretation', priority: 'Foundational', context: 'Sampling bias, distributions, hypothesis testing, and correlation vs. causation.' },
      { name: 'Code & Query Verification', priority: 'Growing', context: 'Auditing AI-assisted queries and validating business edge cases.' },
    ],
    softSkills: [
      'Analytical problem framing',
      'Clear written and verbal storytelling',
      'Stakeholder requirement discovery',
      'Commercial curiosity & skepticism toward messy data',
    ],
    tools: ['SQL (PostgreSQL / BigQuery)', 'Microsoft Excel', 'Power BI', 'Tableau', 'Python (pandas)', 'Git / GitHub', 'dbt (introductory)'],
    educationRequirements:
      'Typically a bachelor’s degree in Data Science, Computer Science, Statistics, Economics, Finance, Engineering, or Business Analytics. Strong portfolio evidence can offset non-CS degrees.',
    entryLevelRequirements: [
      'Confident intermediate SQL (CTEs, aggregations, window functions, avoiding join fan-out).',
      'At least 2–3 end-to-end portfolio projects solving concrete business questions (e.g., using OpenDOSM or e-commerce datasets).',
      'Ability to explain a metric drop clearly to a non-technical interviewer.',
    ],
    salaryInfo: {
      available: false,
      summary:
        'Standardized official entry-to-senior salary figures vary significantly across Malaysian MNCs, banks, GLCs, and SMEs. Rather than citing unverified averages, consult current publisher benchmarks.',
      sourceNote:
        'Verified live salary tables are proprietary or dynamic; refer to PIKOM Digital Job Market Outlook and MYFutureJobs Malaysia for current employer salary bands.',
      sourceUrl: 'https://www.pikom.org.my',
      publisher: 'PIKOM & MYFutureJobs',
    },
    malaysiaMarketInfo: {
      demandContext:
        'One of the broadest entry points into Malaysia’s data ecosystem across banking, e-commerce, telecommunications, shared-services MNCs, and retail. High applicant volume at junior levels makes strong SQL and business storytelling critical differentiators.',
      primaryHubs: ['Kuala Lumpur', 'Petaling Jaya', 'Cyberjaya', 'Penang', 'Johor Bahru'],
      keySectors: ['Financial Services & Banking', 'E-Commerce & Retail', 'Telecommunications', 'Shared Services / GBS'],
      sourceCode: 'SRC-MYFJ',
    },
    careerProgression: [
      { stage: '0–2 Years', titles: ['Junior Data Analyst', 'Analytics Associate'], focus: 'SQL accuracy, reliable reporting, structured ad-hoc analysis.' },
      { stage: '2–5 Years', titles: ['Senior Data Analyst', 'Product Analyst', 'Analytics Engineer'], focus: 'Ownership of domain KPIs, experimentation, dbt modeling, mentoring juniors.' },
      { stage: '5–8 Years', titles: ['Lead Data Analyst', 'Analytics Manager'], focus: 'Cross-functional strategy, analytics roadmap, team standards.' },
      { stage: '8+ Years', titles: ['Head of Analytics', 'Director of Data & Insights'], focus: 'Enterprise decision culture, data investment ROI, executive partnership.' },
    ],
    relatedRoleSlugs: ['bi-analyst', 'data-scientist', 'data-engineer'],
    aiEvolution: {
      summary:
        'AI copilots increasingly draft routine SQL and chart templates, compressing purely mechanical reporting while elevating expectations for problem framing, metric verification, and strategic advisory.',
      automatingTasks: ['Boilerplate SQL syntax generation', 'Routine weekly chart formatting', 'Basic descriptive text summaries'],
      expandingTasks: ['Metric governance & semantic validation', 'Causal root-cause investigation', 'Auditing AI-generated outputs for business accuracy'],
      epistemicLabel: 'Evidence-Based Analysis',
    },
  },
  {
    slug: 'bi-analyst',
    title: 'Business Intelligence Analyst',
    shortTitle: 'BI Analyst',
    category: 'Analytics & Insights',
    overview:
      'Designs, governs, and maintains enterprise reporting systems, semantic data models, and executive dashboards so organizations share a single trusted source of operational truth.',
    responsibilities: [
      'Architect star-schema data models and reusable semantic layers (Power BI DAX, Looker LookML, or Tableau data sources).',
      'Partner with finance, operations, and executive leaders to standardize KPI definitions across departments.',
      'Ensure scheduled report refreshes, data accuracy checks, and row-level security permissions comply with internal and PDPA governance.',
      'Train business users to explore governed self-service dashboards confidently.',
    ],
    dailyTasks: [
      'Maintain Power BI / Tableau semantic models and optimize slow DAX or SQL queries.',
      'Reconcile dashboard revenue or operations figures against ERP and finance ledgers.',
      'Implement row-level security (RLS) and monitor automated refresh pipelines.',
      'Gather reporting specifications from business stakeholders and retire redundant spreadsheets.',
    ],
    technicalSkills: [
      { name: 'BI Semantic Modeling (Power BI / DAX / Tableau)', priority: 'Core', context: 'Star schemas, calculated measures, performance tuning, and governed datasets.' },
      { name: 'SQL & Dimensional Data Modeling', priority: 'Core', context: 'Fact/dimension tables, Slowly Changing Dimensions, warehouse views.' },
      { name: 'Data Governance & PDPA Compliance', priority: 'Growing', context: 'Row-level security, PII exclusion, and access auditing.' },
      { name: 'Analytics Engineering (dbt / Power Query)', priority: 'Growing', context: 'Version-controlled transformations upstream of BI tools.' },
      { name: 'Executive Dashboard UX & Storytelling', priority: 'Core', context: 'Scannable KPI hierarchy, variance tracking, and action-oriented layouts.' },
    ],
    softSkills: [
      'Cross-department alignment on KPI definitions',
      'Attention to financial and operational accuracy',
      'Requirements gathering & stakeholder training',
      'Structured documentation habits',
    ],
    tools: ['Microsoft Power BI (DAX / Power Query)', 'Tableau', 'Looker Studio / Looker', 'SQL Server / BigQuery', 'Microsoft Fabric', 'dbt', 'Excel'],
    educationRequirements:
      'Bachelor’s degree in Business Analytics, Information Systems, Finance, Accounting, Computer Science, or Industrial Engineering. Strong domain knowledge (finance/supply chain) is highly valued in Malaysia.',
    entryLevelRequirements: [
      'Solid grasp of star-schema data modeling (not just flat-file charts).',
      'Demonstrated Power BI or Tableau portfolio with clean KPI design and DAX/SQL transformations.',
      'Comfort reconciling numbers with business definitions (e.g., gross vs. net revenue, churn definitions).',
    ],
    salaryInfo: {
      available: false,
      summary:
        'Compensation varies substantially between Malaysian GLCs, regional banks, MNC shared services, and mid-market enterprises. Verified granular public salary bands are not republished here.',
      sourceNote:
        'Consult PIKOM Digital Job Market Outlook, TalentCorp MyCOL, and MYFutureJobs for current verified Malaysian employer ranges.',
      sourceUrl: 'https://www.talentcorp.com.my',
      publisher: 'TalentCorp & PIKOM',
    },
    malaysiaMarketInfo: {
      demandContext:
        'Steady demand across Malaysian banks, GLCs, insurance, retail chains, and Penang/Klang Valley multinational shared-services centers—especially on the Microsoft Power BI / Fabric enterprise ecosystem.',
      primaryHubs: ['Kuala Lumpur', 'Petaling Jaya', 'Penang', 'Cyberjaya', 'Johor Bahru'],
      keySectors: ['Banking & Insurance', 'GLCs & Energy', 'Manufacturing & Supply Chain', 'Retail & FMCG'],
      sourceCode: 'SRC-TC-AI',
    },
    careerProgression: [
      { stage: '0–2 Years', titles: ['Junior BI Analyst', 'Reporting Analyst'], focus: 'Dashboard maintenance, SQL extracts, KPI reconciliation.' },
      { stage: '2–5 Years', titles: ['Senior BI Developer', 'Analytics Engineer'], focus: 'Enterprise semantic models, dbt pipelines, governance & performance tuning.' },
      { stage: '5–8 Years', titles: ['BI Lead', 'BI & Analytics Manager'], focus: 'Enterprise BI architecture, self-service enablement, platform standards.' },
      { stage: '8+ Years', titles: ['Head of Business Intelligence', 'Enterprise Data Governance Lead'], focus: 'Organization-wide reporting strategy and data literacy.' },
    ],
    relatedRoleSlugs: ['data-analyst', 'data-engineer'],
    aiEvolution: {
      summary:
        'As conversational BI copilots emerge inside tools like Power BI and Looker, BI Analysts are shifting from building static one-off charts to governing clean semantic models that prevent AI assistants from hallucinating inconsistent KPIs.',
      automatingTasks: ['Basic chart generation from clean tables', 'Routine narrative executive summaries', 'Repetitive DAX boilerplate'],
      expandingTasks: ['Enterprise semantic layer architecture', 'Row-level security & PDPA governance', 'Cross-functional KPI standardization'],
      epistemicLabel: 'Evidence-Based Analysis',
    },
  },
  {
    slug: 'data-scientist',
    title: 'Data Scientist',
    shortTitle: 'Data Scientist',
    category: 'Modeling & AI Systems',
    overview:
      'Applies statistical inference, machine learning, and experimental design to solve high-value predictive, optimization, and decision-science problems.',
    responsibilities: [
      'Formulate complex business problems (credit risk, demand forecasting, churn, pricing, fraud) as testable statistical or ML problems.',
      'Engineer predictive features, train and validate models rigorously, and prevent data leakage or silent bias.',
      'Design and analyze controlled experiments (A/B tests, uplift modeling, causal inference) to verify real-world business impact.',
      'Collaborate with Data Engineers and ML Engineers to hand off or deploy models into production with monitoring metrics.',
    ],
    dailyTasks: [
      'Explore messy real-world datasets in Python and SQL to test feature hypotheses.',
      'Evaluate model performance against business baselines (precision/recall, calibration, financial lift).',
      'Review experiment results and communicate model uncertainty and limitations to business leads.',
      'Document model assumptions, validation splits, and drift thresholds for risk/governance review.',
    ],
    technicalSkills: [
      { name: 'Python & ML Libraries (scikit-learn, XGBoost, PyTorch)', priority: 'Core', context: 'End-to-end tabular modeling, forecasting, and applied deep learning.' },
      { name: 'Statistics, Probability & Experimentation', priority: 'Core', context: 'Hypothesis testing, causal inference, confidence intervals, evaluation metrics.' },
      { name: 'SQL & Cloud Data Extraction', priority: 'Core', context: 'Building leak-free training datasets directly from enterprise warehouses.' },
      { name: 'Software Engineering Hygiene (Git, Testing, Packaging)', priority: 'Growing', context: 'Writing clean, modular Python beyond exploratory notebooks.' },
      { name: 'Applied LLM Evaluation & NLP', priority: 'Growing', context: 'Evaluating text classification, embeddings, and domain-specific NLP workflows.' },
    ],
    softSkills: [
      'Translating model accuracy into business ROI',
      'Scientific rigor & intellectual honesty about uncertainty',
      'Cross-functional collaboration with engineers and domain experts',
      'Explaining model risk to non-technical governance committees',
    ],
    tools: ['Python', 'SQL', 'scikit-learn', 'XGBoost / LightGBM', 'PyTorch', 'MLflow', 'Jupyter / VS Code', 'Git', 'Cloud ML Platforms (Vertex AI / SageMaker)'],
    educationRequirements:
      'Bachelor’s or Master’s degree in Data Science, Statistics, Mathematics, Computer Science, Econometrics, or Quantitative Engineering. Fresh graduate seats are selective; internships and strong applied projects carry heavy weight.',
    entryLevelRequirements: [
      'Strong Python, SQL, and statistical foundations (able to explain bias-variance, leakage, and metric trade-offs clearly).',
      'Portfolio demonstrating problem framing, baseline comparisons, and error analysis—not just high Kaggle leaderboard accuracy.',
      'Understanding of how a trained model actually gets evaluated and maintained in production.',
    ],
    salaryInfo: {
      available: false,
      summary:
        'Malaysian Data Scientist compensation depends heavily on domain specialization (credit risk, super-app experimentation, industrial ML) and seniority. Verified live figures are not fabricated here.',
      sourceNote:
        'Check PIKOM Digital Job Market Outlook and TalentCorp Critical Occupations List (MyCOL) for published market context.',
      sourceUrl: 'https://www.pikom.org.my',
      publisher: 'PIKOM & TalentCorp',
    },
    malaysiaMarketInfo: {
      demandContext:
        'Concentrated primarily in Malaysian banking/fintech (credit scoring, fraud), telcos, e-commerce/super-apps, energy GLCs, and Penang semiconductor analytics. Employers increasingly expect production-minded Data Scientists rather than pure research profiles.',
      primaryHubs: ['Kuala Lumpur', 'Petaling Jaya', 'Penang', 'Cyberjaya'],
      keySectors: ['Banking & FinTech', 'E-Commerce & Super-Apps', 'Telecommunications', 'Energy & Semiconductor Manufacturing'],
      sourceCode: 'SRC-TC-AI',
    },
    careerProgression: [
      { stage: '0–2 Years', titles: ['Junior Data Scientist', 'Decision Scientist'], focus: 'Feature engineering, supervised modeling, experiment analysis under mentorship.' },
      { stage: '2–5 Years', titles: ['Data Scientist', 'Senior Data Scientist'], focus: 'Owning end-to-end modeling problems, causal evaluation, stakeholder alignment.' },
      { stage: '5–8 Years', titles: ['Staff Data Scientist', 'Lead Data Scientist'], focus: 'High-impact modeling architecture, cross-team standards, risk governance.' },
      { stage: '8+ Years', titles: ['Principal Data Scientist', 'VP / Head of Data Science'], focus: 'Enterprise AI/ML strategy, portfolio prioritization, research-to-value leadership.' },
    ],
    relatedRoleSlugs: ['ml-engineer', 'ai-engineer', 'data-analyst'],
    aiEvolution: {
      summary:
        'AutoML and coding assistants accelerate routine feature prep and baseline training, shifting Data Scientists toward rigorous problem scoping, causal measurement, LLM/model evaluation, and domain-critical decision systems.',
      automatingTasks: ['Boilerplate EDA scripts', 'Standard hyperparameter grid sweeps', 'Initial prototype notebook coding'],
      expandingTasks: ['Causal inference & real-world ROI measurement', 'Model bias, fairness & NAIO/BNM risk documentation', 'Evaluation frameworks for generative and hybrid ML systems'],
      epistemicLabel: 'Evidence-Based Analysis',
    },
  },
  {
    slug: 'data-engineer',
    title: 'Data Engineer',
    shortTitle: 'Data Engineer',
    category: 'Engineering & Infrastructure',
    overview:
      'Builds, operates, and secures the scalable pipelines, lakehouses, and data platforms that make reliable, compliant data available to analysts, scientists, and AI applications.',
    responsibilities: [
      'Design and maintain batch and streaming ingestion pipelines (ETL/ELT) from operational databases, APIs, and event streams.',
      'Model cloud data warehouses and lakehouses for reliability, query performance, and cost efficiency.',
      'Enforce data quality tests, lineage tracking, automated alerting, and PDPA-compliant PII masking and access controls.',
      'Manage infrastructure-as-code, CI/CD workflows, and orchestration schedules for mission-critical data jobs.',
    ],
    dailyTasks: [
      'Debug failed nightly ingestion or dbt transformation jobs and fix schema drift issues.',
      'Optimize cloud warehouse partitioning, clustering, and compute spend.',
      'Implement automated data quality checks (freshness, null checks, referential integrity).',
      'Collaborate with software engineers on upstream event schemas and with analysts on downstream marts.',
    ],
    technicalSkills: [
      { name: 'Advanced SQL & Data Warehouse Modeling', priority: 'Core', context: 'Partitioning, dimensional/lakehouse design, query plan optimization.' },
      { name: 'Python & Software Engineering Fundamentals', priority: 'Core', context: 'Clean ETL scripts, APIs, unit testing, Git CI/CD, Linux/shell basics.' },
      { name: 'Cloud Data Platforms (AWS/GCP/Azure)', priority: 'Core', context: 'BigQuery, Redshift, Glue, Databricks, Snowflake, Cloud Storage, IAM.' },
      { name: 'Workflow Orchestration & Transformation', priority: 'Core', context: 'dbt, Apache Airflow, Dagster, or managed cloud orchestrators.' },
      { name: 'Distributed Processing & Streaming', priority: 'Growing', context: 'Apache Spark, Kafka/PubSub for high-volume enterprise pipelines.' },
      { name: 'Data Governance & PDPA Compliance', priority: 'Growing', context: 'PII masking, encryption, access policies, retention schedules.' },
    ],
    softSkills: [
      'Systems reliability mindset & root-cause debugging',
      'Clear collaboration with backend engineers and analysts',
      'Cost-awareness in cloud architecture',
      'Disciplined documentation of schemas and SLAs',
    ],
    tools: ['SQL', 'Python', 'dbt', 'Apache Airflow', 'Apache Spark', 'Docker', 'Terraform', 'AWS / GCP / Azure Data Services', 'GitHub Actions'],
    educationRequirements:
      'Bachelor’s degree in Computer Science, Software Engineering, Data Engineering, or Information Systems. Strong software engineering fundamentals are often preferred over purely theoretical ML coursework.',
    entryLevelRequirements: [
      'Strong SQL and clean Python (beyond notebooks: modules, error handling, tests, Git).',
      'Hands-on project demonstrating an automated end-to-end pipeline (ingest → transform with dbt/SQL → quality tests → cloud warehouse).',
      'Foundational understanding of cloud storage, IAM permissions, and relational vs. analytical databases.',
    ],
    salaryInfo: {
      available: false,
      summary:
        'Data Engineering sits among the highest-demand technical roles in Malaysia’s cloud modernization wave, with wide variation by cloud depth and enterprise scale. Live salary ranges are not fabricated.',
      sourceNote:
        'Refer to PIKOM Digital Job Market Outlook, TalentCorp MyCOL, and MYFutureJobs for current Malaysian compensation guidance.',
      sourceUrl: 'https://www.pikom.org.my',
      publisher: 'PIKOM & TalentCorp',
    },
    malaysiaMarketInfo: {
      demandContext:
        'Structurally strong demand across Malaysia as local AWS, Google, and Microsoft cloud investments accelerate enterprise warehouse migrations and PDPA-compliant platform modernization.',
      primaryHubs: ['Kuala Lumpur', 'Cyberjaya', 'Petaling Jaya', 'Penang', 'Johor Bahru'],
      keySectors: ['Cloud & Digital Consultancies', 'Banking & FinTech', 'Telecommunications', 'E-Commerce & GLCs'],
      sourceCode: 'SRC-AWS-MY',
    },
    careerProgression: [
      { stage: '0–2 Years', titles: ['Junior Data Engineer', 'Analytics Engineer'], focus: 'Reliable ETL/dbt pipelines, SQL optimization, data quality testing.' },
      { stage: '2–5 Years', titles: ['Data Engineer', 'Senior Data Engineer'], focus: 'Cloud lakehouse architecture, streaming pipelines, FinOps, security/PDPA.' },
      { stage: '5–8 Years', titles: ['Staff Data Engineer', 'Lead Data Architect'], focus: 'Multi-domain platform design, governance standards, high-scale reliability.' },
      { stage: '8+ Years', titles: ['Principal Data Architect', 'Head of Data Platform'], focus: 'Enterprise data strategy, cloud economics, platform organization leadership.' },
    ],
    relatedRoleSlugs: ['ml-engineer', 'bi-analyst', 'ai-engineer'],
    aiEvolution: {
      summary:
        'Enterprise AI depends entirely on clean, fresh, governed data—strengthening demand for Data Engineers to build unstructured document pipelines, vector indexing workflows, and PDPA-safe retrieval layers alongside classic analytical warehouses.',
      automatingTasks: ['Standard connector boilerplate', 'Basic SQL schema migration scripts', 'Initial unit test scaffolding'],
      expandingTasks: ['Unstructured data & RAG ingestion pipelines', 'PDPA privacy engineering, lineage & access auditing', 'Real-time feature stores and cloud cost optimization'],
      epistemicLabel: 'Evidence-Based Analysis',
    },
  },
  {
    slug: 'ml-engineer',
    title: 'Machine Learning Engineer',
    shortTitle: 'ML Engineer',
    category: 'Modeling & AI Systems',
    overview:
      'Bridges machine learning research and production software engineering by building reliable training pipelines, low-latency model serving APIs, and automated MLOps monitoring systems.',
    responsibilities: [
      'Productionize predictive, vision, ranking, or NLP models into scalable, low-latency APIs or batch inference services.',
      'Build automated model training, evaluation, versioning, and deployment (CI/CD/CT) pipelines.',
      'Monitor data drift, prediction latency, model degradation, and GPU/compute utilization in production.',
      'Optimize inference efficiency (quantization, batching, caching) to meet strict SLA and cloud cost targets.',
    ],
    dailyTasks: [
      'Containerize model inference services and write integration and load tests.',
      'Maintain automated retraining pipelines and experiment registries (MLflow / Vertex AI / SageMaker).',
      'Investigate latency spikes, feature mismatch bugs, or prediction drift alerts.',
      'Pair with Data Scientists to refactor research prototypes into maintainable production code.',
    ],
    technicalSkills: [
      { name: 'Production Python & Backend APIs', priority: 'Core', context: 'FastAPI, async services, typing, testing, profiling, and clean architecture.' },
      { name: 'MLOps & Model Serving Infrastructure', priority: 'Core', context: 'Docker, Kubernetes, CI/CD, model registries, shadow deployments, drift monitoring.' },
      { name: 'ML Frameworks & Optimization', priority: 'Core', context: 'PyTorch, scikit-learn, ONNX, inference batching, GPU resource efficiency.' },
      { name: 'Cloud ML Platforms & Feature Stores', priority: 'Core', context: 'AWS SageMaker, Google Vertex AI, Azure ML, cloud networking & IAM.' },
      { name: 'Data Pipeline & SQL Proficiency', priority: 'Foundational', context: 'Ensuring training-serving feature parity without leakage.' },
    ],
    softSkills: [
      'Production engineering rigor & on-call reliability mindset',
      'Bridging communication between researchers and backend teams',
      'Trade-off analysis across accuracy, latency, and infrastructure cost',
      'Clear incident post-mortems and system documentation',
    ],
    tools: ['Python', 'PyTorch', 'FastAPI', 'Docker', 'Kubernetes', 'MLflow', 'GitHub Actions', 'AWS SageMaker / GCP Vertex AI', 'Prometheus / Grafana'],
    educationRequirements:
      'Bachelor’s or Master’s degree in Computer Science, Software Engineering, AI, or Electrical/Computer Engineering. Many Malaysian ML Engineers transition after 1–2 years in backend software engineering or data engineering.',
    entryLevelRequirements: [
      'Strong software engineering foundations (Git, Docker, REST APIs, automated tests, Linux).',
      'End-to-end deployed ML system in portfolio showing serving API, containerization, evaluation metrics, and basic monitoring—not just a notebook.',
      'Understanding of training-serving skew and model versioning.',
    ],
    salaryInfo: {
      available: false,
      summary:
        'Verified standardized Malaysia-specific entry-level ML Engineer salary benchmarks are limited because many employers hire into broader Software/ML tracks. No figures are fabricated.',
      sourceNote:
        'Consult PIKOM Digital Job Market Outlook and MYFutureJobs for current Malaysian technology compensation benchmarks.',
      sourceUrl: 'https://www.pikom.org.my',
      publisher: 'PIKOM & MYFutureJobs',
    },
    malaysiaMarketInfo: {
      demandContext:
        'Smaller total seat count than Data Analyst or Data Engineer, concentrated in tech platforms, banks, regional R&D hubs, and Penang’s semiconductor/vision-inspection ecosystem. High technical bar with strong career leverage.',
      primaryHubs: ['Kuala Lumpur', 'Petaling Jaya', 'Penang', 'Cyberjaya'],
      keySectors: ['Tech Platforms & Super-Apps', 'Semiconductor & Vision AI (Penang)', 'Banking & Fraud Systems', 'Regional Cloud & AI R&D Centers'],
      sourceCode: 'SRC-WEF-2025',
    },
    careerProgression: [
      { stage: '0–2 Years', titles: ['Junior ML Engineer', 'Software Engineer (ML Platform)'], focus: 'Model packaging, serving APIs, testing, pipeline maintenance.' },
      { stage: '2–5 Years', titles: ['Machine Learning Engineer', 'Senior ML Engineer'], focus: 'End-to-end MLOps, low-latency serving, automated retraining, drift monitoring.' },
      { stage: '5–8 Years', titles: ['Staff ML Engineer', 'ML Platform Lead'], focus: 'Multi-model platform architecture, inference cost optimization, technical governance.' },
      { stage: '8+ Years', titles: ['Principal ML Engineer', 'Head of ML Engineering'], focus: 'Organization-wide ML infrastructure strategy and engineering excellence.' },
    ],
    relatedRoleSlugs: ['ai-engineer', 'data-engineer', 'data-scientist'],
    aiEvolution: {
      summary:
        'ML Engineers increasingly manage both classical predictive models and foundation-model serving stacks (fine-tuning, quantization, latency budgets, and automated evaluation harnesses).',
      automatingTasks: ['Routine Dockerfile and CI YAML drafting', 'Standard API scaffolding', 'Basic test case generation'],
      expandingTasks: ['LLM & multimodal serving optimization', 'Automated model evaluation and regression suites', 'GPU/cloud inference FinOps and reliability engineering'],
      epistemicLabel: 'Evidence-Based Analysis',
    },
  },
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    shortTitle: 'AI Engineer',
    category: 'Modeling & AI Systems',
    overview:
      'Designs and ships production software applications powered by foundation models, retrieval-augmented generation (RAG), structured tool use, and rigorous evaluation and safety guardrails.',
    responsibilities: [
      'Architect end-to-end applied AI systems combining LLMs, enterprise retrieval (SQL/vector/hybrid search), and structured API tool calling.',
      'Build quantitative evaluation benchmarks (accuracy, groundedness, citation faithfulness, latency, cost per query) before shipping changes.',
      'Implement security and privacy guardrails (PII redaction, prompt-injection mitigation, access-controlled retrieval) aligned with Malaysia’s PDPA.',
      'Integrate AI capabilities smoothly into web/backend products with clear fallbacks, streaming UX, and human-in-the-loop review.',
    ],
    dailyTasks: [
      'Iterate on retrieval chunking, hybrid ranking, system instructions, and structured JSON schemas based on eval failures.',
      'Analyze production failure logs (hallucinations, citation mismatches, latency bottlenecks) and add regression test cases.',
      'Build backend API endpoints and UI workflows that connect enterprise data safely to foundation models.',
      'Collaborate with product, legal/compliance, and domain teams to define acceptable AI boundaries.',
    ],
    technicalSkills: [
      { name: 'Full-Stack / Backend Software Engineering (TypeScript / Python)', priority: 'Core', context: 'Production APIs, async orchestration, streaming, error handling, database integration.' },
      { name: 'Applied LLM & RAG Architecture', priority: 'Core', context: 'Hybrid retrieval, citation grounding, structured outputs, tool calling, context budgets.' },
      { name: 'AI Evaluation & Guardrails', priority: 'Core', context: 'Offline eval sets, faithfulness checks, hallucination detection, latency/cost tracking.' },
      { name: 'Prompt & RAG Security (PDPA-Aware)', priority: 'Growing', context: 'Tenant isolation, PII filtering, prompt-injection resilience, audit logging.' },
      { name: 'Cloud & Vector/Relational Databases', priority: 'Growing', context: 'PostgreSQL/pgvector, cloud APIs, observability, caching.' },
    ],
    softSkills: [
      'Product-minded skepticism toward AI failure modes',
      'Clear communication of AI uncertainty and system boundaries',
      'Rapid iterative experimentation backed by measurements',
      'Cross-functional alignment with legal, compliance, and domain teams',
    ],
    tools: ['TypeScript / Python', 'Gemini / Foundation Model APIs', 'PostgreSQL / Vector Search', 'REST / SSE Streaming', 'Evaluation Harnesses', 'Docker', 'Git', 'Cloud Platforms (GCP / AWS / Azure)'],
    educationRequirements:
      'Bachelor’s degree in Computer Science, Software Engineering, AI, or related fields—or strong full-stack/backend engineering portfolios. Employers prioritize shipped, evaluated AI applications over theoretical credentials alone.',
    entryLevelRequirements: [
      'Solid software engineering competence (able to build and deploy a clean backend + database + frontend without relying on brittle scripts).',
      'At least 1–2 shipped applied AI projects featuring grounded retrieval, explicit source citations, error handling, and a documented evaluation suite.',
      'Clear understanding of when NOT to use an LLM (when deterministic SQL, rules, or classical ML is better).',
    ],
    salaryInfo: {
      available: false,
      summary:
        'Verified Malaysia-specific official salary benchmarks for the emerging "AI Engineer" title are currently unavailable because organizations classify this role inconsistently under Software, ML, or Applied AI tracks.',
      sourceNote:
        'Unavailable as a standardized official benchmark; consult PIKOM, TalentCorp MyMahir, and verified Malaysian employer job postings for live market signals.',
      sourceUrl: 'https://www.mymahir.my',
      publisher: 'MyMahir / TalentCorp (Benchmark Unavailable)',
    },
    malaysiaMarketInfo: {
      demandContext:
        'Fastest-evolving role category in Malaysia’s tech startups, digital consultancies, banks, and GLC innovation units following NAIO’s launch and hyperscaler cloud investments. Still smaller in total volume than Software or Data Engineering, with strong emphasis on real software delivery.',
      primaryHubs: ['Kuala Lumpur', 'Petaling Jaya', 'Cyberjaya', 'Penang'],
      keySectors: ['Digital Consultancies & Systems Integrators', 'FinTech & Digital Banks', 'Enterprise SaaS & Startups', 'GLC Digital Innovation Units'],
      sourceCode: 'SRC-NAIO-MY',
    },
    careerProgression: [
      { stage: '0–2 Years', titles: ['Junior AI Engineer', 'Applied AI Software Engineer'], focus: 'Building grounded APIs, retrieval workflows, structured outputs, basic evals.' },
      { stage: '2–5 Years', titles: ['AI Engineer', 'Senior Applied AI Engineer'], focus: 'Production RAG & agent architectures, automated eval pipelines, security & cost control.' },
      { stage: '5–8 Years', titles: ['Staff AI Engineer', 'AI Systems Architect'], focus: 'Enterprise AI platform patterns, multi-model routing, governance compliance.' },
      { stage: '8+ Years', titles: ['Principal AI Architect', 'Head of Applied AI'], focus: 'Organization-wide AI product strategy, safety governance, engineering leadership.' },
    ],
    relatedRoleSlugs: ['ml-engineer', 'data-engineer', 'data-scientist'],
    aiEvolution: {
      summary:
        'As foundation models improve in reasoning and coding, AI Engineering shifts away from fragile prompt hacks toward systems architecture, data-grounding quality, automated evaluation, security, and reliable human-centered UX.',
      automatingTasks: ['Simple single-prompt wrapper prototypes', 'Boilerplate integration glue code', 'Manual prompt trial-and-error'],
      expandingTasks: ['Systematic evaluation & regression engineering', 'Enterprise data-access & PDPA security boundaries', 'Multilingual (BM/EN) domain grounding and tool orchestration'],
      epistemicLabel: 'Analytical Hypothesis',
    },
  },
];

export const COMMUNITIES_SEED: Omit<CommunityItem, 'id'>[] = [
  {
    slug: 'gdg-kuala-lumpur',
    name: 'Google Developer Groups (GDG) Kuala Lumpur',
    category: 'Developer Community',
    description:
      'Active Malaysian chapter of the global Google Developer Groups network hosting technical talks, DevFest Malaysia, cloud study jams, and applied AI workshops.',
    mainFocus: 'Cloud engineering, applied AI/ML, web/mobile software engineering, and open technical learning.',
    targetParticipants: ['University students', 'Fresh graduates', 'Software & AI engineers', 'Cloud practitioners'],
    geoScope: 'Klang Valley / Regional MY',
    officialUrl: 'https://gdg.community.dev/gdg-kuala-lumpur/',
    membershipInfo: 'Free to join via the official GDG Community platform; individual technical sessions open by registration.',
    relatedRoles: ['ai-engineer', 'ml-engineer', 'data-engineer'],
    relatedSkills: ['Cloud Data Platforms (AWS/GCP/Azure)', 'Applied LLM & RAG Architecture', 'Python Software Engineering'],
  },
  {
    slug: 'gdg-on-campus-malaysia',
    name: 'Google Developer Groups on Campus (Malaysia Chapters)',
    category: 'University & Student Club',
    description:
      'Student-led university developer chapters across Malaysian public and private universities (including UM, UTM, USM, UTAR, APU, Monash MY, and others) running peer workshops and technical buildathons.',
    mainFocus: 'Peer-to-peer coding workshops, cloud fundamentals, portfolio building, and student tech leadership.',
    targetParticipants: ['Malaysian university students', 'First- to final-year undergraduates'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://gdg.community.dev',
    membershipInfo: 'Free for enrolled university students through their respective campus chapter pages.',
    relatedRoles: ['data-analyst', 'data-engineer', 'ai-engineer', 'data-scientist'],
    relatedSkills: ['Python Software Engineering', 'SQL & Relational Querying', 'Applied LLM & RAG Architecture'],
  },
  {
    slug: 'aws-user-group-malaysia',
    name: 'AWS User Groups — Malaysia & Southeast Asia',
    category: 'Developer Community',
    description:
      'Practitioner-led community focused on AWS architecture, cloud data engineering, serverless analytics, and production workloads—especially active following the launch of the AWS Malaysia (ap-southeast-5) region.',
    mainFocus: 'Cloud infrastructure, data lakes, analytics pipelines, cloud security, and real-world architecture reviews.',
    targetParticipants: ['Cloud & data engineers', 'Fresh graduates', 'Students pursuing cloud literacy', 'Solutions architects'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://aws.amazon.com/developer/community/usergroups/',
    membershipInfo: 'Open community directory; local Malaysia chapter meetups are typically free to attend via official community links.',
    relatedRoles: ['data-engineer', 'ml-engineer', 'ai-engineer'],
    relatedSkills: ['Cloud Data Platforms (AWS/GCP/Azure)', 'Data Pipeline Orchestration', 'Cloud Security & IAM'],
  },
  {
    slug: 'kaggle-global',
    name: 'Kaggle',
    category: 'Data Science & AI Community',
    description:
      'Global data science and machine learning community providing open datasets, reproducible notebooks, micro-courses, and applied modeling discussions widely used by Malaysian learners.',
    mainFocus: 'Practical data analysis, feature engineering, predictive modeling, benchmarks, and public portfolio notebooks.',
    targetParticipants: ['Students', 'Fresh graduates', 'Data Analysts', 'Data Scientists', 'ML Engineers'],
    geoScope: 'Global (Active in MY)',
    officialUrl: 'https://www.kaggle.com',
    membershipInfo: 'Free account registration with open access to datasets, Kaggle Learn micro-courses, and community forums.',
    relatedRoles: ['data-scientist', 'data-analyst', 'ml-engineer'],
    relatedSkills: ['Python & ML Libraries (scikit-learn, XGBoost, PyTorch)', 'Statistics & A/B Experiment Interpretation', 'Analytical Problem Framing'],
  },
  {
    slug: 'pycon-my-python-malaysia',
    name: 'Python Malaysia (PyCon MY Community)',
    category: 'Developer Community',
    description:
      'Malaysia’s volunteer-run Python developer community organizing annual PyCon MY conferences, technical talks, and open-source Python ecosystem discussions across web, data, and AI.',
    mainFocus: 'Python software engineering, data tooling, scientific computing, and open-source best practices.',
    targetParticipants: ['Students', 'Python developers', 'Data Engineers', 'Data Scientists', 'AI Engineers'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://pycon.my',
    membershipInfo: 'Open community; community channels are free while annual conference attendance is ticketed with student rates when announced.',
    relatedRoles: ['data-scientist', 'data-engineer', 'ml-engineer', 'ai-engineer'],
    relatedSkills: ['Python Software Engineering', 'Python (pandas, NumPy) for Analysis', 'MLOps & Containerized Deployment'],
  },
  {
    slug: 'pikom-malaysia',
    name: 'PIKOM — The National Tech Association of Malaysia',
    category: 'Professional Association',
    description:
      'Malaysia’s premier national association representing the technology industry, publishing digital job market outlooks, policy advocacy, and industry standards.',
    mainFocus: 'Malaysian tech industry intelligence, enterprise standards, cybersecurity/data policy, and corporate leadership.',
    targetParticipants: ['Young professionals', 'Tech companies', 'Industry leaders', 'Policy & market researchers'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://www.pikom.org.my',
    membershipInfo: 'Corporate and organizational membership model; public research summaries and industry announcements are accessible on the official website.',
    relatedRoles: ['bi-analyst', 'data-analyst', 'data-engineer', 'ai-engineer'],
    relatedSkills: ['Domain Business Acumen', 'Data Governance & PDPA Compliance', 'Stakeholder Communication'],
  },
  {
    slug: 'mymahir-talentcorp',
    name: 'MyMahir — TalentCorp Future Skills Ecosystem',
    category: 'Learning & Skills Ecosystem',
    description:
      'National skills intelligence and industry-academia platform led by TalentCorp Malaysia, mapping emerging AI, digital, and green economy skills against verified industry frameworks.',
    mainFocus: 'Malaysian skills taxonomies, Future Skills Talent Council pathways, and industry-aligned reskilling resources.',
    targetParticipants: ['Malaysian university students', 'Fresh graduates', 'Mid-career professionals', 'Educators'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://www.mymahir.my',
    membershipInfo: 'Free public access to national skills intelligence and program directories via the official Malaysian government-backed portal.',
    relatedRoles: ['data-analyst', 'bi-analyst', 'data-scientist', 'data-engineer', 'ml-engineer', 'ai-engineer'],
    relatedSkills: ['Analytical Problem Framing', 'Data Governance & PDPA Compliance', 'AI Workflow Integration'],
  },
  {
    slug: 'mdec-malaysia-digital',
    name: 'MDEC — Malaysia Digital Ecosystem',
    category: 'Learning & Skills Ecosystem',
    description:
      'National agency driving Malaysia’s digital economy, hosting official resources for digital talent initiatives, Premier Digital Tech Institutions (PDTI), and tech ecosystem programs.',
    mainFocus: 'National digital talent pipelines, industry-academia collaboration, and Malaysia Digital enterprise initiatives.',
    targetParticipants: ['University students', 'Fresh graduates', 'Tech entrepreneurs', 'Digital professionals'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://mdec.my',
    membershipInfo: 'Public agency portal; eligibility for specific talent or upskilling initiatives is published per program on mdec.my.',
    relatedRoles: ['data-analyst', 'bi-analyst', 'data-engineer', 'ai-engineer'],
    relatedSkills: ['Cloud Data Platforms (AWS/GCP/Azure)', 'Domain Business Acumen', 'Data Storytelling'],
  },
  {
    slug: 'women-in-tech-malaysia',
    name: 'Women in Tech Malaysia',
    category: 'Professional Association',
    description:
      'Malaysian chapter of the global Women in Tech movement supporting diversity, technical career advancement, and peer visibility across data, cloud, software, and AI disciplines.',
    mainFocus: 'Inclusive tech career development, leadership forums, and technical community connection in Malaysia.',
    targetParticipants: ['Students', 'Graduates', 'Early- and mid-career women and allies in tech'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://women-in-tech.org',
    membershipInfo: 'Free community membership registration via the official organization website.',
    relatedRoles: ['data-analyst', 'bi-analyst', 'data-scientist', 'ai-engineer'],
    relatedSkills: ['Stakeholder Communication', 'Analytical Problem Framing', 'Data Storytelling'],
  },
  {
    slug: 'opendosm-data-community',
    name: 'OpenDOSM — Official Malaysian Open Data Portal',
    category: 'Data Science & AI Community',
    description:
      'Official open-data platform maintained by the Department of Statistics Malaysia (DOSM) offering verified national datasets, APIs, and open dashboards ideal for building realistic Malaysia-focused portfolio projects.',
    mainFocus: 'Verified Malaysian macroeconomic, demographic, labour, and digital datasets with open API access.',
    targetParticipants: ['Students', 'Data Analysts', 'BI Analysts', 'Data Scientists', 'Civic technologists'],
    geoScope: 'Malaysia (National)',
    officialUrl: 'https://open.dosm.gov.my',
    membershipInfo: 'Free and open public access under Malaysia’s open government data initiative; check portal terms for attribution requirements.',
    relatedRoles: ['data-analyst', 'bi-analyst', 'data-scientist', 'data-engineer'],
    relatedSkills: ['SQL & Relational Querying', 'Data Visualization (Power BI / Tableau / Looker)', 'Data Pipeline Orchestration'],
  },
];

export const INTELLIGENCE_LINKS_SEED = [
  {
    signalSlug: 'my-hyperscale-cloud-regions-launch',
    scenarioSlug: 'scenario-my-regional-cloud-ai-hub',
    occupationSlugs: ['data-engineer', 'ai-engineer', 'ml-engineer', 'data-analyst'],
    communitySlugs: ['aws-user-group-malaysia', 'gdg-kuala-lumpur', 'mdec-malaysia-digital'],
    rationale:
      'In-country cloud regions remove residency blockers, accelerating cloud warehouse and applied AI deployments across regulated Malaysian enterprises.',
    roadmapAction:
      'Build at least one end-to-end cloud analytics or RAG pipeline using a managed cloud warehouse (BigQuery/AWS) with clear IAM and cost hygiene.',
    isHypothesis: false,
  },
  {
    signalSlug: 'my-national-ai-office-launch',
    scenarioSlug: 'scenario-regulated-trustworthy-ai-compliance',
    occupationSlugs: ['ai-engineer', 'data-scientist', 'ml-engineer'],
    communitySlugs: ['mymahir-talentcorp', 'gdg-kuala-lumpur', 'pikom-malaysia'],
    rationale:
      'Centralized national AI governance under NAIO increases enterprise demand for explainable, evaluated, and well-documented AI systems.',
    roadmapAction:
      'Include an explicit model evaluation table, error analysis, and limitations section in every portfolio ML or LLM project.',
    isHypothesis: true,
  },
  {
    signalSlug: 'my-pdpa-amendment-2024-enforcement',
    scenarioSlug: 'scenario-regulated-trustworthy-ai-compliance',
    occupationSlugs: ['data-engineer', 'bi-analyst', 'ai-engineer', 'data-analyst'],
    communitySlugs: ['pikom-malaysia', 'mymahir-talentcorp', 'aws-user-group-malaysia'],
    rationale:
      'Mandatory DPO and breach-notification obligations under Malaysia’s PDPA (Amendment) Act 2024 turn PII masking, row-level security, and data lineage into day-one technical requirements.',
    roadmapAction:
      'Practice PII anonymization, role-based SQL views, and data lineage documentation in your database and BI portfolio projects.',
    isHypothesis: false,
  },
  {
    signalSlug: 'talentcorp-my-ai-workforce-impact',
    scenarioSlug: 'scenario-augmented-analytics-bar-shift',
    occupationSlugs: ['data-analyst', 'bi-analyst', 'data-scientist'],
    communitySlugs: ['mymahir-talentcorp', 'opendosm-data-community', 'gdg-on-campus-malaysia'],
    rationale:
      'Malaysian workforce studies point to task redesign in analytical roles, rewarding business framing and governed semantic models over repetitive spreadsheet tasks.',
    roadmapAction:
      'Build a Malaysia-grounded analytical case study using OpenDOSM data that explains a concrete policy or business decision—not just charts.',
    isHypothesis: true,
  },
  {
    signalSlug: 'wef-2025-ai-big-data-skill-surge',
    scenarioSlug: 'scenario-my-regional-cloud-ai-hub',
    occupationSlugs: ['ai-engineer', 'ml-engineer', 'data-scientist', 'data-analyst'],
    communitySlugs: ['kaggle-global', 'pycon-my-python-malaysia', 'gdg-kuala-lumpur'],
    rationale:
      'Global employer demand for AI, big data, and analytical thinking reinforces the value of pairing strong Python/SQL engineering fundamentals with statistical judgment.',
    roadmapAction:
      'Prioritize clean version-controlled Python and SQL fundamentals alongside applied evaluation before chasing niche frameworks.',
    isHypothesis: false,
  },
  {
    signalSlug: 'ilo-genai-task-augmentation-evidence',
    scenarioSlug: 'scenario-augmented-analytics-bar-shift',
    occupationSlugs: ['data-analyst', 'bi-analyst', 'data-scientist', 'ml-engineer', 'ai-engineer'],
    communitySlugs: ['kaggle-global', 'pycon-my-python-malaysia', 'women-in-tech-malaysia'],
    rationale:
      'Evidence shows generative AI augments analytical workflows rather than eliminating roles, raising employer scrutiny on query verification and statistical validation.',
    roadmapAction:
      'Practice debugging faulty SQL joins, verifying statistical assumptions, and documenting why you accept or reject AI-assisted code.',
    isHypothesis: false,
  },
];

export const SKILL_DEMAND_SHIFT_CHART_DATA = [
  { skill: 'SQL & Data Modeling', coreWeight: 94, aiEraShift: 96, rolesCount: 6 },
  { skill: 'Cloud Data Platforms', coreWeight: 78, aiEraShift: 92, rolesCount: 5 },
  { skill: 'Data Governance & PDPA', coreWeight: 62, aiEraShift: 89, rolesCount: 5 },
  { skill: 'Python Engineering', coreWeight: 82, aiEraShift: 90, rolesCount: 5 },
  { skill: 'BI Semantic Layers', coreWeight: 74, aiEraShift: 84, rolesCount: 3 },
  { skill: 'Applied LLM & Eval', coreWeight: 38, aiEraShift: 86, rolesCount: 4 },
];
