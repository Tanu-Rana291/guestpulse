# Setup Guide — Build This Project Step by Step in VS Code with Claude

This guide walks you from an empty machine to a running, fully-deliverable
project for **AI-03: Homestay Guest Review Sentiment Classifier**, while also
satisfying every Week 2 and Week 3 deliverable from your internship.

A scaffold matching this guide has already been generated for you (see the
zip you were given). You can either unzip it and continue from Step 4, or
follow Steps 1–3 to understand how it was built and rebuild it yourself with
Claude's help.

---

## Step 0 — Install prerequisites

| Tool | Why | Link |
|---|---|---|
| VS Code | Editor | https://code.visualstudio.com |
| Node.js 20 LTS | Runs Next.js | https://nodejs.org |
| Python 3.12 | Runs FastAPI | https://www.python.org/downloads |
| Docker Desktop | Runs all 3 services together | https://www.docker.com/products/docker-desktop |
| Git | Version control | https://git-scm.com |
| Claude Code extension (or Claude desktop/CLI) | AI pair-programmer inside VS Code | https://docs.claude.com |

In VS Code: **Extensions → search "Claude Code" → Install.** Sign in with
your Anthropic account. This gives you a Claude chat panel that can read,
write, and run commands in your actual project folder — much more useful
for this than copy-pasting code from a chat window.

---

## Step 1 — Unzip / create the project folder

```bash
cd ~/projects
unzip trishul-review-classifier.zip
cd trishul-review-classifier
code .   # opens it in VS Code
```

If you're starting from scratch instead of the provided zip, open an empty
folder in VS Code and tell Claude Code in the chat panel:

> "Set up a folder structure for a project with a frontend/ (Next.js +
> Tailwind), backend/ (FastAPI), database/ (Postgres) and a
> docker-compose.yml tying them together. Also write a README.md
> describing the architecture."

Claude Code will create the files directly in your workspace — review each
one in the diff view before accepting.

---

## Step 2 — Fill in secrets

```bash
cp backend/.env.example backend/.env
```

Open `backend/.env` and paste your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get a key at https://console.anthropic.com if you don't have one. **Never
commit `.env`** — it's already in `.gitignore`.

---

## Step 3 — Run everything with Docker

```bash
docker compose up --build
```

This builds and starts all three services. First build takes a few minutes
(installing npm + pip packages). When it's done:

- Frontend → http://localhost:3000
- Backend Swagger docs → http://localhost:8000/docs
- Postgres → localhost:5432

If a container fails to start, read the error in the terminal, paste it into
the Claude Code chat panel, and ask it to fix the relevant file — this is
the fastest way to debug.

**No Docker?** Run each service manually in 3 terminals:

```bash
# Terminal 1 — database (or install Postgres locally and run database/init.sql)
docker run --name trishul_db -e POSTGRES_USER=trishul -e POSTGRES_PASSWORD=trishul_dev_password -e POSTGRES_DB=review_classifier -p 5432:5432 -v $(pwd)/database/init.sql:/docker-entrypoint-initdb.d/init.sql -d postgres:16-alpine

# Terminal 2 — backend
cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload

# Terminal 3 — frontend
cd frontend
npm install
npm run dev
```

---

## Step 4 — Verify the core feature works

1. Go to http://localhost:3000/dashboard
2. Paste a few lines into the textarea, e.g.:
   ```
   The room was spotless and the host was so welcoming!
   Food was average for the price we paid.
   No hot water for two nights, very disappointing.
   ```
3. Click **Classify Reviews**.
4. A table should appear with sentiment, theme, and a suggested response
   per row — this is your AI-03 deliverable's core interaction.

If it errors, check:
- Is `ANTHROPIC_API_KEY` set in `backend/.env`?
- Is the backend container/process actually running on port 8000?
- Open browser DevTools → Network tab → look at the failed request.

---

## Step 5 — Week 2 deliverables (already scaffolded, verify + commit)

The scaffold already includes:

| Week 2 requirement | File |
|---|---|
| Navbar | `frontend/components/Navbar.jsx` |
| Hero | `frontend/components/Hero.jsx` |
| Card | `frontend/components/Card.jsx` |
| Footer | `frontend/components/Footer.jsx` |
| 4 routes | `app/page.jsx` (Home), `app/about`, `app/login`, `app/dashboard` |
| Tailwind configured | `tailwind.config.js`, `globals.css` |

**Your job now:**

1. Resize the browser to mobile width on each page — confirm no horizontal
   scroll, content wraps. Fix anything that breaks (ask Claude Code: *"the
   Hero section overflows at 375px width, fix the responsive layout"*).
2. Take 3 screenshots (Home desktop, Home mobile via Chrome DevTools device
   toolbar, and Dashboard or About) and combine into one PDF named
   `W2_FrontendScreenshots_[InternID].pdf`.
3. Commit your work in at least 3 commits with messages like:
   ```bash
   git init
   git add frontend/components
   git commit -m "feat: add Navbar, Hero, Card, Footer components"
   git add frontend/app
   git commit -m "feat: set up page routing with 4 routes"
   git add frontend/tailwind.config.js frontend/app/globals.css
   git commit -m "feat: configure Tailwind design tokens"
   ```
4. Push to GitHub and submit the repo URL + screenshot PDF per your LMS
   instructions.

---

## Step 6 — Week 3 deliverables

### 6.1 Figma wireframes

This part is manual — Claude can't open Figma for you. In Figma (free):

1. Create a new file: "Trishul Review Classifier — Wireframes"
2. Lo-fi wireframe (grey boxes, placeholder text, no colour) these 5+
   screens, using your actual page list as a guide:
   - Home
   - Dashboard (the review classifier — this is your "AI feature screen")
   - Login/Signup
   - About
   - Settings (new — sketch even if not built yet)
3. `File → Export frames to PDF` → save as `W3_Wireframes_[InternID].pdf`
4. Set sharing to "Anyone with the link → can view" and copy that link.

### 6.2 Component library (already scaffolded, verify + extend)

| Week 3 requirement | File |
|---|---|
| Button | `frontend/components/ui/Button.jsx` |
| Input | `frontend/components/ui/Input.jsx` |
| Modal | `frontend/components/ui/Modal.jsx` |
| Toast | `frontend/components/ui/Toast.jsx` |
| Loader | `frontend/components/ui/Loader.jsx` |
| index.js exporting all | `frontend/components/ui/index.js` |

All five are already used somewhere real in the app: `Button` and `Input`
on the Login page, `Button`/`Loader`/`Toast` on the Dashboard (the actual
classifier tool doubles as your "demo/showcase page" — that's allowed and
arguably stronger than a separate fake demo page).

Each component already has a JSDoc prop comment at the top of its file —
check `Button.jsx` for the pattern.

### 6.3 Responsive testing (375 / 768 / 1440)

1. Open Chrome DevTools → toggle device toolbar (Cmd/Ctrl+Shift+M).
2. Set custom width to 375px, take a full-page screenshot of `/dashboard`.
3. Repeat at 768px and 1440px.
4. Fix any layout breaks — ask Claude Code to adjust Tailwind breakpoint
   classes (`sm:`, `md:`, `lg:`) if something overflows or misaligns.
5. Combine all 3 (plus the 2 dark/light screenshots below) into
   `W3_ResponsiveScreenshots_[InternID].pdf`.

### 6.4 Dark/light mode toggle

Already implemented:
- `frontend/components/ThemeProvider.jsx` — React Context + `localStorage`
  persistence
- Toggle button is in the Navbar (top right, 🌙/☀️ icon)

Verify it: click the toggle, refresh the page — the theme should persist.
Take one screenshot in light mode and one in dark mode of the same page,
add both to the Responsive Screenshots PDF.

### 6.5 Commit + submit

```bash
git add frontend/components/ui
git commit -m "feat: add Button, Input, Modal, Toast, Loader component library"
git add frontend/components/ThemeProvider.jsx
git commit -m "feat: implement dark/light mode toggle with localStorage persistence"
```

Submit per Week 3 instructions: wireframes PDF, responsive screenshots PDF,
Figma link, GitHub repo URL. Also post your one mandatory forum message
about a technical challenge you hit this week.

---

## Step 7 — The AI-03-specific deliverable: accuracy test report

1. Gather or simulate 20 realistic guest reviews — mix positive, neutral,
   negative, and reviews that touch each theme (food, host, location,
   cleanliness, value, experience). Real anonymized reviews from public
   homestay/Airbnb listings work well; clearly mark which are simulated.
2. Paste all 20 (one per line) into `/dashboard` and classify them in one
   batch.
3. Open `TEST_REPORT_TEMPLATE.md` (included in your project root), fill in
   the results table by manually judging each prediction, and compute
   accuracy.
4. Save/export as PDF or keep as Markdown — submit alongside your repo.

---

## Step 8 — Using Claude effectively for the rest of the build

Good prompts to give Claude Code as you extend this:

- *"Add pagination to the reviews table on /dashboard, 10 rows per page."*
- *"Add a CSV export button that downloads the current results table."*
- *"Write pytest tests for the /api/reviews/classify endpoint, mocking the
  Anthropic call."*
- *"The suggested_response for negative reviews feels generic, tighten the
  system prompt in llm_service.py to be more specific about acknowledging
  the exact complaint."*

Keep commits small and scoped — ask Claude to stage and commit after each
discrete change rather than one giant commit at the end, so your Git
history stays clean and gradeable.

---

## Troubleshooting quick reference

| Symptom | Likely cause |
|---|---|
| `ANTHROPIC_API_KEY` error in backend logs | `.env` not loaded — check `env_file` in docker-compose.yml or that you `source venv` + exported the var manually |
| Frontend can't reach backend (CORS or network error) | Confirm `NEXT_PUBLIC_API_URL` matches where the backend is actually running |
| `relation "reviews" does not exist` | Postgres volume already existed from a previous run without `init.sql` — run `docker compose down -v` then `up --build` again to recreate it |
| Tailwind classes not applying | Check `content` paths in `tailwind.config.js` match your actual file locations |
