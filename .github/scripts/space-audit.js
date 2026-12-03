/* LCM space audit: empty, unused space on a page against her HARD RULES of 2026-12-03 (CLAUDE.md "HARD RULES: space, words, order").
   Sister of tap-audit.js (control sizes), style-audit.js (text sizes, colours, side lines), voice-audit.js (words) and titlebar-audit.js
   (the top bar). Not published (GitHub Pages lists its own files).

   HOW: same as the others. In the sandbox, with the page drawn, evaluate this file's text inside the app's window, then call
   lcmSpaceAudit() -> { mode, checked, off: [{ kind, what, eg, px, n }] }. Pass { root: "<selector>" } to audit one part (default
   "#pharmacyPage"). Run at 1220-1280px AND at 360px. A build is done when `off` is empty, or every line left is on the KEEP list
   below with her word.

   THE RULE this measures: every region holds content or collapses to one line.
   - hollow    a card (its own fill, line or shadow) at least 100px tall with an empty band of 60px+ that is over a third of its height
               (a box taller than what it holds: a fixed height, a stretch beside a taller card, an empty state drawn as a box).
   - empty     a card 60px+ tall with nothing in it at all (an empty state = one quiet line, never an empty box).
   - reserved  a min-height of 60px+ that is mostly empty (space kept for content that is not there).
   - uneven    cards side by side where one holds under 60% of its neighbour's height and leaves 40,000px2+ empty under it (the page
               reads as one full column and one half-empty one: move a block up, or let the short one sit beside something).
   - loneRows  two or more short rows in a row (400px+ wide, 48px or less tall) whose words together fill under 80% of one row:
               they could share one line (a "Complaint ..." row over a "Screen ... Open" row).
   - labelAbove (computer width only) a short label (3 words or less) alone on a 300px+ wide row with its value or box straight under it:
               label and value share one row where they fit.
   NOT audited: the side bar, the visit rail and the page's own tab column (#presPartBar), pictures that are the content (canvas, body maps, calendars and day grids, photo
   grids, the dispense label), anything that scrolls inside itself, and anything marked data-space-keep. */
(function (W) {
  const D = W.document;
  const SKIP = "script, style, noscript, template, #phSidebar, .ph-sb, .ph-flow-rail, #presPartBar, [hidden], [data-space-keep], .ph-lbl2";
  // a picture or grid that is the content itself: its own space is the drawing, never "empty"
  const KEEP_BOX = "canvas, svg, video, img, [class*='bdy'], [class*='bodymap'], [class*='body-map'], [class*='-cal'], [class*='cal-'], .ph-hr-cal, [class*='appt-grid'], [class*='apptcal'], [class*='photo'], [class*='ph-ph-'], [class*='ph-bk-'], .ph-room, [class*='valley'], .ph-vly, [class*='shelf'], [class*='apo-'], .ph-gd-room, [class*='tng'], [class*='pulse'], [class*='chart-area'], [class*='graph'], [class*='spark']";
  // her word on each line left in `off` (kind + a regex on the element label); empty = nothing excused
  const KEEP = [];
  const CONTROL = "input:not([type=hidden]), select, textarea, button, [role=button], summary, img, svg, canvas, video, progress, meter";
  const cs = el => W.getComputedStyle(el);
  const label = el => (el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "")).slice(0, 70);
  const clip = s => (s || "").replace(/\s+/g, " ").trim().slice(0, 40);
  const shown = el => { const s = cs(el), r = el.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && parseFloat(s.opacity) > 0.05 && r.width > 0 && r.height > 0; };
  const clear = c => !c || /rgba\(0, 0, 0, 0\)|transparent/.test(c);
  const boxed = (el, s) => {
    if (!clear(s.backgroundColor)) { const p = el.parentElement && effBg(el.parentElement); if (p !== s.backgroundColor) return true; }
    const sides = ["Top", "Right", "Bottom", "Left"].filter(x => parseFloat(s["border" + x + "Width"]) >= 1 && s["border" + x + "Style"] !== "none");
    return sides.length >= 3 || (s.boxShadow && s.boxShadow !== "none");
  };
  const effBg = el => { for (let e = el; e; e = e.parentElement) { const b = cs(e).backgroundColor; if (!clear(b)) return b; } return "rgb(255, 255, 255)"; };
  const merge = iv => { iv.sort((a, b) => a[0] - b[0]); const out = []; for (const x of iv) { const l = out[out.length - 1]; if (l && x[0] <= l[1] + 1) l[1] = Math.max(l[1], x[1]); else out.push([x[0], x[1]]); } return out; };
  W.lcmSpaceAudit = function (opts) {
    opts = opts || {};
    const root = typeof opts.root === "string" ? D.querySelector(opts.root) : (opts.root || D.getElementById("pharmacyPage") || D.body);
    if (!root) return { error: "no root" };
    const phone = W.innerWidth <= 640;
    // 1. every piece of content once: text lines, controls, pictures, small drawn marks; each rect credited to all its boxes above it
    const C = new Map(), credit = (el, r) => { for (let e = el; e && e !== root.parentElement; e = e.parentElement) { let a = C.get(e); if (!a) C.set(e, a = []); a.push([r.top, r.bottom, r.left, r.right]); } };
    const tw = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => !n.textContent.trim() || n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const rg = D.createRange(); let n;
    while ((n = tw.nextNode())) { const p = n.parentElement; if (cs(p).visibility === "hidden") continue; rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (r.width > 0 && r.height > 0) credit(p, r); }
    root.querySelectorAll(CONTROL).forEach(el => { if (el.closest(SKIP) || el.parentElement.closest("svg")) return; if (!shown(el)) return; credit(el, el.getBoundingClientRect()); });
    root.querySelectorAll("*").forEach(el => {   // a small drawn mark (a dot, a bar of a chart, a swatch) is content too
      if (el.children.length || el.closest(SKIP) || el.closest("svg")) return; const s = cs(el); if (clear(s.backgroundColor) && !(parseFloat(s.borderTopWidth) > 0)) return;
      const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0 && (r.height <= 40 || r.width <= 40) && shown(el)) credit(el, r);
    });
    const found = [], add = (kind, el, px) => { if (KEEP.some(k => k.kind === kind && k.re.test(label(el)))) return; found.push({ kind, el, px }); };
    let checked = 0;
    const keepBox = el => el.matches(KEEP_BOX) || !!el.closest(KEEP_BOX);
    const inner = (el, s) => { const r = el.getBoundingClientRect(); return { top: r.top + parseFloat(s.borderTopWidth) + parseFloat(s.paddingTop), bottom: r.bottom - parseFloat(s.borderBottomWidth) - parseFloat(s.paddingBottom), left: r.left + parseFloat(s.paddingLeft), right: r.right - parseFloat(s.paddingRight), h: r.height, w: r.width }; };
    const scrolls = (el, s) => /auto|scroll/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 2;
    const all = [...root.querySelectorAll("*")].filter(el => !el.closest(SKIP) && !el.closest("svg, details:not([open]) > :not(summary)"));
    const unevenKids = new Set();
    // 2. side by side: uneven columns
    all.forEach(par => {
      const s = cs(par); if (!(s.display.includes("flex") && !s.flexDirection.startsWith("column")) && !s.display.includes("grid")) return;
      if (keepBox(par) || !shown(par)) return;
      const kids = [...par.children].filter(k => shown(k) && !k.matches(SKIP) && !/^(absolute|fixed|sticky)$/.test(cs(k).position));   // a sticky side panel stays in view on purpose
      if (kids.length < 2) return;
      const rows = []; kids.forEach(k => { const r = k.getBoundingClientRect(), row = rows.find(x => Math.abs(x.top - r.top) <= 6); if (row) row.k.push(k); else rows.push({ top: r.top, k: [k] }); });
      rows.forEach(row => {
        if (row.k.length < 2) return; checked++;
        const m = row.k.map(k => { const r = k.getBoundingClientRect(), c = C.get(k) || []; const bot = c.length ? Math.max(...c.map(x => x[1])) : r.top; return { k, w: r.width, h: Math.max(0, Math.min(r.bottom, bot) - r.top), box: r.height }; });
        if (m.some(x => x.w < 120)) return;   // a label beside a box, not two columns
        const T = Math.max(...m.map(x => x.h)); if (T < 140) return;
        m.forEach(x => { if (keepBox(x.k)) return; const gap = T - x.h; if (gap >= 80 && x.h < 0.6 * T && gap * x.w >= 40000) { add("uneven", x.k, Math.round(x.h) + " of " + Math.round(T) + "px tall, " + Math.round(gap) + "px empty under"); unevenKids.add(x.k); } });
      });
    });
    // 3. one box at a time: hollow, empty, reserved, rows
    all.forEach(el => {
      if (keepBox(el) || !shown(el)) return;
      const s = cs(el); if (s.display.startsWith("inline") && s.display !== "inline-block" && s.display !== "inline-flex" && s.display !== "inline-grid") return;
      if (el.matches("td, th")) return;   // a table cell takes its row's height by design
      const b = inner(el, s); if (b.h < 1 || b.w < 1) return;
      const c = C.get(el) || [], v = merge(c.map(x => [x[0], x[1]]));
      const big = b.h >= 60 && b.w >= 160 && !scrolls(el, s) && b.h < W.innerHeight * 0.95;
      if (big && boxed(el, s)) {
        checked++;
        if (!v.length) { if (el.children.length || !/^(I|SPAN|B|EM|S|U)$/.test(el.tagName)) add("empty", el, Math.round(b.h) + "px tall, nothing in it"); }   // a bare <i> / <span> is a drawn mark
        else if (b.h >= 100 && !unevenKids.has(el)) {
          let gap = 0, at = b.top; for (const [t, bt] of v) { gap = Math.max(gap, t - at); at = Math.max(at, bt); } gap = Math.max(gap, b.bottom - at);
          if (gap >= 60 && gap > b.h / 3) add("hollow", el, Math.round(gap) + "px empty of " + Math.round(b.h) + "px");
        }
      }
      const mh = parseFloat(s.minHeight);
      if (mh >= 60 && mh < W.innerHeight * 0.6 && b.h <= mh + 40 && !scrolls(el, s)) {   // only where the min-height is what sets the height
        checked++;
        const used = v.length ? Math.min(b.bottom, Math.max(...v.map(x => x[1]))) - Math.max(b.top, Math.min(...v.map(x => x[0]))) : 0;
        if (used < 0.5 * b.h && b.h - used >= 40) add("reserved", el, "min-height " + Math.round(mh) + "px, " + Math.round(Math.max(0, used)) + "px used");
      }
    });
    // 4. rows: lone short rows that could share one line, and labels sitting above their values
    const isRow = el => { const s = cs(el); if (!/^(block|flex|grid|flow-root)$/.test(s.display) || el.matches("tr, td, th, li, option, " + CONTROL)) return null; const r = el.getBoundingClientRect(); return r; };
    const fill = el => { const r = el.getBoundingClientRect(), c = C.get(el) || []; const h = merge(c.map(x => [Math.max(r.left, x[2]), Math.min(r.right, x[3])]).filter(x => x[1] > x[0])); return h.reduce((a, x) => a + x[1] - x[0], 0) / r.width; };
    const seenRow = new Set();
    all.forEach(el => {
      if (keepBox(el) || !shown(el) || seenRow.has(el)) return;
      const r = isRow(el); if (!r) return;
      // a short wide row (400px+, 48px or less) under 60% filled; two or more in a row whose words would fit on one line between them
      const lone = e => { const q = isRow(e); return q && shown(e) && q.width >= 400 && q.height <= 48 && q.height >= 14 && (C.get(e) || []).length && fill(e) < 0.6; };
      if (lone(el)) {
        const run = [el]; let nx = el.nextElementSibling, sum = fill(el); while (nx && lone(nx) && sum + fill(nx) <= 0.8) { sum += fill(nx); run.push(nx); nx = nx.nextElementSibling; }
        if (run.length >= 2) { checked++; run.forEach(e => seenRow.add(e)); add("loneRows", el, run.length + " rows " + Math.round(r.width) + "px wide, " + Math.round(100 * sum) + "% filled together"); }
      }
      if (!phone && r.width >= 300 && r.height <= 32 && !el.matches("h1, h2, h3, h4, h5, h6, legend, [role=heading]") && !el.querySelector(CONTROL)) {
        const t = (el.innerText || "").trim(); if (!t || /\n/.test(t) || (t.match(/\S+/g) || []).length > 3) return;
        const c = C.get(el) || []; if (!c.length || Math.max(...c.map(x => x[3])) - r.left > 200) return;
        const nx = el.nextElementSibling; if (!nx || !shown(nx)) return; const q = nx.getBoundingClientRect();
        if (q.top - r.bottom >= -1 && q.top - r.bottom <= 10 && Math.abs(q.left - r.left) <= 8 && nx.querySelector(CONTROL) && q.height <= 48) { checked++; add("labelAbove", el, '"' + clip(t) + '" over ' + label(nx)); }
      }
    });
    // innermost wins: drop a finding whose box holds another finding of the same kind; one finding a box (its plainest cause first)
    const RANK = { reserved: 0, empty: 1, uneven: 2, hollow: 3, loneRows: 4, labelAbove: 5 };
    const keep = found.filter(f => !found.some(g => g !== f && ((g.kind === f.kind && f.el.contains(g.el)) || (g.el === f.el && RANK[g.kind] < RANK[f.kind]))));
    const map = new Map();
    keep.forEach(f => { const key = f.kind + "|" + label(f.el), o = map.get(key); if (o) o.n++; else map.set(key, { kind: f.kind, what: label(f.el), eg: clip(f.el.innerText), px: f.px, n: 1 }); });
    const off = [...map.values()].sort((a, b) => a.kind.localeCompare(b.kind) || b.n - a.n);
    return { mode: (phone ? "phone " : "desktop ") + W.innerWidth, checked, off };
  };
})(window);
