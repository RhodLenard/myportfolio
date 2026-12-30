export type Project = {
  type: string
  title: string
  description: string
  tags: string[]
  link?: string
  linkLabel?: string
  livePreview?: string
  media?: { folder: string, slides: string[], cover: number }
  colors: [string, string]
}

export const projects: Project[] = [
  {
    "type": "Capstone project",
    "title": "NBS College Library System",
    "link": "/library-demo/",
    "linkLabel": "Live demo",
    "media": {
      "folder": "/library-media/",
      "cover": 4,
      "slides": ["Choose a role", "Student dashboard", "Browse the catalog", "Staff dashboard", "Review borrowing requests", "Loan receipt", "Library reports", "Public catalog"]
    },
    "description": "I built a circulation workflow that lets readers reserve a book and submit a QR borrowing request for staff approval. A visitor kiosk records entries and generates reports for library staff.",
    "tags": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "MariaDB"
    ],
    "colors": [
      "#365b51",
      "#88a789"
    ]
  },
  {
    "type": "Personal project",
    "title": "Dental Clinic Management System",
    "link": "/dcms-demo/",
    "linkLabel": "Live demo",
    "media": {
      "folder": "/dcms-media/",
      "cover": 1,
      "slides": ["Clinic dashboard", "Patient directory", "Patient profile", "Appointment schedule", "20-minute scheduling check", "Dental records", "Payment and dentist commission", "Clinic reports", "Dark mode"]
    },
    "description": "I built a clinic application for patient records, appointments, and billing. The scheduler checks for a 20-minute gap between appointments, and the billing workflow tracks payments and dentist commissions.",
    "tags": [
      "React",
      "TypeScript",
      "Zustand",
      "Supabase",
      "PostgreSQL"
    ],
    "colors": [
      "#43678b",
      "#91b9c5"
    ]
  },
  {
    "type": "Academic project",
    "title": "NBS College Student Information Portal",
    "link": "/student-portal-demo/",
    "linkLabel": "Live demo",
    "media": {
      "folder": "/student-portal-media/",
      "cover": 2,
      "slides": ["Choose a role", "Student dashboard", "Weekly schedule", "Academic calendar", "Faculty directory", "Request a consultation", "Faculty dashboard", "Review appointment requests", "Administrator dashboard", "System logs"]
    },
    "description": "I developed role-specific dashboards for students, faculty, and administrators. Students can view schedules and request appointments, while authorized staff review requests and inspect the audit log.",
    "tags": [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "colors": [
      "#685685",
      "#b197bb"
    ]
  },
  {
    "type": "Business website",
    "title": "QDCJ Business Management Consultancy Website",
    "description": "I built a responsive site where clients can explore accounting and tax services, search downloadable guides, and send a consultation inquiry.",
    "tags": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "DOMPurify"
    ],
    "colors": [
      "#1f4e68",
      "#d1a85c"
    ],
    "link": "https://accfirm.vercel.app/",
    "linkLabel": "View live site",
    "livePreview": "https://accfirm.vercel.app/"
  }
]
