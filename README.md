# Pokémon Champions · Portland Regional Dashboard

A live ops tournament management dashboard built as a portfolio piece for The Pokémon Company International's Manager, Competitive Programs role.

## Deploy to Vercel (5 steps)

### 1. Install dependencies locally (optional — just to test)
```bash
npm install
npm run dev
```
Visit http://localhost:5173 to preview.

### 2. Push to GitHub
- Go to github.com and create a new repository (e.g. `pokemon-champions-dashboard`)
- In your terminal, run:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pokemon-champions-dashboard.git
git push -u origin main
```

### 3. Deploy on Vercel
- Go to vercel.com and sign up with your GitHub account
- Click "Add New Project"
- Import your `pokemon-champions-dashboard` repository
- Leave all settings as default (Vercel auto-detects Vite)
- Click "Deploy"

### 4. Get your URL
Vercel will give you a live URL like:
`https://pokemon-champions-dashboard.vercel.app`

You can also add a custom domain in Vercel's settings if you want something like:
`kyle-spielbusch.vercel.app`

### 5. Paste the URL
Add the live URL to the "Website" field on your TPCi application.

---

## Project Structure
```
pokemon-dashboard/
├── index.html          # Entry HTML
├── vite.config.js      # Vite config
├── package.json        # Dependencies
└── src/
    ├── main.jsx        # React entry point
    └── App.jsx         # Main dashboard component
```

## Built With
- React 18
- Vite
- Inline styles (no CSS framework dependencies)
