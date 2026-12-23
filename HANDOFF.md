HANDOFF (23 December 2026)
Changes so far
Fixed the syntax error that disabled tabs and buttons; fixed VI to EN string matching.
Practice 1-20 shelf restyled as a wooden bookshelf.
Progress tab redesigned: summary card with rocket art, skills chart with arrows to the first diagnostic scores, badges card (replaced the dictation ring), mistake list, new colors.
Test screen: split panes, countdown timer, bottom bar with parts and question numbers, A/B/C and True/False/Not Given choices, word count, speaking prep and talk timers.
Added AGENTS.md, HANDOFF.md, .gitignore.
Testing

Logic checked in a simulated browser (jsdom) for several features. Layouts were not previewed in a real browser by the agent. The user confirmed an earlier Progress layout by screenshot.

Content status
Only Book 1 has full Listening (40 questions) and Reading tests; its Writing and Speaking are shorter.
Books 2-20 have short practice prompts. There is no Book 21 on the shelf.
The user supplied Cambridge IELTS 1 PDFs and audio. None of it was added: it needs Cambridge's written permission. An email requesting Books 1-21 was drafted (sending not confirmed). Some ISBNs are still missing (Books 2, 3, 5, 6, and General Training for 1 and 12).
Open offers (not yet approved by the user)
"Practice with my own book": load a local PDF and MP3, with timer and answer boxes.
Original IELTS-style tests, one at a time.
To do
[ ] Test all screens on desktop and mobile
[ ] Add missing English translations (Progress headings showed in Vietnamese)
[ ] Make badges unlock from real activity; replace sample scores
[ ] Restrict server.js before going online: it serves every file in the folder
[ ] Replace in-memory attempts with a database