# AGENTS.md — instructions for AI coding assistants

## Project
Personal website of Ayaulym Gizatulina (KBTU, Information Systems), course TSIS #01.
Static multi-page site in Kazakh (kk), Russian (ru) and English (en). Hosted on InfinityFree (HTTPS).

## Scope
IN: 6 pages (index, education, subjects, interests, projects, contact), language switcher, responsive layout, accessibility, privacy statement.
OUT: login/authentication, database, comments, analytics, trackers, private photos, any paid service.

## Stack and conventions
- Plain HTML5 + CSS + vanilla JavaScript. No build step, no frameworks, no npm runtime dependencies.
- File layout: `*.html` pages in root; `assets/css/style.css`; `assets/js/app.js`; `assets/js/projects.js`; `assets/img/`; `i18n/kk.js`, `i18n/ru.js`, `i18n/en.js`.
- All visible text lives in `i18n/*.js` and is inserted via `data-i18n` attributes. Never hard-code visible text in HTML except as the English fallback inside the element.
- Every key must exist in all three language files. Same keys, same order.
- Semantic HTML (header, nav, main, section, footer), one `<h1>` per page, `lang` attribute updated on `<html>`, UTF-8.
- CSS variables for colours; mobile-first; no horizontal scroll from 360 px up; visible focus outline; contrast >= 4.5:1.
- Respect `prefers-reduced-motion`.
- System fonts only (no external fonts, no CDN).

## Privacy rules (must never be violated)
Never add: phone number, home address, grades, documents, ID numbers, or other people's photos/names.
Public contact is only the email address in `i18n` key `con.email.label` / the mailto link on the contact page.
Do not invent achievements, projects, dates or claims. Only use facts present in the i18n files.

## Commands
- Run locally: open `index.html` in a browser (no server needed) or `python3 -m http.server 8000`.
- Check keys: `node scripts/check-i18n.js` (if present).
- Deploy: upload the contents of the project root (not the folder itself) to `htdocs/` via InfinityFree File Manager.

## Acceptance criteria (summary)
AC-01 language switch on every page keeps the same page; AC-02 Education reachable in <= 2 clicks; AC-03 no horizontal scroll at 375 px; AC-04 interests page shows boxing, embroidery, knitting, drawing; AC-05 contact shows email and no phone/address; AC-06 full keyboard navigation with visible focus.

## Commit style
Small commits with messages like `feat: add language switcher`, `fix: kazakh title on contact page`, `docs: update README`.
