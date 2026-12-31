# LCM Pharmacy — current state, by area

Moved out of CLAUDE.md on 2026-10-28 (her pick: the rules file loads into every session; this part is read when a page
changes). CLAUDE.md's rules win over anything here. **Before changing a part of the app, read its section below in full.**

What each part of the app IS today (checked against `origin/main` and
BUILD-NOTES.md on 2026-10-21; shortened 2026-10-27). For how a part got here, or its function
names in detail, grep BUILD-NOTES.md for the heading named in brackets.
Anything unsettled is in OPEN at the end of CLAUDE.md.
**Keep it current, not a log:** when a build changes a part, rewrite that part's paragraph to say what it is now (her
decisions, the rules, the code names), never add a dated paragraph after it. Mock names, build numbers, commit hashes, step
labels and "her N picks" belong in BUILD-NOTES.md; here a decision is "(her pick)" or "(her word)" plus a short quote when
her words set the rule. Anything not live or not built says so.

## Sidebar (the app's menu)
**The teapot** (her 2026-11-25 "i love my tea sessions ... put it in this column"; BUILD-NOTES "A teapot at the foot of the sidebar"): a picture, not a place or a control row, in the empty space above the foot (`button.ph-sb-tea#phSbTea`): her glass teapot on a candle warmer, golden-brown tea with a warm glow, flame, steam and drifting leaves. **A tea session** (her 2026-11-26 "requires me to click on it to light it up and choose tea type"): it starts unlit and empty (`.off.cold`); a tap opens the tea tin (`#phTeaTin`, three teas, Osmanthus red, Bohemian blue and Xiao rain pale gold-green, and Water), her last tea first, the current one ticked, "Blow out" only while lit. A pick strikes the candle, the tea rises in the pot and cup, then steam and the slow loops; another pick empties and refills in the new colour (`.t-osm` / `.t-blue` / `.t-rain` / `.t-water`). The candle goes out at day's end: a new day starts unlit and empty (`lcm-tea` = {d, t, lit, last} on this device). Off under reduced motion (no moves, colours only). Hidden when the sidebar is minimised, while Find a page filters, under 721px tall and in the 900px drawer. **Pots by where she works** (her 2026-11-27 "based on time of day and location of work e.g. acupreg and the home one outside of work hours"; BUILD-NOTES "Teapot by place and time"): from 30 minutes before her first Acupreg booking of the day to the end of the last (`phTeaPlaceAt`, read from the bookings, never from the open login; a day set to another clinic stays home) the sidebar shows the Acupreg pot (`svg.ac`, `.pl-ac`: glass kettle with a mesh infuser, tealight warmer, cups on a bamboo tray, white bench) and its tin holds nine teas, each with its jar (and Water, a pale blue circle): Breastfeeding · Energising · Happy · Harmonising · Heart Warming · Lemongrass and Ginger · Osmanthus red · Raspberry Leaf · Yin. **Her Lotus pot** (her 2026-11-28 "add this to the visual teapot for lotus healing arts", her photo; BUILD-NOTES "Lotus teapot"): on a Lotus day (or for a booking placed at Lotus), from 30 minutes before her first booking to the end of the last, the sidebar shows `svg.pp` (`.pl-pp`): the same glass pot and mesh infuser with a steel ball on the lid, the tealight warmer on a square cork coaster, a plain glass tumbler on its own coaster, her wooden table under glass; its tin holds the home teas (her pick "Same as home") and keeps its own tea (`lcm-tea-pp`). At every other time, CBD hours included, it is the home pot above with its three teas and Water. **Water** (her 2026-11-27 "add option for just wanter", "water"; BUILD-NOTES "Water in the tea tin") is in both tins: clear in the pot and cup, the glass showing through, nothing floating, and the candle and steam as for any tea. Each pot keeps its own tea (`lcm-tea`, `lcm-tea-ac`). No words on screen. Never add a sixth place, a label or another picture beside it. **My valley, small, sits above it** (her 2026-11-26 "show me a mini version of my heath fitness balcony view", "move teapot below the view", "build it"; `button.ph-sb-vly#phSbVly`, its canvas `#phSbVlyCan`): the My valley painting at 224 x 140, painted by the same engine (`phVlyE().mountMini`, about ten pictures a second; while the My valley page is open it shows the page's own picture), a tap opens My valley (`data-ph-hub-open="vly"`). Her own record only (`phHubOn`), a computer's sidebar only; out of sight when the bar is narrow or Find a page filters (since 2026-11-28 it stays painted, parked off screen, so widening is at once: `phSbVlyMount`), hidden under 601px tall and in the 900px drawer (`phSbVlyPaint`, a ResizeObserver). The teapot below it keeps its own rules.
**The tabs' names** (her 2026-12-13 "fix theside tab names e.g. work opens calendar not work"): **Calendar** (was Work; it opens Appointments, and stays lit on the Patients pages, which sit under it) · **Study** (was Guide) · **Herbs & stock** · **Me**. The small second words (Today, Journal) are gone. Her own record's card lights Health & wellness only on her record or its Week, not on the Calendar. Where older text says Work or Guide for a tab, read Calendar or Study.
**Five places** (her word 2026-11-21: "the system looks so complicated ... less tabs, things in one place"; stage 2 of simpler navigation, SAVED, not live until her "push live"): **Today** (the Appointments page) · **Patients** · **Guide** · **Herbs & stock** · **Me** (`#phNavMe`, her own record). Above them "The clinic" over her name (a tap opens Today), then **Back** and the **Find a page** box (filters, gold letters, Enter opens, Esc clears) in `.ph-sb-top`.
**Narrow, wide and one Back** (her pick "A", 2026-11-28; BUILD-NOTES "Side bar, clearer and quicker"): narrow is 70px with a name under every icon (`.ph-sidebar.collapsed`, 901px and up), Herbs & stock reading "Herbs". `#phBackBtn` is always there, faint when there is nowhere to go; wide it reads "Back to ..." and the page's name. It walks `phNavHist` (memory only): the tab, the Guide's page, the open file and the part of it, her own page and the Settings group (`phNavSnap`, `phNavNote`, `phNavRestore`, `phGoBack`); Alt+← and the mouse back button walk the same list; a phone's ‹ and Esc leave an open file (`phCloseBack`). A trusted tap on a place lights it, then draws (`phSbLight`, `phDrawSoon`); Me is the lit one while her own file is open (`phSbMeLit`).
**Open patient** (her word: "why dont you have an updating current patient block in this column?", her pick, under Today): a block between Today and Patients (`#phSbOpen`, `.ph-sb-op`) showing the patient file she last opened today: initials, name, age and "cycle day N" (only where the file's own top shows it), and the file's steps as a joined bar (✓ done, white = where she was; File is not in it; a locked step is dimmed). The name goes back to the page she left; a step box jumps to that step; × takes it off until a file is opened again; another patient's file replaces it; a new day clears it. Her own record and formulas never show. Narrow sidebar = the initials over "Open file"; the drawer shows it too and closes on the tap; hidden while Find a page filters. The device keeps only the record's id, the date and the page names (`localStorage "daybook-ph-open-pt"`, never a name; try/catch). Code: `phSbOpenNote` (called from the patient rail's draw), `phSbOpenPaint` (from `phPlacePaint`, and every minute for the new day), `phSbOpenGo` (`presGoToScript` with `noSave`, then `presNavGo`). Her own record's card (class `me`, under the Me tab) wears the Me book's cream gradient with ink words (her 2026-12-11 "keep the book theme design consistent"); the narrow rail keeps its dark look.
**A place's pages are a joined bar in the page's own title bar** (`phShellHead` builds it: `phPlaceHeadHtml` puts the place name in the `<h1>` and the bar after it; End of day and Price review keep their own name in the `<h1>` and light Dashboard / Suppliers). The bar is the app's `.ph-tng2-seg.wrap` / `.ph-ltr-qual` chips (stage 1's pattern; the 1px lines are gaps in `.ph-tng2-wr`, no negative margins in a title bar; 30px chips + the seg's border = 32; phone 28px chips, a wrapping row under the name, `order: 200`). Patients = Patient profile · Communications · Intake review · Photos · Patient directory. Guide = Fang Bing Ren · Cases · Compare · Diagnostic tools (`data-gd-go`; Pulse / Abdomen / Blood tests light Diagnostic tools, every other Guide tab lights Fang Bing Ren; the Guide's own tab dropdown, search and Learned pill beside the bar are unchanged). Herbs & stock = Dashboard (first) · Inventory · Formula refill · To order · Stocktake + a **More ▾** dropdown (Stock statistics · Dispense history · Stock movements · Suppliers; it reads as the picked page when one of them is open). A count rides inside its chip, from the SAME badge it always read (`phCommNavBadge`, `phIntakeNavBadge`, `phDashFuBadge`, `phRefillBadge`, `phSideBadge`, so the 100 cut-off and every count function are unchanged); a MutationObserver keeps the chips and the dots in step when a badge changes by itself (the intake queue loads late). The sidebar shows no number: Patients and Herbs & stock carry a small dot while any of their pages has a count.
**A place opens on the page last used in it** on this device (`localStorage "daybook-ph-place-last"`, one word per place, try/catch; first time Patient profile / Fang Bing Ren / Dashboard; a saved word that is no longer a page falls back). `phPlaceRemember` + `phPlacePaint` run at the end of `renderPhShellNav` (and from `phSbGdPaint` for a Guide tab change) and repoint the place rows' `data-ph-tab` / `data-gd-go`, so the existing sidebar handler routes them.
**Nothing about routing changed.** The old rows are still in the sidebar HTML inside `.ph-sb-legacy` (never shown, except while Find a page is filtering: then they are the results and the five places hide, "Today" / "Patients" / "Guide" / "Herbs & stock" found through `data-find-alt`), so every id, badge, `data-ph-tab` handler, `go()` and `querySelector('[data-ph-tab=...]')` keeps its one handler. A chip, a More page and a ⋯ row pass the tap to the old row's own `.click()` (`phPlaceGo`), so the state resets (patient closed, Restore panel closed) are the old row's. Every `PHARMACY.activeTab = ...; renderPharmacy()` in the code (toasts, doors, deep links, the phone action bar) lands on the right place and chip because the bar is read from `activeTab` (`phPlaceCurTab`).
**The foot**: the clinic pill and the gear on one row, then **Narrower** / **Wider** (`#phSidebarLeafBtn`, a computer only). No ⋯ since 2026-11-28: Back up, Restore, Bring in Acupreg (CBD login only) and Install app (only while the device can install) are the card under Settings › Data & device (`phSettingsDataActs`; each passes the tap to its old hidden button). The gear carries "Settings" and lights on all three Settings pages (`phPlacePaint`, `.ph-sb-locsettings.on`); Relocation and All templates are chips in the Settings bar.
Under 901 wide ☰ opens the same places as a drawer (one 32px row each, Back on top; it closes after any tap), and no width has a bottom bar. A page change from the sidebar, the bar, the drawer or a page's own tab saves nothing (her 2026-11-17 speed audit: only the open page moved, and the app always opens on Appointments); the Due badge (`phDashFuDue`) is counted again only when her records change (`phDataRev`), and the location switcher's name is read again only when the stored copy changed (`currentLocationLabel`). Code: `PH_PLACES`, `phPlace*` above `PH_SB_GD_OF`; `phSbFoldsPaint`, `phSbFind`, `phSbNavFit` above `renderPhShellNav`.

## Settings: one page (her 2026-11-21 "less tabs, things in one place", pick 4, stage 4 of Simpler navigation; BUILD-NOTES "Simpler navigation, stage 4"; SAVED, not live until her "push live")
**The page** (`renderPhSettingsPage`, wrapper `#phSettingsWrap`) is ONE column: the title bar reads "Settings" with ONE joined bar (the stage-2 `.ph-place-bar` / `.ph-tng2-seg.wrap` / `.ph-ltr-qual`, built by `phSetBarHtml`, put in the title by `phPlaceHeadHtml` when `phSetCur()` is not null): **Clinic · Prescriptions · Patients · Calendar · Data & device · Templates · Relocation**. A group chip hides while it has no card to show (Calendar needs `phMeOk()`; a group is never hidden while it is the open one). Under the bar: a **Find a setting** box (`#phSetFind`, the app's `.ph-atb-search`), then the open group's cards (`PH_SETTINGS_CARDS`, folded to a heading until tapped, unchanged). The find box lists matches as a joined bar (A–Z, `PH_SET_ALT` holds the extra words: "backup", "label", "wording" ...); a tap or Enter on the first match switches to its group, opens its card and scrolls it in (`phSetJump`); Esc clears; it matches All templates and Relocation too and goes to those pages.
**The seven chips.** Clinic (My days at this clinic · Other practitioners · This location · Clinic logo on letters) · Prescriptions (Label text · Formulas filed as patients · Treatment Care Plan templates) · Patients (Patient contacts from Cliniko · Letter templates · Fang Bing Ren · Goal wording · Watch wording · Supplements) · Calendar (Event presets) · **Data & device** (new first card **Back up and restore** = Back up · Restore · Bring in Acupreg · Install app buttons (each only while its old button is shown) that pass the tap to the hidden old buttons `#phBackup` / `#phRestoreBtn` / `#phInstallBtn` (`data-set-act`), then Photo relay · Storage · Check-in on the phone · Trip program, the night before; the group key is still `device`, only the label changed) · **Templates** = the All templates page (`#phAllTemplatesWrap`, its own kinds bar under the Settings bar) · **Relocation** = the Relocation page (`#phRelocationWrap`). A chip on those two passes the tap to the old hidden sidebar row (`phPlaceGo`), so every reset the old row did still happens.
**Nothing about routing changed.** `phSettingsGroup` / `phSettingsOpenCards` and `PHARMACY.activeTab = "settings"; renderPharmacy()` are how every old deep link already lands (event presets list, Supplements products door, Care Plan templates door, the Progress-letter door), so each lands on the right chip with its card open. `data-ph-tab="settings"` (the gear), `"relocation"` (the Dashboard's relocation line) and the old hidden `alltemplates` / `relocation` rows work as before. The view-state key `setg` still stores the group.

## Opening & the cloud (no internet)
Her word: "i want it to operate without internet including opening" [Opens without internet]. A device that holds the
pharmacy opens on its own copy whenever the cloud is away: no internet at once, a failed cloud request at once, no answer
within 10 s (`OPEN_HANG_MS`) then; never the sign-in wall for a sign-in that only failed to refresh. Never another login's copy
(the saved sign-in must match `lcm-data-owner`). The chip reads "📴 offline — saving locally"; when the cloud answers (the
"online" event, a refreshed sign-in, or the first good reply) `resumeCloud()` pulls, merges and pushes behind her with no cover.
The service worker keeps the app, the sign-in library and the PDF reader, so a new build works offline from its first open; the
photo-text reader stays online-only. Code: `openLocalNow`, `bootFetch`, `netFail`, `openedLocal`, `resumeCloud` above `boot()`.
**A device "holds the pharmacy" only once it has synced (audit 2026-11-06):** `localReady` needs the store AND the merge base. A copy with no base has never agreed with any cloud row (the app's seed, or a write after a clear), so signing in adopts the row whole and never pushes the seed or another clinic's copy into it. **The day moves by itself:** `phTodayRoll` moves `TODAY` in place past midnight, and repaints when she is not typing. **Sign out** stops if this device's changes could not be sent, and it signs out this device only (`scope: "local"`). A failed cloud write retries with backoff. Restore lists only this login's on-device backups (new ones carry the owner) and warns on a file from the other clinic.
**Boot housekeeping waits for the cloud** (fixed 2026-10-31): the app's automatic writes (schedule sweep, migrations, made-formula
prices) wait for "lcm-sync-caught-up". The "is sync on?" test now runs after DOMContentLoaded (`phAfterScripts`); a 0 ms
timeout had fired before the sync's own `<script>` was parsed, so the housekeeping wrote 3 s into every boot, before any pull.
**When a change goes to the online store (2026-12-29):** the laptop copy sends after 10 s of quiet, 90 s at most; the website
keeps 2 s and 30 s; hiding, closing, reloading, switching and signing out send at once (`PUSH_QUIET_MS`, `armPush`).
**Room on this device (2026-11-28, BUILD-NOTES "This device's storage"):** the sync's per-record notes are kept in IndexedDB
(localStorage `lcm-sync-base-recs` is only a short note; `loadRecs` / `saveRecs` / `recsPrime`); if they cannot be read and both
sides changed, sync waits. A sign's change history keeps the newest 20 lines and today's (`phTriAuditCap`), older ones cut at the
next sync that sends.
**Old dispensing history in IndexedDB (2026-12-09, her yes; BUILD-NOTES "Old dispensing history on the device"):** once per device,
by itself, the log's rows dated before 2025-01-01 move into IndexedDB (`lcm-pharmacy` / `log-arc:<at>`, each row with the row it sat
before); `daybook-pharmacy` keeps the newer rows and localStorage `lcm-log-arc` is a short note (`phArc`). Reading `daybook-pharmacy`
through `localStorage.getItem` gives the whole log back in its own order, and `setItem` leaves out only moved rows that are unchanged,
so every page, report, merge, Back up file, rolling backup and the cloud sync see every row and the cloud row is as before. A moved row
edited later is stored in full again; one deleted goes in the note's `gone`. Until the copy is read (first moments of a load) the
sync waits and no rolling backup is taken; if it cannot be read, sync waits with the sync-notes message. Storage figures count what
is really stored (`phLsRaw`). The note never syncs; a location switch drops it; the copy is never deleted.
**Older treatment notes in IndexedDB (2026-12-11, her "ok"; BUILD-NOTES "Older treatment notes on the device"):** the same way (`phNArc`, `lcm-notes-arc`, IndexedDB `notes-arc:<at>`): per patient, `clinikoVisits`, `tongueReviews`, `constitPulse.hist` and `abdomen.hist` rows dated before a cutoff (1 month back, `PH_NARC_KEEP_MONTHS`) are kept in IndexedDB; getItem joins, setItem splits, so every reader and the cloud row see every row. A list moves only when its rows run strictly in the record's order. `phVisitsMerge` keeps visits dated before the cutoff whole, outside its latest-20 cap. `window.__lcmNotesArc.settle()` makes room now (for a batch copy of notes in). Held (`__lcmLogArc.held()`) covers both.
**Download only what changed (2026-11-28, LIVE; BUILD-NOTES "Download only what changed"):** an everyday
pull asks the cloud for the row's stamp and uses the copy this tab holds while it is unchanged (`fetchIfChanged`,
`cloudCopy`, memory only), once the tab has seen the stamp move. A new stamp, another login, a 6-hour-old copy, signing in
and the send before a switch or sign-out download the whole row. A new cloud write must move `updated_at` (the database
trigger does).
The other clinic's calendar follows the same rule (`othPharmacy`, `othCopy`; LIVE; BUILD-NOTES
"Other clinic's calendar").
**Two devices at once (2026-11-28, LIVE; BUILD-NOTES "Audit: the seven items"):** changes made on two devices
before they sync are merged three ways against the last copy both agreed on (`merge3`; the whole copy in IndexedDB
`sync-base-full`): different fields of one record both stay, list items join by id, a removal holds unless the other device
edited that item, the same field changed on both = the newer stamp (else this device). Stock moved on both devices adds up
from the log (`stockEvents`, `mergeStock`). A save lands only on the version it was merged from (`update` where
`updated_at`); beaten to it, it merges again (4 tries), and the save on closing is skipped when the version is unknown.
Without the full copy (first run, another login) the earlier rules apply.
**Cloud backups (2026-11-28, LIVE and set up the same day: `supabase/backup_setup.sql` run in her project; table, row security, read-only
grant, trigger and function checked against the file; the first copy is kept at the next save):** the
database keeps the row as it was before each day's first change, newest 7 (`lcm_backups`, trigger `lcm_backup_keep`).
Manage locations > Cloud history lists the days and restores one; before the setup it shows the SQL with Copy. The app
writes no `history` column.

## Appointments & calendar
**A reading (numerology, astrology) on the calendar** (her 2026-12-11): a booking whose type says so (`phApptIsNs`) is a black block with still stars, tagged Online on any day; its card shows the name, the time and Edit · Cancel only; it makes no patient file, shows no ACU / CHM pills and is not a clinic visit in Money. BUILD-NOTES "Numerology bookings".

**Her own blocks: pictures only (2026-11-21, her picks A):** `phC22PicOf(x)` reads `PH_C22_PICS` (title words, first match wins:
plane, car, bus, train, pk-bowl, pk-rehab, dumbbell, pk-shower, pk-hair, pk-receipt, pk-code; the pk-* symbols sit after `i-train`
in the sprite); `phC22Ic` uses it before the group glyph, so the card title, the stacks' marks and the fold chips get the same
picture. `phC22LifeHtml` draws `.ph-c22-life.pic` with `.r1` = the picture (or the title's leading emoji) + `x.mr`, no title span,
no time, no meal line. Since her "bigger, improve visual" picks (same day): `.pic .r1` sits at the top centre (`--pt`, height
`--pk`), the picture is a round badge (`--pk` wide, `--pp` padding, `color-mix(currentColor 16%)`): 24px in 36px, set per block from
its height in `phC22LifeHtml` (`pkP` / `pkB` / `pkT`); a run's middle / last cell and a once-only meal show it too.
tap-audit.js KEEPs `.ph-c22-life` beside `.ph-appt-block`.

**Calendar colour = category (her 2026-12-13, over the Cliniko colours below on the calendar itself):** food / meals / supplements /
herbs green `#D3EFDC`; fitness / rehab / steps blue `#C6D8FA`; routines (hair wash, teeth, self care, sleep, any other routine) sky
`#D6F0FB`; appointments, birthdays and her other one-off events white with a 1px navy (`--ph-herb-deep` `#0B3B4B`) outline. Done keeps
the colour and puts a `#17A34A` round tick before the name. `phCat(x)` names the category; CSS "COLOUR = CATEGORY" (`--cat-*`). A
no-show and numerology keep their own looks; the Cliniko colours below still colour the appointment card's square and the List.

The app opens here. It mirrors Cliniko's day view: solid blocks coloured from `PH_CLINIKO_TYPE_COLOURS` (her Settings →
Appointment types, 21 types read live; words white or dark, whichever measures higher, `phCkInkByContrast`, her yes), a time
gutter; the page scrolls, no inner scroller (except "Whole day" below). **Cliniko look (her picks 2026-11-01):** the colours
are the clear ones Cliniko paints (`phCkClear`, seven sampled off her Cliniko calendar; Break keeps the deeper `phCkTone`); **every
block is one solid colour** (her 2026-11-03 "all blocks must be whole block color"): a booking with no type (a calendar click books
the name only) or a type with no Cliniko colour takes her usual type's colour for its kind (`PH_CK_KIND_TYPE` in `phCkStyle`: ACU + CHM
= 4. Subsequent Acupuncture with herbs, CHM = Herbal Subsequent, ACU = 5. Subsequent Acupuncture), never a pale tint with an edge; a
block reads the name first in bold, then "10:00 – 11:00", then the day's ticks (`phApptBlockTicksHtml`: ✓ visit saved, jar =
herbs out, copy = copied for Cliniko); a past day keeps its full colour (no fade); a booking or event new since the last paint
drops into its time with a gold ring (`phApptBlkFresh`), a new tick pops, a plain repaint plays nothing. Grid opens by default at every width (List a tap away). A
"long day" (≥600 min span) gets a minute-precision map (45+min gaps fold to free bands). Range: 30 minutes before the earliest
booking on screen to the last booking's end (half hours; 4 hours at least; nothing booked = 7 AM to 9 PM). The live "now" line
ticks only while the tab is visible.
**Seamless (her picks) [Appointments grid: seamless]:** on a computer the hours fill the window (`phApptCalPxm` from the room
`phPinApptZones` measured, one redraw when it changes; a phone keeps 66px an hour); blocks edge to edge, 6px corners, a 1px white
seam, no shadow, hour hairlines only, no today wash; hover brightens, nothing grows and no block changes layer (a later block
stays over the earlier one; only the open one, `.sel`, rises: 19, a visit's or one of hers); overlapping visits nest (a later one over the
earlier from 45% across), visits that start together share in halves (`it.same`); her events are solid blocks sharing the time
with the visits ("My events" below); the day head is a small MON over a big date, today's in a teal circle, no count on it (its hover, `phHubDayTitle`, lists each clinic's hours and patients).
**Toolbar + Up next buttons (her picks, Zanda as inspiration) [Appointments chips, one height]:** every control 32px; text
controls are 6px boxes (white, thin line, picked = solid), icon-only buttons stay circles, text at the app's own sizes; ‹ › then
the date in full in teal (`phApptCalDateLong`; the year only when it is not this year), Today only once she has left this week, the day count a "7 days ▾" dropdown
(`.ph-atb-dd`), Grid | List a joined box bar, search with the magnifier; Up next = Start visit (solid; Dispense for a herbs-only booking, Open for a later day) · Profile · Edit in one row, then
Call · Text · Email circles (`.un-row3`, `.un-icons.circ`).
**One height, app-wide:** this 32px box look departs from TAPPABLE THINGS' pill chips on her word, and every page follows it: the
Next button, patient rail, search boxes, small pills; Fang Bing Ren + Ren (each sign a white 32px box, the ✕ its own end); the
exam pages (Today's visit, Ask her, Tongue, Pulse, Abdomen, Medical history); Treatment, the Care Plan and its pain map, Timeline,
Messages (a message group over 6, or one that would wrap, is a dropdown), Musculoskeletal, the Guide, the To Order table,
Inventory's in-row cells, Cycle, visit filters, Diagnosis colours, Dashboard, the Up next fold, every other page [Every other
page, one height]. The new prescription form (Name, Ingredients, Notes, Save; shared by New formula recipe, New patient and the
open recipe's add row): tinted 32px fields, + Add a Button so Save is the one solid one, the band's plain title not a field, the
phone's 12px gutter. No emoji on any page (icons are the sprite).

**Phone: Google Calendar's spacing (her picks; ≤640px only, the computer unchanged) [Phone calendar: Google's spacing].** ONE
toolbar row (`phApptCalPhoneBarHtml`): ‹ [Tue 27 Oct ▾] › · today's date in a circle · Me · 🔍. The date ▾ holds Day 3 5 6 7, Grid
| List and Both clinics; 🔍 swaps the row for the search box, its ✕ closes it and clears the search (`phApptCalSrch`). The Day view
has ONE date row (`.ph-apptcal-head.one`): MON over the date in the time column, the day's chips beside it (birthdays, ⟳,
before-hours items: `phC22FoldRowHtml(…, bare)`), the cycle day at the right; 3+ days keep two rows. Time column 64px, hours 11px;
blocks touch at 0px (her 2026-12-02 word; a 1px right edge only, for the 16px-short-of-the-edge inset); the name first (14px), then "10:00 · focus" (12px); her events' names 14px,
two lines when tall; no card (edge to edge, blocks stop 16px short of the right edge); text inset 7px, 66px an hour. The Saved
pill stays as it is (it fades after 2 s). **The page ends with the calendar (her Cliniko phone screenshot, 2026-11-01):** the grid
runs on past the last booking, whole hours, to the bottom of the screen; nothing sits under it. The Day summary + Quick actions open
from a tap on the date, as a bottom sheet (`phApptDayOpen`, the computer's card); the old under-calendar widget is gone.

**Appointment popup** (any booking tap): avatar, name (the title, not a door: Full profile is), time/kind/ET pills, a plan picker
(no plan = **Came in for**, her words, a box on the card: saved to the patient, no plan made, her word), a gold "✦ New to you" flag, Start visit (today; the one solid) and Full
profile Buttons, then Call / Text 32px circles and Cancel (a red line) on a second line (Appointments page audit 2026-11-01; the
List card's Profile / Edit and circles match), then one summary line that unfolds the detail rows (Focus, Herbs, Logged, Cycle, Scan) with Book
another / Edit at its foot. A positive-hCG flag (🌸 + gestational week) shows in the popup and on Grid blocks once
`rec.pregTest.result ===
"positive"`. Edit opens on an autofocused Date field (no separate Reschedule). The Service field is a `<select>` of the 21 Cliniko
types + Home Visit/Break + "Other — type it…".
**Chief complaint (the Summary until 2026-12-19) + Goal, the columns that have something (her 2026-11-19 picks, mock A of `mocks/appointments-summary-goal-mock-2026-11-19.html`):**
every content cell of a row names its column (`data-k`) and says when it is empty (`data-e`); `phApptCalListHtml` keeps the columns of
`PH_APPT_LT_COLS` (age, last, fx, fbr, cy, cc, gl, g, each with its share of the width) that have one filled cell on screen, takes the
others' cells out, sets each `col` width from the shares, and sets every row-wide span to the columns shown. Chief complaint (`cc`, the
old Summary; her 2026-12-19 "summary column confuses me. just put their chief complaint") = `phApptCcOf(a)` (the Came for main words, the
popup's own box: hers, else filled in from her pain map, plan name or IVF history by `phCcAuto`, with her symptom capitals; else the booking's
own typed or pasted Focus), Goal (`gl`) = `phApptBrief(a).goal`. `phApptLsRepaint` swaps one row in place and takes out the columns the table dropped; the popup's Came for save repaints the patient's rows through it (a table with no Chief complaint column yet is drawn again). The full
words on hover. `phApptLtOnePrac` (one practitioner booked in the days shown) drops the rows' name tag, and `phApptPracChipsHtml`
draws nothing then (a chip at 0 hides unless picked). `phApptParseSummary` (first in `phApptParse`) reads her day list: a date line,
then "time–time  Name: words"; the words become `focus` with `briefSrc: "paste"` on the booking with that date + time and name, else the
one booking at that time, else a new booking. Today's IVF work is one line (`.ph-ivfw`, a chip a patient); `phFuDateLabel` returns ""
for a date that is not a key (it printed "undefined NaN"). The 900px-and-under row shows the Chief complaint alone (no source tag), "add complaint"
when empty.
**List view on a computer is ONE table (her 2026-11-19 pick A, "i like that table for the appointment list viewing"):** `phApptLtRowHtml`
(from `phApptCalListRowHtml` over 900px) inside `phApptCalListHtml`'s `.ph-applt` card: Time (the booking type's colour dot) · Patient
(600, practitioner tag) · Age · Last (the last dispense, `phApptLtLastMs`, read from the log once a draw; ✓ when dispensed that day, a red
dot when not seen 6+ months) · Prescription (`phApptScriptFor`: its formula, else "n herbs") · Fang Bing Ren (the lead family, a dot in
its colour, once a sign is ticked) · Cycle (`phApptListCdOf`: "Day n · phase") · Grams (a red dot before it = herbs short, the old
status dot's words on hover). Each day is its own `tbody` (a `tr.grp` head that opens the day summary, `tr.free` gaps, the Now line
`tr.ph-apptls-now.now`, which `phApptLsNowTick` walks within the day); a Break is one row; the other clinic's booking a row with its
service. A tap opens the popup (`data-ph-appt-pop`; the card `#phApptLsCard` is no longer drawn, so `phApptLsCardShown()` is false).
The day stats and "Herbs to prepare today" stay under the table. Never cut (2026-11-29, BUILD-NOTES "Friday pages: nothing
cut"): Time, Age and Grams are set pixel widths; patient and formula names wrap whole (also on the phone's compact row and a
tall block of the Grid, where the other clinic's tag drops to its own line if the time fills the first). 641-1099px: tighter
cells, headers wrap. In "Herbs to prepare today" a prescription with no herbs reads "no formula yet" with an "Add formula"
button that opens Treat · Herbs; with herbs but no name, "n herbs". The paragraph below is the list before it.
**List view**, desktop (>900px) before 2026-11-19: a lean list with a sticky card beside it (row: colour strip, time, name + practitioner tag + one
line of focus, the plan as a pill in its family colour, a status dot; the card: plan buttons, cycle day, focus and goal in full)
[The Appointments List: a lean list with a card beside it]. At ≤900px the compact one-line row and the phone stack are the older
code. A single-day List appends the day stats + "Herbs to prepare today" and the cross-patient **Today's IVF work** list.
**No "Up next" card** (her 2026-11-11 pick "Gone"): a computer has the toolbar's Next ring; at 900px or less the next visit is only its own block, outlined in gold (`phApptNxMark`, `.ph-appt-block.nx`), and Start visit, Profile, Edit and the online form are in the booking popup. No
lens chips (Everyone/Herbs/Cycle & IVF/New to you/Home visits); at Acupreg only, a practitioner chip row (Everyone · Anni ·
Charlie · Christine · Linh) dims the other bookings, each booking's practitioner taken from the weekday [Practitioners on the
Acupreg calendar].
**The toolbar beside the grid (her 2026-11-05 picks; BUILD-NOTES "Appointments: her toolbar and Body panel"; code "HER TOOLBAR AND BODY", `phTb*`, `phApsRailHtml`, `.ph-tb-*`):** LIVE in build 20261105-153300. Over 900px a 64px toolbar on every week of the Grid: her priorities first, Fasting · Meals · Body (her own figure, small), a line, then Next · Herbs · Doses · To-dos. A gold dot on Body = a number is missing or tape and photos are due; on Meals = a meal is asking how it sat. Fasting, Meals, Body or Doses open ONE panel (`phTbOpen`; all three, no tabs), 560px OVER the calendar, which stays still, the columns never change; tap outside, ✕, Esc or the same item closes it; `phTbFit` stops it above the window's foot and it scrolls inside itself. Left: the figure (`phMbdSvg`, the Meals › Body drawing) with a box beside each tape line (Height, Arm, Bust, Waist, Hips, Thigh, Weight). Right, her day first (HER DAY BY TAP, her 2026-11-05 "i need to be able to record my meal start or stop fast, make this more user friendly", "less buttons ... too busy and intimidating ... interactive animated elements", "add a bar for steps", "ok done build and push"; BUILD-NOTES "Appointments: her day by tap"; LIVE in build 20261106-025200): Fasting = ONE ring she taps (`phTbFastHtml`: it fills to her goal, the hours and "End fast" / "Start fast" inside it, "Started Wed 1:30 pm · to Breakfast" under it, the week's dots), Meals = the rings, a round plate for each meal planned today (a tap = Had it, its time under it), the check-in card under the plates, Herbs = a leaf a dose (`phTbMealsHtml`), Steps = today's box and a bar to the goal line with a walker on it (`phTbStepsHtml`; the Fitness record, `phStpSet`). The next thing to do glows gold (`phTbNext`: the first meal due and not had; else the ring, once Lunch is had on a night she fasts). A time shows only after a tap: the toast's "at 8:05 am" (`phTbTimeActs`, only while the panel is open) opens one time field in the panel, and leaving it moves everything saved in that tap together (the fast's edge, the meal, its doses; `phTbTimeSave`, one Undo; never later than now, a fast's end after its start). Marks move from where they were and pop once on her tap (`phTbSwap`: `data-tb-an`, `data-tb-k` / `data-tb-v`), off under reduced motion; the minute tick repaints the open panel. Then Ratios (Waist : Hips, Waist : Height, Fat %, Muscle %, each on its bar, `phTbRatios`; the lines DRAFT), Fitness (`phMbfStDays`, four rolling weeks, a dot a session), Forecast · Over time (doors to Meals › Body). Typing previews, leaving a box writes through `phTapeWrite` / `phBodyWrite`, the same record as Meals › Body. A page render keeps the panel, its focus and scroll (`phTbBefore`, `phTbAfter`). On her tap only, off under reduced motion: it slides in (0.2 s) and the part she tapped flashes once (`phTbHit`); the scan down the body went (her 2026-11-17 "make it more simple"), and the next thing to do, a running fast's dot and a due dose keep a still gold ring (they pulsed for ever). Herbs and To-dos open a small list in the same place. **Every card opens over the calendar, from Next or from a block's tap** (her "yes open it over the calendar too", LIVE in build 20261105-171800; `#phApptPop`, `phApptPopDock`; her earlier "i only need one", "move floating card to the rail", "remove floating card"): 360px beside the toolbar, always the same place; the calendar stays still, the columns never change; no scrim, so the next booking's tap swaps the card; the same booking again, ✕, Esc or a tap elsewhere folds it back (`phAmFold`), but mid-edit (Edit, Brief, Cancel) a tap elsewhere leaves it. A block under the card is hidden while it is open. The day's numbers stay behind the day-head tap (her pick). At 900px or less: the Up next card, the Fasting chip and "Me n" as before, the card floats beside the block (a bottom sheet on a phone).
**Fewer repeats + motion on her own tap (her 2026-11-05 "minimise any repeating information", "dramatic interactive animation elements", "ok push"; BUILD-NOTES "Appointments: fewer repeats"; code "APPOINTMENTS MOTION", `phAm*`, `.ph-am-*`).** LIVE in build 20261105-142800. Over 640px only; the phone keeps every word and its old slide. **Words:** a talk on days side by side, the same time, sharing with nothing (`phAmRuns`: trip sessions only, never her own draggable events or meals) is one long block: each day keeps its own piece, its tap and its card, the name on the first. Her events carry no time (the gutter says it; the hover and the card keep it), no calendar or meal icon (a fitness, work, home, self, together glyph and a dose's leaf stay); a meal's word on the first day on screen (`phAmMealOnce`), what she ate stays on every day. The cycle day in words on today only, a period day elsewhere keeps its drop (`phC22CdHtml`); her own booking drops its CD. The plane on a booking goes, the trip line says it (its count and hover; "to <date>" moved to the hover). A birthday chip says the first name. The Me chip drops its count while the rail is on screen, its person says it (`phAmRailSays`). The card: no initials circle unless there is a photo, the Visit as dots and the phase as a bar (`phAmVisitHtml`), its buttons on one row, Cancel icon-only on a day with Start visit. **Motion, simpler since her 2026-11-17 "audit the app - some of the appointment animations are laggy. make it more simple" (BUILD-NOTES "Appointments: simpler motion"): one short move per change, on transform and opacity only, off under reduced motion.** The card fades in beside the toolbar (`.dock.in`, 0.18 s) and simply closes (`phAmFold`); only the toolbar's Next lights (`phAmNextLit`), nothing else is worked out again. A new set of days paints at once and slides in from its side (‹ › and Today, `phAmNavGo` → `.slide-l` / `.slide-r`, 0.22 s) or, when the page opens or the view changes, rises in as one piece (`.rise`); no block moves on its own. A drag on anything that is not her own draggable block (`phAmGhost`): the next days' dates and empty hours ride beside it (each set of days draws its own hours, so their blocks paint when she lets go), 18% or a fast flick turns it, less comes back in 0.18 s. The gold time sits on now; drag it and everything on at that time lights with its time, the rest dims; let go and it is back on now (where each block sits is read once, at the start). Search: dims as before, a gold thread with a bead a visit joins the patient's visits (`phAmThread`, patients only, drawn still). Add appointments, first tap: the week steps back and her free time shows from today on, at least 45 min, facts she asked for (`phAmAdd`, `phAmGaps`); a gap's tap opens the same form on that day and time; a second tap on Add, or a week with no gap, opens the form as always, so Paste is one tap further. A due dose's mark on the grid keeps a still gold glow. The mock's "day's column opens" is left out (her "the columns are uneven in width"), and Gentle was not built.
**The Appointments dialog** is built once and patched in place: two panes (add | booked ahead), a Quick add | Paste list switch,
day chips, Home visit / Repeat toggles, trash + Undo toast; never `phFlashShow` or `renderPharmacy` inside it [The Appointments
dialog: built once, patched in place]. One paste can hold many patients (a name line above each block); a patient's own
Appointments page has "Paste appointments", the same dialog for that patient only.

**Home Visit** is its own colour family (`PH_LCM_OWN_TYPE_COLOURS`) with an away bar on every surface a booking shows — a bridge
until she books home visits in Cliniko, then move it into `PH_CLINIKO_TYPE_COLOURS`. **Acupreg** paints every booking sage
`#8AAB99` (a LOCATION colour, in `phCkStyle`, not `phCkTypeColour`); Home Visit still wins over it. Enquiry/Meeting rows get a
quiet grey "not a treatment" pill.

**C22 on the grid (her picks) [C22 + LCM Appointments]:** both apps share one origin, each READS the other's localStorage and
writes only its own keys (never a `book33-*` key here). This app writes `lcm-appt-digest` (bookings today-7..+35, focus / goal for
14 days, keyed by a hash of the login; local only, never synced, swept by `clearLocalData`, skipped while `lcm-data-owner` is
empty) and reads C22's `book33-cal-digest`. Her events (C22's and the Me store's alike, `phC22DayLayout`) carry the group glyph
`i-c22-*`, no edge, never dashed, drawn as solid blocks ("My events" below); 4+ of hers in one hour share one stack (the count +
each one's glyph), its card a row each opening that item's own card (`phC22StkHtml` / `phC22StkPopHtml`, "stk:" ids); outside the
patients' hours a one-off folds to a chip in the row above / below the grid (two at most, then "+N"); C22's Clinic block is left
out on a day this login has bookings; a tap opens a small card with "Open in C22" (`?nday=`). A Sunday she does not work returns
to the 7-day view while it has a one-off of hers (not on a login with fewer than 5 work days). C22's "Open in LCM" lands as
`?appt=&d=` (`phApptDeepLinkBefore`). Code: "C22 ON THE APPOINTMENTS GRID".

**Me: her own things live here** (her word: "i dont use c22. i use lcm calendar the most. i want things to be in one place") [Me:
her own things live in LCM]. Her events, routines, birthdays and to-dos are LCM's own, in `lcm-me` (NOT daybook-prefixed: both
logins show it, it survives a location switch) and ONE cloud row `public.lcm_me` id `linh` (`supabase/me_setup.sql`; RLS = the two
login addresses in `members`), merged entry by entry (`up` stamps, `del` tombstones, `rev` for crossed writes; every write waits
on `window.__lcmOwnerOk`). "Bring in" in the Me drawer copies C22 once (C22's keys only READ; C22 is then set aside: its digest
stops drawing here). The grid shows **Events** by default; Off · Events · All in the drawer (`lcm-me-layer` 0 / 1 / 2). The **Me**
chip (Grid, List and every other page's top bar, phone included) opens the Me drawer (non-modal, right side under the title bar; a
bottom sheet on a phone): her card first ("One Me" below), the level bar, Today's meals + Shopping ("Meals + the Diet log" below),
Herbs (a tick per dose today, "Herbs (her own doses)" below), her Cycle / Fasting / This week rows, Bring in, to-dos (type +
Enter, tick = done with Undo), the next 14 days of birthdays (the Life Birthdays page is ONE table (the page is called People): When / Name / Rhythm / Last / Next / Caught up / Relationship / Method / Lang / Message / Status in date order, with search and Next 30 days | All | Due; a row opens the birthday form; the phone scrolls it sideways; `phMeBdaysPageHtml`. A birthday keeps `rel`, `via`, `lang`, `msg`, a free `note` and `dn` + `dk` (the year it was Sent or Handled, so Status resets itself each birthday)), her **Routines** (today's first, then by time; 5 then "All N ▾"; a
row opens the whole routine in Edit, `rt:<id>`, with no This day | Every day). Her item's card = Done · Edit. **+ then Patient |
Me:** the Appointments dialog's title bar switches to the Me pane (Event · To-do · Birthday, This day | Every day on a repeating
thing, colours = her C22 Modes then C22's groups, "Coming up" beside it); every save and delete has Undo in the one toast. Code:
"ME · HER OWN THINGS LIVE IN LCM".

**Click a free time to add: her event or a patient (her picks 2026-11-01 and 2026-11-02) [Event quick add; Calendar click: my event OR a patient].** On the grid with her events showing, a click on a free
time (or a drag down a free column for a longer time) opens a card beside it (a bottom sheet on a phone; it closes any booking
card). A My event | Patient bar sits under the time (opens on My event). **My event:** Search my events, then her event presets grouped under her colours; one tap adds the event at that time with the preset's
length, colour and repeat, Undo in the one toast. A repeating preset whose routine already runs adds that day only; otherwise it
starts the routine and the toast offers Only this day. "New event “x”" saves a new preset with the event. A preset = name · colour ·
length · usual time · repeat, kept in the Me row's `pre` map (merged like items); edited in Settings › Calendar › Event presets (her 43 tidied presets entered 2026-11-02)
(one table, ✎ per row, + Preset) or from the card's Edit list ›. The Me form's Event title lists the names and a picked one fills
the rest. Her own names are data in her Me row, never in this file. **Patient** (her 2026-11-02 "how do i add personal events vs patients"): a Patient name box; before she types, RECENT = her ten most recent patients (every name from her prescriptions, bookings and records; a row = the Case colour's dot · name · "last visit 28 Oct"); typing searches them all; "New patient “x”" books the name only (like Quick add); chips Home visit (2 h, its service) and the length (the dragged span, else 30 min; a tap cycles 15–90); one tap books through Quick add's own path (`phQkBook` → `phApptImport`): the same block, the same list, Undo in the toast. Repeat and Paste list stay in Add appointments; the patient diary stays in Cliniko. Code: "QUICK ADD · A CLICK ON A
FREE TIME" (`phQk*`; `phQa*` is Quick assess).

**One calendar, work + life (her picks) [One calendar: work + life].** **The row above each day** (`phC22FoldRowHtml`): a birthday
= a white chip, grey cake + name + the age it turns (`phC22BdayChipHtml`, tap = the birthday card), then the day's one-offs outside the patients'
hours, then ONE ⟳ chip for its routines whose ring fills as they are ticked (`phC22RtChipHtml`; tap unfolds that day's chips, ▴
folds; at All they are plain chips); the row below holds the evening the same way. A routine that meets the patients is a block
like any of her events. **Her cycle day in the date line** (`phC22CdHtml`): "CD n" beside the big date, read from HER OWN patient
record through the Cycle page's own reads (`phMeCycleAt` = `phBbtCycleStarts` → `phCycFacts` → `phTpCycleCompute`; derived on
read, nothing stored but the record's name); small grey words (a line shows on hover: it still taps), a rose drop only on a period
day (her 2026-11-02 pick), nothing three weeks past an unlogged period; the fast's clock is no longer under today's date (the
toolbar's ring keeps it; the phone's one-day row still shows it); its card = Day n · phase, one line ("Period in ~3 days · 28-day cycle"), **Period started**
(the Cycle page's `phCycleLogPeriod`, days up to today only; corrections on the Cycle page) · **Cycle** (her own Cycle page).
Which record is hers = **My profile** in the Me drawer (`lcm-me` `profile`, synced like the rest, so both logins read it), with a
Cycle row "Day n · Phase · L-day" opening the same page. Once named, her card opens her record (`phMineOpen`, past the no-plan
gate), a ✎ circle opens the box to change it (`phMeProfEd`), Fasting and This week open through the same `phMineOpen`, and the
Today's meals heading's › opens her Diet page (no Diet chip). Every card of hers on the grid (an event, a routine, a meal, a herb
dose, a trip row, her cycle day) ends in a **row to her record** (her "i want to access my personal profile by clicking on my
personal events"): her initials, her name, today's cycle day, › (`phMeRecRowHtml`, added by `phApptPopRender`); it opens her
record, or the Me drawer to name it when none is named. **Drag** (`phDg*`): her own blocks and bands move (15-minute snap, a time
tag, across days in the week view) and stretch (bottom edge); a routine's drop is a this-day change and the toast offers "Every
day" beside Undo (`presSavedToast` `o.acts`); a dragged PATIENT block drops into Edit prefilled with the new day and time and Save
confirms (Cliniko stays the truth, nothing moves silently); on a phone a long-press lifts (the page held still). Code: "ONE
CALENDAR, WORK + LIFE".
**My events: solid blocks** (her "my personal events look too small and insignificant and hard to differentiate", then "solid
block like patient blocks"). Her events (one-offs and routines) are SOLID, since 2026-11-19 in a shade of ONE slate a group (her pick B,
`PH_C22_CAL_SLATE` / `phC22CalCol`: Fitness #2F4550 · Work #3E5662 · Home #557080 · Self-care #6C8794 · Together #83A0AC · Meals #9DB6C0 ·
none #4E6470; a hand-picked or Mode colour is kept on the item and not shown here), white or ink words by measured contrast
(`phC22CalInk` → `phCkInkByContrast`); the block, its fold chip, a stack's marks and rows, its card's title and the Appointments modal's
Me rows read it; Me's own pages keep `phC22Col` (the group colours) and the birthday chip stays coral, and share the time with the visits like another booking
(`phC22JointLay`): blocks that start together split the width evenly, a later one sits over the earlier from 45% across; a cluster
of visits alone keeps its own layout. Done = faded + ✓. The chips above and below the day are solid too, 26px. In a narrow block
the name wins over the time.
**Whole day** (her pick: "improve the ui so i can view the whole calendar including morning hours out of clinic hours") [Whole
day: the grid scrolls]. On a computer with her own things showing, the grid runs from the hour before her first timed item on the
days shown to her last (an overnight one, Sleep, shows as it starts), every hour the same size (no long-day map). The clinic's
hours (widened to any of her blocks that run over their edges) still fill the window, so the grid scrolls inside itself: it opens
there (on now when today is shown and now is outside the clinic's hours) and keeps her spot, as a minute, through every repaint; a
new set of days opens on the clinic again. Hours outside the clinic sit on a faint grey; a "^ n" / "v n" chip at the top / bottom
edge counts the blocks out of view, a tap scrolls to them. Her timed things sit at their own times; the rows above / below keep
only the untimed ones (birthdays, all-day, trip to-dos); the ⟳ chip shows only for an untimed routine. **The phone is unchanged**
(its page scrolls, never the grid; the rows above / below and the ⟳ as in "One calendar"). Code: "WHOLE DAY" (`phApptCalWd*`).

**Both clinics on one calendar** (her picks + the Friday hand-off) [Both clinics on one calendar]. Each login keeps its own herbs,
patients and prescriptions. On BOTH logins the grid and the List also show the other saved login's bookings that are hers (that
clinic's own weekday rule, `phOthHers`), in that clinic's own colour (Acupreg sage, else Cliniko type colours) with a clinic tag
where a practitioner sits; a tap opens a small card with "Open in <clinic>" (switches login, lands on that booking). The **Both
clinics** chip (beside Me, Grid and List) hides them, remembered on this device (`lcm-both-clinics`). The day heading's hover and the
List count both clinics; Up next, the Day summary, herbs to prepare, the Dashboard and Communications stay this login's. **Paste:** each
pasted line carries a clinic chip (tap to flip): on CBD a Friday goes to Acupreg; on Acupreg a non-Friday goes to CBD unless it is
a colleague's day; a paste from a patient's own page, and a Break, stay. A line sent over is saved on this login (`apptHandoff`),
shows at once as the other clinic's, and the other login takes it into its own bookings (same id, through `phApptImport`) the next
time it is open anywhere. The device needs both logins saved. Code: "BOTH CLINICS ON ONE CALENDAR" (app) + `othRead` (sync).
**Clinic calendars on the grid** (ONE PLACE, step 1; the SQL is a file for her to paste, `supabase/calendar_feeds_setup.sql`, NOT yet run, NOT live): her own Supabase fetches her Cliniko, Halaxy and Zanda calendar links every 15 minutes into `lcm_cal_raw` (only her signed-in login can read it); LCM reads that table (`phFeedRead`, her login only, at most every 4 minutes, cached on the device in `lcm-feed-cache`) and draws the bookings on the grid and in the List as read-only blocks through the other clinic's path, with a source tag **CLK · ZND · HLX** in the source's colour. A booking her own list already holds (same time, same patient) is not drawn twice. The card shows Profile, or **Create file** when the name has no file (a "No file" mark beside the tag in the List and card), and **Open in <app>** only when the calendar itself carries a link. The Show menu lists each calendar's "synced <time>" in plain small text; an old or unreachable calendar keeps its last copy and nothing else changes. Edits stay in the clinic apps. The links live only in the table `lcm_cal_feed`, which no login can read: never in code, notes or this file. Code: "CALENDAR FEEDS" (app, beside the other clinic's code).
**To-do inbox** (her helpers and her morning note leave her to-dos without a session editing her open tab; the SQL is a file for her to paste, `supabase/todo_inbox_setup.sql`, run by her): a private table `lcm_todo_inbox` in her own Supabase that only her signed-in login can read; a helper adds an item through one function `lcm_todo_add` that checks a write-only key (it can only add; at most 40 a day, title up to 200 characters, a real day, an area of Work / Money / Code / Fit / Home). LCM reads the last 30 days (`phInboxRead`, her login only, at most every 2 minutes) and each row it does not hold yet becomes a Week to-do in one `phMeSave`, id `in-<row id>`, with the row's day and area; the same row on a second device writes the same entry, and a to-do she deleted stays deleted. No words and no control on screen. Code: "TO-DO INBOX" (app, beside the calendar feeds).

**The 60-day appointment prune is gone permanently** (her "stop pruning, keep everything"); if the ~5MB quota is ever hit, the fix
is a slim stub, never a cutoff.

**Phone, Work + Today (2026-12-31, her "I liked the calendar more"):** the calendar opens, every time. The Fold desk of 2026-12-27 (`phFoldHtml`: day strip, file tabs, clipboard, shelf; website, touch, up to 900 wide) shows only after "Cards" (a third view beside Grid and List in the phone's date menu; a row in Show from 641 wide), for that visit; its "Grid" returns (`phFoldGrid` starts true; `phFoldBackHtml`). BUILD-NOTES "Phone: the calendar opens first again".

## Treatment Care Plan
**One-month rhythm (2026-12-03, WORKFLOW-LAW "One-month rhythm", BUILD-NOTES "One-month rhythm"):** most patients have no plan now.
Old non-fertility plans (made before 4 Dec 2026) are hidden from every reader (`phTpHiddenPlan` in `phTpPlans`) and listed on File ›
Details as "Earlier plans" (a tap shows one again). The month (`phMonthState`: Month n, Wk 1-4, due from day 25) sits in every page
head; when due, a gold ★ Review tab opens Treat with the month review on top (scores from Complaints, visits, formulas, tongue +
pulse; Continue · New plan · Finish into `rec.monthReviews`). "+ Care Plan" only for a plan, a fertility patient or New plan at
today's review (`phTpDoorOn`). Treat never asks Response (Complaints does). Fertility plans and Timeline unchanged. What follows
describes a plan where one exists.
**Treat with no plan is one chart (2026-12-04, her "redesign this page in context of clinical medical charting", pick "A · Chart form";
BUILD-NOTES "Treat as a chart"):** with no Care Plan the Treatment tab is ONE table (`phTxcHtml`, drawn by `phTpNoPlanTreatHtml`; its root
is `.ph-acu-open.ph-txc[data-acu-chart]`, so `presAcuOpenRefresh` rebuilds it in place): a label column, Today, and the last visit under
its date (the newest earlier day: `phTxcLast` over `phVrDays` / `phVrCompose`; **visit days are appointment days only since her 2026-12-18**:
`phApptDays` = a booking, an imported Cliniko / Halaxy visit or a logged treatment, Today pinned; a note or dispense on any other day files
under the nearest earlier one, `phApptFile`, or the day she picks with the "Also" picker, `rec.vfile[date]`). Numbered bands: 1 Assessment (Came for · Findings once
examined · Diagnosis) · 2 Acupuncture (Today | None on the band; Points · Therapies ▾, ticks inside, the chip saying what is picked; the
add box and each picked therapy's note on sub-rows) · 3 Herbs (Prescription) · 4 Plan (Advice · Adverse · Referral · Consent) · 5 Notes
(Subjective · Comments), then Save draft (its status after it) and Done · Copy for Cliniko (at 900px and under Done has its own line, so
the status's changing words never move a button). The Points box's words are the visit's points as she types (`presAcuPointsCustom`, word for
word), so the draft's autosave and Save draft keep them; Save draft saves in place (`presAcuDraftSaveNow`, no repaint; her 2026-12-10 "i typed
the acu pressed save draft and it disappeared"). **Points by side (her 2026-12-10 "give option to type in right left acu points", her key
🔵 RHS 🔴 LHS; her pick A, BUILD-NOTES "Treat chart: points by side"):** Points holds the points on both sides (placeholder "Both sides");
the sub-row under it is a Right and a Left box side by side, each led by its side's dot (`.ph-acu-sd`: blue `--ph-sd-r` #1F5FD6 for the
right, the app's red for the left; a data mark in style-audit's DATA_MARK). The three boxes are views of the one list: a one-side point
keeps its side as its last word (" R" / " L", the 2026-12-05 short way), so the draft, Done, the visit, Summary and Copy for Cliniko read
"LR3 R" as before (`phAcuSides`, `phAcuPtsRead`). Leaving a box sorts a typed side ("lr3 r" in Points goes to Right; "both" typed in Right
or Left goes to Points; `phAcuPtsSort`); the caret goes to a box's end on the way in. Beside them the last visit: its both-side points by
Points, its one-side points with their dots by Right | Left. A last value that differs from today's has a ← (`phTxcCopy`: each
row through its own door, one toast with Undo); "Use all" fills today's empty rows only. A first visit has no Last column. The phone:
a row a fact, the last visit's words under today's box (hidden when they are the same). For a no-plan patient the visit-record boxes
and From last visit are rows of the chart, no longer over the tab; a patient with a plan keeps the tab as it was.
**The plan is the spine**: patient → plan → prescriptions. Each phase carries Aim / Points / Formula / Watch / Cadence, dated
automatically (`sinceKey`/`doneKey`).

**Condition first, the plan after Fang Bing Ren** (her word: "i want treatment plan to be only after picking condition and
collecting fang bing ren history"; CLAUDE.md §2). No gate: a patient with no plan opens on Today's visit and every visit page,
Fang Bing Ren and Treatment draw with none (`presTreatmentRowHtml` → `presTpMainTabsHtml(name, null)`; the rail's steps and Next
follow, `presFlowSteps` `np`). The plan starts from ONE Start door, `phTpDoorStartHtml(name, ci)`: How long chips (main concern),
"Start Care Plan · <her words>" on the condition's course (Course ▾ switches), the Diagnosis line Fang Bing Ren reads
(`phTpAutoDx`). It sits at the end of Fang Bing Ren once a pattern is agreed (`phTpFbrStartHtml`, inside `#presPatHost`, so
Agree repaints it) and on the Care Plan step (`phTpNoPlanCareHtml`: "Fang Bing Ren first ›" + a small "Start anyway" until a
pattern is agreed, `phTpStartAnyway`). Start (`phTpDoorStart` → `presTpInlineCreate`) lands on the filled plan
(`phTpDoorStarting` skips the question-set detour) and files today's no-plan visit into it (`phTpFileTodayVisits`). A second
condition: a Main ★ row whose type no running plan covers (`phTpOpenConcerns`, its type read from its words) gets its own door,
its course and its own How long (`phTpCreateSince`); "+ New" lists those doors over the course cards.

**The page** (`presTpPlanTabBodyHtml`) = the band (title, stage pill, Course ▾, ⋯), the cycle bar, then **the four parts** (since 2026-11-21,
her synth22: `phTp4Html`, one white card: Complaints & goals · Treatments · Duration & frequency · Review, CLAUDE.md "The Care Plan opens on
its four parts"), then one fold bar "Findings · Diagnosis · Watch · Session grid ▾" (`data-tp4-rest`, folded by default, `lcm-tp4-rest` on
the device) over what the page was before: the left column (Findings, then one card: the scans line, the pain map small, Also treating;
`phTpCcSideHtml`) | the plan (side by side from 1280px; stacked below, that card last). The four parts' data: `plan.mods` ({key: true|false},
overrides on the derived ticks), `plan.len` ({n, u:"w"|"m"}), `plan.rate` ("1w"|"2w"|"fn"|"mo"), `plan.reviewAt`, `plan.reviewedAt` (date
keys); everything else derived on read (`phTp4Read`, `phTp4ModsAuto`); `phTpKeyFour` = the plain-words read (goals, treatments, length,
rate, visits, end, review, due). The review shows on Appointments ("Review" on the first booking on or after it, `phApptRvTxt`, worked out
once per data change) and on the visit summary card ("Review due"). Every shown title (band, patient header, plan tabs, appointment pills /
lists, Today's visit, Treatment, print record) = `phTpTitleShown(name, plan)`: hers once renamed, else the main concern's words (on the
plan treating it, or one with no course), else the course name; `plan.title` is never rewritten.
**Findings**: Came in for, Ren, Tongue, Pulse, Abdomen, Cycle, Ask her, Blood tests, History, Musculoskeletal, each via the app's
own renderer; purple dot = changed since last visit; tap = its drawer, + Watch / + Aim, lines to the diagnosis it feeds. **Blood tests draws each marker as its small low–high bar with the dot** (her 2026-10-31 pick, idea 5: `phBldMiniHtml`, the flagged markers else the first three; the drawer keeps the words).
**The plan** writes itself from the visit, in visit order, each part's buttons on its heading line (her picks): **Treat**
(`phTpTreatHtml`: ONE table, a row per Compass concern: ★ if starred · the concern · first → now + Better / Same / Worse · the bar
to the gold target mark (Watch's own reading, `phTpWatchData(...).cc`) · target ▾; the Goal words sit in the hover unless she typed
her own, which shows under the name; ✎ edits them; a plan-level Goal she typed, or a booking's, wins and replaces the table) ·
**Diagnosis** (Patterns · Fang Bing Ren · ✎ on the heading; Likely / Possible bars: a pattern per line with its level and a small
concept picture, the first for the plan's own condition (all 29: women's health, pain / muscle, face / skin, stress / sleep /
weight / immune / men's), each opening big; its signs under it as quiet tags with their `PH_PAT_SRC` icon; then the leading
formula line (`phTpFxFmRowHtml`) and Progress (`phTpProgressHtml`: one faded "Progress not yet" line until the first snapshot)) ·
**Watch** (what Treat does not show) · Course (Session grid). **The pain map** sits small under the findings (the same figures
only, `phTpTilesHtml(..., "sm")`); Open, or a tap on it, draws it full size under the grid with only its heading left above
(`phTpCcUi.pmOpen`, `phTpPmToggle`, both cards repaint in place). Empty part = faded "not yet". The door starts the plan from the
main concern (no template pick, LAW §2). Formula + Points stay in the grid's live-phase row (Aim · Points · Formula · Watch): the
grid is LOCKED.

**Watch** (`phTpWatchHtml`; its reading = `phTpWatchData`) = the Compass rows in order (`phCxModel(..., { all: true })`): each
concern's first score → latest + Better / Same / Worse; signs; the diagnosis's told signs (unrated = Yes, or "New" if not in the
plan's first progress snapshot); measured rows; the live phase's red flags with their last answer. A scored concern has a target
bar (baseline → gold target mark). On the Care Plan the concerns' rows show in the Treat table (`phTpWatchHtml(..., skip)`), so
Watch draws the rest and is left out when nothing is left.
**Told signs** (her pick): signs behind the Diagnosis that the patient tells her (cycle log, usual answers, notes, diet:
`phCxToldList`) are Compass sign rows in their body area (own subject, else the area of a Fang Bing Ren sign filing the same
clue), rated Gone · Better · Same · Worse from the next visit, saved with the signs under `pc:<clue key>`, never behind "+ N
more"; ▾ = Not watching only. Left out (another row stands for them): Fang Bing Ren answers, the pain map's words, Energy, "Came
in for", the period-pain clue. Not on the letter's symptom rows (`phCcSeedSymptoms`).
**Measured** (`phCxMeasList`): tongue / pulse / abdomen signs behind the Diagnosis (incl. such a Fang Bing Ren answer) against the
plan's first dated chart of that part when it has 2+ (Yes → Yes Same, New, Gone Better); a blood marker out of range on a result <
12 months (first flagged → latest, target = its range) or behind the diagnosis by her rule (against her number); a movement < 80%
of normal range (target = normal degrees); a positive test. READ from their pages, never rated (one read per fact; no Better /
Same / Worse on Tongue or Pulse): the Compass's **Measured** block (before the red flags) and Watch; tap opens the page
(`data-flow-prof`). Tongue / pulse reads are shared with Patterns (`phPatTngFlags`, `phPatTngVisitWords`, `phPatPulseKeys`).
**Targets** (`phCxTgt`): pain or a 0–10 complaint = 2 or less, % better = 80% better, Energy = 8 or more; a target ▾ on each
Treat row (its options say the value, under the Target column), hers bold with ↺ auto (`mainTgt` / `secondary[].tgt` / `painMap[i].tgt`, `{ v, k }`; another kind reads auto). Signs
carry no target.

**Diagnosis + Goal write themselves** (`phTpAutoDx`, `phTpAutoGoal`): every Likely or Possible pattern (+ any she agreed) minus
those she took off; Goal = a line per complaint in Compass order (her Goal cell, else auto; a pain names the place, "Reduce upper
back pain", never bare "Reduce pain"), the plan's own line first when no complaint carries it. **A phase's Watch + Aim too**
(`phTpFieldView` = the one read): Watch = the template's **Red flags** first, then chips from main complaint, secondaries, cycle
(women who track one only), findings; Aim = her preset per template phase with `{main}` `{sec}` `{cyc}` tokens. All four derive on
read, never stored; her typing makes a field hers; a quiet chip puts the auto wording back ("Template’s words" on Goal and Aim, "Patterns’ words" on Diagnosis; `phTpFgWritePlan` is the one Diagnosis / Goal write, used by the Care Plan’s ✎ editor and the Treatment strip’s fields, her 2026-10-31 "edit where you read"). + Watch / + Aim on a finding adds her line after the auto
ones (`ph.watchPicks` / `ph.aimPicks`, `phTpFieldPick`); the field keeps following the patient; back to auto keeps those lines.
Wording: Settings → "Goal wording" / "Watch wording", her lines first, all DRAFT [Watch and Aim write themselves from the
patient].
**Red flags** (her picks): Watch's "Red flags ▾" (this phase's template lines, this condition's other phases, every other
condition) ticks a line onto the phase (`ph.rfPicks`, red chips with ×). Today's visit asks them at the BOTTOM of the Compass, No
· Yes each (`phRfCxRowsHtml`: the template phase's lines that send her somewhere + her ticks; answers in
`rec.ccTrack.days[day].rf`). Yes = "⚠ Red flag today" on the patient band + a red line in that day's visit row [Red flags in Watch
and on Today's visit].

**Shorter profile** (her "minimise any redundant display and messages"; outside the grid): a finding with nothing on file folds
into one faded "not yet" line of chips opening their pages (`phTpFxNoneSplit` / `phTpFxNoneHtml`; Care Plan Findings, Treatment's
"How <name> is"). Also faded "not yet": Progress before the first visit ("Progress · not yet"), Today's visit tiles, an empty
Visit record. Medical history rows tag "FBR" (words in the hover); its "✓ All" hovers "Asked all: the rest are No". The visits
table's empty cell = "–"; Tongue & pulse empty runs = "–" (words in the hover). Patterns' "Only on one side" band has no explaining line.
Fang Bing Ren's two band names are said once, over the board ("Same fact, today and usually then Only on one side",
`.ph-bd-key`); in an area the twins come first, a dashed line starts the one-side lists. Tongue & pulse rows drop "Tongue:" /
"Tongue coat:" / "Pulse:" under their group heading (noSubj, as other areas). A sign only "present" (Cough: present) = a ✓ under
its heading, words in the hover (`phSignDescHtml`). "Skip for now" has "— see her profile without a plan" in the hover only; the
Ren heading reads "→ <formula>".
**Copy notes** ends with the plan (`phCnPlanLines`): Treat (each concern + target), Dx (her words, else Likely, then "possible:
…"), Watch (`phTpWatchData(...).txt`: first → latest and its word, a rated sign's word, measured rows, a red flag answered Yes),
Phase (`phCnPhaseText`: "Acute 2/4"; on the day a review moved it "Acute 4/4 → Subacute" / "· staying 2 more visits" / "· plan
closed"; a cycle plan names its phase only).

**Course length** (her pick): the Start door has "How long" chips (the main concern's): Weeks / Months / 6–12 months / 1–3 years /
Longer (`PH_CC_LEN`) = the main concern's own How long (`complaint.since`): lit chip = the band its date falls in (`phCcLenBand`);
a tap writes a "~" worked-out date via `phCcMainSinceSet` (her own date stays if in that band). The band adds visits to the first
two phases when a course starts (`presTpInlineCreate`, `phTpCreate`) or is swapped (`phTpCourseLenApply`): 6–12 months +1 / 0, 1–3
years +1 / +1, longer +2 / +2, only to a phase with a count; cycle courses keep theirs. Start reads "Course · Low back pain · 3
phases · 9 visits".

**Words first, no case first (her 4 picks 2026-11-02, "i dont want to choose case first"; LIVE in build 20261102-135900)**: Came in for's "What brought her
in?" box keeps her own words. While she types, the top row is `+ "her words"` (Enter takes it), the plan types they match sit
under it (`phCcMenuPaint`); either way her words are the complaint (`phCcAddWords`: `mainText` = her words, `main` = the plan
type she tapped, else `phCcGuessIds` / the first family the box matches, else none with `autoOff`). Words with no plan type are a
real main concern: the row shows them with an outlined "Type ▾" pill (a type set reads "Pain ▾": never the word plan, her pick) (`phCcOf` / `phCcRibItems` / `phCcTableHtml` accept
`main: null` + words; `phCcRibItems().main.id` is then null). The door's Start always shows: "Start Care Plan · <her words>",
"Blank plan" when no course fits, and **Course ▾** joined to it lists every course at once, grouped, the concern's own category
first, Blank plan last (`phTpDoorStartHtml`, `.ph-tp-dstart` / `.ph-tp-dmenu`, in the page flow). A course picked there also sets
the plan type it belongs to (session view state `phTpDoorPick`, kept with that plan type). The plan-type pill's menu now floats
(fixed, `phCcPlanMenuPlace`; a scroll closes it): the table's sideways scroll box used to clip it.

**Blood tests** (her 2026-10-29 picks, `bloods-attach-mock-2026-10-29.html` A; BUILD-NOTES "Blood tests: attach the result
first"): the page opens on **Attach the result** (a photo or a PDF: `data-bld-attach` → `phRenCaptureStart(…, "bloods", {via:
"bloods", gallery, accept: image + PDF})`, or a drop on the tile) beside **Paste the report** (`phBldPasteFill`: a paste, or typing
then leaving the box). A file is filed with the photos as kind **"Blood test"** (`PH_REN_PHOTO_TYPES` bloods; a photo compressed and
relayed like any other, a PDF kept as it is up to 12 MB and local only, `phRenIsPdf`, a drawn "PDF" thumb for every `<img>`,
`phBldOpenFile` opens it in its own tab, from the viewer too); one attach = one result row (`rec.bloods[] += {id, date, lab, note,
vals, at, photoIds}`), opened for the values. The attachments are tiles under the top row (`phBldTilesHtml`, newest first; a tap
opens the photo or the PDF). **One table** (`phBldTableHtml`): the markers that count down (`phBldCountKeys`: `PH_TRI_BLOOD`,
`PH_BLD_PAT_IRON` / `_THY`, her `resultRules`; the Hormones group left out for a man) plus any marker with a value; "Where it sits"
= a dot on the marker's low–high bar from its latest counted value (`phBldBarHtml`, green inside, amber past a line); then each
result as a dated column newest first, ↓↑ past the line, an IVF scan column read-only, a result over 12 months faded "not
counted". The **open column** (`presBldForm = {id, extra, custom, pasteText}`: a result just attached or pasted, or a date header
tapped) turns its cells into fields (`data-bld-v`; the lab's own range from the paste rides on `data-lo` / `data-hi`), its header
into a date + lab field, with "+ More markers ▾" (`phBldMore`: any other marker, or "Another marker…" she names) and one Save
(`phBldSave` reads the cells; a moved date re-dates the attachment) · Cancel (`phBldCancel`: an empty pasted row goes) · Delete (the
attachment stays in Photos). `phBldParse` is unchanged (marker name, the number after it, the lab range on that line, the
collection date, never the date of birth). **The band** (`PRES_BANDS.bloods`): Results · Clues (`phBldClueKeys`: a counting
marker's latest value past its line, and her rules met) · a **Rules · Guide** chip. **Results that count · every patient**
(`phRcTableHtml`: wired rows read-only, then hers, `PHARMACY.resultRules = [{id, m, op, v, pat}]`, a blood marker or IVF number
`PH_IVF_NUMS` below / above her number → a pattern) lives on the **Guide's Blood tests tab** (`phGdBloodsHtml`, with the typical
ranges by sex; `phRcClick`), no longer on the patient page. Met by the latest value (blood result < 12 months; latest round with
that IVF number), a rule is a Patterns clue "rc:<id>" with `.pat` (`phRcClues`, added in `phPatCompute`): it counts for that
pattern and is a tag in the Diagnosis ("AMH 6 pmol/L · low", "IVF: 3 eggs, 2 rounds · low") and on Patterns, whose clue list has
Blood tests and IVF history groups.

**Patient plan** (her pick "Print AND email, from Messages, she sees it before it sends"): "📋 Patient plan" (plan ⋯ menu, and
beside "✉ Patient letter") opens one page in the letter's place (`phTpLetterOpen === "plan"`, `phTpCplModel` /
`phTpCplSheetHtml`): Your care plan · <main concern>, date; What we're treating (each Treat row + target in the patient's words:
"to 2 out of 10 or less", "80% better", "8 out of 10 or more"); Your course · about N visits (each phase · weekly / fortnightly /
monthly × visits, live one gold); See your GP straight away if (the live phase's red flags up to the dash, or her own Watch
wording); Your herbs (the phase's formula, else the prescription's, with its dose sentence); her sign-off. 🖨 Print = `phPrintDoc`
of it. ✉ Email = a mailto to the address on file, page as text ("Dear <first name>," first), plus the same message prepared in
Messages (`phMsgPrepare`, context careplan, label "Care plan") for her to tick Sent; no address = "No email on file". The
stage-by-stage Patient letter is unchanged.

**Phase review** (her answer "Ask me first"; bookings count as visits, `phTpPhaseSessionDates`) [Care Plan part 3, step 1]: from
the live phase's last planned visit on, logged or not, Today's visit shows a gold card above the Treat row (`phTpPrvHtml`): "Acute
phase done · 3 of 3 visits", Watch as better / same / worse counts (`phTpWatchData`), the main concern's line + target, then
**Move to Subacute · fortnightly × 2** / **Stay 2 more visits** (half the phase again, rounded up); last phase: **Close plan** /
**Stay N more**. Nothing pre-picked; her tap acts at once (`phTpPrvDo`): writes the review to `plan.reviews` (note +
`prv: {ph, head, sum, out, undo}`; Review notes and the printed plan show it), moves / adds visits / closes; the card then reads
"✓ Moved to Subacute" (+ "🌿 <formula> · ready to dispense" if the new phase has one) with **Undo** (`phTpPrvUndo`: phase, count or
plan back from `prv.undo`, review removed). A Move past the planned visits ends the phase on its planned-th visit and starts the
next the day after (later visits count for the next phase); Close ends the phase today. A Compass score or target change repaints
the card in place. **Logging a visit moves nothing** (the session-log move-on and the Treatment tab's auto-move banner are gone).
**Plans close themselves** (her 2026-10-29 picks, mock `plans-close-mock-2026-10-29.html` A + C): the last phase's card asks ONCE
and says what happens untouched ("Nothing booked after today · closes itself tomorrow" / "Booked 5 Nov · closes itself after it").
A plan whose last planned visits are done, with nothing booked or logged after its last visit and no tap of hers since, closes
itself the day after that visit (`phTpSelfCloseSweep`, run when her file opens and when Today's visit draws; dated the day after
the visit, never the sweep's day): `plan.status = "done"`, `plan.closedKey`, `plan.selfClosed`, one review line "Closed itself ·
10 visits over 12 weeks" (`prv.auto`, Undo). The Care Plan band and the Treatment band read **Closed itself 30 Oct 2026 · 10
visits over 12 weeks · Reopen · 2 more visits · Ending letter** (`phTpSelfClosedHtml`); the Plans row says "closed <date>" on any
closed plan (`plan.closedKey`, also written by Close plan and Mark completed). A booking or visit after the close **reopens** the
newest self-closed plan with N more visits (`phTpSelfReopen`; a cycle plan: another cycle): Today's card "✓ Reopened · 2 more
visits" · "Subacute · visit 5 of 6 · closed itself 30 Oct 2026" · Undo · New course instead. An Undo holds (undo of a reopen:
closed until a booking after today, `selfClosed.held`; undo of a close: open until a later visit, `plan.keepOpen`, the card then
says "Kept open · closes itself the day after the next visit"); her next tap clears the hold; the app's own lines never count as
her tap (`phTpPrvTouched` skips `prv.auto`). **Cycle plans end too** (`phTpCycEndCtx` / `phTpCycCourse`): Natural fertility · PCOS
· Endometriosis · Dysmenorrhea · Amenorrhea run a course of cycles from the concern's How long (Weeks 1 · Months 3 · 6–12 months 6
· 1–3 years 12 · Longer 12; no concern = 3; `PH_TP_CYC_COURSE` + `plan.cyclesMore`), counted as period starts since the plan began
(the cycle it began in counts; Amenorrhea, or no cycle data, counts months): the last cycle's late days (luteal or overdue) show
"Cycle 3 of 3 done · …" with **Close plan · Another cycle** (one more cycle, Undo) and "closes itself after the next period"; it
closes at the next period's start (or the day after a later visit). **IVF Protocol ends at the pregnancy test** (`phTpTestCtx`:
the latest transfer's result, else her Pregnant? test, on or after the plan began): positive → "🌸 Positive test <date>" with
**Start Pregnancy plan** (the due-date step, then the Pregnancy plan; the IVF plan closes "Pregnancy plan started" once the step
finishes) · **Keep this plan**; negative → **Another cycle** (the IVF questions; closes once answered) · **Close plan**; untouched,
it closes the day after the test. A positive test on any cycle plan asks the same. The rail's "Review today" tag counts these.
**Course end** (her answer "The patient only"): the last phase's review card (and the closed plan's, same day) shows the course:
"Course done · 10 visits over 12 weeks" (`phTpCourseStats`: all phases' visits, weeks since the first phase began), a Treat ·
Start · Now · Target table (`phTpCourseRows`: each Compass concern's first and latest score, "✓ 2 or less" / "not yet"), then
Close plan · Stay N more · **Ending letter**. The letter (`phTpLetterOpen === "end"`, `phTpCelModel` / `phTpCelSheetHtml` /
`phTpCelText`) uses the patient plan's page and doors (🖨 Print, ✉ Email into Messages as "Ending letter"): Your treatment · <main
concern>, date and visits, Where you started, where you are ("Low back pain: 7 out of 10 → 2 out of 10"), From here = the last
phase's own Aim, See your GP straight away if, her sign-off. No GP copy.

**Next visit** (her answer "Show the date to book"): once today is saved (Done · Copy for Cliniko), Today's visit has a **Next visit**
line under the three steps (`phTpNextVisitHtml`): "Subacute, fortnightly" + a chip with the next day at today's booking time ("Tue
10 Nov · 09:00") that copies "<name> — Tue 10 Nov 2026 · 09:00" for Cliniko; **Pick a day** (changes the chip in place, not
saved); "Herbs last to Sun 8 Nov" when the latest dispense runs out before it. **LCM books nothing**: the Cliniko paste brings the
booking in. A booking already ahead reads "✓ booked · Tue 10 Nov · 10:00". The day = `phTpNextDue`: her next booking (any,
whichever phase window), else the plan's next session day (one on today only when she has no visit today). The Care Plan's live
phase line adds "· next due 10 Nov · not booked" (or "today") while nothing is booked ahead. Treatment's Then band, once today is
logged, names the same day; main button **Copy for Cliniko** (with the time), "book in LCM" the quiet one.

**Today's patients, plan first** (her answer: the List, the booking card, Up next): a booking TODAY shows its plan and what is due
(`phApptPlanDue`, read on demand, nothing stored; other days show nothing new; the Dashboard stays herbs-only): live phase + visit
("Acute · visit 3 of 3", List rows only) and tags **Review today** (gold, review card waiting, `phTpPrvCtx`), **Re-score N**
(Compass rows not scored today), **Ask: <first phrase>** (a live-phase red flag never asked; whole flag in the hover), **Herbs ran
out 20 Oct** / **run out today** (latest follow-up's run-out day, within 60 days). On: the List (lean row's name cell; the compact
29px row gets a second line only on such a booking), the List's card under Treatment plan, the Grid's popup under the condition,
Up next.

**Herbs follow the phase** (her answer "Fill it in, ready"): the due prescription (`phApptScriptFor`: Dispense from Dashboard / Up
next / the List, the Dashboard's herbs to prepare, Up next's formula line) is the live phase's own formula (`formulaId`) when the
patient has it, ahead of the phase-tag and last-dispensed rules, so after a phase move the next phase's prescription opens. A
formula-less phase after one with hers offers **Same as <that phase>** beside Design / Link formula (one tap links it;
`formulaHistory` keeps it). Nothing clinical from the app: a phase she never gave a formula stays empty.

**Cycle review** (her answer "At her next booking"): a cycle plan (`PH_TP_CYCLE_TEMPLATES`) with 3+ period starts gets a gold card
above Today's visit's Treat steps (`phCycRvHtml`): "Cycle 4 against cycle 3": Length 33 → 29 days and Flow heavy → moderate (only
said), Pain severe → moderate and Clots many → small (most clots logged on that cycle's days, `rec.cycleSigns`), both lower =
better, higher = worse. Saved to `plan.reviews` the first day it shows (`cyc: {lmp, n}`, note = the same words), one per period;
not shown after that day. No BBT shift (no per-cycle read in the app yet).

**IVF dates move the IVF plan** (her answer: egg collection + transfer + Stims start): an IVF plan's calendar day popover has
**Mark as stims start** (`row.stimsStart` / `stimsEst` on the plan's IVF history round, `phIvfDatesRead().stims`) beside egg
retrieval and embryo transfer. `phIvfDatedPhases` = phases her clinic dates put on a day (the cadence ones + the stims phase,
Follicular — Week 1 or one named for stims, on Stims start). A typed date moves the plan; so does the day ARRIVING
(`phIvfDaySync`, read by Today's visit and the Appointments tags), forward only (a phase she moved past by hand stays). Today's
visit's IVF line adds "Stims <day>". No test day (not her pick).

**Outcomes by condition** (her answer "Mine · Work"): Mine · Work ends with a read-only card (`phHubOutcomesHtml`,
`phHubOutcomes`), per condition (plan template; "Custom" for hers): Courses · Main concern (average first → average latest score)
· Visits to target (average visit days to the first score at target, of those reaching it) · Reached target ("3 of 6"). Only plans
whose main concern was scored on two days count; nothing stored.

**Session grid** (`phTpSessionLadderHtml`, LOCKED): phase rows × visit columns (max 12, "+N" opens the calendar), a square each
for done / today / booked / planned; the header row is the table's own `<thead>`. Tapping the LAST wanted square fills every one
before it ("Plan-it B"); the open phase shows rhythm pills (1×/wk · 2×/wk · Fortnightly · Monthly) + "Same for all phases". A
cycle plan's phases can also be planned by **cycle days** (CD chips + visits stepper; the cadence string stays the one truth, e.g.
`"CD 3, 5 acupuncture · herbs"`) [Session grid on a cycle plan]. Edits repaint via `phTpPlanRepaint()`, never a full rerender. On
a cycle-synced plan a visit files on the phase its cycle day names (`phTpCycPhaseOn`); each to-come square lands on its phase's
cycle days (this cycle or next), shows its CD and opens the Cycle page on that day [Session grid follows the cycle].
**Her 3 grid picks (2026-10-27; the lock lifted for exactly these):** the live phase row's Watch shows red flags only
(`phTpFieldCellHtml(..., { flagsOnly: true })`, cell marked `data-tp-flagsonly` so back-to-auto and edits repaint it the same;
other copies of Watch keep their chips); its Formula cell shows her own formula only ("→ Fill" when empty, "<lead> auto" in a
phase following Fang Bing Ren; the Fang Bing Ren line under Watch keeps the lead); at ≤480 the Phase column is 182px and the table
32px wider (it scrolls anyway) so a phase name's longest word fits beside the ×.

**A phase’s fields look like fields** (her 2026-10-31 pick "edit where you read"): the Care Plan’s open phase row (`.ph-tpg-ctx-inner .val[data-tp-edit]`: Aim · Points · Formula · Watch) and the Treatment drawer’s Aim are 32px white boxes with the placeholder upright inside, the same `phTpCellEditOpen` editor filling the box; "Template’s words" puts a template Aim back; done-phase cells stay words. The ⋯ menu’s "+ Add phase" (and the band’s "+ Add a phase") draws its picker above the Session ladder (`phTpAddPhaseHtml` in `.ph-tp-cc-course`; this page had no slot for it before, so the picker never showed).
**Formula on a phase**: a typed name is hers; "→ Fill" fills from Fang Bing Ren's live top formula when blank [Care Plan phase
Formula].

**The Treatment tab**: session stepper, the visit record as ONE table (`phTpVisitTableHtml` → `phTxVisitsTableHtml`, her 8 picks on
`visits-table-mock-2026-10-29.html`, 2026-10-29), a band whose **Done · Copy for Cliniko** saves the visit
(`presAcuLogNow`, the one save; Today's visit has the same button; "Ending a visit" under Visit logging). **The Diagnosis / Goal strip over the tab is two fields** (her 2026-10-31 pick "edit where you read", `phTsDxStripHtml`, `phTsStripCommit` → `phTpFgWritePlan`): tap, type, Enter or tap away saves (different words = hers, the auto wording or an emptied field = auto, "✓ saved" for a second), Escape restores, a quiet "Template’s words" / "Patterns’ words" chip puts the auto wording back while hers differ; Patterns › is the door; "Edit on Care Plan" is gone. **The band’s phase is a chip** (`.ph-band-ph`, plans with 2+ phases): its menu lists the phases (the live one marked, since · visits; the next one "next"), a tap makes a phase Current with the phase line’s own write (`phTpPhaseStatusData`), "+ Add a phase" opens the Care Plan’s picker. One session line (phase named once, Current ▾, "Session N · today", Herbs only
today, Change phase), then the table: Visit · CD (cycle patients) · Phase · Response · Tongue · Pulse · Abdomen · Therapies · Herbs
· Note; today on top (gold tint and a gold top line), logged visits newest first, one faded italic next row (the next
booked or planned session: its date, CD on that date, the phase's points and formula). **Today's row:** the Compass score
(`phTxScoreCellHtml`, a "Score on Today's visit" chip when unscored), the three exam cells as doors to their pages (`.ph-tx-door`;
"not yet" until done, then the drawing + words), the navy Therapies block (the phase's planned therapies lit once per visit by
`phTxSeedTherapies`, a dashed chip for a planned one she unticks; "Same as last visit"; "Which muscle?" for pain patients), the
Herbs block (no colour since 2026-11-28), the Note cell (the Comments box). **Its drawer** under the row: "How <name> is" (the Compass's complaint and
sign lines read-only, `phTxCxHtml`: today's score or the last one faded with its date; the Care Plan's finding lines and drawers,
`phTxFxHtml` over `phTpFxRowHtml`, without Came in for and without the exam lines, plus a Fang Bing Ren line, template-hidden ones
under More), Aim, Watch, Plan note, one "Plan ahead · Session N" chip. **A logged visit's row** (`phTxVisitRowHtml` over
`phTpVrData` / `phTpVrFacts`): CD, phase, response, the exam drawings + words (`phTxFndCells`), therapies + points, 🌿 formula, the
note's first line; its date (`data-tx-vrow`) opens its record under the row (`phTpVrRowHtml`'s Ask · Found · Did · Next, the Frozen
lock and edit form as before; `phTxVrowOpen`, repainted in place by `presAcuOpenRefresh`). Tongue / Pulse / Abdomen have **no
Better / Same / Worse** here; the visit's result comes from the Compass (`phCxOutcomeToday`). Phone: the table (900px) scrolls
inside its wrap. The Visit checks page and the plan's Treatment log tab are gone (2026-10-29): their doors (the trend sheet, the
Patterns clue, `{ tab: "treatment" }`) open this tab.

**The Herbs block** (her pick A, 2026-10-28; its green fill went on her 2026-11-28 "remove the herb colour coding": HERBS in soft capitals, the state in faint words, every control a white 32px chip, a pick solid teal, CSS "VISIT CHARTS"): `[🌿 today's formula ▾] [Dispense] [Still taking]`, then `[Action ▾]` and the
plan line. The ▾ opens one searchable list (`phAcuFPickListHtml`), groups in a fixed order, nothing ranked: This patient (each
formula once, newest first, "given 14 Oct"), Your recipes + jars (recipes then jars, A–Z), Fang Bing Ren's formulas (`PH_FORMULAS`
names ending Tang / San / Wan, A–Z, "not stocked" or the stock kind), "Name it “x”" only when nothing matches, "+ New formula from
herbs" (the Design route while the plan names no formula; otherwise a fresh herb list in this prescription, plan untouched). Her
pick is today's formula only (`presAcuInstructFormula` + `presAcuInstructSrc`, kept in the visit draft). **Dispense** pours it into
the open prescription (`phAcuFPour`: jar / recipe as Link formula does; a past one from the prescription that dispensed it, else
from that day's dispense record sized to the same bag; a bare name = an empty list), never over herbs already off the shelf or into
a recipe, with Undo. **Still taking** records `session.herbInstructedFormula` at save. **Action ▾** is the treated phase's Formula
action (`PH_TP_FORMULA_ACTIONS`; "Action" / the one action / "N actions"). The plan line shows "Plan: X  → plan" only when the
phase's own formula differs ("✓ same as plan" when equal, nothing while blank: a blank one fills at save); → plan names the plan's
formula, lets a linked prescription go, with Undo. A day the herbs were given shows the dispensed formula's name instead of the
three chips. The Care Plan's Session grid Formula cell is unchanged.

**"Alive" phase resolution (locked, load-bearing)**: `phTpLivePhase(rec, plan, asOfKey?)` is THE read for the current phase — live
cycle-day phase → IVF CD suggestion → persisted pointer, with an optional as-of date for back-dated write-ups. Render from
`phPatientPeek`, never `phPatientRec` (it mutates on every call). `phTpPlanForToday(name, explicitId)`: booking's `a.planId` (if
it names an ACTIVE plan) → calendar-treated active plan → last session's plan → first active.

**Cascade rules** (`phTpCascadeTo`/`phTpSetPhaseStatus`): re-entering a done phase resets `sinceKey` to today; a phase is never
pulled BACKWARD by a live/cycle read once advanced past. **IVF Protocol has its OWN non-cascading helpers** (`phTpIvfCdSuggest`
read-only, `phTpIvfCdSync` its write twin, called beside `phCycleSyncPlan`, never as an else-if); the natural-cycle "overdue →
Prolonged luteal" splice never touches an IVF plan. `phTpSyncPlansOnOpen(name)` runs the cascade on opening a patient.

Bookings can be hand-filed onto a phase (`a.phaseId`+`a.planId` via `phTpApptFile`). **Fill-when-blank**: logging a visit fills an
EMPTY Points/Press/Formula on the treated phase; a different existing value gets an amber "→ plan" tap, never a silent overwrite.

**"Also treating" / Combine plans**: `plan.also[]` holds up to 3 secondary conditions; the MAIN plan's template drives
phases/colour/title, `also[].phases` is a shadow copy for the tile only. "Treated today" unticks a condition per visit
(`session.notTreated`).

**Announce cards** on the phase panel (never two at once, fertility wins): teal calendar-mismatch (the 4 cycle-synced templates),
gold MSK visit-count (active MSK plans), purple "Today's visit is pending on X".

**Pain map**: front/back figure with zone highlights (never pins), side view, close-ups gated to recorded regions; derived from
the complaint text until she edits it (`plan.painMap`). An absent `painMap` is not "no pain": recompute from the text first.
Fingers: each finger is its own area (Thumb, Index, Middle, Ring, Little; "All fingers" kept), on the figure, Areas, the hand close-up
and Add pain's words ("right hand middle finger" = Right middle finger). (synth22 2026-11-21)

**Dot points**: Aim/Watch split into bullets for display only (`phTpDotParts`); the stored string is rejoined with `"; "` only
when she changed something.

**Detour phases** (Flare/High-risk/Crisis/Plateau/FacialFlare/Postpartum/FET Prep Natural & Medicated): one `PH_TP_PHASE` entry +
one `phTpDetourKindsFor` check + one `PH_TP_DETOUR_META` entry + one dispatch branch.

## Treatment plan templates editor
Settings → Prescriptions → "Treatment plan templates" (in the All-templates hub with the message and letter editors). **An
override layer, never a rewrite**: `PH_TP_TEMPLATES` is never mutated; her edits live in `PHARMACY.tpTemplateOverrides[id]`. A
built-in's Name is read-only (literal-string matches elsewhere depend on it); her own templates rename freely. `phaseKey` is
stamped as an own-property on first copy (IVF transfer-track detection finds "the OPU phase" by it). Sync conflicts settle per
template by `tpTemplateOverridesAt[id]` (newer edit wins). **Built-in templates carry no acupuncture points** (she designs them;
her saved copies were cleared once, 2026-10-21). **No template wording changes unless she asks.** The editor is a full page in the
Care Plan shape (`phTpxEditHtml`: findings column, Diagnosis, the Session grid as one table whose phases open in place). The
phase's Watch row is labelled "Red flags"; the Aim row has the three token chips. Standard course shows only on a template whose
category is not gynae, facial or men's (`phTpxStdOk`). The old Skeleton | Detailed editor (`phTpMgrEditHtml`, its band, tiles and
grid, the `data-tp-mgr-view` switch) is gone; its shared pieces (`phTpMgrSetField` and the other `phTpMgr*` write helpers, the
rhythm, Sessions, Recipe and Therapies fields, `phTpMgrRailHtml`) are the full-page editor's own.

## Cycle & IVF
**IVF | Off switch (2026-11-21, her picks):** `phIvfOn(rec, name)` (after `PH_CYCLE_CUT_AGE`): `rec.ivfOn` true / false = her tap
(`[data-pres-ivf]`, the `.ph-pd-seg.ph-pd-ivf` beside F / M on Patient details, only once sex is F or M); unset = on with an IVF
round, an IVF plan or a Fertility complaint, a man also with `phPartnerOf` or `phSaRows`; a woman `PH_IVF_CUT_AGE` (55) and over off;
a man off. Off hides: the `ivf` section (so Her file's IVF history / Semen analysis row and the Fertility & cycle group), the Care
team's IVF clinic row (and `phCareTeamWords(rec, name)`'s clinic), `phVsumHtml`'s transfer chip, Last scan, SA and IUI lines, Today's
IVF work (`rec.ivfOn === false` only) and, on a new intake link, `prefill.noIvf` (intake.html hides `#ttcQ` and `#ivfQ`, does not
ask for the IVF answer and sends no `ivfCycles`). Nothing saved is touched.

**Cycle page space saving (2026-11-21, her 8 picks, option C):** on the Calendar tab `phCycPageHtml` passes
`{ flat, noD1, cpPage: true, head: phCpHeadHtml(rec, name, true) }` to `phCycleSignPopHtml`: `head` (the dates as `.cp-hdb`, no big
CD) rides on the card's head line (`phCycDayHeadHtml`'s 6th argument); `cpPage` folds Period (`perFold`: phase not Period and nothing
of the group logged; `phCycPerOpen` = the "name|day"s she opened, `phCycPerJust` = the one just opened, rows rise once; the title is
`button.ph-cs-gfold[data-cyc-perfold]`); her 2026-12-01 pick ("feels slow ... fits without scrolling") extends this same fold to
**Between periods** and **PMS & mood** too, own keys in the same Set (`perKey+":btw"` / `+":pms"`), each gated to `cpPage` the same
way Period is -- Between periods clears on a BBT reading, LH, Other or Discharge; PMS & mood clears on any pick (`pmsOn.length`) --
so a bleeding day (Period open, un-foldable) no longer also forces the other two groups open full height. Draws PMS & mood as ONE
`.ph-ck-chips.seg.ph-cs-pmsf` (phCsFit folds it into even rows and
keeps its pictures: steps [2,3,4,6] rows, never bare) and hands back the Note + Fang Bing Ren strip as `opts.foot` (`.cp-dayft`, drawn
under the month). Days 44px. Other callers (Today's visit) pass no `cpPage` and keep the old card (no fold on any of the three).

**The Cycle page** = three tabs, a "Today is day [ ]" finder, a Day 1 chip, PMS on every day, a **Menopause**
chip (sets `rec.cycleOn = false`; the Change of life card has "Tracking a cycle again?") [Cycle PAGE redesign]. Its calendar is
the Fertility-Friend-style calendar + BBT chart (`phCycFFHtml`), the one cycle view everywhere. **Two halves** (her 2026-11-03
picks on the Cycle page mocks, canvas 1HUfAZbcfH7vCoSuK65UFS [Cycle page: two halves]): the tab row (tabs, the finder, the Day 1
chip of the card's day, Pregnant? with its popover under it) and the pane sit on the Fast block's light band (one shared band
rule, `.cp-band`). On the Calendar tab a LEFT white box holds the head (`phCpHeadHtml`: "CD 4" + Fertile · Ovulation · Period,
each with its colour mark; late = the days late + the last period) and the day card ALWAYS (today until she taps a day); a RIGHT
white box holds the chart (`phCycDgHtml`: the hormone curves, a drawing, over a labelled phase bar sized by days, the date under
each day (the CD row under it went 2026-11-19: the calendar says each day's CD), a gold line on the card's day that glides on a tap; the wheel, lining and follicle are gone) and ONE month (this month
until she moves it; every day a whole block: period red by flow, follicular white with a hairline, fertile pale teal, ovulation teal, luteal pale
grey (her 2026-11-19 pick C; hormone lines grey, progesterone darker, LH teal; the band and boxes white),
the next cycle drawn from her latest cycle's shape, only the next period paler; CD on every day; today gold-ringed, the card's day
teal-ringed). Temperature and Past cycles: the head + their pane in one white box. When the page first shows (`phCpFirstSight`,
`.in`; never on a repaint) the halves rise, the curves wipe in, the blocks grow, the line drops, the days come in as a wave and
today's ring pulses twice. The sentence (`phCpSentence`) stays on Today's visit and the profile's cycle panel. The card asks in
three groups under capitals headings (her pick 3; no numbers, no joining line; the same card on Today's visit, where the Day 1
chip heads Period): **Period** (Flow, Colour, Clots = Size Small / Large + Amount A few / Many, `clotSz` / `clotAmt`, read via
`phCycClots`; Pain No / Yes, `painYN`, Yes opens How bad + Pain type in place), **Between periods** (BBT, LH, Other, Discharge),
**PMS & mood** (Mood · Gut · Body + Note). **How bad takes a range and
Pain type takes several** (her 2026-10-31 picks): tap 4, then 6 = 4–6 (`painLo` 4, `painN` 6, filled 4 to 6); a tap on a range
is one score again; the same score again or 0 clears. The top of a range counts wherever one number is needed (the chart peak,
the 4+ painful rule, the pain word). `feels` is a word for one type, a list for two or more; every reader goes through
`phCycFeels`, every pain number shown through `phCycPainTxt` ("4–6"). **Its look** (her 2026-10-28
"Combine" pick): one label column, every joined bar filling its line (a bar too long folds into an even joined grid, `phCsFit`),
each option with its picture beside the word (Flow, Colour and Clots the picture alone, the word in its hover title, the pick
read out at the row's end, her "icon without words for flow color clots"; in a half 400-480px wide the labels keep their column), the usual ring alone (a key
in the head), How bad a 0–10 bar, BBT and its time as tinted fields, Fang Bing Ren a band at the foot [Cycle day card: lined up,
pictures, rail]. **No Fang Bing Ren side column on the Cycle page** (her 2026-10-28 "the last column is not needed":
`phPfwSideWanted` leaves out "cycle"; Ren, Medical history, Usual period, Pain, Supplements and Blood tests keep it).
**No Usual period card** (her pick, 2026-10-24):
the footer asks the length once (stepper, or shortest–longest range when Irregular); a **Usually** line is worked out from her
logged periods (`phCycUsual`; her old answers until two are logged) [Cycle page loses the Usual period card]. The Care Plan shows
a slim cycle bar that never folds. **A man never tracks a cycle**; `PH_CYCLE_CUT_AGE` is 48.

**Period pain is ONE read** (her picks): `phCycPeriodPain` = each period's worst day (0-10) from the Cycle page; the Compass
"Periods: painful" row, the Bing (latest period) and Ren (2 of last 3) pre-fills and the Usually line read it [Period pain: one
read from the Cycle page]. The cycle-day popover is built by ONE function, `phCycFacts`. BBT: `rec.cycleSigns[dateKey].temp`, a
typed value beats a phone reading; the coverline uses up to 6 pre-ovulation readings. **Two Flow/Pain concepts stay separate**: a
whole-PERIOD intensity (`PH_CYCLE_FLOW`/`PH_CYCLE_PAIN`, period-start day only) vs a PER-DAY value
(`PH_CYCLE_DAYFLOW`/`PH_CYCLE_DAYPAIN`). "Cervical mucus" shows as **Discharge**; the key stays `cm`. **Ovulation, Blood test, Past cycles add row** (her 2026-12-04 picks; BUILD-NOTES "Cycle: ovulation by blood and discharge"; LIVE 20261204-201100): `phCycFacts` dates ovulation by LH+, else the last egg-white day, else the calendar, and a progesterone of 30+ in the cycle confirms it (`ovSrc`, `ovConf`; a sign tapped on the Ovulation row, `rec.cycleOvSrc`, wins); the head line names the sign ("~26 Nov · Discharge", "26 Nov · Blood ✓"); the Calendar tab day log has the Ovulation row (first of Between periods) and a **Blood test** flowsheet (E2 · P4 · LH · FSH · AMH · PRL · hCG, the Past cycles table look, values = Tests results that day); results are dots on the hormone drawing; the month ticks a confirmed ovulation and rings a blood-test day; Past cycles has an add row on top (date + About, length, days bled, Add; within 14 days of another start refused).

**IVF history** shows for every woman. **Since her 2026-12-04 it is an Exam page, "IVF", under Cycle** (`PH_VK_ORDER`, `PH_VK_PROF`, grp "exam", a sometimes page that never counts), and the Transfer box has a **Beta** date (the transfer's `pregTestDate`, the same field the result's test date uses; set while awaiting it makes the result due). The Complaints table reads this page for its IVF and History rows (`phCxIvfRowsHtml`; since her 2026-12-04 "Rows A" four aligned columns with small labels). **Since her 2026-12-04 pick "IVF A" the page is one chart sheet** (`.ph-ivc`, the Treat chart's bands): 1 Care team (Clinic · Specialist through `[data-pres-care]`, Partner) · 2 Current round (the rail, then Collection · Transfer · Beta rows, the same doors) · 3 Earlier rounds (a line each; a tap opens it under Edit rounds) · 4 More (Edit rounds · Frozen bank · Semen analysis · IUI & cancelled · One egg). **Since her 2026-12-04 "the top 3 rows can be merged into 1"** the counts row, the "IVF history" fold bar and 1 Care team's head are one row: 1 Care team on the left, the counts (egg collections · frozen left · transfers, their words on hover; `presBandHtml("ivf", name, "", false, true)` in `phIvfCareHtml`) on the right. The page never folds shut (`.ph-ivf-fold.ph-ivf-pg`, no margin or padding of its own; `rec.ivfHistOpen` is no longer read); a man's Semen analysis page is as it was. The two boxes below are how it was before. **Since her 2026-11-20 pick A it leads with this round:** the rail (each step a door to its box) over two boxes, Egg collection (a whole day, the counts) and Transfer (Fresh | Frozen, a whole day with a "~ estimate" tick, embryo day, embryos, outcome; a fresh transfer with no day, or only an estimate, is pre-filled 5 days after the collection, ticked; `phIvfNowHtml`, one write door `phIvfNowSet`, a plan-linked round through `phIvfDatesSet`); under them one folded line each: All rounds · Frozen bank · Partner · semen analysis · IUI & cancelled rounds · One egg through the lab (`phIvfSecsHtml`). The four quick-log buttons (Scan check-in, Retrieval day, Transfer day, Results call) left the page. Older words in this paragraph: **it opens on its first action** (her 2026-10-31 pick): the fold open and the round this plan is on (else the latest dated one) open until she closes them (`phIvfOpenIdsOf`; her closes stick on `rec.ivfOpenIds`; the page's own fold, `phIvfFoldOpen` / `rec.ivfHistOpen`, went on 2026-12-04), with nothing logged the fold shows "+ Egg collection"; scans live on `row.scans[]` of the linked round (a RECORD ONLY, never
moves a phase); scan bloods show in Blood tests; embryo accounting is always DERIVED; the Timeline reads IVF history, unlinked
rounds included [IVF history redesign; Fertility timeline: real sync with IVF history]. Starting an IVF Protocol plan opens its
questionnaire; milestone dates are written BEFORE the start-phase cascade runs. A positive hCG cascades an IVF plan to "Early
Pregnancy" once, on first transition only. `whenEst`/`dateEst` flags mark estimates; absent = confirmed. **Animated + drawn (her
picks):** a workflow rail for her current round (`phIvfRailHtml`; a step is done once it or anything after it is typed); "one egg
through the lab" (`phIvfEggHtml`, CSS loop, tap a day to start there); a round reads first (`phIvfStripHtml`: lab-stage drawing,
count, % from the stage before, blasts against fertilised, a dot per egg/embryo, tap a number for − / +; a blank count's − does
nothing), with date / clinic / egg freeze / delete / "typed" behind the ✎; the bank is straws (`phIvfFrozenBankHtml`); a transfer
reads first with the uterus drawing + Transfer → blood hCG → 6–7 wk scan (`phIvfTransferViewHtml`), its fields behind its ✎ (open
by themselves while it has no date); **The 6–7 wk scan** (her 8 picks, 2026-11-02): the card's 3rd step is a door to the scan line under the test's row (date + heartbeat · no heartbeat · twins as one chip bar; `t.hbDate` / `t.hbSeen`, written only by the transfer field handler and its chips; Pregnant — ongoing pre-fills today + heartbeat, a loss reads no heartbeat unless she picked); an undated ongoing reads "heartbeat · date to add"; the embryo beats once per open; every page reads the scan through `phIvfHbOf` (this round) / `phIvfHbScan` (latest), only on a positive pregnancy; scans drawn as ovaries (`phIvfScanDrawHtml`, counts only). Drawings = the `ivc-*` sprite
symbols. No "+ transfer from these eggs": Use ▸ and "+ Transfer" stay.

## Dispense, Refill & To Order
The Treat › Herbs header has no Fang Bing Ren button (her 2026-12-18 yes); Fang Bing Ren is under Diagnosis.
- **The Poooli printer (2026-11-28, BUILD-NOTES "Poooli labels"; LIVE with this publish; not yet printed on paper):**
  the browser prints straight to her Poooli over Bluetooth (Web Serial, no print window; the button and bar show only where
  `navigator.serial` exists). **Patient label (her rules, keep them):** a joined **Label printer | Poooli** bar on the label block,
  each opened prescription starts on her printer for the clinic: the label printer (Brother) at
  CBD, the Poooli at Lotus and Acupreg; a tap on the other lasts while that prescription is open (`phPkSwap`). On the
  Poooli it is **three boxes side by side** (her ask: "make 3 columns organise the layout for me"; commit only, NOT live), **lying along
  plain 57 mm paper**, about 13.4 cm; **her sizes, for her square refill bottle** (her word: "make all 4cm wide each", `PH_PK_COL`): all
  three 480 dots with 60 between. **1 reads like the label on her bottle:** the heading bold (`presLabelHeadFor()`, its clinic follows
  the dispense), a space, Patient (bold), Formula Objective, the herbs one a line, Total, Dosage and take days (bold). **2** the dosage
  again at the top, large (her word: "repeat the dosage in the second column at the top"; broken after "Dosage:" and the amount's comma,
  up to 1.35 times the box's words, take days under it), then the first two parts of her instructions (a part ends at a blank line):
  how to take it, then what the herbs must not be taken with (her word: "put the herbs reaction under the how to take"); a line between
  each. **Email per clinic** (her pick "Yes, per clinic"; commit only, NOT live): Settings › Prescriptions › Label text has **CBD email**,
  **Lotus email** and **Acupreg email** (`PHARMACY.labelEmails` `cbd` / `pp` / `ac`, her own entries, never in the code); the address on
  her instructions' Email line is swapped for the dispense's clinic (`presLabelWarnFor`, `presDispShelf`) on both the Poooli and the
  label-printer label; an empty one keeps what the instructions say.
  **3** the other parts, and pinned to the foot under a line Date (no time), Use
  Before and **Price** (her word: "find a place in 3rd column to put price too"). "Price:" is the one word added. Bold: her `**marks**`,
  the heading, **the words before a colon** (her word: "bold all words before colon"), and the Patient, Dosage and Take lines. **Each box
  takes its own largest words** (`phPkPatientFlat`, `phPkPatientBoxes`, `phPkFits`; at most 40 dots); **only the herb lines shrink** so
  each keeps its grams on its line (under 16 dots one wraps); a short line in box 2 stays one line; an address alone is set smaller; **no
  box widens**; nothing is cut. Boxes 1.7 mm inside both edges of the print head; 95 % darkness, regular words outlined. **Herb name labels:** her 15 and 30 mm rolls are **stickers on 57 mm paper** (that tall, with gaps). Print label
  in a stock row's ⋮ menu, the shelf lid menu, the one-clinic stock row (Label chip) and the herb edit panel opens a Herb label card:
  the name straight across one sticker, a **30 mm | 15 mm** bar, a **Whole | Halves** bar (Halves: the name on each half with a dashed
  line to cut along, for a lid), Print label. **Lining up (2026-11-28):** a **− Gap n mm +** bar (the space
  between two stickers, quarter millimetres, kept per roll on this device, `lcm-pk-gap3-15` / `-30` (a gap saved under an older key is not read); until set: 7.4 mm on the 15 mm roll (measured), 4.5 mm on the 30 (not measured); **the printer's feed command runs `PH_PK_STEPS` 8.5 a mm**, so the 15 mm roll takes 63 steps (fitted to her prints 2026-11-28; a long run not yet checked), turned into steps only in `phPkBytes`; a half sticker keeps a nearly-fitting name on one line and 2.5 mm clear above and below) and a
  **▲ Move ▼** bar (higher / lower for the next print only; higher feeds on to that place on the next sticker, `phPkLead`).
  Stickers print at 95 % darkness and the small name has a thin outline (`PH_PK_THICK`). **Print labels** beside Table | Shelf ticks
  several herbs (the clinic's shelf at Lotus and Acupreg) and the
  same card prints them all, in halves with a **Same herb | Two herbs** bar; each herb is named under the stickers and its ✕ takes it off the labels and unticks it (two rows, then they scroll).
  **Its picture while it prints** (her 2026-11-29 "Use pooli as the abimation for pooli printing"; commit only, NOT live): once the
  printer answers, `phPkAnim` draws her Poooli at the foot of the screen, above the toast (mint green sleeve, white face, round button,
  half-dome light, lime strap), and **the label really being sent** feeds up out of the top slot (`phPkAnimPaper`: the patient label
  lengthwise, or up to six stickers on their backing). One 0.6 s move, gone after about 2.5 s; none if the printer does not answer
  (taken away if the print fails), none under reduced motion. The label printer keeps its own picture (`presPrintAnim`).
- **synth22 2026-11-25 (her picks; mocks `mock-herb-label-2026-11-25.html`, `mock-label-printer-2026-11-25.html`):** **whole grams** on a
  patient's prescription: `presCalcNumbers` rounds each herb (a half up, never under 1 g; a formula's recipe keeps its grams) and returns
  the rounded sum as `gp`; the bag, Lasts, price, stock taken, the herb table's In stock column (`presBagG`), the label, Log and Copy for
  Cliniko all read it. **The label** is her 62 mm label (`presLabelSheetHtml`, a Label | Text bar): box 2 = from "Patient:" (patient to
  dosage), box 1 = the lines before it (date, price, Use Before), split from the one Settings template (`presLabelBoxes`); a tap on a
  box or its chip (Copy date · Copy prescription) copies that box alone. Her heading and warnings are her own words in Settings › Label
  text (`PHARMACY.labelHead` / `labelWarn`), never in the code; the screen and the paper are ONE picture of her
  Brother label (her 2026-11-29 / 11-30 layout, BUILD-NOTES "The label, her Brother layout"): box 2 left, the heading, box 1 and her
  instructions right, each box fitted to its words. **Dispense** copies box 2, plays her label printer (`presPrintAnim`, 0.6 s, her pick; off under reduced motion), then
  prints the whole label in Arial through the browser's Print (`presLabelPrint`, her "Label Printer"), onto her Brother's fixed 62 mm-wide continuous
  roll: the two boxes sit side by side as on screen, then the whole sheet is rotated 90 degrees onto the printed strip (2026-11-30 "i need to read it
  horizontally"), so she reads it by turning the strip on its side; the page's own length is cut to the label's own measured width, never a guess. Over
  150 g the bag splits into 200 g-bottle labels (her 2026-11-30 pick, "Label: over 150 g, a label for every 200 g bottle"), each its own rotated page
  (`.ph-lbl-pg`). **A weighing popup on Dispense** (2026-11-30, `presDispenseFillPopup`): the moment she presses Dispense, a small named window opens
  with the same herb list and grams as the label's box 2 (never a second set of numbers), for her to keep open at the shelf while she weighs. **Print
  label** (2026-11-26, `data-pres-print`, beside Copy date / Copy prescription) prints the label on screen the same way and changes nothing: no stock, log or pending state; its Date and Use Before are the screen's (now). Today's steps are picture tiles (`.ph-dose-today.pic`, `phDosePic`): Calculate ·
  Dispense · Log · More, until logged.
- **The dispensing bench (2026-11-29, her "1, prescription design. 2 confirm prescription and print. 3 fill and dispense", "build it";
  then "turn this printer on the side, put it at the bottom of the screen, divide the screen into 2", "Yes, build it"; BUILD-NOTES
  "Dispensing bench" and "...the printer on its side along the foot"):** on a computer (the `.ph-dsp-fit` page, herbs on) the Dispense
  step is `.ph-bench3`: two halves, **1 Prescription** (Dosage & price with + Insight on its title row, the herb table) | **3 Fill and
  dispense** (her shelf with only this prescription's bottles from the dispense's clinic shelf, "n g of N" under each, a red dot when
  short; her Koda bottle on a scale whose display counts up to the bag, its layers the herbs' shares, `presBnFillPaint`, beside Today:
  Dispensing for, Calculate · Dispense · Log · More, two by two from 901 to 1399px; then Copy for Cliniko, Visit history), and across the foot **2 Confirm and print**
  (Label | Text, the printer bar, Copy label, Print label; her Brother QL-810W on its side, the 62 mm label feeding right and reading
  upright, a box still copies, `presBnPrinterHtml` + `presLabelSheetHtml`; then Bag · Lasts · Total, `presDoseStripHtml`). A long label
  is drawn smaller (not under .85), then the band grows (`presBnFitLabel`). The printer stays at the foot and each half scrolls by itself
  from 1180px wide and 740px tall; smaller, the page scrolls as one. The label feeds, the bottles lift and the bottle fills once when the
  prescription opens and after a dispense (`presBnAnim` = id + lastDispensedAt), never on a keystroke; none under reduced motion.
  How it works is gone from Dispense (her "i dont use it"). The phone and 641-900px keep their layout. LIVE 20261129-145200 (the two-by-two tiles: LIVE 20261129-154700).
- **The bench looks like a hospital pharmacy (2026-11-29, her "can you mock a medical dispensing theme ?", "Build A"; BUILD-NOTES
  "Hospital pharmacy bench"; LIVE 20261129-161800):** CSS "THE BENCH AS A HOSPITAL PHARMACY" (from 901px, `.ph-bench3` only): Dosage &
  price is a medication chart (teal head with ℞ `.ph-bn-rx`, ruled rows, a tinted label column); the bottles stand in a white lit
  cabinet (`.ph-bn-led`, a medical cross `.ph-bn-cross` in the page colour, a steel ledge under every row, no `.ph-shelf-board`), the
  grams on barcode shelf tickets (more than 5 bottles = `.many`, one-line tickets); her bottle and scale and her printer stand on a
  steel counter, tiles behind the printer (the Poooli view too). Controls, order and printing unchanged.
- **The bench is tiled (2026-11-29, her "make it less busy", "make the label width print length appropriate", "do a better job tesselating
  things", "ok build" on pick D; BUILD-NOTES "Tiled bench"; mocks/mock-dispense-tiled-2026-11-29.html and mock-dispense-tiled-long-2026-11-29.html):**
  CSS "THE BENCH, TILED" (after the hospital block, `.ph-bench3`, from 901px). **1 Prescription** is a band across the top: Dosage & price
  (340-380px) | the herbs, the money one line under them (Bag · Lasts · Total, cost and profit on its hover; the strip moved out of station 2).
  Past six herbs, with 470px of room, the herb table is split into two tables side by side (`presRefreshIngTable` moves the second half of
  the rows, each herb with its fix row; the plan row above both, the total under both; the − + steps rest there). Under it, the same height,
  **2 Confirm and print** (one picker Label printer · Poooli · Text, `presBnPickHtml`, in place of the two joined bars; Copy label, Print label;
  the label drawn at its real 100 x 62 mm, 4px a mm, 3.4px in under 1060px of room: the label picture scaled to the strip, `presBnFitLabel`) and **3 Fill and dispense** (the cabinet, her bottle, then
  Dispense · Log · ⋯ on one row (2026-12-01: the outer Copy for Cliniko button removed, duplicated the
  Treat-step action; Calculate shows here only while not yet logged); the clinic bar in the head; Calculate
  and Visit history in ⋯ (2026-12-01: Patient letter · Copy label · Merge into another patient removed from
  this menu, her "copy label is redundant... i dont need to send patient letter or merge" -- Calculate /
  Visit history / Schedule / Delete keep their own conditions, menu stays a dropdown); Today's title, the
  stock bar, the To make tag and the matched line are not shown). The "Last dispensed ..." quiet line + its
  View detail, that used to sit above this block, is gone the same day (her "i dont need to see what was
  last dispensed... i will look at dispense history"). A weigh tap (Weighed / Tick all) now repaints only
  this bench (`presBnWeighRepaint`), not the whole Confirm-and-print block, so the page no longer jumps on
  every tap. Under 1400px of room 2 and 3 stack, each the full width (2026-12-03, her "the dispensing row/shelf doesnt need to be
  narrow when theres visual space"; it was 900px, which left her laptop's cabinet about 470px beside the label); under 720px dosage
  and herbs stack. The bench fills the whole card, under the Dispense row too; past six herbs the weighed list comes in two halves
  side by side (one list under 720px of room); two labels that do not fit side by side take a row more and the printer band grows
  to hold them; in the two-column herb table the × has its own 32px. BUILD-NOTES "Dispense: room for the shelf".
  The page scrolls as one (no fixed bench height). Phone and 641-900px unchanged.
- **3 Fill and dispense's weighing bench says where she is (2026-12-01, her "i can't see the consistency of the workflow, or go back";
  BUILD-NOTES "Dispense bench: where am I, and can I go back"):** the bench itself is the Formula Refill weighing widget, unchanged
  (`phRfcBenchHtml`, her "I want it exactly like in the refill page"). Its Dispense-only footer (`presBnFillPaint`, the `.b2` wrapper)
  now opens with a quiet "n of m weighed" count before Weighed/Tick all; a done bottle on the shelf was always tappable again (undo),
  just invisibly so — its hover title and aria-label now say "tap to undo". Nothing about the shelf's SVG, colours, pour animation or
  the Refill page itself changed.
- **Ingredients first on a phone, under 901px (2026-11-30, her "trouble adding herbs in and removing"; BUILD-NOTES "Ingredients first on
  a phone"):** the two stacked columns used to keep their own order -- Dosage & price, the printed label and the Today card (col 1), THEN
  Ingredients (col 2) -- over 1200px of scroll before the herb search box or a row's ✕. Ingredients now draws first, right under the chart
  head; Dosage & price, the label and Today follow it, same as before. Desktop (901px+, the tiled bench) is unchanged.
- **The visit chart heading is one line on a computer (2026-11-29, her "i like b but can you make it more terse and in one line
  instead?", "Yes, all steps"; BUILD-NOTES "One-line visit heading"; LIVE 20261129-154700):** from 901px `.ph-chd.ph-vhd`
  (`presChartHeadHtml`) = step number · step name · on Treat › Herbs the prescriptions (`presHeadRxHtml`: Older ▾, one joined bar
  `.ph-rxbar` "15 Nov ✓ | 29 Nov | +", Schedule, ⋯) · kind of visit · herbs answer · Visit n (· cycle Day). The "Visit chart" line,
  the part name, the date and the dark `.ph-dsp-band` are gone there (plan, phase and cycle phase = the hover on "Visit";
  `presDispenseHeadHtml` returns "" when `presHeadRxOn`). More than 3 prescriptions: the newest two (the open one always among
  them), every one under Older ▾. `presHeadFit` (after paint, `presChartSync`, resize) narrows in steps until it is one line: chips
  lose pictures, only the open prescription stays on the bar (All ▾), Schedule with no date = picture, "Herbs:" dropped and Day
  under Visit, a long kind cut with "…", and last two tidy lines (`.two`); what a later step made unnecessary comes back, and it
  fits again when the heading's width changes or a font arrives. Opening a prescription from the bar, Older or the phone
  band stays on Herbs. The phone, 641-900px and her record without a chart sheet keep the old head and band.
- **Schedule on the band (2026-11-21):** `presSchedBtnHtml(t)` before the + (from 901px on a visit chart it is a chip in the heading, after the prescription bar; phone: `.ph-pres-menu-sch` in the band's ⋯). `presSchedStart(rxId, forceForm)`
  opens `#phSchedSheet` (`schedSheet` = { rx, view: "form" | "list" }), painted by `schedSheetPaint()` at the top of every
  `renderPharmacy()` (the form's own taps all re-render through it); a form error (`phFlash`) shows inside the sheet, a save closes it
  with the one toast ("✓ Scheduled for 5 Dec — name"). While the sheet shows the form, the page's `#schedForm` stays empty (one copy of
  its ids); while it lists an entry, the page's queue leaves that prescription's rows out. Esc or ✕ closes it. The form and the queue
  rows take THE LOOK in both places (inputs / selects 32px · 6px · 13px, Schedule it / Cancel 13px, the row's stage button and ✕ 32px).
Dispense always opens the full script (her "No, keep the friction"). **Three numbered steps**: 1 Calculate, 2 Dispense & copy
label (calculates first when needed), 3 Log; Log is always its own tap, never automatic. The Total line always shows grams · days
· cost · profit. Desktop (≥901px): the one-screen `.ph-dsp-fit` layout, supply-by-days chips (7/10/14/21/28), one Blood-moving
caution line (`.ph-dsp-caution`), the "Plan formula" pour-in, and (since 2026-11-29) the dispensing bench above, its stations in place of the two columns; every herb with
no inner scroll, the label in full under it, the right column the one scroller (her pick) [Dispense: the script moved into the
right column]. No book circle on a herb row (her 2026-11-20 "i dont need this book icon in prescription page. only in the
inventory"): How it's used lives in the herb's Inventory drawer and Guide › Herbs [How a herb is used]. **The green head names the formula her herbs make** (her synth22 2026-11-17, `phRxFmlHeadHtml`): the classics (`PH_HU_SRC`) and her own formulas, up to one herb missing, a stand-in counting (`PH_RX_STANDIN`), two formulas joined named both, then what differs ("+ Fu Ling − Da Zao"); the name opens its Guide card; worked out when drawn, never stored [The formula her herbs make]. **The per-herb shelf → after bar is the herb table's In stock column** (checked 2026-11-02, at 1440 and 375; the OPEN line that called it not built was stale): "50 → 20 g" with a bar whose fill is the share of the shelf left after this bag (`presIngStockCellCore`; green; gold once it lands at or under the low line; red "short N g" when the bag takes more than the shelf holds, "out" at zero), eased in place on every grams / dose change (`presIngStockRefresh`). Grams follow the herb total, and a manual Grams figure survives
Log [Dispense: Log silently discarded a manual Grams figure]. A substitute picker includes stopped/phasing-out herbs when stock
allows.

**Formula refill** (since step 4 of her 2026-12-23 plan: opened from the more menu's "Formula refill" line; its old doors open
Inventory on Formulas, `phFmlSet`, where a formula's row opens the panel with Make) is one card grammar across To make / Below the line / Snoozed / All recipes. One list at every width (a phone
stacks each row: tick, jar, name + grams, then its week chips); To make is banded by week (Overdue / This week / Next
week / Later / No week yet), a short row with "Fix short ▾". "When" is WEEKS ("Wk 39"; overdue = "last week" in amber, sorted first); Plan ▾ = This
week / Next week / Pick a week. The date popover is mounted globally; no `window.prompt()` anywhere; its footers are chips
(Clear · More weeks; under the Not now label, Snooze 1 week · Take off the list). Week tiles (Overdue / This
week / Next week, tap filters); the header primary is the gold "+ Plan a formula" (search sheet; each formula's weeks one joined
bar, This week filled). No hint line under the tabs; an empty tab says two words ("Nothing snoozed"; All recipes with none:
"No recipes" + a "+ New recipe" chip) [Formula refill page audit].
**One line per formula, its facts beside the list (her picks) [Formula refill: one line, facts beside]:** a row = tick (Below the
line, All recipes) · jar (filled to the stock line) · name (plain text, wraps) with grams · 12 weekly bars + patients · next
booking ("Today · 2 booked", the patients in the hover) · its step (Wk + Make on To make; This week | Next week | ▾ elsewhere) ·
Recipe. Ticks plan many at once from a dark bar at the foot (This week | Next week | ▾ pick a week, Clear; one Undo). Below the
line lists "Dispensed in 12 weeks" first (soonest booking first) and folds the rest to one line. A row tap opens ONE panel beside
the list (above it on a card under 860 px, a phone included): **1 Use** (12 weeks of grams, bars grow once per formula) · **2
Who's on it** (patient · their plan in its family colour · last given · next booking; a row opens the profile) · **3 Treating**
(the plan families as one bar) · **4 Batch** (last made, how long a batch lasts at this rate, herbs on the shelf, Jar + Recipe).
**Make weighs in that panel** as the bench's own weighing rows (`refWeighRowsHtml`): tick · herb · grams · what the scale reads,
ring, jar 0 → N g, the bowl count, tick all, Not now, Finish (the jar fills, the row glows); Finish = the same `phDispenseGate` →
`refMakeCommit` save, then "Made today" with Undo. **The grams in "Weigh [140] g of …" are a field** (her "how do i choose how
much to make? sometimes i make 150 or 300 or 275", 2026-10-29; `phRfcMkGrams`): typing re-weighs the rows in place, the ticks
start over, leaving the field keeps it as the plan's batch (`h.refillBatch`, cleared by Finish); a batch that is not a whole
multiple of the recipe splits into whole grams adding up to exactly the batch (`phRfcMkNums`), and Finish deducts those grams
[Formula refill: choose how much to make]. **Make now** (her 2026-11-18 "i just need to make it now"): a solid Make now button beside the plan chips on every row of Below the line and All recipes opens this same weighing list with no plan (`phRfcMkOpen(id, grams, true)`); the weigh header also has a batches field beside the grams (grams = batches x the recipe total, each follows the other, `data-rfc-mk-b`), and the footer says "N herbs short" with Order short (`phRfcOrder`). **Plan ahead** (header, her 2026-11-18 "calculate x quantity so i can project if i need to make an order"): a side panel listing every formula with a recipe, grams typed for each (with its batches beside), then one list of every herb they need together against its shelf, short ones first, and Order all short (`phRfcAheadOpen`, `phRfcAheadCalc`; view state only). A planned formula **leaves by itself** when its stock went UP after planning
(`h.refillQty` stamped at planning; older plans: week passed + above its line), with Undo. All of it is read from the dispense
log, the plans and the bookings (`phFormulaUse`, 12 weeks, Break bookings left out, "(X)" name tags merged); nothing new is
stored. Motion off under reduced motion. Dispense's In stock cell says "To make · Wk N" for a planned formula jar
(`presIngToMakeHtml`).
**The bench, 2026-11-25 (her "build and push live" on `mock-formula-refill-2026-11-25.html`, with PA TCM's supplier bottles from her photos):**
the weighing panel is her dispensing space: the formula's name with its grams and batches fields and Not now on one line; ONE wall shelf of
the formula's own bottles (`phBtSvg`: her supplier's real bottle by `phBtKind` (Koda, GMP, Jingshen, Evergreen; KPC and the rest keep their
lid colour on a plain bottle), the herb's name on the label, the granules filling it to the shelf grams of a 100 g bottle, "×N" past 100 g, a
red line under the herb's low line; Koda's green is the photo's #2E8452); the next herb lifted with a teal plank; the scale on a bench top
with the next herb's name and grams beside it and "Jar a → b g" once; Weighed (or Enter, `phRfcWeighNext`) = the lid lifts, the bottle
tips and pours (0.9 s, once), then lies down with its lid facing her (`phBtLieSvg`, her pick); the level is the open bottle (grams − 100 × (N − 1))
with ×N from 2 bottles; red only at or under the shelf's low line, never while phasing out; the Shelf view's Koda lid is the same #2E8452; Buttons carry her real things (Gmail, her Messages bubble, Cliniko, her Koda dispense bottle, the label, the lab sheet, the supplier carton, the intake clipboard; BUILD-NOTES "Her real things on the buttons"); the CBD and Lotus Shelf views end with a Pills row (Black Pearl pills, `PHARMACY.pills`, counted in boxes of 200 since 2026-12-05 (stored in pills; `phPillBoxes`), red at 1 box or none (`phPillLowB`; her own line `lowB`), only pills with a count on that shelf shown, the rest in "+ Pill"; the same pills are rows in the Inventory list since 2026-12-05 (a clinic's table: a Pills group after Herbs; the CBD / All grid: a Pills group at the top of page 1, `phPillInvGridRows`), with a box's Buy price (`p.buy`) and Sell price (`p.price`), a row opening the pill's sheet; each shelf its own count, never mixed (her 2026-11-28 "there is a pill drawer for lotus", "lotus and cbd stock are separate"): CBD's on the product, Lotus's in `p.at.pp`, the name, colours, supplier and box price shared; Acupreg keeps no pills; a box opens its prescription sheet, which names the shelf; from a patient's prescription the boxes counted on the shelf it is dispensed from (`presDispShelf`) sit under the herbs and a Dispense is one entry on that patient's record, `products` on the log entry; a box under its low line also shows where a low herb does, at its own clinic (her 2026-12-04): the Dashboard's stock (Lotus All / Low / Empty, CBD All / To order / Empty with its plan line, the phone tables too) and To order (Running low under a "Black Pearl pills" band, To order under its supplier in boxes, Arrived = +200 pills a box with Undo), one write door `phPillOrd`, rows `phPillRows`, the state on the shelf's count (`ord`, `ordd`, `ordq`, `arr`); a box with no count is one not kept there and never reads low); Finish, Order short and Tick all at the foot.
The ring, the counts line, the jar/bowl strip, the Weigh next box and the herb table are gone (the shelf is the list). While weighing, the
page drops its generic 1072px one-column cap and widens with the window up to the refill page's own older 1400px ceiling
(`#phRefillWrap .ph-widget`, her 2026-08-26 "this wide, no wider"; her 2026-12-01 "the width needs to be at max" — the bench is
two panes, not one reading column) [Formula refill page audit]; inside that the panel takes the wider share (`min(620px, 56%)`)
and the list's rows stay one line. Each short herb is its own chip in the head, name + grams short (`Da Zao · 40 g short`), beside
one Order short button (her 2026-12-01 "i need an option to add herbs to order e.g. da zao seems not enough"); the week tiles
are gone (the week groups say it).
**Recipes:** New formula recipe sits in ⋯ and opens as a side sheet (#refPresPanel), never inside the card; there the editor
always stacks (Make refill, then the ingredients at full width; her "i cant edit the formula at all": two columns split inside the
640px sheet). Every row with a recipe ends in a "Recipe" button (pencil icon, `phRfcRecipeBtn`, `data-pres-open`) opening that
recipe's herbs and grams in the same side sheet (her "how do i edit recipes?") [Formula refill: a Recipe button on every row].
In that sheet Grams and Name are fields and Type a dropdown, ⋯ is an icon circle beside the one solid Make refill, Label preview
and Edit as a plain list are chips, the code column is 80px (the phone folds it away, as Dispense does), and the match line says
"✓ all N ingredients matched" only [Formula refill page audit].

**Order: one next step a row (her 2026-12-23 plan, step 3; the Cliniko Products layout of 2026-11-02 under it).** A full-width
filter (code, pinyin, name, supplier), then ONE list at a time under joined tabs with their counts, at every clinic: **Low** ·
**On list** · **Ordered** · **Arrived** (foot line: Last 14 days, + n older, Clear, which takes herbs, boxes and bottles in one
tap); **Snoozed** at CBD and All while one is; at All also the older Acupreg and Lotus tabs. A supplier's head (chip or name · n
items · the day on Ordered and Arrived when its rows share it · $sum on On list and Ordered · ONE button: + Order all, Copy, All
arrived; the last two only on a head with more than one row, and All arrived only for what is Ordered) over its rows: jar + code
+ name (opens the one panel) · Stock (bar + grams / low line) · Order ("2 × 100g · $16.50"; − n + and the size chip on an Ordered
row in the wide table) · ONE button (+ Order, Ordered, Arrived; an arrived row none). Black Pearl boxes under their supplier (its
sum and Copy too), then Bottles (empty bottles, `PHARMACY.emptyBt[clinic].o`, one write `phEbOrd`) follow the herbs on each step.
**Copy is the order**: what is still to order turns Ordered once the copy landed (one toast, Undo; a blocked copy marks nothing);
the more menu's **Copy ordered** copies what is Ordered again and changes nothing. Sums and the email's Total read one price rule
(`phOrdLinePrice`: her bottle price, else the supplier's). **Total** under On list only. Supplier, bottle size, price, Snooze,
Take off, Back, an arrival's grams and day (CBD) and Undo are the one panel's Order (Edit / Done; a typed number is checked
before it is written, a typed day is saved as she leaves its box); opened from Arrived the panel shows that arrival however old.
The head = **Add item** (solid) with Mark all arrived (the whole list, ordered or not: her 2026-11-02 pick) in the more menu. A
herb that changes tab flies into it and that tab's count lights gold. The table draws in a wide window; beside the docked panel
and on a phone a row is two lines. No column sorting. **Its look:** every button in the list is the plain chip box (red line and
words only at zero), status tags that never tap, striped rows, numbers right. **The top bar's Order count** is `phOrdListN` (on
the list, not yet ordered: herbs, boxes, bottles); the other counts of the list (Dashboard, Stock statistics, Mark all arrived)
read `phOnOrderList`, so a snoozed item not yet ordered is left out everywhere, as on the page [To order page audit]. Until 2026-11-19 the Dashboard's Order/Refill cards were TWO PLAIN LISTS,
empty first then fewest days of cover; a Refill row also shows the formula's next booking (her pick); a long name wraps on both.
Under Order these, See all and To order share one line; from 641 to 900px both cards keep the computer's 14px inner edge, so the
caption band's words line up with the rows [Dashboard page audit, second pass].
**The Dashboard is ONE table (her 2026-11-19 picks, LIVE when she says "push live"):** `phDashTHtml` reads Urgent stock
(`phDashUrgentItems`, a jar not counted in 3 weeks left out), the refill list (`phDashRefillList`) and every herb at zero / low
(`phHerbStatusKey`) into one list, each herb once (`phDashTRows`): empty first, then fewest days of cover (`phDashCover`), a
snoozed one last, then A-Z. Next is Order for a bought jar and Refill for one made here (`phMadeInHouse`), with its state
(`phDashTWord`: Order · planned, Ordered, Refill · Wk 48, Snoozed). A tap on a row opens its Plan line (`phDashTPlanHtml`, view
state `phDashT.plan`): the same `data-ph-order-*` / `data-ph-refill-*` writes the Plan ▾ menus make, Make it now, Made [g] ✓ for a
jar made here (`phBatchMade`), Edit (the edit drawer); a write closes it. The tool row (`phDashToolsHtml`): the search (repaints the
table only), All · To order · To refill · Empty (a segment at 0 hides unless picked), Count formulas (the Formula count grid, drawn
above the tool row while open) and Count herbs (Stocktake), each hidden on a phone while that count is a Do next row (2026-12-04). Going out today (`phDashMustGoToday`) is a band on top of the table
under All with no search, each a row (a tap = Prepare, or Fix and its address line). End of day is the bar's one action from 4 pm
(`PH_TOPBAR_ACTIONS.dashboard`). A phone draws Herb · Left · Next. The Urgent stock card, the two cards and the count lines are
no longer drawn (their functions stay for the phone's old paths and history).
**From 641px the Dashboard is ONE room, at every clinic** (not drawn since the Dashboard in one place, 2026-12-06; its builders `phDashRoomHtml`, `phRoomHtml`, `phRmStockClin` and their helpers were removed 2026-12-25, step 6 of her 2026-12-23 plan; this paragraph is the record of what it was) (her 2026-11-26 "i want to be able to fit everything on dashboard page into the bench animation", "apply this to all locations. dashboard is fast and easy to see", her pick "One at a time"; `phDashRoomHtml(sc)` wraps `phRoomHtml`; BUILD-NOTES "The whole Dashboard in the room"): the band, then the room in the clinic's materials. Wall top = the stock shelf: CBD's table above as bottles with a paper tag (left · days, Next), the tool row's search and filters at its head, a tap opens the Plan line under the shelf, 20 then "+ n" (`phRmStockCbd`; on All a formula already on the work line is not drawn twice); Acupreg / Lotus = their low herbs, grams + level + %, Order or On order, a bottle tap opens the edit drawer (`phRmStockClin`). The stocktake clipboard sits at the right with the scheduled stocktakes (`phStkNext`). Its chips say **Formulas** and **Herbs** only (the count and last date in the hover; her 2026-11-28 "just formulas") and read the picked clinic: Formulas opens that clinic's own formula count above the room (Acupreg / Lotus save to that shelf and its own history through the one clinic-count door `phClinCountWrite`, the Stocktake page's too). Wall lower = the work line, only the formulas to make (CBD and All; `phRmJobs`); a tap picks one (view state `phRmJob`). **The pickup cabinet** (her 2026-12-05 pick "B · Two-week cabinet"; `phRmCabHtml`; LIVE 20261205-224100; BUILD-NOTES "Dispensary: apothecary top + pickup cabinet"): under the wall, on the bench's wood, two weeks of cubbies from today, a day each (serif day and date, today red, an empty day hatched); every clinic's cabinet holds all three clinics' pickups (her "show all 3 locations"; `phNxRows(true)`, Do next itself still shows the picked clinic's), each a kraft label (postage grey) in its day with its clinic's colour dot and the first name (the full name and clinic its hover); the page's own clinic's first job is picked by default; the slip names the clinic when it is not the page's; one past its day sits in today's, red; anything later is one Later line (bag, name, date). A tap picks the job; beside the cabinet its card: the recipe card with Make, or the slip (`phRmSlipHtml`: herbs and grams, "n to weigh · n checks", the clinic only at All) with Prepare / Resume, then a supplier's phone and pad when an order is due. The Prepare panel opens under the cabinet. The bench (its scale, spoon, brush and bin) is gone, and so is Acupreg's table picture: Acupreg keeps its glass cabinet, then the same cabinet and card. Dispensed today = struck lines under it. Do next, the tool row, the shelves and the clinic table are not drawn beside it. The phone (640 and under) keeps the table and list above; a clinic's phone Dashboard starts with the cabinet's days that have bags (a bag a line: name, time; Later under them; a tap opens its Prepare panel under the cabinet), then one line a herb (name · grams · level bar · Order); its Going out list at the foot is gone. **Acupreg: the glass cabinet** (her 2026-11-27; `.rmd-ac.ac-t`, `phRmAcPothos`, `phRmAcFit`): the stock sits in a white-framed glass cabinet drawn face-on with a pothos along its top (a single herb = a green cap facing out with its pinyin and code, a formula its bottle; the glass over it never takes a tap). Under 924px across the room scales down as one picture.
Picking a supplier pulls in that supplier's recorded price.
**Side panel (her 2026-11-18 "yes, build mock"; since 2026-12-23 it is the one panel, `phPnl`, and the older panel's builder was removed 2026-12-25, step 6):** tap a herb on To order, Running low, Arrived or Snoozed and a panel opens beside the list like Formula refill's (`phOsSide`): 1 Stock (jar, bar, grams, low line), 2 Used by (the formulas whose recipe holds the herb, A-Z, grams a batch), 3 Order (the bottle stepper, size chip, price field, supplier; a Running low herb gets Add to order), Edit and Close in its head. The To order row is one line: herb, stock, "2 x 100g · $16.50", status, Ordered + Arrived + the dots; the table is 5 columns, so it keeps drawing beside the panel until the card is under 640px; the phone puts the panel above the list. The name no longer opens the edit form (Edit in the panel and the dots do). Each supplier block is one pale block, Arrived the one solid act. **Formula refill To make is a table** from 861px of list: Formula · In jar · Lasts · Booked · Wk + Make · Recipe under a capitals head (`.ph-rfc-colhead`, `.jg`, `.ls`; the sub line and the 12-week bars give way there; narrower, the old row stays).
**A formula she makes is priced by its recipe** (her 2026-10-31 pick "Its recipe, always"): a made-in-house jar
(`phMadeInHouse`) with a recipe takes the recipe's herb cost over its grams, rounded up to 10c (`refRecipeCostPerG`), whatever
supplier is active. Inventory's Cost $/g and Bottle $ (that price × the pack, not typed) carry a quiet "recipe" tag; the hover
reads "140 g · 11 herbs · $26.88 → $0.20/g". Live: `phRecipePricesSync` runs 1.2 s after any save and after every pull, only
while the copy is fresh (`__lcmSyncFresh`). A jar several recipes point at follows the one made last; a recipe with an unpriced
herb leaves the jar's own price. Dispense reads $/g, so patient prices follow from then on; past dispenses keep theirs.

**Stock truth (her picks; LIVE, 81514da3):** every number the app trusts has a date (`phJarTrustMap`: counted, made or
received). A made-in-house formula on the Dashboard's **Urgent stock** reads `Made [g] ✓ · Weigh`: the grams pre-fill with the
recipe's batch, ✓ = `phBatchMade`, the same write as Formula refill's Finish (herbs out, jar up, one refill entry, Undo); Weigh
opens the weighing panel. A **higher Stock number typed in Inventory** on a made-in-house jar asks "Made N g?" (Yes = a batch;
"Just a count" = a count); a lower number is a quiet count. A made-in-house formula not counted, made or received in 21 days
leaves Empty / Low for one line, "N formulas not counted in 3 weeks · Count". **Count** opens the **Formula count** grid on the
Dashboard (formula jars with a number, in use; code · name · the app's number → the change · a scale field; Done = one
stocktake record + a log line per changed jar, one Undo). Count lines under Urgent stock: "Formula count · N jars · last <date>"
once a week has passed (hidden while the 3-week line shows) and "Herbs last counted <date> · Count herbs" after 6 weeks.
A row in Urgent stock opens the edit drawer; the name is plain text.

**Twin jars and batch makers (her 2026-11-01 data-check picks; BUILD-NOTES "Data check"):** Inventory's ⋯ shows "Twin jars · n" while a supplier code sits on two jars (`phTwinPairs`); the sheet lists each pair with the keeper by rule (not stopped, then stock on it, then the latest dispense) and Merge moves the twin's grams, its history (`herbId` / `targetId` in the log, stocktakes, price reviews, an open count) and its name (`h.aka`, read by `findHerbByName`) onto the keeper, with Undo in the one toast and one `herb-merge` log line. Stock movements' Source column reads the maker of every batch (`phRefillMaker`: the entry's own source, else the jar's, else In house; the three make paths record it from now); the CSV carries it too.
**Inventory (her pick "Lean table, the row opens the rest"; one table since her 2026-12-23 plan, step 4):** Name · From · Stock
("grams / its low line", both typed in place) · ⋮ at CBD; a clinic's own table is the same three columns with no ⋮. Above it: Search,
the kind bar All | Formulas | Herbs | Pills (`phInvKindPaint`), the status bar Zero | Low | Count first (a clinic's filters its own
shelf: `phClinPass`). A row's name cell carries Can make / Short n and its order tag (`phInvTags`). Pills and empty bottles are rows
in one last group, "Pills and bottles" (`phInvPb`), and open the one panel. Origin, Bottle $ and Level wait in Columns
(`PH_INV_ONE_REST`). The more menu: Stocktake, Add herb, Select, Print labels, Low numbers, Overstock, Status, Stopped herbs,
In house, HH herbs, Columns, Shelf view, Count history, Twin jars. Move stock is on the panel's Details line. **Each row washed by its active supplier** (her 2026-11-20 words: Koda faded green, GMP lighter green, KPC faded yellow,
Evergreen faded orange, made in house white; any other supplier or none keeps the old look; `phInvSupRowCls`, the edit boxes a
lighter shade of the row; phone rows too); the row opens the edit drawer, the name is plain text; the other columns wait in Columns (`PH_INV_LEAN_HIDDEN`; her
saved set was moved once by `phMigrateInvLean`). The ⋮ menu holds Add to order. A Bottle $ worked out from $/g is plain
faint figures in its field. **The edit drawer** (`#phHerbForm`; her 2026-11-01 audit): Essentials (Formula source only for a
formula), Suppliers & pricing and Notes folded, Clinical reference, How it's used (a single herb only: `phHerbUseFill`, the Guide's Herbs card), Stock history ("No movements" + Adjust stock); one label
look, no lines, tint fields, 32px controls and section heads, Kind one joined bar; what a field means sits in its hover, never in its label.
**The toolbar** (second pass, BUILD-NOTES "Inventory page audit, second pass"): Status ▾ and Columns ▾ are white dropdowns, picked
or not; Columns hides up to 900px (compact rows ignore it) and Status hides in the sheet (the status strip does it); the count,
Select and Stocktake (the Button) keep a line of their own; the select bar's actions are the Button, Clear a chip, no line. From
it, app-wide: menu rows (`.ph-rp-mi`, the row ⋮ and the head's ⋯) 32px / 6px (28px on the phone), the sheet ✕ a 32px circle. **Suppliers:** a row opens its herb list; each
row ends in **Review prices** (Price review on that supplier); Price review is no longer in the sidebar. **A store with nothing counted yet**
(every qty null: a brand-new row, or a fresh profile on the built-in list, which is her live inventory baked 2026-11-01 as `PH_HERB_SEED`,
stock null) opens Inventory with no status filter (`phStatusStart`); one counted jar brings the everyday default back.

**Week pages (her 2026-11-02 audit) [Week pages audit]:** Dispense history and Stock movements' cards (up to 1400px) are white on
the page tone with no outline; their dates are tint fields, × a 32px circle with the red line, + a 32px circle; Stock movements'
rows are 36px and its date range the dropdown. Stock statistics: dates are fields, Usage period the dropdown; the value band and
the six months ("6-month trend" since 2026-12-04) say each fact once (meanings in hover titles, the profit tiles too). The 6-month trend is the month-bar chart in HTML (`phMoBarsHtml`, 2026-12-09): a month's sale is one bar, profit (green) on the herb cost (pale teal), the restock cost a teal bar beside it, a loss red, a light $ scale, no figure on a bar (the table holds them; a month's hover too). Shelf value (2026-12-09) is ONE table: each group's You paid carries a bar of its share of the value (the % on its hover), a low or empty count a red dot; the strip is two tiles, In the pharmacy and To order (2026-12-09: What you paid and Would sell for left it, and Made in <month>, the 6-month trend's row for this month) (the Whole pharmacy row says them; the retail basis is the Sells for hover). Usage (2026-12-09): tabs Dispensed · Used (the meaning on the hover; Used reads "3 months"); its four lists have no # column (the order is the rank), the name takes half the row (one line), All n is the app's chip; a phone hides the bars. Profit report (2026-12-09): five tiles (Sales · n sold, Herb cost, Profit · margin, Restock cost, Net, each cost or result with its colour dot) and ONE flow bar under them, the sales split into herb cost, restock cost and Net (a restock or cost past the sales or profit runs on in red; `phPfFlowHtml`); no net-per-month chart (the 6-month trend draws those months) and no Total row in By month (the tiles are the totals). Suppliers: label-look heads, the count once,
From codes on its head line, Add supplier the bar's button (2026-12-04). Empty states: "No forms waiting", "None missing" / "No patients", "No match" / "Nothing dispensed".
App-wide: the last column's drag grip stays inside its table (the "wider than the screen" note shows only on a table that really
scrolls); a hidden `.ph-load-btn` stays hidden.
**Relocation (her 2026-11-02 "fix the relocation taps") [Relocation taps]:** its four dialogs are white cards in the middle (a
sheet on the phone); Cancel a chip, Save the one solid; Edit the move, Open the full list, more details and names are chips;
list ⋯ and row ⋮ circles; the row and dialog fields tint; the notices filters and How they did joined bars; Print / Export the
Button.

**One list look on every page (her 2026-11-19 audit, CSS "ONE LIST LOOK"):** the computer bar = main action + ⋯ (`phTopbarActionSet`:
`shown` = actions marked `keep`); Inventory's seven tiles and Stock movements' range tiles are joined bars (`phShellStripHtml`, `.ph-shell-fbar`,
the same `data-ph-inv-tile` / `data-ph-log-tile` taps; 0-count segments hidden unless picked; "2 distinct patients" as words); Inventory's
Twin jars, Formula refill's New formula recipe · Plan ahead · Refill history · Print making sheet, and To order's Mark all arrived are in
the ⋯; one table head (pale tint, teal 10.5px capitals) on Inventory, Stock statistics, Dispense history, Suppliers, To order and the
Stock movements sheet; Dispense history's table in the white card, its × 18px; ⋮ × ✎ on Inventory, Stock movements, Dispense history and
Suppliers rows show on hover / focus (a touch screen keeps them); Suppliers' own "Add a supplier" hides (the bar's button clicks it);
Photos' search first. Kept: Dispense history and Stock movements keep the search on the title line (her 2026-11-08 "merge these lines
into one"); Dispense history and Stock statistics keep their count tiles (they count, they don't filter); the Dashboard and the Guide.
**Patient profile on a computer is one table (her 2026-11-19 "make this view more simple", pick "one table, i dont need fang bing ren
cycle prescription columns"):** `plTableHtml` inside `renderPresList` (over 900px): `.ph-plt`, the white card; columns Patient (600) ·
Age (`phAgeOf` + sex) · Last (`phRelShort`, a red dot when not seen 6+ months, the full date on hover) · Booked (today's times) · Grams;
the four bands are its group rows (`tr.grp`, a 32px fold circle, `data-ph-pl-collapse`; "Show n more", `data-ph-pl-more`); a found
finding is a row under its patient (`tr.sx`). A row carries `data-pres-row-open` AND `data-pres-open`, so a tap or Enter opens the
patient through the one `presOpen` path (a drag or a text selection still does not). Select ticks rows as before (the tick in the
Patient cell). The filters are ONE joined bar (`.ph-pl-fbar.ph-tng2-seg`, `data-pres-filter`; All · Today · Drafts · Not seen 6+ mo ·
No history, the count in each) moved after the search; no tiles; Schedule is a 32px calendar circle ("Schedule a dispense" on hover);
the search gives way to 220px and the row keeps 76px for Select, so the tool row is one line at 1220 with the sidebar open. The bar:
+ New patient alone, the other four actions in its ⋯ (`PH_TOPBAR_ACTIONS` `more: true`). The phone (640px and under) and 641–900px are
unchanged. The paragraph below is the list before it.
**Patient profile list on a computer (her audit: "make it more space saving make it cleaner") [Patient profile list audit]:** the
five tiles are the filters (tap again = all; "No history" only while anyone has none), no Filters button or chip row; "Schedule"
sits in the toolbar while nothing is scheduled (the quiet line hides); no list head line unless searching ("N match ..."); bands
carry sprite icons; a row says each fact once ("never" / the amber date carry not-dispensed and not-seen-6-months, in their
hover), short condition names (2 then +N), one 18px pill look, 44px rows. Her 9/4 bones stay: fold bands, timeline rows, the two
round buttons. The phone keeps its chips and Scheduled line.

- **An "+ Add-on" herb (2026-11-30, BUILD-NOTES "Dispense: an '+ Add-on' herb, riding in this bag only"):** beside "+ Add"
  in the Ingredients editor, **"+ Add-on"** adds a herb (single, ambiguous-match or a recipe pour-in, the same resolution
  chain as "+ Add") that rides in THIS dispense only, under a quiet **"ADD-ON · THIS DISPENSE ONLY"** band in the same herb
  table (teal tint, one combined total, her pick "b" over an inline tag); no second Supply/duration control (it shares the
  formula's own). Counts in grams, price, stock and the label like any other herb; once Save & log commits, it drops off
  `t.ingredients` by itself (kept on the log entry, `entry.addOnDropped`) so the next refill is back to the base formula, and
  `phReverseEntry` restores it on any undo (toast, History, Log delete).

- **Two formulas in one go (2026-12-08, BUILD-NOTES "Script herbs: two formulas, the grams split for her"):** "WDT + ZZHPT"
  in the herb box (the total in the grams box) adds both, split by their recipe totals (5 : 2; "WDT 2 + ZZHPT 1" sets the
  parts), each as its ready-made jar when this shelf holds enough, else its recipe's herbs scaled to its share; the list shows
  the split as one Combined row before she adds (`presComboPlan`, `presPickAddCombo`).

- **The weigh card opens in its own window (2026-11-30, BUILD-NOTES "Formula Refill: the dispensing shelf, expanded to a
  popup window"):** an **"⤢ Expand"** beside "Not now" on the weigh card opens a real, separate window (`phRfcPopOpen`,
  940×920, zoomed larger) she can carry to a second screen while weighing — never a same-page overlay. It mirrors the SAME
  weighing state as the main panel through the existing tap/finish/close functions (never a second copy of the logic), stays
  in sync whichever side she taps (`phRfcPopRefresh`), and closes itself when the weighing session ends.

## Stock per clinic: CBD · Acupreg · Lotus (never mixed)
- **Shelves:** `h.qty` = CBD, `h.qtyAC` = Acupreg, `h.qtyPP` = Lotus (`PH_SHELVES`; undefined = not kept there; `qtyACUnw` /
  `qtyPPUnw` = kept, not weighed yet). The clinic switch on every Herbs & stock page (`phClinicRowHtml`, `phClinicNow`) picks the shelf
  that page reads and writes; All clinics shows the three side by side.
- **The top and one table look** (her 2026-12-04 synth22, "Build as shown"; PAGE-LOOKS "Herbs & stock"; BUILD-NOTES "Herbs & stock
  slim top + one look"; the ℞ mark and cream labels her 2026-12-05 pick "A · Apothecary labels", LIVE 20261205-224100): from 641px the title is the
  clinic's mark and a ℞ label, the pages and clinics cream apothecary labels (the picked one red), "All clinics" reads "All"; a page with no
  counts row (the Dashboard) is one line (its date the ℞ mark's and Day end's hover words), from 1220px wide the clinics join the pages on row 1, so a page with only counts (Stock statistics) is one line too
  and a page with filters or its own head (Inventory, Dispense history, Stock movements) keeps them on row 2 (her 2026-12-09 "Yes, one row");
  under 1220 the others keep two rows (title · pages · buttons; clinics · counts · words) in the clinic's colours; every table
  the same head band, rows, 32px number boxes and the unit in each cell; Koda / GMP one chip (`phSupChip`). A clinic's Stocktake has
  Save counts on its "Count today" head line (`data-clin-count-save` reads the section's counts); Formula refill has no clinic tag at any clinic
  (the red clinic label says it; 2026-12-05); Suppliers' From codes is on its head line, Add supplier the bar's button.
- **The dispensing chart look** (her 2026-12-05 synth22, pick "1 · Tidy room"; BUILD-NOTES "Dispensing chart look", LIVE 20261205-232800): the Dashboard
  keeps its shelves; from 641px the CBD jars spread over the whole shelf, every tag whole. A jar's refill strip is one cream label (brass
  double rule): its name on a line, then one row of 32px buttons of one or two words (Made [g] ✓ Made joined, Make now, This week, Next
  week, Pick week, Snooze 1 week, Edit; an order: Order today, Pick date, No date). Do next's small lines are a few words (one name
  "+N"; a pickup: herbs · grams, its clinic only at All). **Formula refill** (from 901px): formula · **× box** · grams · ⓘ · Cancel ·
  Make refill on one line; the × box (`#refMult` in `#refMultWrap`, `renderRefMultiplier`) and the grams field write each other
  (`refGrams` is the one value; × 2.5 = 2.5 × the recipe; a figure past the stock turns red, its hover names the herb that runs out);
  the "Use × N" fix stays; the pinned sentence bar (`#refBar`) hides and its buttons move up (`phRefActsUp` into `#refActs`); the
  strip is a cream label (abbreviation · grams · herbs · cost · whole-gram tick; the recipe size is the table's Total line); cream
  small-capital table head; herb names 18px; after a make, "✓ Refill made · +N g · N herbs out" (bottle $/g on hover) and a 32px
  Undo. The phone keeps its bench bar and weighing view.
- A herb a clinic does not keep counts 0 in its warnings (`phQtyOn`, `phNotKept`): "not here" in the booking's prep list, "not
  stocked here" in the scheduled weigh list (2026-11-28, LIVE).
- **Dispense:** `presDispShelf()` = the clinic picked on the prescription, else the patient's booking today, else their last visit's clinic (`phPatientShelf`, her 2026-12-11), else the weekday. A herb
  that clinic does not keep stops it ("Not stocked at …"). The not-enough-stock box shows that shelf's grams and offers substitutes kept
  there (`phDispQ`). The log entry carries the clinic (`entry.shelf` / `deducted[].shelf`; Black Pearl pills `products[].shelf`).
- **Old parts removed (her 2026-12-23 plan, step 6, 2026-12-25):** code and styles that no door reached: the older Dashboard builders (room, urgent stock, order queue, action strip, quick buttons), the older Order card parts (card dots, side panel, stage bar), the Empty bottles strip and its listeners, the Dispense history page's painters (its id lands on History), the hidden Show select, the add-several chips, and 337 one-line style rules whose classes are drawn nowhere. Nothing she can open changed; every Herbs and stock view measured the same before and after.
- **History (her 2026-12-23 plan, step 5):** the Stock movements page is named History (tab id `log`), with one joined bar All | Dispensed | Made | Counted | Arrived | Moved (`PH_LOG_KINDS`). Dispense history has no page of its own: its id `dispenses` lands on History · Dispensed, where each line shows the price beside the patient; a patient file's log link lands there with the name in the search. The one panel's History door lists one item's lines by id (`phLogHerbId`; typing in the search clears it). Inventory's Count history line opens History · Counted on a laptop (the website keeps the Stocktake page). An imported line with no id has no date button, no menu and no delete. "Now" is a true figure only on a count.
- **Stock movements:** each entry is one clinic's (`phLogShelf`), a move is both clinics' (`phLogOn`). A clinic's deliveries (To order
  Arrived and Add, `phShelfArrive`), counts (clipboard and Stocktake, `phClinCountWrite`), typed numbers (Inventory cell, the herb's edit
  form: `phShelfSet`; a typed CBD number logs too) and Move (kind `move`, `from` / `to`) each write a line. Delete, and the Undo of a
  delete, go through `phEntryStock`: grams, batch, move, pills and empty bottle on the same shelf; a delivery, count or move that first
  put a herb on a clinic takes it off again.
- **Figures:** CBD's cover days, overstock, usage boards, refill use / last made and "counted" dates read CBD entries only; Stock
  statistics and a herb's history read the picked clinic's.
- **Formula refill at a clinic:** the bench's stock, batch ceiling, Plan ahead and Order read and write that clinic (`phRefStock`,
  `phRefillOrderShorts`). The refill plan itself is CBD's.
- Twin-jar merge keeps each clinic's grams and orders. A pickup's clinic is read the way its dispense will (`phNxRows`).

## Lotus open and close (the Lotus Dashboard; 2026-11-28)
- **When:** the Lotus Dashboard only, on a day the Me routine `pa-rt-lotus-open` or `pa-rt-lotus-close` falls (`phLdDay`; a trip pauses
  them, a skipped one has no side). A joined switch **Open n/6 · Dispensary · Close up n/4** heads the room; in Dispensary it sits in the
  stock room's own head row. Default (`phLdView`): Open until its jobs are done or Close up's start; from that start Close up until done;
  otherwise Dispensary. Her tap holds while she stays on the Dashboard.
- **Jobs** = the routine's note, one line a job (`phLdJobs`). A line's words pick the thing in the picture (`phLdKind`: bin, power, fan,
  blind, window, curtain, work space / desk; none = a yellow note on the desk wall). The chip or the thing ticks it, the next job glows,
  Finish all and Undo. Computer: one picture fitted to the screen's height (`phLdFit`); phone: a two-column picture tile a job. The change
  moves once (.2s), a draw never, none under reduced motion.
- **Ticks:** `items[id].jt[day][line words]` = +ms ticked / -ms taken back, 60 days. All lines = the routine's own tick (`phHrDnPut`);
  a tick or clear on Habits & routines or the calendar sets every line; unticking one line clears the routine's tick. Two devices join
  line by line (`phLdMergeJt` in `phMeMerge`, `phLdAhead` in `phMeAhead`).

## The day's clinic (2026-11-20: Saturdays = Lotus Healing Arts)
- `PH_DAY_CLIN0` / `phDayClinMap` / `phDayClin` / `phDayClinShort` / `phDayClinTagHtml` (by `phApptPracTagHtml`); the setting is the
  shared Me row's `hubset.dayClin = {id, v: {weekday: clinic name}, up}`, an input "Saturdays at" beside the Hub rates (empty = off).
- Tags: `phApptPracTagHtml` (own bookings, grid / lists / popups) and `phOthTagHtml(a)` (the other login's) give the day's clinic first.
- Hub: `phHubClin` makes that day ONE clinic (`c.dc`, both logins' bookings, colour `--hub-lot`); Work's tiles add its hours, the key
  its name; `phHubInc` adds `lot` (visits × her prices) + `ln`, Money shows its tile; herbs never on it; a trip's Where reads it.

## Cliniko → LCM (2026-11-20, her pick B + the Heidi ask)
- **The bookmark** (`cliniko-copy.html`, drag "LCM · Copy from Cliniko" to the bookmarks bar): on any Cliniko page of a patient it reads
  `/patients/<id>` (h2 label + its p; the address's spans joined; the mobile line of the phone list), the "Extra information" (Cliniq
  intake: question lines, answers on the lines under), and every treatment note page in a hidden iframe (5 a page, "of N"). Each note:
  date, time, type, practitioner, Chief Complaint / Diagnosis / Herbs / Bilateral points, Medical History / Medications / Supplements /
  Allergies, and Heidi's sections: Signs and Symptoms + Lifestyle lines as [label, words], Tongue / Pulse / Abdomen (+ its temperatures) /
  Visual observations, Treatment Plan. A box top right shows progress, then "Copy for LCM" (`{"lcm":"cliniko-v1", ...}`).
- **The paste** (`phClkParse` → `phClkRow` → `phClkReviewOpen`): Intake review's head "Paste from Cliniko" (clipboard read) or a paste event
  outside a box. `phClkRow` maps it onto the intake row shape: sex from Cliniko's Sex, else its title (Mr / Ms / Mrs / Miss), else the old
  Gender field, never a name; DOB "13 Feb 1965" → ISO; a 9-digit 4xx mobile gets its 0; allergies split drug / food / herb by word lists
  (`PH_CLK_DRUG`, `PH_CLK_FOOD`), the rest a Medication & allergies note; medicines → Taking prescribed medication (+ Blood-thinning by
  `PH_CLK_THIN`), "ceased / stopped" left out; injuries and Medical History items → a history row by `PH_CLK_HX` (female rows not for a
  male) or an Added row tagged Cliniko; supplements → the Supplements page; surgeries (year read) → `rec.surgeries`. The review head reads
  "From Cliniko into <location>"; no Dismiss (Cancel). Apply (`phClkApplyExtra`): surgeries not already there, `rec.clinikoVisits` merged by
  date + time (newest first, 20 kept, only the latest 8 keep s / ex / pl), `rec.cliniko = { host, pid }`, a Cliniko mobile marked as the
  export's (phoneSrc "export").
- **File › Visits** (`vrec`, `phVisitsHubHtml`; her 2026-12-17 "what purpose do they do, if its redundant, merge or fix"): ONE page where there were three (Visits,
  Visit record, Folders), under one joined bar: **By date** (`phVrPageHtml`, the visit record) · **Compare** (`phClkVisitsHtml`, only when the patient has imported
  visits; Cliniko and Zanda (Acupreg) visits in one list since 2026-11-27, a Zanda visit names "Acupreg" over its column, `phZanVisitsPut`; "Cliniko notes" beside the
  bar opens the notes) · **By complaint** (`phFldPageHtml`, the treatment folders). The view she picks stays picked until the app is reopened (`phVisView`). A herbs
  patient's visits table, once also named "Visits", is the part **Progress**. Compare: `.ph-clkg` = a column a visit (date + type in the head), the label column stays put
  while the table scrolls sideways (phone: 92px labels); a row only when a visit holds it; cells clamp to 4 lines (the full words on hover). Older visits as `.ph-clkv`
  one-line rows.

## Patient details & the patient file
A patient's website view (her phone): Complaints, Exam and Diagnosis are not in the rail, the phone step bar or the File group, and Fang Bing Ren does not show on Treat's chart head or diagnosis card (her 2026-12-20 word); the laptop copy keeps all of it, and so does her own Me record on either. `presNavBuild` skips the three steps under `phWebOnly()`; `presHeadRxHtml` and the Treat diagnosis card's acts2 add `!phFastIsMe(name)`.
**More than one number (her 2026-12-17; BUILD-NOTES "More than one number"; NOT live until her "push live"):** `rec.phone` is the main number (texts, lists, matching); `rec.phonesMore` holds the others as typed. All writes go through `phPhonesSet` (no blanks, repeats or the main; two spellings are one number by `phPhoneKey`); ask `phPhoneHeld(rec, v)` before treating a number as new. Details: "+ Number" adds a box under Phone, an emptied box removes it, "Make main" swaps it with Phone. Extras show with Copy on the check-in card, the Messages band, Contact and preferences and the search, and as call buttons in the booking card; texts go to the main one. Intake review and Paste contact offer Keep · Use new · Keep both. A patient merge unions them; the sync merges main and extras as one set (`phPhonesMerge`). A device on an older build can still overwrite the main number on an import, so every device takes the Update before "+ Number" or "Make main" is used.
**A restore is her newest word (her pick 2026-11-08):** a restore stamps the patient records it changes with the time of the restore, and the template, Fang Bing Ren and Guide note edits it changes the same way (`window.__lcmSections.stamp`, called by the file restore and the cloud-history restore), so the merges that go by stamp no longer give the damaged copy back, here or on her other device; the cloud-history restore moves its merge base only once the cloud write succeeded.
**Contact and preferences has a door (her pick 2026-11-08):** the Messages page ends with a Contact and preferences button (`data-ph-journey-open`, the Messages page's own button shape); it opens the page with Don't contact, Lives out of town, Channel, Tone, Known since, Tracks BBT and package counting. `phJourneyOpen` closes the patient page properly (`presPageClose`), so one Back returns.
**The x on a sale in a patient's Dispense history asks first (her pick 2026-11-08):** `phAsk` (danger, cursor on Cancel); the Log page keeps its own two steps and Undo.
**Merge or rename keeps the whole record (audit 2026-11-06):** `phPatientMerge` handles its named stores by their own rules, then `phMergeFillGaps` brings over everything else (a blank takes the other's, two lists combine, nothing on the kept record is overwritten; an opt-out on either spelling stands; the newest period is the current one). The old key is tombstoned in `PHARMACY.deletedPatients` with the stamp of the copy folded in, so it never comes back from the cloud, while a copy edited since (an offline phone) stays as a duplicate rather than being lost; a restore outlives the tombstone. A new name-keyed store still joins `phPatientMerge` by hand.
**Cliniko look on the patient pages (her synth22 picks 2026-11-01, stage 3; on a computer a patient has no band since 2026-11-17, see "No top row" below, the phone keeps it):** the head (`.ph-pres-band`) is the light band of
every page: "Name · age / Page" (`presBandPageSync` reads the rail's lit row), Book appt. (solid) · Text joined
(`.ph-band-bar`), then the camera circle (`.ph-band-cam`, `data-cap-for`: the photo sheet on the phone, the Photos section on a computer; it had dropped out of the band in 8def5014 and came back on her 2026-11-17 "give a camera icon top right row"; the phone keeps search + camera), a Gynae / MSK case as a 3px line under it. The rail keeps her visit order;
Supplements (taking), Blood tests and Appointments carry a cream count badge that rolls in when the number changes.
**The patient rail since 2026-11-21 (her "the system looks so complicated ...", stage 1 of "Simpler navigation"; BUILD-NOTES "Simpler navigation, stage 1"):** 4 numbered steps (1 Came in for / Complaints · 2 Exam · 3 Diagnosis · 4 Treat) and File ›. `presFlowRailHtml` draws one `.ph-flow-step` row per step (`data-nav-step`, carrying the data-* attribute of the part a tap opens) from `presNavBuild(t, f, nextUp)` (a regrouping of `presFlowSteps`; stored in `presNavCur` for the phone's bar, the head's "/ Page" and the profile search); the step's parts are a joined bar `#presPartBar` (first child of `.ph-flow-body`, repainted in place by `presPartBarSync` from `presFlowRailRefreshRun`, sig-skipped). Where the old pages went: Tongue · Pulse · Abdomen · Cycle · IVF (ivf, IVF history, since 2026-12-04) · Pain (msk) · Tests (bloods) · History (medhx) · Photos = Exam; Fang Bing Ren · Similar cases · Diagnosis (patdx) · Summary = Diagnosis; Acupuncture (treatment) · Herbs (dispense stage) · Care Plan · Timeline · Copy for Cliniko = Treat; Patient details · Ren · Usual · Medicines · Checklist · Log · Diet · Photos · Appointments · Visits · Messages · Notes · Progress = File. File is at the top on a first visit or while sex + DOB are missing (Start-here lock), else at the foot. A step opens on its first part not done, else the part she picked this visit (`presNavPick`); `presNavGo(attr)` opens any part by its old attribute (hidden button clicked through the rail's own handlers). The jump search `#presJs` (`presJsHtml`, `presJsResHtml`; words in `PRES_NAV_KW`) sits under the name; hidden in the mini rail. `presFlowSteps` now also runs `presStagePlanAutoOpen` on the profile and dispense stages for a patient with sex + DOB (as the first-visit landing already did), so Exam / Diagnosis / Treat parts exist wherever she is. The phone's drawer is the same rail; its bar says "2 Exam · Tongue" and ‹ › step part by part. Her own record is the old rail until stage 3. **From 1180px the steps and the open step's pages are one column of tabs on the binder's right** (her 2026-11-28 "put both on RHS", "make it so the tabs show underneath 1 2 or 3 accordingly"; CSS "BOTH ON THE RIGHT": each tab carries its place `--o`, `.ph-stps` is `display: contents`, File's pages follow `.ph-stps-cap`, the panel is `overflow: clip` so the column can stick). 641-1179px: the same tabs across the top (CSS "THE STEPS ON THE CHART"). A tab has its number (a tick when done), name, Diagnosis count and Next dot, and the same data-* attribute as its rail row; a patient's rail carries `data-tabs` and hides those rows. The sheet is narrower there, so pages are fitted in the same CSS block and Came in for draws as the table from a 730px card (`phCxCut`; 900 elsewhere). The phone drawer still lists the steps.

**Her own record's rail (her 2026-11-18 "redesign this based on workflow for patients and for me", then 2026-11-21 "less tabs, things in one place", stage 3 of "Simpler navigation"; BUILD-NOTES "Simpler navigation, stage 3"; SAVED, not live until her "push live"):** FOUR places under her name and the jump search, each ONE page with a joined bar of its parts (`presNavBuildMe`, the same `presNavSettle` / `#presPartBar` / `presNavCur` as a patient's, so ‹ › on the phone, the head's "/ Page", the profile search and the Next dot work unchanged): **My day** (Week · Meals · Fitness · Habits & routines · My valley; a tap opens on Meals, `pref`) · **Check myself** (Cycle · Tongue · Pulse · Abdomen · Fang Bing Ren · Diagnosis · Herbs; Cycle is never what the place opens on by itself, `noauto`; Tongue / Pulse / Abdomen show a ✓ when charted today; the gold count of likely patterns sits on the place's row) · **Life** (Work · Money · Home · People · Team · Boundaries · Review · Code · Numbers & Stars · a trip each; a page not in use, `phMeRailFold`, is a quiet chip) · **My file** (Details · Medical history · Ren · Log · Tests · Medicines · Photos · Messages · Appointments · IVF history; Medicines, Tests, Photos, Messages and Appointments are quiet until used). The rows are icon rows (`ic` on the step, no number, no ›); the rail carries `data-nav` like a patient's, so the Fang Bing Ren page's own switch hides (the Check myself bar has Fang Bing Ren and Diagnosis). The foot "Next →" on her pages (`presProfNextBtnHtml`, and `presStageNextBtnHtml("plan")` for Fang Bing Ren / Diagnosis) reads the same bars, skips a quiet chip, and never offers Treatment or Today's visit. Groups: `ME_GRP` in `presAssessSections` (`day`, `mck`, `tm`, `life`, `file`) still sorts the pages; the old group captions and the `data-flow-more` fold row are no longer drawn for her. Her record's Care Plan, Treatment and Dispense are not on its rail.

- **Check myself simplicity (her 2026-11-21; LIVE 20261122-115500):** the Visit table under Tongue, Pulse and Abdomen shows only when an earlier visit exists (`phFvTableHtml`; `.ph-fv:empty` and `.ph-expast:has(> .ph-fv:empty)` hide the wrapper). Tongue: "From your Guide · n" is a closed `<details class="ph-gd-fold" data-gd-fold="tongue">` (state `phGdLnOpen`, a capture-phase `toggle` listener); it only exists when a mark has notes, otherwise the "+ my note" row shows as before; Pulse's block is the "+ my note" alone, unchanged. Abdomen: `phAbdPhotoInner` draws no empty tile (the `.ph-abd3-ph` row keeps its flex layout when no photo box is there). Diagnosis: `presPatBodyHtml` folds two or more "A hint" legend rows into one `button.ph-pat-lg.more[data-pat-hints]` (`ui.hintsOpen`, toggled in `presPatClick` beside `data-pat-keytog`); the empty state reads "Nothing to go on yet."

**Her own record's file pages (My profile simplicity, My file; LIVE 20261122-115500):** all gated on `phFastIsMe(name)`, a patient's page unchanged.
- **Details** (`phPdPageHtml`, `mineFile`): the band is name · age · F / M · IVF | Off · ⋯ · the ring. The ⋯ (`phFileMoreHtml`) holds Paste contact and Send intake link. The Call and Email copy chips are not drawn (the Phone and Email fields are right below). The cards (`.ph-pd.mine .ph-pd-cards`, container query ≥ 640px): Contact top left, Care team under it, Body down the right side across both rows.
- **Medical history**: the Send intake link chip is not drawn on her record (the same action is under Details ⋯); Paste a note, the groups sheet and the scope bar stay.
- **Nothing-noted bar (her 2026-11-22; LIVE 20261122-140500):** `phHxBodyHtml` marks each group `noted` (a Yes / Don't know row, a typed Other row, a group note, the main complaint's group `.rel`, the row just tapped `presHxFreshFlag`, a sweep in flight), `ans` (any row answered) and `un` (rows unasked). When any group is answered and the scope is Full, the groups that are not noted are drawn after the columns, closed, under `.ph-hx-foldhd` (`data-hx-nn`, label "Nothing noted · n groups[ · n still to ask]"). With nothing to fold the old output is returned unchanged (three `.ph-hx-col`); with a fold the columns sit in `.ph-hx-colrow` (flex from 901px) inside `.ph-hx-foldwrap`. View state `phHxFold = { name, open, keys }` (module `let`, beside `presHxScreenName`): the click handler beside `data-hx-markno` toggles it and calls `renderHxScreen()`; `keys` is filled on the first draw after opening, so the bar's groups stay put while she ticks. Same for a patient's page and her own record.

- **Tests** (`phBldTableHtml`): the table lists the markers that have a result (and any she opened); the "results that count" rows with no value only appear while a result column is open (its typing grid and its More picker, `phBldMoreHtml`, are unchanged). Everyone else still sees every counting row.
- **Log** (`presLogBodyHtml`): the filter chips are All plus the kinds she has entries for (the open filter always stays).
- **Medicines** (`phSuppEditorHtml`): with no supplement ticked the supplement table is only its "Other supplement" add line (`.ph-supp-tbl.noh` hides the seven-column head).
- **Appointments** (`presApptHistoryTabHtml`): while she has no active Care Plan the Care Plan column is not drawn (`.ph-appthist.nop`, 3 columns; `plans` empty).
- Photos, Ren, IVF history, Messages: measured and left as found.

**The teal rail (her picks 2026-11-02, rail-mock2 "C · teal band"; BUILD-NOTES "Side rail, teal band"; LIVE build 20261102-131600):** on a computer the rail
(`presFlowRailHtml`) is a 212px band in the panel's colour (teal; crimson on a Gynae Case, navy on MSK: her 2026-11-02 "make the band follow the
case colour", LIVE build 20261102-132900; on a Case band the pale words, dates and "n left" are mixed from the band colour to keep 4.5:1) running the panel's full
height: on a computer who this is and Book appt. · search · photo on top (since 2026-11-17, see "No top row"), "‹" at its foot (`data-flow-mini`: folds it to a 56px strip of icons and circles, each name in its hover;
`lcm-rail-mini`), the numbered steps on one line each, each on its own band a shade deeper than the rail
(a white number circle, a done step's ✓ in it; its pages indented 20px under it; synth22 2026-11-21) and, on her own record, the page rows: each its icon (`PRES_RAIL_ICN`, the same icon the page has on Today's visit),
its name, its count / date / "n left" at the end. The open row is the light tint, no bar (her 2026-11-03 word: no side lines); while a page row is open
its step stays plain (`par`). Every captioned group (Body, Life, File, Fertility & cycle, Log / Clinic) folds on its ▾ head (`data-flow-fold`, `lcm-rail-fold`); the page she is on never hides. Both folds are this
device's. A patient's rail is the 4-step rail above (no icon rows, no ▾ groups); the teal band, the number circles, the lit-step tint, the ‹ fold to 56px icons and the phone drawer are as here. **On a phone** (≤640px; her picks 2026-11-02, phone-rail mock A; BUILD-NOTES "Phone rail") the same rail is a drawer
from the left (300px, the page dimmed behind it; no This visit box since 2026-11-17, Next up is the gold dot there too), opened from one 44px bar at the foot of the head
in the rail's colour: the open page's icon, "group · page ▾" ("Today's visit · Tongue", "Body · Herbs"; `presRailBarHtml` /
`presRailBarSync`), then ‹ › to the page before / after in the rail's order (`presRailStep`). A pick, ‹ Menu or the dimmed page
closes it (`presRailDrw`); the old strip of steps and the boxed tab rows above a page are gone (the tab rows at every width); Next
stays. Patient details' cards have pale-blue heads and
striped field rows, and a right column (`phPdApptsHtml`, ≥1100px; below the cards narrower): Next appointment (2), Book
another, Previous appointments (5) with All n; Open = the booking on the calendar with its card (`phApptDeepLink`). The
Appointments page is one table (When · Type · Care Plan · Open); Supplements' table has the same head row and stripes.
**Medical alert** (her yes 2026-11-01): `rec.alert`, an amber chip after the name on every page of that patient; tap to write
or change it (`phBandAlertEdit`; empty takes it off); the phone shows it but adds from the computer. Medical history's
groups, the question cards (`.ph-pfw-card`), IVF history's fold, the Log and Blood tests' table use the same white card +
pale-blue head + stripes.
**Patient details** (`phPdPageHtml`) = a medical binder, her 2026-11-27 pick "B · Front sheet" (BUILD-NOTES "Patient details = a medical binder"; `.ph-pd-wrap.bnd`, CSS "PATIENT BINDER"): from 641px a teal lever-arch file (name and visits on the spine), one punched sheet with File's tabs as dividers on its top edge, her photo clipped on, the ring a stamp, then two columns (Contact, Care team | Body, the appointments card); an empty one of the seven has a page flag that goes to its box. The phone shows a plain white card with the tinted boxes. The file frames every File page (only Details is redrawn inside it); her own record too. Every **The four visit steps wear the binder too** (her 2026-11-28 "make them as medical charts themed with the binder", pick "A · Chart form"; BUILD-NOTES "Visit steps = binder chart sheets"; `presChartOn`, `presChartHeadHtml`, `presChartSync`, `.ph-flow-body.ph-chart`, `.ph-chart-sheet`): from 641px a patient's Came in for (Complaints), Exam, Diagnosis and Treat sit on a punched sheet with File's spine, lever and holes, the parts as divider tabs (Came in for one tab, its own name), a chart head (the step's number, VISIT CHART over "Step · Part", Patient · Visit · Date), Worth a look and Photos' groups as numbered pale-teal bands, graph paper behind the pulse chart. The sheet is tighter than File's so the visits table and Came in for's table still fit at 1220; File's sheet stands in the same place, so the spine never jumps. Pages inside unchanged; her own record and the phone (head = number + title) keep their look. **The binder wears the clinic's brand colour** (her 2026-11-28 "make the chart colours of files correspond to brand theme colors", picks "Clinic of the visit" and "Brand colour wins"; BUILD-NOTES "Binder in the clinic's brand colour"; `presBndClinic`, `.bnd-cl-cbd / -acupreg / -lotus`): spine, divider tabs, chart head, record ring, rule under the name and the section labels take the colour of the clinic of today's visit (CBD green #2F7A45, Acupreg olive sage #66733A, Lotus red #B02C2E; today's booking first, else today's place, else the app's teal). The Gynae / MSK case colour stays on the rail. Paper white; buttons, fields and chips keep the app's colours. The to-fill flags and their boxes take a pale clinic colour.
control 32px (6px boxes, joined 6px bars, white value boxes): tap to edit in place, age from
DOB, BMI bar, the ring (n of 7: name, sex, DOB, phone, email, height, weight; one box filled counts on its own, `phBodyKnown`), Call / Email chips and, in the hero beside the age, **the consent mark** (`phPdConsentHtml`, her 2026-11-24 "make the consent more visible on the patient page"): consent on file = a 32px chip, a tick and its date (`rec.consent`, from the intake form; a tap opens File › Consent since 2026-12-04 (`phCnpPageHtml`, her "i want a separate consent page with its own patient intake link"; Send link there makes a consent-only link, `intake.html?c=1`, signed straight onto the file; it opened a card sheet before, her 2026-11-24 "yes build it"): Yes / No for each treatment, who signed (and "Signed as Parent or guardian"), the date, the signature she drew and the consent wording she read folded under one chip (`PH_CONSENT_WORDS`, version 1 = the intake form's text, `data-voice-skip`); from 2026-11-24 the intake form cannot be sent without a signature drawn with a finger, a pen or a mouse (`intake.html` `sigInit`, sent as `history.consent.sig = { w, h, d }`, a short SVG path checked by `phConsentSig` before it is kept or drawn; an earlier consent shows the typed name only)); what she declined = a red-dot tag after it ("No Cupping"); none on file = a red-dot "No consent" tag (not on her own record, nor a past patient). **Past patients count as consented** (her 2026-11-27 "make it a rule that al past patients have consented and new ones are hte ones that require consent"; BUILD-NOTES "Past patients count as consented"): a booking, logged visit or herb sale dated before 2026-11-27 (`phPfPastPt`, `PH_CONSENT_FROM`; read on draw, no consent written) passes the sex + consent lock, shows no red tag, reads "Past patient" on the Start-here card and counts on the Visit record's check row; a new patient still needs the signed intake form, or signs in clinic. **Consent signed in clinic** (her 2026-11-28 "add a consent page to have him sign in clinic", pick "B · Read left, sign right"; BUILD-NOTES "Consent signed in clinic"; commit only, NOT live until her "push live"): while a new patient has no consent, a "Sign in clinic" chip sits beside Send intake link (`presPfSendBtnHtml`, `phCnsNeed`); it opens a full-screen cover the patient holds (`#phCnSign`, `phCnsOpen`; a brand-teal clipboard with a steel clip and a white sheet; from 900px the words scroll on the left and the signing sits on the right; on a phone the plain white page): `PH_CONSENT_WORDS[1]` word for word, Yes / No for Acupuncture, Chinese herbal medicine and Cupping, the read tick, Full name, the guardian tick and a finger signature (the intake form's own 320 x 150 path, so `phConsentSig` accepts it). A missing part gets a red ring and nothing is saved; ✕ or Esc closes without saving. Saved as `rec.consent` with `src: "clinic"` through `phConsentWrite`, the one door the intake apply uses too (the old consent goes to `consentHistory`, the last 10); the consent card's Date reads "28 Nov 2026 · In clinic". **A pasted signature** (her 2026-12-04 "give option to paste image of signature"; BUILD-NOTES "Consent: paste a signature picture"; LIVE 20261204-152600): the cover's Clear · Paste bar (and Ctrl+V, also on File › Consent outside a box) turns a picture of a signature into the same 320 x 150 path, one short line a row of ink (`phCnsPasteImg`); saved with `src: "paste"` (Date "· Pasted") and no wording version. **A locked page says what is missing** (`phPfNeed`: "Add sex and consent first", or the one that is missing; BUILD-NOTES "Locked pages ask for sex and consent"); Tongue, Pulse, Abdomen, Pain, the Guide's chart and the landing on the visit use the same gate, never the date of birth [Patient details =
hero + 2 cards]. **On her own record the Body card carries her body photos** (her 2026-11-19 picks B + C of
`mocks/body-card-photos-mock-2026-11-19.html`; BUILD-NOTES "Body card photos"; `phBpc*`, `.ph-bpc`): a view bar (Front · Back · Left ·
Right · Arms, Side only while she holds one) and Show / Cover; the first photo of that view beside the newest, with the kg and fat change
and the weeks between; under them a column a day, newest first (an empty Today square = the camera with the pose guide), 6 across and
older a scroll, each with the kg and fat read within 7 days (`phBpcVal`); a tap on a day puts it on the left, a tap on a photo opens the
Meals › Body big view. Covered each time the page opens, a first tap uncovers. It reads `phMbtPhs` and her Body readings and repaints with
them (`phBpcPaint` from `phMbtPaint` and `phBodyRefresh`). **The extras live where they are read** (`phPdOnFileHtml`; BUILD-NOTES "Patient details extras"): the partner
on IVF history's head, the addresses in a booking's Delivery step (Save to her file · ✎ · ×), the health fund and rebate in
Compose's rebate list (the old note in the fund cell's hover); the page shows one grey **On file** line under the cards only
when one is stored, each part a door to where it is kept. A returning patient's Sex / DOB / Phone /
Email turn amber once changed this visit. **Came in for** shows on Today's visit (since 2026-11-19 in three parts: Main complaint · Also came in for · Signs to check, BUILD-NOTES "Came in for in three parts"; the same day: step 1 "Came in for" on a first visit too, and its boxes list Bing signs only, BUILD-NOTES "Came in for: a first-visit step, Bing-only lists"; and the chief complaint is picked from Fang Bing Ren (signs first, Enter = the top one, "+ Add as typed" last), then given its nuance: one More info line per complaint, Acute / Chronic read from How long, a complaint's name opens its details on a computer, BUILD-NOTES "Chief complaint: pick from Fang Bing Ren, then the nuance"; More info lists the Bing signs its words match, a pick ticks the sign on Fang Bing Ren and writes its words, BUILD-NOTES "More info picks up Bing signs"; among equal signs one that says none / absent / not goes last and "cant" reads as "can't"; a symptom plus when it happens ("bloated after eating", "mouth dry at night") searches the symptom first when no sign holds every word, BUILD-NOTES "Sign order: plain first", "Sign misses"); the complaint priority ribbon sits on every
patient page. **Profile search** (header band) searches the whole file (nothing saved; free-text history notes not searched). A
patient can be linked to their partner from IVF history's head, a man from his Men's fertility timeline [Partner link]. A patient with no plan opens on Today's visit (no gate). The read-only
**Patient Directory** unions six sources keyed by `phPatientKey`. "Profile-first" is history: the Patient Workflow LAW replaced
it.
**No band on patient pages (her pick):** no dark three-gauge band on Medical history, Supplements, Photos, IVF history,
Appointments, Messages, Treatment, Notes; each page's facts = an icon + a number on its own first row, words in the
hover title (`.ph-fx`; `presBandHtml` + `PRES_BANDS`, sync unchanged). Medical history's ✓ asked and 🕒 updated sit in its toolbar
(`presMedHxBandHtml`); no "By group" (each group heading says ✓ asked).
**Medical history** (`phHxScreenInnerHtml` / `phHxBodyHtml`, the inline card): one line = Medical history · Send intake link; then "Add or search" and "Ask · N";
then only the ticked answers, one ruled row a group (her 2026-12-17 "too busy", pick B). Ask opens the unticked questions with ✓ All; a first history starts
open. A Yes row's note is a Field that wraps (`textarea.ph-hx-note`); Surgeries below. Every tap and note saves itself (BUILD-NOTES "Medical history, noted only").
**Supplements** (her pick C on `supplements-table-mock-2026-10-29.html`, 2026-10-29; BUILD-NOTES "Supplements: the checklist
table"; since 2026-11-21 her synth22 pick "Only what she takes"): the Medicines table, then Taking any? Yes · No, then ONE Add
row (chips: stopped ones first, then her vital.ly products' kinds, then the seed kinds, 8 at most A–Z; More ▾; + Add) and a table of
only what she takes (`phSuppEditorHtml`, `.ph-supp-tbl`, `phSuppRows(rec).filter(r => r.on)`): Taking · Supplement · Product · Dose ·
Since · From · Note, the Other supplement box its last row (one cell across the table, no lone "+"; Medicines' add row the same).
The kinds come from `PH_SUPP_KINDS` (as she keeps it in Settings › Patients › Supplements) plus the patient's own rows
(`rec.suppOwn`). A chip, a More ▾ pick or the tick starts a supplement today (her Settings dose or her product's dose pre-fills; a
seed only when it holds a number, `phSuppKindDose`) or stops it today (it leaves the table and leads the Add chips); Dose and every
box are plain 6px fields that grow; Product = her vital.ly product (`PHARMACY.suppProducts`, a
chip, ↗ opens the link) or the patient's own brand (a field); Dose = her words; From = vital.ly · own · form. The one read of
what the patient takes is `phSuppTaking(rec)` (the band's Taking n, Today's visit's "still the same?", the form's rows, Copy
notes, the medication note, Copy for vital.ly). vital.ly has no way in (2026-09-11): "Copy for vital.ly" copies product — dose
lines for its search. Patterns' iron clue reads `rec.supplements.iron.on` as before.
**Remove a record (her 2026-10-29 "i need to be able to remove this record"; LIVE build 20261029-211300):** every row with a record has a
✕ beside its name: the patient's own row goes; a list row's record (`rec.supplements[kind]`) is cleared, so the row is back to ○ as
if never ticked. Either way one toast "Removed · Choline" with Undo. A stopped chip ("stopped 29 Oct") wraps inside Taking.

## The exam pages after synth22 (2026-11-18)
- **Page tops:** the Plans row only on the Care Plan page; no Cycle | Tongue | Pulse | Abdomen | MSK tab row above an exam page.
- **Back to a patient:** the sidebar's **Open patient** block (see Sidebar). The floating "‹ name" chip and its Esc are gone (her word
  "remove the bottom button").
- **Said once (on from 2027-01-03; BUILD-NOTES "Said once"):** `phCalmOn()` (the rest day date). Today's card heading is "Patients" with no count (the All chip carries it); the Treat card's Diagnosis, Advice, Her words and Comments boxes have no placeholder (their row label says it). Open for her pick: the steps in the Open patient card while the file is open; the phone Herbs foot bar's cut word.
- **Tongue photos page (on from 2027-01-03, her 2026-12-31 picks; BUILD-NOTES "Tongue photos page and the Exam rail's pictures"):** with a tongue photo on file, today's Tongue page is band 1 **Tongue photos n** = the Photos table narrowed to Tongue (Natural light, Flash, Sublingual rows; every date a column, newest in view; an empty place under today adds that shot; head: healthy tongue, Compare, Add, Findings trend, **Old page**), then band 2 Findings with the chart beside the picks. "Old page" / "New page" are kept on the device (`lcm-tng-page`). An earlier day's page, a file with no tongue photo and the Old page keep the top row described next. Photos' Tongue chip opens this page. The Exam rail's parts carry pictures from the same day; Tongue, Pulse, Abdomen and Cycle are a deeper green (`.hi`).
- **Tongue (since 2026-11-20, her 9 picks; BUILD-NOTES "Tongue page, photos up top"):** `phTngCmpHtml` = ONE top row (`.ph-tgz-top`):
  the chart · Natural · Today · Natural · Last · Sublingual · Today (since 2026-12-04, her pick A; `phTngDoorsHtml` puts Photo table ·
  Findings trend in band 1 Photos; flash photos only in the Photo table and Photos), every cell `flex: 0 1 300px` at 3 : 4 (up to 300 x 400, shrinking together so
  the row stays one line; `.has-ph` off = no photo yet: the chart 200 wide and the small Add today's box); every label line 32px (Today =
  the shot, then the camera = Add another and the healthy tongue as icons); ‹ › on the compared photo step through `pick.rest`
  (`data-tcmp-sel`). Under the row, full width: the tabs, the picks, Reads as (the Spleen yang picture a 32px chip at its end, Clear), then
  the visits table (`phFvHtml`): no trend line and no "Since" line (on Abdomen and Pulse too since her 2026-11-20 "Yes, match them"); the
  Today row carries + / − against the last visit (`phFvTableHtml`'s `chg`: a line under the row on Abdomen and Pulse). Tongue has no Today row since 2026-12-14: what was lost since the last (or picked) day is a "− ..." mark on the Reads as line (`phTngGoneHtml`). The Abdomen page's
  table sits in the LEFT half under today's photo (her 2026-11-20 pick A; `phVisitAbdHtml`'s `pn.past`), not in the right panel's tail;
  a phone keeps it after the sign tabs (`.ph-abd3-left` is `display: contents` there, the table `order: 2`). No Past photos strip. A phone: the same row sliding sideways, a cell 44% wide.
- **Pulse:** bands 1 Qualities (Chart | Table) · 2 Positions (the chart) · 3 Words; the words are one small table
  (`phPulseDescBoxHtml`, `.ph-pls-dtab`, since 2026-12-04): Cun · Guan · Chi across (column heads), Right and Left down, each a box filled from
  the chart's words (`phPulsePosWords`), hers saved as `constitPulse.desc` (cleared when the chart moves aside for a new day), then
  Rate & rhythm (its chip opens the Hammer form under it). The visits table has a column per position (`.ph-fvt.pls`).
  **Since 2026-11-20 (her 8 picks, BUILD-NOTES "Pulse page: one tap"):** the four quality rows sit over the chart at once (Concavity ·
  Radius · Intensity · Texture, each its usual picks + More ▾, `.ph-pls-qrow`), no tabs; "All as normal" · ✕ Erase · ▶ Play sit
  on the key's line; the chart is still until ▶ Play; the words are depth first against each position's normal depth, in boxes that
  wrap (textarea); Right | Left stack when narrow.
  **Since 2026-11-21:** Pulse page: pick a box (row = depth; outlined, "R Cun · Qi" over the rows), then its qualities; the chips show that box only and
  each new box starts from its own contents. No Normal is ever written by itself (only her tap or All as normal); the key's Normal chip
  shows / hides only the dashed guide (synth22 2026-11-21).
- **Abdomen side view:** a real back (`PH_ABD_SIDE_BACK`), the chest forward of the belly, the lines fading out at the top and foot.
- **Similar cases:** the cases the complaint search finds, ordered by shared signs (`phSimPatSigns` = today's Yes on Bing and Ren;
  `phSimCaseSigns` = the case's notes as read by `phTcNoteShown`; a `_now` / `_tend` pair counts as one), each row "n shared", the
  open case's shared signs as chips over it and its shared lines tinted (`phSimShared` while `phCmpCaseBox` draws).
- **Ren on Today's visit:** `phTvRenHtml` under the complaint: the Find the Ren tabs and the row she is on (`phRqTabsHtml`,
  `phRqOneHtml`, written by `phRqClick`), then Weight (`phBodyWrite`, today's reading). Folded it is one line, "Ren · picks · kg";
  open on a first visit (`presFirstVisit`), her tap wins for the session (`phTvRenOpen`). The number keys stay the Ren page's.

## Came in for: details under the row (2026-11-19, her pick B)
- **The ▾:** `phCxRowHtml` (wide card, `M.b`) puts `.ph-cx-edb` inside the name for keys `main`, `s:*`, `p:*`; the name's own tap
  handler toggles `phCxEd` (now also for `p:` keys). A Side change on an open pain moves `phCxEd` to the new key so it stays open.
- **The line:** `phCxEdRowHtml(r, M, name)`: a pain = `phCxEdBodyHtml` (phPainMapHtml drawn with `phPmScoreCtx = P.pid`, its
  `.ph-pm-stage` only, other spots `.dim`, the `.mk2-hit` places tap through `phMskBodyTap`) + `phCxPainLineHtml`; a typed complaint
  = `phCxCcLineHtml`. Same data attributes as the panel's forms (`data-pm-side/diag/since/detail/del`, `data-cx-ccname/ccnote/ccsince/
  ccrm/star`), so the same handlers save. The panel's forms (`phCxPainFormHtml`, `phCxCcFormHtml`) are unchanged.
- **Grid + Progress:** `.ph-cx.b .ph-cx-rows` = `minmax(180px, 320px) 224px minmax(0, 1fr)`; `.ph-cx-pgt` table `width: auto`,
  `col.c0` 200px, a visit 72px, row names `phSymCase`. Phone: the card is the narrow one (no ▾); its Add / + Pick areas are 28px.

## Came in for as one table (2026-11-19, her pick A, Galcott-style)
- Wide = 665px of card from a 901px window (`phCxCut`: the binder sheet is about 670 at 1180, 710 at 1220), else 900; columns on the
  binder: Complaint 27, How long 15, First 7, Last 7, Today 17, Change 9, More info 18 (%).
- A wide card (`M.b`) draws `phCxTblHtml(M, name, plan)` (`.ph-cxt`) in place of the row list and the Progress table: Complaint · How
  long · First (the first score before today) · Last (the latest before today) · Today (`data-cx-n` box, written by `phCxScoreWrite`;
  empty = cleared) · Change (`phCxtChg`, worked out) · More info (`data-cx-ccnote`, or a pain's `data-pm-detail`). Energy's row:
  `data-cx-en` am / pm / ev boxes (`phEnWrite`, then `phEnRefresh`). Signs: `data-cx-sx` on `.ph-tng2-seg` / `.ph-ltr-qual`.
  Details: `phCxEdRowHtml` in a full-width row under its row. Enter moves to the next score box; `phCxRefresh` keeps the cursor in a
  table box (`phCxtSel`). The chart is closed until ⋯ › Chart (`phCxChartOpen[pk] === true`). Red flags stay rows under the table; blood
  results, scans and tests are the table's last band (below).
- **Since 2026-11-29 (mock A, a clinical chart), the first column Priority since 2026-11-30:** `td.pr` (the row's Priority button);
  ruled borders, the Today column tinted; empty cells blank; Change "Better 2" with no sign. Widths come from the table's own width
  (`container: phcxt`: wide, up to 999px, up to 559px = the first-visit steps pane). The percentages above are history.

## Came in for: symptom groups (2026-11-21, her 8 picks)
- `phCxModel` sets `r.grp` on every sign row (`phCxSxGrpMap` = `rec.ccTrack.sxGrp`, then `r.under`, then the first complaint of its
  area); `M.parts.grp[ccKey]` = its rows A to Z, out of `parts.sx` and out of the caps; the asked order is complaint, its symptoms.
- Drawn by `phCxTblHtml` (`sxRow(r, true)` = `tr.sx.gp`; "+ Sx" is `addB(r)` in the complaint's name cell since 2026-11-29, a
  `tr.gadd` search row only while it is open) and `phCxPartsHtml` (`phCxSignRowHtml(.., gp)`, then `.ph-cx-row.gadd`). "+ Sx" = `phCxGaddHtml` (view state `phCxGa`; its list `phCxGaResHtml` sits in the flow, not floating);
  a result = `phCxGaAdd` (ticks Now Yes unless already Yes, writes sxGrp + sxPin). Moves = `phCxGrpSet` from `data-cx-grp="sign|cc"`
  ("Goes with" `phCxGrpLineHtml` under a tapped sign on the table and in a phone row's drawer; the ▾ menu's Under … items).
- Words: `phCxGrpWith(name, plan)` -> { ccKey: "with ..." } read by `phCnCameIn` and `phVsFilled`.
- Came in for (2026-11-21 synth22; heights 2026-11-29): complaint rows 37px, symptom rows 34px; each symptom under a complaint has How long ("+ how long", "+" alone up to 999px, until
  set; the sign's since date); every row may carry a Goal (word · % range · time) drawn as one pale "◎" line under it, with the date due,
  time left and, on a scored complaint, how far it has come; a small FBR / Ren mark on each ticked row opens that sign's place; Ren pages
  fill from the complaints' and symptoms' Bing twins (derived); Copy for Cliniko adds "Goals: …"; `phCcGoalLines(rec)` for Summary for her.

## Came in for: Priority, Sx, Tests and scans (2026-11-30, BUILD-NOTES "Priority on every row")
- `rec.ccTrack.order` (row keys, "main" or "s:<id>"; her places) and `rec.ccTrack.under` (child key -> parent key). Read in
  `phCxModel` (star first, then order, then rank; `r.up` through `phCxUnderTop`, which stops a loop); `M.parts` = `{ main, also, sx,
  kids, grp }`; a parent's rows are followed by its signs, then its kids.
- The button `phCxPrBtnHtml` (`button.ph-cx-pr[data-cx-pr]`), its menu `phCxPrMenuHtml` (`.ph-cx-prm`, fixed, in #pharmacyPage;
  closes on Esc, outside tap, scroll, resize), one write door `phCxPrSet(name, key, "main"|"place"|"under", value)`
  (a sign picked for a place becomes a complaint first). `phCxRemoveMain` renames the new main's key in order and under.
- Order and "with …" words: `phCxPrioMeta` (on `phVsWithShort` / `phCxGrpWith`) and `phCxByPrio`, read by `phVsFilled` and `phCnCameIn`.
- `phCxTestList(M)` (blood from `M.meas`, scans of the last year from `phScnList`, msk tests; never tongue / pulse / abdomen) drawn by
  `phCxTblHtml` (`tr.tst`) and `phCxTestsListHtml` (the narrow card). `M.meas` itself is unchanged (Care Plan).
- `phTvStepsOn` / `phTvRenHtml` return nothing on a return visit; From last visit is the head of Treat's first section
  (`presTpMainSections`).
- The search list keeps its scroll (`phCxsTop`) and a mouse press on it does not blur the box.

## Came in for: the chief complaint as a field, Gone/Better/Same/Worse by default (2026-12-01, BUILD-NOTES "Complaints: the chief complaint and the rate box")
- A chief complaint derived on read (`phCcAuto`, no `rec.complaint.mainText` typed yet) reads with the Field tint (THE
  LOOK) in both `ccRow`'s name cell and `phCxRowHtml`'s narrow card (`.nm.auto .t`); tapping it already opened its
  editable Name field (the row's own tap, or Details) -- the gap was only that it read as plain text with no cue.
- Every complaint row defaults to the Gone/Better/Same/Worse bar (`rateBar`, already built); the numeric /10 (or %)
  box only draws once it already has a score or she opens it with the row's own "+ Rate" chip (`phCxRateOpen`, a
  `"${M.key}|${key}"` Set, view state, `data-cx-rate-tog`).

## Came in for: no duplicate Done button, "+Add" stays open for several (2026-12-01, BUILD-NOTES "Complaints: Today's visit's duplicate Done button gone, '+Add' stays open")
- Today's visit's Treat section no longer carries its own Note + Done/Copy-for-Cliniko row: that was a duplicate of
  the Acupuncture page's own completion control (`.ph-acu-logbtn`, `phVisitDone`), which also covers herbs-only
  visits. The Acupuncture page's instance and the locked Session grid's own per-session row are untouched.
- The secondary-complaint "+Add" box (`phCcCardHtml`) stays open after a pick, like the sibling "+Sx" search under
  a tracked complaint: it clears and refocuses instead of closing, and closes only on its own "Done" chip
  (`data-cc-add-done`) or Escape -- so several complaints can be added in one sitting.
- A tracked complaint's Gone/Better/Same/Worse bar (`ccRow`'s `rateTr`, the wide table only) sits directly under
  the Today column, the same column as the "+ Rate /10" chip above it -- built the same way the Sx/Signs-to-check
  rows already draw their own bar, in the row's own `td.td`, never free-flowing from the priority cell onward.

## Came in for: no Energy box on the blank page (2026-12-01, BUILD-NOTES "Complaints: Energy box off the blank first-visit page")
- The empty-complaint fallback (`phCxCardHtml`, `M.series.length === 0`) draws the Came in for card and the
  Medical results band (blood glance, Attach doors, Scans & reports -- `phCiResultsHtml`) and nothing else; the
  am/pm/ev Energy rating row no longer shows there unconditionally. It still appears the moment a tracked row is
  an energy one (`s.energy`, `phCxRowHtml`'s inline chips) -- typing an energy-family main complaint, or adding an
  energy sign, is what surfaces it. (The Today's visit Ren-steps rail's own, separate Energy step is unchanged --
  it was already excluded from this fallback while those steps show, see "Today's visit steps table" below.)

## The search line (2026-11-30, BUILD-NOTES "The search line")
- Words: `PH_DX_HX` (history rows with their list keys), `PH_DX_COND`, `PH_DX_ALLERGY`, `PH_DX_SURG`, `PH_DX_BLOOD` (+
  `PH_BLD_MARKERS`), `PH_DX_SCAN`; disease names `dx-names.json` (`PH_DX_URL`, `phDxLoad`). `phDxNorm` reads both spellings
  (haemorrhoid = hemorrhoid). To renew the file: `perl .github/scripts/make-dx-names.pl mondo-simple.obo dx-names.json`, then change
  the `?d=` date in `PH_DX_URL` and in the sw.js SHELL.
- View state `phSl` (what this open list added, answers given, result boxes still empty). Writes: `phSlAdd`, `phSlUndo`, `phSlSet`
  through `phSlWrite` (= `phCxWrite`). Log `rec.ccTrack.hxAdd` = today's `{ d, t, n, k, id, prev, note0, other, tick }`.
- Drawn: `phSlAdds`, `phSlBox` (the line under a chip), `phSlBandList` (table `tr.hx`, narrow `phSlHxListHtml`), `phSlTests` and
  `phSlScanRow` (Tests and scans). `phSlFit` keeps the list on screen. Its taps are a capture listener, before the card's.
- Typing in a box under a chip saves after a pause (`phSlFlush`, also run before any redraw); no redraw under the cursor.

## Complaints are episodes; focus tabs (2026-12-11, her pick A; BUILD-NOTES "Complaints = episodes ...")
A focus chip whose complaint is already named below (two or more shown at once) reads as a small x instead of repeating the name; its full name is still in the tooltip; tapping it unpicks it.
A patient with one complaint in today's focus has no complaint strip over the card (the card names it); it shows from two. No period logged reads "+ Period" on the Cycle row. Phone: the Points label and its chips share a row, and the bottle tabs (A, B, +) sit side by side (her 2026-12-17 audit ask).
The chart's column head is Treated today (a tick with k/n · All · None · Save visit; "Last" = last visit's ticks, shown only once today's differ; on a return visit Save visit sits in the Today head) and, under each complaint row, a tick, "Plan n of m" or "n visits" + last date, plan dots and Done (solid Fixed when full); "Past n ▾" lists closed runs with Again. Stored in `rec.ccTrack` (`tx`, `ep`, `past`); episodes are derived until she writes one; 92 days with no visit closes a secondary complaint ("not seen"). File › Visits › By complaint (its own chip, Folders, until her 2026-12-17) is one tile per treatment focus; a folder holds its complaints, History / Medicines lines and every visit filed whole (`rec.focuses`, `rec.focusMv`); By date is the plain day list. The note sync files complaints through `phCxAddSecondary(name, text, day)` and `phEpFileVisit`, then `phEpSweep`. WORKFLOW-LAW unchanged.

## Her design profile and the voice audit (2026-11-21, BUILD-NOTES "Her design profile")
- ABOUT-ME.md "HER DESIGN PROFILE": three headline rules (Exact · Simple · Efficient) and eight under them, each with how it is checked.
  The personal wording behind them is private (memory), never in this public repo.
- `.github/scripts/voice-audit.js` (`lcmVoiceAudit({ root })` -> `{ mode, checked, ok, off: [{ kind, what, eg, n }] }`): kinds example · suggest ·
  hint · tell · long · link. Skips inputs, svg, the Guide's study sentences (its placeholders, links and buttons ARE audited) and anything
  `data-voice-skip`. A build is done when `off` is empty (her pick), beside the tap, style and title-bar audits.
- Chip words (her 2026-12-03 "keep chips short", HARD RULES 2; BUILD-NOTES "Chips: short labels, app-wide"): a chip says 1–2 words and the
  longer meaning sits in its hover `title`. Her short names (2026-12-03 picks): Day end, Copy notes, Came for; kept long on purpose: the
  data-safety screens (Restore, roll-back, Locations, sign in / out, Import). Menu rows are rows, not chips.

## Came in for: the face exam (2026-11-21, her picks; BUILD-NOTES "Came in for, the face exam")
- A complaint whose words say face (`phFpCcKey`: "main" or "s:<id>"; the Face / nerve tile, Bell's, facial palsy / paralysis /
  nerve / weakness, face droop, Ramsay Hunt; not "facial rejuvenation", not cerebral palsy) gets the face exam under it, after its
  symptoms: a computer's table `phFpCxRowsHtml` (caption FACE EXAM · got / max + `.ph-fp-due` "score due", 7 movements None ·
  Partial · Normal, SIGNS, 6 signs No | Yes; First · Last · Change from `rec.facialScores`; How long = the short muscle, the full
  line on hover; a camera per movement = the Checklist's own `data-fp-shot`), a phone's list `phFpCxListHtml`. A face complaint the
  table has no row for gets them after the complaints.
- A tap (`data-cx-fp="m|s:<key>:<val>"`, `phFpCxWrite`) saves at once into the day being scored (today, or the Scoring bar's earlier
  visit: no cameras then); the same tap clears; an empty entry goes; `presFpDraft` is dropped; `phCcFillCase` fills the Case
  (a typed face complaint = the Face / nerve family, Neurological). `phFpApplies` also says yes for a face complaint, so the
  Checklist page and Today's Face score tile show for it. The Checklist opens on today's saved answers ("last" = before today).

## Today's visit steps table (2026-11-19, her pick B; two columns since her same-day "Yes, build it")
- **Now:** the card is the page's full width and first on Today's visit; the list 240px, the step beside it. `phTvRenHtml(name, cx)`
  always gets the Came in for card (empty or full) and `cc`'s pane is that card + Next; nothing above the card. `phCxRefresh` inside the
  card repaints the card at its own width and calls `phTvStepsSync(name)` (the list + the head's words only); `phCcRefresh` and
  `phCcSavedFlash` call it too, so step 1's ✓ shows the moment a complaint saves. The step is kept in `phTvStep` as drawn. A step tap
  blurs a box in the card first (the repaint skips a focused box). The lines below about `data-tvs-up` and the table above the card are
  history.
- `phTvRenHtml(name, cxHtml)`: open + called from `phTodayVisitHtml` (cxHtml = the empty Came in for card, or null) = `phTvStepsHtml`
  (`.ph-tvs`, still `data-tvren-host`); folded = the one Ren line; "" on a return visit (2026-11-30). `phTvStepsOn(name)` = a first
  visit with the Ren card open.
- Steps: `cc` (Came in for: the empty card inside, `data-tvs-up` when it has complaints = scroll to the table above), one per Ren row
  (`rq:<subject>`, Energy first: `PH_RQ_LOOK` now starts with Energy; its pane = `.ph-tvs-en` am/pm/ev grid with `data-en` taps, then
  `phRqOneHtml`), `wt` (the `data-tvren-wt` box). View state `phTvStep` (pk -> "cc" | "rq" | "wt"); untouched = the first not done.
- Taps: `[data-tvs-go]` / `[data-tvs-next]` in the tvren click listener; Ren's Next on its last row goes to Weight. `phTvRenRefresh`
  recomputes the Came in for card; a first complaint redraws the page (`renderPresPanel`) so the table moves above. `phEnRefresh`
  repaints the steps table; the Energy click handler reads the name from `[data-en-name]` too.
- While the steps show: no Energy line in the empty Came in for card, no Energy row in the Came in for table (`phTvStepsOn`).
- `PH_RQ_SHORT`: vitality_intact_tend Good, fatigue_tend Low, listless_tend Listless, weak_after_illness_tend Weak after illness,
  fatigue_pulse_sunken_lax Low, sunken pulse.

## Visit summary card, care team, Embryo transfer note (2026-11-20, her "build all three")
The Complaints (Came in for) step opens with the visit summary card (`phVsumHtml`; since her 2026-12-04 the cycle day and pregnant
weeks are the Complaints table's Cycle row, not this card): phase · next IVF date ·
next visit chips, then Medicines · Allergies · History · Last scan · Care team · Last visit lines, each a door to its page, all read on
draw and never stored (the alert stays in the sidebar only). On a computer the summary opens from the words in the chart heading
(`phTvqHead`, `.ph-vhd > .vl`, called from `presHeadFit`, `phTvqPaint` and the details' toggle); its own bar is hidden there. Patient details has a third card, Care team (`rec.care`: IVF clinic,
Specialist, GP, Midwife). A transfer's ✎ fields end with the Embryo transfer note (Time, Doctor, Grade, Lining, Peak E2, OHSS; Pre-ET /
Post-ET points and Advice given), stored on the transfer. BUILD-NOTES "Visit summary card, care team, Embryo transfer note".

## Summary for her: a letter (2026-11-21, synth22)
- **Summary for her** (Fang Bing Ren's third page, `phVsPageHtml`): a letter, each part's lines as bullets, a tap opens that part as a
  box that grows; complaints with capitals and how long; the pulse in plain words, only what is not normal; goals under The plan. Print,
  Email and Copy read the same lines (2026-11-21).
- **In tables, with today's exam pictures (2026-12-10, her mock C2, "Yes, build it"):** each part's lines are table rows (Came in for:
  the complaint with how long under it | its symptoms; What I found and The plan: label | words; What it means: one column). Today's
  Tongue (photos), Abdomen (chart) and Pulse (chart, no column words) are cells that fit together, each picture beside its words: Tongue
  | Abdomen, then Pulse across; one cell a row when the letter is under 620px. Print draws the same across an A4 page, 12 mm margins (`phVsPrintPics`: photos as data
  URLs, the charts copied with their drawn styles); Email and Copy stay words. BUILD-NOTES "Summary for her in tables".
- **Organised, specific, one font (2026-12-10 synth22, her 4 picks):** What I found = Tongue across (photos 156px; 104 under 620px), then
  Abdomen | Pulse side by side (either alone goes across). Tongue words in groups (colour · shape · coat · veins, `phVsTngGroups`), the
  pulse by wrist (right · left, each position once), a body area's signs by subject (the subject once, each word once); `phVsWordsHtml`
  draws "label — words · label — words" as label | words. A sign an exam chart ticked is left off when that exam was done today
  (`phVsChartRead`), and the complaint is never repeated; "Diagnosis:" never starts a complaint (`phVsDxOff`). Print = Inter at the
  app's sizes. Warm on the abdomen is normal (no colour, no heat sign, not in the letter); the new **Hot** chip is the heat finding.
  BUILD-NOTES "Summary for her: organised and specific".

Since synth22 batch 2 (2026-11-21, her picks 1–4): What I found reads the one findings read (`phFindingsRead(..., "plain")`): Tongue,
Pulse, Abdomen, Cycle, Pain + positive tests, Blood tests out of range (under 12 months), only what is not normal; What you came in for is
short (`phVsWithShort`, first three symptoms + "+n"); What it means fills from the Diagnosis (`phTpDxHersText`, else
`phTpAutoDx(...).pats` agreed / Likely); The plan reads the Care Plan's four parts (`phTpKeyFour`, read defensively by
`phVsKeyFourLines`) and the goals once each.

**Acupuncture › Findings** (2026-11-21, synth22 batch 2): one short clinical line from `phFindingsRead(rec, null, "short", { parts:
tongue, pulse, abdomen, msk, blood })`, labels at 600 ("Tongue pale, teethmarks both sides · Pulse R Guan deep; R Chi blocked; L Chi
weak · Abdomen … · Pain … · Blood tests Ferritin 12 ↓"), an exam with nothing off as "Pulse normal"; Change = a 32px chip (1px line, 600).
It no longer lists every Normal box.

## Medicines with doses (2026-11-20)
The Supplements page (rail: "Medicines & supplements") opens with a Medicines table (`rec.meds`: name, dose, since, taking / stopped), the
supplements table's look. A medicine matching `PH_MED_CAUTION` (DRAFT) shows "Herb caution · kind" in its row and as a chip on the visit
summary, whose Medicines line reads this list. BUILD-NOTES "Medicines with doses".

## Semen analysis (2026-11-20)
IVF history has a table under the Partner row (`rec.semen`: date, vol, conc, total, prog, motile, morph, DFI, WBC, note), on the man's
own file when he is a linked patient, otherwise on hers; both pages show both. Values outside the WHO 2021 range are amber (read on
draw). Read by the Timeline's Partner semen analysis row, his Men's fertility tests and the visit summary's "Partner SA" line.
BUILD-NOTES "Semen analysis".

## IUI and cancelled rounds (2026-11-20)
IVF history has a second table under the semen analysis (`rec.otherRounds`: date, round IUI / Cancelled IVF / Cancelled transfer,
medication, result for an IUI, note). The fold's count and the visit summary's "IUI" line read it. BUILD-NOTES "IUI and cancelled rounds".

## Musculoskeletal page
**Pain split (2026-12-03, her 4 answers; BUILD-NOTES "Pain split"):** the patient's pain account (area, side, how long, today 0–10, the body map) is typed on Complaints; this page assesses. The head is one row (complaint · Flags · Safety · Screen · Same), the bar is Palpate · Diagnosis · Points · Re-test (the Pain step left it; `phMskStep` 1–4; Re-test unchanged, her word), then one read-only line `phMskAcctHtml` (small map, each pain, Complaints ›). What follows about a 5-step bar and the Pain step is history.
**One step at a time (2026-11-19, her 8 picks; BUILD-NOTES "Musculoskeletal one step at a time"):** the 5-step bar is the page's tabs
(`phMskStep`, `data-mk-step` on the host; opens on the first step not done; Next at a step's foot). Pain = the body as tall as the
screen allows beside the pains table (`phMskPainTblHtml`); Palpate = the muscle pictures (one row, Surface | Deep, `phMskDgLayer`)
beside the picked pain's card (`phMskPickHtml`); Diagnosis = `phMskDxTblHtml` beside Diagnosis + Signs; Points = the picker over
Plan; Re-test = the pains table. `phMskCardsHtml` draws what the step needs; the picture card and panel parts hide by step (CSS).
The paragraphs below describe the parts; the long single page they describe is gone.
**The panel beside the area cards (2026-11-18, synth22 mock E):** three white cards, Diagnosis (a chip per area, its diagnosis or
name; the picked one is the area + Point adds to, `phMskLit`), Signs (Area / Finding / Side from today's palpation, movements, tests
and strength: `phMskSignsOf`), Plan (the method bar `PH_MSK_METHODS`, view state `phMskMethod`; then every point, Point / Method /
Side / ✕, a muscle's marks first; a typed point's Method dropdown writes `pts[i].m`, none = Acupuncture; + Point · Ashi · her set;
Treatment, → phase, Log ✓ at the foot). It replaced the navy "Today's points" box; its data, writes and the Treatment tab are as
before (the method rides on the point and on her saved sets; the Treatment tab's point words do not show it yet).
**Palpation-led** (her picks; full design: memory `project_lcm_msk_redesign_2026_10_27`) [Musculoskeletal page, step 1]: a head
(Same as last time, the Screen line, a 5-step bar Pain · Palpate · Diagnosis · Points · Re-test); the picture card (pain figures |
the lit area's muscle diagram | view controls; Add pain · Areas ▾; a first visit taps the body to add a pain); ONE card per area
(Pain Base · Last · Today · After; Palpate = the area's muscles as chips, hers first: one tap Tender + its motor point, then Taut,
Trigger, off, MP end = motor point out; + Movement; + Test; Diagnosis + her set) beside **Today's points** (her marks from the
picture: Acu = the classical point near the muscle, Ashi = trigger release, motor points; her
typed points, Ashi on / off, Save as my set per diagnosis in `PHARMACY.mskSets`; points in `visits[day].acu`). The app never picks
a point (a muscle's ⚠ rides with its name's last word; on a phone each Today's points row is a grid, the mark under the name). No region chips, Re-measure table or 9 exam tabs; Observation, Strength, Neuro, Function sit behind "More exam". Kept:
tap a belly = the same chip, + Cause, Enlarge, 3D. Motor-point muscles = ONE list (`phMskPlanOf`, carried included) for the panel,
the Treatment tab and `phMskSummary`. **Today's points go on** [Musculoskeletal page, step 2] (`phMskAreasToday` = the panel's list
by area): the Treatment tab's navy block has a **Points** row of them, ticked (a tap = not needled today, `off: true` on the page's
own list), and the motor points under "Which muscle?" start ticked the same way (`treat[key].done`, carried ones too; their
rows keep their place); an unticked one is struck through "not today" in the panel and left out of everything below; ✓
Complete session saves them as `session.points` (motor points as "Upper trapezius MP
R", Acu as "GB21 R", a trigger release as "Upper trapezius Ashi R") and each area as `session.mskAreas` (`{r, s, dx, pts, b, a}`), and a blank Care Plan phase Points fills from them; the panel's
foot says Treatment · Care Plan (blank / ✓ same / other points + **→ plan**, Undo) · Log; the Log's visit line shows Area ·
Diagnosis · Points · Pain before → after. Copy notes reads the same list. MMT = a 3-point Weak / Mildly weak / Strong scale. A test
row snapshots the library at add-time. MSK libraries are append-only.
**The muscle picture** (her picks; her ask "draw a more accurate depiction of the muscles e.g. Pectoralis major minor etc for
me to tap") [Muscle picture: true shapes]: the **shoulder and mid back** are drawn as true muscle shapes on the body figure's own
grid (`PH_MSK_ATLAS`, regions in `PH_MSK_ATLAS_REG`, drawn by `phMskAtlasHl`), in **two rows, Surface then Deep** (the deep row
keeps the surface muscles' edges dashed; pec minor, serratus, the rhomboids, levator, supraspinatus, the erectors and QL sit
there), pale grey with fibre lines, bones for
bearings (never tapped); every drawn muscle taps (one tap cycles Tender → Taut → Trigger → off, the same as its chip); **names beside
the picture, marks on it** (her picks 2026-10-28) [Muscle marks: names beside the picture, Tools bar]: a marked muscle's name
(`PH_MSK_TAGN` short names) sits in a margin on the pain's side (front + Right = the left edge, back + Right = the right edge, the
side view's edge opposite the face, pain both sides = two margins; `phMskDgSides`), a thin line to the muscle and a finding dot in
the name, so no word covers a muscle; on the muscle only its **marks**: ● Acu (the classical point near it, the muscle's `acu`), ✕
Trigger release (Ashi needling), ◎ Motor point, several at once (`tx` on its `vis.treat` entry, `PH_MSK_TX`, `phMskTxGlyph`; an
older entry's `tech` reads as one: dry needle = Trigger release, else Motor point; Needle & move is gone). A **Tools bar** over the
picture (Finding · Acu · Trigger release · Motor point, one joined bar; `phMskTool`, view state) sets what a tap does: Finding
cycles the finding (Tender still brings in its motor point, off takes only the motor point out), a mark tool turns that mark on or
off (`phMskTxFlip`; the last mark off takes the muscle off the list, the finding stays; a side with no pain asks for one first).
The **view buttons sit under the pain figure** (two columns on a computer, one joined row on a phone), so the pictures keep near
full size (280px; one per row on a phone). The read-only Fang Bing Ren plate draws no names and no marks. **Enlarge** copies the picture row into the shared expand shell with its own ids (`phSvgOwnIds`, "-x"), no body tap targets and the panel's case colour; a tap there (finding, mark, Tools bar, Right | Left) redraws both copies (`phMskDgPaintAll`); a narrow copy shows one picture per row [MSK Enlarge: the back figure drawn black]. Hover names on a computer. A
muscle in parts is **tapped part by part** (her pick "Split"): pec major clavicular / sternal, deltoid anterior / middle /
posterior, trapezius upper / middle / lower, teres minor / major, rhomboid minor / major: each part is its own `PH_MSK_MUSCLES`
row with `of` = its whole; the whole is `hide` (off every list, chip and search) and an older mark on it shows on each part with
nothing of its own (`phMskMuState`). On a narrow card each row stays a front + back pair. **The neck** (her picks 2026-10-28)
[Neck muscle picture]: **Side + back** (`PH_MSK_ATLAS_VIEWS.cervical`; the side view is `PH_MSK_ATLAS.side` on SIDE's own grid,
drawn with `sideSvg(..., { neck: false })` so its own neck and jaw lines stay off), a close window (`PH_MSK_REGION_CROP.cervical`,
`PH_MSK_SIDE_CROP`), one side picture with a **Right | Left** joined bar under it (`phMskSideLR`, view state; `dg-side` turns the
page's copy and the Enlarge copy; a tap marks the side showing). Parts: SCM sternal / clavicular head, anterior / middle /
posterior scalene, splenius capitis + semispinalis capitis (`of` their wholes), cervical multifidus, lateral pterygoid, the
**suboccipitals as one tap** (four drawn, one key `sub`), the upper trapezius to the skull, levator, masseter, temporalis (their nerve, motor point, point and caution words are hers: her yes,
2026-10-28). The same
neck shapes sit at the top of Shoulder and Mid back (one drawing everywhere); a neck-only muscle names itself in the Neck picture
only. **The lower body and the belly** (her 8 picks 2026-10-28) [Muscle picture: legs, low back and belly]: Low back, Hip & thigh,
Knee and Ankle & foot are true shapes too (`PH_MSK_LEG`: front, back and side shapes in leg space, placed on the figure by
`phMskLegPts` / `phMskLegSidePts`, cached by `phMskLegShapes`; they draw in every front and back picture, Shoulder and Mid back
included, under one drawing). Low back keeps Front + back. Hip & thigh, Knee and Ankle & foot add a **Side** row under Deep (Surface |
Deep side by side, the Right | Left bar in its heading; `PH_MSK_SIDE_ROW`, `PH_MSK_SIDE_CROP`), so the front and back keep their full
size. **Belly** is its own area (Front only, Surface | Deep side by side): a belly pain (epigastric, abdomen, lower abdomen) opens it
only when she taps **Belly muscles** in its card's Palpate row (`p.mk` on the pain, through `phPmWrite`; `PH_MSK_PICKREG`;
`phMskRegOf`, which every pain-to-area read uses), so a period or digestive pain never brings it up. Rows added after the row they
refine: external / internal oblique, transversus, rectus abdominis; lumbar multifidus, longissimus, iliocostalis; psoas, iliacus;
gemelli + obturator internus, quadratus femoris; sartorius; adductor longus / brevis / magnus, gracilis, pectineus; biceps femoris
long / short head, semitendinosus, semimembranosus; vastus intermedius; gastrocnemius medial / lateral; EDL, EHL, EDB; peroneus
longus / brevis; FDL, FHL. The ITB, patellar tendon, Achilles tendon and thoracolumbar fascia take findings and marks but have no
motor point (drawn beige, `tdn`; the Motor point tool says "No motor point here"; Tender adds MP only where a muscle has one). Names
say Peroneus. A muscle two areas share shows under the first pain it belongs to; a tap on it keeps the picture on the area she has
open when it belongs there too (Psoas in Belly) and otherwise turns the picture to its own area. The new rows' nerve, motor point,
point and caution words are hers (her yes, all as written, 2026-10-28). **Not built:** the arm (elbow, wrist) keeps its grey bellies until
drawn.

## Fang Bing Ren, Find the Ren & Patterns
**Key guard:** every sign a family weighs must be a row of its pool; `phFbrKeyCheck()` lists any that is not, once after load, in the console (the Ren row "Cold & heat: whole body feels hot" had dropped out on 2026-11-02 and is back).
**The growing triangle** tops the page (her 2026-11-05 picks; BUILD-NOTES "The growing triangle"): a dark stage above the card, this patient's ticks and lead read through `phTriEffective` + `phFbrRank` (`phFtgRefresh`, called by `phTriRefresh`), nothing stored but the fold. It grows from three embers as signs come in, its Fang is `ranked[0]` (the gold tile), a new lead flashes, it rests still. The person is the patient's own sex and build. The chip "Triangle" in the card's tools folds it and it stays folded (`lcm-ftg-fold`; a phone opens folded and builds nothing until opened); Story opens the film; past its height it is a sticky 96px band under the name band (from 641px).
**Fang Bing Ren** (the Triangle) is the one place constitutional-family scoring happens: one merged header (verdict + Quick
assess); signs in ten shared areas; ONE "Looking at" line, on the Fang Bing Ren page only (Everything · her complaints · the tile
she tapped; a complaint lifts its signs and fades the rest, nothing hidden, view state only), which Quick assess follows
(`phQaFocus`); on Today's visit (it shows the complaints) a tap on a complaint's name on the Compass sets the same pick; ticked
chips that clear; a body chart whose big view zooms to a place when she points at its list group (organ plates under it with the
concept picture of the pattern her signs there point to, header click pins; `phFbbZoomShow`, `PH_FBBP`, `phPpFbbFor`); a reference
sheet [synth22: the "Looking at" line ... body map close-ups]. Formulas rank by `phFbrRank`, the leader is `phFbrLeadOf`;
pre-fills come from charts, history, bloods, the intake form, pain words, food reactions, cycle, age and sex (derived, a tap
always wins); today's cycle day log answers the Bing period rows (clots or dark blood, Spotting, Bright red, Dark-pale; `phCycDayBing`). The day card's Colour has Dark-pale (her 2026-10-28 answer). The pulse chart's Interrupted or Intermittent rhythm ticks the knotted pulse, and a tongue coat None or Peeled ticks "no coat" on Bing and Ren (Zhi Gan Cao Tang, 2026-10-28). The tongue chart's Tender AND Red (or Crimson) ticks "Tongue: tender, red" and its Greasy chip "Tongue coat: greasy"; Ask her's Mood has "Hard to calm down" under Right now (Gui Zhi Jia Long Gu Mu Li Tang, 2026-11-01, LIVE build 20261101-181400). The pulse chart's Deep AND Tight ticks "Pulse: sinking, tight"; Ask her gained Unsteady, Rush moving upward, Chest and ribs full, Thin, clear, watery phlegm, Cold back, Spits clear saliva, Dull taste, Sloshing, gurgling and Throbs (Ling Gui Zhu Gan Tang, 2026-11-01, LIVE build 20261101-192000). Her pointer list (integrate33 run 20, 2026-11-01, LIVE build 20261101-220200): 20 new rows (Work & hobbies, Pregnancy, period, postnatal, bedwetting and more), each of her lines 4 on its family; Wai Tai Fu Ling Yin, the 38th family (Ren only, under Ban Xia); her avoid lines are a red caution on the board tiles and Quick assess bars (`PH_FBR_AVOID`, `phFbrAvoidFacts`: pregnant, bronchiectasis, drug liver damage), the ranking unchanged. Chai Hu Gui Zhi Gan Jiang Tang (integrate33 run 21, 2026-11-02), the 39th family, under Chai Hu: her table at her weights, 7 new rows (breastbone pain, sweating from the head and neck both sides, exhausted after activity, big energy ups and downs, thirst without the wish to drink, a thick white coat from the chart's Thick + White chips); the built-in coat link is white vs yellow (a thick, dry coat left it). Chai Ling Tang (integrate33 run 22, 2026-11-02), the 40th family, under Chai Hu (her "wet Chai Hu": Xiao Chai Hu Tang with Wu Ling San): her table at her weights, 6 new rows (nausea after drinking water; a wiry, slippery pulse from the chart's Wiry + Slippery; a dusky-pale, puffy tongue from Pale or Dusky + Swollen; Ren twins of dark spots on the face and a red rash; a high LDH, read from a new LDH blood marker, DRAFT range 250 U/L). Her Chai Hu kinds lead the card lines (anxious, wet). The board groups its rows under quiet subject headings (a twin pair's heading is its Bing subject); the complaint
search box's "+ Add as complaint" adds the typed words as a secondary complaint through Came in for's own add. The same box
("Search signs or formulas") finds a formula by any word's start or its initials ("wen dan", "xcht"; `phFbrFormMatch`): its block
wears a ring, the rest fade (never hidden), a Formulas chip row under the box (best fit first); a chip, Enter or its block looks at
that formula and empties the box; words that find a formula and no sign leave the signs as they are (her ask, LIVE).
A new formula or sign = **integrate33**.
**Draft gap weights** (her 2026-11-16 "ok fix those gaps too"): `PH_FBR_GAPS_DRAFT` fills, at load and before Chai Gui and Chai Qin Tang are made from their halves, the today (Bing) signs the HH JF Mick sources name that a table counted only as its Ren twin or not at all: 242 Bing and 17 Ren weights on 47 formulas (her own Ren number where the twin was there, else the sources' words), with 25 `or` lines. It never overwrites a weight, and her edits apply on top. Draft until she reads them in `mocks/fbr-sources-2026-11-16/fbr-review.html` (local; one page for every formula, her picks come back as "Copy my picks"). Read so far: Xiao Chai Hu Tang (2026-11-17), its rows now in its own table [BUILD-NOTES "Fang Bing Ren: the Bing gaps"].
**Each formula is scored against its 8 strongest signs** (her pick "Build 8 strongest", 2026-11-17; LIVE 20261117-123400): a formula's share on each side is what is ticked over the sum of its 8 strongest weights (an `or` line once, at its strongest), never less than 24 (`phFbrCeil`, `PH_FBR_CEIL_N` / `PH_FBR_CEIL_MIN`; shares stop at 100%). A long, well-described table no longer thins every tick, and a table of two or three signs cannot lead from one tick. It replaces the 2026-11-10 case-table floor (`PH_FBR_CASE_FLOOR`, now unread). Read by `phFbrRank` (the ranking, the lead, the bars) and the Ren page's direct % [BUILD-NOTES "Fang Bing Ren: each formula scored against its 8 strongest signs"].
**Find the Ren**: look first, then two questions at a time. The look is one row at a time (her picks): the face photo with Eyes /
Lips / Skin / Muscles spots she drags (saved on that photo, `rqZones`), six tabs that show her picks ("✓ Lips Red"), the open
row's groups as joined bars with short words, colour dots and a body scale on Weight; keys 1–9, 0 None, Enter Next, ← → [Find the
Ren: one row at a time]. **Exam signs wait** (her pick "both"): the Ask never asks a Tongue, Pulse or exam-only belly sign
(`phRqExamPart`; bloating, rumbling, sloshing, fullness are still asked; a part skipped "Always" is asked); a part never charted
shows a **Later** line (its most telling sign · Tongue › / Pulse › / Abdomen ›); a 7th tab **Tongue** (optional: the six looks
still open the Ask) holds the newest tongue photo and the Tongue page's own Ren-linked chips, written through `phTngWrite` [Find
the Ren: the tongue waits, or is looked at here]. The three crack chips (Cracks · Horizontal cracks · Centre crack) sit in its
Shape row too (her 2026-10-29 "need tongue cracks"): record only, kept by name in `phRqTngGroups`, since no Fang Bing Ren sign
reaches a crack; they write the same chart, so the Tongue page's Marks tab and the summary show them. (Locked details: "Locked conventions" below.) **The Ren page board** (her 2026-10-29 audit picks, `ren-page-audit-2026-10-29.html`): the page is Find the Ren, then ONE search
row; the 319-sign board is FOLDED until she types, picks an area or taps **Signs · 319 ›** (`phRsbShowing`, view state per
patient). Signs opens it with the Open filter, the lead family's own signs first in the same three columns ("Si Ni Tang · 4 of
24", `phRsbLeadId`), rows 32 px (this board only); typing lists the matches under the box (/ ↑ ↓ Enter Shift+Enter Esc as
before), no match → "Add ‘…’ as a sign" on the same line (the foot's Add row is gone); an area opens that area alone; "All
areas" with nothing else folds it. The panel on this tab = Open Fang Bing Ren + the figure (no lead line, % or family list:
the lead is named once in the head line and shown once as the card's bars). No face / build photo = "+ Face" / "+ Build"
chips at the end of the tab row, never an empty tile. The found line carries "Next: Today's visit ›".

**Patterns** (`phPatCompute(name)`) derives candidate TCM patterns live from the file, **never stored**; only her Agree / Not this
patient writes `rec.patterns.agreed`/`.dismissed`. Strength is words (Likely / Possible / A hint) + a clue count, never a
percentage. The page is ONE clue grid (her 2026-12-04 pick "B · Clue grid", `phPatGridHtml`): clues down, A–Z under their source;
patterns across; a dot where a clue counts; foot rows Clues · Level · Agree · Hide. No cards, concept pictures, ring or legend. One pattern can be ★ main. Formula ideas are OFF (she dislikes suggested herbs). A rule
she overrode in Settings never gains new clue keys later (deliberate). All pattern wording is Claude-drafted, hers to correct.
Since 2026-10-29 (her audit pick: opened for 2 patients) Patterns · Diagnosis sits with Timeline under the rail's folded
"⋯ More" row after Fang Bing Ren (`presFlowMoreOpen`; open on a tap or while one of them is the page, closed when she leaves).
The Fang Bing Ren | Patterns · Diagnosis switch rides at the end of the **Plans row** when that row shows (more than one plan, or a loose prescription; her 2026-11-09 "merge to one line"): `phFbrSwitchHosted(name)` is true on a plan's Fang Bing Ren or Patterns · Diagnosis page, `presTpPlanTabsHtml` draws the switch (`phFbrSwitchHtml(name, tab, true)`), the page body draws none, and `presTpMainTabRefresh` repaints the row with the page. With one plan and nothing loose there is no Plans row, so the switch stays at the top of the page.
**Concept pictures** are drawn from the body (a natural hand, a real stomach / throat / kidney, vessel walls with cells). Her
rule: this anatomical model is the model for every picture; the rest move over in batches. Yin deficiency and Heat are drawn on
the body chart itself (organs at true size, `anat` in `PH_PP`, a 300 x 200 frame) [Concept pictures on the anatomical body]. The
Her build person (its pale organs and the one face, `PH_BODY_GEOM.face`, on every front view, the patient's measured build) is
the universal person for the whole app; Yang deficiency, Qi deficiency and the formula pictures draw it [The Her build person is
the universal person].
**Story tabs on the condition pictures:** a picture can carry story tabs after Balanced | the condition (`PH_PP_TABS`,
`PH_PP_STORY`): IVF and Natural fertility have Lining; Pregnancy has Lining, Breech and Labour; Breech correction has Breech
("Turning"). Breech and Labour follow her pregnancy week (`phPpPregWeek`); the Care Plan Diagnosis adds their picture during the
Breech Presentation / Labor Induction phase. A new story = one `PH_PP.SC` scene + one `PH_PP_STORY` entry + its base in
`PH_PP_TABS` [Turning a breech baby + Preparing for labour].
**The Yang deficiency picture (her picks) [Yang deficiency picture]:** the Her build person in a 300 x 252 frame (`PH_PP.XL`,
`yangBody` in `PH_PP`) with three fires (Ming Men, Spleen, Heart), the signs as words on the body (DRAFT wording) and a tongue +
pulse strip under it; tabs Balanced | Yang deficiency | Kidney | Spleen | Heart (`PH_PP_TABS.yang`; a tab is a VIEW of the same
picture, `S.setView`, so it glides; `yang_kid` / `yang_spl` / `yang_hrt` open it on that tab through `PH_PP_VTAB`). Kidney yang IS
the Kidney tab (no separate close-up). It also shows as a tile (`phPpYangThumbHtml`) on Fang Bing Ren under the body figure while
Fu Zi / Si Ni Tang / Zhen Wu Tang / Shen Qi Wan leads (`PH_FBR_YANG_PP`), on the Tongue page for a pale tongue that is swollen or
teeth-marked, on the Pulse page's Summary for a deep pulse that is slow (rest rate under 60) or weak; as a chip beside the likely
pattern on the Journey card; and as a still (`phPpStillJpg`) in the Food letter, on unless she taps "Yang picture" off.
**Formula pictures (`PH_FP`) [Formula pictures]:** every formula in the Fang Bing Ren list (39 scenes by 2026-11-01, Ban Xia Hou Po Tang, Huang
Lian Jie Du Tang, Xiao Chai Hu Tang, Wen Dan Tang and Wu Ling San among them) has a moving picture of the body (three burners,
trouble, herbs at work, tongue + pulse inset), three stops Trouble / Formula at work / Settled, tap-a-herb chips. The person shows
to mid-thigh (340 x 240), drawn at .88 (`ZK`, labels follow through `ZP`), with the one face (`face: "sketch"`; her picks: slim face, pointed chin, closed lips; no hair, her 2026-11-04 "remove hair of figure", on every figure that wears it). The tongue
inset's shape follows its trouble words (`tngFeat` / `tngD`: swollen = wide, round tip, scalloped teeth marks; wet = shine; red
tip; dry = cracks). It replaces the pattern picture on the Guide card for those formulas and also shows on Dispense (end of the
right column) and the Care Plan formula cell. Same runner as the pattern pictures. A new formula = one `PH_FP.SC[id]` scene +
`PH_FP.HERBS[id]` + `PH_FP.PAT[id]` + its Guide story rows (`PH_FS_WORK`, `PH_FS_PAIRW`, `PH_FS_ALLW`); no scene = the pattern picture stays.
**The big sheet (her picks):** every formula, pattern and Guide key-sign picture (the Patterns page's open card too) has an expand
button in its top-left corner (`phPpXpHtml`) opening the one sheet at up to 1100px, which steps through the pictures it sat with
(one opener, `phPxOpen` → `phPxPaint`): arrows on the picture's edges AND a strip of the pictures right under it (a phone: strip +
swipe, no arrows), ← → too, round from the last to the first, no count. The set is where it opened: a Guide card = its formula or
pattern picture(s), then its Key + Strong signs; a formula opened alone (Dispense, the Care Plan formula cell) = it, then its
signs; the Care Plan Diagnosis = its pictures; the Patterns page = every pattern on it with a picture. Every picture is one size
(`--px-h`), so nothing moves; a sign's name is said once, in the header with its Ren / Bing marks and weight dots.

## Guide — Families (study + edit)
The Guide is **[Abdomen] [Blood tests] [Compare] [Eating eggs] [Eggs] [Families] [Herbs] [Iron] [Pulse] [Sources] [Tongue map] [Triangle]** (the tab menu lists them A–Z, her 2026-11-09 "alphabetical order"; it opens on Families): a herb card is the body type with its formulas under it, notes-only formulas are
dashed tiles, a study card sits on the right (in Study, the concept picture of the pattern(s) the family counts for, under the
pearl). **The card's rows ARE the Fang Bing Ren tables** (`PH_FORMULAS[id]`): her edits live in `PHARMACY.fbrEdits[id]` (+
`fbrEditsAt`), and `phFbrEditsApply()` rebuilds `.ren/.bing/.or/.core` in place from `phFbrPristine`; `phFbrEditsSync()` (top of
`renderPharmacy`) re-applies when the saved edits change. **Nothing else may write to `PH_FORMULAS`.** Every Guide edit goes
snapshot → change → `phGdfDone` (tidy, stamp, save with rollback, sync, repaint, Undo). A learned `a_` sign off a formula is
written as 0, and lists filter `w !== 0`. Cloud: `mergeFbrEdits` beside `mergeTemplateOverrides`. Notes-only rows: `gdNoteEdits`.
A notes-only formula that has become a scoring family (Wen Jing Tang, 2026-10-28) leaves Notes only; its memory aid, distinction,
conditions and source show on the family's card (`phGdfNoteIsFam`, `phGdfFamNoteId`).
**The by-area table (Group = Area, `phGdfMergedHtml`):** each area one ruled table, its name and count in the head row beside Ren ·
Bing, up to four columns (her 2026-11-09 "give 4 columns"; each at least 180px, so the table's width decides: 4 with the formula
list folded at 1220px, 2 with it open, 1 on the phone), 52px value cells (the number + the other formulas' dot and count; a tap
opens the box of those formulas). **The symptom cell is split and filled by the numbers** (her 2026-11-09 "colour the symptom block based on the ren number", then "colour the column of the symptom but divide the colouring in half, first half for ren and second half for bing", mock first, her pick B; the number cells are plain): `phGdfMergedHtml` gives the symptom cell `--rr` = Ren rank / 5 and `--rb` = Bing rank / 5 (0 for a missing, dash or against (minus) side); one CSS rule paints the left half from `--rr` in the formula's own `--deep` at 30% on white and the right half from `--rb` at 46% (Bing a step deeper), with a 2px gap between them; 5 = a full half, 4 = 80% of it; a both-row's tint stays behind the unfilled part. The Guide's pages are one Families ▾ menu at the top (32px; BUILD-NOTES "Guide: tap audit").
**The two pages (Group = Importance, any Cover, notes-only formulas; `phGdfColHtml`; her 2026-11-30 "Build A", "Textbook pages"):** Ren and Bing
each a page headed by its side and count; a level line says its weight dots once (a row keeps its own where its level mixes
weights, in Edit, by Area and with Weights covered); each subject once in a margin beside its signs (`.gf-sj`, "or" before the
second sign of one line), above them in Edit and on a page under 340px. No subtitles, no Weight / Symptom head, no tap hints over
the pictures. BUILD-NOTES "Fang Bing Ren pages as a textbook".
**The formula list beside the card is a stack of books** (`phGdfMosaicHtml`, `phGdfOrder`, `.gf-bk`; her 2026-11-25 "make the book spine vertical column on the left side as if the books stack on each other", on mock-guide-book-v2): each family a book lying flat, its spine in the family's colour, the pinyin in capitals and the Chinese; one family open at a time, its formulas stacked under it as loose pages (chapters, no numbers), each tinted with the book's colour and carrying a tab in it (her 2026-11-25 pick B), then its Compare chip; the family colours are bookcloth (one depth, white words; BUILD-NOTES "Guide chapters + bookcloth colours"); the picked book pulled out with a teal edge; a learned one carries a teal ribbon. On their own and Notes only are white books (Notes only keeps its new / show again chips). The card is the open book: a soft fold down its middle (computer), ‹ › in its head and ← → keys step through the books in order (`phGdfStep`), a page turn on each change (`phGdfTurn`, 0.42 s, off under reduced motion), Learned is the ribbon at the head's right (`.gf-ribbon`; the toolbar chip is gone). The books are a picture (tap-audit KEEP, style-audit DATA_MARK).
Symptom words show a capital on every word but the small ones (conjunctions, articles, short prepositions: "Flushed or Red",
"Sensitive to Cold"; `phSymCase`, display only; CLAUDE.md "Shown with
capitals, saved as written").
**Edit is the same table** (her 2026-11-08 pick A, `guide-edit-like-study-mock-2026-11-08.html`): Add to Ren · Add to Bing above the
columns; a tap on a number opens the same box with the five dots, − and × on top (`phGdfEdOpen`, one at a time; a dot sets it and
closes it, the number pops). The card's top bar keeps every part whole and scrolls sideways. BUILD-NOTES "Guide card: Edit laid out
like Study".
**The pencil asks before rewording a shared symptom** (2026-12-17, `phGdfReword`): "This formula" (Compare: "These 2") makes the new
words a symptom of their own there, at the same weight, and leaves the old one to the others; "All N" rewords it everywhere. No
question for a symptom only that formula weighs. A symptom made this way is ticked by her own tap only (no intake or chart tick).
**A herb's tile is narrower than the formula tiles under it** (her 2026-11-10 "give the herb a more narrow chip to differentiate from formulas", then "i mean herb": every herb): the family head and each herb On their own get `.gf-t.herb` (62% of the card, left-aligned; `phGdfTileHtml`); on the phone's pick bar tiles are already their own width, so it changes nothing there.
Details and tests: [Guide Families].
**The card's picture (her picks 2026-11-04; LIVE build 20261105-003400; BUILD-NOTES "Guide cards: the person, and the formula's story"):** `phFsHtml`, the `phFs*` functions.
- **A herb family is a person** (`PH_FS_PEOPLE`: Ban Xia, Chai Hu, Da Huang, Fu Zi, Gui Zhi, Huang Bo, Huang Lian, Huang Qi, Ma Huang, Shi Gao), her words "animations for gui zhi should only focus on the person, only the formulas show pathology". The card plays only its Ren rows: the body on its own build (`phFsBuild`), no burners (`PH_FP.person`), no stops, no herbs, no conditions (a Diagnosis row never plays, its tile stays: integrate33 run 23), tiles for Ren rows only. Its rows of signs under the card stay as they are.
- **A formula plays one story**, four stops: Person (Ren rows, the person's own words on the body) → Trouble (Bing rows) → Formula at work → Settled. Formula at work is her "one herb, herb pairs, and whole formula effect": each herb's turn (`PH_FS_WORK`, herb key → the sign it answers), then the classics' pairs (`phFsPairs` reads `PH_HU_SRC`; `PH_FS_PAIRW`, pair → sign, words), then the whole formula (`PH_FS_ALLW`, four sign pictures easing together). Only the herbs on turn keep their words (`phFsHerbSet`).
- **The film's rules:** a sign marked both Ren and Bing has a tile on both stops and plays once; a sign a herb answers plays before the herb; Settled never plays a sign the herbs just eased (with no Bing row left it takes a Ren row they did not touch, never the build); a formula with no Bing rows plays what a herb answers on Trouble, not Person (Wai Tai Fu Ling Yin); at most two pictures of a place. Beats: 2.8 s a person's sign, 3 s a trouble, 4.5 s a herb, 4 s a pair, 6.5 s the whole, 2.4 s settled, each with its glide and dissolves added: a person 29 to 48 s, a formula 63 s to 2:05 (her pace pick "Calm").
- **The sign pictures are its lens:** a gold ring on the body marks the place (skin, sweat, fever, energy: the body's outline lights). Every sign draw is `draw(t, a)`, a = how much of the sign is there, so a sign eases as its herb works. The six throat signs share one close-up (`PH_KS_SC.throat`, her 2026-11-04: the Plum-pit throat with the qi knot's gold pit, glow and circling qi, built on `PH_PP.SC.meihe` with `S.zoom`); on Ban Xia Hou Po Tang's body the knot itself sits mid-neck, and the ring with it (`phFsSpot`). BUILD-NOTES "the qi knot on the throat".
- **It plays like a video** (her 2026-11-05 "can you make it more video like?"; picks "Glides in", "On the body", "Calm", "Live drawing"; BUILD-NOTES "the film plays like a video"). One 16:10 stage, one clock (`phFsMount`: `st.T`, `st.seek`, `draw`), every frame worked out from the film's time. `phFsShots` turns the beats into shots: a chapter opens wide, the camera (`phFsPlace`) glides in to the place, a dissolve to the sign's picture; a herb's turn stays wide with the sign small in a corner (the corner above if the herb's own words sit under it); the whole formula is its four pictures; it ends wide. The labels stay on the body in a wide shot; a close-up, a pair and the whole formula say their words in the band under the stage, which keeps its height. Under that the round button, the bar (drag it; arrow keys 5 s; one piece a chapter), the time, Full screen, then the chapters and Conditions; beside it the herbs, pairs and tiles.
- **A chapter for each condition, on every formula's film (her synth22 2026-11-11, "make a more advanced video/animation of how this formula works on the symptoms and conditions it is indicated for", picks "Both" + "Ban Xia Hou Po Tang first"; on that film 2026-11-12 "make it more obvious animation wise", "use captions to describe what the formula does", "include animations of the tcm pattern effect e.g. clear phlegm"; then "do the same for all formulas"; BUILD-NOTES "Every formula's film").** One table, `PH_FS_ADV[id] = { w, a, c }` (31 formulas; `phFsAdv(id)` reads it): `w` = a herb chip at work on the body `[marks, the band's words, place?, size?]`, `a` = the whole formula's pictures by sign `[mark, caption, place?]`, `c` = the chapters `{ n, main, more?, at?, at0?, form: [mark, words], herbs: { chip: [marks, words] }, eased }`. A film plays its four stops, then one chapter a condition on that condition's own sign picture: How it forms, her row words, one more sign (skipped when it shares the picture), each herb chip in its turn (the picture eases a share each, marks drawn over it by `phFsFxMake` / `phFsFxStep`), Eased. A "Conditions" row of chips under the stops bar jumps to a chapter (`phFsCondHtml`; stops 10, 11, ...; it always carries the Draft pill; Cover › Signs blurs the chips), and her own Diagnosis rows line is then named "Diagnoses" (`phFsDxHtml`). Shots carry `sk` (the scene's stop) and the kind `cond`. On a herb's or pair's turn the marks play large on the body over a soft pulsing circle and the band says what the herb does; each of the whole formula's pictures has a caption at its foot (`.fs-cap`) and plays its pattern effect. **Where a mark sits when the table gives no place:** on the body, the dot of the herb's own label; on a sign's picture, `phFsAtOf` (the scene's spot in `PH_FS_AT`, else the middle of the picture's own glow, else the middle; a tongue or a pulse chart takes its caption alone). **The marks** (27; a set can hold several, `phFsFxMake(el, "halo+down")`): the trouble = knot, gather, pool, clot, up, press, swell, heat, cold, leak, flutter, empty; a herb or the formula = down, lift, open, drain, clearph, unclot, melt, cool, warm, build, calm, seal, moisten, halo; eased = clear. A line of words stays up long enough to read (`read`: 1.6 s + .24 s a word, never less than the shot's own time). **Lengths for the phone at 360:** a caption two lines (about 28 characters), a line of words three lines (about 105). Films run 2:03 to 4:25. Every chapter name and every new word is Claude's DRAFT (a chapter is Claude's grouping of her rows). Under Cover › Signs a chapter's title on the stage blurs with its chip (`.fs-tag.cond`). When the whole formula has two or three pictures, a cell shows the half of its picture that its subject is in (`fit` in `enter`: one `preserveAspectRatio` for the picture and its marks). In full screen the stage keeps 16:10 on any screen (the marks are drawn in the stage's own shape). With her device's reduce-motion on, nothing moves inside a shot (no camera push, still marks). `PH_FS_AT.throat` is for the full-stage picture only: an `a` entry on a throat sign gives its own place.
- **Plays once, then holds on the settled body;** the stage or the round button pauses, Play again restarts. A herb, pair or Whole formula chip holds that shot, still moving, a second tap goes on; a tile holds its sign on the whole stage, a second tap lets go; a chapter chip plays from there. A repaint keeps the place (`phFsCur`). Off screen it waits. Its clock's words are written once a second and the camera only when it moved (`st.tm`, `st.wVb`); the three words on the body fade through `--cap-o` set on those words (`burn`), not on the picture's root; a drag along the bar enters a shot only when the shot changes (`st.seek(t, true)`). Under reduced motion it does not start or glide, and the button, bar and chips still work. What sits on `.fs-stage` runs on this clock, never `phPpLive`. Dispense, the Care Plan and the big sheet keep `phFpHtml`, their own stops and no player.
- The Conditions line under the player = its Diagnosis rows, A–Z (they stay out of the film). Cover Signs blurs the film's words too. Each person has their own build: their Ren build row, else `PH_FS_BLD_WORDS` from her person line.
- **Gui Zhi Tang has its own story** (her 2026-11-04 "ok, build it and push"): `SC.guizhitang` in `PH_FP`, reached by one chip on Gui Zhi's card, Gui Zhi | Gui Zhi Tang (`PH_FS_FORMULA`, `phFsCardHtml`, `phFsWhoTap`; `phFsView` keeps the choice while the card repaints and when she comes back to the card). Gui Zhi itself stays the person, no pathology. It has no `PH_FORMULAS` entry, so Fang Bing Ren scoring and the families list are untouched: it reads Gui Zhi's rows through `PH_FS_SIGNS_OF`, its name comes from `PH_FP_NAME`. A prescription named Gui Zhi Tang, with or without additions, now gets this picture on Dispense and Care Plan through `phFpIdFor`; Gui Zhi Jia Long Gu Mu Li Tang still gets its own.
- `PH_FS_WORK`, `PH_FS_PAIRW` and `PH_FS_ALLW` are Claude's DRAFT for her to read (a Draft pill on the row); the pairs come from the classics' table, itself Draft. A formula she has read joins `PH_FS_READ` and loses the pill: Gui Zhi Tang so far (her 2026-11-05 "good draft"); the other 30 keep it.
- **The one face** (her 2026-11-05 "do an audit of all facial animations and make the visuals consistent"; LIVE build 20261105-093600): every face the app draws comes from `PH_BODY_GEOM.face` (`FACE_KIT`), her graphite sketch face. `art(o)` the whole drawing; `plain(male)` the same features with no paper or blur, for small figures; `live(g, o)` a face that moves (lids, brows, smile, folds, pucker); `plainEye`, `plainBrow`, `plainNose`, `plainLips`, `headD` to build on. It has a woman and a man, no hair. A close-up is this face in a frame (`phK2FaceOn`: lips, eyes, complexion, fever), the Face plate is this face with what is lit on it, a condition picture sits on `person`. A build widens the body and hardly the head, so the face and what sits on it keep the head's width (`faceO` in `svg`, `headQ` in `phRenFigureParts`, `head` in `PH_FP`'s `body`). Never draw a face of its own. Cut-aways with no face stay as they are (mouth, brain, ear, neck bones, thyroid).


## Guide — Tongue map, Pulse, Abdomen (linked to the record's own pages, 2026-11-03; LIVE build 20261103-233500)
Each tab draws the **open record's LIVE chart** (the patient open behind the Guide, else her own record from Me: `phGdWho`) with
the page's own builder, handlers and save (`phGdChartHtml`: `phTngHtml` / `phHxConstitPulseHtml` / `phAbdHtml`), so a tap in the
Guide is on the profile and a tap there is here. Under it the notes (`[data-gd-notes]`; Abdomen's sit in the card's own right third since 2026-11-12, `phGdLinkRefresh(id)` after every chart
tap): a **gold dot** on each note today's chart reaches and a **Today** chip that shows only those (`phGdToday`). Pulse: the hits
are the page's own `phVisitPulseKbHits`. No "+ <name>" chip on a Guide page (her 2026-11-12 "not necessary ... other than her profile"): she marks on the chart, ticks on the Fang Bing Ren page. Tongue map: the Tongue page's chart; the 14+ notes by place (tip →
Upper, middle → Middle, root → Lower, sides → L / R; `PH_GD_TNG_ZONE`), a place marked today dots its notes; the old demo model and
4-region map are gone; the healthy tongue photo opens beside today's from the same icon as on the Tongue page (below). **Abdomen (new):** the Abdomen page's chart; the belly signs Fang Bing Ren reads off it (built each time
from the abdomen specs of `PH_FBR_CHART_PREFILL`, with the formulas whose `ren` / `bing` weigh them); her own notes in **`PHARMACY.abdNotes`**
(`{id, w: "abd:<mark>[@zone]", meaning, formulas, source}`, syncs in pharmacy_core like `pulseNotes` / `tongueNotes`); a place's
popup open on the chart (or a picked sign) shows that place's rows. **Picture first since 2026-11-13** (her synth22 pick A): one row renderer for the Guide and the page (`phGdAbdSignHtml`): the sign's own picture (`phKsSvgHtml`; a small belly, `phGdAbdPicHtml`, only for a sign without one and her notes), its words ("Abdominal:" dropped), its formulas named with their colour dots; a Ren and a Bing sign worded the same are one row (`phGdAbdSigns`). The Guide: "On this chart · n", the rest behind "All belly signs · N ▾" (`phGdAbdAll`); a search or a chart pick lists what matches under its marks; her note behind "+ Note" (`phGdAbdAddAt`); no Today chip, no explaining line. **The pages' side:** under the Tongue / Pulse / Abdomen pages'
chart a "From your Guide" box (`phGdLinesHtml`, `[data-gd-lines]`; Abdomen's is "On this chart · n": the Guide's own picture rows, one Guide door, "+ Note", `phGdAbdPageInner`): today's notes, each a door (`data-gd-open="tab:id"`,
`phGdOpenAt` → the tab, the note flashed in view), and "+ my note" about one of today's marks into the Guide's study. Every pulse
note line (`phPulseKbLineHtml`, the visit panel too) has its own "Guide ›". **Safety:** the profile's hidden copy of a chart is
removed while the Guide draws one (`phGdStripHidden`, on paint and on each Guide tap via the capture listener `phGdClaim`, which
also sets `presHxScreenName`); `renderHxScreen` and `phAbdRepaint` take the open Guide's host first; abdomen taps resolve the
record with `phAbdName` (the Guide's record, else `phPfwName`). Details and tests: BUILD-NOTES "The Guide and the record's pages".

## Guide — Triangle (a teaching page; LIVE in build 20261105-202200)
Her word 2026-11-05: "include this page in the guide section"; BUILD-NOTES "The growing triangle". The Fang Bing Ren page's stage with no patient (`phFtgGuideHtml`, `phFtgGuideMount`): the count, Tick for me (Sweats easily · Robust: one sign every 1.5 s, a tap or leaving the tab cancels it), Clear, Search, then the Bing and Ren signs A–Z. Picks stay in memory (`phFtgG`), never saved. Story opens the 88 s film (`phFtgFilmMake`, built on the first tap; its scores are `phFbrRank`, its words DRAFT). `phFtgStop` on a tab change. **Light on the page (her 2026-11-06 "when i play the video on my desktop the app feels laggy"; BUILD-NOTES "Films: lighter on the page"; LIVE in build 20261106-125800):** playing, it draws about 30 frames a second; paused, ended or out of view it draws nothing and rests on its picture, like a video (`wake`, `seen`). A frame writes an attribute, a style or a word only when it changed (`setA`, `setS`, `show`, `bar`), the effects layer is left alone when it has nothing to draw (`fxInk`), the haze is drawn small and laid on once (`mistC`), and its three Bing pictures are the film's own (`svg.__pp`), never the page runner's.

## Guide — Compare (formulas side by side)
**Tell apart (2026-11-29; BUILD-NOTES "Tell apart"):** a pair of formulas she mixes up gets ONE box (`PH_APART`, `phApartPairHtml`): the two names, "Both · <heading>" with the shared signs, then what only one has ("—" where she wrote nothing). It sits on both formula cards under the toolbar, above the Key signs (that card's name solid), and on Compare above the table when exactly those two are picked. Words only: no weight added or changed. Pairs: Zhen Wu Tang · Wu Ling San (Both · Water Metabolism: Swelling, Puffy Tongue, Teeth Marks; Wu Ling San only: Consumptive Thirst, Dry Mouth). A new pair is one entry.

**Not for on a formula card (her 2026-12-13 "show contraindications on the picture page too"; BUILD-NOTES "Formula card: Not for"):** the Polaroid strip ends in NOT FOR, on the card and in Pictures: one caution Polaroid a `PH_FBR_AVOID` fact (every one: this page is the reference; a patient's own cautions stay Fang Bing Ren's red warning mark and "Rules out"), then every minus-weight sign (`phKsFamNeg`), strongest first.

The Compare tab (her 2026-11-02 picks, BUILD-NOTES "Compare formulas") holds **one picked set of formulas** (`phCmp.ids`, view state,
never saved): Family ▾ loads a herb's whole family (`PH_REN_FAM_GROUPS`), and its first choice **Single herbs** loads the people on
their own (`PH_FS_PEOPLE`, each the head of a family, A to Z) and opens on Ren (`data-cmp-ren`; her 2026-11-05 words, LIVE in build 20261105-185500; a set of only single herbs shows no Herbs table, on screen or in Copy: `phCmpPplOnly`,
her 2026-11-05 "yes leave the herbs table out for single herbs", LIVE in build 20261105-191500), "Add a formula" adds any `PH_FORMULAS` entry, a chip's ✕ takes
one out; a family head's Compare chip on Families and the study card's Compare with… select open the tab pre-loaded (the select no longer
paints row badges). **Signs:** inside each sign category (the sign pool's order) one line per sign, A to Z; the sticky first column names
the category once and each line's sign faintly; every column that weighs the sign shows its words with the Guide's dots in the formula's
shade (bold = Key, red = against); All · Key · Shared · Tells · Unique with counts (a Tell = a 4 or 5 in one formula and a blank in
another; Tells opens first), Ren | Bing | Both, "Shared by all n" above the table, the one search box filters the rows. **Herbs:** a
column = the formula's classical recipe (`phHuFormulas()`, DRAFT; a body type's = its base formula, `PH_CMP_BASE`) over her own recipe
(her formula prescriptions by name; Recipe ▾ when she has several), headed by the formula's own name, never the body type (her "ban xia is
not a jar, its a herb"), with her formula jar as one dot (its words in the hover) or **+ Add jar** (`phOpenHerbAddDrawerNamed`: the recipe's
name when she has one, else the formula's); **every row is one line** (her "i want gram only, the table needs to be one line, the low out can be
replaced by a more simple dot hover for more info"): a classic herb by the Herb use key + one stock dot (green in stock, amber low, red out,
grey stopped / untracked, a red ring when not in her inventory; jar · state · grams in the hover; the live jar first), her grams only in a
cell (the classic's dose and the two shares in the hover; a faint dot in a column she has no recipe for), an amber dot when her share of the formula is more than a quarter off the classic's (liang / zhu / jin weighed, pieces and sheng
shown only), a red "—" where the classic has a herb her recipe lacks, a blue dot on a stand-in (`PH_CMP_STANDIN`, DRAFT: Dang Shen for
Ren Shen …), "In your recipe only" for the rest; a count line (not in inventory · out · low · stopped · no recipe · no jar), Missing only
(the marked rows), Can make now (the columns whose every classic herb is stocked, low, untracked or phasing out). Copy = both tables as
tab-separated text through the one clipboard helper. The phone scrolls each table inside the card with the first column held; the six
tabs scroll in their bar. **The same and the different (her 12 picks, BUILD-NOTES "Compare: the same and the different, in motion"):**
a sign both have = a hollow teal ring before its name and a teal tint on the row; a sign only one has = a 6px dot in that formula's shade
before the name and faint ghost dots in the empty cell; where both have it and one is stronger, the extra dots pulse once; the category line
carries one mark per sign; every column head has a small bar (the share of its signs the other picked formulas also weigh) and is a tap that
fades the rows that formula lacks (tap again resets, `phCmp.focus`, never saved); two formulas get an overlap bar above the table (only left |
shared | only right, to scale; a segment or its label is that filter, `only:<i>`). Motion only on a real change (`phCmpPaint(mode)`): a new
comparison lights the dots in sequence once and grows the bars (`"new"`); a filter chip, the bar, Missing only, Can make now, Recipe ▾ or the
search box slides the rows that stay to their new place, fades leavers, fades newcomers in (`"filter"`, .28 s, a timer not rAF); a head tap
fades in place (`"focus"`); all off under reduced motion. The Herbs table has the same marks (a ring = every classic shares the herb) and the
same slide and head tap. **Formula cards view (named Cases until 2026-11-10) column heads** read "Herb 1" / "Formula 2" by what the column is (a family head herb or a formula), not "Case n" (her 2026-11-10 "these are not cases, these are formulas" + "and herb family"; relayed by B33 C4 LCM bugs); the view's own name is unchanged until she says. **Bing · diagnosis is the first row**, before Ren, in every table drawn by `phCmpCaseRowsHtml` (Compare > Cases, Cases, My patients; her 2026-11-10 "put bing diagnosis as first row", relayed), under the "How it works" animation row. **Ren and Abdominal are two columns, and Mouth & throat is a row** (her 2026-11-10 "yes, build it as mocked", relayed from B33 C4 LCM bugs, mock: claude.ai artifact "Subjective, objective"; all three tables): the Ren row = Physical & visual (subjects Build, Complexion, Hair, Lips, Skin, Eyes, Constitution, Phlegm; `PH_CMP_REN_VIS`) | Personality & lifestyle (Work & hobbies; `PH_CMP_REN_PER`), Ren numbers only, the Ren count unchanged; those subjects' Ren signs leave "Signs · Ren, the rest" (their Bing side stays in the Bing rest row). The Abdominal row = Subjective, she reports | Objective, on palpation (`phCmpAbdObj` reads the sign's own words: tender, resistant, on pressure, pulsation, pulsing, tight, tense, rigid, spasm, weak soft, hot to the touch, flat, large full, enlarged, contracted = Objective; everything else Subjective), each half with its Ren and Bing numbers. Row order: How it works, Bing · diagnosis, Ren, Mouth & throat, Tongue, Abdominal, Pulse, Sleep, Mood, Energy, Family history, Medical findings. **Heart, Lung · respiratory · immunity and TCM patterns** (her 2026-11-10 Families-as-rows words, relayed by B33 C4 LCM bugs): two rows follow Pulse in `PH_CMP_CASE_GRP`, Heart (the Heart subject: palpitations, soft sounds, throbbing) and Lung · respiratory · immunity (Breathing, Cough and Immunity together, so "catches colds often" sits with them), each with its Ren and Bing numbers; their signs leave "Signs · Ren / Bing, the rest". A pattern filed under the subject "Signs" (blood stasis, blood deficiency, interior heat and excess, spleen deficiency with water retention) reads as a Diagnosis in these tables (`phCmpFixSubj`, mark `pat`), so it shows in Bing · diagnosis, and for a Tour Case it is added beside the case's own conditions; the catalog and the patient FBR board are unchanged. Eyes was already in Ren's Physical & visual (its Ren-side signs); an Eyes sign she reports (floaters, blurred vision) is a Bing sign and stays in the Bing rows. **Bing · diagnosis is two columns, Western | Chinese patterns** (her 2026-11-10 "bing diagnosis divide between western and chinese patterns"): a condition is a Chinese pattern when the catalog files it as one (the subject "Signs", mark `pat`) or its words are pattern words (`PH_CMP_TCM_RE`: deficiency, excess, stasis, stagnation, damp, phlegm, yin, yang, qi, wind, the six channels); everything else is Western (a disease name). Drawn by the same `phCmpCaseSplit` as the Ren and Abdominal rows; a case's own free-text conditions are sorted the same way. **Nausea is a throat sign everywhere**: the labels of nausea_vomit, nausea_tend and nausea_after_drink_now read "Mouth & throat: nausea" (were "Stomach: nausea"), so it sits under Head, mind & sleep > Mouth & throat on the Families card, the Tables and these rows; the keys and weights are untouched. The table columns are 300 px (were 230) so two halves fit. **The "How it works" animation row starts collapsed** in Compare > Cases, Cases and My patients (her 2026-11-10 "make this always collapsed"; `phCmp.anim` and `phGdTcAnim` default off); a tap on it still opens it, until the page is reloaded. **The Cases-table audit** (her picks, 2026-11-10, relayed by B33 C4 LCM bugs): (1) Vomiting is a Mouth & throat sign beside Nausea (the labels of vomiting_now and vomiting_tend now read "Mouth & throat: vomiting"; dry heaving stays under Stomach); (2) named rows for Stomach, Appetite, Bowels, Urine, Periods, Sex & fertility, Cold & heat, Fever, Thirst and Muscles, placed after Pulse and before Sleep (Muscles after Energy), so the rest rows hold only what has no row; (3) Heat (lower jiao) shows in Cold & heat, (5) Sex (female) in Sex & fertility, (4) the four lab facts under Diagnosis (high LDH, high uric acid, hyperlipidemia, diabetes) in Medical findings as "Blood tests", all three by `phCmpFixSubj` in these tables only (the catalog labels are untouched, so the patient FBR board is unchanged); (6) the Ren split's Personality & lifestyle also takes Age (Appetite and Sex now have their own rows, so they do not repeat in the split); (7) Compare's columns are A-Z when picked (a drag still moves one: `phCmpOpen`, the add, the family pick); (8) the Ren twin `pms_breast_tend` now reads "Breasts: distention before periods" like its Bing twin. **Tour days** (her 2026-11-10 "study tours happen on multiple days and cases are collected based on the following format 8am-12pm, 2pm - 5pm sometimes clinic, lectures, or conferences, or study group"; relayed by C22, mock mocks/tour-days-synth22-mock-2026-11-10.html, her pick A "Days inside the tour"): a tour source has `days: [{n, date, blocks:[{t, k, who, cases[]}]}]` (`phTcDays`, made on first use from the tour's old `cases`); each day has a Morning (8am-12pm) and an Afternoon (2pm-5pm) block; the grid draws the tour row, then a foldable Day N row (its date, its case count), then the two time rows with a kind chip (a tap cycles Clinic, Lecture, Conference, Study group), a Teacher box (a short name, saved where typed) and the circles: a tap puts a case in that time, one time per case within a tour (a tap on its own time takes it out), `s.cases` stays the union (`phTcSyncCases`); a tap on a time's name keeps only its cases (`phGdTcSrcF` = `<id>|<day>|<block>`, `phTcSrcFilter`); + Add a day adds the next day (date + 1) with both times. The Nanjing tour is named "Nanjing Study Tour Nov 2026" (the " · Day 1" is gone from the name), Day 1 = Mon 9 Nov 2026, all fifteen cases in its morning, Clinic, Dr Huang Huang. A case's first column in the progress table reads date then case ("Mon 9th Nov C1", `phTcWhen`), and a case head carries "Day 1 · 8am-12pm · Clinic · Dr Huang Huang" (`phTcPlaceHtml`). **+ Add a case** (her 2026-11-10 "Yes, design it", mock `mocks/tour-add-case-mock-2026-11-10.html`, her 8 picks): under each time block of a tour day a "+ Add a case" chip (`data-tc-addcase`, `phTcAddRow`) opens one notes box; Add (`phTcAddCase`) reads the notes at once (`phTcParse`: labelled lines "Complaint:", "Formula:", "Herbs:", "Diagnosis:", "Observations:" first, else the first sentence is the complaint, "Name 9g" pieces are herbs, a capitalised name ending Tang / Wan / San / Yin / Gao / Dan / Fang is the formula and joins its Fang Bing Ren family when the name matches, the rest are observations, each starting un-correlated), gives the case the next number across every tour (`n` = highest + 1, so Day 2's first is C#16), puts it in the block it was added under, clears the filters and shows it. An added case carries `added: 1`; its complaint is its name, so the head's sub-line is left out when it repeats the words above it (`phTcSubName`). **Edit C#n** under the case table (`phTcEditHtml`, `phTcEditSave`) opens the complaint (`c.cc`, wins over the seeded short name), formula, modified, herbs a line ("Name 9g"), diagnosis a line and observations a line, for every case; an observation line left as it was keeps its Correlate links. **Remove case** shows only on a case she added: a question, then `phTcRemoveCase` with Undo in the one toast (the case and its place in every block come back; its photos are never touched). Sessions, note photos, Correlate, Integrate and the .ics (the event lists the case number) read an added case like a seeded one. **Days 2 to 4 from her Appointments week** (her 2026-11-10 photo and "i already have it in my appointments calendar. use that to add it to my tour"): the Nanjing tour opens with Day 2 = Tue 10 Nov, Day 3 = Wed 11, Day 4 = Thu 12 (`PH_TC_CAL`, filled once by `phTcDays`, flag `s.calV`), each with its morning and afternoon teacher as her calendar names them (Prof. Huang Huang; Thu afternoon Dr Mei Lifang). It only fills an empty date or teacher, never one she typed; the kind stays Clinic (her calendar does not say). The Appointments grid already shows the tour from her own Me events (the "Study Tour" strip, a block a time), so the grid itself was not changed. **Correction, her 2026-11-10 "nanjing study tour starts on 2nd november" (relayed by B33 C4 LCM bugs): Day 1 is Mon 2 Nov, not Mon 9 Nov**, so the days read from her Appointments week (Tue 10 to Thu 12 Nov) are **Days 9, 10 and 11** (`PH_TC_CAL`), and Days 2 to 8 (Tue 3 to Mon 9 Nov) exist, empty. A one-time move (`s.calV2`, in `phTcDays`) shifts a saved Day 1 off 9 Nov and renumbers the three days made before, only while they hold no case and still carry their seeded date; a day she filled stays as it is. An empty block (no case, no teacher) is not exported to the .ics, so her calendar gets no empty events. **The Week One timetable** (her 2026-11-10 photo of "2026 Canada Jingfang Advanced Study Program, Week One, Mon Nov 2 to Sun Nov 8" and "integrate the tour dates and events to the case organising"): each block now has a **Place** field beside its Teacher (`b.at`, saved on change, the full text in the hover), and the kinds are Clinic, Lecture, Conference, Study group, Ceremony, Site visit, Case review (her timetable's legend; the first four keep their places). Days 1 to 7 are filled once from the timetable (`PH_TC_TT`, flag `s.ttV`) into whatever she has not set: an empty teacher or place, a kind still at Clinic. Day 1 = Opening Ceremony 08:30 Guocui Hall then Prof. Huang Huang's clinical observation (Guoyitang Bldg, 5F; the ceremony is in the morning's Place text), afternoon Dr Zhang Xueguang; Day 2 Prof. Huang Huang (Lecture Hall, 5F) then Dr Liu Minghan (Nanjing TCM Clinic); Day 3 Prof. Huang Huang twice (Nanjing TCM Clinic); Day 4 Prof. Huang Huang then a Special Lecture by Dr Zhang Xueguang (International Jingfang College, Room 616); Days 5 and 6 (Fri, Sat) Conference, full days, Jiangsu Province Hospital of Chinese Medicine; Day 7 the conference in the morning, Dr Mei Lifang's clinic (Nanjing TCM Clinic) in the afternoon. Day 1's morning teacher "Dr Huang Huang" becomes "Prof. Huang Huang" as the timetable has it. The .ics adds each block's Place as its LOCATION. **Week Two** (her 2026-11-10 photo, Mon Nov 9 to Thu Nov 12 = Days 8 to 11; `PH_TC_TT2`, flag `s.tt2V`, filled once the same way): Day 8 Prof. Huang Huang (Guoyitang Bldg, Lecture Hall 5F) then a Site visit; Day 9 Prof. Huang Huang (Lecture Hall) then a Case review with Prof. Huang Huang (International Jingfang College, Room 616); Day 10 Prof. Huang Huang twice (Nanjing TCM Clinic); Day 11 Prof. Huang Huang (Lecture Hall) then a Special Lecture by Dr Mei Lifang (International Jingfang College, Room 616). A block with a kind other than Clinic is exported to the .ics even with no teacher or place. The timetable's Dr Mei Lifang is a Lecture on Thu 12 Nov and a clinic on Sun 8 Nov. **Grid pass** (her synth22 batch of 2026-11-10, items 1 to 4 of 6; items 5 and 6 follow in the next paragraph): (1) a group's heading row merges into its first row ("TOURS Nanjing Study Tour Nov 2026 15"; a group with no rows keeps its heading and Add chip); (2) hovering a case number shows a card with its chief complaint and formula at once (`data-tip`, css, was a slow native title; the last four columns open leftwards), and a small gold dot on the number means it has a session, note or photo logged (`phTcLogDot`); (3) the circles in a tour day's block are dots, not buttons: a dot is where a case was added or placed, and a case is moved in its **Seen in** field in Edit C#n (`phTcSeenSel`, `phTcSeenCur`, one place for a case across the tour); the seminar and book circles still tap, until the Books-from-Sources build; (4) a folded day's line names its kinds after the date (`phTcDayKinds`: Clinic, Lecture and so on, in the order of its blocks). **Books from Sources and the case page** (items 5 and 6): the Books rows ARE the Sources page's library (`phSourceLib`, synced inside `phTcSources`: every library entry is a Books row linked by `libId` and named by its title; a book added in the grid is added to the library once; a library entry deleted on the Sources page takes its empty row with it, a row holding cases stays and the entry comes back; a library book's row has no remove button here, it is removed on the Sources page). The library holds books, teachers and events together, so all of them list under Books. A **case has its own page** (`phGdTcPageOpen`): the Cases tab opens on the grid only; a tap on a case number opens that case's page (table, Edit with Seen in, sessions, photos, Correlate, Integrate), whose head is `‹ Cases` (back to the grid), a chip per case (switch case) and **Side by side · all N** (the same page with every case the grid shows); a case just added opens on its page, a case removed returns to the grid. **Source types** (her "for sources, allow for compiling people and books and multiple source types"): every Sources entry has a type, **Book** (the default: an entry with no type is a Book, so every existing entry starts as one), **Person** (name, role) or **Event** (name, date, place, and "Shows in Cases as a Seminar / a Tour"); `phLibType`, `PH_SRC_KINDS`, fields `type`, `role`, `place`, `date`, `evAs` on `PHARMACY.sourceLib` entries. The Sources page is one A-Z list under a chip bar **All / Book / Person / Event** (counts; `phGdSrcTypeF`); each row carries a type chip, a tap cycles Book > Person > Event and saves; the add / edit card has the three type chips and shows that type's fields. `phSrcLibCite` cites by type (a person "Name, role", an event "Name, date, place"), so the symptom-reference picker lists all three. In `phTcSources`: a **Book** entry is a Books row, an **Event** entry is a Seminar or Tour row (its `evAs`; changing it re-kinds the row, cases kept), a **Person** is never a row; a row holding cases is never dropped (its entry deleted: it stays and re-links by name; its entry made a Person: it stays, with its x back), a grid-only seminar or tour is added to the library once as an Event. The fixed Nanjing tour is not a library entry. **Animation pane pictures and the pulse reference** (her "in the animation pane, show animations that already exist in the app that correlate with the symptoms; for pulse and abdomen, just the pulse and abdomen charts as the pulse abdomen tools in profiles" and "i need to create a reference for pulse charts with the pulses described in fang bing ren"; her picks: small picture, tap to play; one chart per row; no animation = empty; the reference inside the Guide's Pulse tab; each card chart + words + formulas; pulses the chart cannot draw are marked "Your call", not invented): in the Families body-area table (`phGdfCaseHtml`) the right-hand Animations column now holds a 32px picture button per sign that has a Key-sign picture (`phGdfAniTh`, still frame of `phKsSvgHtml`), the **Pulse** row one little pulse chart (`phGdfAniPulse`) and the **Abdominal** row one little abdomen chart (`phGdfAniAbd`); a tap opens the one picture sheet (`phPxOpen` family: `phPxItem` / `phPxTileHtml` have `pc` and `ac` kinds) on that picture, stepping through every picture of the table in page order (`phGdfAniClick`). The big pulse chart is the Pulse page's own two wrists drawn from synthetic marks (`phVisitPulseHalfHtml`; marks built by `phPulseRefOf` from the sign's spec in `PH_FBR_CHART_PREFILL`: Cun / Guan / Chi on both sides, at Skin for Floating, Organ for Deep, else Qi), the abdomen chart is `phAbdChartSvg` from the signs' `abd:` words (`phAbdRecOfKeys`). **Guide > Pulse** ends with "Pulses in Fang Bing Ren": one card per FBR pulse (19), A-Z, with a little chart (tap = the big sheet, stepping through the 19), its words, Rate & rhythm items (rapid, knotted, flooding excess have no box), a "Your call" box where the chart cannot say it (`PH_PULSE_REF_GAPS`, my read, hers to correct), and the formulas that use it with Ren / Bing weights (`phPulseRefAll`, `phGdPulseRefHtml`). The Families table rows are 32px tall now (`.fam .zl`), the Animations column 72px. **Define a pulse on her chart** (her "help me define the pulses using my pulse chart"; her picks: draw it on the real chart, start from my drawing, reference only: the patient ticking is unchanged): each pulse card has a **Define** chip (**Yours** once defined) that opens her Pulse chart's two wrists in a sheet (`phPrDefClick`, `phPrEdPaint`): pick a quality (the four groups, plus Erase a box), tap the boxes (`phPulseCellToggle`: its own rules, one strength a box), Save keeps it in `PHARMACY.pulseDefs[<pulse name lowercased>]` = `{ title, marks, at }` (marks keyed `side:column:level` like a charted pulse); **Back to the first drawing** deletes it. A defined pulse draws from her marks everywhere (`phPulseRefOf`, `phPulseDef`): its card, the Animation pane's Pulse chart and the sheet; its "Your call" gap note goes. The start of the editor is my drawing (`phPulseRefOf(keys, true)`). **The chart connected to the described pulses** (her "connect the visual chart to currently described pulses, e.g. thin pulse"; her picks: both directions, the 19 Fang Bing Ren pulses, tick on a match): (1) on a patient's Pulse chart (`phHxConstitPulseHtml`, so the Pulse page and the Guide's Pulse chart) a block **Described pulses on this chart** sits under the chart: each pulse the drawn chart matches, with its words, its first formulas and a Chart chip that opens the big sheet (`phPulseDescHtml`, `phPulseSignHit`); (2) the **Fang Bing Ren** tab lists **Place a described pulse on the chart**: a tap draws that pulse's boxes (hers if she defined it) on today's chart, adding what is not there and keeping what is (`phPulsePlaceHtml`, `phPrPlaceClick`); (3) **ticking**: a pulse she has defined ticks its Fang Bing Ren sign when every quality of her drawing is on the patient's chart at the depth she drew it, any box, either wrist (`phPulseDefHit`, called from `phFbrChartKnown` with `chartWords.pulseMarks` from `phFbrChartWords`; Floating also counts from any box at Skin, Deep from `phPulseAutoDepth`); a pulse she has not defined keeps the word match exactly as before. The visit and plan charts were not changed (they tick through the same `phFbrChartKnown`, so ticking follows; the two blocks are on the Pulse chart only). **Any depth, and Thin defined** (her "define thin pulse"; her picks: any depth, all three positions on both wrists): a definition can carry **Any depth** (`anyDepth`, a chip in the Define editor): it then ticks wherever its qualities are drawn, whatever the depth (`phPulseDefHit(def, list, any)`); the card and the sheet say "any depth". **Thin** ships defined (`phPulseSeedDef`, built in): the chart's Thin on Cun, Guan and Chi of both wrists, shown at Qi, any depth; its card reads **Defined** (hers, once she saves her own in Define, reads **Yours** and wins; Back to the first drawing returns to the built-in). **Cases · Places · My patients** (her synth22 2026-11-10, her 8 picks; first built as "Grid | By day" the same day): one joined bar (`data-tc-go`). **Cases** (`phTcDayHtml`, the home, `phGdTcView` "day") is the one way into a case: the By Complaint | Formula filter bar, a Place picker (tours, seminars and books that hold cases; `phGdTcDayTour`, the tour with most cases first), a tour's days as chips (her picks 2026-11-11, BUILD-NOTES "Guide › Cases: no ticks": only a day that holds a case and the day she is on, each with its date; "All days ▾" lists every day; Not placed; `phGdTcDay`, the open list `phGdTcPop`), the day's list by block (a row = the formula's person, `phTcPerHtml`, the one body with the formula's build; "n · complaint"; the formula; a gold dot when logged), **side by side** from the open case's own bar: "Compare with… ▾" lists the other cases, a tick box each, "Close compare" ends it (`phGdTcTick`, the open case first; no round ticks in the list; "Working on" chips pick the case Edit and Tag act on), and the case page beside the list (a phone: the list, then the page full screen with ‹ Day). The case page: a bar (Edit Cn, **Tag n ▾** = the Correlate list, the family's card), Edit's form and the Tag list open under the bar, then the table (a two-line head: "C1 · complaint · formula, modified" / who · date · time · kind · teacher; `phTcHeadHtml`), sessions, Integrate. **Places** (`phGdTcView` "grid") is the grid alone: which place holds which case; a tour's days start folded (`phGdTcDayOpen`); "+ Add a place" opens Sources' Add (the grid's own adds are gone); a case number opens that case in Cases (`phTcOpenCase`). **The table organises the notes** (shared by Tour Cases, the Families tables and Compare's Formula cards): a note not yet tagged sits in its row by its words, plain, no score (`phTcSubjOf`, `PH_TC_SUBJ_RE`, entries `un` built in `phTcSrc`; no subject = "Not tagged yet" under Signs · Bing, the rest); a Diagnosis line starting "Bloods" goes to Medical findings, "<pattern> picture: a, b, c" keeps the pattern and sends its listed symptoms to their rows (not twice), dated history reads in year order after the rest; four rows joined the list (`PH_CMP_CASE_GRP`): Head & ears, Sweat, Back & limbs, Skin & hair (a Ren-only look sign stays in Ren · physical & visual, `phCmpGrpRs`); **a row with nothing in it is left out** on all three pages (`_e` from `phCmpCaseParts`, `phCmpCaseRowsHtml`). Herb shorthand reads as the full pinyin (`PH_TC_HERB_CODE`, `phTcHerbNm`; the recipe keeps what she typed; SDH = Shu Di Huang and MX = Mang Xiao, her names the same day; a code not in the list stays as typed and Edit lists it as "Not in the herb list"). **Tag** (the Correlate list) runs in four groups: Sign found · check it, No sign found yet, Tagged, Set aside; buttons Accept / Other sign / Find a sign / Diagnosis. **Similar wording reads as one sign** (her "bad appetite = poor/low/weak appetite"): when no exact wording matches, `phTcSynMatch` reads the note and each catalog sign with same-meaning words made one (through the app's one similar-wording system, `phSynToks`, next paragraph; a tiredness word also says low energy); a sign matches when all its words are in the note and the note names its subject, or the sign has two words or more, or the sign says all the note says; the most specific match per wording, still only pre-filled. A family card lists its tour cases ("Cases" chips, `phGdfTcCasesHtml`), a tap opens the case. Compare's case-shaped view of formulas is named **Formula cards**.

**Similar wording, one system for the whole app** (her 2026-11-10 "create a large similar wording system to connect the synonymous phrases together"): every place that matches written or typed words to the Fang Bing Ren signs reads both sides (her words, and each sign's label + everyday words, `PH_BING_ALIAS`) through `phSynToks`: about 55 phrases first (`phSynPhrases`: SOB / short of breath = shortness of breath, scared of cold = sensitive to cold, ringing in the ears = tinnitus, light-headed = dizziness, heart racing = palpitations, period pain = periods painful, PMS = before periods, farts = abdominal gas, nocturia / up at night to pee = urine at night, weak stream = urine difficult to pass, soft stools = loose stools, brain fog = hard to concentrate, high cholesterol = hyperlipidemia, hypertension = high blood pressure, sweating that does not stop = sweat profuse, ...), then each word becomes its group's word (`phSynGroups`, about 110 groups, the catalog's own word first: bad / low / reduced / weak = poor, fatigue / tired / lethargy = tired, bloated / distension = distention, burping = belching, diarrhea = diarrhoea, piles = haemorrhoids, and the UK / US spellings). Read by: the Tour Cases note matcher (`phTcSynMatch`), the sign search boxes (`phCsToks` / `phCsScore`, the complaint box; a typed word must start a word of the sign, so "gas" no longer finds "gastric"), the chief-complaint reader (`phFbrCcSigns`), the bold highlight in the complaint list (`phSynAlts`), the Guide Families search (`phGdfHits`) and the Compare / case-table filters (`phSynHas`: her words as typed, or every word read as its meaning). Nothing saved changes and no sign is merged with another; only how words are read.

**Guide > Cases, the views row in the top bar** (her 2026-11-13 "mock space saving version" on the Timetable's top; her pick B of 2 mocks, `mocks/2026-11-13 Timetable top - mock A/B.jpg`): on a wide window the row (Cases / Timetable / Places / My patients, By, the Complaint or Formula list, the count) moves into the Guide bar's empty middle, and the band under the bar goes; the Timetable's tour name and its first week share one line. `phTcTopToBar` (run from `phGdAfterPaint` and on resize) moves the body's `.tcd-top` into a holder `div.ph-tc.ph-tc-bar` after the bar's h1, so the page's own `.ph-tc` styles and clicks follow it; it puts the row back if it does not fit on one line or the bar grows past 64px, on a phone (900px and under) and on any other Guide tab. My patients' views row is now a `.tcd-top` too. At 1370 the Timetable's table starts at y96 (was 185); at 1220 with the rail the row is about 90px short and stays under the bar, as before. `phTcPageTop` skips the holder. LIVE 20261113-232100 (her "push live"). Then the Place menu (f9dc4003) made the Timetable's row too wide; her pick "Magnifier + short names": while the row is in the bar the Guide search is a 32px magnifier that opens 260px wide leftwards (on a tap, or while it holds words), and the Place menu leaves out the words every tour shares ("June 2026"; the whole name in its tip and on the tour's line). All four views fit at 1370 with any tour. 80f7933d LIVE 20261113-233700 (her "push live").

**Guide > My patients, vertical space** (her 2026-11-13 "audit the my patients page for vertical space"): less space above (as the other three views); the patient's bar (P# · name, Formula family, Update from her record) is a plain 32px line, no card (53px); a visit's editor (and a Cases session's, the same editor) puts Date, Label and Formula on one row (a phone: Date + Label), Prescription, Note and Add observations at two lines each (drag one taller), the photo strip slimmer: the editor 537 -> 392px, Save on the first screen (y 1020 -> 832). LIVE 20261113-191300.

**Guide > Timetable and Places, vertical space** (her 2026-11-13 "audit the timetable and places pages for vertical space"): both tops are one line as Cases (views + By); a case row (the Timetable and the Cases list) has a 26x32 picture and no 60px floor, a long formula stops at two lines, and a day with cases is 240px wide so names stop wrapping (Timetable 3431 -> 2414px tall, 13 cases on the first screen instead of 8; the Cases list 2305 -> 1733); Places rows are their 32px buttons (40 -> 33px), a day reads on one line on a computer (name column 232 -> 300px), + Add a day and Add to calendar share a line (the whole grid fits one screen: 718 -> 600px). tap-audit KEEP gains `.tcd-pg` (a case row, two lines). LIVE 20261113-184100.

**Guide > Cases, vertical space** (her 2026-11-13, on a screenshot of a case's table: "apply the same vertical space saving rules to whole page", then of its top: "more space saving instead of taking up 5 rows"): one case's table is the Guide formula table's two columns of area cards (gf2 + tc1; 22px sign lines, 26x20 pictures that still play; a case has no Ren / Bing weights, so their empty columns and headings go; 2393 -> 1014px on a computer, 2406 -> 1872 on a phone with no sideways scroll); Cases / Timetable / Places / My patients and By … share one line with no card round By; the case buttons keep one line (the family name shortens with …); a phone's day chips read "Day 1 36" (130 -> 62px); the closed "How it works" row lost its empty band (the Guide formula table too). The first case sits 75px higher on a computer, 119px on a phone. LIVE 20261113-165800.

**Vertical space audit, Formula refill, Communications, Records** (her 2026-11-13 "audit formula refill, communications and the records pages"): Dispense history is the one-line table on a computer again (cards only at 900px or less; a row 129 -> 40px) and its phone card is a line shorter (126 -> 102px); Formula refill tabs 45 -> 32px (head 50 -> 37) and a formula's name and stock word share one line (rows 50 -> 41px; phone 95 -> 77 when no Recipe button); on a phone, a page whose controls ride in the top bar (Dispense history, Photos, Stock movements, Patient directory, All templates, the Guide) gives them their own row under a whole title (titles were cut to 7-61px); the Photos type picker is 180px on a computer so its bar is one line (90 -> 59px). Communications unchanged (already two 28px control rows). LIVE 20261113-161500.

**Vertical space audit, a patient's pages** (her 2026-11-13 "audit care plan, today's visit, tongue and pulse"): Care Plan's findings are one line each (name as a prefix, date at the right; 41 -> 32px; a phone wraps a long one); Today's visit rows tighter (a group's first row 56 -> 50px, the others 3px less; the group name stays the band); the Tongue page with no photo yet shows a 79px box with "Add today's" (was a 267px photo frame) and no empty Past photos. Pulse unchanged (already tight; its chart and layers are her design). The session grid is locked. LIVE 20261113-033200.

**Vertical space first (rule + audit)** (her 2026-11-13 "make the Importance view more space saving too - add a rule to prioritis vertical space saving for the whole app", then "do an audit about vertical space saving"): CLAUDE.md "Fit the screen" has the rule "Vertical space first". Built: the Guide's Importance view (22px rows, OR as a tag on each row, tight group heads; Gui Zhi 1074 -> 738px); the phone's Patient profile (filter chips one sideways-scrolling row, an empty Scheduled dispenses is only its "+ Schedule a dispense"; the first patient 95px higher); Appointments on a phone (one day's view drops its "FRI 13" head; the hours start 48px higher). The audit's table: BUILD-NOTES.md "Vertical space audit". LIVE 20261113-032100.

**A formula's table in two columns** (her 2026-11-12 "improve the row heights and make it more space saving. i want to see as many symptoms on page as possible. give me 2 mocks"; her pick B): the Guide's formula table (group Area, cover Off, `phGdfCaseHtml`, table class `gf2`) is two columns of area cards: the area's icon + name as each card's top band, one 22px line per sign, Ren / Bing weights 24px wide, its picture a 26x20 thumbnail (a tap opens the film as before); the Ren / Bing header drawn once per column (`th.c2`). Gui Zhi: about 35 signs on a 900px screen where 9 fitted. A container narrower than 460px (a phone) is one column; beside the open formula list it stays two. CSS only, apart from the class and the second header. SAVED.

**A tour note that says "no" is not the sign** (2026-11-12, found by the C22 session: 51 of the 303 pre-filled tour notes held a no / not / never, about 43 pre-filled as the very sign they deny, "No itchy skin" -> Skin: itchy): the similar-wording match (`phTcSynMatchNeg`, wrapping `phTcSynMatch`) reads the note's parts (split at , . ; and at but / however / though); a part that still says no / not / never / without / none / nil / denies after the app's similar-wording phrases ran ("sweating that does not stop" = profuse sweating, "can't sleep" = poor sleep, "no appetite" = poor appetite stay positive) is negated, and a part opening with the negation negates its list up to a "but". A match is kept only when its sign shares a word with a part said without a negation (or the sign itself says none / absent). Her PH_TC_MATCH list and a sign's exact words are trusted as before. All 1316 notes: 41 wrong pre-fills gone; "Pulse not very deep, slippery", "No bitter mouth, but dry", "Weak pulse, no force" keep their right sign. SAVED.

**Her own band and rail, stripped down** (her 2026-11-13 "the top row and left column looks really really busy ... i dont look at all those elements. audit what i need - mock solutions"; two mocks on the real page, `mocks/2026-11-13 My profile band + list - now / mock A / mock B.png`; her 4 picks). Her record only (`phFastIsMe`); a patient's band and rail are unchanged. **Band:** her name and the cycle day (the drop + CD n, opens Cycle); no Me tag, no age, and the fast / herbs / meals / steps / habits / next-patient chips are off (`PH_MINE_BAND_QUIET`; the Meals page's Fast card, the pages and This week keep those facts). **Rail** (`presFlowRailHtml`, `meQuiet`): no name card (the ‹ Menu chevron alone in a slim row, no line under it); every page stays, Body · Life · File, with no count, date, tick, "n left" or badge at a row's end except Cycle's CD n (each one in its row's hover, "Habits · 0/3"); no Profile step; "File" without "once"; Today's visit, Fertility & cycle, Fang Bing Ren, Care Plan, Treatment, Dispense and the Clinic pages fold into one **Treat myself** row ("Visit · Care Plan · Dispense") after File, opened by a tap (`data-flow-treat`, `presFlowTreatOpen`, this tab only) and open while one of its pages is the page. The phone's drawer is the same list. Measured first (read-only, her Chrome, 30 Oct to 13 Nov): meals planned to 8 Nov and had 1 to 5 Nov, 8 fasts, herbs ticked 3 and 5 Nov, 7 to-dos, the Study Tour, routines; no workouts, habits, birthdays, money, code, tongue or abdomen. LIVE 20261114-015800 (her "push live").

**A patient's band, simplified** (her 2026-11-12 "this section feels like it has redundant information that i never look at or need - simplify it", her picks): the band is one line: the name, age, her cycle day (`presBandSubText` now returns only the CD, or a cycle plan's own CD / "no period logged"; the plan's name and its phase chip left, the Care Plan page says both), a saved Medical alert (amber, 32px). Gone: the "/ Page" after the name (`.ph-band-page` hidden; the rail still lights the page, the phone's bar still names it), the empty "+ Medical alert" (it is on Patient details now, beside her sex: `phBandAlertHtml` in `phPdPageHtml`), the camera button (photos: the Photos section, the Tongue page), and the name again at the top of the left list (`.ph-rail-who` keeps its fold arrow; her own record keeps "My profile").
**No top row on a computer** (her 2026-11-17 "i dont like this top row and first column design. make 2 mocks to make it more simple", then "i dont want the top row at all"; her picks on `mocks/head-rail-mock-2026-11-17.html`: C, teal kept, no This visit box, Next up = a gold dot, steps on one line, age · cycle day quiet, Book appt. alone; BUILD-NOTES "No top row"): from 641px a patient's page has no band; the page starts at the top. The rail's head (`presRailIdHtml`) holds what the band held: ‹ close (`data-pres-close`) and the name (a tap edits it, `data-pres-name-jump`), age · cycle day (`presBandSubText`; ✦ on a first visit), today's red flag (`phRfBandHtml`; `phRfBandSync` repaints the rail) and a saved medical alert (`phBandAlertHtml`, a tap edits it in place), then Book appt. (white) · search · photo (circles). Text left the head: Messages is in the rail. Search keeps its own box: the rail's circle (`data-ps-ic`) opens the band's box, and the band shows on a computer only while a search is on (`.ph-ps-sopen`: the box at the right, its results and find strip; name and buttons hidden), gone again when the search is cleared. The rail: no This visit box and no Next up card; the next page's row carries a small gold dot (`.ph-rail-nx`, title "Next up: ..."; none on the open page); each step and each ⋯ More is one line (the second line is its hover); group heads are the word alone (File, Log, Clinic, Today's check); ‹ (fold to icons) sits at the rail's foot (`.ph-rail-foot`). Folded, the head is ‹ and three circles (Book appt. drops its word). Her own record: name and CD, search and photo, no Book appt. The phone is unchanged: its one-row band and rail bar stay, and the rail drawer has no head.

**A patient's Summary** (her 2026-11-12 "build the one-page summary - to include abdomen pulse symptoms etc - like the case study table"): a third button on the Fang Bing Ren switch (Fang Bing Ren · Patterns · Diagnosis · Summary; `data-fbr-sumv`, view state `phFbrSumFor` = the patient it is open for, any other flow tab closes it). One page in the case study table's own rows (`phFbrSumSrc` -> `phCmpCaseParts` -> `phCmpCaseRowsHtml`, one column, the learning table's pictures): every sign ticked for her (`phTriEffective`, the switch's own count) on its row, Ren and Bing columns showing ✓; each row's newest chart in words ("Chart · ...", tongue, pulse, abdomen on the Objective side: `phCmpAbdObj` reads "Chart · " as objective); Bing · diagnosis = her complaints (Western) and the patterns that read likely or she agreed (Chinese patterns, marked `pat`); Prescription = the open prescription in grams. The head: name, age and sex, signs ticked, the Fang Bing Ren leading family, today's date.

**Patient profile: search by sign** (her 2026-11-12 "allow for me to search my patients based on signs and symptoms e.g. hot above umbilicus cold below"): the Patient profile search box (`presSearch`) still finds a name, formula, herb or notes as before, and also a patient whose recorded findings her words name (`phPtSxHits`, read through `phSynHas`, the one similar-wording system). Read per patient (`phPtSxLines`, kept for the search, dropped when the box empties): every kept day of the abdomen chart (`phFndDays`): its words, each mark placed above, at or below the umbilicus, "hot above the umbilicus, cold below" from her marks (warm above, cool or cold below) or from her two temperatures when epi (CV12) is 1 °C or more over lower (CV4) (CV4 is normally the coolest spot, so a smaller gap is not called it), and the reverse; tongue and pulse on every kept day; her Fang Bing Ren ticks (label + everyday words); the chief and other complaints. A row found this way shows the finding that matched and its date (`phPtSxHtml`; "+n" lists the rest on hover); a newer day first, a named finding before the chart's own words. The box reads "Search — name, formula, condition, sign…". A word under three letters searches names only. On a phone (900px and under) the page's Sort pills and filter chips are the app's chip (32px, 6px corners, 13px words), the search box 32px tall, "+ Schedule a dispense" 13px words (her 2026-11-12 "fix the phone sort pills too").

**Guide › Cases opens on the Shelf** (her 2026-11-25, the PA Case Study Manager's bookshelf mock + her picks: one 0.2 s move, the full case page, marks + card file, Cases opens on the Shelf; BUILD-NOTES "Cases: the Shelf"; NOT live): Shelf is the first view (`PH_TC_VIEWS`, `phGdTcView` "shelf"; the sidebar's / place bar's Cases opens it); each tour a shelf, A–Z by date (`phTcTourSort`), a session a volume (its width = its cases, `phTcShelfHtml`); the Guide's search and the filters (`phTcPass`) lift the volumes holding a match with a count and dim the rest; a volume opens its first case (the first match) on the Case view, the full case page; Mark on the case bar (this device, `lcm-tc-marks`); Card file / Marked n list the cases as cards. Tours only: a book's cases stay off the shelf. Never a second case page or search box for it.

**Guide › Cases › Patterns** (her 2026-11-13 "too boring and flat ... no sense of workflow for analysing case patterns quantities and complaints and formulas"; her picks B + D of four mocks): a fifth view (`phGdTcView = "pat"`, `phTcPatHtml`; the views `PH_TC_VIEWS`, one dropdown on a phone). It counts the place picked (the Timetable's Place picker, All tours too) and a day of it (Whole tour or Day n): Complaints by group (since 2026-11-17 ONE table with the formulas beside each condition, see "Cases tidy" below), each bar split by the formulas used in their family colours (the groups a DRAFT, `PH_TC_GRP`; Edit groups renames a group and moves a complaint, `PHARMACY.tcGrp = {ren, mv}`, written only by her edit); Formulas by cases with their top groups; Complaints × formulas (the top 8, a tinted count a cell); Herbs by cases with every dose as a dot on one line (the middle dose gold). A tap on a bar, a herb or a cell opens those cases in Cases on that place and day, named by a chip (a group `phGdTcFg`, a herb `phGdTcFh`, a formula the By Formula pick); every view shares the one filter (`phTcPass`). **Formula in numbers** (pick D, "some precriptions are 2 or 3 or 4 formulas combined"): under a case's head (`phTcRxHtml`, the one-case and the session table; the one-case table's Inventory and Book / lecture rows are hidden): the formulas numbered in their colours, then one A–Z grid for the whole prescription: each herb's formula number, this case's grams, her own recipe's grams and the change (Same, +g, −g, Added, Left out), and every case of that formula on the same tour as dots (this case ringed). Without a recipe of hers those two columns go. LIVE 20261114-005300.

**Guide › Cases › Find** (her 2026-11-15 "build a page where i can filter cases based on - conditions - formulas"; her 8 picks; BUILD-NOTES "Find, the cases by condition and formula"; LIVE 20261116-000600): a view beside Summary, Case, Timetable and Organise (`phTcFindHtml`). Its ticks ARE the shared filter (`phGdTcFg` the groups, `phGdTcFc` the complaints, `phGdTcFf` the formulas; `phTcPass` = any ticked condition AND any ticked formula), so the left list, the bar's count, Summary, Case and Clear follow them; on Find the bar has no Condition / Formula menu and no chips for them. Lists: the condition groups A–Z (Other last), each opening on its complaints (a ticked group = all of it; a dash = some), and the formulas A–Z with a search (13, then + n more; a combined prescription counts under each formula); each side counts what the other side leaves; tick rows are real tick boxes whose long names wrap (`.tcf-k`); side by side from a 420px pane. Grid: the groups × the 8 formulas with most cases, a tinted count a cell (a cell = that pair, a group = the group, the All row = the formula), scrolling in its own box with the names kept. Under both, the cases found (Case, Complaint, Formula, From; the left list's order; 8, then + n more); a row opens the case on Case with the ticks kept. **In motion** (her 2026-11-16 "dramatic animated elements", on the shared MOTION kit): the counts roll, each row's share bar (`.tcf-bt`) sweeps as the other side changes, new rows cascade in, a tick pops with the gold ring, the grid rains in and a pick lights its row and column in gold, the cases found slide in with a gold wash (`phTcFindFx`; none under reduced motion).

**Guide › Cases, every note read as its Fang Bing Ren sign** (her 2026-11-16 "help organise the symptoms as best to correspond with fang bing ren signs"; her 11 picks; BUILD-NOTES same day): each case note shows as its sign (`phTcRead`: the case's own `fbr` map, `PH_TC_FBR` for tour notes, then the word matcher), her own tag first; sure readings show their number at once, unsure ones are dashed gold (Tag n counts them); a later visit's change is a gold tag (better · gone · worse · new); a note with no sign stays in its row, "no Fang Bing Ren sign"; a condition that is a sign also shows in its row; a tap on a line opens its sign choices (one joined bar + No sign + Find a sign), a choice is her tag. Integrate takes accepted signs only. Family set where the formula is plainly a FBR formula (`phTcAutoFam`). A book's readings live in its cases file, never in the code.

**Guide › Cases: the search box** (her 2026-11-16 "i tried to search signs from the cases and it doesnt work"; BUILD-NOTES "the search box finds cases by a sign"; LIVE 20261116-195200): the Guide's search box narrows Cases through `phTcPass` (`phTcSxOk`): a case stays when ONE of its lines (a sign with its tagged sign's words, the complaint, a diagnosis, the formula and its changes, a herb, a sentence of the notes, a later step, the name) names the words, the patient search's rule (`phSynHas`). The list, the count, Summary, Timetable, Organise and Find follow; a found row names its line (`phTcSxHtml`).

**Guide › Cases tidy + a patient's Similar cases** (her 2026-11-17 synth22: "refine this ui and make it more organised, it feels like too many chips but not without logic. use better words and organising displays" and "allow me to search similar cases with my patient profile open e.g. if their profile chief complaint is burning mouth syndrome, i want to search other burning mouth syndromes in my database"; her picks on `mocks/cases-similar-2026-11-17/mock.html`; BUILD-NOTES "Cases tidy + Similar cases"; LIVE 20261117-185000). **The bar** (`phTcBarHtml`): ‹ patient (from Similar cases) · From · Condition ▾ · Formula ▾ (`phGdTcMenu` = "cc" | "fm", each its own kind A–Z; the list opens under its own button, or under the whole bar at 900px and under, where each row shows its case count, `data-n`, in place of the case numbers; 2026-11-22) · the search's words as a chip ("“words”", or "Like: <complaint>"; its × clears the search, `data-tc-sxx`) · the ticked chips · the count · Clear (it clears the search too). Group is one select on the list's own head (`phTcListHeadHtml`, "Group: Day / Source · Condition · Formula", `data-tc-gbsel`). A row's tags are plain grey words joined by " · "; the found line's words are gold (`phTcSxMark`). **Summary › Conditions is one table** (`.pt-g1`): each condition's bar (its formulas' colours) and count under its name (a tap narrows the list), its formulas beside it, a category head across the table, "Conditions · Draft · Edit groups" in its head. "Condition" on every Cases control; a case's own line keeps "complaint". **Similar cases** (`phSim*`): a patient's complaints (main first, each one a chip; `phSimCcs` = `phCxItems` without signs) searched in all her cases (`phTourCases`, the patient's own clinic case left out) by the Cases rule (`phTcSxHitsQ`, never a second search). The complaint's words, and a word that finds nothing is dropped (`phSimFind`: the whole phrase, then one word less from the end, then single words, longest first); the box shows the words used and takes her own (`phSimQs`, per patient and complaint, this session; an empty box goes back). Same complaint first, then "In a sign or note" (a sign, diagnosis or notes line), by source and number: ordering only, nothing labelled a pick. One path, three doors: "N similar cases ›" on the complaint's panel on Today's visit (`phSimChipHtml`), the rail page "Similar cases N" under Fang Bing Ren (`presAssessSections` id `similar`, the count a badge), and its "Open in Cases ›" (Summary, "‹ <patient>" back = `phGdTcBack`, the chip "Like: <complaint>"). The pane is the Cases case page itself; its controls work there (`phTcClick` reads `.ph-sim`; `renderPhGdBody` repaints it through `phSimRepaint`; a pick there leaves the Guide's own view alone; on the phone it scrolls to the case). Her own record has none. **Today's visit:** an open ▾ menu on a complaint or sign row sits above the rows under it (`.ph-cx-row:has(.ph-cx-menu)`, z-index 45); its items are 32px. A rail row's count badge no longer takes the Blood tests' 16px top margin (`.ph-rc` is both; a row with a badge was 34px).


**Guide › Cases: the OneNote files sit in their tours** (her 2026-11-18 "did you fix the tour cases ?", a picture of the source list showing three "(OneNote)" rows beside the tours): `phTcOneNoteJoin` (called at the end of `phTcSources`) moves the cases of any non-fixed tour row named `Nanjing Study Tour June|Nov 2026 · … (OneNote)` into the built-in tour of that name, each into its day and block by its key (`PH_TC_ONENOTE_AT`, from the re-made files in `backups/cases-hh-june-17-…`, `…-june-18-…`, `…-nov-days-9-11-…`; a key not in the map joins the tour unplaced); the emptied row and its library entry go (kept if the entry holds a note). Once: with no such row it does nothing. `phTcPlaceIn(s, c, x)` is the one place-into-a-day helper, used by it and by `phTcImport` (which now keeps a tour's unplaced cases in `s.cases`).

**Guide › Cases: a step's own modification line; a newer cases file names its formulas** (her 2026-11-16 "this is not 'originaly formula' ... e.g. liu wei di huang wan modified"; BUILD-NOTES "Lyttleton's Original formula named"; LIVE 20261116-165000): a case's formula is its base formula(s) and `mod` its changes ("+ … ; − … ; X for Y"). A step shows its own line (`s.mod`) or, when it repeats the case's formula or names none, the case's (`phTcStepMod`); a step with another formula has none. The step box has a Modified field (whole row). Organise › Import: a card already loaded takes a newer file's formula name and line only where it still says "Original formula" (`phTcImpNames`), never over a name she typed. The Lyttleton file names all 68 (DRAFT, Claude's reading); its table is local, `mocks/formula-names-2026-11-16/`.

**Guide › Cases: the tour's formulas in numbers + a slimmer case page** (her 2026-11-14 synth22: "the formula table is a bit too big for what it is communicating. i want a mass analysis of formulas used in tour, number of formulas, how many formulas are repeated etc etc" and "audit page to reduce redundant information on page"; her pick "Inside Patterns", then 4 picks on mocks of the real page, `mocks/2026-11-14 Tour formulas - *.png`, `Case page slimmer - *.png`). **Patterns** has a Complaints | Formulas switch (`phGdTcPatTab` "cc" / "fm", `data-tc-pattab`) beside the day picker. Complaints = the complaint bars and the Complaints × formulas grid, with "n cases · n groups". Formulas (`phTcPatFmHtml`) = a number strip (cases, formulas, repeated = in 2 or more cases, used once, combined = prescriptions of 2 or more formulas, modified, herbs); "Formulas in a prescription" as one segmented bar (1, 2, 3, 4+, none); Repeated (the top 12 + All n) with "Used once · n" folded (`phGdTcPatOnce`, `data-tc-patonce`; a row opens that formula's cases); Given together (the top 10 pairs given more than once); a Teachers table (cases, formulas, repeated, most used; only when one tour is picked); Herbs. Nov 2026 tour: 141 cases, 77 formulas, 39 repeated, 38 once. **The one-case page:** one title line (case, complaint, formula; the day and place are the list's, `phTcHeadHtml(c, when, bare)`), the patient line under it; no Family row (side-by-side columns keep it, `phTcFamSel`); the case bar holds the family picker (`.tcd-fam`, not in multi mode) and a 32px round book button that opens the family card (`.tcd-card`, `data-tc-card`) instead of the family-name chip. `phTcRxHtml`: one formula = "Prescription" + the change line + the grams; several = the numbered keys (no "n on this tour"); without her recipe the herbs are columns (below); with her recipe the A–Z table keeps Your recipe and the change but no longer the tour-dots column (the tour picture is Patterns › Formulas now). LIVE 20261114-023900. **Since 2026-11-14 a prescription of 2 or more formulas shows each formula separately** (her "display the formulas separately"): a block a formula (its number, name, this case's grams and her recipe's grams), its herbs A–Z against her recipe of that formula only; herbs under no formula last ("Other herbs"); the head is "Prescription" + the change line + the totals, the written line only what it adds ("Alternating") (`phTcRxHtml`, `.rx-fh`, `.rx-gb`, `.rx-rg`). LIVE 20261114-210200. **Without her recipe the prescription is columns** (her 2026-11-14 "a but swap column and row, so the first formula is in the first column", herbs A–Z; LIVE 20261114-213200): a column a formula in prescription order (its number or colour dot, its herbs A–Z with grams), Added (blue dot) last, the total at the right; a herb's bracket words from the modification line small under it, a modification that says more stays whole under the columns; the phone stacks the columns full width (`.rx-v`, `.rx-col`, `.rx-hr`, `.rx-vt`). A case from a source that is not a tour (a colleague's, a book's) is numbered from 1 in that source and names it at its foot (`phTcSessNo`, `phTcFromWords`); Wei Di's case (her colleague, 2026-11-14) is a file she imports, never code. **The case list folds** (her 2026-11-14 "make the column on the left collapsible"): a round ‹ beside its first heading folds it to a 40px column of case numbers (`.tcd-pn`, a tap opens that case; `.tcd-sep` between clinics), › opens it; this device remembers it (`phGdTcListFold`, localStorage "lcm-tc-list-fold"); folded, the one-case page has no 760px cap; a phone has no fold. LIVE 20261114-210200.

**Whole-app audit: a fact said once on a page** (her 2026-11-14 "do a full audit of the app the reduce redudndant features and words on pages", then "do the whole app"). Words fixed directly (a86e2c63): Inventory / Stock movements / Dispense history show their count under the filters only while a filter narrows the list (the title has the total; `phCount`, `phLogCount`, `presLogCount`), and "Show all n" only past 15; Stock statistics has no title count (its first tile says it); Stocktake's scope buttons read "Herbs / to check / 161" (the number once); Relocation has no "No move date set yet" beside "No date set"; To order and Formula refill drop the title count the first tab repeats (refill keeps "n herbs short"; To order's update in place writes "" too); Patient directory rows say where they are on file once; Appointments List rows have no "no focus yet" and the day heads no year ("Mon 9 Nov"); the appointment popup says "New to you · first visit" once (the summary drops its "First visit"); the Care Plan's Course button drops the plan name its title already says. **Her picks A–D** on pictures (`mocks/2026-11-14 Audit A-D *.png`, 0caa804c): A Patient details' card has no name and no Text (the top bar has both; the name box `#presEditName` is `hidden` until a tap on the top bar's name, `presNameOpen`, so renaming is unchanged); B the Dashboard on a computer has no To order / Formula refill buttons (the side list and the sections open them; the date keeps `margin-left: auto`); C a patient with no plan sees only "+ New Treatment Care Plan" (`presTpPlanTabsHtml` returns "" with no plans); D Today's visit band has no Formula (Treat has it with Fill in). Left as her dated picks: Fang Bing Ren's two pages under its step (2026-10-12 pick D), the rail's "Log · everything dated" group head, Compass's per-row "Red flag" tags. LIVE 20261114-201900.

**Terse patient pages** (her 2026-11-18 "based on my previous requests for simplifying pages, do the same for all pages in patient profile", then "i want it to only have essential elements and no annotations or instructions. more terse design"): CSS "TERSE PATIENT PAGES" (end of the main style, scoped `#presPanel`) hides every empty-state line, how-to line, legend, caption, "why" note, source tag and info dot on the 26 patient pages; empty-state words in shared classes carry `.ph-tz`; "Next: X →" is "X →"; "55% likely" is "55%"; Ren's title is "Ren"; a Timeline item's template note moved into its name's hover. CLAUDE.md "THE LOOK" › Terse is the rule. Status: SAVED, not live.

**Ask her merged into Fang Bing Ren** (her 2026-11-18 "i need to either simplify ask her page to merge with fang bing ren - because it feeds into it", then "make it even more simplistic"; picks "One line per area", "One or two words", the Key signs + all other signs lists out): no Ask her page (out of `PH_VK_ORDER`, the default orders, `PH_EXAM_STRIP`; "askher" goes to "patterns"). Fang Bing Ren's left side (`phClLeadHtml` + `phClHtml`): lead line (top formula %, "Same as last time" on a return visit, Usually / Now joined bar), then one line per area (`.ph-cl-ln`: name, "n of N", Normal, chips `.ph-cl-c`): Ask next ↻, the complaint's subjects A to Z, Ask her's topics (basics + answered open at first draw, the rest under "More areas"; a line once open stays put this visit). Normal = every sign in the line No (`data-cl-norm`; an Ask her topic also keeps `cell.none`); a second tap takes them back. Short chip words `PH_AH_SHORT` are DRAFT (her wording to check). `phTriRefreshSoon` also runs on an 80 ms timer where frames do not run. Status: SAVED, not live.

**One chip look + three weights** (her 2026-11-18 "audit app rules to cement current and future coding to follow minimalistic organised design with consistent chip boxes and fonts"; picks "Three" weights, chip words "Semi-bold"; CLAUDE.md "THE LOOK" at the top is the rule, BUILD-NOTES "One chip look" the sweep): weights 400 / 600 / 700 only (734 source settings moved: 500 to 600, 800 and 900 to 700); every chip's words 600; chip lines 1px; picked / main fills the solid page colour; boxes you type into, joined bars and the stray chips 6px; a glyph alone 18 (16 phone); the patient pages' off-scale sizes onto the scale. CSS "ONE CHIP LOOK + THREE WEIGHTS" after "ONE TYPE SCALE" at the end of the main style. style-audit.js now also returns `offWeights`, `chipLooks` and `looks`; tap-audit.js keeps rows / heads / tiles out (`KEEP`) and no longer calls a joined bar an icon.

**Fang Bing Ren: a No pulls a formula down** (her 2026-11-18 "currently the formula grading system is only adding to the percentage but not removing. e.g. phlegm adds to ban xia but lack of plum pit qi doesnt ... a formula becomes less likely if it doesnt fit some of the core signs"; her picks: its 8 strongest signs, a No takes away what a Yes adds, the screen shows only the lower %; BUILD-NOTES "a No pulls a formula down"): `phFbrRank` = (Yes points capped at the ceiling − `phFbrNoPts`) / ceiling per side. Core = `phFbrCoreLines`: the 8 strongest lines the ceiling counts (an `or` line once; ties at 8th = the ones her table lists first). Only HER No taps count (`phFbrRealNo` reads rec.tri today's Bing / the Ren), never the effective picks' false (that is "nothing says it yet", about 400 a patient). Shown % never below 0; the order reads the signed `raw` (and `bR` / `rR` for one side), so a ruled-down formula sits under the untouched ones. The Ren page's then-vs-now % uses the same rule.

**Fang Bing Ren: one list for the complaint** (her 2026-11-18 "improve this page. i want it to improve the workflow of choosing signs and symptoms corresponding to chief complaint. make it more simple, i dont really use that diagram, keep colours minimal"; her picks + full mock `lcm_fbr_cc_list_full_mock`, "Yes, build it"; BUILD-NOTES "Fang Bing Ren: one list"): under the chips (complaints first, then Everything; Search) ONE lead line (top formula + %), heads Now (Bing) · Usually (Ren), **Ask next** (Quick assess's splitting questions, held still until ↻, `phClAsk`: her "when i select yes or no, the list changes"), then on a complaint its own area's signs (`phFbrCcLift` ∩ the areas of the complaint's own signs; by subject A–Z, a Bing sign and its Ren twin one row, Yes / No each side, "–" where a side has none, "n of N"), **Its formulas' key signs** folded by area (`phClOpen`; areas under 10 rows share one row), **All other signs ▸** (`phClAll`) = the board (open by itself on Everything, a formula filter or a search). Yes = the case colour, No = grey; answering never moves a row. Gone from the page: the body figure, the Quick assess card (Today's visit keeps its own), the Energy grid, the All / Ticked / Still to ask switch, the Bing / Ren bands (`.ph-sh-lanes` hidden). `phClHtml`, `phClAskRows`; taps are the board's (`data-tri` / `data-tri-no`, `phTriPaintNow` paints `.ph-cl-yn`). (since 2026-11-22 the lead line, the Usually | Now switch and the open board of the page's default view are replaced: see below; the Everything chip still opens the board by itself)

**Fang Bing Ren funnel (2026-11-22, her 2026-11-16 picks; BUILD-NOTES "FBR funnel, built"; LIVE 20261122-140500).** Page height on a pretend patient with a complaint, 1220 / 360: 11,830 → 2,342 (nothing ticked; 2,654 with signs ticked and the check showing) / 18,018 → 2,458; her own record (no complaint) 6,514 → 1,565. Reasons: the page opens on the main complaint (was Everything, the whole board), the board is "All signs", closed until she taps the Everything chip or All signs, the formula column is eight tiles + Others (the rail was a 110-tile scroll box and its fold button), Ask next is one line. Markup: `.ph-fbr-funnel` > `.ph-fbr-top` (`phFbrLookHtml` + `.ph-fbr-views`) > `phFbrFunnelHtml` (`.ph-fn-grid` | `.ph-fn-steps` | `.ph-fn-one`) > the "All signs" `.ph-cl-fold.all` > the board (`.ph-tri-cols`) only when All signs is open, a tile filter is on or the search has words. State: `phFbrView` (localStorage `daybook-ph-fbr-view`), `phFbrStep`, `phFbrOthers`, `phClAll`, `phClOpen` (the "seen" / "more" keys carry the side). Taps (`phTriClick`): `data-fbr-view`, `data-fbr-step`, `data-fbr-others`, `data-cl-all`, `data-ah-same` + `data-ah-m`. `phCxFbrJump` sets the step that holds the sign. The shortlist tiles are the old `mosaicTile` (a tap = the tile filter, as before). `phFbrRailFold` and the rail's fold handler are dead (left in place).

**Diagnosis since 2026-12-04 (BUILD-NOTES "Diagnosis: Table only, one-box sign cells, Came-for Link chip; lower belly by side"):** the Table is the only view (no view bar; Columns, Steps, the Fang check and their CSS removed); the sign board heads each column once with Bing | Ren (sticky `.ph-bd-hd`) and its tick cell is one box (no dot, ✕ on hover); key signs list the ticked ones first among equal weights; Came-for items typed as words carry a Link chip (`phCxLnkHtml`) until linked to a sign; left / right lower belly and shao fu ji jie are their own Bing signs (`PH_FBR_LLQ`).

**Chart sheets (2026-11-30, BUILD-NOTES "Fang Bing Ren as chart sheets"; commit only, NOT live).** Table view (`v-table`) is one ruled sheet
under the chart head (`phFbrChartHtml` replaces the mosaic bars there; Columns and Steps keep the mosaic tiles). All signs is the same
sheet (`phFbrBoardHtml`'s board unchanged in data and write doors, only its markup is the chart look). The page's tools move into the
visit's chart head on a computer (`data-tri-head`, `phFbrHeadToolsHtml`; `phTriRefresh` keeps it in sync) and sit on the card's own bar
below that width and on the phone. Short words for the long signs (`PH_FBC_SHORT`, `PH_FBC_ONE`) are display only; the full words are
every row's hover title.

**Fang Bing Ren: a tick shows at once** (her 2026-11-18 "when i click on these buttons, theres a lag"; BUILD-NOTES "a tick shows at once"): a Bing / Ren tick or ✕ writes, then `phTriPaintNow` sets that row's look from what was saved (on / no, the check circle, aria-pressed), and `phTriRefreshSoon` runs the full `phTriRefresh` after that frame is drawn (taps in a row share one). Anything else drawing the page still calls `phTriRefresh` straight away.

**Guide › Cases › Timetable** (her 2026-11-12 "give option to view all cases from all days and everywhere in a master timetable format"): a fourth view beside Cases, Places and My patients (`phGdTcView = "tt"`, `phTcTtHtml`). Each tour holding a case reads as her timetable photo does, a week a table: the days across (Day n + date, its case count; today's head gold), Morning 8am–12pm and Afternoon 2pm–5pm down, each cell the block's kind and teacher (the place on hover) and its cases as the Cases list rows (the formula's person, "n · complaint", the formula, the gold logged dot). **Case numbers** (her 2026-11-13 pick C): the "n" on a Timetable card and a Cases (by day) row counts from 1 in each clinic, morning and afternoon (`phTcSessNo`, tour-number order, a filter never renumbers, never saved); the tour number C1–C141 stays the case's name, on hover, on its page (whose second line adds "case n"), in Places, a formula's Cases, Compare with and Working on; a case in no clinic reads "C5". Then every seminar and book with its cases, then the cases placed nowhere. The Complaint / Formula filters apply to the cases (every day stays). A case opens in Cases (`data-tc-toggle`); a day's head opens that day (`data-tc-ttday`). **The Place picker** (her 2026-11-13 "how do i filter the cases based on the tours", pick "Add it"): the bar starts with the Cases tab's Place dropdown (`phTcPlaceSel`, list `phTcPlaces`: All tours, then the tours oldest first (her 2026-11-14 "organise in chronological order", `phTcTourSort`: the first dated day, else the month in the name), then seminars and books with cases A–Z); a pick shows that place alone (a tour with no case yet shows its days). One pick for Cases, Timetable and Places (`phGdTcSrcF`): Cases shows `phGdTcDayTour`, which follows a pick, and All tours leaves Cases on its own place; a case opened from elsewhere moves a pick to its tour. The picker is as wide as what it shows: All tours keeps the top one line at 1220, a picked tour's name wraps it to two. A day holding cases is 210px wide; an empty day stays narrow; the table scrolls sideways inside its box with Morning / Afternoon held at the left. **Add to calendar** (her 2026-11-10 "include option to sync my calendar with the november tour"): an "Add to calendar" chip under a tour's days saves a .ics file (`phTcIcs`, `phTcIcsDownload`) with an event for each day's morning and afternoon (8am-12pm, 2pm-5pm; title = tour, day, Morning or Afternoon, kind, teacher; description = kind, teacher, the case numbers in it); Google, Apple and Outlook calendars import it. The Nanjing tour's times are Asia/Shanghai (Nanjing) time, any other tour's are floating. A day without a date is skipped, so each open day has a date box under its name (`data-tc-ddate`; folded, the date shows in the label). Each block has a fixed UID, so importing again updates the events. It is a file she imports, not a live link: a later change here needs the chip again. **Cases view** (her 2026-11-09 "table comparison is just case 1 signs symptoms row, pathology row and prescription type of table format", mock first; her picks: a Cases | Tables switch on the Compare tab, every sign, Pathology = the Diagnosis rows): `phCmp.view` ("tables" is the default; view state, never saved), `phCmpCasesHtml(cols)`. One column per picked formula (Case 1, 2, 3; the head in the formula's own colour), fifteen rows (her 2026-11-09 synth22 list, mock first, her picks; `phCmpCasesHtml`): **How it works** (the formula's animation, `phFpThumbHtml`, a tap opens it big; its own row, and the row head is a toggle, `data-cmp-anim` / `phCmp.anim`, that collapses it to a thin row; open by default), **Ren** (its 3 strongest Ren signs and the Ren count), **Bing · diagnosis** (the formula's "Diagnosis:" signs with a plus weight, once each, A–Z; this is the old Pathology row, since Bing is the diagnosis), one row per sign group in this order: **Tongue** (Tongue + Tongue coat), **Pulse**, **Abdominal**, **Sleep**, **Mood** (Mind & mood), **Energy**, **Family history**, **Medical findings** (the Blood pressure signs; X-ray, scan and ultrasound have no formula data yet, so they show nothing), then **Signs · Ren, the rest** and **Signs · Bing, the rest** (every other sign), then two Prescription rows, both in grams: **Prescription · Inventory** (her own recipe for that formula, `phCmpCol(id).rec`, each herb in grams and the total; "Not in your formulas" when she has none) and **Prescription · Book / lecture** (the classical recipe, `phCmpCol(id).classic`, with its book; 1 liang = 3 g and 1 jin = 16 liang = 48 g, her pick; a sheng, a piece or a slice is not weighed, so its dose shows faint with "— g"). A sign line is the Tables' own line (her later "make ren and bing in cases look like the tables version"): the wording, then a number on a fill of its weight out of 5 (Ren 30%, Bing 46% of the formula's colour; a minus weight red, no fill), a Ren and a Bing sign of the same words on one line with two number columns in the group rows (Signs · Ren and Signs · Bing keep their one column), under a subject heading (a bold ink heading with a teal dot, `.zs`) and, in the two "the rest" rows, a body-area band (`.za`); each sign row's cell scrolls inside itself (190px); every row stays for every case (a dash when empty). The one search box filters the sign rows. **Group heads** (her 2026-11-09 "find a way to show the separate group categories ... so i can see the groups better"): in Tables a body area is a tinted band (teal 16%) with a white gap above and its name in ink, a subject under it a bold ink heading with a teal dot on a paper band (`tr.ar`, `tr.sj`); Cases uses the same two looks. **Drag a column** (her 2026-11-09 "i want to be able to drag columns to side by side view so i can compare formula"): every formula head in Tables, Herbs and Cases carries a 32px grip (`.cdrag`, `phCmpGrip`); a pointer drag (a mouse or a finger, the grip has `touch-action: none`) shows a ghost chip, lights the head under it and drops the formula there (`phCmpMove`, the order is `phCmp.ids`, so every view and the chips follow, and the faded column follows its formula); held near the table's edge the table scrolls (the sign-name column stays), so a far column can be reached on a phone; the grip focused and Left / Right arrows move it one place. **Herbs** are A to Z by the herb, never by its cooking method (`phCmpHerbKey`: a Zhi in front is dropped for sorting when two or more words follow, so Zhi Gan Cao sits under G; Zhi Shi, Zhi Ke, Zhi Mu, Zhi Zi keep their Zhi), plain before prepared; and the pairs of `PH_CMP_PAIRS` sit side by side (the second with an OR tag), as one unit under the first member's letter: Gan Jiang + Sheng Jiang, Dang Shen + Ren Shen, Zi Su Geng + Zi Su Ye, Zhi Ke + Zhi Shi, Gan Cao + Zhi Gan Cao; a pair member that is in her recipe only joins its partner in the main list. It no longer lists the herbs the formulas share first. **Formula tab** (her 2026-11-10 "add a tab for formula and move it from bottom of page to that tab"): the Compare view switch is Cases | Formula | Tables (A to Z); Formula holds the Herbs table (`phCmpHerbsTableHtml`, with its Missing only and Can make now chips, the Draft tag, the grips), which no longer sits under the signs in Tables; a single herb picked alone shows "A single herb has no formula to compare"; Copy is unchanged (it still copies the signs and the herbs). **Guide > Tour Cases** (her 2026-11-10 "i want the case table to be same as compare tables - in terms of rows. help me with the correlation, tehres too many to do manually"): the case table has the same fifteen rows as Compare > Cases, drawn by the same functions (`phCmpCaseParts`, `phCmpCaseRowsHtml`) from a source built by `phTcSrc(c)`: its correlated symptoms are the signs (a number on a fill, Ren and Bing on one line in a group row), its conditions the Bing · diagnosis row (free text as recorded), the matched formula family (`c.fam`) the animation and the Inventory row (her own recipe in grams; "Not matched yet" without a family), and the Book / lecture row the recipe Dr Huang Huang gave, as recorded and in grams, with the family's classical recipe under it; the animation row has its own toggle (`data-tc-anim`, `phGdTcAnim`). **Correlation help:** 124 of the 152 Day 1 observations carry a pre-filled match to a catalog sign (`PH_TC_MATCH`, "observation | the catalog's label | r or b", read against the catalog by hand; r = the person's look, tongue, pulse, belly, complexion; b = what the patient reports or the disease); a row with a match shows the sign, its side, **Accept** and **Change** (the Correlate card opens with the sign and side filled in), and the heading carries **Accept all N** for that case; Accept saves the Correlate card at its default weight 3 (`phTcAccept`). Nothing scores until she accepts, and each can be unlinked after. The 28 with no sign in the catalog (a lab value, a diagnosis, "bad breath") keep their Correlate button. A new observation has no match until a line is added to `PH_TC_MATCH`. **Ren row and notes** (her 2026-11-10, relayed): the Ren summary row skips any sign that has its own row (Tongue, Pulse, Abdominal, Sleep, Mood, Energy, Family history, Medical findings), so Pulse and Abdominal are not said twice; when a match is accepted, her recorded words stay with the sign as an italic note under its wording (`phTcNote`, `small.zt`; e.g. "Nocturia 4-5x a night" under Urine: at Night), shown in the case table line and in the linked Correlate row, and only when they say more than the sign's own wording (the symptom's text is never overwritten). Same in Compare > Cases (`phCmpCaseBox`). **Books / seminars / tours grid** (her 2026-11-10 "on the left, make a column for all the books/seminars/tours i can organise cases to, and top row is the case numbers", "also allow for multiple case view e.g. cases are side by side. name the cases C#1 - Chief Complaint or formula, sometimes i want to filter based on condition or formula", "give an option to toggle filter by complaint/formula"): Guide > Tour Cases opens on a grid, places down the left (Tours, Seminars, Books, A-Z, each with its count and a + Add row; `PHARMACY.tourSources` = `{id, kind, name, cases:[n]}`, seeded with the Nanjing Study Tour Day 1 holding all 15, which cannot be removed; a place she added has a 32px x and a confirm), case numbers across (C#1 ... C#15). A circle = the case is in that place (`data-tc-mem`, saved); a tap on a case number puts that case on show (`data-tc-toggle`): one = the single card, two or more = ONE column a case in the Compare > Cases rows (`phTcTableHtml`); a tap on a place's name keeps only its cases (`phGdTcSrcF`); the bottom row counts the places each case is in. The **By** bar (`phGdTcBy`) = Complaint | Formula: it names the cases (C#2 · L epididymitis, or C#2 · Da Cheng Qi Tang) and picks the filter list, a ticked A-Z dropdown (`phTcBarHtml`; the picks stay as chips; `Clear`; `Side by side . all N` puts every case in view on show). A case's complaint is `PH_TC_CC` (keyed by n, her wording), its formulas are read from the recorded formula text (`phTcFms`: brackets dropped, split on + and ", later"; "Not recorded" = none). Correlate and Integrate below follow the focus case, chosen by the C# chips above them when more than one is on show. The old one-line intro under the tab name is gone (terse). **Correlate and Integrate are tables** (her 2026-11-10 synth22, relayed: "improve this display, organise into table format"): Correlate = Observation | Sign | Side | Weight | In <family> | actions, a row a sign (the observation's cell spans its signs and carries its own **+ Sign**), pre-filled matches in faint with **Accept** / **Change**, an unmatched line with **Correlate** and **To diagnosis**; Integrate = tick | Sign | Side | Weight | Change, with **Apply** under it. **One line, more than one sign** (her "dry mouth and bitter taste" into both Mouth & Throat: Dry Mouth and Bitter Taste): a symptom's own sign / side / w is its first link and `s.more` = `[{sign, side, w, newsign}]` holds the rest (`phTcLinks(s)` lists them; the Cases rows, Integrate and Apply read every link); a compound observation carries several pre-filled matches in `PH_TC_MATCH` (a line a sign, `phTcMatchAll`), and Accept links them all; **+ Sign** adds another by hand; unlinking the first promotes the next; the raw wording note stays with the first sign. **To diagnosis** (her "Prostate hyperplasia"): the line goes into the case's own conditions `c.cond` (the Bing · diagnosis row) unless they already hold it, is marked `s.dx` and leaves the Correlate count; the undo takes out only what it added (`s.dxAdded`). **The Guide tab is named Cases** (her 2026-11-10 "change tour cases to cases"; the data and ids stay `tourcases`). **A case over time** (her 2026-11-10 "build 4": a real case can have more than one treatment-session note; compile them as the same rows with the dates across): a case's own record is its first column (C#n · Day 1); **+ Add a session** (`c.sessions[]` = `{id, date, label, note, symptoms[], cond[], recipe[[name, dose]], formula}`) adds a dated column; with one case on show and any session or note the table is `phTcProgressHtml`: the same rows as Compare > Cases, a column a session (Day 1 first, then by date), the animation and the family's inventory recipe in Day 1 only, the prescription row reading "Lecture / visit" (Day 1 = Dr Huang's recipe, a session = her own, in grams), and a Notes row; a cell that differs from the column before is marked (gold tint + dot, `td.chg`). The session chips (Day 1, then a date a chip) under the table pick the session Correlate and Integrate work on (`phGdTcSess`; `phTcFind(id)` reads a case or a session as a case, `phTcView` sharing its symptom objects) and open its fields (date, label, formula, prescription a line a herb with its grams, note, and Add observations, one a line); Save writes them; Remove session asks first. An observation typed in a session that is the catalog's own wording for one sign ("Hard to fall asleep") gets that sign pre-filled (`phTcDescMatch`, only an exact, unambiguous wording); Accept saves it as ever. A sign applied from a session cites `own · Case n, session <date>` as its source. **Photos of the treatment notes** (her 2026-11-10 "build 5": paste or upload photos of treatment notes onto a case or session, for record-keeping only): the open session's panel (and a case's Day 1 panel) has a Photos box (paste, drop, or Choose a file; several at once; each compressed to 1600 px) with a thumbnail a photo (a tap opens it full size, Escape or a tap closes it) and a x on each; a **Photos row** under Notes in the progress table shows each column's thumbnails. Nothing is read from a photo. The photos live in their own IndexedDB on THIS device (`lcm-case-note-photos`, `phTcPh*`), apart from the patient photo store: they never reach the Photos page, the phone relay, sync or the file backup. A x asks first and only hides the photo (`gone = true`) with an Undo; a photo is never deleted. **My patients** (her 2026-11-10 "build 6"): a "Cases | My patients" switch at the top of the tab; My patients lists her own patient studies (`PHARMACY.patientCases[]` = `{id, pn, patientKey, name, fam, cond[], sessions[]}`, the same shape as a case, so Correlate, Integrate, visit panels and photos work unchanged). Add takes a name from the patient list (`phDirBuild`); `phPtCompile` reads the visits FROM her record, never copying them elsewhere: a visit per date of her acupuncture sessions and dispenses, with the formula and herbs (in grams) from the dispense log and the Tongue / Abdomen / Pulse she recorded at the visit (`phVisitFndReportLines`) as the observations; the patient's main complaint seeds the study's diagnosis. **Update from her record** adds new visits and new lines only (merged by the visit's date, `rdate`), never overwriting what she linked or typed. The table has a column a visit (no Day 1 column), nothing scored until she Accepts. Names show as **initials** (T.P.) by default with an Initials | Full name switch (view state, `phGdPtFull`); a sign applied from a visit cites `own · Patient P#n, visit <date>`, never a name. Remove (x) asks first and leaves her record untouched; a removed visit comes back on the next Update. It adds no data and writes no weight; the sign, herb and overlap tables are unchanged under Tables, except **Both**: **Tables > Both is one table with each formula's cell split** (her 2026-11-09 "make the same split fill in the Compare tab", her pick "Split each formula's cell"): `phCmpSignRows("rb")` merges a Ren row and a Bing row of the same sign by its label (`w` = the stronger of the two, which the All / Key / Shared / Tells / Unique filters, the counts and the overlap bar read; `wr` / `wb` = each side's own), `phCmpSignsTableHtml("rb", cols)` draws `td.sp > .sp2` = two halves with a 2px gap, left Ren and right Bing, each with its dots and filled left to right by its own rank / 5 (`--w`, 5 = the whole half, 4 = 80%) in the formula's `--deep`, 30% for Ren and 46% for Bing (a step deeper, as in the Guide table); a missing half shows a dash, an against (minus) half has red dots and no fill, a formula with neither side keeps the faint ghost dots; the sign-name column stays plain. **Edit keeps the two separate tables** (a change needs one side's own sign key), and Ren and Bing alone are unchanged; Copy still copies both tables. Lists A–Z through `phAz`: the Family dropdown, the Add list (starts-with first), the signs inside a category.
**Guide › Cases: the cases from her six Nanjing notes** (her 2026-11-12 integrate33, "add the following cases into the relevant days"; BUILD-NOTES "the cases from her six Nanjing notes"): the Nanjing tour holds 141 cases. Day 1 morning the fifteen seeded (her "HH Day 1"), Day 1 afternoon 21 (Dr Zhang Xueguang, C16 to C36), Day 2 morning 22 and afternoon 20 (Dr Liu Minghan), Day 3 morning 23 and afternoon 19, Day 4 morning 21. The rows are `PH_TC_HH` (key, day, block, complaint, name, formula, family, recipe, modified, diagnosis lines, observations); `phTcHhAdd`, called once from `phTcDays` (`s.hhV`), makes each a case (`added`, id "hh-" + key, numbered after the highest case so far, so a case she typed keeps its number) in its day's morning or afternoon. Observations are saved as `{ text }` only, to keep the device's storage down (about 110 KB for the 126; the origin was 68.7% full on 2026-11-12, the banner comes at 75%). 119 of the 126 link to a Fang Bing Ren family (78 from the start, 41 since the 22 note formulas below); the 7 with no formula recorded read "Not matched yet". Wording = Claude's DRAFT reading of her notes; herb codes that could not be read stay as she wrote them and Edit flags them. Her popup picks 2026-11-12: in the code as the first fifteen are; push live (the publish right after this save). **Teaching notes on a formula's page** (her 2026-11-12 pick "On each formula's page"; BUILD-NOTES "Teaching notes on each formula's page"; SAVED, not live until her "push live"): Guide > Families, a formula's card ends with "Teaching notes": the teachers' teaching points from her six Nanjing notes, each on the formula it is about, with the teacher and the session under it. 131 notes on 51 formulas (`PH_GDF_TEACH`, drawn by `phGdfTeachHtml`), her words with spelling tidied only, read-only, in the code (no storage used). Left in her notes: points about a formula Fang Bing Ren does not hold, and anything about one person in the room.
**Fang Bing Ren: the 22 formulas her note cases lead with** (her 2026-11-12 pick "Yes, all 22"; BUILD-NOTES "the 22 formulas her note cases lead with"; SAVED, not live until her "push live"): Fang Bing Ren holds 70 formulas, 28 of them case tables (the six of Day 1, these 22). Each of the 22 is its cases' signs only (`PH_TC_MATCH` reads the notes, 286 new lines; every sign at 3; `src` = the cases): Yue Bi Jia Zhu Tang (6 cases), Chai Hu Gui Zhi Tang (5), Fang Feng Tong Sheng San, Gan Cao Xie Xin Tang and San Huang Xie Xin Tang (3 each), Bai He Fang, Geng Nian Fang, Jie Yu Tang and Fu Zi Li Zhong Tang (2 each), and one case each: Ba Wei Chu Fan Tang, Bai He Di Huang Tang, Bai Hu Jia Ren Shen Tang, Chu Fan Tang, Da Huang Gan Cao Jie Du Tang, Ge Gen Qin Lian Tang, Ge Gen Tang, Huang Lian E Jiao Tang, Liu Jun Zi Tang, Mai Men Dong Tang, Shu Yu Wan, Xiao Xian Xiong Tang, Zhi Shi Xie Bai Gui Zhi Tang. The 41 cases link to them (once, on a device that already held the cases unlinked). In the Guide they sit under their herb (MY picks: Ma Huang 3, Chai Hu 2, Gui Zhi 2, Huang Lian 4, Da Huang 1, Shi Gao 1, Ban Xia 3, Fu Zi 1; five "On their own") and a formula's page lists its cases even before Cases has been opened on the device. Thin tables, for her eye: Ge Gen Tang (1 sign), Da Huang Gan Cao Jie Du Tang (2), Mai Men Dong Tang (2), Bai He Di Huang Tang (4). The Guide card's "Compare with" picker now reads A–Z. Her 2026-11-13 picks (BUILD-NOTES "Chu Fan Tang joined, mouth ulcers a sign"; SAVED, not live until her "push live"): Chu Fan Tang and Ba Wei Chu Fan Tang are one formula, one page (Ba Wei Chu Fan Tang, both cases, 20 Bing and 8 Ren signs; 69 formulas, 27 case tables); "mouth ulcers" is a new Bing sign (Mouth & throat), in Gan Cao Xie Xin Tang's and Huang Lian E Jiao Tang's tables from their cases. Everything here is Claude's DRAFT reading, hers to correct in Edit.
**The learning table (her synth22 picks 2026-11-11, BUILD-NOTES "The learning table" + "on a case's table and Compare"):** one shape on three pages, the table's class `lt`: a Guide formula or family page (Group = Area, Cover off; `phGdfCaseHtml`), one Tour case (`phTcTableHtml`) and one formula in Compare's Formula cards (`phCmpCasesHtml`). Several columns (two cases side by side, two or more formulas; `ltm`) share one picture column at the right instead (a row's pictures in one stack, a shared drawing once). A case's untagged note borrows the picture of the sign its words match (`phTcMatchAll`), a picture only. In the one-column shape each sign's line ends in its own picture (96 x 60, the picture column 120px; `phCmpCaseBox` `pic`), Ren / Bing are said once in the head, a row with one subject says its name once, no row has a scroll box, Pulse and Abdominal keep their chart in the picture column, and each row name carries a 40px body picture of its place (`phRbHtml`: the one body cropped, the place lit; a whole-person subject its icon).
**A sign's picture (her 4 picks 2026-11-02, BUILD-NOTES "Compare: sign pictures on hover"):** pointing at a sign's name shows its key-sign picture beside the row (the name cell carries `data-ks-pop` when `phKsHas`, the Compass's one popover `#phKsPop`); a tap on the name, the only way on a phone, opens the big ‹ › sheet through that table's signs that have a picture, in table order (`phCmpPicOpen`, items `{k:"kg", g}` read by `phPxKsGroup`); every sign with a picture, a sign without one shows nothing; no thumbnails, no panel. Code: `phCmp*` before `renderPhGuidePage`; CSS blocks "Guide · Compare" and "Guide · Compare, the same and the different" after the `.gf-cmpb` rules.
**Key sign pictures (her picks):** every sign a family weighs 4 or 5 has ONE picture (`phKsDesc` / `phKsSvgHtml`; a Bing sign and
its Ren twin share it): hand-drawn for Gui Zhi's Key signs and the throat signs (`PH_KS_SC`), else her Tongue / Abdomen chart, the wrist with her pulse
lines, its body place's close-up (`PH_FBBP`) or the body figure, moving by its words (`phKsVerb`). The Guide card plays them inside its story (Guide — Families), with tiles under the lens. The Fang Bing Ren
board shows none (her 2026-11-09 "too laggy. remove the animation hover"; BUILD-NOTES "Fang Bing Ren board: no hover motion"); Compass sign rows and Ask her answers carry a small still one (none on a
phone). One picture moves at a time; all still under reduced motion. Hand-drawn so far: Gui Zhi's Key signs, the throat signs, and the Da Huang person's (her 2026-11-05 "improve the animations for da huang type": a body that runs hot, the stuck bowel, a fingertip pressing on her Abdomen chart, the hungry stomach, the dry mouth, phlegm in the windpipe, dizziness and headache on the one face, the chest that cannot fill, the thick dry coat: `phK2Hot`, `phK2Bowel`, `phK2MouthDry`, `phK2Phlegm`, `phK2Dizzy`, `phK2Headache`, `phK2Chest`, `PH_K2_STOM.hungry`, `d.press`); each is that sign's one picture on every card and page, and tells its sign inside a film shot's 3 s (review fixes LIVE in build 20261105-170300: the dry yellow coat cracks, dry throat keeps its lit throat, thick yellow phlegm is not drawn clear, the lobes fill to the line; BUILD-NOTES "fixes from a review"); and the Fu Zi family's (her 2026-11-05 "improve animations for fu zi", then "make it more dramatic and medically accurate"; LIVE in build 20261105-185500, labels DRAFT; BUILD-NOTES "Guide: the Fu Zi pictures"): `PH_KS_SC.coldlimbs`, `coldlegs`, `chills`, `coldpain`, `backknee` + `kneeweak`, `cramp`, `debility`, `heavy`, `edema`, `waterystool`, `liecurl`, `listless`, with their helpers `phFz*` just above the runner. What they keep to: a scene is drawn on her own figure (a window from `phFzCrop` / `phFzSide`) or her plate, never a new person; the curled figure is her side figure's own outline bent at its joints (`phFzCurl`; `PH_BODY_GEOM.SIDE_DET` is exposed for its face and detail lines); a path is measured once at setup (`phFzAlong`), never in paint; the medicine the four readers corrected stays: trunk arteries stay red and open to the wrist and ankle (only the hand's and foot's small arteries clamp), cold skin is pale and only the tips dusky, lymph runs faster in pitting swelling, a pain signal runs up the limb, a tendon does not stretch, a nerve volley arrives whole or not at all, the hair leans toward its muscle. "Desire to lie down and curl up" and "listless, dispirited" had no picture and now play in the films; the film looks for "listless" in the head (`PH_FS_PLOF`); a person's film ends on one pulse and one tongue when the person has both. Labels DRAFT [Key sign
pictures].
**Herbs (how a herb is used; her 2026-11-02 picks: both, all three places, a table):** a list of her herbs and the herbs the classics hold
(A–Z · Most · Fewest formulas, her pick kept on this device, ties A–Z, a herb only the books hold last: `phGdHerbOrder`; beside each, how many of HER formula recipes hold it, the Hide chips applied, 0 included, no number on a herb only the books hold: `phGdHerbCounts`, her 2026-11-05 "counting from my inventory and formulas, not classics") and the picked herb's card beside it (`phGdHerbsHtml`,
`phGdHerbPick` updates in place). The card (`phHuCardHtml`, one card for all three places) is **In your prescriptions** (times used,
usual grams, most-often partners and her recipes, worked out from `PRESC.items` when drawn, never stored: `phHuOwn`) over **In the
classics** (Formula · Dose · With · Does; 52 formulas in `PH_HU_SRC`, marked Draft until she checks them; the book's "Shao Yao"
counts for Bai Shao and Chi Shao); hers first since her 2026-11-02 "move the classics after my formulas". The same card is the herb drawer's "How it's used" (the Dispense herb table's book circle came out 2026-11-20, her word).
On a phone the Does column folds under the formula's name [How a herb is used]. In Guide › Herbs only, a Hide bar above Your formula (her 2026-11-05 words): No longer stocked = Phase out or no jar in the inventory; Temporarily stopping = a stopped jar; each with its count, a mark on every affected row, off until she picks, kept on the device (`lcm-gd-herb-hide`); Dispense and the Inventory drawer list them all [Guide: hide formulas no longer stocked].

## Guide — Iron (a teaching page)
The Iron tab (her 2026-11-03 picks, BUILD-NOTES "Iron teaching page"; mock 8SRMuRk79NJ2zFiqBFDyuu) is a page to show a patient.
It runs in three steps on one light band of white boxes (the Fast block's shared band rule).

**1 How much:** two figures, 18 mg a day and 27 pregnant, as drops (1 drop = 1 mg). What one serve gives is ranked by
`PH_FOOD`'s own iron × each row's usual serve. A tap on a woman opens step 2 for her. Both women are the Meals body, still (her
"yes", BUILD-NOTES "Iron steps 1 and 3 on the same body"): pale and grey at first, colour and blood fill in once; the pregnant one
has the womb with the baby. Try it sits top right, off her head.

**2 Fill up your iron:** the Meals body (her "one body" pick, BUILD-NOTES "One body, more real") takes the iron in: a food goes
down, what she takes up travels gut → liver → heart into her blood (the vessels thicken and run red, red cells in them), past her
need into the liver's store; she is pale while it is low. Against 3.2 mg a day (6.8 pregnant); the count says taken up, then eaten.
Your table is Food · Serve · Eaten · Taken up, each food's % beside it.
- Pregnant swaps in the womb with the baby on the same body.
- Foods are A to Z in six groups.
- Taken up (DRAFT; her 2026-11-03 picks, BUILD-NOTES "Iron page: what the body takes up"): meat and fish 25%; plants, eggs and grains
  10% alone, 20% with a Vitamin C food, 2% with Tea or coffee.
- The drops under her are the mg eaten (18 / 27, as in step 1); a gold ring plays when full.

**3 When it runs low:** Enough vs Low, with the red cells under a microscope. Fertility or Pregnancy, five steps played once,
then tapped; a Draft tag until she reads the words. Both are the Meals body: on first sight Low drains (blood thins and pales, she
pales, the ovaries, brain and muscles shrink and grey); each step glows its place and a ring pulses there (the womb for the baby's
steps).
Under the pair, **Oxygen to energy** (her 2026-11-03 picks, BUILD-NOTES "Iron step 3: oxygen to energy"): three lenses, her ovary
(her thigh muscle on Pregnancy) → in her blood → in her egg (a muscle cell on Pregnancy). Red cells carry oxygen to the mitochondria,
each with an iron drop in it, which make the energy in the gold bar. Enough iron | Low iron; it rests on Low. On first sight it waits,
dimmed, while the chain plays, then lights lens by lens with enough iron and drops to Low. Words DRAFT. Code: `phIrOzHtml`, `phIrOzSet`.
Its key ends in **Eggs ›**, a door to the Eggs tab.
LIVE build 20261103-233500.

State is `phIr` (view state, never saved).

**Doors:**
- The tab.
- **Iron · Guide** on a patient's Blood tests band.
- **Iron · Guide** on her cycle day card's Period head on a heavy day.
- Both patient doors fill it in from her record: pregnant → 27 mg and the Pregnancy steps. A strip shows her latest ferritin with its
  band and her heavy-flow days in 12 months; × shows it plain. The patient stays open behind.
- Iron · Guide under the Meals day bars opens it plain.

The figure is `PH_BODY_GEOM` with the sketch face and `phRenAnatomyHtml`'s organs; the pregnant womb carries PH_PP's baby
(`phIrBabySvg`). Its foods include beef liver, mussels, oysters and black sesame, added to the food list for it [Iron teaching page].

## Guide — Eggs (a teaching page; LIVE, its dark stage since build 20261105-131600)
The Eggs tab (her 2026-11-03 ask with her chart of mitochondria per cell, her 8 picks + 3 on mock QVR4nKWeydZGUQuswXRuY2, BUILD-NOTES
"Eggs teaching page") shows a patient how oxygen, red cells and the uterus feed egg quality. It stands on the Iron page's band and parts
(`.ph-ir`): one scene at a time, the picture left, its numbered lines right (scene 1: the stage full width, its lines under it), a Draft tag, the source line under the band.
1. **Mitochondria:** six cells on one dark stage (her 2026-11-05 "i like 1 visual design contrast and want to see it all together to see comparison"; 3 by 2, 2 by 3 on a phone), its two lines under it. Each cell is drawn as itself: sperm (midpiece spiral, tail off the picture), average cell, liver cell among its neighbours, heart muscle cell (stepped ends, rows between the fibres), egg (its shell), brain cell of the substantia nigra (dark pigment, long axon, huge arbour). About 19 s: each fills in turn with one gold mark per mitochondrion and stays lit; the egg's moment dims the others, never hides them, with line 2 lit; it rests with all six full. **A tap on one cell plays it alone** (her 2026-11-05 "give option to click on one to play animation"; a small play mark in each field's corner): the others stay full and dim, it fills again with its number and bar, then it rests with its field outlined and the page stays on this scene. Under each field its name, number and a bar on a ×10 scale, solid to the low figure, pale to the high: sperm 50–75, average cell about 100 (her chart; He 2010 reports 50 to hundreds for typical human cells), liver cell 1,000–2,000, heart muscle cell about 5,000, egg 100,000–600,000, brain cell about 2 million (her 2026-11-05 word and her chart's small print; calculated in Misgeld 2017, not counted). Her chart's sperm 5 was not used: it is too low. The key: One gold mark is one mitochondrion · Cells not to the same scale · Bars: ×10 a step.
   A live canvas with its own clock (`phEgCellsMount`; the drawings in `phEgKit`, worked out on first sight), which holds while under 45% of the stage is in view. At rest, on a stop, in print and under reduced motion it is the finished stage. On a short window the fields flatten, to 2.2:1 at most, so all six stay in view (`--eg-above`, less on eggs.html, which has no app head).
2. **Why eggs:** Ripening (the egg fills with mitochondria), Ovulation (it leaves in its cloud of cells, every mitochondrion with it; no
   chromosome split or polar body, her 2026-11-04 "not relevant to the patient"), First week (the embryo divides and shares them out; the
   sperm's are not kept).
3. **Oxygen:** her ovary (the Iron page's still body, cropped) → a follicle: vessels around it, red cells on them, oxygen seeping
   through the fluid to the egg on its mound. Less blood flow | More blood flow (2 vessels or 6; the egg's mitochondria pale or lit).
4. **Red cells:** iron, B12, folate and Herbs go into the bone marrow; red cells come out along a vessel with oxygen on them. Low Blood |
   Blood built. **Iron foods ›** opens the Iron tab.
5. **Uterus:** her uterus (a needle on the skin over it) → its lining over the muscle: spiral arteries, the lining's depth, warmth
   (a gold wash) and an embryo settling. Less blood flow | More blood flow.
6. **3 months:** a 90-day bar from Today; a follicle grows along it to ovulation; Herbs · acupuncture · food · iron spans it.
On first sight the six play once in order (each scene's beats light its lines), then it rests on the last; a tab or ▸ Play again plays
again; any tap stops the play and the scene rests at once. Reduced motion: no play. **Print** draws the six at rest (no buttons) for
paper or a PDF. **Copy link** copies `https://b00k33.github.io/lcm-pharmacy/eggs.html`, the patient's copy (her pick "also a link she
opens"): `eggs.html`, made from this same code by `.github/scripts/make-eggs-page.pl`; no Draft tags, no Copy link, no Iron door;
noindex. State is `phEg` (view state, never saved). Words DRAFT. Code: "EGGS" (`phEgHtml`, `phEgRun`, `phEgSt`, `phEgAuto`, `phEgCellsMount`).

**The film "Ninety Days" (her 2026-11-04 picks; BUILD-NOTES "Ninety Days"):** a strip above the scenes, in the tab and on eggs.html: its
picture, the title, "The film · 1:53", **▸ Play film**. Nothing downloads before the tap. Play stops the scenes and opens the player, `ninety-days-wide.mp4`
(39 MB) on any screen (her 2026-11-05 "Remove the tall copy": she does not show videos on her phone; her copy of the tall one is in `refs/films/`); Close stops the download and brings the strip back. A redraw leaves it paused where it
was (`phEg.film`). With no internet the strip reads "The film needs the internet". `sw.js` never stores the .mp4 (every app on this origin shares one
quota); `ninety-days-poster.jpg` is stored as usual. Its words are fixed inside the video: a change means recording it again (BUILD-NOTES says how).
Code: `phEgFilmHtml`, `phEgFilmDraw`.

**Doors:** the tab; **Eggs ›** at the end of Iron step 3's zoom key; **Eggs · Guide** on the cycle day card's Between periods head,
every day (her pick).

## Guide — Eating eggs (a teaching page; LIVE in build 20261105-175200)
Her word 2026-11-04, adding 2 eggs to a lunch on Meals: "make an animation for how eggs choline and protein enriches the body"; her 8 picks; mock `mocks/eating-eggs-mock-2026-11-04.html`; BUILD-NOTES "Guide › Eating eggs"; code "EATING EGGS", `phEe*`, `PH_EE_*`, `.ph-ee`, `.ee-*`. Eggs the food; egg cells are Guide › Eggs. Stands on the Iron page's band, boxes and source line and on the Meals body (`phMbdSvg`, `phMbdLook`, the routes, the Short | Enough line). **The screen:** the body left, a close-up beside it, a thin line joining the place to its close-up. **The play** (Eat, and on first sight; 28.7 s): egg → stomach → small bowel → liver → brain → muscles → baby: choline first, then protein, then both to the baby. Each stop alone from the stop bar. **After it:** the line opens Short | Enough (the baby: Some | Plenty), the rings say what these eggs cover (two eggs, pregnant: 67% of choline, 21% of protein). **Bars:** Eggs 1 · 2 · 3, Body | TCM (the Meals body's own, `lcm-mbd-view`), Not pregnant | Pregnant (the app opens on Pregnant, no womb and the Meals goals when not), Copy link. TCM for choline is Jing → Marrow → Brain (her call). Numbers: `PH_FOOD.egg`, 440 mg and 60 g in pregnancy, the source line under the box says which were not re-read. Words DRAFT, the Draft tag stays until she reads them. Nothing saved but Body | TCM. Off under reduced motion (the end looks only). **The door:** one chip under the eggs' amount on Meals' Try table (`data-ee-open`, `phEeOpen`), which opens the tab and plays; Grid's side panel has none. **The link:** `eating-eggs.html`, MADE by `.github/scripts/make-eating-eggs-page.pl` (no patient data, no sign-in, nothing saved, noindex; no Draft tag, no Copy link; opens on Not pregnant, so a pregnant body is never a fertility patient's first sight). `phMbdTick` ends when the figure is this page's: it runs its own loop.

## Photos
**It reads as a chart (her 2026-11-30 "redesign this page to be consistent with medical charting theme"):** the Comparison table's
date head and the By visit / By type group headers sit on the same pale-paper / pale-teal bands the binder's chart sheets use
(`--ph-paper`, `--ph-herb-tint`, a ruled column line between dates on the table; "needs sorting" keeps its own amber band); the
single-photo viewer's analysis column (never the crop tool, never the two-photo compare, `.ph-exam-chart`) sits on the same paper,
each finding on its own pale-teal band, "Reads as" ruled off the paper rather than boxed. Reuse only, no new colour.
**The patient's Photos page** opens on the Comparison table (a row per type, a date column each, **oldest left, newest right**;
**every date column the same width and every photo the same 3:4 frame**, a photo of another shape whole inside it (her 2026-11-18
"make the photo size equal"); the Tongue page's **Photo table** button, beside Findings trend, opens it there, narrowed to Tongue;
**the Comparison table is always open (her 2026-11-30 "always show table all the time"): the old collapsed strip and its Show all /
Hide toggle are gone, By visit / By type stay a tap away on the same bar, `presPhotosOpen` is always true.** Its head is one numbered band (since her synth22 2026-12-04, as mocked: 1 Photos, the count once, then Sort them, the tongue
thumbnails · Compare, Progress letter, Select and Add at its right; a phone's band says "9 photos", the page title already saying
Photos), the view choices four joined bars on one line (View · Show · Dates · Size); Select mode's Relabel,
Change date, Delete, Cancel are the standard chip (32px, a phone's 30px; one open is teal), the band's thumbnails 32px.
**Fit the page, one column** (2026-12-13): with one date, the tongue's shots sit side by side (`.ph-gal-table.fit.one`, `phRenGalFit`), all on screen without scrolling.
**In the Comparison table** (her 2026-12-02 "that area to tessellate well and take up 1-2 lines instead of 3 -- find a
way to organise the chips"): By visit / By type, the All / Unsorted / type filter chips, **All dates | Pair** and the
Small / Medium / Large / Fit the page size chips are all the one `.ph-gal-chip`, in a single wrapping row (`.ph-gal-chips
flow`, a thin rule between groups) that packs onto as few lines as the width allows; the Pair's two heads are still the
pickers, BEFORE ▾ ⇄ AFTER ▾, opening on first ↔ latest, ⇄ swaps, remembered for the session only, `phRenGalPairOf`; a
phone opens on the Pair, two columns fitting the screen (her 2026-11-02 picks, BUILD-NOTES "Photos increment 2"). **By
visit / By type** keep their own `.ph-recphotos-seg` pill bar and the continuous Size slider, untouched -- on a phone
it is one joined 30px bar that scrolls sideways when wider than the screen (her 2026-11-18 tap audit of the Photos
page); their filter chips are the standard 32px chips, the shot row one joined bar; **with no photo on file it opens on its first action** (her 2026-10-31 pick, idea 4 of the 29 Oct audit): the camera tile (the phone’s own sheet, the computer’s chooser; then a kind per photo, the drop flow) beside the drop zone, the kinds under them, no Add tap and no "Or pick the type first" line; with photos the same block sits behind + Add (`presPhotosSectionInnerHtml`, `.ph-photos-first`, `.ph-photos-cam`); a phone shows the tile alone;
each tile has one-tap type / shot chips and a date button. **A type can split into a second-level list the same way Tongue
does (`PH_REN_SHOTS_BY_TYPE`, her 2026-11-30 ask):** Tongue's four shots (natural / flash / sublingual / side) share one
compare pool (one organ, several techniques); **Skin's five facial areas** (Forehead · Right cheek · Left cheek · Nose ·
Chin, `PH_REN_SKIN_AREAS`) each track against themselves only (a right-cheek photo never pairs with a left-cheek one in
Compare) — the usual clinical use is one area's acne over time. Every capture chip, the phone auto-import, the single-photo
viewer's shot bar, bulk relabel and the gallery filter read the same map, so a third such type is one entry, not a new
mechanism. **Records → Photos** (whole clinic): By date, or By type with each tongue shot (or skin area) its own group (Tongue · Natural light …, Tongue · unsorted for a photo with no shot yet; the Comparison table's rows, `phRenRowKeyOf`) and the same date chip on every tile (`phRenDateMove`: the tile or the day group repaints with the scroll kept); label with one tap or a key; it
rings the next unlabelled photo (a tap never moves the page: it rings one already on screen or none; only the keys scroll to it);
Select + one label for many. Tongue shots rank natural → unlabelled → side → sublingual → flash (`PH_TONGUE_SHOT_RANK`). The
Tongue page: today's photo beside the last (the Sublingual tab flips the pair), the Flash pair under them in the same column, past
photos at the bottom. **Healthy tongue (her picks 2026-11-03; LIVE build 20261104-111100):** a small tongue icon in Today's head (Sublingual
too) opens the clinic's healthy tongue photo beside today's (Healthy | Today, in place of Last; ✕ or the icon closes it); Upper ·
Middle · Lower · Sides drawn over it, a tap lists that place's Guide notes under the pair, each a Guide › door. She adds it there
("Add healthy photo", "✎ Change"); it is kept small in the clinic's synced data (`PHARMACY.healthyTongue`, one per login), never the
patient photo store. The places are fitted to the photo she supplied 2026-11-04 (`refs/healthy-tongue-2026-11-04.png`, private): Lower starts below the lip and the mouth. The Guide's Tongue map draws the same column (`phTngCmpHtml`). Code: `phTngHealthyTile`, `phTngHealthy` (view
state, not saved). BUILD-NOTES "Healthy tongue photo". A face / build photo full screen carries Find the Ren's own rows (Face · Eyes · Lips / Build · Skin ·
Muscles) and its spots as corners (her pick). Compare and the viewer are ONE mechanism each, wired into every surface that shows a
photo tile. The viewer's dark title bar carries the photo's Kind (a dropdown grouped Tongue · Face · Body · Records, then Unsorted ·
Other), the tongue Shot bar (short words on the phone) or a Face photo's view bar (below), and a Date field that saves on pick (her
2026-10-29 pick B); a not-yet-sorted photo keeps a wrapping row of kind chips under
the picture. A waiting compare pick rings its photo green and marks the photos it can pair with ⧉ (the tongue rows are one group;
`phRenCmpCls`); a tap on any other photo opens that photo and drops the pick (her 2026-10-29 "i cant click on pic to edit"). The photo sheet's Date field (today by default, never later) dates every photo saved from it. **Never delete a photo**
(her hard rule); the store asks the browser to keep it (`phStoragePersist`); backups carry photos, each with its date, shot,
profile mark and file name (`PH_REN_BACKUP_FIELDS`; a restore keeps what an older file lacks; built 2026-10-29, NOT live yet).
**Tongue photo flow (her picks; built, NOT live yet)** [Tongue photo flow: the shots open the chart]: the phone is the camera, the
laptop charts. While a patient's file is open the laptop looks for phone photos every 10 s (every 2 min elsewhere). Today's tongue
photos landing on any other page give the one toast "4 tongue photos · <name>" with **Chart** (6.5 s); with her Today's visit or
Tongue page on screen there is no toast and the Tongue tile flashes gold. The Today's visit **Tongue tile** carries today's Natural
light shot: gold "4 photos / Chart" until charted, then the photo with its tick + the words. Chart and the tile open that photo in
the viewer, Colour ready (a Sublingual shot on Sublingual), her Today's visit behind it; closing it repaints the tile. Code:
`phTngChartOpen`, `phTngTodayShot`, `phTngHerePk`, `phTvTngArrived` beside `phCapAutoImport`; `phTngTileShot` in the tiles.
**Face photos for Ren and facial palsy (her 10 picks 2026-10-29, "Combined"; mock `mocks/face-photos-mock-2026-10-29.html`; LIVE
2026-10-29, build 20261029-174800).** Every list of kinds is grouped in one order, Tongue first: `PH_REN_PHOTO_TYPES` (`grp`) + `PH_REN_KIND_HEADS`;
dropdowns through `phRenKindOptsHtml` (the viewer, Records → Photos' filter, the batch confirm), the Photos "+ Add" row through
`phRenTypeGroupedHtml`, and the Comparison table puts a heading row between groups. **Face views:** a plain Face photo is the Rest
view; the facial-palsy movements are its other views, Rest · Brows · Frown · Eyes · Smile · Cheeks · Whistle (`PH_REN_FACE_VIEWS`;
the view IS the stored kind, `fpWhistle` new). The viewer shows such a photo as Face ▾ plus a joined view bar that files it as that
view (`data-ren-view-face`); the movements are never their own options. The bar shows on a facial (Neurological) case or where such
a photo already exists (`phRenFaceViewsFor` over `phRenTypesFor`); everyone else sees Face only. In the Comparison table the Face row
reads Rest once movement rows exist. Find the Ren reads the newest Rest (`PH_FBB_PHOTO_TYPES.face`), never a movement. **The facial
score** (Profile → Checklist, `presFacialOpenHtml`): each movement with a photo (`PH_FP_MOVES[].photo`; Lips pressed has none) shows
its last photo before today | today's; today's empty spot is the pose in pencil (`phFpPoseSvg`) and takes that view on a tap; a photo
opens the viewer, which walks that view by date. **Today's set** (the Movement head) is one sheet (`phFpSetOpen` / `phFpSetPaint`):
the seven views as a joined bar (4 + 3 on a phone, a taken view green), the pose or today's photo, Skip · Take photo · Done; a photo
moves it on to the next view still to take, the last one closes it. Its photos go straight in (`via: "faceset"` → `phFpShotSave` →
`phRenCaptureSave` quiet, one reload, the one toast); `phRenLoadPhotosFor` repaints the pairs and the sheet (`phFpPhotosRefresh`).

**Progress letter (her 8 picks 2026-10-29; mock `mocks/progress-letter-mock-2026-10-29.html`; LIVE 2026-10-29, build 20261029-201300).** For a face
palsy patient: the Photos band's **Progress letter** chip (beside Compare first ↔ latest; shown when a movement has photos on two
dates, `phPrgPairs`) opens one page in the gallery's place (`phPrgOpenPk`, `phPrgViewHtml`; ← Back to photos): opening words
written from the first and latest facial scores (what came back fully, what is on the way; editable, `phPrgWords`), each movement's
first photo beside its latest, the score as one bar then each movement None / Partial / Normal, What's next (the Care Plan's stage
bar and GP lines from `phTpCplModel`, the next booking, the next re-check from `phFpDue`), **Home care** (her own words, one text for
every palsy patient, `PHARMACY.prgHomeCare`, synced), sign-off. **Copy for email** pastes it with the photos (480 px JPEGs made when
the letter opens, `phPrgJpegs`; inline styles, `phPrgMailHtml`; plain text beside it, `phPrgText`); **Print** is the same page
(`phPrintDoc`). The course is a live facial plan's (else the plan today's visit uses, `phPrgPlan`).
**Its wording (her picks 2026-10-29; LIVE 2026-10-29, build 20261029-204500):** Settings › Letter templates has a **📷 Progress letter** chip after the
herbal letters (`PH_PRG_TMPL`, never in `phLtrAllTemplates`): Letter title, Opening words, the four headings and Home care, stored in
`PHARMACY.ltrOverrides.progress` with the editor's own Undo / ↺ Default / Reset. Fill-ins {first} {since} {back} {onway} {plan}
(`phPrgFill`; an empty one leaves no gap). The built-in opening keeps its own line for a face with nothing back yet; her own wording
is used as written. Home care's gold box and the Settings row are one text (the first build's `PHARMACY.prgHomeCare` moves in when
read, `phPrgHome`). The letter's **✎ Template** button opens that page on the Progress letter.

## Fasting (her own clock)
C22's fasting clock lives in LCM, only for her. Her plan: "breakfast and lunch, and fast after lunch by skipping dinner ... 3-5
times a week". Data in her Me row (`d.fasts`, entry by entry; no `e` = running; `fastGoal`), so both logins show it. C22's fasts
come in once (Bring in). No cheer lines, no cycle advice.
- **On Meals**: the goals panel's **Fast block** (FAST BLOCK, 2026-11-03: the dial, of Breakfast ▾, Start · Continue / Stop beside
  it, **History ›** on its heading; the old clock bar is gone, see Meals goals). The Fasting step is off her rail (grp `off`); History ›
  opens it (Your fasts) under a ‹ Meals chip (ring, goal bar, Start · Continue / Stop + Undo, the same words and helper,
  `phFastBtnsHtml`; tiles, last 14 / 30 / 90 days by cycle phase, history). Every Fasting door (band chip, Me drawer line)
  opens Meals; Appointments also has a toolbar chip (computer only); its top bar holds Add appointments alone (her 2026-11-02 pick).
- **Goal** 14 · 16 · 18 h · **Breakfast** · Other ▾ (Breakfast = her next Breakfast event at least 2 h on, `fastTo` beside
  `fastGoal`; none = the hours). **Aim**: 3–5 a week (two fields) + her planned days as a Mon–Sun bar (`fastAim = {lo, hi, wd, up}`);
  a fast on any day counts. A night's planned fast: Dinner → Fast this night, Just <day> | Every <day> (`fp` 1 / 0 on that day's
  `|d` meal; otherwise the Aim days, `phMplFastPl`).
- **Start / end**: Had it on today's Lunch with no fast running puts **Start fast** in the toast beside Undo (from that moment); Had
  it on today's Breakfast ends a running fast (Undo or unticking sets it running again). **Both ways** (her pick 2026-10-29, the Me
  audit): Stop ticks the first meal planned today and not had yet (her Breakfast) at that moment; Start ticks the last meal planned
  today whose time has come (her Lunch; a Dinner the fast covers never counts; a Start from the Lunch toast ticks nothing). The
  toast says which meal; its Undo puts the meal back too (`phFastMealOf`, `phMealHadMark`, one save).
- **Counts** once it reached its goal (`phFastMet`: the hours, or it lasted to that breakfast, or that morning's Breakfast Had it
  ended it), on the day it STARTED. Tiles: **This week** (Mon–Sun dots: filled = counted, pale = short, breathing ring = running,
  dashed = planned; green from her low number) · Avg · **Weeks on aim** · Longest. The Me drawer line: this week's "n of 3–5".
- **Grid**: a fast draws down each day it ran (`phFastSegs`): solid to now, pale to the goal, a flag at the goal; a finished one
  solid, its hours where it ended; a visit over it sits 10px in. A Dinner a fast covers reads **"Skipped · fasting"** + a moon on
  the grid, its card, the Me drawer and her Meals page (worked out on read, `phFastNightOf`, nothing saved).

## Herbs (her own doses)
AM and PM only, no clock times (her 2026-12-13). ONE list (`phHbRows`), ONE set of ticks (`d.hbk`, dose 0 = AM, 1 = PM), three
views:
- **Treat > Taking** (her own record) is the only place to add, change or stop a formula. Table: Formula · Dose ("3 spoons, AM
  and PM") · Today (AM | PM) · 7 days · Left · Dispense / Edit. + Formula = name + AM | PM + Add, More for the dose, days, start,
  supply. Edit: a typed formula's fields + Stop; a dispensed one's Change to + Switch, or Stop (a later dispense brings it back).
- **A dose is ONE formula** (her 2026-12-13 "i only need one formula per dose, only need to record that"): the day's doses are AM
  and PM; picking a formula replaces whatever that dose held; a dose is done when any one is recorded (`phHbHas`, `phHbCount`), the
  others are not missed. Older days holding several keep them all.
- **Today, Steps line** (2026-12-17; phone Work Today, and the Habits card of Today on the phone and computer): `phStpLine` reads `phStpOf`; the day's number, else the latest of the last seven with its day; the mark fills by itself at the goal and is not tapped or counted in "n / m"; seven small marks; no number in seven days = no line. A tap opens the Steps card. On the website (`phWebOnly`) Steps is plain, not tappable, here and on the week grid: the card is on Fitness, which the website does not open.
- **Week grid, Steps row** (2026-12-17; Calendar › Personal, computer over 900px): under Fasting in Times, a cell a day from `phStpOf` against `phStpGoal`; goal met solid success green with a tick, under it a pale bar, no number an empty cell; no number on any day shown = no row. A tap opens the Steps card (Fitness).
- **Calendar** (grid row above the day, the phone's own line over the hours, the Today day card, habit calendar, Week): "AM herbs" /
  "PM herbs", then "✓ AM <formula>". A tap opens the pick-one list (A-Z, `phHbPopHtml`): tap = recorded and closed, another
  replaces it, the picked one again clears it; "Taking" opens the page.
- **Habits & routines**: above the week, "Herbs · n of 2 today" with the last 7 days (0, 1 or 2), then a row per formula (the days
  it was the one taken, AM | PM). Treat > Taking shows the same day dots beside its heading. Habit votes count days.
- **Meals**: a meal's Had it records a dose only when there is just one formula to choose from.
- **Names** read one way: one typed all in capitals or all small shows in Title Case (`phHbCase`).
- **Every formula she takes**: each formula dispensed to her at its newest dispense (a newer dispense replaces only the SAME
  formula, `phHbNk`), then the ones she types (`d.hbx`); none of either = her record's own script. A row leaves a fortnight after
  it runs out (run-out unknown: 4 weeks; typed with no supply: only by Stop; `phHbStays`).
- **Once a day** = AM, unless the typed row says PM, a time she once typed was 12:00 or later (`d.hbt`, read only), or the
  script says night / evening. **3+ times a day** (old entries): AM = the first dose, PM = all the others; no tick is deleted.
- **Due**: AM glows gold from 6 am, PM from 5 pm. **A dose rides on a meal** (`phHbMealOf`): AM on the first planned meal before
  noon, PM on the last from noon; that meal's Had it ticks it. Me drawer and the Today toolbar: the same ticks.

## Meals + the Diet log
C22's meal prep lives in LCM. Her Breakfast / Lunch / Dinner event (`phMealSlot` reads the title) holds its meal: the foods that repeat
that day and that day's own (MEAL REPEATS below); prep ticks per dish (`preps`); ingredients (a tap = Shopping); one **Had it** for the whole meal (keeps the list;
the grid's ✓ IS Had it: band pill, fold chip, card; Undo). A meal she had is edited as what she had (her 2026-10-28 "why cant i edit
the spicy salmon fishbowl"): its picker and her card list `had.v` (`phMealList` → `phMealHadPut`), with no day line, and her plan
stays as it was; C22's numbers (`had.nut`) cover its own words, a food or dish added to it counts its own, and they go with the
last of its own words. The meal shows under the event; the calendar reads "first + count", food
first. A meal value is one item or a list (`phMealVs` / `phMealV`). A dish can be a **Drink** (Dish | Drink on its editor); a
dish's name in the meal opens the dish. "Something else" is gone. Data in her Me row, entry by entry (`d.dishes` = "My dishes",
nature warm · neutral · cool + nutrients per serve; `d.meals`; `d.shop`). Me drawer: Today's meals (a tick per meal, water in ml, +250 ml),
Shopping.
**A meal's list** (her pick 2026-10-27, "too busy"; it replaced the Food / Drinks sections, + Food / + Drink, Eating out and Skipped
under Food, and Had it | Edit; BUILD-NOTES "A calmer meal"): every meal list (her card, the planner's picker, her usual meal, a patient's Diet sheet) =
the line ON TOP (hers): **↻ Repeat meal ▾** (every food in it at once) and, once that day has changes of its own, **↺ Undo**
(back to what repeats) · the meal as a small table (name + its mark, a cup on a drink · − amount + (the amount a field she types
into, its unit after it: MEAL AMOUNTS) · kJ in the planner · ✕; on
HER day's meal each food has its **repeat chip** on a line under it, see MEAL REPEATS) · **+ Add food or drink** opens the list UNDER the meal (search or type + New; one bar
Everyday | Drinks | **Menus ▾** | My dishes, the place picked showing on it ("Hungry Jack's ▾"; the bar keeps every word whole and
scrolls in itself where it is too wide, a phone's sheet); Menus' list: McDonald's, Hungry Jack's, KFC, Oporto, El Jannah, Chagee, Stockman Steaks,
Thisbowl (`PH_FOOD_MENUS`, `phMealTabsHtml`); Chinese and Vietnamese are kitchens, listed under All foods like Grains (her pick
2026-11-02, `phFoodPlace`; still off the shopping list, still found by the word); a menu's rows are drawn when its pane opens or a search starts
(`phMealMenuFill`, never on every paint); a row a food with its usual amount and + (`phMlkFoodRow`, the one row); Thisbowl R | L,
Build your own; a thing in the meal is NOT listed; Done adding) · one numbers line, small numbers behind a tap · **Eating out | Skipped** one bar (beside Had it on
her card, beside + Add in the planner's foot). **Skipped** is on every meal (her 2026-10-28 "give option to skip meals"):
today or before = she skipped it; a day ahead = that day planned Skipped; on while so, a second tap takes it back. Its cell reads Skipped. No sideways scroll; long names wrap, never cut; the cursor goes to Search on the
computer only. The snack picker (Snacks · drinks) and a dish's Made of keep their chips; a menu's foods show there on a search
only, never under All foods (`data-meal-srch`). Code: "A CALMER MEAL" (`phMealListHtml`, `phMealTblHtml`,
`phMealAddHtml`, `phMealNumsHtml`, `phMealInstHtml`).
**Food numbers**: foods from `PH_FOOD` (1143 rows of 19 numbers: the Australian Food Composition Database Release 3 by FSANZ, CC BY-SA 3.0 AU,
credited on Targets; AUSNUT 2023 by FSANZ for what AFCD lacks: the curry meat pie, the kebab wraps, creamy milk; choline, beef
bacon, popcorn and the copper AFCD leaves out from USDA FoodData Central (popcorn and copper read through Health Canada's Canadian
Nutrient File, its copy); matcha and hojicha powder from the Standard Tables of Food Composition in Japan 2020 and 2023 (MEXT);
**copper + magnesium** (MICROS, her 2026-11-03 ask) per row from its own source, a dish from its parts, "not counted" where the
source gives none (SG FoodID, AUSNUT, the chains, Thisbowl; a row of 17 numbers reads them as null); Thisbowl's June
2026 sheet; groups include **Snacks** (packet chips; Popcorn · butter / plain / salted / sweet, her 2026-11-03 ask) and
**Protein** (five steaks with their fat beside the lean Steak: Eye fillet, Rump, Scotch fillet, Sirloin, T-bone, AFCD grilled
untrimmed; Lamb souvlaki skewer 75 g; her 2026-11-03 asks; copper, magnesium and these foods LIVE build 20261103-134900), **Seafood** (her 2026-11-03 "add seafood e.g. prawns clams baby clams mussels fish salmon sashimi etc etc"; her picks: its own group after Protein, all four sets, pieces where natural, cooked as eaten; 57 rows, the 10 that sat in Protein moved in: shellfish, squid, octopus (Abalone, Baby clams (hến), Clam (vongole), Pipi, Cockle, Scallop, King prawn, Crab meat, Lobster, Moreton Bay bug, Squid / calamari, Octopus, Cuttlefish), 15 more fish (AFCD baked or grilled, no fat; Eel), sashimi by the slice (15 g) and nigiri by the piece (20 g sushi rice + a slice), Salmon roe (ikura), Smoked salmon, Fish roe, Fish ball, Fish cake, Crab stick, Battered fish (222 g), Crumbed fish, Fish finger; AFCD, USDA through Health Canada's copy, MEXT 2023; a piece's meat from Sydney Fish Market's sizes or Eatreat's standard weights; Vietnamese and Chinese names in the search words; LIVE build 20261103-154400), **Instant noodles** (her 2026-11-03 "add seaweed, and instant noodles especially mama noodles"; her picks: their own group after Grains, brand first, a packet = the noodles and every sachet, ½ steps; 44 rows: Mama 17, Indomie 5, Maggi 2 Minute 3, Hảo Hảo / Omachi / Vifon 9, Shin Ramyun / Buldak / Jin Ramen 5, Nissin cups and Demae 5; each packet's own label (Open Food Facts, maggi.com.au, Woolworths NZ) for energy and macros, AFCD instant or rice noodles for the rest; LIVE build 20261103-163700), seaweed in **Vegetables** beside Nori (her picks: Seaweed snack (a 5 g pack), Wakame dried / soaked, Seaweed salad, Miso soup with wakame, Kombu dried (a piece 5 g), Kelp cooked, Dashi (kombu stock); MEXT 2023, iodine counted as it is: a kombu piece 10,000 µg, a cup of kombu dashi 13,250 µg; LIVE build 20261103-163700) and **Takeaway** (pies, sausage roll, kebabs,
hot chips), her word; **Water** is a drink in ml, every number 0; **the menus and dishes** (her synth22 2026-11-01, whole menus,
everyday dishes; BUILD-NOTES "Menus + dishes"): McDonald's 261, Hungry Jack's 257 (its whole menu, her 2026-11-02 "Yes, add them"), KFC 74 (the Wicked Wings row kept), Oporto 53,
El Jannah 18, Chagee 10, **Stockman Steaks 60** (her butcher, her 2026-11-03 "add grass fed steak and meats from stockman steaks inventory"; her picks: their own group, all four kinds, pieces as sold, Wagyu yes and Christmas no; beef cuts, Wagyu, mince 5 · 10 · 20 · 35% fat, organ mixes, burgers, sausages, meatballs, liver, heart, kidney, bone broths, beef fat, marrow, lamb, pork, bacon, chicken, veal; names start "Stockman", a piece its weight sold "(200 g)"; AFCD per cut, bone out by its analysed portion, a fat edge AFCD leaves out counted as separable fat; USDA through Health Canada's copy where AFCD has none; MEXT for oxtail; the broths' own labels; Wagyu, burgers, eye bacon, marrow as close matches; LIVE build 20261103-141400), Chinese 34 (Clear chicken soup: USDA's home-made chicken stock, her 2026-11-02 ask; Cumin lamb skewer (yang rou chuan, 羊肉串), 30 g, her 2026-11-03 ask), Vietnamese 38 (Cơm tấm sườn bì chả, Bún riêu, Bún mắm, Bánh xèo and Bánh cuốn with their plates, four bánh mì: thịt heo, heo quay, xíu mại, bì, and Wombok soup with pork mince, worked out from their parts, her 2026-11-02 asks; a Matcha latte and a Hojicha latte for each milk in Drinks (full cream, creamy, light, skim, oat, soy, almond; the milk in its name), which lists a place's drinks after the everyday ones), each place a group of its own; a place or dish with no numbers of its own counts
as its closest food, named in its hover ("Close match: … · SG FoodID", `PH_FOOD_SRC`, `phFoodSrcTip`; a source that is the food itself reads "Source: …": Stockman's cuts, the steaks, the popcorns; `phFoodTipAt` with her
reactions); names as she says them (Phở bò, Quẩy (youtiao)) and search finds either name, accents optional (`phFoodNrm`,
`phFoodWordsN`, a place's name included); a place's foods keep their capital ("1 Whopper", `PH_FOOD_NAMED`), a dish does not
("1 bowl phở bò"); never on the shopping list but Stockman Steaks' raw meat (`phFoodMade`, the 4th place in `PH_FOOD_MENUS`); LIVE build 20261102-101600), stored `food:<id>*<q>`, shown in kitchen
words with − / + (**MEAL AMOUNTS**, her 2026-11-03 picks B + C: anything she counts, a dish `dish:<id>*<q>` too, goes by ¼ below
one, 1 → ¾ → ½ → ¼, and by its own step above, `phMealStepQ`; grams and ml keep their 25 g / 50 ml and floor; the amount is a field
she types into, 0.5 · .25 · 1½ · 1/2, Enter or leaving keeps it, Esc puts it back, `phMealQParse` → `phMealAmtTo`, the one door − +
take too; a dish's Made of the same, `phDishAmtType`; LIVE build 20261103-112900). **DRINK SIZES** (her 2026-11-03 "also include
drink size selection"; her picks: size chips, on every drink amount, a shop's drink one row; LIVE build 20261103-201800): Small · Regular · Large
chips with the ml under each (a café cup 220 · 350 · 470 ml, a glass 200 · 250 · 375 ml; an espresso Single · Double), on a line of
their own under a meal's drink, beside the amount in a Try, after it in a dish's Made of; − / + still fine-tunes. A shop's drink sold
in sizes (75: McDonald's 46, Hungry Jack's 29) is one row in + Add (its sizes one bar, its place's name beside it), one chip
(S · M · L) in the food chips, and its chips swap it to that size's own row; one logged keeps its size. A drink sold as one cup, can
or bottle has none. Then her "yes" (same day): a shop's food sold in sizes joins the same way (28: fries, sundaes, chips, sides,
Oporto's and El Jannah's chicken Quarter · Half · Whole, El Jannah's tubs; "· Small" or "(medium)" names); in its own place's pane
the joined row drops the place's name (LIVE build 20261103-233500). Code: "DRINK SIZES" (`phDkSib`, `phDkSizes`, `phDkSzHtml`; a meal's change goes through `phMealAmtTo`, a
repeating drink keeps its base through `phMealRepQ`'s `ob`). **SNACKS TABLE · MILK TEA SUGAR** (her 2026-11-03 "i need to be able
to adjust the milk tea to reduce sugar. i dont like thqat when i tap my snacks it deletes, remove that"; her 8 picks; LIVE build 20261103-201800): a
tap on a snack in the planner no longer takes it out; it opens the day's Snacks · drinks with the snacks as a meal's table on top (−
amount +, a drink's size chips, kJ, ✕ with Undo; `phMealSnTblHtml`, a row's lid `<day>|s|@<its time>` read by `phMealSnAt`, its
amount through `phMealAmtTo` → `phMealSnackSet`, which keeps the time, so a photo's dot stays) and the add list under it. A
supplement's tap opens its list the same way: what she took is a table on top, ✕ takes one out. A milk tea (CHAGEE's, not BO·YA's
less / no sugar rows, and a bubble milk tea; `phFoodSgOk`) has a Sugar 0 · 25 · 50 · 75 · 100% chip under its name; the level is
kept beside the snack (`sg`, so an older build still shows the drink, at full sugar) and read as `food:<id>*<q>^<level>`
(`phMealQ`'s `sg`, `phMealSnShow`); the added sugar left out comes off sugar, carbs and 17 kJ a gram, the milk's own 1.4 g a 100 ml
stays (`phFoodNut`'s third argument); a milk tea added again starts at her last level for it (`phMealSgLast`); the grid and the
toasts say "… Milk Tea · 50%" (`phMealSgW`), and on the phone a long snack name takes a second line. A dish's **Made of** adds its numbers itself
(typed numbers only for what is not on the list); with no Made of a dish counts by itself (`phDishAuto`: the Thisbowl bowl in its
name, else its typed ingredients matched) and Made of starts filled with that bowl. Nutrients add every item. The time is a small
✎ field. A day's numbers line (kJ · P · C · F) opens 17 bars against **Targets** (C22's four + NHMRC women 31–50 + carbs 50 g, each hers;
copper 1.2 mg and magnesium 320 mg since MICROS);
"not counted" where no source gives a number, never 0. **Fat · Protein · Choline lead** (her word 2026-10-28, "prioritise fat
protein and choline"; `PH_NUT_TOP`): first in the bars, always shown on a phone, first in Targets; a meal's small numbers start
with choline. On her Meals page fat and protein (with kJ and carbs) are the goals' own since MEALS GOALS (her 2026-11-03 "yes take
them out of More"): a day's More has no numbers line and no bar for a goal of the goals panel (`PH_MPL_GL`: protein, fat, kJ, carbs
and since MICROS calcium, choline, copper, magnesium); Targets keeps the rest. **A food she typed in words** (`own:`) is ESTIMATED
for kJ, protein, carbs and fat from the dish's words (`PH_NUT_EST`, one restaurant serve; ½ ¼ ¾ half scale it) and marked ≈ on the jars,
goal rows, hover rows and the not-counted line; its micros stay not counted (her 2026-12-11 "the macros do not look right"). LIVE build 20261103-105100. LIVE build 20261028-215100. Thisbowl bowls R | L + Build your own. Code: "FOOD NUMBERS" (`phFood*`,
`phNut*`, `phTb*`).
**MEAL REPEATS** (her 2026-11-01 "need an easier way to organise meals based on daily or one day", her 4th report on it; her
picks [Meal repeats]): what repeats is a FOOD, not a whole meal (her meals change day to day). Each food of her day's meal (her
card, the planner's picker; not a patient's, not a meal she had) has a dropdown chip: "<Thu> only ▾" or "↻ Every day ▾" /
Weekdays / Weekends / Every <Thu> / the days; its list: <Thu> only · Every day · Weekdays · Weekends · Every <Thu> · one joined
day bar M–S (a day on or off; the list stays open). A repeat runs from the day it is set on (earlier days keep theirs). A food
she adds is that day only. ✕ or − / + on a food that repeats asks first: **Just <Thu> · <Thu> on · Every day · Keep**. ↻ Repeat
meal sets every food of that meal at once. Her usual meal from before (`def|<sl>`) counts as Every day foods until she changes
one (it then leaves the usual meal and becomes a repeat of its own); a day kept before (no `ad`) is its whole meal as it was,
until a repeat of that meal changes (days from today on are then kept the new way, so they follow). Copy a day copies the day's
foods as they show. Data: `d.meals["rp|<id>"]` {sl, x, r d · w · e · k (wd), fr, to}; a day's entry with `ad: 1` = that day's own
foods in `v` (a repeat's food at another amount = that day's amount) + `off` [bases]. Code: "MEAL REPEATS" (`phMealRepAll`,
`phMealRepOn`, `phMealRepOf`, `phMealPlan`, `phMealDayPut`, `phMealRepSet` / `Rm` / `Q`, `phMealRpRowHtml`, `phMealRpMenuHtml`).
LIVE build 20261101-231600.
**Shop foods** (her "download woolworth and coles and aldi food database because i buy from them"; her pick "Search as I type"):
the shops share no product data and FSANZ's Branded Food Database is not public, so the products are Open Food Facts' Australian
ones (shoppers' label scans, ODbL, credited on Targets) in `foods-au.json`, fetched the first time she types in a meal's add list
(Open Food Facts' own search refuses a web page). While she types, a **Shops** block lists up to 12 under her own foods (every word
whole, the last one a start; her shops' products and Australian barcodes first; "woolworths", "coles", "aldi" find what each
sells, an Aldi own brand counts as Aldi). One she adds is kept in her Me row (`d.sfood["sh_<code>"]`, entry by entry) and joins
`PH_FOOD` as group "From the shops" (`phSfReg`), at its label serve; numbers per 100 g / ml are the label's (kJ, protein, carbs, fat,
fibre, sugar, sodium, and a mineral or vitamin only when the label gives it). A product named water is a drink in ml whatever its
scan says (`phSfDk`); a kept product reads "shop" beside its amount in the add list. Code: "SHOP FOODS" (`phSf*`).
**Diet page** under Log for every patient (`phDietPageHtml`): usual diet + days she notes (`rec.diet`, `phDietWrite`), one thing per
line, ↺ Same as usual on a day of its own. On HER record (the My profile record, else her signature name; a Me tag on her band) it is
**Meals**, in her Body group; patients keep Diet, unchanged. Nutrients, nature and the week are worked out on read. Diet feeds
Patterns (`diet_cool` / `diet_warm`, source Diet, DRAFT wording); Fang Bing Ren has no diet sign (food reactions pre-tick its signs).
**Meals planner** (her Diet page, her word "change diet to Meals", fasting merged in), laid out as the **MEALS TABLE** (her synth22
2026-11-01, "a table format for meal planning and recording ... clean, like the appointments page"; her picks on
meals-table-mock-2026-11-01.html, then "include interactive animations and workflow elements"). A computer (MEALS WEEK BOX, her 2026-11-03 picks): **the goals** first,
then the week as ONE box, its bar on top in the record's light tint, pinned under the name band while the week scrolls (two rows
when its words do not fit one): the bar (‹ span › · Today · **Day · 3 days · Week** (her 2026-11-04 ask; this device's `lcm-mpl-days`; 3 days = that day + the next 2, ‹ › by the view's own span; Day: the goals follow the day; none on Try or Body) · the tabs **Grid · Table · Numbers · Photos · Try · Body**, the open one white, this device's `lcm-mpl-view`, Table first · the steps **Plan n/7 · Shop n to buy · Eat <the next meal> ·
Check n to answer** (Eat names today's next meal and its time, "Dinner 6:30 pm", ✓ once all had, a dinner the fast covers left out;
MEALS GOALS, her pick 7), the first not done filled, each a door: next week · Shopping in the column (made when there is none) · today's
next meal · How did it sit for each meal she had 1½ h ago not yet answered · **More ▾** = Copy last week, Recipes, Targets (the
Shop step is the Shopping list's one door, MEALS GOALS). The goals (Meals goals, below) are ONE row: the fasting dial, Reach, Stay under, Micros
(Start / Stop and History › beside the dial, a tap opens a goal's card, ONE ROW 2026-11-08; the clock bar and the Fast row
are gone). Inside the box (the key along its foot) the week with **the pane** (MEALS PANE, her 2026-11-04 picture): the meal's picker, Shopping, How did it sit, or a day (tap its name: water, numbers,
bars, Copy this day) slides out over the table, 400px, on the left when it would cover more than a third of its own cell. The table keeps its width. It stays open: ✕, Done, Esc, its own cell or leaving Meals close it, never a tap on the page; a repaint keeps its scroll and holds the add list still on the screen. Its name + ✕ and Done stay in view. Pane and Day · 3 days · Week LIVE build 20261105-093900. **Table**: a row a day,
Breakfast · Lunch · Dinner · Snacks · drinks · Supps · herbs (a day's kJ · P · C · F are the goals' ticks; the number columns went,
MEALS GOALS). **Grid**: days across, a block a meal (had = solid teal), Snacks, Supplements (its Total row went the same way). **Try** (TRY A MEAL, her 2026-11-03 picks; `phMtry*`): a meal she builds
to see its numbers before she eats it, nothing logged. Up to three tries as one joined bar (a tab names its first food; + Try); a
food a row (− / + and the typed amount as a dish's, ✕); her 8 goal numbers (kJ · Protein · Carbs · Fat · Calcium · Choline · Copper ·
Magnesium) + All 19 ▸; **This meal** (a + = a food could not count it) and **Of your day** (% of each goal: a green dot ✓ on a goal
to reach, a red dot past a limit); + Food = the dish editor's food list; Plan it ▾ (this week's days, today first; Breakfast · Lunch
· Dinner: its foods into that meal through the planner's door) · Save as dish (the dish editor, Made of filled) · Clear (Undo).
While Try is open the goals lay the open try over the day as stripes, "today X + try Y" under each state (the planned pale part
steps aside). Kept until cleared, both logins: `d.meals["try|<id>"]` {fd, o}. Phone: the Try chip beside Numbers swaps the day's
meals for it. LIVE build 20261103-143900. **Beside it, the body** (MEALS BODY, her 2026-11-03 picks; `phMbd*`, `PH_MBD_*`): the try
travelling through her on the app's body (PH_BODY_GEOM, the sketch face, `phRenAnatomyHtml`'s organs), one number at a time in the
table's order (2.5 s each, its column lit): the goals' day so far + the try, against her goals. A place grows when its number meets
the goal and shrinks, thins, cracks or pales when short (the thyroid swells, the liver turns fatty; the Baby place only glows); fuel
only lights a place; the part past a goal is stored (liver, fat) or cleared (kidneys → bladder): carbs past her goal refill the liver,
then go to fat; kJ past the day go to fat too. Before it lands she is pale and grey and the places the try feeds small and dim; colour
floods in as it lands, places swell about a fifth, the vessels thicken and run red with red cells, sparks fire across the brain (her
2026-11-03 picks, BUILD-NOTES "One body, more real"). **Before → after** (her 2026-11-03 picks, BUILD-NOTES "Meals body: before → after"): the play
starts from the day so far (BEFORE, `phMbdData`'s `pb`) and only the try's own share travels; when it ends a line opens to the middle,
BEFORE (still, pale) on its left and AFTER on its right, "BEFORE 3/8 · AFTER 6/8" at the top (places at their goal); she drags it
anywhere on the body (← → on its ‹› circle); a place a number on the table builds turns grey as that number falls short; a changed
amount keeps the line where she left it. The Iron page's step 2 draws this same body (no line there). Eat · Body | TCM (TCM: Stomach → Spleen → the Zang that governs the tissue, in its element's colour;
the view stays on this device) · All ▾ (follow one number). Names on hover only. It plays when the Try tab opens and on Eat; a changed
amount sets the looks at once; reduced motion: the end looks only. Phone: above the table. Protein also reaches the baby (`PH_MBD_FLOW.p.baby`) and every other dot of choline goes by the lymph (`PH_MBD_FLOW.ch.also`, `phMbdRoute`'s lane), so this body and Guide › Eating eggs agree. Its words (`PH_MBD_FLOW`, `PH_MBD_ORG`)
are DRAFT.
**The Body tab** (MEALS BODY FORECAST; her words: "make an animated person of me based on high and weight and body fat percentage to
show me how my food intake is impacting my health"; her picks; `phMbf*`, `PH_MBF_*`), her own Meals only: the Meals body (`phMbdSvg`
with a `build`, so it is the one body) drawn at her height, weight and body fat, changing shape over the weeks ahead as she eats what
three sliders say, **Carbs · Protein · Fat** a day. They open on this week's average (Numbers' Average row, `phMbfWeekOf`), a tick
for the week and one for her goal, **This week · My goal · Muscle up** set them. Under them Eat against Burn, **Play** (once when the tab
opens; reduced motion: the end only), **4 weeks · 12 weeks · 1 year** (opens on 12), a bar to drag through the weeks, the weight line
over the BMI 18.5 to 25 band, four tiles (Weight · Fat · Muscle + lean · Liver store + water) and flags (BMI, Energy for hormones,
Muscle, the week the model stops). Today stays as a dashed outline. Four places change on the body: fat stores, muscle, the liver's
store, ovaries and womb (grey as the energy left for hormones falls); not pregnant, no ketones, no bones (her picks). **You**: the
Height · Weight · Body fat boxes save today's reading on her record (`phBodyWrite`); until all three are there it reads "Needs height
· body fat". Light · Moderate · Active is this device's `lcm-mbf-act`, Moderate first. Phone: the body beside the sliders, the rest
under. The model (`phMbfSim`; its figures in BUILD-NOTES) and every word are DRAFT, and a line on the tab says so. LIVE in build 20261105-131600.
**Three views** (one switch at the tab's top, this device's `lcm-mbf-view`): **Forecast** (the above) · **Over time** (`phMbt*`,
`PH_MBT_*`; her 2026-11-05 picks) · **Composition** (`phMsc*`, `PH_MSC_*`; her 2026-11-06 ask, its bullet below, LIVE in build
20261106-142000). Forecast and Over time are LIVE in build 20261105-141700, all of this paragraph but that bullet:
- *Forecast, the look* (her "make the subcutaneous fat more 3d and textured and dramatic looking", picks Bolder · Fibres): the fat is
  a lobed layer under the skin with deep shadow and shine (`phMbdFatBand`, patterns in `phMbdDefs`), the muscles fibred spindles,
  shoulders and forearms with the arms, thighs and calves. `PH_MBD_BOLD`: the Meals figures only (so Try's body has it too); the
  Guide's Iron and Eggs pages keep their quiet drawing, identical to before.
- *Forecast, training and the goal* (her "the goal is for the animation to shape me into growing muscle and shrinking fat"):
  **Strength a week 0 · 1 · 2 · 3 · 4+** opens on her Fitness log (the last 4 weeks, `phMbfStLog`, "from your log"); a chip is a
  what-if. **Muscle up** sets the sliders to the eating that grows muscle and shrinks fat (protein 1.8 g a kg, a tenth under her
  burn while her body fat is 24% or over, fat 30% of the kJ, strength at 3; `phMbfUp`) and plays the figure into that body.
- *Forecast, less height and kcal* (her 2026-11-06 "make the features on this page more space saving" and "put kj with calories
  as well"; BUILD-NOTES "Body tab: the Forecast in less height, kcal beside kJ"; LIVE in build 20261106-155300). Every feature kept. You
  and Strength a week share a row; Play, the weeks and the bar to drag share a row; the weight line is drawn at its own width
  (`phMbf.cw`, 96px tall, its type always 11px); from 761px the sliders are slimmer and their two marks are named once beside
  "Eat a day" (`.ph-mbf-tk`: goal above the track in teal, week below in grey), the weight sits beside its week, the figure's
  column is 270px and the figure 250px, as before (her "make the width of the person wider"); the tiles are one line each and the flags share a line with the draft note. Eat, Burn and the gap read kJ and
  kcal ("7,600 kJ · 1,816 kcal"; 4.184 kJ a kcal). CSS "BODY FORECAST, SPACE SAVING", after the phone block on purpose.
- *Over time* (her "include my physical circumference and physical body images similar to tongue pictures so i can view overtime",
  her 8 picks). Left, **Tape**: Waist · Hips · Bust · Thigh · Upper arm, each a cm box (today's reading on her record,
  `body.tape`, `phTapeWrite`; an older day is never edited), a small line through her readings, the change since the first; under
  them Waist to height · Waist to hip. Right, **Photos** (her 2026-11-18: five views, Front · Back · Side · left · Side · right · Arms abducted, the one "Side" she already had shows only while she holds one; and a Table | One view switch, this device's `lcm-mbt-lay`, Table first: views down, dates across, Today first, her weight that day under each date, an empty Today square the camera with that view's pose guide, `phMbtTableHtml`; the text below describes One view): Front · Side · Back; Last (or the Past one picked from the strip)
  beside Today, the strip of earlier dates, **Play** flips through the dates, **Show / Cover** (covered with a blur each time the
  tab opens; a first tap on a covered photo uncovers it). A photo opens big: ‹ ›, its date (hers to change), Delete with the
  usual Undo; Escape closes it and nothing behind it. Body photos are kinds `shapeFront | shapeSide | shapeBack` in her own
  record's photo store; like meal photos they show here and on her own Body card only (`phMbtIsShape` keeps them out of her Photos pages and Records), and
  a phone sends them on by the photo relay. A photo from the gallery keeps the day it was taken.
- *Her figure follows her tape*: a woman's newest waist and hips bend the figure at the waist and hips (`phBodyBuild`'s `tf`; the
  forecast holds today's bend through the weeks).
- *Due every 4 weeks* from her newest tape reading or body photo (`phMbtDue`): a gold dot on Over time and "Tape due" as the Meals
  row's small line in her menu; nothing is due before a first reading.
- *Composition* (her 2026-11-06 "use these images to build my body composition page", her pictures: a body scan's result sheet;
  BUILD-NOTES "Body composition: her scan as a page"). A **scan** is one day's numbers as the machine printed them, with the
  machine's own ranges: `rec.body.comp = [{ d, v: { key: number }, r: { key: [low, high] } }]`, written only by `phMscWrite`
  (`phMscSet` for one box), which also keeps **that day's reading** (`body.readings`: height, weight, body fat, muscle) in step, a number at a time,
  so her figure, the Body panel's ratios, the Forecast and the Ren's build signs read the scan (newest reading wins, as before).
  The page: **her own figure** (the one body, `phMbdSvg`, at that scan's numbers) with the **five parts** round it, a tag each
  (Lean · Fat, a dot green inside the machine's range and amber outside; her right on the left, as every front view); under it
  **Summary** (Weight · Height · BWI score · Bio age · BMR · TEE · Waist to hip); beside it **what her weight is made of** as one
  bar (Subcutaneous fat · Visceral fat · Intracellular fluid · Extracellular fluid · Protein · Mineral) and **Composition** (13
  rows). A row = the sheet's word, a box, the Blood tests' low–high bar (`phBldBarHtml`) with the range, the **change** since the
  scan before. Every number is a box, saved when left and painted where it stands (`phMscPaint`). **+ Scan** opens a date and one
  box for the sheet's numbers, a number a line ("Lean body mass 46.9 [40.2 - 49.1]", `phMscParse`; it counts what it can read and
  takes the sheet's date); saved empty it opens a blank day to type in, with the ranges of the scan before. More than one scan:
  a chip a date (a dropdown past six). **Remove** has the usual Undo and takes the scan's numbers back out of the day's reading (the rules: BUILD-NOTES).
  The order is the sheet's own (a document's order), not A–Z. Left out: the sheet's food and supplement suggestions, its body
  balance words. Nothing here is worked out by the app but the change, where a number sits on the machine's range, and BMR and
  TEE in kJ beside the sheet's kcal (the row's third cell, `phMscBarHtml`; her "put kj with calories as well").
- DRAFT: the training figures, Muscle up's rule, the tape's reference figure, every word.
A meal
**dragged** onto another day's same meal is copied there (what she had, else its plan; Undo in the toast; a meal she had there
stays). Phone: the goals (the dial, then Reach and Stay under; the fast's goal on Your fasts ›), the steps (counts only; Eat its time), a day at a time. A cell = its meal's time (a day's own bold) + its things one per
line (a small ↻ = it repeats, bold = that day only, ✓ + the time she had it); no ✎ Usual (MEAL REPEATS). A tap opens the picker in
the column (phone: under the row), on the meal (empty = on adding): the meal's list (Eating out | Skipped, any day)
+ Done; on Dinner **Fast this night** (see Fasting). Esc closes the picker only. A day's name (phone: Copy day) = Copy a day (pick days, Copy to N days);
**Copy last week**; **Shopping list** (the Shop step) = the week's list from the plan (each food added up, a dish's foods; Thisbowl's and the menus' left out) into
the Me drawer's Shopping (`src: "plan"`); Targets. **Recipes** (her 2026-10-28 "where can i edit my recipes?" → yes; before
Targets in More ▾ and the phone's chips; `phRecipesHtml`, sheet kind "recipes"): every dish of hers in one list (a
mark's own slot, name wraps, kJ a serve · n prep, ✎), Search recipes, a row = the dish editor, + New recipe; the editor's Save /
Delete / ✕ come back to the list. LIVE build 20261028-233200. **Supplements · herbs** (her 2026-10-28 "add a row for supplements and herbs"; today and the days before): a chip a thing
she took (a tap opens the list, her 2026-11-03 pick), + opens it too: what she took (a table, ✕ takes one out, with Undo), Taking (her Supplements page: the four switched on and her
own), Before (her earlier days); as she types, the supplements list and her LCM formulas and jars (`phAcuFPickStock`), and Add
"<typed>" (Enter too). Stored `"<day>|h"` {list [{n, at, src?}]}; not counted in her numbers. Code: `phMplSupp*`, `phMealSupp*`.
**More** a day = water in ml (a glass 250 ml; the button shows the day's ml: the glasses she tapped + plain water logged in a meal
she had or as a drink, `phMealWaterMl`), +250 ml (no kJ · P · C · F line: the goals carry them), warm ·
cool, the 13 bars, choline first (today's open by itself; a phone: choline + the first three still under, + n more). Phone: a day at a time (‹ ›), the picker inline. Code: "MEALS PLANNER" (`phMpl*`), "MEALS
TABLE" (`phMplToolbarHtml`, `phMplSteps`, `phMplFastRingHtml`, `phMplWtHtml`, `phMplGridHtml`, `phMplColHtml`, `phMplStepGo`,
`phMplCopyMeal`; `phMplPnl` = the column with no meal open). MEALS TABLE: LIVE build 20261102-095100.
**Rings follow + Numbers** (her 2026-11-02 "does this show when i click on a day? mock ways i can view this day by day, or compare
the days over the week like a table format"; her picks on the "Meals day numbers" mock, boards A + F): **the rings show the day she
picks.** A day's name in Table / Grid (it still opens the column) or a day or bar in Numbers moves them (`phMplRk`, this visit only;
off today the goals' head names the day with a Today chip; the toolbar's Today and the Eat step bring them back too; their own
‹ day › went, MEALS GOALS pick 4); that day's row is tinted with its accent (Grid: its head), today's day name teal. A phone's goals follow the day it
shows, as before. Off today the fasting dial is **that day's fast** (`phMplDayFast`: the fast she logged that ended that day, the
longest, else the gap from the last thing she ate the day before to the first that day, `phMplEatAt`, kJ above 0 only; "Fasted",
✓ goal or n short; a day to come "Fast planned" or "No fast") and Start / Stop go (History › stays); a past day's numbers read
"under", today's and a day to come's "to go"; the goals' bars grow from the day before (`data-barw` in the motion helper, off under
reduced motion). **Numbers** (`lcm-mpl-view` "num", `phMplNumHtml`): a row a day, a ring each for Fasting · kJ · Protein · Carbs · Fat (its %
inside, then the number and how far over or under, or ✓ goal), the **average a day** under them (fasts over the days with one,
"n of m days ✓"; numbers over the days she had something), then **The week**: each number's seven bars under its column, the goal
a dashed line, the picked day outlined; the Table's colours (under 60% amber, over deep, planned pale) and a fast reached green; a day
to come pale, as planned. Phone: a **Numbers** chip (first of the chips) swaps the day's meals for a row a day of five small rings
+ Avg (`phMplNumPhHtml`); a row = that day (the rings and the day above follow). LIVE build 20261102-123700.
**Fasting dial** (her 2026-11-02 "make this stand out more and give it interactive elements to show how many hours ive fasted and how
many more to go"; mock `fasting-ring-mock-2026-11-02.html`, her picks: B Night dial · fasted big, a tap swaps · a gold pop when an hour
fills · the phone the same): the goals lead with a **24-hour clock face** (150px; 12a on top, 6a · 12p · 6p,
a tick an hour), the fast drawn from its start to its goal **one piece an hour**: done = `--ph-herb`, to go = the pale planned colour
(`--ph-mac-pl`), every piece green once met; a **gold dot = now**, a ring where the goal lands. The middle: the hours fasted, big;
**a tap on it swaps** to the hours to go (this device's, `lcm-mpl-fswap`); the line under the dial says the other ("8:36 to go"; past the
goal "✓ goal +0:30"), then of Breakfast ▾ and → 7 am as before. **Point at an hour** = its box (Hour n of m, its clock times and day,
done / now · n left / starts in n); **at the middle** = the fast's box (fasted, to go or ✓ goal, the %, Started, Breakfast or Goal, This
week n planned · aim): the page's one box (`phMacBkShow`, keys `q|now|i` and `q|now|f`; a phone: a tap). It moves on in place each minute
(`phMplLive` → `phMplDialPaint`) and **the hour that just filled pops gold once** (off under reduced motion); the gold ring once at the
goal stays (`phMplGoalRing`). Off today the dial draws the fast that ended that day (`phMplDayFast` carries its start, `s`): green to its
goal, or the hours done with the rest pale and "n short" against that fast's own goal; a day to come or no fast = the face and "–". A
goal over 24 h spreads its hours round a plain face (no clock words). **Phone**: the dial (136px) leads on its own row with its line,
→ 7 am and Start · Continue / Stop beside it (`.fb`; a computer too since FAST BLOCK), its week of ticks, Reach and Stay under under
it; History › on the Fast heading. Code: "FASTING DIAL" (`phMplDial*`, `phFdArc`, `phFdPt`). LIVE build 20261103-102500.
**Meals goals** (her 2026-11-02 "audit this page and streamline any repeating elements that do the same thing. make it so it
communicates like atomic habits- its easy for me to see my goals and limits"; mock `meals-goals-mock-2026-11-02.html`, her 8 picks,
all A; memory project_lcm_meals_goals_2026_11_02): one panel for the goals' day (`phMplGoalsHtml`): a head (the day off today + Today ·
today's score beside the day, "✓ n kept · n to go · n over / missed"), then **ONE ROW** (her 2026-11-08 "mock putting all the macros
adn micro and fasting into same row. make it clean and minimal looking with just essential buttons"; mock
`meals-one-row-mock-2026-11-08.html`, her picks: a ring for the fast, bars for everything else, each group's bars stacked, Start +
History on the row, the micros 2 × 2, the labels kept, the phone in three short rows; BUILD-NOTES "Meals goals in one row"): one white
block on the page colour's tint (FAST BLOCK's band, her 2026-11-03 pick), `.ph-mpl-r1`, holding **Fast** (the fasting dial in a 102px
box, its clock words hidden, an hour's box still naming its times; its words, → 7 am or last n h ✓; **Start** / **Stop** over
**History ›**, `phFastBtnsHtml`, `phMplRactsHtml`; side by side on the phone) · **Reach** (protein, fat) · **Stay under** (kJ, carbs) ·
**Micros** (calcium, choline, copper, magnesium, A–Z, 2 × 2), each under its capitals label (`PH_MPL_GL`, `PH_MAC_REACH`). A goal is
ONE line: its name and **state** (protein "n g to go" / "✓ 58 g", a past day "short"; a limit "n left · n kcal", a past day "✓ n
under", over "n over" with a red dot; a day to come "planned"), its **bar** under them (had solid, still planned pale, scaled to 125%
of the goal so **the goal is a line at 80%**; over a limit red with a cut past 125%; a goal to reach deep once reached, amber under 60%;
amber never on a limit). On a row under 1040px (her 1220px window) and on the phone the state's word gives way (`.sw`, a container
query; the colours, the dot and the card still say it, the kJ line keeps its kcal); a name is never cut. **A tap on the fast or a goal
opens its card** under the row (`phMplGx`, `phMplGxHtml`, `data-mpl-gx`; the same tap, ✕ or Esc closes it; it slides in once): the
name and state in words, **its goal as a field** (the one place the eight are set; Targets keeps the rest, her pick 6; the fast's: of
18 h ▾ / Breakfast, and Continue while none runs, `phFastContHtml`), and **the last 7 days as ticks** up to the goals' day
(`phMplTick`: ✓ green = kept, an empty circle = missed, a red ring = over a limit, a dashed circle = nothing logged, a pie = today on
its way, gold ring = the goals' day; the fast's from `phMplDayFast`, today's the fast that ended today else the running one) + **"n in
a row"** (the kept run up to that day, today on its way skipped, 30 at most, `phMplRun`; a fact, no "never miss twice" nudge, her pick
3). The dial's middle tap still swaps its number; its buttons and History › keep their own taps; a phone's tap on a bar or the dial
shows its box. **Fat** (her 2026-11-03 "add fat consumption as a goal", pick A · Reach; mock `fat-goal-mock-2026-11-03.html`) is a goal
to reach under protein; its field starts pale at the rest of her kJ goal ("The rest of your kJ goal", `au`) until she types her own;
clearing it returns it to the rest. A micro's numbers keep its own decimals (copper 0.84 mg, `phMacRd`). Point at a bar or a tick =
that day's foods (the hover breakdown box); a fast tick = the fast's box. The bars grow from the day before (`data-barw`). While Try is
open its stripes lie on the bars and "today X + try Y" takes its own line. **One place for each number** (her picks 4, 5): the rings'
own ‹ day ›, the Table's kJ · P · C · F columns and the Grid's Total row went; the bottom key keeps the table's marks (had it · repeats
· bold · Fast · add a photo). **Today's camera** (her pick 8): today's Breakfast · Lunch · Dinner and Snacks · drinks carry a 32px
camera (a computer: on the meal she points at; a phone: at the end of each of today's rows, not a dinner the fast covers): a tap = pick
photos for that meal (`data-mph-add`, the + Photo's own door). Code: "MEALS GOALS" (`phMplGoals*`, `phMplGl*`, `phMplGx*`,
`phMplTick*`, `phMplRun`) and "MICROS" (`phMacIs`, `phMacN`, `phMacRd`, `phMacNm`, `phMacU`; `phMplFatHtml` gone). First LIVE build
20261103-102500; ONE ROW built 2026-11-08.
**Macros against her goal** (her picks: the Macros row AND today's rings) [Meals macros against goal]: energy, protein, carbs, fat.
**kcal beside kJ** (her 2026-11-06 "put kj with calories as well", then "yes i want kcal" for the rest of Meals; `phKcal`, 4.184 kJ a
kcal; BUILD-NOTES "Meals: kcal beside every kJ"; LIVE in build 20261106-180400). The goals' kJ row: the goal in kcal beside the name (`.nw .kc`,
follows the box as she types), the state's small words ("833 left · 199 kcal", `.kh`; hidden from 641 to 1100px, and on a phone for a
day to come, so the bar and the name keep their room). Numbers: a kJ cell is three lines (kJ, kcal, how far under or over in kJ), so
the five columns stay equal under their week bars; the head and the hovers say both. In words too: `phNutLine` (a patient's Diet
sheet shares it), a meal photo's foods line, Recipes (on a phone its numbers take their own line), the Food share hover (its card
380px), the day hover's total, the Body panel's kJ ring hover. kJ alone: the menu rail, the ring's own label, the Try table and its try line, the boxes.
**Goals** (`phDietGoal`): kJ 8000 (her word 2026-10-28, "daily energy goal is 8000kj"), hers to change; water 2000 ml (C22's 8
glasses; a target typed in glasses reads × 250); protein 50 g and carbs 50 g are hers (her word: "set carbs to 50g a day"); fat is hers,
else the rest of her kJ goal after protein and carbs (FSANZ: 17 kJ a gram of protein or carbs, 37 of fat; her grams win over a
split); the fat field starts there, pale, until she types hers; the micros start at NHMRC women 31–50 (calcium 1,000 mg, choline 425 mg,
copper 1.2 mg, magnesium 320 mg; her MICROS pick), hers to change. **The goals** (Meals goals, above; they replaced today's rings, `phMacRingsHtml`): each goal a field
(`data-diet-goal`, `phDietGoalSet`; clearing fat returns it to the rest). **A day's numbers** (the Numbers view, `phMplDayNums`): a day
to come as planned, pale (a plan over its goal = a deep number). Over the goal = **red for kJ and carbs** (her 2026-11-02 "for kj and carbs,
show red when over": the goals' bars, Numbers and its bars, its key "kJ · carbs over"; `PH_MAC_RD`, `phMacOv`; LIVE build 20261102-131600), deep for a goal to reach; under
60% = amber on a goal to reach only (protein, fat, the micros; low is the aim under a limit, MEALS GOALS; today: only when the plan also falls short). Worked out on read (`phMacDay` = `phDietMyDay` + `phMplPlanSum`); only the
goals are stored. Code: "MACROS" (`phMac*`). **What counts as eaten** in every number of hers (kJ, macros, water, warm · cool;
`phMealEaten`, her "these kj dont look right" 2026-10-28): a meal with Had it at once; any other meal once its time on her calendar has
passed (an earlier day: all of it); Skipped and a fast night's Dinner never. Had it itself (the ✓, Today's meals, the meal habit) is
unchanged. NOT live.
**Hover breakdown** (her 2026-11-02 "when i hover, show breakdown of foods that contributed to hte macro", on her Meals rings): pointing
at a goal's bar or tick (the fasting dial and its ticks have their own boxes, Fasting dial above) or a Numbers cell shows one box
under it (above when there is no room): the number (+ what is still planned) of her goal, then a row a food, most first, had then
planned (pale, as on the ring): the food with its amount, its meal (Breakfast · Lunch · Dinner · Snack · Drink), a bar of its share,
the amount, the %; past 12 rows (and crumbs under 1) one "+ N more" row (a single one shows itself, "<1 g"); "Not counted · …"
names what could not count it. Read from the rows the ring adds up (`phDietSum` returns `rows`; its items carry their meal:
`phDietMyDay` = had, today's or a day to come's `phMplPlanSum` meals not had = planned; `phMacFoods`), whole numbers (a micro at its own decimals, MICROS) by largest
remainder, so the rows add up to the ring's number, the pale ones to "+ N planned", the % to 100. One box (`#phMacBk`,
`phMacBkHtml` / `phMacBkShow` / `phMacBkHide`, `data-mac-bk="day|number"`), the record's colour copied from the ring; any other
point, a tap elsewhere, a scroll or Esc closes it; the goal field never opens it. Phone: a tap on a ring. LIVE build 20261102-175700.
**Food share** (her 2026-11-02 "when i hover over food i want to see what percentage of my daily macros that food will take up", on
her Meals cells; mock `food-share-hover-mock-2026-11-02.html`, her picks: Bars · this food only · of her day's goal · everywhere ·
the whole meal too · red past 100% · the phone a line): pointing at a food shows the same box as the rings (`#phMacBk`): the food
with its amount, its meal + had / planned / usual (or "not added yet", Snack, Drink), then kJ · Protein · Carbs · Fat, each its
amount, a bar of its share of her day's goal (`phDietGoal`) and the %; kJ and carbs past 100% turn the bar red (`PH_MAC_RD`, her
rings' rule). Where: a food in a Meals table cell, the cell's empty part = the whole meal ("2 foods · planned", its drag words under
it), a snack · drink chip, a row of the open meal, and a row of + Food's list before adding (Everyday ·
Drinks · Menus · My dishes; not a patient's Diet sheet). Words that were a hover title (close match, her reactions, drag, remove) go
under the box instead. Every amount is `phDietSum([[x]]).t`, the ring's own sum. Phone (no hover): one line under each food of the
open meal ("16% kJ · 19% P · 92% C · 5% F", a red dot past 100%); no box. Code: "FOOD SHARE" (`phMacFsOf` / `phMacFsRows` /
`phMacFsHtml` / `phMacFsLine`, `data-mac-bk="f|…"`, `m|`, `s|`, `x|`, `a|`). LIVE build 20261102-193700.
**Meal photos** (her 2026-11-02 "add a function where i can attach photos to my meals" + "allow for multiple photos of meal"; mock
`meal-photos-mock-2026-11-02.html`, her 10 picks): a meal (Breakfast · Lunch · Dinner) or the day's Snacks · drinks takes photos,
several each. **Table:** the first photo small beside the foods, "+N" for the rest (under the foods when the table is narrow: a meal
or a day open beside it, the Grid); a meal with a photo and no foods yet reads "Add foods" with a gold dot. **Open meal** (the
planner's, her meal card): the photos on top, then a dashed **+ Photo** tile (a computer: several at once, or drop them on it); a
phone: **Camera · Photos** (Photos picks several). **Today's camera** (MEALS GOALS, her pick 8): a camera on today's meals goes straight
to picking photos (Meals goals, above). **Had it:** a photo on a meal not yet ticked ticks it at the photo's time (an
older picture added later: the meal's own time that day); a meal with no foods yet waits, and adding its foods ticks it then; a
day to come never. **Big view:** a tap on any photo; ‹ › and ← → walk the day's meal photos, the meal's foods + kJ under it, Share
(a phone's share sheet) or Save (a computer), Delete (asks, then Undo: the one photo undo). **Photos view:** a 4th view beside Grid ·
Table · Numbers (a computer): the week with each meal as its photo and its first food, a dashed camera where a meal has none.
**Kept:** her own record's photo store (`lcm-ren-photos`, kind "meal", `meal` = b · l · d · s, `dateKey`, `takenAt`), on each
device like every photo, never in the cloud row; a phone sends them to her computer (the photo relay, `_m<slot>` on the file,
`phCapAutoImport` files them as meal photos); backups carry `meal` + `takenAt`. Her Photos pages leave them out
(`phRenLoadPhotosFor`, `phRecPhotosLoad`). Code: "MEAL PHOTOS" (`phMealPhs` · `phMealPhLoad` · `phMealPhSave` · `phMealPhHad` ·
`phMealPhRowHtml` · `phMealPhRender`, `data-mph-*`, `#phMealPhView`). LIVE build 20261102-204600.
**Food on the photo** (her 2026-11-02 "allow option to add food eaten linked to food in photo"; mock
`food-on-photo-mock-2026-11-02.html`, her 9 picks): in a meal photo's big view a **tap on a food in the photo** opens the meal's own
search there (the Add list; Snacks · drinks: its picker), the meal's foods with no dot here yet listed under it; the food picked goes in
at its usual amount and a **numbered dot** stays on the spot (it drops in). Under the photo, **the meal's food table**, each row numbered
like its dot (− +, kJ, ✕); a food with no dot on this photo: a dashed circle and **Place** (then a tap on the photo). A dot: **hover = its
Food share** (its row lights), **tap = − + and Remove** (off the meal, Undo). Dots show in the big view only. A phone: the same, the
search rises from the foot over the keyboard. **Kept** on the meal's entry, `pins = {<photo>: {<food>: [x, y]}}` (0–1 of the photo),
so they sync; <photo> = the photo's first id (`srcId` on a relayed copy: the relay name carries `_r<id>` before `_m<slot>`), <food> = its
base (a snack: "@" + its time). A food and its dot are one save (`phMealPhPend`, read by `phMealSave`): one Undo takes both. Adding a
food on the photo ticks Had it at the photo's time (meal photos pick 5). Code: "FOOD ON THE PHOTO" (`phMealPhTap` · `phMealPhPinIn` ·
`phMealPhPinPut` · `phMealPhFoods` · `phMealPhPlaceEl`, `data-mph-pw|pin|place|here|pc`, `phMealRowHtml(…, ph)`). LIVE build 20261102-214600.
**Food reactions**: a meal she had (her card, under Had it) and a patient's noted day or usual meal (Diet sheet, "Usually after it")
take an **After it**: Gut / Body / Felt good chips + her own words (+ Own, they stay), ONE How strong bar, Started, From (which
thing), a Note. The mark (the first reaction's picture in a pale red circle, green for Felt good) shows on the grid block, the Me
drawer row and the Diet cells; Reactions by food (twice or more) under the week and in a food's hover in the add list; Reactions ·
30 days on Health. A gut reaction twice or more (or on a patient's usual meal) files the Patterns clue `digestive_sx`, source Diet
(DRAFT). **Fang Bing Ren** (her word "fang bing ren", 2026-10-27, replacing "Never Fang Bing Ren"): a gut reaction pre-ticks its
sign (Bing = in the last 7 days; Ren = the same reaction twice in 30 days or on a patient's usual meal; any gut reaction also "worse
after eating"; Gassy = bloating + rumbling + belching; derived on read, `phRxFbrSigns`; her tap wins; why in the hover).
**After-meal check-in**: 1½ h after Had it on Breakfast / Lunch / Dinner, "How did <meal> sit?": gold on its Me drawer row, the
band's Meals chip and the calendar block; a card on top of the Me drawer (and at the head of Meals in the Appointments toolbar's panel), Fine first; with
Settings → Device "Check-in on the phone" on, a phone notification while LCM is open (sw.js `notificationclick` opens the card).
Fine (`e.fine`) leaves no mark; closed = `e.ckx`; unanswered goes quietly at the next meal's ask or midnight. Snacks are not asked
(no Had it). Data: `rx` on her day's meal entry / `rec.diet.days[day].rx[sl]` / `rec.diet.usual.rx[sl]`. Code: "FOOD REACTIONS"
(`phRx*`).

## Trips (her travel)
Her work trips live in LCM; Nanjing is the first. Data in her Me row, entry by entry, both logins (`d.trips`, `d.tplan` plan rows,
`d.tnotes` day notes). **A long note is never cut without a word** (her pick): one limit, 20,000 characters (`PH_ME_NOTE_MAX`), for a day's note, a session's note and the Week page's day note; over it nothing is saved short, the kept note stays, the save banner tells her and her typing stays in the box (`phMeNoteFits`). Trip to-dos = Me to-dos with `trip` + `g` (area) + `due` (days before she flies), day worked out on read
(`phTripTdDay`). Passport and policy numbers sync, hidden until Show numbers.

**Study entries in a session** (her Guide study design, step 1a; LIVE in 20261107-013500): an open session has a **Study** row. The box is only ever a new entry: the time stamps itself on the trip's clock, **New patient** | **Return** make it a case study, **Next entry** (Ctrl+Enter) files it. The list under it (newest first): tap a row's words to change it where it sits (its own field and pair; emptying the field puts the row's words back), its time, or remove it (Undo). Entries are records of her private **study library**, NOT trip data: IndexedDB `lcm-study` + localStorage `lcm-study-outbox` (two copies on the device, each made good from the other; the store is never written before it is read), never `lcm-me`, never a `daybook*` key, never the clinic's cloud or backup file. The state line says "On this laptop only · N", "One copy on this device" whenever a copy is missing, and has **Back up** (`LCM-study-YYYY-MM-DD.json`). No cloud copy yet (step 1b). The session's old Note row shows only while it holds text. Deleting a session with entries asks first; deleting a whole trip does not (the entries stay stored). Code: `phStu*`, `.ph-stu-*`, `data-stu-*`.
- **Her file**: a step per trip in her Life group, ONE joined tab bar: Prepare (six area tiles + the to-do table; while away
  "Today": day n, a gold-ringed **Next / Then** card (the next travel strip or session, its venue in Chinese and that venue's
  solid Driver card), the rest of the day in time order, the hotel in Chinese + Driver card, the day the clinic opens again) ·
  Travel (flights, each end in its own clock; home's clock is Sydney's from the time-zone database, `phTripHomeTz` /
  `phTripZoneOff`, never the computer's, which she sets to the trip's clock while away; hotel; getting around) · Docs ·
  **Plan = the trip's program** (her 2026-10-30 picks, `mocks/trip-program-full-mock-2026-10-30.html`): desktop = a week bar (Mon–Sun weeks of the trip's days) + one solid Add + a
  **week grid** (rows: breakfast = her own Me meal, a tap opens its card · travel to the first session · Morning · travel between
  venues · Afternoon · back to the hotel · Evening = hers; a full day spans Morning to Afternoon; flights as strips; an empty
  Morning / Afternoon / Evening cell adds into that part of the day). A **card** = its kind's tag (Observe · Lecture ·
  Conference · Ceremony · Site visit · Case review · Mine, `PH_TRIP_KINDS`), the program notes that apply as icons, teacher + 中文,
  time, venue. Travel strips are worked out on read from the venue (how + minutes from the hotel, `phTripLegs`): in the grid the
  icon says the way and the word sits in the hover. A tap opens the session under the grid (kind, day, times, What, Teacher +
  中文 or Where + 中文 for hers, Venue + 中文 + Driver card, Getting there, its notes, a note, its own photos); a day heading
  opens the day (Add to day n, the day note, photos). Two folds under it: **Venues** (the hotel, then each venue: name, 中文,
  Walk / Shuttle bus / Taxi / Metro + minutes, sessions, Driver card) and **Program notes** (a note On a kind or a venue, the
  sessions it reaches; the Pack line with Prepare · Pack · n). Phone ≤640 = day chips + the day in time order, the session
  opening in place, the folds stacked. Trip data: `venues`, `rules` on the trip; a plan row carries `k`, `sl` (am · pm · full ·
  eve), `who` / `whoz`, `v`, `e`, `note` (`PH_TRIP_PLAN_KEYS`) · Clinic (trip-day bookings with Move =
  the booking's own Edit; herbs running out while away with Dispense; fertility Timeline items opening or closing on a trip day with
  Open; "Message the N booked patients" into the one composer) · Guide (Nanjing only). A phone during a trip opens on its Today a
  moment after load (only while still on Appointments with nothing open).
- **Calendar** (calmer on her 2026-11-02 picks, BUILD-NOTES "Calm week"): one quiet line across the trip's days in
  the row above (white, a thin line, the trip's colour as a dot; "day n of N · <city> time" once she has flown; the count of
  bookings in a grey ring; a tap opens the trip); trip days plain white, no stripes, the day names grey; flights as her items
  (card: Open the trip); program rows all ONE teal on the calendar (the observation kind's; her own rows in the trip's colour),
  over their part of the day when they have no times, the card naming the kind and the venue + 中文 with Plan opening that
  session; the trip page keeps the kinds' colours; trip to-dos as tick chips on their due day; a small grey plane on a booking on
  a trip day (`phTripAwayTagHtml`, no red).
- **The night before** (Settings · this device, "Trip program, the night before"): at 8 pm in the trip's city, while LCM is open
  on the phone (even in the background), one notification for the next day's first session (venue + 中文, when to leave, its
  notes) and one for a shuttle bus between venues; a tap opens that session on Plan (sw.js `TRIP_OPEN` / `#trip=`). Once per day
  (`daybook-ph-trip-ntf-sent`).
- **Me drawer**: Trips; trip to-dos tagged with the city ("by <day>", a tap opens the trip); the one-time Bring in from the old
  Nanjing app (IndexedDB `book33-nanjing`, read only; the c5-nanjing app is set aside, untouched). **+ then Me**: Trip (Name, From,
  To, City, a time zone filled from the city, Colour). Photos in her record's photo store (kind "other" + `trip` + `tday` /
  `tpart` / `tses` for one session; all four ride in backups, `PH_REN_BACKUP_FIELDS`), the one viewer opens them.
- **A trip pauses her routines**, by itself, from her flight out until she lands home (no flight = the trip's whole days). Meals and
  a routine ticked **Keep on trips** (`kt`, in its Edit) keep going; one-offs, birthdays, her herb doses untouched. `phMeOccurs`
  (the one read) = `phMeOccursRaw` minus `phMeTripPauses`, so grid, meals, drawer, This week, Habits and Health follow it.
  `phMeTripPausedOn(k)` lists the paused (no chip on the calendar since her 2026-11-02 "birthdays only" pick): the drawer's
  one line "Paused · back <day>" with the list under All (`phTripPzRowHtml`), "away" on This week. A fast week holding a trip day
  reads "–" and neither counts nor breaks Weeks on aim.

## Mine hub (her week, work, money, fitness, code, numbers & stars)
Six steps on HER record (the one in My profile): **Fitness** in Body (Steps + weight + Weigh in; its routine dots are Habits'; see
Fitness + Exercises), the rest in Life.
- **Week**: Mon–Sun table; a tap on a past day or today opens its journal under the row (a timeline written from the day + her note,
  kept as she types); her to-dos beside it by area, dropdown All · Work · Money · Code · Fit · Home · Travel. A to-do tick stores
  when (`done` = the time). **Folded columns** (her picks 2026-10-29, the Me audit): a column with nothing this week folds into a
  **+ n more** chip beside the week bar (Income until a price exists — the income tile hides too; Steps until 3 typed days; Herbs
  until a dose; Code until code hours or a plan); a column with data always shows; the chip opens them all (`phHubColsOpen`; the
  journal row's colspan follows, `phHubWkCols`). The "n visit types without a price" banner reads "… · Prices" and lands on the
  first empty price with Show $ on (`data-hub-prices`). **One note:** on her record the note under a day IS Today's visit's note
  for that day (her main complaint's, 140 characters, `phCxTypeSave`); an older Week note (`d.jn`) still reads where the record
  has none.
- **Week, the open day** (`phHubJnHtml`; her 2026-11-22 "do all three", the Week open day lists every routine): the day's timeline rows carry a 4th slot, `x.rt` (a repeating item of hers; meals count). With 3+ routines that day the rows fold under ONE chip at the first routine's place: `button.ph-hub-chip[data-hub-rt="<day key>"]` "Routines ▾ / ▴" + `<em>n of m done</em>`; the folded rows sit in `div.rtg` (`display: contents`, `[hidden]` when closed). A tap toggles `hidden`, `aria-expanded` and the arrow in place (no repaint); the days she opened are kept in `phHubRtOpen` (a Set, this visit only) so a repaint (a to-do tick, a steps box) reopens them. Fewer than 3 routines: rows as before. The timeline rows are read-only (the ✓ is only shown); ticking a habit happens on Habits & routines or Meals, not here.

- **My day simplicity (2026-11-21, second place of "apply this standard to my profile"; BUILD-NOTES "My profile simplicity, My day")**: Week shows four tiles (hours · done / booked, patients, income once priced, workouts; `.ph-hub-stats.fit` shares the row) and the unpriced hint is the chip `.ph-hub-chip.miss` ("1 unpriced") before Show $ in the top bar; its tap sets `phHubPrOpen` so the Prices chip is open with the first price focused. The To-dos column is 60px (its head was clipped). Meals has no legend row under the table (the sentence is the `.ph-mpl-tw` title on the Table, Grid and Photos views; Numbers and Try keep their colour keys); day number and weekday on the on-scale tokens. Fitness (Week): no note or colour chips under the week table (`.fwt-wrap` title), the Steps card's ring is 108px and its bars 56px high (14 days, same data), "from your watch" and "on your record" are the cards' titles, the posture tip's two buttons sit beside the tip on a computer, and 92 `.ph-fit` font declarations moved onto the scale tokens (Workout Mode `.ph-fit-wm` untouched). Habits: the Votes graph is behind `phHabVtOpen` ("Votes ▾", closed, `data-hab-vfold`; since 2026-11-27 Habits and Routines are one page, see "Habits + Steps").
- **Priorities** (top of the page; her 2026-11-21 picks "Top of Week" and "Personal · Social · Work"): three tiles, Personal · Social · Work, each a tick (a 32px circle) and a one-line field (80 characters). One set a week, kept under the week's Monday (earlier weeks keep theirs). **On this device only** (her "keep private data local"): `localStorage` key `daybook-ph-pri` = `{ "<Monday>": { P | S | W: { t, d } } }`, never in the Me row, never synced, never in the cloud. Code: "PRIORITIES, top of Week" (`phPri*`, `.ph-hub-pri`).
- **People** (her 2026-11-21 pick: the Birthdays page renamed; the rail, the page title and the Me drawer's heading say People; the page id stays `bdays`): the Birthdays table (see the Life Birthdays page above) with four columns of mine between Name and Relationship. Rhythm (a dropdown: – · Weekly · Fortnightly · Monthly · Quarterly = 7 / 14 / 30 / 91 days) · Last (a date field) · Next (last + the rhythm by the calendar; a red dot once it is past; blank until both are set) · a circle tick, **Caught up** (sets Last to today). The bar is Next 30 days · All · Due (Due = Next is today or past; those rows carry `data-due="1"`). A tap on one of my four cells (`data-ppl-c`) does not open the birthday form; a tap on When or Name does. A row repaints in place (`phPplRowPaint`). **On this device only** (her "keep private data local"): `localStorage` key `daybook-ph-ppl` = `{ "<birthday id>": { r, l } }`, never in the Me row, never synced. A row with no id (C22's, before Bring in) has no controls. The table is 980px wide (cells 6px apart, the column widths in its `colgroup`), so it fits a 1240px window; on a phone it scrolls inside its own box and the **Caught up** column (the tick, headed "Caught up") stays at the right edge while the rest scrolls (`position: sticky`, no column moved or removed). Code: "PEOPLE" (`phPpl*`), `phMeBdTrHtml`, `phMeBdaysPageHtml`. First built as a separate table (cf5f94e1), merged into the Birthdays table on her word, 2026-11-21. **Relationship, Message and Note are on this device only** (her 2026-11-22 "Move to device"): `localStorage["daybook-ph-bdp"]` = `{ "<birthday id>": { rel, msg, note } }` (`phBdpGet` / `phBdpSet`), never in the Me row; the first draw on a device copies what the cloud row held into it and into a backup `daybook-ph-bdp-bak`, then removes it from the row (`phBdpMove`). Via, Language and Status stay in the row.
- **Team** (her 2026-11-27 "make a staff profile for my colleagues", pick "both"; a page of hers in Life after People, id `team`, `phTeamPageHtml`; commit only until her "push live"): her colleagues as **name badges** (the clinic's colour band, initial, name, role, a box a weekday reading – · In · Early · Late, a tap steps through them with Undo; Phone, Email, Birthday, Note) or as a **Week** table (a row a colleague, icons only on a phone); the view bar is kept on the device (`lcm-team-view`). + Colleague and ✎ open one box (Name · Role · Clinic: CBD, Acupreg, Lotus, Other · Week · Phone · Email · Note; Save, Remove; a new colleague needs a name and a clinic). One list with Settings > Clinic > Other practitioners (`PHARMACY.practitioners`, per login; extra fields `role`, `clinic`, `shift`, `phone`, `email`, `note`; one write door `phTeamWrite`): a colleague of another clinic never labels this login's bookings (`phPracHere`; no clinic = this login's) and the Settings card lists only this clinic's. The birthday chip reads People by the same name; + Birthday opens the app's birthday box with the name in.
- **Review** (her 2026-11-21 pick, stage 3 of Week · People · Review; a page of hers in Life after People, id `hub-review`, `phRvHtml`): this week, Monday to Sunday, and nothing else. Four stat tiles in the hub's own look (number over total, a small bar): **habits** (ticked of due through today, `phHabWk` over `phHabList`), **people** (caught up this week of those whose Last falls in the week or whose Next is due by Sunday), **priorities** (done of the lines typed for this week), **to-dos** (ticked this week of those plus the open ones due by Sunday or with no day). Under them two cards. **Still open**: this week's unfinished priorities, each with a **Carry** chip, then every open to-do the **to-dos** tile counts (late, today, this week, or no day: the label in capitals reads Late · Today · Tomorrow · the day, e.g. Thu 26 · No day) plus tomorrow's, in day order with the undated last, so the tile and the list agree. **Next week** (its Monday–Sunday): the three Personal · Social · Work fields are NEXT week's Priorities, the same store the Week page's Priorities read. Carry fills next week's line of the same area when it is empty and a second tap takes it back out; it never overwrites a line she typed (a toast says so). Nothing else is written. **On this device only**: it reads Habits, People, Priorities and the to-dos as they are and writes only `localStorage["daybook-ph-pri"]` under next week's Monday, never the Me row. No week arrows (People keeps only the last catch-up, so a past week could not be counted truly). Code: "REVIEW, Life" above `phHubWeekHtml` (`phRvHtml`, `phRvCarry`, `phRvType`), its CSS `.ph-rv*` under the Priorities CSS.
- **Boundaries** (her 2026-11-29 pick off three mocks; a journal page of hers in Life after People, id `hub-bounds`, `phBdyHtml`; LIVE 20261129-152900; BUILD-NOTES "Boundaries"): an entry = Who, an area (Personal · Social · Work), Giving way, Boundary, System, and a log of taps **Gave way · Held · Followed** (Followed = done her way unasked). The stage is worked out on read: Spotted, Boundary, System, They follow (a system and the last three taps Followed). Three views, kept on the device (`lcm-boundaries-ui`): **Table** (a Where lane an area with a chip a person, a row an entry with its last eight taps, the 8-week Shift chart), **Map** (a circle a person in the area's third, larger = gave way more, the picked person's three steps), **Ladder** (the chart, four stage columns). + Add and a tap on a row open one box; closing it keeps what was typed, with Undo; Remove leaves a hidden stamp. **On this device only:** `localStorage["lcm-boundaries"]`, never a `daybook` key, never synced; the Back up file carries it as a sibling key `boundaries`, and Restore has its own row that only adds. A store that cannot be read says "Can't read entries" and is never written over. Code: "BOUNDARIES" above the Week page's title row, CSS `.ph-bdy*`.
- **Life as binder + journal** (her 2026-11-28 "i like binder but i also like journal for some personal things", "Yes, build it"; BUILD-NOTES "Life as binder + journal"; commit only until her "push live"): from 641px her Life pages sit in a **Life binder** (Work · Money · Home · Team · Code · a trip each: the patient binder's sheet, spine "Life" over the year, lever, holes, a chart head "n · LIFE CHART · page", card titles as numbered bands, tiles and tables framed) or on a **journal page** (People · Boundaries · Review · Numbers & Stars: a cover in her page colour with a darker binding edge, dot paper, the gutter's shadow, a gold ribbon; the head is the page's name over a 2px rule; section heads in capitals with a dot; Review's rows and Next week's fields on rule lines; Numbers & Stars keeps the night sky as its paper). The page's own top controls sit in the head (Work: Month + Show $; Money: Show $; Code; Team; People's + Birthday; Review's week; Numbers & Stars' views). Life's order is the binder's then the journal's (People moved after the trips; ids kept; Next follows it). Tabs: one column on the right from 1180px (binder tabs pale page colour 40px, a gap, journal flags cream 36px, the open one solid), across the top at 641-1179px; a red dot on Money (a bill due within 7 days, `phHubDues`) and People (a catch-up due, `phPplDue`). Code: `presLifeOn`, `presSheetOn`, `presSheetHeadHtml`, `presSheetGearHtml`, `presLifeCls` (classes `ph-life lf-b | lf-j lf-<page id>` on the flow body), `p.jr` / `p.dot` on a part, `.lf-g` / `.lf-jr` bars, CSS "LIFE AS BINDER + JOURNAL". The phone keeps its plain page and bar.
- **Patient page tidy** (her 2026-11-28 picks on `mocks/mock-binder-page-tidy-2026-11-28.html`, "keep it on all pages", "yes, build the patient page tidy"; BUILD-NOTES "Patient page tidy"; commit only until her "push live"): from 901px a patient's page keeps the app's side bar (its "‹ Back to …", Find a page, the Open patient card now with Book appt., search and the camera; Narrower moved up under the places) in place of the patient rail; the name with age and sex sits on the spine only; the chart head is number · title · the kind of visit (+ the herbs answer for a returning patient, the file's flags) · Visit · Date (no Patient column); File is a binder tab after the four steps (first while the file still gates the visit); the teapot (the side bar's own, moved) stands under the tabs from 1180px and goes back when the patient closes; the summary line no longer says Herbs. Phone and 641-900px keep the rail; her own record keeps its rail. Code: `presFlowF`, `presTeaPlace`, `phSbOpenAct`, `.ph-chd > .kinds`, `.ph-stp.ftab`, `.ph-tea-slot`, CSS "THE PATIENT PAGE, TIDIED". **Binder audit** (commit only until her "push live"; BUILD-NOTES "Patient binder: audit of every page"): a visit page without consent shows `Add consent first ›`; on a new file Start here alone asks consent and the intake link; a binder reaches the foot of its tab column; names wrap whole; Next on Log / Diet / Appointments / Visits / Messages goes to Today's visit; the copy step names the clinic's system (`phNotesSys`: Acupreg Zanda, Lotus Halaxy, else Cliniko); a booking-list number reads "booking list". CSS "binder audit 2026-11-28".
- **LCM as books** (her 2026-11-28 "lcm is a digital book. i start the day with my appointment page", pick B "Today first", "remove them from left column", "try stacking the work guid me vertically", "order is work me guide", "build it and push"; mock `mocks/mock-lcm-books-b-2026-11-28.html`; BUILD-NOTES "LCM as books"): the side bar's places are three books lying in a pile, **Work** (Today) · **Me** (Journal) · **Guide** (Study), the open one slid out with a gold outline (Work is lit on any Work page). From 901px the Work book's chapters are tabs on the page's right edge (`#phBkTabs`: Appointments · Patients · Herbs & stock · Dashboard; hidden on a patient's binder, her own record, Guide, Me), so Patients and Herbs & stock leave the side bar there (the phone and 641-900px keep them as rows). Appointments' bar is **Today · Week · List** (Day, 3, 5, 6 days in Show); **Today** (the default, remembered per device, `lcm-appt-today`) is an open book: today's page on the left (`phBkDayHtml`: a row a thing, start over end in the time column; a patient a card in the booking's colour (name, the kind said short by `phBkSvc`, Binder), her Lunch / Travel a pale row, empty hours one Free row, her cycle day by the date, then Next) and the week on the right; a gold ribbon marks today. On the work calendar her Lunch / Travel / meals / medical visits / trips are a pale striped band behind the patients, full width (`phBkBands` replaces `phC22JointLay` there), a visit into one gets an "over" chip with the meal's or train's picture; on the week Travel and meals are their picture alone, anything else the first part of its title (`phBkPic`, `phBkShort`); her other own things (Sleep, Night, Haircare, Gym…) are not folded and not in the whole-day span, but since 2026-11-30 they ARE drawn, as an ordinary block (her own item's look, below) (`phBkBands`: `phBkKeep`'s own matches still get the pale band; everything else keeps its block instead of being dropped); a Sunday with no patients reads Rest day. CSS "LCM AS BOOKS". **Journal day view + Today's habits** (her coffee-monster bullet-journal photo, "this inspired me to journal... for my personal appointments, make it handwritten font" + "in the day view, give me some habits tracking too", mock pick "B", then "i prefer comic sans font" and, asked Work calendar or the Me book, "all the calendar views"; BUILD-NOTES "Journal day view + Today's habits"; commit only until her "push live"): her own calendar items (`x.me`: an event, routine or meal from her Me row) on the Work calendar, every day count, read as one centred line in the app's own font (Inter 600: icon and name, the time under it in 400; a block under 34px drops the time), white with a fine edge and an even gap each side (`.jnote`; her 2026-12-03 pick B2 "Centred line", which replaced the Comic Sans card there); on Week's open-day row (`phHubJnHtml`, `.ph-hub-blk.jn`) they read in the app's font like every other chip there (her 2026-12-03 "yes match them") — except a `phBkKeep` match, which keeps its pale band look unchanged (the band hides everything but its own short label, so a meal/trip/clinic/medical/travel item never shows the journal card). The Appointments Day view (desktop, one day shown) and Week's open day for today both gain a **Today's habits** card beside/under the day (`phHabDayCardHtml`, one function, the same list `phHabDrwHtml` already draws in the Me drawer — no second renderer); on the Day view it widens the Up next side column to 280px, matching Up next's own desktop-only reach (no phone equivalent, same as Up next). Code: `phHabDayCardHtml`, CSS "JOURNAL DAY VIEW + TODAY'S HABITS". **Bigger, to the edges** (her 2026-11-28 "can you make the book bigger and bring it to edge of screen where possible. audit text on page to reduce redundant text"): from 901px Appointments has no title bar; the calendar's row (`.ph-tbm-host`) carries Update and **Add**, "n booked ahead" is the number on **List**, the page runs to the window's edges with the Work tabs flush right (`body.ph-bk-appt`), and in the book the week's blocks say the start time only.
- **Owner on a to-do** (her 2026-11-21 pick, stage 4 of Week · People · Review: an Owner chip, Claude · Me): on the Week page's to-do list every OPEN to-do has a 32px chip after its Area, reading **Me** or, when it is Claude's to do, **Claude** (green, `aria-pressed`); a tap flips it. A ticked to-do shows no chip. Review's Still open names **Claude** in capitals after a to-do that is Claude's. **On this device only** (her "keep private data local"): `localStorage` key `daybook-ph-own` = `{ "<to-do id>": 1 }` for Claude's, no entry = hers; never in the Me row, so it never syncs, no other login reads it and the to-do's own record (text, area, day, done) is untouched. Claude cannot see it (device-only data). Code: "OWNER on a to-do" above `phHubTodoHtml` (`phOwnAll`, `phOwnToggle`, `phOwnChip`, `phOwnIsC`), the click in the hub's click handler (`data-own-tg`). The to-do row follows THE LOOK (2026-11-22): the tick is a 32px circle, Area a 32px chip, so the row passes tap, style and voice audits (the Money page tax pile row shares the classes); on a phone an open to-do is two lines (the name, then Area · Day · Owner), class `tdo`.
- **Week order and the Day chip** (2026-11-22, the design check of Week, Review and People; BUILD-NOTES "Week, Review and People: six fixes"): below 1500px the page reads **Priorities, then To-dos, then the stat tiles, then the 7-day table** (the Week's wrapper carries the class `wkv`; `.ph-hub-cols.wk` becomes `display: contents` and the four parts take `order` 1 to 4 in the hub's flex column). From 1500px the To-dos column stays beside the table (300px), and an open to-do is two lines there too (the name, then Area · Day · Owner). Every open to-do has a **Day** chip after its Area (`select.ar.wn[data-hub-tdday]`, the same 32px chip look as Area): Day (no day) · Today · the next 13 days as "Mon 23"; a day outside that list (late, or later) stays as its own option, "Mon 16 · late". It writes the to-do's own `day` (the field the Me editor's day box sets, `phTripIsDay`-checked) through `phHubWrite`, one Undo-less quiet save like Area. A trip's to-do and a ticked row keep their plain day. At 360px the day cell of the week table is 120px so "Wed" is never cut (`col:first-child`, `!important` over the inline width).



- **Work**: the month. One row of up to 5 tiles (hours with "· 5.5 h a day" under it, CBD, Acupreg · n days, the Saturday clinic, patients); the Acupreg invoice table (a booked day reads lighter, `tr.fut`, title "Booked"); Work + travel with "n d away" beside its heading; the outcomes card only once a course has two scored visits. Hours come from BOOKINGS, never stored: first patient's start → last patient's end per clinic per day (this login's that are hers + the other clinic's). Each calendar day heading has a hover title ("CBD 8 h · 3 patients"). No legend, no sub-notes (their words are hover titles).
- **Money**: one row of up to 5 tiles (income, Acupreg, CBD, the Saturday clinic, bills); CBD income (a line a month, its weeks inside, a week's working one tap deeper; her 2026-12-17 pick A); Income (the From column holds only data: "18 visits", "the weekly admin fee"; the formulas are the row's hover title), Due (heading "4 this week"), Bills, Tax pile (heading "2025â26 Â· 0 / 6"), then ONE chip "Prices â¾" (closed each visit, `phHubPrOpen`, handler `data-hub-pfold`) holding the rates, Saturdays at, Lease contact and the visit-type prices, with a red "n unpriced" pill beside it; hidden until Show $ (this visit only). HER OWN money syncs in her Me row (her yes, 2026-10-26: `d.price`, `d.hubset`, `d.bills`, `d.taxp`, `d.plans`, `d.jn`, `d.dueT`, `d.hlth`, `d.hlim`, entry by entry); herbs, patients and pharmacy money never go there. Herbs Linh reads the CBD login's log ("â" on Acupreg). Readings For Mine (Numbers & Stars) are a Readings line in the weekly Income table and count in every income total (`phHubIncSum`'s `rd`). **CBD income** (her 2026-12-17, BUILD-NOTES "CBD income sheet"): the first card, full width: one row a week (Mon to Sun) for a financial year with ‹ ›: Herbs, Cost, Herbs Linh, Admin, Service, the split, Total, and a Year row. Herbs and Service come from the herb log and the bookings; a row tap edits Herbs, Admin and Service, and what she types wins everywhere income is added up (`d.wkinc`, this laptop only; Auto puts it back). Prices card: "Admin until". A narrow card keeps Week, Herbs, Service, Total.
- **Code**: a plan table, a five-step stage bar, tap a step to move it. Tiles: code this week, the month, went live · 7 days, waiting on you; the plan count rides on the All chip ("All · 6"); no stage legend. (The stage segments are 18px high: tap-audit lists them, unchanged, needs her word.)
- **Trips** (a trip's page): the Ready? heading row is gone (the six area tiles carry their own n / m); the Do now / Coming up bands carry no "this week" notes; the add-a-to-do row shows only its box until it is tapped (its Area and Due choices appear on focus, `.ph-trip-add.sm`); the pane bar is the one joined-bar look (6px corners, 32px); the Edit button is a 32px circle; the days-to-go number is 20px (phone too).
- **Numbers & Stars** (after Code, her 16 picks 2026-11-15): My chart (her numbers and signs worked out from her record's
  birth date, C22's numerology with the Personal Year turning on her birthday; a card she types over wins, "Worked out" goes
  back) · Imprinting (the Personal Year's 12 months from her birth month, Personal Month 1 = the imprint month in gold; a
  month's day grid; a day's "What I did" + Matched the number) · Readings (readings she gives: people, worked-out LP / Sun /
  Earth, Life Path fit, systems, $, For Charity · Mine · Free; totals this year; an Import chip loads a JSON list from her own folder, skipping a day with the same people). Data `d.nsme` · `d.nsrd` · `d.nsdl` in her Me row.
  **A night sky (her 2026-11-16 picks):** while the page is open the whole screen (top bar, rail, page) is navy fading to black
  with twinkling stars, glimmers, a shooting star and a crescent moon in the top bar; cards see-through; picked tabs, the rail's
  open row, Save and Next are gold with dark words. Colours only (the tokens re-set inside it); hand block "NUMBERS & STARS: THE
  NIGHT SKY".
  Code: "NUMBERS & STARS" (`phNs*`).
- Workouts / rehab / code / travel = her routines read by title (`PH_HUB_RX`); a title with a money word (invoice, bank, BAS, tax,
  bills, payments, lease, rent …, `PH_HUB_RX.money`) is never a workout (her "invoice is not fitness, its financials": "Claude
  auto-run" had matched "run"). A "This week" line in the Me drawer. Code: "MINE HUB" (`phHub*`).
- **Health** (Fitness's Health tab since 2026-10-28; "i want it to count towards my healthcare"): her events titled Chiro / Physio / Massage / GP / Scan count
  themselves up to today, "+ Log today" (+ Other) for the rest; per visit With · Paid · nib back (hidden until Show $), Yours worked
  out; nib extras left a year for Chiro / Physio / Massage (limits typed once); a line on Money; a logged visit in the Week journal.
  Code: "HEALTH" (`phHl*`).

## Habits + Steps (her Atomic Habits)
**Only on her own record.** James Clear's Atomic Habits is the inspiration (her word).
- **Steps from Garmin** (her 2026-11-22 "use garmin to record my activities"): the Steps card's head has a **Garmin** chip beside Goal. The bookmark page
  `garmin-copy.html` ("LCM · Copy from Garmin", the Cliniko bookmark's pattern) reads her last 8 weeks of daily steps from the open Garmin Connect page
  (its own `/gc-api/usersummary-service/stats/steps/daily/<from>/<to>`, two 28-day calls, her signed-in tab's CSRF meta) and copies
  `{"lcm":"garmin-v1","steps":{"<day>":n}}`. The chip (`phGarminPasteTap`), or Ctrl+V anywhere outside a box (`phGarminParse`), writes every day with no
  number yet (`phGarminApply`, one `phHubWrite`): her typed number wins, today is never written, one toast with one Undo for the whole paste; a
  paste with nothing new says "Steps are up to date". No Garmin data on the clipboard opens `garmin-copy.html`. Garmin's activity list is only
  auto walks and runs, so activities are not imported (Gym, Pilates and F45 stay her taps).
- **Habits & routines, one page** (2026-11-27, built to her mock `mock-habits-routines-2026-11-26.html`; the Week calendar 2026-12-02; her synth22 picks 2026-12-03; names whole 2026-12-04; BUILD-NOTES "Habits & routines, one page", "Habits & routines: easier to record and arrange", "Habits Week: one calendar, drag to plan, a desert valley at night" and "Habits & routines: every name whole, the clinic in the day's head"; `phHubHabHtml`, `phHrWeekHtml`, `phHrCalBlk`, `phHrCellTap`, `phHrArrHtml`, `phHrOpen`, page `.ph-hr`, pop-ups `#phHrCell` and `#phHrSheet`): My day > **Habits & routines** (`hub-hab`; an old `routines` link opens it). **One head row** (her pick "Small valley picture"; no banner, no title repeating the page's name): **Week | Arrange** (kept on this device) · ‹ week › as one joined bar (52 back, 26 ahead; Week only) · My valley's small picture (`#phHrVlyCan`, drawn once and still; a tap opens My valley) · **+ Add**; a phone puts the picture across a second row beside + Add. **Week is ONE true calendar** (her 2026-12-02 "make the calendar true to the day"; her 2026-12-03 "like a training routine diary tracking. It needs to be clean", pick "One calendar"; `PH_HR_CAL_DEF_DUR` 30 min, `PH_HR_PXM` 1.2 px a minute, `phHrCalMin`, `phHrCalDur`, `phHrCalLanes`): day columns over a time axis with a faint line each hour (7 days on a phone too); above it one **Anytime** row a habit or routine with no fixed time (Steps, Fasting, Herbs and any she leaves open; a row with nothing that week is not drawn), its name in the time column. A timed habit or routine is a block at its time (its own end draws a real span, no end = 30 minutes; only blocks that overlap share side-by-side lanes, one overlapping group at a time, and a block widens into lanes left free beside it; back to back within 5 minutes is not an overlap, `PH_HR_CAL_TOUCH`, `phHrCalLanes`): one diary line, white with a fine edge (a routine pale), the tick, then the name over its time (a short block hides the time; a name too long for one line takes the lines its block holds and drops the time, `phHrCalFit`, measured again on every resize; a phone stacks the tick over the name and drops the time); a title's leading emoji is not drawn (`phHrNoEmo`); the full name and time on hover. The name is a button to the SAME pop-up Arrange's rows open (`data-hr-open`). No Record | Draft switch. **A day = one tick, a square box with a ✓** (her pick "✓ tick"; `phHrC`/`phHrHabDay`/`phHrRtDay`, unchanged): done solid, 2 min half, missed a quiet box, missed twice red, due today gold, to come a small dashed box, not planned blank, skipped a dash; a routine left alone is a pale tick (still kept), solid once recorded, never red; a self-ticking one shows its value under it and cannot be tapped. **A tap** records that day at once (today stamps the time; a past day stamps none) and opens a small box under the tick (a sheet on a phone): **Done | 2 min | Skip** (a routine: Done | Skip) and **Done at**; the picked one again clears it; Undo; the box closes when its tick scrolls out of sight. A meal habit's tick is Had it. **Drag to plan** (her 2026-12-03 "click and drag the routine... this goes here", pick "This week, Every week button"; `phHrDg`, `phHrDgLift`, `phHrDgEnd`, `phHrMovedOff`): a block (`data-hr-mv`) drags to another time or day, 15-minute steps with the time shown over it; a finger holds 450 ms first; Escape puts it back. The drop goes through the Appointments calendar's own `phDgMeDrop` (that day only: `items[id].ex[day]`; a block moved to another day marks its old day off), then the note "Moved · <time> · this day" offers **Every <weekday>** (or **Every day**) and **Undo** when it kept its day. **Her clinic days: ONE grey band a day** (her pick "One grey band a day"; `phApptFor`, read-only): from her first patient to her last, a thin line a patient, no words and no tap in the band (blocks over it stay whole); the day's head names it under the date, "<Work routine> · n" ("Clinic" when none; a phone shows the name alone), "n patients" on hover; a Work routine over those hours is drawn as the band. **Foot:** this week % · votes · streak · last week % · **Votes ▾**. **Arrange:** each row changed where it sits: Name · Habit | Routine · Start · End · Days · Group · ⋯ (Pause; Colour, note, repeat; Delete); kept on change or Enter, with Undo; a new start keeps the length; a rule other than daily / weekly shows its words + Change; the same routine name more than once folds into "n times"; **Paused n ▾** + Resume at the foot. On a phone Arrange lists names, a name opens the row's pop-up. **One pop-up** (a bottom sheet on a phone) from a name or a goal: Habit | Routine · Name · Days · Start / End · Group; a habit also Goal · After · Smallest · I am; ⋯ Pause · Colour, note, repeat (the full editor) · Delete. **What a habit grows is the app's call, shown nowhere** (her 2026-12-03 "what these habits do in my valley, that's not for me to determine. I want you to automatically organize that"; `phHabGrow`): fasting → Waterfall, steps → Walking track, another self-ticking habit → Birds, a meal habit → Tuberose, the gym → Seeds, other movement → Gum trees, sleep → Koalas, the rest → Birds; an old Grows pick (`d.hab[id].grow`) stays stored, unread. **Goal has two modes (2026-11-30, her "Add a weekly-count mode to Goal"):** "in a row" (default, every existing habit, unchanged) or "a week", a joined bar beside the Goal field (`phHabGoalMode`, `d.hab[id].gm`, "dr" | "wk"); a week-mode row reads "n of goal this week" then, once met, "n weeks" (`phHabWeekRun`, the same "this week counts once it gets there" pattern as Fasting's own weekly aim). Her self-ticking Fasting row's Goal stays "in a row" always (its weekly plan is the Aim block below it, not this field). **Fasting's own Goal field gained an Aim block** (same ask, "fast 4 days a week of 16 hours, I want to edit this"): opening Fasting's pop-up now also shows Meals' own Fasting Aim control (lo–hi days a week, planned weekdays, goal hours) — the SAME control and data (`phFastAim`, `phFastGoalH`), reached from here too, not a second one. Saved only by her taps: `items[id].dn[day]` (1 | 2), `items[id].dnt[day]` ("HH:MM"), `items[id].ex[day]` (0 = skipped or moved off; {s, e} = moved to that time), `items[id].cat`, `d.hab[id].goal`, `.gm`, `.rt` (set aside as a routine), `.pr` (a paused routine, so Resume brings it back as one). Unset: Gym 5 → Seeds, fasting 30 → Waterfall, every other goal empty; `.gm` unset reads "dr".
- **Fitness Plan, one frame** (her 2026-11-22 "let the app design reflect this", the same frame as Habits; BUILD-NOTES "Fitness Plan, one frame"; `phFitPlanHtml`, `phFitFaceHtml`, `phFitFootHtml`, `phFitTodayHtml`; the old template stays as `phHubFitPlanHtmlOld`, unused): the Plan tab is the head "n of m this week", the Today card (a pale band, the kinds bar Bouldering · F45 · Gym · Stretching, the template + sets, an Exercises ▾ chip and ▷ Workout Mode in ONE row), then ONE white week card (band This week · range · Today · round ‹ › = `phFitWo` weeks back): a table **Plan · Mon–Sun · Goal** with a row per workout kind (planned or done, A–Z), a row per rehab routine, a Steps row (number boxes on desktop, the number as text on the phone; under goal = red; the Steps chip edits on the phone); today's cell is the routine's own tick (Fitness and Habits share it; `data-fit-tk`), a past day a 24px dot; a foot (workouts · vs last · 8 weekly bars). Under the card one chip each: **Plan ▾** (the Weekly plan table / Calendar), **Steps ▾**, **Weight ▾**, **Posture ▾** (`phFitFold`, `data-fit-fold`, one open at a time); their contents are the old components, tidied to the page rules (BUILD-NOTES "Behind the chips, cleaned"); a long name in the Plan column wraps to two lines. Nothing new is saved.
- **Menu this week · Day to be decided** (her PA's brief 2026-11-22, Meals one frame; BUILD-NOTES "Meals: Menu this week"; `phMmnHtml`, `phMmnAdd`, `phMmnPlace`, `.ph-mmn`): a card between the goals and the week box on her Meals page (not on Try or Body, not for patients): a band (**Menu this week** · Day to be decided · a round **+**), one chip a dish A–Z, nothing in it until she adds. **+** opens a Dish field (Enter or Add keeps it open; a name of a dish in her library is stored as that dish, else as her own words); a chip opens **Place it**: a day bar (the shown week) and a meal bar Breakfast · Lunch · Dinner · Snacks, and the meal puts the dish in through the planner's own door and takes the chip off in the same save (one Undo puts both back); **Remove** deletes a chip. Stored as `d.hubset["mmn:<id>"] = {id, v, at, up, del?}` in her Me row, NOT as a map of its own (see BUILD-NOTES: an older build drops a new top-level map when it saves, and keeps a hubset entry).
- **Meals page and the audits** (BUILD-NOTES "Meals: retrofit to the audits"): the tap, style and voice audits are empty on Table, Grid, Numbers, Photos, Try and Body at 1240 and 360 (marks `data-keep-size` on the table cell, snack chip, day name, goal tile, view tab and phone Numbers row; the rest is CSS); nothing moved, the page is the same height. Left, for her call: the goals row's two-line geometry (the title-bar audit lists 10 lines), a snack cell's stacked controls, Body's 38px forecast figure, Numbers on the phone.
- **Week, one frame** (her 2026-11-22 "too busy and confusing", BUILD-NOTES "Week, one frame"; `phHubWeekHtml`, `phHubTodoHtml`, `phFitWkMet`; the old ones stay as `...Old`, unused): the title row Week · `$ ▾` · + To-do; ONE To-dos card (a filter, columns: Priorities, then **Personal · Social · Work** (the Priorities names, in their order; the to-do's `c` field, P / S / W, set by the **Category** chip that opens first on a row), then **No category** (shown only while a to-do is unplaced, so none is lost), then Done this week; inside each column the date state reads Late (a red dot) · Today · each later day · No day; a row = tick + title, a tap opens Category · Area · Day · Owner. Her real to-dos are never placed for her: every one starts under No category until she sets it. Review and the Me drawer still list by day); ONE week card (band range · Today · ‹ ›; Day with its CD, Clinic, Hours, Patients, Workout, Steps, Meals; one foot line hours · patients · workouts). The `$ ▾` chip holds Show $, the unpriced types and More columns (Income, Fast, Herbs, Code, To-dos done). The Week foot and the Fitness head count workouts with the same `phFitWkMet`. Audits empty at 1240 and 360.
- **Which habits** (`phHabList`): her routines guessed by title (fitness / rehab = Movement; sleep / bed / night = Sleep; skin / hair
  and the Breakfast meal = Care; money, code, travel and work never) + three that tick themselves: Steps (on goal), Fasting (a fast
  that met its goal; her aim days are its plan), Herbs (every dose taken, while she has a prescription). Her picks (`d.hab[id]`:
  group, `two`, `aft`, `wh`, `off`) win over the guess.
- **Order** (her 2026-12-27): Morning, Afternoon, Night, Anytime on Today, the week list and Arrange, by what a habit is (`phHabOrd`): weigh in, breakfast, AM herbs, movement, steps; then fasting, care, PM herbs, sleep. A clock time of its own decides the part.
- **A day** (`phHabSt`): done · two-minute (half dot, counts in the row) · missed · not planned · to come · before she started
  (`hubset.habAt`, never a miss). **Never miss twice:** a second miss in a row turns the tick red (`phHabWarn`). Due = a gold ring
  from the habit's time, or once its After habit is done (`phHabDue`).
- **One tick, four doors** (`phHabTick` → `phMeDoneToggle(tk|id, v)`, the routine's own `dn`; a meal habit's tick = Had it): band,
  Me drawer's Habits, Habits & routines, a circle on today's calendar block (`phHabCalTk`; never drags or opens the card). The tick pops,
  its link draws, in a row rolls, "+1" rises over the votes, a gold ring every 7 in a row; no words; all off under reduced motion.
- **The band's Habits count** = the habits that tick themselves (Steps, Fasting, Herbs, Movement / gym, a meal's own; `phHabSelf`,
  `phHabTodaySelf`; her pick 2026-10-29); Habits & routines and the rail mini keep every habit.
- **Steps** (`d.stp[day] = {n}`): typed from her watch (a web page cannot read it) in the band, the Me drawer's Steps row and This
  week's Steps column (days on goal in the Week row). Fitness: a steps tile + the Steps card (ring, today's field, days on goal,
  average, best, 14 bars against the goal line). Goal 8,000, ✎ changes it (`hubset.stg`, 500–100,000).
- Data: `d.hab`, `d.stp`, `d.idn` in `PH_HUB_MAPS` (entry by entry). Code: "HABITS + STEPS" (`phHab*`, `phStp*`).

## My valley (her health page)
**First version live since 2026-11-26** (her "push live"); **the full-screen game LIVE 20261127-143500** (her "push live") (BUILD-NOTES "My valley, the full-screen game"). My day > **My valley** (`hub-vly`, `phVlyHtml`): the animated painting IS the page (full screen, the page tabs over it; "‹ Menu" brings the menu back, the corner circle goes full again).
- **On the picture:** a round pin for each thing still to do today (gold ring = one missed day, red = two or more, lit teal = the next reward is today) and a dashed pin with the count still to go for what is locked. Mouse over or tap = a card (the count, the next reward, a button to the page where she ticks it). Top right: "Unlocked N of 41 · n of m today" opens the side panel (Today, Journey ladders, Look around). A bar at the foot, folded to a "Today" tab until she opens it: five rings, Journey, View (Day + Replay, Time, Season, Weather, forecast, Pause, Markers, Import my birds). Escape closes a card or panel; a drag looks left and right on a narrow screen.
- **The game, worked out on read, never stored** (`gameAt(n)`, `LADDER`): every part climbs days kept in a row. Trees (one kind each) 3 · 7 · 14 · 30 · 66 (seeds, sprouts, sapling, young, tall); fasting 7 · 14 · 30 · 66 (trickle, creek, full falls, billabong); meals 3 · 7 · 14 · 30; habits 7 · 14 · 30 · 66 (cockatoo, lorikeets, emus, chicks); steps 3 · 14 · 30; the ground = clinic days 10 to 240. What is earned stays; a miss fades it (one = dimmed, two = pale), three kept days bring it back. A day with no say changes nothing.
- **Her goals decide when a thing comes** (2026-11-27, LIVE 20261127-143500; `phVlyDays` > `day.gs`, `days.goals`): a habit's Goal (Habits & routines) and what it grows (the app's call by kind, `phHabGrow`, her 2026-12-03 word); a habit with no Goal still brings its thing at that thing's own first step (`PH_HR_GROW_AT`: Birds 7, Lorikeets 14, Tuberose 3, Waterfall 7, Walking track 3, Seeds 3, Gum trees 14, Koalas 7) and never owns a part. A part's own habit (a workout habit on Seeds or Gum trees, fasting on Waterfall, steps on Walking track, a meal habit on Tuberose) moves that part's ladder so the goal is that step, and the part follows the habit's days (Gym 5 = trees at 5 · 9 · 16 · 32 · 68; fasting 30 = water at 30 · 37 · 53 · 89). Any other pairing only adds its thing once reached and takes nothing away. **A week-mode habit is not yet fed in here** (2026-11-30, disclosed, not asked): the ladder's steps are shaped for days in a row, and a weekly count is a different unit, so `phVlyDays` only pushes a `dr`-mode habit's goal into `days.goals`; her word is needed before a weekly habit climbs the same ladder.
- **My valley's "Habits" quest card ticks in place** (2026-11-30, her "directly update my habits so i can see the valley change from my input"): the card for the `hab` quest (the aggregate "more than half her today's habits" quest, not an individual habit's own Grows quest) lists today's trackable habits with the same small tick the Me drawer uses (`phVlyHabTicksHtml`, reusing `phHabTickHtml`/`phHabTick`); its "Open Habits" button is replaced by the list while not yet done. A tick there writes through the ordinary door, so `phHubRepaint` rebuilds the whole valley page and would otherwise close the card (`phVlyHtml` resets `phVlyCardId`); the same click handler re-opens it straight after (`phVlyCardShow`), so she keeps watching the valley answer her tap. Fitness and Meals quest cards are unchanged (still "Open Fitness" / "Open Meals"), per her literal "my habits".
- **Routines never green the floor** (her 2026-12-03 pick "Habits only": with them the floor stayed green for good and never read as desert; `state().rg` is 0): the land greens only with what she earns (`lv`).
- **Colour is the success:** bare land is a parched desert, and every reward makes the land richer (greener grass, bluer water); a faded part goes pale.
- **Parched to green** (2026-11-27, her "hostile and uninhabitable. cracked dry soil. dead trees. barren" + "more 3d and realistic"; BUILD-NOTES "My valley: parched desert, 3D"; the painting only, the game is unchanged): with nothing earned the valley is desert: a cracked clay pan in perspective (plates smaller toward the horizon, curled edges lit and shaded), dead trees, red dunes, dead scrub on the cliffs, a dry creek bed and an empty pool, a hard blue sky and a heat shimmer (still when paused). Green takes the clay patch by patch as what she earns climbs; the dead trees leaf out at the first two steps and are gone from the third. A lapsed streak paints the land back toward the desert (the painted green = the earned green times how faded her streaks are). Trees cast crisp shadows away from the sun, long when it is low.
- **Night sky:** real stars and the Milky Way (NASA data, credited under View), placed for the date, hour and her place. With no rewards the night is dark with a grey haze and no stars (her 2026-12-03 pick "Dark, no stars": the old orange town glow read as a sunset at 10 pm; `nightSky`'s haze, `tintKeys`); rewards clear the haze and bring the stars.
- **What each part reads** (`phVlyDays`): workouts = a finished or ticked log, or a ticked workout routine (missed only on a day her week plans one); fasting = the same rule as her fasting habit (met = kept, planned with none = missed, short = no say); meals = any meal marked Had; steps = her step goal reached; habits = more than half of the day's habits (her pick; the 2-minute version counts); clinic = a day with bookings. A trip day, a rest day, a thing not tracked yet and today still open never count against her. Day one = the first tracked day, up to a year back.
- **Kept on this device only:** bar open or folded, pins on or off, menu shown, the rewards already seen (`lcm-vly-ui`). A new reward since she last looked is said once, with a sparkle.
- **Her private file** (`Import my birds`, `phVlyOkCfg`): bird pictures and their outlines, the place's name, its coordinates and the way the view faces. Kept on that device only (IndexedDB `my-valley:1`), never synced, never in this repo. Without it: painted birds, Sydney, facing north. Each device imports it once.
- **Forecast**: Open-Meteo, coordinates to two decimals and nothing else; the last answer is kept on the device and shown as "saved" when offline.
- **Cost**: up to 30 pictures a second, fewer on a slower device; the animation stops off the page and its big layers are let go; reduced motion starts it paused. A past day opened after dark shows mid-afternoon.
- **Small views** (`MINIS`): the small picture in the Habits & routines head and the sidebar draw the same picture.
- Code: "MY VALLEY" (`phVlyE` builds the painting on first use; `phVly*` is the glue; the desert is `clay`, `clayAt`, `dunes`, `deadTree`, `DEAD`, `shade`, and `compose`'s `ps` / `PLV` / `DRY`), CSS `.ph-vly`.

## Fitness + Exercises (C22's fitness, moved in)
**Only on her own record.** C22's Fitness, moved in so she can plan and log her exercise (her word); all of it is live.
[BUILD-NOTES "Fitness + Exercises"]
- **Fitness = one page, four tabs** (her body week, synth22 2026-10-28, her "Combine" of three mocks; BUILD-NOTES "Her body week"):
  **Week · Exercises · Health · Progress** (`phFitTab`; `.ftabs`). Exercises and Health left the rail; every door to them
  (`phMineOpen("hub-ex" | "hub-health")`, the Gym card's doors, the Body heading) lands on Fitness at that tab (`phFitTabNorm`,
  run by `presMineCycleNorm` and `presAssessTabRefresh`). The Exercises and Health tabs are those whole pages inside it
  (`.ph-fitx`). **Week tab:** ‹ week › (`phFitWo`, back as far as she likes, one week ahead) · "n of m this week" · **Table |
  Calendar** (`phFitView`). Table (`phFitWkTblHtml`, days across): **Plan** (a type or Rest, any weekday) · **Booked** (that
  weekday's time; tap = two time fields + No set time, kept on Enter, a tap away or leaving them; the clinic's hours under it, or
  "Clashes with 10:00 am patient" in amber: it still books, her pick) · **Workout** (a template per weekday; Today starts from it;
  the day's mark beside it, her pick C 2026-10-28: today a 32px tick she taps, a day done a green tick, the two-minute version a pale
  one, away a plane, nothing else; there is no Done row) · a row per rehab routine (the same marks and its time) · **Health** (that day's visits; a tap opens
  the Health tab) · **Steps** (today a field). Row names Workout / Health are doors to their tab. Phone (≤640): the days run down
  (`.fwph`), today open in place with the same fields, a tap opens another. Calendar (`phFitCalHtml`): the week as hours (6 am to
  10 pm, wider when a block sits outside), the clinic shaded (first patient to last from Appointments, else her clinic routine),
  workout / rehab / health blocks (a clash amber); a tap on a time opens a menu (her workout types · Chiro … Scan · Rest) that books
  it (`phFitBook`: the plan and the time in one save; `phFitHlBook`: a visit event); a workout or rehab block drags up or down in
  15 minutes for that weekday (`data-fit-cdrag`). Under the week: Today, Steps + Weight, Steps plan, the posture tip. **Progress
  tab:** Goals, Personal bests + Weekly volume, Progression, Upcoming + Recent.
- **Booked times live on the routine** (`it.wt = { weekday: { s, e, tp } }`, her pick "a time per day"): every read of a
  routine's day time goes through `phMeExO(it, k)` (that day's own change over the weekday's time; `phMeDayItems`,
  `phMeTripPauses`, `phHlRows`, the Me form), so Appointments draws each weekday at its own time. The Me form's "whole routine"
  time clears the weekday times (keeps the workouts); a drag on Appointments offers **Every Thursday** (not Every day) for a weekly
  workout or rehab (`phDgMeDrop`, `phFitWtOk`); a weekday moved to another type keeps its time (`phFitPlanApply`).
- **Old Fitness page parts still there:** Bring in (her C22 fitness, once: library, templates, log, planned, stairs, week plan; C22's
  keys are READ, never written) · a posture tip
  (`PH_FIT_TIPS` = C22's BIOMECH_TIPS word for word + her session / pain notes ≥ 15 characters; C22's weighting and date-seeded pick;
  ♥ / ✕ with Undo in `d.fbt`, `shown` keeps a ♥'d tip all day; C22's `book33-biomech-ratings` READ, never written) · the **Plan**
  row = her calendar's routines (`phFitPlanApply`: a day set to a type moves that weekday to the routine of that type, made in
  g-fitness if none; done days stay; the past never reads as missed; Undo) · Steps + Weight · Steps plan (walks + stairs, under the
  Steps card) · Today (type, template, sets, timed hold, rest ring, pain + stars, ▶ Workout Mode; Finish also ticks today's routine
  of that type; an open exercise starts with **Name** and **Type** rows, the same library write as its Exercises card, so a rename
  shows everywhere; a blank seconds box shows the 30 the timer uses, a right side the left's, `phFitSetShown`, templates too; her
  2026-10-29 "how do i edit this?") · Upcoming + Recent · **Goals** (one per exercise: reps / hold / weight / tick, `d.fgl`; reached on a ticked set =
  toast + buzz + gold; a flag on Today's row, in Workout Mode, in the exercise panel) · **Personal bests** · **Weekly volume**
  (8 weeks) · **Progression** (one exercise's last 7 sessions).
- **Week rules** (no stored data): a rest day = a day her plan has no workout on (`phFitIsRest`, memo on `phMeS()`; her 2026-10-28
  "make this editable": Wed + Sat are no longer fixed, any day can be Rest or a workout); deload weeks kept (her pick; `PH_FIT_DL`:
  18-week cycle from Mon 29 Dec 2025, weeks 5, 9, 14, 18: Monday light, Sunday extra rest;
  `phFitGoalOn`); planned / done days a week (`phFitWkSt`, rest days never planned); the week streak (`phFitStreak`, memo on
  `phMeS()`; one short week forgiven; 8 empty weeks end it; toast at 4, 8, 12, 26, 52 via `phFitStkSay`).
- **Coach + Workout Mode**: the coach line (`phFitCoach`: Last · PR with the trophy, gold past it · "▲ n kg vs last time" · "No
  history yet") on a template exercise, her exercise and each Workout Mode card (before today there); the ribbon (`phFitRib`) in a
  template and on each card; a template's summary (`phFitSumHtml`: map, numbers, group buttons; `phFitHl` lights a group's
  exercises, as does a muscle tap); Workout Mode's top (`phFitWmWeek` dots; `phFitWmHero`: figures lit as sets are ticked, sets
  ring, numbers; `phFitWmHl` dims the other cards; the trophy strip when every set is done).
- **Equipment drawings** (her word: back in): C22's barbell / dumbbell / kettlebell / cable-machine / bodyweight (`PH_MU_ART.eq`,
  `.loaded`; `phFitEq`). Equipment = `gr` (her C22 choice, set in its Equipment row of drawn chips), else the exercise's reference
  entry, else C22's name rule, else Bodyweight. The drawing sits beside the name in her exercise, a template exercise, Workout
  Mode's cards and a reference entry; a template's barbell exercise shows the bar loaded for its heaviest set (`phFitPlatesHtml`).
- **Templates**: set presets (`PH_FIT_PRE`, `phFitPreHtml` / `phFitTpPreset`, Undo); − / + on every number (`o.st` in `phFitSetTbl`,
  `PH_FIT_STEP` reps 1 · kg 2.5 · s 5; on the phone − + sit under the number); ▲ ▼ move an exercise (`phFitTpMove`, the open one
  follows); sets by type under the muscle groups (`phFitTyLeg`, `phFitTyHl`, never lit together with `phFitHl`). Shelf
  (`phFitShelfHtml`, `phFitTs`, `phFitTsSet`): All · types · No type yet · Goals (→ Fitness, its Goals) · + New type · Sort; the
  templates holding the type with k/m; the type lights its rows. Sort (`phFitSortHtml`, `phFitLibSet(…, plain)` = no fill).
- **Types**: hers after C22's five (`phFitXts`, memo on `phMeS()`; `d.fxt`; + New type in each Type row, the type tabs and the
  shelf; one of hers goes only when no exercise has it, `phFitXtRm`); C22's glyphs (`PH_FIT_XT_GL`). A type set in a Type row starts
  an UNTUNED exercise as that type usually is (`phFitTyFill` / `phFitFresh`, C22's XT_FRESH: Isometric Timer + 1:00, Flexibility
  Timer + Left & right + 0:30, Plyometric 2:00; `xd` remembers what the type set; 1:30 counts as untouched because Bring in writes
  it; a logged weight or her own rest / Timer / sides = tuned, left alone; Undo).
- **My exercises**: type tabs (`phFitLt`); Merge into another (`phFitMerge`: fwo + ftp rows, fgl, fdn take the kept one, the
  duplicate is deleted, one Undo restores every touched doc). Picker (`phFitPickHtml`, Today + templates, one open at a time):
  figures lit by group (a muscle tap picks its group), search, ticks in place (`phFitPkBar`), Add n in one save (`phFitAddMany` via
  `phFitExRow`).
- **Calendar** (`phFitDayItems` in `phC22Src`, BEFORE the herb doses so an all-day one shows first; memo on `phMeS()`): a workout
  ticked on a day with no routine of its kind = a done block at its ticked time (else all day); a planned one (`fpl`) = a pale
  all-day chip (`" fpl"` via `phHbCls`); card `phFitPopHtml`, Fitness opens the page (`data-fit-cal`). A workout or rehab
  routine's own card (Gym …, `phFitRtBits` in `phC22PopHtml`; her word: "Integrate gym with health pages and give direct
  links"): that week's Habits chain with a letter under each dot + n of n (another week: its dates), the streak at 2+ weeks,
  today's session (template · exercises · sets), ▶ Workout Mode before Done on today's card (`data-ph-fit-wm`: her Fitness
  page, Workout Mode over it), then doors Fitness · Exercises · Habits (`data-hab-go`, opens at this routine) · Health. The card
  is 320px on a computer (other C22 cards 240), the bottom sheet on the phone.
- **Pilates milestones** (`phFitPilN` / `phFitPilSay`, hooked in `phMeDoneToggle` and `phFitWoSave`): the tick that lands her
  Pilates days on 7, 30, 50, 100, 200, 365 toasts.
- **Exercises** (Fitness's Exercises tab since 2026-10-28, `phHubExHtml`): her library (search, groups, Hide) + workout templates; C22's small figure on
  each exercise chip (`PH_MU_ART.tileSvg` drawn once per group as a blob picture, `phMuTileSrc`; a repaint stays ~0.09 s).
  **Muscles & exercises** (C22's reference, `phMu*`): two figures tinted by group, Muscles · Exercises · Checks · Where it hurts,
  C22's entries word for word with their sources; an entry opens in place under the card with Back; C22's moving figures; Where it
  hurts reads her pain log, lights her side and has her rehab routine chip (`phMuRehabChips` → `data-hab-go`); doors: "What is
  around the ..." beside a ticked pain area, a Reference row in her exercise. **My don'ts** (`phDn*`, `d.fdn` / `d.fdk` /
  `d.fdx`): her list in her words, a table with its header row as its own first row, Never | Rather not, links to a pain area or
  exercise, a journal where Happened again is a grey ring, never red; Prompts join only on Make it mine; Hide, then Delete for good
  from Hidden; a quiet line on Today and in Workout Mode, "Make this a don't" beside a ticked pain area.
- **Trap**: the muscle shapes live once in `#phMuDefs` in `<body>`; their four rules (`.tpe-mus`, `.tpe-shd`, `.tpe-fib`,
  `.tpe-base`) are unscoped on purpose (a `<use>` copy takes its shape's rules); `--mi` (not `--i`, which LCM already uses) is
  registered with `@property`.
- **Climbing**: a climbing type's session (Bouldering, `phFitIsClimbTy`) adds routes = name · grade (V0–V10 offered, any typed) ·
  tries − + · Sent (`{c: 1, n, g, a, ok}` in a session's or template's `ex`). Sent counts as a done set (`phFitSets`); routes never
  join her library. Bring in brings C22's climbs; when `hubset.fitIn` has no `v: 2` (an earlier Bring in took the rest), its banner
  offers the climbs only, into the C22 sessions/templates.
- Motion: a set pops and its tick draws, the rest ring counts down and buzzes at zero, gold once when the day's sets are done, the
  week's dots pop and link (the Habits way); all off under reduced motion.
- A routine in g-fitness counts as a workout (`phHubKind`, after the money words). Data: `d.fex`, `d.ftp`, `d.fwo`, `d.fpl`,
  `d.fsp`, `d.fgl`, `d.fdn`, `d.fdk`, `d.fdx`, `d.fxt` (her own types), `d.fbt` (posture-tip ratings), `hubset.stride`,
  `hubset.fitIn` in `PH_HUB_MAPS` (shapes in the code comment). Code: "FITNESS + EXERCISES" (`phFit*`, `phDn*`, `phMu*`).

## Home (her own page)
**Live since 2026-11-26** (her "push live"; BUILD-NOTES "Home"). Life > **Home** (`hub-home`, `phHroomHtml`), her own record only: a room page she imports, shown in a closed frame that fills the page; **Import** · then **Replace** and **Rename**. It works on the phone too (the room draws itself as a list at 640 and under).
- **Where it is kept:** IndexedDB on that device, one per login (`room:home:<login>`: the page, its name, her ticks). Never in the code, the synced store or the cloud; each device imports it once.
- **Ticks:** the room posts `{lcmRoom:1, save:{…}}` to the app; only its own frame is heard, the text is kept (20,000 characters at most) and never run; saving never reloads the room. Before the room's own scripts the app puts back `window.LCM_ROOM_STATE`. A replaced file keeps the ticks.
- **The frame** is `sandbox="allow-scripts"` with no storage of its own and no reach into the app.
- Code: "HOME (Life > Home)" (`phHroom*`), CSS `.ph-hroom`.

## One Me (her record joined up)
**In the backup file** (her pick): the Me store's data rides in the backup file as a sibling key `me`; Restore shows "Your own things" as its own row, which only ever adds what the device lacks (`phMeMerge`), never replaces anything newer, and alone needs no reload. The on-device snapshots still hold the pharmacy pair only.
**Only on her own record** (`phFastIsMe`); every patient's record is unchanged.
- **Me chip in every page's top bar** (`phTitlebarMerge`: `.ph-tbm-me`, the count of today's open things; phone ☰ · title ·
  primary · Me · ⋯, computer Me · ⋯ · primary; Appointments keeps its own toolbar chip). The drawer sits under whichever top bar
  shows (`phMeDrwTop`).
- **Her card leads the drawer** (`phMeCardHtml`): initials, name, "Day n · phase · Fasting h:mm"; a tap = her record, ✎ = change
  the name. Each drawer heading of hers ends in › to its page (`phMeH4` → `data-ph-me-go` → `phMineOpen(tab)`): Today's meals →
  Diet (Meals), Herbs → Herbs, To-do → This week, Trips → the trip, Birthdays, Routines → Habits & routines; the rows stay today's ticks.
- **Her rail: Body · Life first** (`PRES_MINE_RANK`, grp `body` / `life`): Body = Cycle, Tongue, Pulse, Abdomen (her 2026-11-03 "tongue and pulse tab?" + "Add Abdomen too": the
  same exam pages with no Care Plan needed, `phExamPageHtml`; the row says the day she last charted it, "Today" / "3 Nov"), Meals
  (her Diet page; Fasting is off the rail, opened from Meals' History ›), Herbs, Fitness (its tabs hold Exercises and Health), Habits & routines, Log; Life = Week, Work, Money,
  Code, trips, Birthdays; then her file and the visit steps; her bottom group reads "Clinic dated". Cycle, Tongue, Pulse and
  Abdomen leave the Plan step on her record (`presMineCycleNorm` turns plan + cycle / tongue / pulse / abdomen into profile + the same page,
  so every door lands there); Diet leaves Log.
  **Folded pages** (her picks 2026-10-29, the Me audit; `phMeRailFold`): a page she has not used sits in a "⋯ More" row of its
  group — Life: Code (until a plan), Money (until a price or a bill), a trip (until it runs or is within 30 days); File: Supplements ·
  Blood tests; Clinic: Photos · Messages · Appointments; the page she is on never folds; one More row open at a time
  (`presFlowMoreOpen` = its key; "1" is a patient's Patterns · Timeline row). The phone's sideways row is unchanged (every page a tab).
  Phone's sideways row: Body · Life · File · Clinic captions. **People** (the Birthdays page renamed: one table in date order with Rhythm, Last, Next and Caught up; see People under Mine hub) is a page (`phMeBdaysPageHtml`); routines have no page of their own since 2026-11-27 (they sit on Habits & routines); Birthdays' rows and the drawer's routines stay rows (`phMeBdRowHtml`, `phMeRtRowHtml`). Next on one of her pages goes to her next page; her last one goes to the file.
- **Her Body pages share one look** (her 2026-11-02 "…look like the come from the same app", mock A, her 8 picks; CLAUDE.md rule;
  BUILD-NOTES "Body pages, one look"): Start (fasting), History ›, + Formula, Dispense, + Habit, Pregnant?, Workout Mode, + Add
  exercise, From my exercises › are the 6px Button in her record's colour (one solid each page: Start / Stop, + Formula, + Habit,
  Workout Mode); Fitness has no "Fitness" word (the rail names it), its bars, kinds and body areas are joined 6px bars, its
  Today and Steps plan are capitals labels; Habits' head is "n of m today" + the solid + Habit; Meals' today row is the gold tint;
  no frames round Meals, Habits, Fitness' cards or the Cycle day card; Cycle's months, Fitness' week and the day card's ‹ › are
  one circle. On the phone the same, at its own sizes (Meals' rings without their box, Cycle's bar the joined bar).
- **Opens at Meals** (`presAssessFirst`; her 2026-11-03 "when i open my profile i want the first page to be meals page", This week
  before); the "This visit · Next up" box is hidden on her record.
- **Since 2026-11-13 her name's row is her name and the cycle day alone** (her pick A, "Her own band and rail, stripped down"):
  `PH_MINE_BAND_QUIET` stops `phMineBandHtml` after the cycle chip; the rest of this bullet is what `false` brings back.
- **Her today things sit in the name's row on every page of her record** (her 2026-11-02 "merge 2 rows", pick F; `phMineBandHtml`
  inside `.ph-pres-band.ph-mine-head`, repainted by `phMeDrwPaint`): no words, each an icon in a ring that fills (`phMineRing`, green
  when done) with its count: the drop + CD n (no CD in the band's line then), fasts n/aim (fasting: tint, h:mm, the clock hand turns),
  herbs, meals, Steps (tap to type), Habits, her next habit, next patient today; a ring sweeps and a count rolls on change. Search is
  a 32px circle that slides open over the row. Phone: the name line, the today line under it scrolling sideways. LIVE in build
  20261102-145000.
- **This week has Cycle (CD n), Meals (had of planned) and Herbs (taken of due) columns** (`phHubDay` `cy` / `mealsP` / `hb`), and
  Steps typed in it. Below 1500px the To-dos sit under the table (her 1220px window included); the phone keeps the sideways-scrolling
  table (836px).

## Communications / messaging
**The Messages page is a chat** (her 2026-12-17 mock "C Beside"; BUILD-NOTES "The Messages chat"): texts and emails, oldest to newest (latest 8, Earlier loads more; All | Texts | Emails, on one row with her number, email and Contact; two rows on a phone), beside the one composer when there is room (from 640px of page) and above it otherwise; no messages, no column. What the app logged as sent and what was imported show together. **Imported and received messages live only on this device** (IndexedDB `lcm-chat`, per login and patient; never `PHARMACY`, localStorage or a cloud send); the Back up file carries them and a file restore adds them back (their own Messages row, no other section needed). Import door: `window.phChatImport` (matched by phone or email; unmatched not stored, never a new patient), `window.phChatStats`, and on the laptop copy a `{lcmChat}` message from Google Messages or Gmail.
Tone and voice: code3 above. **One composer** on the patient's Messages page (a bubble + slim band, synced to the plan, its phase
and her Fang Bing Ren answers); "Copy" copies the message only [The Messages composer]. **Copy for Claude** (her 2026-12-18, BUILD-NOTES "Messages trimmed, and Copy for Claude"): Later opens day · time · **Claude** · Save. Claude copies a note (name, mobile, day and time, her draft; tidy it and wait for her yes; 8 am to 6 pm only; check it has not gone and they have not written; log it in LCM) and leaves the text waiting, marked Claude (`claudeAt`), on the composer and on Due; a time outside 8 to 6 moves to the next 8 am. LCM sends nothing by itself. **What's in it** (her 2026-11-28, BUILD-NOTES "What's in it: the herb message"): a fifth Herbs message (slot `ingredients`, editable in Templates; a moment she picks, never a Due row). It writes the open prescription's formula, its herbs one a line, "Pin Yin (regular name)" with the prescription's grams (its own order), a formula's English name, its herbs **opened from her in-house recipe** (the one Formula Refill uses, names only) and **Read more:** its American Dragon page (2026-11-28; BUILD-NOTES "What's in it: herbs, regular names, a page to read"), the bag and days, the dose in words, then her answer on how it sits with the medicines taken now: a card under the Herbs group (herbs, medicines, Prescription and Medicines chips) with ONE joined bar, Fine together · 2 hours apart · Talk first; no pick = the red line + dot and a pale red gap in the draft; no medicines on file = its own sentence, no bar. The pick is this draft's only, never saved, never made by the app (`phIngBody`, `phIngCardHtml`, f.ing). **A send closes due and overdue rows only, never a check-in, review or follow-up not yet due (audit 2026-11-06). Each send leaves one "sent today" mark** (her 2026-11-01 picks, idea 11 of the 29 Oct audit;
BUILD-NOTES "Messages: one sent mark"): the Text / Copy / Email tap writes one entry on the patient's contact log
(`phMsgSentMark`), closes that patient's due and overdue rows on Communications → Due (the Dashboard count and the menu badge
follow), leads the Messages band with "✓ Today · Sent · Review by Messages" (`phMsgLastSent`) and offers Undo in the one toast;
the check-in panel's taps leave the same mark and its row still closes on Done. **The page's strip is Due + More ▾** (`phCommSectionStripHtml`, her 2026-11-01 pick): Compose · Templates · Prepared · Sent sit in the More menu with their counts, the one open shows beside Due, and the page always opens on Due. **The groups are chips** (`phMsgGroupsHtml`, 2026-12-18):
one a group, each opening its own list, then "All ▾", which unfolds the other plans' groups below. **Outgrown rows leave Due** (her 2026-11-01 data-check pick): a review or check-in whose patient got new herbs after it is skipped when `phFuContactRows` builds the list, never written, so the Dashboard strip and the menu badge agree. A message offer fires on any phase
change (manual or cycle/IVF cascade), evaluated at render time; a session-only map (plan + phase + `sinceKey`) stops repeats. "My
Cycle — gone quiet" lives on Communications' **Due** tab, never the Dashboard. The Check-in panel is its own composer. The
All-templates hub holds message templates, letters and the plan template manager. Message dates carry no year; `{{nextAppt}}`
reads the date in her words. Compose's **Private health rebates** list (her 2026-10-30 pick) is where a patient's fund and
None / Low / Good / 50%+ level are set: every active patient a row, good rebates first, a Find a patient box; "+ Add everyone
with good rebates (N)" reads it. BUILD-NOTES "Patient details extras". **One look** (her 2026-11-01 Communications audit,
BUILD-NOTES "Communications page audit"): Due's filter chips are one joined bar, names are chips, Check in / Review the Button;
the check-in's They are / Concerns / Next (and, on the phone, the composer's open group) are joined two-across blocks; the
narrow check-in page opens Change / How did it go as rows; an empty section is two words + the chip that fills it ("Nothing
prepared" + Compose).

## Visit logging & findings charts
**Today's visit** opens with the **complaint compass** (`phCxCardHtml`), the one "how have things been" table [Today's visit = the
complaint compass]: main + secondary complaints scored each visit (0–10 or % better), charted over time; Energy 1–10 is its own
group. It replaced the Re-check card and still mirrors into `rec.recheck`. Each complaint and pain is scored with a slider +
number (`phCxSlHtml`; a % box takes any number on % better); Energy keeps its own 1–10 bars, am · pm · ev (in the panel
on the wide card). Columns: Complaint | Baseline | Trend | Today | From baseline | Note. Goal under the name,
tap to edit (`phCxGoal`; hers in `complaint.mainGoal` / `secondary.goal` via `phCcWrite`; "↺ auto" returns it). The Note box is
always open and saves as she types (`phCxTypeSave`); every visit's note is kept, last visit's under today's box. Gold row = the
one asked now (number keys, G B S W, ↓ drive it). Her order = `rec.complaint.secondary` (drag ⋮⋮ or ▾ Move).
**Baseline** [Baseline Compass] = a row's FIRST score (derived on read, with its date; the one stored thing is
`rec.ccTrack.base[rowKey] = { day }` from "Move baseline to today", `phCxRebase`); every row shows its distance from it, + =
better (a sign is a running total: Better +1, Worse −1, Same 0, Gone counts better). One model (`phCxModel`) feeds the rows, the
chart (From baseline | Score, a group filter), the header counts and the live paint while a slider moves (`phCxLiveRun`). View
state (From baseline | From last visit, chart mode, filter, open drawer) is per patient, never stored. Phone: no chart, no body
figure.
**One table** (her pick; area headings, "Signs · n" lines and buttons were too busy): complaints + signs in ONE table, rows in the
nine Fang Bing Ren (Fang Bing Ren) body areas (`phCxGroups`; a complaint nothing places goes to Other). No area heading rows, folds, counts
or "n of m set" pills: an area = a thin coloured edge down its rows (`.ga`, `--gc` = the area colour), its short name small on its
first row (`phCxAreaLabHtml`, also holding "Same as last time" = `phCxRestSame`, on mouse-over or a long-press). ⋮⋮ ▸ ▾ sit in
`.ph-cx-hov` at the end of the name, shown only on mouse-over, a phone long-press (`.lp`), an open drawer or an open menu. No keys
line (the hint is the search box's tooltip).
**Signs:** only Fang Bing Ren signs she has ANSWERED get a row (`phCxSignList`; a Usu Yes adds one too, her pick); never ones the app only
works out; never a FIXED sign (`phCxFixedKey`, her word 2026-10-27: how she is built, family history, a tendency to miscarry, the
illness's course, "spirit intact" have nothing to rate; temperament keeps its row). Sign rows: indented, a SIGN tag in their OWN
area's colour; one added while a complaint was tapped (`sxPin[key].cc`) sits RIGHT UNDER that complaint even in another area
(`r.host` in `phCxModel`), others after their area's complaints. Rated Gone · Better · Same · Worse from the next visit on
(`rec.ccTrack.days[day].sx`; a first visit leaves the cell empty, no "rated from next visit"); a Gone after her last Yes tap turns
today's Bing tick off (`phCxGoneToday`); Ren is never touched.
**Complaints rate too (2026-12-01, her ask):** a main or also-came-in-for row ALSO carries a Gone · Better · Same · Worse pick, the
same bar as a sign's, in its own band under the row on a return visit (`tr.rt`, `phCxTblHtml`); it reads "Same" until she taps a
different one (visual default, nothing written for it) and writes into the same day entry as the /10 or % score (`en.r`, beside
`en.v`), so the slider/box stays exactly as it was — one more, optional way to mark the visit, never instead of the number.
**On and off between visits (2026-12-15, her ask):** a "Days" chip beside that bar (complaints and signs) opens M T W T F S S under
the row; a tap goes blank, better, worse. Stored as `en.wk` (seven letters Monday to Sunday, "b" / "w" / "-") on the same day entry
(`phCxWkParts`, `phCxWkTap`). The bar stays while it holds a day; a past visit's cell reads "↑ Mo Su" / "↓ Th Fr"; the copy's Scores
line, the Log, the case summary, the month review and Treat's Came for say the days.
**Pain rows = the pain map's rows** (group "Pain, muscles & joints"): the score is the pain store's own
(`rec.msk.visits[day].pains["region|side"].now`, written via `phPmScoreSet(..., force)`), the Goal is `painMap[i].goal`, the
starred pain stands in for a typed pain complaint; no separate Pain card on Today's visit while the Compass holds them.
**% better** (her "i cant see the % option"; "Both A and B"): a pain row with a baseline before the day being scored follows the
switch (slider 0-100% + box, `phCxPctBase`); her % is kept as `vis.pains[r|s].pct` beside the `now` worked out from the baseline
(7, 50% = 3.5), so the Musculoskeletal page keeps a number; any other "now" score drops `pct`; with no baseline yet a pain stays
0-10. On "% better" + From baseline every complaint and pain row (and the group average) reads its distance in % (`phCxPctOf`);
Energy, signs and From last visit stay as they were.
**Earlier visits:** a done booking counts as a visit (`phSeenDays` = logged sessions + bookings; read by Today's visit strip,
`phTodayParts` and the Compass). On a computer a "Scoring" bar (on the wide card the "Today ▾" dropdown; Today, then the patient's
done bookings newest first, `phPastBookDays`; 5 chips + Older ▾) scores an earlier visit in the same table under a gold line
(`phCxAt` view state, `phCxDayOf`; complaints + pains + notes only; the earliest scored day becomes the baseline);
"N earlier visits · none scored" until one is.
**The search line** (since 2026-11-30; it began as Sign search, her pick, which replaced "+ add"): an always-visible box on the Came
in for card (`phCxsHtml`, `phCxsResHtml`). Signs come from `phCxsOptions` (the Fang Bing Ren page's `phCsToks` / `phCsScore`; a Bing
sign and its Ren twin = one row), saved through `phTriWrite` (the same answer again clears it); a Yes pins its row under the lit
complaint. 8 signs then "Show all n signs"; other words from `phDxFind`, 6 then "Show more words". Above the signs: a word typed
exactly, and her own words when no sign holds every typed word. ↑↓ + Enter = Now Yes on a sign row, Shift+Enter = Usu Yes, Enter
with no row lit = her words as a complaint.
**A pain on any plan** (her "allow for adding pain symptoms for all types of treatment plans"): words naming a place on the body
(`PH_PAIN_REGIONS.parse`) put "Add pain · <place>" on top of the list (`phCxsPainOpt`), and Enter with no row lit adds the pain
instead of a complaint (`phCxPainAdd`, to the pain map of the plan on screen via `phPmWrite`, Undo in the toast). A pain map makes
any patient a pain patient (`phMskApplies`, which also counts `rec.painSites`): the Pain group, its row and the Musculoskeletal
tile appear. A typed complaint the new pain stands in for hands it its scores, notes, baseline, earliest start and Goal
(`phCxPainAbsorb`, copies only); a typed complaint whose words are only places (her "tmj") counts as one (`phCxPainDup`); the Care
Plan Goal skips the complaints the Compass hides.
**Motion** (all off under reduced motion): the gold "now asking" line = ONE band behind the rows (`.ph-cx-askbar`, `phCxAskGlide`;
until it has found its row the `.ask` row itself is gold) gliding to the next row; a ✓ pops on a scored row (`PH_CX_TICK`);
"Asked n of m · better · worse · gone" at the header's right (`phCxGlanceHtml`; no "Now asking"; not on the wide card) with a gold
bar under the header that fills (`phCxProgGrow`); a new sign row slides in with a gold flash. `phCxSettle` runs these once per
paint (`phCxAfter`, or a timer after a full-page paint). The small body beside the search (`phCxFigHtml`: the Fang Bing Ren page's drawing,
front view, computer only) glows each row's place in its area colour (a sign: `phFbbPlaceOf`; a complaint: its area's place; a
pain: its words, `PH_CX_PAIN_PL`; Energy, Heat & sweat, Skin and whole-person signs: a ring); the asked row's place breathes, a
just-added sign's pops; the node is kept through a repaint while the same places glow, so the breathing never jumps.
**Table + panel on a computer** (her pick; her "this looks messy ... improve organisation and ui") [Compass: table + panel]: a
card 900 px or wider (`phCxCardBHtml`; narrower and the phone keep the layout above) has ONE header line (Came in for + the search
· **Today ▾** of her done visits, gold on an earlier one · From Baseline | Last visit · 0–10 | % better · **Chart ▾**, the chart
folded until tapped) over a 3-column table **Complaint · Today · Change** (Change = baseline → today, a small line + the +/− pill,
`phCxChgHtml`; no Baseline / Trend / From baseline / Note columns); Energy is the last row ("am · pm · ev", its 1–10 bars in the
panel); the pain tools are one joined bar under it (＋ Pick areas · Close-ups · Surgeries · Pain intake). Beside it the **panel**
(`phCxPnlHtml`; plain on the card since her 2026-11-02 "E Plainer", LIVE 20261102-142600: no box, no side line, no boxes inside) holds the asked row
large: its name (it wraps, never cut) with ✎ Note · ⋯ Details · › Next as three 32px circles on the same line (each name in its
hover; › solid, an open one solid, a second tap closes it), the Goal (one tinted field with a flag; the Goal lives only here), Today
(the slider and its plain number), the body drawing; on a return visit its chart (`phCxRowChartSvg(s, true)`: the line, its dots
and each score over its dot, no grid or axis, the dates in the hover; it runs to today) and last visit's note on one ✎ line; today's
note shows as its own line, its box a tinted field. No area label, Main tag or side tag (the table row says them; the side is in
Details with the detail, how long and Move baseline), no Baseline · Last · Since line. The asked row in the table is the gold tint
alone, no left line (her "Tint only"). A tap on a row puts it in the panel; a score moves the gold row and the panel on. The count is said once, on the Ask step: no "Asked n of m", no gold
progress line, no count pill on the Ask / Look / Treat headings (`phTodaySecHd`). The header's switches never squeeze; From ·
switches · Chart ▾ wrap down together (`.ph-cx-tools`).
**Details, any number of Mains, a sign on the bar** (her picks): every row's Details ▾ (the panel; the drawer on a narrow card)
edits it in place: a typed complaint = Name · How long · ★ Main · Remove (`phCxCcFormHtml`; Remove on the chief moves the next
complaint up with its own scores, Undo); a pain its own form; a sign Track with Better · Same · Worse | Bar 0–10 + Make it a
complaint (`phCxSxTrackHtml`). ★ Main is a switch on each complaint, any number, one always stays Main (`phCxStarToggle`;
`c.mainOff`, `s.main`, `p.main`; the item flag is `star`, while `main` still means the chief's slot, which never moves, so scores
stay with their complaint). Each Main leads its group, groups with a Main first; with more than one Main the Care Plan's Came in
for row, Aim and Watch join them (`phCxCcMulti`). A sign on the bar (`rec.ccTrack.sxBar`) is scored 0–10 under its own id in its
Signs line; made a complaint it keeps its scores and its Fang Bing Ren tick and wears a small Sign tag.
**Read elsewhere:** the Treatment tab has no Subjective table: its "How <name> is" card (`phTxCxHtml`) shows the Compass's own
lines, read-only; Watch = the template's Red flags only, no "Apply the usual". The Care Plan Goal reads the same Goal lines,
complaints only (no derived Fang Bing Ren "complaints" in `phCcSecAll`); the letter's "Watching:" = complaints + the sign rows she can see
(DRAFT wording).
**The checks** are compact rows, two across, each with Open and Skip ▾ (Not today / Always for this patient); a skipped check
folds into the "Skipped" line and counts as done (`phTodayPartOk`). **Face score** (her 2026-10-29 pick A, `mocks/face-score-due-mock-2026-10-29.html`): for a face palsy patient (`phFpApplies`) a
gold tile beside Tongue · Pulse · Abdomen on the visit the score is due (`phFpDue`, every 4 visits; "score now" before the first),
the last score faint under it; ✓ with today's % once scored; not there on other visits; it opens Profile › Checklist (`phTodayFaceOn`). Quick assess shows 8 questions in 2 columns on Today's visit
and Fang Bing Ren. A visit is finished by ONE button, **Done · Copy for Cliniko** (Today's visit's Treat card and the Treatment band; it saves
through `presAcuLogNow`, copies and marks the visit copied; "Ending a visit" below). **"No acupuncture — herbs only today"** saves
`noTreatment:true`; every reader of `rec.acuSessions` (the printable record, Patient Journey, the Visits table, the quiet-patient
detector, **session-package counting**) branches on it.
**Copy notes** (her picks; code "COPY NOTES", `phCn*`): one tap copies today's visit as labelled lines for her Cliniko treatment
note and shows what went in a box under the button (✕ closes). **The parts lead in her order** (her 2026-12-03 "Tongue Pulse
Abdominal Diagnosis Formula"; `PH_CN_ESS`): Tongue, Pulse, Abdomen, Dx, Formula, then the rest as before (Came in for, Goals,
Scores, Musculoskeletal, Acupuncture = points + press + therapy lines, Note, the Care Plan's Treat / Watch / Phase); the date ·
visit · cycle day line heads the whole copy. **Pulse** = the Note tab's text, one line a position, R Cun · R Guan · R Chi · L Cun ·
L Guan · L Chi, each "Normal" or "<depth> depth, <amplitude> amplitude, <radius> radius" plus any other quality by name
(`phPulsePosLines`; depth = normal / deep / floating by the Deep / Floating rule, `phPulsePosRead`; Left Guan's wiry is its normal);
the Depth / Amplitude scores line stays on the Pulse page only. **Formula** = her prescription label (her template, the label's own
values) without the price, date, time, use-before and patient lines (`phCnLabelTpl`), "Formula:" over it, one block at the whole
grams. **The Copy for Cliniko page has two copies** (her 2026-12-03 "I want 2 copy options", then "make the copy chips more terse
and space saving"): ONE joined bar on the card's head, the app's `.ph-tng2-seg`, **[⧉ Essentials | All]** (Essentials the solid
segment: Zanda's headings, no date line, `phCnText(name, t, "ess")`; a heading with nothing under it is left out,
Homework/Future plans included, her 2026-12-14; All = everything); both are a copy only, on today as on an earlier day (`data-cn-past`), no visit saved (her 2026-12-18 "Done only"; from
that day to 2026-12-30 today's two had wrongly read "Done" and copied nothing). Each row's NAME is its own copy chip ([⧉ Tongue], `data-cn-one`, the tick
swaps the icon only); no column of copy circles; the name column is as wide as its widest chip (`width: 1%`, nowrap), the words
take the rest; the words cell is `data-voice-skip` (her record, not app wording).. The clipboard gets the text and a formatted copy with every label (the word before the colon: Tongue, Pulse, …) in
bold, so a paste into Cliniko's note keeps them readable (her 2026-10-29 ask; `phCnHtml`); the box shows them bold too. Every line
is that fact's own read; a part with nothing today is left out; the formula = dispensed today, else the one
Dispense opens. Doors: the Today's visit step bar, Done · Copy for Cliniko, the ⋯ menus (Care Plan / Treatment / Dispense), the
toast after "add another session".
**When a copy says more (2026-12-29):** the Essentials tab beside a visit copies Herbs only when something was dispensed or
prescribed that day; with a prescription on file and none today its toast ends "no herbs, none dispensed today". A clipboard
the browser refuses is tried the old way (`phCopyOld`, every `phCkCopy` button) before it says blocked.
**The copied message shows what was copied (2026-12-31):** note copies only, a line a heading (else three lines), 5 s
(`phCnPeek`).
**A copy that did not land never passes for one (2026-12-30):** blocked or empty shows a red toast that stays until OK
(`phCopyWarn`), takes any "Copied" tick off the button and says which it was. With nothing to copy from today's notes the
clipboard is emptied (`phCnCopyNone`), so an earlier patient's text cannot paste into this record.
**Ending a visit (her treatment-session audit picks, 2026-10-29; BUILD-NOTES "Treatment session: one button ends the visit"):**
Start visit (Up next, the booking popup; `phVisitStart`) opens today's booking where an open lands (Today's visit for a return
patient with a plan); a herbs-only booking (`phApptHerbsOnly`) opens on Dispense. **Herbs at the start of a visit** (her 2026-11-19 picks; BUILD-NOTES "Herbs at
the start of a visit"; `phHbs*`, `.ph-hbs`, `.g-hbs`): a patient dispensed herbs before today has one answer, Finished · Continuing ·
Stopping, as the first line of Today's visit (Herbs · her last formula · "ran out n days ago" with a red dot, or "n days left" · the
joined bar) and a chip under her name in the rail ("Herbs: Finished ▾", its menu the three). Pre-picked on read (`phHbsOf`): Stopping
said since those herbs went out = Stopping, the run-out day passed = Finished, days left = Continuing, no run-out day = nothing; her tap
is `rec.herbsSay[today]` (`phHbsWrite`), and saving the visit keeps a pre-pick as said. Continuing or Stopping tick the Herbs step
("still taking" / "stopping", so Next passes it); Continuing is Treatment's Still taking (`presAcuHbIn`; a tap on Still taking writes
Continuing, off writes Finished); Stopping leaves Due's check-in and review for those herbs and the booking's "Herbs ran out" tag
(`phHbsStoppedSince`). The visits table's Herbs cell starts with the word (Finished · formula, Continuing formula, Stopping). **synth22 of 2026-11-20**
(BUILD-NOTES "synth22 2026-11-20"): the Diagnosis boxes open one list in groups (`phDxm*`, `.ph-dxm`; body areas then TCM patterns, no
formula; the old datalists `phCcDxList` / `phPmDxList` are no longer pointed at); 49 new complaints (`*_cc` keys, DRAFT wording, no
formula weighs them yet); Came in for's long name wraps (a textarea, Enter is done) and Since is 176px with its date under the chip when
short of room (desktop only); Energy has no "Low, sunken pulse" (`PH_NQ_NEVER`); Acupreg's `--ph-herb` is #4E7A63. Worth a look's two checks are one "Still the
same?" line when both are due (Nothing new stamps both · Changed opens the two). A missing sex, birth date or phone is a line there too (`phTodayAskHtml`, the Patient details fields and handlers; her 2026-11-01 data-check pick), and Today's visit opens on that line for a patient without sex and birth date. Today's visit's Treat card ends with the visit's one
**Note** (`data-visit-note` = `presAcuComment`, the same words as Treatment's Note cell) and **Done · Copy for Cliniko**
(`phVisitDone`): saves today's visit when nothing is saved for the plan today, copies, marks `session.copiedAt` only after a real
copy ("today · ✓ copied" on the row, "✓ Copied" on the button), and the toast names the next visit with **Next patient ›**
(`phVisitNextAppt`). The copy's **Note:** line (`phCnNoteText`) = Ask her's words + the note + any Compass row note written today.
Treatment's therapies block shows the phase's Points and Press tags as ticks (a pain patient's points stay Musculoskeletal's); the
Acupuncture therapy chip has no text box. **The visit saves itself (pick 2):** a visit left without Done on a booked earlier day is
filed as that day's visit the next time the patient opens (`phVisitFileStale`, before the draft restore): the same save as Done
(`presAcuLogNow` with `date`/`at`), that day's booking, the time she last worked on it, and that day's Tongue / Pulse / Abdomen from
the pages (`phVisitFileStaleFnd`, only parts the visit lacks); toast "✓ Wed 28 Oct visit saved". A draft with no booking that day
stays as it was. **Same as last visit (pick 3):** Today's visit's Look line leads with one **Same as <date>** ("Same as last visit"
when the parts' last days differ) before + Pain · + Ask her; one tap carries Tongue, Pulse and Abdomen into today, each from its own
last day, through the pages' own Same as write (`phTodaySameAll` → `phFvSameDo`), only parts not done or skipped today; a failed
save keeps its warning (no "✓" over it).

**Ask her** (`phAhHtml`, a plan-stage tab: one card per topic, tap-to-pick answers, the Usually | Right now switch, the Top 3
strip, Standing bars) **carries the body figure** (her 2026-10-31 pick, idea 5 of the 29 Oct audit; BUILD-NOTES "Ask her gets the body
figure"): `phAhFigureHtml` = Medical history's body (`phHxSvg`, head to knees, front only) lit by the answers on screen: a topic's area
(`PH_AH_AREA`: bowel, stomach, head, mouth, throat, lungs, bladder, skin, whole body) or an answer's own (`phAhAreaOf`: hands, heart,
stomach). The organs light as on Medical history, the other areas are soft spots in the page colour, a skin / whole-body answer glows
the outline. From 1280px up it is a sticky column beside the cards (`.ph-ah-split`), under that the footer's first column
(`.ph-ah-foot.fig`); its chips are the one list of what is on (the "Ticked on Fang Bing Ren" list is gone), a tap on an area or a chip
spotlights it (`phAhFigPin`), the heading names the version lit.

**Findings charts** (tongue / abdomen / pulse) are the app's own tappable diagrams with a "brush" (pick a sign, then tap its
regions). Entry is the exam pages or the quick sheet over Complaints (same write doors); `phExamMirrorToday` copies today's exam into the dated record. Read every finding
through `phVisitFndRead`. **Every day is kept (her 2026-10-29 picks, BUILD-NOTES "Findings per visit"):** a chart written on an
earlier day shows today blank (`phTngStale` / `phAbdStale`, `phTngToday` / `phAbdToday`; the Pulse already worked this way) and the
first write of the new day moves it aside (tongue → a dated review flagged `page`; abdomen → `rec.abdomen.hist`; pulse →
`constitPulse.hist`), nothing deleted. `phFndDays(rec, part)` is the ONE read of those days (a visit's copy, a moved-aside chart,
a photo review, the stale live chart; `phFndLast` = last visit); every page that shows a finding reads it. Under each exam page's
chart sits the same block (`phFvHtml`): the strip of the last 6 days with a finding (small drawing + date + tag, Today at the end,
"+ n more"), the tapped day's cell (drawing · date · ago · words · "Same as <date>", which copies it into today through the
part's own door, and ⤢, which opens that day big beside Today in the one sheet shell: `phFvBigOpen`, her synth22 2026-11-12) and (since 2026-11-20, her picks) the + new / − gone against the last visit in the table's Today row (Tongue since 2026-12-14: no Today row, only − gone on the Reads as line); no trend line, no "Since" line. Today's visit tiles show last visit's date and words
faint under today's. A **Findings trend** sheet (Grid | Trail) shows the same days for tongue and abdomen.
**Tongue:** `visitFnd[id].tng = {colour, colourMore[], colourAt, shape, moist, coatThick, coatColour,
coatArea[] (root / mid = centre), coatAt{} (coat colour per zone), coatQual{}, marks{}, under, thickAt{}, deviation, v2}`. The
Tongue page [Tongue page: tabs + the three jiaos]: photos beside eight tabs in EXAM ORDER (her pick B 2026-10-28, "i struggle to
find the signs i need ... shape list looks random"): Colour · Shape · Coat · Moisture · Marks · Movement · Jiao · Sublingual (her order 2026-12-05), two
rows (on the phone too, every name whole); inside a tab one labelled row a thing, each a scale with normal in the middle — Shape =
Size (thin · normal · thick · swollen) · Texture · Length · Tip (the chips draw their outline); Movement + to the left / right;
Marks = Cracks · Raised (since 2026-12-05 Dots sit on Colour, Edges = teethmarks + two lines on Shape, the foamy line on Moisture); Coat = Thickness · Colour · Type. No dropdowns. Code: "TONGUE
EXAM ORDER" (`PH_TNG_STEPS`, `PH_TNG_STEP_ROWS`, `phTngStepHtml`), shared by both pages. A red tip chip on Colour; the Jiao tab = a tongue map + one line per zone (Upper / Middle / Lower / Left / Right) that opens its
own colour, coat, form and mark bars; zone colours (red tip) are record only (`phTngChipKeys` skips `colourAt`). A linked chip
carries its Fang Bing Ren signs in its hover and the thin plum bar under it (`.tfp-lk`, the Find the Ren link mark); the
"Fang Bing Ren · N ticked" tab opens every linked chip in place (her "just open the chips", never the Fang Bing Ren page). The photo viewer's Tongue analysis (`phRenTngSecHtml`, her 2026-10-28 "similar to the tongue page") has the same
tabs and lines, written to the photo's own day (today, a visit, or a dated review); no Fang Bing Ren tab there (its underline + panel
show on today's finding); a sublingual shot opens on Sublingual; Drawing hides on Jiao.
**Abdomen page since 2026-12-04, LIVE 20261204-131300** (her improved-mock picks A gown + towel · B Places grid · C A–Z · D still marks, her chip audit,
her note "temperature above/below umbilicus"; BUILD-NOTES 2026-12-04; where the lines below differ, this wins): one head bar Nothing
unusual · Photo · Trend (no trend row, the photo tile only with a photo); the page's chart lies under a gown and a towel
(`phAbdChartSvg` `scene`), My view with the couch drawn in (cropped under a 560px column); the side is a strip at the same scale
(`phAbdStripSvg`; `phAbdSideSvg` serves the trend sheet); Findings = Places (`phAbdNineHtml`, the 3 × 3 grid + Whole row with Clear;
it replaced Summary / "Reads as" and the "→ feeds" line) · Fang Bing Ren · Guide (the formulas for today's signs, `phGdAbdPageInner`,
page only) · Note; chips words only (no swatches, dots or `.tfp-lk`), counts plain; °C labelled Above umbilicus · CV12 / Below
umbilicus · CV4, Δ plain; sign motion plays once (open, Replay, a mark going down), never loops.

**Abdomen** (her redesign): `visitFnd[id].abd =
{tension, tensionAt{} (read-only legacy: nothing new is written), tempC{epi, lower} (°C at CV12 / CV4, 28–40, no navel),
marks{sign:[zones]} (Seen signs distended / bulging / sunken / vispulse / puffy sit by ROW: whole, epi, umb, lower), none: [mark], v2}`; tension is one
whole-abdomen value, Strength 1–5 since 2026-11-13 (her synth22 pick: `vsoft` 1 · `soft` 2 · `medium` 3 · `hard` 4 · `vhard` 5, one joined bar of numbers; 1 and 5 read as soft / hard for every sign, `phAbdTenBand`). Her Nanjing marks since 2026-11-13: resistance, lump or organ (Feel), puffy, damp (Seen), sweaty skin (Temp). **Checked, none** (`none`): tap 2 on a picked sign with nothing placed (water: its second tap) = ⊘, tap 3 clears; Fang Bing Ren reads its signs No (`phFbrChartNoSet`). Her teachers' belly rules (synth22 step 5b, 2026-11-13) are **DRAFT** weights until she reads them: Da Chai Hu Tang + resistance / pain on pressure 5 (one `or` line with its epigastric tenderness), rigid 4, tight muscles 4; Ban Xia Hou Po Tang + weak, soft wall 3; Ma Huang − 3 for a soft lower belly; Shen Qi Wan and Huang Qi already weighed theirs; Puffy, damp ticks "large, full". Full / distended sits only on the whole abdomen, above the umbilicus (epi, hypo) or below it (lower, iliac): never the
umbilical row or flanks (`phAbdOkAt`; her 2026-11-09 "almost never the umbilicus"). It draws as one soft rose glow, breathing, fading to
nothing at its edge and round every place's word (`phAbdDistLayer`, her pick A; no dashes or rings): above = costal margin to the
umbilicus, below = umbilicus to the pubis, whole = one glow over the trunk with the outline pushed out at the sides; the side view's belly
line swells there to match; bulging or full places in neighbouring rows make ONE dome over their span (her synth22 pick B "Full", 2026-11-13, `phAbdSideWall`), a hollow its own dip. An old mark saved at the umbilical row still draws as a band. The chart's basic drawing (outline, ribs, rectus,
bones, dotted lines) sits back, Ghost-faded (her 2026-11-09 pick; `--abd-f` .28 inside, `--abd-fs` .55 outline; the `.ro` minis keep full
strength; the words and every finding stay full). Motion on the interactive chart only (`.ph-abd3`; her 2026-11-09 picks, mock
abdomen-fade-motion-mock-2026-11-09.html; all off under reduced motion where it moves): hover a place and it lights, its band on the side
view lights and the other words dim (hover a band: its places; `phAbdHl`); a tap sends rings from the finger, slower and wider the softer the
wall (the chart's Tension, `phAbdRipple`, carried through the repaint by `phAbdTap`); a warm place sends up heat, a cold or cool one drifts
frost (`phAbdTempMotion`); a Today / Both / Last bar under both charts (`presAbdView`, `data-view`) fades one visit's marks out; the marks
sweep in once per open of a patient (`phAbdScanKey`, `scan0`, each mark's `--sd`), with a Replay circle beside the bar. The side view moves
with it (her "make the side view animate too"): the same scan line, its wall line drawing top to bottom as the line passes, its sounds and °C
strips sweeping in, warm / cold rows sending up heat / frost inside the belly (`phAbdSideTemp`), and Today / Both / Last fading its marks
(the wall line and the rows stay). Seen ends with one tap "whole abdomen distended" (`distwhole`, her 2026-11-09: full / distended on the whole belly in
one tap, on while that mark sits; not a place's sign, so no popup lists it). The Abdomen tabs read A–Z (her 2026-11-09 "make the abdomen tab labels A–Z too"): the group tabs on the page, in the popup and in the Fang Bing Ren chip rows are Feel · Seen · Sounds · Temp · Tension (`PH_ABD_GRPS_AZ`, a sorted copy; `PH_ABD_GRPS` keeps Seen first, still the default tab), and the tabs under the charts are Fang Bing Ren · Note · Summary (Summary still opens first); Today / Both / Last stays in time order, and the chips inside a tab were already A–Z (Tension soft · medium · hard is a scale). Seen has "flat" (whole belly, no place); Temp = cold · cool · warm in BLUE / PALE BLUE / RED (temperature
only; water and gas ink stay grey), one temperature per place; Feel = tender · tight hypochondrium (`tighthypo`, R / L hypo only,
ticks the Chest & ribs pair) · pulsation · tight rectus · thin wall. No Xia Xin chip: tender at epi IS Xia Xin tender
(`phAbd2Read` reads an old `marks.xiaxin` as tender@epi). The page works the Pulse page's way (her pick) [Abdomen page: the Pulse
page's way]: one tab bar (A–Z) + ✕ Erase, only the open group's chips under it (on a computer the bar sits in the card's right third, its groups and Erase one joined 3 × 2 bar, the chips one list; on a phone it heads the card), °C steppers in the Temp row; a picked sign stays picked and taps places on and off (Esc lets go); with
none picked a place opens its own signs beside it (`phAbdPopHtml`: only what can sit there, Clear place). "Whole abdomen" is a
place (stored as `"whole"`; an empty list still reads as whole; a whole temperature washes every zone without its own,
`phAbdTWashes`); the side view's rows tap too (`data-abd-band`). **Two halves on a computer** (her synth22 2026-11-12, picks chart ⅔ · signs ⅓ on the Guide and the page): the chart left (the two figures at 80 : 100, the same height, at most 640px wide), today's photo under it (`phAbdPhotoHtml`, Today | Last flips, `phAbdPhotoRefresh` on a photo load; a tap = the photo viewer, the corner ⤢ = its own window, `phAbdPhotoWin`); on the right the bar, one tab panel Fang Bing Ren · Note · Summary (Summary first, still "Reads as"), then the card's tail `.ph-abd3-more` (`phAbdHtml(name, where, keep)`: the Guide's belly signs there, the page's "On this chart" rows (the Guide's own, picture first) and last visits there; a repaint keeps the tail's node). A phone: one column, the bar first. Fang Bing Ren the
Tongue page's way (her "Same as Tongue now"; no sign list): a chip that reaches a sign carries the plum link bar (`.tfp-lk`) and
its signs on hover (`phAbdChipLinks`, off the `abd:` specs); the "Fang Bing Ren · N ticked" count (`phAbdFbrTicked`, a fact) sits
on its tab; `phAbdChartWordsOf` is the one read of a chart's Fang Bing Ren words. Last visit draws in grey under today's marks, front and
side, still, always on (`phAbdLast` = `phFndLast`, the newest earlier day with a finding in any store; `opts.prev` on both charts, `phAbdGrey`), with a
"Today · Last · <date>" key over the charts. Every sign is drawn: tight rectus (red dashes by row), thin wall (dotted ring), a
Whole abdomen sign once, big. Phone: the sign tabs one sideways row (edge fades), Erase at the end of the chip row. The page
handles its own taps (`phAbdClick` → `phAbdChartWrite` → `phAbdWrite`); the old shared `data-visit-abd2` handlers and the
`phAbdExam` borrow are gone. **The front drawing** (her 2026-10-28 "shouldnt it follow the space along the curve of the rib cage?",
her 8 picks on mocks/abdomen-rib-curve-mocks-2026-10-28.html, B "rib cage drawn"): R / L hypo is a **band along the inside of the rib
arch**, from beside the breastbone (`PH_ABD_CUT` 8.5 off the midline) out through the side, `PH_ABD_BAND` 12 deep along the arch's
normal; epi is the pit under the xiphoid and the space below the bands; the side columns divide on the **rectus edge**
(`phAbdRecX`), rows 2 / 3 stay the 10-20 even thirds. One geometry, `PH_ABD_ZPTS` (point lists; `phAbdZoneGeom` adds path, middle,
size, a hypo sign at its band's side end, clear of the name). Faint ribs, breastbone, rectus muscles with their bands and the pubic
symphysis for bearings (not on the read-only minis, which draw the rectus edge dotted); dotted dividers drawn once (zones carry no
stroke of their own); hypo names written along the band; the outline open at the top. Tight hypochondrium = a firm red line hugging the
arch + a dashed line at the band's inner edge (`PH_ABD_HYPO_LINES`); tight rectus starts below the band (`PH_ABD_QY`). The Fang Bing
Ren body figure's nine belly places are the same shapes (`phRenZonesHtml` through `phRenAbdMap`: xiphoid 150, 10th rib tip 33 out at
175, pubis 240.5), so both pictures agree.
**Pulse:** each tick is dated; each new day starts blank (since 2026-10-29 Tongue and Abdomen work the same way, and the strip of
kept days sits under every chart: "Findings charts" above). The chart is HER TABLE (her pick): 6 columns, 3 PRIMARY (Cun / Guan /
Chi, lightly shaded) and 3 SECONDARY -- never pair a secondary column with a primary one. Cun / Guan / Chi each head ONE column
(R: Up. Resp / Stomach / Bladder, L: Heart / Liver / Adrenals, `PH_PULSE_POS_COL`): the organ-name row on top, the Cun / Guan /
Chi row right above the cells (her pick B), each position and each short column name showing the full organ name on hover. A
charcoal line between every column, ONE solid grey line through each word (Skin / Qi / Blood / Organ) with the drawings sitting on
it, no boxes, her grey bar and base, equal 44px rows, lines and words in one charcoal, RIGHT / LEFT in the label column; the frame
is CSS on its grid (`.ph-pulse-fr/-vl/-pc/-dl`); drawings level with the line (`plv-*` on `phPulseShapeSvg`), wider in the wide
columns (its `vw` argument). One cell shows three inks over each other (her pick): her normal pulse solid green (widest;
`PH_PULSE_TPL`: Cun Qi, Guan Blood, Chi Organ, arches; Left Guan wiry; drawn under her ticks by `phPulseBase`), last visit solid
grey (middle, `.ph-pulse-prevl`, shown even when today is ticked), today blue (thinnest, blue-tint cell), with a legend Normal ·
Today · <date> over the chart. Normal and the last visit's date in the key are chips that hide / show that line on every chart,
remembered on this device (`lcm-pulse-layers`, `phPulseLayer`; her pick); today's blue always shows; the date chip only when a
last chart exists. Normal off ALSO hides the plain normal pulses (her 2026-11-20 "i need to toggle the normal pulses on and off. i dont
always need to see them"): a position's own normal box holding only its normal quality (`phPulseIsPlainNormal`, e.g. what All as
normal writes) draws nothing, today's and last visit's, and ▶ Play skips it; the mark stays saved and its words stay in the boxes under
the chart. Pulse page only (`hideNorm`, the 9th argument of `phVisitPulseHalfHtml`).
**The Pulse page** (her pick) [Pulse page: tabs, the chart moves itself]: the four quality groups are one tab bar (Concavity ·
Radius · Intensity · Texture + Erase) that stays in view, only the open group's chips under it; a picked quality stays picked
until tapped off (or Esc); with none picked, tapping a box opens that box's own qualities beside it (`phPulsePopHtml`). Under the
chart one tab shows: Summary · Rate & rhythm (the Shen-Hammer exam, open) · Note · Fang Bing Ren (the qualities that tick a sign,
signs on hover, `phPulseChipLinks`; no sign list on this page). The Summary's rate line is the fact alone since 2026-10-29
("Resting rate 78/min · within | above the range for her age", `phPulseRateLineHtml`; nothing until a rate is typed; the Bilton /
Dr Shen reference sentence is its hover). **Pulse in action** = "▶ Play" on the legend line (off every time the page opens since 2026-11-20, her pick): the beat
is drawn over the chart's own cells (`phPaOverHtml`, the concept pictures' runner as `PH_PP.SC.pulse`), measured off the chart's
own column and row labels (`phPaLay`, again on a width change); today's arches in the chart's blue lift by amplitude at her Hammer
at-rest rate (72 when none, a Slowed chip), following the Hammer rhythm; the chart's own today drawing steps aside while it runs;
still under reduced motion. Every quality has its own drawing (`phPaModel` picks the shape, `phPaDraw` draws one frame). Amplitude
is HER ARROW SCALE: ↓ Soft / ↓↓ Weak / ↓↓↓ Flat, ↑ Slight pounding / ↑↑ Pounding / ↑↑↑ Robust pounding (chips, chart glyphs and
arch height all follow the count). A box holds ONE strength (her 2026-11-04 "weak ampitude is opposite to robust pounding strong etc.
only one can be selected"; her picks; `phPulseIsStrength` in `phPulseCellToggle`, the one door): the six arrows, Feeble-Absent and
Forceful replace each other, a box at a time, so Heart can read ↓ at Qi and ↑ at Blood; Amplitude Change and Reduced Substance stay
free; a box already saved with two keeps them until one is tapped. Thin / Narrow is one chip; no Loose; Blocked = walls both sides + her loop; Ropy = thick wiry
line; Small compressed holds up to 3 per cell (`n` on the mark). DEEP and FLOATING ARE READ FROM THE DRAWING (`phPulseAutoDepth`,
never stored): below the position's normal depth = Deep, Skin row = Floating; their chips light up (`.auto`) and Patterns, Fang Bing Ren and
the SHPD notes read them as if ticked. The pulse knowledge base (`PH_PULSE_KB_SEED`) only shows hints, never writes. Bell's palsy
is scored none / partial / normal (don't change the scale).
  **Chart | Table** (her 2026-11-18 "show this chart in a table format that scrolls based on previous readings"; mock `pulse-table-body-photos-mock-2026-11-18.html`, her picks): a joined bar above the page
  switches the grid for `phPulseTableHtml`: one row per box marked on any day (Right then Left, in the chart's order, `Stomach Guan · Qi`), Today first then the earlier days
  across (`phFndDays`, the one read; up to 24), the row names held while it scrolls sideways; the layer tabs are the four quality groups (`presPulseGrp`), a cell is the shape + its word (Today
  ink, earlier grey, Normal green), a gold dot where a cell differs from the reading before, Depth and Rest rate rows under it. A day's heading opens that day beside today (`phFvBigOpen`). Read only: the grid stays
  the one place a mark is written. The earlier-days strip under the page is hidden while the table is on (its columns are the days). View state only (`presPulseView`).

## Timeline & intake form
**Second number on the form (2026-12-17):** "+ Another number" under Mobile sends `demographics.mobile2` (no SQL change); the link pre-fills the first extra; the review adds it, never replacing the main unless there is none.
**Timeline** is a rail item right after Fang Bing Ren, on IVF / Natural fertility / Pregnancy plans only (`phTlKindOf`); since
2026-10-29 (her audit pick: 1 active patient used it) it sits with Patterns · Diagnosis under the rail's folded "⋯ More" row
(`presFlowMoreOpen`); "done" = nothing overdue. The Today's visit band's Stims / Egg collection / Transfer / Scan ~date → Heartbeat <date> facts open it. The Heartbeat scan row (and the Pregnancy plan's Dating scan) is Done on IVF history's scan, "from IVF history", estimating ~transfer + 30 until then. It reads IVF history, Blood tests (a result on its line is drawn as the small low–high bars with the dot, `phBldMiniHtml`, her 2026-10-31 pick) and the pregnancy test (nothing asked twice) and takes month/year
dates on Schedule. **The intake form** arrives pre-filled from her file (details, cycle, Yes / No history) and can carry Fang Bing Ren
questions (`PH_INTAKE_FBR_P` must match `PH_FBR_Q.p`); the link dialogs include a text message to copy. Creating a link never
depends on the database SQL.
**The medical history link** (her picks): every link carries the app's own question list (`prefill.qs` from `phIntakeQs()`), so a
question added to `PH_HISTORY_GROUPS` is on the next link; intake.html's copy is only the fallback. A Yes opens a details box on
its row (it lands as that row's note, "Form <date>" tag). Family history has Yes / No / Don't know ("unsure", a grey
"? Don't know", never a Yes) and one "Unsure about anything?" box (`rec.historyGroupNotes`, shown under the group).
"Taking supplements" Yes opens rows of name + dose that land on the Supplements page (a name the list knows turns that row on; any other joins
`rec.suppOwn`). The same link reopens with the patient's answers and "Send again" once `supabase/intake_resubmit_setup.sql` is run
(90 days); a resend shows in Intake review as "Updated" with only the changes. `rec.medicalHistoryNotes` has no box: older forms'
notes in it show under Medication & allergies.
**Other condition** (her "include a other option to add unusual conditions in medical history"): "+ Other condition" at the end of
General health and of Family history: type, Add (or Enter) and it is its own Yes row with an Added tag, a ✕ (Undo in the toast)
and its note. Data `rec.historyOther[k] = { n, fam, at, src }` (k = `ox_…`); its answer, note and Form tag are the ordinary
`rec.history[k]` / `historyNotes[k]` / `historyNoteFrom[k]`, so it is a Yes everywhere: `phHxApplicableItems` (the counts,
profile search), the figure (a whole-body chip), the condition chips, Today's visit, the Care Plan History row, the
herb caution (on its own words). The same words as a list row answer that row instead. Not in Allergies only. The link has
"+ Something else" in the same two groups (`history.others = [{ n, f, note }]`); it comes in as an Added Yes row, the details on
its note tagged Form; a later link brings back the patient's own conditions (her own typed ones never go to the patient).
- **Guide > Sources long notes** (BUILD-NOTES "Guide > Sources: long notes"; `phGdSourceRowHtml2`): a note keeps its line breaks, and one over 4 lines or 320 characters is clamped to 4 lines with a Show all / Show less chip; Edit shows the full text.
- **Meals open pane, picker, Shopping, How did it sit** (BUILD-NOTES "Meals: the open meal, its picker ..."): the tap, style and voice audits are empty on the whole Meals page at 1240 and 360 with each open; phone Numbers' head has a Day cell and no "off head" lines.
- **Meals, one frame** (BUILD-NOTES "Meals, one frame"; `phMplTitleHtml`, `phMplBandHtml`, `phMplMoreMenuHtml`, `phMplGoalsHtml`; saved on session-a, NOT live): the title row (Meals · n of m today · Table / Numbers / Body · More ▾ · Shop · the next meal), a Today card with the fast and four goal bars (the micros behind `Micros ▾`), the Menu strip, a week card whose band carries Plan, Today and ‹ ›; Grid, Photos, Try, Day / 3 days / Week, Copy, Recipes, Targets and Check are in More ▾. Same data and keys. Audits empty at 1240 and 360.

**An Acupreg booking makes the file; Scheduled dispenses shows one clinic** (her 2026-11-27 "i never had to make profil before, its made when added to calendar", "those are elotus patients, not acupreg"; BUILD-NOTES "Acupreg bookings make the file again"): a booking at Acupreg (`phApptPlaceOf` = "Acupreg") makes a draft prescription when the patient has none (`phApctDraft`, id `apd-<name>` so two devices make one, never one she deleted), as the old Acupreg login did; `phAcDraftsSync` makes the missing ones once the copy is fresh. The booking never sets sex or cycle tracking (2026-11-28, LIVE): the file asks sex and cycle follows it (`phCycleOn`). Patients > Scheduled dispenses lists only the clinic she is on (`phClinicNow`; the prescription's pick `t.shelf`, else its day); All clinics lists every one.

## synth22 of 2026-12-03 (BUILD-NOTES "synth22 of 2026-12-03: 22 items ..."; saved on session-a, NOT live until her "push live")

- **Came for search:** Add to is three columns, Complaint · Patient (teal) · Family (gold), one + a cell; Family asks "Who?"; an
  Allergy Yes asks "To what?" (Drug · Food · Other) and saves to Medical history › Allergies. Above a phone the list stays on its
  Complaints block (never onto the step rail).
- **Complaints:** one line a complaint; no ⋯ (dates, scale, Baseline/Last and Chart sit on the table); no Pain ▾ chip (Pain tools on
  Exam › Pain); Change blank until today's score is in. How long's box holds how long ("4 mo" or her words) with Acute / Chronic beside
  it; a narrow table (the side bar open) shows Acute / Chronic on hover.
- **One fact once (her yes 2026-12-04):** the History line leaves out a condition a complaint row names (that row says it); a
  sign's Last stays empty when today's pick is last visit's word (the pick's hover says it).
- **Cycle row for every woman (her 2026-12-04 "in complaints page i want to see cd info for all female patients regardless if it
  is their complaint or not"; `phCxCycShows`, `phCxIvfRowsHtml`):** a patient whose cycle is tracked (`phCycleTracked`: a woman under
  48, the cycle switched on, or a fertility / periods complaint or plan; never a man) or who is pregnant has the Cycle row whatever
  she came for: under her first Watching fertility complaint, else at the top of the table (the phone list the same); before her
  first complaint it leads the card, above Came for. CD n · LMP · Length · Regular · Phase; "CD n · late" (no phase) past her length
  + 3 days unless on the pill, a hormonal IUD or an implant; "No period logged" with no date (the row opens Cycle); "Pregnant · 12w
  0d". The IVF and History rows stay IVF-only. A woman 48 or over has no row unless her cycle is switched on.
- **Title bar:** the visit summary's button says History; it no longer holds the cycle day (the Cycle row says it). The kind of visit and the herbs answer are
  one paper tab on the binder's spine under her name (below 901px the rail keeps its two chips).
- **History page:** always the full history; no Paste a note, no "Groups for each complaint", no Full / Allergies only / Not needed.
- **Side bar:** no valley picture (My valley is its own page).
- **Cycle (pick E; banded 2026-12-04):** the hormone graph full width on top, Ovulated · Period and Pregnant? on its head line; signs
  left as numbered bands 1 Period · 2 Between periods · 3 Blood test; the ruled month right with 4 Profile (Pattern · Length ·
  Contraception · Note) and the Fang Bing Ren strip under it; 5 PMS & mood across the page; every section open; the cycle day under the
  date on Day 1 and today only (today's hides while today is the open day: the day's head says it); the phase bar lies over the day line.
- **Abdomen (banded 2026-12-04, her pick "Findings across"):** the drawing left (3 : 2) beside 1 Signs (Erase in its band; the groups
  the app's joined bar) and 2 Temperature (each °C reading one line: name · point · box), today's photo under them; 3 Findings across the
  page under both, its Places · Fang Bing Ren · Note bar in its band; the nine places a ruled table, Whole its first column; a phone's
  head row drops the word Abdomen (the page title says it); the torso, its motion and taps as before.
- **Checks:** `patient-sweep.js` runs tap, style (`chipShape`), voice, space, sheet and twice on all 26 patient pages at 1220 and 360
  (side bar open and folded, folds open). An icon alone is a 32px box with 6px corners (no circles). Since 2026-12-04 (her "Add both")
  style-audit's `looseChips` (one category's picks as separate boxes) and space-audit's `btnRow` (a row holding only buttons) run too
  (the sweep's `loose` and `sp` lists).

## Exam pages: one chart look (synth22 2026-12-04; BUILD-NOTES "Exam pages: one chart look"; LIVE 20261204-235600)

Her 7 asks, each "MEDICAL CHARTING THEME"; every pick as mocked. Each part of an Exam page is a numbered band (`.ph-txc-bd.ph-xb`, the
Treat chart's band) with its own buttons in it; rows ruled, the name beside; one category = one joined bar, words only; records are
tables; each fact once; columns end level. The CSS is one dated block, "EXAM CHART LOOK", at the end of the main stylesheet (its phone
half inside it).
- **Cycle:** see "synth22 of 2026-12-03" (Cycle, banded 2026-12-04). `phCpHeadHtml(rec, name, true)` goes into `phCycDgHtml`'s head with
  `phCpTopHtml` (Pregnant?), `topIn` keeps the tab row from drawing it twice. The ovulation sign after the date carries
  `data-twice-keep` (her 2026-12-04 Cycle picks 4 + 8 put it in the head and in the Ovulation row), as do the phase strip's names and
  the top line's Period (her 2026-12-04 "Keep all": band 1 is named Period, the day's head says today's phase).
- **IVF:** see PAGE-LOOKS. `phIvfCellsHtml(r, n)` (each step's boxes, through the same `[data-ivfn]` door; a box is
  `.ph-ivc-nb` with a `field-bare` input and its unit word, `data-twice-keep`); `phIvfMoreHtml(parts)` (the More bar,
  `data-ivfx-tog` + `aria-expanded`, a part `.ph-ivfx-sec > .ph-ivfx-b`); the rail's fill and ring move once.
- **Medical history:** see WORKFLOW-LAW. `phHxOtherOpen(w)`; a group's band holds + Other (while its box is shut) and ✓ All; a group of
  one question (`.ph-hx-group.one`) shares one line with its name.
- **Tongue, Pulse, Abdomen, Photos:** see their paragraphs above.

## Cases, one list by source (Study › Cases, 2026-12-13)
One row of tabs over every view: **All · Patients · Study tours · Practitioners · Events · MTD** (MTD once a study is one; + Books once some exist). An MTD case is a study file with `src: "mtd"`: From shows its presenter (`by`), "MTD" when blank; a name picked or typed in From is its presenter and it stays MTD; picking MTD again clears the presenter; it never shows under Practitioners or Events. **+ New case** on the MTD tab makes one at once; elsewhere MTD is one of the New-from choices. All, Patients, Practitioners, Events and MTD are one table (Case · Complaint · Formula · From · Updated; a phone drops Formula and From), with search, Condition, Formula, Initials / Full name and **+ New case** (names already on cases · + Name · Seminar · Lecture · Import). Study tours opens its Shelf, with List · Timetable · Summary beside it; a tour case keeps its full lecture page. Gone as tabs: Organise, Find, Case, My patients, Study files (My patients is reached from a patient case's ⋯ Correlate).
**Patients** are everyone seen since 1 June 2026 (bookings, dispenses, acupuncture sessions, Cliniko visits, typed patient cases; never her own record). A patient case is the Case Study Summary filled from the profile: a column a visit date, complaint, tongue, pulse, abdomen, diagnosis, formula, points and notes read-only; overall and each symptom's Better / Same / Worse stay blank until tapped (`rec.caseMarks`; the profile's own ticks are not changed). ⋯ Open profile.
**Seminar cases on the laptop only** (2026-12-14): a study marked `lap: 1` lives in IndexedDB `lcm-lap-studies`, not in the synced store; it is on this laptop only, listed and edited like any other study (BUILD-NOTES "Seminar cases on this laptop only").

**A case worked through without being a patient** (a study file, `PHARMACY.studies`, kept apart from patients and prescriptions; `src` = friend / seminar / lecture / tour / book; the From box in its title bar lists people by name (on cases, her team, Sources people), + Name, then the other sources; `study.by` holds the name, else a friend source's author): one table, a column a session with its date, each symptom Present then Better / Same / Worse / Gone / New and a 0–10 score, Tongue · Pulse (chart and Cun Guan Chi table, a whole-wrist word once across) · Abdomen, Formula, Points, Notes, and a Formulas panel that numbers what matches; its charts never go stale; a tongue, pulse or abdomen chart opens in a sheet over the case (`#phCsmEx`), Back returns to the same spot. **Share** (study files only, never a patient case) opens a preview (`#phCsmSh`) with the parts as toggles (History and Notes off) and every line editable, then **PDF** (A4 landscape) or **Photo**; the case name, practitioner, dates, notes and exact age are never on it. ⋯ Full file is the patient-style file with a Study tag and no consent, contact, booking, message or dispense parts. **Open file** on a tour case starts or reopens its study.

## Complaints: edit in place (2026-12-14, BUILD-NOTES "Step C: edit where she sees it, and less lag")
Tongue, Pulse and Abdomen open a quick sheet over Complaints (`phQxOpen`; today's chart, the exam pages' own write doors; Full page
chip to the exam page); a narrow or middle-width card carries the three chips at its foot. Points are typed in the row (today's draft);
Formula "Same as last" makes the prescription without leaving the page; + Symptom and + Medical history focus the search box.

## Her 2026-12-15 picks (wins over older lines above)
- Treat: one next button bottom right (Done · Print · Weighed · Log · Copy notes); rows keep Undo / Edit; head History · Repeat last · New · ⋯ (Schedule chip only when scheduled); no Month / Visit boxes (gold Review when due); phone has no Calculate / Log tiles. Herbs: every step open (a tap on a row name folds it); the button starts at Print once there are herbs and grams.
- Complaints: head "Treated n/N" with one All / None; an unrecorded Same is pale until tapped or ticked at Save visit; recorded Better bright green, Worse red; solid teal group bands; "Goes with" files one complaint under another.
- Copy notes: visit date switcher. Photos: comparison table keeps its sideways place; Select works in it.
- Photos: comparison table only (no By visit / By type / Pair / sizes); Throat kind with Colour · Swelling · Coat. Signs: the duplicate pairs are merged (tired on waking; pulse forceful = strong, excessive).

**Stay on the page + formulas over time (2026-12-17):** on Complaints, Herbs (the Formula row), Similar cases and Fang Bing Ren open in one right-hand panel with Full page; the Tongue pop-up shows last, today and under-tongue photos; Pulse is a percent-of-normal line; Points is its own row that opens in place. Treat: History opens the Formulas view (every herb by dispense date); one row a bottle under the head (letter, formula, state, its own Repeat / Remove, "+ Bottle" on the last row; 2026-12-18); the split control reads Labels 1 | 2 | 3.

- **Counts file (laptop only, 2026-12-27):** `phCountsOut` writes counts and status for Foliohaven to `lcm-local\counts\lcm-export.json`. Never add a name, an amount, a note or free text of a booking to it.

- **Checklist (2026-12-27):** Work Today and the Fold desk's Checklist chip show Reminder · Follow up · Herbs for each booking (`phChk`). A follow up counts only when its logged text carries a follow up label.

- **Clinic wall list (laptop only, 2026-12-27):** today, first names only, fixed words only, in `%USERPROFILE%\foliohaven-private`. Never widen it without her word.

- **Reminder states (2026-12-27):** `phMsgLogSent` stores `apptTime`; New time, No text and Cancelled come from it (`phChk`, `phChkGone`).

**Money page (31 Dec, her ask28 picks):** Money in = one number for the month, a bar a month, then a row a month with a column a clinic, an Owed row and a Year row; whole dollars; nothing shown without a paid note. Under it CBD weeks (Week to · Invoice · Sent · Paid), Lotus months, Acupreg. Due opens from its button in the Money in head; This week and the old sheets are behind "Sheet". Laptop only, not on the website. BUILD-NOTES "Money page: money in by month, bars and one table" (the 27 Dec note "what she earned, said plainly" is the build before it).
**Acupreg payments on Money (31 Dec, her "include acupreg payments in lcm"):** `d.acup` holds one record a payment (day landed, amount, the work month it pays), laptop only, written by the money check and never worked out in the app. Money in counts each in the month it landed; the Acupreg list is Month · Invoice · Sent · Paid. BUILD-NOTES "Money page: Acupreg payments".
