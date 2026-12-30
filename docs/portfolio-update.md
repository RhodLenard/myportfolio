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

### Project demos, portrait, and page title · 2026-12-30

- [x] Added a live demo, video walkthrough, and screenshot gallery to each of three project cards. Visitors can use the arrow keys to browse screenshots.
- [x] [NBS College Library System](https://github.com/RhodLenard/myportfolio/commit/f9093cef4d09bcb3f0953a443d779ea2e074fdee) — Added eight screenshots covering student and staff workflows and the public catalog. Removed “V2” from the welcome screen, screenshot, and walkthrough.
- [x] [Dental Clinic Management System](https://github.com/RhodLenard/myportfolio/commit/a46420462975c758a4bffcab421c4301a8f120a8) — Added nine screenshots covering patient records, appointment spacing, billing, commissions, and reports.
- [x] [NBS College Student Information Portal](https://github.com/RhodLenard/myportfolio/commit/d92601bd0c9be44c1ca3c17e83c217d7479fd52e) — Added ten screenshots covering schedules, consultation requests, faculty review, and administrator logs.
- [x] Replaced the initials in About with a [full-color portrait](https://github.com/RhodLenard/myportfolio/commit/b717e25b8352b756ddc7ad040cb5828ab8589c95) and a button that switches between the photo and work details.
- [x] Shortened the [browser tab and Open Graph titles](https://github.com/RhodLenard/myportfolio/commit/062ababd251e90ff6af498f85dee607139efc44f) to “Rhod”.
- [x] Tested library reservations, loan approval, returns, catalog search, visitor check-in, and reset. Checked the library video, gallery, and portrait toggle in Chrome at 1440 px and 390 px. Lint and production builds passed for the library and portrait changes.

### Google Analytics · 2026-12-30

- [x] Added Google Analytics 4 (`G-QJGT49SB86`) to the portfolio. It loads only after visitors opt in on `rhodlenard.me` or `www.rhodlenard.me`. Visitors can change their choice in the footer.
- [x] Added events for CV download clicks, project links, video and gallery opens, contact clicks, and successful contact form submissions. Project events include the project name. Custom events exclude form contents.
- [x] Passed lint and the production build. Tested consent, event tracking, and simulated form submissions in Chrome with analytics requests intercepted.

## Release status

The project demos, portrait, and title changes are on `origin/main` through [commit `d92601b`](https://github.com/RhodLenard/myportfolio/commit/d92601bd0c9be44c1ca3c17e83c217d7479fd52e). Production deployment has not been verified.

- [ ] Push and deploy the local analytics changes, then opt in on the live site and confirm a visit in GA4 Realtime.
