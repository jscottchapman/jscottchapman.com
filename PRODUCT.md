# J Scott Chapman

<!-- impeccable:product-schema 1 -->

## Platform

Web. Astro on Vercel. The site is prerendered except for the Beehiiv subscription and Resend contact endpoints.

## Users

Product teams, developers and workshop organizers may use ChatGPT, Codex, Claude or a mix. Many builders arrive at a specific Claude skill through LinkedIn or search. They need to read the real source, copy it, download it and see what I use it for. Small business owners want to see the person, the work and evidence of what happened. Give them one clear “Book a call” link to [TimeTuna](https://timetuna.com/j-scott-chapman-2026).

## Product Purpose

I’m an AI product consultant in Missoula, Montana. I build software end to end, stay close to the people using it and find out whether it worked. I publish what I learn while I build.

My first consulting engagement has a fixed scope and a fixed price. Teams and meetup organizers can invite me to teach a hands-on workshop on reusable AI skills or coding agents. A cohort class covers skills, harnesses and software factories. The writing may become a book later. One-on-one strategy coaching at `/startup-coaching/` is for founders of startups and businesses built around apps.

## Writing and authorship

Scott writes every article, note and log entry. Keep his words intact, including titles and descriptions. Never generate or rewrite entries, or turn conversations, planning notes or design discussions into posts. Keep suggested topics and questions private. AI can help with general site copy and layout.

Publish only when Scott supplies the final text and asks to publish it. A log file stays private by default. Set `draft: false` explicitly to include it in the site.

## Operating Context

- The homepage starts with what I do and links to strategy coaching and services, followed by the newest entries, services, free skills, ways to learn, current work (including the terminal), case studies, proof, newsletter and contact.
- The Services link opens `/services/`. `src/data/services.ts` groups five services by the work a customer needs. Link to the five from the homepage. Do not publish a coaching price or package until Scott sets it. Each focused page links to its parent and has a distinct example or exercise. Keep the existing top-level URLs. Keep dates current when the service copy changes. Consulting goes to TimeTuna and workshop invitations go to Contact.
- Describe the tools used in each example accurately. Codex writes and Claude reviews in the Do It True factory. Scott controls the merge. The Music Unincorporated example is a Claude connection. The published skill downloads are for Claude. Verify support for other clients before advertising it for a specific download or integration.
- My current project is a native Mac terminal for coding agents including Claude Code and Codex, with access from other devices. Moving images into a terminal quickly was the starting point. The app has no public download or source link yet. Treat the proposed workflows as design goals until a build establishes what works.
- `src/data/projects.ts` lists the featured build, current work, published skills and completed client projects. The directory at `/projects/` links to their canonical pages. Set the current project's optional `artifact` to a real label and URL when available. Set `youtubeId` for a screen recording.
- Every update starts as Markdown in `src/content/log/`. Add a unique filename, title, description and ISO date. Optional `projects` is an array of slugs from the directory. Entries appear newest first on the log, on each matching project and, for recent entries, the homepage. The optional `youtubeId` embeds a recording. Old notes redirect to the log.
- The optional `services` array on a log entry accepts service slugs from `src/data/services.ts`. If omitted, project tags supply links to the services that feature those projects. An explicit list replaces the inferred links. An empty list suppresses them. Only published entries appear on matching service pages. The directory shows the latest three entries.
- Keep the visible buyer questions in `src/data/questions.ts` in sync with the offers. The invoice example on the ChatGPT page renders three fictional scenarios from `src/examples/overdue-invoices.mjs`. Its downloadable MCP tool was checked in memory with the TypeScript SDK. It has no live ChatGPT connection or production account data.
- Publish here before sharing to LinkedIn, X, YouTube and a weekly Beehiiv email. Sharing and email distribution remain editorial steps.
- Skills live at `/skills/<slug>/`. Keep entries in `src/data/skills.ts` newest first, with real dates, taglines and origins. The shared layout shows each file and a download before any ask. Rebuild multi-file archives with `node brand-assets/skill-bundle.mjs --force` when sources change.
- Contact opens `/contact/`. Private messages go only to `scott@ravenviewservices.com`. Use the visitor’s address for replies. Keep this form separate from Beehiiv and the TimeTuna booking link.
- Vercel production uses `CONTACT_FROM_EMAIL` set to `contact@mail.ravenviewservices.com` and a server-only `RESEND_API_KEY` with sending access limited to that subdomain. Confirm verification in Resend before launch. Keep existing Google inbound mail routes intact when maintaining DNS. Without a key, visitors can open a draft in their mail app or copy their message. The contact endpoint supports retries with the same idempotency key.
- Keep the newsletter optional. The class form uses the same publication and discloses occasional notes. The server adds the `cohort-waitlist` tag to the subscription and confirms the waitlist only after tagging succeeds. Beehiiv credentials stay server-side in `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID`.
- The workshop is available by invitation. Link to `/contact/?topic=workshop` with an editable subject and a prompt about the group. Keep the cohort waitlist separate. Never invent price, dates, seat limits or demand.
- Run `npm run build`, then `node brand-assets/og.mjs --force` to refresh 1200 × 630 social cards from page metadata. Rebuild before testing the production output. Commit the generated PNGs and keep legacy URLs available. Maintain canonical URLs, JSON-LD, GA4, sitemap dates and `public/llms.txt`. Run `npm test` for Chrome and Mobile Safari.

## Brand Commitments

Always use J Scott Chapman. Write in first person, with short plain sentences. No em dashes or sales pressure. End each free item with one optional ask. Keep source and downloads open to everyone. The AI portrait with red glasses and the original photograph both come from Scott. Identify them accurately.

## Evidence on Hand

- TechFix SMS, 2025. Over three months, 74% of students who received personalized texts had at least one session on the learning platform, compared with 34% of students in the control group. Source is the September 17, 2025 Mixpanel screenshot in Scott’s “Engagement Updates” email, with the control group confirmed by Scott on December 22, 2026. Keep this as a comparison between groups. Omit estimates of administrative time saved.
- Morphose, 2019 to 2022. Sole developer of a HIPAA-compliant physical therapy platform with 850+ interactive 3D exercise animations.
- Current work includes the published MCP server for Music Unincorporated and Name My Offer at Do It True, which is in progress. Link the server to the [setup guide](https://www.musicunincorporated.com/help#connect-an-ai-app-guide) and Name My Offer to the tool itself. Keep project descriptions factual and leave stories, outcomes and log entries to Scott.
- Lowell Greene of TechFix / ATG supplied the testimonial in `src/components/Testimonial.astro`. Keep the wording and attribution intact.
- Free Missoula Public Library talk with a site built and deployed from a spoken prompt in about six minutes. Talks at Big Sky Dev Con and Carolina Code Conference. Four AWS AI/ML certifications.
