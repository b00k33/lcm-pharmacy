/* LCM twice audit: the same fact shown in two places on one page. Her 2026-12-03 plan "Every fact once" (her yes the same day): "the
   same thing shown in two places on one page". Her example that day: a visit's "Herbs" chip, a "Herbs: Continuing" chip and a "Herbs"
   row in the opened visit summary, three places for one fact; "CD 6" shown twice. Sister of tap-audit.js, style-audit.js, voice-audit.js,
   space-audit.js, sheet-audit.js and titlebar-audit.js. Not published (GitHub Pages lists its own files).

   HOW: same as the others. In the sandbox, with the page drawn, evaluate space-audit.js's text (it owns lcmOpenFolds, which opens the
   folds), then this file's text, inside the app's window, then `await lcmTwiceAudit()` -> { mode, checked, folds: [opened], off: [{ kind:
   "twice", what, n, eg }] }: `what` = the fact as shown, `n` = in how many places, `eg` = where (each place's tag.class < the part it sits
   in). Pass { root: "<selector>" } to audit one part (default "#pharmacyPage"; on a patient page "#presPanel": the patient chart is a
   sheet over the patient list) and { folds: false } to leave the folds as they are (the answer then comes back at once, not as a promise).
   Run on every page at 1220-1280px AND at 360px; patient-sweep.js runs it on every patient page. A build is done when `off` is empty, or
   every line left is on the KEEP list below with her word, or the element carries data-twice-keep (say which in the build note).

   THE RULE this measures: one fact, one place. A fact = the words of a chip, of a picked choice, of a value or of a short label (60
   characters or less); a line split at · | : ; or a line break gives its parts, each a fact too ("Herbs: Continuing" holds "Herbs").
   Two places = two elements, neither inside the other. A part found only where its whole line is found is not listed twice (the line is).
   NOT counted: the side bar, the rail and the page tabs (a page's own title also in the nav is fine); table column heads; the same words
   down the rows of one table or list (a list, not a repeat: rows, list items, calendar days, the same kind of element in parallel parts
   of one kind, such as the Bing and Ren columns), and words that are a list in every place they show (a structure's labels: Cun Guan Chi
   on each wrist's chart); a word that is only ever part of other lines and never a line of its own ("Chronic" in "Chronic · 4 mo" and
   "Chronic · 3 mo": an attribute two facts share); words under 3 characters, a few words too common to be a fact (Yes, None, Today, Visit ...); numbers, dates,
   measures and counts alone ("0 of 8"); the choices of a bar that are not picked; buttons that act (Add, Copy, Send, Open, +, → ...);
   placeholders and typed values; anything not shown; svg; letters, printouts and her own words (data-voice-skip). A row and the part
   opened under it (its own sub-row of another kind) ARE two places: an opened part that repeats its row is a repeat. */
(function (W) {
  const D = W.document;
  const NAV = "#phSidebar, .ph-sb, .ph-flow-rail, #presPartBar, .ph-rail-bar, nav, [role=navigation], [role=tablist], .ph-stps, .ph-place-bar";   // .ph-rail-bar = the phone's "group · page ▾" + ‹ ›
  const SKIP = "script, style, noscript, template, svg, textarea, input, option, [hidden], [contenteditable], [data-twice-keep], [data-voice-skip], .ph-voice-skip, th, thead, [role=columnheader], .ph-lbl2";
  // her word on each line left in `off`: { re: /^the fact$/i, why: "her word, date" }; empty = nothing excused
  // her 2026-12-06 pick "Finish the audit": Treatment's chart head names the treatment and its table's row names it again (the row is data)
  const KEEP = [{ re: /^acupuncture$/ }];
  const CHIP = "button, summary, [role=button], a[href], select";
  const PICKED = ".on, .sel, .picked, .active, [aria-pressed=true], [aria-selected=true], [aria-checked=true]";
  const OPTION = "[aria-pressed], [aria-selected], [aria-checked], [role=option], [role=radio], [role=tab], [role=menuitemradio]";
  // a button that acts is not a fact
  const ACT = /^(?:add|new|edit|save|open|close|cancel|done|copy|print|send|undo|clear|erase|delete|remove|rate|book|show|hide|view|pick|choose|change|set|start|stop|use|go|back|next|more|less|search|find|filter|sort|reset|refresh|upload|attach|paste|take|record|log|mark|tick|untick|replay|play|pause|nothing|move|switch|import|export|link|unlink|merge|check|ask|fill)\b/i;
  const STOP = new Set(["yes", "no", "none", "all", "normal", "other", "others", "today", "note", "notes", "left", "right", "both", "unknown", "total", "day", "days", "week", "weeks", "month", "months", "year", "years", "visit", "visits", "the", "and", "for", "not sure", "n/a", "off", "on", "am", "pm"]);   // words too common to be a fact on their own
  const MON = "jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec";
  const DATE = new RegExp("^(?:(?:mon|tue|wed|thu|fri|sat|sun)[a-z]* )?\\d{1,2}(?:st|nd|rd|th)? (?:" + MON + ")[a-z]*(?: \\d{2,4})?$|^(?:" + MON + ")[a-z]*(?: \\d{1,2})?(?: \\d{4})?$|^\\d{1,2}[/.-]\\d{1,2}(?:[/.-]\\d{2,4})?$");
  const MEASURE = /^[~≈<>]?\d+(?:[.,]\d+)?\s?(?:%|mm|cm|kg|g|ml|mg|bpm|°c|°|h|hr|hrs|min|mins|s|wk|wks|mo|mos|yr|yrs|y|d|days?|weeks?|months?|years?|x)?$/;
  const STATE = /^(?:on|sel|selected|picked|active|open|today|fut|past|me|spill|fol|lut|ovu|per|cur|current|done|yes|no|y|n|empty|first|last|odd|even|lead|quiet|wn|ph|hot|cold|warm|unasked|nudge|off|is-.*|has-.*)$/;
  const cs = el => W.getComputedStyle(el);
  const shown = el => { const r = el.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; if (covered(el)) return false; if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }); const s = cs(el); return s.display !== "none" && s.visibility !== "hidden" && +s.opacity !== 0 && !el.closest("details:not([open]) > :not(summary)"); };
  // covered: an open page drawn over it (the patient list under an open patient on a phone): three points across its middle all land on something else
  function covered(el) { const r = el.getBoundingClientRect(), y = r.top + r.height / 2; if (y < 0 || y > W.innerHeight) return false; const xs = [r.left + 4, r.left + r.width / 2, r.right - 4].filter(x => x >= 0 && x <= W.innerWidth); if (!xs.length) return false; return xs.every(x => { const t = W.document.elementFromPoint(x, y); return t && !el.contains(t) && !t.contains(el); }); }
  const lab = el => el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
  const norm = s => s.toLowerCase().replace(/[▾▴▸◂▲▼►◄›‹»«★☆✓✔✕✖×＋+→←↑↓⋯⋮…"“”‘’()\[\]{}!?¿¡#*_~`^=<>]/g, " ").replace(/\s+/g, " ").replace(/^[\s.,:;·•|–—-]+|[\s.,:;·•|–—-]+$/g, "").trim();
  const dull = t => t.length < 3 || !/[a-z]/.test(t) || STOP.has(t) || DATE.test(t) || MEASURE.test(t) || /^\d+\s*(?:of|to|x|\/|-|–)\s*\d+\b/.test(t);   // "0 of 8", "3 to 5": counts, not facts
  // the facts in a line of words: the whole line, and its parts when it is split at · | : ; (normal form -> { shown, whole })
  const factsOf = text => {
    const out = new Map();
    String(text).split(/\n+/).forEach(line => {
      const l = norm(line); if (l && !dull(l)) out.set(l, { shown: line.trim(), whole: true });
      const parts = line.split(/\s*[·•|;:]\s*/);
      if (parts.length > 1) parts.forEach(p => { const q = norm(p); if (q && !dull(q) && !out.has(q)) out.set(q, { shown: p.trim(), whole: false }); });
    });
    return out;
  };
  // a chip's words without its count badge ("Herbs 5" -> "Herbs")
  const chipText = el => {
    let t = (el.innerText || "").trim();
    el.querySelectorAll("*").forEach(k => { const kt = (k.textContent || "").trim(); if (/^\d+$/.test(kt) && !k.children.length) t = t.replace(new RegExp("\\s*\\b" + kt + "\\s*$"), ""); });
    return t.trim();
  };
  // a square segment of a joined bar, or a chip in a group of its own kind: a choice
  const inBar = el => {
    const p = el.parentElement; if (!p || [...p.children].filter(k => k.matches(CHIP)).length < 2) return false;
    const s = cs(el), ps = cs(p);
    return (parseFloat(s.borderTopLeftRadius) < 2 && parseFloat(ps.borderTopLeftRadius) >= 4 && (/hidden|clip/.test(ps.overflow) || parseFloat(ps.borderTopWidth) >= 1)) || /(?:^|[-_ ])(?:seg|tabs?|chips|pills)(?:[-_ ]|$)/i.test(String(p.className));
  };
  // a box's own words: its text and its inline children's (a block child is a box of its own)
  const ownText = box => {
    const bits = [];
    box.childNodes.forEach(n => {
      if (n.nodeType === 3) { if (n.textContent.trim()) bits.push(n.textContent.trim()); }
      else if (n.nodeType === 1 && !n.matches(SKIP) && !n.matches(CHIP) && cs(n).display === "inline") { const t = (n.innerText || n.textContent || "").trim(); if (t) bits.push(t); }
      else if (n.nodeType === 1 && n.tagName === "BR") bits.push("\n");
    });
    return bits.join(" ").replace(/ ?\n ?/g, "\n").trim();
  };
  function measure(opts) {
    opts = opts || {};
    const root = typeof opts.root === "string" ? D.querySelector(opts.root) : (opts.root || D.getElementById("pharmacyPage") || D.body);
    if (!root) return { error: "no root" };
    const units = new Map();
    // 1. chips: a picked choice, a value chip, a row that shows a fact (not a button that acts, not a choice left unpicked)
    root.querySelectorAll(CHIP).forEach(el => {
      if (el.closest(SKIP) || el.closest(NAV) || (el.parentElement && el.parentElement.closest(CHIP)) || !shown(el)) return;
      if ((el.matches(OPTION) || inBar(el)) && !el.matches(PICKED)) return;
      const t = el.tagName === "SELECT" ? (el.value !== "" && el.selectedOptions[0] ? el.selectedOptions[0].text : "") : chipText(el);
      if (!t || t.length > 60 || /^[+＋]/.test(t) || /[→›]\s*$/.test(t) || ACT.test(t.replace(/^[^A-Za-z0-9]+/, ""))) return;
      units.set(el, t);
    });
    // 2. words: each run of words belongs to its nearest box (a block, a cell, a flex or grid item); a box of more than 60 characters is
    //    prose, not a fact
    const tw = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    let n;
    while ((n = tw.nextNode())) {
      const p = n.parentElement; if (!p || p.closest(SKIP) || p.closest(NAV) || p.closest(CHIP)) continue;
      let box = p; while (box !== root && box.parentElement && cs(box).display === "inline") box = box.parentElement;
      if (units.has(box) || box.closest(CHIP) || box.closest(SKIP) || !shown(box)) continue;
      const t = ownText(box); if (!t || t.length > 60) { units.set(box, ""); continue; }
      units.set(box, t);
    }
    // 3. where each fact is. Two elements are ONE place when one holds the other, or when they are the same kind of element (tag and
    //    first class) down the rows of one list or in parallel parts of one kind (rows of a table, list items, calendar days, the Bing and
    //    Ren columns): a list, not a repeat. A row and the part opened under it (a sub-row of another class) are two places.
    const base = el => el.tagName + "." + (el.classList && el.classList.length ? el.classList[0] : "");
    const lca = (x, y) => { const s = new Set(); for (let e = x; e; e = e.parentElement) s.add(e); for (let e = y; e; e = e.parentElement) if (s.has(e)) return e; return null; };
    const branch = (u, top) => { let e = u; while (e && e.parentElement !== top) e = e.parentElement; return e; };
    const together = (u1, u2) => {
      if (u1.contains(u2) || u2.contains(u1)) return true;
      if (base(u1) !== base(u2)) return false;
      const l = lca(u1, u2), a = l && branch(u1, l), b = l && branch(u2, l);
      return !!(a && b) && a.tagName === b.tagName && (a.classList.length ? a.classList[0] === b.classList[0] : /^(TR|LI|DT|DD|TD)$/.test(a.tagName));
    };
    const part = el => { const c = el.closest(".ph-chd") || (el.parentElement && el.parentElement.closest("section, details, table, [class*='card'], [class*='sec'], [class*='half'], [class*='box'], [class*='band'], [class*='panel'], [class*='hd']")); return lab(el) + (c && c !== el ? " < " + lab(c) : ""); };
    const facts = new Map();   // normal form -> { shown, whole, els: [] }
    let checked = 0;
    units.forEach((t, el) => {
      if (!t) return; checked++;
      factsOf(t).forEach((x, f) => {
        if (KEEP.some(k => k.re.test(f))) return;
        const o = facts.get(f) || { shown: x.shown, whole: false, els: [] }; o.whole = o.whole || x.whole; if (!o.els.includes(el)) o.els.push(el); facts.set(f, o);
      });
    });
    // 4. group each fact's elements into places; two places or more is a finding. A part found only where its whole line is found is
    //    the line's finding, not its own.
    const hits = [];
    facts.forEach((o, f) => {
      if (o.els.length < 2 || !o.whole) return;   // a word only ever part of other lines ("Chronic" in "Chronic · 4 mo" and "Chronic · 3 mo"): an attribute two facts share
      const grp = o.els.map((e, i) => i);
      const top = i => grp[i] === i ? i : (grp[i] = top(grp[i]));
      for (let i = 0; i < o.els.length; i++) for (let j = i + 1; j < o.els.length; j++) if (top(i) !== top(j) && together(o.els[i], o.els[j])) grp[top(j)] = top(i);
      const places = new Map(); o.els.forEach((e, i) => { const k = top(i), p = places.get(k); if (p) p.n++; else places.set(k, { el: e, n: 1 }); });
      if (places.size < 2 || [...places.values()].every(p => p.n > 1)) return;   // a list in every place: a structure's labels (Cun Guan Chi on each wrist's chart), not a fact
      hits.push({ f, shown: o.shown, places, els: new Set(o.els) });
    });
    hits.sort((a, b) => b.f.length - a.f.length);
    const kept = [];
    hits.forEach(h => { if (kept.some(g => g.f.includes(h.f) && [...h.els].every(e => g.els.has(e)))) return; kept.push(h); });
    const off = kept.map(h => ({ kind: "twice", what: h.shown.replace(/\s+/g, " ").slice(0, 60), n: h.places.size, eg: [...h.places.values()].slice(0, 4).map(p => part(p.el) + (p.n > 1 ? " (x" + p.n + ", a list)" : "")).join(" | ") })).sort((a, b) => b.n - a.n || a.what.localeCompare(b.what));
    return { mode: (W.innerWidth <= 640 ? "phone " : "desktop ") + W.innerWidth, checked, off };
  }
  W.lcmTwiceAudit = function (opts) {
    opts = opts || {};
    if (opts.folds === false) return measure(opts);
    return (async () => {
      if (!W.lcmOpenFolds) { const a = measure(opts); a.folds = "space-audit.js not loaded: folds left as they are"; return a; }
      const f = await W.lcmOpenFolds(opts.root || "#pharmacyPage", opts);
      let a; try { a = measure(opts); } finally { await f.restore(); }
      a.folds = f.opened; return a;
    })();
  };
})(window);
