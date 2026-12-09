# Docs screenshots

Takes the screenshots used in these docs from a live FlowFlex app, with every form filled from
[`demo-data.json`](demo-data.json) so all images show the same fictional brand (Bluebell Goods),
contacts, templates and broadcast.

The script is read-only: it blocks every POST/PUT/PATCH/DELETE to the API except sign-in, so it
never creates, submits to Meta, or sends anything.

By default it runs against the dev app (`app.dev.flowflex.ai`). Set `DOCS_APP_URL` and `DOCS_API_URL` for another one.

**On a Mac** (uses your installed Google Chrome):

```bash
cd tools/screenshots
npm install
node shoot.mjs             # first run opens Chrome: sign in yourself, pick the demo organisation
node shoot.mjs broadcasts/create-details   # one shot
```

The session is kept in `.auth.json` (git-ignored) and refreshed after each run. If it expires, run with
`DOCS_SIGN_IN_AGAIN=1`. For chat previews, set `DOCS_FRONTEND_ENV` to the frontend's `.env`.

**On a Linux box without a desktop:**

```bash
cd tools/screenshots
./setup.sh                 # once: Playwright + headless Chromium in ~/.cache/docs-shots (no sudo)
./configure.sh             # asks for the logins (passwords hidden), saves .env
node shoot.mjs             # all shots → assets/<section>/<name>.png
```

Then copy the new images over the ones in `.gitbook/assets/`, which the pages use.

Rules for every screenshot:

- Use a demo organisation that contains only the data in `demo-data.json`.
- Viewport 1440 × 900 at 2× scale, light theme, time zone Europe/London.
- To change the content, edit `demo-data.json`, not the script.
