export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  domain: 'Banking & FinTech' | 'AI & Automation' | 'Cloud & Data';
  summary?: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  metric: string;
  metricLabel: string;
  tagline: string;
  challenge: string;
  architecture: string[];
  outcomes: string[];
  stack: string[];
}

export interface FeaturedProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'AI & LLMs' | 'Data & ETL' | 'Desktop & UI' | 'Full-Stack';
  language: string;
  url?: string;
  badge: string;
  highlights: string[];
}

export interface CertificateImage {
  title: string;
  issuer: string;
  image: string;
  category: string;
}

export interface CredlyBadge {
  name: string;
  issuer: string;
  year: string;
  url: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Madhusudan Mewada',
    role: 'Applied AI & ML Associate',
    company: 'JPMorganChase',
    location: 'Bengaluru, Karnataka, India',
    email: 'madhusudan.145@gmail.com',
    phone: '+91-8966070213',
    linkedin: 'https://www.linkedin.com/in/madhusudan-mewada-043671a7/',
    github: 'https://github.com/mewada-madhusudan',
    githubUsername: 'mewada-madhusudan',
    credlyProfile: 'https://www.credly.com/users/madhusudan-mewada',
    resumePdf: './assets/img/Resume/Resume_Madhusudan.pdf',
    avatar: './assets/img/Madhusudan_M_dp.jpg',
    headline: 'Architecting Production AI, Fraud Intelligence & Enterprise Automation.',
    subheadline:
      'Seasoned Applied AI & Data Science engineer with 7+ years of experience delivering high-impact ML pipelines, NLP/OCR systems, and cloud-native automation across Banking, Insurance, Legal Tech, and Consulting.',
  },

  impactMetrics: [
    {
      value: '$2–5M/yr',
      label: 'Potential Fraud Savings',
      context: 'Transaction anomaly & profiling R&D at EY',
    },
    {
      value: '80%',
      label: 'Faster Report Generation',
      context: 'Automated Excel Ninja engine at Mphasis',
    },
    {
      value: '1,000+/day',
      label: 'Legal Docs Processed',
      context: 'Serverless AWS Lambda ML APIs at Deloitte USI',
    },
    {
      value: '7+ Years',
      label: 'Production AI & ML',
      context: 'JPMorganChase · Mphasis · EY · Deloitte · TechM',
    },
  ],

  trustedCompanies: [
    'JPMorganChase',
    'Mphasis',
    'Ernst & Young (EY)',
    'Deloitte USI',
    'Tech Mahindra',
  ],

  caseStudies: [
    {
      id: 'fraud-detection',
      title: 'Advanced Banking Fraud Detection System',
      company: 'Ernst & Young (EY)',
      metric: '$2–5M/yr',
      metricLabel: 'Projected Annual Savings',
      tagline: 'Transaction behavior profiling and anomaly detection for national & international banking.',
      challenge:
        'Financial institutions faced rising losses from sophisticated cross-border transaction fraud and pseudo-customer identities that evaded static rule-based filters.',
      architecture: [
        'Engineered transaction behavior profiling features in Python & SQL across historical payment streams.',
        'Evaluated multiple ML anomaly detection and supervised classification POCs to balance precision and false-positive overhead.',
        'Designed pattern-recognition pipelines to flag pseudo-customer clusters and velocity anomalies.',
      ],
      outcomes: [
        'Delivered production-ready POCs projected to save $2–5M annually in fraud losses.',
        'Led technical architecture walkthroughs with enterprise IT & risk stakeholders.',
      ],
      stack: ['Python', 'Pandas', 'Scikit-learn', 'SQL', 'Anomaly Detection'],
    },
    {
      id: 'excel-ninja',
      title: 'Excel Ninja — Enterprise Report Automation',
      company: 'Mphasis',
      metric: '80%',
      metricLabel: 'Time Reduction',
      tagline: 'Self-service intelligent reporting & data transformation platform for enterprise teams.',
      challenge:
        'Business analysts spent 30+ minutes per report manually aggregating, formatting, and reconciling multi-source datasets, creating bottlenecks in stakeholder reporting.',
      architecture: [
        'Architected an automated template generation engine enabling non-technical users to build complex reports independently.',
        'Built scalable data transformation workflows that cut end-to-end data processing latency by 30%.',
        'Paired with a centralized software distribution platform featuring Role-Based Access Control (RBAC).',
      ],
      outcomes: [
        'Reduced report generation time by 80% (saving 30+ minutes per report across teams).',
        'Decreased data processing latency by 30% and standardized team-wide delivery.',
      ],
      stack: ['Python', 'Data Pipelines', 'Automation', 'RBAC', 'Analytics'],
    },
    {
      id: 'legal-doc-ai',
      title: 'Serverless Legal Document Processing Engine',
      company: 'Deloitte USI',
      metric: '1,000+/day',
      metricLabel: 'Documents Automated',
      tagline: 'High-throughput AWS Lambda & Python NLP pipeline for case similarity and smart tagging.',
      challenge:
        'Legal practitioners needed to ingest, classify, version, and match over a thousand daily legal filings without manual bottlenecks or server maintenance overhead.',
      architecture: [
        'Built serverless RESTful API endpoints using AWS Lambda and Python to process 1,000+ legal documents daily.',
        'Implemented automated case similarity matching and analytical data models for procedure refinement.',
        'Integrated smart tagging, document version control, and real-time collaboration workflows.',
      ],
      outcomes: [
        'Sustained 1,000+ daily document throughput with zero server provisioning overhead.',
        'Accelerated legal research via automated similarity recommendations.',
      ],
      stack: ['AWS Lambda', 'Python', 'REST APIs', 'NLP Similarity', 'Cloud'],
    },
    {
      id: 'tactix-transformer',
      title: 'TACTiX Analytics & Transformer Optimization',
      company: 'Tech Mahindra',
      metric: '60%',
      metricLabel: 'Faster BI Processing',
      tagline: 'Transformer attention optimization, automated triage, and AWS monitoring intelligence.',
      challenge:
        'Enterprise IT & banking operations needed faster automated ticket triage, sentiment visibility, and proactive AWS infrastructure monitoring.',
      architecture: [
        'Optimized attention mechanisms in transformer models for Tech Mahindra’s proprietary TACTiX platform.',
        'Built automated KB-based issue resolution, banking/insurance sentiment analysis, and Go/Python AWS monitoring pipelines.',
        'Established CI/CD pipelines with rigorous code-review gates and automated BI dashboards.',
      ],
      outcomes: [
        'Reduced BI data processing time by 60% and saved 13+ hours/month via AWS server monitoring automation.',
        'Improved automated triage accuracy and stakeholder reporting velocity.',
      ],
      stack: ['Python', 'Transformers', 'AWS', 'Go', 'Snowflake', 'Tableau'],
    },
  ] as CaseStudy[],

  experience: [
    {
      id: 'jpmc',
      company: 'JPMorganChase',
      role: 'Applied AI ML Associate',
      duration: 'Jun 2025 – Present',
      location: 'Bengaluru, Karnataka, India',
      domain: 'Banking & FinTech',
      current: true,
      summary:
        'Driving strategic AI/ML solutions, architecture development, tool evaluations, and intelligent automation across banking operations.',
      highlights: [
        'Developing strategic applied AI/ML solutions tailored for global financial services and banking operations.',
        'Leading AI automation initiatives and end-to-end solution architecture development.',
        'Conducting structured technical evaluations of emerging AI/LLM tools and frameworks for enterprise adoption.',
      ],
      stack: ['Python', 'Applied AI', 'LLMs', 'ML Architecture', 'Automation', 'Cloud'],
    },
    {
      id: 'mphasis',
      company: 'Mphasis',
      role: 'Senior Software Development Engineer',
      duration: 'Jan 2023 – Jun 2025',
      location: 'Bengaluru, Karnataka, India',
      domain: 'AI & Automation',
      highlights: [
        'Architected and built "Excel Ninja", reducing complex report generation time by 80% (30+ mins saved per report).',
        'Designed scalable data transformation workflows that reduced data processing latency by 30%.',
        'Developed a centralized software distribution platform with Role-Based Access Control (RBAC).',
        'Led technical knowledge-transfer sessions and mentored engineering peers across projects.',
      ],
      stack: ['Python', 'Data Engineering', 'Automation', 'RBAC', 'SQL'],
    },
    {
      id: 'ey',
      company: 'Ernst & Young (EY)',
      role: 'Senior Consultant',
      duration: 'Jun 2022 – Dec 2022',
      location: 'Bengaluru, Karnataka, India',
      domain: 'Banking & FinTech',
      highlights: [
        'Developed an advanced transaction fraud detection system projected to save $2–5M annually.',
        'Engineered transaction behavior profiling and pattern recognition for pseudo-customer identification.',
        'Executed multi-model ML POCs and presented system architecture recommendations to client IT leadership.',
      ],
      stack: ['Python', 'Pandas', 'SQL', 'Scikit-learn', 'Anomaly Detection'],
    },
    {
      id: 'deloitte',
      company: 'Deloitte USI',
      role: 'Consultant',
      duration: 'Aug 2021 – Jun 2022',
      location: 'Bengaluru, Karnataka, India',
      domain: 'Cloud & Data',
      highlights: [
        'Implemented a serverless legal document processing system on AWS Lambda and Python handling 1,000+ documents daily.',
        'Built RESTful APIs for data services, callbacks, and automated case similarity matching.',
        'Defined analytical data models to surface statistical insights for operational refinement.',
      ],
      stack: ['AWS Lambda', 'Python', 'REST APIs', 'SQL', 'Data Modeling'],
    },
    {
      id: 'techm-ml',
      company: 'Tech Mahindra',
      role: 'Machine Learning Engineer',
      duration: 'Jun 2020 – Aug 2021',
      location: 'Bengaluru, Karnataka, India',
      domain: 'AI & Automation',
      highlights: [
        'Engineered automated BI dashboards reducing data processing time by 60%.',
        'Architected an AWS server monitoring & auto-remediation pipeline using Go & Python, saving 13+ hours monthly.',
        'Developed a sentiment analysis platform serving banking and insurance sector clients.',
      ],
      stack: ['Python', 'Amazon Redshift', 'AWS', 'Go', 'Tableau', 'NLP'],
    },
    {
      id: 'techm-swe',
      company: 'Tech Mahindra',
      role: 'Software Engineer',
      duration: 'Apr 2018 – Jun 2020',
      location: 'Bengaluru, Karnataka, India',
      domain: 'Cloud & Data',
      highlights: [
        'Spearheaded TACTiX platform development with transformer attention-mechanism optimization.',
        'Built automated KB-based triage workflows and established CI/CD pipelines with code review standards.',
        'Developed foundational Python, Shell scripting, and CloudFormation automation modules.',
      ],
      stack: ['Python', 'Transformers', 'PyTorch', 'Shell', 'CI/CD', 'TACTiX'],
    },
  ] as ExperienceItem[],

  featuredProjects: [
    {
      id: 'pynode',
      name: 'PyNode',
      tagline: 'Visual Node-Based ETL & Workflow Engine (Alteryx-Inspired)',
      description:
        'A visual data workflow and automation builder in Python inspired by Alteryx—allowing users to chain modular data ingestion, transformation, and analytics nodes on an interactive canvas.',
      category: 'Data & ETL',
      language: 'Python',
      url: 'https://github.com/mewada-madhusudan/PyNode',
      badge: 'Visual ETL',
      highlights: ['Node-Graph Pipeline', 'Modular Data Transforms', 'Alteryx-Style Canvas'],
    },
    {
      id: 'mailmind',
      name: 'MailMind',
      tagline: 'AI-Powered Email Automation & Intelligent Scheduling',
      description:
        'Intelligent email automation platform combining LLM-assisted drafting, smart inbox triage, priority classification, and automated cron/calendar-aware follow-up scheduling.',
      category: 'AI & LLMs',
      language: 'Python / AI',
      badge: 'AI Automation',
      highlights: ['Smart Triage & Drafting', 'Automated Scheduling', 'Workflow Triggers'],
    },
    {
      id: 'dhobighar',
      name: 'Dhobighar',
      tagline: 'End-to-End Digital Laundry & Service Operations Platform',
      description:
        'Full-stack service marketplace and operations platform featuring order lifecycle tracking, pickup/delivery slot scheduling, automated status notifications, and billing management.',
      category: 'Full-Stack',
      language: 'Full-Stack',
      badge: 'Product Build',
      highlights: ['Order Lifecycle Tracking', 'Pickup/Delivery Scheduling', 'Customer & Ops Portal'],
    },
    {
      id: 'pyqt6-widgets',
      name: 'pyqt6-widgets-library',
      tagline: '50+ Polished, Reusable PyQt6 Desktop UI Widgets',
      description:
        'Pip-installable Python desktop UI library featuring 50+ pre-built widgets across 7 categories with smooth animations, modular architecture, and built-in light/dark theme management.',
      category: 'Desktop & UI',
      language: 'Python',
      url: 'https://github.com/mewada-madhusudan/pyqt6-widgets-library',
      badge: 'Open Source',
      highlights: ['50+ Pre-Built Widgets', 'Light/Dark Theme Engine', 'Cross-Platform'],
    },
    {
      id: 'ai-knowledge-extractor',
      name: 'AIKnowledgeExtractor',
      tagline: 'NLP Document Knowledge Extraction & Structured Export',
      description:
        'Full-stack Python web application with modular NLTK/NLP extractors, SQLite persistence, and automated Excel report generation for unstructured documents.',
      category: 'AI & LLMs',
      language: 'Python',
      url: 'https://github.com/mewada-madhusudan/AIKnowledgeExtractor',
      badge: 'NLP Pipeline',
      highlights: ['Modular NLP Extractors', 'DB Persistence', 'Automated Excel Export'],
    },
    {
      id: 'qallm',
      name: 'Qallm',
      tagline: 'LLM Document QA & Extraction Desktop Suite',
      description:
        'Document question-answering and structured entity extraction system powered by LLMs and wrapped in an interactive PyQt6 desktop interface.',
      category: 'AI & LLMs',
      language: 'Python',
      url: 'https://github.com/mewada-madhusudan/Qallm',
      badge: 'LLM + PyQt6',
      highlights: ['Document QA', 'LLM Extraction', 'PyQt6 Desktop UI'],
    },
    {
      id: 'finetuned-ocr',
      name: 'Finetuned (PaddleOCR)',
      tagline: 'Custom Fine-Tuned PP-OCRv3 Inference Pipeline',
      description:
        'Custom OCR pipeline combining fine-tuned PP-OCRv3 text detection and mobile classification models served through a Python web application.',
      category: 'AI & LLMs',
      language: 'Python',
      url: 'https://github.com/mewada-madhusudan/Finetuned',
      badge: 'Computer Vision',
      highlights: ['PP-OCRv3 Detection', 'Custom Model Weights', 'Web Inference App'],
    },
  ] as FeaturedProject[],

  skillPillars: [
    {
      title: 'AI, NLP & Deep Learning',
      items: ['TensorFlow', 'PyTorch', 'Transformers / Attention', 'Scikit-learn', 'PaddleOCR / OpenCV', 'NLP & Sentiment Analysis', 'Anomaly Detection'],
    },
    {
      title: 'Data Engineering & BI',
      items: ['PySpark', 'Pandas & NumPy', 'Snowflake', 'Apache Airflow', 'MS SQL / MySQL / Oracle', 'Amazon Redshift', 'Tableau / Plotly / Seaborn'],
    },
    {
      title: 'Cloud & MLOps',
      items: ['AWS Lambda & S3', 'AWS DMS & Kinesis', 'AWS CloudWatch & Boto3', 'Google Cloud (GCP)', 'Microsoft Azure', 'Docker & CI/CD'],
    },
    {
      title: 'Languages & Frameworks',
      items: ['Python (Advanced)', 'SQL', 'Bash / Shell Scripting', 'PyQt6 Desktop UI', 'Flutter (Intermediate)', 'TypeScript / React', 'VB Scripting'],
    },
  ],

  certificateImages: [
    {
      title: 'AWS Certified Solutions Architect',
      issuer: 'AWS Training & Certification',
      image: './assets/img/Certifications/Aws_architect.jpg',
      category: 'Cloud Architecture',
    },
    {
      title: 'Docker & Containerization',
      issuer: 'Containerization & DevOps',
      image: './assets/img/Certifications/docker.jpg',
      category: 'MLOps & DevOps',
    },
    {
      title: 'Python Programming Mastery',
      issuer: 'Technical Certification',
      image: './assets/img/Certifications/python.jpg',
      category: 'Core Engineering',
    },
    {
      title: 'Master Class SQL & Databases',
      issuer: 'Data Engineering',
      image: './assets/img/Certifications/master_class_sql.jpg',
      category: 'Data & Analytics',
    },
    {
      title: 'Agile & Scrum Certification',
      issuer: 'Agile Delivery',
      image: './assets/img/Certifications/scrum.jpg',
      category: 'Leadership',
    },
    {
      title: 'VBA & Enterprise Automation',
      issuer: 'Automation & Reporting',
      image: './assets/img/Certifications/VBA.jpg',
      category: 'Automation',
    },
  ] as CertificateImage[],

  credlyBadges: [
    {
      name: 'IBM Machine Learning Specialist – Professional',
      issuer: 'IBM',
      year: '2023',
      url: 'https://www.credly.com/badges/cba59d83-86d0-42f2-9c73-098c104e5dda/public_url',
    },
    {
      name: 'IBM Machine Learning Specialist – Advanced',
      issuer: 'IBM',
      year: '2023',
      url: 'https://www.credly.com/badges/b816977e-3831-4451-a8c4-f103546e2e09/public_url',
    },
    {
      name: 'IBM Machine Learning Specialist – Associate',
      issuer: 'IBM',
      year: '2023',
      url: 'https://www.credly.com/badges/abb09be6-c797-4559-9191-e71187c55f40/public_url',
    },
    {
      name: 'Accelerated Deep Learning with GPU',
      issuer: 'IBM',
      year: '2023',
      url: 'https://www.credly.com/badges/5ad1d7b0-42da-4bf4-9871-5f3cc312b05e/public_url',
    },
    {
      name: 'Deep Learning using TensorFlow',
      issuer: 'IBM',
      year: '2023',
      url: 'https://www.credly.com/badges/04fc7b32-462c-4e24-8b0a-6baca2640cb3/public_url',
    },
    {
      name: 'Data Analysis Using Python',
      issuer: 'IBM',
      year: '2023',
      url: 'https://www.credly.com/badges/7b74679b-533d-4693-b67a-f79e144f91bd/public_url',
    },
    {
      name: 'Data Visualization Using Python',
      issuer: 'IBM',
      year: '2023',
      url: 'https://www.credly.com/badges/687f42a0-8e3c-4db7-a81a-ac711d832996/public_url',
    },
  ] as CredlyBadge[],

  education: [
    {
      institution: 'Lakshmi Narain College of Technology Excellence, Bhopal',
      degree: 'Bachelor of Engineering (B.E.) in Computer Science',
      duration: '2013 – 2017',
      score: '76.6%',
    },
    {
      institution: 'Jawahar Navodaya Vidyalaya, Bhopal',
      degree: 'Higher Secondary Certification (Class XII)',
      duration: '2012 – 2013',
      score: '70.8%',
    },
  ],
};
