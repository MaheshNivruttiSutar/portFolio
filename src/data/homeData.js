export const profile = {
  initials: "MS",
  name: "Mahesh Nivrutti Sutar",
  title: "Senior Software Engineer I",
  location: "Hyderabad, India",
  phone: "+91-9637811336",
  learning: "Full-stack product work",
  bio: "Senior Software Engineer in Celigo R&D Engineering — internal transfer from Senior Software QA Engineer I. I spent years automating and validating cloud integrations with Playwright and WebdriverIO; now I own building features end-to-end, using that systems depth (and AI-assisted tooling) to ship reliable product work faster.",
  social: {
    github: "https://github.com/MaheshNivruttiSutar",
    linkedin: "https://linkedin.com/in/mahesh-sutar",
    email: "mailto:maheshsutarqatester@gmail.com",
  },
};

export const education = {
  degree: "Bachelor of Engineering in Mechanical Engineering",
  institution: "Shivaji University, Kolhapur, Maharashtra",
  startDate: "Aug 2016",
  endDate: "Jun 2020",
  grade: "78.25%",
};

/** Tools that should read first — your hiring signal in ~3 seconds. */
export const primarySkills = [
  "Playwright",
  "WebdriverIO",
  "TypeScript",
  "Selenium",
  "API Testing",
  "CI/CD",
];

export const skillGroups = [
  {
    category: "Automation",
    skills: ["JavaScript", "TypeScript", "Selenium", "WebdriverIO", "Playwright", "Mocha"],
  },
  {
    category: "AI & GenAI Tools",
    skills: [
      "ChatGPT",
      "GitHub Copilot",
      "Cursor",
      "AI-assisted test case generation",
      "Prompt engineering",
    ],
  },
  {
    category: "API & UI Testing",
    skills: ["Postman", "JMeter", "JIRA", "TestRail", "Zephyr"],
  },
  {
    category: "CI/CD & Infrastructure",
    skills: ["Jenkins", "GitHub Actions", "ArgoCD", "SQL", "MongoDB", "Snowflake"],
  },
  {
    category: "Monitoring & Tools",
    skills: ["Splunk", "LogRocket", "New Relic", "ReportPortal", "Google Sheets", "Excel"],
  },
];

export const experiences = [
  {
    id: 5,
    company: "CELIGO",
    role: "Senior Software Engineer I",
    location: "Hyderabad, India",
    startDate: "Jul 2026",
    endDate: null,
    highlights: [
      "Internal transfer into R&D Engineering (effective 13 Jul 2026) from Senior Software QA Engineer I — same level, engineering track.",
      "Applying deep product and integration knowledge from years of QA automation to own feature work end-to-end in Engineering.",
      "Continuing to use AI-assisted workflows (Cursor, Copilot) to move faster from design discussions to working code.",
    ],
  },
  {
    id: 1,
    company: "CELIGO",
    role: "Senior Software QA Engineer I",
    location: "Hyderabad, India",
    startDate: "Mar 2026",
    endDate: "Jun 2026",
    highlights: [
      "Driving an automation-first QA strategy using Playwright and WebdriverIO to maintain high automation coverage and stable regression pipelines.",
      "Applying AI-assisted testing using Cursor for test case generation, impact analysis, and predictive bug detection.",
      "Adopting shift-left testing by designing test scenarios during technical design discussions.",
      "Performing deep impact analysis and root cause debugging across backend workflows and integration layers.",
      "Contributing actively in sprint planning, defect triaging, and cross-functional discussions to strengthen test coverage.",
      "Monitoring production features and identifying quality gaps to improve automation coverage.",
    ],
  },
  {
    id: 2,
    company: "CELIGO",
    role: "Software QA Engineer II",
    location: "Hyderabad, India",
    startDate: "Mar 2024",
    endDate: "Feb 2026",
    highlights: [
      "Led QA efforts for new features and integrations, ensuring product stability and faster release cycles.",
      "Designed and executed comprehensive testing strategies including functional, regression, UI, API, and integration testing.",
      "Developed and maintained automated test frameworks using Playwright, Selenium, and WebdriverIO to improve regression testing efficiency.",
      "Leveraged AI-assisted tools (Cursor, ChatGPT, GitHub Copilot) to accelerate test case creation, refactor automation scripts, and debug complex issues.",
      "Implemented REST API testing and automation to validate backend services and integration endpoints.",
      "Utilized ReportPortal to monitor Playwright test suites and create dashboards for automation validation.",
      "Managed defects and test execution using JIRA, ensuring timely bug resolution and clear defect documentation.",
    ],
  },
  {
    id: 3,
    company: "CELIGO",
    role: "Software QA Engineer I",
    location: "Hyderabad, India",
    startDate: "Aug 2022",
    endDate: "Feb 2024",
    highlights: [
      "Executed manual and automated testing across functional, regression, and integration scenarios.",
      "Developed and maintained automation scripts using Selenium and Playwright, increasing regression coverage.",
      "Collaborated with developers to identify root causes of defects and validate fixes across multiple environments.",
      "Managed test cases and bug tracking using JIRA and TestRail to ensure traceability.",
      "Participated in Agile ceremonies including sprint planning, stand-ups, and retrospectives.",
      "Reviewed automation pull requests and provided feedback to improve code quality.",
    ],
  },
  {
    id: 4,
    company: "CELIGO",
    role: "Software QA Intern",
    location: "Hyderabad, India",
    startDate: "Feb 2022",
    endDate: "Aug 2022",
    highlights: [
      "Conducted manual testing and reported defects using JIRA and TestRail.",
      "Assisted in developing automation scripts using Selenium and WebdriverIO.",
      "Performed regression testing to verify bug fixes and ensure software stability.",
      "Collaborated with developers to understand feature implementation and testing requirements.",
      "Recognized for outstanding contribution during a test automation hackathon.",
    ],
  },
];

export const projects = [
  {
    id: 4,
    name: "WatchLog",
    category: "Full-Stack · Personal Project",
    summary:
      "Personal movie & book watchlist with real session-based auth (not fake localStorage login).",
    metrics: [],
    highlights: [
      "Search movies (TMDB) and books, then save a personal watchlist behind protected routes.",
      "Sign up, log in, and log out with HttpOnly session cookies; passwords hashed with bcrypt in MongoDB.",
      "English + Hindi i18n and light/dark theme on a React + TypeScript + Vite frontend (TanStack Query, Tailwind).",
      "Split deploy: Vite frontend on Vercel, Express API + MongoDB Atlas on Render — production browser traffic hits same-origin /api/* on Vercel, rewritten to Render so session cookies stay first-party.",
      "Built in stages: client watchlist + search → auth moved from client storage to Express sessions → Render API + Vercel rewrite for production signup/login.",
    ],
    image: null,
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Express",
      "MongoDB",
      "Session Auth",
      "Vercel",
      "Render",
      "TanStack Query",
      "Tailwind",
      "i18n",
      "Vitest",
    ],
    github: "https://github.com/MaheshNivruttiSutar/watchlog-app",
    liveUrl: "https://watchlog-app.vercel.app",
    ctaLabel: "Live Demo",
  },
  {
    id: 1,
    name: "DND Automation Project",
    category: "Test Automation · 3 months",
    summary:
      "Automated previously restricted backlog test cases with dynamic resource creation, validation, and real-time monitoring.",
    metrics: [
      { label: "Validation", value: "Hours → mins" },
      { label: "Mentored", value: "2 interns" },
    ],
    highlights: [
      "Designed and implemented automation for previously restricted backlog test cases by developing innovative solutions, overcoming prior framework limitations.",
      "Automated DND test cases to enable dynamic resource creation, validation, and monitoring — reducing validation time from hours to minutes.",
      "Mentored 2 interns on automation best practices, providing technical guidance and code review support.",
      "Integrated monitoring mechanisms for real-time tracking of automated cases, improving visibility and debugging efficiency.",
    ],
    image: null,
    tech: ["Playwright", "WebdriverIO", "JavaScript", "ReportPortal"],
    github: null,
    liveUrl: null,
    ctaLabel: "View Details",
  },
  {
    id: 2,
    name: "Zephyr Migration Project",
    category: "Test Management · 10 days",
    summary:
      "Migrated 1,000+ test cases from TestRail to Zephyr with 100% data accuracy using custom automation scripts.",
    metrics: [
      { label: "Migrated", value: "1,000+ cases" },
      { label: "Accuracy", value: "100%" },
    ],
    highlights: [
      "Migrated 1,000+ test cases from TestRail to Zephyr with 100% data accuracy and completeness.",
      "Developed and executed a Google Apps Script to handle test cases with multiple tags, ensuring proper CSV formatting for migration.",
      "Collaborated with team members to resolve migration challenges and ensure a smooth transition.",
      "Verified and organized all migrated cases in Zephyr for improved test management and reporting.",
    ],
    image: null,
    tech: ["Zephyr", "TestRail", "Google Apps Script", "JIRA"],
    github: null,
    liveUrl: null,
    ctaLabel: "View Details",
  },
  {
    id: 3,
    name: "Backlog Automation Project",
    category: "Test Automation · 6 months",
    summary:
      "Spearheaded automation of 6,000+ backlog test cases, reducing manual regression effort by 40%.",
    metrics: [
      { label: "Automated", value: "6,000+ cases" },
      { label: "Manual effort", value: "−40%" },
    ],
    highlights: [
      "Spearheaded the automation of 6,000+ backlog test cases, reducing manual regression effort by 40% and accelerating release readiness.",
      "Automated an average of 20+ test cases per week, consistently contributing to improved test coverage and productivity.",
      "Played a key role in reviewing pull requests, enhancing code quality, and maintaining framework stability.",
      "Developed robust, scalable automation scripts using WebdriverIO with Mocha and TypeScript.",
      "Collaborated with cross-functional teams to integrate automation into CI/CD pipelines and existing workflows.",
    ],
    image: null,
    tech: ["WebdriverIO", "Mocha", "TypeScript", "Jenkins", "GitHub Actions"],
    github: null,
    liveUrl: null,
    ctaLabel: "View Details",
  },
];

export const certifications = [
  {
    id: 1,
    title: "AI Coding Agents with GitHub Copilot and Cursor",
    issuer: "LinkedIn",
    date: "Jun 2025",
    featured: true,
  },
  {
    id: 2,
    title: "Test Tribe QonfX – Future of Testing",
    issuer: "The Test Tribe",
    date: "Apr 2025",
  },
  {
    id: 3,
    title: "Generative AI for Testers",
    issuer: "The Test Tribe",
    date: "Nov 2024",
  },
  {
    id: 4,
    title: "Data Structure & Algorithm: Time Complexity and Space Complexity",
    issuer: "Scaler",
    date: "Nov 2024",
  },
  {
    id: 5,
    title: "Monolithic and Microservice Architecture",
    issuer: "Scaler",
    date: "Nov 2024",
  },
  {
    id: 6,
    title: "Testflix – World's Leading Virtual Software Testing Conference",
    issuer: "The Test Tribe",
    date: "Nov 2024",
  },
  {
    id: 7,
    title: "Understanding TypeScript",
    issuer: "Udemy",
    date: "Aug 2023",
  },
  {
    id: 8,
    title: "API Testing Automation: From Basics to Mastery",
    issuer: "Udemy",
    date: "Apr 2023",
  },
  {
    id: 9,
    title: "Automated Software Testing with WebdriverIO",
    issuer: "Udemy",
    date: "Nov 2022",
  },
];

export const blogs = [
  {
    id: 1,
    slug: "automation-first-qa",
    title: "Building an Automation-First QA Strategy with Playwright",
    excerpt:
      "How shift-left testing and AI-assisted tools improve regression coverage and release confidence.",
    publishedAt: "Jun 2026",
    readTimeMinutes: 6,
    featured: true,
  },
  {
    id: 2,
    slug: "ai-assisted-test-generation",
    title: "Using Cursor and Copilot for Test Case Generation",
    publishedAt: "May 2026",
  },
  {
    id: 3,
    slug: "webdriverio-at-scale",
    title: "Scaling WebdriverIO Automation Across 6,000+ Test Cases",
    publishedAt: "Apr 2026",
  },
];
