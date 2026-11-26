export interface WorkforceService {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  deliverables: string[];
  useCases: string[];
  icon: string;
  stats: string;
  image: string;
  trending?: boolean;
}

export const WORKFORCE_SERVICES: WorkforceService[] = [
  {
    id: 'ai-video-annotation-tracking',
    title: 'AI Video Annotation & Tracking',
    shortDescription: 'Frame-by-frame object tracking, temporal keypoints, action recognition, 3D cuboids, and multi-camera re-identification (Re-ID).',
    longDescription: 'The frontier of modern vision AI. We provide high-throughput continuous video annotation with frame-by-frame interpolation, optical flow alignment, and temporal action boundary tagging across high-frame-rate 4K, drone, and security footage.',
    deliverables: ['Continuous Multi-Object Tracking (MOT)', 'Temporal Action & Event Segmentation', 'Frame-by-Frame Keypoint & Pose Interpolation', 'Multi-Camera Re-Identification (Re-ID)'],
    useCases: ['Autonomous Driving & ADAS Video Streams', 'Sports Analytics & Player Tracking', 'Security & Smart Surveillance AI', 'Robotics & Physical AI Teleoperation'],
    icon: 'Video',
    stats: '🔥 #1 Trending Service',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    trending: true
  },
  {
    id: 'ai-data-annotation-labelling',
    title: 'AI Data Annotation & Labelling',
    shortDescription: 'High-precision bounding boxes, polygon segmentation, 3D LiDAR point clouds, keypoint tagging, and semantic segmentation.',
    longDescription: 'Pixel-perfect, multi-pass verified annotation across computer vision datasets. We prepare production-ready ground truth data for autonomous driving, robotics, medical imaging, and aerial surveillance with 99.5%+ QA accuracy.',
    deliverables: ['Bounding Boxes & Rotated Polygons', 'Semantic & Instance Segmentation', '3D Cuboids & LiDAR Point Clouds', 'Pixel-Level Masking & Tagging'],
    useCases: ['Autonomous Vehicles & ADAS', 'Robotics & Factory Vision', 'Medical Imaging Diagnostics', 'Retail Shelf Recognition'],
    icon: 'Scan',
    stats: '99.5% Quality SLA',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'llm-training-evaluation',
    title: 'LLM Training & Evaluation',
    shortDescription: 'Prompt engineering, safety red teaming, benchmark testing, hallucination scoring, and rigorous model ranking.',
    longDescription: 'Curate high-fidelity instruction-tuning sets, evaluate generative model outputs against human preferences, stress-test guardrails via red teaming, and benchmark frontier models on specialized domain tasks.',
    deliverables: ['Domain Instruction-Answer Pairs', 'Adversarial Jailbreak & Red Teaming', 'Hallucination & Groundedness Scoring', 'Multi-Turn Persona Benchmarking'],
    useCases: ['Enterprise Copilots & Chatbots', 'Legal & Financial LLM Fine-Tuning', 'AI Safety & Toxicity Guardrails', 'Coding Assistants & Agentic Tools'],
    icon: 'Brain',
    stats: '10M+ Evaluated Prompts',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rlhf-operations',
    title: 'RLHF Operations',
    shortDescription: 'Reinforcement Learning from Human Feedback: pairwise comparisons, ranking, fine-grained multi-dimensional criteria scoring.',
    longDescription: 'Scale your reward modeling pipelines with trained human subject matter experts. Our dedicated annotators provide consistent pairwise ranking, granular rubric scoring, and critique generation to align models with human intent.',
    deliverables: ['Pairwise Ranking & Likert Scoring', 'Detailed Rubric & Criterion Auditing', 'Reward Model Optimization Datasets', 'Direct Preference Optimization (DPO) Data'],
    useCases: ['Foundation Model Alignment', 'Customer Support Tone Matching', 'Reasoning & Math Problem Verification', 'Ethical & Policy Conformance'],
    icon: 'Sparkles',
    stats: 'Subject Matter Experts',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ai-data-collection',
    title: 'AI Data Collection',
    shortDescription: 'Diverse multimodal real-world datasets across global geographies, demographics, accents, and custom environmental conditions.',
    longDescription: 'Targeted field and online data collection at scale. From bespoke facial biometric datasets, background acoustics, to specialized OCR text across regional scripts, collected with strict legal consent and ethical provenance.',
    deliverables: ['Multimodal Audio & Speech Recordings', 'Bespoke Photographic & Video Datasets', 'Sensor, IoT & Wearable Time-Series Data', 'Domain-Specific Documents & Scans'],
    useCases: ['Voice Biometrics & Smart Assistants', 'Edge AI Camera Verification', 'Localized Search & E-Commerce', 'Drone & Remote Sensing Models'],
    icon: 'Database',
    stats: '150+ Domains Covered',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'data-processing-validation',
    title: 'Data Processing & Validation',
    shortDescription: 'Data deduplication, syntax normalization, schema mapping, synthetic data verification, and rigorous metadata enrichment.',
    longDescription: 'Transform raw, noisy, or unstructured enterprise inputs into structured, audit-ready training feeds. We cleanse, standardize, normalize, and validate datasets with dual-layer human-in-the-loop verification.',
    deliverables: ['Data Cleansing & Deduplication', 'Schema Harmonization & Normalization', 'Metadata Tagging & Taxonomy Mapping', 'Automated + Human Pipeline QA'],
    useCases: ['ERP & CRM Data Enrichment', 'Catalog & Product Attribute Hygiene', 'Machine Learning Ingestion Stacks', 'Synthetic Data Validation'],
    icon: 'Layers',
    stats: 'Zero-Leakage Guarantee',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'audio-transcription',
    title: 'Audio Transcription',
    shortDescription: 'Time-stamped phoneme & word level transcripts, multi-speaker diarization, acoustic tag curation, and ambient noise categorization.',
    longDescription: 'Enterprise audio processing for ASR (Automated Speech Recognition) engines and speech-to-text foundation models. Human transcribers capture accents, dialectal variations, filler words, and speaker overlaps with microsecond precision.',
    deliverables: ['Speaker Diarization & Identification', 'Timestamped Word/Phoneme Level Text', 'Acoustic Event & Noise Tagging', 'Medical & Call-Center Audio Scrubbing'],
    useCases: ['ASR Model Training (Whisper/Speech)', 'Contact Center Quality Assurance', 'Podcast & Broadcast Closed Captioning', 'Clinical Voice Scribes'],
    icon: 'Headphones',
    stats: '25+ Indian & Global Languages',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'multilingual-data-operations',
    title: 'Multilingual Data Operations',
    shortDescription: 'Native translation, cultural localization, transcreation, and multi-dialect validation across English and Indian languages.',
    longDescription: 'Unlock multilingual intelligence across Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, and international languages. Native speaker specialists ensure contextual fluency, idiomatic accuracy, and regional nuance.',
    deliverables: ['Parallel Corpora Translation', 'Cultural Sensitivity Localization', 'Dialect & Slang Validation', 'Sentiment & Intent Classification'],
    useCases: ['Pan-India Digital Products', 'Cross-Border Localization', 'Multilingual Customer Assistants', 'Government & Public Sector AI'],
    icon: 'Globe',
    stats: 'Native Speaker Certified',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'quality-assurance-ai-ops',
    title: 'Quality Assurance & AI Operations',
    shortDescription: 'Continuous model drift monitoring, human-in-the-loop exception review, edge case management, and 24/7 SLA operations.',
    longDescription: 'Ensure mission-critical AI models maintain performance in live production environments. Our AI Ops teams handle low-confidence threshold fallbacks, anomaly flags, and rapid human verification within seconds.',
    deliverables: ['Human-in-the-Loop (HITL) Fallback', 'Active Learning Loop Labeling', 'Edge Case Curation & Root Cause Analysis', '24/7/365 Production Monitoring SLAs'],
    useCases: ['Content Moderation & Trust/Safety', 'Real-Time Fraud Exception Review', 'Autonomous System Fallbacks', 'Continuous Model Retraining'],
    icon: 'ShieldCheck',
    stats: '24/7 Dedicated Ops',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
  }
];

export const WHY_AEGOR = [
  {
    title: 'Highly Competitive Pricing',
    description: 'Slash your AI data and workforce overheads by 50-70% compared to Western and traditional BPO providers without compromising speed or fidelity.',
    icon: 'BadgePercent'
  },
  {
    title: 'Trained Workforce',
    description: 'Every workforce seat is staffed with pre-vetted specialists trained on state-of-the-art annotation tooling, LLM evaluation guidelines, and domain taxonomies.',
    icon: 'GraduationCap'
  },
  {
    title: 'Flexible Team Sizes',
    description: 'Scale smoothly from a dedicated squad of 5 operators up to 200+ trained analysts within days based on dataset peaks and sprint cycles.',
    icon: 'Users'
  },
  {
    title: 'Quick Deployment',
    description: 'Launch your project within 24 to 48 hours with turnkey onboarding, sandbox alignment, and zero bureaucratic delay.',
    icon: 'Zap'
  },
  {
    title: 'Quality-Focused Operations',
    description: 'Rigorous multi-stage QA workflows, inter-annotator agreement metrics (IAA), and real-time error auditing guarantee 99%+ accuracy.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Dedicated Business Support',
    description: 'A dedicated Project Manager, solutions architect, and direct Slack/Teams channel ensure 24/7 operational transparency and SLA adherence.',
    icon: 'Clock'
  }
];

export const INDUSTRIES = [
  {
    title: 'AI & Machine Learning Companies',
    description: 'Continuous training datasets, active learning labeling pipelines, and benchmark validation for frontier model developers.',
    tag: 'Computer Vision & Foundation AI'
  },
  {
    title: 'Data Annotation Companies',
    description: 'Reliable offshore workforce augmentation to absorb surge capacity, strict deadline spikes, and complex niche tasks.',
    tag: 'Capacity Scaling'
  },
  {
    title: 'Technology Companies & SaaS',
    description: 'Integrate human-in-the-loop data operations directly into enterprise SaaS workflows, CRM pipelines, and search indexing.',
    tag: 'Enterprise Platforms'
  },
  {
    title: 'AI Startups',
    description: 'Capital-efficient workforce to bootstrap ground truth data, test MVP agents, and maintain high iteration velocity on lean budgets.',
    tag: 'Fast Iteration'
  },
  {
    title: 'Research Organisations & Universities',
    description: 'Structured academic datasets, scientific literature tagging, multilingual corpora curation, and reproducible evaluations.',
    tag: 'Academic Rigor'
  },
  {
    title: 'BPO & Outsourcing Companies',
    description: 'Upgrade traditional back-office desks into high-margin, specialized AI-data operations with zero training overhead.',
    tag: 'Workforce Transformation'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Share Your Workforce Requirements',
    description: 'Tell us your project scope, required tools (Labelbox, CVAT, Scale, proprietary tools), dataset size, guidelines, and target timelines.',
    action: '15-Minute Requirement Scoping'
  },
  {
    number: '02',
    title: 'Experience Our 5-Day Free Demo',
    description: 'We assign 5 trained professionals dedicated solely to your workflows for 5 days. Test output quality, turnaround velocity, and communication at zero cost.',
    action: '5 Seats · 5 Days · ₹0 Cost'
  },
  {
    number: '03',
    title: 'Scale According To Your Needs',
    description: 'Satisfied with the output? Seamlessly transition into a flexible monthly retainer or burst team sized exactly to your volume, with zero lock-in.',
    action: 'Turnkey Scaling with Dedicated PM'
  }
];
