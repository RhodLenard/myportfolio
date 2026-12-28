# CV and portfolio update checklist

Present Rhod Lenard Villanueva as a full-stack software developer. Help prospective clients, collaborators, and hiring teams understand who each project serves, what problem it solves, and which parts Rhod built.

## Done

- [x] Compared the CV with the current portfolio and identified three missing projects, four project links that return visitors to the project list, and a homepage that emphasizes freelance work.
- [x] Located the existing QDCJ project card, its configured live-site URL, and the email, LinkedIn, and GitHub contact links.
- [x] Added this checklist to the repository and linked it from the README.

### Portfolio update · 2026-12-21

- [x] Featured the NBS College Library System, Dental Clinic Management System, NBS College Student Information Portal, and QDCJ Business Management Consultancy Website. Each card describes a workflow and Rhod’s contribution. QDCJ includes a live preview and link.
- [x] Updated the homepage, About section, and contact copy to introduce Rhod as a Full-Stack Software Developer and invite professional inquiries.
- [x] Added the BS in Computer Science program at NBS College and the semesters in which Rhod earned President’s Lister and Dean’s Lister honors.
- [x] Connected skills to examples from library circulation, clinic billing, campus appointments, and the consultancy website.
- [x] Linked the homepage download to the [original CV](../public/rhod-lenard-villanueva-cv.pdf).
- [x] Updated the homepage Q&A, page title, description, and social preview.
- [x] Passed lint and the production build. Checked the built site in Chrome at 1440 px and 390 px, including horizontal overflow, the project cards, education, Q&A, and opening the downloaded PDF. The QDCJ site returned HTTP 200.

### Scroll animations and academic honors · 2026-12-28

- [x] Added a scroll-linked fade and scale to the hero and a word-by-word reveal to the About text.
- [x] Made project rows transparent so the existing background shows through. The rows stack on desktop and use the normal layout on mobile, in short viewports where the cards would not fit, and when reduced motion is enabled.
- [x] Added alternating entrances for Skills cards on desktop, upward entrances for Skills on mobile and Education on all screen sizes, and a gentle zoom for Contact.
- [x] Formatted Academic honors as five semester rows, newest first. Added the Year 4, semester 1 President’s Lister award and kept the NBS College badge above the title.
- [x] Checked scroll behavior in Chrome at desktop and mobile widths, including reduced motion. Lint and the production build passed before merge.

## Release status

Merged the animations and honors update into `main` in [commit `b30bcf0`](https://github.com/RhodLenard/myportfolio/commit/b30bcf0ae6af08740c4caddf7bff310e89ea2561). Production deployment has not been verified.
