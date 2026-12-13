/* LCM style audit: the text sizes and weights, the chip look, the colours and the coloured side lines on a page against the standards she set on 2026-11-18.
   Sister of tap-audit.js (control SIZES) and titlebar-audit.js (the top bar). Not published (GitHub Pages lists its own files).

   HOW: same as tap-audit.js. In the sandbox, with the page drawn (menus, boxes and side panels open), evaluate tap-audit.js's text FIRST
   (chipShape reuses its KEEP list), then this file's text, inside the app's window, then call lcmStyleAudit() -> { mode, texts, sizes:
   {size: n}, offSizes, offWeights, chipLooks, chipShape, offColours, sideLines, rowAlign, looseChips: [{ what, sel, n, eg }] }. Pass { root: "<selector>" }
   to audit one part (default "#pharmacyPage"; on a patient page pass "#presPanel": the patient chart is a fixed sheet over the patient list,
   which would otherwise be audited too). Run at 1220-1280px AND at 360px. A build is done when offSizes, offWeights, chipLooks, chipShape,
   sideLines and rowAlign are empty and every offColours line is on purpose (her word). patient-sweep.js runs it on every patient page.

   THE STANDARDS this measures
   - TYPE SCALE (her 2026-11-18 "5 sizes"): computer 20 titles, 18 big numbers, 13 text (names, rows, buttons, boxes), 11.5 small
     notes (dates, counts), 10.5 capital labels (column names, card titles). Phone (640px and under, STYLE-LCM.md) 16 / 13 / 11.5 / 11.
     A new text takes one of these; a new size needs her word. Text inside a picture (svg) is not counted.
   - COLOURS (her 2026-11-18 on Formula refill, "keep to only black white teal and red"): ink / white / greys, teal, and red (empty,
     short, overdue only). Gold, amber, green, blue and purple fills or text are listed in offColours. The app's colour law (CLAUDE.md,
     "teal + white + gold UI") still allows the gold Update, count badges and the Plan a formula bar button: pass { palette: "app" }
     to allow gold as well and see only the strays.
   - SIDE LINES (her 2026-11-03): no coloured line down one side of anything; a dot or a tint instead.
   - THREE WEIGHTS (her 2026-11-18 pick "Three"): 400 text · 600 names, chips, buttons · 700 titles, big numbers, capital labels.
     Any other weight is listed in offWeights.
     offFonts: a word in any font but Inter (her 2026-12-06 "you keep doing inconsistent fonts"; the Guide's reading room is its own).

   - ONE CHIP LOOK (her 2026-11-18 "consistent chip boxes and fonts"; chip words "Semi-bold"): a chip, button, dropdown or box is
     white with a 1px line, 6px corners (tap-audit.js measures sizes and corners), its words 600 (a typed value 400); picked or the
     main action = the solid page colour (--ph-herb, the Case colour on a Case page). chipLooks lists a line over 1px, a solid fill in
     another teal, and chip words not 600; `looks` counts the distinct chip looks on the page (fewer is better). Rows, fold heads and
     the rail are not chips (the same KEEP idea as tap-audit.js).
   - ONE CHIP SHAPE (her 2026-12-03 "irregularly shaped ... some are cylindrical, some are square, some are round"): chipShape lists every
     chip, button, dropdown, summary and box you type into, tables and calendars included, that is not 32px tall (28-32 at 480px and under,
     1px either way allowed on the 32), has a corner that is not 6px (a circle, a pill or a square fails; an icon or glyph alone too: ‹ › × ✎ ⋯
     are 32px boxes with 6px corners, no longer circles), or whose words wrap onto a second line or are cut off. A joined bar is judged as one box (each of
     its rows 32 tall, 6px outer corners); its square inner segments are not failures. A bar that wraps is a ruled grid, still one box (her
     2026-10-16 standard, CLAUDE.md "Chip rows for one category join into a bar": one category's chips never split into loose chips with air
     between them; her 2026-12-04 "keep it medical chart themed"). Skipped: tap-audit.js's KEEP list,
     [data-keep-size], anything not shown, a box over 52px that is not a bar (a row or a tile), a full-width square row with no outline, a
     fold head (no outline and no fill of its own, or capitals), svg. Each line: { what: why, sel: the chip's tag.class (or "bar " + the bar's)
     and "(in a table)" / "(in a calendar)", n, eg }.
   - ROWS LINE UP (her 2026-11-19 "the rows are disjointed" + "add to the code to ensure that for future builds"): in a table or a
     grid of rows, every box sits under its column head and on the row's one line. rowAlign lists: "wraps" (a cell's boxes sit on two
     lines, e.g. a chip dropped under a name), "spills" (a box sticks out past its cell), "off head" (a grid row's cell starts more than
     4px from its head's cell) and "centre" (boxes in one row whose middles differ by more than 4px). A box that opens under its row on
     purpose sits in its own row (a sub-row), never wrapped inside a cell. A calendar's day column (its blocks placed at their times,
     position absolute) is checked against its head only: its blocks sit down a time axis, not on one line.
   - LOOSE CHIPS (her synth22 2026-12-04 "Add both"): looseChips lists a row of one category's picks (2+ chips, each a choice: on,
     aria-pressed, aria-selected, a tab or a radio, and nothing else in the row) drawn as separate boxes with air between them. One
     category = one joined bar (CLAUDE.md "Chip rows for one category join into a bar").
   A build is done when offSizes, offWeights, offFonts, chipLooks, chipShape, sideLines, rowAlign and looseChips are empty (or each line left is on purpose, with her word). */
(function (W) {
  const D = W.document;
  const SCALE_PC = [20, 18, 13, 11.5, 10.5], SCALE_PH = [16, 13, 11.5, 11];
  const rgb = s => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  // the colour's family: ink / white / grey, teal, red, gold, or other
  function family(c) {
    if (!c || c.a < 0.25) return "";
    const r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (d < 0.07 || l > 0.96 || l < 0.1) return "neutral";
    const s = d / (1 - Math.abs(2 * l - 1));
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
    if (s < 0.1) return "neutral";
    if (h >= 165 && h <= 210) return "teal";
    if (h <= 14 || h >= 345) return "red";
    if (h >= 30 && h <= 60) return "gold";
    return "other:" + Math.round(h / 10) * 10;
  }
  const label = el => (el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "")).slice(0, 60);
  // ONE CHIP SHAPE (her 2026-12-03: chips "irregularly shaped ... some are cylindrical, some are square, some are round"; her yes to the
  // plan the same day): every chip, button, dropdown and box you type into is 32px tall (28-32 at 480px wide and under), has 6px corners on
  // all four, and its words sit on one line, inside tables and calendars too. An icon or glyph alone (‹ › × ✎ ⋯, a drop icon) is the same
  // 32px box with 6px corners: a circle (50%) or a pill fails. A joined bar (segments edge to edge) is ONE box: the bar is judged (each row
  // 32 tall, a wrapped bar = a ruled grid; 6px outer corners), its square inner segments are not. Not chips (skipped): tap-audit.js's KEEP list (rows, tiles, table
  // cells, fold heads, stat tiles, calendar days and blocks; load tap-audit.js FIRST, this reuses its list), [data-keep-size], anything not
  // shown, a box over 52px tall that is not a joined bar (a row or a tile, tap-audit's rule), a full-width square row with no outline of
  // its own, a fold head (a summary or aria-expanded toggle with no outline and no fill of its own, or in capitals), and pictures (svg).
  const CHIP_SHAPE = "button, select, summary, [role=button], input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]):not([type=image])";
  const CORNERS = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"];
  // LOOSE CHIPS (her synth22 2026-12-04 "Add both"): one category's picks (2+ chips side by side, each a choice: on, aria-pressed,
  // aria-selected, a tab or a radio, and nothing else in the row) drawn as separate boxes with air between them, not one joined bar.
  // Each line: { what, sel, n, eg }.
  function looseChipsList(root) {
    const TK = W.lcmTapKeep, cs = el => W.getComputedStyle(el), map = new Map();
    const shown = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (!el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
    const ownBox = el => { const s = cs(el), r = el.getBoundingClientRect(); return ["Top", "Right", "Bottom", "Left"].filter(k => parseFloat(s["border" + k + "Width"]) >= 1 && s["border" + k + "Style"] !== "none").length >= 3 && CORNERS.every(k => (parseFloat(s[k]) || 0) >= 4) && r.height <= 52; };
    const pick = el => el.matches(".on, [aria-pressed], [aria-selected], [role=tab], [role=radio]");
    const nm = el => el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).filter(c => !/^(on|sel|active)$/.test(c)).slice(0, 2).join(".") : "");
    const parents = new Set();
    root.querySelectorAll(CHIP_SHAPE).forEach(el => { if (el.parentElement && !el.closest("svg, [data-keep-size]")) parents.add(el.parentElement); });
    parents.forEach(p => {
      if (!shown(p) || (TK && p.matches(TK))) return;
      const kids = [...p.children].filter(c => c.matches(CHIP_SHAPE) && shown(c) && !(TK && c.matches(TK)));
      if (kids.length < 2 || !kids.every(pick) || !kids.every(ownBox)) return;
      const all = (p.innerText || "").replace(/\s+/g, ""), own = kids.map(x => x.innerText || x.value || "").join("").replace(/\s+/g, "");
      if (all.length > own.length + 2) return;                        // words of its own beside the chips: not a bare category row
      let air = 0;
      for (let i = 1; i < kids.length; i++) { const a = kids[i - 1].getBoundingClientRect(), b = kids[i].getBoundingClientRect(); if (Math.abs(a.top - b.top) < a.height / 2 && b.left - a.right >= 2) air++; }
      if (!air) return;
      const key = nm(p), o = map.get(key);
      if (o) o.n++; else map.set(key, { what: kids.length + " picks as separate boxes (one category = one joined bar)", sel: key, n: 1, eg: kids.slice(0, 3).map(k => (k.innerText || k.value || "").trim().slice(0, 14)).join(" | ") });
    });
    return [...map.values()].sort((a, b) => b.n - a.n);
  }
  function chipShapeList(root) {
    const TK = W.lcmTapKeep;
    if (!TK) return [{ what: "tap-audit.js not loaded: load it before style-audit.js (chipShape reuses its KEEP list)", sel: "-", n: 1, eg: "" }];
    const cs = el => W.getComputedStyle(el), r1 = v => Math.round(v * 10) / 10;
    const small = W.innerWidth <= 480, H = small ? [27.5, 33] : [31, 33], want = small ? "28-32" : "32";
    const shown = el => { const r = el.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }); const s = cs(el); return s.display !== "none" && s.visibility !== "hidden" && +s.opacity !== 0 && !el.closest("details:not([open]) > :not(summary)"); };
    const rad = (el, s) => { const r = el.getBoundingClientRect(); return CORNERS.map(k => { const v = String(s[k] || "0").split(" ")[0], p = parseFloat(v) || 0; return /%$/.test(v) ? p / 100 * Math.min(r.width, r.height) : p; }); };
    const lines = s => ["Top", "Right", "Bottom", "Left"].filter(k => parseFloat(s["border" + k + "Width"]) >= 0.5 && s["border" + k + "Style"] !== "none").length;
    const cls = el => typeof el.className === "string" ? el.className.trim().split(/\s+/).filter(c => c && !/^(?:on|sel|selected|picked|active|open|is-.*|has-.*)$/.test(c)) : [];   // a state class is not a kind
    const nm = el => { const c = cls(el).slice(0, 3), p = el.parentElement, pc = p ? cls(p).slice(0, 2) : []; return el.tagName.toLowerCase() + (c.length ? "." + c.join(".") : (pc.length ? " in ." + pc.join(".") : "")); };
    const DAYS = "[data-cycle-day], [data-day], [data-date], .ph-cal-day, .ns-day, .ph-cp-day, .ph-appt-block, [role=gridcell]";
    const inCal = el => { if (el.closest(DAYS)) return true; for (let p = el.parentElement, k = 0; p && k < 3; p = p.parentElement, k++) if (p.getBoundingClientRect().height <= 700 && p.querySelectorAll(DAYS).length >= 7) return true; return false; };   // a day, or beside a grid of days (the month's ‹ ›)
    const where = el => (el.closest("table, [role=grid]") ? " (in a table)" : "") + (inCal(el) ? " (in a calendar)" : "");
    const words = el => (el.innerText || el.value || el.getAttribute("aria-label") || el.title || "").trim().replace(/\s+/g, " ").slice(0, 30);
    // the words' lines: text boxes grouped by height; hidden words (0px, a screen-reader label) and a badge placed on the corner do not count
    const rg = D.createRange();
    const textLines = el => {
      const rs = [], tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t;
      while ((t = tw.nextNode())) {
        if (!t.textContent.trim()) continue; const p = t.parentElement; if (!p || p.closest("svg")) continue;
        const ps = cs(p); if (parseFloat(ps.fontSize) < 1 || ps.visibility === "hidden") continue;
        let abs = false; for (let q = p; q && q !== el; q = q.parentElement) if (/absolute|fixed/.test(cs(q).position)) { abs = true; break; }
        if (abs) continue;
        rg.selectNodeContents(t); for (const r of rg.getClientRects()) if (r.width > 0.5 && r.height > 0) rs.push(r);
      }
      const ls = [];
      rs.forEach(r => { const l = ls.find(x => Math.min(x.b, r.bottom) - Math.max(x.t, r.top) > Math.min(x.b - x.t, r.height) / 2); if (l) { l.t = Math.min(l.t, r.top); l.b = Math.max(l.b, r.bottom); } else ls.push({ t: r.top, b: r.bottom }); });
      return ls.length;
    };
    // a joined bar drawn by its box: a square segment with no line of its own inside a box with corners that clips, draws the line, or (a
    // bare field) fills; the box is the nearest such, its parent or the one above (tap-audit.js's rule)
    const barOf = (el, s) => {
      if (rad(el, s).some(x => x >= 2) || parseFloat(s.borderTopWidth) >= 1) return null;
      const bare = /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) || el.matches(".field-bare");
      for (let p = el.parentElement, k = 0; p && k < 2 && p !== root.parentElement; p = p.parentElement, k++) {
        const ps = cs(p);
        if (parseFloat(ps.borderTopLeftRadius) >= 4 && (/hidden|clip/.test(ps.overflow) || parseFloat(ps.borderTopWidth) >= 1 || (bare && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(ps.backgroundColor)))) return p;
      }
      return null;
    };
    const ctrls = p => [...p.querySelectorAll(CHIP_SHAPE)].filter(shown);
    // a box holding nothing but its controls (no words of its own): a bar, even when it has wrapped onto rows
    const barLike = p => { const c = ctrls(p); if (c.length < 2) return false; const all = (p.innerText || "").replace(/\s+/g, ""), own = c.map(x => x.innerText || "").join("").replace(/\s+/g, ""); return all.length <= own.length + 2; };
    const rowsOf = p => { const ls = []; ctrls(p).forEach(c => { const r = c.getBoundingClientRect(); if (!ls.some(t => Math.abs(t - r.top) < r.height / 2)) ls.push(r.top); }); return ls.length; };
    // a piece of a bar drawn by its pieces (each its own line, the ends carry the corners), or a bar joined to a control beside it (the
    // [Due | More ▾] bar): a square side is fine where another control touches it
    const touch = (el, side) => {
      const r = el.getBoundingClientRect(), p = el.parentElement; if (!p) return false;
      return [...p.querySelectorAll(CHIP_SHAPE)].some(o => { if (o === el || el.contains(o) || !shown(o)) return false; const q = o.getBoundingClientRect(); return Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > Math.min(q.height, r.height) * 0.6 && (side === "L" ? Math.abs(q.right - r.left) <= 1.5 : Math.abs(q.left - r.right) <= 1.5); });
    };
    const shapeWhy = (r, c) => {
      if (c.every(x => Math.abs(x - 6) <= 0.5)) return "";
      const h = r.height, w = r.width, eff = c.map(x => Math.min(x, h / 2, w / 2));
      if (eff.every(x => x >= h / 2 - 1)) return (Math.abs(w - h) <= 2 ? "circle" : "pill") + " (want 6px corners)";
      if (c.some(x => x >= 99)) return "pill (want 6px corners)";
      if (c.every(x => x < 2)) return "square (want 6px corners)";
      return "corners " + c.map(r1).join("/") + " (want 6)";
    };
    const map = new Map(), judged = new Set();
    const note = (unit, el, why) => { const sel = (unit !== el ? "bar " : "") + nm(unit) + where(unit), key = sel + " · " + why.join(", "), o = map.get(key); if (o) o.n++; else map.set(key, { what: why.join(", "), sel, n: 1, eg: words(el) }); };
    root.querySelectorAll(CHIP_SHAPE).forEach(el => {
      if (el.closest("svg") || el.closest("[data-keep-size]") || !shown(el)) return;
      const s = cs(el), fieldBare = el.matches(".field-bare");
      if (el.matches(TK) && !fieldBare) return;                       // tap-audit's KEEP: rows, tiles, cells, fold heads, calendar days ...
      let bar = barOf(el, s);
      if (bar && bar.getBoundingClientRect().height > 52 && !barLike(bar)) bar = null;   // a card round a control, not a bar: the control is judged
      if (!bar && fieldBare) return;                                   // a bare box with no box round it: nothing to judge
      const unit = bar || el, us = bar ? cs(bar) : s, ur = unit.getBoundingClientRect(), isBar = !!bar && barLike(bar), why = [];
      if (!judged.has(unit)) {
        judged.add(unit);
        if (ur.height > 52 && !isBar) return;                           // a row or a tile (tap-audit's rule)
        if (!bar && lines(s) <= 1) {
          const hp = el.getAttribute("aria-haspopup"), fill = !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(s.backgroundColor);
          if ((el.tagName === "SUMMARY" || el.hasAttribute("aria-expanded")) && !(hp && hp !== "false") && (!fill || [el, ...el.querySelectorAll("*")].some(k => cs(k).textTransform === "uppercase" && (k.textContent || "").trim()))) return;   // a fold head: no box of its own, or capitals
          if (rad(el, s).every(x => x < 2)) {
            const p = el.parentElement, pr = p.getBoundingClientRect(), ps = cs(p), inner = pr.width - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight) - parseFloat(ps.borderLeftWidth) - parseFloat(ps.borderRightWidth);
            if (ur.width >= 240 && ur.width >= 0.9 * inner) return;    // a full-width row with no outline: a row, not a chip
          }
        }
        const nr = isBar ? Math.max(1, rowsOf(bar)) : 1, rh = nr > 1 ? (ur.height - parseFloat(us.borderTopWidth) - parseFloat(us.borderBottomWidth) + 1) / nr : ur.height;   // a wrapped bar: one row's height (its rows share their 1px lines)
        if (rh < H[0] || rh > H[1]) why.push("h " + r1(rh) + (nr > 1 ? " a row, " + nr + " rows" : "") + " (want " + want + ")");
        const c = rad(unit, us);
        if (c[0] < 2 && c[3] < 2 && touch(unit, "L")) { c[0] = 6; c[3] = 6; } if (c[1] < 2 && c[2] < 2 && touch(unit, "R")) { c[1] = 6; c[2] = 6; }   // an end or middle piece of a bar drawn by its pieces, or a bar joined to a control beside it
        const sh = shapeWhy(ur, c); if (sh) why.push(sh);
      }
      if (/^(BUTTON|SUMMARY)$/.test(el.tagName) || el.getAttribute("role") === "button") { const n = textLines(el); if (n > 1) why.push("words on " + n + " lines"); }
      if (!/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && !el.matches(".ph-cl-c[title]") && /hidden|clip/.test(s.overflowX) && el.scrollWidth > el.clientWidth + 1 && (el.innerText || "").trim()) why.push("words cut off");   // her 2026-12-04 Abdomen screenshot: "Summar". Kept: Patterns' clue chips end in "…" with the full words on hover (her 2026-12-04 pick)
      if (why.length) note(unit, el, why);
    });
    return [...map.values()].sort((a, b) => b.n - a.n);
  }
  W.lcmStyleAudit = function (opts) {
    opts = opts || {};
    const root = typeof opts.root === "string" ? D.querySelector(opts.root) : (opts.root || D.getElementById("pharmacyPage") || D.body);
    if (!root) return { error: "no root" };
    const phone = W.innerWidth <= 640, scale = phone ? SCALE_PH : SCALE_PC, allow = (opts.palette === "app" ? ["neutral", "teal", "red", "gold"] : ["neutral", "teal", "red"]).concat(D.body.classList.contains("ph-apoth") ? ["gold", "other:90", "other:140", "other:150"] : []).concat(D.body.classList.contains("ph-orch") ? ["gold", "other:90", "other:100", "other:140", "other:150"] : []);   // her 2026-11-26 apothecary (Herbs & stock only): walnut, brass and parchment (gold), moss and its tint; the Orchard health pages: cream and sun (gold), leaf greens
    // her 2026-12-07 STANDING rule: success (habits done, goals met, wins) shows in the vivid win green, --ph-win, and its tints: that hue is allowed
    { const m = /^#([0-9a-f]{6})$/i.exec(W.getComputedStyle(root).getPropertyValue("--ph-win").trim()); if (m) { const p = [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16)), f = family({ r: p[0], g: p[1], b: p[2], a: 1 }); if (f && !allow.includes(f)) allow.push(f); } }
    const cs = el => W.getComputedStyle(el), sizes = {}, offS = new Map(), offF = new Map(), offC = new Map(), side = new Map(), offW = new Map(), chipL = new Map(), looks = new Set();
    const WEIGHTS = ["400", "600", "700"];
    // the Guide's Reading room (her 2026-11-25 pick, CLAUDE.md THE LOOK "the room's colours are data marks"): the walnut room, the parchment sheet, the brass plates,
    // the walnut planks and the leather day files with their cream labels; ROOM_TEXT = the words printed on those (a file's day and number, its label, an empty day, the shelf's line on the wall); .gf-stack .tab = a chapter page's tab and .gf-ch its page head; .gf-pol / .gf-pc = the Key sign Polaroids, their paper board, paper and photo (her 2026-11-25 pick B Pinned, a picture of real things); .ph-ks-sd i = a sign's Ren / Bing dot in its book's cloth colour (her 2026-11-25 chapters)
    // the binder in the clinic's brand colour (her 2026-11-28 pick "Clinic of the visit"): its labels print in that clinic's colour
    const BRAND_TEXT = ".ph-flow-body:is(.bnd-cl-cbd, .bnd-cl-acupreg, .bnd-cl-lotus) :is(.ph-chd .tt small, .ph-bnd-rec, .ph-pd-card > h4, .ph-today-nudges > .cap, .ph-phgroup-lab, .ph-pd-ring > b), .ph-supchip";   // .ph-supchip: a supplier in its bottle's colours (Koda, GMP; her 2026-10-02), on every Herbs & stock table since her 2026-12-04 "one table look"
    const ROOM = ".ph-gd-room, .ph-gd-room #phGdBody, .tc-sh-t, .tc-sh-pl, .tc-file, .tc-file .win, .tc-half, .tc-file .none, .tc-half .rb, .tc-file .hole, .tc-file .hn, .gf-stack, #phGuideWrap > .ph-shell-topblock, #phGuideWrap > .ph-shell-topblock .ph-ltr-qual, #phGuideWrap > .ph-shell-topblock .ph-gd-tabddl, #phGuideWrap > .ph-shell-topblock .ph-gdf-prog, #phGuideWrap > .ph-shell-topblock .ph-gdf-prog *, #phGuideWrap > .ph-shell-topblock .ph-gd-search, #phGuideWrap > .ph-shell-topblock .ph-tng2-seg, #phGuideWrap > .ph-shell-topblock .ph-tng2-wr, .ph-gd-room .gd-tabs, .ph-gd-room .gd-tabs button, .ph-gd-room .ph-cmp-bar:has(> .gd-tabs.sm)", ROOM_TEXT = ".apo-paper, .apo-lab, .apo-tag, .apo-car, .apo-selw > select, .ph-tbm-seg.apo-add, .ph-tbm-seg.apo-knob, .ph-gd-room .gd-tabs button, .tc-file, .tc-gap, .ph-gd-room .tc-sh-m, #phGuideWrap > .ph-shell-topblock h1, #phGuideWrap > .ph-shell-topblock .ph-ltr-qual.on";
    const DATA_MARK = ROOM + ", .cat-food, .cat-move, .cat-rtn, .ph-bnd-gear, .ph-flow-body.ph-life #presPartBar .lf-jr .ph-ltr-qual, .ph-bnd-gear *, .ph-chd .no, .ph-flow-body.ph-chart .ph-pulse-halves, .ph-flow-body:is(.bnd-cl-cbd, .bnd-cl-acupreg, .bnd-cl-lotus) :is(#presPartBar .ph-ltr-qual.on, .ph-chd .tt small, .ph-bnd-rec, .ph-pd-card > h4, .ph-today-nudges > .cap, .ph-phgroup-lab), .ph-bnd-flag, .apo-front, .apo-plate, .apo-paper, .apo-pull, .apo-tag, .apo-selw, .apo-selw > select, .apo-glass, .apo-liq, .apo-cork, .apo-lab, .apo-bub, .ph-clin-b.apo-d, .ph-place-bar .apo-d, .ph-tbm-seg.apo-add, .ph-tbm-seg.apo-knob, .ph-apoth .ph-shell-topblock .ph-place-bar .ph-tng2-seg, .gf-pol, .gf-pc, .gf-pc .ph, .ph-badge .tm-top, .ph-badge .tm-av, .ph-team-row i, .ph-ks-sd i, .ph-abd-couch i, .ph-dx-bk, .ph-dx-row .n, .gf-stack .tab, .gf-ch, .ph-fbc-sw, .ph-fbc-fill, .ph-pdc .sw, .ph-pdc-grid .d, .ph-pdc-grid > .r > .c, .ph-shelf-tray, .ph-shelf-stars, .ph-shelf-board, .ph-bt-body, .gf-bk, .gf-bk .cap, .ph-c22-life, .ph-lid, .ph-lid-dot.po, .ph-acu-sd";   // the Shelf view's dark board, its warm stars and the white bottle bodies (her 2026-11-25 realistic shelf, a data picture); .gf-bk = a book on the Guide's stack, its spine the formula family's colour (her 2026-11-25 "as if the books stack on each other"); .ph-fbc-sw and .ph-fbc-fill = a formula's own colour on the Fang Bing Ren Table view, its mark and match bar (a data mark by THE LOOK: "formula / pattern family colours"; her 2026-11-30 chart sheet, before it the 2026-11-24 "A bars"); .ph-pdc .sw, .ph-pdc-grid .d and a focused .ph-pdc-grid column = a pattern's own colour on the Diagnosis clue grid (a data mark by THE LOOK; her 2026-12-04 pick "B · Clue grid"); .ph-lid = a lid on Inventory's Shelf view, its colour the supplier (her 2026-11-25 Koda green, Evergreen white, KPC light yellow); .ph-lid-dot.po = the orange "phasing out" dot on a lid (her 2026-11-25); .ph-acu-sd = a point's side on the Treat chart, blue right and red left (her 2026-12-10 key "🔵RHS 🔴LHS", her pick A the same day)
    const NOT_CHIP = "#phCsm .csm-cell > button, #phCsmSh .csm-cell > button, .ph-bnd-name, .ph-vly .mk, .apo-d, .apo-selw *, [class*='fold'], .gf-bk, [class*='head'], [class*='hd'], .ph-flow-rail *, tr, td, th, th > button, .ph-tl-row, .ph-tb-i, .ph-appt-block, .ph-cal-day, .ph-cp-day, .ns-day, .ph-pulse-cell, .gf-row, .sg, .gf-pr, .ph-bdy-row, .tcd-pg, .gf-t, .ph-inv-compact-tap, .ph-hx-qrow, .ph-cx-row, .ph-fbr-row, .ph-diet-cell, .ph-rx-card, .ph-fu-summary, .ph-dose-step-main, button.item[class*='cat-'], .ph-fbr-t, .ph-shell-cell, .zl, .ph-pat-lg, .gf-ani-th, .ph-log-row, .ph-pat-cl, .ph-dash-srow, .ph-tgz-zl, .ph-cx-gl, .ph-rfc-wt, .ph-apptcal-daylabel, .ph-dp-row, .ph-sec-toggle, .ph-band-name, .ph-mc-grp > .gl, .ph-vsum-ln, .ph-sg-row, .ph-cns-tk, .ph-me-txt, h4.ph-me-h4go button, .ph-pdc-grid > .r > .cl";   // + the 2026-11-19 sweep: sign rows, log rows, day labels, the name band; .ph-cns-tk = a tick box and its sentence on the in-clinic consent page (2026-11-28), not a chip; .ph-me-txt / h4.ph-me-h4go button = the Me drawer's row text and its section heading (2026-11-30, phHabDrwHtml reused in the day card); th > button = a column head's own button, the head itself (capitals at 700: Complaints' Today ▾, her synth22 2026-12-03 item 9); .ph-pdc-grid > .r > .cl = a clue's words on the Diagnosis clue grid, a table row that taps to where the clue was entered (her 2026-12-04 pick "B · Clue grid")
    const TAPS = "button, select, summary, a[href], [role=button], input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]):not([type=color]):not([type=file])";
    const hexRgb = h => { h = String(h || "").trim(); const m = /^#([0-9a-f]{6})$/i.exec(h); return m ? { r: parseInt(m[1].slice(0, 2), 16), g: parseInt(m[1].slice(2, 4), 16), b: parseInt(m[1].slice(4, 6), 16) } : rgb(h); };
    let texts = 0;
    const note = (map, key, el, extra) => { const hit = map.get(key); if (hit) hit.n++; else map.set(key, { what: key, n: 1, eg: (el.textContent || "").trim().slice(0, 24), sel: label(el), extra }); };
    root.querySelectorAll("*").forEach(el => {
      if (el.closest("svg") || /^(script|style)$/i.test(el.tagName)) return;
      if (el.closest(".ph-lbl2")) return;   // the dispense label is a picture of the printed 100 x 62 mm label (Arial, its own fitted sizes, her 2026-11-29 layout)
      const st = cs(el), r = el.getBoundingClientRect();
      if (st.display === "none" || st.visibility === "hidden" || !(r.width > 0 && r.height > 0)) return;
      if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
        texts++;
        const px = Math.round(parseFloat(st.fontSize) * 100) / 100;
        if (px === 0) return;   // words hidden on purpose (a dot-only chip keeps them for screen readers)
        sizes[px] = (sizes[px] || 0) + 1;
        if (!scale.some(v => Math.abs(v - px) < 0.06)) note(offS, px + "px", el);
        if (!WEIGHTS.includes(st.fontWeight)) note(offW, "weight " + st.fontWeight, el);
        // one font (her 2026-12-06 "you keep doing inconsistent fonts"): every word in Inter; the Guide's reading room and the letter papers (a picture of the printed page) keep their printed faces
        const fam = String(st.fontFamily || "").split(",")[0].replace(/["']/g, "").trim().toLowerCase(); if (fam !== "inter" && !el.closest(ROOM + ", .ph-infoltr-paper, .ph-tp-cpl")) note(offF, "font " + fam, el);
        const f = family(rgb(st.color)); if (f && !allow.includes(f) && !el.closest(ROOM_TEXT) && !el.closest(BRAND_TEXT)) note(offC, "text " + f, el);
      }
      const bg = family(rgb(st.backgroundColor)); if (bg && !allow.includes(bg) && !el.matches(DATA_MARK)) note(offC, "fill " + bg, el);
      // one chip look: a tappable 18-52px tall that is not a row, a head or the rail
      if (el.matches(TAPS) && r.height >= 18 && r.height <= 52 && !el.matches(NOT_CHIP)) {
        const typed = /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName), words = (el.innerText || "").trim(), bw = parseFloat(st.borderTopWidth) || 0;
        if (bw > 1.05 && st.borderTopStyle !== "none") note(chipL, "line " + st.borderTopWidth + " (want 1px)", el);
        const fc = rgb(st.backgroundColor), herb = hexRgb(st.getPropertyValue("--ph-herb"));
        if (fc && fc.a > 0.9 && family(fc) === "teal" && !el.matches(DATA_MARK) && herb && Math.abs(fc.r - herb.r) + Math.abs(fc.g - herb.g) + Math.abs(fc.b - herb.b) > 24 && (fc.r + fc.g + fc.b) / 3 < 140) note(chipL, "solid fill " + st.backgroundColor + " (want the page colour)", el);
        if (!typed && words && /\w/.test(words) && st.fontWeight !== "600") note(chipL, "words " + st.fontWeight + " (want 600)", el);
        looks.add([Math.round(r.height), st.borderTopLeftRadius, bw ? "1line" : "noline", st.fontSize, st.fontWeight].join(" "));
      }
      // a coloured line down ONE side: a 2px+ border on a single edge in a colour that is not a hairline grey
      const sides = ["Top", "Right", "Bottom", "Left"].map(s => ({ s, w: parseFloat(st["border" + s + "Width"]) || 0, st: st["border" + s + "Style"], f: family(rgb(st["border" + s + "Color"])) }));
      const thick = sides.filter(x => x.w >= 2 && x.st !== "none" && x.f && x.f !== "neutral");
      if ((el.textContent || "").trim() === "" && r.height < 30) return;   // a short empty connector (a dashed joining line) is a drawing, not a side line on a card
      if (thick.length === 1 && sides.filter(x => x.w > 0 && x.st !== "none").length === 1 && (thick[0].s === "Left" || thick[0].s === "Right")) note(side, thick[0].s.toLowerCase() + " " + thick[0].f, el);
    });
    // ROWS LINE UP: tables with a head row, and CSS-grid rows that share their column template with a head row before them
    const rowA = new Map(), BOX = "button, select, input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, summary, [role=button]";
    const shown = el => { const st = cs(el), r = el.getBoundingClientRect(); return st.display !== "none" && st.visibility !== "hidden" && r.width > 0 && r.height > 0; };
    const boxesIn = cell => [...cell.querySelectorAll(BOX)].filter(b => shown(b) && !b.closest("[hidden], details:not([open]) > :not(summary)") && b.closest("td, th, [data-row-cell]") === cell.closest("td, th, [data-row-cell]"));
    const cellCheck = (cell, rowEl) => {
      const bs = boxesIn(cell); if (!bs.length) return [];
      const cr = cell.getBoundingClientRect();
      bs.forEach(b => { const r = b.getBoundingClientRect(); if (r.right > cr.right + 2 || r.left < cr.left - 2) note(rowA, "spills", b, label(rowEl)); });
      const outer = bs.filter(b => !bs.some(o => o !== b && o.contains(b))), tops = outer.map(b => b.getBoundingClientRect()), mids = tops.map(r => r.top + r.height / 2);
      // a wrapped row = boxes on more than one line AND some line holding two or more (a list that stacks one box a line is fine)
      const lines = []; tops.forEach(r => { const l = lines.find(x => Math.abs(x.mid - (r.top + r.height / 2)) < r.height / 2); if (l) l.n++; else lines.push({ mid: r.top + r.height / 2, n: 1 }); });
      if (lines.length > 1 && lines.some(l => l.n > 1)) note(rowA, "wraps", cell, label(rowEl));
      return mids;
    };
    root.querySelectorAll("table").forEach(t => {
      if (!shown(t) || !t.querySelector("thead th, tr > th")) return;
      t.querySelectorAll("tbody > tr").forEach(tr => {
        if (!shown(tr) || tr.cells.length < 2) return;   // a sub-row (one cell across) opens under its row on purpose
        const mids = [...tr.cells].flatMap(td => cellCheck(td, tr));
        const ctops = [...tr.cells].filter(shown).map(td => td.getBoundingClientRect().top), sideBySide = ctops.length > 1 && Math.max(...ctops) - Math.min(...ctops) <= 4;   // a phone card (cells stacked) has no one line to share
        if (sideBySide && mids.length > 1 && tr.cells.length > 1 && Math.max(...mids) - Math.min(...mids) > 4 && ![...tr.cells].some(td => boxesIn(td).length > 1)) note(rowA, "centre", tr, label(t));
      });
    });
    root.querySelectorAll("*").forEach(head => {
      const st = cs(head); if (st.display !== "grid" || !shown(head) || head.children.length < 2) return;
      const tpl = st.gridTemplateColumns, sib = head.parentElement; if (!sib) return;
      // a column head: three or more short labels (2+ with words), no boxes; a lone label row (one text beside an empty cell) is not a head
      const hk = [...head.children], said = hk.filter(c => /[A-Za-z]/.test(c.textContent || ""));
      const isHead = hk.length >= 3 && said.length >= 2 && hk.every(c => !c.matches(BOX) && !c.querySelector(BOX) && (c.textContent || "").trim().length <= 30);
      if (!isHead) return;
      let n = head.nextElementSibling, rows = 0;
      while (n && rows < 60) {
        const ns = cs(n);
        if (ns.display === "grid" && ns.gridTemplateColumns === tpl && shown(n)) {
          rows++;
          const hc = [...head.children].filter(shown), rc = [...n.children].filter(shown);
          // a calendar's day column (blocks placed at their times) is not a line of boxes: its head is checked, its blocks are not
          const timed = c => [...c.children].some(k => cs(k).position === "absolute");
          rc.slice(0, hc.length).forEach((c, i) => { if (Math.abs(c.getBoundingClientRect().left - hc[i].getBoundingClientRect().left) > 4) note(rowA, "off head", c, label(n)); if (!timed(c)) cellCheck(c, n); });
        }
        n = n.nextElementSibling;
      }
    });
    const out = m => [...m.values()].sort((a, b) => b.n - a.n);
    return { mode: (phone ? "phone " : "desktop ") + W.innerWidth, scale, texts, sizes, offSizes: out(offS), offWeights: out(offW), offFonts: out(offF), chipLooks: out(chipL), chipShape: chipShapeList(root), looks: looks.size, offColours: out(offC), sideLines: out(side), rowAlign: out(rowA), looseChips: looseChipsList(root) };
  };
})(window);
