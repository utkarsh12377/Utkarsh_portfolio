// Single source of truth for portfolio content.

export const profile = {
  name: 'Utkarsh Vats',
  first: 'Utkarsh',
  last: 'Vats',
  pronouns: 'he/him',
  role: 'Software Engineer',
  tagline: 'Backend · Security · AI & Computer Vision',
  location: 'Bengaluru, India',
  email: 'utkarshvats4108@gmail.com',
  github: 'https://github.com/utkarsh12377',
  githubUser: 'utkarsh12377',
  linkedin: 'https://www.linkedin.com/in/utkarsh-vats-4ba068338/',
  education: 'B.Tech CSE, PES University (2023 — 2027)',
  status: 'Open to internships & new grad roles',
}

export const stats = [
  { num: '17+', label: 'Public Repos' },
  { num: '13', label: 'AWS Modules' },
  { num: '5', label: 'Roles Held' },
  { num: '2027', label: 'Graduating' },
]

export const marqueeWords = [
  'Python', 'API Security', 'Computer Vision', 'Go', 'Machine Learning', 'React',
  'AWS', 'FastAPI', 'Redis', 'OpenCV', 'PostgreSQL', 'Next.js', 'Docker', 'Blockchain',
]

export const stack = [
  {
    title: 'Languages',
    items: ['Python', 'Go', 'JavaScript', 'TypeScript', 'C', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'AI / ML / Vision',
    items: ['OpenCV', 'MediaPipe', 'CNNs', 'PCA', 'scikit-learn', 'Image Processing', 'Data Analysis'],
  },
  {
    title: 'Web & Backend',
    items: ['React', 'Next.js', 'Node.js', 'AngularJS', 'FastAPI', 'Flask', 'REST APIs', 'WebSockets', 'PostgreSQL', 'Redis', 'Nginx'],
  },
  {
    title: 'Cloud, Security & Tools',
    items: ['AWS', 'Lambda', 'S3', 'DynamoDB', 'JWT & 2FA', 'Rate limiting', 'GitHub Actions', 'Docker', 'Git', 'Linux', 'pgAdmin'],
  },
]

// Curated fallback + enrichment for the GitHub feed.
export const featuredProjects = [
  {
    name: 'SentinelGate-a-zero-trust-API-security-gateway',
    title: 'SentinelGate',
    description:
      'A security gateway that sits in front of an API and checks every request before it reaches the server: two-factor login, rate limiting and automatic IP blocking. It blocked all 14 attacks in its own attack simulator and is backed by 266 automated tests.',
    language: 'Python',
    topics: ['API Security', 'FastAPI', 'Redis'],
    url: 'https://github.com/utkarsh12377/SentinelGate-a-zero-trust-API-security-gateway',
  },
  {
    name: 'Glossa_Sign_lang_detector',
    title: 'Glossa',
    description:
      'Real-time Sign Language to Text translator built with MediaPipe hand landmarks and a trained classifier — live webcam inference with word assembly.',
    language: 'Python',
    topics: ['MediaPipe', 'Computer Vision', 'ML'],
    url: 'https://github.com/utkarsh12377/Glossa_Sign_lang_detector',
  },
  {
    name: 'ResearchMind-AI',
    title: 'ResearchMind AI',
    description:
      'An AI research assistant that ingests papers and answers questions over them — retrieval, summarisation and structured note generation.',
    language: 'Python',
    topics: ['LLM', 'RAG', 'MIT License'],
    url: 'https://github.com/utkarsh12377/ResearchMind-AI',
  },
  {
    name: 'GoChain',
    title: 'GoChain',
    description:
      'A decentralized blockchain network built from scratch in Go — transactions, cryptography, proof-of-work mining and peer-to-peer networking.',
    language: 'Go',
    topics: ['Blockchain', 'P2P', 'Cryptography'],
    url: 'https://github.com/utkarsh12377/GoChain',
  },
  {
    name: 'resume_ats_analyzer',
    title: 'Resume ATS Analyzer',
    description:
      'Scores resumes against job descriptions with keyword matching, skill-gap detection and OCR document parsing. Flask web UI plus a REST API.',
    language: 'Python',
    topics: ['NLP', 'OCR', 'Flask'],
    url: 'https://github.com/utkarsh12377/resume_ats_analyzer',
  },
  {
    name: 'Image_Processing_banana_problem',
    title: 'Morphology Lab',
    description:
      'Morphological operations, segmentation, feature detection and PCA applied to fabric defects, chest X-rays and natural textures.',
    language: 'Jupyter Notebook',
    topics: ['OpenCV', 'PCA', 'Segmentation'],
    url: 'https://github.com/utkarsh12377/Image_Processing_banana_problem',
  },
  {
    name: 'websocket_demo',
    title: 'WebSocket Demo',
    description:
      'A Go service demonstrating real-time bidirectional communication between a WebSocket server and multiple clients.',
    language: 'Go',
    topics: ['Real-time', 'Networking'],
    url: 'https://github.com/utkarsh12377/websocket_demo',
  },
  {
    name: 'BMI_Calculator-',
    title: 'BMI Calculator',
    description:
      'Full-stack responsive app with authentication, profile management and BMI history tracking — React, Node.js, Express and MongoDB.',
    language: 'JavaScript',
    topics: ['MERN', 'Auth'],
    url: 'https://github.com/utkarsh12377/BMI_Calculator-',
  },
  {
    name: 'Simple_Factor_Multi_Authenication_System',
    title: 'Multi-Factor Auth',
    description:
      'A multi-factor authenticator requiring a password plus a one-time code delivered by email. Built for UE23CS341A at PES University.',
    language: 'JavaScript',
    topics: ['Security', 'OTP', '2FA'],
    url: 'https://github.com/utkarsh12377/Simple_Factor_Multi_Authenication_System',
  },
]

export const experience = [
  {
    role: 'Technical Head',
    org: 'Weal',
    kind: 'Leadership',
    when: 'Jul 2026 — Present',
    place: 'Bengaluru · Hybrid',
    current: true,
    note: 'Leading the technical direction of the team after 11 months as Technical Team Lead.',
  },
  {
    role: 'Full Stack Engineer',
    org: 'SellerApp',
    kind: 'Internship',
    when: 'Jul 2026 — Sep 2026',
    place: 'Bengaluru · On-site',
    note: 'Built product features across the stack with Go, AngularJS, HTML/CSS and PostgreSQL (pgAdmin).',
  },
  {
    role: 'Technical Team Lead',
    org: 'Weal',
    kind: 'Leadership',
    when: 'Sep 2025 — Jul 2026',
    place: 'Bengaluru · On-site',
    note: 'Led a student engineering team through build cycles, code review and delivery.',
  },
  {
    role: 'Student Volunteer',
    org: 'The Amateur Manager and Scientist',
    kind: 'Volunteer',
    when: 'Aug 2025 — Sep 2025',
    place: 'Bengaluru · On-site',
    note: 'Supported event operations and technical logistics.',
  },
  {
    role: 'Sponsorship',
    org: 'Gron IT PES',
    kind: 'Club',
    when: 'Mar 2025 — Sep 2025',
    place: 'Bengaluru · On-site',
    note: 'Handled sponsor outreach and partnerships for campus tech initiatives.',
  },
  {
    role: 'Frontend Developer',
    org: 'TechIQ Labs',
    kind: 'Internship',
    when: 'Jun 2025 — Jul 2025',
    place: 'Remote',
    note: 'Shipped responsive interfaces and component work for client-facing web products.',
  },
]

/**
 * Certificates open in a lightbox when clicked.
 *
 *   file        — drop the PDF/image at `public/certs/<file>` and it renders inline.
 *                 Missing files degrade to a details card, never a broken frame.
 *   credentialId — printed in the lightbox when present.
 *   url         — optional "verify credential" link.
 */
export const certifications = [
  {
    name: 'SQL (Basic)',
    issuer: 'HackerRank',
    date: 'Jul 2026',
    detail: 'Skill certification test',
    file: 'sql-basic.pdf',
    credentialId: 'D285E51C529F',
    url: 'https://www.hackerrank.com/certificates/D285E51C529F',
  },
  {
    name: "A Beginner's Guide to Linux Kernel Development",
    issuer: 'The Linux Foundation',
    date: 'Jan 2026',
    detail: 'Course LFD103 · Completed 28 January 2026',
    file: 'linux-kernel.jpg',
    credentialId: 'LF-5i7jrzdcw2',
  },
  {
    name: 'AWS Technical Essentials',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Completed 21 January 2026',
    file: 'aws-technical-essentials.pdf',
  },
  {
    name: 'Introduction to AWS Cloud',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'AWS Skill Builder · Foundations track',
    file: 'aws-intro-cloud.pdf',
  },
  {
    name: 'Introduction to Amazon EC2',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Elastic Compute Cloud fundamentals',
    file: 'aws-ec2.pdf',
  },
  {
    name: 'Introduction to Amazon VPC',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Virtual Private Cloud networking',
    file: 'aws-vpc.pdf',
  },
  {
    name: 'AWS Identity and Access Management (IAM)',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Permissions, roles and policy design',
    file: 'aws-iam.pdf',
  },
  {
    name: 'Introduction to Amazon Simple Storage Service (S3)',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Completed 21 January 2026',
    file: 'aws-s3.pdf',
  },
  {
    name: 'Introduction to AWS Lambda',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Completed 21 January 2026',
    file: 'aws-lambda.pdf',
  },
  {
    name: 'Lab — Introduction to Amazon DynamoDB',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Hands-on lab · Completed 21 January 2026',
    file: 'aws-dynamodb.pdf',
  },
  {
    name: 'Amazon API Gateway',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Building and managing REST APIs',
    file: 'aws-api-gateway.pdf',
  },
  {
    name: 'Amazon CloudFront',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Content delivery and edge caching',
    file: 'aws-cloudfront.pdf',
  },
  {
    name: 'AWS Key Management Service',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Encryption keys and data protection',
    file: 'aws-kms.pdf',
  },
  {
    name: 'Basic Audit of your AWS Environment',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'Security posture and account review',
    file: 'aws-audit.pdf',
  },
  {
    name: 'Job Roles in the Cloud',
    issuer: 'Amazon Web Services',
    date: 'Jan 2026',
    detail: 'AWS Skill Builder · Foundations track',
    file: 'aws-job-roles.pdf',
  },
  {
    name: 'Industrial IoT Markets and Security',
    issuer: 'University of Colorado Boulder',
    date: 'Jun 2025',
    detail: 'Offered through Coursera · Completed 23 June 2025',
    file: 'iot-colorado.jpg',
    credentialId: 'QN56OOWXWC5',
    url: 'https://coursera.org/verify/QN56OOWXWC5',
  },
  {
    name: 'Build AI SaaS Apps / AI Tools with No Code x ChatGPT',
    issuer: 'Udemy',
    date: 'Jun 2025',
    detail: '6 hours · Instructor Khadin Akbar · 18 June 2025',
    file: 'udemy-ai-saas.jpg',
    credentialId: 'UC-2e9caa02-50b6-43d7-a59f-61e0defe5f13',
    url: 'https://ude.my/UC-2e9caa02-50b6-43d7-a59f-61e0defe5f13',
  },
  {
    name: 'TechXchange Dev Day: Open Source LLMs',
    issuer: 'IBM / BeMyApp',
    date: 'Apr 2025',
    detail: 'Asia Pacific Edition · 22 April 2025',
    file: 'ibm-techxchange.jpg',
  },
  {
    name: 'CIE Ignite Season 01 — Stage 2 Team Pitch',
    issuer: 'PES University',
    date: 'Mar 2025',
    detail: 'Ideathon · Team Stride Tech · 14 March 2025',
    file: 'cie-ignite.jpg',
  },
  {
    name: 'Epoch 2.0 Datathon',
    issuer: 'PES University',
    date: 'Mar 2025',
    detail: '24-hour datathon by AURA, the AI&ML club · Team The Caffine Crew',
    file: 'epoch-datathon.jpg',
  },
]

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Work', href: '#work' },
  { label: 'Path', href: '#path' },
  { label: 'Certs', href: '#certs' },
]
