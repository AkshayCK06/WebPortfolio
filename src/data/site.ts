// All the portfolio content lives here. Edit this file to change what the home page says.

export const profile = {
  name: 'Akshay Kashyap',
  // Shown as the big headline on the home page.
  fullName: 'Akshay Chandrashekar Kashyap',
  initials: 'AK',
  role: 'Software Engineer',
  tagline: 'Backend engineer, now building with data and embedded AI.',
  description:
    'Software engineer with two years of Java/Spring Boot backend experience, now doing a master’s in Business Intelligence & Data Analytics in Germany and working on data, ML, and embedded AI projects.',
  location: 'Emden, Germany',
  status: 'Open to Werkstudent, internship & graduate roles',
  email: 'akshayckashyap@gmail.com',
  resume: 'Akshay_C_Kashyap_resume.pdf',
  languages: 'English C1 · German A2 (learning)',
};

// Show the portrait in the hero? To change the photo, replace src/assets/portrait.png (any size, ideally portrait 4:5).
export const showPortrait = false;

export const links = {
  github: 'https://github.com/AkshayCK06',
  linkedin: 'https://www.linkedin.com/in/akshay-c-kashyap/',
  leetcode: 'https://leetcode.com/u/AkshayCK63/',
  hackerrank: 'https://www.hackerrank.com/profile/akshayckashyap',
};

export const stats = [
  { value: '2 yrs', label: 'production backend in telecom' },
  { value: '4', label: 'Spring Boot microservices owned' },
  { value: '−30%', label: 'SQL query time after tuning' },
  { value: '−60%', label: 'iOS app size after Flutter rebuild' },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  location?: string;
  summary?: string;
  points: string[];
  tags?: string[];
};

// Newest first.
export const experience: Experience[] = [
  {
    role: 'Student Assistant',
    org: 'Hochschule Emden/Leer',
    period: 'Feb 2026 — Present',
    location: 'Emden, DE',
    points: [
      'Support onboarding and administration for international students, handling communication and coordination.',
    ],
  },
  {
    role: 'Software Engineer',
    org: 'Tayana Mobility Technologies',
    period: 'Apr 2023 — Apr 2025',
    location: 'India',
    summary:
      'Backend engineer on the billing and self-care platform of a telecom and broadband operator.',
    points: [
      'Owned four Java/Spring Boot microservices (billing, top-up, and self-care account management) for Cable & Wireless Seychelles’ telecom and broadband platform.',
      'Used Kafka for event streaming between services and Redis to cache balances, plans, and subscriber profiles.',
      'Cut SQL query execution time by about 30% with new indexes and query rewrites.',
      'Did the R&D for the company’s first cloud deployment: containerized four existing services with Docker as a proof of concept.',
      'Worked on the calls framework and 3GPP-based flows: HSS/PCRF subscriber provisioning and SIP/IMS call sessions.',
      'Built CI/CD pipelines with GitLab CI/CD and GitHub Actions and shipped releases through them.',
      'Bhutan Telecom SelfCare app: helped rebuild it from Ruby in Flutter, built the recharge, payment, and balance screens, and reduced the iOS app size by about 60%.',
      'Worked directly with clients and wrote tests and documentation.',
    ],
    tags: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'SQL', 'Docker', 'Flutter', 'CI/CD'],
  },
  {
    role: 'Cybersecurity Research Intern',
    org: 'Information Sharing and Analysis Centre / SKILLSDA',
    period: 'Oct 2021 — Apr 2022',
    points: [
      'Ran penetration tests, security assessments, and vulnerability analysis on web applications.',
      'Worked with network fundamentals: TCP/IP, DNS, DHCP, routing, switching, and HTTPS.',
    ],
    tags: ['Pentesting', 'Networking'],
  },
];

export type Project = {
  /** Picks the small animated drawing on the card: chip | route | bars | radar | lock */
  visual: 'chip' | 'route' | 'bars' | 'radar' | 'lock';
  /** A short headline number or fact shown on the card. */
  metric?: string;
  title: string;
  category: 'Data & ML' | 'Embedded' | 'Security';
  context: string;
  period?: string;
  summary: string;
  details: { label: string; text: string }[];
  tech: string[];
  repo?: string;
  note?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    visual: 'chip',
    metric: 'INT8 · TFLite Micro',
    title: 'Embedded Barcode Detection on a Microcontroller',
    category: 'Embedded',
    context: 'Master’s project (Project T) · Hochschule Emden/Leer',
    period: 'Oct 2025 — Jan 2026',
    summary:
      'A barcode detection model for the Arducam Pico4ML board: RP2040 microcontroller, HM01B0 camera, ST7735 LCD, and a 3D-printed enclosure.',
    details: [
      { label: 'Problem', text: 'Detect barcodes directly on a microcontroller, without sending images to the cloud.' },
      {
        label: 'Approach',
        text: 'Trained a small 3-layer CNN in TensorFlow to predict barcode presence and a bounding box, using a Kaggle barcode dataset plus synthetic EAN-13 images. Exported the model to INT8 TensorFlow Lite Micro.',
      },
      {
        label: 'Outcome',
        text: 'The INT8 model was exported, but running it on the RP2040 failed because of stack and memory limits. I documented the limits and what I would try next.',
      },
    ],
    tech: ['Python', 'C/C++', 'TensorFlow', 'TFLite Micro', 'CNN', 'RP2040', 'TinyML'],
    note: 'Repository and write-up coming soon.',
    featured: true,
  },
  {
    visual: 'route',
    metric: 'Local LLM · private data',
    title: 'Strava Data Dashboard with a Local LLM',
    category: 'Data & ML',
    context: 'Team project (2 people) · Hochschule Emden/Leer',
    summary:
      'An interactive Jupyter dashboard for personal Strava activity data, with a local LLM that answers questions about the data.',
    details: [
      { label: 'Problem', text: 'Let athletes explore their own activity data privately, using simple commands and natural-language questions.' },
      {
        label: 'Approach',
        text: 'OAuth 2.0 sign-in and Strava API sync with local caching. Pandas computes speed, pace, and estimated steps. Plotly and Folium draw trends, comparisons, and route maps. Ollama (mistral-nemo) answers questions locally.',
      },
      { label: 'My part', text: 'We split the backend and frontend work between the two of us.' },
    ],
    tech: ['Python', 'Pandas', 'Plotly', 'Folium', 'OAuth 2.0', 'Ollama'],
    repo: 'https://github.com/AkshayCK06/Strava-Local-LLM-Dashboard',
    featured: true,
  },
  {
    visual: 'bars',
    metric: 'R² 0.83',
    title: 'Flight Fare Prediction',
    category: 'Data & ML',
    context: 'Master’s project (Project B) · Hochschule Emden/Leer',
    summary:
      'Compared models for predicting flight ticket prices on a dataset of about 11.7 million data cells, 2.7% of them missing.',
    details: [
      { label: 'Approach', text: 'Cleaned the data and compared Linear Regression, ARIMA, and decision tree models.' },
      {
        label: 'Result',
        text: 'A Decision Tree Regressor with a reduced feature set performed best: R² 0.83 and MAE of Rs. 1,686, compared with R² 0.34 for Linear Regression.',
      },
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'ARIMA'],
  },
  {
    visual: 'radar',
    metric: 'DAMA framework',
    title: 'Data Maturity Assessment Tool',
    category: 'Data & ML',
    context: 'Group project · Data Management module',
    summary: 'An AI tool that assesses a company’s data maturity and suggests next steps to improve it.',
    details: [
      { label: 'Approach', text: 'Built in Google AI Studio with DAMA documents loaded as context, so the assessment follows the DAMA framework.' },
      {
        label: 'My role',
        text: 'I led the build: I wrote the prompts and defined what the tool should and should not do and how it reaches its assessment.',
      },
    ],
    tech: ['Google AI Studio', 'Prompt Engineering', 'DAMA-DMBOK'],
  },
  {
    visual: 'lock',
    metric: 'AES',
    title: 'Image Encryption with a Dynamic AES Algorithm',
    category: 'Security',
    context: 'Bachelor’s project',
    summary: 'A Python image encryption and decryption workflow built on AES.',
    details: [
      { label: 'Problem', text: 'Protect image data through encryption and decryption workflows.' },
      { label: 'Approach', text: 'Implemented AES-based processing logic in Python, with a focus on correctness.' },
    ],
    tech: ['Python', 'AES', 'NumPy', 'Cryptography'],
  },
];

// What you're doing right now. Shown in the "Now" panel. Update it every month or two.
export const now = [
  { label: 'Studying', text: 'M.Eng. Business Intelligence & Data Analytics, Hochschule Emden/Leer' },
  { label: 'Working', text: 'Student Assistant at Hochschule Emden/Leer, supporting international students' },
  { label: 'Building', text: 'TinyML on the RP2040 and data projects in Python' },
  { label: 'Learning', text: 'German (A2 → B1)' },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'Python', 'SQL', 'C/C++', 'JavaScript', 'Dart'] },
  { group: 'Backend', items: ['Spring Boot', 'Microservices', 'Kafka', 'Redis', 'REST APIs', 'MySQL / Oracle'] },
  { group: 'Data & ML', items: ['Pandas', 'NumPy', 'Scikit-learn', 'Plotly', 'Time-series', 'CNNs', 'Ollama'] },
  { group: 'Embedded', items: ['RP2040 (Pico4ML)', 'TensorFlow Lite Micro', 'TinyML', 'Edge AI'] },
  { group: 'DevOps', items: ['Docker', 'Kubernetes', 'Git', 'GitLab CI/CD', 'GitHub Actions', 'AWS basics'] },
  { group: 'Security', items: ['Penetration testing', 'Vulnerability assessment', 'Network security'] },
];

export const education = [
  {
    degree: 'M.Eng. Business Intelligence & Data Analytics',
    school: 'Hochschule Emden/Leer · Germany',
    period: 'Oct 2025 — Present',
    focus: 'Machine Learning, Python, Data Analytics, ERP Systems, Data Management',
  },
  {
    degree: 'B.E. Electronics & Communication Engineering',
    school: 'K S School of Engineering and Management · India',
    period: 'Apr 2018 — Aug 2022',
    focus: 'Embedded Systems, Computer Networks, Operating Systems, VLSI, Information Security',
  },
];

export const about = [
  'I’m a software engineer based in Emden, Germany. For two years I built backend services for telecom operators: Java and Spring Boot microservices, Kafka, Redis, and a lot of SQL, working directly with clients.',
  'I studied Electronics and Communication Engineering, so embedded systems and hardware were my starting point. Now, in my master’s in Business Intelligence & Data Analytics, I’m adding data analytics and machine learning to that backend foundation, and putting models on small devices.',
  'I write here about what I build and what I learn along the way, including the projects that don’t work the first time.',
];

// Privacy-friendly analytics (https://www.goatcounter.com, free for personal sites).
// Create an account, then put your code here, e.g. 'akshaykashyap'. Leave empty to disable.
export const goatcounterCode = '';
