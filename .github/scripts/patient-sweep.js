/* LCM patient-page sweep: every check on EVERY patient page, old and new, side bar open and folded (her 2026-12-03 plan "Every page, old
   and new": "all checks on all 26 patient pages each build, side bar open and folded, at 1220 and 360"; her yes the same day). A build used
   to audit only the pages it touched, so older pages were never checked again. Sister of app-sweep.js (the side-bar pages). Not published.

   It runs, on each patient page of a made-up patient: tap-audit (sizes), style-audit (type, weights, chip look, chipShape, colours, side
   lines, rows), voice-audit (words), space-audit (empty space, calendars measured), sheet-audit (one framed sheet) and twice-audit (every
   fact once). Each page is audited as drawn, then again with every fold open (space-audit's lcmOpenFolds; restored after): a line found
   only with the folds open ends "(folds open)". The twice check runs with the folds open.

   HOW (a sandbox copy of the app served from a folder that also holds .github/scripts/; never her real data):
     1. Size the browser tab 1220 wide (page JS cannot: resize the tab). Make a made-up patient and open her chart (the sandbox's _go.js
        makes "Zz Test Cx" with complaints, a cycle and history). Hide the sign-in overlay.
     2. Evaluate this file's text in the page, then START it without awaiting (it takes a few minutes; a tool call may time out first):
          lcmPatientSweep({ patient: "Zz Test Cx" });
        Poll window.__patientSweepDone (window.__patientSweepAt says which page it is on). The answer is window.__patientSweep =
          { width, sidebar, took, pages: { "<page> <open|folded>": { head, tap, sz, w, chip, shape, sl, row, loose, vo, sp, sheet, twice, folds } | { skip } },
            left: [ "<list> <finding>  <= <pages>" ] }
        Lists: tap = tap-audit off; sz / w / chip / shape / sl / row / loose = style-audit offSizes / offWeights / chipLooks / chipShape /
        sideLines / rowAlign / looseChips (her synth22 2026-12-04); vo = voice-audit off; sp = space-audit off; sheet = sheet-audit off; twice = twice-audit off; head = the page's
        title bar; folds = how many folds it opened. An empty list is left out. In `left` a finding is listed once with its pages, "(open
        only)" / "(folded only)" when it is not in both side-bar states. A page whose button is not on the chart (a page retired or hidden
        for this patient: on 2026-12-03 "plan" and "notes") says { skip }.
     3. Size the tab 360 wide and run it again. At 640px and under the side bar is a drawer: one state ("open"), `sidebar` says so.
   Options: { patient (default: the open chart), pages: [[step, "go"|"prof", id], ...] (default the 26 below), states: ["open", "folded"],
   kinds: visit kinds to run in turn, e.g. ["herb", "acumsk", "acuint"] (default: the visit as it is), root: "#presPanel" (the chart: it is
   a fixed sheet over the patient list), wait: ms after a tap (default 700), base: where the audits are served (default "/.github/scripts/") }.
   When the tab draws no frames (the browser pane hidden), the app's animation frames are stood in by timers for the run (`frames` says so).
   A build is done when `left` has no line that is not named in the build note with her word. */
(function (W) {
  const D = W.document;
  const PAGES = [["today", "go", "today"], ["exam", "prof", "photos"], ["exam", "go", "cycle"], ["exam", "prof", "ivf"], ["exam", "prof", "medhx"], ["exam", "go", "tongue"], ["exam", "go", "pulse"], ["exam", "go", "abdomen"], ["exam", "go", "msk"], ["exam", "prof", "bloods"], ["dx", "go", "patterns"], ["dx", "prof", "similar"], ["dx", "go", "patdx"], ["dx", "go", "summary"], ["treat", "go", "treatment"], ["treat", "go", "plan"], ["treat", "go", "cliniko"], ["file", "prof", "patient"], ["file", "prof", "ren"], ["file", "prof", "supplements"], ["file", "prof", "log"], ["file", "prof", "diet"], ["file", "prof", "apptshist"], ["file", "prof", "vrec"], ["file", "prof", "messages"], ["file", "go", "notes"]];
  const STEPS = ["today", "exam", "dx", "treat", "file"];
  const AUDITS = ["tap", "style", "voice", "space", "sheet", "twice"];   // this order: style reuses tap's KEEP list, twice uses space's lcmOpenFolds
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // every running motion ends before a measure, up to 2.5 s (2026-12-04: a fixed half second still caught Messages' chips mid-pop at
  // 360 now and then, 27.6px for 28); a looping motion is not waited for
  async function settle() {
    const moving = () => (D.getAnimations ? D.getAnimations() : []).filter(a => a.playState === "running" && a.effect && a.effect.getComputedTiming().endTime !== Infinity);
    const until = Date.now() + 2500;
    await wait(60);
    while (moving().length && Date.now() < until) await wait(80);
  }
  const g = n => { try { return (0, eval)(n); } catch (e) { return undefined; } };   // the app's own state is let / const: read by its bare name
  const shownEl = b => !!b && (b.checkVisibility ? b.checkVisibility() : !!b.offsetParent) && b.getBoundingClientRect().width > 0;
  const first = sel => [...D.querySelectorAll(sel)].find(shownEl);
  const hideOverlays = () => { for (const id of ["lcmOverlay", "presSearchSelfCheckWarn"]) { const e = D.getElementById(id); if (e) { e.hidden = true; e.style.display = "none"; } } };
  async function visit(step, kind, id, ms) {
    const nav = g("presNavCur"), cur = nav && nav.steps && nav.steps.find(x => x.on);
    if (!cur || cur.id !== step) { const s = first(`.ph-stp[data-nav-step="${step}"]`) || [...D.querySelectorAll("#presFlowRail .ph-flow-step")].filter(shownEl)[STEPS.indexOf(step)]; if (s) { s.click(); await wait(ms); } }
    const b = first(`[data-flow-${kind}="${id}"]`) || first(`[data-flow-${kind === "go" ? "prof" : "go"}="${id}"]`);
    if (!b) return false;
    b.click(); await wait(ms); hideOverlays(); return true;
  }
  async function openChart(name, ms) {
    const item = (g("PRESC") || { items: [] }).items.find(x => x.name === name);
    if (!item) return false;
    const PH = g("PHARMACY"); PH.activeTab = "prescriptions"; g("renderPharmacy")(); g("presOpenScript")(item.id); (0, eval)("presStage = 'plan'; presTpMainTab = 'today'"); g("renderPresPanel")();
    await wait(ms); hideOverlays(); return true;
  }
  const lines = {
    tap: t => t.off.map(x => x.what + " x" + x.n + " eg:" + x.eg),
    sz: s => s.offSizes.map(x => x.what + " " + x.sel), w: s => (s.offWeights || []).map(x => x.what + " " + x.sel),
    chip: s => (s.chipLooks || []).map(x => x.what + " " + x.sel), shape: s => (s.chipShape || []).map(x => x.sel + " · " + x.what + " x" + x.n + " eg:" + x.eg),
    sl: s => s.sideLines.map(x => x.what + " " + x.sel), row: s => (s.rowAlign || []).map(x => x.what + " " + x.sel + (x.extra ? " in " + x.extra : "")), loose: s => (s.looseChips || []).map(x => x.what + " " + x.sel + " x" + x.n + " eg:" + x.eg),
    vo: v => v.off.map(x => x.kind + ":" + x.what), sp: p => p.off.map(x => x.kind + " " + x.what + " x" + x.n + " " + x.px + " eg:" + x.eg),
    sheet: h => (h.off || []).map(x => x.kind + " " + x.what), twice: t => t.off.map(x => '"' + x.what + '" x' + x.n + " @ " + x.eg)
  };
  function runAll(root) {
    const t = W.lcmTapAudit({ root }), s = W.lcmStyleAudit({ root }), v = W.lcmVoiceAudit({ root }), p = W.lcmSpaceAudit({ root, folds: false }), h = W.lcmSheetAudit();
    return { tap: lines.tap(t), sz: lines.sz(s), w: lines.w(s), chip: lines.chip(s), shape: lines.shape(s), sl: lines.sl(s), row: lines.row(s), loose: lines.loose(s), vo: lines.vo(v), sp: lines.sp(p), sheet: lines.sheet(h) };
  }
  // the same finding in both states: space by its kind and element, the rest by the line without its count and example
  const same = (k, x) => k === "sp" ? x.split(" ").slice(0, 2).join(" ") : x.replace(/ x\d+( eg:.*)?$/, "");
  async function auditPage(root) {
    await settle();   // the page's own entrance motion ends first
    const o = runAll(root);
    const f = await W.lcmOpenFolds(root);
    try {
      if (f.n) await settle();   // a fold's opening motion settles first (Messages' chips pop .36s: measured mid-pop they read 27.6px)
      if (f.n) { const b = runAll(root); Object.keys(b).forEach(k => { const had = new Set(o[k].map(x => same(k, x))); b[k].forEach(x => { if (!had.has(same(k, x))) o[k].push(x + " (folds open)"); }); }); }
      o.twice = lines.twice(W.lcmTwiceAudit({ root, folds: false }));
    } finally { await f.restore(); }
    if (f.n) o.folds = f.opened.length + " opened" + (f.left ? ", " + f.left + " left closed" : "");
    Object.keys(o).forEach(k => { if (Array.isArray(o[k]) && !o[k].length) delete o[k]; });
    return o;
  }
  W.lcmPatientSweep = async function (opts) {
    opts = opts || {};
    const root = opts.root || "#presPanel", ms = opts.wait || 700, base = opts.base || "/.github/scripts/", t0 = Date.now();
    const out = W.__patientSweep = { width: W.innerWidth, pages: {}, left: [] }; W.__patientSweepDone = false; W.__patientSweepAt = "loading";
    let undoRaf = null;
    try {
      for (const n of AUDITS) (0, eval)(await fetch(base + n + "-audit.js?" + Date.now()).then(r => r.text()));
      if (!D.getElementById("__noanim")) { const c = D.createElement("style"); c.id = "__noanim"; c.textContent = "*,*::before,*::after{animation:none!important;transition:none!important}"; D.head.appendChild(c); }
      const frames = await new Promise(r => { requestAnimationFrame(() => r(true)); setTimeout(() => r(false), 400); });
      if (!frames) { const a = W.requestAnimationFrame, c = W.cancelAnimationFrame; W.requestAnimationFrame = cb => setTimeout(() => cb(performance.now()), 16); W.cancelAnimationFrame = id => clearTimeout(id); undoRaf = () => { W.requestAnimationFrame = a; W.cancelAnimationFrame = c; }; out.frames = "none drawn (pane hidden): animation frames stood in by timers"; }
      hideOverlays();
      if (opts.patient && !(await openChart(opts.patient, ms))) throw new Error("no patient " + opts.patient);
      if (!D.querySelector(root + " .ph-chart-sheet")) throw new Error("no patient chart open");
      const pages = opts.pages || PAGES, sbBtn = () => D.getElementById("phSidebarLeafBtn"), sb = D.getElementById("phSidebar");
      const canFold = shownEl(sbBtn()), wasFolded = !!(sb && sb.classList.contains("collapsed"));
      const states = canFold ? (opts.states || ["open", "folded"]) : ["open"];
      out.sidebar = canFold ? "open and folded" : "a drawer at this width (no fold): one state";
      const name = opts.patient || (() => { const it = (g("PRESC") || { items: [] }).items.find(x => x.id === g("presOpenId")); return it && it.name; })();
      // the visit's kind lives on the patient's record (phVisitKind reads rec.visitKind; her tap on the kind chip sets it): set for the run, put back after
      const rec = name && g("phPatientPeek") ? g("phPatientPeek")(name) : null, kinds = opts.kinds || [null], hadKind = rec && "visitKind" in rec ? rec.visitKind : undefined;
      const total = kinds.length * states.length * pages.length; let k = 0;
      for (const kind of kinds) {
        if (kind && rec) { rec.visitKind = kind; await openChart(name, ms); }
        for (const st of states) {
          if (canFold && (st === "folded") !== sb.classList.contains("collapsed")) { sbBtn().click(); await wait(ms); }
          for (const [step, how, id] of pages) {
            const key = (kind ? kind + " " : "") + id + " " + st; k++; W.__patientSweepAt = key + " (" + k + "/" + total + ")";
            try {
              if (!(await visit(step, how, id, ms))) { out.pages[key] = { skip: "no " + id + " button on this chart (a page retired, or hidden for this patient)" }; continue; }
              const head = D.querySelector(root + " .ph-chart-sheet > .ph-chd");
              out.pages[key] = Object.assign({ head: head ? head.innerText.replace(/\s+/g, " ").trim().slice(0, 40) : "" }, await auditPage(root));
            } catch (e) { out.pages[key] = { err: String(e && e.stack || e).slice(0, 200) }; }
          }
        }
      }
      if (canFold && wasFolded !== sb.classList.contains("collapsed")) { sbBtn().click(); await wait(ms); }
      if (rec && opts.kinds) { if (hadKind === undefined) delete rec.visitKind; else rec.visitKind = hadKind; await openChart(name, ms); }
      // left: each finding once (lines that differ only in their numbers are one finding, shown as first seen), with the pages it is
      // on; a page's state is named only when the finding is not in every state
      const L = new Map(), LISTS = ["tap", "sz", "w", "chip", "shape", "sl", "row", "loose", "vo", "sp", "sheet", "twice"];
      Object.entries(out.pages).forEach(([key, o]) => {
        const m = /^(.*) (open|folded)$/.exec(key), pg = m ? m[1] : key, st = m ? m[2] : "";
        LISTS.forEach(f => (o[f] || []).forEach(s => {
          const line = s.replace(/ x\d+(?= |$)/g, "").slice(0, 190), id = f + " " + (f === "sp" ? line.split(" ").slice(0, 2).join(" ") + (/\(folds open\)/.test(line) ? " +" : "") : line.replace(/\d+(?:\.\d+)?/g, "#"));
          const e = L.get(id) || { line: f + " " + line, pg: new Map() }; if (!e.pg.has(pg)) e.pg.set(pg, new Set()); e.pg.get(pg).add(st); L.set(id, e);
        }));
      });
      out.left = [...L.values()].sort((a, b) => a.line.localeCompare(b.line)).map(e => e.line + "  <= " + [...e.pg.entries()].map(([pg, ss]) => pg + (ss.size < states.length ? " (" + [...ss].join("+") + " only)" : "")).join(", "));
    } catch (e) { out.error = String(e && e.stack || e).slice(0, 300); }
    finally { if (undoRaf) undoRaf(); out.took = Math.round((Date.now() - t0) / 1000) + "s"; W.__patientSweepAt = "done"; W.__patientSweepDone = true; }
    return out;
  };
  return "lcmPatientSweep ready";
})(window)
