# Ayaulym Gizatulina — Personal Website

Trilingual (Kazakh / Russian / English) personal website built for **Software Engineering — TSIS #01** at KBTU.

- **Live site:** <ADD YOUR HTTPS URL>
- **Author:** Ayaulym Gizatulina, Information Systems, KBTU
- **Vibe-coding platform:** Bolt.new (plus Claude as planning/review assistant)

## Features
Six pages, language switcher on every page (remembered between visits), responsive layout, keyboard accessible, privacy statement, no trackers.

## Structure
```
index.html education.html subjects.html interests.html projects.html contact.html
assets/css/style.css   assets/js/app.js   assets/js/projects.js   assets/img/
i18n/kk.js  i18n/ru.js  i18n/en.js
docs/diagrams/  (Mermaid source)
AGENTS.md  README.md  LICENSE
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Deploy (InfinityFree)
Upload the files into `htdocs/` using File Manager or FTP, then open the HTTPS version of your subdomain.

## Diagrams
Editable Mermaid source: `docs/diagrams/sequence-language-switch.mmd` and `docs/diagrams/component-structure.mmd`.

## Licenses
Own code: MIT (see LICENSE). No third-party libraries or fonts are used (system font stack). Photos are my own.
