/**
 * End-to-end checks against a running build and a TEST database.
 *   BASE_URL=http://localhost:3000 npm run test:e2e
 * Signs in with ADMIN_EMAIL / ADMIN_PASSWORD, creates temporary records and removes them.
 */
import { randomBytes } from "node:crypto";
import nextEnv from "@next/env";
import { chromium } from "playwright-core";
import sharp from "sharp";

nextEnv.loadEnvConfig(process.cwd());
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
if (!/localhost|127\.0\.0\.1/.test(BASE) && process.env.ALLOW_REMOTE !== "1") throw new Error("Refusing to create test data on a remote site.");
const results = [];
const check = (name, ok, detail = "") => {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `  ${detail}`}`);
};
const tag = `QA-${randomBytes(3).toString("hex")}`;
const ip = `10.0.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;
const post = (path, body, headers = {}) => fetch(BASE + path, { method: "POST", body, headers: { origin: BASE, "x-real-ip": ip, ...headers } });
const html = async (path) => (await fetch(BASE + path)).text();

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, acceptDownloads: true, extraHTTPHeaders: { "x-real-ip": ip } });
const page = await context.newPage();
page.setDefaultTimeout(15000);
// Next keeps previously visited screens mounted but hidden, so only match visible fields.
const byLabel = page.getByLabel.bind(page);
page.getByLabel = (...args) => byLabel(...args).filter({ visible: true });
const problems = [];
page.on("console", (m) => m.type() === "error" && problems.push(`${page.url()} ${m.text()}`));
page.on("pageerror", (e) => problems.push(`${page.url()} ${e.message}`));
page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
// Chrome never reports the end of background revalidation for cached prefetches, so the idle wait is capped.
const go = (path) => page.goto(BASE + path, { waitUntil: "load", timeout: 60000 }).then(() => page.waitForLoadState("networkidle", { timeout: 1800 }).catch(() => {}));
const toast = (text) => page.getByText(text, { exact: false }).last().waitFor();

try {
  // ---- Public pages, links and responsive layout
  const links = new Set();
  for (const path of ["/", "/about", "/services", "/testimonials", "/contact", "/privacy"]) {
    await go(path);
    const info = await page.evaluate(() => ({
      h1: document.querySelectorAll("h1").length,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      noAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
      hrefs: [...document.querySelectorAll("a")].map((a) => a.getAttribute("href")),
    }));
    check(`${path} metadata, one h1, alt text`, info.h1 === 1 && info.title && info.description && info.canonical && !info.noAlt, JSON.stringify(info));
    info.hrefs.forEach((h) => links.add(h));
  }
  check("No empty or dummy links", ![...links].some((h) => !h || h === "#"));
  for (const h of [...links].filter((x) => x.startsWith("/"))) {
    const [url, hash] = h.split("#");
    const res = await fetch(BASE + (url || "/"));
    const ok = res.ok && (!hash || (await res.text()).includes(`id="${hash}"`));
    if (!ok) check(`Link ${h}`, false, res.status);
  }
  check(`${links.size} links checked`, true);
  for (const width of [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const wide = [];
    for (const path of ["/", "/about", "/services", "/testimonials", "/contact", "/privacy"]) {
      await go(path);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) wide.push(path);
    }
    check(`No horizontal overflow at ${width}px`, !wide.length, wide.join());
  }
  check("Sitemap and robots", (await html("/sitemap.xml")).includes("/services") && (await html("/robots.txt")).includes("/admin"));
  check("404 page status", (await fetch(`${BASE}/not-a-page`)).status === 404);

  // ---- Mobile menu
  await page.setViewportSize({ width: 390, height: 844 });
  await go("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Services" }).click();
  await page.waitForURL("**/services");
  await page.getByRole("navigation", { name: "Mobile" }).waitFor({ state: "detached" });
  check("Mobile menu navigates and closes", true);
  await page.setViewportSize({ width: 1366, height: 900 });

  // ---- Gallery filter and lightbox
  await go("/");
  const gallery = page.locator("section", { has: page.locator("#showcase-heading") });
  await gallery.getByRole("button", { name: "Window frosting" }).click();
  await page.waitForTimeout(600);
  check("Gallery filter", (await gallery.getByRole("button", { name: /^View larger/ }).count()) === 1);
  await gallery.getByRole("button", { name: "All", exact: true }).click();
  await gallery.getByRole("button", { name: /^View larger/ }).first().click();
  const first = await page.getByRole("dialog").getByRole("heading").textContent();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(200);
  const second = await page.getByRole("dialog").getByRole("heading").textContent();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached" });
  check("Lightbox keyboard controls", first !== second);

  // ---- Quote form
  await go("/services");
  await page.locator("#service-picker").selectOption("security-film");
  await page.getByRole("link", { name: "Start My Quote" }).click();
  const dialog = page.getByRole("dialog");
  check("Service picker prefills the form", (await dialog.getByLabel("Service required").inputValue()) === "security-film");
  await dialog.getByRole("button", { name: "Send Quote Request" }).click();
  check("Form shows validation errors", await dialog.getByText("Enter a valid email address").isVisible());
  await dialog.getByLabel("Full name").fill(`=${tag} Customer`);
  await dialog.getByLabel("Email address").fill("qa@example.com");
  await dialog.getByLabel("Phone number").fill("(416) 555-0100");
  await dialog.getByLabel("Customer type").selectOption("Business");
  await dialog.getByLabel("Project location").fill("Toronto");
  await dialog.getByLabel("Preferred contact method").selectOption("Email");
  await dialog.getByLabel("Project description").fill("Automated test. <b>Two</b> vans need lettering.");
  const photo = await sharp({ create: { width: 900, height: 600, channels: 3, background: "#ec008c" } }).jpeg().toBuffer();
  await dialog.locator('input[type="file"]').setInputFiles({ name: "ref.jpg", mimeType: "image/jpeg", buffer: photo });
  await dialog.getByText("Image ready to send").waitFor();
  await dialog.getByRole("checkbox").check();
  await dialog.getByRole("button", { name: "Send Quote Request" }).click();
  await dialog.getByText("Your reference:").waitFor();
  const reference = await dialog.locator("strong").textContent();
  check("Quote request saved", /^PG-/.test(reference));
  await go("/contact?service=window-tinting");
  check("Contact page reads service from link", (await page.locator("#quote").getByLabel("Service required").inputValue()) === "window-tinting");

  // ---- Review submission
  await go("/testimonials");
  const review = page.locator("#review");
  await review.getByLabel("Your name").fill(`${tag} Reviewer`);
  await review.getByLabel("Email address").fill("qa-review@example.com");
  await review.getByLabel("Rating").selectOption("5");
  await review.getByLabel("Your review").fill("Automated test review that should wait for approval.");
  await review.getByRole("checkbox").check();
  await review.getByRole("button", { name: "Submit Review" }).click();
  await review.getByText("Thank you for your review.").waitFor();
  check("Review is not public before approval", !(await html("/testimonials")).includes(tag));

  // ---- Unauthorized access and API protection
  const signedOut = await fetch(`${BASE}/admin/dashboard`, { redirect: "manual" });
  check("Signed-out admin page redirects", signedOut.status === 307 && signedOut.headers.get("location").includes("/admin/login"));
  const forged = await (await fetch(`${BASE}/admin/inquiries`, { headers: { cookie: "pgink_session=forged" } })).text();
  check("Forged cookie reveals nothing", !forged.includes(tag));
  check("CSV export needs sign-in", (await fetch(`${BASE}/api/admin/inquiries/export`)).status === 401);
  const upload = (buffer, type, folder) => {
    const f = new FormData();
    f.set("file", new File([buffer], "x.jpg", { type }));
    f.set("folder", folder);
    return f;
  };
  check("Upload needs sign-in", (await post("/api/upload", upload(photo, "image/jpeg", "misc"))).status === 401);
  check("Cross-site post blocked", (await post("/api/testimonials", "{}", { origin: "https://evil.example" })).status === 403);
  check("Private folder is never public", (await fetch(`${BASE}/api/uploads/inquiries/a.webp`)).status === 404);
  check("Path traversal rejected", (await fetch(`${BASE}/api/uploads/misc/..%2f..%2fsecret.webp`)).status === 404);
  const limited = [];
  for (let i = 0; i < 5; i++) {
    const body = JSON.stringify({ name: tag, company: "", email: "a@example.com", service: "", rating: "", content: "Rate limit test entry, remove me.", consent: "yes" });
    limited.push((await post("/api/testimonials", body, { "Content-Type": "application/json", "x-real-ip": `${ip}9` })).status);
  }
  check("Review rate limit", limited.join() === "200,200,200,429,429", limited.join());
  const unexpected = problems.filter((p) => !p.includes("not-a-page"));
  check("No console, hydration or image errors on public pages", !unexpected.length, unexpected.slice(0, 5).join("\n"));
  problems.length = 0;

  // ---- Sign in
  await go("/admin/login");
  await page.getByLabel("Email address").fill(process.env.ADMIN_EMAIL);
  await page.getByLabel("Password").fill("wrong-password-123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByText("do not match").waitFor();
  check("Wrong password rejected", true);
  await page.getByLabel("Email address").fill(process.env.ADMIN_EMAIL);
  await page.getByLabel("Password").fill(process.env.ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.waitForURL("**/admin/dashboard");
  await page.getByRole("heading", { name: "Recent inquiries" }).waitFor();
  const cookie = (await context.cookies()).find((c) => c.name === "pgink_session");
  check("Session cookie flags", cookie.httpOnly && cookie.sameSite === "Lax" && cookie.secure);
  const auth = { cookie: `pgink_session=${cookie.value}` };

  // ---- Inquiries
  await go(`/admin/inquiries?q=${reference}`);
  await page.getByRole("link", { name: new RegExp(tag) }).click();
  await page.getByRole("heading", { name: "Internal notes" }).waitFor();
  check("Private attachment loads for admin", await page.getByAltText("Reference image from the customer").evaluate(async (i) => { await i.decode(); return i.naturalWidth > 0; }));
  const attachment = await page.getByAltText("Reference image from the customer").getAttribute("src");
  check("Private attachment blocked when signed out", (await fetch(BASE + attachment)).status === 401);
  await page.getByLabel("Status").selectOption("Contacted");
  await toast("Status changed to Contacted");
  await page.getByLabel("Add a note").fill("Called the customer.");
  await page.getByRole("button", { name: "Add Note" }).click();
  await page.getByText("Called the customer.").first().waitFor();
  check("Status and notes", true);
  const csv = await (await fetch(`${BASE}/api/admin/inquiries/export?q=${reference}`, { headers: auth })).text();
  check("CSV export, filtered, formula-safe", csv.includes(reference) && csv.includes(`"'=${tag}`) && csv.split("\r\n").length === 2, csv);
  await page.getByRole("button", { name: "Delete inquiry" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete" }).click();
  await page.waitForURL("**/admin/inquiries");
  check("Inquiry deleted with attachment", (await fetch(BASE + attachment, { headers: auth })).status === 404);

  // ---- Testimonials
  await go("/admin/testimonials?status=pending");
  await page.getByRole("listitem").filter({ hasText: `${tag} Reviewer` }).getByRole("button", { name: "Approve" }).click();
  await toast("Testimonial updated");
  const reviewsHtml = await html("/testimonials");
  check("Approved review appears without redeploy", reviewsHtml.includes(`${tag} Reviewer`) && !reviewsHtml.includes("qa-review@example.com"));
  check("Homepage shows the approved review", (await html("/")).includes(`${tag} Reviewer`));
  await go("/admin/testimonials");
  for (let left = await page.getByRole("listitem").filter({ hasText: tag }).count(); left > 0; left--) {
    await page.getByRole("listitem").filter({ hasText: tag }).first().getByRole("button", { name: "Delete" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Delete" }).click();
    await page.getByRole("dialog").waitFor({ state: "detached" });
    await page.waitForTimeout(700);
  }
  check("Testimonials deleted and removed from site", !(await html("/testimonials")).includes(tag));

  // ---- Upload API
  check("Bad folder rejected", (await post("/api/upload", upload(photo, "image/jpeg", "inquiries"), auth)).status === 400);
  check("Disguised file rejected", (await post("/api/upload", upload(Buffer.from("<script>alert(1)</script> padding"), "image/jpeg", "misc"), auth)).status === 422);
  check("SVG rejected", (await post("/api/upload", upload(Buffer.from("<svg/>"), "image/svg+xml", "misc"), auth)).status === 422);

  // ---- Gallery CRUD, with an original over 4 MB to exercise browser compression
  const noise = await sharp(randomBytes(1700 * 1100 * 3), { raw: { width: 1700, height: 1100, channels: 3 } }).png().toBuffer();
  check("Test image is between 4 and 8 MB", noise.length > 4.2e6 && noise.length < 8.3e6, noise.length);
  await go("/admin/gallery/new");
  await page.getByLabel("Title").fill(`${tag} Project`);
  await page.getByLabel("Image description").fill("Test pattern");
  await page.locator('input[type="file"]').setInputFiles({ name: "big.png", mimeType: "image/png", buffer: noise });
  await toast("Image uploaded");
  await page.getByRole("button", { name: "Save Changes" }).click();
  await page.waitForURL("**/admin/gallery");
  const home1 = await html("/");
  check("New gallery item appears on homepage", home1.includes(`${tag} Project`));
  const row = page.getByRole("listitem").filter({ hasText: `${tag} Project` });
  await row.getByRole("link", { name: `${tag} Project`, exact: true }).click();
  await page.getByRole("button", { name: "Replace image" }).waitFor();
  await page.reload({ waitUntil: "load" });
  await page.getByRole("button", { name: "Replace image" }).waitFor();
  const imageUrl = async () => decodeURIComponent(await page.getByAltText("Current image").getAttribute("src")).match(/\/api\/uploads\/[\w/-]+\.\w+/)[0];
  const oldUrl = await imageUrl();
  const served = await fetch(BASE + oldUrl);
  check("Stored image headers", served.ok && served.headers.get("content-type") === "image/webp" && served.headers.get("cache-control").includes("immutable") && Number(served.headers.get("content-length")) < 4.2e6);
  check("Conditional request returns 304", (await fetch(BASE + oldUrl, { headers: { "if-none-match": served.headers.get("etag") } })).status === 304);
  await page.locator('input[type="file"]').setInputFiles({ name: "new.jpg", mimeType: "image/jpeg", buffer: photo });
  await toast("Image uploaded");
  await page.waitForFunction((u) => !decodeURIComponent(document.querySelector('img[alt="Current image"]').src).includes(u), oldUrl);
  const newUrl = await imageUrl();
  check("Old image kept until save", (await fetch(BASE + oldUrl)).ok);
  await page.getByRole("button", { name: "Save Changes" }).click();
  await page.waitForURL("**/admin/gallery");
  check("Replaced image removed, new one served", (await fetch(BASE + oldUrl)).status === 404 && (await fetch(BASE + newUrl)).ok);
  await row.getByLabel(/^Published/).click();
  await toast("Gallery item updated");
  check("Unpublished item leaves homepage", !(await html("/")).includes(`${tag} Project`));
  await row.getByRole("button", { name: /^Delete/ }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete" }).click();
  await page.getByRole("dialog").waitFor({ state: "detached" });
  await row.waitFor({ state: "detached" });
  check("Gallery delete also removes the image", (await fetch(BASE + newUrl)).status === 404);

  // ---- Services CRUD
  await go("/admin/services/new");
  await page.getByLabel("Title", { exact: false }).first().fill(`${tag} Service`);
  await page.getByRole("button", { name: "Save Changes" }).click();
  await page.getByText("Short description is required").waitFor();
  check("Admin form validation", true);
  await page.getByLabel("Short description").fill("Short");
  await page.getByLabel("Full description").fill("Full description");
  await page.getByLabel("Image description").fill("Test");
  await page.locator('input[type="file"]').setInputFiles({ name: "s.jpg", mimeType: "image/jpeg", buffer: photo });
  await toast("Image uploaded");
  await page.getByRole("button", { name: "Save Changes" }).click();
  await page.waitForURL("**/admin/services");
  check("New service is on the services page", (await html("/services")).includes(`id="${tag.toLowerCase()}-service"`));
  const serviceRow = page.getByRole("listitem").filter({ hasText: `${tag} Service` });
  await serviceRow.getByRole("button", { name: /^Delete/ }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete" }).click();
  await page.getByRole("dialog").waitFor({ state: "detached" });
  await serviceRow.waitFor({ state: "detached" });
  check("Deleted service leaves the site", !(await html("/services")).includes(tag));

  // ---- Pages and settings
  await go("/admin/pages/home");
  const heading = page.getByLabel("Heading").first();
  const original = await heading.inputValue();
  await heading.fill(`${tag} Headline`);
  await page.getByRole("button", { name: "Save Changes" }).click();
  await toast("Home page saved");
  check("Homepage edit is live", (await html("/")).includes(`${tag} Headline`));
  await page.waitForTimeout(800);
  await page.getByLabel("Heading").first().fill(original);
  await page.getByRole("button", { name: "Save Changes" }).click();
  await page.waitForFunction(async (t) => !(await (await fetch("/")).text()).includes(t), tag);
  await go("/admin/settings");
  const facebook = page.getByLabel("Facebook");
  await facebook.fill("https://www.facebook.com/example");
  await page.getByRole("button", { name: "Save Changes" }).click();
  await toast("Settings saved");
  check("Social icon appears once set", (await html("/")).includes("facebook.com/example"));
  await page.waitForTimeout(800);
  await page.getByLabel("Facebook").fill("");
  await page.getByRole("button", { name: "Save Changes" }).click();
  await page.waitForFunction(async () => !(await (await fetch("/")).text()).includes("facebook.com/example"));
  check("Settings never expose private values", !(await html("/")).includes("notificationEmail"));
  for (const p of ["about", "services", "testimonials", "contact", "privacy"]) await go(`/admin/pages/${p}`);
  await go("/admin/profile");
  await page.setViewportSize({ width: 375, height: 800 });
  for (const p of ["dashboard", "inquiries", "pages/home", "services", "gallery", "testimonials", "settings", "profile"]) {
    await go(`/admin/${p}`);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) check(`Admin ${p} fits 375px`, false);
  }
  check("Admin screens checked at 375px", true);
  await page.setViewportSize({ width: 1366, height: 900 });

  // ---- Sign out
  await page.getByRole("button", { name: "Sign out" }).click();
  await page.waitForURL("**/admin/login");
  check("Old session is dead after sign out", (await fetch(`${BASE}/api/admin/inquiries/export`, { headers: auth })).status === 401);
  check("No console errors in admin", !problems.length, problems.slice(0, 6).join("\n"));
} catch (error) {
  check("Run completed", false, error.stack);
  await page.screenshot({ path: "qa-failure.png" }).catch(() => {});
} finally {
  await browser.close();
}
const failed = results.filter((ok) => !ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
