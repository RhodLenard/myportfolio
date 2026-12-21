export type SkillGroup = {
  title: string
  description: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    "title": "Web interfaces",
    "description": "The QDCJ website pairs searchable resource guides with responsive service pages.",
    "skills": [
      "React",
      "TypeScript",
      "Tailwind CSS"
    ]
  },
  {
    "title": "APIs and permissions",
    "description": "The campus portal routes appointment requests to staff with the right permissions.",
    "skills": [
      "Node.js",
      "Express",
      "Role-based access"
    ]
  },
  {
    "title": "Relational databases",
    "description": "The library stores circulation records in MariaDB. The clinic uses Supabase for patient and billing records.",
    "skills": [
      "Prisma",
      "MariaDB",
      "Supabase",
      "PostgreSQL"
    ]
  },
  {
    "title": "Application workflows",
    "description": "The clinic checks appointment spacing and tracks payments and commissions.",
    "skills": [
      "Zustand",
      "Form validation",
      "Billing workflows"
    ]
  }
]
