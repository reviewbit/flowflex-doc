// Takes the docs screenshots from a live FlowFlex app, filling every form with demo-data.json.
//
//   DOCS_EMAIL=... DOCS_PASSWORD=... DOCS_ORG="Bluebell Goods (demo)" node shoot.mjs [shot-name ...]
//
// DOCS_BASIC_USER / DOCS_BASIC_PASSWORD: the nginx basic-auth login, if the app sits behind one.
// Credentials can also go in ./.env (git-ignored). Read-only by design: every POST/PUT/PATCH/DELETE
// to the API is blocked except sign-in, so nothing is created, submitted to Meta, or sent.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildRewriters } from "./mocks.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
loadEnv(path.join(here, ".env"));
const data = JSON.parse(fs.readFileSync(path.join(here, "demo-data.json"), "utf8"));

const APP = process.env.DOCS_APP_URL || "https://app.dev.flowflex.ai";
// Sign-in and sign-up now live in the main app (the separate login app was retired).
const USERS = process.env.DOCS_USERS_URL || APP;
const API_HOST = new URL(process.env.DOCS_API_URL || "https://api.dev.flowflex.ai").host;
// Without DOCS_EMAIL/DOCS_PASSWORD, you sign in yourself once in a browser window and the session is kept here (git-ignored).
const AUTH_FILE = path.join(here, ".auth.json");
const MANUAL_SIGN_IN = !process.env.DOCS_EMAIL;
// The real branch to work in (it holds a connected channel on dev). Screens show the demo branch names instead.
const DEV_BRANCH = process.env.DOCS_BRANCH || "Kochi";
const OUT = path.resolve(here, process.env.DOCS_OUT || "../../assets");
const CACHE = process.env.DOCS_SHOTS_CACHE || path.join(process.env.HOME, ".cache/docs-shots");
const WRITE_ALLOWED = [/\/login$/, /\/switch-org/, /\/generate-access-token/];
// POST endpoints that only read data (the inbox list and its counters); their responses are rewritten too.
const READ_POSTS = [/^\/api\/chat\/conversations$/, /^\/api\/chat\/conversations\/counts$/,
  // Import upload: answered with a dummy upload link (mocks.mjs); the file never leaves the box.
  /^\/api\/storage\/upload-url$/];
const DUMMY_UPLOAD_HOST = "docs-shots.invalid";
// Endpoints answered from demo data even when a page polls them with POST-free reads.

if (!MANUAL_SIGN_IN && !process.env.DOCS_PASSWORD) throw new Error("Set DOCS_PASSWORD (env or tools/screenshots/.env), or leave DOCS_EMAIL empty to sign in yourself");

// ---------------------------------------------------------------------------
// Shot list. Each shot opens a screen, fills it with demo data, and saves
// <section>/<name>.png. Run a subset by passing shot names on the command line.
// ---------------------------------------------------------------------------
const b = data.broadcast;
const CHAT_NOW = "2026-10-16T10:05:00Z"; // a few minutes after the demo thread's last message
const t = data.templates;
const m = data.lists_and_more;
const shots = {
  // ---- Get started ----
  "get-started/create-account": async (p) => {
    p = await signedOutPage();
    await p.goto(`${USERS}/auth/register`, { waitUntil: "domcontentloaded", timeout: 180000 });
    await p.getByPlaceholder("e.g. Ravi Kulkarni").fill("Alex Lee");
    // Trial length differs per agreement: keep it out of the public screenshot.
    await p.evaluate(() => document.querySelectorAll("p, span, div").forEach((el) => {
      if (el.children.length === 0 && /free trial/i.test(el.textContent || "")) el.style.visibility = "hidden";
    }));
    const phone = p.locator('.su-phone input[type="tel"], input[type="tel"]').first();
    // The box starts with the country code (+44), so type only the local number.
    await phone.click();
    await p.keyboard.press("ControlOrMeta+A");
    await p.keyboard.press("Backspace");
    await phone.pressSequentially(data.user.phone.replace(/^\+44/, ""), { delay: 40 });
    await snap(p, "phone");
    await p.getByPlaceholder("e.g. Ravi Kulkarni").fill("Alex Lee");
    await p.getByPlaceholder("you@company.com").fill(data.user.email);
    return p;
  },
  "get-started/create-organisation": async (p) => {
    // Real path: sign in on the login app, then "Add an organisation" on the organisation picker.
    mocking = false; // the login app reads some of the same responses; its form shows no account data
    if (MANUAL_SIGN_IN) {
      // Already signed in through the saved session: open the page directly.
      p = await pageAt(new Date().toISOString());
    } else {
    p = await signedOutPage();
    await p.goto(`${USERS}/auth/login`, { waitUntil: "domcontentloaded", timeout: 180000 });
    await p.locator("#si-email").fill(process.env.DOCS_EMAIL);
    await p.locator("#si-password").fill(process.env.DOCS_PASSWORD);
    await p.locator("button[type=submit]").click();
    // With the demo data there is one organisation, so sign-in goes straight to the app;
    // the login app's session is set by then, so open its create-organisation page directly.
    // Without demo data, sign-in stops at the organisation picker; either way the login app's
    // session is set, so open its create-organisation page directly (the picker is never captured).
    await p.waitForURL((u) => u.href.startsWith(APP) || u.pathname.includes("/organisations"), { timeout: 180000 });
    await snap(p, "signed-in");
    }
    await p.goto(`${USERS}/users/create-organisation`, { waitUntil: "domcontentloaded", timeout: 180000 });
    await snap(p, "create-org-loaded");
    const name = p.getByPlaceholder("e.g. Spicebox Foods");
    await name.waitFor({ timeout: 120000 });
    await p.waitForLoadState("networkidle").catch(() => {});
    // The form can reset once its data loads: fill again until the values stay.
    for (let i = 0; i < 5; i++) {
      await name.fill(data.brand.name);
      await p.getByPlaceholder("https://").fill(data.brand.website).catch(() => {});
      await p.waitForTimeout(2500);
      if ((await name.inputValue()) === data.brand.name) break;
    }
    await snap(p, "filled");
    mocking = true;
    return p;
  },
  "get-started/app-shell": async (p) => { await go(p, "/"); await p.getByText(/Get started/).first().waitFor({ timeout: 120000 }); await p.waitForTimeout(2000); },
  // ---- WhatsApp setup ----
  "whatsapp/channels-list": async (p) => { await go(p, "/channels"); await p.getByText(data.channel.displayName).first().waitFor(); },
  "whatsapp/templates-list": async (p) => { await go(p, "/templates"); await p.getByText(t.marketing.name).first().waitFor(); },
  "whatsapp/template-select-channel": async (p) => {
    await go(p, "/templates/create_template");
    await pickOption(p, p.locator("#template-channel"), data.channel.displayName);
  },
  "whatsapp/template-edit": async (p) => {
    await go(p, "/templates/create_template");
    await pickOption(p, p.locator("#template-channel"), data.channel.displayName);
    await clickButton(p, "Continue");
    await p.getByText("Marketing", { exact: true }).first().click();
    await clickButton(p, "Continue");
    await p.getByPlaceholder("order_confirmation").fill(t.marketing.name);
    await snap(p, "name");
    const editor = p.locator('textarea[placeholder^="Enter template body"], [contenteditable="true"]').first();
    await editor.scrollIntoViewIfNeeded();
    await editor.click();
    await p.keyboard.type(t.marketing.body, { delay: 4 });
    await p.waitForTimeout(800);
    await p.locator('input[placeholder^="Provide content for {{1}}"], input[placeholder*="ample"]').first().fill(t.marketing.samples["1"]).catch(() => {});
    await snap(p, "body-typed");
    // Name, format, body and preview in one image.
    await p.setViewportSize({ width: data.viewport.width, height: 1500 });
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(800);
  },
  // ---- Audience ----
  "audience/overview-tabs": async (p) => { await go(p, "/audience/profiles"); await p.getByText("Audience overview").first().waitFor(); },
  "audience/add-contact-drawer": async (p) => {
    await go(p, "/audience/profiles");
    await clickButton(p, "Add contact");
    const d = p.locator(".ant-drawer-content:visible").last();
    await d.getByPlaceholder("Joey John").fill(data.contacts[0].name);
    await d.getByPlaceholder("joejohn@gmail.com").fill(data.contacts[0].email);
    await d.getByPlaceholder("Enter phone number").fill(data.contacts[0].phone);
    await d.getByPlaceholder("State or region").fill("Greater Manchester");
    await d.getByPlaceholder("Address 1, Near 1st street").fill("14 Deansgate, Manchester");
  },
  "audience/contact-detail": async (p) => {
    await go(p, "/audience/profile?id=6a1b2c3d4e5f60718293a950");
    await p.getByText(data.contacts[0].name).first().waitFor();
    await p.waitForTimeout(2000);
  },
  "audience/merge-list": async (p) => {
    await go(p, "/audience/groups");
    await p.getByText(m.lists[0].title).first().waitFor();
    await rowAction(p, m.lists[0].title, "Merge group");
  },
  "audience/segment-builder": async (p) => {
    await go(p, "/audience/segments/new");
    await p.getByPlaceholder("Enter segment name").first().fill(m.segments[0].title);
  },
  "audience/tags-table": async (p) => { await go(p, "/audience/tags"); await p.getByText(m.tags[0].name).first().waitFor(); },
  "audience/import-upload": async (p) => { await go(p, "/audience/import/new"); await p.getByText(/Upload/).first().waitFor(); await p.waitForTimeout(2500); },
  "audience/import-map-columns": async (p) => {
    await go(p, "/audience/import/new");
    const chooser = p.waitForEvent("filechooser");
    await p.getByText("Click to upload").click();
    await (await chooser).setFiles(path.join(here, "fixtures/contacts.csv"));
    await p.waitForTimeout(3000);
    await p.getByText("All contacts", { exact: true }).first().click();
    await clickButton(p, /Next: Map columns/);
    await p.waitForTimeout(2000);
  },
  // ---- Broadcasts ----
  "broadcasts/broadcast-list": async (p) => { await go(p, "/broadcast"); await p.getByText(b.name).first().waitFor(); },
  "broadcasts/create-details": async (p) => broadcastStep1(p),
  "broadcasts/create-schedule": async (p) => broadcastStep2(p),
  "broadcasts/publish-modal": async (p) => {
    p = await broadcastStep2(p);
    await clickButton(p, /Review broadcast/); await snap(p, "review"); await clickButton(p, /Publish broadcast/); await p.waitForTimeout(1500);
    return p;
  },
  // ---- Messaging ----
  "broadcasts/report-overview": async (p) => {
    await go(p, "/broadcast");
    await p.getByText(data.broadcast.name).first().click();
    await p.getByText("Overview", { exact: true }).first().waitFor({ timeout: 120000 });
    await p.getByText("Sending schedule").first().waitFor({ timeout: 60000 });
    await broadcastTitleCrumb(p);
    // Whole report in one image: grow the page to the height of its content.
    await p.setViewportSize({ width: data.viewport.width, height: 2800 });
    await p.locator("canvas").first().waitFor({ timeout: 60000 }).catch(() => {});
    await p.waitForTimeout(2500);
    const bottom = await p.evaluate(() => Math.max(...[...document.querySelectorAll("section")].map((el) => el.getBoundingClientRect().bottom)));
    await p.setViewportSize({ width: data.viewport.width, height: Math.min(2800, Math.ceil(bottom) + 32) });
    await p.waitForTimeout(1500);
  },
  "broadcasts/report-recipients": async (p) => {
    await go(p, "/broadcast");
    await p.getByText(data.broadcast.name).first().click();
    await p.getByRole("tab", { name: /Recipients/ }).first().click();
    await p.getByText("Send follow-up").first().waitFor({ timeout: 60000 });
    await broadcastTitleCrumb(p);
    await p.waitForTimeout(1500);
  },
  "messaging/conversations-inbox": async (p) => { p = await pageAt(CHAT_NOW); await go(p, "/chat"); await p.getByText(m.chats[0].name).first().waitFor(); await p.waitForTimeout(1500); return p; },
  "messaging/conversations-composer": async (p) => {
    p = await pageAt(CHAT_NOW);
    await go(p, "/chat");
    await p.getByText(m.chats[0].name).first().click();
    await p.getByText(m.thread[2].text).first().waitFor();
    const box = p.locator('[contenteditable="true"]').last();
    await box.click().catch(() => {});
    await p.keyboard.type("Yes, exchanges are free within 7 days of delivery.", { delay: 5 }).catch(() => {});
    await p.waitForTimeout(800);
    return p;
  },
  "messaging/settings-page": async (p) => { await go(p, "/chat/settings"); await p.getByText("Business hours").first().waitFor(); },
  "messaging/settings-subscription-auto-replies": async (p) => {
    await go(p, "/chat/settings");
    const h = p.getByText("Subscription Auto Replies", { exact: true }).first();
    await h.waitFor();
    await h.evaluate((n) => {
      let sc = n.parentElement;
      while (sc && !(sc.scrollHeight > sc.clientHeight + 10 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      sc = sc || document.scrollingElement;
      const top = n.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
      sc.scrollTop = Math.max(0, top - 140);
    });
    await p.waitForTimeout(500);
  },
  "messaging/quick-replies-table": async (p) => { await go(p, "/chat/settings"); await scrollTo(p, m.quickReplies[0].shortcut); },
  // ---- Workflows ----
  "flows/flows-list": async (p) => { await go(p, "/flows"); await p.getByText("Order status replies").first().waitFor({ timeout: 120000 }); await p.waitForTimeout(2000); },
  "flows/workers-list": async (p) => { await go(p, "/flows?tab=workers"); await p.getByText("Order status replies – Bluebell Goods").first().waitFor({ timeout: 120000 }); await p.waitForTimeout(2000); },
  "help/ai-assistant": async (p) => {
    await go(p, "/broadcast");
    await p.getByRole("button", { name: "Open AI Assistant" }).first().click();
    await p.getByText("How can I help today?").first().waitFor({ timeout: 60000 });
    await p.waitForTimeout(1500);
  },
  // ---- Integrations ----
  "integrations/integrations-page": async (p) => {
    await go(p, "/integrations");
    await p.getByText("Custom integrations").first().waitFor();
    // Shopify setup goes through FlowFlex support, so the docs don't show its card in the App directory.
    await p.locator("article", { has: p.locator("h3", { hasText: /^Shopify$/ }) }).evaluateAll((cards) => cards.forEach((c) => { c.style.display = "none"; }));
  },
  "integrations/custom-integration-events": async (p) => {
    await go(p, "/integrations/custom");
    await p.getByPlaceholder(/Acme CRM Events/i).fill("Bluebell Order Events").catch(() => {});
    await p.getByPlaceholder("e.g. User created").first().fill("Order placed").catch(() => {});
    await p.getByPlaceholder("e.g. user.created").first().fill("order.placed").catch(() => {});
    await p.getByPlaceholder("e.g. User created").first().scrollIntoViewIfNeeded().catch(() => {});
  },
  "integrations/custom-integration-live": async (p) => {
    await go(p, "/integrations");
    await p.locator("article", { hasText: "Bluebell Order Events" }).getByRole("button", { name: /Manage connection/ }).first().click();
    await p.getByText("Credentials", { exact: true }).first().waitFor({ timeout: 120000 });
    await p.waitForTimeout(1500);
  },
  // ---- Account ----
  "account/set-credit-alert": async (p) => { await go(p, "/settings/billing/overview"); await clickButton(p, "Set alert"); },
  "account/account-settings": async (p) => { await go(p, "/settings/account"); await p.getByText("Organisation Details").first().waitFor(); },
  "account/branches": async (p) => { await go(p, "/settings/branches"); await p.getByText(data.workspace.branch).first().waitFor(); },
  "account/team-members": async (p) => { await go(p, "/settings/teams/members"); await p.getByText(m.team[1].name).first().waitFor(); },
  "account/invite-user": async (p) => {
    await go(p, "/settings/teams/invite");
    await p.getByPlaceholder("name@company.com").first().fill("taylor@bluebell.example", { timeout: 180000 });
    await pickOption(p, p.locator(".ant-select", { hasText: "Select role" }).first(), "Support agent").catch(() => {});
    await p.waitForTimeout(1000);
  },


  "account/create-role": async (p) => {
    await go(p, "/settings/teams/roles/create");
    await fillLabel(p, /Role name/i, "Support agent");
    await fillLabel(p, /Description/i, "Replies to customers and manages their own chats.").catch(() => {});
  },
};

// The breadcrumb shows the broadcast's ID: show its name instead, as people know it.
async function broadcastTitleCrumb(p) {
  await p.evaluate(([id, title]) => {
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode()); ) if (n.nodeValue.trim() === id) n.nodeValue = title;
  }, ["6a1b2c3d4e5f60718293a300", data.broadcast.name]);
}

// The schedule must start after "now": the broadcast screens run on a clock set before the demo dates.
const BROADCAST_NOW = "2026-10-31T06:00:00Z";
async function broadcastStep1(p) {
  p = await pageAt(BROADCAST_NOW);
  await go(p, "/broadcast/create");
  await p.getByLabel("Broadcast name").fill(b.name);
  await pickOption(p, p.getByLabel("Select channel"), data.channel.displayName);
  await pickOption(p, p.locator("#templates"), t.marketing.name).catch(() => {});
  await p.waitForTimeout(1500);
  await pickOption(p, p.locator(".ant-select", { hasText: "Static text" }).first(), "Audience field");
  const fieldSelect = p.locator(".ant-select", { has: p.getByPlaceholder("Map {{1}} to an audience field") }).first();
  await (await fieldSelect.count() ? fieldSelect : p.locator(".ant-select", { hasText: "Map {{1}} to an audience field" }).first()).click();
  await p.locator(".ant-select-dropdown:visible").locator(".ant-menu-item, .ant-select-item-option").filter({ hasText: /^Name$/ }).first().click();
  await p.getByPlaceholder("Fallback value for {{1}} if the audience field is empty").fill("there");
  await p.waitForTimeout(800);
  return p;
}

async function broadcastStep2(p) {
  p = await broadcastStep1(p);
  await clickButton(p, "Continue");
  // Audience first: a group, then the schedule (Schedule for later → a day, a time, the time zone).
  await pickOption(p, p.locator("#audience_type"), "Group");
  await pickOption(p, p.locator("#audience_type_id"), m.lists[0].title);
  await p.keyboard.press("Escape");
  await p.getByText("Schedule for later", { exact: true }).click();
  await p.locator('[aria-label="Quick picks"] button').first().click();
  await p.getByLabel("Start time").first().click();
  await p.keyboard.type("10:00 AM");
  await p.keyboard.press("Enter");
  // The time zone comes pre-filled from the organisation (the dev org's is India); pick London unless it is already set.
  const tzSet = await p.getByText(/London/).first().isVisible().catch(() => false);
  if (!tzSet) {
    await p.locator(".ant-select", { has: p.locator("#timezone") }).first().click({ timeout: 5000 }).catch(() => {});
    await p.keyboard.type("London");
    await p.locator(".ant-select-dropdown:visible .ant-select-item-option").filter({ hasText: /London/ }).first().click({ timeout: 5000 }).catch(() => p.keyboard.press("Enter"));
  }
  const perDay = p.getByPlaceholder(/suggested|Channel limit/).first();
  await perDay.fill(String(b.dailySendCount).replace(/\D/g, ""), { timeout: 5000 }).catch(() => {});
  await p.waitForTimeout(800);
  await p.locator("[data-broadcast-schedule]").scrollIntoViewIfNeeded().catch(() => {});
  await snap(p, "schedule");
  return p;
}

// ---------------------------------------------------------------------------
const SURVEY = ["/", "/audience/profiles", "/audience/list", "/audience/segments", "/audience/segments/new", "/audience/tags",
  "/audience/import", "/audience/import/new", "/audience/export", "/chat", "/chat/settings", "/campaigns", "/flows/saved_data",
  "/integrations", "/integrations/shopify", "/integrations/custom", "/settings/billing/overview", "/settings/billing/wallet",
  "/plans", "/settings/account", "/settings/branches", "/settings/teams/members", "/settings/teams/roles", "/settings/teams/invite",
  "/settings/teams/roles/create", "/templates/create_template", "/broadcast/create"];
if (process.env.DOCS_SURVEY) for (const r of SURVEY) shots[`survey${r}`] = async (p) => { await go(p, r); await p.waitForLoadState("networkidle", { timeout: 120000 }).catch(() => {}); await p.waitForTimeout(8000); };
const wanted = process.argv.slice(2);
if (MANUAL_SIGN_IN && (!fs.existsSync(AUTH_FILE) || process.env.DOCS_SIGN_IN_AGAIN)) await manualSignIn();
let browser = await chromium.launch({
  executablePath: findBrowser(),
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  env: {
    ...process.env,
    FONTCONFIG_FILE: path.join(CACHE, "fonts.conf"),
    LD_LIBRARY_PATH: [`${CACHE}/root/usr/lib/x86_64-linux-gnu`, `${CACHE}/root/lib/x86_64-linux-gnu`].join(":"),
  },
});
const contextOptions = {
  viewport: data.viewport,
  deviceScaleFactor: 2,
  locale: "en-GB",
  storageState: MANUAL_SIGN_IN ? AUTH_FILE : undefined,
  timezoneId: b.timeZone,
  httpCredentials: process.env.DOCS_BASIC_USER
    ? { username: process.env.DOCS_BASIC_USER, password: process.env.DOCS_BASIC_PASSWORD || "" }
    : undefined,
};
let context = await browser.newContext(contextOptions);
  // The AI Assistant teaser bubble would cover buttons in every shot: mark it as already seen.
  await context.addInitScript(() => { try { localStorage.setItem("flowflex-support-assistant-teaser-seen", "1"); } catch {} });
// The inbox keeps each chat's latest message under a deployment-specific key; read it from the
// frontend's .env so previews render (the value is used in memory only, never printed).
const chatMessageKey = (() => {
  try {
    const f = process.env.DOCS_FRONTEND_ENV || path.join(process.env.HOME, "code/flowflex/.env");
    const m = fs.readFileSync(f, "utf8").match(/^NEXT_PUBLIC_SUPABASE_MESSAGE_TABLE=\s*"?([^"\n]+)"?/m);
    return m ? m[1].trim() : undefined;
  } catch { return undefined; }
})();
const rewriters = buildRewriters(data, { chatMessageKey, realBranch: DEV_BRANCH });
const unmocked = new Set();
let mocking = false; // switched on after sign-in and branch selection
let currentShot = "";
const unmockedByShot = {};
async function guard(route) {
  const req = route.request();
  const url = new URL(req.url());
  if (url.host === DUMMY_UPLOAD_HOST) return route.fulfill({ status: 200, body: "", headers: { "access-control-allow-origin": "*" } });
  if (url.host !== API_HOST) return route.continue();
  const write = !["GET", "HEAD", "OPTIONS"].includes(req.method());
  const readPost = req.method() === "POST" && READ_POSTS.some((re) => re.test(url.pathname));
  const fakeWrite = mocking && write && rewriters.find((r) => r.synthetic && r.methods.includes(req.method()) && r.re.test(url.pathname));
  if (fakeWrite) return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": req.headers()["origin"] || "*", "access-control-allow-credentials": "true" }, body: JSON.stringify(fakeWrite.fn({})) });
  if (write && !readPost && !WRITE_ALLOWED.some((re) => re.test(url.pathname))) {
    if (process.env.DOCS_VERBOSE) console.log(`  blocked ${req.method()} ${url.pathname}`);
    return route.abort();
  }
  // Replace real customer data with demo data (see mocks.mjs).
  const rw = mocking && (req.method() === "GET" || readPost) && rewriters.find((r) => (readPost || r.methods.includes("GET")) && r.re.test(url.pathname));
  if (readPost && !rw) return route.abort(); // never let real inbox data through unrewritten
  if (!rw) {
    if (mocking && req.method() === "GET") {
      const ep = url.pathname.replace(/[0-9a-f]{24}/g, ":id");
      unmocked.add(ep);
      (unmockedByShot[currentShot] ||= new Set()).add(ep);
    }
    return route.continue();
  }
  if (rw.synthetic) return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": req.headers()["origin"] || "*", "access-control-allow-credentials": "true" }, body: JSON.stringify(rw.fn({}, url)) });
  const res = await route.fetch();
  let body;
  try { body = await res.json(); } catch { return route.fulfill({ response: res }); }
  return route.fulfill({ response: res, json: rw.fn(body, url) });
}
await context.route("**/*", guard);

// A separate, signed-out browser tab for the sign-up screens (same write blocking).
let activePage = null;
async function signedOutPage() {
  const ctx = await browser.newContext({ ...contextOptions, storageState: undefined });
  await ctx.route("**/*", guard);
  activePage = await ctx.newPage();
  return activePage;
}

// The app swaps its sign-in tokens as it runs: keep the newest ones for the next run.
async function saveSession() {
  if (!MANUAL_SIGN_IN || !browser.isConnected()) return;
  await context.storageState({ path: AUTH_FILE }).catch(() => {});
}
// Close an extra tab's context, carrying its (possibly refreshed) sign-in cookies back to the main one.
async function closeExtra(p) {
  const ctx = p.context();
  if (ctx === context) return;
  if (MANUAL_SIGN_IN) {
    const { cookies } = await ctx.storageState().catch(() => ({ cookies: [] }));
    const auth = cookies.filter((c) => /token/i.test(c.name));
    if (auth.length) await context.addCookies(auth).catch(() => {});
  }
  await ctx.close().catch(() => {});
}

// A signed-in tab whose clock is fixed, for screens that compare dates with "now" (the chat reply window).
async function pageAt(iso) {
  const ctx = await browser.newContext({ ...contextOptions, storageState: await context.storageState() });
  await ctx.addInitScript(() => { try { localStorage.setItem("flowflex-support-assistant-teaser-seen", "1"); } catch {} });
  await ctx.route("**/*", guard);
  await ctx.clock.setFixedTime(new Date(iso));
  activePage = await ctx.newPage();
  activePage.setDefaultTimeout(60000);
  return activePage;
}

// DOCS_DEBUG=1: save an image after each named step (out/debug/<shot>-<n>-<step>.png).
let debugStep = 0;
async function snap(p, label) {
  if (!process.env.DOCS_DEBUG) return;
  fs.mkdirSync(path.join(here, "out/debug"), { recursive: true });
  await p.screenshot({ path: path.join(here, "out/debug", `${currentShot.replace("/", "__")}-${++debugStep}-${label}.png`) }).catch(() => {});
}
let page = await context.newPage();
page.setDefaultTimeout(60000);
if (process.env.DOCS_VERBOSE) page.on("console", (m) => { if (m.type() === "error") console.log(`  console: ${m.text().slice(0, 300)}`); });
if (process.env.DOCS_VERBOSE) page.on("pageerror", (e) => console.log(`  pageerror: ${e.message.slice(0, 300)}`));

// DOCS_RECORD=1: log the *shape* (keys and types, never values) of every API response,
// so mocks can match the real format without real data leaving the box.
const shapes = {};
if (process.env.DOCS_RECORD) {
  page.on("response", async (res) => {
    const url = new URL(res.url());
    if (url.host !== API_HOST || !(res.headers()["content-type"] || "").includes("json")) return;
    try {
      const key = `${res.request().method()} ${url.pathname.replace(/[0-9a-f]{24}/g, ":id")}`;
      shapes[key] = { query: [...url.searchParams.keys()], body: shapeOf(await res.json()) };
    } catch {}
  });
}
try {
  await signIn(page);
  mocking = true;
  await go(page, "/");
  await saveSession();
} catch (e) {
  fs.mkdirSync(path.join(here, "out"), { recursive: true });
  await page.screenshot({ path: path.join(here, "out/sign-in-failed.png") });
  console.log(`sign-in failed at ${page.url().split("?")[0]}: ${e.message.split("\n")[0]} (see out/sign-in-failed.png)`);
  await browser.close();
  process.exit(1);
}

// Restart the browser after a crash (low memory on the devbox) and sign in again.
async function relaunch() {
  try { await browser.close(); } catch {}
  browser = await chromium.launch({
  executablePath: findBrowser(),
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  env: {
    ...process.env,
    FONTCONFIG_FILE: path.join(CACHE, "fonts.conf"),
    LD_LIBRARY_PATH: [`${CACHE}/root/usr/lib/x86_64-linux-gnu`, `${CACHE}/root/lib/x86_64-linux-gnu`].join(":"),
  },
});
  context = await browser.newContext(contextOptions);
  // The AI Assistant teaser bubble would cover buttons in every shot: mark it as already seen.
  await context.addInitScript(() => { try { localStorage.setItem("flowflex-support-assistant-teaser-seen", "1"); } catch {} });
  await context.route("**/*", guard);
  page = await context.newPage();
  page.setDefaultTimeout(60000);
  mocking = false;
  await signIn(page);
  mocking = true;
  await go(page, "/");
  console.log("  (browser restarted)");
}

let failed = 0;
for (const [name, run] of Object.entries(shots)) {
  if (wanted.length && !wanted.includes(name)) continue;
  currentShot = name;
  activePage = null;
  mocking = true; // a shot that switched it off and then failed must not leave real data on later shots
  debugStep = 0;
  if (page.isClosed() || !browser.isConnected()) await relaunch();
  try {
    const target = (await run(page)) || page;
    await target.waitForLoadState("networkidle").catch(() => {});
    await target.waitForTimeout(600);
    // The app asks for Inter but does not load it; it must be installed locally (setup.sh).
    if (!(await target.evaluate(() => document.fonts.check('14px "Inter"')))) {
      // Not installed here (e.g. macOS): load it from Google Fonts for the shot.
      await target.addStyleTag({ url: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" }).catch(() => {});
      await target.evaluate(() => document.fonts.ready).catch(() => {});
      await target.waitForTimeout(500);
      if (!(await target.evaluate(() => document.fonts.check('14px "Inter"')))) console.log(`  warning: Inter font not available`);
    }
    if (name.startsWith("survey/")) { console.log(`ok   ${name}`); continue; }
    await target.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
    await scrubPage(target);
    // Inside the app, the demo organisation's name is always on screen (sidebar). If it isn't, the demo data
    // didn't load and the screen may show real data: never save it.
    const inApp = new URL(target.url()).host === new URL(APP).host && !/^\/(auth|users)(\/|$)/.test(new URL(target.url()).pathname);
    if (inApp && !(await target.evaluate((brand) => document.body.innerText.includes(brand), data.brand.name))) {
      throw new Error(`demo organisation name not on screen; not saved (check the mocks)`);
    }
    const file = path.join(OUT, `${name}.png`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await target.screenshot({ path: file });
    if (target !== page) await closeExtra(target);
    else if (page.viewportSize()?.height !== data.viewport.height) await page.setViewportSize(data.viewport);
    console.log(`ok   ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}: ${e.message.split("\n")[0]}`);
    fs.mkdirSync(path.join(here, "out/fail"), { recursive: true });
    await (activePage && !activePage.isClosed() ? activePage : page).screenshot({ path: path.join(here, "out/fail", `${name.replace("/", "__")}.png`) }).catch(() => {});
    if (activePage && !activePage.isClosed() && activePage !== page) await closeExtra(activePage);
    if (/has been closed|crashed/.test(e.message)) await relaunch().catch((err) => console.log(`  relaunch failed: ${err.message}`));
  }
}
await saveSession();
console.log(`not rewritten (check these screens for real data): ${[...unmocked].sort().join(", ")}`);
if (process.env.DOCS_RECORD) {
  fs.mkdirSync(path.join(here, "out"), { recursive: true });
  fs.writeFileSync(path.join(here, "out/api-shapes.json"), JSON.stringify(shapes, null, 1));
  fs.writeFileSync(path.join(here, "out/unmocked-by-shot.json"), JSON.stringify(Object.fromEntries(Object.entries(unmockedByShot).map(([k, v]) => [k, [...v].sort()])), null, 1));
  console.log(`recorded ${Object.keys(shapes).length} endpoint shapes → out/api-shapes.json`);
}
await browser.close();
process.exit(failed ? 1 : 0);

function shapeOf(v, depth = 0) {
  if (depth > 7) return "…";
  if (Array.isArray(v)) return v.length ? [shapeOf(v[0], depth + 1)] : [];
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).map((k) => [k, shapeOf(v[k], depth + 1)]));
  return v === null ? "null" : typeof v;
}

// ---------------------------------------------------------------------------
// Opens a visible browser on the sign-in page; you sign in and pick the organisation, then the session is saved.
async function manualSignIn() {
  const b = await chromium.launch({ executablePath: findBrowser(), headless: false });
  const ctx = await b.newContext({ viewport: data.viewport });
  const p = await ctx.newPage();
  await p.goto(`${USERS}/auth/login`);
  console.log("Sign in in the browser window that just opened (waiting up to 15 minutes)...");
  // Poll rather than wait for a navigation: the app changes its address on the client side.
  const deadline = Date.now() + 15 * 60000;
  let last = "";
  for (;;) {
    const u = new URL(p.url());
    if (u.pathname !== last) { last = u.pathname; console.log(`  at ${u.host}${u.pathname}`); }
    if (u.href.startsWith(APP) && !/^\/(auth|users)(\/|$)/.test(u.pathname)) break;
    if (Date.now() > deadline) throw new Error("timed out waiting for sign-in");
    await p.waitForTimeout(1000);
  }
  await p.waitForLoadState("networkidle").catch(() => {});
  await p.waitForTimeout(3000);
  await ctx.storageState({ path: AUTH_FILE });
  fs.chmodSync(AUTH_FILE, 0o600);
  await b.close();
  console.log("signed in; session saved");
}

async function signIn(p) {
  if (MANUAL_SIGN_IN) {
    await go(p, "/");
    if (new URL(p.url()).pathname.startsWith("/auth")) throw new Error("saved session expired: run again with DOCS_SIGN_IN_AGAIN=1");
    await selectBranch(p, DEV_BRANCH);
    console.log("signed in (saved session)");
    return;
  }
  await p.goto(`${USERS}/auth/login`);
  await p.locator("#si-email").fill(process.env.DOCS_EMAIL);
  await p.locator("#si-password").fill(process.env.DOCS_PASSWORD);
  await p.locator("button[type=submit]").click();
  const org = process.env.DOCS_ORG;
  await p.waitForURL((u) => u.host === new URL(APP).host || u.pathname.includes("/organisations"), { timeout: 180000 });
  if (!p.url().startsWith(APP)) {
    if (!org) throw new Error("Several organisations: set DOCS_ORG to the demo organisation's name");
    await p.getByText(org, { exact: true }).click();
    await p.getByRole("button", { name: "Continue" }).click();
    await p.waitForURL((u) => u.href.startsWith(APP), { timeout: 180000 });
  }
  if ((await p.title()).includes("504") || (await p.content()).includes("504 Gateway")) {
    await go(p, "/");
  }
  await p.waitForLoadState("networkidle").catch(() => {});
  await selectBranch(p, DEV_BRANCH);
  console.log("signed in");
}

// Channels, templates, broadcasts and flows belong to a branch: switch to the demo one
// (top bar name → Switch branch). The app keeps the choice in localStorage for later loads.
async function selectBranch(p, name) {
  // The name/branch block in the top bar opens the profile drawer.
  await p.waitForFunction(() => document.querySelectorAll("header, .ant-layout-header, button").length > 3, null, { timeout: 120000 });
  await p.waitForTimeout(3000);
  const box = await p.evaluate(() => {
    const w = window.innerWidth;
    const hit = [...document.querySelectorAll("div, span")].find((el) => {
      const r = el.getBoundingClientRect();
      return r.top < 70 && r.left > w * 0.7 && r.height > 20 && getComputedStyle(el).cursor === "pointer" && !/\d/.test(el.textContent || "");
    });
    if (!hit) return null;
    const r = hit.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  if (!box) throw new Error("profile block not found in top bar");
  await p.mouse.click(box.x, box.y);
  await p.waitForTimeout(1000);
  // Profile drawer: the organisation/branch card has a "Switch" button that opens "Switch branch".
  const sw = p.getByText("Switch", { exact: true }).first();
  if (await sw.isVisible().catch(() => false)) await sw.click();
  else await p.getByText("Switch branch", { exact: true }).click();
  await p.getByText("Switch branch", { exact: true }).last().waitFor({ timeout: 30000 }).catch(() => {});
  const drawer = p.locator(".ant-drawer-content:visible").last();
  await drawer.getByText(name, { exact: true }).first().click();
  await p.waitForTimeout(2000);
  const stored = await p.evaluate(() => localStorage.getItem("branch_id"));
  console.log(`branch: ${name} (${stored ? "saved" : "NOT saved"})`);
}

async function go(p, route) {
  // The devbox runs `next dev`, which compiles a page on first visit; allow for it.
  // nginx returns 504 while a page compiles; wait and retry.
  for (let attempt = 1; ; attempt++) {
    const res = await p.goto(APP + route, { waitUntil: "domcontentloaded", timeout: 180000 });
    if (!res || res.status() < 500 || attempt === 6) break;
    console.log(`  ${route}: ${res.status()}, retrying (${attempt})`);
    await p.waitForTimeout(20000);
  }
  await p.waitForLoadState("networkidle").catch(() => {});
}

// Last line of defence before a screenshot: devbox host names and real-looking database IDs on screen.
async function scrubPage(p) {
  // Toasts come from blocked writes (e.g. "Failed to mark conversation as read"): never show them.
  await p.addStyleTag({ content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher, .ant-message, .ant-notification { display: none !important; }" }).catch(() => {});
  // The floating AI Assistant button covers drawer footers: hide it except in the shot about it.
  if (currentShot !== "help/ai-assistant") await p.evaluate(() => document.querySelectorAll('button[aria-label="Open AI Assistant"]').forEach((btn) => {
    let el = btn;
    while (el.parentElement && el.parentElement !== document.body && el.parentElement.children.length === 1) el = el.parentElement;
    el.style.visibility = "hidden";
  })).catch(() => {});
  // Trial length differs per agreement: never show it.
  await p.evaluate(() => document.querySelectorAll("body *").forEach((el) => {
    if (el.children.length <= 2 && /\d+[- ]day free trial/i.test(el.textContent || "") && (el.textContent || "").length < 80) el.style.visibility = "hidden";
  })).catch(() => {});
  await p.evaluate(([realEmail, demoEmail]) => {
    const realLocal = realEmail ? realEmail.split("@")[0] : null;
    const fakeId = (m) => (m.startsWith("6a1b2c3d") ? m : "6a1b2c3d4e5f60718293a" + m.slice(-3));
    const fix = (t) => (realEmail ? t.split(realEmail).join(demoEmail) : t).replace(/https?:\/\/api\.(zen-tesla|dev)\.flowflex\.ai/g, "https://api.flowflex.ai").replace(/[a-z0-9-]+\.(zen-tesla|dev)\.flowflex\.ai/g, "app.flowflex.ai")
      .replace(/\b[0-9a-f]{24}\b/g, fakeId);
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode()); ) { const v = fix(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    for (const el of document.querySelectorAll("input, textarea")) { const v = fix(el.value); if (v !== el.value) el.value = v; }
    if (realLocal && realLocal.length > 3 && document.body.innerText.includes(realLocal)) console.warn("scrub: real account name still visible");
  }, [process.env.DOCS_EMAIL || "", data.user.email]);
}

async function pickOption(p, select, text) {
  await select.click();
  const opt = p.locator(".ant-select-dropdown:visible .ant-select-item-option");
  await (text ? opt.filter({ hasText: text }).first() : opt.first()).click();
}

async function fillLabel(scope, label, value) {
  const el = scope.getByLabel(label).first();
  await el.fill(value);
}

async function clickButton(p, name) {
  await p.getByRole("button", { name }).first().click();
  await p.waitForTimeout(800);
}

async function rowAction(p, rowText, action) {
  const row = p.locator("tr", { hasText: rowText }).first();
  const direct = row.getByText(action, { exact: true });
  if (await direct.count()) return direct.first().click();
  await row.locator("button, .ant-dropdown-trigger").last().click();
  await p.getByText(action, { exact: true }).last().click();
}

async function scrollTo(p, text) {
  const el = p.getByText(text, { exact: true }).first();
  await el.waitFor();
  await el.evaluate((n) => n.scrollIntoView({ block: "start" }));
  await p.evaluate(() => window.scrollBy(0, -90));
}

async function pickFirstOption(p, select) {
  const el = typeof select === "string" ? p.locator(select) : select;
  await el.click();
  await p.locator(".ant-select-dropdown:visible .ant-select-item-option").first().click();
}

function findBrowser() {
  if (process.env.DOCS_BROWSER) return process.env.DOCS_BROWSER;
  const mac = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  if (process.platform === "darwin" && fs.existsSync(mac)) return mac;
  const dir = path.join(CACHE, "browsers");
  const shell = fs.readdirSync(dir).find((d) => d.startsWith("chromium_headless_shell"));
  if (!shell) throw new Error("Run ./setup.sh first");
  return path.join(dir, shell, "chrome-linux", "headless_shell");
}

function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*"?(.*?)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/\\(["\\])/g, "$1");
  }
}
