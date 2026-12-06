# BriefReady | CODERAIDERS • CodeCrafters

## Run the offline demo

Open BriefReady.html directly in Edge or Chrome. No build, login or key is required. Use Try a sample → Use sample reply → Update scope → Brief → Print / PDF. Choose Save as PDF. Projects live in the current tab's session storage. Export before closing. Clear session removes local copies only.

## Connect Gemini on Windows

1. Extract the entire ZIP. Install Python 3.11–3.13 if needed. Double-click Start-Windows.bat. It installs dependencies in an isolated environment.
2. Paste the API key into the terminal's hidden prompt and press Enter. Leave the terminal open. The launcher opens http://127.0.0.1:8000 on this computer. Closing the process discards the prompted key. Never put a secret in the HTML, GitHub or chat.
3. On a new project, tick the Gemini consent checkbox before analysing. Look under Questions for verified-quote suggestions. Only use synthetic or redacted messages. All messages in this project go to Google when enabled. Keep your Google project on the free tier without billing. Model availability and quotas vary. To change the default gemini-3.5-flash-lite, copy .env.example to .env and set GEMINI_MODEL to an available free model ID. Failure leaves the local rules usable. Never put .env in a shared zip.
4. On macOS/Linux run python3 -m venv .venv, source .venv/bin/activate, pip install -r requirements.txt, then python launch.py.

## Optional Supabase accounts

Use a free project. Run schema.sql in its SQL editor. Copy .env.example to .env. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (public publishable key only, never a service role or secret key). Set the auth site URL to http://127.0.0.1:8000. Restart the launcher. Use the person icon for an email magic link. Open the link in the same browser. Save explicitly on each project. Load saved projects from Account. Cloud saves are snapshots, with no automatic conflict resolution. Removing a local project does not delete a saved row. Delete cloud rows in Supabase. Test isolation with two accounts before using real data.

## Development

Compiled assets are included. With Node 22.12+ run npm ci, npm test, npm run build. For hot reload use npm run dev with the backend on port 8000. Source entry is main.jsx. rules.mjs contains client-side decisions, dependency traversal and priority scores. server.py serves dist and handles Gemini and quote filtering. Run python test_server.py after installing requirements. Optional browser tests use pip install playwright, python -m playwright install chromium, python smoke.py on Linux. CHROME can specify a local executable.

To publish source, initialise Git in the extracted folder, commit it and run gh repo create BriefReady --private --source=. --push after gh auth login. Check git status before committing. The included .gitignore excludes credentials. The included build can run locally with no hosting cost. Public hosting requires separate configuration. Keep this server local until the Gemini endpoints have authentication, per-user quotas and request size limits at the proxy.

## Review limitations

This is an English website prototype. Statement matching uses heuristics, with limited handling of mixed clauses, references, dates, conditions and contradictions. Verify every item. The readiness percentage counts confirmed and excluded decisions over the current catalogue. Priority scores are estimates. Gemini proposes questions paired with matching text. It cannot mark commitments confirmed. Local decisions are editable browser state, not tamper-proof records. User edits remove verified status. New replies regenerate the checklist and brief. The history tracks client statements per decision, not collaborative edits. Scope Orbit and the folded loading indicator use CSS perspective and SVG. Small screens switch to a list. The sample is fictional. No live Gemini, Supabase, Windows or hosted deployment tests are claimed.
