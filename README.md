# 🔗 DevLinks — Personal Developer Link Dashboard

A beautiful, fast personal website to showcase all your developer profiles in one place. Built with React, deployable to Vercel in minutes.

## ✨ Features

- **Dashboard** — Manage all your links with add/edit/delete
- **Public Profile** — Shareable page at `/profile`
- **Click Tracking** — See how many times each link was clicked
- **Platform Support** — GitHub, LeetCode, CodeChef, LinkedIn, Twitter/X, Codeforces, Portfolio, and more
- **Private Links** — Mark links as private to hide from public profile
- **Zero Backend** — All data stored in localStorage, no server needed
- **Vercel Ready** — Deploy in 2 minutes

## 📁 Project Structure

```
devlinks/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LinkCard.js        # Individual link card with actions
│   │   ├── LinkModal.js       # Add/edit link dialog
│   │   ├── ProfileModal.js    # Edit profile dialog
│   │   └── Toast.js           # Notification component
│   ├── context/
│   │   └── AppContext.js      # Global state (profile + links)
│   ├── pages/
│   │   ├── Dashboard.js       # Admin dashboard (/
│   │   └── PublicProfile.js   # Public page (/profile)
│   ├── styles/
│   │   ├── global.css
│   │   ├── Dashboard.css
│   │   ├── LinkCard.css
│   │   ├── Modal.css
│   │   ├── PublicProfile.css
│   │   └── Toast.css
│   ├── utils/
│   │   ├── platforms.js       # Platform icons, colors, metadata
│   │   └── storage.js         # localStorage helpers
│   ├── App.js                 # Routes
│   └── index.js
├── vercel.json                # SPA routing config
└── package.json
```

## 🚀 Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install
npm run build
npx vercel --prod
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Leave all settings default → **Deploy**
4. Done! Your site is live 🎉

### Option C — Local dev
```bash
npm install
npm start
# Open http://localhost:3000
```

## 🎯 How to Use

1. Open your site → fill in your **name, tagline, bio**
2. Click **+ Add Link** → choose platform → paste your URL
3. Share your `/profile` URL with the world
4. Dashboard at `/` shows click stats for each link

## 🛠 Tech Stack
- React 18 + React Router v6
- CSS custom properties (no Tailwind/MUI)
- localStorage for persistence
- `uuid` for generating IDs
