export const person = {
  name: "Rishi Patel",
  initials: "rp",
  tagline: "Software development, testing and research projects.",
  email: "patel.rishi.0921@gmail.com",
  github: "https://github.com/riship21",
  linkedin: "https://www.linkedin.com/in/rishi-patel-rp21/",
  resume: "/resume/Rishi_Patel_Resume.pdf",
  graduation: "May 2027",
};

export type Category = "All" | "Software" | "Data & systems" | "Research" | "Security";
export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  year: string;
  category: Exclude<Category, "All">;
  also: Exclude<Category, "All">[];
  summary: string;
  metric: string;
  tags: string[];
  github?: string;
  demo?: string;
  paper?: string;
  challenge: string;
  approach: string[];
  outcomes: string[];
  caveat?: string;
};

export const projects: Project[] = [
  {
    slug: "optionsurface",
    title: "OptionSurface — 3D Volatility Explorer",
    shortTitle: "OptionSurface",
    eyebrow: "FEATURED / INTERACTIVE SOFTWARE",
    year: "2026",
    category: "Software",
    also: ["Data & systems"],
    summary: "A WebGL2 application for exploring synthetic options volatility data in three dimensions.",
    metric: "WebGL2 | Live demo",
    tags: ["JavaScript", "WebGL2", "GLSL", "Testing"],
    github: "https://github.com/riship21/OptionSurface",
    demo: "https://riship21.github.io/OptionSurface/",
    challenge: "Financial data can be difficult to explore using flat charts. I wanted to make volatility smiles, skews and term structures more intuitive without relying on a charting library.",
    approach: [
      "Built an indexed triangle mesh and interpolated sample values into a denser interactive surface.",
      "Implemented WebGL2 rendering with custom GLSL shaders, lighting, camera navigation, and ray-based point selection.",
      "Added dataset validation, GPU-resource cleanup, and automated JavaScript unit tests running in GitHub Actions.",
    ],
    outcomes: [
      "A working public demo with four selectable volatility scenarios, camera controls, and point inspection.",
      "Automated test checks and documented rendering decisions.",
      "A 3D view of strike prices, expiration dates, and implied-volatility values.",
    ],
    caveat: "This project uses synthetic educational datasets, not live options-market quotes or trading signals.",
  },
  {
    slug: "caida-internet-measurement",
    title: "CAIDA — Internet Measurement & RPKI Analysis",
    shortTitle: "CAIDA Network Analysis",
    eyebrow: "DATA SYSTEMS / INTERNET ROUTING",
    year: "2026",
    category: "Data & systems",
    also: ["Security", "Software"],
    summary: "Python tools that combine ASN rankings, BGP prefix data, and RPKI authorizations into country-level reports.",
    metric: "Python | APIs | Radix trees",
    tags: ["Python", "GraphQL", "RPKI", "Algorithms"],
    github: "https://github.com/riship21/nids-country-reports",
    challenge: "Internet measurement data lives across multiple services and formats. Comparing autonomous systems within a country with routing-security evidence requires careful data collection and prefix matching.",
    approach: [
      "Integrated CAIDA ASRank, IHR Hegemony, RIPEstat and RPKI data sources through public APIs and archived snapshots.",
      "Implemented GraphQL pagination, ASN de-duplication and radix-tree lookups for covering IP-prefix authorizations.",
      "Added mocked offline unit tests and a GitHub Actions workflow for reproducible checks.",
    ],
    outcomes: [
      "Country-level reports with ASN rankings, hegemony measures and RPKI classifications.",
      "Automated checks for pagination, validation rules and report calculations.",
      "Two command-line analysis workflows with setup instructions and documented data sources.",
    ],
    caveat: "Developed during the CAIDA ESCALATE training program. HPC training was part of the program; this Python workflow is not claimed to run on the Expanse supercomputer or represent an official CAIDA software release.",
  },
  {
    slug: "extension-security",
    title: "Browser Extension Permission Analyzer",
    shortTitle: "Permission Analyzer",
    eyebrow: "SECURITY / DEVELOPER TOOLING",
    year: "2026",
    category: "Security",
    also: ["Software"],
    summary: "A Python tool that compares declared browser extension permissions with API usage found in source code.",
    metric: "Python | Static analysis",
    tags: ["Python", "Security", "Static analysis", "Tests"],
    github: "https://github.com/Daniel20152015/COSC569_BrowserExtensionChecker_Team8",
    challenge: "Browser extension permission prompts can be difficult to understand, and declaring a permission does not automatically mean an extension uses it in every code path.",
    approach: [
      "Contributed the access analyzer, permission-comparison reporting and review rules in a team project.",
      "Tracked evidence of sensitive Chrome API and DOM access while preserving the distinction between an observation and a security verdict.",
      "Added regression tests and handling for incomplete source parsing to avoid misleading conclusions.",
    ],
    outcomes: [
      "Structured reports that help reviewers investigate potentially sensitive access patterns.",
      "Explicit uncertainty handling, rather than guessing when analysis is incomplete.",
      "Tests covering access rules and reporting behavior.",
    ],
    caveat: "This is a static heuristic analysis tool created with teammates. Findings are review indicators, not proof of malicious behavior.",
  },
  {
    slug: "gait-recognition",
    title: "Frame-Efficient Gait Recognition",
    shortTitle: "Gait Recognition",
    eyebrow: "RESEARCH / COMPUTER VISION",
    year: "2026",
    category: "Research",
    also: ["Data & systems"],
    summary: "A study comparing frame-selection methods for gait recognition when processing is limited to 15 frames.",
    metric: "87.45% Rank-1 accuracy | 15-frame test",
    tags: ["Python", "PyTorch", "OpenGait", "Evaluation"],
    github: "https://github.com/riship21/gait-recognition-project3",
    challenge: "Gait recognition models can lose accuracy when only a small number of frames is available. The question was whether selecting more informative frames helps without retraining the model.",
    approach: [
      "Compared first-N, uniform, diversity, quality and combined frame-selection methods with a frozen GaitPart model.",
      "Designed controlled corruption experiments and measured computation time separately from model inference.",
      "Documented the limits of adaptive quality weighting when damaged silhouettes dominate the sequence.",
    ],
    outcomes: [
      "In a clean, 15-frame normal-walking evaluation, combined selection reached 87.45% Rank-1 accuracy versus 63.99% for first-N selection.",
      "Reproducible configurations, benchmark tables, experimental figures and automated tests.",
      "A documented failure case showing that adaptive quality weighting struggled under severe corruption.",
    ],
    caveat: "The accuracy comparison applies to a specific clean 15-frame normal-walking protocol, not every condition or deployment setting.",
  },
  {
    slug: "llm-testing-research",
    title: "LLM vs. Human Unit Tests",
    shortTitle: "LLM Unit Testing Research",
    eyebrow: "RESEARCH / SOFTWARE QUALITY",
    year: "2026",
    category: "Research",
    also: ["Software", "Security"],
    summary: "A co-authored study measuring fault detection and code coverage in AI-generated and existing Python unit tests.",
    metric: "arXiv preprint | 2026",
    tags: ["Python", "Testing", "LLMs", "Research"],
    github: "https://github.com/riship21/540-LLM-generated-vs-human-tests",
    paper: "https://arxiv.org/abs/2606.08588",
    challenge: "The study asked whether AI-generated tests could detect known Python bugs and how their coverage compared with existing tests.",
    approach: [
      "Worked on a team study using historical Python defects and open-source function-level comparisons.",
      "Compared fault detection, coverage and test structure across existing tests and context-assisted LLM-generated tests.",
      "Documented the experimental conditions and the limits of the comparison.",
    ],
    outcomes: [
      "Published a research preprint with methodology, measurements and discussion of software-testing quality.",
      "Results showing differences between coverage and real fault detection for the study samples.",
      "Supporting scripts, artifacts and result visualizations in a public research repository.",
    ],
    caveat: "The LLM and human baselines did not receive identical context. This research does not establish that AI generally outperforms equally informed human testers.",
  },
];

export const categories: Category[] = ["All", "Software", "Data & systems", "Research", "Security"];

export const experience = [
  {
    role: "Graduate Teaching Assistant",
    place: "University of Tennessee, Knoxville",
    year: "2026 — Present",
    description: "Reviewed Java programming assignments for code correctness and provided feedback to students.",
  },
  {
    role: "Internet Measurement & HPC Participant",
    place: "CAIDA | UC San Diego",
    year: "Summer 2026",
    description: "Built Python routing-analysis tools and completed HPC training through the ESCALATE program.",
  },
  {
    role: "Data Research & Analytics Assistant",
    place: "University of Tennessee, Knoxville",
    year: "2025 — 2026",
    description: "Cleaned and validated research data, then prepared analysis and reports with Python and Power BI.",
  },
  {
    role: "Software Security Engineer",
    place: "Security operations",
    year: "2024 — 2025",
    description: "Investigated security alerts with Splunk and AlienVault SIEM and analyzed incident data with Python and SQL.",
  },
  {
    role: "Full-Stack Developer Intern",
    place: "Sports Excitement",
    year: "2023",
    description: "Developed MERN features for a student–mentor platform and worked on backend API performance.",
  },
];
