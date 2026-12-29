---
name: J Scott Chapman
description: Alpine pairs cobalt mountain artwork with plainspoken writing about software.
colors:
  bg: "#ffffff"
  ink: "#131c31"
  dim: "#4c5a76"
  accent: "#1749dd"
  line: "#d4dce9"
  soft: "#eff4ff"
  paper: "#ffffff"
  bg-dark: "#11182a"
  ink-dark: "#f6f8ff"
  dim-dark: "#b4c2df"
  accent-dark: "#93b5ff"
  line-dark: "#344561"
  soft-dark: "#1b2945"
  paper-dark: "#10192a"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.6rem, 5.55vw, 4.7rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.7rem, 6vw, 5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  section:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.3rem, 3.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(1.5rem, 2.15vw, 1.9rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  body:
    fontFamily: "SourceSansPro, sans-serif"
    fontSize: "1.18rem"
    fontWeight: 400
    lineHeight: 1.48
  prose:
    fontFamily: "SourceSansPro, sans-serif"
    fontSize: "clamp(1.16rem, 1.65vw, 1.33rem)"
    fontWeight: 400
    lineHeight: 1.64
  label:
    fontFamily: "SourceSansPro, sans-serif"
    fontSize: "0.94rem"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "ui-monospace, Menlo, monospace"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  field: "0px"
  submit: "4px"
  action: "5px"
  source: "6px"
  portrait: "50%"
spacing:
  rule: "1px"
  row: "2rem"
  section: "clamp(3rem, 6vw, 5.5rem)"
  container: "min(87%, 75rem)"
  reading: "46rem"
components:
  primary-link:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.action}"
    padding: "0.9em 1.35em"
  primary-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
  submit:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.submit}"
    padding: "0.85rem 1.25rem"
  submit-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
  email:
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.6em 0"
  nav-link:
    textColor: "{colors.ink}"
    padding: "0.55rem 0"
  nav-link-current:
    textColor: "{colors.accent}"
  text-link:
    textColor: "{colors.accent}"
  source:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.source}"
  source-code:
    typography: "{typography.mono}"
    padding: "1.5rem"
---

# Design System: J Scott Chapman

## Overview

**Creative North Star: "Alpine"**

A blue mountain breaks into characters at its edge. The illustration connects the landscape around Missoula to the software J Scott Chapman builds.

Large, closely spaced headings give the work room to stand out. Fine rules separate short entries. A narrower column and looser line spacing make longer pieces easy to follow.

**Key Characteristics:**
- Cobalt links and artwork on white, with a deep navy dark theme.
- Archivo headings and Source Sans Pro text in sentence case.
- Open rows for projects and writing, tinted backgrounds for quotes and source files.

## Colors

**Primary.** The accent carries actions, log dates, focus rings and the second line of the homepage and terminal titles. Cobalt becomes pale blue in dark mode.

**Neutrals.** Use ink on the page background, dim for supporting text and line for dividers. Soft is the tint behind code and quotations. Paper is the text color on accent fills, including selections.

**The Theme Rule.** Use the seven CSS properties in `src/styles/global.css`. The `-dark` tokens record their values under `data-theme="dark"`. The site starts light and remembers the footer choice.

## Typography

Use the display size for the homepage title. Use headline for reading, skill and directory pages, section for groups and title for individual entries. Balance headings and let long skill names wrap. Source Sans Pro semibold marks actions. Set dates with tabular numerals and file contents in monospace.

## Layout

Center the container. Listings pair a 32% introduction with a flexible column across a 5% gap. Reading pages center a narrower column and cap prose at 66ch.

- At 950px and below, stack listing introductions, project logs and newsletter forms. The homepage log stacks at 850px.
- At 810px and below, put navigation on its own ruled line. At 740px and below, stack project copy above the artwork and keep the two-line project title.
- At 650px and below, move dates above titles and reduce source padding to 1rem. At 380px and below, put the email field above its button.

## Elevation & Depth

**The Flat Surface Rule.** Separate rows with space and a single thin rule. Use a change in background for a quotation, a source file or an interactive example. Keep surfaces free of shadows.

## Shapes

The masthead portrait is circular. The larger biography portrait keeps a rectangular 4:5 crop. Buttons and source panels have small corner radii. A round dot accompanies the written project status.

## Components

- **Masthead.** Show the AI portrait first in both the masthead and biography. The button switches to the original photo and back. Keep the accessible label in sync. Underline the current section in blue. A short vertical rule separates Book a call from the five navigation links. At 810px and below, keep booking beside the portrait and put the five links below. The Services link stays active on each service page.
- **Services.** Keep the five main offers in open rows on the homepage and the Services page. Use smaller blue links beneath an offer for tool-specific pages. Give each focused page a link back to the broader service. Show buyer questions and answers in full, with links to the examples and questions above the booking action. Place related services beside the project log and below a published entry’s text.
- **Actions.** Fill the primary link and submit button with the accent. Hover changes the fill to ink and the text to the page background. Underline prose links at rest. Give keyboard focus a 3px accent outline with a 5px offset.
- **Project artwork.** Start with the mountain image. On devices with hover, the canvas reveals more characters on pointer entry. Reduced motion disables this transition. The project page uses a labeled slider for direct control. The artwork illustrates the project and does not depict its interface.
- **Log.** Link the date, title, description and arrow as one row. Underline the title on hover.
- **Source.** Pair the filename with Copy above a focusable, wrapping code pane. Limit its height to `min(68vh, 42rem)` and move the focus outline inside the pane.
- **Contact.** The navigation link and the homepage invitation both open `/contact/`. Pair the address and social links with a short message form. Stack these on small screens. Keep the draft visible on errors and focus the confirmation on success.
- **Signup.** Use a single underline for the email field. Disable the button while saving. Show an inline error on failure and focus the confirmation on success.

## Do's and Don'ts

- **Do** write J Scott Chapman in full and use short first-person sentences.
- **Do** keep skill source and downloads accessible before any optional signup.
- **Do** preserve keyboard focus and respect reduced motion in both themes.
- **Don't** invent outcomes, deadlines or scarcity.
- **Don't** use em dashes.
