// Single source of truth: the home page, /resume, /resume.md, /llms.txt and
// the JSON-LD all render from this file.

export const profile = {
  name: "Michel Garcia Ribalta",
  givenName: "Michel",
  familyName: "Garcia Ribalta",
  title: "Senior Software Engineer & Automation Specialist",
  available: true,
  city: "Miami",
  region: "FL",
  email: "michelgarcia950528@icloud.com",
  linkedin: "https://www.linkedin.com/in/mm4ever",
  github: "https://github.com/MyNameIsJeff-305",
  summary:
    "Full-stack engineer with 6+ years of experience. Leads a team of 3 developers building web and mobile CRM applications and automating sales workflows with AI.",
};

export const results = [
  { figure: "40%", text: "growth in client sales after rolling out custom CRM systems" },
  { figure: "1 hour", text: "saved per user, per day, by restructuring data and screens" },
  { figure: "50%", text: "lower website response times after cutting client-side JavaScript" },
  { figure: "3", text: "developers on the team I lead, across web and mobile" },
];

export interface Job {
  title: string;
  company?: string;
  start: string;
  end?: string;
  dates: string;
  points: string[];
}

export const jobs: Job[] = [
  {
    title: "Senior Software Engineer & Automation Specialist",
    company: "SMART Solutions",
    start: "2025-03",
    dates: "Mar 2025 – Present",
    points: [
      "Lead a CRM rebuild using React, TypeScript and Tailwind CSS. Assign work, review architecture decisions and coordinate releases across web and mobile.",
      "Design and build native iOS and Android apps with React Native and Expo so field teams can update leads, manage tasks and review job details on site.",
      "Built AI workflows in n8n to qualify leads from Meta Lead Ads and Messenger, identify missing details and draft follow-up questions in English and Spanish for sales staff to review.",
      "Designed a PostgreSQL import process that links historical leads to existing customers, prevents duplicate records and flags unmatched data for review.",
      "Review pull requests and use automated database tests to verify access controls before release.",
    ],
  },
  {
    title: "Lead Software Engineer",
    company: "SMART Solutions",
    start: "2024-01",
    end: "2025-03",
    dates: "Jan 2024 – Mar 2025",
    points: [
      "Led development of custom CRM systems with Python, Django and Angular. Client sales grew 40% after rollout.",
      "Mentored junior engineers and coordinated feature delivery across development, design and content teams. Reviewed priorities and deadlines with clients.",
      "Saved each user about an hour a day by restructuring database tables and using Redux to display only the records needed for each task.",
    ],
  },
  {
    title: "Staff Software Engineer",
    company: "SMART Solutions",
    start: "2023-06",
    end: "2024-01",
    dates: "Jun 2023 – Jan 2024",
    points: [
      "Built CRM features in Django and Angular. Added unit and end-to-end tests with Mocha and Playwright.",
      "Troubleshot workstation and LAN failures, supported system upgrades and documented network configurations and backup procedures for support staff.",
    ],
  },
  {
    title: "Freelance Web Developer & Graphic Designer",
    start: "2020-01",
    end: "2023-06",
    dates: "Jan 2020 – Jun 2023",
    points: [
      "Designed and built websites for small businesses in Cuba and the U.S. Cut response times by 50% by reducing client-side JavaScript with Astro.",
    ],
  },
];

export const skills = [
  { area: "Web development", items: ["TypeScript", "JavaScript", "React", "Astro", "Tailwind CSS", "Angular", "Python", "Django", "Node.js"] },
  { area: "Mobile development", items: ["React Native", "Expo", "iOS", "Android", "Figma", "Native app design"] },
  { area: "AI & automation", items: ["AI integration", "n8n", "REST APIs", "Webhooks", "SQL", "PostgreSQL", "Supabase", "MySQL"] },
  { area: "Systems & networks", items: ["Ubuntu Server", "Windows", "Docker", "DNS", "DHCP", "Tailscale", "3CX", "VoIP"] },
  { area: "Delivery & testing", items: ["Git", "GitHub Actions", "CI/CD", "Netlify", "Playwright", "Mocha", "pgTAP"] },
];

export const education = [
  { school: "Florida National University", degree: "Bachelor of Science in Information Technology", dates: "2026 – Present" },
  { school: "Florida National University", degree: "Associate of Science (A.S.) in Information Technology", dates: "2025 – 2026" },
];

export interface Project {
  name: string;
  image: string;
  alt: string;
  text: string;
  stack: string[];
  code?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    name: "TicketFlow",
    image: "ticketflow",
    alt: "TicketFlow dashboard showing support tickets as cards beside a My Work column",
    text: "Ticketing for IT support companies. It opens tickets automatically from inbound and outbound calls through the Twilio, 3CX and Freshservice APIs, then uses AI to transcribe the recording, write the subject and suggest the right procedure to the agent.",
    stack: ["React", "Redux", "Express", "Sequelize", "PostgreSQL", "Twilio", "3CX"],
    code: "https://github.com/MyNameIsJeff-305/ticket-flow",
  },
  {
    name: "Inscripta",
    image: "inscripta",
    alt: "Inscripta event dashboard with attendance counters and charts",
    text: "Event management from registration to the last meal: badges, groups, rooms and sub-events, with several events running on one instance. An Android app checks attendees in by QR code.",
    stack: ["PHP", "Symfony", "Python", "SQLite", "Android"],
  },
  {
    name: "OpenDental++",
    image: "opendental",
    alt: "OpenDental++ dashboard with new patient, procedure and appointment reports",
    text: "Reporting for dental practices, hosted on the practice's own network. It reads the Open Dental database, supports custom SQL reports and exports them to PDF.",
    stack: ["React", "Redux", "Express", "SQL"],
    code: "https://github.com/MyNameIsJeff-305/open-dental-reports",
  },
  {
    name: "Windows 11 Compatibility Tool",
    image: "win11",
    alt: "List of workstation reports marked compatible or not compatible with Windows 11",
    text: "Tells an IT company which client workstations can move to Windows 11. A PowerShell program inspects each machine and the web app turns the results into searchable PDF reports.",
    stack: ["React", "Express", "PostgreSQL", "PowerShell"],
    code: "https://github.com/MyNameIsJeff-305/win11-comp-tool",
    live: "https://win11.thesmartsolution.net",
  },
  {
    name: "La Nave",
    image: "lanave",
    alt: "La Nave home page with a phone showing a ride map of Havana",
    text: "Ride-hailing app for Havana, Cuba. Passengers book a ride, follow the driver on the map and pay for the trip.",
    stack: ["React", "React Native", "Firebase"],
    live: "https://lanave.app",
  },
  {
    name: "Mi Número Local",
    image: "minumerolocal",
    alt: "Mi Número Local home page with a mobile top-up offer and a flight search form",
    text: "Mobile top-ups for families in Cuba. I redesigned the website and connected it to a flight reservations API.",
    stack: ["Angular", "Node.js", "Firebase"],
    live: "https://minumerolocal.com",
  },
];

// Plain, self-contained answers: useful to a recruiter in a hurry and easy for
// search engines and AI assistants to quote correctly.
export const answers = [
  { q: "Is Michel Garcia Ribalta available for hire?", a: "Yes. Michel is available for hire and can be reached at michelgarcia950528@icloud.com or on LinkedIn." },
  { q: "What does Michel do?", a: "Michel is a senior software engineer and automation specialist. The work covers CRM systems, native iOS and Android apps with React Native, and AI workflows in n8n that qualify sales leads." },
  { q: "Where is Michel based?", a: "Miami, Florida." },
  { q: "Does Michel have leadership experience?", a: "Yes. Michel leads a team of 3 developers at SMART Solutions: assigning work, reviewing architecture and pull requests, and coordinating releases across web and mobile." },
  { q: "What is Michel's main tech stack?", a: "TypeScript, React, React Native with Expo, Python, Django, Node.js, PostgreSQL, Supabase and n8n." },
  { q: "What languages does Michel speak?", a: "English and Spanish." },
];
