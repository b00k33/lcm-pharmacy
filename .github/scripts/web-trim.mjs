// WEBSITE = PHONE PAGES ONLY, THE CODE TOO (her 2026-12-06 "Do the 3% cut", after "i only want to push live things that i use on
// my mobile. keep most things offline"). Runs ONLY in the Pages build (pages.yml), on the STAGED copy in _site/, after
// strip-comments.mjs. The repo's index.html (the laptop copy, lcm-local) keeps every page; this only decides what the website
// sends. Measured 2026-12-06: about 3% of index.html is laptop-only; the phone pages (a patient's whole file, Today, Pickups,
// Refill, To order, Habits) use the rest.
//
// How it stays safe:
//   1. Each name in CUT is a laptop-only page's entry function; it keeps its name and returns "" on the website
//      (`function renderPhGuidePage() { return ""; }`). renderPharmacy sends any tab outside PH_WEB_TABS to Today and her own
//      record's pages to Habits, so the website never asks for these pages. A name goes in CUT only after every caller has been
//      read: a function a patient's file also uses never goes in (phTcClick, phGdfClick, phCxClick serve a patient's Similar
//      cases and case panels, so they stay).
//   2. Everything else in the main <script> is kept or dropped by REACHABILITY, read with a real parser (acorn): a top-level
//      function / class / const or let with a side-effect-free value stays if its NAME appears anywhere in what is kept (code,
//      strings, templates, the page's markup, CSS, the other scripts). Strings count, so a name built into a template stays.
//      A top-level statement that runs something (a call, a listener, a value with a call in it) always stays with all it names.
//   3. The build STOPS (the site already live stays live) if: the main script does not parse, the result does not parse, a
//      dropped name still appears in the result, a CUT name is missing or is not one plain top-level function, or the code
//      reaches globals by a name made at run time (window[x], globalThis[x], self[x], eval, new Function), which this cannot
//      follow.
//   4. Nothing is renamed, minified or moved.
//
// Usage (the Pages build): npm install --no-save acorn@8.14.0 && node .github/scripts/web-trim.mjs _site/index.html

export const CUT = [
  // laptop-only tabs (renderPharmacy's page dispatch; PH_WEB_TABS = appointments, prescriptions, photos, dashboard, refill,
  // restock, inventory, stocktake, settings). 2026-12-11: Inventory and Stocktake joined PH_WEB_TABS, so their page, table and
  // flag functions came OUT of this list: while they were here the website's Inventory and Stocktake opened empty.
  // RULE: a tab named in PH_WEB_TABS never has its page function in CUT.
  "renderPhStats", "renderPhLogPage", "renderPhSuppliersPage", "renderPhPriceReviewPage",
  "renderPhGuidePage", "renderPhRelocationPage", "renderPhIntakePage", "renderPhCommunicationsPage", "renderPhJourneyPage",
  "renderPhDispensesPage", "renderPhPatientDirectoryPage", "renderPhAllTemplatesPage", "renderPhEndOfDayPage",
  // the Guide's Sources tab taps (phGdSrcClick answers only while phGdTab is "sources")
  "phGdSrcClick",
  // her own record's pages the website does not open (PH_HUB_PAGES; it opens Meals, Fasting and Habits: PH_WEB_ME)
  "phHubWeekHtml", "phBdyHtml", "phHubWorkHtml", "phHubMoneyHtml", "phHubFitHtml", "phHubExHtml", "phHubHealthHtml",
  "phHubCodeHtml", "phNsHtml",
];

const PURE_NEW = new Set(["Set", "Map", "WeakMap", "WeakSet", "RegExp", "Date"]);
function pure(n) {
  if (!n) return true;
  switch (n.type) {
    case "ArrowFunctionExpression": case "FunctionExpression": case "ClassExpression": case "Literal": case "Identifier": return true;
    case "TemplateLiteral": return n.expressions.every(pure);
    case "ArrayExpression": return n.elements.every(e => !e || (e.type !== "SpreadElement" && pure(e)));
    case "ObjectExpression": return n.properties.every(p => p.type === "Property" && (!p.computed || pure(p.key)) && pure(p.value));
    case "UnaryExpression": return n.operator !== "delete" && pure(n.argument);
    case "BinaryExpression": case "LogicalExpression": return pure(n.left) && pure(n.right);
    case "ConditionalExpression": return pure(n.test) && pure(n.consequent) && pure(n.alternate);
    case "NewExpression": return n.callee.type === "Identifier" && PURE_NEW.has(n.callee.name) && n.arguments.every(a => a.type !== "SpreadElement" && pure(a));
    default: return false;
  }
}

const ID = /[A-Za-z_$][\w$]*/g;
function words(text, into) { for (const m of text.matchAll(ID)) into.add(m[0]); return into; }

export function trimForWebsite(html, acorn, cut = CUT) {
  // the main script: the largest inline classic <script> (the same tag rule strip-comments.mjs uses)
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let best = null, m;
  while ((m = re.exec(html))) {
    const attrs = m[1] || "";
    if (/\bsrc\s*=/i.test(attrs) || /type\s*=\s*["']module/i.test(attrs)) continue;
    if (!best || m[2].length > best.body.length) best = { body: m[2], start: m.index + m[0].indexOf(">") + 1 };
  }
  if (!best) throw new Error("web-trim: no main script");
  const body = best.body, outside = html.slice(0, best.start) + "\n" + html.slice(best.start + body.length);

  const comments = [];
  const ast = acorn.parse(body, { ecmaVersion: "latest", sourceType: "script", onComment: (b, t, s, e) => comments.push([s, e]) });
  // the text with comments blanked (same length), so a name in a comment never keeps code
  let clean = body;
  if (comments.length) {
    const parts = []; let at = 0;
    for (const [s, e] of comments) { parts.push(body.slice(at, s), " ".repeat(e - s)); at = e; }
    parts.push(body.slice(at)); clean = parts.join("");
  }
  for (const bad of [/\bwindow\s*\[(?!\s*["'`])/, /\bglobalThis\s*\[/, /(^|[^\w$.])self\s*\[/, /(^|[^\w$.])eval\s*\(/, /\bnew\s+Function\s*\(/]) {
    const hit = clean.match(bad);
    if (hit) throw new Error(`web-trim: a global reached by a run-time name (${hit[0].trim()}) at line ${clean.slice(0, hit.index).split("\n").length}; this cannot follow it`);
  }
  // the page outside the main script; CSS and HTML comments never keep code (strip-comments.mjs took them out already on the
  // build, this keeps a local run the same)
  const outsideClean = outside.replace(/<style(\s[^>]*)?>[\s\S]*?<\/style>/gi, s => s.replace(/\/\*[\s\S]*?\*\//g, " ")).replace(/<!--[\s\S]*?-->/g, " ");

  // top-level items
  const items = [], byName = new Map(), roots = words(outsideClean, new Set());
  for (const st of ast.body) {
    let names = null, fnOnly = false;
    if (st.type === "FunctionDeclaration") { names = [st.id.name]; fnOnly = true; }
    else if (st.type === "ClassDeclaration") names = [st.id.name];
    else if (st.type === "VariableDeclaration" && st.declarations.every(d => d.id.type === "Identifier" && pure(d.init))) names = st.declarations.map(d => d.id.name);
    if (!names) { words(clean.slice(st.start, st.end), roots); continue; }
    const it = { st, names, fnOnly, kept: false, stub: false };
    items.push(it);
    for (const n of names) { if (!byName.has(n)) byName.set(n, []); byName.get(n).push(it); }
  }
  for (const n of cut) {
    const its = byName.get(n);
    if (!its || its.length !== 1 || !its[0].fnOnly) throw new Error(`web-trim: CUT name ${n} is missing or not one plain top-level function`);
    its[0].stub = true;
  }

  // reachability
  const queue = [...roots], seen = new Set();
  while (queue.length) {
    const w = queue.pop();
    if (seen.has(w)) continue;
    seen.add(w);
    for (const it of byName.get(w) || []) {
      if (it.kept) continue;
      it.kept = true;
      if (it.stub) continue;
      for (const x of words(clean.slice(it.st.start, it.st.end), new Set())) if (!seen.has(x)) queue.push(x);
    }
  }

  // write
  const out = [], removed = [], stubbed = [];
  let at = 0;
  for (const it of items) {
    if (it.kept && !it.stub) continue;
    out.push(body.slice(at, it.st.start));
    if (!it.kept) removed.push(...it.names);
    else { stubbed.push(it.names[0]); out.push(`function ${it.names[0]}() { return ""; }`); }
    at = it.st.end;
  }
  out.push(body.slice(at));
  const newBody = out.join("");
  acorn.parse(newBody, { ecmaVersion: "latest", sourceType: "script" });   // still valid JS, or this throws
  const newComments = [];
  acorn.parse(newBody, { ecmaVersion: "latest", sourceType: "script", onComment: (b, t, s, e) => newComments.push([s, e]) });
  let newClean = newBody;
  if (newComments.length) {
    const parts = []; let p = 0;
    for (const [s, e] of newComments) { parts.push(newBody.slice(p, s), " ".repeat(e - s)); p = e; }
    parts.push(newBody.slice(p)); newClean = parts.join("");
  }
  const left = words(newClean, words(outsideClean, new Set()));
  const still = removed.filter(n => left.has(n));
  if (still.length) throw new Error(`web-trim: dropped names still named in the result: ${still.slice(0, 20).join(", ")}`);
  const result = html.slice(0, best.start) + newBody + html.slice(best.start + body.length);
  return { html: result, report: { before: html.length, after: result.length, stubbed: stubbed.length, removed: removed.length, removedNames: removed } };
}

// command line (the Pages build): node web-trim.mjs <file.html>
if (typeof process !== "undefined" && process.versions && process.versions.node) {
  const { pathToFileURL } = await import("node:url");
  if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
    const file = process.argv[2];
    if (!file) { console.error("usage: node web-trim.mjs <file.html>"); process.exit(1); }
    const { readFileSync, writeFileSync } = await import("node:fs");
    const acorn = await import("acorn");
    const r = trimForWebsite(readFileSync(file, "utf8"), acorn);
    writeFileSync(file, r.html);
    const { before, after, stubbed, removed } = r.report;
    console.log(`web-trim: ${before} -> ${after} bytes (${(100 * (before - after) / before).toFixed(1)}% off); ${stubbed} laptop pages answer "", ${removed} laptop-only names left out`);
  }
}
