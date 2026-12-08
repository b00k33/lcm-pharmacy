/* LCM one-sheet audit: a patient page is one framed sheet (her 2026-12-03 "the border connecting from title - do this for exam pages and
   other pages" and "do a medical charting ui visual audit for all pages", plan "One sheet", CLAUDE.md HARD RULES "One sheet").
   Sister of tap-audit.js, style-audit.js, voice-audit.js, titlebar-audit.js and space-audit.js. Not published.

   HOW: same as the others. In the sandbox, with a patient page open (steps 1-4 or File), evaluate this file's text inside the app's
   window, then call lcmSheetAudit() -> { mode, page, off: [{ kind, what, n }] }, or { skip } when no patient page is open. Run on every
   patient page at 1220-1280px AND at 360px. A build is done when `off` is empty.

   THE RULE this measures:
   - frame    the title bar and the page are one frame: no gap under the title bar, the page draws the left, right and bottom line and
              its sides meet the title bar's, in the same colour.
   - card     nothing inside the frame is a loose card: a box 25%+ of the page wide and 48px+ tall with its own outline on 3+ sides and
              round corners, a drop shadow, or a tinted fill with round corners. Parts are ruled sections (a pale head band, hairline rows).
   - caps     a capital label is the 10.5 size (--fs-10-5; the phone's is 11px).
   NOT a card: photos and pictures, charts (the pulse graph paper), fields and drop boxes, chips, buttons, joined bars and tab bars, a message bubble,
   Medical history's groups (her kept ruled cards), a list or menu that floats over the page only while she uses it (the search's list; what
   it holds is still checked). NOT counted for caps: the Complaints category tab (her pick C, 11.5px) and the
   Session grid (LOCKED). Her own Life binder is not a patient page.
   The Herbs page (2026-12-08): the page is the bench (.ph-pres-body) and, on the phone, its band is the title bar; frame and caps are
   checked there, the card rule is not (the bench panels and the label picture are her picks). */
(function (W) {
  const D = W.document;
  const NOT_CARD = "img, svg, canvas, video, input, textarea, select, button, label, summary, .ph-ltr-qual, [class*='chip'], [class*='photo'], [class*='thumb'], [class*='pic'], [class*='fig'], .ph-pulse-halves, .ph-tng2-seg, .ph-hx-presets, .ph-mc-bubble, .ph-tc-dz, .ph-hx-group, .ph-cx-askbar, .ph-mc-grp .gc, .ph-fbr-switch .seg, .gf-seg";   // .gf-seg: a joined bar that wraps (Similar's sign picker), not a card
  const NOT_CAPS = "tr.sub.cat, .ph-tx-tblwrap";
  const lab = el => el.tagName.toLowerCase() + (el.classList.length ? "." + [...el.classList].slice(0, 3).join(".") : "");
  W.lcmSheetAudit = function () {
    const sh = D.querySelector("#presPanel .ph-flow-body.ph-chart:not(.ph-life) > .ph-chart-sheet");
    if (!sh) return { skip: "no patient page open", off: [] };
    const map = new Map(), add = (kind, what) => { const k = kind + "|" + what, o = map.get(k); if (o) o.n++; else map.set(k, { kind, what, n: 1 }); };
    const bar = sh.querySelector(":scope > .ph-chd"), band = sh.querySelector(":scope > .ph-dsp-band");
    const hd = bar && !bar.offsetParent && band && band.offsetParent ? band : bar;   // the Herbs page on the phone: its band is the title bar (the chart head is hidden there, her 2026-12-08 "title said once")
    const pg = sh.querySelector(":scope > .ph-pres-stage-body.ph-place, :scope > .ph-pres-body");   // the Herbs page is the bench itself
    const head = hd ? hd.innerText.replace(/\s+/g, " ").trim().slice(0, 40) : "";
    if (!hd || !pg) { add("frame", "no title bar or no page"); return { mode: W.innerWidth, page: head, off: [...map.values()] }; }
    const hr = hd.getBoundingClientRect(), pr = pg.getBoundingClientRect(), ps = W.getComputedStyle(pg);
    if (Math.abs(pr.top - hr.bottom) > 1) add("frame", `a ${Math.round(pr.top - hr.bottom)}px gap under the title bar`);
    const phone = W.innerWidth <= 640;   // the phone page runs edge to edge under the bar (her 2026-12-08): no frame lines to check there
    if (!phone) for (const k of ["Left", "Right", "Bottom"]) if (parseFloat(ps["border" + k + "Width"]) < 1.4) add("frame", `no ${k.toLowerCase()} line`);
    if (Math.abs(pr.left - hr.left) > 1 || Math.abs(pr.right - hr.right) > 1) add("frame", "its sides do not meet the title bar's");
    if (!phone && ps.borderLeftColor !== W.getComputedStyle(hd).borderTopColor) add("frame", `its line ${ps.borderLeftColor} is not the title bar's ${W.getComputedStyle(hd).borderTopColor}`);
    const lines = cs => ["Top", "Right", "Bottom", "Left"].filter(k => parseFloat(cs["border" + k + "Width"]) > 0 && cs["border" + k + "Style"] !== "none" && cs["border" + k + "Color"] !== "rgba(0, 0, 0, 0)").length;
    const bench = pg.matches(".ph-pres-body");   // the Herbs page: its steps are her bench panels (her 2026-12-08 picks, "Herbs steps fold") and its label is a picture of the printed label, so the card rule is not run inside it; the frame and the capitals are
    for (const el of bench ? [] : pg.querySelectorAll("*")) {
      if (!el.offsetParent || el.closest(NOT_CARD)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < pr.width * 0.25 || r.height < 48) continue;
      const cs = W.getComputedStyle(el), rad = parseFloat(cs.borderTopLeftRadius) + parseFloat(cs.borderBottomRightRadius);
      if (/^(absolute|fixed)$/.test(cs.position) && parseInt(cs.zIndex, 10) >= 10) continue;   // floats over the page while open: a layer, not a card
      const shadow = cs.boxShadow && cs.boxShadow !== "none" && !/inset/.test(cs.boxShadow);
      const fill = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && !/^rgba?\(255, 255, 255/.test(cs.backgroundColor);
      if (lines(cs) >= 3 && rad > 0) add("card", lab(el) + " (outline + corners)");
      else if (shadow) add("card", lab(el) + " (shadow)");
      else if (fill && rad > 2) add("card", lab(el) + " (tint + corners)");
    }
    const probe = D.createElement("i"); probe.style.cssText = "position:absolute;visibility:hidden;font-size:var(--fs-10-5)"; pg.appendChild(probe);
    const want = parseFloat(W.getComputedStyle(probe).fontSize) || 10.5; probe.remove();
    for (const el of pg.querySelectorAll("*")) {
      if (!el.offsetParent || el.closest(NOT_CAPS)) continue;
      const cs = W.getComputedStyle(el);
      if (cs.textTransform !== "uppercase" || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
      const fs = parseFloat(cs.fontSize);
      if (!fs) continue;   // a label drawn at size 0 is not shown
      if (Math.abs(fs - want) > 0.2) add("caps", `${lab(el)} ${fs}px (want ${want})`);
    }
    return { mode: W.innerWidth, page: head, off: [...map.values()] };
  };
})(window);
