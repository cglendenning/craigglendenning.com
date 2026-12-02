# craigglendenning.com

Personal website built around three pillars: **Mind**, **Body**, and **Spirit**.

## Structure

- `index.html` — Main page shell
- `styles/main.css` — Design system (light & dark themes, pillar-adaptive accents)
- `data/content.js` — Bio copy, mentors, and all section entries (edit this file to update the site)
- `js/app.js` — Client-side hash router, theme toggle, and live photo previewer
- `firebase.json` — Ready-to-deploy Google Firebase Hosting config
- `assets/craig.jpg` — Drop your portrait photo here to display it automatically on the homepage
- `assets/mentors/<slug>.jpg` — Drop mentor photos here to display them automatically on each mentor card

## Local Development

```bash
npm run dev
# or
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deploying in the Google Ecosystem ($0/month)

Your domain `craigglendenning.com` is registered at **Squarespace Domains** (renewed through Feb 2027) with no conflicting DNS records.

### Recommended: Firebase Hosting (Google Cloud — $0/month Spark Plan)
- Runs on Google's global CDN with automatic HTTPS and zero server management.
- Free Spark plan covers 10 GB hosting storage and 360 MB/day transfer (more than enough for a personal static site).
- `firebase.json` is already configured in this repo.

**Deploy steps when ready:**
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Sign in with your Google account: `firebase login`
3. Initialize/link a Firebase project: `firebase init hosting` (select existing `public: "."`)
4. Deploy: `firebase deploy`
5. Connect `craigglendenning.com` under **Firebase Console → Hosting → Add custom domain**, then copy the DNS records into **Squarespace Domains → DNS Settings**.
