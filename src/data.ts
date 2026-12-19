// Page content. Edit here; layout lives in App.tsx.

export const PROJECTS = [
  { org: "Pelindo Solusi Digital", when: "Jul 2024 – Present", items: [
    { name: "Super Depo System", what: "Manages container flow in and out of port depots, so operations can see what is where.", stack: ".NET Framework" },
    { name: "Pelra System", what: "Documents small vessel movements and cargo handling, with logging.", stack: ".NET Framework" },
    { name: "IHUB Integration Platform", what: "The gateway that passes JSON between internal systems and SAP.", stack: "ASP.NET Core 3" },
    { name: "Integrator System", what: "Converts XML messages to JSON so legacy systems can talk to modern ones.", stack: ".NET Framework" },
    { name: "FUEL System", what: "Fuel (BBM) request workflows and reporting, integrated into port operations.", stack: "CodeIgniter 2" },
    { name: "FUEL Mobile App", what: "Lets port staff manage fuel operations remotely from their phones.", stack: "Flutter" },
    { name: "PFUEL .NET Migration", what: "Moves the PFUEL web system from CodeIgniter 2 to a .NET backend, with a rewritten frontend.", stack: ".NET, React" },
    { name: "PFUEL Mobile Redesign", what: "A rebuilt interface for the fuel app that port staff use in the field.", stack: "Flutter" },
    { name: "Income Financial Application", what: "Corporate lending for Pelindo Group and non-Pelindo companies: submission, approval and financial reports.", stack: "Fullstack web application" },
  ] },
  { org: "PT Tunas Kreasi Digital", when: "Dec 2022 – Apr 2024", items: [
    { name: "Woogigs", what: "The company's main point-of-sale product.", stack: "Java Android, Node.js, PHP" },
    { name: "POS for Quipster", what: "Handles sales, stock and reporting.", stack: "Java Android, CodeIgniter 3, Node.js" },
    { name: "POS backoffice", what: "The web backoffice that supports both Woogigs and the Quipster POS.", stack: "PHP, Node.js" },
    { name: "POS for a Bali travel startup", what: "Manages travel agent transactions.", stack: "Java Android, Node.js" },
    { name: "Customer loyalty website", what: "Rewards customers with points and vouchers.", stack: "Flutter web" },
    { name: "Wooblazz CRM", what: "Tracks sales team performance and attendance.", stack: "Flutter" },
  ] },
  { org: "PT Indra Jaya Swastika", when: "Sep 2021 – Nov 2022", items: [
    { name: "Leave, permission and overtime", what: "Employee requests and approvals, integrated with PayBiz and SAP HR.", stack: "Web application" },
    { name: "Container monitoring", what: "Real-time container status for depot operations, synchronized with SAP.", stack: "Web application" },
    { name: "Gate in/out reporting", what: "Employee and visitor movement from Hikvision access control, with security reports.", stack: "Web application, Hikvision" },
  ] },
  { org: "Internship and studies", when: "2021 – 2025", items: [
    { name: "HR attendance application", what: "Internship at PT Jayamas Medica Industri. Reads fingerprint machines, flags missing records and takes leave and overtime requests.", stack: "CodeIgniter, MySQL" },
    { name: "HR system with payroll", what: "Final project, Institut Teknologi Adhi Tama Surabaya. Adds off-site check-in by location and automatic salary calculation.", stack: "CodeIgniter, MySQL" },
    { name: "Attendance and leave management", what: "Final project, Universitas Airlangga. Processes fingerprint data and detects incomplete attendance.", stack: "CodeIgniter, MySQL" },
  ] },
];

export const JOBS = [
  {
    role: "Developer", org: "Pelindo Solusi Digital", when: "Jul 2024 – Present",
    what: "Mission-critical port logistics: fuel, port traffic, container tracking, and the messaging between SAP, PTOS, PKK, TPS and TTL.",
    points: [
      "Error handling and performance work that keeps applications stable in production.",
      "System architecture and folder structures planned for long-term maintenance, with documentation for the developers who come next.",
    ],
  },
  {
    role: "Fullstack Engineer", org: "PT Tunas Kreasi Digital", when: "Dec 2022 – Apr 2024",
    what: "Startup products across web and mobile: point of sale, customer loyalty and CRM.",
    points: [
      "Reduced frequent force-close crashes on Android by optimizing memory use and error handling.",
      "Set up CI/CD pipelines on AWS and unit tests for the POS business logic.",
      "Shortened onboarding for new developers with clean architecture and documentation.",
    ],
  },
  {
    role: "Programmer and App Analyst", org: "PT Indra Jaya Swastika", when: "Sep 2021 – Nov 2022",
    what: "In-house web systems designed and built from scratch, then deployed on an on-premises Ubuntu server.",
    points: [
      "Connected operational data with SAP and Hikvision access control devices.",
      "Used unit testing and manual validation to reduce production bugs.",
    ],
  },
  {
    role: "Intern", org: "PT Jayamas Medica Industri", when: "Jan 2021 – Apr 2021",
    what: "A web-based HR application that automated attendance tracking. CodeIgniter and MySQL.",
    points: [
      "Collected raw data from fingerprint machines and flagged incomplete or missing records.",
      "Added leave and overtime requests for employees.",
    ],
  },
];

export const SKILLS = [
  ["Languages", "JavaScript, TypeScript, PHP, Java, Dart, C#, SQL"],
  ["Backend", "Node.js, Express.js, Laravel, CodeIgniter, ASP.NET Core, .NET Framework"],
  ["Frontend and mobile", "React, Flutter, Java Android Native"],
  ["Databases", "PostgreSQL, MySQL, Oracle"],
  ["DevOps and cloud", "Docker, AWS, GitHub CI/CD, Linux (Ubuntu)"],
  ["Integration", "SAP, REST API, XML/JSON conversion, Hikvision, PTOS, TPS, TTL"],
  ["Practices", "Agile, unit testing, clean architecture, technical documentation"],
];

export const EDUCATION = [
  { title: "Bachelor's degree, Information Systems", school: "Institut Teknologi Adhi Tama Surabaya, 2025", project: "Final project: HR system with payroll." },
  { title: "Diploma, Information Systems", school: "Universitas Airlangga, 2021", project: "Final project: attendance and leave management system." },
];

export const CERTS = [
  { group: "HackerRank, by role", items: [
    { name: "Frontend Developer (React)", when: "Apr 2026", url: "https://www.hackerrank.com/certificates/d30800cd470c" },
    { name: "Software Engineer", when: "Jul 2025", url: "https://www.hackerrank.com/certificates/932bfa8d8cf9" },
    { name: "Software Engineer Intern", when: "Oct 2026", url: "https://www.hackerrank.com/certificates/ea338ae2aef1" },
  ] },
  { group: "CodinGame, problem solving", items: [
    { name: "TypeScript", when: "Oct 2026", url: "https://www.codingame.com/certification/EJgMQvHOmguWA0JoDDEeHQ" },
    { name: "JavaScript", when: "Oct 2026", url: "https://www.codingame.com/certification/wYfvPbT9ly9FwIcyKXRvbw" },
    { name: "Python 3", when: "Oct 2026", url: "https://www.codingame.com/certification/v9DR0X0l3tPG7IRb35zP5A" },
    { name: "PHP", when: "Oct 2026", url: "https://www.codingame.com/certification/ZI9Hiy_5X7yB2dnO8aylcg" },
    { name: "Java", when: "Oct 2026", url: "https://www.codingame.com/certification/qV5AmBJ_RQauJK-xCksQWQ" },
  ] },
  { group: "HackerRank, by skill", items: [
    { name: "SQL (Advanced)", when: "Jul 2025", url: "https://www.hackerrank.com/certificates/c8f2e0fbf868" },
    { name: "SQL (Intermediate)", when: "Aug 2026", url: "https://www.hackerrank.com/certificates/70df28b08565" },
    { name: "Problem Solving (Intermediate)", when: "Apr 2026", url: "https://www.hackerrank.com/certificates/d5fe90e6f305" },
    { name: "Node.js (Intermediate)", when: "Apr 2026", url: "https://www.hackerrank.com/certificates/2222c007ff85" },
    { name: "REST API (Intermediate)", when: "Jul 2025", url: "https://www.hackerrank.com/certificates/6e8edef7f479" },
    { name: "JavaScript (Intermediate)", when: "Jul 2025", url: "https://www.hackerrank.com/certificates/09574583728f" },
    { name: "Angular (Intermediate)", when: "Oct 2026", url: "https://www.hackerrank.com/certificates/06aaf133fab4" },
    { name: "Go (Intermediate)", when: "Oct 2026", url: "https://www.hackerrank.com/certificates/3c4a2f577b50" },
    { name: "C# (Basic)", when: "Aug 2025", url: "https://www.hackerrank.com/certificates/1c418b3f5e9f" },
    { name: "React (Basic)", when: "Oct 2026", url: "https://www.hackerrank.com/certificates/85b70586583d" },
    { name: "Java (Basic)", when: "Aug 2026", url: "https://www.hackerrank.com/certificates/8e94ddf506c4" },
    { name: "Python (Basic)", when: "Aug 2026", url: "https://www.hackerrank.com/certificates/9025f3be454d" },
    { name: "Go (Basic)", when: "Aug 2026", url: "https://www.hackerrank.com/certificates/5093f401042b" },
    { name: "SQL (Basic)", when: "May 2026", url: "https://www.hackerrank.com/certificates/3037801470cd" },
    { name: "JavaScript (Basic)", when: "Apr 2026", url: "https://www.hackerrank.com/certificates/4c575a03bd65" },
    { name: "Problem Solving (Basic)", when: "Jul 2025", url: "https://www.hackerrank.com/certificates/414d8c3f79a6" },
  ] },
];

// Hero container yard, in SVG units. `ribs` = corrugation lines right of the label.
// Containers with a `lang` open that code sample.
export const BOXES: { x: number; y: number; fill: string; name: string; ribs: number; lang?: string }[] = [
  { x: -12, y: 326, fill: 'var(--box-dark)', name: "SQL", ribs: 12, lang: 'sql' },
  { x: -12, y: 265, fill: '#9DB2BC', name: "Oracle", ribs: 8 },
  { x: -12, y: 204, fill: '#1C5A80', name: "MySQL", ribs: 10 },
  { x: 174, y: 326, fill: '#1C5A80', name: "PostgreSQL", ribs: 3 },
  { x: 174, y: 265, fill: 'var(--box-white)', name: "PHP", ribs: 12, lang: 'php' },
  { x: 174, y: 204, fill: 'var(--box-dark)', name: "CodeIgniter", ribs: 2 },
  { x: 360, y: 326, fill: '#9DB2BC', name: "Laravel", ribs: 7 },
  { x: 360, y: 265, fill: '#1C5A80', name: "Java", ribs: 11, lang: 'java' },
  { x: 584, y: 326, fill: 'var(--box-dark)', name: "Dart", ribs: 11, lang: 'dart' },
  { x: 584, y: 265, fill: 'var(--box-white)', name: "React", ribs: 10 },
  { x: 808, y: 326, fill: '#1C5A80', name: ".NET Framework", ribs: 0, lang: 'csharp' },
  { x: 808, y: 265, fill: 'var(--box-dark)', name: "ASP.NET Core", ribs: 0, lang: 'csharp' },
  { x: 808, y: 204, fill: 'var(--box-white)', name: "C#", ribs: 14, lang: 'csharp' },
  { x: 994, y: 326, fill: 'var(--box-white)', name: "SAP", ribs: 12 },
  { x: 994, y: 265, fill: '#1C5A80', name: "Node.js", ribs: 7 },
  { x: 994, y: 204, fill: '#9DB2BC', name: "TypeScript", ribs: 3, lang: 'typescript' },
  { x: 994, y: 143, fill: 'var(--box-dark)', name: "JavaScript", ribs: 3, lang: 'javascript' },
  { x: 1180, y: 326, fill: 'var(--box-dark)', name: "Docker", ribs: 8 },
  { x: 1180, y: 265, fill: 'var(--box-white)', name: "AWS", ribs: 12 },
  { x: 1366, y: 326, fill: '#1C5A80', name: "", ribs: 18 },
];
