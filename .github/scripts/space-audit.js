/* LCM space audit: empty, unused space on a page against her HARD RULES of 2026-12-03 (CLAUDE.md "HARD RULES: space, words, order").
   Sister of tap-audit.js (control sizes), style-audit.js (text sizes, colours, side lines), voice-audit.js (words) and titlebar-audit.js
   (the top bar). Not published (GitHub Pages lists its own files).

   HOW: same as the others. In the sandbox, with the page drawn, evaluate this file's text inside the app's window, then
   `await lcmSpaceAudit()` -> { mode, checked, folds: [opened], off: [{ kind, what, eg, px, n }] }. It measures the page as drawn, then
   opens every fold (lcmOpenFolds below), measures again and closes them: a line found only with the folds open ends its px "(folds open)".
   It answers with a promise (the folds open between clicks); { folds: false } measures the page as drawn only and answers at once (the
   old call). Pass { root: "<selector>" } to audit one part (default "#pharmacyPage"; on a patient page "#presPanel", the chart, which is a
   sheet over the patient list). Run at 1220-1280px AND at 360px; patient-sweep.js runs it on every patient page. A build is done when
   `off` is empty, or every line left is on the KEEP list below with her word.

   THE RULE this measures: every region holds content or collapses to one line.
   - hollow    a card (its own fill, line or shadow) at least 100px tall with an empty band of 60px+ that is over a third of its height
               (a box taller than what it holds: a fixed height, a stretch beside a taller card, an empty state drawn as a box).
   - empty     a card 60px+ tall with nothing in it at all (an empty state = one quiet line, never an empty box).
   - reserved  a min-height of 60px+ that is mostly empty (space kept for content that is not there).
   - uneven    cards side by side where one holds under 60% of its neighbour's height and leaves 40,000px2+ empty under it (the page
               reads as one full column and one half-empty one: move a block up, or let the short one sit beside something).
   - loneRows  two or more short rows in a row (400px+ wide, 48px or less tall) whose words together fill under 80% of one row:
               they could share one line (a "Complaint ..." row over a "Screen ... Open" row). Rows of one table never share a line
               (the search's list: a sign a row; the Habits calendar's Anytime rows: a habit a row, its ticks under the days). Rows of one
               ruled chart (a label column down the left: each row's first cell a short label, the same width at the same place) are one
               table too (her synth22 2026-12-04 chart look).
   - labelAbove (computer width only) a short label (3 words or less) alone on a 300px+ wide row with its value or box straight under it:
               label and value share one row where they fit.
   - btnRow    (her synth22 2026-12-04 "Add both") a row 48px or less holding only action buttons: no words of its own, none beside it on
               its line (a box she types into beside it counts as words), no picks (a bar of one category's picks is content; so is a bar of 2+
               parts that open under it, each with aria-expanded). The buttons go in the band or the head line beside the words they act on.
               The page's own next-page door (.ph-pres-stage-next) and the navigation (side bar, rail, the phone's page switcher, tabs)
               are not checked.
   CALENDARS (her 2026-12-03 plan, "the space check also runs inside calendars"): a calendar's own day cells and blocks (and a 7-column
   day grid as a whole, its weekday letters too) are content, never "empty", and nothing inside one is measured; the calendar's box, the
   column it sits in and the rows round it are measured like any other part (a half-empty column beside a full one = uneven, an empty
   band under a calendar = hollow). Its chips go through style-audit.js's chipShape.
   FOLDS: every closed <details> and every aria-expanded="false" button that folds a section is opened in place first (see lcmOpenFolds:
   never a menu, a pop-over, a ▾ dropdown, an Add / Send / Copy ... button, a player, a browse list of 100+ items; at most 3 folds of one
   kind and 6 seconds of opening a page), then put back.
   NOT audited: the side bar, the visit rail and the page's own tab column (#presPartBar), pictures that are the content (canvas, body
   maps, photo grids, the dispense label), anything that scrolls inside itself, and anything marked data-space-keep. */
(function (W) {
  const D = W.document;
  const SKIP = "script, style, noscript, template, #phSidebar, .ph-sb, .ph-flow-rail, #presPartBar, [hidden], [data-space-keep], .ph-lbl2";
  // a picture that is the content itself: its own space is the drawing, never "empty". Calendars and day grids are NOT here since her
  // 2026-12-03 plan ("the space check also runs inside calendars"): their day cells are content (DAY), their box and column are measured.
  const KEEP_BOX = "canvas, svg, video, img, [class*='bdy'], [class*='bodymap'], [class*='body-map'], [class*='photo'], [class*='ph-ph-'], [class*='ph-bk-'], .ph-room, [class*='valley'], .ph-vly, [class*='shelf'], [class*='apo-'], .ph-gd-room, [class*='tng'], [class*='pulse'], [class*='chart-area'], [class*='graph'], [class*='spark']";
  // a calendar's own day cells and blocks (and every cell of a 7-column day grid): content, whole, never "empty"; nothing inside one is measured
  const DAY = "[data-cycle-day], [data-day], [data-date], [data-day-key], .ph-cal-day, .ph-cp-day, .ph-appt-block, .ph-apptcal-daylabel, .ph-hr-blk, .ph-tp-sq, [role=gridcell]";
  // her word on each line left in `off` (kind + a regex on the element label); empty = nothing excused
  // her 2026-12-06 pick "Finish the audit" (after the sweep's table): each a bar of the controls themselves, no words of their own to
  // share a line with (the band's Medical alert, Paste contact, Call; the message's Messages, Copy, Mail; Fang Bing Ren's All signs,
  // Clear ticks; the title bar's button group; the side bar's clinic switch; a page title that is its own switch; the Bloods Guide links when they wrap on a phone), the dispense sheet's + Add row and label block, and Visit
  // record's Adverse / Referral pair (already one line); the File page's "+" chips for its empty optional boxes (her 2026-12-08 pick:
  // each chip is its box's own name, on the card's one Add line)
  const KEEP = [{ kind: "hollow", re: /csm-k/ }, { kind: "btnRow", re: /csm-cell|csm-addrow/ }, { kind: "labelAbove", re: /csm-(all|col)/ }, { kind: "btnRow", re: /ph-bnd-tools|ph-pd-adds|span.gline|ph-mc-acts|ph-fbc-sec|ph-tbm-bar|#lcmSwitch|ph-shell-titlebar|span.g.iron/ }, { kind: "uneven", re: /ph-sheet-herbs/ }, { kind: "hollow", re: /ph-label-block/ }, { kind: "loneRows", re: /ph-vr-two/ }];
  const CONTROL = "input:not([type=hidden]), select, textarea, button, [role=button], summary, img, svg, canvas, video, progress, meter";
  const cs = el => W.getComputedStyle(el);
  const label = el => (el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "")).slice(0, 70);
  const clip = s => (s || "").replace(/\s+/g, " ").trim().slice(0, 40);
  // shown: drawn, and not inside a closed fold (Chrome lays out a closed <details>' content without painting it: checkVisibility says so)
  const shown = el => { const s = cs(el), r = el.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && parseFloat(s.opacity) > 0.05 && r.width > 0 && r.height > 0 && (!el.checkVisibility || el.checkVisibility()) && !covered(el); };
  // covered: an open page drawn over it (the patient list under an open patient on a phone): three points across its middle all land on something else
  function covered(el) { const r = el.getBoundingClientRect(), y = r.top + r.height / 2; if (y < 0 || y > W.innerHeight) return false; const xs = [r.left + 4, r.left + r.width / 2, r.right - 4].filter(x => x >= 0 && x <= W.innerWidth); if (!xs.length) return false; return xs.every(x => { const t = D.elementFromPoint(x, y); return t && !el.contains(t) && !t.contains(el); }); }
  const clear = c => !c || /rgba\(0, 0, 0, 0\)|transparent/.test(c);
  const boxed = (el, s) => {
    if (!clear(s.backgroundColor)) { const p = el.parentElement && effBg(el.parentElement); if (p !== s.backgroundColor) return true; }
    const sides = ["Top", "Right", "Bottom", "Left"].filter(x => parseFloat(s["border" + x + "Width"]) >= 1 && s["border" + x + "Style"] !== "none");
    return sides.length >= 3 || (s.boxShadow && s.boxShadow !== "none");
  };
  const effBg = el => { for (let e = el; e; e = e.parentElement) { const b = cs(e).backgroundColor; if (!clear(b)) return b; } return "rgb(255, 255, 255)"; };
  const merge = iv => { iv.sort((a, b) => a[0] - b[0]); const out = []; for (const x of iv) { const l = out[out.length - 1]; if (l && x[0] <= l[1] + 1) l[1] = Math.max(l[1], x[1]); else out.push([x[0], x[1]]); } return out; };
  function measure(opts) {
    opts = opts || {};
    const root = typeof opts.root === "string" ? D.querySelector(opts.root) : (opts.root || D.getElementById("pharmacyPage") || D.body);
    if (!root) return { error: "no root" };
    const phone = W.innerWidth <= 640;
    // 1. every piece of content once: text lines, controls, pictures, small drawn marks; each rect credited to all its boxes above it
    const C = new Map(), credit = (el, r) => { for (let e = el; e && e !== root.parentElement; e = e.parentElement) { let a = C.get(e); if (!a) C.set(e, a = []); a.push([r.top, r.bottom, r.left, r.right]); } };
    const tw = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => !n.textContent.trim() || n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const rg = D.createRange(); let n;
    while ((n = tw.nextNode())) { const p = n.parentElement; if (cs(p).visibility === "hidden" || (p.checkVisibility && !p.checkVisibility())) continue; rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (r.width > 0 && r.height > 0) credit(p, r); }
    root.querySelectorAll(CONTROL).forEach(el => { if (el.closest(SKIP) || el.parentElement.closest("svg")) return; if (!shown(el)) return; credit(el, el.getBoundingClientRect()); });
    root.querySelectorAll("*").forEach(el => {   // a small drawn mark (a dot, a bar of a chart, a swatch) is content too
      if (el.children.length || el.closest(SKIP) || el.closest("svg")) return; const s = cs(el); if (clear(s.backgroundColor) && !(parseFloat(s.borderTopWidth) > 0)) return;
      const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0 && (r.height <= 40 || r.width <= 40) && shown(el)) credit(el, r);
    });
    const found = [], add = (kind, el, px) => { if (KEEP.some(k => k.kind === kind && k.re.test(label(el)))) return; found.push({ kind, el, px }); };
    let checked = 0;
    const inner = (el, s) => { const r = el.getBoundingClientRect(); return { top: r.top + parseFloat(s.borderTopWidth) + parseFloat(s.paddingTop), bottom: r.bottom - parseFloat(s.borderBottomWidth) - parseFloat(s.paddingBottom), left: r.left + parseFloat(s.paddingLeft), right: r.right - parseFloat(s.paddingRight), h: r.height, w: r.width }; };
    const scrolls = (el, s) => /auto|scroll/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 2;
    const all = [...root.querySelectorAll("*")].filter(el => !el.closest(SKIP) && !el.closest("svg, details:not([open]) > :not(summary)"));
    // a calendar's day cells: the DAY kinds, and a 7-column grid (a week, a month, the weekday letters over it) as a whole; each is content
    const dayCells = new Set(all.filter(el => el.matches(DAY) && shown(el)));
    all.forEach(el => { const s = cs(el); if (s.display.includes("grid") && s.gridTemplateColumns.trim().split(/\s+(?![^\[]*\])/).length === 7 && el.children.length >= 7 && shown(el)) dayCells.add(el); });
    dayCells.forEach(el => credit(el, el.getBoundingClientRect()));
    const inDay = el => { for (let e = el; e && e !== root; e = e.parentElement) if (dayCells.has(e)) return true; return false; };
    const keepBox = el => el.matches(KEEP_BOX) || !!el.closest(KEEP_BOX) || inDay(el);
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
    const isRow = el => { const s = cs(el); if (!/^(block|flex|grid|flow-root)$/.test(s.display) || el.matches("tr, td, th, li, option, .ph-sl-r, .ph-hr-cal > *, .ph-hr-cal .any, " + CONTROL)) return null; const r = el.getBoundingClientRect(); return r; };
    const fill = el => { const r = el.getBoundingClientRect(), c = C.get(el) || []; const h = merge(c.map(x => [Math.max(r.left, x[2]), Math.min(r.right, x[3])]).filter(x => x[1] > x[0])); return h.reduce((a, x) => a + x[1] - x[0], 0) / r.width; };
    const seenRow = new Set();
    // rows of one ruled chart (her synth22 2026-12-04, the Exam pages' chart look: the name beside each row): a label column down the
    // left (each row's first cell a short label, the same width at the same place as the row above or below) makes the rows one table,
    // so they never share a line (the loneRows rule's own "rows of one table")
    const kCell = e => { const k = e && e.firstElementChild; if (!k || k.matches(CONTROL) || k.querySelector(CONTROL)) return null; const t = (k.innerText || "").trim(); if (!t || (t.match(/\S+/g) || []).length > 3) return null; return k.getBoundingClientRect(); };
    const chartRow = e => { const a = kCell(e); if (!a || !a.width) return false; return [e.previousElementSibling, e.nextElementSibling].some(s => { const b = s && shown(s) ? kCell(s) : null; return !!b && Math.abs(b.left - a.left) <= 1 && Math.abs(b.width - a.width) <= 1; }); };
    all.forEach(el => {
      if (keepBox(el) || !shown(el) || seenRow.has(el)) return;
      const r = isRow(el); if (!r) return;
      // a short wide row (400px+, 48px or less) under 60% filled; two or more in a row whose words would fit on one line between them
      const lone = e => { const q = isRow(e); return q && shown(e) && q.width >= 400 && q.height <= 48 && q.height >= 14 && (C.get(e) || []).length && fill(e) < 0.6 && !chartRow(e); };
      if (lone(el)) {
        const run = [el]; let nx = el.nextElementSibling, sum = fill(el); while (nx && lone(nx) && sum + fill(nx) <= 0.8) { sum += fill(nx); run.push(nx); nx = nx.nextElementSibling; }
        if (run.length >= 2) { checked++; run.forEach(e => seenRow.add(e)); add("loneRows", el, run.length + " rows " + Math.round(r.width) + "px wide, " + Math.round(100 * sum) + "% filled together"); }
      }
      // a row holding only buttons (her synth22 2026-12-04 "Add both"): a short row whose only content is action buttons (no words of its
      // own, none beside it on its line, and no picks: a category bar of picks is content) takes a line the buttons do not need; they
      // belong in the band or the head line beside the words they act on. The page's own next-page door (.ph-pres-stage-next) and the navigation are not checked.
      if (r.height >= 14 && r.height <= 48 && !el.closest(".ph-pres-stage-next, .ph-me-h4go, .ph-hr-cal, #phSidebar, .ph-sb, .ph-flow-rail, #presPartBar, .ph-rail-bar, nav, [role=navigation], [role=tablist], .ph-stps, .ph-place-bar")) {
        const ctl = [...el.querySelectorAll("button, [role=button]")].filter(shown).filter(c => !c.closest(".ph-me-h4go"));   // a heading that opens its page is a door, not a loose action (2026-12-07)
        const ownW = (el.innerText || "").replace(/\s+/g, ""), ctlW = ctl.map(c => c.innerText || "").join("").replace(/\s+/g, "");
        const isPick = c => c.matches(".on, [aria-pressed], [aria-selected], [role=tab], [role=radio]") || !!c.closest("[role=tablist], [role=radiogroup]");
        // a bar of 2+ parts that open under it (each button shows its state, aria-expanded) is a category bar, like tabs: not loose actions
        const partsBar = ctl.length >= 2 && ctl.every(c => c.hasAttribute("aria-expanded"));
        // a fold's head (her 2026-12-06 pick "Finish the audit"): its one button opens the part under it (aria-expanded), an Undo beside it at most: a heading
        const foldHead = ctl.length >= 1 && ctl[0].hasAttribute("aria-expanded") && ctl.slice(1).every(c => /^Undo$/.test((c.innerText || "").trim()));
        const kidsOf = p => [...p.children].flatMap(s => cs(s).display === "contents" ? kidsOf(s) : [s]);   // a display:contents box lays its children out as the parent's own
        const beside = e => { const q = e.getBoundingClientRect(), p = e.parentElement; if (!p) return false; return kidsOf(p).some(s => { if (s === e || s.contains(e) || !shown(s)) return false; const b = s.getBoundingClientRect(); return Math.min(b.bottom, q.bottom) - Math.max(b.top, q.top) > Math.min(b.height, q.height) / 2 && (!!(s.innerText || "").trim() || s.matches("input, select, textarea") || !!s.querySelector("input, select, textarea")); }); };
        const onWordLine = e => { for (let x = e; x && x !== root; x = x.parentElement) { if (beside(x)) return true; const p = x.parentElement; if (!p || p.getBoundingClientRect().height > 48) return false; } return false; };
        if (ctl.length && !partsBar && !foldHead && ownW.length <= ctlW.length && !ctl.some(isPick) && !el.querySelector("select, input, textarea") && !onWordLine(el)) { checked++; add("btnRow", el, ctl.length + " button" + (ctl.length === 1 ? "" : "s") + ", no words on the line"); }
      }
      if (!phone && r.width >= 300 && r.height <= 32 && !el.matches("h1, h2, h3, h4, h5, h6, legend, [role=heading]") && !el.querySelector(CONTROL)) {
        const t = (el.innerText || "").trim(); if (!t || /\n/.test(t) || (t.match(/\S+/g) || []).length > 3) return;
        const c = C.get(el) || []; if (!c.length || Math.max(...c.map(x => x[3])) - r.left > 200) return;
        const nx = el.nextElementSibling; if (!nx || !shown(nx)) return; const q = nx.getBoundingClientRect();
        if (q.top - r.bottom >= -1 && q.top - r.bottom <= 10 && Math.abs(q.left - r.left) <= 8 && nx.querySelector(CONTROL) && q.height <= 48) { checked++; add("labelAbove", el, '"' + clip(t) + '" over ' + label(nx)); }
      }
    });
    // innermost wins: drop a finding whose box holds another finding of the same kind; one finding a box (its plainest cause first)
    const RANK = { reserved: 0, empty: 1, uneven: 2, hollow: 3, loneRows: 4, labelAbove: 5, btnRow: 6 };
    const keep = found.filter(f => !found.some(g => g !== f && ((g.kind === f.kind && f.el.contains(g.el)) || (g.el === f.el && RANK[g.kind] < RANK[f.kind]))));
    const map = new Map();
    keep.forEach(f => { const key = f.kind + "|" + label(f.el), o = map.get(key); if (o) o.n++; else map.set(key, { kind: f.kind, what: label(f.el), eg: clip(f.el.innerText), px: f.px, n: 1 }); });
    const off = [...map.values()].sort((a, b) => a.kind.localeCompare(b.kind) || b.n - a.n);
    return { mode: (phone ? "phone " : "desktop ") + W.innerWidth, checked, off };
  }
  // EVERY FOLD OPEN (her 2026-12-03 plan: "the space check also runs inside calendars, and with every fold open"). lcmOpenFolds(root) opens,
  // in place, every closed <details> that folds a part of the page and every button with aria-expanded="false" that folds a section open
  // (the app's own toggle, clicked), and resolves to { n, opened: [names], restore }; `await restore()` closes them again. Never opened: a
  // menu or pop-over (aria-haspopup, a ▾ dropdown, ⋯ / ⋮, a <details> whose content is laid over the page), a button that adds, sends or
  // goes somewhere (+ Add, New, Send, Copy ..., ›, →), anything in the side bar, the rail or the page tabs. A click that changes the page or
  // lays a sheet over it is put straight back. Async: the app repaints, and its toggle events land, between clicks.
  const tick = ms => new Promise(r => setTimeout(r, ms || 40));
  const NOT_FOLD_IN = "#phSidebar, .ph-sb, .ph-flow-rail, #presPartBar, [role=menu], [role=listbox], [role=dialog]";
  const ACT = /^(?:add|new|send|book|edit|copy|print|save|delete|remove|rate|pick|choose|change|paste|upload|attach|take|record|log|undo|clear|erase|done|start|stop|play|replay|open|go|back|next)\b/i;
  const SHEETS = "[role=dialog], dialog[open], .ph-lk-sheet, [class*='modal'], [class*='overlay'], [class*='popover'], [class*='drawer']";
  const txtOf = el => (el.innerText || el.getAttribute("aria-label") || el.title || "").replace(/\s+/g, " ").trim();
  const letters = s => s.replace(/[^A-Za-z ]/g, " ").replace(/\s+/g, " ").trim().split(" ").slice(0, 3).join(" ");
  const sigOf = el => { const da = [...el.attributes].filter(a => /^data-/.test(a.name)).map(a => a.name + "=" + a.value).sort().join(","), al = el.getAttribute("aria-label") || ""; const sm = el.tagName === "DETAILS" ? el.querySelector(":scope > summary") : null; return el.tagName + "|" + da + "|" + al + ((da || al) && !sm ? "" : "|" + (typeof el.className === "string" ? el.className.split(/\s+/).filter(c => c && !/^(on|open|sel|active)$/.test(c)).sort().join(".") : "") + "|" + letters(sm ? txtOf(sm) : txtOf(el))); };
  const navKey = () => ["presStage", "presTpMainTab", "presAssessTab", "presOpenId", "PHARMACY.activeTab"].map(n => { try { return String((0, eval)(n)); } catch (e) { return ""; } }).join("|");
  const overlays = () => [...D.querySelectorAll(SHEETS)].filter(e => { const s = cs(e); return s.display !== "none" && s.visibility !== "hidden" && /fixed|absolute/.test(s.position) && e.getBoundingClientRect().width > 0; }).length;
  const isFoldBtn = b => {
    if (b.closest(NOT_FOLD_IN)) return false;
    const hp = b.getAttribute("aria-haspopup"); if (hp && hp !== "false") return false;
    const t = txtOf(b);
    if (/^[⋯⋮…]+$/.test(t) || /[▾›→»]\s*$/.test(t)) return false;                       // a menu, a dropdown, a way to another page
    if (ACT.test(t.replace(/^[+＋]\s*/, "")) || (/^[+＋]/.test(t) && !/^[+＋]\s*\d/.test(t))) return false;   // "+ Add ..." adds; "+ 2 hints" shows two more
    if (/\b\d{3,}\b/.test(t)) return false;                                               // "All signs 870": a browse list of every item, opened by hand
    if (/anim|film|play|video|demo|tour/i.test([...b.attributes].map(a => a.name + "=" + a.value).join(" "))) return false;   // a player ("How it works"), not a fold
    const id = b.getAttribute("aria-controls"), tg = id && D.getElementById(id); if (tg && /absolute|fixed/.test(cs(tg).position)) return false;
    return true;
  };
  const kindOf = el => el.tagName + "." + (typeof el.className === "string" ? el.className.split(/\s+/).filter(c => c && !/^(on|open|sel|active|lead)$/.test(c)).sort().join(".") : "") + "<" + (el.parentElement ? String(el.parentElement.className) : "");
  const isMenuDetails = d => /\b(?:ddl|menu|pop|dropdown|picker)\b|-menu\b|-pop\b|-dd\b/i.test(String(d.className) + " " + String((d.querySelector(":scope > summary") || {}).className || "")) || [...d.children].some(c => c.tagName !== "SUMMARY" && /absolute|fixed/.test(cs(c).position));
  // { budget: ms (default 6000) } stops opening buttons once that long has gone; at most 3 folds of one kind (rows that each open the same
  // kind of part: three show the look); `left` = folds left closed for either reason
  W.lcmOpenFolds = async function (root, opts) {
    opts = opts || {};
    const R = () => (typeof root === "string" ? D.querySelector(root) : root) || D.getElementById("pharmacyPage") || D.body;
    const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (!el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
    const findBtn = k => [...R().querySelectorAll("[aria-expanded]")].find(x => sigOf(x) === k);
    const done = [], tried = new Set(), triedD = new Set(), kinds = new Map(), t0 = performance.now(), budget = opts.budget || 6000;
    let left = 0;
    for (let i = 0; i < 80; i++) {   // buttons first: one can open a <details> of its own (the visit summary's head button)
      const b = [...R().querySelectorAll('[aria-expanded="false"]')].find(x => !tried.has(sigOf(x)) && vis(x) && isFoldBtn(x));
      if (!b) break;
      const k = sigOf(b), name = txtOf(b).slice(0, 30), st = navKey(), ov = overlays(), kd = kindOf(b); tried.add(k);
      if ((kinds.get(kd) || 0) >= 3 || performance.now() - t0 > budget) { left++; continue; }
      kinds.set(kd, (kinds.get(kd) || 0) + 1);
      b.click(); await tick();
      if (navKey() !== st || overlays() > ov) { const a = findBtn(k); if (a && a.getAttribute("aria-expanded") === "true") { a.click(); await tick(); } continue; }   // not a fold: put it back
      done.push({ t: "b", k, name });
    }
    for (let i = 0; i < 80; i++) {
      const d = [...R().querySelectorAll("details:not([open])")].find(x => { const s = x.querySelector(":scope > summary"); return !triedD.has(sigOf(x)) && s && vis(s) && !x.closest(NOT_FOLD_IN) && !isMenuDetails(x); });
      if (!d) break;
      const k = sigOf(d); triedD.add(k); d.open = true; done.push({ t: "d", k, name: txtOf(d.querySelector(":scope > summary")).slice(0, 30) || "details" });
    }
    await tick();
    return { n: done.length, opened: done.map(o => o.name), left, restore: async () => {
      for (const o of done.slice().reverse()) {
        if (o.t === "d") { const d = [...R().querySelectorAll("details[open]")].find(x => sigOf(x) === o.k); if (d) d.open = false; await tick(10); }
        else { await tick(); const b = findBtn(o.k); if (b && b.getAttribute("aria-expanded") === "true") { b.click(); await tick(); } }
      }
      await tick();
    } };
  };
  // the audit: the page as drawn, then again with every fold open (a line found only then says "(folds open)"); { folds: false } = the page
  // as drawn only, and the answer comes back at once instead of as a promise
  W.lcmSpaceAudit = function (opts) {
    opts = opts || {};
    if (opts.folds === false) return measure(opts);
    return (async () => {
      const a = measure(opts); if (a.error) return a;
      const f = await W.lcmOpenFolds(opts.root || "#pharmacyPage", opts);
      a.folds = f.opened; if (f.left) a.foldsLeft = f.left; if (!f.n) return a;
      let b; try { b = measure(opts); } finally { await f.restore(); }
      const seen = new Set(a.off.map(x => x.kind + "|" + x.what));
      (b.off || []).forEach(x => { if (!seen.has(x.kind + "|" + x.what)) a.off.push(Object.assign({}, x, { px: x.px + " (folds open)", folds: true })); });
      a.checked += b.checked || 0;
      return a;
    })();
  };
})(window);
