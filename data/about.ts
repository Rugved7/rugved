// Content for /about. Edit freely.

export const bio = [
  "I'm Rugved, a software engineer based in Bengaluru. I like the parts of software nobody sees: the gateway in front of everything, the webhook between two companies, the binary that has to just work on someone else's machine.",
  "Today I'm a Project Engineer at Wipro, working on-site at Cisco with the product team: automating and validating Cisco MDS storage-networking switches with Python and Pytest, and chasing switch-level failures down to root cause. Before that, at Openleaf, I built Go and Node.js services and wired up courier and quick-commerce integrations like DTDC, Zepto and Blinkit.",
  "Outside work I build in Go: TermAI, Gotham Gateway and a real-time code review platform. I learn best by building the thing myself and then writing down where it broke.",
];

export type TimelineItem = {
  when: string;
  title: string;
  org: string;
  where?: string;
  kind: "now" | "work" | "education";
  text?: string;
  points?: string[];
  tags?: string[];
};

export const timeline: TimelineItem[] = [
  {
    when: "Mar 2026 — now",
    title: "Project Engineer",
    org: "Wipro Limited",
    where: "client: Cisco Systems · on-site",
    kind: "now",
    text: "Automating and validating Cisco MDS storage-networking switches (NX-OS), alongside Cisco's product team.",
    points: [
      "Wrote 4 Python automation scripts that stress-test SSH session and connection limits, replacing repetitive manual validation",
      "Debug switch-level failures from logs and CLI diagnostics, and report root causes to the development teams",
      "Build and maintain Pytest suites; run feature and regression cycles across NX-OS releases",
    ],
    tags: ["Python", "Pytest", "Bash", "NX-OS"],
  },
  {
    when: "Jan — Mar 2026",
    title: "Backend Development Intern",
    org: "Openleaf Pvt Ltd",
    where: "Mumbai · on-site",
    kind: "work",
    points: [
      "Built REST APIs and backend services in Go (Gin) and Node.js on PostgreSQL, including schema design, indexing and query optimization",
      "Delivered logistics and quick-commerce integrations: DTDC tracking via API orchestration and webhooks, Zepto APIs and Blinkit webhooks",
      "Shipped client features for Zoff, Desi Diya, EasyEcom and Ondesk, owning the requirement discussions with clients",
      "Enforced strict API contracts between React/Next.js frontends and Go services, which ended a run of recurring production incidents",
      "Worked with AWS S3, Bash and structured logging; added AI-based automation to data validation pipelines",
    ],
    tags: ["Go", "Gin", "PostgreSQL", "Node.js", "AWS S3", "React"],
  },
  {
    when: "Oct 2021 — Jun 2025",
    title: "B.Tech, Computer Science",
    org: "D Y Patil International University",
    where: "Pune",
    kind: "education",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "languages", items: ["Go", "Java", "Python", "TypeScript", "JavaScript", "C++", "Bash", "SQL"] },
  { group: "backend", items: ["Gin", "Spring Boot", "Hibernate", "Node.js", "Express", "REST", "Webhooks", "WebSockets", "JWT"] },
  { group: "data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Kafka"] },
  { group: "cloud & infra", items: ["Docker", "AWS (S3, EC2, Lambda)", "NGINX", "CI/CD", "Linux", "Git"] },
  { group: "testing", items: ["Pytest", "regression suites", "stress testing", "root-cause analysis"] },
  { group: "concepts", items: ["microservices", "distributed systems", "API contracts", "concurrency"] },
];

// TODO: add a link to the npm package if/when it's public
export const achievements = [
  { k: "400+", v: "problems solved on LeetCode and GeeksforGeeks: data structures, graphs and dynamic programming", href: "https://leetcode.com/u/not_rugved/" },
  { k: "SIH", v: "Advanced to Level 2 in Smart India Hackathon, building for national logistics challenges" },
  { k: "NPTEL", v: "Top percentile in NPTEL IoT and NPTEL Cloud Computing" },
  { k: "npm", v: "Published @rugved_03/express-jwt-auth, a JWT auth middleware for Express" },
];

export const offDuty = [
  { k: "motto", v: "I'd rather debug a 401 than fix a misaligned button." },
  { k: "fuel", v: "chai ∝ code" },
  { k: "hero", v: "Batman. No superpowers, just preparation and a very good utility belt." },
];
