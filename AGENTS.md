AGENTS.md

Instructions for AI coding agents working on this project.

Project

IELTS self-study prototype (package ielts-farmer, shown as "IELTS Corner"). Plain HTML, CSS and JavaScript with a small Node server. No framework or build step.

Run

npm start, then open http://localhost:4173 (override with PORT).

Files
index.html: markup (Vietnamese by default)
app.js: content, navigation, saved state, VI/EN switcher; add-on blocks at the end
styles.css: later rules override earlier ones; newest features are appended
server.js: static files and /api/health, /api/today, /api/attempts
practice-book-art.svg: artwork used by index.html
_*.cjs, _vi-*.json: text inspection helpers, not part of the site
Rules
After editing app.js, run node --check app.js. One syntax error disables every button.
Page switching uses data-nav="x" with element id view-x.
VI to EN translation matches whole strings. Add new Vietnamese text to translations.
Don't rename ielts-farmer- localStorage keys.
Progress tab: scope styles to #view-progress; colors follow the Duolingo-style palette (#58cc02, #1cb0f6, #ffc800, #ff4b4b, #4b4b4b, #e5e5e5). Don't use Duolingo's mascot, logo or artwork.
Test screen follows the computer-delivered IELTS style. Choice buttons write to the hidden .full-test-answer input, so keep that input.
Don't add Cambridge or other third-party test text, answers or audio without written permission.
Band scores and badges are sample data, not official IELTS results.