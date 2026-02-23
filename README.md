# JohnTrack (Powered by obsidian)

Standalone Next.js demo app for JohnTrack (Powered by obsidian), with an ad tracking and attribution dashboard UI including:

- campaign command center
- source/channel filtering
- live event stream selection
- automation toggles
- integrations status panel
- Meta (Facebook/Instagram) placement and ad drilldowns

## Run Locally

```bash
npm install
npm run dev -- --port 3002
```

Open [http://localhost:3002](http://localhost:3002).

## Deploy (Vercel)

1. Push this folder to its own GitHub repo (recommended repo name: `johntrack-demo`)
2. Import that repo into [Vercel](https://vercel.com/)
3. Deploy (no environment variables required for the current demo)

## GitHub (Separate Repo)

From this directory:

```bash
git init
git add .
git commit -m "Initial JohnTrack demo"
```

Then create a new GitHub repository and connect it:

```bash
git branch -M main
git remote add origin <your-new-repo-url>
git push -u origin main
```

## Notes

- This is a frontend demo / prototype, not a production tracking backend.
- It uses local mock data for charts, campaign rows, and Meta placement/ad drilldowns.
# JohnTrack
