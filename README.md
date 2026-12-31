# A Little Magic for 2027 — by Akash

## Files
- `index.html` — all website sections and content
- `style.css` — responsive luxury styling and animations
- `script.js` — gift interactions, persistent music controls, stars and fireworks
- `assets/music.mp3` — add your own uploaded instrumental MP3 here

## Add your MP3
The MP3 was not available in the files attached to this chat, so the project is wired to load:
`assets/music.mp3`

Copy your audio file into the `assets` folder and rename it exactly `music.mp3`.
The audio begins from the first gift-opening click, fades in, loops, and stays on the same audio element while visitors move between sections. Browsers require a user gesture for audio playback, so the first click is used to start it.

## Publish on GitHub Pages
1. Create a GitHub repository (for example `new-year-2027-gift`).
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the Pages URL GitHub gives you.

No build step or framework is required. Google Fonts are optional; the site has fallback fonts.
