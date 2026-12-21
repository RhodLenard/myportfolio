export type Answer = { keywords: string[]; text: string; section: string }

export const answers: Answer[] = [
  { keywords: ['availability', 'available', 'opportunities', 'hire', 'contact', 'email', 'book', 'call'], text: 'I’m available to discuss new projects. You can reach me at villanuevarhodlenard@gmail.com.', section: 'contact' },
  { keywords: ['work', 'project', 'portfolio'], text: 'My featured work includes the NBS College Library System, a dental clinic management system, the NBS College student portal, and the QDCJ consultancy website.', section: 'projects' },
  { keywords: ['about', 'who', 'background', 'experience'], text: 'I’m a full-stack software developer in Quezon City. I build applications for library, clinic, and campus operations.', section: 'about' },
  { keywords: ['skill', 'stack', 'technology', 'tech', 'mobile', 'software'], text: 'I build React and TypeScript interfaces, Node.js APIs, and relational databases using MariaDB or PostgreSQL.', section: 'skills' },
]

export const fallbackAnswer = 'I don’t have a written answer for that yet. Try asking about my work, background, skills, or contact details.'
