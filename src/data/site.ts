export const site = {
  name: "Rhod Lenard",
  fullName: "Rhod Lenard Villanueva",
  initials: "RL",
  role: "Full-Stack Software Developer",
  email: "villanuevarhodlenard@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/u/0/?extsrc=mailto&url=mailto%3Avillanuevarhodlenard%40gmail.com",
  location: {
    city: "Quezon City",
    country: "Philippines",
    coordinates: "Available for remote collaboration",
  },
  intro: "I build web applications that help teams manage records, appointments, and day-to-day operations.",
  availability: "Get in touch about a project, collaboration, or developer role.",
  about: {
    eyebrow: "About",
    title: "Building software for everyday operations",
    lead: "I’m Rhod Lenard Villanueva, a full-stack software developer in Quezon City. My work spans the interfaces people use and the databases that keep their records in order.",
    portraitHint: "Explore my work",
    details: [
      { title: "Library systems", text: "Catalog reservations, QR borrowing requests, and visitor reporting." },
      { title: "Clinic operations", text: "Appointment validation, billing, and dentist commission tracking." },
      { title: "Campus services", text: "Role-specific dashboards, permissions, and appointment approvals." },
    ],
    craft: "I use React and TypeScript for interfaces and relational databases for the records behind them. My library system connects a Node.js API to MariaDB through Prisma.",
    mindset: "I start with the people doing the work. A reader requesting a book and the librarian approving it need different views of the same record.",
    hobbies: ["Interfaces", "APIs", "Databases"],
  },
  contact: {
    title: "Get in touch",
    text: "Have a project or a developer role in mind? Tell me about your team and what you’re working on.",
  },
  social: {
    facebook: "https://www.facebook.com/rhodlenard.delasnieves",
    instagram: "https://www.instagram.com/rhodlenard/?hl=en",
    linkedin: "https://www.linkedin.com/in/rhod-lenard-villanueva-92878a33b/",
    github: "https://github.com/RhodLenard",
  },
  year: 2026,
} as const;

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "other" },
] as const;

export const craftTags = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Prisma", "MariaDB", "Supabase", "PostgreSQL"];

export const exploreCards = [
  {
    title: "BS in Computer Science",
    text: "NBS College, Quezon City",
    status: "August 2023–present",
  },
  {
    title: "Academic honors",
    honors: [
      ["Year 4, semester 1", "President’s Lister"],
      ["Year 3, semester 2", "President’s Lister"],
      ["Year 3, semester 1", "Dean’s Lister"],
      ["Year 2, semester 1", "President’s Lister"],
      ["Year 1, semester 2", "Dean’s Lister"],
    ],
    status: "NBS College",
  },
  {
    title: "Professional profiles",
    text: "Find my code on GitHub and connect with me on LinkedIn.",
    href: "#social-links",
    action: "View profiles ↓",
  },
] as const;
