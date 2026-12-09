# The Verdict

Classroom game for the Year 1 Business Innovation course "How do I relate to the world around me?" (Developing Life Skills, LO6). Three lessons: Snap, The Single Story, The Jury Room.

- **Students:** scan the QR code on the big screen. No account, no app.
- **Teacher:** open the site with `#host` on the end, pick a class code and a teacher PIN.
- **Teacher notes on your phone:** open the site with `?room=CLASSCODE#notes`.

Live votes use the Firebase Realtime Database of the `aurelia-assembly` project, under `verdict/`. `database.rules.json` is a copy of the full published rules (the `games` section belongs to The Assembly of the Coast).

Plain static files, served by GitHub Pages. No build step.

## Bias Detectives (Friday team hunt) — `/hunt/`

- **Teacher:** `https://cheekyplugins.github.io/the-verdict/hunt/#host`
- **Students:** scan the QR code on the Join screen.
- **Printable evidence cards:** `https://cheekyplugins.github.io/the-verdict/hunt/#cards`
- Content (missions, cards, debriefs, team names) lives in `hunt/content.js`.
- Data lives under `hunt/` in the same Firebase database.
