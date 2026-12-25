const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

test("homepage includes required profile and links", () => {
  const page = fs.readFileSync(path.join(root, "public", "index.html"), "utf8");
  assert.match(page, /Pankaj Kumar/);
  assert.match(page, /Aspiring Data Analyst/);
  assert.match(page, /Pankaj-Kumar-Sah-Resume\.pdf/);
  assert.match(page, /github\.com\/pankajkumarsah6000/);
  assert.match(page, /linkedin\.com\/in\/pankaj-kumar-sah-0325a2284/);
});

test("homepage includes both requested GitHub projects", () => {
  const page = fs.readFileSync(path.join(root, "public", "index.html"), "utf8");
  assert.match(page, /Zomato AI Data Engineering/);
  assert.match(page, /zomato-ai-data-engineering-end-to-end-project-main/);
  assert.match(page, /Online Exam System/);
  assert.match(page, /Online-Exam-System/);
});

test("static page uses standalone CSS and JavaScript", () => {
  const page = fs.readFileSync(path.join(root, "public", "index.html"), "utf8");
  assert.match(page, /href="style\.css"/);
  assert.match(page, /src="script\.js" defer/);
  const css = fs.readFileSync(path.join(root, "public", "style.css"), "utf8");
  assert.match(css, /:root\[data-theme="light"\]/);
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /prefers-reduced-motion/);
  const script = fs.readFileSync(path.join(root, "public", "script.js"), "utf8");
  assert.match(script, /data-filter/);
  assert.match(script, /IntersectionObserver/);
});

test("resume PDF is available to the app", () => {
  assert.ok(fs.existsSync(path.join(root, "public", "Pankaj-Kumar-Sah-Resume.pdf")));
});
