# Agent Context & Site Architecture — craigglendenning.com

This document preserves architecture, content inventory, conventions, and deployment details so any future coding session can pick up seamlessly without starting from scratch.

## 1. Overview & Tech Stack
- **Site:** Personal website for Craig Glendenning (`https://craigglendenning.com`), organized around three pillars: **Mind**, **Body**, and **Spirit**, plus the **Home** landing page.
- **Stack:** Zero-build static vanilla ES modules (`index.html`, `js/app.js`, `data/content.js`, `styles/main.css`).
- **Fonts:** Open Sans, Space Grotesk, JetBrains Mono (loaded in `index.html`).
- **Themes:** Light & dark themes with pillar-adaptive accents (`data-pillar="home|mind|body|spirit"`).
- **Routing:** Client-side hash router (`#home`, `#mind`, `#mind/<section>`, `#body/<section>`, `#spirit/<section>`).

## 2. Key Files
- `index.html` — Page shell, navigation tabs, lightbox modal (`#lightbox`), loads `<script type="module" src="js/app.js">`.
- `data/content.js` — Single source of truth exporting `AUTHORSHIP`, `SITE`, `PILLAR_ORDER`, and `PILLARS`.
- `js/app.js` — Hash router, theme toggle, pillar/section renderers (`mentors`, `books`, `accordion`, `profile`, `essay`), lightbox photo viewer, interactive sub-accordions, inline pencil sketches, and Focusing Questions list rendering.
- `styles/main.css` — Design system, obsidian/light themes, mentor/book/movie cards, portfolio repo grid, inline sketches, and `.focus-questions-list` styling.
- `assets/` — All local images and PDFs (`assets/craig.jpg`, `assets/books/`, `assets/mentors/`, `assets/movies/`, plus feature photos, sketches, and PDFs).
- `cliff-roller/` — Privacy policy (`privacy.html`) and terms of service (`terms.html`) of the game Cliff Roller. The app stores link to both, so keep their addresses.
- `firebase.json` & `.firebaserc` — Firebase Hosting config (`public: "."`, project `craigglendenning-com`).
- `package.json` — Scripts: `dev` (`python3 -m http.server 8000`) and `deploy` (`firebase deploy --only hosting`).

## 3. Content Schema & Renderer Capabilities (`js/app.js` + `data/content.js`)
- **Authorship Badges (`AUTHORSHIP`):**
  - `authoredBy: "ai"` renders `"Authored by Craig, in partnership with Gemini 4 Neon"`.
  - `authoredBy: "aiClaude"` renders `"Authored by Craig, in partnership with Gemini 4 Neon and Claude Opus 5.5"` (used by Spirit → Synonyms).
  - `authoredBy: "human"` renders `"Human-Generated · Craig Glendenning"`.
  - Updating `AUTHORSHIP.ai.label` in `data/content.js` updates all AI-authored sections globally.
- **Layouts:**
  - `mentors`: Portrait cards (24 mentors under Mind → Mentors; 16 films under Spirit → Movies). Supports `photo` / `photoPath`, cover framing, subtitles, and links.
  - `books`: Book cards (27 books under Mind → Books) with cover thumbnails (`assets/books/<slug>.jpg`), author, key takeaways, and Craig's personal commentary.
  - `accordion`: Collapsible rows (`rows[]`). Supports:
    - `paragraphs` (narrative body)
    - `questions` (numbered focusing questions array `{ question, commentary }`)
    - `inlineSketches` (visual illustrations inline inside a row, e.g., `Campfires-And-Vampires` sketches)
    - `links` (external/PDF download links)
    - `highlights` (structured metric/summary cards)
    - `image` / `portfolio` / nested sub-accordions / coffee galleries (used in `Interests`)
  - `profile`: Overview + feature photo + highlights (+ optional artist/moreArtists lists for Music).
  - `essay`: Long-form essays supporting `diagram`, `synonymShowcase` (alternating interspersed visual collage with prominent etymology/origin blocks), `extraPanels` (with optional downloadable PDF `link`, optional lightbox-enabled `image`, and optional focusing `questions` `{ question, commentary }` rendered by the shared `renderFocusQuestions` helper), `disclaimer`, and `items`.

## 4. Current Content Inventory (as of Dec 12, 2026)
- **Mind (`PILLARS.mind`):**
  - **Mentors (26):** Dr. David Burns, Mooji, Jesus (6th-century Sinai Christ Pantocrator icon), Eckhart Tolle, Gurudev Sri Sri Ravi Shankar, Dr. Jordan Peterson, Tony Blauer, Steve Jobs, Steven Kotler, Dr. Thomas Seyfried, Dr. Kelly Starrett, Dr. Robert Cywes, Dr. Dean Radin, Tom Campbell, Dr. Martin Luther King Jr., Dan Sullivan, Elon Musk, Brandon Turner, Alex Hormozi, Greg Glassman, Tad Hargrave, Dr. Gerald Schroeder, Commander Mark Divine, Michael A. Singer, Paul Graham, Tony Robbins.
  - **Mental Models (6 rows):** `emotions-output`, `green-pyramid`, `six-spaces` (includes asset vs. liability framing), `campfires-and-vampires` (with `campfire-sketch.png`, `vampire-sketch.png`, and `assets/Campfires-And-Vampires.pdf`), `scsc-antidote-to-vuca`, `focusing-questions` (summary + 4 focusing questions with commentary: *"How can I feel good in this situation?"*, *"What would have to be true…?"*, *"What do I really want in this situation?"*, *"What is the outcome I am looking for?"*).
  - **Books (29):** Includes *Signature in the Cell* (Stephen C. Meyer — DNA's functionally specified information), *Decisive*, *Effortless* (operating ranges + Amundsen vs. Scott South Pole 20-Mile March), *Man's Search for Meaning*, *A Brief History of Time*, *The Goal*, *The Science of God* (Gerald Schroeder), *Optimizing Oracle Performance* (Cary Millsap), *The Gospel of Thomas (Nag Hammadi Discovery)*, plus core catalog.
  - **Profiles (6 rows):** Myers-Briggs (INFJ), DISC (Objective Thinker), Love Languages (Words of Affirmation 37%, Acts of Service 27%, Quality Time 23%, Physical Touch 13%, Receiving Gifts 0%), Kolbe (MO 6-7-2-6), The Four Tendencies (Upholder), Flow Profile (Deep Thinker — Flow Genome Project).
  - **Interests (4 rows):** Technology (9-repo GitHub portfolio), Coffee (SEY roaster/collection/photos + commentary), Guitar (`guitar-strat-headstock.jpg`), Audio Engineering.
- **Body (`PILLARS.body`):**
  - **CrossFit** (`profile`), **Nutrition** (`essay` — science, vascular/endothelial framing, *The Other 23* + `assets/The-Other-23.pdf`), **Mobility** (`essay` — PNF stretching & joint mechanics).
- **Spirit (`PILLARS.spirit`):**
  - **SKY** (`profile`), **Synonyms** (`essay` — intro + interspersed 7-entry visual collage for Spirit, Soul, Awareness, God, Christ, Yahweh, and The Now with origin callouts and `assets/synonyms/*.jpg` + closing unity wrap-up with `assets/synonyms/all-one-truth.jpg` + "The Molten Core Beneath Every Tradition" panel with `assets/synonyms/spiritual-core.svg` (hand-authored SVG cross-section: pure-spirit core, six crust layers of human construction, 32 traditions drilling inward) + John 14:6 "I Am the Way, the Truth, and the Life" commentary + 5 focusing questions), **Philosophy** (`essay` — 5 structured panels: Pure Awareness, Strong Opinions Loosely Held, Real-World Constraints, Three Pillars of Communication, and Truth Seeking Converges at Depth with `assets/truth-seekers-convergence.jpg`), **Music** (`profile`), **Movies (17)** (*The Matrix*, *Interstellar*, *Doctor Strange* (2016), *Talladega Nights*, *Walk Hard*, *Office Space*, *Step Brothers*, *Napoleon Dynamite*, *Iron Man 2*, *Pulp Fiction*, *Nacho Libre*, *Idiocracy*, *Due Date*, *Free Solo*, *Monty Python and the Holy Grail*, *Limitless*, *I Am*), **Shows (14)** (*Kung Fu*, *Knight Rider*, *Silicon Valley*, *Curb Your Enthusiasm*, *Parks and Recreation*, *30 Rock*, *24*, *Designated Survivor*, *Breaking Bad*, *Letterkenny*, *Beavis and Butt-Head*, *The Blacklist*, *Boston Legal*, *Between Two Ferns with Zach Galifianakis*).

## 5. Verification & Deployment Workflow
1. **Local Preview:**
   ```bash
   python3 -m http.server 8000
   ```
   Preview at `http://localhost:8000`.
2. **Syntax & Asset Integrity Checks (run after every edit to `data/content.js` or `js/app.js`):**
   ```bash
   node --check data/content.js && node --check js/app.js
   python3 -c 'import re, os; txt = open("data/content.js").read(); paths = re.findall(r"(?:photo|path|url|photoPath):\s*\"(assets/[^\"]+)\"", txt); missing = [p for p in paths if not os.path.exists(p)]; print("Total asset refs:", len(paths), "| Missing:", missing)'
   ```
3. **Commit & Push (GitHub `origin/main`):**
   - Remote: `https://github.com/cglendenning/craigglendenning.com.git`
   - Do not commit/push/deploy unless Craig explicitly asks.
4. **Deploy to Firebase Hosting:**
   ```bash
   npm run deploy
   # runs: firebase deploy --only hosting (project: craigglendenning-com)
   ```
   - `firebase.json` ignores `AGENTS.md`, `README.md`, `package.json`, `firebase.json`, `.git/**`, `.firebase/**`, and dotfiles so internal docs are never published publicly.

## 6. Authoring Conventions for Future Sessions
- **Voice & Tone:** Direct, grounded, intellectually curious, practical. Preserve Craig's exact terminology, examples, and personal experiences verbatim where provided rather than flattening them into generic summaries.
- **Asset Hygiene:** Always ensure every referenced local file in `assets/` exists on disk, check orientation on photos (bake EXIF orientation if needed), and update `Total asset refs` check cleanly.
- **Keep This Doc Current:** Update Section 4 when adding/removing sections, books, mentors, movies, or architectural patterns.
