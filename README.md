# LabSimplify
Your Lab Results, Made Simple.

## Run locally (Node 20+)
    npm install
    npm run dev          # AI shows demo mode here
For AI locally: `cp .env.example .env.local`, add your key, then `npx vercel dev`.

## Push to GitHub
Create an empty repository, then:

    git init && git add . && git commit -m "LabSimplify MVP"
    git branch -M main
    git remote add origin https://github.com/YOUR_NAME/labsimplify.git
    git push -u origin main

## Deploy on Vercel
1. Add New > Project, and import the repository. The Vite preset is detected; `api/explain.js` becomes a serverless function.
2. Under Environment Variables add `ANTHROPIC_API_KEY` (from the Claude Console) and optionally `ANTHROPIC_MODEL`.
3. Click Deploy. After changing variables, redeploy.

## Before public launch
- Have a clinician review the wording and AI output.
- Add rate limiting to `/api/explain` (it is public and uses your paid key) and set a spend limit.
- Check the data protection laws that apply to you, and add a contact address.
