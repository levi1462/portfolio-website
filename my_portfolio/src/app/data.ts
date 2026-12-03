// All site content lives here so the page components stay purely presentational.

export const profile = {
  name: "Levi Mickelson",
  title: "Senior Full-Stack Developer",
  location: "Westport, CT",
  email: "levimickelson6@gmail.com",
  github: "https://github.com/levi1462",
  githubLabel: "github.com/levi1462",
  linkedin: "https://www.linkedin.com/in/levi-mickelson",
  linkedinLabel: "linkedin.com/in/levi-mickelson",
  resume: "/api/view-cv",
};

export const stats = [
  { value: "75,000+", label: "athletes on the platforms I lead" },
  { value: "5", label: "connected products in production" },
  { value: "80,000+", label: "credit-union members served at CFCU" },
  { value: "4 yrs", label: "shipping production software" },
];

export const marquee = [
  "TypeScript",
  "React",
  "Node.js",
  ".NET",
  "Stripe",
  "RevenueCat",
  "SQL Server",
  "PostgreSQL",
  "Azure",
  "Docker",
  "Kubernetes",
  "Next.js",
  "Prisma",
  "OpenAI",
  "MediaPipe",
  "Capacitor",
  "Spring Boot",
  "Firebase",
];

export interface Role {
  title: string;
  dates: string;
  highlights: string[];
  more?: string[];
  stack?: string[];
}

export interface Company {
  company: string;
  location: string;
  roles: Role[];
}

export const experience: Company[] = [
  {
    company: "Golf PDI / Junior Golf Hub",
    location: "Ridgefield, CT",
    roles: [
      {
        title: "Senior Full-Stack Developer",
        dates: "Feb 2026 – Present",
        highlights: [
          "Lead full-stack development across five connected products (Golf PDI, Junior Golf Hub, JGH Pro, DataEncoder, Hub Instructor) serving 75,000+ athletes, shipping features from database schema and APIs through web and mobile UI.",
          "Drive technical planning and architecture decisions and review pull requests across all five codebases.",
          "Designed and launched JGH Pro, a college-recruiting product built with React and .NET, with tournament and college finders, player-fit comparisons, player profiles and tournament leaderboards.",
          "Migrated the JGH admin app from an embedded legacy Angular/.NET frontend to a standalone React app, and moved JGH subscriptions from an OAuth-based setup to Stripe and RevenueCat.",
          "Leading platform integrations with a junior golf tour, starting with registration endpoints that create or link athlete accounts across the JGH and PDI platforms.",
          "Built computer-vision movement screening that uses in-browser MediaPipe pose estimation to score physical tests (deep squat, ASLR, supine bridge) from a live camera, plus a swing-video analysis lab and a coach tool for tuning scoring rules.",
          "Own CI/CD and releases across Dev, UAT and Production: Dockerized Node services deployed through Azure Pipelines to Azure Container Registry and Web Apps or to Railway, with React/Vite frontends on Azure and Vercel.",
          "Integrated third-party platforms including Arccos (OAuth), HubSpot CRM, BlueGolf and WAGR/JGS/AGA rankings, and built embeddable leaderboards, a coach locator and an API-key launch flow for partners such as Her Golf.",
          "Localized the full platform into Spanish and German across UI, emails, push notifications, generated audio and assessment content.",
        ],
        more: [
          "Built event management end to end: event creation, registration by code, time slots, assessment groups, live-scoring leaderboards and a coach activity feed.",
          "Ship iOS and Android apps with Capacitor alongside the web apps.",
          "Built translation import/export and coverage tooling to keep the Spanish and German localization complete as features ship.",
          "Movement-screen sessions store pose landmark data for later analysis.",
          "Also integrated Firebase, Stay22 and weather APIs, and built an iframe-embeddable PDI Snapshot for partner sites.",
        ],
        stack: ["React", "TypeScript", "Node.js", ".NET", "SQL Server", "Azure", "Docker", "Capacitor", "MediaPipe"],
      },
      {
        title: "Full-Stack Developer",
        dates: "Dec 2024 – Feb 2026",
        highlights: [
          "Served as primary backend developer for PDI and JGH, building Node.js/Express APIs with Prisma, SQL Server and stored procedures, and took ownership of the JGH .NET (C#) backend after the lead backend developer left.",
          "Implemented Stripe subscriptions for individuals and organizations (seat-based billing, promo codes, renewals, secured webhooks) and RevenueCat in-app purchases, tested end to end with Cypress and Stripe test clocks.",
          "Built AI features with OpenAI and n8n: a streaming AI golf-coach chatbot, personalized practice plans generated from assessment trends, and text-to-speech audio guidance.",
          "Engineered Firebase Cloud Messaging push notifications (scheduled, broadcast and per-user) with Socket.io real-time updates.",
          "Led the backend for a JGH coach-experience redesign, including an athlete recommendation system and rankings aggregated from external sources; refactored legacy vendor code and fixed production performance issues.",
          "Built React, TypeScript and Redux (RTK Query) interfaces and migrated legacy JavaScript components to TypeScript.",
        ],
        more: [
          "Built paginated admin analytics and stats dashboards backed by SQL Server stored procedures.",
          "Designed the billing data model, including payment-method updates and the webhook handling for both Stripe and RevenueCat.",
          "Ran database schema migrations and stored-procedure optimization to improve performance and reliability.",
          "Managed backend CI/CD in Azure DevOps across Dev, UAT and Production.",
          "On the JGH .NET backend, maintained C# APIs, Angular integrations, SQL Server schemas and stored procedures, adding new endpoints and tables for the coach redesign.",
          "Worked with product and design to turn requirements into backend services and reusable React components, hooks and state-driven UI.",
        ],
        stack: ["Node.js", "Express", "Prisma", "C#", "Stripe", "RevenueCat", "OpenAI", "Firebase", "Cypress"],
      },
    ],
  },
  {
    company: "CFCU Community Credit Union",
    location: "Ithaca, NY",
    roles: [
      {
        title: "Application Developer",
        dates: "Jan 2023 – Dec 2024",
        highlights: [
          "Played a key role in moving CFCU’s 80,000+ members to a new digital banking platform by building full-stack applications and taking them to production.",
          "Built frontend features including an ATM locator, single sign-on with third-party fintech services and check image display using React, JavaScript, HTML and CSS.",
          "Developed REST and SOAP APIs in Java and Spring Boot, containerized with Docker, integrating encryption and third-party APIs to strengthen data security.",
        ],
        more: [
          "Used the platform’s administration tools to manage and update CFCU’s digital banking experience.",
        ],
        stack: ["React", "JavaScript", "Java", "Spring Boot", "REST", "SOAP", "Docker"],
      },
      {
        title: "Software Engineering Intern",
        dates: "Summer 2022",
        highlights: [
          "Created a full-stack social event platform where employees could discover and register for CFCU-hosted events.",
        ],
        more: [
          "Built the frontend in JavaScript, HTML and CSS: registering and unregistering for events, tracking involvement stats and viewing leaderboards.",
          "Built admin tools for creating and managing events, updating user details and exporting data.",
          "Designed a REST API with Java, Spring Boot and MongoDB to back the app.",
        ],
        stack: ["JavaScript", "Java", "Spring Boot", "MongoDB"],
      },
    ],
  },
  {
    company: "Healthix",
    location: "New York, NY",
    roles: [
      {
        title: "Software Engineering Intern",
        dates: "Summer 2021",
        highlights: [
          "Developed a Java web service that converts PDFs to text documents for easier patient data analysis.",
        ],
        more: [
          "Deployed with Apache Tomcat and Spring Boot, and tracked metrics with SQL Server and an H2 database.",
        ],
        stack: ["Java", "Spring Boot", "Tomcat", "SQL Server"],
      },
    ],
  },
];

export interface Work {
  title: string;
  context: string;
  summary: string;
  points: string[];
  stack: string[];
  link?: { href: string; label: string };
  featured?: boolean;
}

export const work: Work[] = [
  {
    title: "Subscription billing platform",
    context: "Golf PDI · Junior Golf Hub",
    summary:
      "Billing for individuals and organizations across web and mobile, from the data model to the webhooks.",
    points: [
      "Stripe subscriptions with seat-based org billing, promo codes, renewals and payment-method updates",
      "RevenueCat webhooks for iOS and Android in-app purchases, with the billing data model behind both",
      "Migrated JGH off a legacy OAuth-based setup onto Stripe and RevenueCat",
      "Secured webhooks, tested end to end with Cypress and Stripe test clocks",
    ],
    stack: ["Node.js", "Prisma", "SQL Server", "Stripe", "RevenueCat", "Cypress"],
    featured: true,
  },
  {
    title: "Digital banking platform",
    context: "CFCU Community Credit Union",
    summary:
      "Features for a new digital banking platform used by 80,000+ members.",
    points: [
      "SSO into third-party fintech services, an ATM locator and check image display",
      "Java and Spring Boot REST/SOAP APIs with encryption, shipped in Docker",
    ],
    stack: ["React", "Java", "Spring Boot", "Docker"],
    link: { href: "https://www.mycfcu.com/", label: "mycfcu.com" },
  },
  {
    title: "JGH Pro",
    context: "Junior Golf Hub",
    summary:
      "A college-recruiting product for junior golf that I designed and launched.",
    points: [
      "Tournament and college finders, player-fit comparisons and player profiles",
      "Tournament leaderboards, on a React frontend and .NET backend",
    ],
    stack: ["React", ".NET", "C#", "SQL Server"],
  },
  {
    title: "Computer-vision movement screening",
    context: "Golf PDI",
    summary:
      "Scores physical screening tests from a live camera, entirely in the browser.",
    points: [
      "MediaPipe pose estimation scores deep squat, ASLR and supine bridge tests",
      "Stores landmark data, plus a coach tool for tuning scoring rules and a swing-video lab",
    ],
    stack: ["MediaPipe", "React", "TypeScript"],
  },
  {
    title: "AI golf coach",
    context: "Golf PDI",
    summary:
      "Coaching features built on each athlete’s own performance data.",
    points: [
      "Streaming chatbot that answers questions and assigns personalized drills",
      "Auto-generated practice plans and text-to-speech guidance during assessments",
    ],
    stack: ["OpenAI", "n8n", "Node.js", "React"],
    link: { href: "https://golfpdi.com/", label: "golfpdi.com" },
  },
];

export interface SideProject {
  title: string;
  when: string;
  summary: string;
  stack: string[];
  link?: { href: string; label: string };
}

export const sideProjects: SideProject[] = [
  {
    title: "Stock price prediction with RNNs",
    when: "2023",
    summary:
      "Reproduced and extended a deep-learning stock prediction paper on S&P 500 and Apple data, adding volume, EMA and VWAP features and a bidirectional LSTM variant.",
    stack: ["Python", "PyTorch", "NumPy", "Pandas"],
  },
  {
    title: "Kubernetes chaos engineering",
    when: "2023",
    summary:
      "Containerized a live chat app, deployed it to Kubernetes on GCP and used Chaos Mesh to inject latency, memory limits and pod kills to test fault tolerance.",
    stack: ["Kubernetes", "GCP", "Docker", "Flask", "MongoDB"],
  },
  {
    title: "Multi-threaded proxy & web server",
    when: "2023",
    summary:
      "A Python socket proxy and web server with response caching and graceful thread shutdown for clean TCP connection closes.",
    stack: ["Python", "Sockets", "Threading"],
  },
  {
    title: "This site",
    when: "2026",
    summary: "A single-page portfolio with light and dark themes.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: {
      href: "https://github.com/levi1462/portfolio-website",
      label: "Source",
    },
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#", "Java", "Python", "SQL"] },
  { group: "Backend", items: ["Node.js", "Express", ".NET", "Spring Boot", "REST APIs", "Prisma", "Socket.io"] },
  { group: "Frontend & mobile", items: ["React", "Next.js", "Angular", "Redux / RTK Query", "Vite", "Capacitor", "Tailwind"] },
  { group: "Data", items: ["SQL Server", "PostgreSQL", "MongoDB", "Firebase", "Supabase"] },
  { group: "Cloud & DevOps", items: ["Azure DevOps", "Azure Container Registry", "Azure Web Apps", "Docker", "Kubernetes", "Vercel", "Railway", "GCP"] },
  { group: "AI & integrations", items: ["OpenAI", "n8n", "MediaPipe", "Stripe", "RevenueCat", "Auth0", "HubSpot"] },
  { group: "Testing", items: ["Cypress"] },
];

export const education = {
  school: "Binghamton University, SUNY",
  college: "Thomas J. Watson College of Engineering and Applied Science",
  degree: "B.S. Computer Science",
  date: "May 2023",
  notes: ["GPA 3.49 / 4.00", "Dean’s List: Fall 2019, Spring 2020, Spring 2021"],
};

export const certificate = {
  name: "Docker Foundations Professional Certificate",
  issuer: "LinkedIn & Docker",
  date: "August 2024",
};
